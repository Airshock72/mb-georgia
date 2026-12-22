import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router'
import { localizePath, prefersReducedMotion } from 'src/core/helpers'
import { gsap, motion } from 'src/core/motion'
import type { Locale } from 'src/core/types'
import { useLocale } from 'src/hooks/useLocale'

const LOOPS: Record<Locale, string> = {
  ka: 'M2 34C8 34 12 39 22 39C42 39 42 5 22 5C2 5 2 39 22 39C32 39 38 34 46 34',
  en: 'M86 34C80 34 76 39 66 39C46 39 46 5 66 5C86 5 86 39 66 39C56 39 50 34 42 34'
}

interface Anchor {
  element: Element
  top: number
}

/** The section at the top of the screen, so the same one stays there when text lengths change. */
const getAnchor = (): Anchor | null => {
  const sections = Array.from(document.querySelectorAll('main section'))
  const element = sections.findLast((section) => section.getBoundingClientRect().top < window.innerHeight / 3)
  return element ? { element, top: element.getBoundingClientRect().top } : null
}

const LanguageSwitch = () => {
  const { t } = useTranslation()
  const { locale, page } = useLocale()
  const { search } = useLocation()
  const navigate = useNavigate()
  const loopRef = useRef<SVGPathElement>(null)
  const anchorRef = useRef<Anchor | null>(null)
  const [hasSwitched, setHasSwitched] = useState(false)
  const other: Locale = locale === 'ka' ? 'en' : 'ka'

  // useTranslation swaps the text one render after the locale changes, so measure on the next frame.
  useEffect(() => {
    const anchor = anchorRef.current
    if (!anchor) return
    anchorRef.current = null
    const frame = requestAnimationFrame(() => {
      window.scrollBy({ top: anchor.element.getBoundingClientRect().top - anchor.top, behavior: 'instant' })
    })
    return () => {
      cancelAnimationFrame(frame)
    }
  }, [locale])

  const switchLanguage = () => {
    const change = () => {
      anchorRef.current = getAnchor()
      setHasSwitched(true)
      void navigate(localizePath(page, other) + search, { replace: true, preventScrollReset: true })
    }
    if (prefersReducedMotion()) {
      change()
      return
    }

    const text = '#main, footer, #site-nav'
    gsap
      .timeline()
      .to(loopRef.current, { strokeDashoffset: -1, duration: motion.fast, ease: 'power2.in' }, 0)
      .to(text, { opacity: 0, duration: motion.fast }, 0)
      .add(change)
      .fromTo(loopRef.current, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: motion.normal, ease: 'power2.out' }, '+=0.03')
      .to(text, { opacity: 1, duration: motion.normal, clearProps: 'opacity' }, '<')
  }

  return (
    <>
      <button
        type='button'
        onClick={switchLanguage}
        className='relative flex h-11 w-22 shrink-0 cursor-pointer items-center text-sm'
      >
        <span className={`flex-1 ${locale === 'ka' ? 'font-semibold' : 'text-muted'}`}>ქა</span>
        <span className={`flex-1 ${locale === 'en' ? 'font-semibold' : 'text-muted'}`}>EN</span>
        <span lang={other} className='sr-only'>{t('nav.switchLanguage')}</span>
        <svg viewBox='0 0 88 44' fill='none' aria-hidden='true' className='absolute inset-0'>
          <path ref={loopRef} d={LOOPS[locale]} pathLength='1' strokeDasharray='1' className='stroke-line' strokeWidth='2' />
        </svg>
      </button>
      <span role='status' className='sr-only'>
        {hasSwitched && t('nav.languageChanged')}
      </span>
    </>
  )
}

export default LanguageSwitch
