"use client";

import Image from "next/image";
import { Info, UserCheck } from "lucide-react";
import { useState } from "react";
import { KolashSymbol } from "@/components/brand/KolashLogo";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pickLocalized } from "@/lib/i18n/utils";
import type { CompanySettings, EmployeeItem, Locale } from "@/types/database";

interface TeamDirectoryClientProps {
  locale: Locale;
  employees: EmployeeItem[];
  settings?: Partial<CompanySettings>;
}

export function TeamDirectoryClient({
  locale,
  employees,
  settings,
}: TeamDirectoryClientProps) {
  const dict = getDictionary(locale, settings);
  const [department, setDepartment] = useState<string>("all");

  const hasPlaceholders = employees.some((e) => e.is_placeholder);
  const filtered = employees.filter((e) =>
    department === "all" ? true : e.department === department
  );

  const tabs = ["all", "leadership", "engineering", "architecture", "technical"];

  return (
    <div className="space-y-8">
      {hasPlaceholders && (
        <div className="rounded-xl bg-white border border-[#C69A55]/50 p-4 flex items-start gap-3 text-sm text-[#343A40] shadow-xs">
          <Info className="w-5 h-5 text-[#C69A55] shrink-0 mt-0.5" />
          <p>{dict.team.placeholderNotice}</p>
        </div>
      )}

      {/* Department Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const active = department === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setDepartment(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-[#172D3D] text-[#C69A55]"
                  : "bg-white text-[#343A40] border border-[#E6E4DC] hover:border-[#C69A55]"
              }`}
            >
              {dict.team.departments[tab] || tab}
            </button>
          );
        })}
      </div>

      {/* Employee Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((emp) => {
          const name = pickLocalized(locale, emp.full_name_en, emp.full_name_am);
          const roleTitle = pickLocalized(
            locale,
            emp.role_title_en,
            emp.role_title_am
          );
          const bio = pickLocalized(locale, emp.bio_en, emp.bio_am);

          return (
            <article
              key={emp.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#E6E4DC] shadow-sm flex flex-col"
            >
              <div className="relative aspect-[4/4] w-full bg-[#172D3D] flex items-center justify-center overflow-hidden">
                {emp.photo_url ? (
                  <Image
                    src={emp.photo_url}
                    alt={name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#172D3D] via-[#1E3A4F] to-[#0F1F2B] flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-20 h-20 rounded-full bg-white/10 border border-[#C69A55]/40 flex items-center justify-center mb-3 overflow-hidden">
                      <KolashSymbol
                        variant="dark-bg"
                        size={42}
                        logoUrl={settings?.logo_url || null}
                        alt={name}
                      />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C69A55]">
                      {dict.team.departments[emp.department]}
                    </span>
                  </div>
                )}

                {!emp.is_placeholder && (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600/90 text-white text-[10px] font-bold">
                    <UserCheck className="w-3 h-3" />
                    Verified
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#C69A55]">
                  {dict.team.departments[emp.department]}
                </span>
                <h2 className="mt-1 font-heading text-lg font-bold text-[#172D3D]">
                  {name}
                </h2>
                <p className="text-sm font-semibold text-[#343A40] mt-0.5">
                  {roleTitle}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-[#4A5560] leading-relaxed flex-1">
                  {bio}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
