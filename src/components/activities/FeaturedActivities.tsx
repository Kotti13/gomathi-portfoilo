import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock } from 'lucide-react'
import { getMediaUrl, AGE_GROUP_LABELS, LEARNING_AREA_LABELS } from '@/lib/utils'

interface FeaturedActivitiesProps {
  activities: any[]
}

export function FeaturedActivities({ activities }: FeaturedActivitiesProps) {
  if (!activities?.length) return null

  return (
    <section
      aria-labelledby="activities-heading"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      <div className="container-custom py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="section-chip mb-5 block w-fit">Portfolio</span>
            <h2
              id="activities-heading"
              className="text-section-heading"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              Selected Activities
            </h2>
          </div>
          <Link
            href="/activities"
            className="inline-flex items-center gap-2 text-sm font-semibold no-underline shrink-0 transition-opacity hover:opacity-70"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            All activities <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function ActivityCard({ activity }: { activity: any }) {
  const imageUrl = getMediaUrl(activity.coverImage)

  return (
    <Link
      href={`/activities/${activity.slug}`}
      className="card-base overflow-hidden block group no-underline"
      aria-label={`View activity: ${activity.title}`}
    >
      {/* Image */}
      <div
        className="relative h-44 overflow-hidden"
        style={{ backgroundColor: 'hsl(var(--background-muted))' }}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={activity.coverImage?.alt || activity.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl" aria-hidden="true">🌿</span>
          </div>
        )}
        {activity.learningArea && (
          <div className="absolute top-3 left-3">
            <span className="badge-primary">
              {LEARNING_AREA_LABELS[activity.learningArea] || activity.learningArea}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-3 mb-2">
          {activity.ageGroup && (
            <span className="text-metadata">
              {AGE_GROUP_LABELS[activity.ageGroup] || activity.ageGroup}
            </span>
          )}
          {activity.duration && (
            <span className="flex items-center gap-1 text-xs" style={{ color: 'hsl(var(--foreground-subtle))' }}>
              <Clock size={11} strokeWidth={1.5} />
              {activity.duration}
            </span>
          )}
        </div>

        <h3
          className="text-base font-semibold mb-2 line-clamp-2"
          style={{ color: 'hsl(var(--foreground))' }}
        >
          {activity.title}
        </h3>

        {activity.summary && (
          <p
            className="text-sm leading-relaxed line-clamp-3 mb-4"
            style={{ color: 'hsl(var(--foreground-muted))' }}
          >
            {activity.summary}
          </p>
        )}

        <div
          className="flex items-center gap-1 text-sm font-medium"
          style={{ color: 'hsl(var(--foreground))' }}
        >
          View activity
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}
