import type { GlobalConfig } from 'payload'
import { HEADING_DEFAULTS } from '../lib/headings'

export const PageHeadings: GlobalConfig = {
  slug: 'page-headings',
  label: 'Page Headings',
  admin: {
    group: 'Pages',
    description:
      'Small label (badge), heading and intro text for each homepage section and each page header.',
  },
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: Object.entries(HEADING_DEFAULTS).map(([name, def]) => ({
    type: 'collapsible' as const,
    label: def.label,
    admin: { initCollapsed: true },
    fields: [
      {
        name,
        type: 'group' as const,
        label: false as const,
        fields: [
          { name: 'badge', type: 'text' as const, label: 'Small label (badge)' },
          ...('title' in def ? [{ name: 'title', type: 'text' as const, label: 'Heading' }] : []),
          ...('description' in def
            ? [{ name: 'description', type: 'textarea' as const, label: 'Intro text' }]
            : []),
        ],
      },
    ],
  })),
}
