import { ENTRY_OVERRIDES_JA_BATCH_11 } from "./ja-batch-11";
import { ENTRY_OVERRIDES_JA_BATCH_10 } from "./ja-batch-10";
import { ENTRY_OVERRIDES_JA_BATCH_09 } from "./ja-batch-09";
import { ENTRY_OVERRIDES_JA_BATCH_08 } from "./ja-batch-08";
import { ENTRY_OVERRIDES_JA_BATCH_07 } from "./ja-batch-07";
import { ENTRY_OVERRIDES_JA_BATCH_06 } from "./ja-batch-06";
import { ENTRY_OVERRIDES_JA_BATCH_05 } from "./ja-batch-05";
import { JA_WEB_DREAM_ARTICLES } from "../../jaDreamArticles";
import { getJapaneseDreamUpdatedAt } from "../../jaPilotPaths";
import { MUSIC_CONTENT } from "../../dreams/music-content";
import { MUD_CONTENT } from "../../dreams/mud-content";
import { HURRICANE_CONTENT } from "../../dreams/hurricane-content";
import { ENTRY_OVERRIDES_JA_BATCH_01 } from "./ja-batch-01";
import { ENTRY_OVERRIDES_JA_BATCH_02 } from "./ja-batch-02";
import { ENTRY_OVERRIDES_JA_BATCH_03 } from "./ja-batch-03";
import { ENTRY_OVERRIDES_JA_BATCH_04 } from "./ja-batch-04";
import type { EntryL10nOverride } from "./types";

function trimJaSeoDescription(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 155) return clean;
  const sentences = clean.split("。").filter(Boolean);
  let out = "";
  for (const s of sentences) {
    const candidate = out ? `${out}${s}。` : `${s}。`;
    if (candidate.length <= 155) out = candidate;
    else break;
  }
  if (out) return out;
  return clean.slice(0, 150).replace(/[、，,\s]+$/, "") + "。";
}

function buildJaOverrides(): Record<string, EntryL10nOverride> {
  const overrides: Record<string, EntryL10nOverride> = {};
  for (const [slug, article] of Object.entries(JA_WEB_DREAM_ARTICLES)) {
    const titleCandidate = `【夢占い】${article.name}の意味｜Dreamly`;
    const seoTitle = titleCandidate.length <= 70 ? titleCandidate : `${article.name}の意味｜Dreamly`.slice(0, 70);
    const shortMeaning = (article.summary.split("。")[0] || article.summary) + "。";
    overrides[slug] = {
      shortMeaning,
      seoTitle,
      seoDescription: trimJaSeoDescription(article.summary),
      updatedAt: getJapaneseDreamUpdatedAt(slug) ?? undefined,
      sections: {
        introduction: [article.summary, article.reflection],
        commonScenarios: article.scenes.map((scene) => ({
          title: scene.title,
          meaning: scene.text,
        })),
      },
    };
  }
  return overrides;
}

export const ENTRY_OVERRIDES_JA: Record<string, EntryL10nOverride> = {
  ...buildJaOverrides(),
  music: MUSIC_CONTENT.ja,
  ...MUD_CONTENT.ja,
  hurricane: HURRICANE_CONTENT.ja,
  ...ENTRY_OVERRIDES_JA_BATCH_01,
  ...ENTRY_OVERRIDES_JA_BATCH_02,
  ...ENTRY_OVERRIDES_JA_BATCH_03,
  ...ENTRY_OVERRIDES_JA_BATCH_04,
  ...ENTRY_OVERRIDES_JA_BATCH_05,
  ...ENTRY_OVERRIDES_JA_BATCH_06,
  ...ENTRY_OVERRIDES_JA_BATCH_07,
  ...ENTRY_OVERRIDES_JA_BATCH_08,
  ...ENTRY_OVERRIDES_JA_BATCH_09,
  ...ENTRY_OVERRIDES_JA_BATCH_10,
  ...ENTRY_OVERRIDES_JA_BATCH_11,
};
