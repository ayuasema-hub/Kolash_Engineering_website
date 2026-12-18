import { NextResponse } from "next/server";
import { canManageAdminResource, getAdminSession } from "@/lib/auth/session";
import {
  deleteEmployee,
  deleteInquiry,
  deleteMediaAsset,
  deleteNewsArticle,
  deletePartner,
  deleteProject,
  updateCompanySettings,
  updateInquiry,
  upsertEmployee,
  upsertNewsArticle,
  upsertPartner,
  upsertProject,
  upsertService,
  upsertTranslation,
  upsertUserProfile,
} from "@/lib/data/store";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!canManageAdminResource(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      resource: string;
      action: "upsert" | "delete" | "update_status";
      payload: Record<string, unknown>;
    };

    const { resource, action, payload } = body;
    const actor = session!.email;

    if (resource === "settings" && action === "upsert") {
      if (!canManageAdminResource(session, ["super_admin", "admin"])) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      const updated = await updateCompanySettings(payload, actor);
      return NextResponse.json({ data: updated });
    }

    if (resource === "projects") {
      if (action === "delete") {
        await deleteProject(String(payload.id), actor);
        return NextResponse.json({ ok: true });
      }
      const saved = await upsertProject(payload as never, actor);
      return NextResponse.json({ data: saved });
    }

    if (resource === "services" && action === "upsert") {
      const saved = await upsertService(payload as never, actor);
      return NextResponse.json({ data: saved });
    }

    if (resource === "employees") {
      if (action === "delete") {
        await deleteEmployee(String(payload.id), actor);
        return NextResponse.json({ ok: true });
      }
      const saved = await upsertEmployee(payload as never, actor);
      return NextResponse.json({ data: saved });
    }

    if (resource === "partners") {
      if (action === "delete") {
        await deletePartner(String(payload.id), actor);
        return NextResponse.json({ ok: true });
      }
      const saved = await upsertPartner(payload as never, actor);
      return NextResponse.json({ data: saved });
    }

    if (resource === "news") {
      if (action === "delete") {
        await deleteNewsArticle(String(payload.id), actor);
        return NextResponse.json({ ok: true });
      }
      const saved = await upsertNewsArticle(payload as never, actor);
      return NextResponse.json({ data: saved });
    }

    if (resource === "inquiries") {
      if (action === "delete") {
        await deleteInquiry(String(payload.id), actor);
        return NextResponse.json({ ok: true });
      }
      if (action === "update_status") {
        const updated = await updateInquiry(
          String(payload.id),
          payload.status as never,
          String(payload.notes || ""),
          actor
        );
        return NextResponse.json({ data: updated });
      }
    }

    if (resource === "media" && action === "delete") {
      await deleteMediaAsset(String(payload.id), actor);
      return NextResponse.json({ ok: true });
    }

    if (resource === "translations" && action === "upsert") {
      const saved = await upsertTranslation(payload as never, actor);
      return NextResponse.json({ data: saved });
    }

    if (resource === "users" && action === "upsert") {
      if (!canManageAdminResource(session, ["super_admin", "admin"])) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      const saved = await upsertUserProfile(payload as never, actor);
      return NextResponse.json({ data: saved });
    }

    return NextResponse.json(
      { error: "Unsupported resource or action" },
      { status: 400 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Operation failed" },
      { status: 500 }
    );
  }
}
