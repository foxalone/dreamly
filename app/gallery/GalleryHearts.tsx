"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useRef,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useLocale, useMessages } from "@/lib/i18n/LocaleProvider";
import { formatMessage } from "@/lib/i18n/messages";
import { localePath } from "@/lib/i18n/path";

type HeartsState = {
  counts: Record<string, number>;
  liked: Record<string, boolean>;
};

type HeartsContextValue = HeartsState & {
  toggle: (slug: string, onError?: (failed: boolean) => void) => Promise<void>;
  watch: (node: Element, id: string) => () => void;
  busySlug: string | null;
  authReady: boolean;
};

const HeartsContext = createContext<HeartsContextValue | null>(null);

export function GalleryHeartsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const [uid, setUid] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [busySlug, setBusySlug] = useState<string | null>(null);
  const [state, setState] = useState<HeartsState>({
    counts: {},
    liked: {},
  });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setUid(user ? user.uid : null);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const cards = useRef(new Map<Element, string>());
  const observer = useRef<IntersectionObserver | null>(null);
  const visibleCards = useRef(new Set<Element>());
  const changed = useRef(new Set<string>());
  const watch = useCallback((node: Element, id: string) => {
    cards.current.set(node, id);
    observer.current?.observe(node);
    return () => {
      observer.current?.unobserve(node);
      visibleCards.current.delete(node);
      cards.current.delete(node);
    };
  }, []);

  useEffect(() => {
    if (!authReady) return;
    const controller = new AbortController();
    const user = auth.currentUser;
    const visible = visibleCards.current;
    visible.clear();
    const loaded = new Set<string>();
    const edited = new Set<string>();
    changed.current = edited;
    setState({ counts: {}, liked: {} });
    let timer = 0;
    let running = false;

    async function load() {
      if (running || controller.signal.aborted) return;
      running = true;
      try {
        const token = await user?.getIdToken();
        while (!controller.signal.aborted) {
          const ids = [...new Set(Array.from(visible, node => cards.current.get(node))
            .filter((id): id is string => !!id && !loaded.has(id) && !edited.has(id)))].slice(0, 24);
          if (!ids.length) break;
          const query = new URLSearchParams();
          for (const id of ids) query.append("id", id);
          const res = await fetch("/api/gallery/hearts?" + query, {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
            credentials: "same-origin", signal: controller.signal, cache: "no-store",
          });
          if (!res.ok) return;
          const data = await res.json() as HeartsState;
          if (controller.signal.aborted) return;
          ids.forEach(id => loaded.add(id));
          setState(prev => {
            const counts = { ...prev.counts }, liked = { ...prev.liked };
            for (const id of ids) if (!edited.has(id)) {
              counts[id] = data.counts[id] ?? 0;
              liked[id] = data.liked[id] === true;
            }
            return { counts, liked };
          });
        }
      } catch {
        // Retry missing cards when they re-enter the viewport.
      } finally { running = false; }
    }
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio > 0) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(load, 90);
    }, { threshold: 0.01 });
    observer.current = io;
    cards.current.forEach((_, node) => io.observe(node));
    return () => {
      controller.abort();
      io.disconnect();
      observer.current = null;
      window.clearTimeout(timer);
    };
  }, [uid, authReady]);

  const toggle = useCallback(
    async (slug: string, onError?: (failed: boolean) => void) => {
      const user = auth.currentUser;
      if (!authReady || busySlug || (user?.uid ?? null) !== uid) return;

      const session = changed.current;
      session.add(slug);
      onError?.(false);
      const wasLiked = !!state.liked[slug];
      const previousCount = state.counts[slug] ?? 0;
      const nextLiked = !wasLiked;
      const nextCount = Math.max(0, previousCount + (nextLiked ? 1 : -1));

      setBusySlug(slug);
      setState((prev) => ({
        counts: { ...prev.counts, [slug]: nextCount },
        liked: { ...prev.liked, [slug]: nextLiked },
      }));

      try {
        const idToken = user ? await user.getIdToken() : null;
        const res = await fetch("/api/gallery/hearts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ slug, ...(idToken ? { idToken } : {}) }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          count?: number;
          liked?: boolean;
          code?: string;
        };
        if (session !== changed.current) return;
        if (user && (res.status === 401 || data?.code === "AUTH_REQUIRED")) {
          const next = pathname || localePath("/gallery", locale);
          router.push(`${localePath("/signin", locale)}?next=${encodeURIComponent(next)}`);
          throw new Error("auth");
        }
        if (!res.ok) throw new Error("save");
        setState((prev) => ({
          counts: {
            ...prev.counts,
            [slug]: typeof data.count === "number" ? data.count : nextCount,
          },
          liked: { ...prev.liked, [slug]: typeof data.liked === "boolean" ? data.liked : nextLiked },
        }));
      } catch {
        if (session !== changed.current) return;
        session.delete(slug);
        onError?.(true);
        setState((prev) => ({
          counts: { ...prev.counts, [slug]: previousCount },
          liked: { ...prev.liked, [slug]: wasLiked },
        }));
      } finally {
        setBusySlug(null);
      }
    },
    [authReady, busySlug, locale, pathname, router, state.counts, state.liked, uid]
  );

  const value = useMemo<HeartsContextValue>(
    () => ({ ...state, toggle, watch, busySlug, authReady }),
    [state, toggle, watch, busySlug, authReady]
  );

  return <HeartsContext.Provider value={value}>{children}</HeartsContext.Provider>;
}

