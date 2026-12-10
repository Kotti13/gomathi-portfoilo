import type { GlobalConfig } from 'payload'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  admin: {
    group: 'Pages',
    description:
      'Controls the homepage content including the hero section, statistics, and featured content.',
  },
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    // ── Hero ─────────────────────────────────────────────────────────────
    {
      type: 'collapsible',
      label: '🦸 Hero Section',
      fields: [
        {
          name: 'heroEyebrow',
          type: 'text',
          label: 'Eyebrow Text',
          defaultValue: 'Education Professional',
          admin: { description: 'Small label above the main headline. E.g. "Education Professional"' },
        },
        {
          name: 'heroTitle',
          type: 'text',
          label: 'Hero Headline',
          defaultValue: 'Gomathi Muthu',
          admin: { description: 'The large name/title in the hero.' },
        },
        {
          name: 'heroSubtitle',
          type: 'text',
          label: 'Hero Subtitle',
          defaultValue: 'Early Years & SEND Specialist',
        },
        {
          name: 'heroDescription',
          type: 'textarea',
          label: 'Hero Description',
          defaultValue:
            'Dedicated to creating inclusive, nurturing learning environments where every child can thrive. Specialising in Early Years Education, SEND support, and child-centred curriculum design.',
        },
        {
          name: 'heroPrimaryCTA',
          type: 'text',
          label: 'Primary Button Text',
          defaultValue: 'Explore Portfolio',
        },
        {
          name: 'heroSecondaryCTA',
          type: 'text',
          label: 'Secondary Button Text',
          defaultValue: 'Download CV',
        },
        {
          name: 'heroImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Hero Image',
        },
      ],
    },
    // ── Statistics ───────────────────────────────────────────────────────
    {
      type: 'collapsible',
      label: '📊 Statistics / At a Glance',
      fields: [
        {
          name: 'statistics',
          type: 'array',
          label: 'Statistics',
          admin: {
            description: 'Key numbers/achievements shown at a glance. E.g. "5+ Years Experience"',
          },
          fields: [
            {
              name: 'value',
              type: 'text',
              required: true,
              label: 'Value',
              admin: { description: 'E.g. "5+" or "200+"' },
            },
            {
              name: 'label',
              type: 'text',
              required: true,
              label: 'Label',
              admin: { description: 'E.g. "Years Experience"' },
            },
            {
              name: 'icon',
              type: 'text',
              label: 'Icon Name',
              admin: {
                description: 'Lucide icon name (optional). E.g. "GraduationCap", "Heart", "Star"',
              },
            },
          ],
        },
      ],
    },
    // ── Introduction ─────────────────────────────────────────────────────
    {
      type: 'collapsible',
      label: '📝 Introduction Section',
      fields: [
        {
          name: 'introTitle',
          type: 'text',
          label: 'Introduction Heading',
          defaultValue: 'Putting children at the heart of every decision',
        },
        {
          name: 'introText',
          type: 'richText',
          label: 'Introduction Text',
        },
      ],
    },
    // ── Hero tags ────────────────────────────────────────────────────────
    {
      type: 'collapsible',
      label: '🏷️ Hero Tags',
      fields: [
        {
          name: 'heroTags',
          type: 'array',
          label: 'Tags shown on the hero card',
          fields: [{ name: 'tag', type: 'text', required: true, label: 'Tag' }],
        },
      ],
    },
    // ── Areas of expertise ───────────────────────────────────────────────
    {
      type: 'collapsible',
      label: '🎯 Areas of Expertise',
      fields: [
        { name: 'specialismBadge', type: 'text', label: 'Badge', defaultValue: 'What I Do' },
        { name: 'specialismTitle', type: 'text', label: 'Heading', defaultValue: 'Areas of Expertise' },
        {
          name: 'specialisms',
          type: 'array',
          label: 'Expertise Cards',
          fields: [
            { name: 'title', type: 'text', required: true, label: 'Title' },
            { name: 'description', type: 'textarea', label: 'Description' },
          ],
        },
      ],
    },
    // ── Values ───────────────────────────────────────────────────────────
    {
      type: 'collapsible',
      label: '💫 Professional Values',
      fields: [
        {
          name: 'valuesTitle',
          type: 'text',
          label: 'Values Heading',
          defaultValue: 'What I Believe',
        },
        {
          name: 'values',
          type: 'array',
          label: 'Values',
          fields: [
            {
              name: 'value',
              type: 'text',
              required: true,
              label: 'Value',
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
            },
          ],
        },
      ],
    },
    // ── CTA ──────────────────────────────────────────────────────────────
    {
      type: 'collapsible',
      label: '📥 Download / Portfolio CTA',
      fields: [
        {
          name: 'ctaTitle',
          type: 'text',
          label: 'CTA Heading',
          defaultValue: 'Ready to explore the full portfolio?',
        },
        {
          name: 'ctaDescription',
          type: 'textarea',
          label: 'CTA Description',
          defaultValue:
            'Download my CV, browse lesson plans, activities, and case studies to see my approach in action.',
        },
        {
          name: 'ctaPrimaryText',
          type: 'text',
          label: 'Primary CTA Button',
          defaultValue: 'Download CV',
        },
        {
          name: 'ctaSecondaryText',
          type: 'text',
          label: 'Secondary CTA Button',
          defaultValue: 'View Downloads',
        },
      ],
    },
  ],
}
