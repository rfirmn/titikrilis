# Laporan uji web TitikRilis

15 Desember 2026. Atas permintaan pengguna, uji dicukupkan pada "terlihat dan berjalan lancar". Agen uji terpisah dihentikan sebelum memberi hasil; pemeriksaan di bawah dilakukan orkestrator dengan Chromium (headless). Perbandingan per piksel tidak dilakukan.

| Butir | Hasil | Cara memeriksa |
| --- | --- | --- |
| Tampilan 1440 dan 390 | Tampil utuh | Tangkapan halaman penuh dilihat; pembangun membandingkan bagiannya dengan frame desain |
| Lebar 768, 1024, 1920 | Tidak bergulir mendatar | `scrollWidth` sama dengan lebar layar; tangkapan 768 dilihat |
| Panggung 1 sampai 6 lalu ke 1 | Lolos, 1440 dan 390 | Event langkah dicatat dan tangkapan dilihat; putaran penuh sekitar 27 detik |
| Jeda/Putar dan klik rel | Lolos, 1440 dan 390 | Diklik; saat dijeda langkah tidak berganti selama 6 detik |
| "3 terulang, 1 tidak" muncul di akhir | Lolos, 1440 | Teks dipantau tiap 450 ms; muncul sekitar 2 detik setelah Langkah 5 |
| Kartu Agen validasi Langkah 1 ke 2 | Tidak melompat | Diukur tiap frame oleh pembangun panggung, tidak diulang |
| Navigasi | Lolos | Desktop: hover badan takik, keluar kursor, Tab, Esc. Ponsel: klik, pilih tautan, Esc |
| CTA memindahkan fokus | Lolos | Dari landing (1440, 390) dan kedua halaman ketentuan (390) |
| Formulir | Lolos | Kosong, format salah, benar dengan/tanpa https://; tidak ada permintaan jaringan |
| Asesmen dan FAQ | Lolos | Empat jawaban, Ubah jawaban, satu butir FAQ, di kedua perangkat |
| Gerak dikurangi | Lolos sejak awal, 1440 | Panggung di Langkah 6, tidak ada animasi berjalan |
| JavaScript mati | Sebagian | Isi Asesmen dan FAQ terbaca di 1440; bagian lain tidak diperiksa satu per satu |
| Galat konsol dan 404 | Tidak ada | Landing di 1440 dan 390 |
| Checksum desain | Tidak berubah | `d533e47c12e6c48dd476cc95e9c679e7d44cf908` |

## Pemeriksaan lead

15 Desember 2026, pada hasil `pnpm build`. Mesin: Chromium, WebKit (mesin Safari), dan Firefox lewat Playwright, tanpa jendela.

| Butir | Hasil | Cara memeriksa |
| --- | --- | --- |
| Teks dan COPY.md | Cocok | Dibandingkan terprogram. Tidak tampil: awalan opsional "Dicek di Audit Medium" serta tiga keterangan simpul (Aplikasi, Orkestrator, Rapor) yang digantikan teks status |
| Desktop dan ponsel terhadap desain | Susunan sama | Halaman disandingkan dengan frame 424 dan 438. Tinggi bagian ponsel sama, kecuali 03 (+40 px) dan 04 (+4 px) |
| Tiga mesin peramban | Tanpa galat | 1440 dan 390: tidak bergulir mendatar, tanpa cookie, tanpa permintaan ke luar |
| Satu putaran panggung | Lolos | Chromium dan WebKit di 1440 dan 390, Firefox di 1440. Sekitar 27 detik, lalu kembali ke Langkah 1 |
| "3 terulang, 1 tidak" | Lolos | Muncul sekitar 2,4 detik setelah Langkah 5 dimulai, di semua mesin yang diuji |
| Panggung di luar layar | Berhenti | Langkah tidak berganti selama 6 detik |
| Fokus papan tik | Terlihat di semua kontrol | Tab dari awal sampai akhir halaman di Chromium: 43 perhentian desktop, 37 ponsel |
| Asesmen, FAQ, formulir lewat papan tik | Lolos | Spasi, panah, dan Enter |
| Gerak dikurangi saat halaman terbuka | Lolos | Panggung pindah ke Langkah 6, tidak ada animasi berjalan, FAQ berganti seketika |
| JavaScript mati | Seluruh isi landing terbaca | Tangkapan halaman penuh, 1440 |
| Halaman ketentuan | Cocok dengan `konten/` | Dibandingkan terprogram, 1440 dan 390 |
| Angka 182/200 bergulir (tambahan 16 Desember 2026) | Lolos | Chromium, WebKit, Firefox di 1440 dan 390: keadaan akhir sama dengan versi diam, sekali jalan, diam bila gerak dikurangi |

Perbaikan: atribut `name` pada kolom alamat dihapus. Sebelumnya, bila JavaScript mati, alamat yang diisi ikut terkirim di URL.

## Belum diuji

- Safari asli, perangkat sentuh sungguhan, dan pembaca layar.
- Firefox di ukuran ponsel untuk panggung dan kontrol (tampilannya sudah).
