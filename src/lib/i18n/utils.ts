import type { Locale } from "@/types/database";

export function pickLocalized(
  locale: Locale,
  enText: string,
  amText: string
): string {
  return locale === "am" && amText.trim().length > 0 ? amText : enText;
}

export function pickLocalizedArray(
  locale: Locale,
  enArr: string[],
  amArr: string[]
): string[] {
  return locale === "am" && amArr.length > 0 ? amArr : enArr;
}
