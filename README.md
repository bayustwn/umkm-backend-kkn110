# UMKM Manukan Wetan — Backend

Backend API untuk website UMKM Manukan Wetan. Dibangun dengan [Bun](https://bun.sh), [Hono](https://hono.dev), Prisma (PostgreSQL), dan Supabase Storage.

## Prasyarat

- Bun >= 1.3
- Database PostgreSQL 16+
- Project Supabase (bucket public untuk gambar)

## Setup

1. Salin environment:

   ```bash
   cp .env.example .env
   ```

   Isi semua variabel wajib: `DATABASE_URL`, `SECRET_KEY` (minimal 32 karakter), `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_BUCKET`.
   Sesuaikan `CORS_ORIGINS` dengan domain frontend yang diizinkan (pisahkan dengan koma).
   Set `TRUST_PROXY=true` jika server berjalan di balik reverse proxy.

2. Install dependency + generate Prisma Client:

   ```bash
   bun install
   ```

   `postinstall` akan menjalankan `prisma generate`.

3. Siapkan database PostgreSQL, lalu jalankan migrasi:

   ```bash
   bun run db:deploy
   ```

   `bun run db:status` dapat dipakai untuk memeriksa status migrasi.

4. Jalankan:
   ```bash
   bun run dev   # mode hot reload
   bun run start # produksi
   ```

## Script

- `bun run dev` — jalankan server development
- `bun run start` — jalankan server
- `bun run build` / `bun run prisma:generate` — generate Prisma Client
- `bun run db:migrate` — buat & terapkan migrasi baru saat development
- `bun run db:deploy` — terapkan migrasi yang ada (produksi/CI)
- `bun run db:status` — cek status migrasi database
- `bun run typecheck` — cek TypeScript
- `bun run lint` — jalankan ESLint (type-aware)
- `bun run test` — jalankan unit test (Bun test)
- `bun run check` — typecheck + lint + test
- `bun run format` / `bun run format:check` — rapikan / cek format Prettier

## Migrasi Database

Migrasi tersimpan di `prisma/migrations` (PostgreSQL) dan dijalankan berurutan:

- `20261222000000_init_postgresql` — skema awal PostgreSQL: enum `UmkmStatus` (`pending`/`active`), tabel `news`, `category`, `user`, `umkm`, `product`, index, unique constraint, dan foreign key dengan `ON DELETE CASCADE`/`RESTRICT`.

Setelah mengubah `prisma/schema.prisma`, buat migrasi baru dengan `bun run db:migrate` dan commit file migrasinya.

## Seed Data

Script seed bersifat idempoten: memperbarui 12 UMKM dan seluruh produknya berdasarkan ID yang sudah ada
(nama, deskripsi, dan gambar) tanpa mengubah data lain. Produk dan UMKM yang belum ada akan dibuat.

```bash
bun run seed:check # validasi data seed tanpa koneksi database
bun run seed       # jalankan seed ke database (butuh DATABASE_URL di .env)
```

Foto UMKM dan produk memakai URL CDN Pexels, sehingga tidak memerlukan upload ke Supabase Storage.

## Endpoint Kesehatan

- `GET /` — informasi API
- `GET /health` — health check untuk monitoring/load balancer

## Catatan Deploy

- Server membaca IP koneksi langsung dari Bun untuk rate limiting. Jika berjalan di balik reverse proxy, set `TRUST_PROXY=true` agar header `X-Forwarded-For` dipakai.
- `SECRET_KEY` wajib diisi, minimal 32 karakter, dan bersifat rahasia; token admin JWT berlaku selama `JWT_EXPIRES_IN_SECONDS` (default 7 hari).
- Rate limiter mengirim header `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`, dan `Retry-After` saat kena limit.
- Jalankan `bun run db:deploy` saat deploy sebelum menjalankan server.

## Docker

`Dockerfile` tersedia untuk deployment produksi. Container akan menjalankan `bun run db:deploy` sebelum server start, lalu listen di port `3001`.

```bash
docker build -t umkm-api .
docker run -d --name umkm-api --env-file .env -p 127.0.0.1:3001:3001 --network shared-db umkm-api
```

Di produksi, container bergabung ke external Docker network `shared-db` dan terhubung ke container PostgreSQL bersama `shared-postgres` (database `umkm`, role `umkm`); `DATABASE_URL` di `.env` diarahkan ke `@shared-postgres:5432/umkm?schema=public`.
