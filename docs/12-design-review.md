# 12 · Independent Design Critique & Anti-AI-Slop Audit

**Status · Disetujui Wahyu & seluruh perbaikan F-01 s.d. F-07 telah diterapkan dan diverifikasi.** Audit dilakukan secara independen terhadap hasil build produksi (`dist/`) dengan bukti 13 screenshot aktual di [docs/review-12/](review-12/).

---

## 1. Ringkasan Eksekutif & Skor Independen

Secara visual, situs ini berhasil menghindari mayoritas klise *AI-generated portfolio* (tidak ada bento grid, tidak ada glassmorphism, tidak ada glow neon, tidak ada kartu berulang, dan tidak ada metrik palsu). Identitas **Kontur + potret monokrom Wahyu** sudah terasa orisinal dan kuat.

Namun audit independen menemukan **beberapa cacat nyata yang cukup serius** di level UX, arsitektur navigasi, detail visual *focus state*, kredibilitas teknis (*copywriting*), serta kebersihan *production build* yang harus dibenahi sebelum peluncuran publik.

### Skor Penilaian (12 Dimensi)

| # | Dimensi | Skor | Ringkasan Penilaian Jujur |
| --- | --- | ---: | --- |
| 1 | First impression dalam 5 detik | **8,5 / 10** | Nama, peran, fokus backend enterprise, CTA, dan potret langsung terbaca tajam di desktop (`01-home-desktop.png`). Di mobile, potret agak terpotong di lipatan bawah (`04-home-mobile.png`). |
| 2 | Clarity of positioning | **7,5 / 10** | Posisi *Senior Software Engineer — Backend Enterprise* jelas, tetapi **tidak menyebut stack teknologi utama** selain MQTT, Playwright, dan n8n sehingga perekrut teknis masih harus menebak ekosistem kerja Wahyu. |
| 3 | Originality | **8,5 / 10** | Pose akhir **W (Selaras)** di `05-about-desktop.png` sangat orisinal dan mengikat bentuk dengan inisial nama. Pose awal `01-home-desktop.png` masih agak menyerupai gelombang parametrik umum selama 1–2 detik pertama. |
| 4 | Authenticity | **9,0 / 10** | Konten jujur, nol klaim palsu, nol testimoni fiktif, dan transparan soal batas data sintetis di Lab. |
| 5 | Professional credibility | **7,0 / 10** | Studi kasus SmartOffice solid secara arsitektur, tetapi kurangnya rincian stack teknis, tidak adanya `og:image`, dan bocornya rute `/foundation/` + aset lama di `dist/` menurunkan kesan *production-ready*. |
| 6 | Visual coherence | **7,5 / 10** | Sistem tipografi & warna sangat konsisten, **tetapi rusak saat klik anchor link** karena bug kotak fokus putih besar yang memotong label angka chapter (`02-home-desktop-mid.png`, `10-lab-desktop.png`, `11-lab-mobile.png`). |
| 7 | Photography integration | **8,5 / 10** | Potret monokrom `1500 × 2000` menyatu sangat mulus dengan latar `#0C0D10` dan lapisan garis Kontur tanpa *halo* atau potongan kotak. |
| 8 | 3D relevance | **8,5 / 10** | Ringan (`3,29 KB` gzip), mendukung narasi *Complexity into Clarity*, berhenti di inisial **W**, dan menjaga halaman bacaan tetap `0 KB` JS. |
| 9 | Interaction quality | **7,5 / 10** | On-demand hover parallax, View Transitions CSS, salin email `aria-live`, dan simulator Lab bekerja baik; namun warna tombol aktif di Lab memakai jingga solid yang bersaing dengan CTA konversi utama (`10-lab-desktop.png`). |
| 10 | Desktop & mobile experience | **7,5 / 10** | Nol overflow di seluruh viewport, tetapi di mobile hero terlalu tinggi sehingga wajah baru muncul di tepi bawah layar, dan beberapa halaman mandiri (`/work/`, `/contact/`, `/lab/`) menjadi *orphan pages* tanpa tautan dari beranda. |
| 11 | Accessibility | **8,0 / 10** | Landmark semantik, `SkipLink`, target sentuh `>= 44 px`, `prefers-reduced-motion`, dan `aria-live` terjaga; namun kotak fokus pada `<section tabindex="-1">` mengganggu visual pengguna mouse saat klik navigasi anchor. |
| 12 | Business conversion | **7,0 / 10** | Jalur email & LinkedIn jelas, namun tidak adanya `og:image` membuat tautan yang diteruskan HRD di WhatsApp/Slack/LinkedIn tampil polos, dan halaman `/lab/` serta `/services/` sulit ditemukan dari beranda. |
| | **Rata-rata Keseluruhan** | **7,9 / 10** | **Fondasi visual kuat dan autentik, tetapi belum layak rilis sebelum bug fokus anchor, navigasi orphan, dan kebersihan build dibereskan.** |

