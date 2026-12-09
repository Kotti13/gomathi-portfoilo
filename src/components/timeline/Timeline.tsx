'use client'

import React, { useEffect, useRef } from 'react'
import { MapPin, Calendar, ChevronDown } from 'lucide-react'
import { RichText } from '@/components/ui/RichText'
import { formatYearRange } from '@/lib/utils'

interface TimelineProps {
  experience: any[]
}

export function Timeline({ experience }: TimelineProps) {
  const [expanded, setExpanded] = React.useState<Set<string>>(new Set())

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className="relative max-w-3xl mx-auto">
      {/* Vertical line */}
      <div
        className="absolute left-5 top-0 bottom-0 w-0.5"
        style={{
          background: 'linear-gradient(to bottom, hsl(var(--primary)), hsl(var(--primary-muted)), transparent)',
        }}
        aria-hidden="true"
      />

      <ol className="flex flex-col gap-0 list-none p-0 m-0 pl-14" role="list" aria-label="Career timeline">
        {experience.map((exp, index) => {
          const id = exp.id || `exp-${index}`
          const isExpanded = expanded.has(id)
          const isLast = index === experience.length - 1

          return (
            <li
              key={id}
              className={`relative ${!isLast ? 'pb-10' : 'pb-4'}`}
            >
              {/* Timeline dot */}
              <div
                className="absolute -left-[2.15rem] top-1.5 w-4 h-4 rounded-full border-3 border-white z-10"
                style={{
                  backgroundColor: exp.isCurrent ? 'hsl(var(--secondary))' : 'hsl(var(--primary))',
                  boxShadow: 'var(--shadow-md)',
                  borderWidth: '3px',
                  borderColor: 'hsl(var(--background))',
                }}
                aria-hidden="true"
              />

              {/* Year label on the left */}
              <div
                className="absolute -left-[7.5rem] top-0.5 text-xs font-bold tracking-wide hidden sm:block text-right w-24"
                style={{ color: 'hsl(var(--primary))' }}
              >
                {exp.startYear}
              </div>

              {/* Card */}
              <div
                className="card-base"
                style={{
                  borderColor: exp.isCurrent ? 'hsl(var(--secondary) / 0.3)' : undefined,
                }}
              >
                {/* Header */}
                <button
                  onClick={() => toggle(id)}
                  aria-expanded={isExpanded}
                  aria-controls={`exp-content-${id}`}
                  className="w-full text-left p-5 flex items-start justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h2
                        className="text-base font-semibold"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {exp.role}
                      </h2>
                      {exp.isCurrent && (
                        <span className="badge-secondary text-xs">Current</span>
                      )}
                    </div>

                    <p
                      className="text-sm font-medium mb-2"
                      style={{ color: 'hsl(var(--primary))' }}
                    >
                      {exp.company}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <div
                        className="flex items-center gap-1 text-xs"
                        style={{ color: 'hsl(var(--foreground-subtle))' }}
                      >
                        <Calendar size={11} />
                        {formatYearRange(exp.startYear, exp.endYear, exp.isCurrent)}
                      </div>
                      {exp.location && (
                        <div
                          className="flex items-center gap-1 text-xs"
                          style={{ color: 'hsl(var(--foreground-subtle))' }}
                        >
                          <MapPin size={11} />
                          {exp.location}
                        </div>
                      )}
                    </div>
                  </div>

                  <ChevronDown
                    size={18}
                    className={`shrink-0 mt-1 transition-transform duration-200`}
                    style={{
                      transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)',
                      color: 'hsl(var(--foreground-subtle))',
                    }}
                  />
                </button>

                {/* Expandable content */}
                {isExpanded && (
                  <div
                    id={`exp-content-${id}`}
                    className="px-5 pb-5 border-t"
                    style={{ borderColor: 'hsl(var(--border))' }}
                  >
                    <div className="pt-4 flex flex-col gap-4">
                      {exp.introduction && (
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: 'hsl(var(--foreground-muted))' }}
                        >
                          {exp.introduction}
                        </p>
                      )}

                      {exp.responsibilities && (
                        <div>
                          <h3
                            className="text-xs font-semibold uppercase tracking-wider mb-3"
                            style={{ color: 'hsl(var(--foreground-subtle))' }}
                          >
                            Key Responsibilities
                          </h3>
                          <div className="prose-portfolio text-sm">
                            <RichText content={exp.responsibilities} />
                          </div>
                        </div>
                      )}

                      {exp.highlights?.length > 0 && (
                        <div>
                          <h3
                            className="text-xs font-semibold uppercase tracking-wider mb-3"
                            style={{ color: 'hsl(var(--foreground-subtle))' }}
                          >
                            Highlights
                          </h3>
                          <ul className="flex flex-col gap-1.5 list-none p-0 m-0">
                            {exp.highlights.map((h: any, i: number) => (
                              <li key={i} className="flex items-start gap-2 text-sm">
                                <span
                                  className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                                  style={{ backgroundColor: 'hsl(var(--secondary))' }}
                                />
                                <span style={{ color: 'hsl(var(--foreground-muted))' }}>
                                  {h.highlight}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
