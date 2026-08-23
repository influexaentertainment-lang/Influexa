import type { VercelRequest } from "@vercel/node";
import { queryNumber } from "./http.ts";

export interface PageResult<T> {
  page: T[];
  isDone: boolean;
  continueCursor: string;
}

// Offset-based pagination shaped like Convex's paginate() result, so the
// frontend's usePaginatedApi hook (src/hooks/use-paginated-api.ts) can wrap
// any of these endpoints the same way it used to wrap usePaginatedQuery.
export function readPaginationParams(req: VercelRequest): { offset: number; limit: number } {
  const offset = queryNumber(req, "cursor") ?? 0;
  const limit = queryNumber(req, "numItems") ?? 20;
  return { offset, limit };
}

// Pass `limit + 1` as your SELECT's row limit so this can tell whether more
// rows remain without a separate COUNT query.
export function toPageResult<T>(rows: T[], offset: number, limit: number): PageResult<T> {
  const page = rows.slice(0, limit);
  const isDone = rows.length <= limit;
  return {
    page,
    isDone,
    continueCursor: String(offset + page.length),
  };
}
