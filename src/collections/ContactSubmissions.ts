import type { CollectionConfig } from 'payload'

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'subject', 'createdAt'],
    description:
      'Messages sent through the contact form. These are private and never shown publicly.',
    group: 'Administration',
  },
  // Strictly private — only admin can read
  access: {
    read: ({ req }) => Boolean(req.user),
    create: () => true, // Allow public form submissions
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Name',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      label: 'Email',
    },
    {
      name: 'subject',
      type: 'text',
      label: 'Subject',
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
      label: 'Message',
    },
    {
      name: 'source',
      type: 'text',
      label: 'Source Page',
      admin: { description: 'Which page the form was submitted from.' },
    },
    {
      name: 'honeypot',
      type: 'text',
      label: 'Honeypot (spam check)',
      admin: {
        hidden: true,
        description: 'If this field has a value, the submission is spam.',
      },
    },
  ],
}
