import { getSanityClient } from "@/lib/sanity/client";

export async function fetchSanity<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T> {
  return getSanityClient().fetch<T>(query, params);
}
