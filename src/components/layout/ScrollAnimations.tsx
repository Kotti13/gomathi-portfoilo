'use client'

import { useRef } from 'react'
import { usePathname } from 'next/navigation'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

// Sections that already run their own GSAP timeline.
const SKIP = '#stats-section, #intro-section, #specialism-section, #values-section, #exp-preview-section, #timeline-section, .hero-part-1, .hero-part-2'

const REVEAL_SELECTOR = [
  'main h1', 'main h2', 'main h3',
  'main .badge-dark', 'main .badge-white', 'main .section-chip',
  'main .card-base', 'main .service-card',
  'main article', 'main a.group',
  'main form', 'main table',
  'main img:not([aria-hidden])',
  'main p.lead', 'main [data-reveal]',
].join(',')

export function ScrollAnimations() {
  const pathname = usePathname()
  const bar = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Batched fade-up reveal for headings, cards, images.
        const targets = gsap.utils
          .toArray<HTMLElement>(REVEAL_SELECTOR)
          .filter((el) => !el.closest(SKIP) && !el.matches(SKIP))

        gsap.set(targets, { autoAlpha: 0, y: 36 })
        ScrollTrigger.batch(targets, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, overwrite: true }),
        })

        // 2. Hero: parallax background + content fades as you scroll away.
        const hero = document.querySelector<HTMLElement>('main > section')
        if (hero && pathname === '/') {
          gsap.to(hero.querySelector('.hero-bg'), {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
          })
          gsap.to(hero.querySelector('h1'), {
            y: -80, autoAlpha: 0.2, ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 30%', scrub: true },
          })
        }

        // 3. Stats count-up (e.g. "10+", "500+"; non-numeric values left alone).
        gsap.utils.toArray<HTMLElement>('.stat-item > span:first-child').forEach((el) => {
          // Keep the real value in a data attribute so effect re-runs never read the "0+" placeholder.
          const original = el.dataset.value ?? el.textContent ?? ''
          el.dataset.value = original
          const m = original.match(/^(\d+)(.*)$/)
          if (!m) return
          const end = parseInt(m[1], 10)
          const suffix = m[2]
          const state = { v: 0 }
          el.textContent = `0${suffix}`
          ScrollTrigger.create({
            trigger: el, start: 'top 85%', once: true,
            onEnter: () =>
              gsap.to(state, {
                v: end, duration: 1.6, ease: 'power2.out',
                onUpdate: () => { el.textContent = `${Math.round(state.v)}${suffix}` },
                onComplete: () => { el.textContent = `${end}${suffix}` },
              }),
          })
        })

        // 4. Footer brand text rises into view.
        gsap.utils.toArray<HTMLElement>('footer p[style*="opacity"]').forEach((el) => {
          gsap.from(el, {
            yPercent: 40, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: true },
          })
        })

        // 5. Reading progress bar.
        if (bar.current) {
          gsap.fromTo(bar.current, { scaleX: 0 }, {
            scaleX: 1, ease: 'none', transformOrigin: 'left center',
            scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
          })
        }
      })

      // Layout shifts (fonts, images) move trigger points; recompute once settled.
      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh)
      const t = window.setTimeout(refresh, 600)
      return () => { window.removeEventListener('load', refresh); window.clearTimeout(t); mm.revert() }
    },
    { dependencies: [pathname], revertOnUpdate: true },
  )

  return (
    <div
      ref={bar}
      aria-hidden="true"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 3,
        background: '#1d1d1d', transform: 'scaleX(0)', transformOrigin: 'left center',
        zIndex: 300, pointerEvents: 'none', mixBlendMode: 'difference',
      }}
    />
  )
}
