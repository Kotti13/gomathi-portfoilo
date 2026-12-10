import type { Metadata } from 'next'
import { Questrial } from 'next/font/google'
import '../globals.css'
import { Navigation } from '@/components/navigation/Navigation'
import { Footer } from '@/components/layout/Footer'
import { ScrollAnimations } from '@/components/layout/ScrollAnimations'
import { getSiteSettings, getUILabels } from '@/lib/payload-api'
import { UILabelsProvider } from '@/components/providers/UILabelsProvider'

// Questrial — exact font used in Fidora
const questrial = Questrial({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-questrial',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title: {
      template: `%s | ${settings?.siteTitle || 'Gomathi Muthu'}`,
      default: settings?.siteTitle || 'Gomathi Muthu — Early Years & SEND Specialist',
    },
    description:
      settings?.siteDescription ||
      'Early Years Education Specialist and SEND Practitioner.',
    openGraph: {
      type: 'website',
      locale: 'en_GB',
      siteName: settings?.siteTitle || 'Gomathi Muthu',
    },
    robots: { index: true, follow: true },
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [settings, ui] = await Promise.all([getSiteSettings(), getUILabels()])

  return (
    <html lang="en" className={questrial.variable}>
      <head>
        <style>{`
          html, body {
            font-family: var(--font-questrial), 'Questrial', sans-serif;
          }
        `}</style>
      </head>
      <body>
        <UILabelsProvider value={ui}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <ScrollAnimations />
        <Navigation settings={settings} initialTheme="transparent" />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer settings={settings} />
        </UILabelsProvider>
      </body>
    </html>
  )
}
