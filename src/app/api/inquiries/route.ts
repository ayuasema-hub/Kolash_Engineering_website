import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth/session";
import { getAdminStore, submitClientInquiry } from "@/lib/data/store";

const inquirySchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required").max(160),
  phone: z.string().trim().max(40).optional().default(""),
  subject: z.string().trim().min(2, "Subject is required").max(200),
  service_slug: z.string().trim().max(80).optional().default("general"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(4000),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = await getAdminStore();
  return NextResponse.json({ inquiries: store.inquiries });
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = inquirySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const saved = await submitClientInquiry(parsed.data);
    return NextResponse.json({ inquiry: saved }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process inquiry" },
      { status: 500 }
    );
  }
}
