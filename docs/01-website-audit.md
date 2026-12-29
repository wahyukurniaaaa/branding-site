# 01 · Audit website wahyukurnia.com

**28 Desember 2026 · Disetujui Wahyu**

## Kesimpulan untuk keputusan proyek

Situs sudah menjawab **siapa Wahyu dan apa jabatannya**. Ketika perekrut mencari contoh pekerjaan, mereka menemukan judul Projects yang kosong. Ketika mencoba mengambil CV lewat Print Resume, mereka diarahkan ke berkas yang menghasilkan 404. Dua hambatan ini muncul tepat saat pengunjung ingin memeriksa pengalaman dan meneruskan profil kepada orang lain.

**Rekomendasi utama** adalah memulihkan jalur perekrutan dan akurasi identitas lebih dulu. Gunakan satu kontribusi yang sudah dikonfirmasi untuk menunjukkan kemampuan senior, yaitu sinkronisasi antarserver melalui MQTT di SmartOffice. Pertahankan nama klien sebagai informasi rahasia. Kelayakan mengganti seluruh frontend sebaiknya dinilai setelah kebutuhan konten dan interaksi disepakati.

## Tujuan dan batas audit

Discovery disetujui Wahyu sebelum audit ini. Prioritas pertama adalah HRD Indonesia, diikuti perekrut internasional untuk peluang remote. Tujuan pendukungnya membangun reputasi lewat konten teknologi. Audit menilai kesiapan situs untuk menunjukkan pengalaman Senior Software Engineer dan potensi berkembang sebagai Technical Leader serta Technology Consultant. Dua peran terakhir merupakan arah karier. [Brief discovery](discovery/brief.md) · [Audit lima proyek](discovery/project-source-review.md)

| Dasar penilaian | Cakupan |
| --- | --- |
| **Publik** | Inspeksi browser dalam sesi privat pada domain produksi. Delapan URL HTML dalam sitemap diperiksa melalui respons HTML. Beranda, blog, artikel, dan halaman awal Neovim juga dibuka dalam browser. Diperiksa pula RSS, robots, sitemap, target CV, dan beberapa target navigasi. |
| **Repo** | Pembacaan checkout lokal cabang `master`, HEAD `04eefae`, termasuk perubahan lokal yang sudah ada. Source dibandingkan dengan perilaku publik. Identitas commit yang terpasang di produksi belum diketahui. |
| **Pengujian** | Inspeksi visual, pengukuran DOM, pohon aksesibilitas, Tab, Ctrl+K, Escape, klik, respons jaringan, dan Performance API. Lebar CSS yang diperiksa mencakup 320, 360, 390, 620, 768, 1024, 1280, dan 1440 px. Resize mengubah viewport browser desktop. |
| **Batas** | Belum ada pengujian perangkat fisik, screen reader, semua kombinasi tema, hasil cetak fisik, atau pengiriman email. Data lapangan Core Web Vitals, Search Console, funnel rekrutmen, dan wawancara pengguna belum tersedia. Audit tidak menjalankan build atau deployment. |

Bagian **Temuan terverifikasi** menyajikan hasil observasi. Bagian **Penilaian** dan **Hipotesis** menjelaskan implikasi yang masih perlu diuji. Prioritas dan kriteria perbaikan adalah rekomendasi untuk tahap berikutnya.

## Temuan terverifikasi

### 1. Personal branding, konten, dan arsitektur informasi

