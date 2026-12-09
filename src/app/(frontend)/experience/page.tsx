import type { Metadata } from 'next'
import { getExperience } from '@/lib/payload-api'
import { PageHeader } from '@/components/ui/PageHeader'
import { Timeline } from '@/components/timeline/Timeline'

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Professional journey of Gomathi Muthu — Early Years educator with experience across diverse settings in early childhood education and SEND support.',
}

export default async function ExperiencePage() {
  const experience = await getExperience()

  return (
    <>
      <PageHeader
        eyebrow="Professional Journey"
        title="Experience"
        description="A career dedicated to early years education, SEND support, and creating inclusive learning environments where every child can thrive."
      />

      <div className="container-custom py-16 lg:py-20">
        {experience.length > 0 ? (
          <Timeline experience={experience} />
        ) : (
          <div
            className="text-center py-20 rounded-2xl"
            style={{ border: '1px dashed hsl(var(--border))' }}
          >
            <p className="text-base font-semibold mb-2" style={{ color: 'hsl(var(--foreground))' }}>
              Experience coming soon
            </p>
            <p className="text-sm" style={{ color: 'hsl(var(--foreground-muted))' }}>
              Add your experience entries in the CMS admin panel.
            </p>
          </div>
        )}
      </div>
    </>
  )
}
