import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { YEAR } from './src/data/year.ts'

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

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const list = (items: string[]) => '<ul>' + items.map((i) => '<li>' + i + '</li>').join('') + '</ul>'
const a = (url: string, label: string) => `<a href="${esc(url)}">${esc(label)}</a>`

/** The year in plain words, from year.ts, for search engines and for when the app cannot start. React replaces it;
 *  the delay keeps it from flashing on the way in. */
function summary() {
  const { owner, projects, skills, certificates } = YEAR
  return '<style>#summary{max-width:40rem;margin:0 auto;padding:1rem;height:100vh;overflow:auto;color:#eef2ff;opacity:0;animation:late 0s 4s forwards}#summary a{color:#6fd6b5}@keyframes late{to{opacity:1}}</style>'
    + `<main id="summary"><h1>${esc(owner.name)}'s 2026 OS</h1><p>${esc(TEXT)}</p>`
    + owner.about.map((l) => `<p>${esc(l)}</p>`).join('')
    + '<h2>Projects</h2>' + list(projects.map((p) => `<b>${esc(p.name)}</b>: ${esc(p.summary)}. ${p.links.map((l) => a(l.url, l.label)).join(' ')}`))
    + `<h2>Skills</h2><p>${esc(skills.map((k) => k.name).join(', '))}</p>`
    + '<h2>Certificates and awards</h2>' + list(certificates.map(esc))
    + '<h2>Find me</h2>' + list(owner.links.map((l) => a(l.url, l.label)))
    + '</main>'
}

/** Search engines: the summary, who the site is about, and (when the address is known) a sitemap. */
function search(): Plugin {
  const { owner } = YEAR
  const person = {
    '@context': 'https://schema.org', '@type': 'ProfilePage', name: TITLE, ...(site ? { url: site + '/' } : {}),
    mainEntity: { '@type': 'Person', name: owner.name, jobTitle: owner.role, sameAs: owner.links.map((l) => l.url) },
  }
  const robots = 'User-agent: *\nAllow: /\n' + (site ? `Sitemap: ${site}/sitemap.xml\n` : '')
  return {
    name: 'search',
    transformIndexHtml: (html) => ({
      html: html.replace('<div id="root"></div>', () => `<div id="root">${summary()}</div>`),
      tags: [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(person).replace(/</g, '\\u003c'), injectTo: 'head' }],
    }),
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (site) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc></url>\n</urlset>\n` })
    },
  }
}

export default defineConfig({
  plugins: [react(), social(), search()],
})
