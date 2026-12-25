import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";
import { getAdminSession } from "@/lib/auth/session";
import { getPublicContent } from "@/lib/data/store";
import { getBackendMode } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }
  const backendMode = getBackendMode();
  const { settings } = await getPublicContent();

  return <AdminLoginClient backendMode={backendMode} settings={settings} />;
}
