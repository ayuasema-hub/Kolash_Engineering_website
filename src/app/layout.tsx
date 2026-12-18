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
import { getCurrentLocale } from "@/lib/i18n/locale";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KOLASH CONSTRUCTION GROUP | Engineering Excellence. Built on Trust.",
    template: "%s | KOLASH CONSTRUCTION GROUP",
  },
  description:
    "Kolash Construction Group is an engineering consultancy based in Debre Birhan, Ethiopia, providing Engineering Consultancy, Architectural Design, Structural Engineering, and Construction Supervision.",
  keywords: [
    "Kolash Construction Group",
    "Engineering Consultancy Debre Birhan",
    "Architectural Design Ethiopia",
    "Structural Engineering Ethiopia",
    "Construction Supervision Debre Birhan",
  ],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "am_ET",
    siteName: "KOLASH CONSTRUCTION GROUP",
    title: "KOLASH CONSTRUCTION GROUP | Engineering Excellence. Built on Trust.",
    description:
      "Engineering consultancy based in Debre Birhan, Ethiopia delivering architectural design, structural engineering, and construction supervision.",
    images: [
      {
        url: "/images/hero-building.jpg",
        width: 1200,
        height: 675,
        alt: "Kolash Construction Group — Engineering Excellence. Built on Trust.",
      },
    ],
  },
};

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
