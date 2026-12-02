import { Metadata } from 'next'
import { PricingPage } from '@/components/kynthai/pricing-page'
import { ErrorBoundary } from '@/components/kynthai/error-boundary'
import { StructuredData } from '@/components/structured-data'

export const metadata: Metadata = {
  title: 'Pricing (2026)',
  description: 'Kynthai pricing plans — Free, Plus and Family Pro health management plans for families managing care together. Secure card and ACH billing.',
  alternates: { canonical: 'https://kynthai.app/pricing' },
  openGraph: {
    title: 'Kynthai Pricing — AI Health Plans for Connected Family Care (2026)',
    description: 'Free, Plus ($19.99/mo or $119/yr), Family Pro ($39.99/mo or $249/yr) with secure card and ACH billing. AI health plans for families managing care together.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kynthai Pricing — AI Health Plans for Connected Family Care (2026)',
    description: 'Free, Plus ($19.99/mo or $119/yr), Family Pro ($39.99/mo or $249/yr) with secure card and ACH billing. AI health plans for families managing care together.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
}

export default function PricingRoutePage() {
  return (
    <>
      <StructuredData includeSiteIdentity={false} pathname="/pricing" />
      <ErrorBoundary>
        <PricingPage />
      </ErrorBoundary>
    </>
  )
}
