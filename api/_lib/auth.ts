import type { Context } from "hono";
import { unauthenticated } from "./http.js";

export interface Identity {
  tokenIdentifier: string;
  name?: string;
  email?: string;
}

// Placeholder auth. There's no real login system in this app yet — the
// frontend's mock auth (src/lib/authMock.ts) always reports a signed-in
// user and attaches this header on every request so the API has *something*
// to identify "the current user" by. Swap this for real session/JWT
// verification before this API is reachable by real users; every route that
// calls requireIdentity()/getIdentity() will keep working the same way once
// getIdentity() is backed by a real verified identity instead of a header.
const MOCK_USER_HEADER = "x-mock-user-email";

export function getIdentity(c: Context): Identity | null {
  const email = c.req.header(MOCK_USER_HEADER);
  if (email) {
    return { tokenIdentifier: `mock|${email}`, email, name: "Local Dev Admin" };
  }
  if (process.env.LOCAL_DEV === "true") {
    return { tokenIdentifier: "mock|dev@localhost", email: "dev@localhost", name: "Local Dev Admin" };
  }
  return null;
}

export function requireIdentity(c: Context): Identity {
  const identity = getIdentity(c);
  if (!identity) throw unauthenticated();
  return identity;
}
