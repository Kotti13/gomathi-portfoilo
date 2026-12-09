import React from 'react'
import Link from 'next/link'
import { Download, ArrowRight } from 'lucide-react'

interface DownloadCTASectionProps {
  homePage: any
  settings: any
}

export function DownloadCTASection({ homePage, settings }: DownloadCTASectionProps) {
  const title = homePage?.ctaTitle || 'Ready to explore the full portfolio?'
  const description =
    homePage?.ctaDescription ||
    'Download my CV, browse lesson plans, activities, and case studies to see my approach in action.'
  const primaryText = homePage?.ctaPrimaryText || 'Download CV'
  const secondaryText = homePage?.ctaSecondaryText || 'View Downloads'

  return (
    <section
      aria-labelledby="download-cta-heading"
      style={{ backgroundColor: 'hsl(var(--background-dark))' }}
    >
      <div className="container-custom py-24 lg:py-32 text-center">
        <span className="section-chip-dark mb-8 mx-auto block w-fit">Portfolio</span>

        <h2
          id="download-cta-heading"
          className="text-section-heading mb-5 max-w-2xl mx-auto"
          style={{ color: 'hsl(var(--foreground-dark))' }}
        >
          {title}
        </h2>

        <p
          className="text-body-large mb-10 max-w-xl mx-auto"
          style={{ color: 'hsl(var(--foreground-dark-muted))' }}
        >
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {settings?.cvFile ? (
            <a
              href={settings.cvFile?.url || '/downloads'}
              download
              className="btn-primary"
            >
              <Download size={15} />
              {primaryText}
            </a>
          ) : (
            <Link href="/downloads" className="btn-primary">
              <Download size={15} />
              {primaryText}
            </Link>
          )}

          <Link
            href="/downloads"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold no-underline transition-all duration-150 border"
            style={{
              borderColor: 'hsl(var(--border-dark))',
              color: 'hsl(var(--foreground-dark))',
            }}
          >
            {secondaryText} <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  )
}
