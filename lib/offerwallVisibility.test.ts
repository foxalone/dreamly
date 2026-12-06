import assert from "node:assert/strict";
import test from "node:test";
import { analysisOfferwallStalled, offerwallPlayerVisible, offerwallVisible } from "./offerwallVisibility";

test("ad completion detects full-sized Google containers hidden directly or through a parent", () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "getComputedStyle");
  type Node = { className: string; id: string; hidden: boolean; parentElement: Node | null; style: Record<string, string>; getBoundingClientRect: () => { width: number; height: number } };
  const parent: Node = { className: "", id: "", hidden: false, parentElement: null, style: {}, getBoundingClientRect: () => ({ width: 900, height: 700 }) };
  const overlay: Node = { ...parent, className: "fc-dialog-container", parentElement: parent, style: {} };
  const root = { querySelectorAll: () => [overlay] } as unknown as Document;
  Object.defineProperty(globalThis, "getComputedStyle", { configurable: true, value: (node: Node) => ({ display: "block", visibility: "visible", opacity: "1", ...node.style }) });
  try {
    assert.equal(offerwallVisible(root), true);
    for (const node of [overlay, parent]) {
      const hiddenStyles: Record<string, string>[] = [{ opacity: "0" }, { visibility: "hidden" }, { display: "none" }, { contentVisibility: "hidden" }];
      for (const style of hiddenStyles) {
        node.style = style;
        assert.equal(offerwallVisible(root), false);
        node.style = {};
      }
      node.hidden = true;
      assert.equal(offerwallVisible(root), false);
      node.hidden = false;
    }
    assert.equal(offerwallVisible(root), true);
    overlay.getBoundingClientRect = () => ({ width: 1, height: 1 });
    assert.equal(offerwallVisible(root), false);
  } finally {
    if (previous) Object.defineProperty(globalThis, "getComputedStyle", previous);
    else Reflect.deleteProperty(globalThis, "getComputedStyle");
  }
});

test("a preloaded or hidden Google player does not count as a displayed ad", () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "getComputedStyle");
  Object.defineProperty(globalThis, "getComputedStyle", {
    configurable: true, value: () => ({ display: "block", visibility: "visible", opacity: "1" }),
  });
  const player = { parentElement: null, hidden: false, getBoundingClientRect: () => ({ width: 900, height: 700 }) };
  let ariaHidden = true;
  const root = {
    querySelectorAll: (selector: string) => {
      assert.equal(selector, '[data-slotcar-rewarded="true"][aria-hidden="false"]');
      return ariaHidden ? [] : [player];
    },
  } as unknown as Document;
  try {
    assert.equal(offerwallPlayerVisible(root), false);
    ariaHidden = false;
    assert.equal(offerwallPlayerVisible(root), true);
    player.hidden = true;
    assert.equal(offerwallPlayerVisible(root), false);
  } finally {
    if (previous) Object.defineProperty(globalThis, "getComputedStyle", previous);
    else Reflect.deleteProperty(globalThis, "getComputedStyle");
  }
});

test("analysis gives Google five seconds to open its player and lets it finish once shown", () => {
  const started = 2_000;
  assert.equal(analysisOfferwallStalled(started + 4_999, started, null), false);
  assert.equal(analysisOfferwallStalled(started + 5_000, started, null), true);
  const playerShown = started + 4_900;
  assert.equal(analysisOfferwallStalled(started + 5_000, started, playerShown), false);
  assert.equal(analysisOfferwallStalled(playerShown + 74_999, started, playerShown), false);
  assert.equal(analysisOfferwallStalled(playerShown + 75_000, started, playerShown), true);
});
