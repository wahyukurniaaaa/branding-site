# 04 · Information Architecture & User Journey

**Status** · Disetujui Wahyu sebagai dasar [arah visual](05-art-direction.md)

**Keputusan utama** · Beranda ringkas, studi kasus dengan URL sendiri, dan ringkasan Inggris yang dapat diteruskan. Tambahkan arsip tulisan ketika ada materi asli yang siap terbit.

## 1. Tujuan dan dasar keputusan

Perekrut Indonesia perlu bisa menyebut kontribusi Wahyu, meneruskan buktinya kepada pengambil keputusan, lalu menghubungi Wahyu. Pemilik usaha, calon klien, dan rekan teknis juga perlu menemukan jalan masuk yang sesuai dengan masalah mereka. Orang yang menerima tautan langsung ke sebuah cerita harus bisa memahami siapa penulisnya dan menentukan langkah berikutnya dari halaman tersebut.

| Dasar yang sudah diketahui | Konsekuensi untuk struktur |
| --- | --- |
| HRD Indonesia menjadi prioritas. Peluang senior remote internasional tetap terbuka. | Gunakan bahasa Indonesia di beranda dan sediakan ringkasan Inggris yang dapat dibagikan langsung. Akses peran, proyek, CV, dan kontak mendahului eksplorasi konten teknis. |
| Posisi utama adalah Senior Software Engineer di bidang backend dan desain sistem enterprise. Wahyu pernah menjalankan tanggung jawab Tech Lead dan ingin memperluas peran desain serta mentoring. | Pasangkan kontribusi teknis dengan contoh cara bekerja bersama tim. Bedakan pengalaman yang sudah dijalankan dan arah karier. |
| SmartOffice sudah digunakan di produksi. Sinkronisasi manual menjadi otomatis ketika internet tersedia. | Jadikan perubahan proses ini bukti pertama yang dapat diceritakan kembali HRD. Beri ruang terpisah untuk menjelaskan MQTT, keterbatasan konektivitas, dan penanganan duplikasi. |
| Audit menemukan Projects kosong, target CV 404, akses kontak bergantung pada palet, serta Blog tersembunyi pada ponsel. | Tampilkan hanya tujuan yang sudah berisi materi. Setiap halaman memberi akses langsung ke kontak. Tautan CV menunggu berkas valid. Tujuan navigasi sama di semua ukuran layar. |

Rujukan keputusan berasal dari [audit situs, terutama F03–F12 dan F19–F25](01-website-audit.md), [strategi personal brand](02-brand-strategy.md), serta [strategi konten dan batas publikasi](03-content-strategy.md). Perjalanan dan sumber kedatangan di bawah adalah hipotesis untuk diuji. Wawancara sejauh ini dilakukan dengan Wahyu. Data perilaku enam kelompok pengunjung belum tersedia.

## 2. Single-page atau multi-page

| Kriteria | Single-page dengan tautan bagian | Multi-page untuk setiap topik | Multi-page ringkas, direkomendasikan |
| --- | --- | --- | --- |
| Menilai kandidat dengan cepat | Mudah selama isi pendek. Studi kasus panjang membuat pembaca harus melewati lebih banyak isi. | Informasi peran, keahlian, dan kepemimpinan bisa tersebar di beberapa halaman. | Peran, kontribusi, cara kerja, dan kontak dapat dinilai dari beranda. |
| Berbagi bukti | Tautan fragmen bisa menuju bagian spesifik. Pratinjau tautan masih milik halaman yang sama. | Tiap topik punya alamat dan konteks sendiri. | SmartOffice dan ringkasan Inggris punya tautan dan deskripsi sendiri. |
| Pembaca dari pencarian atau rekomendasi | Pembaca perlu memahami konteks di sekitar bagian yang dituju. | Halaman bisa menjawab satu kebutuhan dengan lengkap jika materinya cukup. | Cerita panjang berdiri sendiri. Ringkasan membawa pembaca ke konteks yang sesuai. |
| Kesiapan konten | Mudah dimulai dengan materi terbatas. Sulit menampung arsip yang terus bertambah. | Sepuluh kategori editorial berisiko menghasilkan banyak halaman tipis. | Tiga halaman inti. Arsip berkembang saat ada tulisan dan eksperimen nyata. |
| Biaya pemeliharaan | Satu dokumen perlu ditinjau setiap kali isinya berkembang. | Banyak tujuan, terjemahan, dan tautan silang perlu dijaga. | Perlu menyelaraskan hasil proyek antara beranda, kasus, dan ringkasan Inggris saat ada perubahan. |

