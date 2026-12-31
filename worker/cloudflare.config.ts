import { bindings, defineConfig } from 'cf/config'

// How Cloudflare hosts the game. Read by cf, Cloudflare's command line tool (`pnpm cf <command>`).
export default defineConfig({
  worker: {
    name: 'fastlane-site',
    compatibilityDate: '2026-07-01',
    entrypoint: './index.ts',
    // Every deploy points this address at the Worker, taking it over from whatever held it before.
    domains: ['fastlane.andernet.dev'],
    // A pull request's test copy gets an address of its own.
    previewUrls: true,
    assets: {
      // An address that doesn't exist opens the game.
      notFoundHandling: 'single-page-application',
      // Only these addresses run the code in index.ts. Cloudflare serves everything else for free.
      runWorkerFirst: ['/api/*'],
    },
    // Keeps what the code logs, such as the crash reports from log-error.ts.
    observability: { enabled: true },
    env: { ASSETS: bindings.assets() },
  },
})
