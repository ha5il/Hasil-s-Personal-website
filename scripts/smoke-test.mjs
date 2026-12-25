// Smoke test for the built site. Run it after `npm run build:seo`
// (`npm run smoke`); CI runs it before every deploy.
//
// Part 1 reads every prerendered page in dist/ (routes from dist/sitemap.xml,
// plus /404) and checks its content, head tags, JSON-LD and local references.
// Part 2 opens a few pages in headless Chrome and checks that the app mounts,
// navigates and logs no errors.
//
// Prints one `path: what is wrong` line per failure and exits 1 if there are any.

import http from 'node:http'
import { existsSync } from 'node:fs'
import { readFile, readdir, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, extname, join, relative, sep } from 'node:path'
import puppeteer from 'puppeteer-core'
import { profile } from '../src/content/profile.js'
import { projectsMixins } from '../src/mixins/projectsMixins.js'
import { quotesMixins } from '../src/mixins/quotesMixins.js'
import { poemsMixins } from '../src/mixins/poemsMixins.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const SITE = profile.siteUrl
const STATIC_ROUTES = ['/', '/projects', '/quotes', '/poems', '/hire-Hasil']
const SITE_FILES = ['sitemap.xml', 'feed.xml', 'robots.txt', 'llms.txt', 'llms-full.txt', '404.html', '_redirects']
const TIMEOUT = 10000

const startedAt = Date.now()
const failures = new Set()
const fail = (path, problem) => failures.add(`${path}: ${problem}`)

if (!existsSync(DIST)) {
  console.error('✗ dist/ is missing. Run `npm run build:seo` first.')
  process.exit(1)
}

// ── helpers ─────────────────────────────────────────────────────────────────
// Lookups go through this set, not existsSync: macOS ignores case, the host does not.
const distFiles = new Set(
  (await readdir(DIST, { recursive: true, withFileTypes: true }))
    .filter(entry => entry.isFile())
    .map(entry => relative(DIST, join(entry.parentPath, entry.name)).split(sep).join('/'))
)
const readDist = file => (distFiles.has(file) ? readFile(join(DIST, file), 'utf8') : '')

const fileFor = route => (route === '/' ? 'index.html' : `${route.slice(1)}.html`)
const urlFor = route => (route === '/' ? `${SITE}/` : SITE + route)

