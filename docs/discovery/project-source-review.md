# Audit source code untuk portofolio

**Status** · Catatan discovery internal untuk ditinjau bersama Wahyu

Audit ini menelusuri alur yang berpotensi mendukung pencarian kerja remote sebagai Senior Software Engineer. Fitur di bawah ditinjau secara statis dari source. Kontribusi dan batas publikasi yang dikonfirmasi dicatat per proyek. Status produksi, skala pemakaian, dan dampak belum diverifikasi. Isi repo internal dipakai sebagai bahan discovery.

## Finance Automation

**Temuan.** Wahyu menjelaskan bahwa proyek ini berawal dari otomasi n8n untuk mencatat pemasukan dan pengeluaran dengan Telegram. Snapshot `7214c60` berisi layanan TypeScript/Bun. Riwayat perpindahan dari n8n dicatat dalam dokumen migrasi. Router Telegram menangani input teks, foto struk, dan pesan suara. Alur transaksi memakai model untuk mengekstrak data, memvalidasi struktur hasil, dan menyediakan langkah konfirmasi dalam Telegram. Source juga memuat parsing email transaksi, deduplikasi, penyimpanan SQLite, dan adapter Google Sheets opsional.

**Sudut cerita.** Bagaimana otomasi pencatatan dibuat lebih mudah diperiksa ketika input datang dari berbagai sumber. Contoh paling konkret adalah keputusan menaruh validasi dan konfirmasi di antara hasil ekstraksi model dan pencatatan transaksi. Alasan perpindahan dari n8n, pembagian pekerjaan, dan dampaknya masih perlu digali.

