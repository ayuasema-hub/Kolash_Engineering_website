"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { useState } from "react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pickLocalized } from "@/lib/i18n/utils";
import type { CompanySettings, Locale, ProjectItem } from "@/types/database";

interface FeaturedProjectsSectionProps {
  locale: Locale;
  projects: ProjectItem[];
  settings?: Partial<CompanySettings>;
}

export function FeaturedProjectsSection({
  locale,
  projects,
  settings,
}: FeaturedProjectsSectionProps) {
  const dict = getDictionary(locale, settings);
  const [filter, setFilter] = useState<"all" | "completed" | "ongoing">("all");

  const filtered = projects
    .filter((p) => (filter === "all" ? true : p.status === filter))
    .slice(0, 3);

  return (
    <section className="bg-[#172D3D] bg-navy-grid text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C69A55] mb-3">
              <span className="w-8 h-0.5 bg-[#C69A55]" aria-hidden="true" />
              <span>{dict.home.projectsEyebrow}</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {dict.home.projectsHeading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {dict.home.projectsSubheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter featured projects"
              className="inline-flex items-center rounded-lg bg-[#0F1F2B] p-1 border border-white/10"
            >
              {(["all", "completed", "ongoing"] as const).map((statusKey) => {
                const label =
                  statusKey === "all"
                    ? dict.projects.filterAll
                    : statusKey === "completed"
                    ? dict.projects.filterCompleted
                    : dict.projects.filterOngoing;
                const active = filter === statusKey;
                return (
                  <button
                    key={statusKey}
                    type="button"
                    onClick={() => setFilter(statusKey)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#C69A55] text-[#172D3D]"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-sm px-5 py-2.5 transition-colors"
            >
              <span>{dict.home.viewAllProjects}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#0F1F2B]/60 p-10 text-center text-slate-300 text-sm">
            {dict.projects.noResults}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => {
              const title = pickLocalized(locale, project.title_en, project.title_am);
              const location = pickLocalized(
                locale,
                project.location_en,
                project.location_am
              );
              const category = pickLocalized(
                locale,
                project.category_en,
                project.category_am
              );
              const summary = pickLocalized(
                locale,
                project.summary_en,
                project.summary_am
              );
              const statusLabel =
                project.status === "completed"
                  ? dict.projects.statusCompleted
                  : dict.projects.statusOngoing;

              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group rounded-xl overflow-hidden bg-[#1E3A4F]/60 border border-white/10 hover:border-[#C69A55]/70 transition-all duration-300 flex flex-col shadow-lg"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F1F2B]">
                    <Image
                      src={project.cover_image_url}
                      alt={title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F1F2B]/80 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      {project.is_demo && (
                        <span className="px-2.5 py-1 rounded text-[11px] font-semibold bg-[#0F1F2B]/85 text-[#C69A55] border border-[#C69A55]/40">
                          {dict.projects.demoBadge}
                        </span>
                      )}
                      <span
                        className={`ml-auto px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wide ${
                          project.status === "completed"
                            ? "bg-emerald-600/90 text-white"
                            : "bg-[#C69A55] text-[#172D3D]"
                        }`}
                      >
                        {statusLabel}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C69A55]">
                      {category}
                    </span>
                    <h3 className="mt-1 font-heading text-lg font-bold text-white group-hover:text-[#C69A55] transition-colors line-clamp-2">
                      {title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed flex-1">
                      {summary}
                    </p>
                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C69A55]" />
                        {location}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#C69A55] group-hover:translate-x-0.5 transition-transform">
                        {dict.projects.viewDetails}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
