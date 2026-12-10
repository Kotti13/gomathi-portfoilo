'use client'

import React, { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import Link from 'next/link'
import { formatYearRange } from '@/lib/utils'
import { heading } from '@/lib/headings'
import { useUI } from '@/components/providers/UILabelsProvider'

interface ExperiencePreviewProps {
  experience: any[]
  headings?: any
}

export function ExperiencePreview({ headings, experience }: ExperiencePreviewProps) {
  const ui = useUI()
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!root.current) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.exp-card', {
        y: 40, autoAlpha: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 70%', once: true },
      })
    })
  }, { scope: root, dependencies: [experience?.length] })

  if (!experience?.length) return null

  return (
    <section
      ref={root}
      id="exp-preview-section"
      style={{ background: '#f6f6f6', padding: '6rem 0', minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div className="mb-14 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="badge-dark mb-6">{heading(headings, 'homeExperience', 'badge')}</div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 400, lineHeight: 1.35, color: '#1d1d1d', margin: 0 }}>
              {heading(headings, 'homeExperience', 'title')}
            </h2>
          </div>
          <Link
            href="/experience"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              height: 48, padding: '0 1.5rem',
              borderRadius: '9999px', border: '1px solid #9c9c9c',
              fontSize: 18, color: '#1d1d1d', flexShrink: 0,
            }}
            className="hover:opacity-70 transition-opacity"
          >
            {ui.buttons.fullTimeline}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        {/* Experience cards — fidora card style */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {experience.slice(0, 4).map((exp, i) => (
            <div
              key={exp.id || i}
              className="exp-card"
              style={{
                background: 'white',
                padding: '1.5rem',
                display: 'flex', alignItems: 'flex-start',
                justifyContent: 'space-between', gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <h3 style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 400, color: '#1d1d1d', margin: 0 }}>
                  {exp.role}
                </h3>
                <p style={{ fontSize: 20, color: '#6c6c6c', marginTop: '0.25rem', marginBottom: 0 }}>
                  {exp.company}
                </p>
                {exp.introduction && (
                  <p style={{ fontSize: 16, color: '#9c9c9c', marginTop: '0.75rem', marginBottom: 0, maxWidth: 500 }}>
                    {exp.introduction}
                  </p>
                )}
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                {exp.isCurrent && (
                  <span style={{
                    display: 'inline-flex', alignItems: 'center',
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    border: '1px solid rgba(0,0,0,0.3)',
                    fontSize: 12, color: '#1d1d1d',
                    textTransform: 'uppercase' as const,
                    letterSpacing: '0.05em',
                    marginBottom: '0.5rem',
                  }}>
                    {ui.buttons.currentRole}
                  </span>
                )}
                <p style={{ fontSize: 16, color: '#9c9c9c', margin: 0 }}>
                  {formatYearRange(exp.startYear, exp.endYear, exp.isCurrent)}
                </p>
                {exp.location && (
                  <p style={{ fontSize: 14, color: '#9c9c9c', marginTop: '0.25rem', marginBottom: 0 }}>
                    {exp.location}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