**Aturan pemisahan.** Berikan URL sendiri ketika pembaca punya tugas mandiri, materi cukup untuk menjawabnya, dan ada alasan untuk membagikan atau menemukan halaman itu secara langsung. Gunakan bagian beranda untuk pertanyaan singkat yang biasanya muncul bersamaan. Dengan aturan ini, detail riwayat kerja tetap tersedia lewat CV dan pembaca dapat menilai karya terlebih dahulu.

## 3. Sitemap

The proposed launch includes three core pages. Square brackets identify homepage sections. Dashed lines mark items that become available when their content is ready. All URLs are proposed.

```mermaid
flowchart TD
    H["Home · /"]
    H --> P["[Selected Work] · /#work"]
    H --> W["[How I Work] · /#how-i-work"]
    H --> S["[Services] · /#services"]
    H --> C["[Contact] · /#contact"]
    P --> K["SmartOffice Case Study · /work/smartoffice/"]
    H --> E["English Summary · /en/"]
    H -.-> T["Writing · /blog/"]
    T -.-> I["Insights · Articles"]
    T -.-> L["AI & Automation Lab · Experiment Notes"]
    C -.-> V["Download CV · PDF"]
```

### Tujuan halaman dan urutan informasi

| Halaman | Pertanyaan utama | Isi menurut prioritas baca | Tujuan berikut dan alasan URL |
| --- | --- | --- | --- |
| **Beranda** `/` | Apa yang bisa dipercayakan kepada Wahyu? | 1. Identitas, fokus backend enterprise, minat senior/lead dan remote, kontak. 2. Hasil dan peran pada SmartOffice. 3. Cara kerja dengan PO dan tim. 4. Dua layanan. 5. Tulisan terbaru jika tersedia. 6. Pilihan kontak sesuai tujuan. | Bisa langsung menghubungi, meneruskan CV, atau membaca kasus. Ringkasan menghemat waktu pembaca yang sedang menyaring kandidat. |
| **Studi kasus SmartOffice** `/work/smartoffice/` | Mengapa solusi ini dipilih dan apa hasilnya? | 1. Konteks, peran Wahyu, hasil produksi, identitas penulis. 2. Proses manual dan batas koneksi. 3. Pendekatan dan alasan memilih MQTT. 4. Sambung ulang, duplikasi, konsekuensi. 5. Hasil dan pelajaran yang terkonfirmasi. | Dapat diteruskan ke CTO. Sediakan kontak langsung, rujukan Cara kerja, dan ringkasan Inggris proyek. Nama klien tetap rahasia. |
| **English summary** `/en/` | Is Wahyu a fit for a remote senior engineering role? | 1. Role and remote interest. 2. Selected work and production outcome. 3. Team responsibilities. 4. Contact and verified CV with language indicated. | Satu URL untuk diteruskan oleh perekrut internasional. Beri tahu bahasa sebelum pembaca mengikuti tautan ke cerita lengkap dalam bahasa Indonesia. |
| **Tulisan** `/blog/` | Apa yang bisa saya baca atau pelajari? | Judul, pertanyaan yang dijawab, jenis tulisan, tanggal. Satu daftar untuk Insights dan AI & Automation Lab, dengan tautan ke RSS. | Aktifkan di navigasi bersama tulisan asli pertama. Pertahankan alamat blog yang sudah dikenal. |
| **Detail tulisan** `/blog/{slug}/` | Bagaimana keputusan dibuat atau percobaan dinilai? | Judul dan penulis, ringkasan, konteks, inti pembahasan, batas penerapan, bacaan atau tindakan berikut. Untuk Lab, sertakan masukan, hasil uji, dan kegagalan yang diamati. | Setiap tulisan bisa ditemukan dan dibagikan sendiri. Satu pola alamat untuk dua jenis tulisan. Contoh slug usulan ialah `/blog/working-with-evolving-business-rules/` dan `/blog/automating-transaction-logging-with-telegram/`. |

