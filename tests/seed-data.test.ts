import { describe, expect, test } from 'bun:test';
import { SEED_CATEGORIES, SEED_UMKM, validateSeedData } from '../prisma/seed-data';

describe('data seed', () => {
  test('lolos validasi tanpa kesalahan', () => {
    const result = validateSeedData();

    expect(result.errors).toEqual([]);
    expect(result.umkmCount).toBe(SEED_UMKM.length);
    expect(result.productCount).toBeGreaterThan(0);
    expect(result.maxUmkmDescription).toBeLessThanOrEqual(191);
    expect(result.maxProductDescription).toBeLessThanOrEqual(191);
  });

  test('kategori unik dan semua UMKM memakai kategori yang terdaftar', () => {
    const ids = new Set(SEED_CATEGORIES.map((category) => category.id));
    const names = new Set(SEED_CATEGORIES.map((category) => category.name.toLowerCase()));

    expect(ids.size).toBe(SEED_CATEGORIES.length);
    expect(names.size).toBe(SEED_CATEGORIES.length);
    for (const umkm of SEED_UMKM) {
      expect(ids.has(umkm.categoryId)).toBe(true);
      expect(['active', 'pending']).toContain(umkm.status);
    }
  });
});
