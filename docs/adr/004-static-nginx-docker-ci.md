# ADR-004 · Hosting Statis Docker (Bun Build → Nginx) di Easypanel VPS dengan CI Quality Gates

- **Status:** Usulan (menunggu persetujuan Step 8)
- **Tanggal:** 29 Desember 2026
- **Terkait:** [.github/workflows/deploy.yml](../../.github/workflows/deploy.yml), [Dockerfile](../../Dockerfile)

## Konteks

Repositori saat ini sudah memiliki alur deploy produksi aktif: push ke branch `master` → GitHub Actions membangun Docker image multi-stage → push ke GHCR → memicu webhook **Easypanel** di VPS milik Wahyu. Namun saat ini workflow belum memiliki gerbang kualitas (lint, typecheck, test), belum ada konfigurasi `nginx.conf` khusus (security headers, caching, 404, redirect URL lama), dan masih tersisa file konfigurasi Vercel/Netlify/Cloudflare yang tidak dipakai.

## Alternatif yang Dievaluasi

1. **Pertahankan Docker (`oven/bun:1-slim` → `nginx:alpine`) + GHCR + Easypanel VPS, perkuat dengan `nginx.conf` & CI gates** — Dipilih.
2. **Pindah ke Cloudflare Pages** — CDN global gratis dan zero-ops, namun menambah platform baru di luar infrastruktur VPS Easypanel yang sudah berjalan. Layak dipertimbangkan jika nanti trafik internasional meningkat signifikan atau Wahyu ingin melepas pengelolaan VPS.
3. **Vercel / Netlify** — Tidak dibutuhkan untuk situs statis murni dan berpotensi membatasi bandwidth/fitur pada tier gratis.

## Keputusan

1. Pertahankan arsitektur deploy **GitHub Actions → GHCR → Easypanel VPS** agar selaras dengan infrastruktur yang sudah dimiliki Wahyu.
2. Tambahkan `nginx.conf` kustom di dalam image produksi untuk:
   - Header keamanan (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Frame-Options: DENY`).
   - Cache jangka panjang (`Cache-Control: public, max-age=31536000, immutable`) untuk aset ber-hash di `/_astro/`, dan `no-cache` / pendek untuk HTML.
   - Kompresi gzip, halaman `404.html` kustom, serta redirect `301` untuk URL warisan yang dipensiunkan (`/neovim/*` → `/`).
3. Tambahkan tahap verifikasi di GitHub Actions sebelum `docker/build-push-action`: `bun install --frozen-lockfile`, `bun run check` (`astro check`), `bun test`, `bun run build`, dan Playwright smoke + a11y + reduced-motion test.
4. Bersihkan konfigurasi hosting warisan (`netlify.toml`, `astro.config.vercel.mjs`, adapter Vercel/Cloudflare) saat Step 9 agar satu sumber kebenaran jelas.

## Konsekuensi & Trade-off

- **Positif:** Tidak ada migrasi DNS/hosting mendadak, kontrol penuh atas header keamanan & redirect, image produksi sangat kecil (~10–15 MB Nginx statis) dan dingin-mulai instan.
- **Negatif:** Latensi pengunjung internasional bergantung pada lokasi VPS (kecuali dipasangi Cloudflare proxy/CDN di depan domain `wahyukurnia.com`).
