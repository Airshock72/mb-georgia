import { useSyncExternalStore } from 'react'
import { getTheme, setTheme, subscribeToTheme, type Theme } from 'src/core/theme'

export const useTheme = () => {
  const theme = useSyncExternalStore<Theme>(subscribeToTheme, getTheme, () => 'light')

  return {
    theme,
    toggleTheme: () => {
      setTheme(theme === 'dark' ? 'light' : 'dark')
    }
  }
}
