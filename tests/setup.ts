const TEST_ENV: Record<string, string> = {
  DATABASE_URL: 'postgresql://user:password@localhost:5432/umkm_test',
  SECRET_KEY: 'test-secret-key-that-is-at-least-32-characters',
  SUPABASE_URL: 'https://example.supabase.co',
  SUPABASE_SERVICE_ROLE_KEY: 'test-service-role-key',
  SUPABASE_BUCKET: 'umkm-images',
  TRUST_PROXY: 'true',
};

for (const [key, value] of Object.entries(TEST_ENV)) {
  process.env[key] = value;
}

delete process.env.CORS_ORIGINS;
delete process.env.PORT;
delete process.env.JWT_EXPIRES_IN_SECONDS;
