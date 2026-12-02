import type { Metadata } from 'next'
import Link from 'next/link'
import { StructuredData } from '@/components/structured-data'

export const metadata: Metadata = {
  title: 'Press Kit — Kynthai Media Resources',
  description:
    'Kynthai press kit: company overview, founder bio, product screenshots, logos, key statistics, and media contact. Free to use for journalists, bloggers, and health publications.',
  alternates: { canonical: 'https://kynthai.app/press' },
  openGraph: {
    title: 'Kynthai Press Kit',
    description: 'Media resources, logos, screenshots, and company information for journalists and bloggers.',
    url: 'https://kynthai.app/press',
    siteName: 'Kynthai',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Kynthai Press Kit' }],
    type: 'website',
    locale: 'en_US',
  },
  robots: { index: true, follow: true },
}

const FAQS = [
  { q: 'What is Kynthai?', a: 'Kynthai is a privacy-first family health management app that combines medication reminders, drug interaction checking, doctor consultations, lab test bookings, and family health coordination in one platform.' },
  { q: 'Who founded Kynthai?', a: 'Kynthai was founded by Chirag Koshti, based in Harrisonville, Missouri.' },
  { q: 'Is Kynthai free?', a: 'Yes. Kynthai offers a free tier with medication reminders, drug interaction checks, and up to 10 medications. Paid plans start at $19.99/month.' },
]

