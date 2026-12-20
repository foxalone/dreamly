import { FieldPath, type Firestore, type Query } from "firebase-admin/firestore";

export const PAGE_SIZE = 20;
export const sections = ["dreams", "stories", "journal", "shared"] as const;
export type Section = typeof sections[number];
type Source = "dreams" | "stories";
type Cursor = { source: Source; ms?: number; id?: string };
const fields = [
  "createdAtMs", "sourceType", "deleted", "shared", "text", "title", "dateKey", "timeKey",
  "wordCount", "charCount", "source", "platform", "summary", "sharedAtMs", "emojis", "fromHomeAsk",
  "rootsVersion", "visualsVersion", "rootsEn", "roots", "rootsTop", "rootsLang", "analysisText",
  "analysisLang", "analysisAttemptId", "analysisAtMs", "analysisModel", "analysisLens", "iconsEn",
  "yourfitPromo", "dreamImageReady", "city", "cityId", "country", "admin1", "lat", "lng",
];

export function parseCursor(section: Section, token?: unknown): Cursor | null {
  if (token == null) return { source: section === "stories" || section === "journal" ? "stories" : "dreams" };
  if (typeof token !== "string" || token.length > 2500) return null;
  try {
    const { source, ms, id } = JSON.parse(Buffer.from(token, "base64url").toString());
    if (source !== "dreams" && source !== "stories") return null;
    if (section !== "shared" && (section === "dreams") !== (source === "dreams")) return null;
    if (section === "shared" && source === "stories" && ms == null && id == null) return { source };
    if (!Number.isSafeInteger(ms) || typeof id !== "string" || !id || id.includes("/") || /^\.{1,2}$/.test(id)) return null;
    return { source, ms, id };
  } catch { return null; }
}

export function encodeCursor(cursor: Cursor) {
  return Buffer.from(JSON.stringify(cursor)).toString("base64url");
}

const count = async (q: Query) => (await q.count().get()).data().count;
async function active(q: Query) {
  const total = await count(q);
  return total ? Math.max(0, total - await count(q.where("deleted", "==", true))) : 0;
}

export async function journalTotals(db: Firestore, uid: string) {
  const owner = db.collection("users").doc(uid);
  const dreams = owner.collection("dreams"), stories = owner.collection("stories");
  const [dreamCount, allStories, notes, sharedDreams, sharedStories] = await Promise.all([
    active(dreams), active(stories), active(stories.where("sourceType", "==", "journal")),
    active(dreams.where("shared", "==", true)), active(stories.where("shared", "==", true)),
  ]);
  return { dreams: dreamCount, stories: Math.max(0, allStories - notes), journal: notes, shared: sharedDreams + sharedStories };
}

// Native clients already decode Firestore REST fields. Never send document paths or owner metadata.
function field(value: unknown): unknown {
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "number") return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value };
  if (Array.isArray(value)) return { arrayValue: { values: value.map(field) } };
  if (value && typeof value === "object") return { mapValue: { fields: wire(value) } };
  return { nullValue: null };
}
function wire(data: object) {
  return Object.fromEntries(Object.entries(data).map(([key, value]) => [key, field(value)]));
}

export async function journalPage(db: Firestore, uid: string, section: Section, start: Cursor, native: boolean) {
  const owner = db.collection("users").doc(uid);
  let cursor: Cursor | null = start;
  const items: Record<string, unknown>[] = [];
  // Old stories have no sourceType. Use the indexed filter only if every story is typed.
  let typed = false;
  if (section === "stories") {
    const all = owner.collection("stories");
    const [total, known] = await Promise.all([count(all), count(all.where("sourceType", "in", ["story", "journal"]))]);
    typed = total === known;
  }
  // Shared follows the website's existing dreams-then-stories order, with one combined limit.
  for (let batch = 0; cursor && items.length < PAGE_SIZE && batch < 6; batch++) {
    const source: Source = cursor.source;
    let query: Query = owner.collection(source);
    if (section === "shared") query = query.where("shared", "==", true);
    if (section === "journal" || typed) query = query.where("sourceType", "==", section === "journal" ? "journal" : "story");
    query = query.orderBy("createdAtMs", "desc").orderBy(FieldPath.documentId(), "desc");
    if (cursor.id) query = query.startAfter(cursor.ms, cursor.id);
    const size: number = PAGE_SIZE - items.length;
    const snap = await query.limit(size).select(...fields).get();
    for (const doc of snap.docs) {
      const data = doc.data();
      const kind = source === "dreams" ? "dream" : data.sourceType === "journal" ? "journal" : "story";
      if (data.deleted === true || (section === "stories" && kind === "journal")) continue;
      const entry = { ...data, sourceType: kind };
      items.push(native ? { name: doc.id, fields: wire(entry) } : { ...entry, id: doc.id });
    }
    const last = snap.docs.at(-1);
    if (last && snap.size === size) cursor = { source, ms: last.get("createdAtMs"), id: last.id };
    else cursor = section === "shared" && source === "dreams" ? { source: "stories" } : null;
  }
  return { items, next: cursor ? encodeCursor(cursor) : null };
}
