import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, process.cwd())
  const siteUrl = VITE_SITE_URL ? new URL(VITE_SITE_URL) : undefined

  if (siteUrl && !['http:', 'https:'].includes(siteUrl.protocol)) {
    throw new Error('VITE_SITE_URL must be an HTTP or HTTPS URL.')
  }

  return {
    plugins: [
      react(),
      {
        name: 'absolute-social-preview',
        transformIndexHtml(html) {
          if (!siteUrl) return html
          return html.replace('content="/social-preview.png"', 'content="' + new URL('/social-preview.png', siteUrl).href + '"')
        },
      },
    ],
  }
})
