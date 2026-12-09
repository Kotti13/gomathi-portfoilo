'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowRight, Download, Linkedin } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavProps {
  settings: any
}

// All nav links — flat, no dropdown
const navLinks = [
  { href: '/about',         label: 'About' },
  { href: '/experience',    label: 'Experience' },
  { href: '/activities',    label: 'Activities' },
  { href: '/lesson-plans',  label: 'Lesson Plans' },
  { href: '/videos',        label: 'Videos' },
  { href: '/case-studies',  label: 'Case Studies' },
  { href: '/qualifications',label: 'Qualifications' },
  { href: '/cpd',           label: 'CPD' },
  { href: '/downloads',     label: 'Downloads' },
]

export function Navigation({ settings }: NavProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const mobileRef = useRef<HTMLDivElement>(null)

  const linkedinUrl = settings?.linkedin || null
  const name = settings?.profileName || 'Gomathi Muthu'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isOpen) return
    const focusable = mobileRef.current?.querySelectorAll<HTMLElement>(
      'a, button, [tabindex="0"]',
    )
    focusable?.[0]?.focus()
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen])

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-4 pt-4"
    >
      {/* ── Floating glass pill ── */}
      <div
        className={cn(
          'pointer-events-auto w-full transition-all duration-300 rounded-2xl',
          scrolled
            ? 'border border-white/70 shadow-[0_4px_24px_rgba(0,0,0,0.10),0_1px_4px_rgba(0,0,0,0.06)]'
            : 'border border-white/30',
        )}
        style={{
          maxWidth: '1100px',
          backgroundColor: scrolled ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.60)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        }}
      >
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between h-14 px-5 lg:px-7"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-0 no-underline shrink-0"
            aria-label={`${name} — home`}
          >
            <span
              className="text-base font-bold tracking-tight"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              {name.split(' ')[0]}
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full ml-0.5 mb-3 inline-block"
              style={{ backgroundColor: 'hsl(var(--accent))' }}
              aria-hidden="true"
            />
          </Link>

          {/* ── Desktop links — flat, no dropdown ── */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-[0.8rem] font-medium no-underline transition-colors duration-150 whitespace-nowrap',
                  pathname === link.href || pathname.startsWith(link.href + '/')
                    ? 'text-[hsl(var(--foreground))]'
                    : 'text-[hsl(var(--foreground-muted))] hover:text-[hsl(var(--foreground))]',
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* Divider */}
            <div className="w-px h-4 shrink-0" style={{ backgroundColor: 'hsl(var(--border-strong))' }} />

            {/* LinkedIn icon — only shown if set in CMS */}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="transition-opacity hover:opacity-70"
                style={{ color: 'hsl(var(--foreground-muted))' }}
              >
                <Linkedin size={16} strokeWidth={1.5} />
              </a>
            )}

            {/* Contact CTA */}
            <Link
              href="/contact"
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold no-underline transition-opacity hover:opacity-80 shrink-0"
              style={{
                backgroundColor: 'hsl(var(--foreground))',
                color: 'white',
              }}
            >
              Contact us
              <span className="w-4 h-4 rounded-full bg-white/15 flex items-center justify-center">
                <ArrowRight size={9} />
              </span>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="lg:hidden p-1.5 rounded-lg transition-colors"
            style={{ color: 'hsl(var(--foreground-muted))' }}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* ── Mobile menu ── */}
        {isOpen && (
          <div
            id="mobile-menu"
            ref={mobileRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="lg:hidden pb-4 px-4"
            style={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}
          >
            <div className="pt-3 flex flex-col gap-0.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'block px-3 py-2.5 rounded-lg text-sm font-medium no-underline transition-colors',
                    pathname === link.href || pathname.startsWith(link.href + '/')
                      ? 'text-[hsl(var(--foreground))] bg-black/5'
                      : 'text-[hsl(var(--foreground-muted))] hover:text-[hsl(var(--foreground))] hover:bg-black/4',
                  )}
                >
                  {link.label}
                </Link>
              ))}

              <div className="my-2" style={{ borderTop: '1px solid rgba(0,0,0,0.07)' }} />

              {/* LinkedIn in mobile */}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium no-underline transition-colors"
                  style={{ color: 'hsl(var(--foreground-muted))' }}
                >
                  <Linkedin size={15} strokeWidth={1.5} />
                  LinkedIn Profile
                </a>
              )}

              <Link
                href="/contact"
                className="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white no-underline"
                style={{ backgroundColor: 'hsl(var(--foreground))' }}
              >
                Contact us <ArrowRight size={13} />
              </Link>

              {settings?.cvFile && (
                <a
                  href={settings.cvFile?.url || '/downloads'}
                  download
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold no-underline"
                  style={{
                    border: '1px solid rgba(0,0,0,0.12)',
                    color: 'hsl(var(--foreground))',
                  }}
                >
                  <Download size={13} /> Download CV
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