---

## 2. Audit Anti-AI-Slop (13 Indikator)

| Indikator AI-Slop | Status | Bukti & Catatan Kritis |
| --- | --- | --- |
| Generic copywriting | **Sebagian ada (Rendah)** | Nada bahasa umumnya jujur, tetapi kalimat pembuka beranda dan `/about/` belum cukup spesifik menyebut ekosistem backend nyata Wahyu. Paragraf `#how-i-work` juga diulang persis kata-demi-kata di `/` dan `/about/`. |
| Predictable layout | **Lolos** | Grid editorial 4+8 + tipografi *Barlow Condensed* + *Kontur* tidak mengikuti template SaaS/bento generik. |
| Excessive gradients | **Lolos** | Tidak ada gradien latar belakang dekoratif; hanya *alpha feathering* potret dan kilau perak tipis pada garis Kontur. |
| Unnecessary glow effects | **Lolos** | Tidak ada neon glow atau drop shadow buatan. |
| Repetitive card layouts | **Lolos** | Tidak menggunakan kartu berulang; proyek dan layanan memakai baris editorial bertipografi dengan garis tipis. |
| Decorative badges | **Lolos** | Tidak ada pill/badge teknologi atau label "Available for work" berkedip. |
| Weak typography | **Lolos** | Skala `Barlow Condensed 600` + `Public Sans` + `IBM Plex Mono` memiliki kontras hirarki yang sangat tegas. |
| Poor visual hierarchy | **Catatan kecil** | Di `/lab/` (`10-lab-desktop.png`), tombol tab skenario aktif memakai warna latar `#FF5728` penuh seperti CTA utama beranda, sedikit mengaburkan peran warna aksen konversi. |
| Generic imagery | **Lolos** | Menggunakan potret asli Wahyu dan diagram SVG konseptual SmartOffice bergaya Kontur. |
| Overused animations | **Lolos** | Hanya 1 animasi utama (`5,5 dtk` sekali jalan → diam di **W** + micro-parallax *on-demand*), tanpa scroll-jacking. |
| Unintentional whitespace | **Catatan kecil** | Pada `06-work-desktop.png` dan `09-blog-desktop.png`, karena jumlah entri masih sedikit, separuh layar bawah terasa cukup kosong; wajar untuk halaman indeks pendek, tetapi memperkuat alasan mengapa `/work/` duplikatif sebaiknya dihapus atau digabung. |
| Lack of personal identity | **Lolos** | Wajah, suara orang pertama, proyek produksi nyata, dan monogram **W** membuat identitas Wahyu menonjol. |
| Features without purpose | **Temuan (Tinggi)** | Rute `/foundation/` ikut ter-build ke produksi `dist/`, aset lama (`astro-vim.webp`, `neovim.webp`, `pfp.jpg`) masih terbawa di `public/`, dan rute `/work/` & `/contact/` menduplikasi beranda tanpa pernah ditautkan dari navigasi utama. |

---

## 3. Temuan Spesifik, Bukti Screenshot & Severity

