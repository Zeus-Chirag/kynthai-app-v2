import { NextResponse } from 'next/server'

const BASE_URL = 'https://kynthai.app'

const FEED_ITEMS = [
  {
    title: 'Medication Reminders — Why They Matter & How to Build a Routine',
    link: `${BASE_URL}/learn/medication-reminders`,
    description:
      'Medication reminders improve adherence and health outcomes. Learn why reminders matter, how they work, and tips for building a reliable medication routine for your family.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Medication Management',
  },
  {
    title: 'Best Medication Reminder App — Comparison Guide',
    link: `${BASE_URL}/learn/best-medication-reminder-app`,
    description:
      'A comparison of top medication reminder apps — features, pricing, and which one fits your family needs.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Medication Management',
  },
  {
    title: 'Best Medication Reminder App for Elderly Parents',
    link: `${BASE_URL}/learn/best-medication-reminder-app-for-elderly-parents`,
    description:
      'How to choose a medication reminder app that works for aging parents — large text, simple interface, caregiver alerts.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Caregiver Tools',
  },
  {
    title: 'Family Health Management — Strategies & Tools',
    link: `${BASE_URL}/learn/family-health-management`,
    description:
      'Strategies for coordinating medications, appointments, and care across family members using digital tools.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Family Health',
  },
  {
    title: 'Drug Interactions — What They Are & How to Check',
    link: `${BASE_URL}/learn/drug-interactions`,
    description:
      'What drug interactions are, how to check for them, and why tracking all medications in one place matters.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Medication Safety',
  },
  {
    title: 'How to Improve Medication Adherence',
    link: `${BASE_URL}/learn/how-to-improve-medication-adherence`,
    description:
      'Proven strategies to improve medication adherence, reduce missed doses, and build reliable medication routines.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Medication Adherence',
  },
  {
    title: 'Drug Interaction Checker — How It Works',
    link: `${BASE_URL}/learn/drug-interaction-checker`,
    description:
      'How to check for drug interactions, common dangerous combinations, food-drug interactions, and prevention tips.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Medication Safety',
  },
  {
    title: 'Family Medication Management — Complete Guide',
    link: `${BASE_URL}/learn/family-medication-management`,
    description:
      'Track, organize, and coordinate medications for your entire family with digital tools and caregiver coordination.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Family Health',
  },
  {
    title: 'Medication Safety for Seniors',
    link: `${BASE_URL}/learn/medication-safety-for-seniors`,
    description:
      'Essential medication safety tips for elderly patients, drug interactions, polypharmacy, and caregiver tools.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Senior Care',
  },
  {
    title: 'Free Medication Reminder App — No Credit Card Required',
    link: `${BASE_URL}/learn/free-medication-reminder-app`,
    description:
      'Best free medication reminder app with caregiver alerts, family sharing, and drug interaction checking. No credit card required.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Medication Management',
  },
  {
    title: 'Caregiver Medication Management — Tools & Strategies',
    link: `${BASE_URL}/learn/caregiver-medication-management`,
    description:
      'Tools, tips, and strategies for caregivers managing medications remotely for aging parents and family members.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Caregiver Tools',
  },
  {
    title: 'Pill Organizer vs Medication App — Which Is Better?',
    link: `${BASE_URL}/learn/pill-organizer-vs-medication-app`,
    description:
      'Compare pill organizers and medication reminder apps. Pros, cons, and why combining both works best.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Medication Management',
  },
  {
    title: 'Family Health Tracking — Complete Guide',
    link: `${BASE_URL}/learn/family-health-tracking`,
    description:
      'How to track and manage family health records, medications, and appointments across all family members.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Family Health',
  },
  {
    title: 'State of Medication Adherence 2026 — Data Report',
    link: `${BASE_URL}/learn/state-of-medication-adherence`,
    description:
      'Comprehensive data study on medication adherence statistics, trends, and insights for families and caregivers.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Research',
  },
  {
    title: 'Kynthai vs Medisafe — Comparison',
    link: `${BASE_URL}/vs/medisafe`,
    description:
      'How Kynthai compares to Medisafe for medication management and family care.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Comparisons',
  },
  {
    title: 'Kynthai vs MyTherapy — Comparison',
    link: `${BASE_URL}/vs/mytherapy`,
    description:
      'How Kynthai compares to MyTherapy for medication management and family care.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Comparisons',
  },
  {
    title: 'Kynthai vs Pill Reminder — Comparison',
    link: `${BASE_URL}/vs/pill-reminder`,
    description:
      'How Kynthai compares to Pill Reminder for medication management and family care.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Comparisons',
  },
  {
    title: 'What is Kynthai? — Family Health App Explained',
    link: `${BASE_URL}/what-is-kynthai`,
    description:
      'The family health app explained — features, pricing, and what it is not.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'About',
  },
  {
    title: 'Kynthai Medication Reminders — Feature Page',
    link: `${BASE_URL}/features/medication-reminders`,
    description:
      'How Kynthai medication reminders work: scheduling, alerts, adherence tracking, caretaker escalation, and plan limits.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Features',
  },
  {
    title: 'Kynthai Caregiver Alerts — Feature Page',
    link: `${BASE_URL}/features/caregiver-alerts`,
    description:
      'How Kynthai caregiver alerts work: missed-dose escalation, family dashboard, SOS alerts, and plan limits.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Features',
  },
  {
    title: 'Kynthai Prescription Scanning — Feature Page',
    link: `${BASE_URL}/features/prescription-scanning`,
    description:
      'How Kynthai prescription scanning works: camera-based medication entry, AI extraction, accuracy limits, and plan limits.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Features',
  },
  {
    title: 'Kynthai Drug Interaction Checker — Feature Page',
    link: `${BASE_URL}/features/drug-interactions`,
    description:
      'How Kynthai drug interaction checking works, its limitations, and plan limits.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Features',
  },
  {
    title: 'Kynthai Doctor Consultations — Feature Page',
    link: `${BASE_URL}/features/doctor-consultations`,
    description:
      'How Kynthai doctor consultations work: verification, booking, video visits, digital prescriptions, and plan limits.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Features',
  },
  {
    title: 'Kynthai Lab Test Booking — Feature Page',
    link: `${BASE_URL}/features/lab-booking`,
    description:
      'How Kynthai lab test booking works: at-home sample collection, result tracking, and plan limits.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Features',
  },
  {
    title: 'Glossary of Health Terms',
    link: `${BASE_URL}/glossary`,
    description:
      'Plain-language definitions of common medication, adherence, and family-health terms.',
    pubDate: '2026-12-02T00:00:00Z',
    category: 'Reference',
  },
]

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Kynthai — Family Health Management &amp; Medication Reminders</title>
    <link>${BASE_URL}</link>
    <description>Smart medication reminders, doctor consultations, lab tests, and family health management. Privacy-first care for families.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${BASE_URL}/og-image.png</url>
      <title>Kynthai</title>
      <link>${BASE_URL}</link>
    </image>
${FEED_ITEMS.map(
  item => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.link}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${new Date(item.pubDate).toUTCString()}</pubDate>
      <category>${escapeXml(item.category)}</category>
    </item>`,
).join('\n')}
  </channel>
</rss>`

  return new NextResponse(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}