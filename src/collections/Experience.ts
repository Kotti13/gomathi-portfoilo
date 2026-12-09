import type { CollectionConfig } from 'payload'

export const Experience: CollectionConfig = {
  slug: 'experience',
  admin: {
    useAsTitle: 'role',
    defaultColumns: ['role', 'company', 'startYear', 'isCurrent', 'sortOrder'],
    description:
      'Professional experience entries shown in the timeline. Drag to reorder, or set Sort Order manually.',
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
      name: 'role',
      type: 'text',
      required: true,
      label: 'Job Title / Role',
      admin: {
        description: 'E.g. "Early Years Practitioner" or "SEND Learning Support Assistant"',
      },
    },
    {
      name: 'company',
      type: 'text',
      required: true,
      label: 'Organisation / Employer',
      admin: {
        description: 'Name of the school, nursery, or organisation.',
      },
    },
    {
      name: 'location',
      type: 'text',
      label: 'Location',
      admin: {
        description: 'City, country or "Remote". E.g. "Chennai, India"',
      },
    },
    {
      name: 'startYear',
      type: 'text',
      required: true,
      label: 'Start Year',
      admin: {
        description: 'E.g. "2018" or "Sep 2018"',
      },
    },
    {
      name: 'endYear',
      type: 'text',
      label: 'End Year',
      admin: {
        description: 'Leave blank if this is your current role.',
      },
    },
    {
      name: 'isCurrent',
      type: 'checkbox',
      label: 'Current Role',
      defaultValue: false,
      admin: {
        description: 'Check this if you are still in this role.',
      },
    },
    {
      name: 'introduction',
      type: 'textarea',
      label: 'Role Introduction',
      admin: {
        description: 'A short summary of this position (1–3 sentences).',
      },
    },
    {
      name: 'responsibilities',
      type: 'richText',
      label: 'Key Responsibilities',
      admin: {
        description: 'Use bullet points or a short list of your main responsibilities.',
      },
    },
    {
      name: 'highlights',
      type: 'array',
      label: 'Highlights / Achievements',
      admin: {
        description: 'Notable achievements or contributions in this role.',
      },
      fields: [
        {
          name: 'highlight',
          type: 'text',
          label: 'Highlight',
          required: true,
        },
      ],
    },
    {
      name: 'sortOrder',
      type: 'number',
      label: 'Sort Order',
      defaultValue: 0,
      admin: {
        description:
          'Lower numbers appear first. Set 1 for your most recent role, 2 for the next, etc.',
      },
    },
  ],
}
