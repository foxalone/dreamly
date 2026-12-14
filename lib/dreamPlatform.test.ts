import assert from "node:assert/strict";
import test from "node:test";
import { requestDreamPlatform, savedDreamPlatform, recordedDreamPlatform } from "./dreamPlatform";

test("native clients are distinct from mobile browsers", () => {
  for (const [agent, expected] of [
    ["Dreamly-iOS/1.0", "ios"], ["DreamlyNative/1.0", "android"],
    ["Mozilla/5.0 DreamlyAndroid", "android"], ["Mozilla/5.0 (iPhone) Mobile Safari", "web"],
  ]) {
    const platform = requestDreamPlatform(new Headers({ "user-agent": agent }));
    assert.equal(platform, expected);
    assert.equal(savedDreamPlatform({ platform }, "dream"), expected);
  }
});

test("recognize older iOS logs only with evidence", () => {
  assert.equal(recordedDreamPlatform({ platform: "web", userAgent: "Dreamly-iOS/1.0" }), "ios");
  assert.equal(recordedDreamPlatform({ source: "ios" }), "ios");
  assert.equal(recordedDreamPlatform({ platform: "web" }), "web");
  assert.equal(savedDreamPlatform({}, "android_guest_123"), "android");
  assert.equal(savedDreamPlatform({}, "123"), undefined);
});

test("keep Dream Guide distinct from historical web records", () => {
  assert.equal(recordedDreamPlatform({ platform: "dreamguide", userAgent: "Mozilla/5.0" }), "dreamguide");
  assert.equal(savedDreamPlatform({ platform: "dreamguide" }, "123"), "dreamguide");
  assert.equal(recordedDreamPlatform({ userAgent: "Mozilla/5.0" }), "web");
});
