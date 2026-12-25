import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Eye, ShieldCheck, Target, Users } from "lucide-react";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublicContent } from "@/lib/data/store";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getCurrentLocale, pickLocalized } from "@/lib/i18n/locale";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return {
    title: "About Us",
    description: `Learn about ${settings.company_name_en}, our vision, mission, core values, and engineering approach in ${settings.location_en}.`,
  };
}

export default async function AboutPage() {
  const locale = await getCurrentLocale();
  const { settings } = await getPublicContent();
  const dict = getDictionary(locale, settings);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader locale={locale} settings={settings} />

      <main className="flex-1">
        <PageHero
          title={dict.about.title}
          subtitle={dict.about.subtitle}
          breadcrumbLabel={dict.about.title}
          homeLabel={dict.nav.home}
          imageUrl={settings.about_image_url || "/images/debre-birhan-skyline.jpg"}
        />

        {/* Who We Are & Foundation */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#E6E4DC]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/about-engineers.jpg"
                    alt="Engineers reviewing architectural plans on site"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C69A55]">
                <span className="w-8 h-0.5 bg-[#C69A55]" aria-hidden="true" />
                <span>{dict.about.whoWeAreEyebrow}</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#172D3D] leading-tight">
                {dict.about.whoWeAreHeading}
              </h2>
              <p className="text-base text-[#4A5560] leading-relaxed">
                {pickLocalized(
                  locale,
                  settings.about_description_en,
                  settings.about_description_am
                )}
              </p>

              <div className="rounded-xl bg-[#F3F2ED] border-l-4 border-[#C69A55] p-5">
                <h3 className="font-heading text-base font-bold text-[#172D3D]">
                  {dict.about.historyTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#4A5560] leading-relaxed">
                  {dict.about.historyBody}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision, Mission, Core Values */}
        <section className="py-16 md:py-20 bg-[#F3F2ED] border-y border-[#E6E4DC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-8 border border-[#E6E4DC] shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#172D3D] text-[#C69A55] flex items-center justify-center mb-5">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-2xl font-extrabold text-[#172D3D]">
                  {dict.about.visionTitle}
                </h3>
                <p className="mt-3 text-base text-[#4A5560] leading-relaxed">
                  {dict.about.visionBody}
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-[#E6E4DC] shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#C69A55] text-[#172D3D] flex items-center justify-center mb-5">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-2xl font-extrabold text-[#172D3D]">
                  {dict.about.missionTitle}
                </h3>
                <p className="mt-3 text-base text-[#4A5560] leading-relaxed">
                  {dict.about.missionBody}
                </p>
              </div>
            </div>

            <div>
              <div className="text-center max-w-xl mx-auto mb-8">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172D3D]">
                  {dict.about.valuesTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {dict.about.values.map((val, idx) => {
                  const icons = [ShieldCheck, Compass, Target, Users];
                  const Icon = icons[idx % icons.length];
                  return (
                    <div
                      key={val.title}
                      className="bg-white rounded-xl p-6 border border-[#E6E4DC] shadow-sm text-center flex flex-col items-center"
                    >
                      <div className="w-11 h-11 rounded-full bg-[#F3F2ED] border border-[#C69A55]/40 text-[#C69A55] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading text-lg font-bold text-[#172D3D]">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4A5560] leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className="py-16 md:py-20 bg-[#172D3D] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C69A55] mb-3">
                <span className="w-8 h-0.5 bg-[#C69A55]" aria-hidden="true" />
                <span>{dict.about.approachEyebrow}</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
                {dict.about.approachHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {dict.about.approachSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-xl bg-[#0F1F2B]/80 border border-white/10 p-6"
                >
                  <span className="font-heading text-2xl font-extrabold text-[#C69A55]">
                    {step.step}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Preview */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 rounded-2xl bg-[#F3F2ED] border border-[#E6E4DC] p-8 md:p-10">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172D3D]">
                {dict.about.leadershipTitle}
              </h2>
              <p className="mt-3 text-base text-[#4A5560] leading-relaxed">
                {dict.about.leadershipSubtitle}
              </p>
            </div>
            <Link
              href="/team"
              className="shrink-0 inline-flex items-center gap-2 rounded-md bg-[#172D3D] hover:bg-[#1E3A4F] text-white font-heading font-bold text-sm px-6 py-3.5 transition-colors"
            >
              <span>{dict.home.meetOurTeam}</span>
              <ArrowRight className="w-4 h-4 text-[#C69A55]" />
            </Link>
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
