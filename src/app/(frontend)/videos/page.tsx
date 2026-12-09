import type { Metadata } from 'next'
import { getVideos } from '@/lib/payload-api'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { VideoCard } from '@/components/videos/VideoCard'
import { Pagination } from '@/components/ui/Pagination'

export const metadata: Metadata = {
  title: 'Video Portfolio',
  description: 'Watch videos demonstrating early years practice, activity delivery, and reflective teaching.',
}

interface VideosPageProps {
  searchParams: Promise<{ page?: string }>
}

export default async function VideosPage({ searchParams }: VideosPageProps) {
  const { page: pageParam } = await searchParams
  const page = parseInt(pageParam || '1', 10)

  const result = await getVideos({ page, limit: 9 })
  const { docs: videos, totalDocs, totalPages } = result

  return (
    <>
      <PageHeader
        eyebrow="Practice in Action"
        title="Video Portfolio"
        description={`${totalDocs} ${totalDocs === 1 ? 'video' : 'videos'} showcasing early years practice, lesson delivery, and reflective teaching.`}
      />

      <div className="container-custom py-12 lg:py-16">
        {videos.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {videos.map((video: any) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
            {totalPages > 1 && (
              <Pagination currentPage={page} totalPages={totalPages} baseUrl="/videos" />
            )}
          </>
        ) : (
          <EmptyState
            title="No videos yet"
            description="Video portfolio content will appear here soon."
          />
        )}
      </div>
    </>
  )
}
