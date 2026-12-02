import type { Metadata } from 'next'
import Link from 'next/link'
import { StructuredData } from '@/components/structured-data'

export const metadata: Metadata = {
  title: 'About Kynthai — family health app and company (2026)',
  description:
    'Kynthai is a family health app by Kynthai LLC: shared medication reminders, AI health checks, doctor consults and lab bookings for up to four family members.',
  alternates: { canonical: 'https://kynthai.app/about' },
  openGraph: {
    title: 'About Kynthai — Family Health Management (2026)',
    description:
      'Kynthai is a health companion for patients, families, doctors, and labs — medication reminders, care coordination, and clear clinical alerts.',
    url: 'https://kynthai.app/about',
    siteName: 'Kynthai',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Kynthai' }],
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Kynthai — Family Health Management (2026)',
    description:
      'Kynthai is a health companion for patients, families, doctors, and labs — medication reminders, care coordination, and clear clinical alerts.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
}

const FACTS = [
  ['Product', 'Kynthai — family health management app (web and Android)'],
  ['Operated by', 'Kynthai LLC, a Missouri limited liability company'],
  ['Location', '117 S Lexington St, Suite 100, Harrisonville, Missouri 64701, United States'],
