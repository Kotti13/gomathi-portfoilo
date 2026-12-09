import React from 'react'
import { Heart, Users, BookOpen, Lightbulb, Star, Globe } from 'lucide-react'

const SPECIALISMS = [
  {
    icon: Heart,
    title: 'Early Years Education',
    description:
      'Deep expertise in EYFS framework, child-centred practice, and play-based learning approaches for children aged 0–7.',
  },
  {
    icon: Users,
    title: 'SEND Support',
    description:
      'Identifying and meeting individual learning needs, adapting provision, and working collaboratively with families and specialists.',
  },
  {
    icon: BookOpen,
    title: 'Curriculum Development',
    description:
      "Designing inclusive, engaging curricula that honour diverse learning styles and build on children's natural curiosity.",
  },
  {
    icon: Lightbulb,
    title: 'Inclusive Learning',
    description:
      'Creating environments where every child — regardless of background, ability, or language — belongs and thrives.',
  },
  {
    icon: Star,
    title: 'Child Development',
    description:
      'Grounded in developmental theory and observation-led practice, supporting holistic growth across all areas.',
  },
  {
    icon: Globe,
    title: 'International Experience',
    description:
      'Cross-cultural education experience with an understanding of diverse educational systems and learner needs.',
  },
]

export function SpecialismSection() {
  return (
    <section
      aria-labelledby="specialism-heading"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      <div className="container-custom py-20 lg:py-28">
        {/* Section label + heading */}
        <div className="mb-12 text-center">
          <span className="section-chip mb-6 mx-auto block w-fit">What I Do</span>
          <h2
            id="specialism-heading"
            className="text-section-heading"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            Areas of Expertise
          </h2>
        </div>

        {/* Service cards — centred vertical list */}
        <div className="flex flex-col gap-3 max-w-2xl mx-auto">
          {SPECIALISMS.map((item, i) => (
            <div key={i} className="service-card group">
              {/* Icon */}
              <div className="icon-box">
                <item.icon size={20} strokeWidth={1.5} />
              </div>
              {/* Content */}
              <div className="flex-1">
                <h3
                  className="text-base font-semibold mb-1"
                  style={{ color: 'hsl(var(--foreground))' }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'hsl(var(--foreground-muted))' }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
