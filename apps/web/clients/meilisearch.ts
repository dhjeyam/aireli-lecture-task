import { env } from "env.mjs"
import { MeiliSearch } from "meilisearch"

const meilisearchClientSingleton = () => {
  if (env.MEILISEARCH_HOST === "demo") {
    // Return a mock client for demo mode
    return {
      getIndex: () => ({
        search: () => ({ hits: [], estimatedTotalHits: 0 }),
      }),
    } as any
  }
  return new MeiliSearch({
    host: env.MEILISEARCH_HOST || "",
    apiKey: env.MEILISEARCH_MASTER_KEY || "",
  })
}

declare global {
  var meilisearch: undefined | ReturnType<typeof meilisearchClientSingleton>
}

const meilisearch = globalThis.meilisearch ?? meilisearchClientSingleton()

export { meilisearch }

if (process.env.NODE_ENV !== "production") globalThis.meilisearch = meilisearch
