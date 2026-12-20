import assert from "node:assert/strict";
import test from "node:test";
import type { Firestore } from "firebase-admin/firestore";
import { encodeCursor, journalPage, journalTotals, parseCursor, type Section } from "./journalPages";

type Row = { id: string; createdAtMs: number; text: string; deleted?: boolean; shared?: boolean; sourceType?: string };
function rows(n: number): Row[] {
  return Array.from({ length: n }, (_, k) => ({
    id: String(10000 + k), createdAtMs: Math.floor(k / 7), text: "note " + k, deleted: false, ownerUid: "private",
  })).reverse();
}

function database(dreams: Row[], stories: Row[] = []) {
  const sizes: number[] = [];
  function query(items: Row[]) {
    return {
      where(key: keyof Row, op: string, value: unknown) {
        return query(items.filter(r => op === "in" ? (value as unknown[]).includes(r[key]) : r[key] === value));
      },
      count: () => ({ get: async () => ({ data: () => ({ count: items.length }) }) }),
      orderBy: () => query(items),
      startAfter: (ms: number, id: string) => query(items.filter(r => r.createdAtMs < ms || (r.createdAtMs === ms && r.id < id))),
      limit(n: number) {
        assert.ok(n > 0 && n <= 20);
        sizes.push(n);
        return query(items.slice(0,n));
      },
      select: (...fields: string[]) => ({ get: async () => ({
        size: items.length,
        docs: items.map(r => ({
          id: r.id, get: (field: keyof Row) => r[field],
          data: () => Object.fromEntries(Object.entries(r).filter(([k]) => fields.includes(k))),
        })),
      }) }),
    };
  }
  const db = { collection: (root: string) => {
    assert.equal(root, "users");
    return { doc: (uid: string) => {
      assert.equal(uid, "own");
      return { collection: (name: string) => query(name === "dreams" ? dreams : stories) };
    } };
  } } as unknown as Firestore;
  return { db, sizes };
}

async function collect(db: Firestore, section: Section) {
  const result = [];
  let next: string | null = null;
  let pages = 0;
  do {
    const start = parseCursor(section, next);
    assert.ok(start);
    const page = await journalPage(db, "own", section, start, false);
    assert.ok(page.items.length <= 20);
    assert.ok(++pages < 40);
    result.push(...page.items);
    next = page.next;
  } while (next);
  return result;
}

test("245 dreams with tied timestamps, deletions and no 200-row cutoff", async () => {
  const dreams = rows(245);
  dreams[9].deleted = true;
  dreams[20].deleted = true;
  const { db } = database(dreams);
  const all = await collect(db, "dreams");
  assert.deepEqual(all.map(d => d.id), dreams.filter(d => !d.deleted).map(d => d.id));
  assert.ok(all.every(d => !("ownerUid" in d)));
});

test("20-row page fetches only the active source and native shape excludes personal metadata", async () => {
  const { db, sizes } = database(rows(42), rows(200));
  const page = await journalPage(db, "own", "dreams", { source: "dreams" }, true);
  assert.deepEqual(sizes, [20]);
  assert.equal(page.items.length, 20);
  assert.ok(page.next);
  assert.equal(page.items[0].name, "10041");
  assert.doesNotMatch(JSON.stringify(page.items), /ownerUid|private/);
  assert.match(JSON.stringify(page.items[0]), /integerValue/);
});

test("stories, legacy stories, journal and shared have separate totals and cursors", async () => {
  const dreams = rows(15).map(r => ({ ...r, shared: true }));
  const stories = rows(97).map((r,i) => ({ ...r, id: "s"+r.id, sourceType: i%3 === 0 ? "journal" : i%2 ? "story" : undefined, shared: i%3 !== 0 }));
  stories[0].deleted = true;
  const { db } = database(dreams, stories);
  assert.deepEqual(await journalTotals(db, "own"), { dreams: 15, journal: 32, stories: 64, shared: 79 });
  assert.equal((await collect(db, "stories")).length, 64);
  assert.equal((await collect(db, "journal")).length, 32);
  const shared = await collect(db, "shared");
  assert.equal(shared.length, 79);
  assert.equal(new Set(shared.map(r => r.id)).size, 79);
});

test("invalid cursors cannot select other paths, empty collections terminate", async () => {
  assert.equal(parseCursor("dreams", "not-json"), null);
  assert.equal(parseCursor("stories", encodeCursor({ source: "dreams", id: "a", ms: 5 })), null);
  assert.equal(parseCursor("dreams", encodeCursor({ source: "dreams", id: "x/y", ms: 9 })), null);
  assert.deepEqual(await collect(database([]).db, "dreams"), []);
});

test("inserting a newer dream between requests does not repeat or skip an older dream", async () => {
  const all = rows(40);
  const first = await journalPage(database(all).db, "own", "dreams", { source: "dreams" }, false);
  const second = await journalPage(database(rows(41)).db, "own", "dreams", parseCursor("dreams", first.next)!, false);
  assert.deepEqual([...first.items,...second.items].map(r => r.id), all.map(r => r.id));
});
