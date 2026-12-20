# Komponen dan fondasi web TitikRilis

Ringkas. Acuan mengikat: `ARAHAN_WEB.md`. Nilai desain: `design/KONTRAK_KOMPONEN.md` bagian 1-6.

## Siapa memiliki apa

| Milik | File | Aturan |
| --- | --- | --- |
| Fondasi/orkestrator | `src/styles/*`, `src/components/*`, `src/layouts/Dasar.astro`, `src/pages/index.astro` (urutan impor), `src/scripts/gerak.ts`, `src/scripts/cta.ts`, `astro.config.mjs`, `package.json` | Agen bagian **tidak** mengubahnya. Butuh perubahan: lapor ke orkestrator. |
| Agen bagian | satu `src/sections/<Bagian>.astro` (+ komponen/skrip/gaya yang agen itu buat sendiri, beri awalan nama bagiannya, mis. `src/components/panggung/*`, `src/scripts/panggung.ts`) | Gaya khusus bagian ditaruh di `<style>` file bagian itu. Jangan menaruh aturan global baru. |
| Lead | `web/konten/*`, `design/*`, `logo/*`, `ARAHAN_WEB.md` | Hanya dibaca. |

Halaman ketentuan (`src/pages/kebijakan-privasi.astro`, `ketentuan-layanan.astro`) memakai `Dasar.astro` (Navigasi dan Footer ikut otomatis).

## Build dan cek

```
pnpm install
pnpm check                                   # astro check
pnpm exec astro build --outDir /tmp/<nama-unik>   # JANGAN ke dist bersama; outDir di luar web/
```

Tiap agen memakai `--outDir` sendiri di luar `web/` supaya tidak bentrok. Pratinjau: `pnpm dev`. Tangkapan layar dan alat uji ditaruh di luar `web/`.

`SITE_URL` (env atau `.env`, lihat `.env.example`): kosong = tanpa canonical, `og:url`, `og:image`, sitemap. Terisi = semuanya dipasang, `robots.txt` memuat Sitemap.

## Id jangkar (stabil, `scroll-margin-top` 72 px desktop / 60 px ponsel)

| Bagian | Berkas | Id | Elemen |
| --- | --- | --- | --- |
| Navigasi | `Navigasi.astro` | `navigasi` | `<header>` |
| 01 Hero | `Hero.astro` | `hero` | `<section>` |
| 02 Masalah | `Masalah.astro` | `masalah` | |
| 03 Cara kerja | `CaraKerja.astro` | `cara-kerja` | tautan navigasi "Cara kerja" |
| 04 Orkestrasi | `Orkestrasi.astro` | `orkestrasi` | |
| 05 Yang diperiksa | `YangDiperiksa.astro` | `yang-diperiksa` | tautan navigasi |
| 06 Asesmen | `Asesmen.astro` | `asesmen` | |
| 07 Contoh rapor | `ContohRapor.astro` | `contoh-rapor` | latar krem; tautan navigasi |
| 08 Untuk siapa | `UntukSiapa.astro` | `untuk-siapa` | |
| 09 Harga | `Harga.astro` | `harga` | tautan navigasi |
| 10 Perbandingan | `Perbandingan.astro` | `perbandingan` | |
| 11 Tanya jawab | `TanyaJawab.astro` | `tanya-jawab` | tautan navigasi |
| 12 Penutup | `Penutup.astro` | `penutup` | memuat kolom `id="alamat-aplikasi"` |
| 13 Footer | `Footer.astro` | `footer` | `<footer>` |

- Tautan jangkar ditulis `/#id` (absolut) agar dari halaman ketentuan kembali ke landing.
- CTA utama: `<Tombol cta>` (atau `<a data-cta href="/#alamat-aplikasi">`). `src/scripts/cta.ts` (dimuat `Dasar`) menggulir ke `#alamat-aplikasi` dan memfokus kolomnya (elemen itu bila `input`, kalau bukan input pertama di dalamnya). Bagian 12 cukup menaruh id itu pada `<input>` (atau pembungkusnya).
- `main` punya id `utama`. Teks lewati-ke-isi belum ada di `COPY.md`, jadi belum dipasang.
- `Navigasi` dan `Footer` dipasang oleh `Dasar.astro`, bukan oleh `index.astro`.

