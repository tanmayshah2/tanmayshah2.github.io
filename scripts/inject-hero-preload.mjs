import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const assetsDir = join(process.cwd(), 'dist', 'assets')
const hero = readdirSync(assetsDir).find((name) =>
  /^hero-front-clear.*\.jpg$/.test(name),
)

if (!hero) {
  console.warn('inject-hero-preload: no hero image found in dist/assets')
  process.exit(0)
}

const indexPath = join(process.cwd(), 'dist', 'index.html')
let html = readFileSync(indexPath, 'utf8')
const href = `/assets/${hero}`
const tag = `    <link rel="preload" as="image" href="${href}" fetchpriority="high" />\n`

if (!html.includes(href)) {
  html = html.replace('<title>', `${tag}    <title>`)
  writeFileSync(indexPath, html)
}

console.log(`inject-hero-preload: ${href}`)
