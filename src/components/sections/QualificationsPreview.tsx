import React from 'react'
import Link from 'next/link'
import { GraduationCap, ArrowRight } from 'lucide-react'

interface QualificationsPreviewProps {
  qualifications: any[]
}

export function QualificationsPreview({ qualifications }: QualificationsPreviewProps) {
  if (!qualifications?.length) return null

  return (
    <section
      aria-labelledby="quals-preview-heading"
      style={{ backgroundColor: 'hsl(var(--background-dark))' }}
    >
      <div className="container-custom py-20 lg:py-28">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="section-chip-dark mb-5 block w-fit">Education</span>
            <h2
              id="quals-preview-heading"
              className="text-section-heading"
              style={{ color: 'hsl(var(--foreground-dark))' }}
            >
              Qualifications
            </h2>
          </div>
          <Link
            href="/qualifications"
            className="inline-flex items-center gap-2 text-sm font-semibold no-underline shrink-0 transition-opacity hover:opacity-70"
            style={{ color: 'hsl(var(--foreground-dark))' }}
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {qualifications.map((q, i) => (
            <div
              key={q.id || i}
              className="rounded-xl p-5 border"
              style={{
                backgroundColor: 'hsl(0 0% 14%)',
                borderColor: 'hsl(var(--border-dark))',
              }}
            >
              <div className="icon-box mb-4" style={{ color: 'hsl(0 0% 50%)' }}>
                <GraduationCap size={20} strokeWidth={1.5} />
              </div>
              <h3
                className="text-sm font-semibold mb-1.5 line-clamp-2"
                style={{ color: 'hsl(var(--foreground-dark))' }}
              >
                {q.qualification}
              </h3>
              <p
                className="text-xs mb-1"
                style={{ color: 'hsl(var(--foreground-dark-muted))' }}
              >
                {q.institution}
              </p>
              {q.completionYear && (
                <p className="text-xs" style={{ color: 'hsl(0 0% 40%)' }}>
                  {q.completionYear}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
