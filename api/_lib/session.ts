import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

// ── Password hashing ──────────────────────────────────────────
// Format: scrypt$N$r$p$<salt b64url>$<hash b64url>. Parameters are stored with
// the hash so they can be raised later without invalidating existing hashes.
const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const KEY_LEN = 64;

export function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, KEY_LEN, { N: SCRYPT_N, r: SCRYPT_R, p: SCRYPT_P });
  return ["scrypt", SCRYPT_N, SCRYPT_R, SCRYPT_P, salt.toString("base64url"), hash.toString("base64url")].join("$");
}

export function verifyPassword(password: string, stored: string | null | undefined): boolean {
  if (!stored) return false;
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, n, r, p, saltB64, hashB64] = parts;
  const expected = Buffer.from(hashB64, "base64url");
  const actual = scryptSync(password, Buffer.from(saltB64, "base64url"), expected.length, {
    N: Number(n),
    r: Number(r),
    p: Number(p),
  });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

// A hash of a random password, used to spend the same scrypt time when the
// email doesn't match any admin, so response timing doesn't reveal which
// emails exist.
export const DUMMY_PASSWORD_HASH = hashPassword(randomBytes(16).toString("hex"));

// ── Signed session cookie ─────────────────────────────────────
// Stateless HMAC-SHA256 token: base64url(JSON payload) + "." + base64url(sig).
// Rotating ADMIN_SESSION_SECRET instantly invalidates every session.
export const SESSION_COOKIE = "influexa_admin_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

export interface SessionPayload {
  sub: string; // users.id
  tid: string; // users.token_identifier
  email: string;
  name: string | null;
  exp: number; // unix seconds
}

function getSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET;
  // Fail closed: with no (or a weak) secret, no session is ever valid.
  return secret && secret.length >= 32 ? secret : null;
}

export function isSessionConfigured(): boolean {
  return getSecret() !== null;
}

function sign(data: string, secret: string): string {
  return createHmac("sha256", secret).update(data).digest("base64url");
}

export function createSessionToken(payload: Omit<SessionPayload, "exp">): string {
  const secret = getSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not set (min 32 chars)");
  const full: SessionPayload = { ...payload, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS };
  const body = Buffer.from(JSON.stringify(full)).toString("base64url");
  return `${body}.${sign(body, secret)}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  const secret = getSecret();
  if (!secret || !token) return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const body = token.slice(0, dot);
  const sig = Buffer.from(token.slice(dot + 1), "base64url");
  const expected = Buffer.from(sign(body, secret), "base64url");
  if (sig.length !== expected.length || !timingSafeEqual(sig, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;
    if (typeof payload.exp !== "number" || payload.exp < Math.floor(Date.now() / 1000)) return null;
    if (typeof payload.sub !== "string" || typeof payload.tid !== "string") return null;
    return payload;
  } catch {
    return null;
  }
}
