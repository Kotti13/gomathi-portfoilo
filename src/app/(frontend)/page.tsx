// @ts-nocheck
import type { Metadata } from 'next'
import { getSiteSettings, getHomePage, getExperience, getActivities, getLessonPlans, getVideos, getQualifications, getCPD, getPageHeadings } from '@/lib/payload-api'
import { HeroSection } from '@/components/hero/HeroSection'
import { StatisticsSection } from '@/components/sections/StatisticsSection'
import { IntroSection } from '@/components/sections/IntroSection'
import { ExperiencePreview } from '@/components/sections/ExperiencePreview'
import { SpecialismSection } from '@/components/sections/SpecialismSection'
import { FeaturedActivities } from '@/components/activities/FeaturedActivities'
import { FeaturedLessonPlans } from '@/components/lesson-plans/FeaturedLessonPlans'
import { VideoSection } from '@/components/videos/VideoSection'
import { QualificationsPreview } from '@/components/sections/QualificationsPreview'
import { CPDPreview } from '@/components/sections/CPDPreview'
import { ValuesSection } from '@/components/sections/ValuesSection'
import { InternationalSection } from '@/components/sections/InternationalSection'
import { DownloadCTASection } from '@/components/sections/DownloadCTASection'
import { ContactSection } from '@/components/sections/ContactSection'
import { PersonSchema } from '@/components/seo/PersonSchema'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const cvFile = settings?.cvFile as any

  return {
    title: `${settings?.profileName || 'Gomathi Muthu'} — ${settings?.profileRole || 'Early Years & SEND Specialist'}`,
    description: settings?.siteDescription,
    alternates: { canonical: siteUrl },
    openGraph: {
      title: `${settings?.profileName || 'Gomathi Muthu'}`,
      description: settings?.siteDescription,
      url: siteUrl,
      images: settings?.socialImage ? [{ url: (settings.socialImage as any).url }] : [],
    },
  }
}

export default async function HomePage() {
  const [headings, settings, homePage, experience, activitiesRes, lessonPlansRes, videosRes, qualifications, cpd] =
    await Promise.all([
      getPageHeadings(),
      getSiteSettings(),
      getHomePage(),
      getExperience(),
      getActivities({ featured: true, limit: 3 }),
      getLessonPlans({ featured: true, limit: 3 }),
      getVideos({ featured: true, limit: 3 }),
      getQualifications(),
      getCPD({ status: 'completed' }),
    ])

  const featuredActivities = activitiesRes.docs || []
  const featuredLessonPlans = lessonPlansRes.docs || []
  const featuredVideos = videosRes.docs || []

  return (
    <>
      <PersonSchema settings={settings} />

      <HeroSection homePage={homePage} settings={settings} />

      <StatisticsSection statistics={homePage?.statistics || []} />

      <IntroSection homePage={homePage} />

      <ExperiencePreview experience={experience.slice(0, 4)} headings={headings} />

      <SpecialismSection homePage={homePage} />

      {featuredActivities.length > 0 && (
        <FeaturedActivities activities={featuredActivities} headings={headings} />
      )}

      {featuredLessonPlans.length > 0 && (
        <FeaturedLessonPlans lessonPlans={featuredLessonPlans} headings={headings} />
      )}

      {featuredVideos.length > 0 && (
        <VideoSection videos={featuredVideos} headings={headings} />
      )}

      {qualifications.length > 0 && (
        <QualificationsPreview qualifications={qualifications.slice(0, 4)} headings={headings} />
      )}

      {cpd.length > 0 && (
        <CPDPreview cpd={cpd.slice(0, 4)} headings={headings} />
      )}

      <ValuesSection homePage={homePage} headings={headings} />

      <InternationalSection settings={settings} headings={headings} />

      <DownloadCTASection homePage={homePage} settings={settings} headings={headings} />

      <ContactSection settings={settings} />
    </>
  )
}
