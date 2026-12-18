import { cookies } from "next/headers";
import type { Locale } from "@/types/database";

export const LOCALE_COOKIE_NAME = "kolash_locale";

export async function getCurrentLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  return raw === "am" ? "am" : "en";
}

export { pickLocalized, pickLocalizedArray } from "./utils";
