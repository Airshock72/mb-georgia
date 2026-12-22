import { asset, LOCALES, localizePath } from 'src/core/helpers'
import { i18nByLocale } from 'src/core/i18n'
import type { Locale } from 'src/core/types'
import { business, isDemo, SITE_ORIGIN } from 'src/data/business'
import { images } from 'src/data/images'

export type PageId = 'home' | 'services' | 'notFound'

export const PAGE_PATHS: Record<Exclude<PageId, 'notFound'>, string> = { home: '/', services: '/services/' }

export const getPageId = (page: string): PageId => {
  if (page === PAGE_PATHS.home) return 'home'
  return page === PAGE_PATHS.services ? 'services' : 'notFound'
}

export const getAbsoluteUrl = (page: string, locale: Locale): string =>
  SITE_ORIGIN + asset(localizePath(page, locale).slice(1))

export const getPageMeta = (id: PageId, locale: Locale) => {
  const { t } = i18nByLocale[locale]
  return { title: t(`seo.${id}.title`), description: t(`seo.${id}.description`) }
}

const getStructuredData = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  '@id': `${getAbsoluteUrl('/', 'ka')}#business`,
  name: business.name[locale],
  url: getAbsoluteUrl('/', locale),
  image: [images.salon, images.facade].map(({ file, width }) => `${SITE_ORIGIN}${asset(`images/${file}-${width}.webp`)}`),
  logo: SITE_ORIGIN + asset('icon-512.png'),
  telephone: business.phone.href.replace('tel:', ''),
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.street[locale],
    addressLocality: locale === 'ka' ? 'თბილისი' : 'Tbilisi',
    addressCountry: 'GE'
  },
  geo: { '@type': 'GeoCoordinates', ...business.coordinates },
  hasMap: business.mapsUrl,
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    ...business.hours
  },
  sameAs: [business.facebookUrl]
})

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const getAlternates = (page: string) => [
  ...LOCALES.map((locale) => ({ language: locale as string, href: getAbsoluteUrl(page, locale) })),
  { language: 'x-default', href: getAbsoluteUrl(page, 'ka') }
]

/** Everything page-specific in <head>, written into the static HTML by build/prerender.ts. */
export const renderHead = (id: PageId, locale: Locale): string => {
  const { title, description } = getPageMeta(id, locale)
  const tags = [`<title>${escape(title)}</title>`, `<meta name="description" content="${escape(description)}" />`]
  if (isDemo || id === 'notFound') tags.push('<meta name="robots" content="noindex, nofollow" />')
  if (id === 'notFound') return tags.join('\n    ')

  const page = PAGE_PATHS[id]
  const url = getAbsoluteUrl(page, locale)
  const socialImage = SITE_ORIGIN + asset('og-image.jpg')
  const social: Record<string, string> = {
    'og:type': 'website',
    'og:site_name': business.name[locale],
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:locale': locale === 'ka' ? 'ka_GE' : 'en_US',
    'og:image': socialImage,
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:alt': business.name[locale]
  }
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    ...getAlternates(page).map(({ language, href }) => `<link rel="alternate" hreflang="${language}" href="${href}" />`),
    ...Object.entries(social).map(([property, content]) => `<meta property="${property}" content="${escape(content)}" />`),
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    `<meta name="twitter:image" content="${socialImage}" />`
  )
  if (id === 'home') {
    const data = JSON.stringify(getStructuredData(locale)).replace(/</g, '\\u003c')
    tags.push(`<script type="application/ld+json">${data}</script>`)
  }
  return tags.join('\n    ')
}

/** Keeps the head right after navigation in the browser. */
export const updateHead = (id: PageId, page: string, locale: Locale): void => {
  const { title, description } = getPageMeta(id, locale)
  document.documentElement.lang = locale
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', getAbsoluteUrl(page, locale))
  getAlternates(page).forEach(({ language, href }) => {
    document.querySelector(`link[hreflang="${language}"]`)?.setAttribute('href', href)
  })
}
