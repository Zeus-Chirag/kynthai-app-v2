/**
 * Redis-backed (Upstash) rate limiting.
 *
 * Kept in a separate module from `./rate-limit` so the Edge Runtime bundle
 * used by middleware (which only needs the in-memory limiter) never pulls in
 * the @upstash SDK, whose Node-only APIs (process.version) triggered a build
 * warning on every build.
 */

import { NextRequest, NextResponse } from 'next/server'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'
import { getIp, rateLimit } from './rate-limit'

const redisLimiters = new Map<string, Ratelimit>()
const redisPrefix = 'kynthai:ratelimit'

function isRealUpstashConfig(url: string | undefined, token: string | undefined): boolean {
  if (!url || !token) return false
  if (url.length < 16 || token.length < 16) return false
  return !/PLACEHOLDER|placeholder|xxx|changeme|sample/i.test(url + token)
}

export function isDistributedRateLimitActive(): boolean {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  return isRealUpstashConfig(url, token)
}

function getRedisLimiter(limit = 100, windowMs = 60000): Ratelimit | null {
  const policy = `${limit}:${windowMs}`
  if (redisLimiters.has(policy)) return redisLimiters.get(policy)!
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!isRealUpstashConfig(url, token)) return null
  const redis = new Redis({ url: url!, token: token! })
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(limit, `${Math.max(1, Math.ceil(windowMs / 1000))} s`),
    analytics: true,
    prefix: `${redisPrefix}:${policy}`,
  })
  redisLimiters.set(policy, limiter)
  return limiter
}

export async function rateLimitProduction(req: NextRequest, limit = 100, windowMs = 60000): Promise<NextResponse | null> {
  // Import getIp from sibling module lazily to avoid circular import.
  const ip = getIp(req)

  try {
    const limiter = getRedisLimiter(limit, windowMs)
    if (limiter) {
      const { success, reset } = await limiter.limit(`${ip}:${req.nextUrl.pathname}`)
      if (!success) {
        const retryAfter = Math.ceil((reset - Date.now()) / 1000)
        return NextResponse.json(
          { error: 'Too many requests. Please try again later.' },
          { status: 429, headers: { 'Retry-After': String(retryAfter), 'X-RateLimit-Limit': String(limit), 'X-RateLimit-Remaining': '0' } }
        )
      }
      return null
    }
  } catch (err) {
    console.error('[rate-limit] Redis backend error — using in-memory fallback', err)
  }

  if (process.env.NODE_ENV === 'production') {
    console.warn('Rate limiting backend unavailable in production — using in-memory fallback')
  }
  return rateLimit(req, limit, windowMs)
}