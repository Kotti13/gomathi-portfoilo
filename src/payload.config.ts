import path from 'path'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { cloudStoragePlugin } from '@payloadcms/plugin-cloud-storage'
import { v2 as cloudinary } from 'cloudinary'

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

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Configure Cloudinary once at module level
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || '',
  api_key: process.env.CLOUDINARY_API_KEY || '',
  api_secret: process.env.CLOUDINARY_API_SECRET || '',
})

// Cloudinary adapter — returns GeneratedAdapter (no 'name' field)
const cloudinaryAdapter = () => ({
  generateURL: ({ filename: fname }: { filename: string }) => {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME
    return `https://res.cloudinary.com/${cloudName}/image/upload/gomathi-portfolio/${fname}`
  },
  handleUpload: async ({ data, file }: { data: any; file: { buffer: Buffer; mimeType: string; filename: string } }) => {
    const result = await new Promise<{ secure_url: string; public_id: string }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'gomathi-portfolio', resource_type: 'auto', public_id: file.filename.replace(/\.[^/.]+$/, '') },
        (error, result) => { if (error) reject(error); else resolve(result as any) },
      )
      stream.end(file.buffer)
    })
    return { ...data, url: result.secure_url, filename: result.public_id }
  },
  handleDelete: async ({ filename: fname }: { filename: string }) => {
    await cloudinary.uploader.destroy(`gomathi-portfolio/${fname}`)
  },
  staticHandler: async () => { /* Cloudinary serves files directly */ },
})

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { title: 'Gomathi Portfolio — Admin', description: 'Content management for Gomathi Muthu' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Users, Media, Experience, Activities, LessonPlans, Videos, CaseStudies, Qualifications, CPD, Downloads, ContactSubmissions],
  globals: [SiteSettings, HomePage, AboutPage],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: mongooseAdapter({ url: process.env.DATABASE_URI || '' }),
  sharp,
  plugins: [
    cloudStoragePlugin({
      collections: {
        media: {
          adapter: cloudinaryAdapter as any,
          disableLocalStorage: true,
          generateFileURL: ({ filename: fname }) =>
            `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/gomathi-portfolio/${fname}`,
        },
      },
    }),
  ],
  cors: [process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'].filter(Boolean),
  csrf: [process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'].filter(Boolean),
})
