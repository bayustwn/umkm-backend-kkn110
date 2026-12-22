import { describe, expect, test } from 'bun:test';
import { Hono } from 'hono';
import { createRateLimiter } from '../src/middleware/rateLimiter';
import type { AppEnv } from '../src/types';

function createTestApp(maxRequests: number) {
  const app = new Hono<AppEnv>();
  app.use(
    '*',
    createRateLimiter({ maxRequests, windowMs: 60_000, keyPrefix: `test-${Math.random()}` }),
  );
  app.get('/', (c) => c.text('ok'));
  return app;
}

describe('createRateLimiter', () => {
  test('membatasi request per IP dan mengirim header rate limit', async () => {
    const app = createTestApp(2);
    const headers = { 'x-forwarded-for': '203.0.113.10' };

    const first = await app.request('/', { headers });
    expect(first.status).toBe(200);
    expect(first.headers.get('x-ratelimit-limit')).toBe('2');
    expect(first.headers.get('x-ratelimit-remaining')).toBe('1');
    expect(Number(first.headers.get('x-ratelimit-reset'))).toBeGreaterThan(0);

    const second = await app.request('/', { headers });
    expect(second.status).toBe(200);
    expect(second.headers.get('x-ratelimit-remaining')).toBe('0');

    const third = await app.request('/', { headers });
    expect(third.status).toBe(429);
    expect(third.headers.get('x-ratelimit-remaining')).toBe('0');
    expect(Number(third.headers.get('retry-after'))).toBeGreaterThan(0);
    expect(await third.json()).toEqual({
      message: 'Terlalu banyak permintaan, coba lagi nanti.',
    });
  });

  test('menghitung kuota secara terpisah untuk setiap IP', async () => {
    const app = createTestApp(1);

    const first = await app.request('/', { headers: { 'x-forwarded-for': '203.0.113.11' } });
    expect(first.status).toBe(200);

    const blocked = await app.request('/', { headers: { 'x-forwarded-for': '203.0.113.11' } });
    expect(blocked.status).toBe(429);

    const otherIp = await app.request('/', { headers: { 'x-forwarded-for': '203.0.113.12' } });
    expect(otherIp.status).toBe(200);
  });

  test('tidak membatasi request preflight OPTIONS', async () => {
    const app = createTestApp(1);
    const headers = { 'x-forwarded-for': '203.0.113.13' };

    await app.request('/', { headers });
    const options = await app.request('/', { method: 'OPTIONS', headers });
    expect(options.status).not.toBe(429);
  });
});
