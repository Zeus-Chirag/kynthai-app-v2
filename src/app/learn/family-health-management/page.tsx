import type { Metadata } from 'next'
import Link from 'next/link'
import { StructuredData } from '@/components/structured-data'

export const metadata: Metadata = {
  title: 'Family health management for 2–4 people',
  description:
    'How one caretaker keeps medications, appointments and lab results aligned across a household.',
  alternates: { canonical: 'https://kynthai.app/learn/family-health-management' },
}

export default function FamilyHealthManagementArticle() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 text-slate-800">
      <p className="text-sm font-medium text-emerald-600">
        <Link href="/learn">Learn</Link> · Family health
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
        Family health management: coordinating care for 2–4 people
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: 2026-12-01</p>

      <p className="mt-6 leading-relaxed text-slate-600">
        In most households, one person ends up as the informal care coordinator: tracking a
        parent&apos;s blood-pressure pills, a child&apos;s antibiotics, a spouse&apos;s lab results.
        That coordination usually lives in phone alarms, screenshots and group chats. A family
        health app puts it in one place.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">What a caretaker actually tracks</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>Medication schedules and refills for each member</li>
        <li>Upcoming appointments and doctor consults</li>
        <li>Pending and completed lab tests</li>
        <li>Allergies, conditions and emergency contacts</li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Why one shared account helps</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        A shared account means a missed dose alerts the caretaker, a new prescription is checked
        for interactions before it is taken, and a lab report sits next to the doctor&apos;s note.
        Role-based access lets the caretaker manage without exposing every member&apos;s data to
        everyone.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">How Kynthai fits</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Kynthai supports up to four member profiles per account with role-based caretaker access,
        a family dashboard, medication reminders, interaction checks, doctor consults and lab
        bookings where the service operates.
      </p>

      <p className="mt-8 text-sm text-slate-500">
        Informational content about family health coordination. Not medical advice.
      </p>

      <StructuredData includeSiteIdentity={false} pathname="/learn/family-health-management" medical />
      <div className="mt-8">
        <Link className="text-emerald-700 underline" href="/learn">← Back to guides</Link>
      </div>
    </article>
  )
}