import { useLocation } from 'react-router'
import { getLocaleFromPath, getPagePath, localizePath } from 'src/core/helpers'

export const useLocale = () => {
  const { pathname } = useLocation()
  const locale = getLocaleFromPath(pathname)

  return {
    locale,
    page: getPagePath(pathname),
    /** Adds the current language to a path such as '/services/' or '/#booking'. */
    to: (path: string) => localizePath(path, locale)
  }
}
