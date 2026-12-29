# ADR-001 · Astro 5 Static Output dengan Zero-JS Islands

- **Status:** Usulan (menunggu persetujuan Step 8)
- **Tanggal:** 29 Desember 2026
- **Terkait:** [04 · Information Architecture](../04-information-architecture.md), [07 · High-Fidelity Design](../07-high-fidelity-design.md)

## Konteks

Situs `wahyukurnia.com` yang telah disetujui memiliki tiga halaman inti (`/`, `/work/smartoffice/`, `/en/`), ditambah arsip bersyarat `/blog/` (Insights + AI & Automation Lab), `/blog/[slug]/`, `/rss.xml`, dan `/sitemap-index.xml`. Seluruh konten bersifat editorial statis tanpa autentikasi pengguna, tanpa database runtime, dan tanpa personalisasi server-side.

Repositori saat ini sudah memakai Astro 5 (`output: 'static'`), namun membawa banyak dependensi warisan yang tidak dibutuhkan desain baru (`react`, `react-dom`, `@astrojs/react`, `daisyui`, `gsap`, `@fancyapps/ui`, `package-particlefx`, `hotkeypad`, tiga paket ikon penuh, serta adapter Vercel & Cloudflare yang tidak dipakai).

## Alternatif yang Dievaluasi

1. **Astro 5 (Static + Vanilla TS Islands)** — Dipilih.
2. **Next.js (App Router, `output: 'export'`)** — Memaksa runtime React di klien (~85–100 KB gzip baseline) bahkan untuk halaman bacaan statis.
3. **SvelteKit (`adapter-static`)** — Runtime kecil (~10–15 KB gzip), namun tetap mengirim client-side router/hydrator dan membuang investasi Content Collections yang sudah ada.
4. **Nuxt 3/4 (`nuxt generate`)** — Overhead runtime Vue (~35–50 KB+ gzip) dan lapisan Nuxt Content yang berlebihan untuk 3–5 halaman editorial.

## Keputusan

Gunakan **Astro 5 dengan `output: 'static'`** dan **tanpa framework UI (hapus React/DaisyUI)**.

- Halaman bacaan (`/work/smartoffice/`, `/blog/`, `/blog/[slug]/`) mengirim **0 KB JavaScript** ke browser.
- Satu-satunya JavaScript di halaman utama (`/`, `/en/`) adalah modul vanilla TypeScript kecil untuk hero Kontur (~3 KB gzip setelah minify) dan tombol salin email opsional (< 0,5 KB).
- Styling menggunakan **CSS custom properties** sesuai token Step 6B (plain scoped CSS atau Tailwind CSS tanpa DaisyUI; rekomendasi: plain scoped CSS + token file agar nol lock-in dan ukuran CSS < 10 KB gzip).

## Konsekuensi & Trade-off

- **Positif:** Performa LCP/INP/TBT maksimal, bundle JS mendekati nol, SEO HTML penuh sejak byte pertama, pemeliharaan sangat ringan.
- **Negatif / Batas:** Jika suatu saat dibutuhkan aplikasi web interaktif kompleks (mis. dashboard penuh dengan state rumit), perlu menambahkan island framework atau memisahkannya ke subdomain terpisah. Untuk AI Lab eksperimental di masa depan, isolasi justru menguntungkan.
