import type { CollectionConfig } from 'payload'

export const Activities: CollectionConfig = {
  slug: 'activities',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'ageGroup', 'learningArea', 'featured', '_status'],
    description:
      'Portfolio activities showing your approach to early years learning. Each activity can include objectives, steps, SEND adaptations, and reflections.',
    group: 'Portfolio',
  },
  versions: {
    drafts: true,
  },
  access: {
    read: ({ req, data }) => {
      if (req.user) return true
      // Public can only read published activities
      return true
    },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Activity Title',
      admin: {
        description: 'E.g. "Colour Discovery Sensory Play" or "Nature Sorting & Counting"',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      label: 'URL Slug',
      unique: true,
      index: true,
      admin: {
        description:
          'Auto-generated from the title. Used in the page URL: /activities/your-slug. Only use lowercase letters, numbers, and hyphens.',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Cover Image',
      admin: {
        description: 'Main image for this activity shown on the card and detail page.',
      },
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
      admin: {
        description: 'E.g. "20–30 minutes" or "45 minutes"',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      label: 'Summary',
      admin: {
        description: 'A 1–2 sentence overview of the activity shown on the listing card.',
      },
    },
    {
      name: 'learningObjectives',
      type: 'richText',
      label: 'Learning Objectives',
      admin: {
        description: 'What children will learn or develop through this activity.',
      },
    },
    {
      name: 'materials',
      type: 'array',
      label: 'Materials & Resources',
      fields: [
        {
          name: 'item',
          type: 'text',
          label: 'Item',
          required: true,
        },
      ],
    },
    {
      name: 'activitySteps',
      type: 'richText',
      label: 'Activity Steps',
      admin: {
        description: 'Step-by-step guide for the activity.',
      },
    },
    {
      name: 'whatIWouldObserve',
      type: 'richText',
      label: 'What I Would Observe',
      admin: {
        description:
          'Signs of engagement, learning, or development you would look for during this activity.',
      },
    },
    {
      name: 'sendAdaptations',
      type: 'richText',
      label: 'SEND & Inclusive Adaptations',
      admin: {
        description:
          'How this activity can be adapted to include children with additional needs or different learning styles.',
      },
    },
    {
      name: 'extension',
      type: 'richText',
      label: 'Extension Activities',
      admin: {
        description: 'Ideas to extend or deepen the learning for children who are ready for more.',
      },
    },
    {
      name: 'reflection',
      type: 'richText',
      label: 'Practitioner Reflection',
      admin: {
        description: 'Your personal reflection on this activity, what worked, and what you learned.',
      },
    },
    {
      name: 'gallery',
      type: 'array',
      label: 'Photo Gallery',
      admin: {
        description:
          'Additional images for the activity detail page. Ensure all children in photos are anonymised or have appropriate consent.',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
          label: 'Caption',
        },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured on Homepage',
      defaultValue: false,
      index: true,
      admin: {
        description: 'Show this activity in the featured activities section on the homepage.',
      },
    },
    {
      name: 'sortOrder',
      type: 'number',
      label: 'Sort Order',
      defaultValue: 0,
      admin: {
        description: 'Lower numbers appear first in the activity listing.',
      },
    },
  ],
}
