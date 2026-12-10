import React from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getUILabels } from '@/lib/payload-api'

interface PaginationProps {
  currentPage: number
  totalPages: number
  baseUrl: string
  params?: Record<string, string | undefined>
}

export async function Pagination({ currentPage, totalPages, baseUrl, params = {} }: PaginationProps) {
  const ui = await getUILabels()
  const buildUrl = (page: number) => {
    const searchParams = new URLSearchParams()
    Object.entries(params).forEach(([k, v]) => {
      if (v) searchParams.set(k, v)
    })
    if (page > 1) searchParams.set('page', String(page))
    const query = searchParams.toString()
    return query ? `${baseUrl}?${query}` : baseUrl
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 mt-12">
      {currentPage > 1 ? (
        <Link
          href={buildUrl(currentPage - 1)}
          className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium no-underline transition-colors"
          style={{ border: '1px solid hsl(var(--border))', color: 'hsl(var(--foreground-muted))' }}
          aria-label="Previous page"
        >
          <ChevronLeft size={14} /> {ui.buttons.prev}
        </Link>
      ) : (
        <span
          className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium opacity-40 cursor-not-allowed"
          aria-disabled="true"
        >
          <ChevronLeft size={14} /> {ui.buttons.prev}
        </span>
      )}

      {pages.map((page) => (
        <Link
          key={page}
          href={buildUrl(page)}
          aria-current={page === currentPage ? 'page' : undefined}
          className={cn(
            'w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium no-underline transition-all',
            page === currentPage
              ? 'text-white'
              : 'text-[hsl(var(--foreground-muted))] hover:bg-[hsl(var(--background-muted))]',
          )}
          style={
            page === currentPage
              ? { backgroundColor: 'hsl(var(--primary))', border: 'none' }
              : { border: '1px solid hsl(var(--border))' }
          }
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages ? (
        <Link
          href={buildUrl(currentPage + 1)}
          className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium no-underline transition-colors"
          style={{ border: '1px solid hsl(var(--border))', color: 'hsl(var(--foreground-muted))' }}
          aria-label="Next page"
        >
          {ui.buttons.next} <ChevronRight size={14} />
        </Link>
      ) : (
        <span
          className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium opacity-40 cursor-not-allowed"
          aria-disabled="true"
        >
          {ui.buttons.next} <ChevronRight size={14} />
        </span>
      )}
    </nav>
  )
}
