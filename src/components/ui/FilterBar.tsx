'use client'

import React from 'react'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUI } from '@/components/providers/UILabelsProvider'

interface FilterOption {
  value: string
  label: string
}

interface Filter {
  label: string
  param: string
  options: FilterOption[]
}

interface FilterBarProps {
  filters: Filter[]
  activeFilters: Record<string, string | undefined>
}

export function FilterBar({ filters, activeFilters }: FilterBarProps) {
  const ui = useUI()
  const router = useRouter()
  const pathname = usePathname()

  const updateFilter = (param: string, value: string) => {
    const params = new URLSearchParams()
    // Keep existing active filters
    Object.entries(activeFilters).forEach(([k, v]) => {
      if (v && k !== param) params.set(k, v)
    })
    // Toggle this filter
    if (activeFilters[param] !== value) {
      params.set(param, value)
    }
    // Reset to page 1 on filter change
    params.delete('page')

    const query = params.toString()
    router.push(query ? `${pathname}?${query}` : pathname)
  }

  const clearAll = () => router.push(pathname)

  const hasActive = Object.values(activeFilters).some(Boolean)

  return (
    <div className="flex flex-col gap-4">
      {filters.map((filter) => (
        <div key={filter.param} className="flex flex-wrap items-center gap-2">
          <span
            className="text-xs font-semibold uppercase tracking-wider mr-1"
            style={{ color: 'hsl(var(--foreground-subtle))' }}
          >
            {filter.label}:
          </span>
          {filter.options.map((option) => {
            const isActive = activeFilters[filter.param] === option.value
            return (
              <button
                key={option.value}
                onClick={() => updateFilter(filter.param, option.value)}
                aria-pressed={isActive}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 border',
                  isActive
                    ? 'border-transparent text-white'
                    : 'border-[hsl(var(--border))] text-[hsl(var(--foreground-muted))] hover:border-[hsl(var(--border-strong))] bg-white',
                )}
                style={
                  isActive
                    ? { backgroundColor: 'hsl(var(--primary))' }
                    : {}
                }
              >
                {option.label}
              </button>
            )
          })}
        </div>
      ))}

      {hasActive && (
        <button
          onClick={clearAll}
          className="flex items-center gap-1 text-xs font-medium self-start"
          style={{ color: 'hsl(var(--foreground-muted))' }}
        >
          <X size={12} />
          {ui.buttons.clearFilters}
        </button>
      )}
    </div>
  )
}
