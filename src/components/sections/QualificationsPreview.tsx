import React from 'react'
import Link from 'next/link'
import { heading } from '@/lib/headings'
import { getUILabels } from '@/lib/payload-api'

interface QualificationsPreviewProps { qualifications: any[]; headings?: any }

export async function QualificationsPreview({ qualifications, headings }: QualificationsPreviewProps) {
  const ui = await getUILabels()
  if (!qualifications?.length) return null
  return (
    <section style={{ background: 'white', padding: '6rem 0' }}>
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div className="badge-dark mb-6">{heading(headings, 'homeQualifications', 'badge')}</div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 400, color: '#1d1d1d', margin: 0 }}>{heading(headings, 'homeQualifications', 'title')}</h2>
          </div>
          <Link href="/qualifications" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 48, padding: '0 1.5rem', borderRadius: '9999px', border: '1px solid #9c9c9c', color: '#1d1d1d', fontSize: 18, flexShrink: 0 }} className="hover:opacity-70 transition-opacity">
            {ui.buttons.viewAll}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {qualifications.slice(0, 4).map((q, i) => (
            <div key={q.id || i} style={{ background: '#f6f6f6', padding: '1.5rem' }}>
              <h3 style={{ fontSize: 20, fontWeight: 400, color: '#1d1d1d', marginBottom: '0.5rem', lineHeight: 1.3 }}>{q.qualification}</h3>
              <p style={{ fontSize: 16, color: '#6c6c6c', margin: 0 }}>{q.institution}</p>
              {q.completionYear && <p style={{ fontSize: 14, color: '#9c9c9c', marginTop: '0.5rem', marginBottom: 0 }}>{q.completionYear}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
