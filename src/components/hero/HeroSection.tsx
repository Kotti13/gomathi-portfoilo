'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Download, ArrowRight, ImageIcon } from 'lucide-react'
import { getMediaUrl } from '@/lib/utils'

interface HeroProps {
  homePage: any
  settings: any
}

// Static fallback — paste your photo at: public/images/hero/hero-profile.jpg
const STATIC_HERO_IMAGE = '/images/hero/hero-profile.jpg'

export function HeroSection({ homePage, settings }: HeroProps) {
  const [imgError, setImgError] = useState(false)

  const name = homePage?.heroTitle || settings?.profileName || 'Gomathi Muthu'
  const subtitle = homePage?.heroSubtitle || settings?.profileRole || 'Early Years & SEND Specialist'
  const description =
    homePage?.heroDescription ||
    'Dedicated to creating inclusive, nurturing learning environments where every child can thrive. Specialising in Early Years Education, SEND support, and child-centred curriculum design.'
  const primaryCTA = homePage?.heroPrimaryCTA || 'Explore Portfolio'
  const secondaryCTA = homePage?.heroSecondaryCTA || 'Download CV'

  const cmsImageUrl = getMediaUrl(homePage?.heroImage || settings?.profileImage)
  const heroImageUrl = cmsImageUrl || STATIC_HERO_IMAGE
  const showImage = !imgError

  const nameParts = name.split(' ')
  const firstName = nameParts[0] || ''
  const lastName = nameParts.slice(1).join(' ') || ''

  return (
    <section
      aria-label="Hero"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      {/* ── Top padding to clear the floating navbar ── */}
      <div style={{ paddingTop: '76px' }} />

      <div className="container-custom">
        {/* ── Two-column grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center py-12 lg:py-16">

          {/* ── LEFT — text ── */}
          <div className="flex flex-col">
            {/* Description */}
            <p
              className="text-sm leading-relaxed mb-8 max-w-sm animate-fade-up"
              style={{ color: 'hsl(var(--foreground-muted))' }}
            >
              {description}
            </p>

            {/* Display name */}
            <h1 className="text-display animate-fade-up stagger-1 mb-6 leading-none">
              <span style={{ color: 'hsl(var(--foreground-muted))' }}>{firstName}</span>
              <span style={{ color: 'hsl(var(--foreground))' }}>,</span>
              <br />
              <span style={{ color: 'hsl(var(--foreground))' }}>{lastName}.</span>
            </h1>

            {/* Role */}
            <p
              className="text-sm font-medium mb-5 animate-fade-up stagger-2"
              style={{ color: 'hsl(var(--foreground-muted))' }}
            >
              {subtitle}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-7 animate-fade-up stagger-3">
              {['Early Years Education', 'SEND Support', 'Inclusive Learning', 'Child Development'].map(
                (tag) => (
                  <span key={tag} className="badge-primary">
                    {tag}
                  </span>
                ),
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-up stagger-4">
              <Link href="/activities" className="btn-primary">
                {primaryCTA}
                <ArrowRight size={14} />
              </Link>
              {settings?.cvFile ? (
                <a href={settings.cvFile?.url || '/downloads'} download className="btn-secondary">
                  <Download size={14} />
                  {secondaryCTA}
                </a>
              ) : (
                <Link href="/downloads" className="btn-secondary">
                  <Download size={14} />
                  {secondaryCTA}
                </Link>
              )}
            </div>

            {/* Stats row */}
            <div
              className="flex items-center gap-8 mt-10 pt-8 animate-fade-up stagger-5"
              style={{ borderTop: '1px solid hsl(var(--border))' }}
            >
              <div>
                <div
                  className="text-2xl font-extrabold leading-none tracking-tight"
                  style={{ color: 'hsl(var(--foreground))' }}
                >
                  10+
                </div>
                <div
                  className="text-[0.65rem] uppercase tracking-widest mt-1.5"
                  style={{ color: 'hsl(var(--foreground-subtle))' }}
                >
                  Years Experience
                </div>
              </div>
              <div className="w-px h-8" style={{ backgroundColor: 'hsl(var(--border))' }} />
              <div>
                <div
                  className="text-2xl font-extrabold leading-none tracking-tight"
                  style={{ color: 'hsl(var(--foreground))' }}
                >
                  500+
                </div>
                <div
                  className="text-[0.65rem] uppercase tracking-widest mt-1.5"
                  style={{ color: 'hsl(var(--foreground-subtle))' }}
                >
                  Children Supported
                </div>
              </div>
              <div className="w-px h-8" style={{ backgroundColor: 'hsl(var(--border))' }} />
              <div>
                <div
                  className="text-2xl font-extrabold leading-none tracking-tight"
                  style={{ color: 'hsl(var(--accent))' }}
                >
                  SEND
                </div>
                <div
                  className="text-[0.65rem] uppercase tracking-widest mt-1.5"
                  style={{ color: 'hsl(var(--foreground-subtle))' }}
                >
                  Specialist
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT — profile image card ── */}
          <div className="flex justify-center lg:justify-end animate-fade-up stagger-2">
            <div
              style={{
                width: '100%',
                maxWidth: '420px',
                aspectRatio: '4 / 5',
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid hsl(var(--border))',
                boxShadow: '0 16px 48px rgba(0,0,0,0.09), 0 4px 12px rgba(0,0,0,0.05)',
                backgroundColor: 'hsl(var(--background-muted))',
                position: 'relative',
              }}
            >
              {showImage ? (
                <Image
                  src={heroImageUrl}
                  alt={`${name} — ${subtitle}`}
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  onError={() => setImgError(true)}
                />
              ) : (
                /* Placeholder */
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                  aria-hidden="true"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: 'hsl(var(--border))' }}
                  >
                    <ImageIcon size={20} strokeWidth={1.5} style={{ color: 'hsl(var(--foreground-subtle))' }} />
                  </div>
                  <p
                    className="text-xs text-center px-8 leading-relaxed"
                    style={{ color: 'hsl(var(--foreground-subtle))' }}
                  >
                    Add photo in CMS or place at<br />
                    <span
                      className="font-medium"
                      style={{ color: 'hsl(var(--foreground-muted))' }}
                    >
                      public/images/hero/hero-profile.jpg
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
