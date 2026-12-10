import { heading } from '@/lib/headings'
import type { Metadata } from 'next'
import { getActivities, getPageHeadings } from '@/lib/payload-api'
import { PageHeader } from '@/components/ui/PageHeader'
import { ActivityCard } from '@/components/activities/FeaturedActivities'
import { FilterBar } from '@/components/ui/FilterBar'
import { EmptyState } from '@/components/ui/EmptyState'
import { Pagination } from '@/components/ui/Pagination'
import { LEARNING_AREA_LABELS, AGE_GROUP_LABELS } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Activities',
  description:
    'Browse a portfolio of early years activities designed for inclusive, play-based learning — with age group filters, SEND adaptations, and reflective practice.',
}

interface ActivitiesPageProps {
  searchParams: Promise<{ age?: string; area?: string; page?: string }>
}

export default async function ActivitiesPage({ searchParams }: ActivitiesPageProps) {
  const headings = await getPageHeadings()
  const params = await searchParams
  const { age, area, page: pageParam } = params
  const page = parseInt(pageParam || '1', 10)

  const result = await getActivities({ ageGroup: age, learningArea: area, page, limit: 9 })
  const { docs: activities, totalDocs, totalPages } = result

  const ageOptions = Object.entries(AGE_GROUP_LABELS).map(([value, label]) => ({ value, label }))
  const areaOptions = Object.entries(LEARNING_AREA_LABELS).map(([value, label]) => ({ value, label }))

  return (
    <>
      <PageHeader
        eyebrow={heading(headings, 'pageActivities', 'badge')}
        title={heading(headings, 'pageActivities', 'title')}
        description={`${totalDocs} ${totalDocs === 1 ? 'activity' : 'activities'} demonstrating play-based, inclusive early years practice.`}
      />

      <div className="container-custom py-12 lg:py-16">
        <FilterBar
          filters={[
            { label: 'Age Group', param: 'age', options: ageOptions },
            { label: 'Learning Area', param: 'area', options: areaOptions },
          ]}
          activeFilters={{ age, area }}
        />

        {activities.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {activities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
            {totalPages > 1 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                baseUrl="/activities"
                params={{ age, area }}
              />
            )}
          </>
        ) : (
          <EmptyState
            title="No activities found"
            description="Try adjusting the filters above, or check back soon."
            className="mt-8"
          />
        )}
      </div>
    </>
  )
}
