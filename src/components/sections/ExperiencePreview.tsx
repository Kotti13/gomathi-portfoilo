import React from 'react'
import Link from 'next/link'
import { ArrowRight, MapPin, Calendar } from 'lucide-react'
import { formatYearRange } from '@/lib/utils'

interface ExperiencePreviewProps {
  experience: any[]
}

export function ExperiencePreview({ experience }: ExperiencePreviewProps) {
  if (!experience || experience.length === 0) return null

  return (
    <section
      aria-labelledby="experience-preview-heading"
      style={{ backgroundColor: 'hsl(var(--background-dark))' }}
    >
      <div className="container-custom py-20 lg:py-28">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <span className="section-chip-dark mb-5 block w-fit">Professional Journey</span>
            <h2
              id="experience-preview-heading"
              className="text-section-heading"
              style={{ color: 'hsl(var(--foreground-dark))' }}
            >
              Career Timeline
            </h2>
          </div>
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 text-sm font-semibold no-underline shrink-0 transition-opacity hover:opacity-70"
            style={{ color: 'hsl(var(--foreground-dark))' }}
          >
            Full timeline <ArrowRight size={14} />
          </Link>
        </div>

        {/* Timeline list */}
        <div className="relative pl-10">
          {/* Vertical line */}
          <div
            className="absolute left-4 top-0 bottom-0 w-px"
            style={{ backgroundColor: 'hsl(var(--border-dark))' }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-5">
            {experience.map((exp, i) => (
              <div key={exp.id || i} className="relative">
                {/* Dot */}
                <div
                  className="absolute -left-[1.45rem] top-5 w-2.5 h-2.5 rounded-full border-2"
                  style={{
                    backgroundColor: exp.isCurrent
                      ? 'hsl(var(--accent))'
                      : 'hsl(var(--border-dark))',
                    borderColor: 'hsl(var(--background-dark))',
                  }}
                  aria-hidden="true"
                />

                {/* Card */}
                <div
                  className="rounded-xl p-5 ml-2 border"
                  style={{
                    backgroundColor: 'hsl(0 0% 14%)',
                    borderColor: 'hsl(var(--border-dark))',
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                    <div>
                      <h3
                        className="font-semibold text-base mb-0.5"
                        style={{ color: 'hsl(var(--foreground-dark))' }}
                      >
                        {exp.role}
                      </h3>
                      <p
                        className="text-sm font-medium"
                        style={{ color: 'hsl(var(--foreground-dark-muted))' }}
                      >
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-1 shrink-0">
                      <div
                        className="flex items-center gap-1.5 text-xs"
                        style={{ color: 'hsl(0 0% 45%)' }}
                      >
                        <Calendar size={11} />
                        {formatYearRange(exp.startYear, exp.endYear, exp.isCurrent)}
                      </div>
                      {exp.location && (
                        <div
                          className="flex items-center gap-1.5 text-xs"
                          style={{ color: 'hsl(0 0% 45%)' }}
                        >
                          <MapPin size={11} />
                          {exp.location}
                        </div>
                      )}
                    </div>
                  </div>

                  {exp.isCurrent && (
                    <span
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1"
                      style={{
                        backgroundColor: 'hsl(var(--accent) / 0.15)',
                        color: 'hsl(var(--accent))',
                      }}
                    >
                      Current Role
                    </span>
                  )}

                  {exp.introduction && (
                    <p
                      className="text-sm mt-2.5 leading-relaxed line-clamp-2"
                      style={{ color: 'hsl(0 0% 50%)' }}
                    >
                      {exp.introduction}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
