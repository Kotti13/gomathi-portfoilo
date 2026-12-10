import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Play, Clock } from 'lucide-react'
import { getMediaUrl } from '@/lib/utils'
import { heading } from '@/lib/headings'
import { getUILabels } from '@/lib/payload-api'

interface VideoSectionProps {
  videos: any[]
  headings?: any
}

export async function VideoSection({ videos, headings }: VideoSectionProps) {
  const ui = await getUILabels()
  if (!videos?.length) return null

  return (
    <section
      aria-labelledby="videos-heading"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      <div className="container-custom py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="section-chip mb-5 block w-fit">{heading(headings, 'homeVideos', 'badge')}</span>
            <h2
              id="videos-heading"
              className="text-section-heading"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              {heading(headings, 'homeVideos', 'title')}
            </h2>
          </div>
          <Link
            href="/videos"
            className="inline-flex items-center gap-2 text-sm font-semibold no-underline shrink-0 transition-opacity hover:opacity-70"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            {ui.buttons.allVideos} <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((video) => {
            const thumbnailUrl = getMediaUrl(video.thumbnail)
            return (
              <Link
                key={video.id}
                href={`/videos/${video.slug}`}
                className="card-base overflow-hidden block group no-underline"
                aria-label={`Watch video: ${video.title}`}
              >
                <div
                  className="relative h-44 overflow-hidden"
                  style={{ backgroundColor: 'hsl(var(--background-dark))' }}
                >
                  {thumbnailUrl ? (
                    <Image
                      src={thumbnailUrl}
                      alt={video.thumbnail?.alt || video.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full" />
                  )}

                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                      style={{ backgroundColor: 'rgba(255,255,255,0.92)' }}
                    >
                      <Play
                        size={16}
                        fill="currentColor"
                        style={{ color: 'hsl(var(--foreground))', marginLeft: '2px' }}
                      />
                    </div>
                  </div>

                  {video.duration && (
                    <div
                      className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded text-xs font-medium"
                      style={{ backgroundColor: 'rgba(0,0,0,0.65)', color: 'white' }}
                    >
                      <Clock size={10} strokeWidth={1.5} />
                      {video.duration}
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h3
                    className="text-base font-semibold mb-2 line-clamp-2"
                    style={{ color: 'hsl(var(--foreground))' }}
                  >
                    {video.title}
                  </h3>
                  {video.description && (
                    <p
                      className="text-sm leading-relaxed line-clamp-2"
                      style={{ color: 'hsl(var(--foreground-muted))' }}
                    >
                      {video.description}
                    </p>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
