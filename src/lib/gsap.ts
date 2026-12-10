'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// Register once, on the client only.
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

export { gsap, ScrollTrigger, useGSAP }

/** Scroll-reveal defaults shared by all sections. */
export const REVEAL = { y: 30, autoAlpha: 0, duration: 0.7, ease: 'power2.out' } as const
