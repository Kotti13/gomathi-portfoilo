import type { Metadata } from 'next'
import Image from 'next/image'
import { getQualifications } from '@/lib/payload-api'
import { getMediaUrl } from '@/lib/utils'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { GraduationCap, Eye } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Qualifications',
  description: 'Educational qualifications and certifications in Early Years Education and SEND.',
}

export default async function QualificationsPage() {
  const qualifications = await getQualifications()

  return (
    <>
      <PageHeader
        eyebrow="Education"
        title="Qualifications"
        description="Formal qualifications, certifications, and professional credentials."
      />

      <div className="container-custom py-12 lg:py-16">
        {qualifications.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {qualifications.map((q: any) => {
              const thumbUrl = getMediaUrl(q.certificateThumbnail)
              const certUrl = getMediaUrl(q.certificate)
              return (
                <div key={q.id} className="card-base overflow-hidden">
                  {thumbUrl ? (
                    <div
                      className="relative h-40 overflow-hidden"
                      style={{ backgroundColor: 'hsl(var(--background-muted))' }}
                    >
                      <Image
                        src={thumbUrl}
                        alt={`${q.qualification} certificate preview`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div
                      className="h-40 flex items-center justify-center"
                      style={{ backgroundColor: 'hsl(var(--background-muted))' }}
                    >
                      <GraduationCap
                        size={28}
                        strokeWidth={1.5}
                        style={{ color: 'hsl(var(--foreground-subtle))' }}
                      />
                    </div>
                  )}

                  <div className="p-5">
                    <h2
                      className="text-base font-semibold mb-1"
                      style={{ color: 'hsl(var(--foreground))' }}
                    >
                      {q.qualification}
                    </h2>
                    <p
                      className="text-sm font-medium mb-1"
                      style={{ color: 'hsl(var(--foreground-muted))' }}
                    >
                      {q.institution}
                    </p>
                    {q.completionYear && (
                      <p className="text-xs mb-3" style={{ color: 'hsl(var(--foreground-subtle))' }}>
                        {q.completionYear}
                      </p>
                    )}
                    {q.description && (
                      <p
                        className="text-xs leading-relaxed mb-4"
                        style={{ color: 'hsl(var(--foreground-muted))' }}
                      >
                        {q.description}
                      </p>
                    )}
                    {certUrl && (
                      <a
                        href={certUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold no-underline px-3 py-2 rounded-full transition-opacity hover:opacity-80 border"
                        style={{
                          borderColor: 'hsl(var(--border))',
                          color: 'hsl(var(--foreground))',
                        }}
                      >
                        <Eye size={12} strokeWidth={1.5} />
                        View Certificate
                      </a>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <EmptyState
            title="Qualifications coming soon"
            description="Qualification details will be added here."
          />
        )}
      </div>
    </>
  )
}
