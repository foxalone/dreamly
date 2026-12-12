import { NextResponse } from "next/server";
import { adminDb } from "../../admin/_lib/firebaseAdmin";
import { requireSignedInUid } from "../_lib/requireUser";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const token = request.headers.get("Authorization")?.match(/^Bearer (.+)$/i)?.[1];
  const auth = await requireSignedInUid(token);
  if ("error" in auth) return auth.error;

  try {
    const shares = adminDb().collection("shared_dreams").where("ownerUid", "==", auth.uid);
    const [all, active] = await Promise.all([
      shares.count().get(),
      shares.where("deleted", "==", false).count().get(),
    ]);
    return NextResponse.json({
      total: all.data().count,
      active: active.data().count,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return NextResponse.json({ code: "COUNT_UNAVAILABLE" }, { status: 503 });
  }
}
