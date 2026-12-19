function required(name: string): string {
  const value = Bun.env[name]?.trim();
  if (!value) {
    throw new Error(`Environment variable ${name} wajib diisi.`);
  }
  return value;
}

function parsePositiveInt(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
}

export const env = {
  DATABASE_URL: required('DATABASE_URL'),
  SECRET_KEY: required('SECRET_KEY'),
  SUPABASE_URL: required('SUPABASE_URL'),
  SUPABASE_SERVICE_ROLE_KEY: required('SUPABASE_SERVICE_ROLE_KEY'),
  SUPABASE_BUCKET: required('SUPABASE_BUCKET'),
  PORT: parsePositiveInt(Bun.env.PORT, 3000),
  JWT_EXPIRES_IN_SECONDS: parsePositiveInt(Bun.env.JWT_EXPIRES_IN_SECONDS, 60 * 60 * 24 * 7),
  CORS_ORIGINS: (Bun.env.CORS_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  TRUST_PROXY: Bun.env.TRUST_PROXY === 'true' || Bun.env.TRUST_PROXY === '1',
};
