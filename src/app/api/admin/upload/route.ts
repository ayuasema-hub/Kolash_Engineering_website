import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { NextResponse } from "next/server";
import { canManageAdminResource, getAdminSession } from "@/lib/auth/session";
import { addMediaAsset } from "@/lib/data/store";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServiceClient } from "@/lib/supabase/server";
import type { MediaAsset } from "@/types/database";

const ALLOWED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
  "image/gif",
  "image/x-icon",
  "image/vnd.microsoft.icon",
]);
const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!canManageAdminResource(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const category = String(
      formData.get("category") || "general"
    ) as MediaAsset["category"];
    const alt_en = String(formData.get("alt_en") || "");
    const alt_am = String(formData.get("alt_am") || "");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File is required." }, { status: 400 });
    }

    if (!ALLOWED_MIME.has(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WebP, and SVG images are supported." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds 5MB upload limit." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = path.extname(file.name) || ".jpg";
    const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 6)}${ext.replace(
      /[^a-zA-Z0-9.]/g,
      ""
    )}`;

    let publicUrl = `/uploads/${safeName}`;

    if (isSupabaseConfigured()) {
      const supabase = createSupabaseServiceClient();
      if (supabase) {
        const storagePath = `${category}/${safeName}`;
        const { error: uploadError } = await supabase.storage
          .from("kolash-media")
          .upload(storagePath, buffer, {
            contentType: file.type,
            upsert: false,
          });
        if (!uploadError) {
          const { data } = supabase.storage
            .from("kolash-media")
            .getPublicUrl(storagePath);
          publicUrl = data.publicUrl;
        }
      }
    } else {
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(path.join(uploadDir, safeName), buffer);
    }

    const asset = await addMediaAsset(
      {
        file_name: file.name,
        url: publicUrl,
        mime_type: file.type,
        size_bytes: file.size,
        alt_en: alt_en || file.name,
        alt_am: alt_am || file.name,
        category,
      },
      session!.email
    );

    return NextResponse.json({ asset }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to upload asset." },
      { status: 500 }
    );
  }
}
