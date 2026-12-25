import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building, CheckCircle2, ExternalLink, Info } from "lucide-react";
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
    title: "Our Partners",
    description: `Verified institutional and industry collaborators of ${settings.company_name_en}.`,
  };
}

export default async function PartnersPage() {
  const locale = await getCurrentLocale();
  const { settings, partners } = await getPublicContent();
  const dict = getDictionary(locale, settings);

  const hasPlaceholders = partners.some((p) => !p.is_verified);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader locale={locale} settings={settings} />

      <main className="flex-1">
        <PageHero
          title={dict.partners.title}
          subtitle={dict.partners.subtitle}
          breadcrumbLabel={dict.partners.title}
          homeLabel={dict.nav.home}
          imageUrl="/images/partners-handshake.jpg"
        />

        <section className="py-14 md:py-20 bg-[#F3F2ED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-extrabold text-[#172D3D]">
                {dict.partners.collaboratorsHeading}
              </h2>
              <p className="mt-3 text-base text-[#4A5560] leading-relaxed">
                {dict.partners.collaboratorsIntro}
              </p>
            </div>

            {hasPlaceholders && (
              <div className="rounded-xl bg-white border border-[#C69A55]/50 p-4 flex items-start gap-3 text-sm text-[#343A40] shadow-xs">
                <Info className="w-5 h-5 text-[#C69A55] shrink-0 mt-0.5" />
                <p>{dict.partners.placeholderNotice}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {partners.map((partner) => {
                const name = pickLocalized(locale, partner.name_en, partner.name_am);
                const category = pickLocalized(
                  locale,
                  partner.category_en,
                  partner.category_am
                );
                const desc = pickLocalized(
                  locale,
                  partner.description_en,
                  partner.description_am
                );

                return (
                  <article
                    key={partner.id}
                    className="bg-white rounded-2xl border border-[#E6E4DC] p-6 shadow-sm flex flex-col justify-between gap-5"
                  >
                    <div>
                      <div className="h-20 rounded-xl bg-[#F3F2ED] border border-[#E6E4DC] flex items-center justify-center p-4 mb-5 relative overflow-hidden">
                        {partner.logo_url ? (
                          <Image
                            src={partner.logo_url}
                            alt={name}
                            fill
                            sizes="240px"
                            className="object-contain p-3"
                          />
                        ) : (
                          <Building className="w-8 h-8 text-[#172D3D]/45" />
                        )}
                      </div>

                      <div className="mb-2">
                        {partner.is_verified ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" />
                            {dict.partners.verifiedBadge}
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                            {dict.partners.placeholderBadge}
                          </span>
                        )}
                      </div>

                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C69A55] mt-2">
                        {category}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-[#172D3D]">
                        {name}
                      </h3>
                      <p className="mt-2 text-sm text-[#4A5560] leading-relaxed">
                        {desc}
                      </p>
                    </div>

                    {partner.website_url && partner.is_verified && (
                      <a
                        href={partner.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#172D3D] hover:text-[#C69A55] transition-colors"
                      >
                        <span>{dict.partners.visitWebsite}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Collaboration Opportunities */}
            <div className="bg-white rounded-2xl border border-[#E6E4DC] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-sm">
              <div className="lg:col-span-7 p-8 sm:p-10 space-y-4">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172D3D]">
                  {dict.partners.opportunitiesHeading}
                </h2>
                <p className="text-base text-[#4A5560] leading-relaxed">
                  {dict.partners.opportunitiesBody}
                </p>
                <div className="pt-2">
                  <Link
                    href="/contact?subject=Partnership%20Inquiry"
                    className="inline-flex items-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-sm px-6 py-3 transition-colors"
                  >
                    <span>{dict.partners.partnerWithUs}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 relative min-h-[240px] h-full bg-[#172D3D]">
                <Image
                  src="/images/partners-handshake.jpg"
                  alt="Partnership collaboration"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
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
