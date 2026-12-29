# 13 · Production Readiness & Website Launch Plan

**Status · Siap rilis (Menunggu persetujuan eksplisit Wahyu sebelum deployment produksi).** Belum ada push ke `master`, build GHCR, atau pemicuan webhook Easypanel yang dijalankan.

---

## 1. Ringkasan Audit Kesiapan Produksi (Hasil Pengujian Aktual vs Belum Dijalankan)

### 1.1 Pengujian yang Benar-Benar Dijalankan & Terverifikasi

| Domain Validasi | Status | Bukti & Hasil Aktual |
| --- | --- | --- |
| **Build & Type Safety** | **Lulus** | `bun run format:check` lulus; `astro check` (`43 files`) **0 errors, 0 warnings, 0 hints**; `bun test` **13 pass, 0 fail** (`3 files`); `bun run build` **8 halaman dalam `1,28 s`**. |
| **Responsive Behavior** | **Lulus** | Diuji pada lebar `320`, `390`, `768`, `960`, `1280 px` di Headless Chromium (`0` horizontal overflow di seluruh rute; hero mobile `390 × 844` menampilkan wajah utuh *above the fold*). |
| **Functional Testing** | **Lulus** | Seluruh `14` endpoint (`/` `/about/` `/services/` `/work/smartoffice/` `/blog/` `/lab/` `/en/` `/404.html` `/robots.txt` `/sitemap-index.xml` `/sitemap-0.xml` `/rss.xml` `/favicon.svg` `/og-image.png`) mengembalikan `HTTP 200`; `DisclosureNote` terbuka di `/`, `/services/`, `/en/`; simulator `/lab/` mengubah skenario & status `data-review="true"` secara instan. |
| **Accessibility** | **Lulus (Otomatis)** | Tepat `1` `<h1>`/halaman, semua landmark (`header`, `nav`, `main`, `footer`), `SkipLink`, `alt` gambar (`0` gambar tanpa alt), semua target sentuh `>= 44 px`, `aria-live="polite"` pada salin email & simulator Lab, kontras warna Step 6B (`17,27∶1` teks utama; `6,15∶1` CTA). |
| **Core Web Vitals (Lokal Chromium)** | **Lulus** | Diukur lewat `PerformanceObserver` pada `dist/`: `CLS = 0,0000` di 7/8 halaman dan `0,0142` di `/` (target `< 0,1`, budget `< 0,02`); `FCP/LCP = 120 ms` lokal; bundel JS `/` & `/en/` hanya **`3,80 KB` gzip** (`Kontur 3,29 KB` + `EmailAction 0,51 KB`), halaman bacaan **`0 KB` JS**. |
| **SEO & Metadata** | **Lulus** | Seluruh 8 halaman memiliki `<title>`, `<meta name="description">`, `canonical` `https://wahyukurnia.com/...`, `og:image` (`1200 × 630`), `twitter:card="summary_large_image"`, `favicon.svg` (**W**), `hreflang` (`id` ↔ `en`), JSON-LD `Person` & `Article`; `robots.txt` menunjuk `/sitemap-index.xml`; `sitemap-0.xml` berisi tepat 6 URL publik aktif. |
| **Content Accuracy** | **Lulus** | Bebas metrik palsu, tanggal palsu, testimoni fiktif, dan klaim tak terverifikasi; stack teknologi sesuai konfirmasi Wahyu (`PHP/Laravel, Go, TypeScript, PostgreSQL, Next.js, Astro, React, Svelte, Bun, React Native, Flutter`); nama klien SmartOffice tetap dijaga kerahasiaannya. |
| **Broken Links** | **Lulus** | `0` tautan internal rusak di seluruh rute (`HTTP 200`). |
| **Loading States & 3D Fallbacks** | **Lulus** | `<Picture>` AVIF (`9,4–28 KB`) / WebP (`22–84 KB`) dirender langsung di HTML (`fetchpriority="high"`, `loading="eager"`), `<canvas hidden>` hanya aktif setelah gambar selesai decode lalu menyembunyikan fallback instan (0 ghosting). |
| **Reduced Motion** | **Lulus** | Diuji dengan `--force-prefers-reduced-motion`: `data-kontur-state="reduced"`, animasi & paralaks mati, `@view-transition { navigation: none }`, transisi CSS nonaktif. |
| **Contact Functionality** | **Lulus** | Tautan `mailto:me@wahyukurnia.com` bersubjek konteks tersedia di seluruh jalur (6 di `/`, 1 di `/about/`, 2 di `/services/`, 2 di `/blog/`, 1 di `/lab/`, 3 di `/en/`), LinkedIn eksternal `noopener noreferrer`, dan tombol `Salin email` progresif dengan `aria-live="polite"`. |
| **Security Headers & Live Nginx CSP** | **Lulus** | Diuji langsung pada container **Podman `docker.io/library/nginx:alpine`** dengan [nginx.conf](../nginx.conf) & `dist/`: `nginx -t` lulus, `server_tokens off`, seluruh header keamanan (`Content-Security-Policy` dengan `script-src 'self'`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`) aktif, `Cache-Control: immutable` di `/_astro/`, dan **`0` CSP / console error** di Headless Chromium pada seluruh rute. |
| **Error Handling** | **Lulus** | Halaman [404.astro](../src/pages/404.astro) (`noindex`) dilayani oleh Nginx `error_page 404 /404.html` (terverifikasi `HTTP 404` pada `/anmol.pdf`). |
| **Privacy** | **Lulus** | `0` cookie pelacakan, `0` skrip pihak ketiga, `0` permintaan Google Fonts CDN (seluruh WOFF2 *self-hosted*), `0` panggilan API eksternal. |
| **Dependency Security (`bun audit`)** | **Catatan Build-Time** | `bun audit` melaporkan `27` advisori (1 critical, 8 high) pada `astro@5.18.2` & dependensi build-time (`sharp`, `zod`, `svgo`). **Dampak runtime produksi = NOL** karena produksi adalah HTML/CSS/JS statis di `nginx:alpine` tanpa Astro/Sharp/Node/Bun runtime. Meski begitu, upgrade ke `astro@7` dicatat sebagai agenda pemeliharaan terjadwal. |
| **Deployment Configuration** | **Lulus** | [Dockerfile](../Dockerfile) (`oven/bun:1-slim` → `nginx:alpine`), [nginx.conf](../nginx.conf), dan [.github/workflows/deploy.yml](../.github/workflows/deploy.yml) (job `verify` → `build-and-push` → webhook Easypanel) terkonfigurasi bersih. |

### 1.2 Pengujian yang Belum Dapat Dijalankan di Environment Ini (Wajib Pasca-Deploy / Manual)

| Pengujian | Status | Cara Menjalankan Pasca-Deploy |
| --- | --- | --- |
| **Lighthouse CLI / PageSpeed Insights** | Belum dijalankan (`lighthouse` CLI tidak terinstal di environment ini) | Jalankan PageSpeed Insights (`https://pagespeed.web.dev/`) untuk `/` dan `/work/smartoffice/` (Mobile & Desktop) segera setelah live di HTTPS. |
| **Cross-browser fisik (Safari macOS/iOS, Firefox, Android Chrome)** | Belum dijalankan (hanya Chromium 151 Headless tersedia di environment ini) | Uji manual di Safari iOS, Firefox desktop, dan Chrome Android (cek View Transitions graceful fallback di Firefox, rendering Canvas Kontur DPR, dan tombol salin email). |
| **Screen reader fisik (NVDA / VoiceOver / TalkBack)** | Belum dijalankan | Uji navigasi `Tab` + pembacaan `SkipLink`, `DisclosureNote`, `EmailAction`, dan `LabWorkflowDemo` dengan VoiceOver/NVDA. |
| **TLS / HTTPS & HSTS header** | Dikelola di lapisan reverse proxy Easypanel/Traefik/Cloudflare | Verifikasi sertifikat SSL & pengalihan `http://` → `https://` serta header `Strict-Transport-Security` di domain produksi `https://wahyukurnia.com`. |
| **Analytics** | Belum dipasang (sengaja 0 tracker saat peluncuran) | Jika ingin mengukur kunjungan pasca-rilis tanpa melanggar privasi, pertimbangkan analitik *cookieless/self-hosted* (mis. Umami atau Plausible di VPS Easypanel) atau Cloudflare Web Analytics, bukan `@vercel/analytics` lama. |

---

## 2. Migration Plan dari Website Lama

Seluruh 8 URL publik lama dari [audit Step 4](04-information-architecture.md) telah dipetakan dan **diuji langsung di container `nginx:alpine`**:

| URL Lama | Status & Target Baru | Hasil Uji Live Nginx |
| --- | --- | --- |
| `/` | Dipertahankan (desain baru, tetap memakai `#work`, `#how-i-work`, `#services`, `#contact`) | `HTTP 200` |
| `/blog/` | Dipertahankan (indeks transparan menuju SmartOffice & Lab; masuk sitemap otomatis saat artikel pertama terbit) | `HTTP 200` |
| `/rss.xml` | Dipertahankan (feed valid, terisi otomatis saat artikel pertama terbit) | `HTTP 200` |
| `/neovim/` | **`301 Moved Permanently`** → `/` | Terverifikasi `301 → /` |
| `/neovim/about/` | **`301 Moved Permanently`** → `/about/` | Terverifikasi `301 → /about/` |
| `/neovim/projects/` | **`301 Moved Permanently`** → `/#work` | Terverifikasi `301 → /#work` |
| `/neovim/contact/` | **`301 Moved Permanently`** → `/#contact` | Terverifikasi `301 → /#contact` |
| `/neovim/help/` | **`410 Gone`** (mode Neovim dipensiunkan tanpa padanan) | Terverifikasi `410` |
| `/blog/first-post/` | **`410 Gone`** (artikel contoh bawaan tema lama) | Terverifikasi `410` |
| `/anmol.pdf` | **`404 Not Found`** (berkas rusak bawaan template lama; tampilkan halaman `404.html` bersih) | Terverifikasi `404` |

*(Bug penting yang ditemukan & langsung diperbaiki saat uji live Nginx: `location ^~ /neovim` sebelumnya memblokir evaluasi regex `/neovim/about/` dan `/neovim/help/`; sudah diperbaiki ke `location /neovim` dan seluruh 7 aturan lolos uji `curl`.)*

---

## 3. Production Checklist (Pre-Launch)

- [x] Format, typecheck, unit test, dan static build lulus (`0` error).
- [x] Tidak ada berkas dev (`/foundation/`) atau aset lama (`astro-vim.webp`, `neovim.webp`, `pfp.jpg`) di `dist/`.
- [x] `robots.txt` menunjuk ke `https://wahyukurnia.com/sitemap-index.xml`.
- [x] `favicon.svg` dan `og-image.png` (`1200 × 630`) aktif di seluruh halaman.
- [x] Seluruh aturan redirect `301`, `410`, `404`, cache immutable, dan header CSP terverifikasi pada `nginx:alpine`.
- [ ] **Konfirmasi akhir Wahyu** atas alamat email (`me@wahyukurnia.com`), tautan LinkedIn (`linkedin.com/in/wahyukurniaprambudi/`), dan GitHub (`github.com/wahyukurniaaaa`).
- [ ] **Verifikasi secret GitHub Actions:** pastikan `EASYPANEL_WEBHOOK_URL` di repository secrets masih aktif dan valid.
- [ ] **Persetujuan eksplisit Wahyu** untuk commit, push ke `master`, dan memicu deploy produksi.

---

## 4. Deployment Plan

1. **Tag backup sebelum rilis:** Buat git tag pada commit produksi lama sebelum merge/push (mis. `git tag pre-v2-backup <commit-lama> && git push origin pre-v2-backup`) dan catat digest image GHCR saat ini di Easypanel.
2. **Commit bersih & Push ke `master`:** Setelah Wahyu menyetujui, commit seluruh perubahan kode & dokumentasi, lalu push ke branch `master`.
3. **CI Pipeline (`Verify and Deploy`):**
   - Job `verify` menjalankan `bun install --frozen-lockfile`, `bun run format:check`, `bun run check`, `bun test`, dan `bun run build`.
   - Hanya jika `verify` hijau, job `build-and-push` membangun Docker image multi-stage (`oven/bun:1-slim` → `nginx:alpine`), push ke `ghcr.io/<repo>:latest`, dan memanggil `EASYPANEL_WEBHOOK_URL`.
4. **Cutover tanpa downtime:** Easypanel menarik image `latest` dan mengganti container statis Nginx.

---

## 5. Rollback Plan

Jika terjadi masalah pasca-deploy (layout rusak, SSL/proxy bermasalah, atau kesalahan konten fatal):

1. **Rollback cepat (< 2 menit) via Easypanel / GHCR:** Arahkan kembali service di Easypanel ke digest/tag image GHCR sebelum rilis v2, lalu restart service.
2. **Rollback via Git:** `git revert` commit rilis pada `master` (atau reset ke tag `pre-v2-backup` pada branch rilis) dan push—GitHub Actions akan otomatis membangun ulang versi sebelumnya dan men-deploy ulang.

---

## 6. Monitoring Plan

- **Uptime & HTTPS:** Pasang monitor gratis (mis. UptimeRobot / Better Stack / Uptime Kuma di VPS) yang mengecek `https://wahyukurnia.com/` setiap 5 menit dengan notifikasi Telegram/email jika status ≠ `200` atau SSL mendekati kedaluwarsa.
- **Google Search Console & Bing Webmaster:** Submit ulang `https://wahyukurnia.com/sitemap-index.xml` pasca-rilis; pantau laporan *Page indexing* selama 2–4 minggu untuk memastikan `/neovim/*` (301/410) dan `/blog/first-post/` (410) terproses bersih tanpa *crawl error*.
- **Log akses Nginx (Easypanel):** Cek berkala 404 terbanyak pada minggu pertama untuk menangkap URL lama eksternal yang mungkin belum terdata.

---

## 7. Post-Launch Verification Checklist (Dijalankan Segera Setelah Live)

- [ ] Buka `https://wahyukurnia.com/`, `/about/`, `/services/`, `/work/smartoffice/`, `/lab/`, `/en/` di browser desktop & ponsel asli.
- [ ] Cek `curl -I https://wahyukurnia.com/` — pastikan `HTTP/2 200`, TLS valid, dan seluruh security header + CSP muncul.
- [ ] Uji redirect produksi: `/neovim/about/` → `301 /about/`, `/neovim/help/` → `410`, `/blog/first-post/` → `410`, `/tidak-ada` → `404`.
- [ ] Bagikan tautan `https://wahyukurnia.com/` ke LinkedIn Post Inspector / WhatsApp — pastikan `og-image.png` (`1200 × 630`) dan judul tampil benar.
- [ ] Jalankan PageSpeed Insights (Mobile & Desktop) dan catat skor LCP, CLS, INP, Accessibility, Best Practices, dan SEO.
- [ ] Klik `mailto:me@wahyukurnia.com` dan `Salin email` pada perangkat asli (desktop & HP).

---

## 8. Known Limitations

1. **Blog belum memiliki artikel terbit:** Menu `Tulisan` disembunyikan otomatis dan `/blog/` dikecualikan dari sitemap sampai artikel pertama dengan `draft: false` dan `publishedAt` nyata diterbitkan.
2. **CV PDF belum ditautkan:** Tautan unduh CV sengaja ditunda sampai berkas PDF terbaru milik Wahyu siap ditempatkan di `public/`.
3. **Advisori build-time `astro@5.18.2`:** Terdeteksi oleh `bun audit` (0 dampak runtime pada Nginx statis); upgrade ke `astro@7` direkomendasikan pada siklus pemeliharaan berikutnya.
4. **Durasi Kontur 5,5 detik tanpa tombol jeda visual:** Sesuai permintaan Wahyu demi kebersihan visual; tetap aman untuk pengguna `prefers-reduced-motion: reduce`, berhenti otomatis di **W**, dan auto-pause saat keluar viewport/tab.
5. **Cross-Document View Transitions:** Bekerja mulus di Chrome/Edge/Safari 18+; Firefox fallback ke navigasi standar instan (by design).

---

## 9. Maintenance Guide

### Menambahkan Artikel Baru (Insights atau AI & Automation Lab)
1. Buat berkas `.md` atau `.mdx` di `src/content/blog/<slug>.md` dengan frontmatter wajib:
   ```yaml
   ---
   title: 'Judul artikel nyata'
   description: 'Ringkasan 1–2 kalimat yang jelas.'
   category: 'insights' # atau 'lab'
   lang: 'id'
   draft: false
   publishedAt: 2026-12-30
   ---
   ```
2. Jalankan `bun run check && bun test && bun run build`. Menu **Tulisan**, bagian **04 · Tulisan terbaru** di beranda, halaman detail `/blog/<slug>/`, `/rss.xml`, dan `sitemap-0.xml` akan aktif otomatis tanpa mengubah kode.

### Memperbarui Foto Potret
1. Ganti `src/assets/portrait-wahyu.png` dengan potret monokrom transparan RGBA baru (disarankan rasio 3∶4 atau 4∶5, min. `1200 px` lebar).
2. Jalankan `bun run build` (Astro otomatis menghasilkan ulang AVIF & WebP), dan perbarui `public/og-image.png` bila perlu.

### Rutinitas Pemeliharaan Berkala
- **Bulanan/Kuartalan:** Jalankan `bun outdated` dan `bun audit`; rencanakan upgrade mayor ke `astro@7` + `@astrojs/mdx` + `sharp` pada branch terpisah lalu uji dengan `bun run check && bun test && bun run build`.
- **Lokal via Lerd:** Jika menjalankan preview lokal lewat Lerd container, jalankan `lerd rebuild` sekali agar container memakai `Containerfile.lerd` (`oven/bun:1-slim`) yang baru.
