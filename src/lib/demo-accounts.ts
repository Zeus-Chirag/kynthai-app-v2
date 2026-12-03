/**
 * The public product demo signs in with seeded, read-only identities that all
 * share one password. That password is retired for every other account on a
 * deployed host (see the DEMO_DISABLED guard in /api/auth/login), so this
 * allowlist is the single place that decides which identities may use it.
 *
 * Admin is deliberately NOT a demo sign-in: it can read every account, and the
 * demo only ever needs the four user-facing portals.
 */
export const DEMO_LOGIN_PASSWORD = 'Demo@2024'

export const DEMO_LOGIN_EMAILS: readonly string[] = [
  'patient@demo.kynthai.app',
  'priya@demo.kynthai.app',
  'pathlabs@demo.kynthai.app',
  'caretaker@demo.kynthai.app',
]

export function isDemoLoginAccount(email: string | null | undefined): boolean {
  if (!email) return false
  return DEMO_LOGIN_EMAILS.includes(email.trim().toLowerCase())
}
