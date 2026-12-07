import type { Context } from "hono";
import { getCookie } from "hono/cookie";
import { unauthenticated } from "./http.js";
import { SESSION_COOKIE, verifySessionToken } from "./session.js";

export interface Identity {
  userId: string;
  tokenIdentifier: string;
  name?: string;
  email?: string;
}

// The only source of identity is the HMAC-signed, HttpOnly admin session
// cookie issued by POST /api/auth/login. Sessions are only ever issued to
// users with an admin role, so a valid session == an authenticated admin.
export function getIdentity(c: Context): Identity | null {
  const session = verifySessionToken(getCookie(c, SESSION_COOKIE));
  if (!session) return null;
  return {
    userId: session.sub,
    tokenIdentifier: session.tid,
    email: session.email,
    name: session.name ?? undefined,
  };
}

export function requireIdentity(c: Context): Identity {
  const identity = getIdentity(c);
  if (!identity) throw unauthenticated();
  return identity;
}
