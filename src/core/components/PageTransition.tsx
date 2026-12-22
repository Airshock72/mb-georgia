import { type MouseEvent, type ReactNode, useCallback, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { getPagePath, prefersReducedMotion } from 'src/core/helpers'
import { gsap, motion } from 'src/core/motion'
import { TransitionContext, useGoTo } from 'src/hooks/useGoTo'

const LOOP = 'M0 60C120 60 150 104 200 104C262 104 262 16 200 16C138 16 138 104 200 104C250 104 280 60 400 60'

/** Covers the old page while the gold line ties a loop, then uncovers the new one. */
export const PageTransitionProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const coverRef = useRef<HTMLDivElement>(null)

  const goTo = useCallback(
    (to: string) => {
      const cover = coverRef.current
      const target = new URL(to, window.location.origin).pathname
      if (!cover || prefersReducedMotion() || getPagePath(target) === getPagePath(pathname)) {
        void navigate(to)
        return
      }

      const loop = cover.querySelector('path')
      gsap
        .timeline()
        .set(cover, { visibility: 'visible' })
        .fromTo(cover, { yPercent: 100 }, { yPercent: 0, duration: motion.normal, ease: motion.ease.inOut })
        .fromTo(loop, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: motion.normal, ease: 'power2.inOut' }, '-=0.25')
        .add(() => void navigate(to))
        .to(loop, { strokeDashoffset: -1, duration: motion.normal, ease: 'power2.in' }, '+=0.1')
        .to(cover, { yPercent: -100, duration: motion.normal, ease: motion.ease.inOut }, '-=0.15')
        .set(cover, { visibility: 'hidden' })
    },
    [navigate, pathname]
  )

  return (
    <TransitionContext value={goTo}>
      {children}
      <div ref={coverRef} aria-hidden='true' className='invisible fixed inset-0 z-50 grid place-items-center bg-iron'>
        <svg viewBox='0 0 400 120' fill='none' className='w-full'>
          <path d={LOOP} pathLength='1' strokeDasharray='1' className='stroke-line' strokeWidth='3' />
        </svg>
      </div>
    </TransitionContext>
  )
}

interface PageLinkProps {
  to: string
  className?: string
  children: ReactNode
  onClick?: () => void
}

/** A router link that plays the page transition when it leads to another page. */
export const PageLink = ({ to, className, children, onClick }: PageLinkProps) => {
  const goTo = useGoTo()

  const handleClick = (event: MouseEvent) => {
    onClick?.()
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    goTo(to)
  }

  return (
    <Link to={to} className={className} onClick={handleClick}>
      {children}
    </Link>
  )
}
