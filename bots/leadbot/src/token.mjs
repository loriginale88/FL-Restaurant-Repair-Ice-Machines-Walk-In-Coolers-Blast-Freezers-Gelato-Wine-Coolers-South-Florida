/**
 * Approval links. A token is `<draftId>.<expiresAtSeconds>.<signature>`;
 * the signature is HMAC-SHA256 over id, expiry and the draft's own random
 * nonce, keyed by the APPROVAL_SECRET Worker secret. The nonce lives only in
 * the ledger, so a link cannot be forged or moved onto another draft, and
 * the draft's status makes it single-use once a reply is sent.
 */
const enc = new TextEncoder();

const b64u = (buf) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

const hmacKey = (secret) =>
  crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

export const TOKEN_TTL_SEC = 7 * 24 * 3600;

export function newNonce() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function signToken(secret, draftId, nonce, expiresAtSec) {
  const sig = await crypto.subtle.sign("HMAC", await hmacKey(secret), enc.encode(`${draftId}.${expiresAtSec}.${nonce}`));
  return `${draftId}.${expiresAtSec}.${b64u(sig)}`;
}

export function parseToken(token) {
  const m = /^(\d{1,12})\.(\d{1,12})\.([A-Za-z0-9_-]{43})$/.exec(String(token || ""));
  return m ? { draftId: Number(m[1]), exp: Number(m[2]), sig: m[3] } : null;
}

export async function verifyToken(secret, parsed, nonce, nowSec) {
  if (!secret || !parsed || parsed.exp < nowSec) return false;
  try {
    return await crypto.subtle.verify("HMAC", await hmacKey(secret), unb64u(parsed.sig), enc.encode(`${parsed.draftId}.${parsed.exp}.${nonce}`));
  } catch {
    return false;
  }
}
