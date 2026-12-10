import React from 'react'
import Link from 'next/link'
import { Download } from 'lucide-react'
import { heading } from '@/lib/headings'
import { getUILabels } from '@/lib/payload-api'

interface DownloadCTASectionProps {
  homePage: any
  settings: any
  headings?: any
}

export async function DownloadCTASection({ homePage, settings, headings }: DownloadCTASectionProps) {
  const ui = await getUILabels()
  return (
    <section style={{ background: '#f6f6f6', padding: '6rem 0' }}>
      <div className="container mx-auto px-6 text-center" style={{ maxWidth: '1200px' }}>
        <div className="badge-dark mb-8 mx-auto inline-flex">{heading(headings, 'homeCta', 'badge')}</div>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 400, color: '#1d1d1d', marginBottom: '1.5rem' }}>
          {homePage?.ctaTitle || 'Ready to explore the full portfolio?'}
        </h2>
        <p style={{ fontSize: 20, color: '#6c6c6c', marginBottom: '2.5rem', maxWidth: 500, margin: '0 auto 2.5rem' }}>
          {homePage?.ctaDescription || 'Download my CV, browse lesson plans, activities, and case studies to see my approach in action.'}
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {settings?.cvFile ? (
            <a href={settings.cvFile?.url || '/downloads'} download
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 48, padding: '0 1.5rem', borderRadius: '9999px', background: '#1d1d1d', color: 'white', fontSize: 16 }}
            >
              <Download size={16} strokeWidth={1.5} />
              {ui.buttons.downloadCv}
            </a>
          ) : (
            <Link href="/downloads"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 48, padding: '0 1.5rem', borderRadius: '9999px', background: '#1d1d1d', color: 'white', fontSize: 16 }}
            >
              <Download size={16} strokeWidth={1.5} />
              {ui.buttons.downloadCv}
            </Link>
          )}
          <Link href="/activities"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 48, padding: '0 1.5rem', borderRadius: '9999px', border: '1px solid #9c9c9c', color: '#1d1d1d', fontSize: 16 }}
          >
            {ui.buttons.browseActivities}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
