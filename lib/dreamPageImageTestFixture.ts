import { FieldValue, type Firestore } from "firebase-admin/firestore";
import { DREAM_PAGE_IMAGE_STATE } from "./dreamPageImageStore.mjs";

type Data = Record<string, unknown>;
type Ref = { path: string; slug?: string };

export function dreamPageImageFixture() {
  const images = new Map<string, Data>();
  const state = { hashes: {} as Data, pending: {} as Data, checkedHour: -1 };
  const invalidated: string[] = [];
  let time = 3_600_001;
  let failRead = false;
  let stateWrites = 0;
  let fullReads = 0;
  let catalogInvalidations = 0;

  async function get({ path, slug }: Ref) {
    if (path === DREAM_PAGE_IMAGE_STATE) {
      return { data: () => ({ ...state, hashes: { ...state.hashes }, pending: { ...state.pending } }), exists: true };
    }
    if (failRead) throw new Error("source unavailable");
    const data = images.get(slug!);
    return { data: () => data, exists: !!data };
  }

  function set({ path, slug }: Ref, data: Data) {
    if (path !== DREAM_PAGE_IMAGE_STATE) {
      images.set(slug!, { ...images.get(slug!), ...data });
      return;
    }
    stateWrites++;
    if (typeof data.checkedHour === "number") state.checkedHour = data.checkedHour;
    Object.assign(state.hashes, data.hashes);
    for (const [slug, token] of Object.entries((data.pending ?? {}) as Data)) {
      if (token instanceof FieldValue && token.isEqual(FieldValue.delete())) delete state.pending[slug];
      else state.pending[slug] = token;
    }
  }

  const db = {
    doc: (path: string) => ({ path, get: () => get({ path }) }),
    collection: () => ({
      select: () => ({
        get: async () => {
          if (failRead) throw new Error("source unavailable");
          fullReads++;
          return { docs: [...images].map(([id, data]) => ({ id, data: () => data })) };
        },
      }),
      doc: (slug: string) => ({ slug, path: slug, get: () => get({ path: slug, slug }) }),
    }),
    runTransaction: async (run: (transaction: unknown) => unknown) => run({
      get,
      set,
      delete: ({ slug }: Ref) => images.delete(slug!),
    }),
  } as unknown as Firestore;

  return {
    db, images, state, invalidated,
    invalidate: (path: string) => { invalidated.push(path); },
    invalidateCatalog: () => { catalogInvalidations++; },
    notify: async () => {},
    now: () => time,
    advanceHour: () => { time += 3_600_000; },
    get catalogInvalidations() { return catalogInvalidations; },
    get stateWrites() { return stateWrites; },
    get fullReads() { return fullReads; },
    set failRead(value: boolean) { failRead = value; },
  };
}
