# 11 · 3D & Creative Interaction Development

**Status · Disetujui Wahyu sebagai dasar [Step 12 — Independent Design Critique & Anti-AI-Slop Audit](12-design-review.md).**

Sesuai aturan Step 11, setiap *major interaction* dibangun, diuji secara independen, didokumentasikan beserta alasan desain dan biayanya, lalu menunggu persetujuan sebelum lanjut ke interaksi berikutnya.

## Peta Progres Step 11

| Bagian | Ruang Lingkup | Status |
| --- | --- | --- |
| Major Interaction 1 (Items 1–4) | Signature 3D Kontur (5,5 dtk → W) + Layering Fotografi + On-Demand Hover Parallax + Scroll/Tab Auto-Pause | Disetujui Wahyu |
| Major Interaction 2 (Items 5–6) | Cross-Document CSS View Transitions + Micro-interactions (Salin Email `aria-live`, Arrow Nudge, Disclosure Reveal) | Disetujui Wahyu |
| **Major Interaction 3 (Items 7–8)** | **Evaluasi Optional Generative Shader (Ditolak) + Interactive AI Lab Simulator Data Sintetis (`/lab/`)** | **Selesai — Menunggu persetujuan akhir Step 11** |

---

## Major Interaction 1 · Hero Kontur 3D, Integrasi Fotografi, Cursor Parallax & Scroll Lifecycle

**Berkas produksi:**
- Matematika murni (teruji unit test): [src/lib/kontur-math.ts](../src/lib/kontur-math.ts)
- Engine Canvas 2D progresif: [src/scripts/kontur-engine.ts](../src/scripts/kontur-engine.ts)
- Komponen island & fallback statis: [src/components/ui/PortraitStage.astro](../src/components/ui/PortraitStage.astro)
- Unit tests: [tests/unit/kontur-math.test.ts](../tests/unit/kontur-math.test.ts)
- Halaman pengguna: `/` (`autoPlay: true`), `/en/` (`autoPlay: true`), `/about/` (`autoPlay: false`, diam sampai diputar pengguna).

### Evaluasi 7 Dimensi

1. **Design purpose**
   - Menghidupkan identitas visual pilihan Wahyu (*The Living Architecture — Kontur*) yang memvisualisasikan filosofi *Complexity into Clarity*: jalinan garis 3D yang bergerak sekali selama 12,7 detik (**Kontur → Lipatan → Selaras**) lalu berhenti membentuk inisial **W** di sekeliling potret monokrom Wahyu.
   - Tidak memaksa situs menjadi dunia 3D penuh—identitas teks, jabatan, dan CTA tetap di depan, statis, dan dapat langsung dibaca sejak milidetik pertama.

2. **User benefit**
   - Perekrut dan calon klien langsung mengenali wajah Wahyu sekaligus menangkap karakter *systems engineering* yang presisi dan berbeda dari template portofolio generik.
   - Gerakan berhenti otomatis di akhir urutan (**Selaras / W**) dan tidak mengulang tanpa akhir, sehingga tidak mengganggu konsentrasi saat membaca konten di bawahnya.

3. **Technical implementation**
   - **Proyeksi 3D matematis tanpa library:** Dua lapisan kurva Catmull-Rom 3D (`SHAPES` di belakang kepala dan `FRONTS` di depan bahu) diproyeksikan dengan kamera perspektif (`focalLength = 1850`) di atas Canvas 2D.
   - **Integrasi fotografi personal:** Potret Wahyu (`portrait-wahyu.png` → AVIF/WebP lewat Astro `<Picture>`) di-cache satu kali ke *offscreen canvas* dengan *alpha feathering* (`destination-out` pada tepi bahu kiri 15%, kanan 15%, dan bawah 18%) sehingga garis kontur belakang tetap terlihat utuh di celah bahu dan tidak ada tepi kotak.
   - **Subtle cursor interaction:** `pointermove` mengubah `tilt` (±0,15 rad) dan `pitch` (±0,10 rad) + pergeseran potret halus (±5 px) **khusus** saat `e.pointerType === 'mouse'`, sedang berjalan (`playing`), dan bukan *reduced motion*.
   - **Scroll-based lifecycle (tanpa scroll-jacking):** `IntersectionObserver` (`threshold: 0.05`) otomatis menjeda `requestAnimationFrame` begitu hero keluar viewport; `visibilitychange` menjeda saat tab browser tidak aktif.