## Token (`src/styles/token.css`)

Warna: `--latar --tinta --permukaan --garis --krem --abu --koral --koral-sorot --permukaan-sorot --titik --krem-redup --garis-terang --abu-di-krem --titik-terang`.
Sudut: `--radius-kecil 12`, `--radius-kartu 28`, `--radius-bingkai 32`, `--radius-pil 999`.
Jarak: `--jarak-1..6` = 8/16/24/32/40/48, `--jarak-8` = 64.
Cahaya (latar): `--cahaya-kartu --cahaya-bingkai --cahaya-garis --cahaya-pudar-bawah`.
Tata letak: `--lebar-isi` 1200, `--bagian-pad-y` 140/80, `--bagian-pad-x` (120 pada 1440, menyesuaikan 768-1439, 20 di ponsel), `--bagian-gap` 64/40, `--jangkar-offset` 72/60, `--nav-tinggi` 72/60.
Gerak: `--ease-singkap` = `cubic-bezier(.22,1,.36,1)`. Fokus: `--fokus` (krem; tinta di dalam `.latar-krem`/`.bagian--krem`).
Batas ponsel/desktop: **768 px** (`max-width: 767.98px` = ponsel). Font: `--font-teks`, `--font-kode`.

## Kelas teks (`src/styles/teks.css`)

| Kelas | Gaya | Desktop / ponsel |
| --- | --- | --- |
| `t-h1` | S:1 / S:4 | 72/74 (menyusut cair ke 48 pada 768) / 42/45 |
| `t-h2` | S:2 / S:5 | 48/54 (cair ke 36) / 32/37 |
| `t-h3` | S:3 / S:24 | 24/31 / 22/29 |
| `t-kalimat-besar` | S:21 / S:22 | 56/60 (cair ke 40) / 34/40 |
| `t-judul-kartu` | S:6 | 20/27 |
| `t-isi-besar` `t-isi` `t-isi-tebal` | S:7 S:8 S:9 | 18/28, 16/25, 16/25 tebal |
| `t-kecil` `t-kecil-tebal` | S:10 S:11 | 14/21 |
| `t-mikro` `t-mikro-tebal` | S:12 S:13 | 12/17 (medium / semibold) |
| `t-tombol` | S:14 | 15/20 |
| `t-kode` `t-kode-kecil` `t-kode-kolom` | S:15 S:16 S:26 | 13/21, 12/19, 15/24 (Menlo) |
| `t-harga` | S:23 | 40/46 |
| `t-judul-lajur` | S:25 | 36/42 |

Warna teks: `w-krem w-abu w-tinta w-abu-krem w-koral`. Paragraf dua warna (`**tebal**` krem + sisanya abu): kelas `isi-abu` dengan `<strong>`; di dalam `.latar-krem` otomatis tinta/abu-di-krem.

## Pembungkus bagian dan utilitas (`src/styles/bagian.css`)

- `.bagian` pada `<section>`: latar penuh lebar, padding-y 140/80, gap 64/40, isi maks 1200 di tengah (di atas 1440 px padding-x bertambah otomatis, di bawahnya 120→24 cair). `.bagian--krem` (krem, tinta, sudut 32), `.bagian--bebas` (padding dan gap 0; hero, penutup, footer mengatur sendiri). `.isi` = kolom 1200 di tengah untuk anak yang butuh batas sendiri (mis. bingkai proporsional).
- `.kolom-3`: grid 3 kolom gap 20, satu kolom gap 16 di ponsel. `.rata-tengah`.
- `.sr-saja` (hanya pembaca layar), `.sr-saja-fokus` (muncul saat fokus, untuk tautan lewati).
- Fokus terlihat global: cincin 2 px `--fokus`. Gaya "sembunyi dulu" hanya di bawah `html.js` (kelas dipasang skrip inline di `<head>`).

## Komponen (`src/components`, impor relatif)

