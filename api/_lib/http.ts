import type { VercelRequest, VercelResponse } from "@vercel/node";

export class ApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const unauthenticated = () => new ApiError(401, "UNAUTHENTICATED", "Not authenticated");
export const forbidden = (message = "Forbidden") => new ApiError(403, "FORBIDDEN", message);
export const notFound = (message = "Not found") => new ApiError(404, "NOT_FOUND", message);
export const badRequest = (message: string) => new ApiError(400, "BAD_REQUEST", message);

type Handler = (req: VercelRequest, res: VercelResponse) => Promise<void> | void;

// Wraps a Vercel function handler so thrown ApiErrors (and validation errors)
// become consistent JSON error responses instead of raw 500s.
export function withApi(handler: Handler): Handler {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (err) {
      if (err instanceof ApiError) {
        res.status(err.status).json({ error: { code: err.code, message: err.message } });
        return;
      }
      console.error(err);
      res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } });
    }
  };
}

export function methodNotAllowed(res: VercelResponse, allowed: string[]) {
  res.setHeader("Allow", allowed.join(", "));
  res.status(405).json({ error: { code: "METHOD_NOT_ALLOWED", message: "Method not allowed" } });
}

// Query params arrive as string | string[] | undefined — normalize to a
// single optional string the way Convex's v.optional(v.string()) args did.
export function queryString(req: VercelRequest, key: string): string | undefined {
  const value = req.query[key];
  if (Array.isArray(value)) return value[0];
  return value;
}

export function queryBoolean(req: VercelRequest, key: string): boolean | undefined {
  const value = queryString(req, key);
  if (value === undefined) return undefined;
  return value === "true";
}

export function queryNumber(req: VercelRequest, key: string): number | undefined {
  const value = queryString(req, key);
  if (value === undefined) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}
