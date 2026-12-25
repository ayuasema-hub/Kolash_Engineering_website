"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { KolashLogo } from "@/components/brand/KolashLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pickLocalized } from "@/lib/i18n/utils";
import type { CompanySettings, Locale } from "@/types/database";

interface SiteHeaderProps {
  locale: Locale;
  settings?: Partial<CompanySettings>;
}

export function SiteHeader({ locale, settings }: SiteHeaderProps) {
  const pathname = usePathname();
  const dict = getDictionary(locale, settings);
  const [mobileOpen, setMobileOpen] = useState(false);

  const companyName =
    (settings &&
      pickLocalized(
        locale,
        settings.company_name_en || "",
        settings.company_name_am || ""
      )) ||
    "Kolash Construction Group";

  const navLinks = [
    { href: "/", label: dict.nav.home },
    { href: "/about", label: dict.nav.about },
    { href: "/services", label: dict.nav.services },
    { href: "/projects", label: dict.nav.projects },
    { href: "/team", label: dict.nav.team },
    { href: "/partners", label: dict.nav.partners },
    { href: "/news", label: dict.nav.news },
    { href: "/contact", label: dict.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#172D3D]/95 backdrop-blur-md border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69A55] rounded"
          aria-label={`${companyName} ${dict.nav.home}`}
        >
          <KolashLogo variant="dark-bg" compact locale={locale} settings={settings} />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#C69A55]"
                    : "text-slate-100 hover:text-[#C69A55]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C69A55] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <LanguageSwitcher locale={locale} />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-sm px-4 py-2.5 transition-colors shadow-sm"
          >
            <span>{dict.nav.getQuote}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex xl:hidden items-center gap-2.5">
          <div className="md:hidden">
            <LanguageSwitcher locale={locale} compact />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.nav.close : dict.nav.menu}
            className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#132533] border-t border-white/10 px-4 pt-3 pb-6 space-y-1">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#C69A55]/15 text-[#C69A55] border-l-2 border-[#C69A55]"
                    : "text-slate-100 hover:bg-white/5 hover:text-[#C69A55]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-4 mt-3 border-t border-white/10 flex flex-col gap-3">
            <div className="flex items-center justify-between px-3 md:hidden">
              <span className="text-xs text-slate-300">Language / ቋንቋ</span>
              <LanguageSwitcher locale={locale} />
            </div>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-sm px-4 py-3 transition-colors"
            >
              <span>{dict.nav.getQuote}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
