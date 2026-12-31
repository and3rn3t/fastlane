import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'

// How `cf` packs the Worker. This folder is its own package so that `cf` uses this file and not
// ../vite.config.ts, which builds the game.
export default defineConfig({
  plugins: [cloudflare()],
  // The game is already built (`pnpm build`): its files are copied as they are.
  publicDir: '../dist',
})
