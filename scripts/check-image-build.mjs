import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const sitemap = await fs.readFile(path.join(dist, 'sitemap.xml'), 'utf8')
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname.replace(/^\/AutoLP\/?/, ''))
const referenced = new Set()
let count = 0

function imageFile(url) {
  if (url.startsWith('data:') || /^https?:/.test(url)) return
  assert.ok(url.startsWith('/AutoLP/'), `Image missing base path: ${url}`)
  referenced.add(path.join(dist, decodeURIComponent(url.slice('/AutoLP/'.length))))
}

for (const route of routes) {
  const html = await fs.readFile(path.join(dist, route, 'index.html'), 'utf8')
  const favicon = /<link[^>]*rel="icon"[^>]*href="([^"]+)"/.exec(html)?.[1]
  assert.equal(favicon, '/AutoLP/sgaa_logo.webp', `Wrong favicon URL in ${route}`)
  imageFile(favicon)
  for (const match of html.matchAll(/<img\s[^>]*>/g)) {
    count++
    const tag = match[0]
    const attr = (name) => new RegExp(`(?:^|\\s)${name}="([^"]*)"`).exec(tag)?.[1]
    assert.ok(Number(attr('width')) > 0 && Number(attr('height')) > 0, `Missing dimensions in ${route}: ${tag}`)
    assert.ok(attr('src') || attr('data-src'), `Missing source in ${route}: ${tag}`)
    imageFile(attr('src') || attr('data-src'))
    if (attr('srcset')) {
      assert.ok(attr('sizes'), `Missing sizes in ${route}: ${tag}`)
      for (const candidate of attr('srcset').split(', ')) imageFile(candidate.split(' ')[0])
    }
  }
  const highPriority = [...html.matchAll(/<img\s[^>]*fetchpriority="high"[^>]*>/g)]
  assert.equal(highPriority.length, 1, `Expected one priority hero in ${route || '/'}`)
  assert.ok(highPriority[0][0].includes('loading="eager"'), `Hero must load eagerly in ${route}`)
}

for (const file of referenced) {
  await fs.access(file)
  if (file.endsWith('.webp')) {
    const metadata = await sharp(file).metadata()
    assert.equal(metadata.format, 'webp', `Wrong format: ${file}`)
    const expected = /-(\d+)\.webp$/.exec(file)?.[1]
    if (expected) assert.equal(metadata.width, Number(expected), `Wrong srcset width: ${file}`)
  }
}
const logo = await sharp(path.join(dist, 'sgaa_logo.webp')).metadata()
const og = await sharp(path.join(dist, 'og-image.jpg')).metadata()
assert.equal(logo.format, 'webp')
assert.equal(og.width, 1200)
assert.equal(og.height, 630)
console.log(`[images] Checked ${routes.length} routes, ${count} image tags and ${referenced.size} local images; dimensions, srcset files, priority and social images are valid.`)
