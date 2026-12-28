import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { clinicJsonLd, llmsTxt } from './src/common/seo/siteFiles'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// https://vite.dev/config/
export default defineConfig(() => ({
  plugins: [
    react(),
    {
      // Clinic details come from src/common/clinic.ts only; these are generated from it.
      name: 'clinic-site-files',
      transformIndexHtml(html) {
        const jsonLd = JSON.stringify(clinicJsonLd(), null, 2).replace(/\n/g, '\n    ')
        // A function, not a string: in a replacement string "$$" (the priceRange) would become "$".
        return html.replace('<!--clinic-jsonld-->', () => `<script type="application/ld+json">\n    ${jsonLd}\n    </script>`)
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() })
      },
    },
    {
      name: 'copy-404',
      closeBundle() {
        const indexPath = join(__dirname, 'dist', 'index.html')
        const notFoundPath = join(__dirname, 'dist', '404.html')
        try {
          const indexContent = readFileSync(indexPath, 'utf-8')
          writeFileSync(notFoundPath, indexContent)
        } catch (error) {
          console.warn('Failed to copy index.html to 404.html:', error)
        }
      }
    }
  ],
  base: '/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'i18n-vendor': ['i18next', 'react-i18next']
        }
      }
    },
    chunkSizeWarningLimit: 600
  },
  server: {
    fs: {
      strict: false
    }
  }
}))
