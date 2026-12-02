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
  ['Built for', 'Households where one person coordinates care for 2–4 members'],
  ['Core features', 'Medication reminders, interaction checks, AI Health Assistant, doctor video consults, lab bookings, family dashboard'],
  ['Plans', 'Free · Plus $19.99/mo or $119/yr · Family Pro $39.99/mo or $249/yr'],
  ['Support', 'support@kynthai.app'],
  ['Privacy', 'privacy@kynthai.app'],
] as const

export default function AboutPage() {
  return (
    <>
      <StructuredData includeSiteIdentity={false} pathname="/about" pageType="AboutPage" />
      <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800">
      <p className="text-sm font-medium text-emerald-600">
        <Link href="/">Kynthai</Link> · About
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">About Kynthai</h1>

      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Kynthai is a family health app operated by Kynthai LLC, a Missouri limited liability
        company based in Harrisonville, Missouri. It exists because
        health admin in most households lands on one person: the adult child who tracks a parent&apos;s
        blood-pressure pills, the parent managing a child&apos;s antibiotics alongside their own thyroid
        medication, the spouse who remembers which lab test is still pending.
      </p>
      <p className="mt-4 leading-relaxed text-slate-600">
        That coordination normally lives in phone alarms, screenshots and group chats. Kynthai puts it
        in one account with up to four member profiles — so a missed dose alerts the caretaker, a new
        prescription is checked for interactions before it is taken, and a lab report sits in the same
        place as the doctor&apos;s note.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Kynthai the company, and kynthai the word</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Two different things share this spelling. <strong>Kynthai LLC</strong> is the Missouri company
        behind the app at kynthai.app, founded by Chirag Koshti. Separately, <em>kynthai</em> is a word
        in the Pnar and Khasi languages of Meghalaya, India, and appears in the names of local
        organisations and in descriptions of the monoliths at Nartiang. The company has no connection to
        those uses, and search results for the word are not about the app.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">What Kynthai includes</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
        <li>Medication reminders with natural-language scheduling, snooze, adherence streaks and caretaker alerts</li>
        <li>AI Health Assistant for questions about medicines, symptoms and general health information</li>
        <li>Drug and food interaction checks before a dose is taken</li>
        <li>Prescription scanning and pill identification from a photo</li>
        <li>Video consultations with licensed doctors, where the service operates</li>
        <li>Lab-test booking with sample collection, where available</li>
        <li>Family Care Hub with up to four member profiles and role-based caretaker access</li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">What Kynthai is not</h2>
      <p className="mt-4 leading-relaxed text-slate-600">
        Kynthai is not a doctor, pharmacy or emergency service. AI output is informational and should
        be confirmed with a clinician. Kynthai is not a HIPAA-covered entity and does not claim HIPAA
        compliance. For emergencies, contact local emergency services.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Company facts</h2>
      <dl className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
        {FACTS.map(([label, value]) => (
          <div key={label} className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3">
            <dt className="text-sm font-semibold text-slate-900">{label}</dt>
            <dd className="text-sm text-slate-600 sm:col-span-2">{value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">How to verify Kynthai</h2>
      <p className="mt-4 leading-relaxed text-slate-600">
        Read the <Link className="text-emerald-700 underline" href="/pricing">current pricing</Link>, the{' '}
        <Link className="text-emerald-700 underline" href="/privacy">privacy policy</Link>, the{' '}
        <Link className="text-emerald-700 underline" href="/terms">terms of service</Link> and the{' '}
        <Link className="text-emerald-700 underline" href="/medical-disclaimer">medical disclaimer</Link>.
        They are the source of truth for what the product does and what it does not claim.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/download"
          className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Download the app
        </Link>
        <Link
          href="/pricing"
          className="rounded-full border border-emerald-200 px-5 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
        >
          See plans
        </Link>
      </div>
    </main>
    </>
  )
}
