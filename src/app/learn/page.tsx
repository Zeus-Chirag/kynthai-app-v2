import type { Metadata } from 'next'
import Link from 'next/link'
import { StructuredData } from '@/components/structured-data'

export const metadata: Metadata = {
  title: 'Learn — Kynthai health guides and glossary',
  description:
    'Plain-language guides on medication adherence, family health coordination, drug interactions and how Kynthai works. Informational only, not medical advice.',
  alternates: { canonical: 'https://kynthai.app/learn' },
}

const ARTICLES = [
  {
    href: '/learn/best-medication-reminder-app',
    title: 'Best medication reminder app (2026): 4 apps compared',
    summary:
      'The head-to-head answer: which app wins for one adult, for a parent, and for a household of four — with what to check before you install.',
  },
  {
    href: '/learn/best-medication-reminder-app-for-elderly-parents',
    title: 'Best medication reminder app for elderly parents (2026)',
    summary:
      'Who does the remembering: a six-point checklist, an honest Kynthai vs Medisafe comparison, and a twenty-minute setup.',
  },
  {
    href: '/learn/medication-reminders',
    title: 'How medication reminders actually improve adherence',
    summary:
      'Why reminders fail, what makes them stick, and how a shared family schedule beats a single phone alarm.',
  },
  {
    href: '/learn/family-health-management',
    title: 'Family health management: coordinating care for 2–4 people',
    summary:
      'How one caretaker keeps medications, appointments and lab results aligned across a household.',
  },
  {
    href: '/vs/medisafe',
    title: 'Kynthai vs Medisafe: which app fits your family',
    summary:
      'A dated comparison. Medisafe suits one person managing their own medicines; Kynthai is built for a family coordinating care.',
  },
  {
    href: '/learn/drug-interactions',
    title: 'Drug and food interactions: what to check before a dose',
    summary:
      'A plain-language overview of interaction checks and when to ask a clinician.',
  },
] as const

export default function LearnIndexPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800">
      <p className="text-sm font-medium text-emerald-600">
        <Link href="/">Kynthai</Link> · Learn
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
        Kynthai health guides
      </h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Plain-language guides on medication adherence, family health coordination and how Kynthai
        works. These articles are informational and are not medical advice — confirm anything
        clinical with your own clinician.
      </p>

      <ul className="mt-8 space-y-4">
        {ARTICLES.map(article => (
          <li key={article.href} className="rounded-xl border border-slate-200 p-5 hover:border-emerald-300">
            <Link href={article.href} className="text-lg font-semibold text-slate-900 hover:text-emerald-700">
              {article.title}
            </Link>
            <p className="mt-1 text-sm text-slate-600">{article.summary}</p>
          </li>
        ))}
      </ul>

      <StructuredData includeSiteIdentity={false} pathname="/learn" />
      <p className="mt-10 text-sm text-slate-500">
        New guides are added regularly. See also the{' '}
        <Link className="text-emerald-700 underline" href="/faq">FAQ</Link> and the{' '}
        <Link className="text-emerald-700 underline" href="/medical-disclaimer">medical disclaimer</Link>.
      </p>
    </main>
  )
}