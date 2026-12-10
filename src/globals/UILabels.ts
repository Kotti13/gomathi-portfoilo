import type { GlobalConfig } from 'payload'
import { UI_DEFAULTS } from '../lib/uiLabels'

const LONG = new Set(['sectionText', 'successText', 'privacyNote', 'placeholderMessage'])

export const UILabels: GlobalConfig = {
  slug: 'ui-labels',
  label: 'UI Labels',
  admin: {
    group: 'Pages',
    description: 'Menu, footer, button and contact-form text used across the whole site.',
  },
  access: { read: () => true, update: ({ req }) => Boolean(req.user) },
  fields: Object.entries(UI_DEFAULTS).map(([group, fields]) => ({
    type: 'collapsible' as const,
    label: (fields as any)._label as string,
    admin: { initCollapsed: true },
    fields: [
      {
        name: group,
        type: 'group' as const,
        label: false as const,
        fields: Object.keys(fields)
          .filter((k) => k !== '_label')
          .map((k) => ({
            name: k,
            type: (LONG.has(k) ? 'textarea' : 'text') as 'text' | 'textarea',
            label: k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase()),
          })),
      },
    ],
  })) as any,
}
