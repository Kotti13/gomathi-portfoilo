import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Play, Clock } from 'lucide-react'
import { getMediaUrl } from '@/lib/utils'

interface VideoCardProps {
  video: any
}

export function VideoCard({ video }: VideoCardProps) {
  const thumbnailUrl = getMediaUrl(video.thumbnail)

  return (
    <Link
      href={`/videos/${video.slug}`}
      className="card-base overflow-hidden block group no-underline"
      aria-label={`Watch: ${video.title}`}
    >
      <div
        className="relative h-44 overflow-hidden"
        style={{ backgroundColor: 'hsl(25 15% 15%)' }}
      >
        {thumbnailUrl && (
          <Image
            src={thumbnailUrl}
            alt={video.thumbnail?.alt || video.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
            style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
          >
            <Play size={20} fill="currentColor" style={{ color: 'hsl(var(--primary))', marginLeft: '2px' }} />
          </div>
        </div>
        {video.duration && (
          <div
            className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded text-xs font-medium"
            style={{ backgroundColor: 'rgba(0,0,0,0.7)', color: 'white' }}
          >
            <Clock size={10} />{video.duration}
          </div>
        )}
      </div>
      <div className="p-5">
        <h2
          className="text-base font-semibold mb-2 line-clamp-2 group-hover:text-[hsl(var(--primary))] transition-colors"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {video.title}
        </h2>
        {video.description && (
          <p className="text-sm leading-relaxed line-clamp-2" style={{ color: 'hsl(var(--foreground-muted))' }}>
            {video.description}
          </p>
        )}
      </div>
    </Link>
  )
}
