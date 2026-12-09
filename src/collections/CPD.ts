import type { CollectionConfig } from 'payload'

export const CPD: CollectionConfig = {
  slug: 'cpd',
  admin: {
    useAsTitle: 'courseName',
    defaultColumns: ['courseName', 'status', 'provider', 'completionDate', 'featured'],
    description:
      'Continuous Professional Development courses. Move from "Planned" to "Completed" when you finish a course and add your certificate.',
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
      name: 'courseName',
      type: 'text',
      required: true,
      label: 'Course Name',
    },
    {
      name: 'status',
      type: 'select',
      label: 'Status',
      required: true,
      defaultValue: 'planned',
      index: true,
      options: [
        { label: '📅 Planned', value: 'planned' },
        { label: '✅ Completed', value: 'completed' },
      ],
      admin: {
        description:
          'Change to "Completed" when you finish the course and add the certificate below.',
      },
    },
    {
      name: 'provider',
      type: 'text',
      label: 'Provider / Organisation',
    },
    {
      name: 'completionDate',
      type: 'date',
      label: 'Completion Date',
      admin: {
        date: { pickerAppearance: 'monthOnly', displayFormat: 'MMM yyyy' },
        condition: (data) => data.status === 'completed',
        description: 'When did you complete this course?',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      admin: {
        description: 'What did this course cover? What did you learn?',
      },
    },
    {
      name: 'certificate',
      type: 'upload',
      relationTo: 'media',
      label: 'Certificate',
      admin: {
        condition: (data) => data.status === 'completed',
        description: 'Upload your completion certificate here.',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured',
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
