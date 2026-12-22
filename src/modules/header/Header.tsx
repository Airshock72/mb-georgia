import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Emblem from 'src/core/components/Emblem'
import { PageLink } from 'src/core/components/PageTransition'
import { business } from 'src/data/business'
import { useLocale } from 'src/hooks/useLocale'
import LanguageSwitch from 'src/modules/header/LanguageSwitch'
import ThemeToggle from 'src/modules/header/ThemeToggle'

const SECTIONS = ['services', 'laser', 'house', 'reviews', 'visit'] as const

const Header = () => {
  const { t } = useTranslation()
  const { locale, to } = useLocale()
  const [isOpen, setIsOpen] = useState(false)

  const close = () => {
    setIsOpen(false)
  }

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  return (
    <header className='sticky top-0 z-40 bg-page'>
      <div className='container-page flex h-(--header-height) items-center gap-2 xl:gap-4'>
        <PageLink to={to('/')} onClick={close} className='mr-auto flex min-h-11 items-center gap-3 font-serif leading-tight'>
          <Emblem className='size-11 shrink-0' />
          <span className='max-xs:sr-only'>{business.name[locale]}</span>
        </PageLink>

        <nav
          id='site-nav'
          aria-label={t('nav.label')}
          className={`${isOpen ? 'block' : 'hidden'} max-xl:absolute max-xl:inset-x-0 max-xl:top-full max-xl:max-h-[calc(100dvh-var(--header-height))] max-xl:overflow-y-auto max-xl:bg-page max-xl:pb-8 xl:block`}
        >
          <ul className='max-xl:container-page xl:flex xl:gap-4'>
            {SECTIONS.map((section) => (
              <li key={section} className='max-xl:border-b max-xl:border-rule'>
                <PageLink
                  to={to(`/#${section}`)}
                  onClick={close}
                  className='flex min-h-11 min-w-11 items-center underline-offset-8 xl:justify-center hover:underline max-xl:min-h-14 max-xl:font-serif max-xl:text-group'
                >
                  {t(`nav.${section}`)}
                </PageLink>
              </li>
            ))}
          </ul>
        </nav>

        <LanguageSwitch />
        <ThemeToggle />
        <PageLink to={to('/#booking')} className='btn btn-solid max-lg:hidden'>
          {t('common.book')}
        </PageLink>
        <button
          type='button'
          aria-expanded={isOpen}
          aria-controls='site-nav'
          aria-label={t(isOpen ? 'nav.closeMenu' : 'nav.openMenu')}
          onClick={() => {
            setIsOpen(!isOpen)
          }}
          className='grid size-11 cursor-pointer place-items-center xl:hidden'
        >
          <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' className='size-6' aria-hidden='true'>
            <path d={isOpen ? 'M5 5L19 19M19 5L5 19' : 'M3 8H21M3 16H21'} />
          </svg>
        </button>
      </div>
    </header>
  )
}

export default Header