4. **Performance cost (Terukur di Production Build)**
   - **Ukuran bundel JS:** `7,15 KB` raw → **`3,40 KB` gzipped** (jauh di bawah budget `<= 6 KB` dan ~45× lebih ringan dibanding Three.js).
   - **Isolasi Astro Island:** Halaman bacaan tanpa potret (`/work/`, `/work/smartoffice/`, `/services/`, `/blog/`, `/contact/`, `/lab/`) tetap memuat **`0 KB` JavaScript**.
   - **Optimasi render:** DPR dibatasi `<= 2` (`clampDpr`), kurva adaptif (`32` garis / `140` sampel desktop → `24` garis / `90` sampel mobile), *offscreen portrait cache* dihitung hanya 1× saat gambar selesai dimuat, dan *performance watchdog* menghentikan animasi ke pose statis bila frame time `> 28 ms` selama 20 frame berturut-turut.

5. **Mobile behavior**
   - Pada layar `< 768 px`, jumlah kurva turun otomatis dari `32` menjadi `24` dan sampel spline dari `140` menjadi `90`.
   - Pada layar 3× DPR (`390 × 844`, DPR 3), ukuran buffer canvas dibatasi ke DPR 2 (`1024 × 970`) agar baterai dan GPU tetap ringan.
   - Interaksi sentuh tidak memicu *cursor parallax* (menghindari *jitter* saat menggulir).

6. **Accessibility considerations**
   - **`prefers-reduced-motion: reduce`:** Autoplay dan paralaks dinonaktifkan penuh; kanvas langsung menampilkan pose diam (`t = 0`).
   - **Keputusan tombol jeda (permintaan Wahyu):** Tombol ikon jeda di pojok foto dihapus agar komposisi potret tetap bersih tanpa elemen UI mengambang. *Trade-off WCAG 2.2.2:* karena urutan berjalan 12,7 detik (> 5 detik) sebelum berhenti permanen di Selaras, pengguna yang tidak menyalakan *reduced motion* di OS tidak punya tombol jeda langsung di hero; mitigasi yang tetap aktif adalah berhenti otomatis sekali jalan, auto-pause saat digulir keluar layar, dan dukungan penuh `prefers-reduced-motion`. Jika nanti dibutuhkan kepatuhan WCAG 2.2.2 ketat, durasi dapat dipadatkan ke `<= 5 detik` atau ditambahkan tombol henti gerak halus di luar area potret.
   - Tidak ada teks informasi penting yang hanya ada di dalam kanvas.

7. **Fallback strategy**
   - **Zero-JS / Canvas tidak tersedia:** Elemen `<Picture>` statis (AVIF `9,4–28 KB` / WebP `22–84 KB`) sudah dirender langsung di HTML pada dimensi kotak yang sama (`CLS = 0`), dengan *CSS mask* halus ke `#0C0D10`. `<canvas>` dan tombol kontrol tetap `hidden`.
   - **Handoff tanpa ghosting:** Begitu frame pertama `<canvas>` selesai digambar, `<img>` fallback disembunyikan instan (`opacity: 0; visibility: hidden`).
   - **Perangkat sangat lambat:** *Watchdog* otomatis membekukan kanvas pada pose terakhir (`data-kontur-state="degraded"`).

### Hasil Pengujian Independen

| Pengujian | Hasil |
| --- | --- |
| `bun run format:check` | **Lulus** |
| `bun run check` (`astro check`) | **0 errors, 0 warnings, 0 hints** |
| `bun test` (`content.test.ts` + `kontur-math.test.ts`) | **11 pass, 0 fail** (`27 expect()`) |
| `bun run build` | **11 halaman dalam `1,35 s`**, bundel JS **`3,40 KB` gzip** hanya di `/`, `/about/`, `/en/` |
| Desktop Retina (`1280 × 820`, DPR 2) | `state=playing`, `1370 × 1298`, 0 error, garis belakang–potret–depan presisi |
| Mobile Hi-DPI (`390 × 844`, DPR 3) | `state=playing`, DPR clamped ke `2` (`1024 × 970`), 24 kurva, 0 overflow |
| `prefers-reduced-motion: reduce` | `state=reduced`, tanpa autoplay, tombol `Pose berikutnya` (`→`) |
- **Pembaruan final setelah persetujuan Wahyu:** Durasi urutan dipadatkan dari `12,7 detik` menjadi **`5,5 detik`** agar pengunjung langsung melihat transformasi lengkap **Kontur → Lipatan → Selaras (W)** sebelum mulai scroll; tombol ikon jeda dihapus; *on-demand hover micro-parallax* tetap aktif setelah berhenti di **W** (dengan `0% CPU` saat mouse diam); halaman `/about/` langsung tenang pada pose **W** dengan *hover parallax*. Bundel JS akhir **`3,18 KB` gzip** (`6,59 KB` raw).

---

## Major Interaction 2 · Page Transitions & Micro-interactions (Items 5–6)

