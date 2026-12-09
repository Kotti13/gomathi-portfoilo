import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    tokenExpiration: 7200, // 2 hours
    cookies: {
      secure: true,
      sameSite: 'Lax',
    },
  },
  admin: {
    useAsTitle: 'email',
    description: 'Administrator accounts. Do not create public user accounts here.',
    group: 'Administration',
  },
  // Prevent public registration — only admins can create users
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Full Name',
      admin: {
        description: 'Your full name as it appears in the admin panel.',
      },
    },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'admin',
      options: [{ label: 'Administrator', value: 'admin' }],
      admin: {
        description: 'User role. Only Administrator is supported.',
      },
    },
  ],
}
