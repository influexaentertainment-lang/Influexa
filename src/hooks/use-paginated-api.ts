import { useInfiniteQuery, type QueryKey } from "@tanstack/react-query";
import type { PageResult } from "@/lib/apiClient.ts";

export type PaginationStatus = "LoadingFirstPage" | "CanLoadMore" | "LoadingMore" | "Exhausted";

// Adapts TanStack Query's useInfiniteQuery to the same shape Convex's
// usePaginatedQuery returned ({ results, loadMore, status }), so the
// components built around that ergonomic didn't need to be restructured —
// only the data source underneath changed.
//
// `loadMore`'s argument is accepted for call-site compatibility but ignored;
// every page after the first uses `initialNumItems` as its page size.
export function usePaginatedApi<T>(
  queryKey: QueryKey,
  fetchPage: (opts: { cursor?: string; numItems: number }) => Promise<PageResult<T>>,
  initialNumItems: number,
) {
  const query = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) => fetchPage({ cursor: pageParam, numItems: initialNumItems }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => (lastPage.isDone ? undefined : lastPage.continueCursor),
  });

  const results = query.data?.pages.flatMap((p) => p.page) ?? [];

  let status: PaginationStatus;
  if (query.isFetchingNextPage) status = "LoadingMore";
  else if (query.isPending) status = "LoadingFirstPage";
  else if (query.hasNextPage) status = "CanLoadMore";
  else status = "Exhausted";

  function loadMore(_numItems?: number) {
    void query.fetchNextPage();
  }

  return { results, loadMore, status, isLoading: query.isPending };
}
