import React from 'react'
import Link from 'next/link'
import { heading } from '@/lib/headings'
import { getUILabels } from '@/lib/payload-api'

interface InternationalSectionProps { settings: any; headings?: any }

export async function InternationalSection({ settings, headings }: InternationalSectionProps) {
  const ui = await getUILabels()
  return (
    <section style={{ background: '#1d1d1d', padding: '4rem 0' }}>
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        <div style={{
          background: '#2b2b2b', padding: '2rem',
          display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'flex-start',
        }}
          className="md:flex-row md:items-center md:justify-between"
        >
          <div>
            <div className="badge-white mb-4">{heading(headings, 'homeInternational', 'badge')}</div>
            <p style={{ fontSize: 20, color: 'rgba(255,255,255,0.7)', maxWidth: 600, margin: 0, lineHeight: '1.65' }}>
              {settings?.internationalStatement || 'Open to teaching, consultancy, and curriculum development opportunities internationally, particularly in early years and inclusive education settings.'}
            </p>
          </div>
          <Link href="/contact"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 48, padding: '0 1.5rem', borderRadius: '9999px', border: '1px solid #9c9c9c', color: 'white', fontSize: 16, flexShrink: 0 }}
            className="hover:opacity-70 transition-opacity"
          >
            {ui.buttons.getInTouch}
          </Link>
        </div>
      </div>
    </section>
  )
}
