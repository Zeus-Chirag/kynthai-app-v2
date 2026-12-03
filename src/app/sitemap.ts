import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://kynthai.app'
  const now = new Date()

  const pages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/download`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/learn`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/learn/medication-reminders`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/learn/best-medication-reminder-app`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/learn/best-medication-reminder-app-for-elderly-parents`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/learn/family-health-management`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/learn/drug-interactions`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/glossary`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/vs/medisafe`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/vs/mytherapy`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/vs/pill-reminder`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/what-is-kynthai`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/features`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/features/medication-reminders`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/features/caregiver-alerts`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/features/prescription-scanning`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/features/drug-interactions`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/features/doctor-consultations`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/features/lab-booking`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },

    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/cookies`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/accessibility`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/medical-disclaimer`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },

    { url: `${base}/refund-cancellation`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/privacy-practices`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/patient-rights`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/ccpa`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/grievance`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/legal`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/learn/how-to-improve-medication-adherence`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/learn/drug-interaction-checker`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/learn/family-medication-management`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/learn/medication-safety-for-seniors`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/learn/free-medication-reminder-app`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/learn/caregiver-medication-management`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/learn/pill-organizer-vs-medication-app`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/learn/family-health-tracking`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/learn/state-of-medication-adherence`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/learn/when-a-parent-refuses-medication`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/learn/sharing-medication-care-with-siblings`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/press`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/resources`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/link-to-us`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ]

  return pages
}
