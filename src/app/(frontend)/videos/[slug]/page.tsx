import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getVideoBySlug} from '@/lib/payload-api'
import { getMediaUrl } from '@/lib/utils'
import { RichText } from '@/components/ui/RichText'
import { PageBreadcrumb } from '@/components/ui/PageBreadcrumb'
import { VideoPlayer } from '@/components/videos/VideoPlayer'
import { ArrowLeft } from 'lucide-react'

interface VideoPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: VideoPageProps): Promise<Metadata> {
  const { slug } = await params
  const video = await getVideoBySlug(slug)
  if (!video) return { title: 'Video Not Found' }
  return { title: video.title, description: video.description }
}

export default async function VideoDetailPage({ params }: VideoPageProps) {
  const { slug } = await params
  const video = await getVideoBySlug(slug)
  if (!video) notFound()

  const thumbnailUrl = getMediaUrl(video.thumbnail)
  const uploadedVideoUrl = getMediaUrl(video.uploadedVideo)

  return (
    <>
      <div className="pt-24 pb-0">
        <div className="container-custom">
          <PageBreadcrumb items={[{ label: 'Videos', href: '/videos' }, { label: video.title }]} />
        </div>
      </div>

      <div className="section-gap">
        <div className="container-custom max-w-4xl">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {video.title}
          </h1>

          {video.description && (
            <p className="text-lg leading-relaxed mb-8" style={{ color: 'hsl(var(--foreground-muted))' }}>
              {video.description}
            </p>
          )}

          {/* Video player */}
          <div className="mb-10">
            <VideoPlayer
              source={video.videoSource}
              externalUrl={video.externalUrl}
              uploadedVideoUrl={uploadedVideoUrl}
              thumbnailUrl={thumbnailUrl}
              title={video.title}
            />
          </div>

          <div className="flex flex-col gap-8">
            {video.objective && (
              <div>
                <h2 className="text-xl font-semibold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  Learning Objective
                </h2>
                <p style={{ color: 'hsl(var(--foreground-muted))' }}>{video.objective}</p>
              </div>
            )}
            {video.whatIWouldObserve && (
              <div>
                <h2 className="text-xl font-semibold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  What I Would Observe
                </h2>
                <div className="prose-portfolio"><RichText content={video.whatIWouldObserve} /></div>
              </div>
            )}
            {video.adaptation && (
              <div>
                <h2 className="text-xl font-semibold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  SEND & Inclusive Adaptation
                </h2>
                <div className="prose-portfolio"><RichText content={video.adaptation} /></div>
              </div>
            )}
            {video.reflection && (
              <div>
                <h2 className="text-xl font-semibold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  Reflection
                </h2>
                <div className="prose-portfolio"><RichText content={video.reflection} /></div>
              </div>
            )}
          </div>

          <div className="mt-10">
            <Link href="/videos" className="inline-flex items-center gap-2 text-sm font-medium no-underline" style={{ color: 'hsl(var(--foreground-muted))' }}>
              <ArrowLeft size={14} /> Back to videos
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
