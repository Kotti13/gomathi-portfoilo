import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: {
    group: 'Settings',
    description: 'Global site settings — name, contact info, social links, and branding.',
  },
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'siteTitle',
      type: 'text',
      defaultValue: 'Gomathi Muthu',
      label: 'Site Title',
      admin: { description: 'Used in the browser tab and SEO.' },
    },
    {
      name: 'siteDescription',
      type: 'textarea',
      label: 'Site Description',
      defaultValue:
        'Early Years Education Specialist and SEND Practitioner with expertise in inclusive learning, child development, and curriculum design.',
      admin: { description: 'Default SEO meta description for the website.' },
    },
    {
      name: 'profileName',
      type: 'text',
      defaultValue: 'Gomathi Muthu',
      label: 'Full Name',
    },
    {
      name: 'profileRole',
      type: 'text',
      defaultValue: 'Early Years & SEND Education Specialist',
      label: 'Professional Title',
      admin: { description: 'Shown in the hero, navigation, and footer.' },
    },
    {
      name: 'email',
      type: 'email',
      label: 'Contact Email',
      admin: { description: 'Shown on the contact page.' },
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Phone Number',
      admin: { description: 'Optional — shown on the contact page if provided.' },
    },
    {
      name: 'location',
      type: 'text',
      label: 'Location',
      defaultValue: 'India',
      admin: { description: 'E.g. "Chennai, India" or "Open to International Opportunities"' },
    },
    {
      name: 'linkedin',
      type: 'text',
      label: 'LinkedIn URL',
      admin: { description: 'Full URL: https://www.linkedin.com/in/your-profile' },
    },
    {
      name: 'cvFile',
      type: 'upload',
      relationTo: 'media',
      label: 'CV / Résumé File',
      admin: { description: 'Your current CV as a PDF. Used for the Download CV button.' },
    },
    {
      name: 'profileImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Profile Photo',
      admin: { description: 'Your professional headshot used in the hero and about page.' },
    },
    {
      name: 'socialImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Social Share Image',
      admin: {
        description:
          'Image shown when the website is shared on social media. Ideally 1200×630px.',
      },
    },
    {
      name: 'internationalStatement',
      type: 'textarea',
      label: 'International Opportunities Statement',
      defaultValue:
        'Open to teaching, consultancy, and curriculum development opportunities internationally, particularly in early years and inclusive education settings.',
      admin: {
        description: 'Shown in the International Opportunities section of the homepage.',
      },
    },
  ],
}
