import crypto from "crypto";
import { cookies } from "next/headers";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/database";

export const DEV_SESSION_COOKIE = "kolash_dev_session";

export interface AdminSession {
  userId: string;
  email: string;
  fullName: string;
  role: UserRole;
  mode: "supabase" | "development";
}

function getSigningSecret(): string {
  return (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.DEV_ADMIN_PASSWORD ||
    "kolash-dev-signing-secret-2026"
  );
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(payloadB64)
    .digest("hex");
}

export function createDevSessionToken(session: Omit<AdminSession, "mode">): string {
  const payload = JSON.stringify({
    ...session,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  });
  const payloadB64 = Buffer.from(payload, "utf8").toString("base64url");
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifyDevSessionToken(token: string): AdminSession | null {
  try {
    const [payloadB64, sig] = token.split(".");
    if (!payloadB64 || !sig) return null;
    const expected = signPayload(payloadB64);
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
      return null;
    }
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as {
      userId: string;
      email: string;
      fullName: string;
      role: UserRole;
      exp: number;
    };
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return {
      userId: parsed.userId,
      email: parsed.email,
      fullName: parsed.fullName,
      role: parsed.role,
      mode: "development",
    };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();
    if (error || !user) return null;

    const { data: profile } = await supabase
      .from("user_profiles")
      .select("id, email, full_name, role, is_active")
      .eq("id", user.id)
      .single();

    if (!profile || !profile.is_active) return null;
    if (!["super_admin", "admin", "editor"].includes(profile.role)) {
      return null;
    }

    return {
      userId: profile.id,
      email: profile.email || user.email || "",
      fullName: profile.full_name || "Administrator",
      role: profile.role as UserRole,
      mode: "supabase",
    };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(DEV_SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifyDevSessionToken(token);
}

export function canManageAdminResource(
  session: AdminSession | null,
  allowedRoles: UserRole[] = ["super_admin", "admin", "editor"]
): boolean {
  if (!session) return false;
  return allowedRoles.includes(session.role);
}
