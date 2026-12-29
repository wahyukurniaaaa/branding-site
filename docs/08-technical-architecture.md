# 08 · Technical Architecture & Proof of Concept

**Status · Disetujui Wahyu sebagai dasar [fondasi proyek tahap 9](09-engineering-foundation.md).** Seluruh uji teknis dijalankan secara terisolasi pada [PoC Hero Kontur](../design/poc/hero-kontur/index.html).

## 1. Tujuan tahap ini & hal yang sudah diketahui

Tahap ini menerjemahkan [spesifikasi desain Step 7](07-high-fidelity-design.md), [design system Step 6B](06-wireframe-design-system.md#sistem), dan [arsitektur informasi Step 4](04-information-architecture.md) menjadi arsitektur teknis yang ringan, cepat, aksesibel, aman, dan mudah dirawat—serta memvalidasi risiko teknis tertinggi (hero Kontur + potret berlapis) melalui Proof of Concept terisolasi sebelum menulis kode produksi.

### Fakta proyek saat ini

- **Sifat situs:** Situs personal brand editorial statis dengan 3 halaman inti (`/`, `/work/smartoffice/`, `/en/`) + arsip bersyarat (`/blog/`, `/blog/[slug]/`, `/rss.xml`). Tidak membutuhkan login, database runtime, atau SSR dinamis.
- **Identitas visual terpilih:** *The Living Architecture — Kontur* (2 lapisan kurva parametrik 3D di belakang kepala dan depan bahu + potret monokrom `1500 × 2000` RGBA di tengahnya; transisi sekali 12,7 detik **Kontur → Lipatan → Selaras / W**).
- **Kondisi repositori saat ini:** Sudah menggunakan Astro 5 (`output: 'static'`), tetapi membawa banyak dependensi warisan yang tidak dibutuhkan desain baru (`react`, `react-dom`, `@astrojs/react`, `daisyui`, `gsap`, `@fancyapps/ui`, `package-particlefx`, `hotkeypad`, 3 paket iconify penuh, dan adapter Vercel/Cloudflare).
- **Deploy aktif saat ini:** GitHub Actions (`.github/workflows/deploy.yml`) membangun Docker multi-stage (`Dockerfile`: build → `nginx:alpine`) lalu push ke GHCR dan memicu webhook **Easypanel** di VPS.
- **Preferensi runtime Wahyu:** Menggunakan **Bun** sebagai pengganti Node.js bila memungkinkan. Pemeriksaan mesin lokal menunjukkan `bun` belum terinstal di host (saat ini `node v26.13.1` via `mise`), sementara `Containerfile.lerd` masih memakai image PHP-FPM dengan `npm run dev`.

---

## 2. Evaluasi Alternatif (Berdasarkan Kebutuhan Aktual)

### 2.1 Web Framework: Astro vs Next.js vs SvelteKit vs Nuxt

| Kriteria | Astro 5 (Rekomendasi) | Next.js (`output: 'export'`) | SvelteKit (`adapter-static`) | Nuxt (`nuxt generate`) |
| --- | --- | --- | --- | --- |
| Baseline JS di halaman bacaan | **0 KB** | ~85–100 KB gzip (React runtime) | ~10–15 KB gzip (client router) | ~35–50 KB+ gzip (Vue runtime) |
| Model rendering | Static HTML + opt-in vanilla TS island | React hydration penuh | Svelte hydration + router | Vue hydration + router |
| Content management | Content Collections + Zod bawaan | Perlu setup MDX/Contentlayer terpisah | Perlu mdsvex/loader tambahan | Nuxt Content (berat untuk 3–5 halaman) |
| Image optimization | `<Picture>` / `astro:assets` (AVIF/WebP) bawaan | `<Image>` terbatas di static export | `@sveltejs/enhanced-img` | `@nuxt/image` |
| Kesesuaian dengan repo | Sudah dipakai; cukup bersih-bersih dependensi | Migrasi penuh tanpa manfaat nyata | Migrasi penuh, runtime ekstra tidak perlu | Migrasi penuh, overhead Vue tidak perlu |

**Rekomendasi:** **Astro 5 (Static output, tanpa React/Vue/Svelte)** — lihat [ADR-001](adr/001-astro-static-islands.md).

### 2.2 Rendering 3D & Motion: Canvas 2D vs WebGL/OGL/Three.js/R3F/WebGPU vs GSAP/CSS

| Alternatif | Ukuran (gzip) | Evaluasi untuk *Kontur* |
| --- | ---: | --- |
| **Canvas 2D + Proyeksi Perspektif 3D (Rekomendasi)** | **~3–5 KB** | **Paling tepat.** Kontur hanya memproyeksikan 24–32 kurva Catmull-Rom + 1 potret berlapis. Garis tipis 1,65 px halus (*native antialiased*), layering belakang–potret–depan dalam 1 pass, startup instan, 100% browser support, nol risiko *WebGL context lost*. |
| **Native CSS Transitions (Rekomendasi UI)** | **0 KB** | Memenuhi seluruh token `120 ms` (hover/focus) dan `200 ms` (reveal) tanpa library animasi. |
| **GSAP** | ~25–35 KB | Tidak diperlukan; timeline 12,7 detik Kontur hanya ~40 baris `requestAnimationFrame` + *smoothstep*. |
| **OGL / Raw WebGL** | ~12–15 KB | Cocok jika butuh shader GPU/ribuan partikel, tetapi overkill untuk 32 kurva dan menambah kerumitan antialiasing garis tipis serta multi-pass layering potret. |
| **Three.js** | ~150+ KB | Berlebihan 30–50× dari kebutuhan aktual; langsung menghabiskan budget performa. |
| **React Three Fiber (R3F)** | ~200+ KB | Memaksa React di situs statis murni; melanggar prinsip performa dan kesederhanaan. |
| **WebGPU** | 0 KB API | Dukungan lintas browser/mobile (Safari lama, Firefox, Android kelas menengah) belum cukup merata untuk situs personal publik. |

**Rekomendasi:** **Zero-dependency Canvas 2D perspective projection** untuk Hero Kontur + **Native CSS** untuk UI — lihat [ADR-002](adr/002-canvas-2d-kontur-engine.md).

### 2.3 Runtime & Toolchain: Bun vs Node.js

**Tantangan asumsi yang perlu jujur:**
1. Di produksi, situs ini disajikan sebagai **HTML/CSS/JS statis oleh Nginx (`nginx:alpine`)**—bukan oleh server Bun maupun Node.js. Jadi Bun berperan sebagai **dev, package manager, build, dan unit test toolchain**, bukan production server.
2. Astro 5 menggunakan `sharp` (native `libvips`) saat optimasi gambar. Pada Docker berbasis Alpine (`musl`), kombinasi `bun` + `sharp` lebih rawan gagal dibanding Debian (`glibc`).

**Rekomendasi:** Gunakan **Bun** (`bun.lock`, `bun install --frozen-lockfile`, `bun run dev`, `bun run build`, `bun test`) + **`oven/bun:1-slim`** (Debian/glibc) pada Docker Stage 1, sambil **tidak memakai API khusus Bun di dalam `src/`** sehingga kompatibilitas Node.js tetap terjaga sebagai pengaman nol-biaya — lihat [ADR-003](adr/003-bun-toolchain-node-compatible.md).

---

## 3. Spesifikasi Arsitektur Sistem

```mermaid
flowchart LR
    subgraph Authoring["Authoring (Git + Bun)"]
        MD["Markdown/MDX<br/>Content Collections"]
        IMG["portrait-wahyu.png<br/>(1500x2000 RGBA)"]
        SRC["Astro Components +<br/>Vanilla TS Kontur Island"]
    end

    subgraph Build["CI & Docker Stage 1 (oven/bun:1-slim)"]
        CHK["astro check + bun test"]
        BLD["bun run build<br/>(Static HTML + AVIF/WebP + CSS)"]
        E2E["Playwright E2E + A11y +<br/>Reduced Motion"]
    end

    subgraph Prod["Docker Stage 2 (nginx:alpine · Easypanel VPS)"]
        NGX["Nginx + Security Headers +<br/>Immutable Cache + 301 Redirects"]
    end

    MD & IMG & SRC --> CHK --> BLD --> E2E --> NGX
```

### 3.1 Rendering Strategy & Component Boundaries

- **100% Static Site Generation (SSG):** Seluruh URL dirender ke HTML statis saat build.
- **Batas komponen (Component Boundaries):**
  - `src/layouts/BaseLayout.astro`: `<head>`, SEO metadata, Open Graph, `hreflang` (`id` ↔ `en`), JSON-LD (`Person` / `Article`), skip-link, preload font utama, header & footer.
  - `src/components/HeroKontur.astro`: Merender markup semantik hero + `<picture>` statis potret Wahyu sebagai baseline 0-JS + `<canvas hidden>` + tombol jeda/putar. Memuat script `src/scripts/kontur-engine.ts` sebagai module island hanya pada halaman yang memiliki hero (`/`, `/en/`).
  - `src/components/DiagramSmartOffice.astro` & `DiagramLabFlow.astro`: SVG statis inline semantik (`role="img"`, `aria-label`) — 0 KB JS.
  - `src/components/ContactSection.astro`: Tautan email (`mailto:` + tombol salin opsional < 0,5 KB JS dengan `aria-live="polite"`), LinkedIn, serta konteks undangan (coaching, seminar, kolaborasi) menggunakan `<details>`/`<summary>` HTML natif atau disclosure sederhana tanpa framework.
  - `src/styles/tokens.css` & `src/styles/global.css`: Token warna, tipografi, spacing, grid, dan focus ring dari Step 6B tanpa ketergantungan DaisyUI.

### 3.2 Content Management & AI Experiments

- **Astro Content Collections (`src/content/blog/`):** Satu koleksi tervalidasi Zod untuk `Insights` (`category: 'insights'`) dan `AI & Automation Lab` (`category: 'lab'`).
- **Draft gating otomatis:** Navigasi **Tulisan**, seksi **Tulisan terbaru** di beranda, dan `/rss.xml` hanya aktif ketika terdapat minimal satu entri dengan `draft: false` dan `publishedAt` valid (mencegah tanggal palsu dan arsip kosong).
- **Batas AI Lab:** Seluruh eksperimen awal berupa catatan statis dengan data sintetis dan skema SVG. Eksperimen AI interaktif di masa depan (jika ada) wajib terisolasi di endpoint server/n8n terpisah dengan rate limit dan secret di sisi server—tidak pernah menaruh API key di frontend. Lihat [ADR-005](adr/005-content-collections-and-ai-lab-boundary.md).

### 3.3 3D & Media Asset Pipeline

- **Potret master:** [portrait-wahyu.png](../design/high-fidelity/portrait-wahyu.png) (`1500 × 2000` RGBA) diproses saat build melalui `astro:assets` (`<Picture>`) menjadi:
  - AVIF & WebP responsif (`480w`, `720w`, `900w`) dengan transparansi penuh untuk `<picture>` fallback sekaligus sumber tekstur `kontur-engine.ts` (sehingga tidak ada double-download gambar!).
  - Target ukuran gambar hero: `<= 90 KB` (AVIF) / `<= 150 KB` (WebP).
- **Font self-hosted (WOFF2 subset):** `Barlow Condensed 600`, `Public Sans 400/600`, dan `IBM Plex Mono 500` disajikan lokal (via `@fontsource` atau file `.woff2` di `public/fonts/`) dengan `font-display: swap` agar tidak bergantung pada Google Fonts CDN dan bebas kebocoran data pengunjung.

### 3.4 Progressive Enhancement & Graceful Degradation

1. **Layer 0 (HTML + CSS saja / JS nonaktif):** Seluruh teks, hierarki, tautan, studi kasus, dan `<picture>` potret Wahyu tampil lengkap dengan `CLS = 0`.
2. **Layer 1 (`prefers-reduced-motion: reduce`):** Canvas merender pose diam awal (`t = 0`), paralaks & autoplay mati, tombol kontrol berganti menjadi perpindahan pose langsung (`Kontur → Lipatan → Selaras`).
3. **Layer 2 (Interaktif penuh):** Animasi 12,7 detik berjalan sekali lalu berhenti di **Selaras (W)**; DPR dibatasi `<= 2`; kurva adaptif (`24` mobile, `32` desktop); auto-pause saat keluar viewport (`IntersectionObserver`) atau tab tidak aktif (`visibilitychange`); *performance watchdog* menghentikan animasi ke pose statis bila frame time `> 28 ms` selama 20 frame berturut-turut.

### 3.5 Performance Budget

| Metrik / Aset | Target Ketat |
| --- | --- |
| Total JS di halaman bacaan (`/work/smartoffice/`, `/blog/*`) | **0 KB** |
| Total JS di beranda (`/`, `/en/`) | **<= 6 KB gzip** (engine Kontur + salin email) |
| Total CSS (seluruh situs) | **<= 12 KB gzip** |
| Potret hero (AVIF / WebP 900w) | **<= 150 KB** |
| Font WOFF2 (kritikal above-the-fold) | **<= 75 KB** |
| LCP (Desktop & Mobile 4G) | **< 1,8 s** (Desktop) / **< 2,5 s** (Mobile) |
| CLS | **0,00** (maks. `< 0,02`) |
| INP | **< 100 ms** |
| Kontur steady-state frame time | **< 8 ms / frame** (budget 60 fps = 16,6 ms) |

### 3.6 Accessibility Strategy

- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`), satu `<h1>` per halaman, *skip-to-content link*.
- Target sentuh minimal `44 × 44 px`, kontras warna terverifikasi Step 6B (`#F1F2ED` di `#0C0D10` = `17,27∶1`; `#0C0D10` di `#FF5728` = `6,15∶1`).
- Focus ring terang `2 px` dengan offset `3 px` di atas grafit.
- Canvas dekoratif tidak menyimpan informasi teks apa pun; tombol jeda/putar memiliki `aria-label` dan `aria-pressed` dinamis; pesan salin email diumumkan via `aria-live="polite"`.
- Audit otomatis dengan `@axe-core/playwright` pada CI + uji keyboard manual & zoom 200% di Step 10.

### 3.7 Security

- Tidak ada backend publik, tidak ada formulir database, tidak ada cookie pelacakan, tidak ada API key di klien.
- Header keamanan di `nginx.conf`:
  - `Content-Security-Policy`: `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'` (diperketat tanpa `'unsafe-inline'` pada script).
  - `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `X-Frame-Options: DENY`.
- Dependensi minimal (pangkas ~15 paket warisan) mengurangi permukaan risiko supply-chain secara drastis; aktifkan `bun audit` / Dependabot di GitHub.

### 3.8 Testing Strategy

1. **Static & Type Checks:** `bun run check` (`astro check` + TypeScript strict + validasi skema Content Collections).
2. **Unit Tests (`bun test`):** Uji fungsi matematika Kontur (`spline`, `smooth`, `blend`, clamping DPR, state machine pause/reduced-motion) dan utilitas filter/draft-gating blog.
3. **E2E & Visual/A11y Tests (Playwright):**
   - Uji seluruh rute inti (`/`, `/work/smartoffice/`, `/en/`, `/blog/`, `/404`, redirect `/neovim/*`).
   - Uji responsif tanpa horizontal overflow di `320`, `390`, `768`, `1280 px`.
   - Uji `prefers-reduced-motion: reduce`, mode JS/Canvas fallback, navigasi keyboard, dan scan aksesibilitas (`axe-core`).

### 3.9 CI/CD, Hosting & Maintenance

- **CI/CD (GitHub Actions):** Pull request & push ke `master` menjalankan `oven-sh/setup-bun` → `bun install --frozen-lockfile` → `bun run check` → `bun test` → `bun run build` → Playwright tests. Hanya jika seluruh gerbang lolos, job `build-and-push` membangun Docker (`oven/bun:1-slim` → `nginx:alpine`), push ke GHCR, dan memicu webhook **Easypanel**. Lihat [ADR-004](adr/004-static-nginx-docker-ci.md).
- **Alternatif hosting:** Cloudflare Pages (zero-ops CDN global) tetap tercatat sebagai opsi mudah jika nanti ingin melepas VPS—cukup deploy folder `dist/` yang sama.
- **Maintenance:** Jumlah dependensi produksi ditargetkan `< 6` paket (`astro`, `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`, `sharp`, plus font lokal). Pembaruan cukup berkala tanpa risiko breaking change ekosistem React/Next.

---

## 4. Isolated Proof of Concept (Hero Kontur)

PoC terisolasi dibuat di:
- [design/poc/hero-kontur/index.html](../design/poc/hero-kontur/index.html)
- [design/poc/hero-kontur/kontur-engine.js](../design/poc/hero-kontur/kontur-engine.js)

### Hasil Pengujian PoC (Headless Chromium, CPU-only `--disable-gpu`)

| Skenario Uji | Viewport & DPR | Kurva | Ukuran Canvas | `avgFrameMs` | Status |
| --- | --- | ---: | --- | ---: | --- |
| Desktop standar | `1280 × 820`, DPR 1 | 32 | `669 × 634` | `18,60 ms` (4 frame awal)* | `playing`, 0 error |
| Desktop Retina | `1280 × 820`, DPR 2 | 32 | `1338 × 1267` | **`8,28 ms`** | `playing`, 0 error |
| Mobile Hi-DPI | `390 × 844`, DPR 3 → **clamped 2** | **24** | `1024 × 970` | **`8,47 ms`** | `playing`, 0 overflow |
| Fallback (Tanpa 3D) | `1280 × 820`, `?fallback=1` | 0 | tersembunyi | — | `fallback`, `<img>` tampil utuh |
| Reduced Motion | `1280 × 820`, `reduce` | 32 | `669 × 634` | statis (1 render) | `reduced`, `t = 0`, tanpa autoplay |

*\*Catatan: Frame pertama mencakup warmup rasterisasi (~72 ms pada software rendering tanpa GPU), sedangkan frame berikutnya berjalan < 2 ms sehingga rata-rata turun cepat ke ~8 ms bahkan tanpa akselerasi GPU.*

- **Ukuran engine PoC (belum diminify):** `14,45 KB` raw / **`4,93 KB` gzip** (diperkirakan ~3 KB gzip setelah minify Astro/Vite).
- **Temuan PoC yang langsung diperbaiki:** Transisi `opacity 180ms` pada `<img>` fallback sempat memunculkan *ghosting* tipis saat handoff ke `<canvas>`; diubah menjadi sembunyi instan (`opacity: 0; visibility: hidden`) tepat setelah frame pertama canvas selesai digambar.

---

## 5. Architecture Decision Records (ADR)

- [ADR-001 · Astro 5 Static Output dengan Zero-JS Islands](adr/001-astro-static-islands.md)
- [ADR-002 · Engine Hero Kontur Berbasis Canvas 2D Perspective Projection + Native CSS](adr/002-canvas-2d-kontur-engine.md)
- [ADR-003 · Bun sebagai Toolchain Utama dengan Kompatibilitas Node.js](adr/003-bun-toolchain-node-compatible.md)
- [ADR-004 · Hosting Statis Docker (Bun Build → Nginx) di Easypanel VPS dengan CI Quality Gates](adr/004-static-nginx-docker-ci.md)
- [ADR-005 · Manajemen Konten dengan Astro Content Collections & Isolasi AI Lab](adr/005-content-collections-and-ai-lab-boundary.md)

---

## 6. Acceptance Criteria Step 8

- [x] Seluruh kebutuhan teknis dari Step 4–7 dipetakan (static content, SEO, responsive, 3D/Kontur, motion, AI Lab).
- [x] Alternatif framework (`Astro`, `Next.js`, `SvelteKit`, `Nuxt`), grafis/animasi (`Three.js`, `R3F`, `OGL`, `WebGL`, `WebGPU`, `GSAP`, `Canvas 2D`, `Native CSS`), serta runtime (`Bun` vs `Node.js`) dibandingkan berdasarkan kebutuhan aktual.
- [x] Arsitektur lengkap (rendering, komponen, konten, pipeline aset, progressive enhancement, performance budget, a11y, security, testing, CI/CD, hosting, maintenance) terdokumentasi.
- [x] Isolated PoC Hero Kontur dibuat dan diuji pada desktop, mobile (DPR clamp), fallback tanpa 3D, dan `prefers-reduced-motion`.
- [x] Lima ADR tersimpan di `docs/adr/`.
- [x] Tidak ada perubahan pada kode produksi.
- [ ] **Persetujuan Wahyu** atas arsitektur teknis, pemilihan Bun, dan ADR sebelum masuk ke Step 9 (Implementation).