**Batas publikasi.** Beranda dan halaman Inggris merangkum fakta proyek yang sama. Pada SmartOffice, sebutkan perubahan manual menjadi otomatis tanpa menyimpulkan persentase penghematan. Untuk Finance Automation, ceritakan hasil penggunaan pribadi alur n8n setelah materi publik disetujui. Klaim integrasi AI untuk klien membutuhkan contoh tersendiri. Phiro HCMS cukup satu ringkasan produk sesuai arahan Wahyu. LumioPOS dan SmartClass tetap di inventaris internal hingga kontribusi, hasil, dan izin jelas.

### Halaman yang bisa disederhanakan

| Kandidat | Keputusan dan alasan | Kapan perlu ditinjau ulang |
| --- | --- | --- |
| Tentang, pengalaman, keahlian | Gabungkan dengan pengantar, contoh proyek, dan Cara kerja. Tiga bagian ini menjawab peran, bukti, dan cara bekerja tanpa mengulang kronologi. | Saat ada narasi profesional tersendiri yang sering diminta untuk dibagikan. |
| Leadership dan Engineering Philosophy | Satu bagian Cara kerja. Gunakan contoh pembagian tugas, klarifikasi aturan dengan PO, dan pengujian hasil coding berbantuan AI. | Saat ada keputusan tim yang cukup kaya untuk menjadi tulisan mandiri. |
| Indeks proyek dan daftar studi kasus | Gunakan Proyek pilihan di beranda. Satu studi kasus mendalam dapat diakses langsung. | Ketika pembaca perlu membandingkan beberapa studi kasus lengkap berdasarkan masalah atau domain. |
| Layanan dan halaman per layanan | Satu bagian dengan dua jalur. Jelaskan otomasi proses manual dan integrasi AI ke aplikasi yang ada, termasuk masukan dan hasil awal masing-masing. | Saat keduanya punya bukti, lingkup, atau proses konsultasi yang perlu dibagikan secara terpisah. |
| Kontak, kolaborasi dan penjadwalan | Gunakan kontak langsung dengan konteks percakapan. Akses email dan LinkedIn tersedia di tiap halaman. | Bila volume permintaan atau kebutuhan kualifikasi membenarkan formulir atau penjadwalan tersendiri. |
| Arsip Lab, kategori, dan pencarian | Mulai dengan satu arsip Tulisan yang mengidentifikasi jenis setiap entri. Satu artikel Finance Automation menjadi tujuan bersama dari proyek dan layanan. | Ketika pengguna kesulitan menemukan eksperimen di antara tulisan atau daftar sudah membutuhkan penyaringan. |
| CV, Neovim, pilihan tema | CV adalah berkas pendukung. Letakkan interaksi khusus di luar jalur penting. Usulkan penghentian navigasi paralel Neovim karena duplikasi, metadata keliru, dan tautan rusak. | Tinjau pemakaian dan tautan masuk sebelum memutuskan penghentian URL lama. |
| Enam halaman per audiens | Gunakan label berdasarkan tugas. CTO yang sedang merekrut dan menilai layanan dapat memakai kedua jalur. | Bila kebutuhan suatu kelompok berkembang menjadi alur yang benar-benar berbeda. |

## 4. Hierarki navigasi

