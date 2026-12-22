import { describe, expect, test } from 'bun:test';
import {
  categorySchema,
  loginSchema,
  newsSchema,
  productInputSchema,
  productListSchema,
  productSchema,
  umkmSchema,
  updateUserSchema,
} from '../src/schemas';

describe('schema validasi', () => {
  test('loginSchema memvalidasi kredensial', () => {
    expect(loginSchema.safeParse({ username: ' admin ', password: 'rahasia' }).success).toBe(true);
    expect(loginSchema.safeParse({ username: '', password: 'rahasia' }).success).toBe(false);
    expect(loginSchema.safeParse({ username: 'admin', password: '123' }).success).toBe(false);
  });

  test('updateUserSchema menormalkan field kosong menjadi null', () => {
    const parsed = updateUserSchema.parse({ telp: '', email: '', instagram: '' });
    expect(parsed).toMatchObject({ telp: null, email: null, instagram: null });

    expect(updateUserSchema.safeParse({ email: 'bukan-email' }).success).toBe(false);
    expect(updateUserSchema.safeParse({ telp: 'abc' }).success).toBe(false);
    expect(updateUserSchema.safeParse({ newPassword: '1234' }).success).toBe(false);
  });

  test('newsSchema membersihkan HTML berbahaya dan mempertahankan teks polos', () => {
    const plain = newsSchema.parse({ title: 'Judul', content: 'Kopi & Roti <3' });
    expect(plain.content).toBe('Kopi & Roti <3');

    const html = newsSchema.parse({
      title: 'Judul',
      content:
        '<p onclick="alert(1)">Halo <strong>warga</strong></p><script>alert(1)</script><a href="javascript:alert(1)">tautan</a><a href="https://example.com">luar</a><div>blok</div>',
    });
    expect(html.content).toContain('<strong>warga</strong>');
    expect(html.content).not.toContain('script');
    expect(html.content).not.toContain('onclick');
    expect(html.content).not.toContain('javascript:');
    expect(html.content).toContain('rel="noopener noreferrer"');
    expect(html.content).toContain('<p>blok</p>');

    expect(
      newsSchema.safeParse({ title: 'Judul', content: '<script>alert(1)</script>' }).success,
    ).toBe(false);
  });

  test('categorySchema memvalidasi nama kategori', () => {
    expect(categorySchema.parse({ name: '  Kuliner ' }).name).toBe('Kuliner');
    expect(categorySchema.safeParse({ name: '   ' }).success).toBe(false);
    expect(categorySchema.safeParse({ name: 'x'.repeat(101) }).success).toBe(false);
  });

  test('umkmSchema memvalidasi field dan koordinat', () => {
    const valid = umkmSchema.parse({
      name: 'Warung Bu Sari',
      address: 'Manukan Wetan',
      phone: '081234567890',
      description: 'Masakan rumahan',
      categoryId: 'c1',
      latitude: '-7.2524',
      longitude: '112.6761',
    });
    expect(valid.latitude).toBe(-7.2524);
    expect(valid.longitude).toBe(112.6761);

    expect(
      umkmSchema.safeParse({
        ...valid,
        phone: 'abc',
      }).success,
    ).toBe(false);
    expect(umkmSchema.safeParse({ ...valid, latitude: '91' }).success).toBe(false);
    expect(umkmSchema.safeParse({ ...valid, longitude: '-181' }).success).toBe(false);
  });

  test('productSchema dan productInputSchema memvalidasi harga', () => {
    const parsed = productInputSchema.parse({
      name: 'Roti',
      description: '',
      price: '15000.50',
    });
    expect(parsed).toEqual({ name: 'Roti', description: null, price: 15000.5 });

    expect(productInputSchema.safeParse({ name: 'Roti', price: '0' }).success).toBe(false);
    expect(productInputSchema.safeParse({ name: 'Roti', price: '-5' }).success).toBe(false);
    expect(productInputSchema.safeParse({ name: 'Roti', price: '10.999' }).success).toBe(false);
    expect(productInputSchema.safeParse({ name: 'Roti', price: 'abc' }).success).toBe(false);
    expect(productSchema.safeParse({ name: 'Roti', price: '1000' }).success).toBe(false);
    expect(productSchema.safeParse({ umkmId: 'u1', name: 'Roti', price: '1000' }).success).toBe(
      true,
    );
  });

  test('productListSchema membatasi jumlah produk', () => {
    const product = { name: 'Produk', price: '1000' };
    expect(productListSchema.safeParse(Array.from({ length: 20 }, () => product)).success).toBe(
      true,
    );
    expect(productListSchema.safeParse(Array.from({ length: 21 }, () => product)).success).toBe(
      false,
    );
  });
});
