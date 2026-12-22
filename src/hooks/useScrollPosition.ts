import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { getPagePath, prefersReducedMotion } from 'src/core/helpers'

/** Scrolls to the hash target, or to the top of a new page. Going back is left to the browser. */
export const useScrollPosition = (): void => {
  const { pathname, hash, key } = useLocation()
  const page = getPagePath(pathname)
  const previousPage = useRef<string | null>(null)

  useEffect(() => {
    const isFirst = previousPage.current === null
    const isSamePage = previousPage.current === page
    previousPage.current = page

    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      const isSmooth = isSamePage && !prefersReducedMotion()
      target.scrollIntoView({ behavior: isSmooth ? 'smooth' : 'instant' })
    } else if (!isFirst && !isSamePage) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [hash, key, page])
}
