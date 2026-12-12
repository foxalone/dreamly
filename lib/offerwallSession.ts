import { adUnlockUrl, analysisAdReturnPath, keepPendingAnalysisForGoogle, markAdUnlockReady, navigateToAd, peekAdUnlockPending, setAdUnlockPending, type AdUnlockPending } from "./adUnlock";

const KEY = "dreamly.offerwallSession";
let lastNoticeAttempt: string | undefined;
type OfferwallSession = {
  pendingAtMs: number;
  dreamText: string;
  dreamId?: string;
  rewardId: string;
  next: string;
  initialEntitlement: string;
  shown: boolean;
  status: "watching" | "completed" | "granted" | "yourfit";
};

export function offerwallEntitlement(cookie: string): string {
  return cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith("FCOEC="))?.slice(6) ?? "";
}

export function hasNewOfferwallEntitlement(cookie: string, previous: string): boolean {
  const entitlement = offerwallEntitlement(cookie);
  return entitlement !== "" && entitlement !== previous;
}

export function readOfferwallSession(): OfferwallSession | null {
  try {
    const pending = peekAdUnlockPending("analysis");
    const raw = sessionStorage.getItem(KEY);
    if ((!pending?.dreamText && !pending?.dreamId) || !raw) return null;
    const saved = JSON.parse(raw) as OfferwallSession;
    if (saved.pendingAtMs !== pending.atMs || saved.dreamText !== (pending.dreamText ?? "") || saved.dreamId !== pending.dreamId || typeof saved.rewardId !== "string" ||
        typeof saved.initialEntitlement !== "string" || typeof saved.shown !== "boolean" ||
        !["watching", "completed", "granted", "yourfit"].includes(saved.status)) return null;
    const next = analysisAdReturnPath(saved.next);
    if (pending.returnTo && pending.returnTo !== next) return null;
    return { ...saved, next };
  } catch {
    return null;
  }
}

function save(session: OfferwallSession) {
  try { sessionStorage.setItem(KEY, JSON.stringify(session)); } catch { /* The live flow still works without storage. */ }
}

/** Keep the same replay key if Safari reloads or restores the ad page. */
export function startOfferwallSession(next: string, rewardId: string, cookie: string) {
  const previous = readOfferwallSession();
  if (previous) return previous;
  const pending = peekAdUnlockPending("analysis");
  if (!pending?.dreamText && !pending?.dreamId) return null;
  const returnTo = analysisAdReturnPath(next);
  if (pending.returnTo && pending.returnTo !== returnTo) return null;
  const session: OfferwallSession = {
    pendingAtMs: pending.atMs, dreamText: pending.dreamText ?? "", ...(pending.dreamId ? { dreamId: pending.dreamId } : {}), rewardId, next: returnTo,
    initialEntitlement: offerwallEntitlement(cookie), shown: false, status: "watching",
  };
  save(session);
  return session;
}

export function updateOfferwallSession(update: Partial<Pick<OfferwallSession, "shown" | "status">>) {
  const session = readOfferwallSession();
  if (session) {
    save({ ...session, ...update });
    if (update.shown) keepPendingAnalysisForGoogle();
    if (update.status === "granted") markAdUnlockReady();
  }
}

/** A return/back event alone is not evidence that an ad finished. */
export function recoverOfferwallSession(cookie: string) {
  const session = readOfferwallSession();
  if (!session) return null;
  const entitled = hasNewOfferwallEntitlement(cookie, session.initialEntitlement);
  if (session.status === "completed" && !entitled) return { ...session, status: "watching" as const };
  if (session.status === "watching" && session.shown && entitled) {
    session.status = "completed";
    save(session);
  }
  return session;
}

/** A journal return without completion must be visible, never a silent stall. */
type OfferwallDream = string | { dreamId: string };

export function hasUnconfirmedOfferwallReturn(dream: OfferwallDream, cookie: string): boolean {
  const session = recoverOfferwallSession(cookie);
  if (!session || !(session.status === "yourfit" || (session.shown && session.status === "watching"))) return false;
  return typeof dream === "string" ? session.dreamText === dream : session.dreamId === dream.dreamId;
}

/** Claim the notice once per ad attempt, including journal remounts. */
export function takeUnconfirmedOfferwallNotice(dream: OfferwallDream, cookie: string): boolean {
  if (!hasUnconfirmedOfferwallReturn(dream, cookie)) return false;
  const session = readOfferwallSession();
  if (!session) return false;
  const key = "dreamly.offerwallNotice";
  const attempt = `${session.pendingAtMs}:${session.rewardId}`;
  if (lastNoticeAttempt === attempt || sessionStorage.getItem(key) === attempt) return false;
  lastNoticeAttempt = attempt;
  try {
    sessionStorage.setItem(key, attempt);
  } catch {
    // Still suppress repeated notices in this document if storage is full.
  }
  return true;
}

/** Keep the selected dream and its analysis settings through the ad or checkout. */
export function openAnalysisAd(next: string, pending: Pick<AdUnlockPending, "dreamText" | "dreamId" | "attemptId" | "returnTo" | "analysisLens">) {
  try { sessionStorage.removeItem(KEY); } catch { /* Storage is optional. */ }
  setAdUnlockPending({ kind: "analysis", ...pending });
  navigateToAd(adUnlockUrl("analysis", next));
}

export function analysisRequiresAd(code: unknown, status: number): boolean {
  return status === 402 || code === "GUEST_LIMIT_REACHED" || code === "SUBSCRIPTION_REQUIRED" ||
    code === "INSUFFICIENT_CREDITS" || code === "FREE_DAILY_LIMIT";
}
