export interface EnvConfig {
  DATABASE_URL: string;
  SECRET_KEY: string;
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  SUPABASE_BUCKET: string;
  PORT: number;
  JWT_EXPIRES_IN_SECONDS: number;
  CORS_ORIGINS: string[];
  TRUST_PROXY: boolean;
}

type EnvSource = Record<string, string | undefined>;

const MIN_SECRET_KEY_LENGTH = 32;
const DEFAULT_PORT = 3000;
const DEFAULT_JWT_EXPIRES_IN_SECONDS = 60 * 60 * 24 * 7;

function required(source: EnvSource, name: string): string {
  const value = source[name]?.trim();
  if (!value) {
    throw new Error(`Environment variable ${name} wajib diisi.`);
  }
  return value;
}

function parsePositiveInt(
  value: string | undefined,
  name: string,
  fallback: number,
  max?: number,
): number {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;

  const parsed = Number(trimmed);
  if (!Number.isInteger(parsed) || parsed <= 0 || (max !== undefined && parsed > max)) {
    const range =
      max !== undefined ? `bilangan bulat antara 1 dan ${max}` : 'bilangan bulat positif';
    throw new Error(`Environment variable ${name} harus berupa ${range}.`);
  }
  return parsed;
}

function parseOriginUrl(value: string, errorMessage: string): string {
  try {
    const url = new URL(value);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      throw new Error('protokol tidak didukung');
    }
    if (url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
      throw new Error('origin tidak valid');
    }
    return url.origin;
  } catch {
    throw new Error(errorMessage);
  }
}

function parseSupabaseUrl(value: string): string {
  return parseOriginUrl(
    value,
    'Environment variable SUPABASE_URL harus berupa URL http/https yang valid.',
  );
}

function parseCorsOrigins(value: string | undefined): string[] {
  const rawOrigins = (value ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  const origins = new Set<string>();
  for (const rawOrigin of rawOrigins) {
    if (rawOrigin === '*') {
      origins.add('*');
      continue;
    }

    origins.add(
      parseOriginUrl(
        rawOrigin,
        `CORS_ORIGINS berisi origin tidak valid: "${rawOrigin}". Gunakan format scheme://host[:port] atau "*".`,
      ),
    );
  }

  return [...origins];
}

function parseBoolean(value: string | undefined, name: string): boolean {
  const normalized = value?.trim().toLowerCase();
  if (!normalized || normalized === 'false' || normalized === '0') return false;
  if (normalized === 'true' || normalized === '1') return true;
  throw new Error(`Environment variable ${name} harus bernilai true/false atau 1/0.`);
}

export function loadEnv(source: EnvSource = Bun.env): EnvConfig {
  const secretKey = required(source, 'SECRET_KEY');
  if (secretKey.length < MIN_SECRET_KEY_LENGTH) {
    throw new Error(`Environment variable SECRET_KEY minimal ${MIN_SECRET_KEY_LENGTH} karakter.`);
  }

  return {
    DATABASE_URL: required(source, 'DATABASE_URL'),
    SECRET_KEY: secretKey,
    SUPABASE_URL: parseSupabaseUrl(required(source, 'SUPABASE_URL')),
    SUPABASE_SERVICE_ROLE_KEY: required(source, 'SUPABASE_SERVICE_ROLE_KEY'),
    SUPABASE_BUCKET: required(source, 'SUPABASE_BUCKET'),
    PORT: parsePositiveInt(source.PORT, 'PORT', DEFAULT_PORT, 65_535),
    JWT_EXPIRES_IN_SECONDS: parsePositiveInt(
      source.JWT_EXPIRES_IN_SECONDS,
      'JWT_EXPIRES_IN_SECONDS',
      DEFAULT_JWT_EXPIRES_IN_SECONDS,
    ),
    CORS_ORIGINS: parseCorsOrigins(source.CORS_ORIGINS),
    TRUST_PROXY: parseBoolean(source.TRUST_PROXY, 'TRUST_PROXY'),
  };
}

export const env = loadEnv(Bun.env);
