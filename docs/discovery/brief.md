# 01 Discovery

**Status** · Disetujui Wahyu sebagai dasar [audit situs saat ini](../01-website-audit.md)

## Tujuan

Memahami peluang yang ingin Wahyu buka melalui situs ini, siapa yang perlu diyakinkan, dan bukti apa yang bisa mereka lihat. Jawaban ini akan menjadi dasar untuk menentukan positioning di tahap strategy dan membantu menilai apakah situs baru berhasil.

## Tujuan dan prioritas yang disepakati

- **Tujuan karier** — membuat HRD Indonesia tertarik pada profil Wahyu dan membuka peluang untuk mendapat tawaran kerja yang lebih baik. Wahyu juga ingin tetap membuka peluang kerja remote sebagai Senior Software Engineer di perusahaan internasional.
- **Tujuan pendukung** — membangun personal brand dan mulai membuat konten terkait teknologi.

## Audiens peluncuran

| Prioritas | Audiens | Tindakan yang diharapkan |
| --- | --- | --- |
| Utama, dikonfirmasi Wahyu | HRD dan recruiter Indonesia yang merekrut engineer berpengalaman. | Menghubungi Wahyu untuk membahas posisi yang relevan. |
| Pendukung, dikonfirmasi Wahyu | Recruiter dan hiring manager internasional untuk posisi Senior Software Engineer remote. | Menghubungi Wahyu untuk membahas peluang remote. |
| Pembaca konten | Praktisi teknologi yang tertarik pada pengalaman desain sistem, otomasi, dan proyek enterprise. | Membaca dan berdiskusi tentang tulisan teknis Wahyu. |

Tindakan di atas digunakan sebagai usulan untuk menguji arah situs. Pilihan bahasa dan cara melayani kedua audiens karier dibahas pada tahap strategy.

## Temuan awal

