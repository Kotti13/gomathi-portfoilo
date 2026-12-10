import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { getUILabels } from '@/lib/payload-api'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface PageBreadcrumbProps {
  items: BreadcrumbItem[]
}

export async function PageBreadcrumb({ items }: PageBreadcrumbProps) {
  const ui = await getUILabels()
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1 list-none p-0 m-0 flex-wrap">
        <li>
          <Link
            href="/"
            className="text-xs font-medium no-underline transition-colors"
            style={{ color: 'hsl(var(--foreground-subtle))' }}
          >
            {ui.buttons.home}
          </Link>
        </li>
        {items.map((item, i) => (
          <React.Fragment key={i}>
            <li aria-hidden="true">
              <ChevronRight size={12} style={{ color: 'hsl(var(--foreground-subtle))' }} />
            </li>
            <li>
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-xs font-medium no-underline transition-colors"
                  style={{ color: 'hsl(var(--foreground-subtle))' }}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className="text-xs font-medium"
                  aria-current="page"
                  style={{ color: 'hsl(var(--foreground))' }}
                >
                  {item.label}
                </span>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  )
}
