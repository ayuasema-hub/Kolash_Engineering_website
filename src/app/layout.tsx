import type { Metadata } from "next";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/noto-sans-ethiopic/400.css";
import "@fontsource/noto-sans-ethiopic/500.css";
import "@fontsource/noto-sans-ethiopic/600.css";
import "@fontsource/noto-sans-ethiopic/700.css";
import { getPublicContent } from "@/lib/data/store";
import { getCurrentLocale } from "@/lib/i18n/locale";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  const companyName = settings.company_name_en || "KOLASH CONSTRUCTION GROUP";
  const slogan = settings.slogan_en || "Engineering Excellence. Built on Trust.";
  const description =
    settings.about_description_en ||
    settings.hero_description_en ||
    `${companyName} engineering consultancy.`;
  const icon = settings.favicon_url || settings.logo_url || "/icon.svg";
  const ogImage = settings.hero_image_url || "/images/hero-building.jpg";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${companyName} | ${slogan}`,
      template: `%s | ${companyName}`,
    },
    description,
    keywords: [
      companyName,
      `Engineering Consultancy ${settings.location_en}`,
      "Architectural Design Ethiopia",
      "Structural Engineering Ethiopia",
      "Construction Supervision",
    ],
    icons: {
      icon,
      shortcut: icon,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      alternateLocale: "am_ET",
      siteName: companyName,
      title: `${companyName} | ${slogan}`,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: `${companyName} — ${slogan}`,
        },
      ],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getCurrentLocale();

  return (
    <html lang={locale}>
      <body className="min-h-screen flex flex-col bg-white text-[#343A40] antialiased">
        {children}
      </body>
    </html>
  );
}
