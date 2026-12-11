'use client'

import React, { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { MapPin, Calendar, ChevronDown } from 'lucide-react'
import { RichText } from '@/components/ui/RichText'
import { formatYearRange } from '@/lib/utils'

interface TimelineProps {
  experience: any[]
}

/** Opens with a GSAP height/fade tween. */
function ExpandPanel({ children, style, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(ref.current, {
          height: 0, autoAlpha: 0, duration: 0.4, ease: 'power2.out',
          clearProps: 'height,opacity,visibility,overflow',
        })
      })
    },
    { scope: ref },
  )
  return (
    <div ref={ref} style={{ overflow: 'hidden', ...style }} {...rest}>
      {children}
    </div>
  )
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

  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Line draws down as you scroll through the timeline.
        gsap.fromTo(
          '.tl-line',
          { scaleY: 0 },
          {
            scaleY: 1, ease: 'none', transformOrigin: 'top',
            scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 70%', scrub: 0.6 },
          },
        )

        // Each entry: year slides in, marker pops, card rises.
        gsap.utils.toArray<HTMLElement>('.tl-item').forEach((item) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: item, start: 'top 85%', once: true },
            defaults: { ease: 'power3.out' },
          })
          tl.from(item.querySelector('.tl-year'), { x: -24, autoAlpha: 0, duration: 0.6 }, 0)
            .from(item.querySelector('.tl-dot'), { scale: 0, duration: 0.5, ease: 'back.out(2.2)' }, 0.1)
            .from(item.querySelector('.tl-card'), { y: 40, autoAlpha: 0, duration: 0.7 }, 0.15)
        })

        // Scroll-spy "stopper": the entry crossing the reading line becomes active.
        const items = gsap.utils.toArray<HTMLElement>('.tl-item')
        const setActive = (item: HTMLElement, active: boolean) => {
          const dot = item.querySelector('.tl-dot')
          const card = item.querySelector('.tl-card')
          const year = item.querySelector('.tl-year')
          gsap.to(dot, { scale: active ? 1.5 : 1, duration: 0.35, ease: 'back.out(2)', overwrite: 'auto' })
          gsap.to(dot, { boxShadow: active
              ? '0 0 0 4px hsl(var(--background)), 0 0 0 9px hsl(var(--primary) / 0.25)'
              : '0 0 0 4px hsl(var(--background)), var(--shadow-md)', duration: 0.35 })
          gsap.to(card, { x: active ? 6 : 0, boxShadow: active ? '0 14px 36px -14px hsl(var(--primary) / 0.35)' : 'none', duration: 0.35, ease: 'power2.out' })
          gsap.to(year, { color: active ? 'hsl(var(--primary))' : 'hsl(var(--foreground-subtle))', scale: active ? 1.08 : 1, transformOrigin: 'right center', duration: 0.35 })
        }
        items.forEach((item) => {
          setActive(item, false)
          ScrollTrigger.create({
            trigger: item,
            start: 'top 55%',
            end: 'bottom 55%',
            onEnter: () => setActive(item, true),
            onEnterBack: () => setActive(item, true),
            onLeave: () => setActive(item, false),
            onLeaveBack: () => setActive(item, false),
          })
        })
      })
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.tl-year, .tl-dot, .tl-card', { clearProps: 'all' })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} id="timeline-section" className="relative max-w-3xl mx-auto">
      {/* Vertical line — centred on the marker column */}
      <div
        className="tl-line absolute top-6 bottom-0 w-0.5 left-[15px] sm:left-[127px]"
        style={{
          background: 'linear-gradient(to bottom, hsl(var(--primary)), hsl(var(--primary-muted)), transparent)',
        }}
        aria-hidden="true"
      />

      <ol className="flex flex-col list-none p-0 m-0" role="list" aria-label="Career timeline">
        {experience.map((exp, index) => {
          const id = exp.id || `exp-${index}`
          const isExpanded = expanded.has(id)
          const isLast = index === experience.length - 1

          return (
            <li
              key={id}
              className={`tl-item grid grid-cols-[2rem_1fr] sm:grid-cols-[7rem_2rem_1fr] items-start ${!isLast ? 'pb-10' : 'pb-4'}`}
            >
              {/* Year (desktop) */}
              <div
                className="tl-year hidden sm:block pr-4 pt-[1.375rem] text-right text-sm font-bold tracking-wide leading-tight"
                style={{ color: 'hsl(var(--primary))' }}
              >
                {exp.startYear}
              </div>

              {/* Marker — centred in its column, vertically aligned with the card title */}
              <div className="relative flex justify-center pt-6">
                <div
                  className="tl-dot relative z-10 w-4 h-4 rounded-full"
                  style={{
                    backgroundColor: exp.isCurrent ? 'hsl(var(--secondary))' : 'hsl(var(--primary))',
                    boxShadow: '0 0 0 4px hsl(var(--background)), var(--shadow-md)',
                  }}
                  aria-hidden="true"
                />
              </div>

              {/* Card */}
              <div
                className="tl-card card-base"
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
                  <ExpandPanel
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
                  </ExpandPanel>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
