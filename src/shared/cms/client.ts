import "server-only"
import { createClient, type QueryParams } from "next-sanity"

import { sanityConfig } from "./config"

const client = createClient({ ...sanityConfig, useCdn: true, perspective: "published" })

/** Runs a GROQ query. Callers cache the result with `'use cache'` + `cacheTag`. */
export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T> {
  return client.fetch<T>(query, params)
}
