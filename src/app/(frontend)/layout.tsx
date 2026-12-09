import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../globals.css'
import { Navigation } from '@/components/navigation/Navigation'
import { Footer } from '@/components/layout/Footer'
import { getSiteSettings } from '@/lib/payload-api'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
})

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title: {
      template: `%s — ${settings?.siteTitle || 'Gomathi Muthu'}`,
      default: settings?.siteTitle || 'Gomathi Muthu — Early Years & SEND Specialist',
    },
    description:
      settings?.siteDescription ||
      'Early Years Education Specialist and SEND Practitioner. Dedicated to inclusive, child-centred learning environments.',
    openGraph: {
      type: 'website',
      locale: 'en_GB',
      siteName: settings?.siteTitle || 'Gomathi Muthu',
    },
    twitter: {
      card: 'summary_large_image',
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings()

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <style>{`
          :root {
            --font-sans: ${inter.style.fontFamily}, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }
        `}</style>
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navigation settings={settings} />

        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        <Footer settings={settings} />
      </body>
    </html>
  )
}
