import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getPublicContent, getServiceBySlug } from "@/lib/data/store";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  getCurrentLocale,
  pickLocalized,
  pickLocalizedArray,
} from "@/lib/i18n/locale";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title_en,
    description: service.short_description_en,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getCurrentLocale();
  const { settings, services } = await getPublicContent();
  const dict = getDictionary(locale, settings);
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const title = pickLocalized(locale, service.title_en, service.title_am);
  const shortDesc = pickLocalized(
    locale,
    service.short_description_en,
    service.short_description_am
  );
  const fullDesc = pickLocalized(
    locale,
    service.full_description_en,
    service.full_description_am
  );
  const scope = pickLocalizedArray(locale, service.scope_en, service.scope_am);
  const benefits = pickLocalizedArray(
    locale,
    service.benefits_en,
    service.benefits_am
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader locale={locale} settings={settings} />

      <main className="flex-1">
        <PageHero
          title={title}
          subtitle={shortDesc}
          breadcrumbLabel={title}
          homeLabel={dict.nav.home}
          imageUrl={service.image_url}
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#172D3D] hover:text-[#C69A55] mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{dict.services.backToServices}</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7 space-y-8">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-lg border border-[#E6E4DC]">
                  <Image
                    src={service.image_url}
                    alt={title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-lg bg-[#172D3D] text-[#C69A55] flex items-center justify-center">
                      <ServiceIcon name={service.icon_name} className="w-5 h-5" />
                    </div>
                    <h2 className="font-heading text-2xl font-extrabold text-[#172D3D]">
                      {title}
                    </h2>
                  </div>
                  <p className="text-base text-[#4A5560] leading-relaxed whitespace-pre-line">
                    {fullDesc}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F3F2ED] border border-[#E6E4DC] p-7">
                  <h3 className="font-heading text-xl font-bold text-[#172D3D] mb-4">
                    {dict.services.scopeTitle}
                  </h3>
                  <ul className="space-y-3">
                    {scope.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#343A40]"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#C69A55] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl bg-[#172D3D] text-white p-7 shadow-lg">
                  <div className="flex items-center gap-2.5 text-[#C69A55] text-xs font-bold uppercase tracking-wider mb-3">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{dict.services.benefitsTitle}</span>
                  </div>
                  <ul className="space-y-3.5 mt-4">
                    {benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#C69A55] shrink-0 mt-2" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-6 border-t border-white/15">
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-sm px-5 py-3.5 transition-colors"
                    >
                      <span>{dict.services.inquireService}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Other Services Navigation */}
                <div className="rounded-2xl border border-[#E6E4DC] bg-[#F3F2ED]/60 p-6">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#172D3D] mb-4">
                    {dict.services.backToServices}
                  </h3>
                  <div className="space-y-2">
                    {services.map((other) => {
                      const active = other.slug === service.slug;
                      return (
                        <Link
                          key={other.id}
                          href={`/services/${other.slug}`}
                          className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                            active
                              ? "bg-[#172D3D] text-[#C69A55]"
                              : "bg-white hover:bg-[#172D3D]/5 text-[#343A40] border border-[#E6E4DC]"
                          }`}
                        >
                          <span>
                            {pickLocalized(locale, other.title_en, other.title_am)}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </aside>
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
