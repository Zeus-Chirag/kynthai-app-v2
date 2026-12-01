import type { Metadata } from 'next'
import Link from 'next/link'
import { StructuredData } from '@/components/structured-data'

export const metadata: Metadata = {
  title: 'Drug and food interactions: what to check',
  description:
    'A plain-language overview of interaction checks and when to ask a clinician.',
  alternates: { canonical: 'https://kynthai.app/learn/drug-interactions' },
}

export default function DrugInteractionsArticle() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 text-slate-800">
      <p className="text-sm font-medium text-emerald-600">
        <Link href="/learn">Learn</Link> · Interactions
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
        Drug and food interactions: what to check before a dose
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: 2026-12-01</p>

      <p className="mt-6 leading-relaxed text-slate-600">
        An interaction happens when one substance changes how another works. Some are harmless;
        others raise side-effect risk or reduce effectiveness. Checking before a new dose is added
        is the simplest protection.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Common interaction types</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>Drug–drug: two medicines that amplify or cancel each other</li>
        <li>Drug–food: a medicine that must be taken with or away from certain foods</li>
        <li>Drug–supplement: over-the-counter products that interact with prescriptions</li>
        <li>Drug–condition: a medicine that is risky with a specific condition</li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">When to ask a clinician</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Always confirm with a clinician or pharmacist before starting, stopping or combining
        medications. An interaction checker is a screening aid, not a diagnosis. New symptoms after
        a change in medication warrant a call to your prescriber.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">How Kynthai helps</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Kynthai runs drug and food interaction checks before a dose is taken and flags potential
        issues for review. It also supports prescription scanning and pill identification from a
        photo.
      </p>

      <p className="mt-8 text-sm text-slate-500">
        Informational content about interactions. Not medical advice.
      </p>

      <StructuredData includeSiteIdentity={false} pathname="/learn/drug-interactions" medical />
      <div className="mt-8">
        <Link className="text-emerald-700 underline" href="/learn">← Back to guides</Link>
      </div>
    </article>
  )
}