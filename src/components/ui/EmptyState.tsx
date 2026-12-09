import React from 'react'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  title: string
  description?: string
  className?: string
  children?: React.ReactNode
}

export function EmptyState({ title, description, className, children }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-20 rounded-2xl text-center',
        className,
      )}
      style={{ border: '2px dashed hsl(var(--border))', backgroundColor: 'hsl(var(--background-secondary))' }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
        style={{ backgroundColor: 'hsl(var(--primary-muted))' }}
      >
        <span className="text-2xl" aria-hidden="true">🌿</span>
      </div>
      <p
        className="text-lg font-semibold mb-2"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {title}
      </p>
      {description && (
        <p className="text-sm max-w-xs" style={{ color: 'hsl(var(--foreground-muted))' }}>
          {description}
        </p>
      )}
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}
