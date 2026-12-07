import { NextResponse } from "next/server";
import { requireAdmin } from "../../_lib/auth";
import { adminDb } from "../../_lib/firebaseAdmin";
import { readAdminAnalysisAttempts } from "../../_lib/analysisAttempts";

export async function GET(req: Request) {
  try { await requireAdmin(req); }
  catch { return NextResponse.json({ error: "Forbidden" }, { status: 403 }); }
  try {
    const rows = await readAdminAnalysisAttempts(adminDb(), 150);
    return NextResponse.json({ rows }, { headers: { "Cache-Control": "private, no-store" } });
  } catch { return NextResponse.json({ error: "Could not load attempts" }, { status: 500 }); }
}
