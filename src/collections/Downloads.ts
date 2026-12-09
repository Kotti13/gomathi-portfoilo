import type { CollectionConfig } from 'payload'

export const Downloads: CollectionConfig = {
  slug: 'downloads',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'category', '_status'],
    description: 'Downloadable documents available on the Downloads page.',
    group: 'Portfolio',
  },
  versions: {
    drafts: true,
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Document Title',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      admin: { description: 'Brief description of the document.' },
    },
    {
      name: 'category',
      type: 'select',
      label: 'Category',
      required: true,
      index: true,
      options: [
        { label: 'CV / Résumé', value: 'cv' },
        { label: 'Lesson Plans', value: 'lesson-plans' },
        { label: 'Activities', value: 'activities' },
        { label: 'Certificates', value: 'certificates' },
        { label: 'Portfolio Documents', value: 'portfolio' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'File',
      admin: {
        description: 'Upload the document (PDF recommended).',
      },
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      label: 'Thumbnail Preview',
      admin: {
        description: 'Optional preview image for the download card.',
      },
    },
  ],
}
