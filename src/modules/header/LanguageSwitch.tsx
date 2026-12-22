import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router'
import { localizePath, prefersReducedMotion } from 'src/core/helpers'
import { gsap, motion } from 'src/core/motion'
import { wipe } from 'src/core/motion/wipe'
import type { Locale } from 'src/core/types'
import { useLocale } from 'src/hooks/useLocale'

const LOOPS: Record<Locale, string> = {
  ka: 'M2 34C8 34 12 39 22 39C42 39 42 5 22 5C2 5 2 39 22 39C32 39 38 34 46 34',
  en: 'M86 34C80 34 76 39 66 39C46 39 46 5 66 5C86 5 86 39 66 39C56 39 50 34 42 34'
}

/** The section at the top of the screen, so the same one stays there when text lengths change. */
const getAnchor = (): Element | undefined =>
  Array.from(document.querySelectorAll('main section')).findLast(
    (section) => section.getBoundingClientRect().top < window.innerHeight / 3
  )

const LanguageSwitch = () => {
  const { t } = useTranslation()
  const { locale, page } = useLocale()
  const { search } = useLocation()
  const navigate = useNavigate()
  const loopRef = useRef<SVGPathElement>(null)
  const onChanged = useRef<(() => void) | null>(null)
  const [hasSwitched, setHasSwitched] = useState(false)
  const other: Locale = locale === 'ka' ? 'en' : 'ka'

  useEffect(() => {
    onChanged.current?.()
    onChanged.current = null
  }, [locale, t])

  const change = async () => {
    const anchor = getAnchor()
    const top = anchor?.getBoundingClientRect().top ?? 0
    await new Promise<void>((resolve) => {
      onChanged.current = resolve
      setHasSwitched(true)
      void navigate(localizePath(page, other) + search, { replace: true, preventScrollReset: true })
    })
    if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: 'instant' })
  }

  const switchLanguage = () => {
    // A second click while the language is changing would wait for a change that never comes.
    if (onChanged.current) return
    void wipe(other === 'en' ? 'right' : 'left', change)
    if (prefersReducedMotion()) return
    gsap.fromTo(loopRef.current, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: motion.slow, delay: 0.5, ease: 'power2.out' })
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
