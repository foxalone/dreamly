import { EDITED_AR } from "./legacy-ar";
import { EDITED_DE } from "./legacy-de";
import { EDITED_PT } from "./legacy-pt";
import { EDITED_ES } from "./legacy-es";
import { EDITED_RU } from "./legacy-ru";
import { EDITED_JA } from "./legacy-ja";
import { EDITED_FR } from "./legacy-fr";
import type { DictionaryLocale, Locale } from "../config";
import type { EntryL10nOverride } from "./types";
import { ENTRY_OVERRIDES_AR } from "./ar";
import { ENTRY_OVERRIDES_DE } from "./de";
import { ENTRY_OVERRIDES_ES } from "./es";
import { ENTRY_OVERRIDES_FR } from "./fr";
import { ENTRY_OVERRIDES_IT } from "./it";
import { ENTRY_OVERRIDES_JA } from "./ja";
import { ENTRY_OVERRIDES_PT } from "./pt";
import { ENTRY_OVERRIDES_RU } from "./ru";

export const ENTRY_OVERRIDES: Record<Exclude<DictionaryLocale, "en">, Record<string, EntryL10nOverride>> = {
  es: { ...ENTRY_OVERRIDES_ES, ...EDITED_ES },
  ar: { ...ENTRY_OVERRIDES_AR, ...EDITED_AR },
  pt: { ...ENTRY_OVERRIDES_PT, ...EDITED_PT },
  de: { ...ENTRY_OVERRIDES_DE, ...EDITED_DE },
  ru: { ...ENTRY_OVERRIDES_RU, ...EDITED_RU },
  ja: { ...ENTRY_OVERRIDES_JA, ...EDITED_JA },
  fr: { ...ENTRY_OVERRIDES_FR, ...EDITED_FR },
  it: ENTRY_OVERRIDES_IT,
};

export function getEntryOverride(locale: Locale, slug: string): EntryL10nOverride | undefined {
  if (locale === "en") return undefined;
  return ENTRY_OVERRIDES[locale][slug];
}
