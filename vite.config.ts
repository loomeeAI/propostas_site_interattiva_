import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const retiredPrivateAssets = new Set([
  '/assets/dashboards/vendas.webp',
  '/assets/dashboards/crm.webp',
  '/assets/dashboards/capacidade.webp',
  '/assets/dashboards/dre.webp',
  '/assets/dashboards/workflow.webp',
  '/assets/clients/goldenmaq.png',
  '/og-cover.webp',
])

function isRetiredPrivateAsset(url: string | undefined) {
  return retiredPrivateAssets.has(url?.split('?')[0] ?? '')
}

function privacyAssetGuard(): Plugin {
  return {
    name: 'privacy-retired-assets-404',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (!isRetiredPrivateAsset((request as { url?: string }).url)) {
          next()
          return
        }

        response.statusCode = 404
        response.setHeader('Content-Type', 'text/plain; charset=utf-8')
        response.end('Not Found')
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => {
        if (!isRetiredPrivateAsset((request as { url?: string }).url)) {
          next()
          return
        }

        response.statusCode = 404
        response.setHeader('Content-Type', 'text/plain; charset=utf-8')
        response.end('Not Found')
      })
    },
  }
}

export default defineConfig({
  plugins: [privacyAssetGuard(), react()],
})
