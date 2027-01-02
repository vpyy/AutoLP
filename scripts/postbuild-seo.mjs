/**
 * Postbuild:
 * 1. Prerender HTML tĩnh cho mọi route bằng bundle SSR (dist-ssr/entry-server.js).
 * 2. Chèn meta/SEO của react-helmet vào <head>, thay <div id="root"> bằng nội dung thật.
 * 3. Sinh sitemap.xml + robots.txt theo SITE_URL (đổi tên miền chỉ cần sửa SITE_URL).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { SITE_URL } from '../src/utils/seoConfig.js'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(rootDir, 'dist')
const ssrEntry = path.join(rootDir, 'dist-ssr', 'entry-server.js')

const { render, PRERENDER_ROUTES } = await import(pathToFileURL(ssrEntry).href)

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8').replace(/\r\n/g, '\n')
const ROOT_PLACEHOLDER = '<div id="root"></div>'
const HEAD_SEO_RE =
  /<!-- Default SEO \(overridden per-page via react-helmet\) -->[\s\S]*?<!-- JSON-LD Schema -->/

if (!template.includes(ROOT_PLACEHOLDER)) {
  throw new Error('[seo] Không tìm thấy <div id="root"></div> trong dist/index.html')
}
if (!HEAD_SEO_RE.test(template)) {
  throw new Error('[seo] Không tìm thấy block SEO mặc định trong dist/index.html')
}

// Đổi URL cũ hard-code trong index.html (JSON-LD...) theo SITE_URL hiện tại
const LEGACY_SITE_URL = 'https://vpyy.github.io/AutoLP'

function buildHtml(routeUrl) {
  const { html, head } = render(routeUrl)
  const page = template
    .replace(
      HEAD_SEO_RE,
      `<!-- SEO (prerendered via react-helmet) -->\n    ${head}\n\n    <!-- JSON-LD Schema -->`
    )
    .replace(ROOT_PLACEHOLDER, `<div id="root">${html}</div>`)
  return page.split(LEGACY_SITE_URL).join(SITE_URL)
}

function writePage(routeUrl, outFiles) {
  const html = buildHtml(routeUrl)
  for (const rel of outFiles) {
    const file = path.join(distDir, rel)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, html)
  }
  console.log(`[seo] Prerendered ${routeUrl} -> ${outFiles.join(', ')}`)
}

const firstServiceRoute = PRERENDER_ROUTES.find((u) => u.startsWith('/dich-vu/'))
const publicRoutes = PRERENDER_ROUTES.filter((u) => u !== '/dich-vu')

for (const url of publicRoutes) {
  if (url === '/') {
    writePage('/', ['index.html'])
  } else {
    const slug = url.replace(/^\//, '')
    writePage(url, [`${slug}/index.html`, `${slug}.html`])
  }
}

// /dich-vu không có trang riêng: trả về nội dung tab mặc định (canonical = URL tab mặc định)
writePage(firstServiceRoute, ['dich-vu/index.html', 'dich-vu.html'])

// 404 fallback: nội dung trang chủ
fs.writeFileSync(path.join(distDir, '404.html'), buildHtml('/'))

// --- Redirect cho slug cũ đã đổi (GitHub Pages không có 301 tĩnh) ---
const LEGACY_ALIASES = {
  '/dich-vu/cach-am': '/dich-vu/cham-soc-detailing',
}
for (const [oldUrl, newUrl] of Object.entries(LEGACY_ALIASES)) {
  const target = `${SITE_URL}${newUrl}`
  const rel = oldUrl.replace(/^\//, '')
  const redirectHtml = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <title>Đang chuyển hướng…</title>
    <link rel="canonical" href="${target}" />
    <meta name="robots" content="noindex, follow" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <script>location.replace(${JSON.stringify(target)})</script>
  </head>
  <body>
    <p>Trang đã chuyển đến <a href="${target}">${target}</a>.</p>
  </body>
</html>
`
  for (const out of [`${rel}/index.html`, `${rel}.html`]) {
    const file = path.join(distDir, out)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, redirectHtml)
  }
  console.log(`[seo] Redirect ${oldUrl} -> ${newUrl}`)
}

// --- Sitemap ---
const lastmod = new Date().toISOString().slice(0, 10)
const priorityFor = (url) => {
  if (url === '/') return '1.0'
  if (url.startsWith('/dich-vu/')) return '0.8'
  return '0.6'
}
const urlEntries = publicRoutes
  .map(
    (url) =>
      `  <url>\n    <loc>${SITE_URL}${url === '/' ? '/' : url}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priorityFor(url)}</priority>\n  </url>`
  )
  .join('\n')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap)

// --- robots.txt ---
fs.writeFileSync(
  path.join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
)

console.log(`[seo] Generated sitemap.xml (${publicRoutes.length} URLs) & robots.txt for ${SITE_URL}`)
