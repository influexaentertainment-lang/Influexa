import type { Context } from "hono";

export class ApiError extends Error {
  status: 400 | 401 | 403 | 404;
  code: string;

  constructor(status: 400 | 401 | 403 | 404, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const unauthenticated = () => new ApiError(401, "UNAUTHENTICATED", "Not authenticated");
export const forbidden = (message = "Forbidden") => new ApiError(403, "FORBIDDEN", message);
export const notFound = (message = "Not found") => new ApiError(404, "NOT_FOUND", message);
export const badRequest = (message: string) => new ApiError(400, "BAD_REQUEST", message);

export function queryString(c: Context, key: string): string | undefined {
  return c.req.query(key);
}

export function queryBoolean(c: Context, key: string): boolean | undefined {
  const value = queryString(c, key);
  if (value === undefined) return undefined;
  return value === "true";
}

export function queryNumber(c: Context, key: string): number | undefined {
  const value = queryString(c, key);
  if (value === undefined) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}
