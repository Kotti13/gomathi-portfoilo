import React from 'react'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  children?: React.ReactNode
  dark?: boolean
}

// Fidora hero pattern — full-screen, dark overlay, centered/left content
export function PageHeader({ eyebrow, title, description, children, dark = false }: PageHeaderProps) {
  if (dark) {
    return (
      <section style={{
        position: 'relative', minHeight: '60vh',
        background: '#1d1d1d', display: 'flex', alignItems: 'flex-end',
        padding: '8rem 0 4rem',
      }}>
        <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
          {eyebrow && <div className="badge-white mb-8">{eyebrow}</div>}
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 400, color: 'white', lineHeight: 1.1, margin: 0, maxWidth: 800 }}>
            {title}
          </h1>
          {description && (
            <p style={{ fontSize: 20, color: 'rgba(255,255,255,0.65)', marginTop: '1.5rem', maxWidth: 600 }}>
              {description}
            </p>
          )}
          {children}
        </div>
      </section>
    )
  }

  return (
    <section style={{
      position: 'relative', minHeight: '45vh',
      background: '#f6f6f6', display: 'flex', alignItems: 'flex-end',
      padding: '8rem 0 4rem',
    }}>
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        {eyebrow && <div className="badge-dark mb-8">{eyebrow}</div>}
        <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 400, color: '#1d1d1d', lineHeight: 1.1, margin: 0, maxWidth: 800 }}>
          {title}
        </h1>
        {description && (
          <p style={{ fontSize: 20, color: '#6c6c6c', marginTop: '1.5rem', maxWidth: 600 }}>
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
