// Turns the originals in assets/photos/** into responsive AVIF + WebP files in
// public/images/**, and records their sizes in src/data/image-manifest.json.
//
// To replace a photo: save the new one over the old file (same name), then run
//   npm run images
// Only new or changed photos are converted, so this is quick to re-run.
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'assets/photos'
const OUT = 'public/images'
const FOLDERS = ['banners', 'menu', 'gallery']
const WIDTHS = [400, 720, 1080, 1600, 2200]

const manifest = {}

async function convert(folder, file) {
  const name = path.parse(file).name
  const input = sharp(path.join(SRC, folder, file)).rotate()
  const { width, height } = await input.clone().toBuffer({ resolveWithObject: true }).then((r) => r.info)
  // Portrait photos never fill the full page width, so they stop at 1600px.
  const limit = height > width ? 1600 : 2200
  const widths = WIDTHS.filter((w) => w <= Math.min(width, limit))

  const modified = (await stat(path.join(SRC, folder, file))).mtimeMs
  for (const w of widths) {
    const existing = await stat(`${OUT}/${folder}/${name}-${w}.webp`).catch(() => null)
    if (existing && existing.mtimeMs > modified) continue
    const resized = input.clone().resize({ width: w })
    await resized.clone().avif({ quality: 50, effort: 4 }).toFile(`${OUT}/${folder}/${name}-${w}.avif`)
    await resized.clone().webp({ quality: 74 }).toFile(`${OUT}/${folder}/${name}-${w}.webp`)
  }
  if (manifest[name]) throw new Error(`Two photos are both called "${name}". Rename one of them.`)
  manifest[name] = { folder, width, height, widths }
}

async function shareImage() {
  const photo = await sharp(`${SRC}/banners/combo-burger-wings.jpg`)
    .extract({ left: 760, top: 440, width: 1050, height: 945 })
    .resize(700, 630)
    .toBuffer()
  const logo = await sharp(`${OUT}/brand/hotncool-logo.svg`, { density: 150 }).resize({ height: 440 }).toBuffer()
  const { width } = await sharp(logo).metadata()
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#F6F2EB' } })
    .composite([
      { input: photo, left: 500, top: 0 },
      { input: logo, left: Math.round((500 - width) / 2), top: 95 },
    ])
    .jpeg({ quality: 84 })
    .toFile(`${OUT}/brand/share.jpg`)

  const emblem = await sharp('public/favicon.svg', { density: 150 }).resize(156, 156).toBuffer()
  await sharp({ create: { width: 180, height: 180, channels: 3, background: '#FFFFFF' } })
    .composite([{ input: emblem }])
    .png()
    .toFile('public/apple-touch-icon.png')
}

const jobs = []
for (const folder of FOLDERS) {
  await mkdir(`${OUT}/${folder}`, { recursive: true })
  const sources = (await readdir(`${SRC}/${folder}`)).filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
  for (const file of sources) jobs.push([folder, file])

  // Remove generated files whose original has been deleted.
  const names = new Set(sources.map((file) => path.parse(file).name))
  for (const file of await readdir(`${OUT}/${folder}`)) {
    if (!names.has(file.replace(/-\d+\.(avif|webp)$/, ''))) await rm(`${OUT}/${folder}/${file}`)
  }
}
const queue = [...jobs]
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) await convert(...job)
  }),
)
await shareImage()
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
await writeFile('src/data/image-manifest.json', JSON.stringify(sorted, null, 2) + '\n')
console.log(`${jobs.length} photos written to ${OUT}`)
