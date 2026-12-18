import { NextResponse } from "next/server";
import { LOCALE_COOKIE_NAME } from "@/lib/i18n/locale";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { locale?: string };
    const locale = body.locale === "am" ? "am" : "en";
    const response = NextResponse.json({ locale });
    response.cookies.set(LOCALE_COOKIE_NAME, locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
