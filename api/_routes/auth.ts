import { Hono } from "hono";
import { deleteCookie, setCookie } from "hono/cookie";
import { sql } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { getIdentity } from "../_lib/auth.js";
import {
  DUMMY_PASSWORD_HASH,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  createSessionToken,
  isSessionConfigured,
  verifyPassword,
} from "../_lib/session.js";

const app = new Hono();

const COOKIE_OPTS = { path: "/", httpOnly: true, secure: true, sameSite: "Strict" } as const;

// Best-effort brute-force throttle. Serverless instances don't share memory,
// so this limits each warm instance rather than globally — scrypt's cost per
// attempt is the main defence; this just stops tight loops against one instance.
const MAX_FAILURES = 10;
const WINDOW_MS = 15 * 60 * 1000;
const failures = new Map<string, { count: number; resetAt: number }>();

function clientKey(c: { req: { header: (n: string) => string | undefined } }): string {
  return c.req.header("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function isThrottled(key: string): boolean {
  const entry = failures.get(key);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    failures.delete(key);
    return false;
  }
  return entry.count >= MAX_FAILURES;
}

function recordFailure(key: string) {
  const entry = failures.get(key);
  if (!entry || Date.now() > entry.resetAt) failures.set(key, { count: 1, resetAt: Date.now() + WINDOW_MS });
  else entry.count++;
}

app.post("/login", async (c) => {
  if (!isSessionConfigured()) {
    console.error("ADMIN_SESSION_SECRET is missing or shorter than 32 characters — admin login disabled.");
    return c.json({ error: { code: "AUTH_NOT_CONFIGURED", message: "Admin login is not configured" } }, 503);
  }

  const key = clientKey(c);
  if (isThrottled(key)) {
    return c.json({ error: { code: "TOO_MANY_ATTEMPTS", message: "Too many attempts. Try again later." } }, 429);
  }

  const body = (await c.req.json().catch(() => null)) as { email?: unknown; password?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!email || !password || password.length > 512) {
    return c.json({ error: { code: "BAD_REQUEST", message: "Email and password are required" } }, 400);
  }

  const user = await db.query.users.findFirst({
    where: sql`lower(${schema.users.email}) = ${email}`,
  });
  const isAdmin = user?.role === "super_admin" || user?.isAdmin === true;
  // Always run scrypt so a wrong email takes as long as a wrong password.
  const passwordOk = verifyPassword(password, user?.passwordHash ?? DUMMY_PASSWORD_HASH);

  if (!user || !isAdmin || !user.passwordHash || !passwordOk) {
    recordFailure(key);
    return c.json({ error: { code: "INVALID_CREDENTIALS", message: "Invalid email or password" } }, 401);
  }

  failures.delete(key);
  const token = createSessionToken({
    sub: user.id,
    tid: user.tokenIdentifier,
    email: user.email ?? email,
    name: user.name,
  });
  setCookie(c, SESSION_COOKIE, token, { ...COOKIE_OPTS, maxAge: SESSION_TTL_SECONDS });
  return c.json({ email: user.email, name: user.name });
});

app.post("/logout", (c) => {
  deleteCookie(c, SESSION_COOKIE, COOKIE_OPTS);
  return c.json({ ok: true });
});

app.get("/me", (c) => {
  c.header("Cache-Control", "no-store");
  const identity = getIdentity(c);
  if (!identity) return c.json(null);
  return c.json({ email: identity.email ?? null, name: identity.name ?? null });
});

export default app;