export function GalleryHeartButton({ slug, labels, onError }: {
  slug: string;
  labels?: { like: string; unlike: string };
  onError?: (failed: boolean) => void;
}) {
  const t = useMessages();
  const ctx = useContext(HeartsContext);
  const ref = useRef<HTMLSpanElement>(null);
  const watch = ctx?.watch;
  useEffect(() => {
    const node = ref.current?.closest("article");
    if (node && watch) return watch(node, slug);
  }, [watch, slug]);
  const liked = !!ctx?.liked[slug];
  const count = ctx?.counts[slug] ?? 0;
  const busy = ctx?.busySlug === slug;
  const label = liked ? labels?.unlike ?? t.gallery.undoHadThisDream : labels?.like ?? t.gallery.hadThisDream;
  const countLabel =
    count > 0 ? formatMessage(t.gallery.peopleHadThisDream, { count }) : label;

  return <span className="contents" ref={ref}><GalleryHeartControl liked={liked} count={count} disabled={busy || !ctx?.authReady}
    label={label} accessibleLabel={labels ? `${label} (${count})` : countLabel} onToggle={() => void ctx?.toggle(slug, onError)} /></span>;
}

export function GalleryHeartControl({ liked, count, disabled, label, accessibleLabel, onToggle }: {
  liked: boolean; count: number; disabled: boolean; label: string; accessibleLabel: string; onToggle: () => void;
}) {

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onToggle();
      }}
      disabled={disabled}
      aria-pressed={liked}
      aria-label={accessibleLabel}
      title={label}
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full bg-black/40 px-2.5 text-white shadow-[0_1px_8px_rgba(0,0,0,0.35)] backdrop-blur-sm transition hover:bg-black/55 active:scale-90 disabled:opacity-70"
    >
      <Heart
        size={20}
        strokeWidth={2.15}
        className={
          liked
            ? "fill-[#ed4956] text-[#ed4956] drop-shadow-sm transition-transform duration-200"
            : "fill-transparent text-white drop-shadow-sm transition-transform duration-200"
        }
        aria-hidden
      />
      {count > 0 ? (
        <span className="min-w-[0.75rem] text-[12px] font-semibold tabular-nums leading-none">
          {count}
        </span>
      ) : null}
    </button>
  );
}
