import type { FaqEntry } from '@/components/kynthai/faq-data'

/**
 * StructuredData — Server Component.
 *
 * Site identity is rendered once from the root layout. Page-specific WebPage,
 * breadcrumb, and FAQ schema are supplied by the route that owns the content.
 * Keeping FAQ data route-local prevents unrelated pages from advertising FAQs
 * they do not visibly contain.
 */

const BASE_URL = 'https://kynthai.app'

// Only list profiles that actually exist. Empty until official social profiles
// are live; never invent or infer social URLs.
const SOCIAL_PROFILES = [] as const

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  name: 'Kynthai',
  url: BASE_URL,
  inLanguage: 'en',
  publisher: { '@id': `${BASE_URL}/#organization` },
} as const

const WEBAPP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  '@id': `${BASE_URL}/#webapp`,
  name: 'Kynthai',
  alternateName: 'Kynthai Health',
  description:
    "Your family's connected health companion — medication reminder app with smart reminders, doctor consultations, lab tests, and family care.",
  url: BASE_URL,
  applicationCategory: 'HealthApplication',
  operatingSystem: 'iOS, Android, Web',
  softwareVersion: '2.0.0',
  offers: [
    { '@type': 'Offer', name: 'Free Plan', price: '0', priceCurrency: 'USD' },
    {
      '@type': 'Offer',
      name: 'Individual Plan',
      price: '19.99',
      priceCurrency: 'USD',
      billingIncrement: 'P1M',
    },
    {
      '@type': 'Offer',
      name: 'Family Plan',
      price: '39.99',
      priceCurrency: 'USD',
      billingIncrement: 'P1M',
    },
  ],
  availableOnDemand: true,
  inLanguage: ['en'],
  author: { '@id': `${BASE_URL}/#organization` },
  publisher: { '@id': `${BASE_URL}/#organization` },
} as const

const SOFTWARE_APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${BASE_URL}/#software`,
  name: 'Kynthai',
  applicationCategory: 'HealthApplication',
  applicationSubCategory: 'Family Health Management',
  operatingSystem: 'iOS, Android, Web',
  softwareVersion: '2.0.0',
  description:
    "Kynthai is a medication reminder app — privacy-first family health app with smart medication reminders, doctor consultations, lab test booking, and AI-guided health information.",
  url: BASE_URL,
  downloadUrl: `${BASE_URL}/download`,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Free to start; paid plans available.',
  },
  featureList: [
    'Smart medication reminders',
    'Doctor consultations',
    'Lab test booking',
    'Family health management',
    'AI health information',
    'Privacy-first data handling',
  ],
  author: { '@id': `${BASE_URL}/#organization` },
  publisher: { '@id': `${BASE_URL}/#organization` },
} as const

// One canonical organization entity. Kynthai is a health-management company;
// this does not claim that Kynthai itself is a hospital or licensed provider.
const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${BASE_URL}/#organization`,
  name: 'Kynthai',
  legalName: 'Kynthai LLC',
  description:
    'Kynthai is a medication reminder app that connects patients, families, doctors, and labs in one privacy-first care experience across supported markets.',
  url: BASE_URL,
  logo: `${BASE_URL}/icon-512.png`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Harrisonville',
    addressRegion: 'MO',
    addressCountry: 'US',
  },
  founder: {
    '@type': 'Person',
    name: 'Chirag Koshti',
  },
  brand: {
    '@type': 'Brand',
    name: 'Kynthai',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'support@kynthai.app',
      availableLanguage: ['English'],
    },
    {
      '@type': 'ContactPoint',
      contactType: 'privacy',
      email: 'privacy@kynthai.app',
      availableLanguage: ['English'],
    },
  ],
  foundingDate: '2025',
  slogan: "Your family's health, connected.",
  areaServed: 'Worldwide',
  serviceType: [
    'Medication reminders',
    'Medication adherence tracking',
    'Doctor consultations',
    'Lab test booking',
    'Family health management',
    'AI health information',
  ],
  sameAs: ['https://www.linkedin.com/company/kynthai/'],
  knowsAbout: [
    'Medication Adherence',
    'Family Health Management',
    'AI Health Assistant',
    'Telemedicine',
    'Lab Test Booking',
    'Privacy-first Healthcare',
  ],
} as const

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return ''
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`
  return path.endsWith('/') ? path.slice(0, -1) : path
}

function breadcrumbSchema(pathname: string) {
  const normalizedPath = normalizePathname(pathname)
  const parts = normalizedPath.split('/').filter(Boolean)
  const items = parts.map((part, i) => ({
    '@type': 'ListItem' as const,
    position: i + 2,
    name: part
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' '),
    item: `${BASE_URL}/${parts.slice(0, i + 1).join('/')}`,
  }))

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList' as const,
    '@id': `${BASE_URL}${normalizedPath || '/'}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem' as const, position: 1, name: 'Home', item: BASE_URL },
      ...items,
    ],
  }
}

