import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock } from 'lucide-react'
import { getMediaUrl, AGE_GROUP_LABELS, LEARNING_AREA_LABELS } from '@/lib/utils'
import { heading } from '@/lib/headings'
import { getUILabels } from '@/lib/payload-api'

interface FeaturedLessonPlansProps {
  lessonPlans: any[]
  headings?: any
}

export async function FeaturedLessonPlans({ lessonPlans, headings }: FeaturedLessonPlansProps) {
  const ui = await getUILabels()
  if (!lessonPlans?.length) return null

  return (
    <section
      aria-labelledby="lesson-plans-heading"
      style={{ backgroundColor: 'hsl(var(--background-dark))' }}
    >
      <div className="container-custom py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="section-chip-dark mb-5 block w-fit">{heading(headings, 'homeLessonPlans', 'badge')}</span>
            <h2
              id="lesson-plans-heading"
              className="text-section-heading"
              style={{ color: 'hsl(var(--foreground-dark))' }}
            >
              {heading(headings, 'homeLessonPlans', 'title')}
            </h2>
          </div>
          <Link
            href="/lesson-plans"
            className="inline-flex items-center gap-2 text-sm font-semibold no-underline shrink-0 transition-opacity hover:opacity-70"
            style={{ color: 'hsl(var(--foreground-dark))' }}
          >
            {ui.buttons.allLessonPlans} <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {lessonPlans.map((plan) => {
            const imageUrl = getMediaUrl(plan.coverImage)
            return (
              <Link
                key={plan.id}
                href={`/lesson-plans/${plan.slug}`}
                className="overflow-hidden block group no-underline rounded-xl border transition-colors"
                style={{
                  backgroundColor: 'hsl(0 0% 14%)',
                  borderColor: 'hsl(var(--border-dark))',
                }}
                aria-label={`View lesson plan: ${plan.title}`}
              >
                <div
                  className="relative h-44 overflow-hidden"
                  style={{ backgroundColor: 'hsl(0 0% 18%)' }}
                >
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={plan.coverImage?.alt || plan.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-4xl" aria-hidden="true">📚</span>
                    </div>
                  )}
                  {plan.learningArea && (
                    <div className="absolute top-3 left-3">
                      <span
                        className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
                        style={{
                          backgroundColor: 'rgba(0,0,0,0.6)',
                          color: 'hsl(0 0% 75%)',
                          border: '1px solid hsl(var(--border-dark))',
                        }}
                      >
                        {LEARNING_AREA_LABELS[plan.learningArea] || plan.learningArea}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 mb-2">
                    {plan.ageGroup && (
                      <span
                        className="text-xs font-medium uppercase tracking-wider"
                        style={{ color: 'hsl(0 0% 45%)' }}
                      >
                        {AGE_GROUP_LABELS[plan.ageGroup] || plan.ageGroup}
                      </span>
                    )}
                    {plan.duration && (
                      <span
                        className="flex items-center gap-1 text-xs"
                        style={{ color: 'hsl(0 0% 40%)' }}
                      >
                        <Clock size={11} strokeWidth={1.5} />
                        {plan.duration}
                      </span>
                    )}
                  </div>

                  <h3
                    className="text-base font-semibold mb-2 line-clamp-2"
                    style={{ color: 'hsl(var(--foreground-dark))' }}
                  >
                    {plan.title}
                  </h3>

                  {plan.summary && (
                    <p
                      className="text-sm leading-relaxed line-clamp-2 mb-4"
                      style={{ color: 'hsl(0 0% 50%)' }}
                    >
                      {plan.summary}
                    </p>
                  )}

                  <div
                    className="flex items-center gap-1 text-sm font-medium"
                    style={{ color: 'hsl(0 0% 62%)' }}
                  >
                    {ui.buttons.viewPlan}
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
