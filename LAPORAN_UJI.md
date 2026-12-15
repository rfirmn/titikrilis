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

## Belum diuji

- Safari dan Firefox, perangkat sentuh sungguhan, dan pembaca layar.
- Gerak dikurangi yang diubah saat halaman terbuka, selain di panggung (dicek pembangunnya).
- Semua kontrol lewat papan tik satu per satu; yang dicoba hanya navigasi dan pengiriman formulir.
- Pencocokan seluruh teks dengan COPY.md secara terprogram.