| Tingkat | Label dan tujuan | Alasan |
| --- | --- | --- |
| Identitas | Nama Wahyu → `/`. Di ringkasan Inggris, tautan terpisah “Bahasa Indonesia” → `/`. | Setiap pembaca yang masuk dari tautan langsung tahu siapa penulisnya dan cara kembali. |
| Utama saat peluncuran | **Proyek** → `/#work` · **Cara kerja** → `/#how-i-work` · **Layanan** → `/#services` · **Kontak** → `/#contact` | Empat tujuan sesuai tugas, dimulai dengan bukti. Dari halaman mana pun, gunakan alamat lengkap beranda beserta fragmennya. |
| Utama saat siap | Sisipkan **Tulisan** → `/blog/` sebelum Kontak saat arsip memuat tulisan asli. | Pengunjung bisa menemukan Insights dan Lab dari ponsel maupun desktop. |
| Bahasa | **English summary** → `/en/`. Ringkasan Inggris menyediakan **Selected work** → `/en/#work` dan **Contact** → `/en/#contact`. | Label menjelaskan cakupan terjemahan. Pembaca dapat memahami hasil dan menghubungi Wahyu sepenuhnya dalam bahasa Inggris. |
| Kontekstual | “Baca studi kasus SmartOffice”, “Bahas peluang kerja”, “Diskusikan proses Anda”, “Usulkan kolaborasi”. | Tautan menyebut apa yang akan terjadi. Pembaca tidak perlu menebak fungsi “Lihat lainnya”. |
| Pendukung | Email yang dapat disalin, LinkedIn, GitHub, CV berlabel format dan bahasa setelah valid, RSS ketika tulisan tersedia. | Jalur cadangan jika aplikasi email tidak terbuka. GitHub memperlihatkan karya publik. Akses bukti privat tidak menjadi syarat. |

**Perilaku lintas perangkat.** Semua tujuan yang diterbitkan dapat ditemukan dengan sentuhan dan keyboard. Tautan ke bagian membawa pembaca ke judul yang sesuai, termasuk saat dibuka langsung atau melalui tombol kembali. Pengunjung yang melewati penjelasan panjang tetap bisa menuju kontak. Pintasan keyboard dapat melengkapi akses ini.

## 5. Enam perjalanan pengguna

Diagram menunjukkan jalur yang diusulkan dari titik masuk hingga tujuan. Pengunjung dapat berhenti setelah menemukan jawaban. Jalur dari artikel dan Lab aktif setelah materi terbit.

```mermaid
flowchart LR
    R["Recruiter · profil atau CV"] --> H["Beranda / English summary"]
    H --> Q["Peran dan ringkasan hasil"]
    Q --> T["Teruskan kasus atau CV"]
    T --> J["Bahas posisi"]
    Q --> J
    D["CTO · tautan dari HRD"] --> K["Studi kasus SmartOffice"]
    K --> W["Cara kerja tim"]
    W --> J
    B["Pemilik usaha · rekomendasi"] --> O["Layanan otomasi"]
    O --> F["Contoh proses manual"]
    F --> P["Ceritakan proses"]
    C["Calon klien · kebutuhan spesifik"] --> S["Lingkup layanan"]
    S --> A["Input dan kriteria hasil"]
    A --> P
    E["Engineer · tautan teknis"] --> M["Kasus atau tulisan"]
    M --> X["Keputusan dan batas"]
    X --> Y["Baca lanjut atau RSS"]
    X --> Z["Diskusi teknis"]
    U["Calon kolaborator · profil publik"] --> V["Proyek dan cara kerja"]
    V --> N["Usulkan kolaborasi"]
```

### Kebutuhan, keputusan, dan hambatan

