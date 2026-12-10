import React from 'react'
import Link from 'next/link'
import { getUILabels } from '@/lib/payload-api'

interface FooterProps {
  settings: any
}

export async function Footer({ settings }: FooterProps) {
  const ui = await getUILabels()
  const year = new Date().getFullYear()
  const name = settings?.profileName || 'Gomathi Muthu'
  const email = settings?.email
  const phone = settings?.phone
  const location = settings?.location
  const linkedin = settings?.linkedin

  const navLinks = [
    { href: '/about',          label: ui.footer.linkAbout },
    { href: '/experience',     label: ui.footer.linkExperience },
    { href: '/activities',     label: ui.footer.linkActivities },
    { href: '/lesson-plans',   label: ui.footer.linkLessonPlans },
    { href: '/qualifications', label: ui.footer.linkQualifications },
    { href: '/contact',        label: ui.footer.linkContact },
  ]

  return (
    <>
      {/* ── Desktop Footer — fidora exact ── */}
      <footer
        id="footer"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#1d1d1d',
          color: 'white',
          /* paddingBottom leaves room for the brand text to peek out */
          paddingBottom: 'clamp(140px, 20vw, 300px)',
        }}
        className="hidden md:block"
      >
        {/* Giant brand text — behind everything, z-index 0 */}
        <div
          style={{
            pointerEvents: 'none',
            position: 'absolute',
            bottom: 0,
            left: '50%',
            width: '100vw',
            transform: 'translateX(-50%)',
            overflow: 'hidden',
            height: 'clamp(140px, 20vw, 300px)',
            zIndex: 0,
          }}
        >
          <p
            style={{
              position: 'absolute',
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: 'clamp(140px, 19vw, 360px)',
              fontWeight: 400,
              lineHeight: 1,
              color: 'white',
              opacity: 0.15,
              whiteSpace: 'nowrap',
              userSelect: 'none',
              margin: 0,
            }}
          >
            {name.split(' ')[0]}
          </p>
        </div>

        {/* Content — z-index above brand text */}
        <div style={{
          position: 'relative', zIndex: 10,
          width: '100%', maxWidth: 'min(90%, 1200px)',
          margin: '0 auto', paddingTop: '6rem',
          padding: '6rem 1.5rem 0',
        }}>

          {/* Top section */}
          <div style={{
            marginBottom: '4rem', display: 'flex',
            justifyContent: 'space-between', gap: '3rem',
          }}
            className="flex-col items-start md:flex-row"
          >
            <div style={{ maxWidth: 408, fontSize: 'clamp(20px, 2.5vw, 30px)', lineHeight: '45px', color: 'white' }}>
              {name} — dedicated to creating inclusive, nurturing learning environments.
            </div>

            <div style={{ display: 'flex', gap: '4rem' }}
              className="flex-col md:flex-row md:gap-[89px]"
            >
              {/* Navigate */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <p style={{ fontSize: 20, lineHeight: '18px', color: 'white', margin: 0 }}>{ui.footer.navigate}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      style={{ fontSize: 18, lineHeight: '27px', color: 'rgba(255,255,255,0.68)', transition: 'color 0.2s', whiteSpace: 'nowrap' }}
                      className="hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Connect */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <p style={{ fontSize: 20, lineHeight: '18px', color: 'white', margin: 0 }}>{ui.footer.connect}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {linkedin && (
                    <a href={linkedin} target="_blank" rel="noopener noreferrer"
                      style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 18, color: 'rgba(255,255,255,0.66)', whiteSpace: 'nowrap', transition: 'color 0.2s' }}
                      className="hover:text-white"
                    >
                      <svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19.25 0H2.75A2.75 2.75 0 000 2.75v16.5A2.75 2.75 0 002.75 22h16.5A2.75 2.75 0 0022 19.25V2.75A2.75 2.75 0 0019.25 0zM7.333 18.333H4.583V8.25h2.75v10.083zM5.958 7.04a1.604 1.604 0 110-3.207 1.604 1.604 0 010 3.207zm12.375 11.293h-2.75v-5.5c0-1.375-.413-2.063-1.512-2.063-1.238 0-1.863.834-1.863 2.063v5.5h-2.75V8.25h2.75v1.237C12.76 8.526 13.75 8.25 15.125 8.25c2.063 0 3.208 1.238 3.208 3.78v6.303z"/>
                      </svg>
                      {ui.footer.linkedin}
                    </a>
                  )}
                  {settings?.cvFile && (
                    <a href={settings.cvFile?.url || '/downloads'} download
                      style={{ fontSize: 18, color: 'rgba(255,255,255,0.66)', whiteSpace: 'nowrap', transition: 'color 0.2s' }}
                      className="hover:text-white"
                    >
                      {ui.buttons.downloadCv}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Contact row */}
          {(phone || email || location) && (
            <div style={{ marginTop: '4rem', marginBottom: '4rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontSize: 16, color: 'white' }}>
                {phone && <p style={{ margin: 0, whiteSpace: 'nowrap' }}>{phone}</p>}
                {email && <p style={{ margin: 0, whiteSpace: 'nowrap' }}>{email}</p>}
                {location && <p style={{ margin: 0, maxWidth: 307, lineHeight: '23px' }}>{location}</p>}
              </div>
            </div>
          )}

          {/* Bottom bar — Terms + Copyright */}
          <div style={{
            marginBottom: '4rem', display: 'flex', gap: '2rem',
          }}
            className="flex-col items-start sm:flex-row sm:items-end sm:justify-between"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexShrink: 0, whiteSpace: 'nowrap' }}>
              <Link href="/downloads" style={{ fontSize: 20, color: 'white', letterSpacing: '-0.44px', transition: 'color 0.2s' }} className="hover:opacity-80">
                {ui.footer.downloads}
              </Link>
              <span style={{ width: 1, height: 22, background: 'rgba(255,255,255,0.35)' }} />
              <Link href="/contact" style={{ fontSize: 20, color: 'white', letterSpacing: '-0.44px', transition: 'color 0.2s' }} className="hover:opacity-80">
                {ui.footer.linkContact}
              </Link>
            </div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', flexShrink: 0 }} className="sm:text-right">
              <p style={{ margin: 0, whiteSpace: 'nowrap' }}>© {year} {name}.</p>
              <p style={{ margin: 0, whiteSpace: 'nowrap' }}>{ui.footer.rightsReserved}</p>
            </div>
          </div>
        </div>
      </footer>

      <footer
        id="footer-mobile"
        style={{
          position: 'relative', overflow: 'hidden',
          background: '#1d1d1d',
          paddingBottom: '7rem',
        }}
        className="block md:hidden"
      >
        {/* Giant brand text behind content */}
        <div
          style={{
            pointerEvents: 'none',
            position: 'absolute',
            bottom: 0, left: '50%',
            transform: 'translateX(-50%)',
            width: '100vw', height: 100,
            overflow: 'hidden', zIndex: 0,
          }}
        >
          <p
            style={{
              position: 'absolute', bottom: 0,
              left: '50%', transform: 'translateX(-50%)',
              fontSize: 160, fontWeight: 400, lineHeight: 1,
              color: 'white', opacity: 0.15,
              whiteSpace: 'nowrap', userSelect: 'none', margin: 0,
            }}
          >
            {name.split(' ')[0]}
          </p>
        </div>

        <div style={{ position: 'relative', zIndex: 10, padding: '2.875rem 2.1875rem 2rem' }}>
          <p style={{ marginBottom: '4rem', maxWidth: 252, fontSize: 20, lineHeight: '27px', color: 'white' }}>
            {name} — creating inclusive, nurturing learning environments.
          </p>

          {/* Nav + Connect row */}
          <div style={{ marginBottom: '4rem', display: 'flex', justifyContent: 'flex-end', gap: 27 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <p style={{ fontSize: 16, color: 'white', margin: 0 }}>{ui.footer.navigate}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {navLinks.slice(0, 5).map((link) => (
                  <Link key={link.href} href={link.href}
                    style={{ fontSize: 14, color: 'rgba(255,255,255,0.68)' }}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <p style={{ fontSize: 16, color: 'white', margin: 0 }}>{ui.footer.connect}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {linkedin && (
                  <a href={linkedin} target="_blank" rel="noopener noreferrer"
                    style={{ fontSize: 14, color: 'rgba(255,255,255,0.66)', whiteSpace: 'nowrap' }}
                    className="hover:text-white transition-colors"
                  >
                    {ui.footer.linkedin}
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`}
                    style={{ fontSize: 14, color: 'rgba(255,255,255,0.66)', whiteSpace: 'nowrap' }}
                    className="hover:text-white transition-colors"
                  >
                    {ui.footer.email}
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div style={{ marginBottom: '4rem', fontSize: 16, lineHeight: '28px', color: 'rgba(255,255,255,0.7)' }}>
            <p style={{ margin: 0 }}>© {year} {name}.</p>
            <p style={{ margin: 0 }}>{ui.footer.rightsReserved}</p>
          </div>

          {/* Legal links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <Link href="/downloads" style={{ fontSize: 18, color: 'white', paddingRight: 18, borderRight: '1px solid rgba(255,255,255,0.35)' }}>
              {ui.footer.downloads}
            </Link>
            <Link href="/contact" style={{ fontSize: 18, color: 'white' }}>
              {ui.footer.linkContact}
            </Link>
          </div>
        </div>
      </footer>
    </>
  )
}
