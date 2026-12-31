import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const TITLE = "Kunaal's 2026 OS · Last Day Before Shutdown"
const TEXT = "A pixel-art computer holding Kunaal's 2026. It switches off at midnight."
const ALT = "Kunaal's 2026 OS: a pixel-art room at night under the title"

/** Link previews need full addresses. Set SITE_URL, or let Vercel or Cloudflare Pages supply it. */
const env = process.env
const site = (env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL) || env.CF_PAGES_URL || '').replace(/\/$/, '')

function social(): Plugin {
  const meta = (key: string, name: string, content: string) => ({ tag: 'meta', attrs: { [key]: name, content }, injectTo: 'head' as const })
  return {
    name: 'social-preview',
    buildStart() {
      if (!site && this.meta.watchMode === false) this.warn('SITE_URL is not set, so link previews will have no picture on most sites.')
    },
    transformIndexHtml: () => [
      meta('property', 'og:type', 'website'),
      meta('property', 'og:site_name', "Kunaal's 2026 OS"),
      meta('property', 'og:title', TITLE),
      meta('property', 'og:description', TEXT),
      meta('property', 'og:image', site + '/og.png'),
      meta('property', 'og:image:width', '1200'),
      meta('property', 'og:image:height', '630'),
      meta('property', 'og:image:alt', ALT),
      meta('name', 'twitter:card', 'summary_large_image'),
      meta('name', 'twitter:title', TITLE),
      meta('name', 'twitter:description', TEXT),
      meta('name', 'twitter:image', site + '/og.png'),
      meta('name', 'twitter:image:alt', ALT),
      ...(site ? [meta('property', 'og:url', site + '/'), { tag: 'link', attrs: { rel: 'canonical', href: site + '/' }, injectTo: 'head' as const }] : []),
    ],
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), social()],
})
