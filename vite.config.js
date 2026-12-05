/*
 * Configures the React plugin, public assets directory,
 * source maps, output directory, and bundle filename.
 * It uses index.html in root by default but does not modify it.
 */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  publicDir: '_vite-public',
  server: {
    allowedHosts: ['813e937d-21cd-4fd3-8f44-95218b605b28-00-y7m7xw6a6llc.spock.replit.dev']
  },
  build: {
    sourcemap: true,
    outDir: '_vite-out',
    rollupOptions: {
      output: {
        manualChunks: undefined,
        entryFileNames: 'bundle.js'
      }
    }
  }
})
