import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createDevSessionToken,
  DEV_SESSION_COOKIE,
  getAdminSession,
} from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(4),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, session });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Valid email and password are required." },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;

    if (isSupabaseConfigured()) {
      const supabase = await createSupabaseServerClient();
      if (!supabase) {
        return NextResponse.json(
          { error: "Supabase client unavailable." },
          { status: 500 }
        );
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error || !data.user) {
        return NextResponse.json(
          { error: error?.message || "Invalid credentials." },
          { status: 401 }
        );
      }

      const { data: profile } = await supabase
        .from("user_profiles")
        .select("role, is_active, full_name")
        .eq("id", data.user.id)
        .single();

      if (
        !profile ||
        !profile.is_active ||
        !["super_admin", "admin", "editor"].includes(profile.role)
      ) {
        await supabase.auth.signOut();
        return NextResponse.json(
          { error: "Account lacks administrator privileges." },
          { status: 403 }
        );
      }

      return NextResponse.json({
        authenticated: true,
        mode: "supabase",
        user: {
          email: data.user.email,
          fullName: profile.full_name,
          role: profile.role,
        },
      });
    }

    // Development Showcase Mode authentication
    const expectedEmail =
      process.env.DEV_ADMIN_EMAIL || "admin@kolash-dev.local";
    const expectedPassword =
      process.env.DEV_ADMIN_PASSWORD || "KolashDev2026!";

    if (email !== expectedEmail || password !== expectedPassword) {
      return NextResponse.json(
        { error: "Invalid development administrator credentials." },
        { status: 401 }
      );
    }

    const token = createDevSessionToken({
      userId: "usr-admin-1",
      email: expectedEmail,
      fullName: "System Administrator (Dev Mode)",
      role: "super_admin",
    });

    const response = NextResponse.json({
      authenticated: true,
      mode: "development",
      user: {
        email: expectedEmail,
        fullName: "System Administrator (Dev Mode)",
        role: "super_admin",
      },
    });

    const isHttps =
      request.headers.get("x-forwarded-proto") === "https" ||
      request.url.startsWith("https://");

    response.cookies.set(DEV_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    await supabase?.auth.signOut();
  }

  const response = NextResponse.json({ authenticated: false });
  response.cookies.delete(DEV_SESSION_COOKIE);
  return response;
}
