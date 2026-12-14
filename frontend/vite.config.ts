import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

import { navPaths, previewPaths } from './src/app/paths'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'static-route-entries',
      apply: 'build',
      enforce: 'post',
      generateBundle(_, bundle) {
        // GitHub Pages needs an index file at each URL for direct visits and refreshes.
        const index = bundle['index.html']
        if (index?.type !== 'asset') this.error('Missing index.html in the build output')

        for (const path of [...Object.values(navPaths), ...Object.values(previewPaths)]) {
          if (path === navPaths.home) continue
          this.emitFile({
            type: 'asset',
            fileName: `${path.slice(1)}/index.html`,
            source: index.source,
          })
        }
      },
    },
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      reportsDirectory: './coverage',
    },
  },
})
