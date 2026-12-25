import type { Metadata } from "next";
import { Clock, Info, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ContactFormClient } from "@/components/sections/ContactFormClient";
import { getPublicContent } from "@/lib/data/store";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getCurrentLocale, pickLocalized } from "@/lib/i18n/locale";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return {
    title: "Contact Us",
    description: `Contact ${settings.company_name_en} in ${settings.location_en} for engineering consultancy, architectural design, structural engineering, and construction supervision.`,
  };
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; subject?: string }>;
}) {
  const locale = await getCurrentLocale();
  const { settings, services } = await getPublicContent();
  const dict = getDictionary(locale, settings);
  const query = await searchParams;

  const address = pickLocalized(
    locale,
    settings.office_address_en,
    settings.office_address_am
  );
  const hours = pickLocalized(
    locale,
    settings.working_hours_en,
    settings.working_hours_am
  );

  const lat = settings.map_lat || 9.6795;
  const lng = settings.map_lng || 39.5326;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    lng - 0.04
  }%2C${lat - 0.03}%2C${lng + 0.04}%2C${lat + 0.03}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader locale={locale} settings={settings} />

      <main className="flex-1">
        <PageHero
          title={dict.contact.title}
          subtitle={dict.contact.subtitle}
          breadcrumbLabel={dict.contact.title}
          homeLabel={dict.nav.home}
          imageUrl={settings.about_image_url || "/images/debre-birhan-skyline.jpg"}
        />

        <section className="py-14 md:py-20 bg-[#F3F2ED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Information & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#172D3D] text-white rounded-2xl p-7 shadow-lg space-y-6">
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-white">
                    {dict.contact.infoHeading}
                  </h2>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {dict.contact.infoIntro}
                  </p>
                </div>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#C69A55]/15 border border-[#C69A55]/30 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#C69A55]" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#C69A55]">
                        {dict.contact.locationLabel}
                      </span>
                      <span className="text-slate-100">{address}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#C69A55]/15 border border-[#C69A55]/30 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#C69A55]" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#C69A55]">
                        {dict.contact.phoneLabel}
                      </span>
                      <span className="text-slate-100">{settings.phone}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#C69A55]/15 border border-[#C69A55]/30 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#C69A55]" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#C69A55]">
                        {dict.contact.emailLabel}
                      </span>
                      <span className="text-slate-100">{settings.email}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#C69A55]/15 border border-[#C69A55]/30 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[#C69A55]" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#C69A55]">
                        {dict.contact.hoursLabel}
                      </span>
                      <span className="text-slate-100">{hours}</span>
                    </div>
                  </li>
                </ul>

                <div className="rounded-lg bg-[#0F1F2B] border border-white/10 p-3.5 flex items-start gap-2.5 text-xs text-slate-300">
                  <Info className="w-4 h-4 text-[#C69A55] shrink-0 mt-0.5" />
                  <p>{dict.contact.pendingContactNotice}</p>
                </div>
              </div>

              {/* Debre Birhan Map */}
              <div className="bg-white rounded-2xl border border-[#E6E4DC] overflow-hidden shadow-sm">
                <div className="px-5 py-3.5 border-b border-[#E6E4DC] flex items-center justify-between">
                  <span className="font-heading text-sm font-bold text-[#172D3D]">
                    {dict.contact.mapTitle}
                  </span>
                  <span className="text-xs text-[#4A5560]">
                    {lat.toFixed(4)}° N, {lng.toFixed(4)}° E
                  </span>
                </div>
                <div className="relative h-64 w-full bg-[#E6E4DC]">
                  <iframe
                    title={dict.contact.mapTitle}
                    src={osmEmbedUrl}
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactFormClient
                locale={locale}
                services={services}
                settings={settings}
                initialService={query.service || "general"}
                initialSubject={query.subject || ""}
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} settings={settings} />
    </div>
  );
}
