import { LOCALES } from "./i18n/config";

export const origin = "https://dreamly.art";
const sections = ["dreams", "horoscope", "tarot"];
export const files = new Set(["shared", ...LOCALES.flatMap(lang =>
  [...sections, "other"].map(section => lang + "-" + section)
)]);

// Read only the site's own Next.js sitemap. Keep XML escaping and lastmod intact.
export function splitMaps(xml: string) {
  if (!xml.trimEnd().endsWith("</urlset>")) throw Error("Incomplete sitemap");
  const groups: Record<string, string[]> = {};
  for (const match of xml.matchAll(/<url>\s*(<loc>([^<]+)<\/loc>)(?:\s*(<lastmod>[^<]+<\/lastmod>))?/g)) {
    const url = new URL(match[2]);
    if (url.origin !== origin) throw Error("Unexpected sitemap origin");
    const parts = url.pathname.split("/").slice(1);
    const lang = LOCALES.find(l => parts[0] === l) ?? "en";
    const section = parts[lang === "en" ? 0 : 1];
    const file = section === "dream" ? "shared" :
      lang + "-" + (sections.includes(section) ? section : "other");
    (groups[file] ??= []).push(match[1] + (match[3] ?? ""));
  }
  if (!groups["en-dreams"] || Object.values(groups).flat().length !== xml.split("<url>").length - 1)
    throw Error("Unexpected sitemap format");
  return groups;
}

export function renderMap(groups: Record<string, string[]>, file: string) {
  const index = file === "index";
  const tag = index ? "sitemapindex" : "urlset";
  const entries = index
    ? Object.keys(groups).sort().map(key => "<sitemap><loc>" + origin + "/sitemap-bing-" + key + ".xml</loc></sitemap>")
    : groups[file]?.map(entry => "<url>" + entry + "</url>");
  if (!entries?.length) return null;
  return '<?xml version="1.0" encoding="UTF-8"?>\n<' + tag +
    ' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries.join("\n") + "\n</" + tag + ">";
}