const decode = text => text
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
const textOf = html => decode(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim()

const ATTRS = '((?:"[^"]*"|\'[^\']*\'|[^>"\'])*)'
const parseAttrs = source => Object.fromEntries(
  [...source.matchAll(/([^\s=/"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g)]
    .map(m => [m[1].toLowerCase(), decode(m[2] ?? m[3] ?? '')])
)
const tagsIn = (html, name) =>
  [...html.matchAll(new RegExp(`<${name}\\b${ATTRS}>`, 'gi'))].map(m => parseAttrs(m[1]))

const redirectSources = new Set(
  (await readDist('_redirects')).split('\n')
    .map(line => line.trim().split(/\s+/)[0])
    .filter(source => source.startsWith('/'))
)

function resolveFile(urlPath) {
  let path = urlPath.split(/[?#]/)[0]
  try { path = decodeURIComponent(path) } catch { return null }
  if (path === '/') return distFiles.has('index.html') ? 'index.html' : null
  return [path.slice(1), `${path.slice(1)}.html`].find(file => distFiles.has(file)) ?? null
}

function localPath(url) {
  if (url === SITE || url.startsWith(`${SITE}/`)) return url.slice(SITE.length) || '/'
  return url.startsWith('/') && !url.startsWith('//') ? url : null
}

function checkReference(owner, url) {
  const path = localPath(url)
  if (path && !resolveFile(path) && !redirectSources.has(path.split(/[?#]/)[0])) {
    fail(owner, `links to ${path}, which is not in dist/`)
  }
}

// ── site-wide files ─────────────────────────────────────────────────────────
for (const file of SITE_FILES) {
  if (!distFiles.has(file)) fail(file, 'file is missing')
  else if ((await stat(join(DIST, file))).size === 0) fail(file, 'file is empty')
}

const itemCount = projectsMixins.methods.getAllProjects().length +
  quotesMixins.methods.getAllquotes().length +
  poemsMixins.methods.getAllpoems().length

function checkXml(file, xml, root, entry, expected) {
  if (!xml) return
  if (!xml.startsWith('<?xml')) fail(file, 'does not start with an XML declaration')
  if (!xml.trimEnd().endsWith(`</${root}>`)) fail(file, `does not end with </${root}>`)
  const opened = xml.match(new RegExp(`<${entry}>`, 'g'))?.length ?? 0
  const closed = xml.match(new RegExp(`</${entry}>`, 'g'))?.length ?? 0
  if (opened !== closed) fail(file, `${opened} <${entry}> tags but ${closed} </${entry}> tags`)
  if (opened !== expected) fail(file, `has ${opened} <${entry}> entries, the data has ${expected}`)
}

const sitemap = await readDist('sitemap.xml')
const feed = await readDist('feed.xml')
checkXml('sitemap.xml', sitemap, 'urlset', 'url', itemCount + STATIC_ROUTES.length)
checkXml('feed.xml', feed, 'rss', 'item', itemCount)
for (const [, link] of feed.matchAll(/<link>([^<]+)<\/link>/g)) checkReference('feed.xml', link)

const robotsTxt = await readDist('robots.txt')
if (robotsTxt && !robotsTxt.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt', 'does not point to the sitemap')
if (/^Disallow:\s*\/\s*$/im.test(robotsTxt)) fail('robots.txt', 'blocks the whole site')

if (distFiles.has('site.webmanifest')) {
  try {
    const manifest = JSON.parse(await readDist('site.webmanifest'))
    for (const icon of manifest.icons ?? []) checkReference('site.webmanifest', icon.src)
  } catch (err) {
    fail('site.webmanifest', `is not valid JSON (${err.message})`)
  }
}

for (const file of distFiles) {
  if (!file.endsWith('.css')) continue
  for (const [, url] of (await readDist(file)).matchAll(/url\(\s*["']?([^"')\s]+)/g)) {
    if (/^(?:data:|#|[a-z]+:\/\/|\/\/)/i.test(url)) continue
    checkReference(file, new URL(url, `${SITE}/${file}`).href)
  }
}

// ── prerendered pages ───────────────────────────────────────────────────────
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(m => decode(m[1].trim()).replace(/^https?:\/\/[^/]+/, '') || '/')
routes.push('/404')

const titleOf = html => textOf(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '')
const metaOf = (html, key) =>
  tagsIn(html, 'meta').find(meta => meta.name === key || meta.property === key)?.content ?? ''

const shell = await readFile(join(ROOT, 'index.html'), 'utf8')
const home = await readDist('index.html')
const defaultTitles = new Set([titleOf(shell), titleOf(home)])
const defaultDescriptions = new Set([metaOf(shell, 'description'), metaOf(home, 'description')])

function checkJsonLd(file, blocks, route) {
  for (const block of blocks) {
    let data
    try {
      data = JSON.parse(block)
    } catch (err) {
      fail(file, `JSON-LD does not parse (${err.message})`)
      continue
    }
    const nodes = [data].flat()
    if (!nodes.length) fail(file, 'JSON-LD is empty')
    for (const node of nodes) {
      if (!node?.['@context']) fail(file, 'JSON-LD node has no @context')
      if (!node?.['@type'] && !node?.['@graph']) fail(file, 'JSON-LD node has no @type or @graph')
    }
    if (route !== '/404' && !nodes.some(node => node?.url === urlFor(route))) {
      fail(file, `JSON-LD has no node for ${urlFor(route)}`)
    }
  }
}

const pageTitles = new Map()

async function checkPage(route) {
  const file = fileFor(route)
  if (!distFiles.has(file)) return fail(file, 'page file is missing')
  const html = await readDist(file)
  const markup = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/gi, '$1</$2>')

  const app = markup.match(/<div\b[^>]*\bid="app"[^>]*>([\s\S]*)<\/body>/i)
  if (!app) fail(file, '#app is missing')
  else if (textOf(app[1]).length < 100) fail(file, '#app is empty or nearly empty')

  const headings = [...markup.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)]
  if (headings.length !== 1) fail(file, `has ${headings.length} <h1> tags, expected 1`)
  else if (!textOf(headings[0][1])) fail(file, '<h1> has no text')

  const title = titleOf(markup)
  const description = metaOf(markup, 'description')
  pageTitles.set(route, title)
  if (!title) fail(file, 'title is empty or missing')
  if (!description) fail(file, 'meta description is empty or missing')
  if (route !== '/') {
    if (defaultTitles.has(title)) fail(file, `title is the homepage default "${title}"`)
    if (defaultDescriptions.has(description)) fail(file, 'meta description is the homepage default')
  }
  for (const [label, value] of [['title', title], ['meta description', description]]) {
    if (/\b(?:undefined|NaN)\b|\[object /.test(value)) fail(file, `${label} has a broken value: "${value}"`)
  }

  const canonicals = tagsIn(markup, 'link').filter(link => link.rel === 'canonical')
  if (canonicals.length !== 1) fail(file, `has ${canonicals.length} canonical links, expected 1`)
  else if (canonicals[0].href !== urlFor(route)) fail(file, `canonical is ${canonicals[0].href}, expected ${urlFor(route)}`)
  const ogUrl = metaOf(markup, 'og:url')
  if (ogUrl !== urlFor(route)) fail(file, `og:url is ${ogUrl || 'missing'}, expected ${urlFor(route)}`)

  for (const key of ['og:title', 'og:description', 'og:image', 'og:type', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!metaOf(markup, key)) fail(file, `${key} is empty or missing`)
  }
  for (const key of ['og:title', 'twitter:title']) {
    const value = metaOf(markup, key)
    if (value && value !== title) fail(file, `${key} "${value}" does not match the title "${title}"`)
  }
  for (const key of ['og:image', 'twitter:image']) {
    const image = metaOf(markup, key)
    if (image && !image.startsWith(`${SITE}/`)) fail(file, `${key} is not on ${SITE}: ${image}`)
    else if (image) checkReference(file, image)
  }

  const robots = metaOf(markup, 'robots')
  if (route === '/404') {
    if (!/\bnoindex\b/.test(robots)) fail(file, `robots is "${robots}", expected noindex`)
  } else if (!/^index, follow\b/.test(robots)) {
    fail(file, `robots is "${robots}", expected it to start with "index, follow"`)
  }

  const blocks = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1])
  if (route !== '/404' && !blocks.length) fail(file, 'has no JSON-LD')
  checkJsonLd(file, blocks, route)

  const unresolved = new Set([...markup.matchAll(/<(b-[a-z-]+|router-(?:link|view))\b/gi)].map(m => m[1].toLowerCase()))
  for (const tag of unresolved) fail(file, `has an unresolved <${tag}> tag`)

  const localhost = html.match(/(?:localhost|127\.0\.0\.1)[^\s"'<]*/)
  if (localhost) fail(file, `contains a local address: ${localhost[0]}`)

  const references = new Set()
  for (const [, source] of markup.matchAll(new RegExp(`<[a-z][\\w-]*\\b${ATTRS}>`, 'gi'))) {
    const attrs = parseAttrs(source)
    for (const name of ['src', 'href', 'poster']) if (attrs[name]) references.add(attrs[name])
    for (const candidate of (attrs.srcset ?? '').split(',')) references.add(candidate.trim().split(/\s+/)[0])
  }
  for (const url of references) checkReference(file, url)
}

for (const route of routes) await checkPage(route)

// ── runtime check in Chrome ─────────────────────────────────────────────────
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.txt': 'text/plain',
  '.xml': 'application/xml', '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2'
}

function startServer() {
  const server = http.createServer(async (req, res) => {
    const found = resolveFile(req.url)
    const file = found ?? '404.html'
    try {
      const body = await readFile(join(DIST, file))
      res.writeHead(found ? 200 : 404, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' })
      res.end(body)
    } catch {
      res.writeHead(404)
      res.end('Not found')
    }
  })
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)))
}

function resolveChrome() {
  const chrome = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
  ].find(path => path && existsSync(path))
  if (!chrome) throw new Error('no Chrome binary found, set CHROME_PATH=/path/to/chrome')
  return chrome
}

async function checkRuntime(browser, base, route, target) {
  const label = `${route} (in browser)`
  const page = await browser.newPage()
  const problems = new Set()
  const isLocal = url => url.startsWith(`${base}/`)

  await page.setViewport({ width: 1280, height: 900 })
  await page.setRequestInterception(true)
  page.on('request', request => {
    const url = request.url()
    if (isLocal(url) || /^(?:data|blob|about):/.test(url)) request.continue()
    else request.abort()
  })
  page.on('response', response => {
    if (isLocal(response.url()) && response.status() >= 400) {
      problems.add(`request for ${response.url().slice(base.length)} returned ${response.status()}`)
    }
  })
  page.on('requestfailed', request => {
    const reason = request.failure()?.errorText ?? 'unknown error'
    if (isLocal(request.url()) && reason !== 'net::ERR_ABORTED') {
      problems.add(`request for ${request.url().slice(base.length)} failed (${reason})`)
    }
  })
  page.on('pageerror', err => problems.add(`uncaught error: ${err?.message ?? err}`))
  page.on('console', message => {
    if (message.type() !== 'error' || message.text().startsWith('Failed to load resource')) return
    const source = message.location()?.url
    if (!source || isLocal(source)) problems.add(`console.error: ${message.text()}`)
  })

  try {
    await page.goto(base + route, { waitUntil: 'networkidle0', timeout: TIMEOUT })
    // The snapshot already holds the nav, so its presence proves nothing. The
    // marker survives the click only if the mounted router handled it.
    const clicked = await page.evaluate(href => {
      window.__smokeMarker = true
      const link = document.querySelector(`.nav a[href="${href}"]`)
      link?.click()
      return Boolean(link)
    }, target)
    if (!clicked) {
      problems.add(`nav link to ${target} is missing after mount`)
    } else {
      const arrived = await page.waitForFunction((path, title) =>
        location.pathname === path && document.title === title &&
        document.querySelectorAll('h1').length === 1,
      { timeout: TIMEOUT }, target, pageTitles.get(target)).then(() => true, () => false)
      if (!arrived) problems.add(`clicking the nav link to ${target} did not show that page`)
      else if (!await page.evaluate(() => window.__smokeMarker === true)) {
        problems.add(`clicking the nav link to ${target} reloaded the page, the app did not mount`)
      }
      await page.waitForNetworkIdle({ idleTime: 300, timeout: TIMEOUT })
    }
  } catch (err) {
    problems.add(err.message)
  }
  for (const problem of problems) fail(label, problem)
  await page.close()
}

const firstRoute = kind => routes.find(route => route.startsWith(`/${kind}/`))
const journeys = [
  ['/', '/projects'],
  [firstRoute('project'), '/quotes'],
  [firstRoute('poem'), '/'],
  [firstRoute('quote'), '/hire-Hasil'],
  ['/hire-Hasil', '/poems']
].filter(([route]) => route)

const server = await startServer()
let browser
try {
  browser = await puppeteer.launch({
    executablePath: resolveChrome(),
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  })
  const base = `http://127.0.0.1:${server.address().port}`
  for (const [route, target] of journeys) await checkRuntime(browser, base, route, target)
} catch (err) {
  fail('browser check', err.message)
} finally {
  await browser?.close()
  server.closeAllConnections()
  server.close()
}

// ── report ──────────────────────────────────────────────────────────────────
const seconds = ((Date.now() - startedAt) / 1000).toFixed(1)
if (failures.size) {
  for (const line of failures) console.error(line)
  console.error(`\n✗ Smoke test failed: ${failures.size} problem${failures.size > 1 ? 's' : ''} in ${routes.length} pages (${seconds}s).`)
  process.exit(1)
}
console.log(`✓ Smoke test passed: ${routes.length} pages checked, ${journeys.length} opened in Chrome (${seconds}s).`)
