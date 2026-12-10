import { heading } from '@/lib/headings'
import type { Metadata } from 'next'
import { getDownloads, getPageHeadings } from '@/lib/payload-api'
import { getMediaUrl } from '@/lib/utils'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { Download, FileText, Eye } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Downloads',
  description: 'Download CV, lesson plans, activities, certificates, and portfolio documents.',
}

const CATEGORY_LABELS: Record<string, string> = {
  cv: 'CV / Résumé',
  'lesson-plans': 'Lesson Plans',
  activities: 'Activities',
  certificates: 'Certificates',
  portfolio: 'Portfolio Documents',
  other: 'Other',
}

const CATEGORY_ORDER = ['cv', 'portfolio', 'lesson-plans', 'activities', 'certificates', 'other']

export default async function DownloadsPage() {
  const headings = await getPageHeadings()
  const all = await getDownloads()

  const grouped: Record<string, any[]> = {}
  all.forEach((doc: any) => {
    const cat = doc.category || 'other'
    if (!grouped[cat]) grouped[cat] = []
    grouped[cat].push(doc)
  })

  const orderedCategories = CATEGORY_ORDER.filter((c) => grouped[c]?.length)

  return (
    <>
      <PageHeader
        eyebrow={heading(headings, 'pageDownloads', 'badge')}
        title={heading(headings, 'pageDownloads', 'title')}
        description={heading(headings, 'pageDownloads', 'description')}
      />

      <div className="container-custom py-12 lg:py-16">
        {all.length > 0 ? (
          <div className="flex flex-col gap-14">
            {orderedCategories.map((cat) => (
              <section key={cat} aria-labelledby={`cat-${cat}`}>
                {/* Category heading */}
                <div
                  className="flex items-center gap-3 mb-6 pb-4"
                  style={{ borderBottom: '1px solid hsl(var(--border))' }}
                >
                  <span className="section-chip">{CATEGORY_LABELS[cat] || cat}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {grouped[cat].map((doc: any) => {
                    const fileUrl = getMediaUrl(doc.file)
                    return (
                      <div key={doc.id} className="service-card flex-col gap-4">
                        <div className="flex items-start gap-3 w-full">
                          <div className="icon-box shrink-0">
                            <FileText size={18} strokeWidth={1.5} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3
                              className="text-sm font-semibold mb-1 line-clamp-2"
                              style={{ color: 'hsl(var(--foreground))' }}
                            >
                              {doc.title}
                            </h3>
                            {doc.description && (
                              <p
                                className="text-xs leading-relaxed line-clamp-2"
                                style={{ color: 'hsl(var(--foreground-muted))' }}
                              >
                                {doc.description}
                              </p>
                            )}
                          </div>
                        </div>

                        {fileUrl && (
                          <div className="flex gap-2 w-full">
                            <a
                              href={fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 text-xs font-semibold no-underline px-3 py-2 rounded-full flex-1 justify-center border transition-opacity hover:opacity-80"
                              style={{
                                borderColor: 'hsl(var(--border))',
                                color: 'hsl(var(--foreground))',
                              }}
                            >
                              <Eye size={12} strokeWidth={1.5} />
                              View
                            </a>
                            <a
                              href={fileUrl}
                              download
                              className="flex items-center gap-1.5 text-xs font-semibold no-underline px-3 py-2 rounded-full flex-1 justify-center transition-opacity hover:opacity-80"
                              style={{
                                backgroundColor: 'hsl(var(--foreground))',
                                color: 'hsl(var(--background))',
                              }}
                            >
                              <Download size={12} strokeWidth={1.5} />
                              Download
                            </a>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Downloads coming soon"
            description="Documents will be available here soon."
          />
        )}
      </div>
    </>
  )
}
