import type { Metadata } from 'next'
import Image from 'next/image'
import { getSiteSettings, getAboutPage } from '@/lib/payload-api'
import { RichText } from '@/components/ui/RichText'
import { PageHeader } from '@/components/ui/PageHeader'
import { getMediaUrl } from '@/lib/utils'
import { Heart, BookOpen, Users, Lightbulb, Shield, Star } from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  Heart, BookOpen, Users, Lightbulb, Shield, Star,
}

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Gomathi Muthu — Early Years educator, SEND specialist, and passionate advocate for inclusive learning.',
}

export default async function AboutPage() {
  const [settings, about] = await Promise.all([getSiteSettings(), getAboutPage()])
  const profileImageUrl = getMediaUrl(about?.profileImage || settings?.profileImage)

  return (
    <>
      <PageHeader
        eyebrow="About Me"
        title={about?.title || 'About Me'}
        description="Educator, advocate, and lifelong learner dedicated to inclusive, child-centred practice."
      />

      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              {/* Profile image */}
              <div
                className="rounded-2xl overflow-hidden mb-6"
                style={{
                  border: '1px solid hsl(var(--border))',
                  aspectRatio: '3/4',
                  backgroundColor: 'hsl(var(--background-muted))',
                  position: 'relative',
                }}
              >
                {profileImageUrl ? (
                  <Image
                    src={profileImageUrl}
                    alt={`${settings?.profileName || 'Gomathi Muthu'} — profile photo`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-6">
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-white mx-auto mb-3"
                        style={{ backgroundColor: 'hsl(var(--foreground))' }}
                      >
                        GM
                      </div>
                      <p className="text-xs" style={{ color: 'hsl(var(--foreground-subtle))' }}>
                        Add photo in CMS
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick facts */}
              <div
                className="rounded-xl p-5 border"
                style={{
                  backgroundColor: 'hsl(var(--background-card))',
                  borderColor: 'hsl(var(--border))',
                }}
              >
                <h3 className="text-xs font-semibold uppercase tracking-widest mb-5"
                  style={{ color: 'hsl(var(--foreground-subtle))' }}>
                  Quick Facts
                </h3>
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="text-metadata mb-1">Name</p>
                    <p className="text-sm font-medium">{settings?.profileName || 'Gomathi Muthu'}</p>
                  </div>
                  <div>
                    <p className="text-metadata mb-1">Specialisation</p>
                    <p className="text-sm font-medium">{settings?.profileRole || 'Early Years & SEND'}</p>
                  </div>
                  {settings?.location && (
                    <div>
                      <p className="text-metadata mb-1">Location</p>
                      <p className="text-sm font-medium">{settings.location}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 flex flex-col gap-12">
            {about?.introduction ? (
              <section>
                <h2 className="text-xl font-semibold mb-5" style={{ color: 'hsl(var(--foreground))' }}>
                  Introduction
                </h2>
                <div className="prose-portfolio">
                  <RichText content={about.introduction} className="text-body-large" />
                </div>
              </section>
            ) : (
              <section>
                <h2 className="text-xl font-semibold mb-5" style={{ color: 'hsl(var(--foreground))' }}>
                  Introduction
                </h2>
                <p className="text-body-large" style={{ color: 'hsl(var(--foreground-muted))' }}>
                  Add your introduction in the CMS under <strong>Pages → About</strong>.
                </p>
              </section>
            )}

            {about?.journeyText && (
              <section>
                <h2 className="text-xl font-semibold mb-5" style={{ color: 'hsl(var(--foreground))' }}>
                  My Journey
                </h2>
                <div className="prose-portfolio">
                  <RichText content={about.journeyText} />
                </div>
              </section>
            )}

            {about?.currentFocus && (
              <section
                className="rounded-xl p-6"
                style={{
                  backgroundColor: 'hsl(var(--background-muted))',
                  border: '1px solid hsl(var(--border))',
                }}
              >
                <h2 className="text-base font-semibold mb-4" style={{ color: 'hsl(var(--foreground))' }}>
                  Current Focus
                </h2>
                <div className="prose-portfolio">
                  <RichText content={about.currentFocus} />
                </div>
              </section>
            )}

            {about?.philosophy && (
              <section>
                <h2 className="text-xl font-semibold mb-5" style={{ color: 'hsl(var(--foreground))' }}>
                  Professional Philosophy
                </h2>
                <div className="prose-portfolio">
                  <RichText content={about.philosophy} />
                </div>
              </section>
            )}

            {about?.approachText && (
              <section>
                <h2 className="text-xl font-semibold mb-5" style={{ color: 'hsl(var(--foreground))' }}>
                  {about.approachTitle || 'My Approach to Learning'}
                </h2>
                <div className="prose-portfolio">
                  <RichText content={about.approachText} />
                </div>
              </section>
            )}

            {about?.keyStrengths?.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold mb-6" style={{ color: 'hsl(var(--foreground))' }}>
                  Key Strengths
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {about.keyStrengths.map((item: any, i: number) => {
                    const Icon = item.icon ? iconMap[item.icon] : Heart
                    return (
                      <div
                        key={i}
                        className="rounded-xl p-5 flex gap-4 border"
                        style={{
                          backgroundColor: 'hsl(var(--background-card))',
                          borderColor: 'hsl(var(--border))',
                        }}
                      >
                        <div className="icon-box shrink-0 mt-0.5">
                          <Icon size={18} strokeWidth={1.5} />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold mb-1">{item.strength}</h3>
                          {item.description && (
                            <p className="text-xs leading-relaxed" style={{ color: 'hsl(var(--foreground-muted))' }}>
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
