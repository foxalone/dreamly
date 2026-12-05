/** A replay key, NOT proof of a Google ad completion (GPT web has no SSV). */
export function validRewardId(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value);
}

/** Throttle challenge creation without limiting completed web rewards. */
export const WEB_AD_STARTS_PER_MINUTE = 60;
