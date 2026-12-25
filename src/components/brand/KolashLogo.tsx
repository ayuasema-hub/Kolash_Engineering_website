import React from "react";
import { pickLocalized } from "@/lib/i18n/utils";
import type { CompanySettings, Locale } from "@/types/database";

interface KolashSymbolProps {
  className?: string;
  variant?: "dark-bg" | "light-bg";
  size?: number;
  logoUrl?: string | null;
  alt?: string;
}

/**
 * Architectural geometric monogram inspired by the letter K,
 * or a custom uploaded brand emblem when configured in Admin Settings.
 */
export function KolashSymbol({
  className = "",
  variant = "dark-bg",
  size = 42,
  logoUrl = null,
  alt = "Brand logo",
}: KolashSymbolProps) {
  if (logoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logoUrl}
        alt={alt}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={`object-contain shrink-0 ${className}`}
      />
    );
  }

  const pillarFill = variant === "dark-bg" ? "#FFFFFF" : "#172D3D";
  const accentFill = "#C69A55";
  const innerStroke = variant === "dark-bg" ? "#172D3D" : "#FFFFFF";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left main structural column */}
      <path d="M8 8L15 5V42H8V8Z" fill={accentFill} />
      {/* Secondary stepped column */}
      <path d="M17.5 11.5L23.5 9V42H17.5V11.5Z" fill={pillarFill} />
      {/* Upper diagonal architectural wing */}
      <path d="M23.5 23.5L38.5 9H44L27.5 25.5L23.5 23.5Z" fill={pillarFill} />
      {/* Lower diagonal structural cantilever in Construction Gold */}
      <path d="M23.5 24.5L43 42H34.5L23.5 31.5V24.5Z" fill={accentFill} />
      {/* Crisp architectural seam */}
      <path d="M23.5 23.5L28 28" stroke={innerStroke} strokeWidth="0.75" strokeOpacity="0.4" />
    </svg>
  );
}

interface KolashLogoProps {
  variant?: "dark-bg" | "light-bg";
  showSlogan?: boolean;
  compact?: boolean;
  className?: string;
  locale?: Locale;
  settings?: Partial<CompanySettings>;
}

export function KolashLogo({
  variant = "dark-bg",
  showSlogan = false,
  compact = false,
  className = "",
  locale = "en",
  settings,
}: KolashLogoProps) {
  const primaryText = variant === "dark-bg" ? "text-white" : "text-[#172D3D]";
  const sloganText = variant === "dark-bg" ? "text-slate-300" : "text-[#4A5560]";

  const brandTitle =
    (settings &&
      pickLocalized(
        locale,
        settings.brand_title_en || "",
        settings.brand_title_am || ""
      )) ||
    "KOLASH";

  const brandSubtitle =
    (settings &&
      pickLocalized(
        locale,
        settings.brand_subtitle_en || "",
        settings.brand_subtitle_am || ""
      )) ||
    "CONSTRUCTION GROUP";

  const slogan =
    (settings &&
      pickLocalized(locale, settings.slogan_en || "", settings.slogan_am || "")) ||
    "Engineering Excellence. Built on Trust.";

  const fullName =
    (settings &&
      pickLocalized(
        locale,
        settings.company_name_en || "",
        settings.company_name_am || ""
      )) ||
    `${brandTitle} ${brandSubtitle}`.trim();

  const logoUrl = settings?.logo_url || null;
  const displayMode = settings?.logo_display_mode || "symbol_and_text";

  if (logoUrl && displayMode === "image_only") {
    return (
      <div className={`inline-flex items-center select-none ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoUrl}
          alt={fullName}
          className={`${compact ? "h-9" : "h-11"} w-auto max-w-[210px] object-contain`}
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <KolashSymbol
        variant={variant}
        size={compact ? 36 : 44}
        logoUrl={logoUrl}
        alt={fullName}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading font-extrabold tracking-[0.06em] ${
            compact ? "text-lg" : "text-[22px]"
          } ${primaryText}`}
        >
          {brandTitle}
        </span>
        {brandSubtitle && (
          <span
            className={`font-heading font-bold uppercase tracking-[0.14em] text-[#C69A55] ${
              compact ? "text-[9px] mt-0.5" : "text-[10.5px] mt-1"
            }`}
          >
            {brandSubtitle}
          </span>
        )}
        {showSlogan && slogan && (
          <span className={`text-[10px] tracking-wide mt-1 ${sloganText}`}>
            {slogan}
          </span>
        )}
      </div>
    </div>
  );
}
