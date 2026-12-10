'use client'

import React, { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { heading } from '@/lib/headings'

const DEFAULT_VALUES = [
  { value: 'Every child deserves to be seen', description: 'I believe every child brings unique strengths and deserves a practitioner who truly sees and responds to them as an individual.', num: '01' },
  { value: 'Inclusion is not an afterthought', description: 'Inclusive practice is woven into everything — the environment, the curriculum, the relationships, and the daily routines.', num: '02' },
  { value: 'Play is the highest form of learning', description: 'Children learn best through meaningful play, exploration, and discovery. My role is to create the conditions for this to happen.', num: '03' },
  { value: 'Relationships are everything', description: 'Strong partnerships with children, families, and colleagues are the foundation of excellent early years practice.', num: '04' },
]

interface ValuesSectionProps { homePage: any; headings?: any }

export function ValuesSection({ homePage, headings }: ValuesSectionProps) {
  const values = homePage?.values?.length > 0 ? homePage.values : DEFAULT_VALUES

  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.value-card', {
        y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
      })
    })
  }, { scope: root })

  return (
    /* fidora KeyBenefits bg: #F6F6F6, dividers between items */
    <section
      ref={root}
      id="values-section"
      style={{ background: '#F6F6F6', padding: '6rem 0', minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        {/* Header — fidora KeyBenefits style: badge left, title right */}
        <div
          className="mb-14 grid grid-cols-1 items-start gap-6"
          style={{ gridTemplateColumns: 'auto 1fr' }}
        >
          <div className="badge-dark">{heading(headings, 'homeValues', 'badge')}</div>
          <div
            style={{
              maxWidth: 450, fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 400, lineHeight: 1.35, color: '#1d1d1d',
              justifySelf: 'end',
            }}
          >
            {homePage?.valuesTitle || 'Professional Values'}
          </div>
        </div>

        {/* Values — fidora KeyBenefits grid with dividers */}
        <div
          className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0"

        >
          {values.map((item: any, i: number) => {
            return (
              <React.Fragment key={i}>
                <div
                  className="value-card lg:border-l lg:border-[#dbdbdb] lg:px-8 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
                  style={{ display: 'grid', gap: 20 }}
                >
                  <div style={{ fontSize: 42, fontWeight: 400, color: '#1d1d1d', lineHeight: 1 }}>
                    {item.num || `0${i + 1}`}
                  </div>
                  <div style={{ display: 'grid', gap: 10 }}>
                    <h3 style={{ fontSize: 'clamp(18px, 2vw, 26px)', fontWeight: 400, color: '#1d1d1d', margin: 0, lineHeight: 1.35 }}>
                      {item.value}
                    </h3>
                    {item.description && (
                      <p style={{ fontSize: 16, color: 'rgba(61,61,61,0.6)', lineHeight: 1.65, margin: 0 }}>
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </React.Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}
