# ADR-005 · Manajemen Konten dengan Astro Content Collections & Isolasi AI Lab

- **Status:** Usulan (menunggu persetujuan Step 8)
- **Tanggal:** 29 Desember 2026
- **Terkait:** [03 · Content Strategy](../03-content-strategy.md), [04 · Information Architecture](../04-information-architecture.md)

## Konteks

Konten situs terdiri dari profil/halaman inti (Indonesia & Inggris), studi kasus SmartOffice, dan arsip Tulisan (`/blog/`) yang menyatukan **Insights** dan **AI & Automation Lab**. Sesuai Step 4 dan Step 6B, menu **Tulisan** dan bagian **Tulisan terbaru** hanya boleh tampil otomatis ketika sudah ada minimal satu artikel non-draft yang siap terbit. Selain itu, catatan AI Lab tidak boleh memuat data keuangan pribadi maupun kunci API LLM di frontend.

## Alternatif yang Dievaluasi

1. **Astro Content Collections (Markdown/MDX + validasi skema Zod di repositori Git)** — Dipilih.
2. **Headless CMS (Sanity, Strapi, Contentful)** — Menambah layanan eksternal, autentikasi, webhook rebuild, dan biaya pemeliharaan yang tidak sepadan untuk personal brand satu penulis.
3. **JSON/YAML tunggal seperti `cv.json` lama** — Terlalu kaku untuk artikel panjang, blok kode, diagram, dan studi kasus.

## Keputusan

1. Gunakan **Astro Content Collections** (`src/content/writing/` atau `src/content/blog/`) dengan skema Zod ketat:
   - `title`, `description`, `category: z.enum(['insights', 'lab'])`, `lang: z.enum(['id', 'en']).default('id')`, `draft: z.boolean().default(true)`, `publishedAt: z.coerce.date().optional()`, `updatedAt: z.coerce.date().optional()`.
   - Aturan validasi: artikel dengan `draft: false` **wajib** memiliki `publishedAt` yang nyata (mencegah tanggal terbit palsu).
2. **Draft gating otomatis:** Navigasi **Tulisan**, seksi **Tulisan terbaru** di beranda, dan `/rss.xml` secara otomatis hanya menampilkan entri dengan `draft: false`. Jika jumlahnya `0`, tautan navigasi disembunyikan dan `/blog/` menampilkan pengantar singkat menuju studi kasus.
3. **Batas keamanan AI Lab:** Seluruh eksperimen awal berupa dokumentasi statis dengan data sintetis dan diagram SVG. Jika suatu saat Wahyu menambahkan demo AI interaktif, demo tersebut harus berjalan melalui layanan terpisah (mis. webhook n8n atau API terisolasi dengan rate limit dan secret di sisi server) — tidak pernah menyimpan API key di repositori atau klien situs statis ini.

## Konsekuensi & Trade-off

- **Positif:** Alur penulisan berbasis Git/Markdown yang natural bagi engineer, validasi metadata otomatis saat build, nol ketergantungan pihak ketiga, keamanan terjaga.
- **Negatif:** Menambah atau menyunting tulisan memerlukan commit & rebuild (sekitar 1–2 menit via GitHub Actions), yang sangat wajar untuk ritme publikasi personal.
