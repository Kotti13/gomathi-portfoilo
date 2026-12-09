'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'
import { getYouTubeEmbedUrl, getVimeoEmbedUrl } from '@/lib/utils'

interface VideoPlayerProps {
  source: 'youtube' | 'vimeo' | 'upload'
  externalUrl?: string
  uploadedVideoUrl?: string
  thumbnailUrl?: string
  title: string
}

export function VideoPlayer({
  source,
  externalUrl,
  uploadedVideoUrl,
  thumbnailUrl,
  title,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  const embedUrl =
    source === 'youtube' && externalUrl
      ? getYouTubeEmbedUrl(externalUrl) + '?autoplay=1&rel=0'
      : source === 'vimeo' && externalUrl
      ? getVimeoEmbedUrl(externalUrl) + '?autoplay=1'
      : null

  if (source === 'upload' && uploadedVideoUrl) {
    return (
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{ aspectRatio: '16/9', backgroundColor: 'hsl(25 15% 10%)' }}
      >
        <video
          controls
          className="w-full h-full"
          poster={thumbnailUrl || undefined}
          preload="metadata"
          aria-label={title}
        >
          <source src={uploadedVideoUrl} type="video/mp4" />
          Your browser does not support video playback.
        </video>
      </div>
    )
  }

  if (!embedUrl) {
    return (
      <div
        className="rounded-2xl flex items-center justify-center"
        style={{
          aspectRatio: '16/9',
          backgroundColor: 'hsl(var(--background-secondary))',
          border: '2px dashed hsl(var(--border))',
        }}
      >
        <p className="text-sm" style={{ color: 'hsl(var(--foreground-muted))' }}>
          Video unavailable
        </p>
      </div>
    )
  }

  return (
    <div
      className="relative rounded-2xl overflow-hidden"
      style={{ aspectRatio: '16/9', backgroundColor: 'hsl(25 15% 10%)' }}
    >
      {!isPlaying ? (
        // Click-to-load poster
        <button
          onClick={() => setIsPlaying(true)}
          className="absolute inset-0 w-full h-full flex items-center justify-center group"
          aria-label={`Play video: ${title}`}
        >
          {thumbnailUrl && (
            <Image
              src={thumbnailUrl}
              alt={title}
              fill
              className="object-cover opacity-70"
              sizes="(max-width: 768px) 100vw, 896px"
            />
          )}
          <div
            className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
            style={{ backgroundColor: 'rgba(255,255,255,0.92)' }}
          >
            <Play
              size={28}
              fill="currentColor"
              style={{ color: 'hsl(var(--primary))', marginLeft: '3px' }}
            />
          </div>
        </button>
      ) : (
        <iframe
          src={embedUrl}
          title={title}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      )}
    </div>
  )
}