**Berkas produksi:**
- Cross-document CSS View Transitions: [src/styles/global.css](../src/styles/global.css) + `view-transition-name: site-header` di [src/components/ui/Header.astro](../src/components/ui/Header.astro)
- Copy-email progresif dengan `aria-live`: [src/components/ui/EmailAction.astro](../src/components/ui/EmailAction.astro) & [src/scripts/copy-email.ts](../src/scripts/copy-email.ts) (dipakai di `/`, `/contact/`, dan `/en/`)
- Micro-interactions CSS (0 KB JS): [Button.astro](../src/components/ui/Button.astro), [TextLink.astro](../src/components/ui/TextLink.astro), dan [DisclosureNote.astro](../src/components/ui/DisclosureNote.astro)

### Evaluasi 7 Dimensi

1. **Design purpose**
   - Menjaga perpindahan antarhalaman (`/`, `/about/`, `/work/smartoffice/`, `/services/`, `/contact/`, `/en/`) terasa mulus dan menyatu tanpa kedipan keras, sekaligus memberi umpan balik taktil ringan pada tombol, panah tautan, dan aksi salin email.
2. **User benefit**
   - Perekrut atau calon klien yang tidak memakai aplikasi email default di laptop bisa menyalin `me@wahyukurnia.com` dengan satu klik dan langsung mendapat konfirmasi visual serta pembaca layar (`Email disalin`).
   - Header tetap stabil saat berpindah halaman sehingga orientasi navigasi tidak terputus.
3. **Technical implementation**
   - **Page transitions tanpa SPA router:** Menggunakan `@view-transition { navigation: auto; }` natif browser (`160 ms` cross-fade) + `view-transition-name: site-header`. Sengaja **tidak** memakai Astro `<ClientRouter />` agar halaman bacaan tetap 0 KB JS dan riwayat/fokus browser 100% natif.
   - **Salin email progresif:** Tombol `Salin email` / `Copy email` berawal `hidden`; hanya muncul saat `navigator.clipboard.writeText` tersedia, mengubah label sementara menjadi `Disalin` / `Copied` selama 2,2 detik, dan mengumumkan status lewat `<span class="sr-only" role="status" aria-live="polite">`.
   - **Directional arrow nudge & disclosure reveal:** Transisi CSS `120 ms` (`translate(2px, -2px)` untuk panah diagonal, `translateY(3px)` untuk panah bawah) serta animasi buka `200 ms` pada `DisclosureNote`.
4. **Performance cost**
   - Page transitions, arrow nudge, & disclosure reveal: **`0 KB` JavaScript** (murni CSS composited `opacity` & `transform`).
   - Copy-email island: **`< 0,5 KB` gzip** dan hanya dimuat di halaman yang memiliki alamat email (`/`, `/contact/`, `/en/`). Halaman bacaan (`/work/smartoffice/`, `/services/`, `/blog/`, `/lab/`) tetap **`0 KB` JS**.
5. **Mobile behavior**
   - Tombol `Salin email` memenuhi target sentuh `min-height: 44 px` dan membungkus rapi ke baris berikut bila layar sempit (`320–390 px`).
   - Arrow hover hanya aktif di perangkat pointer tanpa mengganggu tap di mobile.
6. **Accessibility considerations**
   - `@media (prefers-reduced-motion: reduce)` mematikan `@view-transition { navigation: none; }` dan seluruh animasi/transisi CSS.
   - Status salin email diumumkan via `aria-live="polite"`; jika izin clipboard ditolak, pesan mengarahkan pengguna untuk memilih alamat email secara manual.
7. **Fallback strategy**
   - Browser yang belum mendukung Cross-Document View Transitions (mis. Firefox) melakukan navigasi halaman standar secara instan tanpa error.
   - Bila JavaScript nonaktif atau Clipboard API tidak tersedia, tombol salin tetap `hidden` dan tautan `mailto:me@wahyukurnia.com` tetap tampil penuh dan dapat disalin manual.

### Hasil Pengujian Independen

- `bun run format:check` → **Lulus**
- `bun run check` (`astro check`) → **0 errors, 0 warnings, 0 hints** (`42 files`)
- `bun test` → **11 pass, 0 fail**
- `bun run build` → **11 halaman dalam `1,33 s`**, Kontur JS `3,18 KB` gzip, halaman bacaan tetap `0 KB` JS.
- Verifikasi visual & DOM di Headless Chromium: `/about/` tampil pada pose akhir **W** (`state=ready`), `/contact/` menampilkan tombol `Salin email` yang responsif dan bersih.

---

## Major Interaction 3 · Evaluasi Generative Shader (Item 7) & Interactive AI Lab Simulator (Item 8)

