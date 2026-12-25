import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Info, Layers, MapPin } from "lucide-react";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublicContent } from "@/lib/data/store";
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
  const { projects } = await getPublicContent();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title_en,
    description: project.summary_en,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getCurrentLocale();
  const { settings, projects, services } = await getPublicContent();
  const dict = getDictionary(locale, settings);
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const title = pickLocalized(locale, project.title_en, project.title_am);
  const category = pickLocalized(
    locale,
    project.category_en,
    project.category_am
  );
  const location = pickLocalized(
    locale,
    project.location_en,
    project.location_am
  );
  const summary = pickLocalized(locale, project.summary_en, project.summary_am);
  const description = pickLocalized(
    locale,
    project.description_en,
    project.description_am
  );
  const scope = pickLocalizedArray(locale, project.scope_en, project.scope_am);
  const statusLabel =
    project.status === "completed"
      ? dict.projects.statusCompleted
      : dict.projects.statusOngoing;

  const relatedServices = services.filter((s) =>
    project.related_service_slugs.includes(s.slug)
  );

  const galleryImages =
    project.images.length > 0
      ? project.images
      : [
          {
            id: "cover",
            project_id: project.id,
            image_url: project.cover_image_url,
            caption_en: title,
            caption_am: title,
            sort_order: 1,
          },
        ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader locale={locale} settings={settings} />

      <main className="flex-1">
        <PageHero
          title={title}
          subtitle={summary}
          breadcrumbLabel={title}
          homeLabel={dict.nav.home}
          imageUrl={project.cover_image_url}
        />

        <section className="py-14 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#172D3D] hover:text-[#C69A55] mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{dict.projects.backToProjects}</span>
            </Link>

            {project.is_demo && (
              <div className="mb-8 rounded-xl bg-[#F3F2ED] border border-[#C69A55]/50 p-4 flex items-start gap-3 text-sm text-[#343A40]">
                <Info className="w-5 h-5 text-[#C69A55] shrink-0 mt-0.5" />
                <p>{dict.projects.demoNotice}</p>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-8 space-y-8">
                {/* Main Image + Gallery */}
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-lg border border-[#E6E4DC]">
                    <Image
                      src={project.cover_image_url}
                      alt={title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover"
                    />
                  </div>

                  {galleryImages.length > 1 && (
                    <div>
                      <h2 className="font-heading text-lg font-bold text-[#172D3D] mb-3">
                        {dict.projects.galleryLabel}
                      </h2>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {galleryImages.map((img) => (
                          <div
                            key={img.id}
                            className="rounded-xl overflow-hidden border border-[#E6E4DC] bg-[#F3F2ED]"
                          >
                            <div className="relative aspect-[16/10]">
                              <Image
                                src={img.image_url}
                                alt={pickLocalized(
                                  locale,
                                  img.caption_en,
                                  img.caption_am
                                )}
                                fill
                                sizes="(max-width: 640px) 50vw, 22vw"
                                className="object-cover"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h2 className="font-heading text-2xl font-extrabold text-[#172D3D]">
                    {title}
                  </h2>
                  <p className="text-base text-[#4A5560] leading-relaxed whitespace-pre-line">
                    {description}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F3F2ED] border border-[#E6E4DC] p-7">
                  <h3 className="font-heading text-xl font-bold text-[#172D3D] mb-4">
                    {dict.projects.scopeLabel}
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

              <aside className="lg:col-span-4 space-y-6">
                <div className="rounded-2xl bg-[#172D3D] text-white p-7 space-y-5 shadow-lg">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C69A55]">
                      {dict.projects.categoryLabel}
                    </span>
                    <p className="mt-1 font-heading font-bold text-base">{category}</p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C69A55]">
                      {dict.projects.locationLabel}
                    </span>
                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-200">
                      <MapPin className="w-4 h-4 text-[#C69A55]" />
                      {location}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C69A55]">
                      {dict.projects.statusLabel}
                    </span>
                    <div className="mt-2">
                      <span
                        className={`inline-block px-3 py-1 rounded text-xs font-bold uppercase ${
                          project.status === "completed"
                            ? "bg-emerald-600 text-white"
                            : "bg-[#C69A55] text-[#172D3D]"
                        }`}
                      >
                        {statusLabel}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <Link
                      href={`/contact?subject=${encodeURIComponent(title)}`}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-sm px-5 py-3 transition-colors"
                    >
                      <span>{dict.projects.discussProject}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {relatedServices.length > 0 && (
                  <div className="rounded-2xl border border-[#E6E4DC] bg-[#F3F2ED]/60 p-6">
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#172D3D] mb-4 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#C69A55]" />
                      <span>{dict.projects.relatedServicesLabel}</span>
                    </h3>
                    <div className="space-y-2">
                      {relatedServices.map((srv) => (
                        <Link
                          key={srv.id}
                          href={`/services/${srv.slug}`}
                          className="flex items-center justify-between px-4 py-3 rounded-lg bg-white hover:border-[#C69A55] border border-[#E6E4DC] text-sm font-semibold text-[#172D3D] transition-colors"
                        >
                          <span>
                            {pickLocalized(locale, srv.title_en, srv.title_am)}
                          </span>
                          <ArrowRight className="w-4 h-4 text-[#C69A55]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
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
