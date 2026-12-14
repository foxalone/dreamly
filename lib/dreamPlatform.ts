export type DreamPlatform = "web" | "android" | "ios" | "dreamguide";

export function dreamPlatform(value: unknown): DreamPlatform | undefined {
  return value === "web" || value === "android" || value === "ios" || value === "dreamguide" ? value : undefined;
}

export function platformFromAgent(userAgent: string): DreamPlatform {
  if (/\bDreamly-iOS\b/i.test(userAgent)) return "ios";
  return /\bDreamly(?:Native|Android)\b/i.test(userAgent) ? "android" : "web";
}

export function requestDreamPlatform(headers: Headers): DreamPlatform {
  return platformFromAgent(headers.get("user-agent") ?? "");
}

type PlatformRecord = { platform?: unknown; source?: unknown; userAgent?: unknown };

export function recordedDreamPlatform(data: PlatformRecord): DreamPlatform | undefined {
  const platform = dreamPlatform(data.platform);
  if (platform === "android" || platform === "ios" || platform === "dreamguide") return platform;
  const agent = typeof data.userAgent === "string" ? platformFromAgent(data.userAgent) : undefined;
  // Older iOS requests were logged as web.
  if (agent === "ios" || data.source === "ios") return "ios";
  return platform ?? (data.source === "android" ? "android" : agent);
}

export function savedDreamPlatform(data: PlatformRecord, id: string) {
  return recordedDreamPlatform(data) ?? (id.startsWith("android_guest_") ? "android" : undefined);
}
