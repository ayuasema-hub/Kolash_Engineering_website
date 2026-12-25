"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { KolashLogo } from "@/components/brand/KolashLogo";
import type { CompanySettings } from "@/types/database";

interface AdminLoginClientProps {
  backendMode: "supabase" | "development";
  settings?: Partial<CompanySettings>;
}

export function AdminLoginClient({ backendMode, settings }: AdminLoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error during authentication.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#172D3D] bg-navy-grid flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <KolashLogo variant="dark-bg" showSlogan settings={settings} />
        </div>

        <div className="bg-white rounded-2xl shadow-2xl border border-white/10 p-7 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-3 border-b border-[#E6E4DC] pb-4">
            <div>
              <h1 className="font-heading text-xl font-extrabold text-[#172D3D]">
                {(settings?.brand_title_en || "KOLASH").toUpperCase()} CMS Sign In
              </h1>
              <p className="text-xs text-[#4A5560] mt-0.5">
                Authorized administrators only
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-[#172D3D] text-[#C69A55] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
          </div>

          {backendMode === "development" && (
            <div className="rounded-xl bg-[#F3F2ED] border border-[#C69A55]/50 p-3.5 text-xs text-[#343A40] space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-[#172D3D]">
                <ShieldCheck className="w-4 h-4 text-[#C69A55]" />
                <span>Development Showcase Mode Active</span>
              </div>
              <p>
                Supabase credentials are not configured. Local dev session auth is
                active (`admin@kolash-dev.local`).
              </p>
              <button
                type="button"
                onClick={() => {
                  setEmail("admin@kolash-dev.local");
                  setPassword("KolashDev2026!");
                }}
                className="text-xs font-bold text-[#B08540] hover:underline cursor-pointer"
              >
                Fill development credentials
              </button>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-800 flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-bold uppercase tracking-wider text-[#172D3D] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@kolash-dev.local"
                className="w-full rounded-lg border border-[#E6E4DC] bg-[#F3F2ED]/40 px-4 py-2.5 text-sm text-[#343A40] focus:border-[#C69A55] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-[#172D3D] mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-lg border border-[#E6E4DC] bg-[#F3F2ED]/40 px-4 py-2.5 text-sm text-[#343A40] focus:border-[#C69A55] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-[#C69A55] hover:bg-[#B08540] disabled:opacity-60 text-[#172D3D] font-heading font-bold text-sm py-3 transition-colors cursor-pointer"
            >
              {loading ? "Signing In..." : "Sign In to Admin Dashboard"}
            </button>
          </form>
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-[#C69A55] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
