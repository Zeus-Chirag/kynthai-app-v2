import type { Metadata } from 'next'
import Link from 'next/link'
import { StructuredData } from '@/components/structured-data'

const FAQS = [
  { q: 'Is Kynthai better than MyTherapy?', a: 'Kynthai offers family multi-member support (up to 4 profiles), drug interaction checking, doctor consultations, and lab bookings — features MyTherapy does not have. MyTherapy focuses on individual medication tracking with a simpler interface.' },
  { q: 'Does MyTherapy support family sharing?', a: 'MyTherapy has limited family sharing features. Kynthai was built from day one for multi-member households with shared dashboards and caregiver alerts.' },
  { q: 'Is Kynthai free?', a: 'Yes. Kynthai offers a free tier with 1 member, up to 10 medications, and all reminders. MyTherapy is also free with ads.' },
  { q: 'Which app has drug interaction checking?', a: 'Kynthai includes built-in AI drug interaction checking. MyTherapy does not offer drug interaction checking.' },
]

export const metadata: Metadata = {
  title: 'Kynthai vs MyTherapy — Family Health App Comparison',
  description:
    'Compare Kynthai and MyTherapy for medication management. Features, pricing, family support, drug interaction checking, and which app fits your needs.',
  alternates: { canonical: 'https://kynthai.app/vs/mytherapy' },
  openGraph: {
    title: 'Kynthai vs MyTherapy Comparison',
    description: 'Detailed comparison of Kynthai and MyTherapy medication management apps.',
    url: 'https://kynthai.app/vs/mytherapy',
    siteName: 'Kynthai',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Kynthai vs MyTherapy' }],
    type: 'article',
    locale: 'en_US',
  },
  robots: { index: true, follow: true },
}

export default function VsMyTherapyPage() {
  return (
    <>
      <StructuredData includeSiteIdentity={false} pathname="/vs/mytherapy" pageType="Article" faqEntries={FAQS} />
      <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800">
        <p className="text-sm font-medium text-emerald-600">
          <Link href="/">Kynthai</Link> · Compare
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          Kynthai vs MyTherapy
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>By <strong className="text-slate-700">Chirag Koshti</strong>, Founder of Kynthai</span>
          <span>·</span>
          <span>Last updated: December 2, 2026</span>
        </div>

        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Both Kynthai and MyTherapy help with medication management, but they serve different needs.
          MyTherapy focuses on individual medication tracking, while Kynthai is built for families
          managing health across multiple members.
        </p>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Feature Comparison</h2>
        <table className="mt-4 w-full border-collapse text-sm text-slate-600">
          <thead>
            <tr className="border-b border-slate-300">
              <th className="py-2 text-left font-semibold text-slate-800">Feature</th>
              <th className="py-2 text-left font-semibold text-slate-800">Kynthai</th>
              <th className="py-2 text-left font-semibold text-slate-800">MyTherapy</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-200"><td className="py-2">Multi-member family profiles</td><td className="py-2">✅ Up to 4</td><td className="py-2">❌ Limited</td></tr>
            <tr className="border-b border-slate-200"><td className="py-2">Drug interaction checking</td><td className="py-2">✅ AI-powered</td><td className="py-2">❌ No</td></tr>
            <tr className="border-b border-slate-200"><td className="py-2">Caregiver alerts</td><td className="py-2">✅ Real-time</td><td className="py-2">⚠️ Basic</td></tr>
            <tr className="border-b border-slate-200"><td className="py-2">Doctor consultations</td><td className="py-2">✅ Video</td><td className="py-2">❌ No</td></tr>
            <tr className="border-b border-slate-200"><td className="py-2">Lab test booking</td><td className="py-2">✅ Yes</td><td className="py-2">❌ No</td></tr>
            <tr className="border-b border-slate-200"><td className="py-2">Prescription scanning</td><td className="py-2">✅ Vision AI</td><td className="py-2">❌ No</td></tr>
            <tr className="border-b border-slate-200"><td className="py-2">Pill identification</td><td className="py-2">✅ Camera</td><td className="py-2">❌ No</td></tr>
            <tr className="border-b border-slate-200"><td className="py-2">Missed-dose escalation</td><td className="py-2">✅ Yes</td><td className="py-2">❌ No</td></tr>
            <tr className="border-b border-slate-200"><td className="py-2">Health insights/reports</td><td className="py-2">✅ Weekly AI</td><td className="py-2">⚠️ Basic</td></tr>
            <tr className="border-b border-slate-200"><td className="py-2">Free tier</td><td className="py-2">✅ 10 meds</td><td className="py-2">✅ Unlimited (with ads)</td></tr>
            <tr className="border-b border-slate-200"><td className="py-2">Paid plans</td><td className="py-2">$19.99-39.99/mo</td><td className="py-2">Free (ad-supported)</td></tr>
            <tr className="border-b border-slate-200"><td className="py-2">Privacy (no ads)</td><td className="py-2">✅ Yes</td><td className="py-2">❌ Has ads</td></tr>
          </tbody>
        </table>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Who Should Choose Kynthai?</h2>
        <ul className="mt-4 list-disc pl-6 space-y-2 text-slate-600">
          <li>Families managing medications for multiple members</li>
          <li>Caregivers monitoring elderly parents remotely</li>
          <li>Users who want drug interaction checking</li>
          <li>Those who need doctor consultations and lab bookings</li>
          <li>Privacy-conscious users who don't want ads</li>
        </ul>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Who Should Choose MyTherapy?</h2>
        <ul className="mt-4 list-disc pl-6 space-y-2 text-slate-600">
          <li>Individuals managing their own medications</li>
          <li>Users who want a free, ad-supported app</li>
          <li>Those who prefer a simpler interface</li>
          <li>Users who don't need family coordination features</li>
        </ul>

        <div className="mt-10 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
          <h3 className="text-lg font-semibold text-emerald-900">Try Kynthai Free</h3>
          <p className="mt-2 text-emerald-700">Start managing your family's medications today. No credit card required.</p>
          <div className="mt-4">
            <Link href="/register" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700">
              Get started free
            </Link>
          </div>
        </div>

        <p className="mt-10 text-sm text-slate-500">
          Related:{' '}
          <Link className="text-emerald-700 underline" href="/vs/medisafe">Kynthai vs Medisafe</Link>
          {' · '}
          <Link className="text-emerald-700 underline" href="/learn/best-medication-reminder-app">Best Medication Reminder App</Link>
          {' · '}
          <Link className="text-emerald-700 underline" href="/learn/best-medication-reminder-app-for-elderly-parents">Best App for Elderly Parents</Link>
        </p>
      </main>
    </>
  )
}
