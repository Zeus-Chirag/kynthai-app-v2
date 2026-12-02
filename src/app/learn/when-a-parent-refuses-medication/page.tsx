import type { Metadata } from "next"
import Link from "next/link"
import { StructuredData } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "When a parent refuses medication: what actually helps",
  description:
    "A parent refusing medication is usually a specific problem, not stubbornness: swallowing, side effects, cost, or a regimen that no longer fits. Here is the order that works, and where a family app genuinely helps.",
  alternates: { canonical: "https://kynthai.app/learn/when-a-parent-refuses-medication" },
}

const FAQ = [
  {
    "q": "What should I do first when a parent refuses medication?",
    "a": "Ask one specific question: is it the pill itself, the timing, the side effects, or the cost? The answer decides the fix. A pharmacist review can often simplify a regimen or switch to a smaller tablet, and that single step resolves refusal more often than any reminder app does."
  },
  {
    "q": "Is refusing medication a sign of dementia?",
    "a": "Not on its own. Refusal can come from swallowing difficulty, fear of side effects, cost, depression, or simply not understanding why the medicine matters. Sudden refusal in an older adult is worth raising with their clinician, because it can also signal a new physical problem."
  },
  {
    "q": "Can an app make a parent take their medication?",
    "a": "No. An app can make the routine visible and give the family evidence of what was taken, but it cannot compel anyone. What it changes is the conversation: instead of arguing about memory, you can look at a missed-dose history together."
  },
  {
    "q": "Should I hide medication in food?",
    "a": "Only with a clinician's or pharmacist's approval. Some medicines are altered by crushing or mixing, and covert dosing damages trust when discovered. Ask the prescriber before changing how a medicine is taken."
  }
]

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <StructuredData includeSiteIdentity={false} pathname="/learn/when-a-parent-refuses-medication" pageType="Article" faqEntries={FAQ} />
      <p className="text-xs uppercase tracking-wide text-emerald-700">Caregiving guide</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">When a parent refuses medication</h1>
      <p className="mt-2 text-xs text-slate-500">Last updated 2 December 2026.</p>

      <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
        <p className="text-sm leading-relaxed text-slate-800">
          <strong>The short answer:</strong> treat refusal as information, not defiance. Ask which part of taking the
          medicine is the problem, get a pharmacist to review the regimen, and only then add a reminder system.
          Families who start with an app usually end up arguing with the app instead of with each other.
        </p>
      </div>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Why it usually happens</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        In practice, refusal tends to come from one of five places, and each has a different fix:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
        <li><strong>Swallowing.</strong> Large tablets or several at once. A pharmacist can often switch to a smaller tablet or a liquid.</li>
        <li><strong>Side effects.</strong> The person feels worse on the medicine and stops without saying so.</li>
        <li><strong>Cost.</strong> A quiet reason that older adults often hide. Check the actual copay before assuming.</li>
        <li><strong>Not knowing why.</strong> Nobody explained what the medicine prevents, so it feels optional.</li>
        <li><strong>Loss of control.</strong> Being told what to take, by adult children, is a status change many people resist.</li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">The order that works</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        <strong>1. Ask one specific question.</strong> Not "why won't you take it" but "is it hard to swallow, does it
        make you feel ill, or does it just not seem worth it?" Most people answer a specific question and refuse a
        general one.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        <strong>2. Book a pharmacist review.</strong> Bring the full list, including supplements. Simplifying to one
        combined dose or removing something no longer needed solves more refusal than any behavioural trick.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        <strong>3. Change one thing at a time.</strong> A new pill organiser, a new time, and a new app on the same day
        is three changes too many. Pick the smallest one.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        <strong>4. Anchor to an existing habit.</strong> Medicine taken with the morning coffee or beside the
        toothbrush sticks better than medicine taken at "8am".
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Where an app actually helps, and where it does not</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        An app cannot make anyone swallow a tablet. What it changes is the evidence and the tone of the conversation.
        With a shared profile, the family stops asking "did you take it?" and can look at a missed-dose history
        together. That removes the surveillance feeling that drives a lot of resistance.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        It also catches the case where the person genuinely believes they took it. That is common, and it is not
        dishonesty.{" "}
        <Link className="text-emerald-700 underline" href="/learn/best-medication-reminder-app">Our comparison of medication reminder apps</Link>{" "}
        covers which ones support more than one person on a single account.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">When to escalate</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        Contact the prescriber if the refusal is new, if the medicine is for something acute such as a blood thinner or
        an antibiotic, or if the person seems confused about what the medicine is for. Do not crush or hide medication
        in food without asking a pharmacist first: some formulations are altered by it, and discovering covert dosing
        damages trust badly.
      </p>

      <div className="mt-8 rounded-2xl border border-slate-200 p-5">
        <p className="text-sm leading-relaxed text-slate-700">
          Kynthai keeps one shared medication list for up to four family members, so a missed dose is visible without
          anyone being interrogated. Free for one profile, up to 10 medications and 3 AI chats a day.{" "}
          <Link className="text-emerald-700 underline" href="/signup">Start free</Link>.
        </p>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-slate-500">
        This is general information, not medical advice. Kynthai is a reminder and organisation tool, not a medical
        device. Decisions about medication belong with the prescriber or pharmacist.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Common questions</h2>
      <dl className="mt-4 space-y-5">
        {FAQ.map((f) => (
          <div key={f.q}>
            <dt className="text-sm font-semibold text-slate-900">{f.q}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-700">{f.a}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-10 text-sm text-slate-600">
        Related: <Link className="text-emerald-700 underline" href="/learn/sharing-medication-care-with-siblings">sharing care with siblings</Link>{" "}
        · <Link className="text-emerald-700 underline" href="/vs/medisafe">Kynthai vs Medisafe</Link>
      </p>
    </article>
  )
}
