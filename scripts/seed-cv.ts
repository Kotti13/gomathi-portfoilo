/**
 * Loads Gomathi's CV content into Payload/MongoDB.
 * Source: her resume PDF. Deliberately NOT imported: DOB, gender, home address, phone.
 * Idempotent: a collection that already has entries is skipped.
 * Run: npm run seed:cv
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const lexical = (...paragraphs: string[]) => ({
  root: {
    type: 'root', format: '', indent: 0, version: 1, direction: 'ltr',
    children: paragraphs.map((text) => ({
      type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', textFormat: 0,
      children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
    })),
  },
})

const EXPERIENCE = [
  {
    role: 'Operations Lead', company: 'Freshworks STS Software Academy', location: 'Chennai',
    startYear: 'Feb 2023', isCurrent: true,
    introduction: 'Managing the overall administration and daily operations of the academy.',
    highlights: [
      'Managing overall administration and daily operations, including proposal writing, documentation, staff coordination, volunteer activities, and smooth academic and administrative functioning.',
      'Overseeing the complete student journey, from onboarding and training to final placement, while monitoring learning progress, preparing reports and supporting academic improvement.',
      "Contributing to sustainability initiatives by developing the academy's ESG report.",
    ],
  },
  {
    role: 'Support Trainer', company: 'Chrysalis', location: 'Chennai',
    startYear: 'Apr 2022', endYear: 'Nov 2022', isCurrent: false,
    introduction: 'Training support for Chennai corporation school head teachers.',
    highlights: [
      'Co-facilitated content approved by the Commissioner and Deputy Commissioner for Chennai corporation school head teachers.',
    ],
  },
  {
    role: 'Class Analyst', company: 'WhiteHat Jr', location: 'Mumbai',
    startYear: 'Dec 2020', endYear: 'Apr 2022', isCurrent: false,
    introduction: 'Academic course audits and teaching-quality improvement for Grades 5–8.',
    highlights: [
      'Conducted comprehensive audits of academic courses to enhance the overall effectiveness of the student learning experience for Grades 5–8.',
      'Identified and recommended improvements to teaching strategies and curriculum development.',
      'Collaborated with faculty to implement best practices in pedagogy and assessment.',
      'Analysed student feedback to inform continuous improvement of class structure and content.',
    ],
  },
  {
    role: 'Training and Development Associate', company: 'Bhumi', location: 'Chennai',
    startYear: 'Jun 2017', endYear: 'Jun 2018', isCurrent: false,
    introduction: 'Activity-based learning materials and tutor training for Grades 3–8.',
    highlights: [
      'Created activity-based learning materials for students from Grades 3 to 8 and supported tutors through training sessions to improve classroom delivery.',
      'Managed multiple learning centres, took part in academic decision-making, and organised student learning events.',
      'Developed strong skills in early reading and writing pedagogy to support foundational learning.',
    ],
  },
  {
    role: 'Teacher and Curriculum Designer', company: 'Avanti', location: 'Chennai',
    startYear: 'Jun 2015', endYear: 'May 2017', isCurrent: false,
    introduction: 'Grade 9 Mathematics teaching and curriculum design.',
    highlights: [
      'Designed and delivered engaging instructional materials to strengthen Grade 9 Mathematics learning, using interactive, student-centred teaching methods and visual and digital resources.',
      'Supported peer educators by conducting training sessions to enhance classroom practice.',
      'Collaborated with the academic team to develop and maintain trackers that monitored student progress and informed teaching interventions.',
    ],
  },
]

const QUALIFICATIONS = [
  { qualification: 'B.Ed in Mathematics', institution: 'V.S Isaac College of Education, Tamil Nadu', completionYear: 'Currently studying' },
  { qualification: 'MA in Education', institution: 'Azim Premji University, Bangalore', completionYear: '2018 – 2020' },
  { qualification: 'BE Electrical and Electronic Engineering', institution: 'College of Engineering Guindy, Anna University', completionYear: '2011 – 2015' },
  { qualification: 'Level 3 Diploma in Early Years Education', institution: 'NCFE CACHE, UK', completionYear: '' },
  { qualification: 'National Award in SENCO in Early Years Settings', institution: 'NCFE, UK', completionYear: '' },
]

async function main() {
  const payload = await getPayload({ config })

  // ── Experience ──
  if ((await payload.count({ collection: 'experience' })).totalDocs === 0) {
    for (const [i, e] of EXPERIENCE.entries()) {
      await payload.create({
        collection: 'experience',
        data: {
          role: e.role, company: e.company, location: e.location,
          startYear: e.startYear, endYear: (e as any).endYear, isCurrent: e.isCurrent,
          introduction: e.introduction,
          responsibilities: lexical(...e.highlights) as any,
          highlights: e.highlights.map((highlight) => ({ highlight })),
          sortOrder: i + 1, _status: 'published',
        } as any,
      })
    }
    console.log(`seeded experience: ${EXPERIENCE.length}`)
  } else console.log('skip: experience (has entries)')

  // ── Qualifications ──
  if ((await payload.count({ collection: 'qualifications' })).totalDocs === 0) {
    for (const [i, q] of QUALIFICATIONS.entries()) {
      await payload.create({
        collection: 'qualifications',
        data: { ...q, featured: true, sortOrder: i + 1, _status: 'published' } as any,
      })
    }
    console.log(`seeded qualifications: ${QUALIFICATIONS.length}`)
  } else console.log('skip: qualifications (has entries)')

  // ── Site settings (contact: email, LinkedIn, city only) ──
  const s: any = await payload.findGlobal({ slug: 'site-settings' })
  const sData: Record<string, string> = {}
  if (!s?.email) sData.email = 'gomathimuthu.m@gmail.com'
  if (!s?.linkedin) sData.linkedin = 'https://www.linkedin.com/in/gomathimuthu'
  if (!s?.location) sData.location = 'Chennai, India'
  if (Object.keys(sData).length) {
    await payload.updateGlobal({ slug: 'site-settings', data: sData as any })
    console.log('seeded site-settings:', Object.keys(sData).join(', '))
  }

  // ── Home stats: replace the earlier placeholder numbers with CV-backed ones ──
  const h: any = await payload.findGlobal({ slug: 'home-page' })
  if (h?.statistics?.some((x: any) => x.value === '500+' || x.value === '100+')) {
    await payload.updateGlobal({
      slug: 'home-page',
      data: {
        statistics: [
          { value: '8+', label: 'Years Experience' },
          { value: '5', label: 'Organisations' },
          { value: '2', label: 'UK NCFE Early Years Awards' },
          { value: 'MA', label: 'Education, Azim Premji University' },
        ],
      } as any,
    })
    console.log('updated home-page statistics')
  }

  // ── About page ──
  const a: any = await payload.findGlobal({ slug: 'about-page' })
  const aData: Record<string, unknown> = {}
  if (!a?.introduction)
    aData.introduction = lexical(
      'Passionate education professional with 8+ years of experience, committed to contributing to societal development through impactful teaching and learning.',
      'Experienced in teaching, curriculum design, teacher training, and educational programme management, with strong theoretical and practical expertise. Adept at leading initiatives that enhance student outcomes and foster educational excellence.',
    )
  if (!a?.currentFocus)
    aData.currentFocus = lexical(
      'Operations Lead at Freshworks STS Software Academy, Chennai, while completing a B.Ed in Mathematics at V.S Isaac College of Education.',
      'Projects: ESG and Sustainability Impact Report (Freshworks STS Software Academy); an action research to pilot a Nai Talim middle school mathematics curriculum (Azim Premji University); statistics research data analysis in R Commander (Azim Premji University).',
    )
  if (!a?.keyStrengths?.length)
    aData.keyStrengths = [
      { strength: 'Teaching & Pedagogy', description: 'Interactive, student-centred teaching, with early reading and writing pedagogy for foundational learning.' },
      { strength: 'Curriculum Design', description: 'Activity-based learning materials and curriculum audits across Grades 3–9.' },
      { strength: 'Teacher Training', description: 'Training sessions for tutors, peer educators and school head teachers.' },
      { strength: 'Programme Management', description: 'Leading academy operations, the student journey from onboarding to placement, and reporting.' },
    ]
  if (Object.keys(aData).length) {
    await payload.updateGlobal({ slug: 'about-page', data: aData as any })
    console.log('seeded about-page:', Object.keys(aData).join(', '))
  }

  process.exit(0)
}

main().catch((e) => { console.error(e); process.exit(1) })
