import { heading } from '@/lib/headings'
import type { Metadata } from 'next'
import { getSiteSettings, getPageHeadings } from '@/lib/payload-api'
import { PageHeader } from '@/components/ui/PageHeader'
import { ContactForm } from '@/components/forms/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Gomathi Muthu for teaching, consultancy, or collaboration opportunities.',
}

export default async function ContactPage() {
  const headings = await getPageHeadings()
  const settings = await getSiteSettings()

  const contactItems = [
    settings?.email    && { label: 'Email',    value: settings.email,    href: `mailto:${settings.email}` },
    settings?.phone    && { label: 'Phone',    value: settings.phone,    href: `tel:${settings.phone}` },
    settings?.linkedin && { label: 'LinkedIn', value: 'Connect on LinkedIn', href: settings.linkedin, external: true },
    settings?.location && { label: 'Location', value: settings.location, href: null },
  ].filter(Boolean) as any[]

  return (
    <>
      <PageHeader eyebrow={heading(headings, 'pageContact', 'badge')} title={heading(headings, 'pageContact', 'title')} description={heading(headings, 'pageContact', 'description')} />

      <section style={{ background: 'white', padding: '6rem 0' }}>
        <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 max-w-4xl">
            <div>
              <h2 style={{ fontSize: 32, fontWeight: 400, color: '#1d1d1d', marginBottom: '2.5rem' }}>Ways to Connect</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                {contactItems.map((item: any, i: number) => (
                  item.href ? (
                    <a key={i} href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1.25rem', background: '#f6f6f6', borderBottom: '1px solid #d1d5dc' }}
                      className="hover:opacity-70 transition-opacity"
                    >
                      <div>
                        <p style={{ fontSize: 12, textTransform: 'uppercase' as const, letterSpacing: '0.08em', color: '#9c9c9c', margin: '0 0 4px' }}>{item.label}</p>
                        <p style={{ fontSize: 16, color: '#1d1d1d', margin: 0 }}>{item.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1.25rem', background: '#f6f6f6', borderBottom: '1px solid #d1d5dc' }}>
                      <div>
                        <p style={{ fontSize: 12, textTransform: 'uppercase' as const, letterSpacing: '0.08em', color: '#9c9c9c', margin: '0 0 4px' }}>{item.label}</p>
                        <p style={{ fontSize: 16, color: '#1d1d1d', margin: 0 }}>{item.value}</p>
                      </div>
                    </div>
                  )
                ))}
              </div>
              {settings?.internationalStatement && (
                <div style={{ background: '#f6f6f6', padding: '1.5rem' }}>
                  <h3 style={{ fontSize: 16, fontWeight: 400, color: '#1d1d1d', marginBottom: '0.75rem' }}>International Opportunities</h3>
                  <p style={{ fontSize: 16, color: '#6c6c6c', margin: 0, lineHeight: '1.65' }}>{settings.internationalStatement}</p>
                </div>
              )}
            </div>
            <div>
              <h2 style={{ fontSize: 32, fontWeight: 400, color: '#1d1d1d', marginBottom: '2.5rem' }}>Send a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
