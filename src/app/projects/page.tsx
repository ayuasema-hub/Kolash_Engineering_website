import type { Metadata } from "next";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ProjectsGalleryClient } from "@/components/sections/ProjectsGalleryClient";
import { getPublicContent } from "@/lib/data/store";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getCurrentLocale } from "@/lib/i18n/locale";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore completed and ongoing engineering projects and illustrative portfolio showcases by Kolash Construction Group.",
};

export default async function ProjectsPage() {
  const locale = await getCurrentLocale();
  const dict = getDictionary(locale);
  const { settings, projects } = await getPublicContent();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader locale={locale} />

      <main className="flex-1">
        <PageHero
          title={dict.projects.title}
          subtitle={dict.projects.subtitle}
          breadcrumbLabel={dict.projects.title}
          homeLabel={dict.nav.home}
          imageUrl="/images/project-admin-office.jpg"
        />

        <section className="py-14 md:py-20 bg-[#F3F2ED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProjectsGalleryClient locale={locale} projects={projects} />
          </div>
        </section>

        <CtaBanner
          heading={dict.home.ctaHeading}
          subtitle={dict.home.ctaSubtitle}
          buttonLabel={dict.home.contactUs}
        />
      </main>

      <SiteFooter locale={locale} settings={settings} />
    </div>
  );
}
