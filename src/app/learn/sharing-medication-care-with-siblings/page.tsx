import type { Metadata } from "next"
import Link from "next/link"
import { StructuredData } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "Sharing medication care with siblings: a practical division",
  description:
    "Siblings usually fight about a parent's medication because there are two versions of the week, not because anyone is lazy. Here is how to divide the work, share the record, split the cost, and stop the arguments.",
  alternates: { canonical: "https://kynthai.app/learn/sharing-medication-care-with-siblings" },
}

const FAQ = [
  {
    "q": "How do siblings share responsibility for a parent's medication without arguing?",
    "a": "Agree on one shared source of truth before anything else. Pick a single medication list and a single place to record what was taken, decide who covers which days, and let the record settle disputes. Arguments usually come from two different versions of the week, not from unwillingness."
  },
  {
    "q": "Who should talk to the doctor or pharmacist?",
    "a": "One named person, with everyone told who it is. Rotating responsibility between siblings for appointments and calls causes contradicted instructions and duplicated tablets. Write the decision down and share it."
  },
  {
    "q": "How should medication costs be split between siblings?",
    "a": "Work out the real monthly cost first, including pharmacy fees and any delivery charges, then agree a split in writing before the first purchase. Volunteer time and money are different contributions and both should be counted explicitly."
  },
  {
    "q": "What if one sibling lives far away?",
    "a": "Distant siblings can own the part that does not require presence: refill ordering, appointment scheduling, the medication list and reading the adherence history. That is real work and it removes the 'you're never here' grievance."
  }
]

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <StructuredData includeSiteIdentity={false} pathname="/learn/sharing-medication-care-with-siblings" pageType="Article" faqEntries={FAQ} />
      <p className="text-xs uppercase tracking-wide text-emerald-700">Caregiving guide</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Sharing medication care with siblings</h1>
      <p className="mt-2 text-xs text-slate-500">Last updated 2 December 2026.</p>

      <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
        <p className="text-sm leading-relaxed text-slate-800">
          <strong>The short answer:</strong> most sibling conflict about a parent's medication is not a motivation
          problem, it is a record problem. Two people hold two versions of the week and both are sure. Build one
          shared record, name one person for clinical contact, split the money in writing, and most arguments dissolve
          because there is nothing left to disagree about.
        </p>
      </div>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Divide the work by type, not by willingness</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        "We'll all help" is how it fails. Write down four jobs and put one name against each:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
        <li><strong>Clinical contact.</strong> One person speaks to the prescriber and pharmacist, and tells the others what was said.</li>
        <li><strong>Supplies.</strong> Refills ordered, stock checked before a holiday or a weekend.</li>
        <li><strong>Daily administration.</strong> Whoever is physically present. This rotates; the other three jobs do not.</li>
        <li><strong>The record.</strong> One person owns keeping the shared list accurate after every change.</li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Write the cost split before the first payment</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        Work out the real monthly figure — tablets, pharmacy fees, delivery, and any private consultation — then agree
        a split and record it. Count time as a contribution alongside money, and say so out loud. Resentment usually
        starts where one person's hours were invisible.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">One record, visible to everyone</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        A paper list in one kitchen only works for the person standing in that kitchen. The fix is a shared list that
        records what was actually taken, not only what was scheduled, so a sibling can check without calling and
        asking. Kynthai holds one list for up to four family members on a single account, with a missed-dose history
        everyone can see.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Handle the sibling who lives far away</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        Give them the jobs that do not need presence: refills, appointments, the medication list, reading the record.
        That is genuine work, and naming it removes the "you are never here" line that turns into a fight at the
        wrong moment.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">When the plan should change</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        Revisit the division when the parent's needs change, after a hospital stay, or when one sibling's situation
        shifts. A division agreed two years ago is a source of guilt, not a plan. Put a review date on it.
      </p>

      <div className="mt-8 rounded-2xl border border-slate-200 p-5">
        <p className="text-sm leading-relaxed text-slate-700">
          Kynthai gives every family member the same view of the same medication list on one account. Free for one
          profile, up to 10 medications and 3 AI chats a day.{" "}
          <Link className="text-emerald-700 underline" href="/signup">Start free</Link>.
        </p>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-slate-500">
        This is general information, not medical advice. Decisions about medication belong with the prescriber or
        pharmacist.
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
        Related: <Link className="text-emerald-700 underline" href="/learn/when-a-parent-refuses-medication">when a parent refuses medication</Link>{" "}
        · <Link className="text-emerald-700 underline" href="/vs/medisafe">Kynthai vs Medisafe</Link>
      </p>
    </article>
  )
}
