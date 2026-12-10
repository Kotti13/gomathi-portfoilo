import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Clock } from 'lucide-react'
import { getMediaUrl, AGE_GROUP_LABELS, LEARNING_AREA_LABELS } from '@/lib/utils'
import { heading } from '@/lib/headings'
import { getUILabels } from '@/lib/payload-api'

interface FeaturedActivitiesProps { activities: any[]; headings?: any }

export async function FeaturedActivities({ activities, headings }: FeaturedActivitiesProps) {
  const ui = await getUILabels()
  if (!activities?.length) return null
  return (
    <section style={{ background: '#f6f6f6', padding: '6rem 0', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div className="badge-dark mb-6">{heading(headings, 'homeActivities', 'badge')}</div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 400, color: '#1d1d1d', margin: 0 }}>{heading(headings, 'homeActivities', 'title')}</h2>
          </div>
          <Link href="/activities" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 48, padding: '0 1.5rem', borderRadius: '9999px', border: '1px solid #9c9c9c', color: '#1d1d1d', fontSize: 18, flexShrink: 0 }} className="hover:opacity-70 transition-opacity">
            {ui.buttons.allActivities}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((a) => <ActivityCard key={a.id} activity={a} />)}
        </div>
      </div>
    </section>
  )
}

export function ActivityCard({ activity }: { activity: any }) {
  const img = getMediaUrl(activity.coverImage)
  return (
    <Link href={`/activities/${activity.slug}`} className="group block no-underline hover:opacity-90 transition-opacity">
      <div style={{ background: 'white', overflow: 'hidden' }}>
        <div style={{ position: 'relative', height: 220, background: '#f0f0f0', overflow: 'hidden' }}>
          {img ? (
            <Image src={img} alt={activity.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 33vw" loading="lazy" />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>🌿</div>
          )}
        </div>
        <div style={{ padding: '1.25rem' }}>
          {(activity.ageGroup || activity.duration) && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '0.75rem' }}>
              {activity.ageGroup && <span style={{ fontSize: 12, textTransform: 'uppercase' as const, letterSpacing: '0.08em', color: '#9c9c9c' }}>{AGE_GROUP_LABELS[activity.ageGroup] || activity.ageGroup}</span>}
              {activity.duration && <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#9c9c9c' }}><Clock size={11} strokeWidth={1.5} />{activity.duration}</span>}
            </div>
          )}
          <h3 style={{ fontSize: 22, fontWeight: 400, color: '#1d1d1d', marginBottom: '0.5rem', lineHeight: 1.3 }}>{activity.title}</h3>
          {activity.summary && <p style={{ fontSize: 16, color: '#6c6c6c', margin: 0, lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{activity.summary}</p>}
        </div>
      </div>
    </Link>
  )
}
