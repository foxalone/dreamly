type ShareKindFields = { sourceType?: unknown; ownerStoryId?: unknown };
type FeedNumberRow = ShareKindFields & { id: string; deleted?: unknown };

export function publicFeedKind({ sourceType, ownerStoryId }: ShareKindFields) {
  return sourceType === "story" || (typeof ownerStoryId === "string" && ownerStoryId !== "") ? "story" : "dream";
}

/** Rows are in publication order (oldest first, then document ID). */
export function publicFeedNumbers(rows: Iterable<FeedNumberRow>) {
  const totals = { dream: 0, story: 0 };
  const numbers: Record<string, number> = Object.create(null);

  for (const row of rows) {
    if (row.deleted === true) continue;
    const kind = publicFeedKind(row);
    numbers[row.id] = ++totals[kind];
  }
  return { count: totals.dream + totals.story, numbers };
}
