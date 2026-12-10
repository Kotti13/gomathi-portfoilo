/**
 * Seeds the Payload globals with the portfolio's default text so everything is
 * editable in /admin. Safe to re-run: only empty fields are filled; edited fields are never overwritten.
 * Run: npm run seed
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { HEADING_DEFAULTS } from '../src/lib/headings'
import { UI_DEFAULTS } from '../src/lib/uiLabels'

const lexical = (...paragraphs: string[]) => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: paragraphs.map((text) => ({
      type: 'paragraph',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      textFormat: 0,
      children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
    })),
  },
})

const isEmpty = (v: unknown) =>
  v == null || v === '' || (Array.isArray(v) && v.length === 0)

/** Update a global with only the fields that are currently empty. */
async function fillEmpty(payload: any, slug: string, defaults: Record<string, unknown>) {
  const current: any = await payload.findGlobal({ slug })
  const data: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(defaults)) if (isEmpty(current?.[k])) data[k] = v
  if (Object.keys(data).length === 0) return console.log(`skip: ${slug} (nothing empty)`)
  await payload.updateGlobal({ slug, data })
  console.log(`seeded ${slug}: ${Object.keys(data).join(', ')}`)
}

async function main() {
  const payload = await getPayload({ config })

  // Fill only empty fields; never overwrite anything edited in /admin.
  await fillEmpty(payload, 'site-settings', {
        siteTitle: 'Gomathi Muthu — Early Years & SEND Education Specialist',
        siteDescription:
          'Professional portfolio of Gomathi Muthu, Early Years and SEND education specialist. Inclusive practice, lesson plans, activities and case studies.',
        profileName: 'Gomathi Muthu',
        profileRole: 'Early Years & SEND Specialist',
        internationalStatement:
          'Open to teaching, consultancy, and curriculum development opportunities internationally, particularly in early years and inclusive education settings.',
      })

  await fillEmpty(payload, 'home-page', {
        heroTitle: 'Gomathi Muthu',
        heroSubtitle: 'Early Years & SEND Specialist',
        heroDescription:
          'Dedicated to creating inclusive, nurturing learning environments where every child can thrive. Specialising in Early Years Education and SEND support.',
        heroTags: ['Early Years', 'SEND', 'EYFS', 'Inclusive Learning'].map((tag) => ({ tag })),
        statistics: [
          { value: '10+', label: 'Years Experience' },
          { value: '500+', label: 'Children Supported' },
          { value: '100+', label: 'Activities Created' },
          { value: 'EYFS', label: 'Framework Expert' },
        ],
        introTitle: 'Putting children at the heart of every decision',
        introText: lexical(
          'I believe that every child deserves a learning environment that celebrates who they are. My work is grounded in building authentic relationships with children, families, and colleagues.',
        ),
        specialismBadge: 'What I Do',
        specialismTitle: 'Areas of Expertise',
        specialisms: [
          { title: 'Early Years Education', description: 'Deep expertise in EYFS framework, child-centred practice, and play-based learning for children aged 0–7.' },
          { title: 'SEND Support', description: 'Identifying and meeting individual learning needs, adapting provision, and working with families and specialists.' },
          { title: 'Curriculum Development', description: "Designing inclusive, engaging curricula that honour diverse learning styles and build on children's natural curiosity." },
          { title: 'Inclusive Learning', description: 'Creating environments where every child — regardless of background, ability, or language — belongs and thrives.' },
        ],
        valuesTitle: 'What I Believe',
        values: [
          { value: 'Every child deserves to be seen', description: 'I believe every child brings unique strengths and deserves a practitioner who truly sees and responds to them as an individual.' },
          { value: 'Inclusion is not an afterthought', description: 'Inclusive practice is woven into everything — the environment, the curriculum, the relationships, and the daily routines.' },
          { value: 'Play is the highest form of learning', description: 'Children learn best through meaningful play, exploration, and discovery. My role is to create the conditions for this to happen.' },
          { value: 'Relationships are everything', description: 'Strong partnerships with children, families, and colleagues are the foundation of excellent early years practice.' },
        ],
        ctaTitle: 'Ready to explore the full portfolio?',
        ctaDescription:
          'Download my CV, browse lesson plans, activities, and case studies to see my approach in action.',
      })

  await fillEmpty(payload, 'about-page', { title: 'Educator, Advocate, Lifelong Learner.' })

  // Page headings: fill each empty badge/title/description individually.
  const ph: any = await payload.findGlobal({ slug: 'page-headings' })
  const phData: Record<string, Record<string, string>> = {}
  let phCount = 0
  for (const [key, def] of Object.entries(HEADING_DEFAULTS) as [string, any][]) {
    phData[key] = { ...(ph?.[key] || {}) }
    for (const f of ['badge', 'title', 'description']) {
      if (def[f] && !phData[key][f]) {
        phData[key][f] = def[f]
        phCount++
      }
    }
  }
  if (phCount > 0) {
    await payload.updateGlobal({ slug: 'page-headings', data: phData as any })
    console.log(`seeded page-headings: ${phCount} fields`)
  } else console.log('skip: page-headings (nothing empty)')

  // UI labels: fill each empty label individually.
  const ui: any = await payload.findGlobal({ slug: 'ui-labels' })
  const uiData: Record<string, Record<string, string>> = {}
  let uiCount = 0
  for (const [group, fields] of Object.entries(UI_DEFAULTS) as [string, any][]) {
    uiData[group] = { ...(ui?.[group] || {}) }
    for (const [k, def] of Object.entries(fields)) {
      if (k === '_label') continue
      if (!uiData[group][k]) {
        uiData[group][k] = def as string
        uiCount++
      }
    }
  }
  if (uiCount > 0) {
    await payload.updateGlobal({ slug: 'ui-labels', data: uiData as any })
    console.log(`seeded ui-labels: ${uiCount} fields`)
  } else console.log('skip: ui-labels (nothing empty)')

  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
