"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info, MapPin, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pickLocalized } from "@/lib/i18n/utils";
import type { CompanySettings, Locale, ProjectItem } from "@/types/database";

interface ProjectsGalleryClientProps {
  locale: Locale;
  projects: ProjectItem[];
  settings?: Partial<CompanySettings>;
}

export function ProjectsGalleryClient({
  locale,
  projects,
  settings,
}: ProjectsGalleryClientProps) {
  const dict = getDictionary(locale, settings);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "completed" | "ongoing"
  >("all");

  const hasDemoProjects = projects.some((p) => p.is_demo);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (!q) return true;
      const hay = [
        p.title_en,
        p.title_am,
        p.category_en,
        p.category_am,
        p.location_en,
        p.location_am,
        p.summary_en,
        p.summary_am,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [projects, search, statusFilter]);

  return (
    <div className="space-y-8">
      {hasDemoProjects && (
        <div className="rounded-xl bg-white border border-[#C69A55]/50 p-4 flex items-start gap-3 text-sm text-[#343A40] shadow-xs">
          <Info className="w-5 h-5 text-[#C69A55] shrink-0 mt-0.5" />
          <p>{dict.projects.demoNotice}</p>
        </div>
      )}

      {/* Search & Category Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter projects by status"
          className="inline-flex items-center gap-2 flex-wrap"
        >
          {(["all", "completed", "ongoing"] as const).map((statusKey) => {
            const label =
              statusKey === "all"
                ? dict.projects.filterAll
                : statusKey === "completed"
                ? dict.projects.filterCompleted
                : dict.projects.filterOngoing;
            const active = statusFilter === statusKey;
            return (
              <button
                key={statusKey}
                type="button"
                onClick={() => setStatusFilter(statusKey)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#C69A55] text-[#172D3D] shadow-xs"
                    : "bg-white text-[#343A40] border border-[#E6E4DC] hover:border-[#C69A55]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={dict.projects.searchPlaceholder}
            aria-label={dict.projects.searchPlaceholder}
            className="w-full rounded-lg border border-[#E6E4DC] bg-white pl-10 pr-4 py-2.5 text-sm text-[#343A40] placeholder:text-slate-400 focus:border-[#C69A55] focus:outline-none"
          />
        </div>
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E6E4DC] p-12 text-center text-[#4A5560]">
          {dict.projects.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => {
            const title = pickLocalized(locale, project.title_en, project.title_am);
            const category = pickLocalized(
              locale,
              project.category_en,
              project.category_am
            );
            const location = pickLocalized(
              locale,
              project.location_en,
              project.location_am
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
                className="group bg-white rounded-2xl overflow-hidden border border-[#E6E4DC] hover:border-[#C69A55] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#172D3D]">
                  <Image
                    src={project.cover_image_url}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    {project.is_demo && (
                      <span className="px-2.5 py-1 rounded text-[11px] font-semibold bg-[#172D3D]/90 text-[#C69A55] border border-[#C69A55]/40">
                        {dict.projects.demoBadge}
                      </span>
                    )}
                    <span
                      className={`ml-auto px-2.5 py-1 rounded text-[11px] font-bold uppercase ${
                        project.status === "completed"
                          ? "bg-emerald-600 text-white"
                          : "bg-[#C69A55] text-[#172D3D]"
                      }`}
                    >
                      {statusLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C69A55]">
                    {category}
                  </span>
                  <h2 className="mt-1.5 font-heading text-lg font-bold text-[#172D3D] group-hover:text-[#B08540] transition-colors">
                    {title}
                  </h2>
                  <p className="mt-2 text-sm text-[#4A5560] line-clamp-2 flex-1 leading-relaxed">
                    {summary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#E6E4DC] flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#4A5560] font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#C69A55]" />
                      {location}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#172D3D] group-hover:text-[#B08540]">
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
  );
}
