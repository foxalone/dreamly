import { createHash } from "node:crypto";
import { unstable_cache } from "next/cache";
import { adminFirestore } from "@/lib/firebaseAdmin";
import { publicMapCity } from "@/lib/map/publicCityStats";

export const runtime = "nodejs";

const readCityStatsVersion = unstable_cache(async () => {
  const snapshot = await adminFirestore().collection("city_emoji_stats")
    .orderBy("updatedAt", "desc").limit(1).select().get();
  const latest = snapshot.docs[0];
  return latest ? `${latest.id}:${latest.updateTime.seconds}:${latest.updateTime.nanoseconds}` : "initial";
}, ["public-map-cities-version"], { revalidate: 180 });

// A cheap revision check refreshes the shared snapshot when a city changes.
// The slower refresh also catches edits to older documents that omit updatedAt.
const readCities = unstable_cache(async (_version: string) => {
  const snapshot = await adminFirestore().collection("city_emoji_stats").limit(5_000).get();
  const cities = snapshot.docs.flatMap((doc) => {
    const city = publicMapCity(doc.id, doc.data());
    return city ? [city] : [];
  });
  const body = JSON.stringify({ cities });
  const etag = `"${createHash("sha256").update(body).digest("hex")}"`;
  return { body, etag };
}, ["public-map-cities-v2"], { revalidate: 21_600 });

export async function GET(request: Request) {
  if (new URL(request.url).search) {
    return Response.json({ code: "MAP_QUERY_NOT_SUPPORTED" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  try {
    const { body, etag } = await readCities(await readCityStatsVersion());
    const headers = {
      "Cache-Control": "public, max-age=120, s-maxage=180, stale-while-revalidate=120, stale-if-error=900",
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      ETag: etag,
    };
    const validators = request.headers.get("If-None-Match")?.split(",").map((value) => value.trim().replace(/^W\//, ""));
    if (validators?.some((value) => value === "*" || value === etag)) {
      return new Response(null, { status: 304, headers });
    }
    return new Response(body, { headers });
  } catch (error) {
    console.error("[map/cities] unable to load city stats", error);
    return Response.json({ code: "MAP_UNAVAILABLE" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