### F-01 · Kotak fokus putih raksasa memotong teks saat klik tautan anchor *(Severity: **HIGH**)*
- **Bukti:** [02-home-desktop-mid.png](review-12/02-home-desktop-mid.png), [10-lab-desktop.png](review-12/10-lab-desktop.png), [11-lab-mobile.png](review-12/11-lab-mobile.png).
- **Penyebab:** `<Chapter>` memasang `tabindex="-1"` pada seluruh elemen `<section>`, sementara `global.css` memberi `:focus-visible { outline: 2px solid #f1f2ed; }` global. Saat pengunjung mengklik `Proyek` (`/#work`) atau `Lihat catatan` (`#note`), browser memfokuskan `<section>` dan menggambar kotak putih tebal mengelilingi seluruh chapter hingga memotong angka `01`.
- **Rekomendasi:** Hapus kotak outline pada container non-interaktif (`section[tabindex="-1"]:focus, main[tabindex="-1"]:focus { outline: none; box-shadow: none; }`) dan pindahkan indikator fokus halus (jika diperlukan) hanya ke heading atau gunakan `scroll-margin-top` yang bersih.

### F-02 · Halaman mandiri *orphan* & status aktif navigasi (`aria-current`) tidak bekerja *(Severity: **HIGH**)*
- **Bukti:** [06-work-desktop.png](review-12/06-work-desktop.png), [08-services-desktop.png](review-12/08-services-desktop.png), [12-contact-desktop.png](review-12/12-contact-desktop.png), plus inspeksi seluruh tautan internal.
- **Penyebab:** Navigasi header mengarah ke anchor beranda (`/#work`, `/#services`, `/#contact`), sementara halaman mandiri `/work/`, `/services/`, `/contact/`, dan `/lab/` dibuat terpisah. Akibatnya:
  1. **Tidak ada satu pun tautan** di seluruh situs yang menuju `/work/` atau `/contact/`.
  2. Simulator interaktif `/lab/` **tidak dapat ditemukan dari beranda** karena menu `Tulisan` disembunyikan selama 0 artikel terbit.
  3. Saat membuka `/services/`, `/work/`, atau `/contact/`, item navigasi di Header tidak pernah menampilkan garis aktif (`aria-current="page"`).
- **Rekomendasi:** Pilih satu arsitektur navigasi yang konsisten (rekomendasi: **hapus `/work/` dan `/contact/` yang duplikatif**, tetap pakai `/#work` & `/#contact` di beranda, lalu beri tautan eksplisit dari beranda ke `/services/` ["Lihat rincian proses layanan"] dan `/lab/` ["Coba simulasi alur n8n di Lab"] agar seluruh halaman yang dipertahankan benar-benar dapat dijangkau).

### F-03 · Kebocoran artefak dev & berkas warisan ke produksi `dist/` + `robots.txt` salah URL *(Severity: **HIGH**)*
- **Bukti:** Inspeksi `dist/`, `public/`, `public/robots.txt`, dan `dist/index.html`.
- **Temuan:**
  1. `dist/foundation/index.html` ikut ter-build ke produksi.
  2. Berkas warisan tidak terpakai di `public/` (`astro-vim.webp` 43 KB, `neovim.webp` 1,4 KB, `pfp.jpg` 41 KB) ikut tercopy ke `dist/`.
  3. `public/robots.txt` menunjuk ke `Sitemap: https://wahyukurnia.com/sitemap.xml`, padahal `@astrojs/sitemap` menghasilkan **`/sitemap-index.xml`**.
  4. `BaseLayout.astro` belum memasang `<link rel="icon">` (dan `favicon.ico` lama belum diganti ke monogram **W**).
  5. `BaseLayout.astro` belum memiliki `og:image` sehingga tautan yang dibagikan HRD di WhatsApp/LinkedIn/Slack tidak punya pratinjau visual.

