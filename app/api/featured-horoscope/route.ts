import { isLocale } from "@/lib/i18n/config";
import { NextResponse } from "next/server";
import { earliestWorldDay, featuredId, readPublicFeatured } from "@/lib/featuredHoroscope";
import { canReadFeatured, temporaryFeaturedRead, loadGrantedFeatured, FeaturedAccessError, openFeatured } from "@/lib/featuredHoroscopeAccess";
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
    const locale = params.get("locale");
    const forecast = await readPublicFeatured(day ?? earliestWorldDay(), isLocale(locale) ? locale : "en");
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
    const { actor, newGuestId } = await horoscopeActor(request);
    const expiresAtMs = temporaryFeaturedRead(actor, day, request);
    if (expiresAtMs) {
      const permanent = await canReadFeatured(actor, day);
      if (permanent || expiresAtMs > Date.now()) {
        const result = await loadGrantedFeatured(day, accessOnly);
        const remaining = expiresAtMs - Date.now();
        if (permanent) return NextResponse.json(result, { headers });
        if (remaining > 0) return NextResponse.json({ ...result, rewardRemainingMs: remaining }, { headers });
      }
    }
    const result = await openFeatured(actor, day, accessOnly);
    return finishAccess(NextResponse.json(result, { headers }), newGuestId);
  } catch (error) {
    const known = error instanceof FeaturedAccessError || error instanceof HoroscopeAccessError;
    const status = known ? error.status : error instanceof SyntaxError ? 400 : 503;
    return NextResponse.json({ code: known ? error.code : "UNAVAILABLE" }, { status, headers });
  }
}
