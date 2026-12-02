
import type { Metadata } from 'next'
import { MedicalDisclaimer as MedicalDisclaimerFull } from '@/components/kynthai/legal/privacy-policy'
import { ErrorBoundary } from '@/components/kynthai/error-boundary'
import { StructuredData } from '@/components/structured-data'

export const metadata: Metadata = {
  title: 'Medical Disclaimer',
  description: 'Kynthai provides health information, not medical advice.',
  alternates: { canonical: 'https://kynthai.app/medical-disclaimer' },
  openGraph: {
    title: 'Medical Disclaimer — Kynthai',
    description: 'Kynthai provides health information, not medical advice.',
    url: 'https://kynthai.app/medical-disclaimer',
    siteName: 'Kynthai',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Kynthai medical disclaimer' }],
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical Disclaimer — Kynthai',
    description: 'Kynthai provides health information, not medical advice.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
}

export default function MedicalDisclaimerPage() {
  return (
    <>
      <StructuredData includeSiteIdentity={false} pathname="/medical-disclaimer" />
      <ErrorBoundary>
        <MedicalDisclaimerFull />
      </ErrorBoundary>
    </>
  )
}