| Audiens | Pintu masuk dan kebutuhan | Perjalanan dan titik keputusan | Hasil yang dicari dan jalur cadangan |
| --- | --- | --- | --- |
| **Recruiters** | LinkedIn, lamaran, referensi, atau tautan Inggris. Perlu memastikan senioritas, fokus, dan minat kerja. | Baca pengantar → lihat kontribusi SmartOffice → nilai relevansi. Bila perlu persetujuan teknis, teruskan URL kasus atau CV kepada hiring manager. | Undangan pembicaraan melalui email atau LinkedIn. Bila CV belum valid, gunakan tautan kasus atau ringkasan Inggris. Perekrut yang sudah yakin dapat langsung menghubungi. |
| **CTO dan Engineering Leaders** | Tautan kasus dari HRD atau kolega. Perlu menilai kepemilikan, batas sistem, dan kematangan keputusan. | Baca hasil dan peran → periksa alasan MQTT dan penanganan pesan berulang → baca Cara kerja untuk memahami pembagian tugas dan keputusan bersama PO. | Bahas posisi atau ajak diskusi teknis. Bila mencari bantuan untuk proyek tertentu, lanjut ke Layanan. |
| **Business owners** | Rujukan kenalan atau pencarian terkait pekerjaan berulang. Ingin memahami apakah prosesnya dapat disederhanakan. | Buka Layanan → kenali otomasi proses manual → lihat satu contoh perubahan langkah kerja. Bila disetujui, Finance Automation memperlihatkan perubahan dari input manual ke pengecekan di Telegram. | Jelaskan satu pekerjaan berulang, siapa yang mengerjakannya, dan langkah yang paling menyita waktu. Bila contoh belum tersedia, uraian proses dan hasil penilaian awal cukup untuk memulai percakapan. |
| **Potential consulting clients** | Rujukan langsung ke layanan atau catatan eksperimen. Sudah punya kebutuhan, misalnya membaca input dalam aplikasi yang ada. | Nilai kecocokan layanan → periksa input, hasil yang diharapkan, serta kapan perlu pengecekan manusia → putuskan apakah ruang lingkup uji coba sesuai. | Kirim ringkasan masalah dan kriteria keberhasilan. Bila pendekatan AI masih belum jelas, mulai dari pemetaan proses. |
| **Software engineers** | Pencarian teknis, tautan komunitas, atau URL SmartOffice. Ingin memahami alasan keputusan dan batas penerapan. | Masuk langsung ke kasus atau artikel → baca masalah dan konsekuensi → ikuti tautan dari kasus ke pendalaman duplikasi atau kembali dari tulisan ke kasus. | Mendapat jawaban teknis, membaca lanjutan, mengikuti RSS, atau bertanya lewat email. Bila tulisan belum ada, kasus tetap menjelaskan mekanisme dasar. |
| **Potential collaborators** | GitHub, rekomendasi, atau tulisan. Perlu melihat minat yang sama dan cara Wahyu bekerja dengan orang lain. | Baca Proyek dan Cara kerja → periksa minat yang relevan → kaitkan ide dengan satu contoh. | Kirim gagasan, kontribusi masing-masing, dan langkah awal yang diusulkan lewat email atau LinkedIn. Bila belum punya ide konkret, ikuti tulisan atau lihat profil publik. |

## 6. CTA, alur tindakan, dan konversi

**Prioritas pertama adalah percakapan rekrutmen yang relevan.** Pengunjung dengan kebutuhan lain mendapat ajakan sesuai isi yang baru mereka baca. Bagian Kontak menyebut tiga konteks percakapan, semuanya dapat menggunakan kanal yang sama.

| Niat | CTA dan alur | Informasi yang membantu penerima | Sinyal keberhasilan |
| --- | --- | --- | --- |
| Menilai untuk suatu posisi | **Bahas peluang kerja** → email atau LinkedIn. Pilihan pendukung **Baca studi kasus SmartOffice** dan **Unduh CV (PDF)** jika valid. | Peran, masalah tim, cara bekerja, dan opsi remote. | Pesan relevan atau undangan wawancara yang merujuk profil. |
| Merekrut secara internasional | **Discuss a role** → kontak berbahasa Inggris. **Share this profile** mengacu pada URL permanen `/en/`. | Role, team context, remote arrangement. | Percakapan tentang peran senior atau lead remote. |
| Menilai bantuan operasional | **Ceritakan proses Anda** → email atau LinkedIn. | Proses hari ini, bagian yang menyita waktu, dan perubahan yang diinginkan. | Masalah nyata yang dapat ditindaklanjuti bersama pemilik proses. |
| Membahas integrasi | **Diskusikan kebutuhan integrasi** → email. LinkedIn sebagai alternatif. | Aplikasi yang dipakai, jenis masukan, hasil yang dianggap benar, serta batasan operasional. | Kesepakatan untuk membahas ruang lingkup uji coba. |
| Belajar | **Baca keputusan teknis**, **Baca tulisan terkait**, atau **Ikuti lewat RSS** saat tersedia. | Topik dan batas solusi dijelaskan sebelum tautan lanjutan. | Pembaca dapat menjelaskan keputusan tersebut. Kunjungan lanjutan atau diskusi memberi sinyal tambahan. |
| Berkolaborasi | **Usulkan kolaborasi** → email atau LinkedIn. | Topik, pembagian kontribusi, dan satu langkah pertama. | Usulan yang cukup jelas untuk ditanggapi. |

