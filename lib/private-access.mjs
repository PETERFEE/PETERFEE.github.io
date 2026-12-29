import { decryptContent } from "./private-crypto.mjs";

/** @param {string} username @param {string} password */
export function createPrivateCredential(username, password) {
  const normalized = username.trim().toUpperCase();
  if (!normalized) throw new Error("A username is required.");
  return JSON.stringify([normalized, password]);
}

/**
 * @param {{version: number, salt: string, iv: string, ciphertext: string}} payload
 * @param {string} username
 * @param {string} password
 */
export async function decryptPrivateContent(payload, username, password) {
  return decryptContent(payload, createPrivateCredential(username, password));
}
