import { NextResponse } from "next/server";
import { earliestWorldDay, featuredId, featuredSubject, readPublicFeatured, readFeatured } from "@/lib/featuredHoroscope";
import { canReadFeatured, FeaturedAccessError, openFeatured } from "@/lib/featuredHoroscopeAccess";
import { featuredAyetExpiry } from "@/lib/featuredHoroscopeAyet";
import { horoscopeActor, finishAccess } from "@/lib/horoscope/access-http";
import { HoroscopeAccessError } from "@/lib/horoscope/access";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };

export async function GET(request: Request) {
  try {
    const params = new URL(request.url).searchParams;
    const day = params.get("day");
    if (day !== null) {
      try { featuredId(day); } catch { return NextResponse.json({ error: "INVALID_DAY" }, { status: 400, headers }); }
      if (day > earliestWorldDay()) return NextResponse.json({ forecast: null }, { headers });
    }
    const forecast = await readPublicFeatured(day ?? earliestWorldDay(), params.get("locale") === "ja" ? "ja" : "en");
    return NextResponse.json({ forecast }, { headers });
  } catch (error) {
    console.error("featured horoscope latest", error);
    return NextResponse.json({ error: "UNAVAILABLE" }, { status: 503, headers });
  }
}

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 256) throw new FeaturedAccessError(400, "INVALID_REQUEST");
    const body = JSON.parse(raw) as { day?: unknown; accessOnly?: boolean };
    const day = String(body?.day ?? "");
    try { featuredId(day); } catch { throw new FeaturedAccessError(400, "INVALID_REQUEST"); }
    if (day > earliestWorldDay()) throw new FeaturedAccessError(404, "NOT_FOUND");
    const accessOnly = body.accessOnly === true;
    const item = accessOnly ? await readPublicFeatured(day) : await readFeatured(day);
    if (!item) throw new FeaturedAccessError(404, "NOT_FOUND");
    const result = accessOnly ? { readingAccess: true } : { forecast: item };
    const { actor, newGuestId } = await horoscopeActor(request);
    if ("guestId" in actor && !newGuestId) {
      const expiresAtMs = featuredAyetExpiry(request, day, featuredSubject(actor));
      if (expiresAtMs) {
        if (await canReadFeatured(actor, day)) return NextResponse.json(result, { headers });
        const remaining = expiresAtMs - Date.now();
        if (remaining > 0) return NextResponse.json({ ...result, rewardRemainingMs: remaining }, { headers });
      }
    }
    await openFeatured(actor, day);
    return finishAccess(NextResponse.json(result, { headers }), newGuestId);
  } catch (error) {
    const known = error instanceof FeaturedAccessError || error instanceof HoroscopeAccessError;
    const status = known ? error.status : error instanceof SyntaxError ? 400 : 503;
    return NextResponse.json({ code: known ? error.code : "UNAVAILABLE" }, { status, headers });
  }
}
