import React from 'react'
import { Heart, Lightbulb, Users, Shield, Star, Globe } from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  Heart, Lightbulb, Users, Shield, Star, Globe,
}

const DEFAULT_VALUES = [
  {
    value: 'Every child deserves to be seen',
    description:
      'I believe every child brings unique strengths and deserves a practitioner who truly sees, hears, and responds to them as an individual.',
    icon: 'Heart',
  },
  {
    value: 'Inclusion is not an afterthought',
    description:
      'Inclusive practice is woven into everything — the environment, the curriculum, the relationships, and the daily routines.',
    icon: 'Users',
  },
  {
    value: 'Play is the highest form of learning',
    description:
      'Children learn best through meaningful play, exploration, and discovery. My role is to create the conditions for this to happen.',
    icon: 'Lightbulb',
  },
  {
    value: 'Relationships are everything',
    description:
      'Strong partnerships with children, families, and colleagues are the foundation of excellent early years practice.',
    icon: 'Globe',
  },
]

interface ValuesSectionProps {
  homePage: any
}

export function ValuesSection({ homePage }: ValuesSectionProps) {
  const title = homePage?.valuesTitle || 'Professional Values'
  const values = homePage?.values?.length > 0 ? homePage.values : DEFAULT_VALUES

  return (
    <section
      aria-labelledby="values-heading"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      <div className="container-custom py-20 lg:py-28">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="section-chip mb-5 mx-auto block w-fit">What I Believe</span>
          <h2
            id="values-heading"
            className="text-section-heading"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            {title}
          </h2>
        </div>

        {/* 2-col card grid — centred */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {values.map((item: any, i: number) => {
            const Icon = item.icon ? iconMap[item.icon] : Heart
            return (
              <div
                key={i}
                className="rounded-xl p-6 border"
                style={{
                  backgroundColor: 'hsl(var(--background-card))',
                  borderColor: 'hsl(var(--border))',
                }}
              >
                <div className="icon-box mb-4">
                  {Icon && <Icon size={20} strokeWidth={1.5} />}
                </div>
                <h3
                  className="text-base font-semibold mb-2"
                  style={{ color: 'hsl(var(--foreground))' }}
                >
                  {item.value}
                </h3>
                {item.description && (
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'hsl(var(--foreground-muted))' }}
                  >
                    {item.description}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
