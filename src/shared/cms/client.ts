import "server-only"
import { createClient, type QueryParams } from "next-sanity"

import { isSanityConfigured, sanityConfig } from "./config"

const client = isSanityConfigured
  ? createClient({ ...sanityConfig, useCdn: true, perspective: "published" })
  : null

/**
 * Runs a GROQ query, or returns `fallback` while Sanity is not configured.
 * Callers cache the result with `'use cache'` + `cacheTag`.
 */
export async function sanityFetch<T>(
  query: string,
  fallback: T,
  params: QueryParams = {},
): Promise<T> {
  if (!client) return fallback
  return client.fetch<T>(query, params)
}
