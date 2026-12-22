import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { prefersReducedMotion } from 'src/core/helpers'

const BLADE = 'M8.2 1.8L14.6 16.1'

/** Scissors pointing up. They snip on hover and on click, and appear after one screen of scrolling. */
const BackToTop = () => {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const update = () => {
      setIsVisible(window.scrollY > window.innerHeight)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
    }
  }, [])

  const scrollToTop = () => {
    // The button is about to disappear, so keyboard focus moves to the start of the page.
    document.getElementById('main')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  }

  return (
    <button
      type='button'
      aria-label={t('common.backToTop')}
      onClick={scrollToTop}
      className={`scissors fixed right-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-30 grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-iron text-line transition-[opacity,translate,visibility] duration-300 lg:bottom-6 ${isVisible ? '' : 'invisible translate-y-4 opacity-0'}`}
    >
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' aria-hidden='true' className='size-7'>
        <g className='scissors-left'>
          <path d={BLADE} />
          <circle cx='16.2' cy='19.2' r='2.9' />
        </g>
        <g className='scissors-right'>
          <path d={BLADE} transform='matrix(-1 0 0 1 24 0)' />
          <circle cx='7.8' cy='19.2' r='2.9' />
        </g>
      </svg>
    </button>
  )
}

export default BackToTop
