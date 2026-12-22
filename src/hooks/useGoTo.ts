import { createContext, useContext } from 'react'

export const TransitionContext = createContext<(to: string) => void>(() => undefined)

/** Navigates with the page transition. */
export const useGoTo = () => useContext(TransitionContext)
