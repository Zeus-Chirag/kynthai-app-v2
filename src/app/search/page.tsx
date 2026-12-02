import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Search Kynthai',
  description: 'Search Kynthai pages, help articles and the FAQ.',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://kynthai.app/search' },
}

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams
  const query = (q ?? '').trim()

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800">
      <p className="text-sm font-medium text-emerald-600">
        <Link href="/">Kynthai</Link> · Search
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
        Search Kynthai
      </h1>

      <form action="/search" method="get" className="mt-6 flex gap-2">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Search pages, help and FAQ…"
          className="flex-1 rounded-full border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
          aria-label="Search query"
        />
        <button
          type="submit"
          className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Search
        </button>
      </form>

      {query ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm text-slate-600">
            Showing results for <span className="font-semibold text-slate-900">{query}</span>.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Kynthai search is being rolled out. In the meantime, try these starting points:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
            <li><Link className="text-emerald-700 underline" href="/faq">Frequently asked questions</Link></li>
            <li><Link className="text-emerald-700 underline" href="/features">Features</Link></li>
            <li><Link className="text-emerald-700 underline" href="/pricing">Pricing</Link></li>
            <li><Link className="text-emerald-700 underline" href="/about">About Kynthai</Link></li>
            <li><Link className="text-emerald-700 underline" href="/medical-disclaimer">Medical disclaimer</Link></li>
          </ul>
        </div>
      ) : (
        <p className="mt-6 text-slate-600">
          Enter a term above to search Kynthai pages and help content.
        </p>
      )}
    </main>
  )
}