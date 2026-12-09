import React from 'react'
import Link from 'next/link'
import { Mail, Linkedin, MapPin, ArrowRight } from 'lucide-react'

interface ContactSectionProps {
  settings: any
}

export function ContactSection({ settings }: ContactSectionProps) {
  return (
    <section
      aria-labelledby="contact-section-heading"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      <div className="container-custom py-24 lg:py-32">
        <div className="max-w-2xl mx-auto text-center">
          <span className="section-chip mb-8 mx-auto block w-fit">Get in Touch</span>

          <h2
            id="contact-section-heading"
            className="text-section-heading mb-5"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            Let's work together
          </h2>

          <p
            className="text-body-large mb-10"
            style={{ color: 'hsl(var(--foreground-muted))' }}
          >
            Whether you're looking for an experienced educator, a collaborator for your school or
            programme, or exploring international partnership opportunities — I'd love to hear from
            you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            {settings?.email && (
              <a
                href={`mailto:${settings.email}`}
                className="btn-primary"
              >
                <Mail size={15} />
                Send an Email
              </a>
            )}
            <Link href="/contact" className="btn-secondary">
              Contact Form <ArrowRight size={13} />
            </Link>
          </div>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8"
            style={{ borderTop: '1px solid hsl(var(--border))' }}
          >
            {settings?.linkedin && (
              <a
                href={settings.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm no-underline transition-opacity hover:opacity-70"
                style={{ color: 'hsl(var(--foreground-muted))' }}
              >
                <Linkedin size={15} />
                LinkedIn Profile
              </a>
            )}
            {settings?.location && (
              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: 'hsl(var(--foreground-muted))' }}
              >
                <MapPin size={15} />
                {settings.location}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
