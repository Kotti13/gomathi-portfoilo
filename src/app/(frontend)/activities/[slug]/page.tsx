// @ts-nocheck
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getActivityBySlug, getActivities} from '@/lib/payload-api'
import { getMediaUrl } from '@/lib/utils'
import { RichText } from '@/components/ui/RichText'
import { PageBreadcrumb } from '@/components/ui/PageBreadcrumb'
import { AGE_GROUP_LABELS, LEARNING_AREA_LABELS } from '@/lib/utils'
import { Clock, Tag, Users, Lightbulb, ArrowLeft, Eye, Shuffle, ZoomIn } from 'lucide-react'

interface ActivityPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ActivityPageProps): Promise<Metadata> {
  const { slug } = await params
  const activity = await getActivityBySlug(slug)
  if (!activity) return { title: 'Activity Not Found' }

  return {
    title: activity.title,
    description: activity.summary,
  }
}

export default async function ActivityDetailPage({ params }: ActivityPageProps) {
  const { slug } = await params
  const [activity, relatedRes] = await Promise.all([
    getActivityBySlug(slug),
    getActivities({ limit: 3 }),
  ])

  if (!activity) notFound()

  const coverImageUrl = getMediaUrl(activity.coverImage)
  const related = relatedRes.docs.filter((a: any) => a.id !== activity.id).slice(0, 3)

  return (
    <>
      <div className="pt-24 pb-0">
        <div className="container-custom">
          <PageBreadcrumb
            items={[
              { label: 'Activities', href: '/activities' },
              { label: activity.title },
            ]}
          />
        </div>
      </div>

      {/* Hero */}
      <div className="pt-8 pb-0">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            {/* Image */}
            <div className="lg:col-span-2">
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  aspectRatio: '4/3',
                  backgroundColor: 'hsl(var(--primary-muted))',
                  border: '1px solid hsl(var(--border))',
                }}
              >
                {coverImageUrl ? (
                  <Image
                    src={coverImageUrl}
                    alt={activity.coverImage?.alt || activity.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-6xl" aria-hidden="true">🌿</span>
                  </div>
                )}
              </div>
            </div>

            {/* Header info */}
            <div className="lg:col-span-3">
              <div className="flex flex-wrap gap-2 mb-4">
                {activity.learningArea && (
                  <span className="badge-primary">
                    {LEARNING_AREA_LABELS[activity.learningArea] || activity.learningArea}
                  </span>
                )}
                {activity.ageGroup && (
                  <span className="badge-secondary">
                    {AGE_GROUP_LABELS[activity.ageGroup] || activity.ageGroup}
                  </span>
                )}
              </div>

              <h1
                className="text-3xl sm:text-4xl font-bold mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {activity.title}
              </h1>

              {activity.summary && (
                <p
                  className="text-lg leading-relaxed mb-5"
                  style={{ color: 'hsl(var(--foreground-muted))' }}
                >
                  {activity.summary}
                </p>
              )}

              {activity.duration && (
                <div
                  className="flex items-center gap-2 text-sm font-medium"
                  style={{ color: 'hsl(var(--foreground-muted))' }}
                >
                  <Clock size={15} style={{ color: 'hsl(var(--primary))' }} />
                  Duration: {activity.duration}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="section-gap">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 flex flex-col gap-10">
              {activity.learningObjectives && (
                <ContentSection
                  icon={<Lightbulb size={18} style={{ color: 'hsl(var(--primary))' }} />}
                  title="Learning Objectives"
                >
                  <RichText content={activity.learningObjectives} />
                </ContentSection>
              )}

              {activity.activitySteps && (
                <ContentSection
                  icon={<Tag size={18} style={{ color: 'hsl(var(--primary))' }} />}
                  title="Activity Steps"
                >
                  <RichText content={activity.activitySteps} />
                </ContentSection>
              )}

              {activity.whatIWouldObserve && (
                <ContentSection
                  icon={<Eye size={18} style={{ color: 'hsl(var(--primary))' }} />}
                  title="What I Would Observe"
                >
                  <RichText content={activity.whatIWouldObserve} />
                </ContentSection>
              )}

              {activity.sendAdaptations && (
                <div
                  className="rounded-2xl p-6"
                  style={{
                    backgroundColor: 'hsl(var(--secondary-muted))',
                    border: '1px solid hsl(var(--secondary) / 0.2)',
                  }}
                >
                  <h2
                    className="text-lg font-semibold mb-4 flex items-center gap-2"
                    style={{ fontFamily: 'var(--font-display)', color: 'hsl(var(--secondary))' }}
                  >
                    <Users size={18} />
                    SEND &amp; Inclusive Adaptations
                  </h2>
                  <div className="prose-portfolio text-sm">
                    <RichText content={activity.sendAdaptations} />
                  </div>
                </div>
              )}

              {activity.extension && (
                <ContentSection
                  icon={<ZoomIn size={18} style={{ color: 'hsl(var(--primary))' }} />}
                  title="Extension Activities"
                >
                  <RichText content={activity.extension} />
                </ContentSection>
              )}

              {activity.reflection && (
                <ContentSection
                  icon={<Shuffle size={18} style={{ color: 'hsl(var(--primary))' }} />}
                  title="Practitioner Reflection"
                >
                  <RichText content={activity.reflection} />
                </ContentSection>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Materials */}
              {activity.materials?.length > 0 && (
                <div className="card-base p-5 mb-5 sticky top-28">
                  <h2
                    className="text-sm font-semibold uppercase tracking-wider mb-4"
                    style={{ color: 'hsl(var(--foreground-subtle))' }}
                  >
                    Materials &amp; Resources
                  </h2>
                  <ul className="flex flex-col gap-2 list-none p-0 m-0">
                    {activity.materials.map((m: any, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                          style={{ backgroundColor: 'hsl(var(--primary))' }}
                        />
                        <span>{m.item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Gallery */}
          {activity.gallery?.length > 0 && (
            <div className="mt-12">
              <h2
                className="text-2xl font-semibold mb-6"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Gallery
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {activity.gallery.map((item: any, i: number) => {
                  const imgUrl = getMediaUrl(item.image)
                  return imgUrl ? (
                    <div
                      key={i}
                      className="rounded-xl overflow-hidden"
                      style={{ aspectRatio: '1', border: '1px solid hsl(var(--border))' }}
                    >
                      <Image
                        src={imgUrl}
                        alt={item.caption || item.image?.alt || `Gallery image ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        loading="lazy"
                      />
                    </div>
                  ) : null
                })}
              </div>
            </div>
          )}

          {/* Back link */}
          <div className="mt-12">
            <Link
              href="/activities"
              className="inline-flex items-center gap-2 text-sm font-medium no-underline"
              style={{ color: 'hsl(var(--foreground-muted))' }}
            >
              <ArrowLeft size={14} /> Back to all activities
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

function ContentSection({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <h2
        className="text-xl font-semibold mb-4 flex items-center gap-2.5"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {icon}
        {title}
      </h2>
      <div className="prose-portfolio">
        {children}
      </div>
    </div>
  )
}
