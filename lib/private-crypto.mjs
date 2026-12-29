const iterations = 600_000;

/** @param {Uint8Array} bytes */
function encode(bytes) {
  const chunks = [];
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    chunks.push(String.fromCharCode(...bytes.subarray(offset, offset + 0x8000)));
  }
  return btoa(chunks.join(""));
}

/** @param {string} value */
function decode(value) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

/** @param {string} password @param {Uint8Array<ArrayBuffer>} salt */
async function deriveKey(password, salt) {
  const material = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    material, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"],
  );
}

/** @param {string} plaintext @param {string} password */
export async function encryptContent(plaintext, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(password, salt);
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv }, key, new TextEncoder().encode(plaintext),
  );
  return { version: 1, salt: encode(salt), iv: encode(iv), ciphertext: encode(new Uint8Array(ciphertext)) };
}

/**
 * @param {{version: number, salt: string, iv: string, ciphertext: string}} payload
 * @param {string} password
 */
export async function decryptContent(payload, password) {
  if (payload.version !== 1) throw new Error("Unsupported private content version.");
  const key = await deriveKey(password, decode(payload.salt));
  const plaintext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: decode(payload.iv) }, key, decode(payload.ciphertext),
  );
  return new TextDecoder().decode(plaintext);
}
