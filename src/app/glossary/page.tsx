import type { Metadata } from 'next'
import Link from 'next/link'
import { StructuredData } from '@/components/structured-data'

export const metadata: Metadata = {
  title: 'Glossary — Kynthai health terms',
  description:
    'Plain-language definitions of common medication, adherence and family-health terms used by Kynthai.',
  alternates: { canonical: 'https://kynthai.app/glossary' },
}

const TERMS = [
  ['Adherence', 'Taking medication as prescribed — right drug, dose, time and duration.'],
  ['Caretaker', 'A family member who coordinates care and receives alerts for another member.'],
  ['Drug interaction', 'When one substance changes how another medicine works.'],
  ['Family health app', 'Software that helps a household track medications, appointments and care across members.'],
  ['Medication reminder', 'A scheduled prompt to take a dose, with snooze and missed-dose alerts.'],
  ['Prescription scan', 'Reading a prescription label from a photo to add a medication.'],
  ['Refill', 'Reordering a medication before it runs out.'],
  ['Side effect', 'An unintended effect of a medicine; report new symptoms to a clinician.'],
] as const

export default function GlossaryPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800">
      <p className="text-sm font-medium text-emerald-600">
        <Link href="/">Kynthai</Link> · Glossary
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
        Glossary of health terms
      </h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Plain-language definitions of common medication, adherence and family-health terms. For
        medical questions, consult a clinician.
      </p>

      <dl className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200">
        {TERMS.map(([term, definition]) => (
          <div key={term} className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3">
            <dt className="text-sm font-semibold text-slate-900">{term}</dt>
            <dd className="text-sm text-slate-600 sm:col-span-2">{definition}</dd>
          </div>
        ))}
      </dl>

      <StructuredData includeSiteIdentity={false} pathname="/glossary" />
      <div className="mt-8">
        <Link className="text-emerald-700 underline" href="/learn">← Back to guides</Link>
      </div>
    </main>
  )
}