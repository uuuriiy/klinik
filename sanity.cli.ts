import { defineCliConfig } from "sanity/cli"

// Used by the `sanity` CLI (login, deploy, schema extract). The Studio itself
// runs inside Next.js at /studio — see src/studio/sanity.config.ts.
export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  },
})
