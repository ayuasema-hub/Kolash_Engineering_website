import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  heading: string;
  subtitle: string;
  buttonLabel: string;
  href?: string;
  imageUrl?: string;
}

export function CtaBanner({
  heading,
  subtitle,
  buttonLabel,
  href = "/contact",
  imageUrl = "/images/debre-birhan-skyline.jpg",
}: CtaBannerProps) {
  return (
    <section className="relative bg-[#172D3D] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={imageUrl}
          alt="Corporate engineering backdrop"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F1F2B]/95 via-[#172D3D]/90 to-[#172D3D]/80"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white leading-tight">
            {heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed">
            {subtitle}
          </p>
        </div>

        <Link
          href={href}
          className="shrink-0 inline-flex items-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-sm px-6 py-3.5 transition-colors shadow-lg"
        >
          <span>{buttonLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
