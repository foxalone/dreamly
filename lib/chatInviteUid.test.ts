import assert from "node:assert/strict";
import test from "node:test";
import { chatInviteUid } from "./chatInviteUid";
import { listPublicPages } from "./publicPages";
import { LOCALES } from "./i18n/config";

test("only a supported inviter UID can trigger a public inviter lookup", () => {
  for (const from of [undefined, null, "", " ", [], "not/a/uid", "x".repeat(129)]) {
    assert.equal(chatInviteUid(from), null);
  }
  for (const from of ["0", "Ab-12_C", "x".repeat(128)]) assert.equal(chatInviteUid(from), from);
  assert.equal(chatInviteUid(["first", "second"]), "first");
  assert.equal(chatInviteUid(["", "another"]), null);
});

test("private invite links are absent from the public page inventory in every locale", () => {
  const paths = new Set(listPublicPages().map(page => new URL(page.url).pathname));
  for (const locale of LOCALES) {
    assert.ok(!paths.has(locale === "en" ? "/invite" : `/${locale}/invite`));
  }
});
