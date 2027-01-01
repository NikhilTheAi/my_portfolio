import { createClient } from "next-sanity";
import { assertSanityConfig } from "@/sanity/env";

export function getSanityClient() {
  return createClient({
    ...assertSanityConfig(),
    useCdn: true,
  });
}
