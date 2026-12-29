import test from "node:test";
import assert from "node:assert/strict";
import { encryptContent, decryptContent } from "../lib/private-crypto.mjs";

test("private content decrypts with the correct password, including Unicode", async () => {
  const plaintext = JSON.stringify({ title: "Album 📸", paragraphs: ["Private animation project"] });
  const payload = await encryptContent(plaintext, "test-password");
  assert.equal(await decryptContent(payload, "test-password"), plaintext);
  assert.ok(!JSON.stringify(payload).includes("Private animation project"));
});

test("incorrect passwords and modified ciphertext cannot unlock the page", async () => {
  const payload = await encryptContent("Private content", "test-password");
  await assert.rejects(decryptContent(payload, "wrong-password"));
  const bytes = Buffer.from(payload.ciphertext, "base64");
  bytes[0] ^= 1;
  await assert.rejects(decryptContent({ ...payload, ciphertext: bytes.toString("base64") }, "test-password"));
});

test("re-encrypting the same content creates a fresh salt and IV", async () => {
  const first = await encryptContent("Private content", "test-password");
  const second = await encryptContent("Private content", "test-password");
  assert.notEqual(first.salt, second.salt);
  assert.notEqual(first.iv, second.iv);
  assert.notEqual(first.ciphertext, second.ciphertext);
});

test("large embedded project assets encrypt without exceeding function argument limits", async () => {
  const plaintext = JSON.stringify({ html: '<img src="data:image/jpeg;base64,' + "A".repeat(750_000) + '">' });
  const payload = await encryptContent(plaintext, "test-password");
  assert.equal(await decryptContent(payload, "test-password"), plaintext);
});
