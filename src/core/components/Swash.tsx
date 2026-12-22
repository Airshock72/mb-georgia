import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from 'src/core/motion'

/** A looped underline from the emblem. It draws itself when it scrolls into view. */
const Swash = ({ className = '' }: { className?: string }) => {
  const ref = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from('path', {
          strokeDashoffset: 1,
          duration: 1.1,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true }
        })
      })
    },
    { scope: ref }
  )

  return (
    <svg ref={ref} viewBox='0 0 160 24' fill='none' aria-hidden='true' className={`h-5 w-34 ${className}`}>
      <path
        pathLength='1'
        strokeDasharray='1'
        className='stroke-line'
        strokeWidth='2.5'
        strokeLinecap='round'
        d='M2 14C30 14 48 21 72 21C96 21 96 3 82 3C68 3 68 21 92 21C116 21 132 13 158 13'
      />
    </svg>
  )
}

export default Swash
