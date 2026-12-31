import { onRequestPost } from './log-error'

interface Env {
  /** The built game's files. */
  ASSETS: Fetcher
}

// Runs for /api/* only (see runWorkerFirst in cloudflare.config.ts).
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (request.method === 'POST' && /^\/api\/log-error\/?$/.test(pathname)) {
      return onRequestPost({ request })
    }
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
