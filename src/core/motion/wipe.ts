import { prefersReducedMotion } from 'src/core/helpers'

type Direction = 'down' | 'left' | 'right'

const TIMING = { duration: 800, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'both' } as const
const EDGE = 'wipe-edge'

/** What the new page is clipped to at the start, and how the gold edge travels along with it. */
const WIPES: Record<Direction, { clip: string; edge: string; from: string; to: string }> = {
  down: { clip: 'inset(0 0 100% 0)', edge: 'inset: 0 0 auto; height: 5px', from: 'translateY(-5px)', to: 'translateY(100vh)' },
  right: { clip: 'inset(0 100% 0 0)', edge: 'inset: 0 auto 0 0; width: 5px', from: 'translateX(-5px)', to: 'translateX(100vw)' },
  left: { clip: 'inset(0 0 0 100%)', edge: 'inset: 0 auto 0 0; width: 5px', from: 'translateX(100vw)', to: 'translateX(-5px)' }
}

let isRunning = false

const fade = async (update: () => void | Promise<void>) => {
  const root = document.getElementById('root')
  const fadeOut = root?.animate({ opacity: [1, 0] }, { duration: 200, fill: 'forwards' })
  await fadeOut?.finished
  await update()
  root?.animate({ opacity: [0, 1] }, 400)
  fadeOut?.cancel()
}

/**
 * Changes the whole page behind a gold line that sweeps across the screen.
 * Browsers without view transitions get a fade. Reduced motion, or a change during a sweep, is instant.
 */
export const wipe = async (direction: Direction, update: () => void | Promise<void>): Promise<void> => {
  if (prefersReducedMotion() || isRunning) {
    await update()
    return
  }
  // Older browsers do not have view transitions, whatever the DOM types say.
  if (!('startViewTransition' in document)) {
    await fade(update)
    return
  }

  isRunning = true
  const { clip, edge: edgeStyle, from, to } = WIPES[direction]
  const edge = document.createElement('div')
  edge.style.cssText = `position: fixed; ${edgeStyle}; background: var(--color-line); view-transition-name: ${EDGE}`

  const transition = document.startViewTransition(async () => {
    await update()
    document.body.append(edge)
  })
  try {
    await transition.ready
    const root = document.documentElement
    root.animate({ clipPath: [clip, 'inset(0)'] }, { ...TIMING, pseudoElement: '::view-transition-new(root)' })
    root.animate({ transform: [from, to] }, { ...TIMING, pseudoElement: `::view-transition-group(${EDGE})` })
    await transition.finished
  } catch {
    // The browser skipped the animation, for example in a hidden tab. The page has changed anyway.
  } finally {
    edge.remove()
    isRunning = false
  }
}
