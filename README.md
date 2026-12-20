# Belajar Vibe Coding — Backend Starter

Backend starter project menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Prasyarat
- [Bun](https://bun.sh/) (v1.x)
- [MySQL](https://www.mysql.com/) server yang sedang berjalan

## Setup Lokal

1. **Install dependencies**
   ```bash
   bun install
   ```

2. **Konfigurasi environment**
   Salin `.env.example` menjadi `.env`, lalu sesuaikan `DATABASE_URL` dan `PORT`:
   ```bash
   cp .env.example .env
   ```

3. **Sinkronisasi atau migrasi schema database**
   - Generate file migrasi dari schema:
     ```bash
     bun run db:generate
     ```
   - Jalankan migrasi ke database:
     ```bash
     bun run db:migrate
     ```
   - Atau langsung push schema saat development:
     ```bash
     bun run db:push
     ```

4. **Jalankan server**
   - Mode development (auto-reload):
     ```bash
     bun run dev
     ```
   - Mode produksi:
     ```bash
     bun run start
     ```

## Struktur Direktori
- `src/index.ts` — Entry point server ElysiaJS
- `src/db/index.ts` — Koneksi MySQL & instance Drizzle ORM
- `src/db/schema.ts` — Definisi schema tabel Drizzle
- `drizzle.config.ts` — Konfigurasi Drizzle Kit
- `drizzle/` — Output file migrasi SQL (dibuat saat `db:generate`)

## Endpoint Dasar
- `GET /` — Status aplikasi
- `GET /health` — Health check aplikasi beserta koneksi MySQL
