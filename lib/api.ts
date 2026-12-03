const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? "https://jsonplaceholder.typicode.com";

export type Post = {
  id: number;
  title: string;
  body: string;
};

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  return response.json() as Promise<T>;
}

export function fetchPosts(): Promise<Post[]> {
  return request<Post[]>("/posts?_limit=20");
}
