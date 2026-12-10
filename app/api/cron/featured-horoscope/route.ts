import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { requireCronSecret } from "@/app/api/admin/_lib/gsc";
import { adminFirestore } from "@/lib/firebaseAdmin";
import { earliestWorldDay } from "@/lib/featuredHoroscope";
import { generateFeatured, publishFeaturedOnce } from "@/lib/featuredHoroscopeGenerate";
import { SIGNS } from "@/lib/horoscope/model";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

export async function GET(request: Request) {
  try {
    requireCronSecret(request);
    const day = earliestWorldDay();
    const ref = adminFirestore().collection("featured_horoscopes").doc(day);
    const result = await publishFeaturedOnce(ref, () => generateFeatured(day, SIGNS[randomInt(SIGNS.length)]));
    return NextResponse.json({ day, ...result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    const status = message === "UNAUTHENTICATED" ? 401 : message.includes("not configured") ? 503 : 500;
    if (status === 500) console.error("featured horoscope cron", error);
    return NextResponse.json({ error: status === 401 ? "UNAUTHENTICATED" : "UNAVAILABLE" }, { status });
  }
}
