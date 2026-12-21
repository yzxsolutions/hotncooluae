// Draws the street map on each branch page from OpenStreetMap data (ODbL) and
// saves it as public/images/maps/<branch id>.svg. Run it after adding a branch
// or changing its position:
//   npm run maps
import { mkdir, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const SIZE = 1000
const OUT = 'public/images/maps'
const widths = { motorway: 11, trunk: 11, primary: 9, secondary: 7, tertiary: 5, unclassified: 3, residential: 3, pedestrian: 3, living_street: 3 }

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { allBranches } = await vite.ssrLoadModule('/src/data/branches.ts')
const { MAP_RADIUS } = await vite.ssrLoadModule('/src/lib/geo.ts')
await vite.close()

const box = ({ lat, lng }) => {
  const dLat = MAP_RADIUS / 111320
  const dLng = dLat / Math.cos((lat * Math.PI) / 180)
  return { south: lat - dLat, north: lat + dLat, west: lng - dLng, east: lng + dLng }
}

/** Roads and coastline inside the box, each as a list of points. */
async function lines(b, name) {
  const url = `https://api.openstreetmap.org/api/0.6/map.json?bbox=${b.west},${b.south},${b.east},${b.north}`
  const response = await fetch(url, { headers: { 'User-Agent': 'static-site-build' }, signal: AbortSignal.timeout(45_000) })
  if (!response.ok) throw new Error(`OpenStreetMap answered ${response.status} for ${name}. Try again in a few minutes.`)
  const { elements } = await response.json()
  const points = new Map(elements.filter((e) => e.type === 'node').map((e) => [e.id, e]))
  return elements
    .filter((e) => e.type === 'way' && (e.tags?.natural === 'coastline' || (e.tags?.highway ?? '').replace('_link', '') in widths))
    .map((e) => ({ type: e.tags.natural === 'coastline' ? 'coast' : e.tags.highway.replace('_link', ''), points: e.nodes.map((id) => points.get(id)) }))
}

async function draw(branch) {
  const b = box(branch.position)
  const paths = {}
  for (const { type, points } of await lines(b, branch.id)) {
    const width = type === 'coast' ? 4 : widths[type]
    let last = null
    let d = ''
    for (const point of points) {
      // Points far outside the frame may be missing and break the line.
      if (!point) { last = null; continue }
      const x = Math.round(((point.lon - b.west) / (b.east - b.west)) * SIZE)
      const y = Math.round(((b.north - point.lat) / (b.north - b.south)) * SIZE)
      if (last && Math.hypot(x - last[0], y - last[1]) < 3) continue
      d += `${last ? 'L' : 'M'}${x} ${y}`
      last = [x, y]
    }
    const key = `${type === 'coast' ? 'coast' : 'road'}-${width}`
    paths[key] = (paths[key] ?? '') + d
  }
  const drawn = Object.entries(paths)
    .sort(([a], [b]) => a.split('-')[1] - b.split('-')[1])
    .map(([key, d]) => {
      const [kind, width] = key.split('-')
      const opacity = kind === 'coast' || width > 4 ? 0.8 : 0.4
      return `<path stroke-width="${width}" stroke-opacity="${opacity}"${kind === 'coast' ? ' stroke-dasharray="12 8"' : ''} d="${d}"/>`
    })
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}"><g fill="none" stroke="#b9bbc5" stroke-linecap="round" stroke-linejoin="round">${drawn.join('')}</g></svg>\n`
  await writeFile(`${OUT}/${branch.id}.svg`, svg)
  console.log(`${branch.id}.svg, ${Math.round(svg.length / 1024)} KB`)
}

await mkdir(OUT, { recursive: true })
// Name a branch to draw only that one: npm run maps -- baniyas
const only = process.argv.slice(2)
for (const branch of allBranches) if (!only.length || only.includes(branch.id)) await draw(branch)
