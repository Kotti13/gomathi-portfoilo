'use client'

import React, { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

const DEFAULT_STATS = [
  { value: '10+', label: 'Years Experience', suffix: '' },
  { value: '500+', label: 'Children Supported', suffix: '' },
  { value: '100+', label: 'Activities Created', suffix: '' },
  { value: 'EYFS', label: 'Framework Expert', suffix: '' },
]

interface StatisticsSectionProps {
  statistics: Array<{ value: string; label: string; icon?: string }>
}

export function StatisticsSection({ statistics }: StatisticsSectionProps) {
  const stats = statistics.length > 0 ? statistics : DEFAULT_STATS

  // Fidora-style scroll reveal
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.stat-item', {
        y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
      })
    })
  }, { scope: root })

  return (
    /* fidora stats bg: bg-neutral-50 */
    <section ref={root} id="stats-section" style={{ background: '#f5f5f5', padding: '6rem 0' }}>
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        <div
          className="grid grid-cols-2 lg:[grid-template-columns:var(--stat-cols)]"
          style={{ gap: 0, ['--stat-cols' as any]: `repeat(${Math.min(stats.length, 4)}, 1fr)` }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stat-item"
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                padding: '2rem 1rem',
                borderRight: i < stats.length - 1 ? '1px solid #dbdbdb' : 'none',
                borderBottom: 'none',
                textAlign: 'center',
              }}
            >
              {/* Large number — fidora text-7xl */}
              <span style={{
                fontSize: 'clamp(48px, 6vw, 80px)',
                fontWeight: 400,
                lineHeight: 1,
                color: '#1d1d1d',
                letterSpacing: '-0.03em',
              }}>
                {stat.value}
              </span>
              <span style={{
                marginTop: '0.75rem',
                fontSize: '16px',
                color: '#8f8f8f',
                letterSpacing: '0.02em',
              }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
