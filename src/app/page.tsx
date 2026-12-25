import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  Handshake,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getPublicContent } from "@/lib/data/store";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getCurrentLocale, pickLocalized } from "@/lib/i18n/locale";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const locale = await getCurrentLocale();
  const { settings, services, projects, partners, news } =
    await getPublicContent();
  const dict = getDictionary(locale, settings);

  const trustIcons = [Compass, Building2, ShieldCheck, CheckCircle2];
  const featuredNews = news.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader locale={locale} settings={settings} />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative bg-[#172D3D] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={settings.hero_image_url || "/images/hero-building.jpg"}
              alt={pickLocalized(
                locale,
                settings.company_name_en,
                settings.company_name_am
              )}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0F1F2B] via-[#172D3D]/88 to-[#172D3D]/25"
            />
            {/* Subtle diagonal gold accent edge matching design reference */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#C69A55]/25 to-transparent pointer-events-none"
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-28">
            <div className="max-w-2xl animate-fade-in-up">
              <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#C69A55] mb-4">
                <span className="w-6 h-0.5 bg-[#C69A55]" aria-hidden="true" />
                <span>
                  {pickLocalized(
                    locale,
                    settings.hero_eyebrow_en,
                    settings.hero_eyebrow_am
                  )}
                </span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-white leading-[1.08] tracking-tight">
                {pickLocalized(
                  locale,
                  settings.hero_title_line1_en,
                  settings.hero_title_line1_am
                )}
                <span className="block text-[#C69A55] mt-1">
                  {pickLocalized(
                    locale,
                    settings.hero_title_line2_en,
                    settings.hero_title_line2_am
                  )}
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                {pickLocalized(
                  locale,
                  settings.hero_description_en,
                  settings.hero_description_am
                )}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-sm px-6 py-3.5 transition-colors shadow-lg"
                >
                  <span>{dict.hero.exploreProjects}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-md border border-white/60 hover:border-[#C69A55] bg-[#172D3D]/50 hover:bg-[#172D3D]/80 text-white font-heading font-semibold text-sm px-6 py-3.5 transition-colors"
                >
                  <span>{dict.hero.ourServices}</span>
                </Link>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200 bg-[#0F1F2B]/70 border border-white/15 rounded-full px-4 py-2">
                <MapPin className="w-4 h-4 text-[#C69A55]" />
                <span>
                  {pickLocalized(locale, settings.location_en, settings.location_am)}
                </span>
              </div>
            </div>
          </div>

          {/* 4-COLUMN HERO TRUST / DISCIPLINE STRIP */}
          <div className="relative bg-[#0F1F2B]/95 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {dict.hero.trustItems.map((item, idx) => {
                const IconComp = trustIcons[idx % trustIcons.length];
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3.5 lg:border-r lg:last:border-r-0 border-white/10 pr-2"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#C69A55]/15 border border-[#C69A55]/30 flex items-center justify-center shrink-0">
                      <IconComp className="w-5 h-5 text-[#C69A55]" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-bold text-white leading-snug">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-300">{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 01 / ABOUT PREVIEW SECTION */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C69A55]">
                <span className="w-8 h-0.5 bg-[#C69A55]" aria-hidden="true" />
                <span>{dict.home.aboutEyebrow}</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#172D3D] leading-tight tracking-tight">
                {pickLocalized(
                  locale,
                  settings.about_title_en,
                  settings.about_title_am
                )}
              </h2>

              <p className="text-base text-[#4A5560] leading-relaxed">
                {pickLocalized(
                  locale,
                  settings.about_description_en,
                  settings.about_description_am
                )}
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-sm px-6 py-3 transition-colors shadow-sm"
                >
                  <span>{dict.home.learnMore}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#E6E4DC]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={settings.about_image_url || "/images/debre-birhan-skyline.jpg"}
                    alt={pickLocalized(locale, settings.location_en, settings.location_am)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#172D3D]/90 backdrop-blur-sm text-white px-4 py-2.5 rounded-lg border-l-4 border-[#C69A55] flex items-center gap-2 text-xs font-medium">
                  <MapPin className="w-4 h-4 text-[#C69A55] shrink-0" />
                  <span>
                    {pickLocalized(
                      locale,
                      settings.location_en,
                      settings.location_am
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / SERVICES SECTION */}
        <section className="bg-[#F3F2ED] bg-architectural-grid py-16 md:py-24 border-y border-[#E6E4DC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C69A55] mb-3">
                  <span className="w-8 h-0.5 bg-[#C69A55]" aria-hidden="true" />
                  <span>{dict.home.servicesEyebrow}</span>
                </div>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#172D3D] tracking-tight">
                  {dict.home.servicesHeading}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4A5560] leading-relaxed">
                  {dict.home.servicesSubheading}
                </p>
              </div>

              <Link
                href="/services"
                className="shrink-0 inline-flex items-center gap-2 rounded-md bg-[#172D3D] hover:bg-[#1E3A4F] text-white font-heading font-bold text-sm px-5 py-3 transition-colors"
              >
                <span>{dict.home.viewAllServices}</span>
                <ArrowRight className="w-4 h-4 text-[#C69A55]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.slice(0, 4).map((service) => {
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

                return (
                  <Link
                    key={service.id}
                    href={`/services/${service.slug}`}
                    className="group bg-white rounded-xl overflow-hidden border border-[#E6E4DC] hover:border-[#C69A55] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#172D3D]">
                      <Image
                        src={service.image_url}
                        alt={title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="w-11 h-11 rounded-lg bg-[#F3F2ED] border border-[#E6E4DC] flex items-center justify-center text-[#C69A55] -mt-10 relative z-10 shadow-sm bg-white">
                        <ServiceIcon name={service.icon_name} className="w-5 h-5" />
                      </div>

                      <h3 className="mt-4 font-heading text-lg font-bold text-[#172D3D] group-hover:text-[#B08540] transition-colors">
                        {title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4A5560] leading-relaxed flex-1">
                        {shortDesc}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C69A55]">
                        <span>{dict.services.readMore}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 03 / FEATURED PROJECTS */}
        <FeaturedProjectsSection
          locale={locale}
          projects={projects}
          settings={settings}
        />

        {/* 04 / TEAM & 05 / PARTNERS SPLIT SHOWCASE */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Team Card */}
            <div className="rounded-2xl border border-[#E6E4DC] bg-[#F3F2ED]/60 overflow-hidden flex flex-col">
              <div className="relative aspect-[16/9] w-full bg-[#172D3D]">
                <Image
                  src="/images/team-collaboration.jpg"
                  alt="Engineering and architectural team collaborating in studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C69A55]">
                    <Users className="w-4 h-4" />
                    <span>{dict.home.teamEyebrow}</span>
                  </div>
                  <h3 className="mt-2 font-heading text-2xl font-extrabold text-[#172D3D]">
                    {dict.home.teamHeading}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#4A5560] leading-relaxed">
                    {dict.home.teamDescription}
                  </p>
                </div>
                <div>
                  <Link
                    href="/team"
                    className="inline-flex items-center gap-2 rounded-md bg-[#172D3D] hover:bg-[#1E3A4F] text-white font-heading font-bold text-sm px-5 py-2.5 transition-colors"
                  >
                    <span>{dict.home.meetOurTeam}</span>
                    <ArrowRight className="w-4 h-4 text-[#C69A55]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Partners Card */}
            <div className="rounded-2xl border border-[#E6E4DC] bg-[#F3F2ED]/60 overflow-hidden flex flex-col">
              <div className="relative aspect-[16/9] w-full bg-[#172D3D]">
                <Image
                  src="/images/partners-handshake.jpg"
                  alt="Professional corporate collaboration handshake"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C69A55]">
                    <Handshake className="w-4 h-4" />
                    <span>{dict.home.partnersEyebrow}</span>
                  </div>
                  <h3 className="mt-2 font-heading text-2xl font-extrabold text-[#172D3D]">
                    {dict.home.partnersHeading}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#4A5560] leading-relaxed">
                    {dict.home.partnersDescription}
                  </p>

                  {/* Partner Slots Strip */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {partners.slice(0, 4).map((partner) => (
                      <div
                        key={partner.id}
                        className="rounded-lg bg-white border border-[#E6E4DC] px-3 py-2 text-xs font-medium text-[#343A40] flex items-center justify-between gap-2"
                      >
                        <span className="truncate">
                          {pickLocalized(locale, partner.name_en, partner.name_am)}
                        </span>
                        <span
                          className={`shrink-0 w-2 h-2 rounded-full ${
                            partner.is_verified ? "bg-emerald-500" : "bg-slate-300"
                          }`}
                          title={
                            partner.is_verified
                              ? dict.partners.verifiedBadge
                              : dict.partners.placeholderBadge
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Link
                    href="/partners"
                    className="inline-flex items-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-sm px-5 py-2.5 transition-colors"
                  >
                    <span>{dict.home.ourPartners}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY KOLASH & LATEST NEWS */}
        <section className="bg-[#F3F2ED] py-16 border-t border-[#E6E4DC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C69A55]">
                {dict.home.whyEyebrow}
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-[#172D3D]">
                {dict.home.whyHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
              {dict.home.whyItems.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="bg-white rounded-xl p-6 border border-[#E6E4DC] shadow-sm"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#172D3D] text-[#C69A55] font-heading font-bold text-xs">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-[#172D3D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5560] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* News Preview */}
            {featuredNews.length > 0 && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C69A55]">
                      <span className="w-8 h-0.5 bg-[#C69A55]" aria-hidden="true" />
                      <span>{dict.home.newsEyebrow}</span>
                    </div>
                    <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-[#172D3D]">
                      {dict.home.newsHeading}
                    </h2>
                  </div>
                  <Link
                    href="/news"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#172D3D] hover:text-[#B08540] transition-colors"
                  >
                    <span>{dict.home.viewAllNews}</span>
                    <ArrowRight className="w-4 h-4 text-[#C69A55]" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {featuredNews.map((article) => {
                    const title = pickLocalized(
                      locale,
                      article.title_en,
                      article.title_am
                    );
                    const excerpt = pickLocalized(
                      locale,
                      article.excerpt_en,
                      article.excerpt_am
                    );
                    const cat = pickLocalized(
                      locale,
                      article.category_en,
                      article.category_am
                    );

                    return (
                      <Link
                        key={article.id}
                        href={`/news/${article.slug}`}
                        className="group bg-white rounded-xl overflow-hidden border border-[#E6E4DC] hover:border-[#C69A55] shadow-sm transition-all flex flex-col"
                      >
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#172D3D]">
                          <Image
                            src={article.cover_image_url}
                            alt={title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                          <div className="flex items-center justify-between gap-2 text-xs text-[#4A5560]">
                            <span className="font-semibold text-[#C69A55] uppercase tracking-wider">
                              {cat}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {article.published_at}
                            </span>
                          </div>
                          <h3 className="mt-2 font-heading text-base font-bold text-[#172D3D] group-hover:text-[#B08540] transition-colors line-clamp-2">
                            {title}
                          </h3>
                          <p className="mt-2 text-sm text-[#4A5560] line-clamp-2 flex-1">
                            {excerpt}
                          </p>
                          <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#172D3D]">
                            {dict.news.readArticle}
                            <ArrowRight className="w-3.5 h-3.5 text-[#C69A55]" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* BOTTOM CTA BANNER */}
        <CtaBanner
          heading={dict.home.ctaHeading}
          subtitle={dict.home.ctaSubtitle}
          buttonLabel={dict.home.contactUs}
          href="/contact"
          imageUrl={settings.about_image_url || "/images/debre-birhan-skyline.jpg"}
        />
      </main>

      <SiteFooter locale={locale} settings={settings} />
    </div>
  );
}
