import type { Metadata } from 'next'
import Link from 'next/link'
import { StructuredData } from '@/components/structured-data'

const FAQS = [
  { q: 'What is Kynthai?', a: 'Kynthai is a family-first health app for medication reminders, drug interaction checking, doctor consultations, lab test booking, and family health management. It supports up to 4 family member profiles in one account.' },
  { q: 'Is Kynthai free?', a: 'Yes. The Free tier includes 1 member profile, up to 10 medications, 3 AI chats per day, all smart reminders, and drug interaction checks. No credit card required.' },
  { q: 'Does Kynthai check drug interactions?', a: 'Yes. Kynthai includes built-in drug interaction checking that flags potential interactions when you add new medications.' },
  { q: 'Can Kynthai help manage medications for elderly parents?', a: 'Yes. Kynthai provides caregiver alerts, family sharing, large-text interfaces, and remote monitoring for aging parents.' },
]

export const metadata: Metadata = {
  title: 'Learn — Medication Reminders, Health Management & More',
  description:
    'Learn about medication reminders, family health management, drug interactions, and how to choose the best medication reminder app for your family.',
  alternates: { canonical: 'https://kynthai.app/learn' },
  openGraph: {
    title: 'Kynthai Learn — Medication Reminders & Family Health',
    description:
      'Guides and resources on medication reminders, drug interactions, family health management, and choosing the right medication reminder app.',
    url: 'https://kynthai.app/learn',
    siteName: 'Kynthai',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Kynthai Learn' }],
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kynthai Learn — Medication Reminders & Family Health',
    description:
      'Guides and resources on medication reminders, drug interactions, family health management, and choosing the right medication reminder app.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
}

export default function LearnPage() {
  return (
    <>
      <StructuredData includeSiteIdentity={false} pathname="/learn" pageType="CollectionPage" faqEntries={FAQS} />
      <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800">
        <p className="text-sm font-medium text-emerald-600">
          <Link href="/">Kynthai</Link> · Learn
        </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          Learn about medication management &amp; family health
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>By <strong className="text-slate-700">Chirag Koshti</strong>, Founder of Kynthai</span>
          <span>·</span>
          <span>Last updated: December 2, 2026</span>
          <span>·</span>
          <span>Reviewed for medical accuracy</span>
        </div>

        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Kynthai helps families stay on top of medications, track drug interactions, coordinate
          care, and choose the right tools. Explore our guides below.
        </p>

        <div className="mt-10 space-y-6">
          <Link
            href="/learn/medication-reminders"
            className="block rounded-xl border border-slate-200 p-6 hover:border-emerald-300 hover:shadow-sm transition"
          >
            <h2 className="text-xl font-semibold text-slate-900">Medication Reminders</h2>
            <p className="mt-2 text-slate-600">
              Why medication reminders matter, how they improve adherence, and tips for building a
              reliable reminder routine for your family.
            </p>
          </Link>

          <Link
            href="/learn/best-medication-reminder-app"
            className="block rounded-xl border border-slate-200 p-6 hover:border-emerald-300 hover:shadow-sm transition"
          >
            <h2 className="text-xl font-semibold text-slate-900">Best Medication Reminder App</h2>
            <p className="mt-2 text-slate-600">
              A comparison of top medication reminder apps — features, pricing, and which one fits
              your family's needs.
            </p>
          </Link>

          <Link
            href="/learn/best-medication-reminder-app-for-elderly-parents"
            className="block rounded-xl border border-slate-200 p-6 hover:border-emerald-300 hover:shadow-sm transition"
          >
            <h2 className="text-xl font-semibold text-slate-900">
              Best Medication Reminder App for Elderly Parents
            </h2>
            <p className="mt-2 text-slate-600">
              How to choose a medication reminder app that works for aging parents — large text, simple
              interface, caregiver alerts, and more.
            </p>
          </Link>

          <Link
            href="/learn/family-health-management"
            className="block rounded-xl border border-slate-200 p-6 hover:border-emerald-300 hover:shadow-sm transition"
          >
            <h2 className="text-xl font-semibold text-slate-900">Family Health Management</h2>
            <p className="mt-2 text-slate-600">
              Strategies for coordinating medications, appointments, and care across family members
              using digital tools.
            </p>
          </Link>

          <Link
            href="/learn/drug-interactions"
            className="block rounded-xl border border-slate-200 p-6 hover:border-emerald-300 hover:shadow-sm transition"
          >
            <h2 className="text-xl font-semibold text-slate-900">Drug Interactions</h2>
            <p className="mt-2 text-slate-600">
              What drug interactions are, how to check for them, and why tracking all medications in
              one place matters.
            </p>
          </Link>
        </div>

        <div className="mt-10 rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
          <p className="font-semibold text-slate-700">Sources &amp; References</p>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>
              CDC — <a href="https://www.cdc.gov/medicationsafety/index.html" className="text-emerald-700 underline" target="_blank" rel="noopener noreferrer">Medication Safety</a>
            </li>
            <li>
              WHO — <a href="https://www.who.int/news-room/fact-sheets/detail/adherence-to-long-term-therapies-evidence-for-action" className="text-emerald-700 underline" target="_blank" rel="noopener noreferrer">Adherence to Long-Term Therapies</a>
            </li>
          </ul>
          <p className="mt-3 text-xs text-slate-500">
            <strong>Medical Disclaimer:</strong> This content is for informational purposes only and is not medical advice.
            Always consult a licensed healthcare provider before making changes to your medication routine.
            In an emergency, contact your local emergency services immediately.
          </p>
        </div>

        <p className="mt-10 text-sm text-slate-500">
          Ready to get started?{' '}
          <Link className="text-emerald-700 underline" href="/register">
            Create a free account
          </Link>{' '}
          or{' '}
          <Link className="text-emerald-700 underline" href="/pricing">
            view pricing
          </Link>
          .
        </p>
      </main>
    </>
  )
}
