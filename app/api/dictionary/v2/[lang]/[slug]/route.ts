import { getMobileDictionary } from "@/lib/mobileDictionary";
import { isLocale } from "@/lib/i18n/config";

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !/^[a-z0-9-]{1,120}$/.test(slug)) return new Response(null, { status: 404 });

  const entry = getMobileDictionary(lang).bySlug.get(slug);
  if (!entry) return new Response(null, { status: 404 });
  return Response.json({ locale: lang, slug, sections: entry.sections }, {
    headers: { "Cache-Control": "public, max-age=300, s-maxage=300" },
  });
}
