import React from 'react'
import Link from 'next/link'
import { Globe, ArrowRight } from 'lucide-react'

interface InternationalSectionProps {
  settings: any
}

export function InternationalSection({ settings }: InternationalSectionProps) {
  const statement =
    settings?.internationalStatement ||
    'Open to teaching, consultancy, and curriculum development opportunities internationally, particularly in early years and inclusive education settings.'

  return (
    <section
      aria-labelledby="international-heading"
      style={{ backgroundColor: 'hsl(var(--background-dark))' }}
    >
      <div className="container-custom py-20 lg:py-24">
        <div
          className="rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-center gap-8"
          style={{
            backgroundColor: 'hsl(0 0% 14%)',
            border: '1px solid hsl(var(--border-dark))',
          }}
        >
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
            style={{ border: '1px solid hsl(var(--border-dark))', color: 'hsl(0 0% 55%)' }}
          >
            <Globe size={22} strokeWidth={1.5} />
          </div>

          <div className="flex-1 text-center lg:text-left">
            <h2
              id="international-heading"
              className="text-xl font-semibold mb-3"
              style={{ color: 'hsl(var(--foreground-dark))' }}
            >
              International Opportunities
            </h2>
            <p
              className="text-sm leading-relaxed max-w-2xl"
              style={{ color: 'hsl(var(--foreground-dark-muted))' }}
            >
              {statement}
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold no-underline shrink-0 transition-opacity hover:opacity-80 border"
            style={{
              borderColor: 'hsl(var(--border-dark))',
              color: 'hsl(var(--foreground-dark))',
            }}
          >
            Get in Touch <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  )
}
