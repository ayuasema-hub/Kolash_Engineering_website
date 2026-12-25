import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, Globe } from "lucide-react";
import { KolashLogo } from "@/components/brand/KolashLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pickLocalized } from "@/lib/i18n/locale";
import type { CompanySettings, Locale } from "@/types/database";

interface SiteFooterProps {
  locale: Locale;
  settings: CompanySettings;
}

export function SiteFooter({ locale, settings }: SiteFooterProps) {
  const dict = getDictionary(locale, settings);
  const location = pickLocalized(locale, settings.location_en, settings.location_am);
  const slogan = pickLocalized(locale, settings.slogan_en, settings.slogan_am);

  const socialLinks = [
    { label: "LinkedIn", url: settings.linkedin_url },
    { label: "Facebook", url: settings.facebook_url },
    { label: "Telegram", url: settings.telegram_url },
    { label: "YouTube", url: settings.youtube_url },
  ].filter((s) => Boolean(s.url));

  return (
    <footer className="bg-[#172D3D] text-slate-200 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <KolashLogo variant="dark-bg" showSlogan={false} locale={locale} settings={settings} />
            </Link>
            <p className="text-sm font-medium text-[#C69A55]">{slogan}</p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {pickLocalized(
                locale,
                settings.about_description_en,
                settings.about_description_am
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
              {dict.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-300 hover:text-[#C69A55] transition-colors">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-[#C69A55] transition-colors">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-300 hover:text-[#C69A55] transition-colors">
                  {dict.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-slate-300 hover:text-[#C69A55] transition-colors">
                  {dict.nav.projects}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
              {dict.footer.company}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/team" className="text-slate-300 hover:text-[#C69A55] transition-colors">
                  {dict.nav.team}
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-slate-300 hover:text-[#C69A55] transition-colors">
                  {dict.nav.partners}
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-slate-300 hover:text-[#C69A55] transition-colors">
                  {dict.nav.news}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-[#C69A55] transition-colors">
                  {dict.nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#C69A55] transition-colors pt-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{dict.nav.adminPortal}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
                {dict.footer.contactInfo}
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C69A55] shrink-0 mt-0.5" />
                  <span>{location}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#C69A55] shrink-0 mt-0.5" />
                  <span>{settings.phone}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#C69A55] shrink-0 mt-0.5" />
                  <span>{settings.email}</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5">
                {dict.footer.followUs}
              </h4>
              {socialLinks.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-[#C69A55] text-xs font-medium text-white hover:text-[#172D3D] transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">
                  {locale === "am"
                    ? "የማህበራዊ ሚዲያ አድራሻዎች በአስተዳደር ቅንብሮች ሲገቡ እዚህ ይታያሉ።"
                    : "Verified social channels can be linked via Website Settings in Admin CMS."}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#0F1F2B] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {dict.footer.rightsReserved}</p>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-[#C69A55] transition-colors">
              {dict.footer.privacyPolicy}
            </Link>
            <Link href="/contact" className="hover:text-[#C69A55] transition-colors">
              {dict.footer.termsOfService}
            </Link>
            <LanguageSwitcher locale={locale} compact />
          </div>
        </div>
      </div>
    </footer>
  );
}