**Pengukuran.** Periksa dahulu penerimaan event karena audit F25 menemukan gangguan analitik. Gunakan pembukaan kasus, klik CV, dan klik kontak per konteks sebagai sinyal perantara. Catat secara terpisah percakapan yang betul-betul merujuk situs. Satu klik email hanya menunjukkan upaya membuka kanal. Nilai pembelajaran lewat uji pemahaman. Target angka memerlukan baseline yang dapat dipercaya.

## 7. Internal linking

| Asal | Tautan yang diprioritaskan | Alasan dan perilaku bila materi belum tersedia |
| --- | --- | --- |
| Pengantar | Proyek, kontak kerja, English summary, CV valid | Orang yang sudah mengenal Wahyu dapat langsung bertindak. Sembunyikan akses PDF sampai targetnya benar. |
| Proyek pilihan | SmartOffice → `/work/smartoffice/`. Finance Automation → catatan Lab saat tersedia. Phiro cukup ringkasan. | Tiap cerita lengkap punya satu alamat utama. Ringkasan yang berdiri sendiri tidak memerlukan tautan detail kosong. |
| SmartOffice | Cara kerja, kontak, `/en/#work`, kembali ke `/#work` | Pengambil keputusan dapat memeriksa kepemimpinan atau meneruskan hasil. Tambahkan tautan ke tulisan duplikasi setelah terbit. |
| Cara kerja | Studi kasus, tulisan aturan bisnis, kontak kerja | Hubungkan prinsip dengan contoh keputusan. Sebelum artikel siap, gunakan cerita singkat tentang PO di beranda. |
| Layanan | Contoh Finance Automation jika disetujui, catatan Lab yang relevan, kontak konsultasi | Tunjukkan batas antara pengalaman pribadi dan ruang lingkup jasa. Calon klien tetap dapat menghubungi langsung. |
| Tulisan dan Lab | Arsip, profil penulis, satu kasus atau tulisan terkait, kontak sesuai topik | Pembaca yang datang langsung mendapat konteks. Artikel aturan bisnis merujuk Cara kerja, catatan n8n merujuk Layanan, dan tulisan duplikasi merujuk SmartOffice. |
| English summary | Kontak Inggris, tautan kembali ke bahasa Indonesia, kasus lengkap berlabel “Full case study in Indonesian” | Pembaca tahu bahasa tujuan sebelum berpindah. Ringkasan memberi cukup konteks untuk memulai pembicaraan tanpa membaca versi panjang. |

### Keputusan sementara untuk URL lama

Audit mencatat delapan URL HTML publik. Usulan migrasi ini perlu ditinjau sebelum perubahan URL dilakukan.

