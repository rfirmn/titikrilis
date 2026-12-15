# Arahan web TitikRilis

Mengikat semua agen. Disetujui pengguna 15 Desember 2026. Perubahan arah hanya lewat lead.

## 1. Tujuan

Landing page TitikRilis sebagai web sungguhan, setia pada desain yang sudah final.

Selesai jika: tampilan desktop dan ponsel sudah dibandingkan dengan desain, dan seluruh daftar centang di `design/SPESIFIKASI_GERAK.md` bagian 0 sudah dikerjakan serta diuji di browser.

## 2. Acuan (hanya dibaca, jangan pernah diubah)

Akar proyek: `/Users/rio/Documents/RIO/Pemrograman/my_product/titikrilis`

| Acuan | Isi |
| --- | --- |
| `design/titikrilis-landing.figcraft` | Desain final. MCP `figcraft-app`, selalu `document: 13`. Desktop 424, ponsel 438 |
| `design/COPY.md` | Teks final, pakai apa adanya. Baca "Cara pakai" di awalnya |
| `design/SPESIFIKASI_GERAK.md` | Motion. Mulai dari bagian 0 |
| `design/KONTRAK_KOMPONEN.md` | Id frame per bagian, variabel, gaya, komponen. Bagian 1-6 saja yang perlu |
| `logo/final/` | Logo SVG |
| `web/konten/` | Ditulis lead: teks SEO, Kebijakan privasi, Ketentuan layanan. Selesai sebelum tahap 3 |

- FigCraft: hanya alat baca (`screenshot`, `get_node`, `design_context`, `export`, `compare_design`). Dilarang memakai perintah yang mengubah, menyimpan, memilih, undo, atau membuka presentasi. Dokumen lain yang terbuka milik project lain, jangan disentuh. Panggil per bagian, bukan seluruh frame; hasil yang besar disimpan ke file lalu disaring.
- Salinan `document.json` desain untuk disaring dengan skrip: `/private/tmp/claude-501/-Users-rio-Documents-RIO-Pemrograman-my-product-titikrilis/91d126e0-0fb8-4b8b-84b7-b8a14954f82e/scratchpad/fc/document.json`. Instance di sana menunjuk `source`, jadi nilai akhirnya lebih mudah dibaca lewat `get_node`.
- Checksum desain (shasum): `d533e47c12e6c48dd476cc95e9c679e7d44cf908`. Harus sama di akhir.

## 3. Keputusan

- Ikuti layout, warna, font, dan jarak desain. Jangan mendesain ulang atau mengubah teks. Bila desain dan dokumen berbeda atau ada yang tidak terjawab, laporkan ke lead, jangan menebak. Lead sudah memeriksa: semua teks tampil di desain cocok dengan COPY.md.
- **Stack:** Astro statis + TypeScript di `web/`, pnpm, CSS biasa dengan custom property. Tanpa framework UI, tanpa Tailwind, tanpa library animasi. Motion memakai CSS, Web Animations API, dan `offset-path`.
- **Font:** Plus Jakarta Sans variable disimpan sendiri (paket `@fontsource-variable/plus-jakarta-sans`, OFL). Kode: `Menlo`, lalu DejaVu Sans Mono yang disimpan sendiri dan hanya terunduh bila Menlo tidak ada (`@font-face` dengan `src: local("Menlo"), url(...)`).
- **Lebar:** di bawah 768 px memakai susunan ponsel. 768-1439 px susunan desktop yang menyesuaikan, tanpa gulir mendatar. Di atas 1440 px isi tetap 1200 px di tengah, sedangkan bingkai hero, panggung, penutup, dan footer tetap proporsional.
- **CTA utama** di seluruh halaman menuju kolom alamat di bagian 12 dan memindahkan fokus ke kolomnya.
- **Formulir** hanya memvalidasi. Tidak ada pengiriman, penyimpanan, atau permintaan jaringan. Galat kosong dan format memakai teks COPY.md. Bila format benar, tampilkan di tempat pesan galat, tanpa gaya galat: "Pengiriman belum dibuka. Alamat ini tidak dikirim atau disimpan." Terima alamat dengan atau tanpa https://, asalkan domainnya lengkap.
- **"Tanyakan ketersediaan"** adalah tautan `mailto:firmanrio59@gmail.com` dengan subjek nama paketnya.
- **Kebijakan privasi** dan **Ketentuan layanan**: dua halaman, `/kebijakan-privasi/` dan `/ketentuan-layanan/`, dari `web/konten/`. Gaya sama, sederhana, memakai token, navigasi, dan footer yang sama. Tautan jangkar navigasi dari halaman ini harus kembali ke landing.
- **Domain belum ada.** Satu pengaturan `SITE_URL`. Bila kosong, URL kanonis, `og:url`, `og:image`, dan sitemap tidak dipasang. Jangan mengarang domain.
- **SEO secukupnya:** `lang="id"`, title, description, satu H1, urutan heading benar, HTML semantik, Open Graph dasar, favicon dari logo, robots.txt. Tidak ada pengetesan performa atau SEO.
- **Navigasi desktop** tetap di atas. Terbuka saat kursor masuk badan takik (bukan seluruh pita), saat diklik, atau saat fokus papan tik masuk. Esc menutup. Tutup 120 ms setelah kursor keluar.
- **Aksesibilitas:** semua kontrol memakai elemen asli (a, button, input radio) dan bisa dipakai lewat papan tik dengan fokus terlihat (varian Fokus di desain). Menu yang tertutup tidak bisa difokus. Tanggapan asesmen dan pesan formulir diumumkan lewat live region. Panggung memakai teks alternatif dari COPY.md; perubahan langkah otomatis tidak diumumkan terus-menerus.
- **Tanpa JavaScript**, seluruh isi tetap terlihat. Gaya "sembunyi dulu" hanya aktif bila skrip sudah berjalan.
- `prefers-reduced-motion` dihormati, termasuk saat berubah ketika halaman terbuka.

