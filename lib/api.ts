import { z } from "zod";

/**
 * Thin, hardened API layer.
 *
 * Point `EXPO_PUBLIC_API_URL` at your real backend when you have one.
 * Until then it falls back to JSONPlaceholder so queries are runnable.
 */
const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_URL ?? "https://jsonplaceholder.typicode.com"
).replace(/\/$/, "");

const REQUEST_TIMEOUT_MS = 15_000;
export const POSTS_PAGE_SIZE = 10;

const postSchema = z.object({
  id: z.number(),
  title: z.string(),
  body: z.string(),
});

const postsSchema = z.array(postSchema);

export type Post = z.infer<typeof postSchema>;

export type PostsPage = {
  posts: Post[];
  nextPage: number | null;
};

/** One error shape for the whole app, so UI can rely on it. */
export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/** Link an external AbortSignal (from TanStack) to our own timeout signal. */
function withTimeout(externalSignal: AbortSignal | undefined, ms: number) {
  const controller = new AbortController();

  const onAbort = () => controller.abort(externalSignal?.reason);
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort(externalSignal.reason);
    } else {
      externalSignal.addEventListener("abort", onAbort);
    }
  }

  const timer = setTimeout(() => controller.abort(), ms);

  return {
    signal: controller.signal,
    cleanup: () => {
      clearTimeout(timer);
      externalSignal?.removeEventListener("abort", onAbort);
    },
  };
}

async function request(path: string, signal?: AbortSignal): Promise<unknown> {
  const { signal: timedSignal, cleanup } = withTimeout(
    signal,
    REQUEST_TIMEOUT_MS
  );

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      signal: timedSignal,
    });

    if (!response.ok) {
      throw new ApiError(`Request failed (${response.status})`, response.status);
    }

    return await response.json();
  } catch (error) {
    // Let TanStack handle its own cancellations silently.
    if (signal?.aborted) throw error;

    if (error instanceof ApiError) throw error;

    if (error instanceof Error && error.name === "AbortError") {
      throw new ApiError("The request timed out. Check your connection.");
    }

    throw new ApiError(
      error instanceof Error ? error.message : "Network request failed"
    );
  } finally {
    cleanup();
  }
}

export async function fetchPostsPage(
  page: number,
  signal?: AbortSignal
): Promise<PostsPage> {
  const start = (page - 1) * POSTS_PAGE_SIZE;

  const json = await request(
    `/posts?_start=${start}&_limit=${POSTS_PAGE_SIZE}`,
    signal
  );

  const parsed = postsSchema.safeParse(json);
  if (!parsed.success) {
    throw new ApiError("Received an unexpected response from the server.");
  }

  return {
    posts: parsed.data,
    // A full page means there may be more; a short page is the last one.
    nextPage: parsed.data.length === POSTS_PAGE_SIZE ? page + 1 : null,
  };
}
