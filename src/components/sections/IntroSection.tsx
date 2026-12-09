import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { RichText } from '@/components/ui/RichText'

interface IntroSectionProps {
  homePage: any
}

const DEFAULT_INTRO = `I believe every child deserves a learning environment that celebrates who they are. My work is grounded in building authentic relationships with children, families, and colleagues — creating spaces where curiosity is nurtured, differences are embraced, and every child has the opportunity to reach their full potential.`

export function IntroSection({ homePage }: IntroSectionProps) {
  const title = homePage?.introTitle || 'Putting children at the heart of every decision.'

  return (
    <section
      aria-labelledby="intro-heading"
      style={{ backgroundColor: 'hsl(var(--background-dark))' }}
    >
      <div className="container-custom py-24 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Large statement text — like the reference "We partner with founders…" section */}
          <p
            id="intro-heading"
            className="text-statement animate-fade-up"
            style={{ color: 'hsl(0 0% 55%)' }}
          >
            {homePage?.introText ? null : (
              <>
                <span style={{ color: 'hsl(var(--foreground-dark))' }}>
                  {title.split(' ').slice(0, Math.ceil(title.split(' ').length / 2)).join(' ')}{' '}
                </span>
                <span style={{ color: 'hsl(0 0% 42%)' }}>
                  {title.split(' ').slice(Math.ceil(title.split(' ').length / 2)).join(' ')}
                </span>
              </>
            )}
            {homePage?.introText && title}
          </p>

          {homePage?.introText && (
            <div
              className="text-statement animate-fade-up stagger-1 mt-2"
              style={{ color: 'hsl(0 0% 42%)' }}
            >
              <RichText content={homePage.introText} />
            </div>
          )}

          <div className="mt-10 animate-fade-up stagger-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold no-underline transition-opacity hover:opacity-70"
              style={{ color: 'hsl(var(--foreground-dark))' }}
            >
              Learn more about me
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
