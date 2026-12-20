import { NextResponse } from "next/server";
import { adminDb } from "../../admin/_lib/firebaseAdmin";
import { requireSignedInUid } from "../_lib/requireUser";
import { journalPage, journalTotals, parseCursor, sections, type Section } from "@/lib/journalPages";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };

export async function POST(request: Request) {
  const auth = await requireSignedInUid(request.headers.get("authorization")?.match(/^Bearer (.+)$/i)?.[1]);
  if ("error" in auth) return auth.error;
  const body = await request.json().catch(() => null);
  const section = body?.section as Section;
  const start = sections.includes(section) ? parseCursor(section, body.cursor) : null;
  if (!start) return NextResponse.json({ error: "INVALID_PAGE" }, { status: 400, headers });
  try {
    const db = adminDb();
    const [page, totals] = await Promise.all([
      body.totalsOnly === true ? { items: [], next: null } : journalPage(db, auth.uid, section, start, body.native === true),
      body.cursor == null ? journalTotals(db, auth.uid) : null,
    ]);
    return NextResponse.json({ ...page, totals }, { headers });
  } catch {
    return NextResponse.json({ error: "JOURNAL_UNAVAILABLE" }, { status: 503, headers });
  }
}
