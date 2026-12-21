// Checks the built site in dist/ for SEO mistakes: npm run check
// Also runs before every deployment, and stops it if something is wrong.
import { access, readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const ORIGIN = 'https://hotncoolcafe.com'
const problems = []
const files = (await readdir('dist', { recursive: true })).filter((file) => file.endsWith('.html'))
const html = new Map()
for (const file of files) html.set(file, await readFile(path.join('dist', file), 'utf8'))

const exists = (file) => access(file).then(() => true, () => false)
const count = (text, pattern) => (text.match(pattern) ?? []).length
const decode = (text) => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<')
const seen = { title: new Map(), description: new Map() }
const indexable = []

for (const [file, text] of html) {
  const report = (message) => problems.push(`${file}: ${message}`)
  const address = `/${file.replace(/index\.html$/, '')}`
  const title = decode(text.match(/<title>(.*?)<\/title>/)?.[1] ?? '')
  const description = decode(text.match(/<meta name="description" content="(.*?)">/)?.[1] ?? '')
  const body = text.slice(text.indexOf('<body>'))

  if (count(text, /<title>/g) !== 1 || !title) report('needs exactly one title')
  if (!description) report('has no description')
  if (!/<html lang="[a-z-]+" dir="(ltr|rtl)">/.test(text)) report('has no language on <html>')
  if (count(body, /<h1[\s>]/g) !== 1) report('needs exactly one h1')
  let last = 0
  for (const [, level] of body.matchAll(/<h([1-6])[\s>]/g)) {
    if (level - last > 1) report(`jumps from h${last} to h${level}`)
    last = Number(level)
  }
  for (const [tag] of body.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(tag)) report(`image without alt: ${tag.slice(0, 80)}`)
    if (!/\bwidth="/.test(tag) || !/\bheight="/.test(tag)) report(`image without size: ${tag.slice(0, 80)}`)
  }
  if (text.includes('github.io')) report('mentions a github.io address')

  if (file === '404.html') {
    if (!text.includes('content="noindex"')) report('must be noindex')
  } else {
    indexable.push(ORIGIN + address)
    if (/name="robots"[^>]*noindex/.test(text)) report('is noindex')
    if (!text.includes(`<link rel="canonical" href="${ORIGIN}${address}">`)) report('has a wrong canonical address')
    for (const name of ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card', 'twitter:title']) {
      if (!text.includes(`"${name}"`)) report(`has no ${name}`)
    }
    if (title.length > 65) report(`title is ${title.length} characters`)
    if (description.length < 60 || description.length > 170) report(`description is ${description.length} characters`)
    for (const [kind, value] of [['title', title], ['description', description]]) {
      if (seen[kind].has(value)) report(`same ${kind} as ${seen[kind].get(value)}`)
      seen[kind].set(value, file)
    }
    const blocks = [...text.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    if (blocks.length !== 1) report('needs one structured data block')
    for (const [, json] of blocks) {
      try { JSON.parse(json) } catch { report('structured data is not valid JSON') }
    }
  }

  const links = [...text.matchAll(/(?:href|src)="(\/[^"]*)"/g)].map(([, link]) => link)
  const sources = [...text.matchAll(/srcset="([^"]*)"/gi)].flatMap(([, set]) => set.split(',').map((entry) => entry.trim().split(' ')[0]))
  for (const link of new Set([...links, ...sources])) {
    const [target, hash] = link.split('#')
    const page = path.join(target, 'index.html').slice(1)
    if (target.endsWith('/') ? !html.has(page) : !(await exists(`dist${target}`))) report(`broken link ${link}`)
    else if (hash && !html.get(page)?.includes(`id="${hash}"`)) report(`no #${hash} on ${target}`)
  }
}

const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url)
for (const url of indexable) if (!listed.includes(url)) problems.push(`sitemap.xml: missing ${url}`)
for (const url of listed) if (!indexable.includes(url)) problems.push(`sitemap.xml: lists ${url}, which is not a page`)
if (new Set(listed).size !== listed.length) problems.push('sitemap.xml: lists a page twice')
const robots = await readFile('dist/robots.txt', 'utf8')
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`) || /^Disallow:\s*\S/m.test(robots)) problems.push('robots.txt: no sitemap line, or it blocks something')
if ((await readFile('dist/CNAME', 'utf8')).trim() !== new URL(ORIGIN).host) problems.push('CNAME: wrong domain')

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`${files.length} pages checked, no problems. ${listed.length} addresses in the sitemap.`)
