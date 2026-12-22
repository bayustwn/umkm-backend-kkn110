import { describe, expect, test } from 'bun:test';
import { app } from '../src/app';

describe('app', () => {
  test('GET / mengembalikan informasi API', async () => {
    const res = await app.request('/');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ name: 'UMKM Manukan Wetan API', status: 'ok' });
  });

  test('GET /health mengembalikan status ok', async () => {
    const res = await app.request('/health');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: 'ok' });
    expect(res.headers.get('x-ratelimit-limit')).toBe('300');
    expect(res.headers.get('x-content-type-options')).toBe('nosniff');
  });

  test('rute yang tidak ada mengembalikan 404 JSON', async () => {
    const res = await app.request('/tidak-ada');
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ message: 'Endpoint tidak ditemukan' });
  });

  test('CORS mengizinkan origin default dan menolak origin lain', async () => {
    const allowed = await app.request('/health', {
      headers: { origin: 'http://localhost:5173' },
    });
    expect(allowed.headers.get('access-control-allow-origin')).toBe('http://localhost:5173');

    const blocked = await app.request('/health', {
      headers: { origin: 'https://evil.example' },
    });
    expect(blocked.headers.get('access-control-allow-origin')).toBeNull();
  });
});