| Temuan | Sumber dan batas temuan |
| --- | --- |
| Homepage menyebut Wahyu Kurnia Prambudi sebagai Senior Software Engineer. Profil publik menyebut analisis kebutuhan, desain sistem, pengembangan aplikasi, integrasi AI, dan mentoring. | Ini adalah klaim yang sudah tampil di [homepage publik](https://wahyukurnia.com/) dan bahan awal untuk dikonfirmasi oleh Wahyu. |
| Data lokal berisi satu entri pengalaman, lima kelompok keterampilan, tautan GitHub dan LinkedIn, serta nol entri proyek. Institusi pendidikan dicatat dengan nama generik. | [Data CV](../../cv.json) menunjukkan isi yang tersedia di repo. Nama perusahaan dan institusi, lingkup peran, dan detail yang boleh tampil perlu dikonfirmasi. |
| Halaman publik memiliki bagian Projects. Blog publik memuat satu artikel contoh. | [Homepage publik](https://wahyukurnia.com/), [blog publik](https://wahyukurnia.com/blog/), dan [sumber artikel](../../src/content/blog/first-post.md). |
| Repo memakai Astro dengan output statis. Situs lama juga memiliki tema, command palette, mode Neovim, dan RSS yang bisa dicatat untuk evaluasi selanjutnya. | [Konfigurasi Astro](../../astro.config.mjs) dan [README repo](../../README.md). Inventaris ini belum menentukan stack atau fitur situs baru. |

Audit ini mencakup isi yang terlihat pada homepage dan blog publik serta materi di repo. Tampilan lintas perangkat, aksesibilitas, performa, dan data kunjungan belum diukur.

## Hipotesis yang perlu diuji

Unsur *high-tech* bisa muncul dari cara Wahyu menjelaskan keputusan teknis yang benar-benar ia ambil. Satu contoh konkret tentang batasan, pilihan, dan kontribusinya bisa membuat profil lebih mudah diingat. Mode Neovim dan fitur interaktif lain bisa dipertimbangkan kemudian jika mendukung kebutuhan pengunjung atau mencerminkan kebiasaan kerja yang memang ingin Wahyu tampilkan.

## Kandidat pengalaman dari Wahyu

| Tema | Detail yang perlu digali |
| --- | --- |
| Desain sistem | Masalah yang harus diselesaikan, batasan yang memengaruhi desain, keputusan yang diambil Wahyu, dan dampaknya. |
| Integrasi AI di aplikasi internal | Alur kerja yang dibantu, alasan memilih pendekatan tersebut, peran Wahyu, dan cara mengevaluasi hasilnya. |
| Pengerjaan proyek enterprise | Contoh proyek yang menunjukkan lingkup tanggung jawab Wahyu, cara ia bekerja dengan tim atau stakeholder, dan hasil yang dapat dijelaskan. |

Ketiga tema berasal dari Wahyu. Lima kandidat sudah ditinjau dari source, yaitu Finance Automation, LumioPOS Web, SmartOffice, Phiro HCMS (`phiro6-multi-company`), dan SmartClass. Audit mencatat alur yang terlihat di kode, alternatif cerita, serta bagian yang perlu dikonfirmasi oleh Wahyu. [Audit source code untuk portofolio](project-source-review.md)

## Alternatif fokus discovery

| Fokus | Yang perlu digali | Trade-off |
| --- | --- | --- |
| Peluang engineering senior | Jenis peran yang diinginkan, pengalaman yang relevan, lingkup tanggung jawab, dan contoh keputusan teknis. | Pengalaman yang sudah ada memberi titik awal. Pembaca tetap perlu contoh yang menjelaskan kontribusi Wahyu secara konkret. |
| Proyek konsultasi atau kolaborasi | Jenis masalah yang ingin ditangani, calon mitra, bentuk keterlibatan, dan bukti hasil yang boleh dipublikasikan. | Arah ini bisa memperjelas kapan orang perlu menghubungi Wahyu. Kelayakannya bergantung pada pengalaman yang bisa diceritakan dan minat Wahyu pada bentuk kerja tersebut. |
| Reputasi lewat karya dan tulisan teknis | Topik yang ingin dikenal, materi yang sudah tersedia, dan waktu untuk menerbitkannya. | Tulisan atau karya bisa memperlihatkan cara Wahyu berpikir. Saat ini repo berisi satu artikel contoh, sehingga arah ini memerlukan materi baru dan waktu untuk merawatnya. |

## Rekomendasi sementara

Untuk menjalankan prioritas peluncuran, buat lingkup kerja, kontribusi, dan cara menghubungi Wahyu mudah dipahami oleh HRD Indonesia. Recruiter internasional juga perlu bisa memahami bukti yang sama dan menilai kecocokan untuk pekerjaan remote. Prioritas ini memberi fokus pada pesan pembuka. Memberi bobot setara pada kedua pasar akan memperluas cakupan, dengan kebutuhan lebih besar untuk menguji bahasa dan cara menyampaikan bukti sejak peluncuran.

Jadikan sinkronisasi antarserver dengan MQTT di SmartOffice sebagai kandidat utama studi kasus desain sistem. Wahyu mengonfirmasi bahwa ia membangunnya dan mengizinkan ceritanya dipublikasikan dengan nama klien dirahasiakan. Finance Automation menjadi kandidat untuk menunjukkan integrasi AI melalui alur validasi dan konfirmasi di Telegram. Wahyu meminta agar Phiro HCMS diceritakan sebagai ringkasan produk HR multi-company. Dampak SmartOffice dan detail kontribusi pada proyek lain masih perlu dikonfirmasi.

Hasil yang diinginkan Wahyu adalah tawaran kerja yang lebih baik dan personal brand yang berkembang. Sinyal awal yang diusulkan adalah kontak atau undangan wawancara dari HRD atau recruiter untuk posisi yang relevan setelah melihat situs, serta percakapan profesional yang berawal dari tulisan teknis. Tolok ukur tawaran yang lebih baik dan jangka waktu pengukuran masih terbuka.

## Informasi yang dibutuhkan

- Aspek yang membuat tawaran lebih baik bagi Wahyu, misalnya lingkup peran, fleksibilitas remote, atau kompensasi. Konfirmasi tanda awal keberhasilan yang ingin dipakai.
- Identitas profesional dan pengalaman yang masih akurat. Untuk bahan yang dipertimbangkan, catat masalahnya, peran Wahyu, keputusan yang diambil, hasil yang bisa didukung bukti, dan batas publikasi. Hasil kualitatif dapat digunakan jika sumbernya jelas.
- Topik dan bahasa konten, bahasa utama situs, batas privasi, dan materi publik yang wajib dipertahankan, jika ada. Catat pemilik keputusan dan tahap yang akan menanganinya bila jawabannya belum diperlukan saat discovery.

## Kriteria penerimaan discovery

- [x] Wahyu mengonfirmasi satu tujuan utama.
- [x] Alasan membangun ulang situs tercatat, yaitu membuka peluang tawaran kerja yang lebih baik dan membangun personal brand.
- [x] Kontak atau undangan wawancara yang relevan menjadi tanda awal keberhasilan dalam brief yang disetujui. Kriteria pribadi untuk menilai tawaran tetap terbuka.
- [x] Audiens utama dan pendukung sudah diprioritaskan. Tindakan yang diharapkan sudah dicatat sebagai usulan.
- [x] Inventaris situs dan konten lama tercatat, dengan pembedaan yang jelas antara isi yang teramati dan klaim yang masih perlu konfirmasi.
- [x] Ada minimal satu kandidat bukti yang relevan dengan konteks, kontribusi, dan status izin publikasinya. SmartOffice memenuhi kriteria dengan nama klien dirahasiakan.
- [x] Wahyu menyetujui brief dan meminta audit situs saat ini sebagai tahap berikutnya.
