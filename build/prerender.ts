import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

interface StaticPage {
  file: string
  locale: string
  head: string
  body: string
}

interface ServerEntry {
  renderPages: () => Array<StaticPage>
  renderSitemap: () => string
  sitemapUrl: string
}

const dist = resolve('dist')
const entry = (await import(pathToFileURL(resolve('node_modules/.ssr/entry-server.js')).href)) as ServerEntry
const template = await readFile(resolve(dist, 'index.html'), 'utf8')

const write = async (file: string, content: string) => {
  const path = resolve(dist, file)
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, content)
}

for (const { file, locale, head, body } of entry.renderPages()) {
  const html = template
    .replace('<html lang="ka"', `<html lang="${locale}"`)
    .replace(/\s*<title>.*<\/title>/, '')
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => body)
  await write(file, html)
  console.info(`prerendered ${file}`)
}

await write('sitemap.xml', entry.renderSitemap())
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${entry.sitemapUrl}\n`)
