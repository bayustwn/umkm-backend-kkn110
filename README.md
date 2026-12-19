# UMKM Manukan Wetan — Backend

Backend API untuk website UMKM Manukan Wetan. Dibangun dengan [Bun](https://bun.sh), [Hono](https://hono.dev), Prisma (MySQL), dan Supabase Storage.

## Prasyarat

- Bun >= 1.3
- Database MySQL/MariaDB
- Project Supabase (bucket public untuk gambar)

## Setup

1. Salin environment:
   ```bash
   cp .env.example .env
   ```
   Isi semua variabel wajib: `DATABASE_URL`, `SECRET_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_BUCKET`.
   Sesuaikan `CORS_ORIGINS` dengan domain frontend yang diizinkan (pisahkan dengan koma).

2. Install dependency + generate Prisma Client:
   ```bash
   bun install
   ```
   `postinstall` akan menjalankan `prisma generate`.

3. Jalankan:
   ```bash
   bun run dev   # mode hot reload
   bun run start # produksi
   ```

## Script

- `bun run dev` — jalankan server development
- `bun run start` — jalankan server
- `bun run build` / `bun run prisma:generate` — generate Prisma Client
- `bun run typecheck` — cek TypeScript
- `bun run lint` — jalankan ESLint

## Seed Data

Script seed bersifat idempoten: memperbarui 12 UMKM dan seluruh produknya berdasarkan ID yang sudah ada
(nama, deskripsi, dan gambar) tanpa mengubah data lain. Produk dan UMKM yang belum ada akan dibuat.

```bash
bun run seed:check # validasi data seed tanpa koneksi database
bun run seed       # jalankan seed ke database (butuh DATABASE_URL di .env)
```

Foto UMKM dan produk memakai URL CDN Pexels, sehingga tidak memerlukan upload ke Supabase Storage.

## Catatan Deploy

- Server membaca IP koneksi langsung dari Bun untuk rate limiting. Jika berjalan di balik reverse proxy, set `TRUST_PROXY=true` agar header `X-Forwarded-For` dipakai.
- `SECRET_KEY` wajib diisi dan bersifat rahasia; token admin JWT berlaku selama `JWT_EXPIRES_IN_SECONDS` (default 7 hari).
- Jika database sudah ada, cukup `prisma generate`; perubahan schema (`@updatedAt`) tidak mengubah struktur kolom.
