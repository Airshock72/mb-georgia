import { useRef } from 'react'
import Photo from 'src/core/components/Photo'
import { gsap, motion, MOTION_OK, useGSAP } from 'src/core/motion'
import type { ImageId } from 'src/data/images'

interface WindowPhotoProps {
  id: ImageId
  sizes: string
  className?: string
}

const PANES = ['a', 'b', 'c', 'd', 'e', 'f']

/** A photo behind six shutters, which swing open like the salon's windows when it scrolls into view. */
const WindowPhoto = ({ id, sizes, className = '' }: WindowPhotoProps) => {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          '.shutter',
          { scaleX: 1 },
          {
            scaleX: 0,
            duration: motion.slow,
            ease: motion.ease.inOut,
            stagger: { each: 0.07, grid: [2, 3], from: 'start' },
            scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true }
          }
        )
      })
    },
    { scope: ref }
  )

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <Photo id={id} sizes={sizes} />
      <div aria-hidden='true' className='absolute inset-0 grid grid-cols-3 grid-rows-2'>
        {PANES.map((pane) => (
          <span key={pane} className='shutter origin-left scale-x-0 bg-plaster' />
        ))}
      </div>
    </div>
  )
}

export default WindowPhoto
