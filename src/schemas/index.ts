import { z } from 'zod';
import { sanitizeNewsContent } from '../utils/sanitize';

const priceSchema = z
  .string({ error: 'Harga wajib diisi' })
  .trim()
  .min(1, 'Harga wajib diisi')
  .regex(/^\d+(\.\d{1,2})?$/, 'Harga harus berupa angka positif (maksimal 2 desimal)')
  .transform((value) => Number(value))
  .refine(
    (value) => value > 0 && value <= 9_999_999_999.99,
    'Harga harus lebih dari 0 dan maksimal 9.999.999.999,99',
  );

const latitudeSchema = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? Number(value) : undefined))
  .refine(
    (value) => value === undefined || (Number.isFinite(value) && value >= -90 && value <= 90),
    'Latitude harus berupa angka di antara -90 dan 90',
  );

const longitudeSchema = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? Number(value) : undefined))
  .refine(
    (value) => value === undefined || (Number.isFinite(value) && value >= -180 && value <= 180),
    'Longitude harus berupa angka di antara -180 dan 180',
  );

const optionalNullableText = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} maksimal ${max} karakter`)
    .optional()
    .transform((value) => (value === undefined ? undefined : value === '' ? null : value));

const optionalDescription = z
  .string()
  .trim()
  .max(191, 'Deskripsi maksimal 191 karakter')
  .optional()
  .transform((value) => (value === undefined ? undefined : value === '' ? null : value));

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, 'Username wajib diisi')
    .max(50, 'Username maksimal 50 karakter'),
  password: z.string().min(5, 'Password minimal 5 karakter').max(200, 'Password terlalu panjang'),
});

export const updateUserSchema = z.object({
  telp: optionalNullableText(30, 'Nomor telepon').refine(
    (value) => value === undefined || value === null || /^[0-9+\-\s]+$/.test(value),
    'Format nomor telepon tidak valid',
  ),
  email: optionalNullableText(191, 'Email').refine(
    (value) => value === undefined || value === null || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    'Format email tidak valid',
  ),
  instagram: optionalNullableText(100, 'Instagram'),
  currentPassword: z.string().max(200, 'Password terlalu panjang').optional(),
  newPassword: z
    .string()
    .min(5, 'Password baru minimal 5 karakter')
    .max(200, 'Password terlalu panjang')
    .optional(),
});

export const newsSchema = z.object({
  title: z.string().trim().min(1, 'Judul wajib diisi').max(200, 'Judul maksimal 200 karakter'),
  content: z
    .string()
    .trim()
    .min(1, 'Konten wajib diisi')
    .max(20_000, 'Konten maksimal 20.000 karakter')
    .transform(sanitizeNewsContent)
    .refine((value) => value.trim().length > 0, 'Konten wajib diisi'),
});

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Nama kategori tidak boleh kosong')
    .max(100, 'Nama kategori maksimal 100 karakter'),
});

export const umkmSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Nama UMKM wajib diisi')
    .max(100, 'Nama UMKM maksimal 100 karakter'),
  address: z.string().trim().min(1, 'Alamat wajib diisi').max(191, 'Alamat maksimal 191 karakter'),
  phone: z
    .string()
    .trim()
    .min(8, 'Nomor telepon minimal 8 karakter')
    .max(20, 'Nomor telepon maksimal 20 karakter')
    .regex(/^[0-9+\-\s]+$/, 'Nomor telepon hanya boleh berisi angka, +, -, dan spasi'),
  description: z
    .string()
    .trim()
    .min(1, 'Deskripsi wajib diisi')
    .max(191, 'Deskripsi maksimal 191 karakter'),
  categoryId: z.string().trim().min(1, 'Kategori wajib dipilih').max(36, 'Kategori tidak valid'),
  latitude: latitudeSchema,
  longitude: longitudeSchema,
});

export const productSchema = z.object({
  umkmId: z.string().trim().min(1, 'umkmId wajib diisi').max(36, 'umkmId tidak valid'),
  name: z
    .string()
    .trim()
    .min(1, 'Nama produk wajib diisi')
    .max(100, 'Nama produk maksimal 100 karakter'),
  description: optionalDescription,
  price: priceSchema,
});

export const productInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Nama produk wajib diisi')
    .max(100, 'Nama produk maksimal 100 karakter'),
  description: optionalDescription,
  price: priceSchema,
});

export const updateProductSchema = productInputSchema;

export const productListSchema = z.array(productInputSchema).max(20, 'Maksimal 20 produk per UMKM');
