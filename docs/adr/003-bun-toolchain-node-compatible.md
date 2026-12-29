# ADR-003 · Bun sebagai Toolchain Utama dengan Kompatibilitas Node.js

- **Status:** Usulan (menunggu persetujuan Step 8)
- **Tanggal:** 29 Desember 2026
- **Terkait:** Permintaan Wahyu untuk memakai Bun; [Dockerfile](../../Dockerfile); [Containerfile.lerd](../../Containerfile.lerd)

## Konteks

Wahyu menginginkan penggunaan **Bun** daripada Node.js bila memungkinkan. Pemeriksaan lingkungan saat ini menunjukkan:
- Mesin lokal saat ini memiliki `node v26.13.1` (via `mise`) dan **belum menginstal `bun`**.
- Situs produksi di-build dalam Docker Stage 1 lalu disajikan sebagai berkas statis oleh **`nginx:alpine`** di Stage 2 — artinya **tidak ada runtime Bun maupun Node.js di produksi**.
- Astro 5 menggunakan `sharp` (binding native `libvips`) untuk optimasi gambar saat build. Di Docker berbasis Alpine (`musl`), kombinasi `bun` + `sharp` lebih rentan bermasalah dibanding image Debian (`glibc`).

## Alternatif yang Dievaluasi

1. **Bun sebagai toolchain utama (dev, package manager, build, unit test) + `oven/bun:1-slim` di Docker Stage 1, tanpa API khusus Bun di kode aplikasi** — Dipilih.
2. **Bun total termasuk API khusus Bun (`Bun.file`, `Bun.serve`)** — Tidak diperlukan karena output situs statis dilayani Nginx; menambah risiko lock-in tanpa manfaat.
3. **Tetap Node.js + npm** — Stabil, namun tidak memenuhi preferensi Wahyu dan lebih lambat pada instalasi dependensi serta eksekusi skrip.

## Keputusan

1. Gunakan **Bun** (`bun.lock`, `bun install --frozen-lockfile`, `bun run dev`, `bun run build`, `bun test`) sebagai toolchain utama pengembangan, CI, dan Docker build stage.
2. Gunakan **`oven/bun:1-slim`** (Debian/glibc) pada Docker Stage 1 agar `sharp` berjalan stabil dengan prebuilt binary, sementara Stage 2 tetap **`nginx:alpine`** (~10 MB).
3. Untuk pengembangan lokal via Lerd, perbarui `Containerfile.lerd` menggunakan `oven/bun:1-slim` (atau instal `bun` di host dengan `lerd js:runtime bun` bila menjalankan dev server di host).
4. **Aturan keselamatan:** Jangan gunakan API eksklusif Bun di dalam kode `src/`. Pertahankan skrip `package.json` standar (`astro dev`, `astro check && astro build`) sehingga jika suatu saat ada ketidakcocokan versi Astro/Sharp/Playwright dengan Bun, fallback ke Node.js tetap bisa dilakukan tanpa mengubah kode aplikasi.

## Konsekuensi & Trade-off

- **Positif:** Instalasi paket dan build lebih cepat, `bun test` bawaan untuk unit test logika Kontur/konten tanpa Jest/Vitest tambahan, memenuhi preferensi Wahyu.
- **Negatif / Risiko:** Perlu instalasi `bun` di mesin lokal (atau lewat `Containerfile.lerd`). Saat menguji Playwright E2E, verifikasi `bunx playwright test` di awal Step 9; jika worker Playwright mengalami kendala di versi Bun tertentu, pisahkan job E2E di CI.
