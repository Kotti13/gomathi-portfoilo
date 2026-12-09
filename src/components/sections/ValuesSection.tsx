'use client'

import React, { useEffect } from 'react'

const DEFAULT_VALUES = [
  { value: 'Every child deserves to be seen', description: 'I believe every child brings unique strengths and deserves a practitioner who truly sees and responds to them as an individual.', num: '01' },
  { value: 'Inclusion is not an afterthought', description: 'Inclusive practice is woven into everything — the environment, the curriculum, the relationships, and the daily routines.', num: '02' },
  { value: 'Play is the highest form of learning', description: 'Children learn best through meaningful play, exploration, and discovery. My role is to create the conditions for this to happen.', num: '03' },
  { value: 'Relationships are everything', description: 'Strong partnerships with children, families, and colleagues are the foundation of excellent early years practice.', num: '04' },
]

interface ValuesSectionProps { homePage: any }

export function ValuesSection({ homePage }: ValuesSectionProps) {
  const values = homePage?.values?.length > 0 ? homePage.values : DEFAULT_VALUES

  useEffect(() => {
    let ctx: any
    ;(async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)
      ctx = gsap.context(() => {
        gsap.from('.value-card', {
          y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: '#values-section', start: 'top 75%' },
        })
      })
    })()
    return () => ctx?.revert()
  }, [])

  return (
    /* fidora KeyBenefits bg: #F6F6F6, dividers between items */
    <section
      id="values-section"
      style={{ background: '#F6F6F6', padding: '6rem 0', minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        {/* Header — fidora KeyBenefits style: badge left, title right */}
        <div
          className="mb-14 grid grid-cols-1 items-start gap-6"
          style={{ gridTemplateColumns: 'auto 1fr' }}
        >
          <div className="badge-dark">What I Believe</div>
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
          className="grid grid-cols-1 items-start gap-y-8 lg:grid-cols-4"
          style={{ gap: '3.9375rem' }}
        >
          {values.map((item: any, i: number) => {
            const isLast = i === values.length - 1
            return (
              <React.Fragment key={i}>
                <div className="value-card" style={{ display: 'grid', gap: 20 }}>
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
                {/* Fidora: divider between items */}
                {!isLast && (
                  <div
                    className="hidden lg:block"
                    style={{ width: 1, height: 230, background: '#dbdbdb', alignSelf: 'start', marginTop: 8 }}
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}
