import { unstable_cache } from "next/cache";
import { files, origin, renderMap, splitMaps } from "@/lib/bingMaps";

// Share one compact inventory across all maps, without extra Firestore queries.
const inventory = unstable_cache(async () => {
  const response = await fetch(origin + "/sitemap.xml", {
    cache: "no-store", signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw Error("Sitemap unavailable");
  return splitMaps(await response.text());
}, ["bing-maps-v1"], { revalidate: 3600 });

export async function GET(_request: Request, context: { params: Promise<{ file: string }> }) {
  const { file } = await context.params;
  if (file !== "index" && !files.has(file)) return new Response(null, { status: 404 });
  try {
    const xml = renderMap(await inventory(), file);
    if (!xml) return new Response(null, { status: 404 });
    return new Response(xml, { headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=600",
    } });
  } catch {
    return new Response(null, { status: 503, headers: { "Retry-After": "300" } });
  }
}
