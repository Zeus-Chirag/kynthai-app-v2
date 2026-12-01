import type { Metadata } from 'next'
import Link from 'next/link'
import { StructuredData } from '@/components/structured-data'

export const metadata: Metadata = {
  title: 'How medication reminders improve adherence',
  description:
    'Why medication reminders fail, what makes them stick, and how a shared family schedule beats a single phone alarm.',
  alternates: { canonical: 'https://kynthai.app/learn/medication-reminders' },
}

export default function MedicationRemindersArticle() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 text-slate-800">
      <p className="text-sm font-medium text-emerald-600">
        <Link href="/learn">Learn</Link> · Medication reminders
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
        How medication reminders actually improve adherence
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: 2026-12-01</p>

      <p className="mt-6 leading-relaxed text-slate-600">
        A reminder only works if the person who needs it sees it, understands it, and can act on
        it. Most phone alarms fail on at least one of those. This guide explains why, and what a
        family-shared schedule changes.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Why single alarms fail</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>They fire once and disappear. If you are in the shower, the dose is missed.</li>
        <li>They carry no context. "Take pill" does not say which pill or with food.</li>
        <li>They are silent to everyone else. A caretaker never learns that a dose was skipped.</li>
        <li>They do not adapt. A new prescription means a new alarm, hand-entered.</li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">What makes reminders stick</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Effective reminders are persistent (snooze and re-fire), specific (drug, dose, timing), and
        shared (a caretaker is notified when a dose is missed). They also handle the real-world
        cases: a dose taken late, a refill running out, a medication paused by a doctor.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">What the data says</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>
          49.9% of people in the United States used at least one prescription drug in the past 30
          days, and 24.7% used three or more (CDC/National Center for Health Statistics, NHANES
          2017&ndash;March 2020; page last reviewed 10 January 2025).
        </li>
        <li>
          71.9% of physician office visits involved drug therapy, with 1.0 billion drugs provided or
          prescribed at those visits (CDC/National Center for Health Statistics, NAMCS 2019 national
          summary tables).
        </li>
      </ul>
      <p className="mt-3 leading-relaxed text-slate-600">
        The practical consequence: most adults are holding more than one schedule, and about a
        quarter are holding three or more. A reminder only one person can see cannot catch a missed
        dose for anyone else. Source:
        {" "}
        <a
          className="text-emerald-700 underline"
          href="https://www.cdc.gov/nchs/fastats/drug-use-therapeutic.htm"
          rel="nofollow noopener"
          target="_blank"
        >
          CDC FastStats, Therapeutic Drug Use
        </a>
        {" "}
        (checked 2026-12-01).
      </p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">How Kynthai approaches it</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Kynthai keeps one schedule per medication per family member, with natural-language entry,
        snooze, adherence streaks and caretaker alerts. Missed doses surface to the caretaker
        rather than disappearing. Drug and food interaction checks run before a dose is taken.
      </p>

      <p className="mt-8 text-sm text-slate-500">
        This is informational content about medication adherence. It is not medical advice. Always
        follow your prescriber&apos;s instructions and ask a clinician before changing a regimen.
      </p>

      <StructuredData includeSiteIdentity={false} pathname="/learn/medication-reminders" />
      <div className="mt-8">
        <Link className="text-emerald-700 underline" href="/learn">← Back to guides</Link>
      </div>
    </article>
  )
}