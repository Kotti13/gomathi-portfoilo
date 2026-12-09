import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    useAsTitle: 'alt',
    description:
      'Central media library. Images, PDFs, and short videos are stored here and served from Cloudflare R2.',
    group: 'Media',
  },
  access: {
    // Public can read media (portfolio images, PDFs, etc.)
    read: () => true,
    // Only authenticated admins can upload/delete
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Alt Text',
      admin: {
        description:
          'Describe what is in this image for screen readers and SEO. E.g. "Gomathi leading a sensory play session with 3-year-olds"',
      },
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Caption',
      admin: {
        description: 'Optional caption displayed below the image on the website.',
      },
    },
    {
      name: 'category',
      type: 'select',
      label: 'Category',
      options: [
        { label: 'Profile Photo', value: 'profile' },
        { label: 'Activity', value: 'activity' },
        { label: 'Lesson Plan', value: 'lesson-plan' },
        { label: 'Certificate', value: 'certificate' },
        { label: 'Case Study', value: 'case-study' },
        { label: 'Video Thumbnail', value: 'video-thumbnail' },
        { label: 'Decorative', value: 'decorative' },
        { label: 'Document', value: 'document' },
        { label: 'Other', value: 'other' },
      ],
      admin: {
        description: 'Helps organise the media library.',
      },
    },
    {
      name: 'isPrivate',
      type: 'checkbox',
      label: 'Private / Restricted',
      defaultValue: false,
      admin: {
        description:
          'Mark as private if this file should NOT be publicly accessible (e.g. sensitive documents). Note: public delivery is configured at the storage level — this flag is informational for now.',
      },
    },
  ],
  upload: {
    // crop and focalPoint not supported on Cloudflare Workers (no sharp)
    crop: false,
    focalPoint: false,
    mimeTypes: [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/avif',
      'image/gif',
      'image/svg+xml',
      'application/pdf',
      'video/mp4',
      'video/webm',
    ],
    // Recommend using YouTube/Vimeo for large videos
    // Max 50MB for images/PDFs, 100MB for short video clips
    // (enforce at infra level; Payload itself uses this as a hint)
  },
}
