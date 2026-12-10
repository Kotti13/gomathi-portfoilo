import path from 'path'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'

// Collections
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Experience } from './collections/Experience'
import { Activities } from './collections/Activities'
import { LessonPlans } from './collections/LessonPlans'
import { Videos } from './collections/Videos'
import { CaseStudies } from './collections/CaseStudies'
import { Qualifications } from './collections/Qualifications'
import { CPD } from './collections/CPD'
import { Downloads } from './collections/Downloads'
import { ContactSubmissions } from './collections/ContactSubmissions'

// Globals
import { SiteSettings } from './globals/SiteSettings'
import { HomePage } from './globals/HomePage'
import { AboutPage } from './globals/AboutPage'
import { PageHeadings } from './globals/PageHeadings'
import { UILabels } from './globals/UILabels'
import { withRevalidate, refreshOnDelete } from './lib/revalidate'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { title: 'Gomathi Portfolio — Admin', description: 'Content management for Gomathi Muthu' },
    importMap: { baseDir: path.resolve(dirname) },
    components: { beforeDashboard: ['/components/admin/DeployButton#DeployButton'] },
  },
  collections: [
    Users,
    Media,
    Experience,
    Activities,
    LessonPlans,
    Videos,
    CaseStudies,
    Qualifications,
    CPD,
    Downloads,
    ContactSubmissions,
  ].map((c) => (c === Users || c === ContactSubmissions ? c : refreshOnDelete(withRevalidate(c)))),
  globals: [SiteSettings, HomePage, AboutPage, PageHeadings, UILabels].map(withRevalidate),
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: mongooseAdapter({ url: process.env.DATABASE_URI || '' }),
  sharp,
  plugins: [
    // Vercel Blob storage (no AWS). Client uploads bypass the 4.5MB function body limit,
    // so large videos go browser -> Blob directly.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
      clientUploads: true,
    }),
  ],
  cors: [process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'].filter(Boolean),
  csrf: [process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'].filter(Boolean),
})
