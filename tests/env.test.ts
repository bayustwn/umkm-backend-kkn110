import { describe, expect, test } from 'bun:test';
import { loadEnv } from '../src/utils/env';

const baseEnv = {
  DATABASE_URL: 'postgresql://user:password@localhost:5432/umkm',
  SECRET_KEY: 's'.repeat(32),
  SUPABASE_URL: 'https://abc.supabase.co/',
  SUPABASE_SERVICE_ROLE_KEY: 'service-role-key',
  SUPABASE_BUCKET: 'umkm-images',
};

describe('loadEnv', () => {
  test('mengisi nilai default dan menormalkan URL', () => {
    const config = loadEnv(baseEnv);

    expect(config.SECRET_KEY).toBe('s'.repeat(32));
    expect(config.SUPABASE_URL).toBe('https://abc.supabase.co');
    expect(loadEnv({ ...baseEnv, SUPABASE_URL: 'HTTPS://ABC.Supabase.co/' }).SUPABASE_URL).toBe(
      'https://abc.supabase.co',
    );
    expect(config.PORT).toBe(3000);
    expect(config.JWT_EXPIRES_IN_SECONDS).toBe(604800);
    expect(config.CORS_ORIGINS).toEqual([]);
    expect(config.TRUST_PROXY).toBe(false);
  });

  test('menolak environment variable wajib yang kosong', () => {
    expect(() => loadEnv({ ...baseEnv, DATABASE_URL: '   ' })).toThrow(
      'Environment variable DATABASE_URL wajib diisi.',
    );
    expect(() => loadEnv({ ...baseEnv, SUPABASE_BUCKET: undefined })).toThrow(
      'Environment variable SUPABASE_BUCKET wajib diisi.',
    );
  });

  test('menolak SECRET_KEY yang terlalu pendek', () => {
    expect(() => loadEnv({ ...baseEnv, SECRET_KEY: 'terlalu-pendek' })).toThrow(
      'Environment variable SECRET_KEY minimal 32 karakter.',
    );
  });

  test('menolak SUPABASE_URL yang bukan URL http/https valid', () => {
    expect(() => loadEnv({ ...baseEnv, SUPABASE_URL: 'ftp://abc.supabase.co' })).toThrow(
      'SUPABASE_URL',
    );
    expect(() => loadEnv({ ...baseEnv, SUPABASE_URL: 'https://abc.supabase.co/path' })).toThrow(
      'SUPABASE_URL',
    );
    expect(() => loadEnv({ ...baseEnv, SUPABASE_URL: 'bukan-url' })).toThrow('SUPABASE_URL');
  });

  test('memvalidasi PORT dan JWT_EXPIRES_IN_SECONDS', () => {
    expect(loadEnv({ ...baseEnv, PORT: '8080', JWT_EXPIRES_IN_SECONDS: '3600' })).toMatchObject({
      PORT: 8080,
      JWT_EXPIRES_IN_SECONDS: 3600,
    });
    expect(() => loadEnv({ ...baseEnv, PORT: '0' })).toThrow('PORT');
    expect(() => loadEnv({ ...baseEnv, PORT: '70000' })).toThrow('PORT');
    expect(() => loadEnv({ ...baseEnv, PORT: 'abc' })).toThrow('PORT');
    expect(() => loadEnv({ ...baseEnv, JWT_EXPIRES_IN_SECONDS: '-1' })).toThrow(
      'JWT_EXPIRES_IN_SECONDS',
    );
  });

  test('menormalkan dan memvalidasi CORS_ORIGINS', () => {
    const config = loadEnv({
      ...baseEnv,
      CORS_ORIGINS: 'http://localhost:5173/, https://example.com, http://localhost:5173',
    });
    expect(config.CORS_ORIGINS).toEqual(['http://localhost:5173', 'https://example.com']);

    expect(loadEnv({ ...baseEnv, CORS_ORIGINS: '*' }).CORS_ORIGINS).toEqual(['*']);
    expect(loadEnv({ ...baseEnv, CORS_ORIGINS: 'https://Example.COM/' }).CORS_ORIGINS).toEqual([
      'https://example.com',
    ]);
    expect(() => loadEnv({ ...baseEnv, CORS_ORIGINS: 'https://example.com/path' })).toThrow(
      'CORS_ORIGINS',
    );
    expect(() => loadEnv({ ...baseEnv, CORS_ORIGINS: 'bukan-origin' })).toThrow('CORS_ORIGINS');
  });

  test('memvalidasi TRUST_PROXY', () => {
    expect(loadEnv({ ...baseEnv, TRUST_PROXY: 'true' }).TRUST_PROXY).toBe(true);
    expect(loadEnv({ ...baseEnv, TRUST_PROXY: '1' }).TRUST_PROXY).toBe(true);
    expect(loadEnv({ ...baseEnv, TRUST_PROXY: 'false' }).TRUST_PROXY).toBe(false);
    expect(loadEnv({ ...baseEnv, TRUST_PROXY: '0' }).TRUST_PROXY).toBe(false);
    expect(() => loadEnv({ ...baseEnv, TRUST_PROXY: 'mungkin' })).toThrow('TRUST_PROXY');
  });
});
