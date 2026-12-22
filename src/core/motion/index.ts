import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export { gsap, ScrollTrigger, useGSAP }

export const motion = {
  fast: 0.2,
  normal: 0.5,
  slow: 0.9,
  ease: { out: 'power3.out', inOut: 'power3.inOut' }
} as const

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
