'use client'

import React, { useEffect } from 'react'

const SPECIALISMS = [
  { title: 'Early Years Education',    desc: 'Deep expertise in EYFS framework, child-centred practice, and play-based learning for children aged 0–7.', num: '01' },
  { title: 'SEND Support',             desc: 'Identifying and meeting individual learning needs, adapting provision, and working with families and specialists.', num: '02' },
  { title: 'Curriculum Development',   desc: "Designing inclusive, engaging curricula that honour diverse learning styles and build on children's natural curiosity.", num: '03' },
  { title: 'Inclusive Learning',       desc: 'Creating environments where every child — regardless of background, ability, or language — belongs and thrives.', num: '04' },
]

export function SpecialismSection() {
  useEffect(() => {
    let ctx: any
    ;(async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)
      ctx = gsap.context(() => {
        gsap.from('.spec-card', {
          y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: '#specialism-section', start: 'top 75%' },
        })
      })
    })()
    return () => ctx?.revert()
  }, [])

  return (
    /* fidora: dark bg #1d1d1d, like WhatWeDo on about page */
    <section
      id="specialism-section"
      style={{ background: '#1d1d1d', padding: '6rem 0', minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div className="mb-14 grid grid-cols-1 items-start gap-6 lg:grid-cols-[auto_1fr]">
          <div className="badge-white">What I Do</div>
          <div
            style={{
              maxWidth: 545, fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 400, lineHeight: 1.35, color: 'white',
              justifySelf: 'end',
            }}
          >
            Areas of Expertise
          </div>
        </div>

        {/* Cards — fidora #2b2b2b dark cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}>
          {SPECIALISMS.map((item) => (
            <div
              key={item.num}
              className="spec-card"
              style={{
                background: '#2b2b2b',
                padding: '1.5rem',
                display: 'flex', alignItems: 'flex-start', gap: '1.5rem',
              }}
            >
              <span style={{ fontSize: 32, lineHeight: '56px', color: 'rgba(255,255,255,0.3)', flexShrink: 0, minWidth: 48 }}>
                {item.num}
              </span>
              <div>
                <h3 style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', color: 'white', marginBottom: '0.5rem', fontWeight: 400 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 'clamp(16px, 1.5vw, 20px)', color: 'rgba(255,255,255,0.65)', lineHeight: '1.65', margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
