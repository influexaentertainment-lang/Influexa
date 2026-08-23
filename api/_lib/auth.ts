import type { VercelRequest } from "@vercel/node";
import { unauthenticated } from "./http.ts";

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

export function getIdentity(req: VercelRequest): Identity | null {
  const header = req.headers[MOCK_USER_HEADER];
  const email = Array.isArray(header) ? header[0] : header;
  if (email) {
    return { tokenIdentifier: `mock|${email}`, email, name: "Local Dev Admin" };
  }
  if (process.env.LOCAL_DEV === "true") {
    return { tokenIdentifier: "mock|dev@localhost", email: "dev@localhost", name: "Local Dev Admin" };
  }
  return null;
}

export function requireIdentity(req: VercelRequest): Identity {
  const identity = getIdentity(req);
  if (!identity) throw unauthenticated();
  return identity;
}
