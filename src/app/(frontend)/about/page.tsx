import { heading } from '@/lib/headings'
import type { Metadata } from 'next'
import Image from 'next/image'
import { getSiteSettings, getAboutPage, getPageHeadings } from '@/lib/payload-api'
import { RichText } from '@/components/ui/RichText'
import { PageHeader } from '@/components/ui/PageHeader'
import { getMediaUrl } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Gomathi Muthu — Early Years educator, SEND specialist, and passionate advocate for inclusive learning.',
}

export default async function AboutPage() {
  const headings = await getPageHeadings()
  const [settings, about] = await Promise.all([getSiteSettings(), getAboutPage()])
  const profileImageUrl = getMediaUrl(about?.profileImage || settings?.profileImage)

  return (
    <>
      <PageHeader
        eyebrow={heading(headings, 'pageAbout', 'badge')}
        title={about?.title || 'Educator, Advocate, Lifelong Learner.'}
        description={heading(headings, 'pageAbout', 'description')}
      />

      <section style={{ background: 'white', padding: '6rem 0' }}>
        <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Sidebar */}
            <div>
              <div className="sticky" style={{ top: '6rem' }}>
                <div style={{ aspectRatio: '3/4', background: '#f0f0f0', overflow: 'hidden', position: 'relative', marginBottom: '2rem' }}>
                  {profileImageUrl ? (
                    <Image src={profileImageUrl} alt={settings?.profileName || 'Gomathi Muthu'} fill className="object-cover" sizes="33vw" />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f6f6f6' }}>
                      <span style={{ fontSize: 48, color: '#9c9c9c' }}>GM</span>
                    </div>
                  )}
                </div>
                <div style={{ background: '#f6f6f6', padding: '1.5rem' }}>
                  <h3 style={{ fontSize: 12, textTransform: 'uppercase' as const, letterSpacing: '0.1em', color: '#9c9c9c', marginBottom: '1.5rem', fontWeight: 400 }}>Quick Facts</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <p style={{ fontSize: 12, textTransform: 'uppercase' as const, letterSpacing: '0.08em', color: '#9c9c9c', margin: '0 0 4px' }}>Name</p>
                      <p style={{ fontSize: 16, color: '#1d1d1d', margin: 0 }}>{settings?.profileName || 'Gomathi Muthu'}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: 12, textTransform: 'uppercase' as const, letterSpacing: '0.08em', color: '#9c9c9c', margin: '0 0 4px' }}>Specialisation</p>
                      <p style={{ fontSize: 16, color: '#1d1d1d', margin: 0 }}>{settings?.profileRole || 'Early Years & SEND'}</p>
                    </div>
                    {settings?.location && (
                      <div>
                        <p style={{ fontSize: 12, textTransform: 'uppercase' as const, letterSpacing: '0.08em', color: '#9c9c9c', margin: '0 0 4px' }}>Location</p>
                        <p style={{ fontSize: 16, color: '#1d1d1d', margin: 0 }}>{settings.location}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              {about?.introduction ? (
                <div>
                  <h2 style={{ fontSize: 32, fontWeight: 400, color: '#1d1d1d', marginBottom: '1.5rem' }}>Introduction</h2>
                  <div style={{ fontSize: 20, lineHeight: '1.65', color: '#3d3d3d' }}>
                    <RichText content={about.introduction} className="text-body-large" />
                  </div>
                </div>
              ) : (
                <div>
                  <h2 style={{ fontSize: 32, fontWeight: 400, color: '#1d1d1d', marginBottom: '1.5rem' }}>Introduction</h2>
                  <p style={{ fontSize: 20, lineHeight: '1.65', color: '#6c6c6c' }}>Add your introduction in the CMS under Pages → About.</p>
                </div>
              )}
              {about?.journeyText && (
                <div>
                  <h2 style={{ fontSize: 32, fontWeight: 400, color: '#1d1d1d', marginBottom: '1.5rem' }}>My Journey</h2>
                  <div className="prose-portfolio"><RichText content={about.journeyText} /></div>
                </div>
              )}
              {about?.currentFocus && (
                <div style={{ background: '#f6f6f6', padding: '2rem' }}>
                  <h2 style={{ fontSize: 24, fontWeight: 400, color: '#1d1d1d', marginBottom: '1rem' }}>Current Focus</h2>
                  <div className="prose-portfolio"><RichText content={about.currentFocus} /></div>
                </div>
              )}
              {about?.philosophy && (
                <div>
                  <h2 style={{ fontSize: 32, fontWeight: 400, color: '#1d1d1d', marginBottom: '1.5rem' }}>Professional Philosophy</h2>
                  <div className="prose-portfolio"><RichText content={about.philosophy} /></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
