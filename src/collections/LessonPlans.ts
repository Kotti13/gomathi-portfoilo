import type { CollectionConfig } from 'payload'

export const LessonPlans: CollectionConfig = {
  slug: 'lesson-plans',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'ageGroup', 'learningArea', 'featured', '_status'],
    description: 'Lesson plans demonstrating your planning and curriculum development skills.',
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
      label: 'Lesson Plan Title',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      label: 'URL Slug',
      unique: true,
      index: true,
      admin: {
        description: 'E.g. "storytelling-through-movement" — used in the URL.',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Cover Image',
    },
    {
      name: 'ageGroup',
      type: 'select',
      label: 'Age Group',
      index: true,
      options: [
        { label: 'Under 2s', value: 'under-2' },
        { label: '2–3 Years', value: '2-3' },
        { label: '3–4 Years', value: '3-4' },
        { label: '4–5 Years', value: '4-5' },
        { label: '5–7 Years', value: '5-7' },
        { label: 'Mixed Ages', value: 'mixed' },
      ],
    },
    {
      name: 'learningArea',
      type: 'select',
      label: 'Learning Area',
      index: true,
      options: [
        { label: 'Communication & Language', value: 'communication' },
        { label: 'Mathematics', value: 'mathematics' },
        { label: 'Physical Development', value: 'physical-development' },
        { label: 'Creative Arts', value: 'creative' },
        { label: 'Understanding the World', value: 'understanding-world' },
        { label: 'Personal, Social & Emotional Development (PSED)', value: 'psed' },
        { label: 'Literacy', value: 'literacy' },
        { label: 'SEND Support', value: 'send' },
      ],
    },
    {
      name: 'duration',
      type: 'text',
      label: 'Duration',
      admin: { description: 'E.g. "30 minutes" or "1 hour"' },
    },
    {
      name: 'summary',
      type: 'textarea',
      label: 'Short Summary',
      admin: { description: 'Shown on the lesson plan card (1–2 sentences).' },
    },
    {
      name: 'learningObjective',
      type: 'richText',
      label: 'Learning Objective',
    },
    {
      name: 'resources',
      type: 'richText',
      label: 'Resources & Materials',
    },
    {
      name: 'warmUp',
      type: 'richText',
      label: 'Introduction / Warm-Up',
    },
    {
      name: 'mainActivity',
      type: 'richText',
      label: 'Main Activity',
    },
    {
      name: 'differentiation',
      type: 'richText',
      label: 'Differentiation',
      admin: {
        description: 'How the activity is adjusted for different ability levels.',
      },
    },
    {
      name: 'sendAdaptations',
      type: 'richText',
      label: 'SEND Adaptations',
      admin: {
        description: 'Specific adaptations to include children with additional needs.',
      },
    },
    {
      name: 'adultInteraction',
      type: 'richText',
      label: 'Adult Interaction & Key Questions',
      admin: {
        description: 'Suggested questions and how adults can support learning.',
      },
    },
    {
      name: 'observationAssessment',
      type: 'richText',
      label: 'Observation & Assessment',
      admin: {
        description: 'What to look for and how to assess learning outcomes.',
      },
    },
    {
      name: 'extensionActivity',
      type: 'richText',
      label: 'Extension Activity',
    },
    {
      name: 'reflection',
      type: 'richText',
      label: 'Reflection',
    },
    {
      name: 'downloadablePDF',
      type: 'upload',
      relationTo: 'media',
      label: 'Downloadable PDF',
      admin: {
        description: 'Optional: Upload a PDF version of this lesson plan.',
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
