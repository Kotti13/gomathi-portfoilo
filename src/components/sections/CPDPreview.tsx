import React from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface CPDPreviewProps {
  cpd: any[]
}

export function CPDPreview({ cpd }: CPDPreviewProps) {
  if (!cpd?.length) return null

  return (
    <section
      aria-labelledby="cpd-preview-heading"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      <div className="container-custom py-20 lg:py-28">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="section-chip mb-5 block w-fit">Ongoing Learning</span>
            <h2
              id="cpd-preview-heading"
              className="text-section-heading"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              Professional Development
            </h2>
          </div>
          <Link
            href="/cpd"
            className="inline-flex items-center gap-2 text-sm font-semibold no-underline shrink-0 transition-opacity hover:opacity-70"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {/* Service-card style list */}
        <div className="flex flex-col gap-3 max-w-2xl">
          {cpd.map((item, i) => (
            <div key={item.id || i} className="service-card">
              <div className="icon-box">
                <CheckCircle2 size={18} strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3
                  className="text-sm font-semibold mb-0.5"
                  style={{ color: 'hsl(var(--foreground))' }}
                >
                  {item.courseName}
                </h3>
                {item.provider && (
                  <p
                    className="text-xs font-medium mb-1"
                    style={{ color: 'hsl(var(--foreground-muted))' }}
                  >
                    {item.provider}
                  </p>
                )}
                {item.completionDate && (
                  <p className="text-xs" style={{ color: 'hsl(var(--foreground-subtle))' }}>
                    {formatDate(item.completionDate)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
