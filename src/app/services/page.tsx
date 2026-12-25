import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getPublicContent } from "@/lib/data/store";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  getCurrentLocale,
  pickLocalized,
  pickLocalizedArray,
} from "@/lib/i18n/locale";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return {
    title: "Services",
    description: `Engineering Consultancy, Architectural Design, Structural Engineering, and Construction Supervision by ${settings.company_name_en}.`,
  };
}

export default async function ServicesPage() {
  const locale = await getCurrentLocale();
  const { settings, services } = await getPublicContent();
  const dict = getDictionary(locale, settings);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader locale={locale} settings={settings} />

      <main className="flex-1">
        <PageHero
          title={dict.services.title}
          subtitle={dict.services.subtitle}
          breadcrumbLabel={dict.services.title}
          homeLabel={dict.nav.home}
          imageUrl="/images/service-consultancy.jpg"
        />

        <section className="py-16 md:py-24 bg-[#F3F2ED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#172D3D]">
                {dict.services.sectionHeading}
              </h2>
              <p className="mt-3 text-base text-[#4A5560] leading-relaxed">
                {dict.services.sectionIntro}
              </p>
            </div>

            <div className="space-y-8">
              {services.map((service, index) => {
                const title = pickLocalized(
                  locale,
                  service.title_en,
                  service.title_am
                );
                const shortDesc = pickLocalized(
                  locale,
                  service.short_description_en,
                  service.short_description_am
                );
                const scope = pickLocalizedArray(
                  locale,
                  service.scope_en,
                  service.scope_am
                );

                return (
                  <div
                    key={service.id}
                    className="bg-white rounded-2xl border border-[#E6E4DC] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                  >
                    <div
                      className={`lg:col-span-5 relative min-h-[240px] bg-[#172D3D] ${
                        index % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <Image
                        src={service.image_url}
                        alt={title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>

                    <div
                      className={`lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between gap-6 ${
                        index % 2 === 1 ? "lg:order-1" : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-11 h-11 rounded-lg bg-[#172D3D] text-[#C69A55] flex items-center justify-center">
                            <ServiceIcon name={service.icon_name} className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold uppercase tracking-widest text-[#C69A55]">
                            0{index + 1}
                          </span>
                        </div>

                        <h3 className="font-heading text-2xl font-extrabold text-[#172D3D]">
                          {title}
                        </h3>
                        <p className="mt-3 text-base text-[#4A5560] leading-relaxed">
                          {shortDesc}
                        </p>

                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {scope.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-[#343A40]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#C69A55] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-sm px-5 py-2.5 transition-colors"
                        >
                          <span>{dict.services.readMore}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/contact?service=${service.slug}`}
                          className="inline-flex items-center gap-2 rounded-md border border-[#172D3D]/25 hover:border-[#172D3D] text-[#172D3D] font-heading font-semibold text-sm px-5 py-2.5 transition-colors"
                        >
                          <span>{dict.nav.getQuote}</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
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
