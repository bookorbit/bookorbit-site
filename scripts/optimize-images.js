#!/usr/bin/env node

import sharp from 'sharp'
import { readdir, stat, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'

const ORIGINALS_DIR = 'public/images/_originals'
const OUTPUT_DIR = 'public/images'
const MAX_WIDTH = 1200
const QUALITY = 85
const FORCE = process.argv.includes('--force')

// Sections that get a higher quality than the default. The landing page shows
// its screenshots far larger than any docs page does, so artifacts show.
const SECTION_QUALITY = {
  home: 90,
}

// Extra widths emitted for a srcset, keyed by path relative to ORIGINALS_DIR.
// The MAX_WIDTH file is always produced as well.
// 320 is the lightbox's thumbnail rail rather than a srcset step - the strip
// shows every slide at once, and the 800 would be eight times the pixels it
// can use.
// Docs screenshots whose text needs more than MAX_WIDTH to stay readable when
// zoomed, keyed by path relative to ORIGINALS_DIR.
const WIDTH_OVERRIDES = {
  'api-keys/api-keys-page.png': 1600,
  'tools/duplicate-books-page.png': 1600,
  'tools/bulk-rename-page.png': 1600,
  'tools/name-cleanup-same-name.png': 1600,
  'your-reading/statistics-library.png': 1600,
  'your-reading/reading-timeline.png': 1600,
  'your-reading/achievements.png': 1600,
  'network-storage/libraries-page.png': 1600,
  'notifications/shared-channels.png': 1600,
  'notifications/delivery-log.png': 1600,
  'external-metadata-providers/external-providers-tab.png': 1600,
}

const HERO_WIDTHS = [320, 800, 2000]
// App screenshots in the hero gallery, as opposed to the designed device slides
const HERO_APP_SHOTS = [
  'library-grid',
  'book-details',
  'series-detail',
  'magazines',
  'ebook-reader',
  'comics-reader',
  'audiobook-player',
  'annotations',
  'reading-history',
  'reading-stats',
  'library-stats',
  'achievements',
]
const RESPONSIVE = {
  'home/dashboard-overview.png': [320, 800, 1600, 2000],
  ...Object.fromEntries(
    [...HERO_APP_SHOTS, 'mobile-iphone', 'mobile-android', 'mobile-watch'].map(name => [
      `home/${name}.png`,
      HERO_WIDTHS,
    ]),
  ),
}

// The app's grey surfaces read as washed out against the landing page's deep
// navy, so its screenshots get their black point lowered, a little contrast and
// a little saturation. The originals stay as captured.
const HERO_TONE = { black: 5, contrast: 1.04, saturation: 1.07 }
const TONED = new Set(['home/dashboard-overview.png', ...HERO_APP_SHOTS.map(name => `home/${name}.png`)])

function applyTone(img, { black, contrast, saturation }) {
  const stretch = 255 / (255 - black)
  const a = stretch * contrast
  const b = -black * stretch * contrast + 128 * (1 - contrast)
  return img.linear([a, a, a], [b, b, b]).modulate({ saturation })
}

async function getSubdirs(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  return entries.filter(e => e.isDirectory()).map(e => e.name)
}

async function getFiles(dir) {
  if (!existsSync(dir)) return []
  const entries = await readdir(dir, { withFileTypes: true })
  return entries.filter(e => e.isFile()).map(e => e.name)
}

async function shouldProcess(srcPath, destPath) {
  if (FORCE) return true
  if (!existsSync(destPath)) return true
  const [srcStat, destStat] = await Promise.all([stat(srcPath), stat(destPath)])
  return srcStat.mtimeMs > destStat.mtimeMs
}

async function processFile(srcPath, destPath, width = MAX_WIDTH, quality = QUALITY, tone = null) {
  const img = sharp(srcPath)
  const meta = await img.metadata()
  const resized = meta.width > width ? img.resize(width) : img
  const pipeline = tone ? applyTone(resized, tone) : resized
  await pipeline.webp({ quality }).toFile(destPath)
  const [srcStat, destStat] = await Promise.all([stat(srcPath), stat(destPath)])
  const saved = (((srcStat.size - destStat.size) / srcStat.size) * 100).toFixed(0)
  console.log(`  optimized: ${path.basename(destPath)} (${saved}% smaller)`)
}

async function run() {
  if (!existsSync(ORIGINALS_DIR)) {
    console.log(`No originals directory found at ${ORIGINALS_DIR}`)
    return
  }

  const sections = await getSubdirs(ORIGINALS_DIR)
  const rootFiles = await getFiles(ORIGINALS_DIR)
  let processed = 0

  async function handleFile(srcPath, destDir) {
    const name = path.basename(srcPath, path.extname(srcPath))
    const key = path.relative(ORIGINALS_DIR, srcPath).split(path.sep).join('/')
    const quality = SECTION_QUALITY[key.split('/')[0]] ?? QUALITY
    const destPath = path.join(destDir, `${name}.webp`)
    const tone = TONED.has(key) ? HERO_TONE : null

    if (await shouldProcess(srcPath, destPath)) {
      await mkdir(destDir, { recursive: true })
      await processFile(srcPath, destPath, WIDTH_OVERRIDES[key] ?? MAX_WIDTH, quality, tone)
      processed++
    }

    for (const width of RESPONSIVE[key] ?? []) {
      const variantPath = path.join(destDir, `${name}-${width}.webp`)
      if (await shouldProcess(srcPath, variantPath)) {
        await mkdir(destDir, { recursive: true })
        await processFile(srcPath, variantPath, width, quality, tone)
        processed++
      }
    }
  }

  for (const file of rootFiles) {
    if (!/\.(png|jpg|jpeg)$/i.test(file)) continue
    await handleFile(path.join(ORIGINALS_DIR, file), OUTPUT_DIR)
  }

  for (const section of sections) {
    const srcDir = path.join(ORIGINALS_DIR, section)
    const destDir = path.join(OUTPUT_DIR, section)
    const files = await getFiles(srcDir)
    for (const file of files) {
      if (!/\.(png|jpg|jpeg)$/i.test(file)) continue
      await handleFile(path.join(srcDir, file), destDir)
    }
  }

  if (processed === 0) {
    console.log('Nothing to process. Use --force to re-process all.')
  } else {
    console.log(`Done. ${processed} file(s) optimized.`)
  }
}

run().catch(err => { console.error(err); process.exit(1) })
