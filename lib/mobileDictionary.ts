import { buildAndroidDictionary } from "./androidDictionary";
import type { Locale } from "./i18n/config";

type Catalog = ReturnType<typeof buildAndroidDictionary>;
const dictionaries = new Map<Locale, { catalog: Catalog; bySlug: Map<string, Catalog["entries"][number]> }>();

export function getMobileDictionary(locale: Locale) {
  let dictionary = dictionaries.get(locale);
  if (!dictionary) {
    const catalog = buildAndroidDictionary(locale);
    dictionary = { catalog, bySlug: new Map(catalog.entries.map(entry => [entry.slug, entry])) };
    dictionaries.set(locale, dictionary);
  }
  return dictionary;
}
