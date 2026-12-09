import type { CollectionConfig } from 'payload'

export const Videos: CollectionConfig = {
  slug: 'videos',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'videoSource', 'featured', '_status'],
    description:
      'Video portfolio. For long videos, use YouTube or Vimeo. Short clips (under 100MB) can be uploaded directly.',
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
      label: 'Video Title',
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
      name: 'description',
      type: 'textarea',
      label: 'Description',
    },
    {
      name: 'videoSource',
      type: 'select',
      label: 'Video Source',
      required: true,
      options: [
        { label: 'YouTube', value: 'youtube' },
        { label: 'Vimeo', value: 'vimeo' },
        { label: 'Uploaded File', value: 'upload' },
      ],
      admin: {
        description:
          '💡 Recommendation: Use YouTube or Vimeo for longer videos to save storage and improve performance.',
      },
    },
    {
      name: 'externalUrl',
      type: 'text',
      label: 'YouTube / Vimeo URL',
      admin: {
        description: 'Paste the full YouTube or Vimeo video URL here.',
        condition: (data) => data.videoSource === 'youtube' || data.videoSource === 'vimeo',
      },
    },
    {
      name: 'uploadedVideo',
      type: 'upload',
      relationTo: 'media',
      label: 'Uploaded Video File',
      admin: {
        description:
          '⚠️ Short clips only (recommended under 50MB). For longer recordings, use YouTube or Vimeo instead.',
        condition: (data) => data.videoSource === 'upload',
      },
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      label: 'Thumbnail Image',
      admin: {
        description:
          'Cover image shown before the video plays. Required for a good user experience.',
      },
    },
    {
      name: 'duration',
      type: 'text',
      label: 'Duration',
      admin: { description: 'E.g. "3:45" or "12 minutes"' },
    },
    {
      name: 'objective',
      type: 'textarea',
      label: 'Learning Objective / Purpose',
      admin: {
        description: 'What does this video demonstrate about your practice?',
      },
    },
    {
      name: 'whatIWouldObserve',
      type: 'richText',
      label: 'What I Would Observe',
    },
    {
      name: 'adaptation',
      type: 'richText',
      label: 'SEND / Inclusive Adaptation',
    },
    {
      name: 'reflection',
      type: 'richText',
      label: 'Reflection',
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
