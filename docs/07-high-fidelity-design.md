# 07 · High-fidelity website design

**Status · Disetujui Wahyu sebagai dasar [arsitektur teknis tahap 8](08-technical-architecture.md).** [Buka prototipe desain desktop dan ponsel](../design/high-fidelity/review.html). Satu berkas mandiri berisi sepuluh tampilan dalam dua ukuran. Tidak ada perubahan pada situs produksi, pemilihan framework, penerbitan tulisan atau pengiriman pesan.

## 1. Cara meninjau

1. Mulai dari **01 · Beranda**. Baca pengantar, pilih **Lihat proyek**, lalu **Baca studi kasus SmartOffice**. Di akhir kasus, pilih **Cara kerja saya** untuk kembali ke konteks tim.
2. Ganti **Desktop** dengan **Ponsel**. Lebar acuan masing-masing 1280 dan 390 piksel. Mode tampilan awal mengecilkan bidang desain agar muat. Gunakan **1∶1** untuk menilai ukuran sebenarnya dan gulir di dalam bidang desain.
3. Bandingkan beranda dengan **Kontur** aktif dan nonaktif. Menu **Pose** di bawah gambar memperlihatkan Kontur, Lipatan, dan Selaras secara terpisah. Gunakan tombol di dekat foto untuk menjeda atau melanjutkan.
4. Matikan **Blog** untuk melihat beranda sebelum publikasi pertama. Aktifkan kembali untuk memeriksa Tulisan → Insights → detail artikel → coaching. Pilih AI & Automation Lab untuk melihat isi lain di arsip yang sama.
5. Pemilih di kiri atas membuka semua tampilan termasuk versi panjang Proyek, Layanan dan Kontak. Pemilih, sakelar, pilihan pose dan skala adalah alat tinjauan di luar desain situs. Tautan eksternal menampilkan keterangan di bawah gambar. Tidak ada data keluar.