export default function PressPage() {
  return (
    <>
      <StructuredData includeSiteIdentity={false} pathname="/press" pageType="WebPage" faqEntries={FAQS} />
      <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800">
        <p className="text-sm font-medium text-emerald-600">
          <Link href="/">Kynthai</Link> · Press
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          Kynthai Press Kit
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>Last updated: December 2, 2026</span>
        </div>

        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Welcome journalists, bloggers, and health publications. This press kit contains everything
          you need to write about Kynthai. All assets are free to use with attribution to Kynthai.
        </p>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Company Overview</h2>
        <div className="mt-4 space-y-3 text-slate-600">
          <p><strong>Company:</strong> Kynthai LLC</p>
          <p><strong>Founded:</strong> 2025</p>
          <p><strong>Headquarters:</strong> 117 S Lexington St, Suite 100, Harrisonville, Missouri 64701, United States</p>
          <p><strong>Founder &amp; CEO:</strong> Chirag Koshti</p>
          <p><strong>Website:</strong> <a href="https://kynthai.app" className="text-emerald-700 underline" target="_blank" rel="noopener noreferrer">kynthai.app</a></p>
          <p><strong>Category:</strong> Family Health Management / Medication Adherence / Digital Health</p>
          <p><strong>Platforms:</strong> iOS, Android, Web</p>
        </div>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Product Description</h2>
        <p className="mt-4 text-slate-600 leading-relaxed">
          Kynthai is a privacy-first family health management app designed for households where one
          person often manages health for 2-4 family members. It combines smart medication reminders
          with snooze, streaks, and caretaker alerts; AI-powered drug interaction checking; video
          consultations with verified licensed doctors; lab test bookings with sample pickup; pill
          identification via camera; prescription scanning; family care coordination; health insights
          and weekly AI reports; and emergency SOS alerts to family members.
        </p>
        <p className="mt-4 text-slate-600 leading-relaxed">
          Unlike single-patient medication apps, Kynthai was built from day one for multi-member
          households. Parents&apos; medications, children&apos;s schedules, and elderly care all live in the
          same dashboard with caregiver alerts and missed-dose escalation.
        </p>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Key Statistics</h2>
        <ul className="mt-4 list-disc pl-6 space-y-2 text-slate-600">
          <li>Up to 4 family member profiles per account</li>
          <li>Free tier: 1 member, up to 10 medications, 3 AI chats/day, all reminders</li>
          <li>Plus plan: $19.99/month or $119/year (unlimited medications, AI chat, interaction checks)</li>
          <li>Family Pro: $39.99/month or $249/year (up to 4 members, caretaker dashboard, missed-dose escalation)</li>
          <li>Launch pricing: $9.99/month Plus, $19.99/month Family Pro for first 3 months</li>
          <li>Medication adherence improves by up to 50% with reminder apps (WHO)</li>
          <li>50% of patients do not take medications as prescribed (CDC)</li>
          <li>$290 billion annual cost of medication non-adherence in the US (NEHI)</li>
        </ul>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Founder Bio</h2>
        <p className="mt-4 text-slate-600 leading-relaxed">
          <strong>Chirag Koshti</strong> is the founder and CEO of Kynthai LLC. Based in Harrisonville,
          Missouri, Chirag built Kynthai to solve the real-world problem of coordinating medication
          management across multi-generational families. With a focus on privacy-first design and
          family-centered care, Kynthai bridges the gap between individual medication apps and the
          complex reality of family health management.
        </p>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Brand Assets</h2>
        <div className="mt-4 space-y-3 text-slate-600">
          <p><strong>Logo:</strong> <a href="/logo.png" className="text-emerald-700 underline" target="_blank">PNG (512x512)</a> · <a href="/logo.svg" className="text-emerald-700 underline" target="_blank">SVG</a></p>
          <p><strong>App Icon:</strong> <a href="/icon-512.png" className="text-emerald-700 underline" target="_blank">PNG (512x512)</a> · <a href="/icon-192.png" className="text-emerald-700 underline" target="_blank">PNG (192x192)</a></p>
          <p><strong>OG Image:</strong> <a href="/og-image.png" className="text-emerald-700 underline" target="_blank">PNG (1200x630)</a></p>
          <p><strong>Brand Colors:</strong> Emerald Green (#059669), Slate (#1e293b), White (#ffffff)</p>
          <p><strong>Tagline:</strong> &quot;Your family&apos;s health, connected.&quot;</p>
        </div>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Suggested Angles for Coverage</h2>
        <ul className="mt-4 list-disc pl-6 space-y-2 text-slate-600">
          <li><strong>The medication adherence crisis:</strong> 50% of patients don&apos;t take medications as prescribed. Kynthai addresses this with family-centered reminders and caregiver alerts.</li>
          <li><strong>Family caregiving technology:</strong> How digital tools help adult children manage aging parents&apos; medications remotely.</li>
          <li><strong>Privacy-first health tech:</strong> Kynthai&apos;s approach to health data privacy without HIPAA claims — transparent, user-controlled data.</li>
          <li><strong>AI in medication management:</strong> Drug interaction checking, prescription scanning, and pill identification powered by AI.</li>
          <li><strong>Multi-generational health coordination:</strong> One dashboard for the whole family&apos;s medications, appointments, and health records.</li>
        </ul>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Quotes</h2>
        <blockquote className="mt-4 border-l-4 border-emerald-500 pl-4 italic text-slate-600">
          &quot;We built Kynthai because medication management isn&apos;t a solo activity — it&apos;s a family
          responsibility. When your parent misses a dose, you should know. When your child&apos;s
          prescription interacts with something else, you should be warned. Kynthai makes that
          possible.&quot;
          <footer className="mt-2 text-sm not-italic text-slate-500">— Chirag Koshti, Founder &amp; CEO, Kynthai</footer>
        </blockquote>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Media Contact</h2>
        <div className="mt-4 space-y-2 text-slate-600">
          <p><strong>Email:</strong> <a href="mailto:press@kynthai.app" className="text-emerald-700 underline">press@kynthai.app</a></p>
          <p><strong>Partnerships:</strong> <a href="mailto:partnerships@kynthai.app" className="text-emerald-700 underline">partnerships@kynthai.app</a></p>
          <p><strong>General Support:</strong> <a href="mailto:support@kynthai.app" className="text-emerald-700 underline">support@kynthai.app</a></p>
        </div>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900">Key Pages for Reference</h2>
        <ul className="mt-4 list-disc pl-6 space-y-2 text-slate-600">
          <li><Link href="/" className="text-emerald-700 underline">Homepage</Link></li>
          <li><Link href="/pricing" className="text-emerald-700 underline">Pricing</Link></li>
          <li><Link href="/features" className="text-emerald-700 underline">Features</Link></li>
          <li><Link href="/learn" className="text-emerald-700 underline">Learn Hub (14+ guides)</Link></li>
          <li><Link href="/vs/medisafe" className="text-emerald-700 underline">Kynthai vs Medisafe</Link></li>
          <li><Link href="/what-is-kynthai" className="text-emerald-700 underline">What is Kynthai?</Link></li>
          <li><Link href="/glossary" className="text-emerald-700 underline">Glossary of Health Terms</Link></li>
          <li><Link href="/link-to-us" className="text-emerald-700 underline">Link to Kynthai (badges &amp; embed codes)</Link></li>
        </ul>

        <p className="mt-10 text-sm text-slate-500">
          All press kit content is free to use with attribution to Kynthai. Please link to kynthai.app
          when referencing our product. For interview requests or additional assets, contact{' '}
          <a href="mailto:press@kynthai.app" className="text-emerald-700 underline">press@kynthai.app</a>.
        </p>
      </main>
    </>
  )
}