### F-04 · Posisi potret di mobile (`390 px`) sedikit terlalu turun ke tepi bawah layar *(Severity: **MEDIUM**)*
- **Bukti:** [04-home-mobile.png](review-12/04-home-mobile.png).
- **Temuan:** Blok teks hero di mobile memakan ~520 px pertama, sehingga pada layar ponsel standar (`667–844 px`) bagian dagu hingga bahu potret sudah melewati lipatan bawah (*fold*).
- **Rekomendasi:** Rapatkan padding vertikal `.hero-bio` di mobile (`40px → 24px`) dan rapatkan sedikit jarak antarbaris teks hero mobile agar wajah Wahyu lebih utuh terlihat *above the fold*.

### F-05 · Tidak ada penyebutan ekosistem teknologi utama (kredibilitas perekrut teknis) *(Severity: **MEDIUM**)*
- **Bukti:** [01-home-desktop.png](review-12/01-home-desktop.png), [05-about-desktop.png](review-12/05-about-desktop.png), [07-smartoffice-desktop.png](review-12/07-smartoffice-desktop.png).
- **Temuan:** Selain `MQTT`, `Playwright`, dan `n8n`, tidak ada penyebutan bahasa/ekosistem backend yang sehari-hari dikerjakan Wahyu. CTO atau engineering manager biasanya mencari sinyal cepat apakah latar belakang kandidat sesuai ekosistem tim mereka.
- **Rekomendasi:** Jangan membuat dinding badge ikon! Cukup tambahkan **1 kalimat autentik** (hanya teknologi yang benar-benar Wahyu konfirmasi) di studi kasus SmartOffice atau bagian `Cara kerja` / `/about/`.

### F-06 · Halaman `/blog/` kosong terasa "under construction" & duplikasi teks `/` vs `/about/` *(Severity: **MEDIUM**)*
- **Bukti:** [09-blog-desktop.png](review-12/09-blog-desktop.png), [05-about-desktop.png](review-12/05-about-desktop.png).
- **Temuan:**
  1. Halaman `/blog/` saat ini masuk `sitemap-0.xml` meski isinya baru pemberitahuan *"Tulisan pertama sedang disiapkan"* (dan `/rss.xml` kosong tanpa `<item>`).
  2. Paragraf `Cara kerja` di `/about/` sama persis kata demi kata dengan `#how-i-work` di beranda.
- **Rekomendasi:** Kecualikan `/blog/` dari sitemap sampai ada minimal 1 artikel terbit (atau terbitkan 1 artikel asli sebelum rilis), dan buat bagian `01 · Cara kerja` di `/about/` sedikit lebih kontekstual (fokus pengalaman ~10 tahun & transisi ke Tech Lead) agar tidak terasa *copy-paste*.

### F-07 · Tombol tab aktif di `/lab/` bersaing warna dengan CTA konversi utama *(Severity: **LOW**)*
- **Bukti:** [10-lab-desktop.png](review-12/10-lab-desktop.png).
- **Temuan:** Tombol skenario aktif (`01 · Catat langsung`) memakai latar solid `#FF5728` yang identik dengan tombol CTA utama (`Bahas peluang kerja`), padahal fungsinya hanya pemilih tab simulasi.
- **Rekomendasi:** Cadangkan latar solid `#FF5728` khusus untuk CTA konversi utama; untuk tab skenario aktif di `/lab/`, gunakan permukaan `#191A1E` dengan teks `#F1F2ED` dan garis batas `#FF5728`.

---

## 4. Elemen yang Sebaiknya DIHAPUS (Bukan Hanya Ditambah)

Prinsip editorial menuntut kita berani **membuang** apa yang tidak melayani tujuan pengguna:

1. **Hapus dari production build:** `src/pages/foundation.astro` (atau batasi hanya aktif saat `import.meta.env.DEV`, jangan sampai muncul di `wahyukurnia.com/foundation/`).
2. **Hapus berkas warisan tidak terpakai di `public/`:** `public/astro-vim.webp`, `public/neovim.webp`, `public/pfp.jpg`.
3. **Hapus berkas lama tidak terpakai di root:** `cv.json` (jika sudah tidak dirujuk lagi oleh situs baru; atau pindahkan ke `docs/discovery/` sebagai arsip).
4. **Hapus halaman duplikatif yang menjadi *orphan* (opsi yang direkomendasikan):** `src/pages/work/index.astro` dan `src/pages/contact.astro`—seluruh isinya sudah terwakili secara ringkas di `/#work`, `/work/smartoffice/`, dan `/#contact`, sehingga navigasi situs lebih fokus dan tidak ada halaman ganda yang saling bersaing di Google/sitemap. *(Alternatif: jika Wahyu ingin tetap mempertahankan `/work/` dan `/contact/`, maka tautan Header wajib diarahkan ke sana.)*
5. **Hapus kotak outline putih pada `<section tabindex="-1">` saat klik anchor** (F-01).
6. **Hapus `/blog/` dari `sitemap-0.xml` sementara** selama belum ada artikel terbit (F-06).

