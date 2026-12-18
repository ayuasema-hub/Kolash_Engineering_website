"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/types/database";

interface LanguageSwitcherProps {
  locale: Locale;
  compact?: boolean;
}

export function LanguageSwitcher({
  locale,
  compact = false,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function switchLocale(nextLocale: Locale) {
    if (nextLocale === locale || pending) return;
    setPending(true);
    try {
      await fetch("/api/locale", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale: nextLocale }),
      });
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-md border border-white/20 bg-[#0F1F2B]/70 p-0.5 ${
        compact ? "text-xs" : "text-xs"
      }`}
    >
      <button
        type="button"
        onClick={() => switchLocale("en")}
        disabled={pending}
        aria-pressed={locale === "en"}
        className={`px-2.5 py-1 rounded font-semibold transition-colors cursor-pointer ${
          locale === "en"
            ? "bg-[#C69A55] text-[#172D3D]"
            : "text-slate-200 hover:text-white"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => switchLocale("am")}
        disabled={pending}
        aria-pressed={locale === "am"}
        className={`px-2.5 py-1 rounded font-semibold transition-colors cursor-pointer ${
          locale === "am"
            ? "bg-[#C69A55] text-[#172D3D]"
            : "text-slate-200 hover:text-white"
        }`}
      >
        አማ
      </button>
    </div>
  );
}