| Tujuan lama | Usulan dan alasan |
| --- | --- |
| `/` | Pertahankan. Sediakan tujuan lama `#about`, `#projects`, dan `#contact` sebagai padanan pengantar, Proyek, dan Kontak agar tautan yang pernah dibagikan tetap berguna. |
| `/blog/` dan `/rss.xml` | Pertahankan alamat. Jika belum ada tulisan asli ketika situs berganti, gunakan indeks bacaan singkat dengan tautan studi kasus yang tersedia untuk pengunjung lama. Aktifkan menu Tulisan dan promosi RSS saat artikel pertama terbit. Feed hanya memuat entri editorial yang layak diterbitkan. |
| `/blog/first-post/` | Artikel contoh. Periksa referensi masuk, lalu hentikan dengan status 410 jika tidak ada pengganti setara. |
| `/neovim/`, `/neovim/about/`, `/neovim/projects/`, `/neovim/contact/` | Jika penghentian mode disetujui, arahkan permanen ke `/`, `/#about`, `/#work`, dan `/#contact` sesuai maksud lama. |
| `/neovim/help/` | Bantuan khusus mode. Hentikan bersama mode bila tidak ada padanan. |
| `/anmol.pdf` | Target lama menghasilkan 404. Tawarkan CV milik Wahyu yang telah diverifikasi. Periksa referensi lama sebelum mengalihkan ke berkas sah. |

Setiap halaman yang dipertahankan memiliki satu URL HTTPS konsisten, metadata sesuai isinya, dan tautan masuk dari halaman terkait. Sertakan hanya URL halaman aktif dalam sitemap mesin pencari. Periksa rujukan sitemap dari robots, tautan lama, serta variasi garis miring untuk mencegah pengalihan berantai yang ditemukan pada audit.

## 8. Validasi yang diusulkan dan kriteria penerimaan

**Uji struktur sebelum menentukan tampilan.** Gunakan daftar label dan judul konten dalam bentuk teks. Beri peserta satu tugas tanpa menyebut nama menu. Catat pilihan pertama, jalur kembali, istilah yang membingungkan, serta apakah peserta bisa menjelaskan apa yang ditemukan. Ulangi dari beranda dan dari tautan langsung yang relevan. Skenario berikut merupakan rencana uji.

| Peserta | Tugas | Indikasi berhasil |
| --- | --- | --- |
| Recruiter Indonesia dan internasional | Cari satu kontribusi yang bisa diteruskan ke hiring manager, lalu hubungi Wahyu. Ulangi dengan ringkasan Inggris. | Bisa menerangkan peran dan hasil, memilih URL yang tepat, serta menemukan kontak dalam bahasa yang dipakai. |
| CTO atau engineering leader | Tentukan tanggung jawab Wahyu pada sinkronisasi dan cara ia menangani aturan yang belum lengkap. | Menemukan kasus dan contoh kerja dengan PO, serta membedakan hasil produksi dari alasan desain. |
| Pemilik usaha | Anda memasukkan data yang sama berulang kali. Cari bantuan dan jelaskan bagaimana memulai. | Menemukan otomasi dan tahu proses apa yang perlu diceritakan tanpa harus memilih teknologi. |
| Calon klien | Nilai apakah Wahyu dapat membantu mengolah masukan dalam aplikasi yang ada. | Dapat menyebut lingkup awal integrasi, cara memeriksa hasil, dan kanal konsultasi. |
| Engineer | Cari cara sistem menyikapi pembaruan yang masuk dua kali. | Menemukan jawaban dalam kasus walau belum ada artikel lanjutan. |
| Calon kolaborator | Ajukan ide kerja bersama berdasarkan salah satu proyek. | Menemukan konteks kerja dan kontak, serta dapat menjelaskan bentuk kontribusi yang hendak diusulkan. |

**Kriteria penerimaan dokumen**

- [x] Enam audiens dipetakan dari titik masuk, kebutuhan, keputusan, hingga hasil atau jalan alternatif.
- [x] Sitemap, perjalanan pengguna, hierarki navigasi, prioritas konten, CTA, jalur konversi, dan tautan internal terdokumentasi.
- [x] Alternatif struktur dibandingkan dengan kriteria yang sama. Setiap halaman punya alasan, tujuan, dan status kesiapan.
- [x] Jalur utama bisa ditelusuri meskipun CV, tulisan, Lab, atau proyek pendukung belum siap. Batas publikasi dan pilihan bahasa mengikuti strategi yang disetujui.
- [x] Wahyu menyetujui struktur, prioritas navigasi, dan arah penyederhanaan sebelum tahap berikutnya.
