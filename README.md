<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo-gelap.svg">
  <img src="docs/logo.svg" alt="TitikRilis" height="56">
</picture>

<br><br>

**Biar kami yang menemukan celahnya, bukan user Anda.**

Situs landing TitikRilis: platform audit keamanan dan aturan usaha untuk aplikasi web.

<br>

![Astro](https://img.shields.io/badge/Astro-7.5-17171B?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-17171B?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A5%2022.23-17171B?logo=nodedotjs&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-10.33-17171B?logo=pnpm&logoColor=white)
![Status](https://img.shields.io/badge/status-pilot-FF4B33)

</div>

---

## Tentang proyek

TitikRilis mengaudit aplikasi web buatan AI. Agen AI dan sistem validasi memeriksa celah keamanan, pemilik aplikasi mengonfirmasi aturan usahanya lewat asesmen singkat, lalu hasilnya terbit sebagai satu rapor berisi bukti yang bisa diulang.

Repositori ini memuat **situs landing** produk tersebut. Platform audit belum dibangun; yang ada di sini adalah halaman yang menjelaskan layanannya, paket, harga pilot, dan formulir minat. Formulir hanya memvalidasi alamat di peramban, tidak mengirim atau menyimpan apa pun (lihat [Perilaku formulir](#perilaku-formulir)).

### Isi halaman

Landing terdiri dari 13 bagian berurutan:

| # | Bagian | # | Bagian |
| --- | --- | --- | --- |
| 01 | Hero | 08 | Untuk siapa |
| 02 | Masalah | 09 | Harga |
| 03 | Cara kerja | 10 | Perbandingan |
| 04 | Orkestrasi (panggung animasi enam langkah) | 11 | Tanya jawab |
| 05 | Yang diperiksa | 12 | Penutup dan formulir alamat |
| 06 | Asesmen interaktif | 13 | Footer |
| 07 | Contoh rapor | | |

Ditambah dua halaman pendukung: `/kebijakan-privasi/` dan `/ketentuan-layanan/`.

## Prinsip teknis

- **Statis penuh.** Astro menghasilkan HTML biasa; tidak ada server, basis data, atau permintaan jaringan saat dijalankan.
- **Tanpa framework UI, Tailwind, atau library animasi.** CSS biasa dengan custom property, skrip TypeScript kecil per perilaku. Gerak memakai CSS, Web Animations API, dan `offset-path`.
- **Tetap terbaca tanpa JavaScript.** Gaya "sembunyi dulu" hanya aktif setelah skrip berjalan.
- **Aksesibel dari awal.** Kontrol memakai elemen asli, fokus papan tik selalu terlihat, hasil asesmen dan pesan formulir diumumkan lewat live region, dan `prefers-reduced-motion` dihormati, termasuk saat pengaturannya berubah ketika halaman sedang terbuka.
- **Font disimpan sendiri.** Plus Jakarta Sans (variable) dan DejaVu Mono sebagai cadangan Menlo; tidak ada permintaan ke layanan font pihak ketiga, tidak ada cookie.
- **Responsif.** Di bawah 768 px memakai susunan ponsel; 768 sampai 1439 px menyesuaikan tanpa gulir mendatar; di atas 1440 px isi tetap 1200 px di tengah.

## Memulai

### Prasyarat

- Node.js `>= 22.23.4`
- pnpm `10.33.0` (versi dikunci lewat `packageManager`; aktifkan dengan `corepack enable`)

### Menjalankan secara lokal

```bash
git clone https://github.com/rfirmn/titikrilis.git
cd titikrilis
pnpm install
pnpm dev
```

Server pengembangan berjalan di `http://localhost:4321`.

### Perintah

| Perintah | Fungsi |
| --- | --- |
| `pnpm dev` | Server pengembangan dengan hot reload |
| `pnpm build` | Membangun situs statis ke `dist/` |
| `pnpm preview` | Menyajikan hasil build untuk dicoba |
| `pnpm check` | Pemeriksaan tipe dan galat Astro (`astro check`) |

## Konfigurasi

Hanya ada satu pengaturan, `SITE_URL`, lewat variabel lingkungan atau berkas `.env` (contoh di [`.env.example`](.env.example)).

```bash
cp .env.example .env
# lalu isi, tanpa garis miring di akhir:
# SITE_URL=https://contoh.id
```

| `SITE_URL` | Efek |
| --- | --- |
| Kosong (bawaan) | URL kanonis, `og:url`, `og:image`, dan sitemap **tidak** dipasang |
| Terisi | Semuanya dipasang, dan `robots.txt` memuat tautan Sitemap |

Domain produksi belum ditetapkan, jadi nilai ini sengaja dibiarkan kosong. Jangan mengisi domain sementara.

## Struktur proyek

```text
web/
├── src/
│   ├── pages/          # index, kebijakan-privasi, ketentuan-layanan, robots.txt
│   ├── layouts/        # Dasar.astro: kerangka halaman, navigasi, footer
│   ├── sections/       # satu berkas per bagian landing (Hero, Masalah, ...)
│   ├── components/     # komponen bersama; panggung/ dan periksa/ untuk bagian kompleks
│   ├── scripts/        # perilaku: navigasi, panggung, asesmen, formulir, CTA, gulir
│   ├── styles/         # token, reset, teks, global, bagian
│   └── seo-konten.ts   # pemuat title dan deskripsi halaman ketentuan dari konten/seo.md
├── konten/             # teks SEO, kebijakan privasi, ketentuan layanan (Markdown)
├── public/             # favicon, font, latar antariksa
├── docs/               # aset untuk README ini
├── ARAHAN_WEB.md       # keputusan dan batasan proyek
├── KOMPONEN.md         # token, kelas teks, komponen, id jangkar
└── LAPORAN_UJI.md      # hasil uji sebelum rilis
```

Rincian token warna, kelas tipografi, props komponen, dan daftar id jangkar ada di [`KOMPONEN.md`](KOMPONEN.md).

## Perilaku formulir

Kolom alamat di bagian penutup hanya **memvalidasi**: kosong, format salah, atau benar (dengan atau tanpa `https://`, selama domainnya lengkap). Tidak ada pengiriman, penyimpanan, maupun permintaan jaringan. Saat format benar, halaman menampilkan "Pengiriman belum dibuka. Alamat ini tidak dikirim atau disimpan." Kolom ini sengaja tanpa atribut `name`, supaya alamat tidak ikut terkirim lewat URL ketika JavaScript mati.

Semua tombol ajakan (CTA) di halaman mengarah ke kolom ini dan memindahkan fokus ke sana.

## Penyuntingan konten

| Yang diubah | Lokasi |
| --- | --- |
| `<title>`, deskripsi, dan Open Graph landing | props `<Dasar>` di `src/pages/index.astro` (rujukan: `konten/seo.md`) |
| `<title>` dan deskripsi halaman ketentuan | `konten/seo.md` |
| Kebijakan privasi | `konten/kebijakan-privasi.md` |
| Ketentuan layanan | `konten/ketentuan-layanan.md` |
| Teks tiap bagian landing | `src/sections/<Bagian>.astro` |

Teks landing mengikuti dokumen `COPY.md` yang berada di folder `design/` di luar repositori ini.

## Pengujian

Situs diuji di Chromium, WebKit, dan Firefox (lewat Playwright) pada lebar 390 dan 1440 px, ditambah pemeriksaan lebar 768, 1024, dan 1920 px, navigasi papan tik, gerak dikurangi, dan JavaScript mati. Hasil lengkap, termasuk yang belum teruji (Safari asli, perangkat sentuh, pembaca layar), ada di [`LAPORAN_UJI.md`](LAPORAN_UJI.md).

## Penerapan

Keluaran `pnpm build` adalah folder `dist/` berisi berkas statis, jadi dapat disajikan oleh hosting statis apa pun (Cloudflare Pages, Netlify, Vercel, GitHub Pages, atau server web biasa). Isi `SITE_URL` sebelum build produksi agar tag kanonis dan sitemap ikut terbentuk. Tautan memakai garis miring di akhir (`trailingSlash: "always"`), jadi pastikan hosting menyajikan `/halaman/` dari `halaman/index.html`.

## Identitas visual

| | |
| --- | --- |
| Logo | Konsep "Singkap": kotak membulat dengan bentuk koral di kanan bawah |
| Hitam | `#17171B` |
| Koral | `#FF4B33` |
| Krem | `#F7F4EE` |
| Huruf | Plus Jakarta Sans |

## Lisensi

Hak cipta dilindungi. Kode, teks, dan logo di repositori ini milik TitikRilis dan belum dilisensikan untuk dipakai ulang. Font Plus Jakarta Sans dan DejaVu Mono memakai lisensi SIL OFL 1.1.
