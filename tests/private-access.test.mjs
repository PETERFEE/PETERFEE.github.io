import test from "node:test";
import assert from "node:assert/strict";
import { encryptContent } from "../lib/private-crypto.mjs";
import { createPrivateCredential, decryptPrivateContent } from "../lib/private-access.mjs";

test("the single user's name is case insensitive", async () => {
  const content = JSON.stringify({ title: "Private page", projects: [] });
  const payload = await encryptContent(content, createPrivateCredential("LUCY", "test-password"));
  for (const username of ["LUCY", "lucy", "LuCy", " lucy "]) {
    assert.equal(await decryptPrivateContent(payload, username, "test-password"), content);
  }
});

test("another username cannot unlock content with the correct password", async () => {
  const payload = await encryptContent("Private content", createPrivateCredential("LUCY", "test-password"));
  await assert.rejects(decryptPrivateContent(payload, "Admin", "test-password"));
  await assert.rejects(decryptPrivateContent(payload, "LUCY", "wrong-password"));
  assert.throws(() => createPrivateCredential(" ", "test-password"));
});
