import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE_URL, SEO_CONFIG } from '../src/utils/seoConfig.js'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(rootDir, 'dist')
const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8')

const escapeAttr = (str) =>
  String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function replaceMeta(html, attr, name, content) {
  return html.replace(
    new RegExp(`<meta\\s+${attr}="${name}"[^>]*>`),
    `<meta ${attr}="${name}" content="${escapeAttr(content)}" />`
  )
}

// 404 fallback giữ SEO mặc định trang chủ; thẻ tĩnh sẽ được SeoHead gỡ khi app mount
fs.writeFileSync(path.join(distDir, '404.html'), baseHtml)

for (const key of ['services', 'gallery', 'contact']) {
  const cfg = SEO_CONFIG[key]
  const url = `${SITE_URL}${cfg.path}`
  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(cfg.title)}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${escapeAttr(url)}" />`)

  html = replaceMeta(html, 'name', 'description', cfg.description)
  html = replaceMeta(html, 'property', 'og:title', cfg.title)
  html = replaceMeta(html, 'property', 'og:description', cfg.description)
  html = replaceMeta(html, 'property', 'og:url', url)
  html = replaceMeta(html, 'property', 'og:image', cfg.image)
  html = replaceMeta(html, 'property', 'og:image:alt', cfg.title)
  html = replaceMeta(html, 'name', 'twitter:title', cfg.title)
  html = replaceMeta(html, 'name', 'twitter:description', cfg.description)
  html = replaceMeta(html, 'name', 'twitter:image', cfg.image)

  const slug = cfg.path.replace(/^\//, '')
  const outDir = path.join(distDir, slug)
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), html)
  fs.writeFileSync(path.join(distDir, `${slug}.html`), html)
  console.log(`[seo] Generated ${slug}.html & ${slug}/index.html -> ${url}`)
}
