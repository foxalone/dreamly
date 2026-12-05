import assert from "node:assert/strict";
import test from "node:test";
import { adUnlockUrl, clearAdUnlockPending, setAdUnlockPending, takeAdUnlockPending } from "./adUnlock";
import { hasUnconfirmedOfferwallReturn, offerwallRetryUrl, recoverOfferwallSession, startOfferwallSession, updateOfferwallSession } from "./offerwallSession";
import { localePath } from "./i18n/path";

test("a completed guest ad survives Safari back/restore and reuses its reward receipt in every locale", () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
  const values = new Map<string, string>();
  Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
    removeItem: (key: string) => { values.delete(key); },
  } });
  try {
    for (const locale of ["en", "es", "ar", "pt", "de", "ru", "ja"] as const) {
      values.clear();
      const next = locale === "ja" ? "/ja/dreams/earthquake" : localePath("/app/dreams", locale);
      const returnTo = locale === "ja" ? next : undefined;
      setAdUnlockPending({ kind: "analysis", dreamText: "The dream awaiting analysis", returnTo });
      const session = startOfferwallSession(next, "receipt-for-this-ad", "FCOEC=old-entitlement");
      assert.ok(session);
      assert.equal(hasUnconfirmedOfferwallReturn("The dream awaiting analysis", "FCOEC=old-entitlement"), false);
      // Opening/leaving the page, or an entitlement left by an earlier ad,
      // must never buy a new analysis.
      assert.equal(recoverOfferwallSession("FCOEC=new-entitlement")?.status, "watching");
      updateOfferwallSession({ shown: true });
      assert.equal(hasUnconfirmedOfferwallReturn("The dream awaiting analysis", "FCOEC=old-entitlement"), true);
      assert.equal(hasUnconfirmedOfferwallReturn("Another dream", "FCOEC=old-entitlement"), false);
      const url = adUnlockUrl("analysis", next);
      const fallback = new URL(offerwallRetryUrl(url, "The dream awaiting analysis", "FCOEC=old-entitlement"), "https://dreamly.art");
      assert.equal(fallback.searchParams.get("yourfit"), "1");
      assert.equal(fallback.searchParams.get("next"), next);
      assert.equal(offerwallRetryUrl(url, "Another dream", "FCOEC=old-entitlement"), url);
      // Source forms can mount before recovery. They must leave the pending
      // dream and receipt intact while Google has not confirmed completion.
      assert.equal(takeAdUnlockPending("analysis", "The dream awaiting analysis"), null);
      assert.equal(recoverOfferwallSession("")?.status, "watching");
      assert.equal(recoverOfferwallSession("FCOEC=old-entitlement")?.status, "watching");
      assert.equal(startOfferwallSession(next, "another-receipt", "FCOEC=old-entitlement")?.rewardId, session.rewardId);

      // The Google entitlement can arrive as Safari leaves the ad page, before
      // the polling callback notices the overlay disappearing.
      const completed = recoverOfferwallSession("other=cookie; FCOEC=new-entitlement");
      assert.equal(completed?.status, "completed");
      assert.equal(offerwallRetryUrl(url, "The dream awaiting analysis", "FCOEC=new-entitlement"), url);
      assert.equal(hasUnconfirmedOfferwallReturn("The dream awaiting analysis", "FCOEC=new-entitlement"), false);
      // Even a completed ad still needs a successful server credit grant.
      assert.equal(takeAdUnlockPending("analysis", "The dream awaiting analysis"), null);
      assert.equal(completed?.next, next);
      assert.equal(startOfferwallSession(next, "reload-receipt", "FCOEC=new-entitlement")?.rewardId, session.rewardId);
      updateOfferwallSession({ status: "granted" });
      assert.equal(recoverOfferwallSession("")?.status, "granted");
      assert.equal(hasUnconfirmedOfferwallReturn("The dream awaiting analysis", ""), false);

      // Only the matching dream consumes the action; after consumption a
      // cached source page cannot reopen the ad or repeat the grant.
      assert.equal(takeAdUnlockPending("analysis", "Another dream"), null);
      if (returnTo) {
        assert.equal(takeAdUnlockPending("analysis", "The dream awaiting analysis"), null);
        assert.equal(takeAdUnlockPending("analysis", "The dream awaiting analysis", "/ja"), null);
      }
      assert.ok(takeAdUnlockPending("analysis", "The dream awaiting analysis", returnTo));
      assert.equal(recoverOfferwallSession("FCOEC=new-entitlement"), null);

      // Closing or leaving the page cannot book an ad credit. A late Google
      // entitlement lets Safari recover it on the next page.
      setAdUnlockPending({ kind: "analysis", dreamText: "Ad closed during navigation", returnTo });
      startOfferwallSession(next, "departure-receipt", "");
      updateOfferwallSession({ shown: true });
      assert.equal(recoverOfferwallSession("")?.status, "watching");
      updateOfferwallSession({ status: "completed" });
      assert.equal(recoverOfferwallSession("")?.status, "watching");
      assert.equal(takeAdUnlockPending("analysis", "Ad closed during navigation"), null);
      assert.equal(startOfferwallSession(next, "do-not-replace-receipt", "")?.rewardId, "departure-receipt");
      assert.equal(recoverOfferwallSession("FCOEC=late-entitlement")?.status, "completed");
      updateOfferwallSession({ status: "granted" });
      assert.ok(takeAdUnlockPending("analysis", "Ad closed during navigation", returnTo));

      // A Google cookie which arrives during the fallback can't start a second grant.
      setAdUnlockPending({ kind: "analysis", dreamText: "Dream in the YourFit player", returnTo });
      startOfferwallSession(next, "yourfit-receipt", "");
      updateOfferwallSession({ shown: true, status: "yourfit" });
      assert.equal(recoverOfferwallSession("FCOEC=late-entitlement")?.status, "yourfit");
      assert.equal(hasUnconfirmedOfferwallReturn("Dream in the YourFit player", ""), true);
      assert.equal(takeAdUnlockPending("analysis", "Dream in the YourFit player", returnTo), null);

      assert.equal(offerwallRetryUrl(url, "Dream in the YourFit player", "FCOEC=late-entitlement"), url);
      assert.equal(recoverOfferwallSession("FCOEC=late-entitlement"), null);
      const retry = startOfferwallSession(next, "google-retry", "FCOEC=late-entitlement");
      assert.equal(retry?.rewardId, "google-retry");
      assert.equal(retry?.status, "watching");
      assert.equal(retry?.initialEntitlement, "late-entitlement");

      // Unavailable/cancelled flows clear the pending action and cannot revive.
      setAdUnlockPending({ kind: "analysis", dreamText: "Another dream" });
      startOfferwallSession(next, "cancelled-receipt", "");
      clearAdUnlockPending();
      assert.equal(recoverOfferwallSession("FCOEC=new-entitlement"), null);

      setAdUnlockPending({ kind: "analysis", dreamText: "A newly submitted dream" });
      const fresh = startOfferwallSession(next, "fresh-receipt", "FCOEC=new-entitlement");
      assert.equal(fresh?.rewardId, "fresh-receipt");
      assert.equal(fresh?.status, "watching");
      const pending = JSON.parse(values.get("dreamly.adUnlock")!);
      values.set("dreamly.adUnlock", JSON.stringify({ ...pending, atMs: Date.now() - 11 * 60_000 }));
      assert.equal(recoverOfferwallSession("FCOEC=another-entitlement"), null);
      assert.equal(hasUnconfirmedOfferwallReturn("A newly submitted dream", ""), false);
    }
  } finally {
    if (previous) Object.defineProperty(globalThis, "sessionStorage", previous);
    else Reflect.deleteProperty(globalThis, "sessionStorage");
  }
});
