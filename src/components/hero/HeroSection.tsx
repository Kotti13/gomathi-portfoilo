'use client'

import React, { useRef } from 'react'
import Link from 'next/link'
import { Download } from 'lucide-react'
import { getMediaUrl } from '@/lib/utils'
import { gsap, useGSAP } from '@/lib/gsap'
import { useUI } from '@/components/providers/UILabelsProvider'

interface HeroProps {
  homePage: any
  settings: any
}

const STATIC_HERO = '/images/hero/hero-profile.jpg'

export function HeroSection({ homePage, settings }: HeroProps) {
  const ui = useUI()
  const name     = homePage?.heroTitle || settings?.profileName || 'Gomathi Muthu'
  const subtitle = homePage?.heroSubtitle || settings?.profileRole || 'Early Years & SEND Specialist'
  const desc     = homePage?.heroDescription ||
    'Dedicated to creating inclusive, nurturing learning environments where every child can thrive. Specialising in Early Years Education and SEND support.'
  const cmsImage = getMediaUrl(homePage?.heroImage || settings?.profileImage)
  const heroImage = cmsImage || STATIC_HERO

  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ delay: 0.2 })
        .fromTo('.hero-part-1', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out' })
        .fromTo('.hero-part-2', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out' }, '-=0.5')
    })
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.hero-part-1, .hero-part-2', { autoAlpha: 1 })
    })
  }, { scope: root })

  return (
    <section
      ref={root}
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Background image — <img> with object-position top so the face stays in frame */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="hero-bg"
        style={{
          position: 'absolute', top: 0, left: 0,
          width: '100%', height: '115%',
          objectFit: 'cover', objectPosition: 'center top',
          zIndex: 0,
        }}
      />

      {/* Dark overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.42)', zIndex: 0 }} />

      {/* ── TOP: Centred heading ── */}
      <div
        style={{
          position: 'relative', zIndex: 1,
          flex: 1,
          display: 'flex', alignItems: 'center', justifyContent: 'flex-start',
          width: '100%', maxWidth: 1200, margin: '0 auto',
          padding: '5rem 1.5rem 1.5rem',
          textAlign: 'left',
        }}
      >
        <h1
          style={{
            maxWidth: 711,
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            fontWeight: 400,
            lineHeight: 1.15,
            color: 'white',
            margin: 0,
          }}
        >
          <span className="hero-part-1" style={{ display: 'block' }}>
            {name.split(' ')[0]},
          </span>
          <span className="hero-part-2" style={{ display: 'block' }}>
            {name.split(' ').slice(1).join(' ')}.
          </span>
        </h1>
      </div>

      {/* ── BOTTOM ROW: card LEFT, text+buttons RIGHT ── exact fidora ── */}
      <div
        style={{
          position: 'relative', zIndex: 1,
          width: '100%', maxWidth: 1200,
          margin: '0 auto',
          padding: '0 1.5rem 2.5rem',
        }}
      >
        {/* Fidora: flex row on md+, column on mobile — items-end both sides */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '2rem',
          }}
          className="flex-col items-stretch md:flex-row md:items-end md:gap-20"
        >

          {/* ── LEFT: glass credentials card ── order-1 on mobile (shows second), order-1 on desktop (shows left) */}
          <div
            style={{ flexShrink: 0, alignSelf: 'flex-end' }}
            className="w-full md:w-[383px] order-2 md:order-1"
          >
            <div
              style={{
                borderRadius: 16,
                padding: '1.25rem',
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div
                  style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontSize: 15, flexShrink: 0,
                  }}
                >
                  GM
                </div>
                <div>
                  <p style={{ color: 'white', fontSize: 15, margin: 0, lineHeight: 1.4 }}>{name}</p>
                  <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, margin: 0, lineHeight: 1.4 }}>{subtitle}</p>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {(homePage?.heroTags?.length > 0 ? homePage.heroTags.map((t: any) => t.tag) : ['Early Years', 'SEND', 'EYFS', 'Inclusive Learning']).map((tag: string) => (
                  <span
                    key={tag}
                    style={{
                      padding: '3px 10px', borderRadius: 9999,
                      background: 'rgba(255,255,255,0.15)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      color: 'white', fontSize: 12,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT: description + buttons ── order-1 on desktop (shows right) */}
          <div
            style={{ flexShrink: 0, alignSelf: 'flex-end', display: 'flex', flexDirection: 'column', gap: '2.75rem' }}
            className="w-full md:w-[431px] order-1 md:order-2"
          >
            <p
              style={{
                fontSize: 'clamp(16px, 1.8vw, 20px)',
                lineHeight: '30px',
                color: 'white', margin: 0,
              }}
            >
              {desc}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {/* Primary — white solid pill */}
              <Link
                href="/activities"
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  height: 48, padding: '0 1.5rem', minWidth: 180,
                  borderRadius: 9999,
                  border: '1px solid white', background: 'white',
                  color: '#1d1d1d', fontSize: 16,
                  transition: 'opacity 0.2s',
                }}
                className="hover:opacity-88"
              >
                {ui.buttons.explorePortfolio}
              </Link>

              {/* Secondary — glass outline pill */}
              {settings?.cvFile ? (
                <a
                  href={settings.cvFile?.url || '/downloads'}
                  download
                  style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    height: 48, padding: '0 1.5rem', minWidth: 180,
                    borderRadius: 9999,
                    border: '1px solid rgba(255,255,255,0.7)',
                    background: 'rgba(109,109,109,0.35)',
                    backdropFilter: 'blur(2px)',
                    color: 'white', fontSize: 16,
                    transition: 'opacity 0.2s',
                  }}
                  className="hover:opacity-85"
                >
                  <Download size={16} strokeWidth={1.5} />
                  {ui.buttons.downloadCv}
                </a>
              ) : (
                <Link
                  href="/downloads"
                  style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    height: 48, padding: '0 1.5rem', minWidth: 180,
                    borderRadius: 9999,
                    border: '1px solid rgba(255,255,255,0.7)',
                    background: 'rgba(109,109,109,0.35)',
                    backdropFilter: 'blur(2px)',
                    color: 'white', fontSize: 16,
                    transition: 'opacity 0.2s',
                  }}
                  className="hover:opacity-85"
                >
                  <Download size={16} strokeWidth={1.5} />
                  {ui.buttons.downloadCv}
                </Link>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
