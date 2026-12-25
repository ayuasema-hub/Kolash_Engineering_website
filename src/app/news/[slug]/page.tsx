import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublicContent } from "@/lib/data/store";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getCurrentLocale, pickLocalized } from "@/lib/i18n/locale";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { news } = await getPublicContent();
  const article = news.find((n) => n.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title_en,
    description: article.excerpt_en,
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getCurrentLocale();
  const { settings, news } = await getPublicContent();
  const dict = getDictionary(locale, settings);
  const article = news.find((n) => n.slug === slug);

  if (!article) {
    notFound();
  }

  const title = pickLocalized(locale, article.title_en, article.title_am);
  const category = pickLocalized(locale, article.category_en, article.category_am);
  const excerpt = pickLocalized(locale, article.excerpt_en, article.excerpt_am);
  const content = pickLocalized(locale, article.content_en, article.content_am);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader locale={locale} settings={settings} />

      <main className="flex-1">
        <PageHero
          title={title}
          subtitle={excerpt}
          breadcrumbLabel={category}
          homeLabel={dict.nav.home}
          imageUrl={article.cover_image_url}
        />

        <article className="py-14 md:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#172D3D] hover:text-[#C69A55] mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{dict.news.backToNews}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#4A5560] mb-6">
              <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#C69A55]">
                <Tag className="w-3.5 h-3.5" />
                {category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {dict.news.publishedOn}: {article.published_at}
              </span>
              {article.is_demo && (
                <span className="px-2.5 py-0.5 rounded bg-[#F3F2ED] border border-[#C69A55]/40 text-[#172D3D] font-semibold">
                  {dict.news.demoBadge}
                </span>
              )}
            </div>

            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-lg border border-[#E6E4DC] mb-8">
              <Image
                src={article.cover_image_url}
                alt={title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div className="space-y-5 text-base sm:text-lg text-[#343A40] leading-relaxed">
              {content.split("\n\n").map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>

        <CtaBanner
          heading={dict.home.ctaHeading}
          subtitle={dict.home.ctaSubtitle}
          buttonLabel={dict.home.contactUs}
          imageUrl={settings.about_image_url || "/images/debre-birhan-skyline.jpg"}
        />
      </main>

      <SiteFooter locale={locale} settings={settings} />
    </div>
  );
}
