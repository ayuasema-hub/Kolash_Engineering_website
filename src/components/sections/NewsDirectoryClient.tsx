"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { useMemo, useState } from "react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pickLocalized } from "@/lib/i18n/utils";
import type { Locale, NewsArticle } from "@/types/database";

interface NewsDirectoryClientProps {
  locale: Locale;
  articles: NewsArticle[];
}

export function NewsDirectoryClient({
  locale,
  articles,
}: NewsDirectoryClientProps) {
  const dict = getDictionary(locale);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const a of articles) {
      set.add(pickLocalized(locale, a.category_en, a.category_am));
    }
    return ["all", ...Array.from(set)];
  }, [articles, locale]);

  const filtered = articles.filter((a) => {
    if (selectedCategory === "all") return true;
    return (
      pickLocalized(locale, a.category_en, a.category_am) === selectedCategory
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-[#172D3D] text-[#C69A55]"
                  : "bg-white text-[#343A40] border border-[#E6E4DC] hover:border-[#C69A55]"
              }`}
            >
              {cat === "all" ? dict.news.allCategories : cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E6E4DC] p-12 text-center text-[#4A5560]">
          {dict.news.emptyState}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((article) => {
            const title = pickLocalized(locale, article.title_en, article.title_am);
            const excerpt = pickLocalized(
              locale,
              article.excerpt_en,
              article.excerpt_am
            );
            const category = pickLocalized(
              locale,
              article.category_en,
              article.category_am
            );

            return (
              <Link
                key={article.id}
                href={`/news/${article.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-[#E6E4DC] hover:border-[#C69A55] shadow-sm hover:shadow-lg transition-all flex flex-col"
              >
                <div className="relative aspect-[16/9] w-full bg-[#172D3D] overflow-hidden">
                  <Image
                    src={article.cover_image_url}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {article.is_demo && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-semibold bg-[#172D3D]/90 text-[#C69A55] border border-[#C69A55]/40">
                      {dict.news.demoBadge}
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4A5560]">
                    <span className="font-bold uppercase tracking-wider text-[#C69A55]">
                      {category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.published_at}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-heading text-lg font-bold text-[#172D3D] group-hover:text-[#B08540] transition-colors">
                    {title}
                  </h2>
                  <p className="mt-2 text-sm text-[#4A5560] line-clamp-3 flex-1 leading-relaxed">
                    {excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#172D3D] group-hover:text-[#C69A55]">
                    <span>{dict.news.readArticle}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
