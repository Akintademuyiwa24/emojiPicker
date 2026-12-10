import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPostsPage } from "@/lib/api";
import { postKeys } from "@/lib/query-keys";

export function usePosts() {
  return useInfiniteQuery({
    queryKey: postKeys.lists(),
    queryFn: ({ pageParam, signal }) => fetchPostsPage(pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
  });
}
