import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  homeLabel: string;
  imageUrl?: string;
}

export function PageHero({
  title,
  subtitle,
  breadcrumbLabel,
  homeLabel,
  imageUrl = "/images/hero-building.jpg",
}: PageHeroProps) {
  return (
    <section className="relative bg-[#172D3D] overflow-hidden border-b-4 border-[#C69A55]">
      <div className="absolute inset-0">
        <Image
          src={imageUrl}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#172D3D] via-[#172D3D]/90 to-[#172D3D]/60"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C69A55] mb-3"
        >
          <Link href="/" className="hover:underline">
            {homeLabel}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-200">{breadcrumbLabel}</span>
        </nav>

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          {title}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
