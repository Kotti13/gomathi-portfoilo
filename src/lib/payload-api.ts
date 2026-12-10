/**
 * Payload Local API data access utilities.
 * All queries use the local API (no HTTP overhead).
 * Only use in Server Components / Route Handlers.
 */

import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { cache } from 'react'
import { resolveUI } from '@/lib/uiLabels'

async function getPayloadClient() {
  return getPayload({ config: configPromise })
}

// ── Site Settings ─────────────────────────────────────────────────────────

export async function getSiteSettings() {
  try {
    const payload = await getPayloadClient()
    const settings = await payload.findGlobal({ slug: 'site-settings' })
    return settings
  } catch {
    return null
  }
}

// ── Page Headings ─────────────────────────────────────────────────────────

export async function getPageHeadings() {
  try {
    const payload = await getPayloadClient()
    return await payload.findGlobal({ slug: 'page-headings' })
  } catch {
    return null
  }
}

// ── UI Labels ─────────────────────────────────────────────────────────────

export const getUILabels = cache(async () => {
  try {
    const payload = await getPayloadClient()
    return resolveUI(await payload.findGlobal({ slug: 'ui-labels' }))
  } catch {
    return resolveUI(null)
  }
})

// ── Home Page ─────────────────────────────────────────────────────────────

export async function getHomePage() {
  try {
    const payload = await getPayloadClient()
    return await payload.findGlobal({ slug: 'home-page' })
  } catch {
    return null
  }
}

// ── About Page ────────────────────────────────────────────────────────────

export async function getAboutPage() {
  try {
    const payload = await getPayloadClient()
    return await payload.findGlobal({ slug: 'about-page' })
  } catch {
    return null
  }
}

// ── Experience ────────────────────────────────────────────────────────────

export async function getExperience() {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'experience',
      sort: 'sortOrder',
      limit: 100,
    })
    return result.docs
  } catch {
    return []
  }
}

// ── Activities ────────────────────────────────────────────────────────────

export async function getActivities({
  featured,
  ageGroup,
  learningArea,
  limit = 12,
  page = 1,
}: {
  featured?: boolean
  ageGroup?: string
  learningArea?: string
  limit?: number
  page?: number
} = {}) {
  try {
    const payload = await getPayloadClient()
    const where: Record<string, any> = {}
    if (featured) where.featured = { equals: true }
    if (ageGroup) where.ageGroup = { equals: ageGroup }
    if (learningArea) where.learningArea = { equals: learningArea }

    const result = await payload.find({
      collection: 'activities',
      where,
      sort: 'sortOrder',
      limit,
      page,
    })
    return result
  } catch {
    return { docs: [] as any[], totalDocs: 0, totalPages: 0, page: 1 }
  }
}

export async function getActivityBySlug(slug: string) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'activities',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    return result.docs[0] || null
  } catch {
    return null
  }
}

// ── Lesson Plans ──────────────────────────────────────────────────────────

export async function getLessonPlans({
  featured,
  ageGroup,
  learningArea,
  limit = 12,
  page = 1,
}: {
  featured?: boolean
  ageGroup?: string
  learningArea?: string
  limit?: number
  page?: number
} = {}) {
  try {
    const payload = await getPayloadClient()
    const where: Record<string, any> = {}
    if (featured) where.featured = { equals: true }
    if (ageGroup) where.ageGroup = { equals: ageGroup }
    if (learningArea) where.learningArea = { equals: learningArea }

    const result = await payload.find({
      collection: 'lesson-plans',
      where,
      sort: 'sortOrder',
      limit,
      page,
    })
    return result
  } catch {
    return { docs: [] as any[], totalDocs: 0, totalPages: 0, page: 1 }
  }
}

export async function getLessonPlanBySlug(slug: string) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'lesson-plans',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    return result.docs[0] || null
  } catch {
    return null
  }
}

// ── Videos ────────────────────────────────────────────────────────────────

export async function getVideos({
  featured,
  limit = 12,
  page = 1,
}: { featured?: boolean; limit?: number; page?: number } = {}) {
  try {
    const payload = await getPayloadClient()
    const where: Record<string, any> = {}
    if (featured) where.featured = { equals: true }

    const result = await payload.find({
      collection: 'videos',
      where,
      sort: 'sortOrder',
      limit,
      page,
    })
    return result
  } catch {
    return { docs: [] as any[], totalDocs: 0, totalPages: 0, page: 1 }
  }
}

export async function getVideoBySlug(slug: string) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'videos',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    return result.docs[0] || null
  } catch {
    return null
  }
}

// ── Case Studies ──────────────────────────────────────────────────────────

export async function getCaseStudies({ limit = 12, page = 1 } = {}) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'case-studies',
      sort: '-createdAt',
      limit,
      page,
    })
    return result
  } catch {
    return { docs: [] as any[], totalDocs: 0, totalPages: 0, page: 1 }
  }
}

export async function getCaseStudyBySlug(slug: string) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'case-studies',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    return result.docs[0] || null
  } catch {
    return null
  }
}

// ── Qualifications ────────────────────────────────────────────────────────

export async function getQualifications() {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'qualifications',
      sort: 'sortOrder',
      limit: 100,
    })
    return result.docs
  } catch {
    return []
  }
}

// ── CPD ───────────────────────────────────────────────────────────────────

export async function getCPD({ status }: { status?: 'planned' | 'completed' } = {}) {
  try {
    const payload = await getPayloadClient()
    const where: Record<string, any> = {}
    if (status) where.status = { equals: status }

    const result = await payload.find({
      collection: 'cpd',
      where,
      sort: 'sortOrder',
      limit: 100,
    })
    return result.docs
  } catch {
    return []
  }
}

// ── Downloads ─────────────────────────────────────────────────────────────

export async function getDownloads({ category }: { category?: string } = {}) {
  try {
    const payload = await getPayloadClient()
    const where: Record<string, any> = {}
    if (category) where.category = { equals: category }

    const result = await payload.find({
      collection: 'downloads',
      where,
      sort: '-createdAt',
      limit: 100,
    })
    return result.docs
  } catch {
    return []
  }
}

/** Get the URL for a media item stored in R2 — safe to call anywhere */
export function getMediaUrl(mediaItem: any): string {
  if (!mediaItem) return ''
  if (typeof mediaItem === 'string') return mediaItem
  return mediaItem.url || ''
}
