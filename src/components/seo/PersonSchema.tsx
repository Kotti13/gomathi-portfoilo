import React from 'react'

interface PersonSchemaProps {
  settings: any
}

export function PersonSchema({ settings }: PersonSchemaProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: settings?.profileName || 'Gomathi Muthu',
    jobTitle: settings?.profileRole || 'Early Years & SEND Education Specialist',
    url: siteUrl,
    ...(settings?.email && { email: settings.email }),
    ...(settings?.linkedin && {
      sameAs: [settings.linkedin],
    }),
    ...(settings?.location && {
      address: {
        '@type': 'PostalAddress',
        addressLocality: settings.location,
      },
    }),
    knowsAbout: [
      'Early Years Education',
      'SEND Support',
      'Inclusive Learning',
      'Child Development',
      'EYFS Framework',
      'Curriculum Development',
      'Teacher Development',
      'Learning Support',
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
