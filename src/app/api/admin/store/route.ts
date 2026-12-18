import { NextResponse } from "next/server";
import { canManageAdminResource, getAdminSession } from "@/lib/auth/session";
import { getAdminStore } from "@/lib/data/store";

export async function GET() {
  const session = await getAdminSession();
  if (!canManageAdminResource(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = await getAdminStore();
  return NextResponse.json({ store, session });
}
