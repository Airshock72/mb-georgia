import { createInstance, type i18n } from 'i18next'
import { initReactI18next } from 'react-i18next'
import { en } from 'src/core/i18n/en'
import { type Dictionary, ka } from 'src/core/i18n/ka'
import type { Locale } from 'src/core/types'

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: { translation: Dictionary }
  }
}

const create = (lng: Locale, translation: Dictionary): i18n => {
  const instance = createInstance()
  void instance.use(initReactI18next).init({
    lng,
    initAsync: false,
    resources: { [lng]: { translation } },
    interpolation: { escapeValue: false }
  })
  return instance
}

/** One instance per language: the URL picks one, so static rendering and the browser always agree. */
export const i18nByLocale: Record<Locale, i18n> = { ka: create('ka', ka), en: create('en', en) }
