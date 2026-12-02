import { mapCoordinates } from "../geo/mapCoordinates";

export type PublicMapCity = {
  id: string;
  cityId: string;
  city: string;
  admin1: string;
  country: string;
  lat: number;
  lng: number;
  emojis: Record<string, number>;
  storyEmojis: Record<string, number>;
};

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

const emojiGraphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });
const emojiStart = /^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|[0-9#*]\uFE0F?\u20E3)/u;

function emojiCounts(data: Record<string, unknown>, key: "emojis" | "storyEmojis") {
  const totals = new Map<string, number>();
  const add = (emoji: string, value: unknown) => {
    if (emoji.length > 64 || !emojiStart.test(emoji) || emojiGraphemes.segment(emoji).containing(0)?.segment !== emoji) return;
    const count = typeof value === "string" || typeof value === "number" ? Number(value) : 0;
    if (Number.isFinite(count) && count > 0) totals.set(emoji, (totals.get(emoji) ?? 0) + count);
  };
  const nested = data[key];
  if (nested && typeof nested === "object" && !Array.isArray(nested)) {
    for (const [emoji, value] of Object.entries(nested)) add(emoji, value);
  }
  const prefix = `${key}.`;
  for (const [field, value] of Object.entries(data)) {
    if (field.startsWith(prefix)) add(field.slice(prefix.length), value);
  }
  return Object.fromEntries(totals);
}

export function publicMapCity(id: string, data: Record<string, unknown>): PublicMapCity | null {
  const coordinates = mapCoordinates(data.lat, data.lng);
  if (!coordinates) return null;
  // Publish city-level precision even if a legacy record contains finer coordinates.
  const lat = Number(coordinates.lat.toFixed(2));
  const lng = Number(coordinates.lng.toFixed(2));
  if (lat === 0 && lng === 0) return null;
  return {
    id,
    cityId: text(data.cityId) || id,
    city: text(data.city),
    admin1: text(data.admin1),
    country: text(data.country),
    lat,
    lng,
    emojis: emojiCounts(data, "emojis"),
    storyEmojis: emojiCounts(data, "storyEmojis"),
  };
}
