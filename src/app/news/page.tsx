import type { Metadata } from "next";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { NewsDirectoryClient } from "@/components/sections/NewsDirectoryClient";
import { getPublicContent } from "@/lib/data/store";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getCurrentLocale } from "@/lib/i18n/locale";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Latest updates, engineering insights, and corporate announcements from Kolash Construction Group.",
};

export default async function NewsPage() {
  const locale = await getCurrentLocale();
  const dict = getDictionary(locale);
  const { settings, news } = await getPublicContent();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader locale={locale} />

      <main className="flex-1">
        <PageHero
          title={dict.news.title}
          subtitle={dict.news.subtitle}
          breadcrumbLabel={dict.news.title}
          homeLabel={dict.nav.home}
          imageUrl="/images/news-infrastructure.jpg"
        />

        <section className="py-14 md:py-20 bg-[#F3F2ED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172D3D] mb-6">
              {dict.news.latestHeading}
            </h2>
            <NewsDirectoryClient locale={locale} articles={news} />
          </div>
        </section>

        <CtaBanner
          heading={dict.home.ctaHeading}
          subtitle={dict.home.ctaSubtitle}
          buttonLabel={dict.home.contactUs}
        />
      </main>

      <SiteFooter locale={locale} settings={settings} />
    </div>
  );
}
