/**
 * Default section / page heading text. These are the values seeded into the
 * "Page Headings" global in Payload and the fallback if a field is left empty.
 */
type H = { label: string; badge: string; title?: string; description?: string }

export const HEADING_DEFAULTS = {
  // ── Home page sections ─────────────────────────────
  homeExperience:     { label: 'Home › Experience', badge: 'Professional Journey', title: 'Career Timeline' },
  homeActivities:     { label: 'Home › Activities', badge: 'Portfolio', title: 'Selected Activities' },
  homeLessonPlans:    { label: 'Home › Lesson Plans', badge: 'Planning', title: 'Selected Lesson Plans' },
  homeVideos:         { label: 'Home › Videos', badge: 'Practice in Action', title: 'Video Portfolio' },
  homeQualifications: { label: 'Home › Qualifications', badge: 'Education', title: 'Qualifications' },
  homeCpd:            { label: 'Home › CPD', badge: 'Ongoing Learning', title: 'Professional Development' },
  homeValues:         { label: 'Home › Values', badge: 'What I Believe' },
  homeInternational:  { label: 'Home › International', badge: 'International' },
  homeCta:            { label: 'Home › Download CTA', badge: 'Portfolio' },
  // ── Page headers ───────────────────────────────────
  pageActivities:   { label: 'Page › Activities', badge: 'Portfolio', title: 'Activities' },
  pageLessonPlans:  { label: 'Page › Lesson Plans', badge: 'Planning', title: 'Lesson Plans' },
  pageContact:      { label: 'Page › Contact', badge: 'Get in Touch', title: 'Contact', description: "I'd love to hear about your school, programme, or collaboration opportunity." },
  pageAbout:        { label: 'Page › About', badge: 'About Me', description: 'Dedicated to inclusive, child-centred practice in Early Years education and SEND support.' },
  pageCaseStudies:  { label: 'Page › Case Studies', badge: 'Impact Stories', title: 'Case Studies', description: "Thoughtful, anonymised accounts of supporting individual children's learning journeys." },
  pageExperience:   { label: 'Page › Experience', badge: 'Professional Journey', title: 'Experience', description: 'A career dedicated to early years education, SEND support, and creating inclusive learning environments where every child can thrive.' },
  pageCpd:          { label: 'Page › CPD', badge: 'Lifelong Learning', title: 'Professional Development', description: 'A commitment to continuous growth and staying at the forefront of early years and SEND practice.' },
  pageDownloads:    { label: 'Page › Downloads', badge: 'Resources', title: 'Downloads', description: 'Documents, plans, and resources available to view or download.' },
} satisfies Record<string, H>

export type HeadingKey = keyof typeof HEADING_DEFAULTS

/** Resolve one heading field: Payload value, else the built-in default. */
export function heading(
  data: any,
  key: HeadingKey,
  field: 'badge' | 'title' | 'description',
): string {
  const def = HEADING_DEFAULTS[key] as H
  return data?.[key]?.[field] || (def[field] as string) || ''
}