**Sumber keputusan.** [Strategi brand](02-brand-strategy.md) menempatkan perekrut Indonesia sebagai pembaca utama dan membuka kesempatan remote internasional. [Strategi konten](03-content-strategy.md) membatasi klaim publik. [Arsitektur informasi](04-information-architecture.md) menentukan jalur utama. [Kontur](05.1-living-architecture.md#keputusan) dan [wireframe A serta sistem desain](06-wireframe-design-system.md#sistem) menentukan bahasa visual.

## 2. Homepage sebagai acuan

Pertanyaan utama saat membuka beranda adalah siapa Wahyu, pekerjaan apa yang ia cari, dan apa yang pernah ia selesaikan. Nama, jabatan dan minat kerja tersedia tanpa menunggu gerakan. Cerita sinkronisasi masuk setelah pengenalan Wahyu. Pengunjung yang sudah punya posisi untuk dibicarakan bisa langsung memilih **Bahas peluang kerja**.

### Desktop

- Pada lebar 1280, margin 60 di kedua sisi menghasilkan bidang teks dan navigasi 1160 piksel. Grid 12 kolom dengan sela 24 membagi pembuka menjadi 6+6. Nama dua baris berada di kiri, disusul jabatan, fokus backend enterprise, keterbukaan untuk posisi senior atau lead, lalu tindakan. Lebar ringkasan sekitar 39 karakter.
- Foto monokrom besar mengisi sisi kanan. Garis dapat melewati margin kanan dan mendekati ruang tengah, sementara bidang teks tetap di depan dan bebas dari garis. Lipatan bagian depan melintasi bahu. Puncak W diturunkan setelah uji pertama karena mendekati dagu.
- Navigasi mendahulukan nama dan tanda W. Empat tujuan utama tetap tersedia. Tulisan muncul sebelum Kontak ketika ada artikel. English summary dipisahkan karena mengubah bahasa dan lingkup bacaan.
- Setelah pembuka, komposisi 4+8 menempatkan label bagian di kiri dan isi di kanan. Angka membantu mengikuti urutan bacaan. SmartOffice memperoleh judul hasil dan satu jalur pendalaman. Phiro HCMS cukup satu baris penjelasan. Cara kerja, dua layanan, tulisan bersyarat, dan kontak dipisahkan dengan ruang serta garis tipis.

### Ponsel

- Pada lebar 390, margin 20 memberi lebar isi 350 piksel. Nama dan bahasa ada di baris pertama navigasi. Tujuan bagian berada di bawahnya dan dapat membungkus. Semua tetap terlihat tanpa menu tersembunyi.
- Nama → jabatan → fokus dan minat kerja → ajakan utama → tautan proyek → potret. Dua tindakan dapat turun ke baris terpisah. Foto melebar ke tepi bidang desain setelah tindakan, sehingga tombol tidak bergantung pada tinggi foto.
- Label bagian berpindah ke atas judul. Ringkasan proyek, langkah teknis dan isi layanan turun menjadi satu kolom. Ajakan coaching, pembicara dan kolaborasi masing-masing punya baris sentuh.
- Pada 600–959 gunakan pembuka bertumpuk. Pada 960–1199 gunakan dua kolom dengan margin 40 jika cukup. Desktop lebar memakai isi maksimal 1280. Breakpoint ini hipotesis tata letak untuk divalidasi kembali dengan pembesaran teks.

### Foto dan identitas

[Potret Wahyu Kurnia Prambudi](../design/high-fidelity/portrait-wahyu.png) (`1500 × 2000` piksel, PNG transparan RGBA, rasio 3∶4) digunakan langsung pada tampilan Beranda, Tentang, dan English summary. Untuk ukuran berkas prototipe mandiri yang ringan, kanvas menanamkan salinan WebP `900 × 1200` dengan transparansi utuh, sementara berkas asli tetap tersimpan terpisah.

Dibandingkan referensi dummy (`1122 × 1402`, rasio 4∶5 dengan framing setengah badan), foto ini sedikit lebih vertikal dan berjarak lebih dekat (kepala hingga dada atas, bahu menyentuh tepi kiri di ~67% tinggi dan tepi kanan di ~84% tinggi). Prototipe mengompensasinya dengan skala potret yang memberi ruang aman antara dagu dan puncak garis depan pada ketiga pose (**Kontur**, **Lipatan**, **Selaras**) serta *alpha feathering* halus pada tepi bahu kiri, kanan, dan bawah agar menyatu ke latar `#0C0D10` tanpa menutup garis kontur di belakang tubuh. Jika nanti tersedia versi foto dengan jarak framing sedikit lebih mundur (dada bawah hingga pinggang), ruang melintas bagi garis depan akan lebih lega lagi, tetapi foto ini sudah cukup tajam dan menyatu untuk tahap desain.

## 3. Sepuluh tampilan dan hubungan dengan sitemap

**Keputusan struktur.** Permintaan desain khusus untuk About, Selected Work, Services dan Contact dipenuhi sebagai tampilan yang dapat ditinjau mandiri. Pemilih tampilan memungkinkan penilaian versi panjang tanpa menambah empat tujuan di navigasi utama. Pada situs, utamakan tautan bagian yang sudah disepakati. Tautan Tentang di footer adalah usulan untuk membuka narasi lebih panjang. Belum ada keputusan membuat URL baru untuk itu.

| Tampilan | Komposisi desktop | Adaptasi ponsel dan tujuan |
| --- | --- | --- |
| 01 · Beranda | Profil dan potret 6+6, bagian editorial 4+8. | Ajakan kerja sebelum foto, proyek sesudahnya. Alamat utama `/`. |
| 02 · Tentang | Nama dan cerita pengalaman sekitar sepuluh tahun, potret diam, praktik Tech Lead dan arah mentoring. | Cerita dan foto bertumpuk. Pengunjung dapat menuju proyek, tulisan atau coaching. Materi berasal dari pengantar dan `/#how-i-work`. |
| 03 · Proyek pilihan | Indeks pendek. SmartOffice menampilkan hasil dan peran. Phiro HCMS dibatasi pada fungsi produk. | Label konteks di atas isi. Hanya SmartOffice mendapat tautan detail. Navigasi utama menuju `/#work`. |
| 04 · Studi kasus | Judul hasil, kontribusi dan penulis berdampingan dengan skema konseptual. Masalah, keputusan MQTT, sambung ulang, duplikasi dan hasil di bawahnya. | Skema mengikuti ringkasan. Tiga langkah turun menjadi daftar vertikal. Tujuan `/work/smartoffice/`. |
| 05 · Layanan | Pertanyaan pembuka tentang proses manual, lalu dua uraian berisi masukan, langkah awal dan hasil awal. | Keterangan di bawah tiap label, ajakan diskusi dekat kebutuhan. Jalur utama `/#services`. |
| 06 · AI & Automation Lab | Pilihan kedua arsip Tulisan. Satu draf n8n pribadi dan skema input → otomasi → Telegram. | Langkah disusun vertikal. Tautan kontekstual menuju diskusi proses. Simulasi bagian dari `/blog/`. |
| 07 · Insights | Judul Tulisan, pilihan Insights atau Lab, baris draf editorial dan ajakan diskusi tim. | Kategori di atas judul artikel. Akses detail dan tawaran berbicara masing-masing tersedia. Berbagi `/blog/` dengan Lab. |
| 08 · Detail artikel | Satu kolom baca sekitar 65 karakter, nama penulis, pertanyaan reflektif dan bagian pendek. | Judul membungkus, pembaca dapat kembali ke Insights atau mendiskusikan coaching. Pola `/blog/{slug}/`. |
| 09 · Kontak | Ajakan rekrutmen, alamat email dan LinkedIn, lalu opsi coaching, seminar, kolaborasi dan konsultasi. | Tautan disusun vertikal. Memilih konteks menampilkan informasi yang berguna untuk pesan. Jalur utama `/#contact`. |
| 10 · English summary | Profil ringkas, hasil SmartOffice, cara bekerja dan kontak dalam bahasa Inggris. | Tindakan lebih dulu, lalu foto dan bukti. Studi kasus ditandai berbahasa Indonesia. Alamat `/en/` sesuai sitemap. |

**Batas publikasi.** Prototipe membuka simulasi blog aktif agar kedua jenis tulisan dapat dinilai. Kondisi peluncuran mengikuti ketersediaan naskah. Draf artikel berangkat dari wawancara dan masih perlu contoh yang dapat dianonimkan. Kalimat tanya yang ditonjolkan adalah rumusan editorial. Lab menyebut rencana pemeriksaan dengan data sintetis tanpa mengklaim hasil uji. Tidak ada tanggal terbit buatan, nama klien, data transaksi, metrik, testimoni, atau klaim pernah menjadi pembicara. CV dan RSS menunggu validasi konten. Email dan profil sosial merujuk [data profil](../cv.json) dan harus dikonfirmasi sebelum publikasi.

## 4. Creative interaction storyboard

| Adegan | Pemicu dan perilaku | Ketika gerak tidak digunakan |
| --- | --- | --- |
| 01 · Masuk | Identitas, CTA dan navigasi tampil langsung. Foto menempati bidang yang sudah disediakan. Garis pertama berada di belakang kepala dan depan bahu. | Seluruh teks tetap terlihat dan dapat dipilih. Tidak ada intro yang harus dilewati. |
| 02 · Kontur | Pada beranda, titik garis diproyeksikan dari ruang tiga dimensi. Saat urutan diputar, kursor mengubah sudut pandang dalam batas kecil. Foto tetap berupa bidang dua dimensi. | Gunakan pose awal atau foto saja. Informasi profesi tidak diletakkan pada objek. |
| 03 · Lipatan | Sekitar detik 6,35, garis merapat menjadi bidang perak. Sisi jingga mempertahankan orientasi. Hubungannya dengan cara kerja adalah memilah bagian yang sudah jelas. | Pilihan pose di alat tinjauan menampilkan keadaan ini secara langsung. |
| 04 · Selaras | Pada detik 12,7 dua lekukan merujuk W. Gerakan berhenti. Kontrol di dekat foto dapat menjeda, melanjutkan atau mengulang. | Siluet dan foto tetap dapat dinilai terpisah. Tidak ada pengulangan otomatis. |
| 05 · Gulir | Ketika foto melewati tepi atas area baca, gerak dijeda. Setelah itu pembaca mengikuti hasil → cara kerja → layanan → tulisan bila tersedia → kontak. | Posisi halaman mengikuti guliran pengguna. Tidak ada penguncian gulir atau bagian yang menunggu animasi. |
| 06 · Proyek | Sorot atau fokus tautan kasus. Aktivasi membuka judul hasil di awal studi. Skema memakai bahasa garis yang sama untuk dua server dengan koneksi berkala. | Ringkasan, label skema dan uraian langkah menjelaskan hasil tanpa perlu mengarahkan kursor. |
| 07 · Perpindahan | Pergantian tampilan langsung. Tautan bagian memindahkan fokus ke tujuan. Umpan balik warna 120 ms. Detail artikel menyediakan tautan kembali. | Pertahankan fokus dan judul. Tombol kembali browser serta posisi gulir lintas URL perlu diuji saat implementasi. |
| 08 · Kontak | Pilihan undangan menampilkan topik yang perlu disertakan. Alamat email tetap terlihat. Kontak eksternal disimulasikan. | Keterangan muncul langsung tanpa dialog atau animasi. |
| 09 · Ponsel | Jumlah garis berkurang dari 32 interval menjadi 24. Tidak ada kewajiban menyeret, memiringkan perangkat, atau melakukan hover. | Bila perangkat tidak sanggup menjaga respons, gunakan foto dan kontur diam. Pengalihan otomatis berdasar performa belum diterapkan. |
| 10 · Reduced motion | Preferensi sistem menonaktifkan putar otomatis dan paralaks. Tombol berpindah langsung antarpose. Kontrol Kontur di lembar tinjauan dapat menghilangkan seluruh garis. | Foto, urutan bacaan dan tindakan tetap sama. Tidak ada informasi yang hanya tersedia saat bergerak. |

### 5. Penerapan sistem desain

Barlow Condensed 600 digunakan untuk nama dan judul identitas. Public Sans 400/600 untuk isi serta tindakan. IBM Plex Mono 500 untuk label dan metadata. Latar grafit `#0C0D10`, teks `#F1F2ED`, teks sekunder `#BDC0C5` dan jingga `#FF5728` mengikuti [sistem 6B](06-wireframe-design-system.md#sistem). Tombol utama memakai teks grafit. Rasio yang dihitung di tahap 6B untuk pasangan ini 6,15∶1.

Penyesuaian yang diusulkan pada komposisi nyata adalah ukuran nama yang mengikuti lebar kolom, judul hasil yang lebih besar daripada label bagian, dan teks navigasi ponsel 14 piksel dengan bidang sentuh setinggi minimum 44 piksel. Ukuran label ini lebih kecil dari acuan tindakan 16 piksel agar lima tujuan tetap mudah dipindai. Bila keterbacaan terganggu, uji 16 piksel dengan satu baris tambahan. Semua tombol dan tautan penting tetap bisa dijangkau melalui keyboard. Pemeriksaan pembaca layar belum dilakukan.

## 6. Kritik desain

| Aspek | Penilaian dan konsekuensi |
| --- | --- |
| Orisinalitas | W pada akhir gerak mengaitkan garis dengan nama. Pada awal gerak, kurva masih mudah dianggap sebagai ilustrasi teknologi umum. Uji pengenalan pose akhir tanpa bantuan teks. |
| Identitas personal | Potret resolusi tinggi Wahyu (`1500 × 2000`, latar transparan) dan suara orang pertama membuat identitas langsung dikenali. Framing dada atas masih membuat area bahu kiri–kanan memerlukan feathering halus agar menyatu dengan latar gelap. |
| Kualitas visual | Pada uji pertama, W naik ke dagu dan mengganggu ekspresi. Lengkung diturunkan dan kepadatan garis dikurangi. Periksa kembali kemungkinan pola bergetar di layar ponsel. |
| Hierarki | Ajakan kerja berada sebelum cerita SmartOffice. Risiko utamanya adalah bidang perak lebih menarik perhatian saat Lipatan. Bandingkan dengan Kontur dimatikan. |
| Keterbacaan | Judul padat memudahkan pembacaan nama. Artikel menggunakan kolom sempit. Ukuran tinjauan yang diperkecil dapat menyesatkan, jadi periksa 1∶1 dan pembesaran teks. |
| Konsistensi | Label kiri dan isi kanan menyatukan tampilan. Artikel menggunakan satu kolom agar mata tidak terus berpindah saat membaca panjang. |
| Tujuan bisnis | Jalur rekrutmen paling singkat. Coaching dan seminar tersedia dari konteks bacaan dan kontak. Uji apakah penyelenggara dapat menemukannya tanpa petunjuk. |
| Aksesibilitas | CTA, judul dan navigasi berupa teks. Fokus terlihat dan gerakan dapat dihentikan. Kontras gambar, pembesaran 200%, urutan pembaca layar dan penggunaan sentuh fisik masih perlu validasi. |
| Kelayakan | Isi utama tidak membutuhkan geometri. Studi memproyeksikan kurva langsung pada kanvas. Biaya render, daya dan pilihan teknik produksi belum ditentukan. Sediakan foto statis mandiri bila kanvas gagal di situs akhir. |

## 7. Pemeriksaan dan keputusan

- [x] Periksa tampilan beranda lebih dahulu, lalu tampilan pendukung. Sepuluh tampilan tersedia untuk desktop dan ponsel.
- [x] Dalam pratinjau, periksa luapan horizontal, judul utama dan tabrakan kontrol pada bidang 320, 360, 390, 600, 768, 960, 1024 dan 1280 piksel.
- [x] Simulasikan jalur beranda → kasus → cara kerja, Insights → artikel → coaching, undangan seminar, konsultasi, catatan Lab dan kontak Inggris.
- [x] Periksa kontrol pose, tanpa Kontur, blog aktif/nonaktif dan simulasi preferensi pengurangan gerak.
- [x] Tinjauan Wahyu atas komposisi, kepadatan Kontur, bahasa ajakan dan hubungan antara halaman serta bagian. Disetujui untuk lanjut ke Step 8.

Ini merupakan pemeriksaan desain interaktif di pratinjau. Belum ada uji perekrut, perangkat fisik, audit aksesibilitas penuh atau tolok ukur performa. Prioritaskan uji lima detik untuk nama dan peran, lalu minta pembaca menemukan satu bukti kerja serta cara menghubungi Wahyu. Tidak ada implementasi produksi dalam tahap ini.
