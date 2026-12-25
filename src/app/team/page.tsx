import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TeamDirectoryClient } from "@/components/sections/TeamDirectoryClient";
import { getPublicContent } from "@/lib/data/store";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getCurrentLocale } from "@/lib/i18n/locale";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return {
    title: "Our Team",
    description: `Leadership, engineering, architectural, and technical supervision roles at ${settings.company_name_en}.`,
  };
}

export default async function TeamPage() {
  const locale = await getCurrentLocale();
  const { settings, employees } = await getPublicContent();
  const dict = getDictionary(locale, settings);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader locale={locale} settings={settings} />

      <main className="flex-1">
        <PageHero
          title={dict.team.title}
          subtitle={dict.team.subtitle}
          breadcrumbLabel={dict.team.title}
          homeLabel={dict.nav.home}
          imageUrl="/images/team-collaboration.jpg"
        />

        <section className="py-14 md:py-20 bg-[#F3F2ED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <TeamDirectoryClient
              locale={locale}
              employees={employees}
              settings={settings}
            />

            {/* Collaborative Engineering Culture Strip */}
            <div className="bg-white rounded-2xl border border-[#E6E4DC] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-sm">
              <div className="lg:col-span-5 relative min-h-[220px] h-full bg-[#172D3D]">
                <Image
                  src="/images/team-collaboration.jpg"
                  alt="Multidisciplinary engineering consultancy studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-10 space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#C69A55]">
                  {dict.team.leadershipHeading}
                </span>
                <h2 className="font-heading text-2xl font-extrabold text-[#172D3D]">
                  {dict.team.technicalHeading}
                </h2>
                <p className="text-base text-[#4A5560] leading-relaxed">
                  {dict.team.technicalIntro}
                </p>
              </div>
            </div>
          </div>
        </section>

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
