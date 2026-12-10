import { heading } from '@/lib/headings'
import type { Metadata } from 'next'
import { getLessonPlans, getPageHeadings } from '@/lib/payload-api'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { FilterBar } from '@/components/ui/FilterBar'
import { Pagination } from '@/components/ui/Pagination'
import { LEARNING_AREA_LABELS, AGE_GROUP_LABELS, getMediaUrl } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Lesson Plans',
  description:
    'Browse lesson plans demonstrating inclusive, play-based planning across all EYFS areas with SEND adaptations.',
}

interface LessonPlansPageProps {
  searchParams: Promise<{ age?: string; area?: string; page?: string }>
}

export default async function LessonPlansPage({ searchParams }: LessonPlansPageProps) {
  const headings = await getPageHeadings()
  const params = await searchParams
  const { age, area, page: pageParam } = params
  const page = parseInt(pageParam || '1', 10)

  const result = await getLessonPlans({ ageGroup: age, learningArea: area, page, limit: 9 })
  const { docs: plans, totalDocs, totalPages } = result

  const ageOptions = Object.entries(AGE_GROUP_LABELS).map(([value, label]) => ({ value, label }))
  const areaOptions = Object.entries(LEARNING_AREA_LABELS).map(([value, label]) => ({ value, label }))

  return (
    <>
      <PageHeader
        eyebrow={heading(headings, 'pageLessonPlans', 'badge')}
        title={heading(headings, 'pageLessonPlans', 'title')}
        description={`${totalDocs} lesson ${totalDocs === 1 ? 'plan' : 'plans'} showing structured, inclusive approaches to early years learning.`}
      />

      <div className="container-custom py-12 lg:py-16">
        <FilterBar
          filters={[
            { label: 'Age Group', param: 'age', options: ageOptions },
            { label: 'Learning Area', param: 'area', options: areaOptions },
          ]}
          activeFilters={{ age, area }}
        />

        {plans.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {plans.map((plan: any) => {
                const imageUrl = getMediaUrl(plan.coverImage)
                return (
                  <Link
                    key={plan.id}
                    href={`/lesson-plans/${plan.slug}`}
                    className="card-base overflow-hidden block group no-underline"
                  >
                    <div
                      className="relative h-44 overflow-hidden"
                      style={{ backgroundColor: 'hsl(var(--background-muted))' }}
                    >
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={plan.coverImage?.alt || plan.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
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
                          <span className="badge-primary">
                            {LEARNING_AREA_LABELS[plan.learningArea] || plan.learningArea}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-2">
                        {plan.ageGroup && (
                          <span className="text-metadata">
                            {AGE_GROUP_LABELS[plan.ageGroup] || plan.ageGroup}
                          </span>
                        )}
                        {plan.duration && (
                          <span
                            className="flex items-center gap-1 text-xs"
                            style={{ color: 'hsl(var(--foreground-subtle))' }}
                          >
                            <Clock size={11} />
                            {plan.duration}
                          </span>
                        )}
                      </div>
                      <h2
                        className="text-base font-semibold mb-2 line-clamp-2"
                        style={{ color: 'hsl(var(--foreground))' }}
                      >
                        {plan.title}
                      </h2>
                      {plan.summary && (
                        <p
                          className="text-sm line-clamp-2 mb-3"
                          style={{ color: 'hsl(var(--foreground-muted))' }}
                        >
                          {plan.summary}
                        </p>
                      )}
                      <div
                        className="flex items-center gap-1 text-sm font-medium"
                        style={{ color: 'hsl(var(--foreground))' }}
                      >
                        View plan
                        <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                baseUrl="/lesson-plans"
                params={{ age, area }}
              />
            )}
          </>
        ) : (
          <EmptyState
            title="No lesson plans found"
            description="Try adjusting the filters or check back soon."
            className="mt-8"
          />
        )}
      </div>
    </>
  )
}
