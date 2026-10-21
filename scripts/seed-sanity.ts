// Loads the sample content into the connected Sanity dataset.
//   pnpm seed        (needs `pnpm exec sanity login` once)
// Uses createIfNotExists: documents the clinic already edited are never overwritten.
import { getCliClient } from "sanity/cli"

import { buildSeedDocuments } from "./seed/build-seed-documents"

async function main() {
  const client = getCliClient({ apiVersion: "2026-10-01" })
  const documents = buildSeedDocuments()

  const transaction = documents.reduce(
    (tx, document) => tx.createIfNotExists(document),
    client.transaction(),
  )
  const result = await transaction.commit({ visibility: "async" })

  const created = result.results.filter((item) => item.operation === "create").length
  const { projectId, dataset } = client.config()
  console.log(
    `Seeded ${projectId}/${dataset}: ${created} created, ${documents.length - created} already existed.`,
  )
}

main().catch((error: unknown) => {
  console.error(error)
  process.exitCode = 1
})
