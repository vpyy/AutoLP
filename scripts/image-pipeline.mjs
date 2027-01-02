import fs from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'
import sharp from 'sharp'

const VIRTUAL_ID = 'virtual:responsive-images'
const RESOLVED_ID = `\0${VIRTUAL_ID}`
const WIDTHS = [480, 768, 1200, 1600]
const normalize = (file) => file.replaceAll('\\', '/')

async function rasterFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  return (await Promise.all(entries.map((entry) => {
    const file = path.join(dir, entry.name)
    return entry.isDirectory() ? rasterFiles(file) : /\.(png|jpe?g|webp)$/i.test(file) ? [file] : []
  }))).flat().sort()
}

export default function imagePipeline({ largeImages = [] } = {}) {
  let config
  let images = new Map()
  let assets = new Map()
  let publicAssets = new Map()
  let imageAssets = new Map()
  let emitted = new Set()
  let ready

  async function prepare() {
    const cacheDir = path.join(config.root, 'node_modules/.cache/autolp-images')
    await fs.mkdir(cacheDir, { recursive: true })
    images = new Map()
    assets = new Map()
    publicAssets = new Map()
    imageAssets = new Map()
    emitted = new Set()
    const files = await rasterFiles(path.join(config.root, 'src'))
    let next = 0
    let originalBytes = 0
    async function worker() {
      while (next < files.length) {
        const file = files[next++]
        const source = await fs.readFile(file)
        originalBytes += source.length
        const rel = normalize(path.relative(config.root, file))
        const logo = rel.includes('/logoslide/') || /logo|icon|avatar/.test(path.basename(file))
        const maxWidth = logo ? (rel.includes('/logoslide/') ? 256 : /icon/.test(rel) ? 64 : 384) : largeImages.includes(rel) ? 1600 : 1200
        const options = { quality: logo ? 90 : 76, effort: 4, alphaQuality: 100 }
        const hash = createHash('sha256').update(source).update(JSON.stringify([sharp.versions, options, maxWidth])).digest('hex').slice(0, 12)
        const metadata = await sharp(source).metadata()
        const rotated = [5, 6, 7, 8].includes(metadata.orientation)
        const width = rotated ? metadata.height : metadata.width
        const height = rotated ? metadata.width : metadata.height
        const targetWidth = Math.min(width, maxWidth)
        const widths = logo ? [targetWidth] : [...WIDTHS.filter((w) => w < targetWidth * 0.85), targetWidth]
        const name = path.basename(file, path.extname(file)).replace(/[^a-zA-Z0-9-]/g, '-')
        const variants = []
        const fileNames = []
        for (const w of widths) {
          const fileName = `assets/images/${name}-${hash}-${w}.webp`
          const cacheFile = path.join(cacheDir, `${hash}-${w}.webp`)
          let buffer
          try {
            buffer = await fs.readFile(cacheFile)
          } catch (error) {
            if (error.code !== 'ENOENT') throw error
            buffer = await sharp(source).rotate().resize({ width: w, withoutEnlargement: true }).webp(options).toBuffer()
            await fs.writeFile(cacheFile, buffer)
          }
          assets.set(fileName, buffer)
          fileNames.push(fileName)
          variants.push({ width: w, src: `${config.base}${fileName}` })
        }
        imageAssets.set(normalize(file), fileNames)
        const largest = variants.at(-1)
        images.set(normalize(file), {
          src: largest.src,
          width: largest.width,
          height: Math.round(height * largest.width / width),
          srcSet: variants.length > 1 ? variants.map((v) => `${v.src} ${v.width}w`).join(', ') : undefined,
        })
      }
    }
    await Promise.all(Array.from({ length: 4 }, worker))
    publicAssets.set('sgaa_logo.webp', await sharp(path.join(config.root, 'public/sgaa_logo.png')).resize({ width: 384, withoutEnlargement: true }).webp({ quality: 85, effort: 5, alphaQuality: 100 }).toBuffer())
    publicAssets.set('sgaa_logo.png', await sharp(path.join(config.root, 'public/sgaa_logo.png')).resize({ width: 384, withoutEnlargement: true }).png({ palette: true, quality: 90, effort: 10 }).toBuffer())
    publicAssets.set('og-image.jpg', await sharp(path.join(config.root, 'public/og-image.jpg')).jpeg({ quality: 78, mozjpeg: true }).toBuffer())
    if (!config.build.ssr && config.command === 'build') {
      console.log(`[images] ${files.length} originals (${(originalBytes / 1048576).toFixed(2)} MiB), ${assets.size} WebP variants (${([...assets.values()].reduce((n, b) => n + b.length, 0) / 1048576).toFixed(2)} MiB)`)
    }
  }

  return {
    name: 'autolp-responsive-images',
    enforce: 'pre',
    configResolved(resolved) { config = resolved },
    async buildStart() {
      ready = prepare()
      await ready
      if (config.command === 'build' && !config.build.ssr) {
        this.emitFile({ type: 'asset', fileName: 'sgaa_logo.webp', source: publicAssets.get('sgaa_logo.webp') })
      }
    },
    resolveId(id) { if (id === VIRTUAL_ID) return RESOLVED_ID },
    async load(id) {
      await ready
      if (id === RESOLVED_ID) {
        return `export default ${JSON.stringify(Object.fromEntries([...images.values()].map((image) => [image.src, image])))};`
      }
      const file = normalize(id.split('?')[0])
      if (images.has(file)) {
        if (config.command === 'build' && !config.build.ssr) {
          for (const fileName of imageAssets.get(file)) {
            if (emitted.has(fileName)) continue
            emitted.add(fileName)
            this.emitFile({ type: 'asset', fileName, source: assets.get(fileName) })
          }
        }
        return `export default ${JSON.stringify(images.get(file).src)};`
      }
    },
    async handleHotUpdate({ file, server }) {
      if (!/\.(png|jpe?g|webp)$/i.test(file)) return
      ready = prepare()
      await ready
      server.moduleGraph.invalidateAll()
      server.ws.send({ type: 'full-reload' })
      return []
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        await ready
        const url = new URL(req.url, 'http://localhost').pathname
        const rel = url.startsWith(config.base) ? url.slice(config.base.length) : url.slice(1)
        const buffer = assets.get(rel) || publicAssets.get(rel)
        if (!buffer) return next()
        res.setHeader('Content-Type', rel.endsWith('.webp') ? 'image/webp' : rel.endsWith('.png') ? 'image/png' : 'image/jpeg')
        res.setHeader('Cache-Control', 'no-cache')
        res.end(buffer)
      })
    },
    async writeBundle() {
      if (config.build.ssr) return
      await fs.writeFile(path.join(config.root, config.build.outDir, 'og-image.jpg'), publicAssets.get('og-image.jpg'))
      await fs.writeFile(path.join(config.root, config.build.outDir, 'sgaa_logo.png'), publicAssets.get('sgaa_logo.png'))
    },
  }
}
