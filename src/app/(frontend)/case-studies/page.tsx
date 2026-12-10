import { heading } from '@/lib/headings'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getCaseStudies, getPageHeadings } from '@/lib/payload-api'
import { getMediaUrl } from '@/lib/utils'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { ArrowRight, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Anonymised case studies demonstrating impact on individual learning journeys in early years and SEND settings.',
}

export default async function CaseStudiesPage() {
  const headings = await getPageHeadings()
  const result = await getCaseStudies({ limit: 12 })
  const { docs: caseStudies } = result

  return (
    <>
      <PageHeader
        eyebrow={heading(headings, 'pageCaseStudies', 'badge')}
        title={heading(headings, 'pageCaseStudies', 'title')}
        description={heading(headings, 'pageCaseStudies', 'description')}
      />

      <div className="container-custom py-12 lg:py-16">
        {/* Privacy notice */}
        <div
          className="flex items-start gap-3 p-4 rounded-xl mb-10"
          style={{
            backgroundColor: 'hsl(var(--background-muted))',
            border: '1px solid hsl(var(--border))',
          }}
        >
          <ShieldCheck
            size={16}
            strokeWidth={1.5}
            style={{ color: 'hsl(var(--foreground-muted))', marginTop: '2px', flexShrink: 0 }}
          />
          <p className="text-sm" style={{ color: 'hsl(var(--foreground-muted))' }}>
            All case studies are fully anonymised. No identifying information about children is
            included. These stories are shared to demonstrate professional practice and approach.
          </p>
        </div>

        {caseStudies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {caseStudies.map((cs: any) => {
              const imageUrl = getMediaUrl(cs.coverImage)
              return (
                <Link
                  key={cs.id}
                  href={`/case-studies/${cs.slug}`}
                  className="card-base overflow-hidden block group no-underline"
                >
                  {imageUrl && (
                    <div
                      className="relative h-48 overflow-hidden"
                      style={{ backgroundColor: 'hsl(var(--background-muted))' }}
                    >
                      <Image
                        src={imageUrl}
                        alt={cs.coverImage?.alt || cs.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 50vw"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h2
                      className="text-lg font-semibold mb-3"
                      style={{ color: 'hsl(var(--foreground))' }}
                    >
                      {cs.title}
                    </h2>
                    <div
                      className="flex items-center gap-1 text-sm font-medium"
                      style={{ color: 'hsl(var(--foreground-muted))' }}
                    >
                      Read case study
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        ) : (
          <EmptyState
            title="Case studies coming soon"
            description="Anonymised case studies will be published here."
          />
        )}
      </div>
    </>
  )
}
