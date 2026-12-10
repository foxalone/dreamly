import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { japaneseDreamCategories, searchJapaneseDreams } from "@/lib/jaDreamCatalog";
import { getCategoryCopy } from "@/lib/i18n/categories";
import { JA_MESSAGES as t } from "@/lib/i18n/messages/ja";
import DreamTopics from "../_components/DreamTopics";
import { japaneseMetadata } from "../_components/metadata";
import styles from "../pilot.module.css";

export const metadata = japaneseMetadata(
  "/dreams",
  "夢占い辞典｜よく見る夢の意味を場面別に解説｜Dreamly",
  "歯が抜ける夢、追いかけられる夢、地震の夢など、よく検索される夢を場面別に解説します。",
);

type Props = { searchParams: Promise<{ q?: string | string[] }> };

export default async function JapaneseDreamDictionary({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim().slice(0, 160) || "";
  const results = query ? searchJapaneseDreams(query) : [];
  return (
    <main className={styles.main}>
      <section className={styles.hero} aria-labelledby="japanese-dictionary-title">
        <h1 id="japanese-dictionary-title">{t.dictionary.h1}</h1>
        <p>{t.dictionary.lead}</p>
      </section>
      <form action="/ja/dreams" method="get" role="search" className={styles.search}>
        <label htmlFor="dictionary-query">{t.chrome.searchLabel}</label>
        <div>
          <input type="search" id="dictionary-query" name="q" maxLength={160} defaultValue={query} placeholder={t.dictionary.searchPlaceholder} />
          <button type="submit">{t.dictionary.explore}</button>
        </div>
      </form>
      {query ? (
        <section className={styles.topicSection}>
          <h2>「{query}」の検索結果（{results.length}件）</h2>
          {results.length ? <DreamTopics slugs={results} /> : <p>{t.chrome.noMatch}</p>}
          <Link href="/ja/dreams" className={styles.articleAction}>{t.chrome.clearSearch}</Link>
        </section>
      ) : (
        <section className={styles.topicSection} aria-labelledby="dream-categories">
          <h2 id="dream-categories">{t.dictionary.browseTheme}</h2>
          {Array.from(japaneseDreamCategories, ([category, slugs]) => (
            <details key={category} className={styles.category}>
              <summary>{getCategoryCopy("ja", category).label}（{slugs.length}）</summary>
              <DreamTopics slugs={slugs} />
            </details>
          ))}
        </section>
      )}
      <Link href="/ja#dream-form" className={styles.articleAction}>
        AIで自分の夢を読み解く <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </main>
  );
}
