import type { CollectionConfig } from 'payload'

export const Qualifications: CollectionConfig = {
  slug: 'qualifications',
  admin: {
    useAsTitle: 'qualification',
    defaultColumns: ['qualification', 'institution', 'completionYear', 'featured'],
    description: 'Educational qualifications and certifications.',
    group: 'About',
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'qualification',
      type: 'text',
      required: true,
      label: 'Qualification Title',
      admin: {
        description:
          'E.g. "Bachelor of Arts in Education" or "Level 3 Award in Childcare and Education"',
      },
    },
    {
      name: 'institution',
      type: 'text',
      required: true,
      label: 'Institution / Awarding Body',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      admin: {
        description: 'Brief description of what this qualification covers.',
      },
    },
    {
      name: 'completionYear',
      type: 'text',
      label: 'Year Completed',
      admin: { description: 'E.g. "2019" or "2019–2021"' },
    },
    {
      name: 'certificate',
      type: 'upload',
      relationTo: 'media',
      label: 'Certificate File',
      admin: {
        description: 'Upload a PDF or image of your certificate.',
      },
    },
    {
      name: 'certificateThumbnail',
      type: 'upload',
      relationTo: 'media',
      label: 'Certificate Thumbnail Image',
      admin: {
        description: 'A preview image of the certificate (shown on the qualifications card).',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured on Homepage',
      defaultValue: false,
      index: true,
    },
    {
      name: 'sortOrder',
      type: 'number',
      label: 'Sort Order',
      defaultValue: 0,
    },
  ],
}
