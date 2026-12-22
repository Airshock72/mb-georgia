import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from 'src/App'
import { LOCALES, localizePath } from 'src/core/helpers'
import { getAbsoluteUrl, getAlternates, PAGE_PATHS, type PageId, renderHead } from 'src/core/seo'
import type { Locale } from 'src/core/types'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

const renderPage = (id: PageId, path: string, locale: Locale, file: string) => ({
  file,
  locale,
  head: renderHead(id, locale),
  body: renderToString(
    <StaticRouter basename={basename} location={basename + path}>
      <App />
    </StaticRouter>
  )
})

const localizedPages = (['home', 'services'] as const).flatMap((id) =>
  LOCALES.map((locale) => ({ id, locale, page: PAGE_PATHS[id], path: localizePath(PAGE_PATHS[id], locale) }))
)

export const renderPages = () => [
  ...localizedPages.map(({ id, locale, path }) => renderPage(id, path, locale, `${path.slice(1)}index.html`)),
  renderPage('notFound', '/404/', 'ka', '404.html')
]

export const sitemapUrl = getAbsoluteUrl('/sitemap.xml', 'ka')

export const renderSitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${localizedPages
  .map(
    ({ page, locale }) => `  <url>
    <loc>${getAbsoluteUrl(page, locale)}</loc>
${getAlternates(page)
  .map(({ language, href }) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${href}" />`)
  .join('\n')}
  </url>`
  )
  .join('\n')}
</urlset>
`
