import React from 'react'
import Link from 'next/link'
import { Mail, Phone, MapPin, Linkedin, Download, ArrowUpRight, ArrowRight } from 'lucide-react'

interface FooterProps {
  settings: any
}

export function Footer({ settings }: FooterProps) {
  const year = new Date().getFullYear()
  const name = settings?.profileName || 'Gomathi Muthu'
  const role = settings?.profileRole || 'Early Years & SEND Education Specialist'

  const navLinks = [
    { href: '/about', label: 'About' },
    { href: '/experience', label: 'Experience' },
    { href: '/activities', label: 'Activities' },
    { href: '/lesson-plans', label: 'Lesson Plans' },
    { href: '/videos', label: 'Videos' },
    { href: '/case-studies', label: 'Case Studies' },
    { href: '/qualifications', label: 'Qualifications' },
    { href: '/cpd', label: 'CPD' },
    { href: '/downloads', label: 'Downloads' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <footer
      role="contentinfo"
      style={{ backgroundColor: 'hsl(var(--background-darker))' }}
    >
      {/* Top CTA strip */}
      <div
        style={{ borderBottom: '1px solid hsl(var(--border-dark))' }}
      >
        <div className="container-custom py-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-3"
              style={{ color: 'hsl(0 0% 40%)' }}
            >
              Open to opportunities
            </p>
            <h2
              className="text-2xl lg:text-3xl font-800 leading-tight tracking-tight"
              style={{ fontWeight: 800, color: 'hsl(var(--foreground-dark))' }}
            >
              Let's work together.
            </h2>
          </div>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold no-underline transition-opacity hover:opacity-80 shrink-0"
            style={{
              backgroundColor: 'hsl(var(--foreground-dark))',
              color: 'hsl(var(--background-darker))',
            }}
          >
            Contact us
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'hsl(0 0% 20%)' }}
            >
              <ArrowRight size={10} />
            </span>
          </Link>
        </div>
      </div>

      {/* Main footer body */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo text */}
            <div className="flex items-center gap-0 mb-5">
              <span
                className="text-base font-bold tracking-tight"
                style={{ color: 'hsl(var(--foreground-dark))' }}
              >
                {name.split(' ')[0]}
              </span>
              <span
                className="w-1.5 h-1.5 rounded-full ml-0.5 mb-3 inline-block"
                style={{ backgroundColor: 'hsl(var(--accent))' }}
                aria-hidden="true"
              />
            </div>

            <p
              className="text-xs uppercase tracking-widest mb-5"
              style={{ color: 'hsl(0 0% 38%)' }}
            >
              {role}
            </p>

            <p
              className="text-sm leading-relaxed max-w-sm mb-7"
              style={{ color: 'hsl(0 0% 42%)' }}
            >
              Dedicated to creating inclusive, nurturing learning environments where every child can
              thrive. Specialising in Early Years Education, SEND support, and child-centred
              curriculum design.
            </p>

            {/* Contact details */}
            <div className="flex flex-col gap-2.5">
              {settings?.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-2.5 text-sm no-underline transition-opacity hover:opacity-80"
                  style={{ color: 'hsl(0 0% 45%)' }}
                >
                  <Mail size={13} strokeWidth={1.5} />
                  {settings.email}
                </a>
              )}
              {settings?.phone && (
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-2.5 text-sm no-underline transition-opacity hover:opacity-80"
                  style={{ color: 'hsl(0 0% 45%)' }}
                >
                  <Phone size={13} strokeWidth={1.5} />
                  {settings.phone}
                </a>
              )}
              {settings?.location && (
                <div
                  className="flex items-center gap-2.5 text-sm"
                  style={{ color: 'hsl(0 0% 45%)' }}
                >
                  <MapPin size={13} strokeWidth={1.5} />
                  {settings.location}
                </div>
              )}
            </div>
          </div>

          {/* Navigation links */}
          <div>
            <h3
              className="text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ color: 'hsl(0 0% 38%)' }}
            >
              Navigate
            </h3>
            <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm no-underline transition-opacity hover:opacity-80"
                    style={{ color: 'hsl(0 0% 52%)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3
              className="text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ color: 'hsl(0 0% 38%)' }}
            >
              Connect
            </h3>
            <div className="flex flex-col gap-3.5">
              {settings?.linkedin && (
                <a
                  href={settings.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm no-underline transition-opacity hover:opacity-80"
                  style={{ color: 'hsl(0 0% 52%)' }}
                >
                  <Linkedin size={13} strokeWidth={1.5} />
                  LinkedIn Profile
                  <ArrowUpRight size={11} style={{ color: 'hsl(0 0% 35%)' }} />
                </a>
              )}
              {settings?.cvFile && (
                <a
                  href={settings.cvFile?.url || '/downloads'}
                  download
                  className="flex items-center gap-2.5 text-sm no-underline transition-opacity hover:opacity-80"
                  style={{ color: 'hsl(0 0% 52%)' }}
                >
                  <Download size={13} strokeWidth={1.5} />
                  Download CV
                </a>
              )}
              <Link
                href="/contact"
                className="flex items-center gap-2.5 text-sm no-underline transition-opacity hover:opacity-80"
                style={{ color: 'hsl(0 0% 52%)' }}
              >
                <Mail size={13} strokeWidth={1.5} />
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-14 pt-7"
          style={{ borderTop: '1px solid hsl(var(--border-dark))' }}
        >
          <p className="text-xs" style={{ color: 'hsl(0 0% 32%)' }}>
            © {year} {name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/sitemap.xml"
              className="text-xs no-underline transition-opacity hover:opacity-80"
              style={{ color: 'hsl(0 0% 32%)' }}
            >
              Sitemap
            </Link>
            <span style={{ color: 'hsl(0 0% 22%)' }}>·</span>
            <span className="text-xs" style={{ color: 'hsl(0 0% 32%)' }}>
              Built with care
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
