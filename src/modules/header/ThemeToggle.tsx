import { useTranslation } from 'react-i18next'
import { useTheme } from 'src/hooks/useTheme'

const ThemeToggle = () => {
  const { t } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type='button'
      aria-label={t(isDark ? 'nav.toLight' : 'nav.toDark')}
      onClick={toggleTheme}
      className='grid size-11 shrink-0 cursor-pointer place-items-center'
    >
      <svg viewBox='0 0 24 24' className='size-6' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
        {isDark ? (
          <>
            <circle cx='12' cy='12' r='4.2' />
            <path d='M12 2.5V4.5M12 19.5V21.5M2.5 12H4.5M19.5 12H21.5M5.3 5.3L6.7 6.7M17.3 17.3L18.7 18.7M18.7 5.3L17.3 6.7M6.7 17.3L5.3 18.7' />
          </>
        ) : (
          <path d='M20 14.5A8.5 8.5 0 0 1 9.5 4A8.5 8.5 0 1 0 20 14.5Z' />
        )}
      </svg>
    </button>
  )
}

export default ThemeToggle
