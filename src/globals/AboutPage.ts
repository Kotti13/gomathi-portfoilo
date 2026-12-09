import type { GlobalConfig } from 'payload'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  admin: {
    group: 'Pages',
    description: 'About page content — introduction, philosophy, and professional focus.',
  },
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Page Title',
      defaultValue: 'About Me',
    },
    {
      name: 'introduction',
      type: 'richText',
      label: 'Introduction',
      admin: {
        description: 'Opening paragraphs — who you are and your professional story.',
      },
    },
    {
      name: 'journeyText',
      type: 'richText',
      label: 'My Journey',
      admin: {
        description: 'Narrative of your professional journey and what led you to this work.',
      },
    },
    {
      name: 'currentFocus',
      type: 'richText',
      label: 'Current Focus',
      admin: {
        description: 'What you are currently working on or focusing on professionally.',
      },
    },
    {
      name: 'philosophy',
      type: 'richText',
      label: 'Professional Philosophy',
      admin: {
        description: 'Your approach to education, learning, and child development.',
      },
    },
    {
      name: 'keyStrengths',
      type: 'array',
      label: 'Key Strengths',
      fields: [
        {
          name: 'strength',
          type: 'text',
          required: true,
          label: 'Strength',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
        },
        {
          name: 'icon',
          type: 'text',
          label: 'Icon Name',
          admin: { description: 'Lucide icon name, e.g. "Heart", "BookOpen", "Users"' },
        },
      ],
    },
    {
      name: 'profileImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Profile Photo',
    },
    {
      name: 'approachTitle',
      type: 'text',
      label: 'Approach Section Title',
      defaultValue: 'My Approach to Learning',
    },
    {
      name: 'approachText',
      type: 'richText',
      label: 'Approach to Learning',
    },
  ],
}
