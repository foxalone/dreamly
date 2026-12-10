import assert from "node:assert/strict";
import test from "node:test";
import type { DocumentReference } from "firebase-admin/firestore";
import { cachedFeaturedTranslation, featuredTextFields, type FeaturedText } from "./featuredTranslationCache";

function cacheDocument(initial?: Record<string, unknown>) {
  let data = initial;
  const snapshot = () => ({ data: () => data, get: (key: string) => data?.[key] });
  const listeners = new Set<(value: ReturnType<typeof snapshot>) => void>();
  const notify = () => { for (const listener of listeners) queueMicrotask(() => listener(snapshot())); };
  const tx = {
    get: async () => snapshot(),
    set: (_: unknown, value: Record<string, unknown>) => { data = value; notify(); },
    delete: () => { data = undefined; notify(); },
  };
  const ref = {
    firestore: { runTransaction: async (fn: (t: typeof tx) => Promise<unknown>) => fn(tx) },
    onSnapshot: (listener: (value: ReturnType<typeof snapshot>) => void) => {
      listeners.add(listener); queueMicrotask(() => listener(snapshot()));
      return () => listeners.delete(listener);
    },
  };
  return ref as unknown as DocumentReference;
}

const japanese = Object.fromEntries(featuredTextFields.map(field => [field, "予定を見直してみましょう。"])) as FeaturedText;

test("cached Japanese text is served without invoking the model", async () => {
  assert.deepEqual(await cachedFeaturedTranslation(cacheDocument({ content: japanese }), "ja", "model", () => {
    throw new Error("unexpected model call");
  }), japanese);
});

test("two authorized readers share one generation", async () => {
  const ref = cacheDocument();
  let resolve!: (item: FeaturedText) => void;
  let started!: () => void;
  const start = new Promise<void>(done => { started = done; });
  const generation = new Promise<FeaturedText>(done => { resolve = done; });
  const first = cachedFeaturedTranslation(ref, "ja", "model", () => { started(); return generation; });
  await start;
  const second = cachedFeaturedTranslation(ref, "ja", "model", () => { throw new Error("duplicate generation"); });
  resolve(japanese);
  assert.deepEqual(await Promise.all([first, second]), [japanese, japanese]);
});

test("an incomplete or English Japanese translation can be retried", async () => {
  const ref = cacheDocument();
  await assert.rejects(cachedFeaturedTranslation(ref, "ja", "model", async () => ({ ...japanese, work: "In English" })));
  assert.deepEqual(await cachedFeaturedTranslation(ref, "ja", "model", async () => japanese), japanese);
});
