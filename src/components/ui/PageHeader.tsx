import React from 'react'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  children?: React.ReactNode
  dark?: boolean
}

export function PageHeader({ eyebrow, title, description, children, dark = false }: PageHeaderProps) {
  if (dark) {
    return (
      <div
        className="pt-28 pb-16"
        style={{ backgroundColor: 'hsl(var(--background-dark))' }}
      >
        <div className="container-custom">
          <div className="max-w-2xl">
            {eyebrow && (
              <span className="section-chip-dark mb-6 block w-fit">{eyebrow}</span>
            )}
            <h1
              className="text-display mb-5"
              style={{ color: 'hsl(var(--foreground-dark))' }}
            >
              {title}
            </h1>
            {description && (
              <p
                className="text-body-large max-w-xl"
                style={{ color: 'hsl(var(--foreground-dark-muted))' }}
              >
                {description}
              </p>
            )}
            {children}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="pt-28 pb-16"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      <div className="container-custom">
        <div className="max-w-2xl">
          {eyebrow && (
            <span className="section-chip mb-6 block w-fit">{eyebrow}</span>
          )}
          <h1
            className="text-display mb-5"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            {title}
          </h1>
          {description && (
            <p
              className="text-body-large max-w-xl"
              style={{ color: 'hsl(var(--foreground-muted))' }}
            >
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
      <div
        className="container-custom mt-14"
        style={{ borderBottom: '1px solid hsl(var(--border))' }}
      />
    </div>
  )
}
