import assert from "node:assert/strict";
import test from "node:test";
import { clearAdUnlockPending, setAdUnlockPending } from "./adUnlock";
import { analysisAttemptReporter, pendingAnalysisAttemptId, reportAnalysisAttempt } from "./reportAnalysisAttempt";

test("sign-in reporting keeps the captured attempt after import removes local data", async (t) => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "window");
  const attemptId = "a".repeat(64);
  let stored: string | null = JSON.stringify([{ text: "private dream", analysisAttemptId: attemptId, resumeAnalysis: true }]);
  Object.defineProperty(globalThis, "window", { configurable: true, value: {
    localStorage: { getItem: () => stored },
  } });
  t.after(() => {
    if (descriptor) Object.defineProperty(globalThis, "window", descriptor);
    else Reflect.deleteProperty(globalThis, "window");
    t.mock.restoreAll();
  });
  const bodies: unknown[] = [];
  t.mock.method(globalThis, "fetch", async (url: string | URL | Request, init?: RequestInit) => {
    assert.equal(url, "/api/dreams/attempt-event");
    assert.equal(init?.keepalive, true);
    assert.equal(init?.credentials, "same-origin");
    bodies.push(JSON.parse(String(init?.body)));
    return new Response("{}", { status: 200 });
  });
  const report = analysisAttemptReporter();
  report("auth_opened");
  stored = null;
  report("auth_succeeded");
  analysisAttemptReporter()("auth_opened"); // No pending attempt: no report.
  assert.deepEqual(bodies, [
    { attemptId, event: "auth_opened" }, { attemptId, event: "auth_succeeded" },
  ]);
  assert.ok(!JSON.stringify(bodies).includes("private dream"));
});

test("signed-in display reporting authenticates without relying on pending local data", async (t) => {
  t.mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) => {
    assert.deepEqual(JSON.parse(String(init?.body)), { attemptId: "b".repeat(64), event: "analysis_displayed", idToken: "verified-token" });
    return new Response("{}");
  });
  reportAnalysisAttempt("analysis_displayed", undefined, "b".repeat(64), "verified-token");
});

test("signed-in advertising reports keep the saved dream's attempt and wait for the owner's token", async (t) => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
  const values = new Map<string, string>();
  Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  } });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, "sessionStorage", previous);
    else Reflect.deleteProperty(globalThis, "sessionStorage");
  });

  const bodies: unknown[] = [];
  t.mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) => {
    assert.equal(init?.keepalive, true);
    bodies.push(JSON.parse(String(init?.body)));
    return new Response("{}");
  });
  const attemptId = "d".repeat(64);
  setAdUnlockPending({ kind: "analysis", dreamId: "saved-dream", attemptId });
  assert.equal(pendingAnalysisAttemptId(), attemptId);
  assert.equal(pendingAnalysisAttemptId("another dream"), undefined);

  let resolveToken: (token: string) => void = () => {};
  const token = new Promise<string>(resolve => { resolveToken = resolve; });
  let tokenRequests = 0;
  const report = analysisAttemptReporter(undefined, () => { tokenRequests++; return token; });
  report("ad_page_opened");
  clearAdUnlockPending();
  report("ad_player_start_timeout");
  report("yourfit_analysis_already_used", { httpStatus: 403 });
  assert.equal(bodies.length, 0);
  resolveToken("account-token");
  await new Promise<void>(resolve => setImmediate(resolve));

  assert.equal(tokenRequests, 1);
  assert.deepEqual(bodies, [
    { attemptId, event: "ad_page_opened", idToken: "account-token" },
    { attemptId, event: "ad_player_start_timeout", idToken: "account-token" },
    { attemptId, event: "yourfit_analysis_already_used", idToken: "account-token", details: { httpStatus: 403 } },
  ]);
});

test("ad grant rejection reports its HTTP status without sending the dream text", async (t) => {
  t.mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) => {
    assert.deepEqual(JSON.parse(String(init?.body)), {
      attemptId: "c".repeat(64), event: "ad_grant_rejected", details: { httpStatus: 503 },
    });
    return new Response("{}");
  });
  reportAnalysisAttempt("ad_grant_rejected", "private dream", "c".repeat(64), undefined, { httpStatus: 503 });
});
