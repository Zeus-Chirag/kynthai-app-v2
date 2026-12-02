import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Refund & Cancellation Policy — Kynthai' },
  description:
    'How refunds and cancellations work for Kynthai subscriptions, doctor consultations and lab orders.',
  alternates: { canonical: 'https://kynthai.app/refund-cancellation' },
  openGraph: {
    title: 'Refund & Cancellation Policy — Kynthai',
    description:
      'How refunds and cancellations work for Kynthai subscriptions, doctor consultations and lab orders.',
    url: 'https://kynthai.app/refund-cancellation',
    siteName: 'Kynthai',
    type: 'website',
  },
}

export default function RefundCancellationLayout({ children }: { children: React.ReactNode }) {
  return children
}
