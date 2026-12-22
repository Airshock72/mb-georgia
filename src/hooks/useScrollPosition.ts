import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { getPagePath, prefersReducedMotion } from 'src/core/helpers'

/**
 * Scrolls to the hash target, or to the top of a new page. A link to the current page, such as the logo,
 * also returns to the top. Switching language keeps the position.
 */
export const useScrollPosition = (): void => {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const page = getPagePath(pathname)
  const previousPage = useRef<string | null>(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    const isFirst = previousPage.current === null
    const isSamePage = previousPage.current === page
    const isSamePath = previousPath.current === pathname
    previousPage.current = page
    previousPath.current = pathname
    const isSmooth = isSamePage && !prefersReducedMotion()

    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      target.scrollIntoView({ behavior: isSmooth ? 'smooth' : 'instant' })
    } else if (!isFirst && (!isSamePage || (isSamePath && navigationType !== 'POP'))) {
      window.scrollTo({ top: 0, behavior: isSmooth ? 'smooth' : 'instant' })
    }
  }, [hash, key, page, pathname, navigationType])
}
