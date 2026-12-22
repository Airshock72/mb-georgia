import { useRef } from 'react'
import { prefersReducedMotion } from 'src/core/helpers'
import { gsap, ScrollTrigger, useGSAP } from 'src/core/motion'

const SAMPLES = 400
/** How far down the screen the tip of the line stays while scrolling. */
const TIP = 0.78

interface Box {
  x: number
  top: number
  bottom: number
}

/** Drops into the gap, ties the emblem's teardrop loop, single or double, and leaves down the other side. */
const crossGap = (from: number, to: number, { top, bottom }: Box, startY: number, isDouble: boolean) => {
  const direction = Math.sign(to - from) || 1
  const x = (from + to) / 2
  const size = Math.min((bottom - top) * 0.3, 60)
  const y = (top + bottom) / 2 + (isDouble ? 0 : size * 0.5)
  const wide = size * 2.6 * direction
  const tall = size * 1.6
  const exit = isDouble ? y - tall / 2 : y + tall / 2

  return [
    `L${from} ${Math.max(startY, top)}`,
    `C${from} ${y + tall / 2} ${x - wide / 2} ${y + tall / 2} ${x} ${y}`,
    `C${x + wide} ${y - tall} ${x - wide} ${y - tall} ${x} ${y}`,
    isDouble ? `C${x + wide} ${y + tall} ${x - wide} ${y + tall} ${x} ${y}` : '',
    `C${x + wide / 2} ${exit} ${to} ${exit} ${to} ${bottom}`
  ].join('')
}

const buildPath = (root: HTMLElement): string => {
  const origin = root.getBoundingClientRect()
  const measure = (element: Element): Box => {
    const { left, width, top, bottom } = element.getBoundingClientRect()
    return { x: left - origin.left + width / 2, top: top - origin.top, bottom: bottom - origin.top }
  }

  const start = root.querySelector('[data-line-start]')
  const end = root.querySelector('[data-line-end]')
  const container = root.querySelector('.container-page')
  if (!start || !end || !container) return ''

  const padding = parseFloat(getComputedStyle(container).paddingLeft)
  const containerBox = container.getBoundingClientRect()
  const inset = containerBox.left - origin.left + Math.max(9, padding - 36)
  const sides = [inset, origin.width - inset]

  const from = measure(start)
  let x = from.x
  let y = from.bottom
  let path = `M${x} ${y}`

  root.querySelectorAll('[data-line-gap]').forEach((gap, index) => {
    const box = measure(gap)
    const next = sides[(index + 1) % 2]
    path += crossGap(x, next, box, y, index % 2 === 1)
    x = next
    y = box.bottom
  })

  const pin = measure(end)
  const pinY = (pin.top + pin.bottom) / 2
  return `${path}L${x} ${pinY - 60}C${x} ${pinY} ${x} ${pinY} ${pin.x} ${pinY}`
}

/**
 * The one line of the concept: it leaves the emblem in [data-line-start], runs down the margins,
 * loops through every [data-line-gap] and ends at the address in [data-line-end].
 * Its tip follows the scroll position. It never crosses content, only margins and gaps.
 */
const GoldLine = () => {
  const ref = useRef<SVGSVGElement>(null)

  useGSAP(() => {
    const svg = ref.current
    const path = svg?.querySelector('path')
    const root = svg?.parentElement
    if (!path || !root) return

    const isReduced = prefersReducedMotion()
    let length = 0
    /** The furthest point down the page that the line has reached at each sample. */
    let depths: Array<number> = []

    const update = (isInstant = false) => {
      if (isReduced || !length) return
      const tip = window.innerHeight * TIP - root.getBoundingClientRect().top
      const isAtEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      const index = depths.findIndex((depth) => depth > tip)
      const progress = isAtEnd || index === -1 ? 1 : index / SAMPLES
      gsap.to(path, {
        strokeDashoffset: length * (1 - progress),
        duration: isInstant ? 0 : 0.6,
        ease: 'power2.out',
        overwrite: true
      })
    }

    const build = () => {
      path.setAttribute('d', buildPath(root))
      length = path.getTotalLength()
      if (isReduced) return
      let deepest = 0
      depths = Array.from({ length: SAMPLES + 1 }, (_, index) => {
        deepest = Math.max(deepest, path.getPointAtLength((length * index) / SAMPLES).y)
        return deepest
      })
      gsap.set(path, { strokeDasharray: length })
      update(true)
    }

    // Fires once immediately, then whenever text, fonts or the window change the layout.
    // Images shift it by a fraction of a pixel when they load, which needs no rebuild.
    let width = 0
    let height = 0
    let timer = 0
    const rebuild = () => {
      build()
      // "true" waits for scrolling to end: a refresh would cancel a smooth scroll.
      ScrollTrigger.refresh(true)
    }
    const observer = new ResizeObserver(([{ contentRect }]) => {
      if (Math.abs(contentRect.width - width) < 2 && Math.abs(contentRect.height - height) < 2) return
      const isFirst = width === 0
      width = contentRect.width
      height = contentRect.height
      clearTimeout(timer)
      // Building is slow, so an opening answer or a window being resized is waited out.
      if (isFirst) rebuild()
      else timer = window.setTimeout(rebuild, 120)
    })
    observer.observe(root)
    const trigger = ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onUpdate: () => { update() } })

    return () => {
      observer.disconnect()
      clearTimeout(timer)
      trigger.kill()
    }
  })

  return (
    <svg ref={ref} aria-hidden='true' className='pointer-events-none absolute inset-0 size-full overflow-visible'>
      <path fill='none' className='stroke-line' strokeWidth='2.5' strokeLinecap='round' />
    </svg>
  )
}

export default GoldLine
