import type { Locale } from 'src/core/types'

const EN_PREFIX = '/en'

export const LOCALES: Array<Locale> = ['ka', 'en']

export const getLocaleFromPath = (pathname: string): Locale =>
  pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`) ? 'en' : 'ka'

/** Removes the locale and guarantees a trailing slash: '/en/services' -> '/services/'. */
export const getPagePath = (pathname: string): string => {
  const path = getLocaleFromPath(pathname) === 'en' ? pathname.slice(EN_PREFIX.length) : pathname
  return path.endsWith('/') ? path : `${path}/`
}

export const localizePath = (page: string, locale: Locale): string => (locale === 'en' ? `${EN_PREFIX}${page}` : page)

/** Files in /public, served below the site's base path. */
export const asset = (path: string): string => import.meta.env.BASE_URL + path

export const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches
