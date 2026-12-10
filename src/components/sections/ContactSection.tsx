import React from 'react'
import Link from 'next/link'
import { getUILabels } from '@/lib/payload-api'

interface ContactSectionProps {
  settings: any
}

export async function ContactSection({ settings }: ContactSectionProps) {
  const ui = await getUILabels()
  return (
    /* Fidora GetStart: full-screen, background image + black/20 overlay, centered CTA */
    <section
      style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: '#1d1d1d',
      }}
    >
      {/* Background image if profile photo exists */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} />

      <div
        className="container mx-auto px-6"
        style={{
          maxWidth: '1200px', position: 'relative', zIndex: 10,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: '1.5rem', textAlign: 'center',
        }}
      >
        <h2 style={{
          maxWidth: 500, fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 400, lineHeight: 1.2, color: 'white', margin: 0,
        }}>
          {ui.contact.sectionTitle}
        </h2>

        <div style={{ maxWidth: 364, display: 'flex', flexDirection: 'column', gap: '2.3125rem' }}>
          <p style={{ fontSize: 20, lineHeight: '1.65', color: 'white', margin: 0 }}>
            {ui.contact.sectionText}
          </p>

          {/* White pill button — fidora GetStart exact */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {settings?.email && (
              <a
                href={`mailto:${settings.email}`}
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  height: 48, width: 181,
                  borderRadius: '9999px', background: 'white',
                  fontSize: 16, color: '#3a3a3a',
                  transition: 'opacity 0.2s',
                }}
                className="hover:opacity-88"
              >
                {ui.buttons.sendEmail}
              </a>
            )}
            <Link
              href="/contact"
              style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                height: 48, width: 181,
                borderRadius: '9999px',
                border: '1px solid rgba(255,255,255,0.7)',
                background: 'rgba(109,109,109,0.35)',
                backdropFilter: 'blur(2px)',
                fontSize: 16, color: 'white',
                transition: 'opacity 0.2s',
              }}
              className="hover:opacity-85"
            >
              {ui.buttons.contactForm}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
