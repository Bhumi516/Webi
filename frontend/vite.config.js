import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const PUBLIC_ROUTES = ['/', '/about', '/services', '/portfolio', '/start-project', '/contact']

function seoFilesPlugin() {
  return {
    name: 'seo-files',
    closeBundle() {
      const siteUrl = (process.env.VITE_SITE_URL || '').replace(/\/$/, '')
      const outDir = resolve(__dirname, 'dist')
      mkdirSync(outDir, { recursive: true })

      const robots = siteUrl
        ? `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /dashboard\nDisallow: /login\n\nSitemap: ${siteUrl}/sitemap.xml\n`
        : `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /dashboard\nDisallow: /login\n`
      writeFileSync(resolve(outDir, 'robots.txt'), robots)

      if (siteUrl) {
        const lastmod = new Date().toISOString().split('T')[0]
        const urls = PUBLIC_ROUTES.map(
          (path) =>
            `  <url>\n    <loc>${siteUrl}${path === '/' ? '' : path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
        ).join('\n')
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
        writeFileSync(resolve(outDir, 'sitemap.xml'), sitemap)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFilesPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
