import type { MetadataRoute } from 'next'
import { getActivities, getLessonPlans, getVideos, getCaseStudies } from '@/lib/payload-api'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [activitiesRes, lessonPlansRes, videosRes, caseStudiesRes] = await Promise.all([
    getActivities({ limit: 100 }),
    getLessonPlans({ limit: 100 }),
    getVideos({ limit: 100 }),
    getCaseStudies({ limit: 100 }),
  ])

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/experience`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/activities`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/lesson-plans`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/videos`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl}/case-studies`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/qualifications`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/cpd`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${siteUrl}/downloads`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
  ]

  const activityRoutes: MetadataRoute.Sitemap = activitiesRes.docs.map((a: any) => ({
    url: `${siteUrl}/activities/${a.slug}`,
    lastModified: new Date(a.updatedAt || new Date()),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const lessonPlanRoutes: MetadataRoute.Sitemap = lessonPlansRes.docs.map((p: any) => ({
    url: `${siteUrl}/lesson-plans/${p.slug}`,
    lastModified: new Date(p.updatedAt || new Date()),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const videoRoutes: MetadataRoute.Sitemap = videosRes.docs.map((v: any) => ({
    url: `${siteUrl}/videos/${v.slug}`,
    lastModified: new Date(v.updatedAt || new Date()),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  const caseStudyRoutes: MetadataRoute.Sitemap = caseStudiesRes.docs.map((c: any) => ({
    url: `${siteUrl}/case-studies/${c.slug}`,
    lastModified: new Date(c.updatedAt || new Date()),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...staticRoutes, ...activityRoutes, ...lessonPlanRoutes, ...videoRoutes, ...caseStudyRoutes]
}
