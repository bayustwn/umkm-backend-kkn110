import { describe, expect, spyOn, test } from 'bun:test';
import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
import { z } from 'zod';
import { Prisma } from '../src/generated/prisma';
import { AppError, errorHandler } from '../src/middleware/errorHandler';
import type { AppEnv } from '../src/types';

function createTestApp() {
  const app = new Hono<AppEnv>();
  app.onError(errorHandler);
  app.get('/app-error', () => {
    throw new AppError(403, 'Akses ditolak!');
  });
  app.get('/zod', () => {
    z.object({ name: z.string().min(1, 'Nama wajib diisi') }).parse({ name: '' });
    return new Response('ok');
  });
  app.get('/http', () => {
    throw new HTTPException(418, { message: 'Teko' });
  });
  app.get('/syntax', () => {
    throw new SyntaxError('rusak');
  });
  app.get('/prisma-dup', () => {
    throw new Prisma.PrismaClientKnownRequestError('duplikat', {
      code: 'P2002',
      clientVersion: '6.12.0',
    });
  });
  app.get('/prisma-missing', () => {
    throw new Prisma.PrismaClientKnownRequestError('hilang', {
      code: 'P2025',
      clientVersion: '6.12.0',
    });
  });
  app.get('/prisma-invalid', () => {
    throw new Prisma.PrismaClientKnownRequestError('kolom tidak valid', {
      code: 'P2023',
      clientVersion: '6.12.0',
    });
  });
  app.get('/prisma-init', () => {
    throw new Prisma.PrismaClientInitializationError('tidak bisa konek', '6.12.0');
  });
  app.get('/unknown', () => {
    throw new Error('boom');
  });
  return app;
}

describe('errorHandler', () => {
  test('memetakan AppError ke status dan pesan yang sesuai', async () => {
    const res = await createTestApp().request('/app-error');
    expect(res.status).toBe(403);
    expect(await res.json()).toEqual({ message: 'Akses ditolak!' });
  });

  test('memetakan ZodError ke 400 beserta daftar kesalahan', async () => {
    const res = await createTestApp().request('/zod');
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ message: 'Validasi gagal', errors: ['Nama wajib diisi'] });
  });

  test('memetakan HTTPException ke status aslinya', async () => {
    const res = await createTestApp().request('/http');
    expect(res.status).toBe(418);
    expect(await res.json()).toEqual({ message: 'Teko' });
  });

  test('memetakan SyntaxError ke 400 body JSON tidak valid', async () => {
    const res = await createTestApp().request('/syntax');
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ message: 'Body JSON tidak valid' });
  });

  test('memetakan error Prisma yang umum', async () => {
    const app = createTestApp();

    const duplicate = await app.request('/prisma-dup');
    expect(duplicate.status).toBe(409);
    expect(await duplicate.json()).toEqual({ message: 'Data yang sama sudah ada!' });

    const missing = await app.request('/prisma-missing');
    expect(missing.status).toBe(404);
    expect(await missing.json()).toEqual({ message: 'Data tidak ditemukan!' });

    const invalid = await app.request('/prisma-invalid');
    expect(invalid.status).toBe(400);
    expect(await invalid.json()).toEqual({ message: 'Data tidak valid!' });
  });

  test('menyembunyikan detail kegagalan inisialisasi database', async () => {
    const errorSpy = spyOn(console, 'error').mockImplementation(() => {});
    try {
      const res = await createTestApp().request('/prisma-init');
      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({ message: 'Database tidak dapat diakses' });
      expect(errorSpy).toHaveBeenCalled();
    } finally {
      errorSpy.mockRestore();
    }
  });

  test('menyembunyikan detail error tak terduga sebagai 500', async () => {
    const errorSpy = spyOn(console, 'error').mockImplementation(() => {});
    try {
      const res = await createTestApp().request('/unknown');
      expect(res.status).toBe(500);
      expect(await res.json()).toEqual({ message: 'Server error' });
      expect(errorSpy).toHaveBeenCalled();
    } finally {
      errorSpy.mockRestore();
    }
  });
});
