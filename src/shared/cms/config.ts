export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-10-01",
} as const

/** False until a Sanity project is connected — features fall back to local data. */
export const isSanityConfigured = sanityConfig.projectId.length > 0
