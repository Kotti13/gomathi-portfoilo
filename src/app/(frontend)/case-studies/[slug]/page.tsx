// @ts-nocheck
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getCaseStudyBySlug} from '@/lib/payload-api'
import { getMediaUrl } from '@/lib/utils'
import { RichText } from '@/components/ui/RichText'
import { PageBreadcrumb } from '@/components/ui/PageBreadcrumb'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params
  const cs = await getCaseStudyBySlug(slug)
  if (!cs) return { title: 'Case Study Not Found' }
  return { title: cs.title }
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params
  const cs = await getCaseStudyBySlug(slug)
  if (!cs) notFound()

  const coverImageUrl = getMediaUrl(cs.coverImage)

  const sections = [
    { key: 'context', label: 'Context' },
    { key: 'challenge', label: 'Challenge' },
    { key: 'approach', label: 'Approach' },
    { key: 'adaptation', label: 'Adaptation' },
    { key: 'outcome', label: 'Outcome' },
    { key: 'reflection', label: 'Reflection' },
  ]

  return (
    <>
      <div className="pt-24 pb-0">
        <div className="container-custom">
          <PageBreadcrumb items={[{ label: 'Case Studies', href: '/case-studies' }, { label: cs.title }]} />
        </div>
      </div>

      <div className="section-gap">
        <div className="container-custom max-w-3xl">
          {coverImageUrl && (
            <div
              className="relative rounded-2xl overflow-hidden mb-8"
              style={{ aspectRatio: '16/6', border: '1px solid hsl(var(--border))' }}
            >
              <Image
                src={coverImageUrl}
                alt={cs.coverImage?.alt || cs.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 768px"
                priority
              />
            </div>
          )}

          <div
            className="flex items-center gap-2 p-3 rounded-lg mb-6 text-sm"
            style={{ backgroundColor: 'hsl(var(--primary-muted))', color: 'hsl(var(--primary))' }}
          >
            <ShieldCheck size={15} />
            This case study is fully anonymised. No identifying information about the child is included.
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold mb-10" style={{ fontFamily: 'var(--font-display)' }}>
            {cs.title}
          </h1>

          <div className="flex flex-col gap-10">
            {sections.map(({ key, label }) =>
              cs[key] ? (
                <div
                  key={key}
                  className="pb-10"
                  style={{ borderBottom: '1px solid hsl(var(--border))' }}
                >
                  <h2
                    className="text-xl font-semibold mb-4"
                    style={{ fontFamily: 'var(--font-display)', color: 'hsl(var(--primary))' }}
                  >
                    {label}
                  </h2>
                  <div className="prose-portfolio">
                    <RichText content={cs[key]} />
                  </div>
                </div>
              ) : null,
            )}
          </div>

          <div className="mt-10">
            <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm font-medium no-underline" style={{ color: 'hsl(var(--foreground-muted))' }}>
              <ArrowLeft size={14} /> Back to case studies
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
