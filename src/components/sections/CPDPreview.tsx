import React from 'react'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import { heading } from '@/lib/headings'
import { getUILabels } from '@/lib/payload-api'

interface CPDPreviewProps { cpd: any[]; headings?: any }

export async function CPDPreview({ cpd, headings }: CPDPreviewProps) {
  const ui = await getUILabels()
  if (!cpd?.length) return null
  return (
    <section style={{ background: '#f6f6f6', padding: '6rem 0' }}>
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div className="badge-dark mb-6">{heading(headings, 'homeCpd', 'badge')}</div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 400, color: '#1d1d1d', margin: 0 }}>{heading(headings, 'homeCpd', 'title')}</h2>
          </div>
          <Link href="/cpd" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 48, padding: '0 1.5rem', borderRadius: '9999px', border: '1px solid #9c9c9c', color: '#1d1d1d', fontSize: 18, flexShrink: 0 }} className="hover:opacity-70 transition-opacity">
            {ui.buttons.viewAll}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cpd.slice(0, 4).map((item, i) => (
            <div key={item.id || i} style={{ background: 'white', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 400, color: '#1d1d1d', margin: 0 }}>{item.courseName}</h3>
                {item.provider && <p style={{ fontSize: 16, color: '#6c6c6c', margin: '0.25rem 0 0' }}>{item.provider}</p>}
              </div>
              {item.completionDate && <p style={{ fontSize: 14, color: '#9c9c9c', margin: 0, flexShrink: 0 }}>{formatDate(item.completionDate)}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
