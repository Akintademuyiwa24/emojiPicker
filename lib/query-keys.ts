/**
 * Central query-key factory.
 *
 * Using functions (not ad-hoc string arrays) keeps invalidation predictable:
 * `postKeys.lists()` invalidates every paginated list in one call.
 */
export const postKeys = {
  all: ["posts"] as const,
  lists: () => [...postKeys.all, "list"] as const,
  detail: (id: number) => [...postKeys.all, "detail", id] as const,
};
