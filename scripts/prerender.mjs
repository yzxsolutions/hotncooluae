// Last step of `npm run build`: writes a real HTML file for every page, so each
// address works on GitHub Pages when opened directly or refreshed.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { headTags, openQuestions, renderPage, routes, site } from '../.ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
const font = (await readdir('dist/assets')).find((file) => /^archivo-latin.*\.woff2$/.test(file))
if (!font) throw new Error('Main font file not found in dist/assets')
const preload = `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>`

for (const page of routes) {
  const html = template
    .replace('<html lang="en" dir="ltr">', `<html lang="${site.lang}" dir="${site.dir}">`)
    // The page is readable without the script, so the photo and font go first.
    .replace('<script type="module"', '<script type="module" fetchpriority="low"')
    .replace('<!--head-->', () => `${preload}\n    ${headTags(page)}`)
    .replace('<!--app-->', () => renderPage(page))
  const file = path.join('dist', page.path.endsWith('/') ? `${page.path}index.html` : page.path)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
}

// No <lastmod>: a build date is not a change date, and Google stops trusting
// the field when it is wrong.
const urls = routes
  .filter((page) => page.path.endsWith('/'))
  .map((page) => `  <url><loc>${site.url}${page.path}</loc></url>`)
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
await rm('.ssr', { recursive: true, force: true })

console.log(`\n${routes.length} pages written to dist/`)
const missing = openQuestions()
if (missing.length) console.log(`\nTo confirm before launch:\n${missing.map((line) => `  - ${line}`).join('\n')}\n`)