## 4. Orkestrasi

Orkestrator membagi tugas dan menggabungkan, tidak membangun bagian halaman sendiri.

| Tahap | Tugas | Model, effort |
| --- | --- | --- |
| 1 | **Fondasi:** kerangka Astro, token, font, ikon, komponen bersama (Tombol, Label Bagian, Label Status, Takik, kartu), `index.astro` yang sudah mengimpor satu file kosong per bagian | claude-sonnet-5-5, medium |
| 2a | Navigasi, 01 Hero, 02 Masalah, 03 Cara kerja (keadaan akhir, tanpa motion) | claude-sonnet-5-5, medium |
| 2b | 05 Yang diperiksa, 06 Asesmen (interaksi jawaban berfungsi), 07 Contoh rapor | claude-sonnet-5-5, medium |
| 2c | 08 sampai 13, formulir, dua halaman ketentuan | claude-sonnet-5-5, low |
| 2d | 04 Panggung: enam keadaan diam, desktop dan ponsel, rel bisa diklik | claude-opus-5-5, medium |
| 3a | Motion panggung, desktop dan ponsel (lanjutan 2d) | claude-opus-5-5, medium |
| 3b | Motion lain: hero, navigasi, gulir, asesmen, FAQ, sorot, kemunculan bagian | claude-sonnet-5-5, medium |
| 4 | **Uji akhir** di browser, desktop 1440 dan ponsel 390 | claude-sonnet-5-5, high |
| 5 | Perbaikan temuan, lalu uji ulang hanya yang gagal | sesuai besar temuannya |

- Tahap 2a-2d paralel, 3a-3b paralel. Tahap 3 baru mulai setelah halaman tanpa motion lengkap.
- Model dan effort tidak boleh dinaikkan tanpa alasan. Turunkan bila tugasnya ternyata kecil.
- Agen pembangun tidak menguji secara rinci: cukup build lolos dan melihat sekali bahwa bagiannya tampil. Pengujian ada di tahap 4.
- Semua agen berbagi folder yang sama. Tiap agen hanya mengubah file miliknya. Token dan komponen bersama hanya diubah oleh fondasi atau orkestrator. Jangan menjalankan `astro build` ke `dist` yang sama secara bersamaan; pakai `--outDir` sendiri di luar `web/`.
- Git diinisialisasi di `web/` saja. Hanya orkestrator yang commit, per tahap. Jangan push.
- Berkas sementara, tangkapan layar, dan alat uji (Playwright; Chromium sudah ada di `~/Library/Caches/ms-playwright`) ditaruh di luar `web/`.

## 5. Uji akhir

Yang menguji tidak ikut membangun. Keluaran: `web/LAPORAN_UJI.md`, berisi tiap butir dengan hasil dan cara memeriksanya. Yang tidak sempat atau tidak bisa diuji ditulis apa adanya.

1. Tiap bagian desktop dan ponsel dibandingkan dengan frame desain (`compare_design` per bagian dan dilihat langsung).
2. Semua butir daftar centang `SPESIFIKASI_GERAK.md` bagian 0, termasuk satu putaran penuh panggung 1 sampai 6 lalu kembali ke 1, di desktop **dan** ponsel.
3. Kartu Agen validasi dari Langkah 1 ke 2 tidak melompat (ukur posisinya).
4. Semua kontrol lewat papan tik, gerak dikurangi (sejak awal dan saat diubah), JavaScript mati.
5. Lebar 768, 1024, dan 1920: tidak ada yang terpotong, tumpang tindih, atau bergulir mendatar.
6. Checksum desain tidak berubah.

Daftar centang asli di folder `design/` tidak diubah; hasilnya dicatat di laporan.
