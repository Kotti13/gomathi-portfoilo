'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUI } from '@/components/providers/UILabelsProvider'

interface NavProps {
  settings: any
  initialTheme?: 'transparent' | 'light' | 'dark'
}

export function Navigation({ settings, initialTheme = 'transparent' }: NavProps) {
  const ui = useUI()
  const navLinks = [
    { label: ui.nav.about,          href: '/about' },
    { label: ui.nav.experience,     href: '/experience' },
    { label: ui.nav.activities,     href: '/activities' },
    { label: ui.nav.lessonPlans,    href: '/lesson-plans' },
    { label: ui.nav.qualifications, href: '/qualifications' },
  ]
  const [siderOpen, setSiderOpen] = useState(false)
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  // Transparent over the full-bleed hero on the home page only; solid elsewhere
  const baseTheme: 'transparent' | 'light' | 'dark' = pathname === '/' ? initialTheme : 'light'
  const name = settings?.profileName || 'Gomathi Muthu'
  const linkedin = settings?.linkedin || null

  // Close sidebar on route change
  useEffect(() => { setSiderOpen(false) }, [pathname])

  // Fidora scroll behavior — exact replica
  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    let lastScrollY = window.scrollY
    let isHidden = false

    const onScroll = () => {
      const y = window.scrollY
      const dir = y > lastScrollY ? 'down' : 'up'

      // Theme: transparent → light after 80% of viewport height
      if (y < window.innerHeight * 0.8) {
        header.setAttribute('data-theme', baseTheme)
      } else {
        header.setAttribute('data-theme', 'light')
      }

      // Hide on scroll down, show on scroll up
      if (y <= 10) {
        header.setAttribute('data-header-hidden', 'false')
        isHidden = false
      } else if (dir === 'down' && y > 10 && !isHidden) {
        header.setAttribute('data-header-hidden', 'true')
        isHidden = true
      } else if (dir === 'up' && isHidden) {
        header.setAttribute('data-header-hidden', 'false')
        isHidden = false
      }

      lastScrollY = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [baseTheme])

  useEffect(() => {
    headerRef.current?.setAttribute('data-theme', window.scrollY < window.innerHeight * 0.8 ? baseTheme : 'light')
    headerRef.current?.setAttribute('data-header-hidden', 'false')
  }, [baseTheme, pathname])

  // Lock body scroll when sidebar open
  useEffect(() => {
    document.documentElement.style.overflow = siderOpen ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [siderOpen])

  // ESC to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSiderOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      {/* ── Header ── */}
      <header
        id="main_header"
        ref={headerRef}
        data-theme={baseTheme}
        data-header-hidden="false"
        role="banner"
      >
        <div
          className="container mx-auto flex items-center justify-between px-4 py-4 lg:py-0 lg:pt-3 lg:pb-3"
          style={{ maxWidth: '1200px', minHeight: 64 }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" aria-label={`${name} — home`}>
            <span style={{
              fontSize: '20px',
              fontWeight: 400,
              letterSpacing: '-0.5px',
              color: 'inherit',
            }}>
              {name}
            </span>
          </Link>

          {/* Desktop nav — fidora style */}
          <nav className="hidden lg:flex" aria-label="Main navigation">
            <ul className="flex items-center gap-[29px]" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {navLinks.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + '/')
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="nav-link"
                      data-href={item.href}
                      data-active={active ? 'true' : 'false'}
                    >
                      <span className="nav-link-span">{item.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '44px',
                padding: '0 1.5rem',
                borderRadius: '9999px',
                border: '1px solid currentColor',
                fontSize: '14px',
                fontWeight: 400,
                background: 'transparent',
                transition: 'opacity 0.2s',
                whiteSpace: 'nowrap',
              }}
              className="header-cta hidden lg:inline-flex hover:opacity-70"
            >
              Get in Touch
            </Link>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setSiderOpen(true)}
              aria-label="Open menu"
              aria-expanded={siderOpen}
              className="lg:hidden"
              style={{
                background: 'none', border: 'none',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 24, height: 24, padding: 0,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 28 27" fill="none" className="hamburger-icon">
                <rect x="0" y="4" width="28" height="2.5" rx="1.25" fill="currentColor"/>
                <rect x="0" y="12.25" width="28" height="2.5" rx="1.25" fill="currentColor"/>
                <rect x="0" y="20.5" width="28" height="2.5" rx="1.25" fill="currentColor"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Sidebar — exact fidora ── */}
      <div
        id="mobile_sidebar"
        className={siderOpen ? 'open' : ''}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="container mx-auto px-4 py-5" style={{ maxWidth: '1200px' }}>
          {/* Top row: logo + close */}
          <div className="flex w-full items-center justify-between">
            <Link href="/" className="flex items-center gap-2" onClick={() => setSiderOpen(false)}>
              <span style={{ fontSize: '18px', color: '#1d1d1d' }}>{name}</span>
            </Link>
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                onClick={() => setSiderOpen(false)}
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  height: '36px', padding: '0 1rem',
                  borderRadius: '9999px', border: '1px solid #1d1d1d',
                  fontSize: '14px', color: '#1d1d1d', background: 'white',
                }}
              >
                Get in Touch
              </Link>
              <button
                onClick={() => setSiderOpen(false)}
                aria-label="Close menu"
                style={{
                  width: 32, height: 32, background: 'none', border: 'none',
                  cursor: 'pointer', color: '#1d1d1d',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                {/* Cross icon */}
                <svg width="24" height="24" viewBox="0 0 48 48" fill="none">
                  <path d="M12 12L36 36M36 12L12 36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Nav links — fidora style with bottom border */}
          <nav className="mt-10">
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[...navLinks, { label: ui.nav.contact, href: '/contact' }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setSiderOpen(false)}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '1rem 0.25rem',
                      borderBottom: '1px solid rgba(0,0,0,0.1)',
                      fontSize: '18px', color: '#1d1d1d',
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {linkedin && (
                <li>
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex', alignItems: 'center',
                      padding: '1rem 0.25rem',
                      borderBottom: '1px solid rgba(0,0,0,0.1)',
                      fontSize: '18px', color: '#1d1d1d',
                    }}
                  >
                    LINKEDIN
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </div>

      {/* Backdrop — z-index 150: above header (100) but below sidebar (200) */}
      {siderOpen && (
        <div
          onClick={() => setSiderOpen(false)}
          aria-hidden="true"
          style={{
            position: 'fixed', inset: 0, zIndex: 150,
            background: 'rgba(0,0,0,0.3)',
          }}
          className="lg:hidden"
        />
      )}
    </>
  )
}
