# ADR-002 · Engine Hero Kontur Berbasis Canvas 2D Perspective Projection + Native CSS

- **Status:** Usulan (menunggu persetujuan Step 8)
- **Tanggal:** 29 Desember 2026
- **Terkait:** [05.1 · The Living Architecture](../05.1-living-architecture.md), [PoC Hero Kontur](../../design/poc/hero-kontur/index.html)

## Konteks

Pada Step 5.1 dan Step 7, Wahyu memilih **The Living Architecture — Kontur** (bukan mesh 3D berat seperti Pita/Bilah): dua lapisan kurva parametrik 3D (belakang kepala dan depan bahu, 24–32 garis Catmull-Rom dengan proyeksi perspektif dan aksen jingga) yang bertransformasi sekali selama 12,7 detik (**Kontur → Lipatan → Selaras / W**), dengan potret monokrom Wahyu berada di antara kedua lapisan.

## Alternatif yang Dievaluasi

| Alternatif | Perkiraan Ukuran (gzip) | Evaluasi untuk Kontur |
| --- | ---: | --- |
| **Vanilla Canvas 2D (proyeksi 3D matematis)** | **~3–5 KB** | **Paling pas.** Garis tipis 1,65 px halus (*native antialiased*), layering belakang–potret–depan langsung dalam satu pass, startup instan, dukungan browser 100%, tidak ada risiko *WebGL context lost*. |
| **OGL / Raw WebGL** | ~12–15 KB | Cocok jika butuh shader GPU/ribuan partikel, tetapi over-engineered untuk 32 kurva; garis tipis butuh MSAA/instanced quads dan multi-pass compositing untuk menyisipkan potret. |
| **Three.js** | ~150+ KB | Berlebihan 30–50× dari kebutuhan aktual. Menghabiskan seluruh budget JS halaman hanya untuk 32 kurva. |
| **React Three Fiber (R3F)** | ~200+ KB (+React) | Memaksa runtime React di situs statis. Bertentangan langsung dengan prinsip performa dan kesederhanaan. |
| **WebGPU** | 0 KB API | Dukungan lintas perangkat/browser (Safari lama, Firefox, Android kelas menengah) belum merata. Tidak layak sebagai fondasi situs personal publik. |
| **GSAP** | ~25–35 KB | Tidak diperlukan: transisi UI cukup Native CSS (`120 ms` / `200 ms`), sedangkan timeline 12,7 detik Kontur hanya ~40 baris `requestAnimationFrame` + smoothstep. |

## Keputusan

1. Gunakan **Canvas 2D dengan proyeksi perspektif 3D matematis** tanpa library 3D eksternal untuk hero Kontur.
2. Gunakan **Native CSS transitions** untuk seluruh interaksi UI (hover, focus, reveal).
3. Terapkan **progressive enhancement**: HTML merender `<picture>` statis potret Wahyu terlebih dahulu (`CLS = 0`). Canvas hanya aktif setelah gambar selesai di-decode, DPR dibatasi `<= 2`, jumlah kurva adaptif (`24` di mobile, `32` di desktop), auto-pause via `IntersectionObserver` dan `visibilitychange`, serta *watchdog* yang otomatis berhenti ke pose statis jika frame time melebihi `28 ms` selama 20 frame berturut-turut.

## Konsekuensi & Trade-off

- **Positif:** Ukuran PoC unminified `4,93 KB` gzip (~3 KB setelah minify), `avgFrameMs ~8,3–8,5 ms` bahkan pada software rendering CPU-only (`--disable-gpu`) di DPR 2, zero dependency maintenance.
- **Negatif / Batas:** Jika arah visual di masa depan berubah drastis menjadi adegan 3D penuh dengan pencahayaan PBR atau model GLTF, barulah WebGL/OGL/Three.js (dimuat lazy) perlu dipertimbangkan kembali.
