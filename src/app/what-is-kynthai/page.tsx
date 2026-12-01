import type { Metadata } from "next"
import Link from "next/link"
import { StructuredData } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "What is Kynthai? The family health app, explained (2026)",
  description:
    "Kynthai is a family health app from Kynthai LLC that keeps medication reminders, prescription scanning, interaction checks, doctor consults and lab bookings in one account for up to four family members.",
  alternates: { canonical: "https://kynthai.app/what-is-kynthai" },
}

const FAQ = [
  {
    q: "What is Kynthai?",
    a:
      "Kynthai is a family health app operated by Kynthai LLC, a Missouri company. One account holds up to four family profiles with medication reminders, prescription scanning, drug and food interaction checks, doctor consults and lab bookings where partners operate. It is free to start; Plus is $19.99/month or $119/year, Family Pro $39.99/month or $249/year.",
  },
  {
    q: "Is Kynthai the same as the word kynthai in Khasi or Pnar?",
    a:
      "No. The company and app are unrelated to the Pnar and Khasi word kynthai, to the monoliths at Nartiang, or to Meghalaya organisations that use the word in their names.",
  },
  {
    q: "Who makes Kynthai?",
    a:
      "Kynthai LLC, founded by Chirag Koshti and registered at 117 S Lexington St, Suite 100, Harrisonville, Missouri 64701, United States.",
  },
  {
    q: "Is Kynthai available outside the United States?",
    a:
      "The web app can be used from any country and is billed in US dollars. Doctor consults and lab bookings depend on partner availability in your area, so those two features may not be offered everywhere.",
  },
]

const FACTS = [
  ["Legal name", "Kynthai LLC (Missouri, United States)"],
  ["Founded by", "Chirag Koshti"],
  ["Registered address", "117 S Lexington St, Suite 100, Harrisonville, Missouri 64701, US"],
  ["Website", "kynthai.app"],
  ["Free tier", "One profile, up to 10 medications, 3 AI chats a day"],
  ["Plus", "$19.99/month or $119/year"],
  ["Family Pro", "$39.99/month or $249/year, up to 4 people"],
  ["Launch offer", "$9.99 (Plus) and $19.99 (Family Pro) per month for the first 3 months, monthly billing only"],
]

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-medium text-emerald-600">
        <Link href="/">Kynthai</Link> · What is Kynthai
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
        What is Kynthai?
      </h1>

      <p className="mt-4 text-lg leading-relaxed text-slate-700">
        Kynthai is a family health app from Kynthai LLC, a Missouri company. One account holds up
        to four family profiles, with medication reminders, prescription scanning, drug and food
        interaction checks, doctor consults and lab bookings where partners operate. The free tier
        covers one person and up to 10 medications; paid plans start at $19.99 a month.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">The short version</h2>
      <table className="mt-4 w-full text-sm">
        <tbody>
          {FACTS.map(([label, value]) => (
            <tr key={label} className="border-b border-slate-200 align-top">
              <th className="w-44 py-2 pr-4 text-left font-medium text-slate-500">{label}</th>
              <td className="py-2 text-slate-800">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">What it does</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>Medication reminders that alert a family member when a dose is missed.</li>
        <li>Prescription label scanning, so medicines are added by camera instead of typing.</li>
        <li>Drug and food interaction checks before a new medicine is taken.</li>
        <li>A pill identifier for tablets whose name is unknown.</li>
        <li>Doctor consults and at-home lab bookings where partner services exist.</li>
        <li>Weekly adherence summaries a clinician can read.</li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">What Kynthai is not</h2>
      <p className="mt-3 leading-relaxed text-slate-700">
        It is not a HIPAA-covered entity, and the site says so rather than implying otherwise. It is
        not a pharmacy and does not deliver medicines. It is not a diagnostic tool: the AI features
        are informational, and the app tells users to confirm with a clinician. And it is not
        connected to the Khasi and Pnar word of the same spelling — that is a separate, unrelated
        meaning.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Questions people ask</h2>
      <dl className="mt-4 space-y-5">
        {FAQ.map((item) => (
          <div key={item.q}>
            <dt className="font-medium text-slate-900">{item.q}</dt>
            <dd className="mt-1 leading-relaxed text-slate-700">{item.a}</dd>
          </div>
        ))}
      </dl>

      <StructuredData includeSiteIdentity={false} pathname="/what-is-kynthai" faqEntries={FAQ} />

      <p className="mt-8 text-sm text-slate-500">
        Related: <Link className="text-emerald-700 underline" href="/pricing">pricing</Link>
        {" · "}
        <Link className="text-emerald-700 underline" href="/about">about the company</Link>
        {" · "}
        <Link className="text-emerald-700 underline" href="/vs/medisafe">Kynthai vs Medisafe</Link>
      </p>
    </article>
  )
}