const WEBPAGE_TITLES: Record<string, string> = {
  '/': "Kynthai — Medication Reminder App for Families | Pill & Medicine Tracker",
  '/about': 'About Kynthai',
  '/features': 'Kynthai features',
  '/pricing': 'Kynthai pricing',
  '/download': 'Download Kynthai for Android',
  '/faq': 'Frequently asked questions — Kynthai',
  '/contact': 'Contact Kynthai',
  '/medical-disclaimer': 'Medical disclaimer — Kynthai',
}

const WEBPAGE_DESCRIPTIONS: Record<string, string> = {
  '/': 'AI-powered medication reminder app for families — smart pill reminders, doctor consults, lab tests & family health management. Free to start.',
  '/about':
    'Kynthai is a health companion for patients, families, doctors, and labs — medication reminders, care coordination, and clear clinical alerts.',
  '/features':
    'Medication reminders, family care, doctor consults, lab bookings, and clinical notifications in one health app.',
  '/pricing':
    'Kynthai pricing plans — Free, Individual, and Family health management plans for families managing care together.',
  '/download':
    'Current production Android APK — reliable medication reminders and notifications when the app is closed.',
  '/faq': 'Common questions about Kynthai medication reminders, notifications, the Android app, and accounts.',
  '/contact': 'Contact Kynthai support and privacy team.',
  '/medical-disclaimer': 'Kynthai provides health information, not medical advice.',
}

function webPageSchema(
  pathname: string,
  options?: { title?: string; description?: string; type?: string },
) {
  const normalizedPath = normalizePathname(pathname)
  const url = `${BASE_URL}${normalizedPath}`
  const isFaq = normalizedPath === '/faq'
  const type = options?.type || 'WebPage'

  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url || BASE_URL}#webpage`,
    name:
      options?.title ||
      WEBPAGE_TITLES[normalizedPath || '/'] ||
      "Kynthai — Your family's health, connected.",
    description:
      options?.description ||
      WEBPAGE_DESCRIPTIONS[normalizedPath || '/'] ||
      'Smart reminders, doctor consultations, and lab tests—all in one place.',
    url: url || BASE_URL,
    inLanguage: 'en',
    isAccessibleForFree: true,
    accessibilitySummary:
      'Designed for keyboard navigation and screen readers; accessibility is an ongoing effort.',
    isPartOf: { '@id': `${BASE_URL}/#website` },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '[data-speakable]'],
    },
  }
}

function faqSchema(pathname: string, entries: readonly FaqEntry[]) {
  const normalizedPath = normalizePathname(pathname)
  const url = `${BASE_URL}${normalizedPath}`

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url || BASE_URL}#faqpage`,
    mainEntity: entries.map(entry => ({
      '@type': 'Question' as const,
      name: entry.q,
      acceptedAnswer: {
        '@type': 'Answer' as const,
        text: entry.a,
      },
    })),
  }
}

interface StructuredDataProps {
  /** Adds the canonical site identity when this is the root layout. */
  includeSiteIdentity?: boolean
  /** Adds route-specific WebPage and breadcrumb schema. */
  pathname?: string
  /** Override the WebPage name. */
  title?: string
  /** Override the WebPage description. */
  description?: string
  /** Override the WebPage @type (e.g. AboutPage, ContactPage). */
  pageType?: string
  /** Include only FAQs that are actually rendered on this route. */
  faqEntries?: readonly FaqEntry[]
}

export function StructuredData({
  includeSiteIdentity = true,
  pathname,
  title,
  description,
  pageType,
  faqEntries,
}: StructuredDataProps) {
  const schemas: Record<string, unknown>[] = includeSiteIdentity
    ? [WEBSITE_SCHEMA, WEBAPP_SCHEMA, SOFTWARE_APP_SCHEMA, ORG_SCHEMA]
    : []

  if (pathname) {
    schemas.push(
      webPageSchema(pathname, { title, description, type: pageType }),
      breadcrumbSchema(pathname),
    )
  }

  if (pathname && faqEntries?.length) {
    schemas.push(faqSchema(pathname, faqEntries))
  }

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={`${schema['@type']}-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  )
}

/**
 * Compatibility helper for callers that need the schema objects directly.
 */
export function usePageStructuredData(
  pathname: string,
  faqEntries: readonly FaqEntry[] = [],
  options?: { title?: string; description?: string; type?: string },
) {
  return {
    webApp: WEBAPP_SCHEMA,
    org: ORG_SCHEMA,
    breadcrumb: breadcrumbSchema(pathname),
    webpage: webPageSchema(pathname, options),
    faq: faqEntries.length ? faqSchema(pathname, faqEntries) : null,
  }
}
