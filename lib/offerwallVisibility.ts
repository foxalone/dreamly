import { isOfferwallElement } from "./adUnlock";

export const ANALYSIS_OFFERWALL_START_TIMEOUT_MS = 5_000;
export const OFFERWALL_PLAYBACK_TIMEOUT_MS = 75_000;

function isVisibleOverlay(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect();
  if (rect.width * rect.height <= 10_000) return false;
  for (let ancestor: HTMLElement | null = element; ancestor; ancestor = ancestor.parentElement) {
    const style = getComputedStyle(ancestor);
    if (ancestor.hidden || style.display === "none" || style.visibility === "hidden" ||
        style.visibility === "collapse" || style.opacity === "0" || style.contentVisibility === "hidden") return false;
  }
  return true;
}

/** Google can leave full-sized fc containers mounted after hiding the ad. */
export function offerwallVisible(root: Document = document): boolean {
  const nodes = root.querySelectorAll<HTMLElement>('[class*="fc-"], [id^="fc-"]');
  for (const el of nodes) {
    if (isOfferwallElement(el) && isVisibleOverlay(el)) return true;
  }
  return false;
}

export function analysisOfferwallVisible(root: Document = document): boolean {
  const choices = root.querySelectorAll<HTMLElement>(".fc-monetization-dialog, .fc-rewarded-ad-button");
  for (const choice of choices) {
    if (isVisibleOverlay(choice.closest<HTMLElement>(".fc-monetization-dialog, .fc-dialog") ?? choice)) return true;
  }
  return false;
}

/** AdSense exposes the fullscreen rewarded player separately from the choice dialog. */
export function offerwallPlayerVisible(root: Document = document): boolean {
  const players = root.querySelectorAll<HTMLElement>('[data-slotcar-rewarded="true"][aria-hidden="false"]');
  for (const player of players) {
    if (isVisibleOverlay(player)) return true;
  }
  return false;
}

export function analysisOfferwallUnavailable(now: number, startedAt: number, offerwallShown: boolean) {
  return !offerwallShown && now - startedAt >= ANALYSIS_OFFERWALL_START_TIMEOUT_MS;
}
