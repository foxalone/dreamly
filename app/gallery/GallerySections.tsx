"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import DreamOriginGlobe from "@/app/app/shared/DreamOriginGlobe";
import DreamImageFrame from "@/app/components/DreamImageFrame";
import type { GalleryOrigin } from "@/lib/dreamImageGallery";
import { dreamImageCopy } from "@/lib/i18n/dreamImage";
import { dreamersGalleryCopy } from "@/lib/i18n/dreamersGallery";
import { useMessages } from "@/lib/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/config";
import { GalleryHeartButton } from "./GalleryHearts";

type Illustration = { id: string; origin?: GalleryOrigin | null };
type Page = { images: Illustration[]; next: string | null };
export default function GallerySections({ locale, dictionary }: { locale: Locale; dictionary: ReactNode }) {
  const [dreamers, setDreamers] = useState(false);
  const copy = dreamersGalleryCopy[locale];

  return <>
    <div className="mx-auto mt-6 flex w-fit max-w-full gap-1 rounded-2xl border border-[var(--dd-border)] bg-[var(--dd-surface-soft)] p-1">
      {[copy.dictionary, copy.dreamers].map((label, index) => {
        const selected = dreamers === (index === 1);
        return <button key={label} type="button" aria-pressed={selected} onClick={() => setDreamers(index === 1)}
          className={`min-h-10 rounded-xl px-4 py-2 text-sm font-semibold transition sm:px-7 ${selected ? "bg-violet-700 text-white" : "text-[var(--dd-muted)] hover:text-[var(--dd-text)]"}`}>
          {label}
        </button>;
      })}
    </div>
    <div hidden={dreamers}>{dictionary}</div>
    {dreamers && <CommunityGallery locale={locale} />}
  </>;
}

async function fetchPage(cursor: string | null, signal?: AbortSignal): Promise<Page> {
  const url = "/api/gallery/dreams?hearts=visible" + (cursor ? `&cursor=${encodeURIComponent(cursor)}` : "");
  const response = await fetch(url, { signal, credentials: "omit" });
  if (!response.ok) throw new Error("GALLERY_UNAVAILABLE");
  return response.json();
}

function CommunityGallery({ locale }: { locale: Locale }) {
  const copy = dreamersGalleryCopy[locale];
  const imageCopy = dreamImageCopy[locale];
  const mapLabel = useMessages().nav.map;
  const [page, setPage] = useState<Page>({ images: [], next: null });
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [reactionFailed, setReactionFailed] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const detail = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchPage(null, controller.signal).then(setPage).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (selected && !detail.current?.open) detail.current?.showModal();
  }, [selected]);

  async function loadMore() {
    if (loading) return;
    setLoading(true);
    setFailed(false);
    try {
      const next = await fetchPage(page.next);
      setPage(current => ({
        images: page.next ? [...current.images, ...next.images] : next.images,
        next: next.next,
      }));
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return <section className="mt-8" aria-label={copy.dreamers}>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {page.images.map(image => {
        return <article key={image.id} className="group relative overflow-hidden rounded-[1.15rem] bg-[var(--dd-surface-soft)] ring-1 ring-[var(--dd-border)] sm:rounded-[1.35rem]">
          <button type="button" className="block w-full" onClick={() => setSelected(image.id)}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Public thumbnails are already resized by the gallery route. */}
            <img src={`/api/gallery/dreams/${image.id}?thumb=1`} alt={imageCopy.title} loading="lazy" decoding="async"
              className="aspect-[2/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          </button>
          <div className="absolute end-2 top-2">
            <GalleryHeartButton slug={image.id} labels={copy} onError={setReactionFailed} />
          </div>
          <div className="absolute bottom-2 end-2 rounded-full bg-black/45">
            <DreamOriginGlobe cityId={image.origin?.cityId} city={image.origin?.city} country={image.origin?.country}
              coordinates={image.origin?.coordinates ?? null} mapLabel={mapLabel} />
          </div>
        </article>;
      })}
    </div>
    <div className="my-8 text-center text-sm text-[var(--dd-muted)]">
      {loading ? <p role="status">{copy.loading}</p> : failed || reactionFailed ? <p role="alert">{copy.unavailable}</p>
        : !page.images.length && !page.next ? <p>{copy.empty}</p> : null}
      {!loading && (failed || page.next) && <button type="button" className="dream-btn dream-btn--neutral mt-3" onClick={() => void loadMore()}>
        {failed ? copy.retry : copy.more}
      </button>}
    </div>
    {selected && <dialog ref={detail} aria-labelledby="gallery-dream-title" onClose={() => setSelected(null)}
      className="m-auto w-[min(92vw,30rem)] max-h-[92dvh] overflow-auto rounded-3xl border border-purple-500/30 bg-[var(--card)] p-5 text-center text-[var(--text)] shadow-2xl backdrop:bg-black/70">
      <button type="button" aria-label={imageCopy.close} onClick={() => detail.current?.close()}
        className="absolute end-3 top-3 grid size-9 place-items-center rounded-full text-[var(--muted)] hover:bg-purple-500/15"><X size={20} aria-hidden /></button>
      <h2 id="gallery-dream-title" className="px-9 text-xl font-semibold">{imageCopy.title}</h2>
      <DreamImageFrame src={`/api/gallery/dreams/${selected}`} alt={imageCopy.title} />
    </dialog>}
  </section>;
}
