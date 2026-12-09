// @ts-nocheck
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getLessonPlanBySlug} from '@/lib/payload-api'
import { getMediaUrl } from '@/lib/utils'
import { RichText } from '@/components/ui/RichText'
import { PageBreadcrumb } from '@/components/ui/PageBreadcrumb'
import { AGE_GROUP_LABELS, LEARNING_AREA_LABELS } from '@/lib/utils'
import { Download, Clock, ArrowLeft } from 'lucide-react'

interface LessonPlanPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: LessonPlanPageProps): Promise<Metadata> {
  const { slug } = await params
  const plan = await getLessonPlanBySlug(slug)
  if (!plan) return { title: 'Lesson Plan Not Found' }
  return { title: plan.title, description: plan.summary }
}

export default async function LessonPlanDetailPage({ params }: LessonPlanPageProps) {
  const { slug } = await params
  const plan = await getLessonPlanBySlug(slug)
  if (!plan) notFound()

  const coverImageUrl = getMediaUrl(plan.coverImage)
  const pdfUrl = getMediaUrl(plan.downloadablePDF)

  const sections = [
    { key: 'learningObjective', label: 'Learning Objective' },
    { key: 'resources', label: 'Resources & Materials' },
    { key: 'warmUp', label: 'Introduction / Warm-Up' },
    { key: 'mainActivity', label: 'Main Activity' },
    { key: 'differentiation', label: 'Differentiation' },
    { key: 'sendAdaptations', label: 'SEND Adaptations' },
    { key: 'adultInteraction', label: 'Adult Interaction & Key Questions' },
    { key: 'observationAssessment', label: 'Observation & Assessment' },
    { key: 'extensionActivity', label: 'Extension Activity' },
    { key: 'reflection', label: 'Reflection' },
  ]

  return (
    <>
      <div className="pt-24 pb-0">
        <div className="container-custom">
          <PageBreadcrumb items={[{ label: 'Lesson Plans', href: '/lesson-plans' }, { label: plan.title }]} />
        </div>
      </div>

      <div className="section-gap">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Main */}
            <div className="lg:col-span-2">
              {coverImageUrl && (
                <div
                  className="relative rounded-2xl overflow-hidden mb-8"
                  style={{ aspectRatio: '16/6', border: '1px solid hsl(var(--border))' }}
                >
                  <Image
                    src={coverImageUrl}
                    alt={plan.coverImage?.alt || plan.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    priority
                  />
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-4">
                {plan.learningArea && (
                  <span className="badge-primary">{LEARNING_AREA_LABELS[plan.learningArea] || plan.learningArea}</span>
                )}
                {plan.ageGroup && (
                  <span className="badge-secondary">{AGE_GROUP_LABELS[plan.ageGroup] || plan.ageGroup}</span>
                )}
                {plan.duration && (
                  <span className="flex items-center gap-1 text-xs px-3 py-1 rounded-full border" style={{ borderColor: 'hsl(var(--border))' }}>
                    <Clock size={11} />{plan.duration}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                {plan.title}
              </h1>

              {plan.summary && (
                <p className="text-lg leading-relaxed mb-8" style={{ color: 'hsl(var(--foreground-muted))' }}>
                  {plan.summary}
                </p>
              )}

              <div className="flex flex-col gap-8">
                {sections.map(({ key, label }) =>
                  plan[key] ? (
                    <div key={key}>
                      <h2 className="text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                        {label}
                      </h2>
                      <div className="prose-portfolio">
                        <RichText content={plan[key]} />
                      </div>
                    </div>
                  ) : null,
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="card-base p-5 sticky top-28 flex flex-col gap-4">
                <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'hsl(var(--foreground-subtle))' }}>
                  Quick Info
                </h2>
                {plan.ageGroup && (
                  <div>
                    <p className="text-xs text-metadata mb-0.5">Age Group</p>
                    <p className="text-sm font-medium">{AGE_GROUP_LABELS[plan.ageGroup] || plan.ageGroup}</p>
                  </div>
                )}
                {plan.learningArea && (
                  <div>
                    <p className="text-xs text-metadata mb-0.5">Learning Area</p>
                    <p className="text-sm font-medium">{LEARNING_AREA_LABELS[plan.learningArea] || plan.learningArea}</p>
                  </div>
                )}
                {plan.duration && (
                  <div>
                    <p className="text-xs text-metadata mb-0.5">Duration</p>
                    <p className="text-sm font-medium">{plan.duration}</p>
                  </div>
                )}

                {pdfUrl && (
                  <a
                    href={pdfUrl}
                    download
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-white no-underline mt-2 transition-opacity hover:opacity-90 text-sm"
                    style={{ backgroundColor: 'hsl(var(--primary))' }}
                  >
                    <Download size={15} />
                    Download PDF
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="mt-12">
            <Link href="/lesson-plans" className="inline-flex items-center gap-2 text-sm font-medium no-underline" style={{ color: 'hsl(var(--foreground-muted))' }}>
              <ArrowLeft size={14} /> Back to lesson plans
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
