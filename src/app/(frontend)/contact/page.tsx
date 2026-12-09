import type { Metadata } from 'next'
import { getSiteSettings } from '@/lib/payload-api'
import { PageHeader } from '@/components/ui/PageHeader'
import { ContactForm } from '@/components/forms/ContactForm'
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Gomathi Muthu for teaching, consultancy, or collaboration opportunities.',
}

export default async function ContactPage() {
  const settings = await getSiteSettings()

  const contactItems = [
    settings?.email && {
      href: `mailto:${settings.email}`,
      icon: Mail,
      label: 'Email',
      value: settings.email,
      external: false,
    },
    settings?.phone && {
      href: `tel:${settings.phone}`,
      icon: Phone,
      label: 'Phone',
      value: settings.phone,
      external: false,
    },
    settings?.linkedin && {
      href: settings.linkedin,
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      external: true,
    },
    settings?.location && {
      href: null,
      icon: MapPin,
      label: 'Location',
      value: settings.location,
      external: false,
    },
  ].filter(Boolean) as any[]

  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact"
        description="I'd love to hear about your school, programme, or collaboration opportunity."
      />

      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-5xl">

          {/* Contact info */}
          <div>
            <h2
              className="text-xl font-semibold mb-8"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              Ways to Connect
            </h2>

            <div className="flex flex-col gap-3 mb-10">
              {contactItems.map((item, i) =>
                item.href ? (
                  <a
                    key={i}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="service-card no-underline group"
                  >
                    <div className="icon-box shrink-0">
                      <item.icon size={17} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-metadata mb-0.5">{item.label}</p>
                      <p
                        className="text-sm font-medium transition-opacity group-hover:opacity-70"
                        style={{ color: 'hsl(var(--foreground))' }}
                      >
                        {item.value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div key={i} className="service-card">
                    <div className="icon-box shrink-0">
                      <item.icon size={17} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-metadata mb-0.5">{item.label}</p>
                      <p className="text-sm font-medium" style={{ color: 'hsl(var(--foreground))' }}>
                        {item.value}
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>

            {/* International note */}
            <div
              className="rounded-xl p-5 border"
              style={{
                backgroundColor: 'hsl(var(--background-muted))',
                borderColor: 'hsl(var(--border))',
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Globe size={14} strokeWidth={1.5} style={{ color: 'hsl(var(--foreground-muted))' }} />
                <h3 className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
                  International Opportunities
                </h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--foreground-muted))' }}>
                {settings?.internationalStatement ||
                  'Open to teaching, consultancy, and curriculum development opportunities internationally.'}
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h2
              className="text-xl font-semibold mb-8"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              Send a Message
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  )
}
