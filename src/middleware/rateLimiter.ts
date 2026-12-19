import type { Context, Next } from 'hono';
import { env } from '../utils/env';

interface RateLimitRecord {
  count: number;
  resetTime: number;
}

interface RateLimiterOptions {
  maxRequests?: number;
  windowMs?: number;
  keyPrefix?: string;
  maxEntries?: number;
}

interface BunServerLike {
  requestIP?: (request: Request) => { address?: string } | null;
}

function getClientIp(c: Context): string {
  if (env.TRUST_PROXY) {
    const cfIp = c.req.header('cf-connecting-ip')?.trim();
    if (cfIp) return cfIp;

    const forwarded = c.req.header('x-forwarded-for');
    if (forwarded) {
      const first = forwarded.split(',')[0]?.trim();
      if (first) return first;
    }

    const realIp = c.req.header('x-real-ip')?.trim();
    if (realIp) return realIp;
  }

  try {
    const server = c.env as BunServerLike | undefined;
    const info = server?.requestIP?.(c.req.raw);
    if (info?.address) return info.address;
  } catch {
    // Bun server info tidak tersedia
  }

  return 'unknown';
}

export const createRateLimiter = ({
  maxRequests = 60,
  windowMs = 60_000,
  keyPrefix = 'global',
  maxEntries = 10_000,
}: RateLimiterOptions = {}) => {
  const store = new Map<string, RateLimitRecord>();
  let lastCleanup = Date.now();

  const cleanup = (now: number) => {
    if (now - lastCleanup < windowMs) return;
    lastCleanup = now;
    for (const [key, record] of store) {
      if (now > record.resetTime) store.delete(key);
    }
    // Jaga ukuran store agar tidak tumbuh tanpa batas
    while (store.size > maxEntries) {
      const oldestKey = store.keys().next().value;
      if (oldestKey === undefined) break;
      store.delete(oldestKey);
    }
  };

  return async (c: Context, next: Next) => {
    const now = Date.now();
    cleanup(now);

    const ip = getClientIp(c);
    const key = `${keyPrefix}:${ip}`;
    const record = store.get(key);

    if (!record || now > record.resetTime) {
      if (store.size >= maxEntries) {
        const oldestKey = store.keys().next().value;
        if (oldestKey !== undefined) store.delete(oldestKey);
      }
      store.set(key, { count: 1, resetTime: now + windowMs });
      await next();
      return;
    }

    if (record.count >= maxRequests) {
      const retryAfter = Math.max(1, Math.ceil((record.resetTime - now) / 1000));
      c.header('Retry-After', String(retryAfter));
      return c.json(
        { message: 'Terlalu banyak permintaan, coba lagi nanti.' },
        429,
      );
    }

    record.count++;
    await next();
  };
};

export const rateLimiter = (maxRequests = 60, windowMs = 60_000) =>
  createRateLimiter({ maxRequests, windowMs, keyPrefix: 'global' });
