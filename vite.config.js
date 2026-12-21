import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { portfolioData as data } from './src/data/portfolio.js'

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith('/three/build/three.core.js')) return 'three-core'
          if (id.endsWith('/three/build/three.module.js')) return 'three-renderer'
        },
      },
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml(html) {
        const title = data.name + ' | ' + data.role
        const meta = { 'og:title': title, 'og:description': data.intro, 'og:type': 'website' }
        if (data.siteUrl) {
          meta['og:url'] = data.siteUrl
          meta['og:image'] = new URL(data.profileImage, data.siteUrl).href
        }
        const tags = Object.entries(meta).map(([property, content]) => ({
          tag: 'meta',
          attrs: { property, content },
        }))
        tags.push({ tag: 'meta', attrs: { name: 'description', content: data.intro } })
        if (data.siteUrl) tags.push({ tag: 'link', attrs: { rel: 'canonical', href: data.siteUrl } })
        return {
          html: html.replace('__TITLE__', title.replaceAll('&', '&amp;').replaceAll('<', '&lt;')),
          tags,
        }
      },
    },
  ],
})
