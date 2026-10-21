import { loadEnvConfig } from "@next/env"
import { defineCliConfig } from "sanity/cli"

// The sanity CLI doesn't read .env.local on its own — load it the way Next.js does.
loadEnvConfig(process.cwd())

// Used by the `sanity` CLI (login, cors, exec, deploy). The Studio itself runs
// inside Next.js at /studio — see src/studio/sanity.config.ts.
export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  },
})
