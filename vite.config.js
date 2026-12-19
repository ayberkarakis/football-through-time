import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Social-sharing tags that need an absolute URL (og:url, og:image) are added at
 * build time, once the public address is known. Set SITE_URL (for example
 * https://example.com) or deploy on Vercel, which provides
 * VERCEL_PROJECT_PRODUCTION_URL. With neither, the tags are left out.
 */
function socialUrlTags() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const raw = process.env.SITE_URL || (host && `https://${host}`)
  const site = raw?.replace(/\/+$/, '')
  return {
    name: 'social-url-tags',
    transformIndexHtml() {
      if (!site) return []
      const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: `${site}/` }, injectTo: 'head' },
        meta({ property: 'og:url', content: `${site}/` }),
        meta({ property: 'og:image', content: `${site}/og-image.png` }),
        meta({ property: 'og:image:width', content: '1200' }),
        meta({ property: 'og:image:height', content: '630' }),
        meta({
          property: 'og:image:alt',
          content: 'Football Through Time: an interactive history of football',
        }),
        meta({ name: 'twitter:image', content: `${site}/og-image.png` }),
      ]
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), socialUrlTags()],
})
