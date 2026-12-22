import { describe, expect, test } from 'bun:test';
import { Hono } from 'hono';
import { sign } from 'hono/jwt';
import { verifyToken } from '../src/middleware/auth';
import { errorHandler } from '../src/middleware/errorHandler';
import { env } from '../src/utils/env';
import type { AppEnv } from '../src/types';

function createTestApp() {
  const app = new Hono<AppEnv>();
  app.onError(errorHandler);
  app.get('/protected', verifyToken(true), (c) => c.json({ ok: true }));
  return app;
}

describe('verifyToken', () => {
  test('menolak request tanpa header Authorization', async () => {
    const res = await createTestApp().request('/protected');
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ message: 'Token tidak valid!' });
  });

  test('menolak header dengan skema yang salah', async () => {
    const res = await createTestApp().request('/protected', {
      headers: { authorization: 'Basic abc' },
    });
    expect(res.status).toBe(401);
  });

  test('menolak token yang tidak valid', async () => {
    const res = await createTestApp().request('/protected', {
      headers: { authorization: 'Bearer bukan-token' },
    });
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({
      message: 'Token tidak valid atau sudah kedaluwarsa!',
    });
  });

  test('menolak payload token tanpa id', async () => {
    const token = await sign(
      { role: 'admin', exp: Math.floor(Date.now() / 1000) + 60 },
      env.SECRET_KEY,
      'HS256',
    );
    const res = await createTestApp().request('/protected', {
      headers: { authorization: `Bearer ${token}` },
    });
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ message: 'Token tidak valid!' });
  });

  test('menolak token dengan role bukan admin', async () => {
    const token = await sign(
      { id: 'user-1', role: 'user', exp: Math.floor(Date.now() / 1000) + 60 },
      env.SECRET_KEY,
      'HS256',
    );
    const res = await createTestApp().request('/protected', {
      headers: { authorization: `Bearer ${token}` },
    });
    expect(res.status).toBe(403);
    expect(await res.json()).toEqual({ message: 'Akses ditolak!' });
  });
});