---

## 5. Perbaikan yang Diterapkan & Verifikasi Pasca-Perbaikan

Seluruh keputusan Wahyu telah diterapkan dan diverifikasi ulang:

- [x] **F-01 (Focus box pada anchor):** Menghapus outline kotak pada `section[tabindex='-1']:focus` dan `main[tabindex='-1']:focus` di [global.css](../src/styles/global.css) serta menambahkan `scroll-margin-top` di [Chapter.astro](../src/components/primitives/Chapter.astro).
- [x] **F-02 (Rute orphan & `aria-current`):** Menghapus halaman duplikatif `src/pages/work/index.astro` dan `src/pages/contact.astro`; menambahkan tautan eksplisit dari beranda ke `/lab/` & `/services/`; menambahkan `Layanan` & `AI Lab` di [Footer.astro](../src/components/ui/Footer.astro); memperbaiki penanda aktif `aria-current="page"` di [Header.astro](../src/components/ui/Header.astro) untuk `/work/smartoffice/` dan `/services/`.
- [x] **F-03 (Kebersihan produksi, `robots.txt`, favicon, OG image):** Menghapus `src/pages/foundation.astro` serta berkas lama `public/astro-vim.webp`, `public/neovim.webp`, `public/pfp.jpg`; memperbaiki [public/robots.txt](../public/robots.txt) ke `sitemap-index.xml`; membuat [public/favicon.svg](../public/favicon.svg) (monogram **W**) dan [public/og-image.png](../public/og-image.png) (`1200 × 630`); menautkan keduanya di [BaseLayout.astro](../src/layouts/BaseLayout.astro).
- [x] **F-04 (Hero mobile):** Merapatkan padding dan jarak vertikal `.hero-bio` pada `<= 599 px` di `/` (`/en/`, `/about/`) sehingga wajah Wahyu tampil utuh di atas lipatan layar `390 × 844`.
- [x] **F-05 & F-06 (Stack autentik & de-duplikasi `/about/` + sitemap):** Menambahkan kalimat ekosistem teknologi terkonfirmasi (`PHP/Laravel, Go, TypeScript, PostgreSQL, Next.js, Astro, React, Svelte, Bun, React Native, Flutter`) secara editorial tanpa badge di `/`, `/about/`, dan `/en/`; membedakan isi `01 · Pengalaman & stack` di `/about/` dari beranda; mengecualikan `/blog/` dari `sitemap-0.xml` selama belum ada artikel terbit.
- [x] **F-07 (Hierarki aksen tab Lab):** Mengubah tab aktif di [LabWorkflowDemo.astro](../src/components/ui/LabWorkflowDemo.astro) menjadi `#191A1E` dengan batas `#FF5728` sehingga jingga solid khusus untuk CTA konversi utama.

### Hasil Verifikasi Akhir

- `bun run format:check` → **Lulus**
- `bun run check` (`astro check`) → **0 errors, 0 warnings, 0 hints**
- `bun test` → **13 pass, 0 fail**
- `bun run build` → **8 halaman bersih dalam `1,30 s`** (`sitemap-0.xml` memuat tepat 6 URL siap publik: `/`, `/about/`, `/en/`, `/lab/`, `/services/`, `/work/smartoffice/`)
- **Tautan internal:** **`0` tautan rusak** (semua `HTTP 200`), **`0` overflow** di seluruh rute.
