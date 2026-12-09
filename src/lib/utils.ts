import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Convert a string to a URL-safe slug */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Format a year range for display */
export function formatYearRange(startYear: string, endYear?: string, isCurrent?: boolean): string {
  if (isCurrent) return `${startYear} — Present`
  if (endYear) return `${startYear} — ${endYear}`
  return startYear
}

/** Get the YouTube embed URL from a regular URL */
export function getYouTubeEmbedUrl(url: string): string {
  const patterns = [
    /youtube\.com\/watch\?v=([^&]+)/,
    /youtu\.be\/([^?]+)/,
    /youtube\.com\/embed\/([^?]+)/,
  ]
  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return `https://www.youtube.com/embed/${match[1]}`
  }
  return url
}

/** Get the Vimeo embed URL from a regular URL */
export function getVimeoEmbedUrl(url: string): string {
  const match = url.match(/vimeo\.com\/(\d+)/)
  if (match) return `https://player.vimeo.com/video/${match[1]}`
  return url
}

/** Format a date for display */
export function formatDate(date: string | Date): string {
  if (!date) return ''
  const d = new Date(date)
  return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
}

/** Get learning area display label */
export const LEARNING_AREA_LABELS: Record<string, string> = {
  communication: 'Communication & Language',
  mathematics: 'Mathematics',
  'physical-development': 'Physical Development',
  creative: 'Creative Arts',
  'understanding-world': 'Understanding the World',
  psed: 'PSED',
  literacy: 'Literacy',
  send: 'SEND Support',
}

/** Get age group display label */
export const AGE_GROUP_LABELS: Record<string, string> = {
  'under-2': 'Under 2s',
  '2-3': '2–3 Years',
  '3-4': '3–4 Years',
  '4-5': '4–5 Years',
  '5-7': '5–7 Years',
  mixed: 'Mixed Ages',
}

/** Get the public URL for a Payload media item (safe on client + server) */
export function getMediaUrl(mediaItem: any): string {
  if (!mediaItem) return ''
  if (typeof mediaItem === 'string') return mediaItem
  return mediaItem.url || ''
}
