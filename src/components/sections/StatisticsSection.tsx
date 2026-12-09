import React from 'react'

const DEFAULT_STATS = [
  { value: '10+', label: 'Years Experience' },
  { value: '500+', label: 'Children Supported' },
  { value: 'EYFS', label: 'Framework Expert' },
  { value: 'SEND', label: 'Qualified Practitioner' },
]

interface StatisticsSectionProps {
  statistics: Array<{ value: string; label: string; icon?: string }>
}

export function StatisticsSection({ statistics }: StatisticsSectionProps) {
  const stats = statistics.length > 0 ? statistics : DEFAULT_STATS

  return (
    <section
      aria-label="Experience at a glance"
      style={{ backgroundColor: 'hsl(var(--background-dark))' }}
    >
      <div className="container-custom py-16 lg:py-20">
        {/* Section label */}
        <div className="mb-12">
          <span className="section-chip-dark">At a glance</span>
        </div>

        <div className={`grid grid-cols-2 lg:grid-cols-${Math.min(stats.length, 4)} gap-0 divide-x divide-white/10`}>
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center px-8 py-4 first:pl-0 last:pr-0">
              <div
                className="text-5xl lg:text-6xl font-800 leading-none tracking-tighter mb-3"
                style={{
                  fontWeight: 800,
                  color: i === 0 ? 'hsl(var(--accent))' : 'hsl(var(--foreground-dark))',
                }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs font-medium uppercase tracking-widest"
                style={{ color: 'hsl(var(--foreground-dark-muted))' }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