Sumber: [Catatan migrasi](https://github.com/wahyukurniaaaa/finance-automation/blob/7214c60d455680a3a6175221cfe1269c8b080d08/docs/plans/migration-v3.md) · [Router Telegram](https://github.com/wahyukurniaaaa/finance-automation/blob/7214c60d455680a3a6175221cfe1269c8b080d08/src/workflows/telegram/router.ts) · [Parsing transaksi Telegram](https://github.com/wahyukurniaaaa/finance-automation/blob/7214c60d455680a3a6175221cfe1269c8b080d08/src/workflows/telegram/transaction.ts) · [Penyimpanan transaksi](https://github.com/wahyukurniaaaa/finance-automation/blob/7214c60d455680a3a6175221cfe1269c8b080d08/src/workflows/shared/dual-write-pipeline.ts)

## LumioPOS Web

**Temuan.** Snapshot `1fa4363` berisi dashboard operasional POS berbasis Next.js dan Supabase. Pengguna memilih outlet, lalu dashboard mengambil transaksi, riwayat stok, dan analitik penjualan sesuai outlet aktif. Halaman ringkasan inventori memakai data contoh untuk tabel mutasi, sedangkan halaman riwayat punya jalur pengambilan data lewat repository. Endpoint checkout yang diperiksa menangani langganan LumioPOS. Repo web juga memuat workflow n8n untuk chatbot WhatsApp.

**Sudut cerita.** Bagaimana satu dashboard menangani operasi beberapa outlet, dengan transaksi atau pelaporan sebagai contoh. Ceritanya akan lebih kuat jika ada keputusan tentang cakupan data tiap outlet, alur kerja operator, atau trade-off integrasi yang bisa Wahyu jelaskan. Alur kasir pada perangkat POS memerlukan pemeriksaan source perangkat tersebut jika ingin dimasukkan ke studi kasus.

Sumber: [Halaman transaksi](https://github.com/wahyukurniaaaa/lumiopos-web/blob/1fa4363d45b5ead47c4b3776a1fb353993137379/app/dashboard/transactions/page.tsx) · [Ringkasan inventori](https://github.com/wahyukurniaaaa/lumiopos-web/blob/1fa4363d45b5ead47c4b3776a1fb353993137379/app/dashboard/inventory/page.tsx) · [Riwayat stok](https://github.com/wahyukurniaaaa/lumiopos-web/blob/1fa4363d45b5ead47c4b3776a1fb353993137379/app/dashboard/inventory/history/page.tsx) · [Laporan penjualan](https://github.com/wahyukurniaaaa/lumiopos-web/blob/1fa4363d45b5ead47c4b3776a1fb353993137379/app/dashboard/reports/sales/page.tsx) · [Workflow chatbot](https://github.com/wahyukurniaaaa/lumiopos-web/blob/1fa4363d45b5ead47c4b3776a1fb353993137379/chatbot-n8n.json)

## SmartOffice

**Temuan.** Checkout lokal memuat aplikasi modular CodeIgniter 4 dengan alur memo untuk penyusunan, persetujuan, dan penandatanganan. Modul eOffice dapat meneruskan perubahan memo ke modul sinkronisasi jika modul tersebut tersedia. Worker Python menggunakan MQTT dengan mekanisme sambung ulang, lalu menerapkan perubahan dalam transaksi database dan menangani event duplikat. Ada juga jalur sinkronisasi lampiran dengan verifikasi checksum.

**Kontribusi dan izin publikasi.** Wahyu mengonfirmasi bahwa ia membangun sinkronisasi antarserver menggunakan MQTT. Kontribusi ini boleh diceritakan di situs. Nama klien harus dirahasiakan.

**Sudut cerita.** Jadikan sinkronisasi antarserver sebagai fokus studi kasus. Alur memo memberi konteks tentang data yang disinkronkan. Source memperlihatkan contoh keputusan teknis yang bisa dibahas, seperti penyambungan ulang dan penanganan event duplikat. Alasan memilih MQTT, batasan operasional, dan hasil yang bisa dibagikan masih terbuka.

**Draf ringkasan portofolio.** Di SmartOffice, saya membangun sinkronisasi antarserver menggunakan MQTT agar perubahan pada memo dapat diteruskan antarinstans aplikasi. Implementasinya menangani sambungan yang terputus dan pengiriman ulang event.

Sumber lokal: [Alur tindakan memo](../../../smartoffice/app/Modules/Eoffice/Services/MemoActionService.php#L119) · [Penghubung eOffice dan Sync](../../../smartoffice/app/Modules/Eoffice/Services/EofficeSyncBridge.php#L95) · [Transport MQTT](../../../smartoffice/integrations/sync-mqtt/src/smartoffice_sync/transport.py#L68) · [Penerapan event](../../../smartoffice/integrations/sync-mqtt/src/smartoffice_sync/apply.py#L128) · [Validasi lampiran](../../../smartoffice/integrations/sync-mqtt/src/smartoffice_sync/files.py#L185)

## Phiro HCMS · `phiro6-multi-company`

Wahyu meminta cakupan cerita tetap pada tingkat produk. Phiro HCMS adalah aplikasi HR untuk beberapa perusahaan dalam satu platform. Source memperlihatkan bahwa data mengikuti konteks perusahaan atau entitas, dengan modul untuk data karyawan, struktur organisasi, pengelolaan waktu kerja, dan penggajian. Lingkup kontribusi pribadi pada tiap modul masih perlu dikonfirmasi sebelum ditulis sebagai klaim portofolio.

**Draf ringkasan portofolio.** Saya pernah mengerjakan Phiro HCMS, platform HR yang membantu beberapa perusahaan mengelola data karyawan, struktur organisasi, waktu kerja, dan penggajian dalam satu sistem.

## SmartClass

**Temuan.** Snapshot `a51dfd3` dari repo SmartClass memuat aplikasi web berbasis CodeIgniter 4 untuk mengelola kegiatan kelas. Source memperlihatkan penjadwalan sesi, pengelolaan peserta, check-in dan laporan kehadiran, materi pembelajaran, survei, serta reservasi ruang.

**Sudut cerita.** Jelaskan operasi kelas dari penjadwalan sampai rekap kehadiran. Ini dapat memperlihatkan pengalaman mengerjakan satu alur operasional yang utuh jika Wahyu mengonfirmasi bagian yang ia tangani. Peran, hasil, dan batas publikasi SmartClass masih terbuka.

**Draf ringkasan proyek.** SmartClass adalah aplikasi pengelolaan kelas yang membantu tim menjadwalkan sesi, mengelola peserta dan materi, serta mencatat kehadiran.

[Penjadwalan kelas](https://git.phiraka.com/pino/smartclass/-/blob/a51dfd34c69f1f8da5aadec4a36d30d0b6500055/app/Controllers/Classes/ScheduleController.php#L175) · [Check-in dan laporan kehadiran](https://git.phiraka.com/pino/smartclass/-/blob/a51dfd34c69f1f8da5aadec4a36d30d0b6500055/app/Controllers/Event/EventController.php) · [Materi pembelajaran](https://git.phiraka.com/pino/smartclass/-/blob/a51dfd34c69f1f8da5aadec4a36d30d0b6500055/app/Controllers/Curriculum/LessonDocumentController.php)

## Rekomendasi untuk discovery

**SmartOffice** menjadi kandidat utama untuk studi kasus desain sistem enterprise karena kontribusinya sudah dikonfirmasi dan dapat dibahas dengan nama klien dirahasiakan. **Finance Automation** bisa menunjukkan integrasi AI melalui tulisan teknis atau studi kasus. **Phiro HCMS** memperlihatkan pengalaman di produk enterprise multi-company melalui ringkasan tingkat produk. **LumioPOS** dan **SmartClass** bisa melengkapi portofolio dengan contoh operasi multi-outlet dan pengelolaan kelas jika peran Wahyu pada alur tersebut terkonfirmasi.

Untuk memperkuat studi kasus SmartOffice, gali alasan pemilihan MQTT, alternatif yang sempat dipertimbangkan, dan hasil yang boleh diceritakan. Nama klien tetap dirahasiakan.
