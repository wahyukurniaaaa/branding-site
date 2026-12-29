# 09 · Engineering Foundation

**Status · Disetujui Wahyu sebagai dasar [implementasi halaman Step 10](10-implementation-progress.md).** Fondasi proyek Astro 5 + Bun telah diimplementasikan sesuai [arsitektur Step 8](08-technical-architecture.md) dan [design system Step 6B](06-wireframe-design-system.md#sistem).

## 1. Tujuan tahap ini

Membangun fondasi teknis yang bersih, minimal, aksesibel, dan siap berkembang sebelum merangkai halaman penuh:

- Inisialisasi proyek bersih dengan **Bun** (`bun.lock`, `bun 1.5.0`) dan **Astro 5** (`output: 'static'`).
- Pemangkasan dependensi dan berkas warisan (`react`, `daisyui`, `tailwindcss`, `gsap`, `@fancyapps/ui`, `package-particlefx`, `hotkeypad`, `neovim/*`, adapter Vercel/Cloudflare).
- Implementasi token desain, tipografi self-hosted, layout primitives, komponen dasar, fondasi aksesibilitas, skema konten, testing, CI/CD, dan **Component Showcase** (`/foundation/`).

---

## 2. Struktur Direktori & Alasan Desain

```text
src/
├── assets/
│   └── portrait-wahyu.png          # Potret master 1500x2000 RGBA untuk pipeline Astro <Picture>
├── components/
│   ├── primitives/
│   │   ├── ActionRow.astro         # Grup aksi responsif dengan wrapping terkendali
│   │   ├── Chapter.astro           # Grid editorial 4+8 (label bernomor + isi)
│   │   └── Container.astro         # Lebar maksimal 1280px dengan margin 60/40/32/20/16px
│   └── ui/
│       ├── BrandMark.astro         # Monogram W garis Kontur (SVG inline)
│       ├── Button.astro            # Tombol utama jingga #FF5728 dengan teks grafit (6,15:1)
│       ├── DisclosureNote.astro    # Panel informasi natif <details>/<summary> (0 KB JS)
│       ├── Footer.astro            # Footer semantik ID/EN
│       ├── Header.astro            # Header semantik ID/EN + draft-gating menu Tulisan
│       ├── Icon.astro              # 3 ikon SVG minimal (arrow-ne, arrow-down, arrow-left)
│       ├── SkipLink.astro          # Tautan lompat keyboard ke #main-content
│       └── TextLink.astro          # Tautan editorial bergaris bawah + panah aksen
├── content/
│   └── blog/                       # Koleksi tulisan (kosong hingga artikel nyata siap)
├── content.config.ts               # Skema Zod Astro 5 Content Layer + aturan tanggal terbit
├── layouts/
│   └── BaseLayout.astro            # HTML5 landmarks, SEO/OG/canonical, font lokal, SkipLink
├── lib/
│   ├── content.ts                  # Utilitas filterPublishedWriting, hasPublishedWriting, filterNavItems
│   └── site.ts                     # Konstanta identitas situs & struktur navigasi ID/EN
├── pages/
│   ├── index.astro                 # Placeholder fondasi (belum homepage lengkap / 3D)
│   ├── foundation.astro            # Component showcase & preview token (noindex, nofollow)
│   └── 404.astro                   # Halaman 404 editorial
└── styles/
    ├── tokens.css                  # Token Step 6B (warna, tipografi, spacing, radius, motion)
    └── global.css                  # Reset, skala tipografi, focus ring 2px+3px, reduced-motion
tests/
└── unit/
    └── content.test.ts             # Unit test bun:test untuk draft gating & navigasi
```

**Keputusan struktur utama:**
- **Memisahkan `primitives/` dan `ui/`** agar aturan komposisi grid (`Container`, `Chapter`, `ActionRow`) tidak bercampur dengan elemen interaksi (`Button`, `TextLink`, `DisclosureNote`).
- **Plain CSS custom properties tanpa Tailwind/DaisyUI** agar token Step 6B terpetakan 1∶1, tanpa abstraksi kelas utilitas yang berlebihan, dan menghasilkan bundel CSS tunggal yang sangat kecil (`16 KB` raw / `~3,5 KB` gzip).

---

## 3. Daftar Dependency & Fungsinya

### Production / Build (`dependencies`)

| Paket | Fungsi |
| --- | --- |
| `astro` | Static site generator, Content Collections, dan optimasi aset gambar. |
| `@astrojs/mdx` | Dukungan MDX untuk studi kasus dan catatan AI & Automation Lab. |
| `@astrojs/rss` | Generasi `/rss.xml` otomatis ketika artikel non-draft tersedia. |
| `@astrojs/sitemap` | Generasi `/sitemap-index.xml` otomatis (mengecualikan `/foundation/`). |
| `@fontsource/barlow-condensed` | Font lokal WOFF2 `600` untuk `display.name` (tanpa CDN pihak ketiga). |
| `@fontsource/public-sans` | Font lokal WOFF2 `400` & `600` untuk heading dan teks bacaan. |
| `@fontsource/ibm-plex-mono` | Font lokal WOFF2 `500` untuk label, metadata, dan kode. |

### Development (`devDependencies`)

| Paket | Fungsi |
| --- | --- |
| `@astrojs/check` | Pemeriksaan tipe dan template `.astro`. |
| `typescript` | Compiler TypeScript mode `strict`. |
| `@types/bun` | Deklarasi tipe untuk `bun:test` di `tests/unit/`. |
| `prettier` + `prettier-plugin-astro` | Konsistensi format kode TypeScript, CSS, dan Astro. |

---

## 4. Infrastructure, CI/CD & Keamanan

- **[Dockerfile](../Dockerfile):** Multi-stage `oven/bun:1-slim` (build) → `nginx:alpine` (serve statis).
- **[nginx.conf](../nginx.conf):** Security headers (CSP tanpa `unsafe-inline` pada script, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), gzip, cache immutable 1 tahun untuk `/_astro/`, custom `/404.html`, dan redirect `301` dari `/neovim/*` ke `/`.
- **[Containerfile.lerd](../Containerfile.lerd):** Menggunakan `oven/bun:1-slim` menjalankan `bun run dev` di port `4321`.
- **[.github/workflows/deploy.yml](../.github/workflows/deploy.yml):** Job `verify` (`format:check` → `astro check` → `bun test` → `bun run build`) berjalan pada PR dan push ke `master`; job `build-and-push` hanya berjalan pada `master` setelah `verify` lolos.

---

## 5. Hasil Verifikasi

| Pemeriksaan | Perintah | Hasil |
| --- | --- | --- |
| Format check | `bun run format:check` | **Lulus** (seluruh berkas sesuai Prettier) |
| Type & Astro check | `bun run check` | **Lulus** (`21 files`, `0 errors`, `0 warnings`, `0 hints`) |
| Unit tests | `bun test` | **Lulus** (`4 pass, 0 fail` dalam `19 ms`) |
| Static build | `bun run build` | **Lulus** (`3 pages` dalam `990 ms`, **0 KB JS** di `dist/_astro/`) |
| Visual showcase | Headless Chromium (`1280px` & `390px`) | **Lulus** (`/foundation/` & `/` tampil tajam, 0 overflow) |

Ukuran aset kritikal pada hasil build:
- CSS gabungan: `16 KB` raw (`~3,5 KB` gzip)
- Font WOFF2 Latin kritikal (4 berkas): `67 KB` total (dalam batas `<= 75 KB`)
- JavaScript di `dist/_astro/`: **`0 KB`**

---

## 6. Potensi Technical Debt & Tindak Lanjut

1. **Aset warisan di `public/`:** Berkas lama seperti `public/astro-vim.webp`, `public/neovim.webp`, dan `public/pfp.jpg` masih ada di folder `public/`. Akan dibersihkan saat halaman produksi selesai dirangkai dan diverifikasi tidak lagi dirujuk.
2. **Rute `/foundation/`:** Saat ini ditandai `noindex, nofollow` dan dikecualikan dari `sitemap.xml`. Sebelum peluncuran produksi akhir, putuskan apakah akan dihapus atau hanya diaktifkan di mode `import.meta.env.DEV`.
3. **Playwright E2E suite:** Skrip `test:e2e` sudah disiapkan di `package.json`, namun paket `@playwright/test` dan skenario E2E penuh (termasuk `axe-core` dan `prefers-reduced-motion`) sengaja ditunda sampai rute produksi dan hero Kontur dibangun pada tahap berikutnya agar dependensi tetap minimal di Step 9.
4. **Lerd local container:** `Containerfile.lerd` telah diperbarui ke `oven/bun:1-slim`; saat menjalankan situs lewat Lerd lokal, jalankan `lerd rebuild` agar image container diperbarui.

---

## 7. Acceptance Criteria Step 9

- [x] Proyek diinisialisasi bersih dengan Bun (`bun.lock`) dan Astro 5 static output.
- [x] Struktur direktori, `tsconfig.json` strict, dan Prettier terkonfigurasi.
- [x] Seluruh design tokens Step 6B, tipografi self-hosted, dan global styles terimplementasi.
- [x] Layout primitives (`Container`, `Chapter`, `ActionRow`) dan base components (`Header`, `Footer`, `BrandMark`, `Button`, `TextLink`, `DisclosureNote`, `SkipLink`, `Icon`) selesai dan bebas dari template UI library.
- [x] Content schema (`src/content.config.ts`) dan draft-gating helper teruji lewat `bun test`.
- [x] CI/CD (`deploy.yml`, `Dockerfile`, `nginx.conf`, `Containerfile.lerd`) siap.
- [x] Component showcase (`/foundation/`) tersedia dan diverifikasi di desktop & mobile.
- [x] Homepage lengkap dan fitur 3D Kontur **belum** diimplementasikan.
- [ ] **Persetujuan Wahyu** atas fondasi proyek sebelum lanjut ke tahap implementasi halaman & Hero Kontur.
