import { heading } from '@/lib/headings'
import type { Metadata } from 'next'
import { getCPD, getPageHeadings } from '@/lib/payload-api'
import { getMediaUrl } from '@/lib/utils'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { CheckCircle2, Clock, Eye } from 'lucide-react'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Continuous Professional Development',
  description:
    'Ongoing professional development courses, certifications, and learning in Early Years and SEND education.',
}

export default async function CPDPage() {
  const headings = await getPageHeadings()
  const [completed, planned] = await Promise.all([
    getCPD({ status: 'completed' }),
    getCPD({ status: 'planned' }),
  ])

  return (
    <>
      <PageHeader
        eyebrow={heading(headings, 'pageCpd', 'badge')}
        title={heading(headings, 'pageCpd', 'title')}
        description={heading(headings, 'pageCpd', 'description')}
      />

      <div className="container-custom py-12 lg:py-16">
        {completed.length > 0 && (
          <section className="mb-16" aria-labelledby="completed-heading">
            <div className="flex items-center gap-3 mb-8">
              <div className="icon-box">
                <CheckCircle2 size={18} strokeWidth={1.5} />
              </div>
              <h2
                id="completed-heading"
                className="text-xl font-semibold"
                style={{ color: 'hsl(var(--foreground))' }}
              >
                Completed
              </h2>
            </div>

            <div className="flex flex-col gap-3 max-w-2xl">
              {completed.map((item: any) => {
                const certUrl = getMediaUrl(item.certificate)
                return (
                  <div
                    key={item.id}
                    className="service-card"
                  >
                    <div className="icon-box shrink-0">
                      <CheckCircle2 size={16} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <h3
                        className="text-sm font-semibold mb-0.5"
                        style={{ color: 'hsl(var(--foreground))' }}
                      >
                        {item.courseName}
                      </h3>
                      {item.provider && (
                        <p className="text-xs font-medium mb-1" style={{ color: 'hsl(var(--foreground-muted))' }}>
                          {item.provider}
                        </p>
                      )}
                      {item.completionDate && (
                        <p className="text-xs mb-2" style={{ color: 'hsl(var(--foreground-subtle))' }}>
                          Completed: {formatDate(item.completionDate)}
                        </p>
                      )}
                      {item.description && (
                        <p className="text-xs leading-relaxed mb-3" style={{ color: 'hsl(var(--foreground-muted))' }}>
                          {item.description}
                        </p>
                      )}
                      {certUrl && (
                        <a
                          href={certUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold no-underline px-3 py-1.5 rounded-full border transition-opacity hover:opacity-80"
                          style={{
                            borderColor: 'hsl(var(--border))',
                            color: 'hsl(var(--foreground))',
                          }}
                        >
                          <Eye size={11} strokeWidth={1.5} />
                          View Certificate
                        </a>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {planned.length > 0 && (
          <section aria-labelledby="planned-heading">
            <div className="flex items-center gap-3 mb-8">
              <div className="icon-box">
                <Clock size={18} strokeWidth={1.5} />
              </div>
              <h2
                id="planned-heading"
                className="text-xl font-semibold"
                style={{ color: 'hsl(var(--foreground))' }}
              >
                Planned
              </h2>
            </div>

            <div className="flex flex-col gap-3 max-w-2xl">
              {planned.map((item: any) => (
                <div
                  key={item.id}
                  className="rounded-xl p-5 border"
                  style={{
                    borderColor: 'hsl(var(--border))',
                    borderStyle: 'dashed',
                    backgroundColor: 'hsl(var(--background))',
                  }}
                >
                  <h3
                    className="text-sm font-semibold mb-1"
                    style={{ color: 'hsl(var(--foreground))' }}
                  >
                    {item.courseName}
                  </h3>
                  {item.provider && (
                    <p className="text-xs font-medium" style={{ color: 'hsl(var(--foreground-muted))' }}>
                      {item.provider}
                    </p>
                  )}
                  {item.description && (
                    <p
                      className="text-xs mt-2 leading-relaxed"
                      style={{ color: 'hsl(var(--foreground-muted))' }}
                    >
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {completed.length === 0 && planned.length === 0 && (
          <EmptyState
            title="CPD entries coming soon"
            description="Professional development records will appear here."
          />
        )}
      </div>
    </>
  )
}