| Komponen | Props | Catatan |
| --- | --- | --- |
| `Logo` | `jenis` `"lengkap"`\|`"ikon"`, `latar` `"gelap"`\|`"terang"`, `tinggi` (28), `class` | SVG dari `logo/final`. Lengkap 119x28, ikon 28x28 |
| `Ikon` | `nama` (31 nama persis desain: "Cabang", "Web", "Perisai", "Perisai Centang", "Kunci", "Kode", "Paket", "Orang", "Tim", "Pertanyaan", "Centang", "Silang", "Panah Kanan", "Panah Serong", "Panah Bawah", "Tambah", "Kurang", "Jeda", "Putar", "Ulang", "Rapor", "Pemindai", "Aturan", "Basis Data", "Gembok", "Uang", "Pengembalian", "Menu", "Toko", "Agensi", "Peringatan"), `ukuran` (20), `label`, `class` | Garis `currentColor` 1,5 px. Tanpa `label` = `aria-hidden` |
| `Tombol` | `jenis` `utama`\|`kedua`\|`teks`\|`kedua-krem`\|`teks-krem`, `href`, `cta`, `ikon`, `penuh`, `type`, atribut lain diteruskan | `href`/`cta` → `<a>`, selain itu `<button>`. Sorot = hover; fokus = cincin 2 px di luar (krem, tinta di jenis krem). Tinggi 48. `penuh` = lebar 100% |
| `LabelBagian` | `latar` `gelap`\|`krem`; slot = teks | Pil 32 px dengan tanda Singkap |
| `LabelStatus` | `status` `dugaan`\|`terbukti`\|`perlu-diverifikasi`\|`diperbaiki`\|`menunggu`, `latar` `gelap`\|`krem`; slot opsional (bawaan: teks status) | Tinggi 26. Varian krem hanya di atas bidang krem |
| `KepalaBagian` | `label`, `rata` `kiri`\|`tengah`\|`sebaris`, `latar`, `tingkat` 2\|3, `idJudul`, `isiBesar`; slot bawaan = judul (H2), slot `isi` = pengantar | `kiri`: judul ≤720, pengantar ≤560. `tengah`: judul ≤800. `sebaris`: judul kiri, pengantar 387 kanan-bawah (bagian 05) |
| `TakikLabel` | `latar` `latar`\|`tinta`\|`krem`; slot = teks | `position:absolute` di pojok kiri atas induk `position:relative`. Lebar mengikuti teks |
| `TakikTepi` | `arah` `atas`\|`bawah`; slot = isi badan (flex, gap 24, tengah) | Tinggi 48, `width: fit-content`; beri lebar badan lewat isi/`width` pada pembungkus. Warna `--takik` (bawaan `--latar`). Penempatan (absolute/tengah) di pemakai |
| `KartuTakik` | `label`, `latar`; slot = isi (padding 64/28/28/28, rata bawah) | Tinggi minimum `--kartu-tinggi` (460). Lebar cair |
| `KartuPolos` | `latar` `gelap`\|`permukaan`\|`krem`; slot = isi | Padding 28, sudut 28 |
| `Langit` | `benih` `jauh` `dekat` `meteor` `komet` `satelit` `planet` `bulan` | Latar antariksa CSS murni (hero, penutup); `position:absolute; inset:0` di induk `position:relative`; posisi planet, bulan, dan elips redup lewat variabel `--planet-*`, `--bulan-*`, `--redup-*` |

Bentuk takik memakai path persis dari desain (bahu kanan 21x20, bahu bawah 28x28, bahu tepi 25x24); cair terhadap lebar.

## Skrip bersama

- `src/scripts/gerak.ts`: `SINGKAP`, `SINGKAP_TITIK`, `DURASI`, `gerakDikurangi()`, `pantauGerakDikurangi(pemantau)` (memanggil sekali segera lalu tiap perubahan; mengembalikan fungsi berhenti), `opsiAnimasi(durasi, tambahan)`, tipe `PemantauGerak`.
- `src/scripts/cta.ts`: perilaku CTA utama (lihat di atas).
