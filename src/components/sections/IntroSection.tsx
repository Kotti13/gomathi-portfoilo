'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { RichText } from '@/components/ui/RichText'

interface IntroSectionProps {
  homePage: any
}

export function IntroSection({ homePage }: IntroSectionProps) {
  const title = homePage?.introTitle || 'Putting children at the heart of every decision'
  const defaultText = 'I believe that every child deserves a learning environment that celebrates who they are. My work is grounded in building authentic relationships with children, families, and colleagues.'

  useEffect(() => {
    let ctx: any
    ;(async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)
      ctx = gsap.context(() => {
        gsap.from('#intro-content > *', {
          y: 30, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out',
          scrollTrigger: { trigger: '#intro-section', start: 'top 75%' },
        })
      })
    })()
    return () => ctx?.revert()
  }, [])

  return (
    /* fidora: min-h-screen, white bg, centered content */
    <section
      id="intro-section"
      style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        background: 'white', padding: '6rem 0',
      }}
    >
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        <div
          className="grid grid-cols-1 items-start gap-10 md:grid-cols-2"
          style={{ gap: 'clamp(2.5rem, 8vw, 7.875rem)' }}
          id="intro-content"
        >
          {/* Left — badge + heading */}
          <div>
            <div className="badge-dark mb-14">{homePage?.introEyebrow || 'About My Work'}</div>
            <h2 style={{
              fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 400, lineHeight: 1.35, color: '#1d1d1d',
              maxWidth: 400,
            }}>
              {title}
            </h2>
          </div>

          {/* Right — description + link */}
          <div style={{ maxWidth: 671 }}>
            {homePage?.introText ? (
              <div style={{ fontSize: 20, lineHeight: '1.65', color: '#3d3d3d' }}>
                <RichText content={homePage.introText} />
              </div>
            ) : (
              <p style={{ fontSize: 20, lineHeight: '1.65', color: '#3d3d3d' }}>
                {defaultText}
              </p>
            )}
            <Link
              href="/about"
              style={{
                marginTop: '1.75rem',
                display: 'inline-flex', alignItems: 'center', gap: 8,
                height: 48, padding: '0 1.5rem',
                borderRadius: '9999px',
                border: '1px solid #9c9c9c',
                fontSize: 18, color: '#1d1d1d',
              }}
              className="hover:opacity-70 transition-opacity"
            >
              Learn more
              {/* Arrow */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