| ID | Bukti publik dan repo |
| --- | --- |
| F01 | Beranda berbahasa Inggris menampilkan nama lengkap, foto, jabatan, lokasi di Indonesia, GitHub, dan LinkedIn. Judul halaman menyebut Senior Software Engineer. About memuat klaim pengalaman 9+ tahun, PHP, Python, AI, desain sistem, dan BI. [Beranda](https://wahyukurnia.com/) · [Data profil](../cv.json#L4) |
| F02 | Experience menampilkan satu entri sejak 2017 dengan nama generik “IT Consultant Company”, enam tanggung jawab, dan lima label keterampilan. Daftarnya mencakup analisis kebutuhan, mentoring, code review, dan integrasi AI. Kode menghitung durasi saat build dengan tahun 365 hari. Halaman masih menunjukkan `9y : 0m` pada tanggal audit, sedangkan tanggal mulai di repo adalah 25 Januari 2017. [Pengalaman](../src/components/sections/Experience.astro#L10) · [Riwayat kerja](../cv.json#L39) |
| F03 | Urutan konten mencakup identitas, About, kontrol tema dan Neovim, Experience, Projects, serta Skills. Projects tetap dicetak walau `projects` kosong. Skills hanya menampilkan lima nama kategori beserta ikon. Data kata kunci per kategori tersedia di repo. Belum ada studi kasus, uraian keputusan teknis, atau contoh hasil proyek di beranda. [Susunan halaman](../src/pages/index.astro#L14) · [Projects](../src/components/sections/Projects.astro#L19) · [Skills](../src/components/sections/Skills.astro#L9) |
| F04 | Blog dan RSS memuat satu artikel contoh bertanggal 6 Januari 2024. Deskripsi memakai Lorem ipsum, artikel berisi demonstrasi Markdown, dan gambar berasal dari layanan placeholder. Konfigurasi komentar Giscus pada HTML publik masih memuat isian contoh untuk repo. [Blog](https://wahyukurnia.com/blog/) · [Artikel](https://wahyukurnia.com/blog/first-post/) · [RSS](https://wahyukurnia.com/rss.xml) · [Komentar](../src/components/Comments.astro#L5) |

### 2. Navigasi, pengalaman pengguna, dan konversi

| ID | Pengujian dan hasil |
| --- | --- |
| F05 | Pada desktop, ikon GitHub dan LinkedIn merupakan tautan langsung. Ctrl+K membuka palet dengan lima perintah, fokus masuk ke kolom input, dan Escape menutupnya. Contact Me memakai `mailto:`. Alamat email di area profil utama hanya tampil pada gaya cetak. Tautan kontak langsung tersedia di mode Neovim. [Profil](../src/components/sections/Hero.astro#L54) · [Perintah](../src/components/KeyboardManager.astro#L100) · [Kontak Neovim](https://wahyukurnia.com/neovim/contact/) |
| F06 | Perintah Print Resume pada source dan JavaScript produksi membuka `/anmol.pdf`. Permintaan langsung ke URL tersebut menghasilkan **404**. Fitur ini terpisah dari aturan CSS untuk mencetak halaman, yang menyembunyikan Projects. [Target perintah](../src/components/KeyboardManager.astro#L120) · [URL PDF yang diuji](https://wahyukurnia.com/anmol.pdf) · [Aturan cetak](../src/pages/index.astro#L33) |
| F07 | Klik Blog berhasil mencapai halaman tujuan. Log jaringan merekam `https://wahyukurnia.com/blog` → 301 ke HTTP dengan garis miring → 301 ke HTTPS → 200. Pola sama terlihat pada artikel. Browser memblokir permintaan latar ke HTTP sebagai mixed content. Tautan kembali ke portofolio ada pada blog dan artikel. [Tautan Blog](../src/components/sections/Hero.astro#L89) · [Daftar artikel](../src/pages/blog/index.astro#L18) |
| F08 | Dari `/neovim/`, tautan Help relatif menghasilkan `/neovim/neovim/help`. Perintah `:proj` juga memakai jalur relatif sehingga menghasilkan `/neovim/neovim/projects`. Kedua target memberikan 404. URL `/neovim/help/` dan `/neovim/projects/` mengembalikan 200. [Halaman Neovim](https://wahyukurnia.com/neovim/) · [Perintah navigasi](../src/scripts/navigation.ts#L124) |

### 3. Hierarki visual, tipografi, dan responsivitas

Pengukuran berikut memakai tema Platinum. Koordinat dan ukuran dinyatakan dalam piksel CSS, dibulatkan. [Grid beranda](../src/pages/index.astro#L16) · [Profil dan kontrol](../src/components/sections/Hero.astro#L9) · [Aturan palet di ponsel](../src/components/KeyboardManager.astro#L231)

| ID | Kondisi | Hasil pengamatan |
| --- | --- | --- |
| F09 | 1280 × 800 | Dua kolom. Profil dan About di kiri, Experience di kanan. Nama 36/40 px terbagi tiga baris, jabatan 16/16 px, judul bagian 30/36 px. Foto tampil sekitar 56 × 56 px. Open options dan Blog masing-masing setinggi 160 px. Projects kosong di antara Experience dan Skills. Cabang animasi melintas di atas area baca. |
| F10 | 768 × 1024 | Durasi kerja menimpa bagian akhir nama. Tepi kanan kotak nama sekitar x=323, sedangkan kolom tanggal dimulai di x=293. Lebar dokumen tetap 768 px. Pemeriksaan overflow halaman saja akan melewatkan tabrakan ini. |
| F11 | 390 × 844 | Layout menjadi satu kolom. Jabatan pecah menjadi “sr.” dan “software” di sisi kiri, dengan “engineer” di kanan. Experience mulai di bawah lipatan pertama, sekitar y=860–890. Tombol tema muncul lebih awal. Tautan Blog dan Neovim disembunyikan. Klik ikon perintah mengakses Contact Me dan Print Resume. Palet tidak memuat Blog. |
| F12 | 620 px | Kedua pemicu palet berukuran 0 × 0. Kontrol mengambang hanya muncul sampai 600 px, kontrol desktop mulai 640 px. Pada rentang 601–639 px pengguna bergantung pada shortcut keyboard untuk membuka palet. |
| F13 | 320 dan 360 px | Beranda pada 320 px memiliki lebar konten 335 px, sehingga ada overflow horizontal 15 px. Pada 360 px lebar dokumen sesuai viewport. Di Neovim pada 390 px, area utama memiliki lebar terlihat 366 px dan lebar isi 409 px. |
| F14 | Tipografi | About menggunakan monospace 16/24 px semibold dengan opacity 75%, dipisah menjadi elemen per kata dan diberi `select-none`. Ringkasan pengalaman 14 px, tanggal dan Show more 12 px. Konfigurasi menyebut Inter dan JetBrains Mono dengan fallback generik. Browser mencatat nol entri `document.fonts` dan tidak merekam unduhan font saat uji beranda. Font aktual dapat bergantung pada perangkat. [About](../src/components/sections/About.astro#L6) · [Konfigurasi font](../tailwind.config.mjs#L63) |

### 4. Aksesibilitas

**Yang berfungsi.** Foto profil memiliki teks alternatif. Ikon sosial memiliki nama aksesibel yang menyebut pembukaan tab baru. Tombol Show more bisa diklik dan berubah menjadi Show less. Tombol mode terang/gelap bekerja. Animasi masuk beranda memeriksa preferensi pengurangan gerak. [Hero](../src/components/sections/Hero.astro) · [Animasi beranda](../src/pages/index.astro#L68)

| ID | Temuan terverifikasi | Kriteria perbaikan yang disarankan |
| --- | --- | --- |
| F15 | Tab bergerak dari GitHub ke LinkedIn, Blog, lalu tombol tema. Open options dilewati. Kedua pemicu palet memakai `div` tanpa peran tombol, dengan `tabIndex=-1`. Saat GitHub menerima fokus keyboard, tidak terlihat penanda fokus di tangkapan layar. Nilai outline dan box-shadow yang diperiksa sama-sama `none`. | Pemicu dapat dicapai lewat Tab, bekerja dengan Enter/Space, dan mengembalikan fokus setelah ditutup. Fokus setiap kontrol terlihat. |
| F16 | Pemilih tema muncul sebagai combobox tanpa nama pada pohon aksesibilitas. Show more mengubah `data-expanded` tanpa `aria-expanded`. Beranda melompat dari H1 ke H3. Pada artikel terdapat tiga H1, yaitu nama, judul artikel, dan judul dari Markdown. | Beri label kontrol, sampaikan status terbuka atau tertutup, dan gunakan urutan heading yang mencerminkan hubungan bagian. |
| F17 | Rasio kontras teks petunjuk di footer, di luar tombol Ctrl dan K, sekitar **1,42∶1** pada Platinum terang dan **2,43∶1** pada Platinum gelap. Teks lokasi terang sekitar **4,39∶1**. | Targetkan minimal 4,5∶1 untuk teks ukuran normal. Periksa ulang tiap tema, termasuk hover, fokus, dan teks yang dilapisi efek. |
| F18 | Setelah membuka beranda di 390 px lalu memperlebar ke 1280 px, CSS menunjukkan `cursor: none` dan jumlah `.c-cursor` tetap nol. Pemuatan langsung di desktop membuat satu kursor khusus. Canvas latar dan animasi masuk blog tidak memiliki pemeriksaan preferensi pengurangan gerak yang setara dengan beranda. | Pertahankan pointer bawaan saat pengganti belum tersedia. Uji perubahan ukuran, navigasi, kegagalan JavaScript, dan pengaturan reduced motion. |

Rasio dihitung dari warna CSS teks dan latar solid. Pasangan footer terang memakai `#1f2937` di atas `#374151`, footer gelap `#f8fafc` di atas `#9ca3af`, lokasi `#6b7280` di atas `#f3f4f6`. Angka ini berlaku pada sampel yang diperiksa. [WCAG 2.2 tentang kontras minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Section](../src/components/Section.astro) · [ThemeSwitch](../src/components/ThemeSwitch.astro#L29) · [Inisialisasi kursor](../src/scripts/main.ts) · [Canvas](../src/components/BackgroundArt.astro) · [Layout blog](../src/layouts/BlogLayout.astro)

### 5. SEO, identitas, dan distribusi

| ID | Hasil pemeriksaan produksi |
| --- | --- |
| F19 | Beranda mengirim HTML berisi profil, title, deskripsi, canonical, Open Graph, dan JSON-LD Person serta BreadcrumbList. Person menyertakan alias `AJ Dev` dan institusi `Universitas Terkait`. Breadcrumb menunjuk ke `#projects` dan `#contact` yang tidak memiliki elemen tujuan di beranda. `#about` mengarah ke blok profil. [Layout utama](../src/layouts/Layout.astro#L45) |
| F20 | Halaman awal Neovim menyebut **Anmol Singh** dalam deskripsi, memuat kode negara `IN` di data terstruktur dan dua elemen title. Empat subhalamannya memakai canonical dan URL Open Graph yang sama dengan halaman awal Neovim. [Layout Neovim](../src/layouts/Neovim.astro#L16) |
| F21 | Blog dan artikel memiliki title berbeda, tetapi canonical serta `og:url` mengarah ke beranda dan deskripsinya mengulang profil umum. Layout blog meneruskan deskripsi, sedangkan layout utama selalu memakai deskripsi tetap. [Layout blog](../src/layouts/BlogLayout.astro#L14) · [Metadata global](../src/layouts/Layout.astro#L16) |
| F22 | Robots mengumumkan `/sitemap.xml` yang mengembalikan 404. Indeks yang tersedia di `/sitemap-index.xml` mengarah ke `/sitemap-0.xml`. Keduanya memberi 200. Sitemap memuat delapan URL, termasuk lima URL mode Neovim. Semua URL HTML di daftar tersebut memberi 200 saat diperiksa. [Robots](https://wahyukurnia.com/robots.txt) · [Indeks](https://wahyukurnia.com/sitemap-index.xml) · [Daftar URL](https://wahyukurnia.com/sitemap-0.xml) |

**Penilaian SEO.** Identitas yang tidak konsisten berisiko muncul saat tautan dibagikan. Canonical yang sama mengirim sinyal penggabungan untuk halaman berbeda. Dampak pada indeks, cuplikan, dan peringkat belum diketahui. Tentukan tujuan indeks setiap URL, benahi metadata dan sitemap, lalu verifikasi hasilnya di Search Console jika akses tersedia.

### 6. Performa dan pengukuran

**F23 · Sampel pemuatan awal.** Pada kunjungan pertama desktop 1280 × 800 dalam sesi privat, browser mencatat angka berikut. Jaringan dan CPU tidak diberi simulasi pembatasan. Sampel ini menjadi pembanding lokal untuk pengujian ulang.

| Indikator | Nilai | Cara membaca |
| --- | ---: | --- |
| Waktu ke byte pertama | 1,66 detik | `responseStart` relatif terhadap awal navigasi. Jaringan, CDN, dan origin belum diisolasi. |
| Konten pertama terlihat (FCP) | 2,84 detik | Entri paint pada navigasi awal. |
| Kandidat LCP yang terekam | 2,84 detik | Elemen paragraf. Satu observasi dalam browser audit. |
| Akhir event load | 2,93 detik | Waktu navigasi pertama. |
| JS milik empat bundle Astro | 86.860 byte transfer | ClientRouter, Projects, KeyboardManager, dan Layout. Ukuran terurai total 245.233 byte. |
| Dua stylesheet | 24.333 byte transfer | Total 122.332 byte setelah dekompresi. |

**F24 · Beban yang bisa ditinjau.** Bundle Projects menghabiskan 44.570 byte transfer dan 141.528 byte setelah dekompresi, sekitar 51% transfer keempat bundle tersebut. Komponen mengimpor Fancybox dan mengikat selector proyek yang saat pengujian cocok dengan nol elemen. Beban aktual yang bisa dihemat memerlukan perbandingan build. Foto profil berasal dari GitHub dengan lebar intrinsik 400 px dan tampil sekitar 56 px di desktop. Transfer lintas origin yang dilaporkan nol tidak dihitung sebagai bukti aset gratis. [Komponen Projects](../src/components/sections/Projects.astro#L117) · [Layout utama](../src/layouts/Layout.astro#L1)

**F25 · Analitik.** Browser menerima 404 untuk `/_vercel/insights/script.js`. Permintaan beacon Cloudflare juga gagal dengan galat TLS dalam sesi audit. Tautan sosial memakai atribut event Umami. Penerimaan event di dashboard belum terbukti. [Integrasi analitik](../src/layouts/Layout.astro#L175) · [Event sosial](../src/components/sections/Hero.astro#L72)

**Implikasi.** Prioritaskan penghapusan muatan tanpa pemakai dan koreksi redirect, kemudian ukur ulang beberapa kali dengan kondisi jaringan, cache, viewport, dan perangkat yang sama. Audit tidak menghasilkan skor Lighthouse, persentil lapangan, atau kesimpulan lulus Core Web Vitals. INP dan CLS lapangan masih belum diketahui.

### 7. Arsitektur frontend dan pemeliharaan

| ID | Bukti repo | Penilaian teknis |
| --- | --- | --- |
| F26 | Astro menghasilkan halaman statis. Data profil dipusatkan di `cv.json`. Blog memakai koleksi konten dengan skema, rute statis dan RSS. Build menjalankan `astro check` sebelum `astro build`. [Konfigurasi](../astro.config.mjs) · [Koleksi](../src/content/config.ts) · [Skrip](../package.json#L5) | Fondasi cocok untuk profil dan tulisan yang dominan baca. Struktur halaman dan konten dapat dipertahankan sambil memperbaiki validasi. |
| F27 | Nama, masa pengalaman, dan identitas tersebar di data CV, judul, dan dua layout. Tipe `Work` mendeklarasikan `highlights`, sedangkan Experience menggunakan `responsibilities` dan `skills`. Projects membuat tipe lokal dan melakukan type assertion. [Deklarasi CV](../src/cv.d.ts) · [Pengalaman](../src/components/sections/Experience.astro) · [Projects](../src/components/sections/Projects.astro) | Pembaruan satu berkas mudah meninggalkan informasi lama di tempat lain. Gunakan satu sumber untuk fakta personal, validasi data saat build, dan periksa placeholder serta tautan mati sebelum rilis. |
| F28 | ClientRouter memicu inisialisasi ulang. Hero dan ThemeSwitch sama-sama mengelola tema. Hero memperlakukan `themeSwitch` sebagai select meski elemen itu tombol. Saat beralih ke gelap, kelas `light dark` sempat teramati bersamaan. Experience mengganti tombol dengan klona saat memasang listener. [Hero](../src/components/sections/Hero.astro#L154) · [ThemeSwitch](../src/components/ThemeSwitch.astro#L55) · [Experience](../src/components/sections/Experience.astro#L106) | Satukan pemilik status tema dan periksa siklus hidup interaksi ketika berpindah halaman, kembali, dan mengubah ukuran. |
| F29 | `package.json` meminta Node 22.x. Dockerfile memakai Node 20 untuk build, lalu menyalin keluaran statis ke Nginx. Workflow pada master membangun image. [Versi Node](../package.json#L15) · [Dockerfile](../Dockerfile#L2) · [Workflow](../.github/workflows/deploy.yml) | Selaraskan versi untuk reproduksibilitas. Perbedaan ini menunjukkan risiko build berbeda antarlokasi. Kegagalan build belum dibuktikan. |

## Penilaian terhadap tujuan karier

### Mengapa situs masih terasa seperti CV?

Urutan informasinya mengikuti kolom resume. Nama dan jabatan menjawab identitas, pengalaman menjawab sejak kapan, lalu daftar tugas dan label menjawab apa yang dikerjakan. Saat pembaca ingin melihat satu contoh keputusan, Projects berhenti pada judul. Satu-satunya artikel mengajarkan format Markdown. Pilihan tema, palet, dan Neovim menunjukkan selera teknis, tetapi memberi sedikit informasi tentang cara Wahyu menangani persoalan di tempat kerja. Penilaian ini bersumber dari F01–F06 dan F09.

| Tujuan | Sinyal yang tersedia | Bukti yang dibutuhkan agar pembaca bisa menilai |
| --- | --- | --- |
| **Senior Software Engineer** | Pengalaman panjang, desain sistem, PHP, Python, AI, dan tanggung jawab siklus aplikasi. | Satu kasus dengan batasan, kontribusi pribadi, keputusan, dan konsekuensi. MQTT di SmartOffice sudah dikonfirmasi dan boleh dibahas tanpa nama klien. Alasan pemilihan dan hasilnya masih perlu digali. |
| **Calon Technical Leader** | Teks mengenai mentoring, code review, dan budaya engineering. | Satu keputusan bersama tim, bagaimana Wahyu memengaruhi kesepakatan, membantu engineer lain, dan mengevaluasi hasilnya. Bukti ini diperlukan sebelum menampilkan klaim kepemimpinan formal. |
| **Technology Consultant** | Analisis kebutuhan bisnis serta pengalaman di lingkungan konsultan tercantum pada profil. | Contoh masalah stakeholder, opsi yang dievaluasi, rekomendasi Wahyu, alasan memilihnya, dan hasil yang dapat diceritakan. Jabatan di perusahaan konsultasi saja belum menjelaskan peran dalam keputusan klien. |

**Batas bukti proyek.** Phiro HCMS cukup dijelaskan sebagai platform HR multi-company sesuai permintaan Wahyu. Finance Automation berpotensi menunjukkan keputusan validasi transaksi hasil ekstraksi AI. LumioPOS dan SmartClass menambah konteks produk bila kontribusi pribadi dan izin publikasi dikonfirmasi. Hindari menyimpulkan dampak, skala, atau kepemilikan seluruh sistem dari source. [Catatan proyek internal](discovery/project-source-review.md)

### Peluang konversi dan hipotesis

Tindakan utama yang diusulkan adalah menghubungi Wahyu untuk posisi yang relevan. Sinyal keberhasilan awal adalah percakapan rekrutmen atau undangan wawancara yang dapat dikaitkan dengan situs. Kriteria tawaran yang lebih baik masih perlu ditentukan bersama Wahyu.

| Hipotesis yang perlu diuji | Cara mengujinya |
| --- | --- |
| HRD Indonesia bisa mengenali jabatan tetapi kesulitan menerangkan kontribusi unik Wahyu ke hiring manager. | Minta perekrut menjelaskan kembali satu kontribusi, mencari CV, dan menemukan cara menghubungi Wahyu tanpa petunjuk. Catat bagian yang menghambat. |
| Recruiter internasional bisa membaca profil bahasa Inggris tetapi masih perlu menanyakan minat kerja remote lintas negara. | Minta pembaca internasional menjelaskan peran yang dituju dan ketersediaan remote dari situs. Label Hybrid/Remote saat ini melekat pada pengalaman kerja. |
| Kontak yang tersembunyi di palet mengurangi peluang tindak lanjut. | Verifikasi jalur email, LinkedIn dan CV di desktop serta ponsel. Ukur klik setelah analitik terbukti bekerja, lalu cocokkan dengan percakapan yang memang merujuk situs. |
| Konten teknis autentik dapat memperkuat reputasi. | Tanyakan pada pembaca apa yang mereka pelajari dari keputusan teknis Wahyu dan catat diskusi profesional yang berawal dari tulisan. |

Dampak bisnis, bahasa yang paling efektif, dan tingkat konversi aktual tidak dapat disimpulkan dari inspeksi halaman.

## Rekomendasi berurutan

| Keputusan | Prioritas dan alasan | Cara memeriksa hasil setelah perbaikan disetujui |
| --- | --- | --- |
| **Pertahankan** | Identitas dan foto asli, akses GitHub/LinkedIn, profil Inggris untuk jangkauan internasional, HTML statis, koleksi blog, RSS, dan kemampuan mencetak CV. | Profil dapat dibaca dan kontak utama dapat dijangkau meskipun efek visual gagal dimuat. |
| **Hilangkan** | **P0** untuk identitas orang lain, alias dan institusi yang belum terverifikasi, artikel contoh, konfigurasi dummy, serta bagian proyek kosong. Semua menyangkut kepercayaan pada identitas dan bukti. | Tinjau HTML, data terstruktur, RSS, dan pratinjau sosial. Setiap klaim publik punya sumber dan izin. |
| **Perbaiki** | **P0** untuk tujuan CV yang 404, akses kontak yang bergantung pada palet, tabrakan nama di tablet dan jalur tanpa pemicu di 620 px. | CV terbaru dapat diakses atau dicetak, kontak terlihat dan dapat digunakan dengan keyboard serta sentuhan, tanpa tabrakan atau scroll horizontal pada lebar yang diuji. |
| **Tambahkan** | **P1** untuk contoh kontribusi senior, bukti kolaborasi dan konsultasi yang sudah dikonfirmasi, serta informasi minat kerja remote. | Pembaca dapat menyebut peran, satu keputusan teknis, dan langkah berikut yang relevan. |
| **Tingkatkan** | **P1** untuk hierarki heading, label, fokus, kontras, pointer, keterbacaan, metadata tiap URL, navigasi blog, sitemap, redirect HTTPS, dan validasi analitik. | Uji ulang F07–F08 dan F14–F25. Periksa semua URL yang dipertahankan, tema yang didukung, dan penerimaan event. |
| **Sederhanakan** | **P2** untuk Fancybox tanpa pemakai, tema yang tumpang tindih, durasi yang lekas usang, dan variasi runtime build. Evaluasi manfaat Neovim, kursor khusus, dan animasi berdasarkan penggunaan. | Bandingkan biaya aset serta perilaku navigasi dan build. Setiap interaksi opsional memiliki tujuan yang dapat dijelaskan. |

P0 menyangkut hambatan langsung atau kredibilitas. P1 menyangkut penilaian kandidat, akses, dan distribusi. P2 menyangkut biaya pemeliharaan lanjutan. Urutan ini merupakan penilaian audit berdasarkan fungsi yang terpengaruh.

## Alternatif dan risiko redesign total

**Opsi A · Perbaikan terarah pada fondasi sekarang.** Paling cepat memulihkan CV, identitas, dan tautan. Struktur yang berpusat pada riwayat kerja serta beberapa interaksi lama masih perlu ditangani.

**Opsi B · Pembaruan bertahap dengan fondasi yang terbukti.** Pertahankan keluaran statis dan data yang valid. Prioritaskan konten, jalur kontak, dan hasil pengujian sebelum memilih komponen yang diganti. Memerlukan pemeriksaan konsistensi selama transisi. **Ini rekomendasi audit** karena masalah terberat dapat dilacak langsung ke isi, metadata, perilaku kontrol, dan URL.

**Opsi C · Penggantian menyeluruh sekaligus.** Memberi ruang paling besar untuk identitas baru dan pengurangan kode lama. Beban validasi lebih besar karena konten, navigasi, URL, dan perilaku berubah bersamaan. Pertimbangkan jika tahap desain dan arsitektur menemukan batas nyata pada fondasi sekarang.

| Risiko | Mitigasi sebelum rilis |
| --- | --- |
| URL lama, referensi rekrutmen, RSS, atau sinyal indeks hilang | Petakan delapan URL sitemap, feed, dan target CV. Tentukan per URL apakah dipertahankan, dialihkan ke tujuan setara, atau dihentikan. Uji redirect dan canonical lewat HTTPS. |
| Perubahan visual menyamarkan kekurangan bukti atau mendorong klaim berlebihan | Verifikasi kontribusi dan izin per proyek. Anonimkan klien SmartOffice, batasi Phiro pada konteks produk, dan tinjau ulang materi sebelum publikasi. |
| Akses keyboard, cetak, atau kontak mengalami regresi | Ulangi tugas perekrut pada lebar kecil, tablet dan desktop. Periksa keyboard, sentuhan, reduced motion, dan hasil cetak. |
| Situs menjadi lebih berat atau hasilnya sulit dibandingkan | Simpan baseline yang dapat diulang, periksa aset dan event, lalu bandingkan beberapa sesi dengan kondisi sepadan. |
| Investasi teknis menggeser prioritas personal branding | Nilai setiap teknologi dan efek berdasarkan manfaat bagi pengunjung, waktu perawatan, dan kemampuan Wahyu menerbitkan tulisan selanjutnya. |

## Kriteria penerimaan audit

- [x] Empat belas aspek audit dibahas dengan bukti produksi atau source, termasuk batas pengukuran.
- [x] Penilaian tiga arah karier, penyebab kesan CV, serta hipotesis konversi dapat ditelusuri ke kondisi situs saat ini.
- [x] Hal yang dipertahankan, dihilangkan, diperbaiki, dan ditambahkan memiliki prioritas atau alasan serta cara verifikasi.
- [x] Alternatif pembaruan dan risiko redesign total didokumentasikan.
- [x] Wahyu menyetujui hasil audit dan meminta tahap Personal Brand Discovery.
