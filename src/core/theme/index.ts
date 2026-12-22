export type Theme = 'light' | 'dark'

/** Keep the key and the colours in sync with the inline script in index.html. */
const STORAGE_KEY = 'mb-theme'
const BROWSER_COLORS: Record<Theme, string> = { light: '#eeefec', dark: '#1d1520' }

const listeners = new Set<() => void>()

export const getTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

export const setTheme = (theme: Theme): void => {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BROWSER_COLORS[theme])
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage can be blocked. The theme then lasts until the page is closed.
  }
  listeners.forEach((listener) => {
    listener()
  })
}

export const subscribeToTheme = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