### Keputusan Item 7 · Optional Generative Shader Effects — **Tidak Ditambahkan (Disetujui Wahyu)**

- **Alasan:** Menambahkan shader latar (noise/glow/mesh gradient) akan bersaing secara visual dengan identitas utama **Kontur**, menambah beban GPU/baterai, dan bertentangan dengan prinsip *Anti-AI-Slop* proyek ini. Kontur tetap menjadi satu-satunya elemen grafis ekspresif yang bermakna.

### Item 8 · Interactive AI & Automation Lab Simulator (`/lab/`)

**Berkas produksi:**
- Data & logika deterministik sintetis: [src/lib/lab-simulator.ts](../src/lib/lab-simulator.ts)
- Island klien progresif: [src/scripts/lab-demo.ts](../src/scripts/lab-demo.ts)
- Komponen UI: [src/components/ui/LabWorkflowDemo.astro](../src/components/ui/LabWorkflowDemo.astro) (terintegrasi di [src/pages/lab.astro](../src/pages/lab.astro))
- Unit test: [tests/unit/lab-simulator.test.ts](../tests/unit/lab-simulator.test.ts)
- Penguatan CSP: `vite.build.assetsInlineLimit: 0` di [astro.config.mjs](../astro.config.mjs) agar seluruh `<script type="module">` keluar sebagai berkas eksternal `/_astro/*.js` yang 100% patuh pada header ketat `script-src 'self'` di `nginx.conf`.

#### Evaluasi 7 Dimensi

1. **Design purpose:** Memperlihatkan secara konkret bagaimana Wahyu menguji otomasi `Input manual → Alur n8n → Cek lewat Telegram` menggunakan data sintetis, termasuk kasus input meragukan yang sengaja ditahan untuk pemeriksaan manusia (*human-in-the-loop*).
2. **User benefit:** Pemilik usaha, calon klien konsultasi, maupun CTO bisa melihat cara berpikir sistematis Wahyu (normalisasi input, verifikasi nominal, dan batas kapan sistem tidak boleh menebak sendiri) tanpa harus membaca penjelasan panjang.
3. **Technical implementation:** Tiga skenario sintetis deterministik (`01 · Catat langsung`, `02 · Format singkat`, `03 · Perlu cek manusia`) memperbarui tiga panel terstruktur (`Masukan sintetis`, `Pemeriksaan alur n8n`, `Cek lewat Telegram`) secara instan tanpa panggilan API eksternal maupun rahasia/kunci API di klien.
4. **Performance cost:**
   - Bundel JS `LabWorkflowDemo`: **`0,98 KB` gzip** (`2,25 KB` raw), hanya dimuat di `/lab/`.
   - **Ringkasan bundel JS seluruh situs pasca Step 11:**
     - Homepage (`/`) & `/en/`: **`3,80 KB` gzip** (`Kontur 3,29 KB` + `EmailAction 0,51 KB`) — jauh di bawah budget `<= 6 KB`.
     - About (`/about/`): **`3,29 KB` gzip**.
     - Contact (`/contact/`): **`0,51 KB` gzip**.
     - AI Lab (`/lab/`): **`0,98 KB` gzip**.
     - Halaman bacaan (`/work/`, `/work/smartoffice/`, `/services/`, `/blog/`): **`0 KB` JavaScript**.
5. **Mobile behavior:** Tiga tombol skenario membungkus rapi dengan tinggi minimum `44 px`; grid 3 panel otomatis bertumpuk vertikal (`1fr`) pada lebar `<= 959 px` dengan `0` horizontal overflow di `320`, `390`, `768`, dan `1280 px`.
6. **Accessibility considerations:** Tombol menggunakan `role="group"`, `aria-pressed`, dan fokus keyboard kontras tinggi; setiap pergantian skenario diumumkan ke pembaca layar melalui `<p class="sr-only" role="status" aria-live="polite">`.
7. **Fallback strategy:** Skenario awal (`01 · Catat langsung`) sudah dirender penuh di HTML statis—jika JavaScript nonaktif, seluruh alur contoh tetap terbaca utuh tanpa kotak kosong.

#### Hasil Pengujian Independen

- `bun run format:check` → **Lulus**
- `bun run check` (`astro check`) → **0 errors, 0 warnings, 0 hints** (`46 files`)
- `bun test` → **13 pass, 0 fail** (`33 expect()` across 3 test files)
- `bun run build` → **11 halaman dalam `1,34 s`**, 0 inline `<script type="module">` (100% patuh CSP `script-src 'self'`).
- Uji klik skenario `03 · Perlu cek manusia` di Headless Chromium → panel balasan Telegram & `data-review="true"` berubah instan; `overflow: 0` di `320`, `390`, `768`, dan `1280 px`.
