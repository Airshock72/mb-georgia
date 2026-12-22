import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import { wipe } from 'src/core/motion/wipe'
import { getTheme, setTheme, subscribeToTheme, type Theme } from 'src/core/theme'

export const useTheme = () => {
  const theme = useSyncExternalStore<Theme>(subscribeToTheme, getTheme, () => 'light')

  return {
    theme,
    toggleTheme: () => {
      void wipe('down', () => {
        flushSync(() => {
          setTheme(getTheme() === 'dark' ? 'light' : 'dark')
        })
      })
    }
  }
}
