import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { getMobileDictionary } from "@/lib/mobileDictionary";
import { isLocale, type Locale } from "@/lib/i18n/config";

const indexes = new Map<Locale, { body: Uint8Array<ArrayBuffer>; etag: string }>();

export async function GET(request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response(null, { status: 404 });

  let index = indexes.get(lang);
  if (!index) {
    const { entries, ...catalog } = getMobileDictionary(lang).catalog;
    const body = Uint8Array.from(gzipSync(JSON.stringify({
      ...catalog,
      entries: entries.map(({ sections: _sections, ...entry }) => entry),
    })));
    index = { body, etag: `"${createHash("sha256").update(body).digest("hex")}"` };
    indexes.set(lang, index);
  }
  const headers = {
    "Cache-Control": "public, max-age=0, s-maxage=300, no-transform",
    "Content-Type": "application/octet-stream",
    ETag: index.etag,
  };
  const etags = request.headers.get("If-None-Match")?.split(",").map(value => value.trim().replace(/^W\//, ""));
  if (etags?.some(value => value === "*" || value === index.etag)) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(index.body, { headers });
}
