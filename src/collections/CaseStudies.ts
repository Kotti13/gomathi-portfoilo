import type { CollectionConfig } from 'payload'

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'isAnonymised', '_status'],
    description:
      'Case studies showing your impact on individual children\'s learning. All case studies must be anonymised unless explicit written consent has been obtained.',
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
      name: 'privacyReminder',
      type: 'ui',
      label: '🔒 Privacy Reminder',
      admin: {
        components: {},
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Case Study Title',
      admin: {
        description: 'E.g. "Supporting a Child with Communication Delay" (no real names)',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      label: 'URL Slug',
      unique: true,
      index: true,
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Cover Image',
      admin: {
        description: 'Use a symbolic/contextual image — not an identifiable photo of a child.',
      },
    },
    {
      name: 'isAnonymised',
      type: 'checkbox',
      label: 'Confirmed: This case study is fully anonymised',
      defaultValue: true,
      admin: {
        description:
          'Check this to confirm you have removed all identifying information about the child/children involved.',
      },
    },
    {
      name: 'consentNote',
      type: 'textarea',
      label: 'Consent Note (admin only)',
      admin: {
        description:
          'Internal note about consent obtained. This is NOT published on the website — for your records only.',
      },
    },
    {
      name: 'context',
      type: 'richText',
      label: 'Context',
      admin: {
        description: 'Background: the setting, age group, and relevant context.',
      },
    },
    {
      name: 'challenge',
      type: 'richText',
      label: 'Challenge',
      admin: {
        description: 'What challenge, barrier, or need was identified?',
      },
    },
    {
      name: 'approach',
      type: 'richText',
      label: 'Approach',
      admin: {
        description: 'What strategies, interventions, or activities did you use?',
      },
    },
    {
      name: 'adaptation',
      type: 'richText',
      label: 'Adaptation',
      admin: {
        description: 'How did you adapt your approach to meet individual needs?',
      },
    },
    {
      name: 'outcome',
      type: 'richText',
      label: 'Outcome',
      admin: {
        description: 'What was the result? What progress or change was observed?',
      },
    },
    {
      name: 'reflection',
      type: 'richText',
      label: 'Reflection',
      admin: {
        description: 'What did you learn from this experience?',
      },
    },
    {
      name: 'supportingMedia',
      type: 'array',
      label: 'Supporting Images / Documents',
      admin: {
        description:
          'Only include anonymised, consented supporting material. No identifying photos of children.',
      },
      fields: [
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
        },
      ],
    },
  ],
}
