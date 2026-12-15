/** Isi dan koordinat panggung. Semua angka dalam px desain (1 px desain = var(--u)). Teks: design/COPY.md bagian 4. */

/** Desktop 1392x740 (>= 1160 px), tablet 880x960 (768-1159 px, turunan desktop), ponsel 366x884 (< 768 px). */
export type Tata = "desktop" | "tablet" | "ponsel";
export const UKURAN: Record<Tata, readonly [number, number]> = {
  desktop: [1392, 740],
  tablet: [880, 960],
  ponsel: [366, 884],
};

type Kotak = readonly [x: number, y: number, lebar: number, tinggi: number];
/** Gaya sebaris untuk kelas .pg-k: kotak desktop, ponsel, dan (bila beda dari desktop) tablet. */
export function kotak(d: Kotak, p: Kotak, t: Kotak = d): string {
  const v = (a: string, k: Kotak) => `--${a}x:${k[0]};--${a}y:${k[1]};--${a}w:${k[2]};--${a}h:${k[3]}`;
  return `${v("d", d)};${v("p", p)};${v("t", t)}`;
}

export const LANGKAH = [
  { rel: "Masuk", judul: "Aplikasi terhubung", isi: "Orkestrator menerima alamat web dan akses baca ke kode yang Anda pilih.", lebar: 420 },
  { rel: "Bagi tugas", judul: "Tiga pemeriksaan jalan bersamaan", isi: "Satu memindai komponen luar dan kunci rahasia, satu mengecek login dan hak akses, satu lagi menduga aturan usaha dari kode.", lebar: 500 },
  { rel: "Temukan", judul: "Mulai ada yang janggal", isi: "Data user tampaknya bisa dibaca tanpa login. Semua staf juga diduga bisa menyetujui refund.", lebar: 500 },
  { rel: "Tanya", judul: "Pemilik ditanya dulu", isi: "Kode tidak bisa memberi tahu siapa yang seharusnya menyetujui refund, jadi pemilik Toko Rasa yang menjawab.", lebar: 500 },
  { rel: "Buktikan", judul: "Setiap temuan dicoba ulang", isi: "Tiga temuan berhasil diulang. Satu tidak, jadi statusnya Perlu diverifikasi.", lebar: 400 },
  { rel: "Rapor", judul: "Empat temuan masuk rapor", isi: "Pemilik melihat dampaknya bagi usaha. Pengembang mendapat bukti, lokasi kode, dan saran perbaikan.", lebar: 500 },
] as const;

/** Rel di ponsel: x dan lebar tiap tombol (lebar mengikuti nama). */
export const REL_PONSEL = [[7.2, 50.6], [57.8, 73.6], [131.4, 66.6], [198, 47.6], [245.6, 63.6], [309.2, 49.6]] as const;

/** Teks status: [langkah yang memakainya, teks]. `...` = font kode. */
export type Status = readonly (readonly [pada: string, teks: string])[];
export const STATUS = {
  aplikasi: [["1", "Repositori terhubung"], ["2 3 4 5", "Versi `a41f9c2` dibaca"], ["6", "Versi `a41f9c2` selesai"]],
  orkestrator: [["1", "Menyiapkan audit"], ["2", "Membagi tiga tugas"], ["3", "Mengumpulkan indikasi"], ["4", "Menunggu jawaban pemilik"], ["5", "Meneruskan ke validasi"], ["6", "Audit selesai"]],
  pemindai: [["1", "Paket dan rahasia digital"], ["2", "Memeriksa daftar paket"], ["3", "1 paket ditandai"], ["4 5 6", "Selesai memindai"]],
  keamanan: [["1", "Login dan hak akses"], ["2", "Membaca 48 berkas"], ["3", "2 indikasi ditemukan"], ["4", "2 indikasi tersimpan"], ["5", "Menyerahkan 2 indikasi"], ["6", "Pemeriksaan selesai"]],
  aturan: [["1", "Menduga aturan dari kode"], ["2", "Membaca alur persetujuan"], ["3", "4 dugaan aturan tersusun"], ["4", "Bertanya kepada pemilik"], ["5", "4 dugaan sudah dijawab"], ["6", "Pemeriksaan selesai"]],
  pemilik: [["1", "Memastikan aturan usaha"], ["2 3", "Belum ada pertanyaan"], ["4", "Menjawab pertanyaan"], ["5", "Jawaban tersimpan"], ["6", "Rapor siap dibaca"]],
  validasi: [["1", "Mengulang temuan"], ["2 3", "Menunggu temuan"], ["4", "Menunggu jawaban"], ["5", "3 terulang, 1 tidak"], ["6", "Validasi selesai"]],
  rapor: [["1 2 3 4", "Belum ada temuan"], ["5", "Menyusun hasil"], ["6", "4 temuan tercatat"]],
} satisfies Record<string, Status>;

export const BARIS_RAPOR = [
  ["Data user terbuka", "Terbukti"],
  ["Pengembalian dana tanpa manajer", "Terbukti"],
  ["Paket dengan kerentanan", "Terbukti"],
  ["Akses struk user lain", "Perlu diverifikasi"],
] as const;

export const TANYA = {
  judul: "Pengembalian dana",
  isi: "Saat ini semua staf dapat menyetujui pengembalian dana berapa pun nilainya. Apakah memang demikian aturannya?",
  isiPonsel: "Semua staf dapat menyetujui pengembalian dana. Apakah memang demikian aturannya?",
  penjawab: "Pemilik Toko Rasa",
  jawaban: "Tidak, harus disetujui manajer",
} as const;

/* ---------- Jalur ---------- */

export type NamaJalur =
  | "aplikasi-orkestrator" | "orkestrator-pemindai" | "orkestrator-keamanan" | "orkestrator-aturan"
  | "pemindai-validasi" | "keamanan-validasi" | "aturan-validasi" | "validasi-rapor"
  | "pertanyaan" | "jawaban";

type Arah = "kanan" | "kiri" | "bawah" | "atas";
export interface Jalur {
  /** Path absolut dalam viewBox tata letaknya, arahnya = arah jalan titik. */
  d: string;
  /** Ujung mata panah. */
  ujung: readonly [x: number, y: number, arah: Arah];
  /** Alas (pendar 10 px) tidak dipasang bila jalur bertumpuk dengan jalur lain (ponsel dan tablet). */
  tanpaAlas?: boolean;
}

/** Bagian kiri desktop dipakai juga oleh tablet dengan geser -8 px. */
const kiri = (g: number) => ({
  "aplikasi-orkestrator": { d: `M${184 + g} 239h108`, ujung: [293 + g, 239, "kanan"] },
  "orkestrator-pemindai": { d: `M${396 + g} 239h50c13.25 0 24-10.75 24-24v-68c0-13.25 10.75-24 24-24h12`, ujung: [506 + g, 123, "kanan"] },
  "orkestrator-keamanan": { d: `M${396 + g} 239h110`, ujung: [506 + g, 239, "kanan"] },
  "orkestrator-aturan": { d: `M${396 + g} 239h50c13.25 0 24 10.75 24 24v68c0 13.25 10.75 24 24 24h12`, ujung: [506 + g, 355, "kanan"] },
  pertanyaan: { d: `M${646 + g} 406v54`, ujung: [646 + g, 460, "bawah"] },
  jawaban: { d: `M${670 + g} 461v-53`, ujung: [670 + g, 409, "atas"] },
}) as const;

const relKananTablet = (y: number) => `M800 ${y}h8c13.25 0 24 10.75 24 24V661c0 13.25-10.75 24-24 24h-6`;
const relKiriPonsel = (y: number) => `M63 322H30c-7.73 0-14 6.27-14 14V${y - 14}c0 7.73 6.27 14 14 14h6`;
const relKananPonsel = (y: number) => `M328 ${y}h8c7.73 0 14 6.27 14 14V626c0 7.73-6.27 14-14 14h-6`;

export const JALUR: Record<Tata, Record<NamaJalur, Jalur>> = {
  desktop: {
    ...kiri(0),
    "pemindai-validasi": { d: "M808 123h8c13.25 0 24 10.75 24 24v68c0 13.25 10.75 24 24 24h6", ujung: [870, 239, "kanan"] },
    "keamanan-validasi": { d: "M808 239h62", ujung: [870, 239, "kanan"] },
    "aturan-validasi": { d: "M808 355h8c13.25 0 24-10.75 24-24v-68c0-13.25 10.75-24 24-24h6", ujung: [870, 239, "kanan"] },
    "validasi-rapor": { d: "M1020 239h42", ujung: [1062, 239, "kanan"] },
  },
  tablet: {
    ...kiri(-8),
    "pemindai-validasi": { d: relKananTablet(123), ujung: [802, 685, "kiri"] },
    "keamanan-validasi": { d: relKananTablet(239), ujung: [802, 685, "kiri"], tanpaAlas: true },
    "aturan-validasi": { d: relKananTablet(355), ujung: [802, 685, "kiri"], tanpaAlas: true },
    "validasi-rapor": { d: "M652 685H451", ujung: [450, 685, "kiri"] },
  },
  ponsel: {
    "aplikasi-orkestrator": { d: "M92 270v20", ujung: [92, 290, "bawah"] },
    "orkestrator-pemindai": { d: relKiriPonsel(406), ujung: [36, 406, "kanan"], tanpaAlas: true },
    "orkestrator-keamanan": { d: relKiriPonsel(480), ujung: [36, 480, "kanan"], tanpaAlas: true },
    "orkestrator-aturan": { d: relKiriPonsel(554), ujung: [36, 554, "kanan"] },
    "pemindai-validasi": { d: relKananPonsel(406), ujung: [330, 640, "kiri"], tanpaAlas: true },
    "keamanan-validasi": { d: relKananPonsel(480), ujung: [330, 640, "kiri"], tanpaAlas: true },
    "aturan-validasi": { d: relKananPonsel(554), ujung: [330, 640, "kiri"] },
    "validasi-rapor": { d: "M252 676v22", ujung: [252, 698, "bawah"] },
    pertanyaan: { d: "M52 588v31", ujung: [52, 619, "bawah"] },
    jawaban: { d: "M72 620v-30", ujung: [72, 591, "atas"] },
  },
};

/**
 * Titik awal dan akhir perjalanan, di balik kartu atau potret, supaya titik (halo 12 px) muncul dari simpul
 * dan hilang di simpul. Di antaranya titik menyusuri `JALUR[tata][nama].d` apa adanya.
 */
type Ujung = readonly [dari: readonly [number, number], sampai: readonly [number, number]];
const sembunyiKiri = (g: number) => ({
  "aplikasi-orkestrator": [[150 + g, 239], [348 + g, 239]],
  "orkestrator-pemindai": [[348 + g, 239], [530 + g, 123]],
  "orkestrator-keamanan": [[348 + g, 239], [530 + g, 239]],
  "orkestrator-aturan": [[348 + g, 239], [530 + g, 355]],
  pertanyaan: [[646 + g, 355], [646 + g, 500]],
  jawaban: [[670 + g, 500], [670 + g, 355]],
}) as const;
const SEMBUNYI: Record<Tata, Record<NamaJalur, Ujung>> = {
  desktop: {
    ...sembunyiKiri(0),
    "pemindai-validasi": [[792, 123], [946, 239]],
    "keamanan-validasi": [[792, 239], [946, 239]],
    "aturan-validasi": [[792, 355], [946, 239]],
    "validasi-rapor": [[946, 239], [1104, 239]],
  },
  tablet: {
    ...sembunyiKiri(-8),
    "pemindai-validasi": [[784, 123], [726, 685]],
    "keamanan-validasi": [[784, 239], [726, 685]],
    "aturan-validasi": [[784, 355], [726, 685]],
    "validasi-rapor": [[726, 685], [400, 685]],
  },
  ponsel: {
    "aplikasi-orkestrator": [[92, 247], [92, 322]],
    "orkestrator-pemindai": [[92, 322], [60, 406]],
    "orkestrator-keamanan": [[92, 322], [60, 480]],
    "orkestrator-aturan": [[92, 322], [60, 554]],
    "pemindai-validasi": [[310, 406], [290, 640]],
    "keamanan-validasi": [[310, 480], [290, 640]],
    "aturan-validasi": [[310, 554], [290, 640]],
    "validasi-rapor": [[252, 650], [252, 730]],
    pertanyaan: [[52, 554], [62, 644]],
    jawaban: [[62, 644], [72, 554]],
  },
};

/** Path perjalanan titik: simpul asal, jalur sebenarnya, simpul tujuan. */
export function lintasan(tata: Tata, nama: NamaJalur): string {
  const [dari, sampai] = SEMBUNYI[tata][nama];
  return `M${dari.join(" ")}L${JALUR[tata][nama].d.slice(1)}L${sampai.join(" ")}`;
}

/* ---------- Titik: pusatnya pada keadaan diam Langkah 1 sampai 6 (banyak yang sengaja di balik kartu) ---------- */

export type NamaTitik = "a" | "b" | "c" | "d" | "tanya";
type Enam = readonly (readonly [number, number])[];
export const TITIK: Record<Tata, Record<NamaTitik, Enam>> = {
  desktop: {
    a: [[228, 239], [470, 178], [760, 123], [760, 123], [840, 178], [1038, 239]],
    b: [[228, 239], [474, 239], [760, 239], [760, 239], [844, 239], [1104, 239]],
    c: [[228, 239], [470, 300], [760, 355], [760, 355], [840, 300], [1104, 239]],
    d: [[228, 239], [474, 239], [742, 239], [742, 239], [822, 239], [1104, 239]],
    tanya: [[646, 355], [646, 355], [646, 355], [670, 438], [646, 355], [646, 355]],
  },
  tablet: {
    a: [[220, 239], [462, 178], [752, 123], [752, 123], [832, 500], [552, 685]],
    b: [[220, 239], [466, 239], [752, 239], [752, 239], [832, 560], [400, 685]],
    c: [[220, 239], [462, 300], [752, 355], [752, 355], [832, 620], [400, 685]],
    d: [[220, 239], [466, 239], [734, 239], [734, 239], [832, 440], [400, 685]],
    tanya: [[638, 355], [638, 355], [638, 355], [662, 438], [638, 355], [638, 355]],
  },
  ponsel: {
    a: [[92, 322], [16, 380], [160, 406], [160, 406], [350, 450], [252, 730]],
    b: [[92, 322], [16, 454], [160, 480], [160, 480], [350, 524], [252, 730]],
    c: [[92, 322], [16, 528], [160, 554], [160, 554], [350, 590], [252, 730]],
    d: [[92, 322], [16, 454], [180, 480], [180, 480], [350, 506], [252, 730]],
    tanya: [[52, 554], [52, 554], [52, 554], [72, 605], [52, 554], [52, 554]],
  },
};

/* ---------- Bingkai: bentuk takik dan garis tepi ---------- */

const tepiBesar = (w: number, h: number) =>
  `M294.5 .5C282.91.47 273.29 9.44 272.5 21C272.64 27.27 270.21 33.33 265.77 37.77C261.33 42.21 255.27 44.64 249 44.5H28C12.92 44.77.77 56.92.5 72V${h - 32}C.5 ${h - 14.6} 14.6 ${h - 0.5} 32 ${h - 0.5}H${w - 32}C${w - 14.6} ${h - 0.5} ${w - 0.5} ${h - 14.6} ${w - 0.5} ${h - 32}V32C${w - 0.5} 14.6 ${w - 14.6}.5 ${w - 32} .5Z`;
const takikBesar = "M-1-1H294V0C282.23-.01 272.54 9.24 272 21C272 33.7 261.7 44 249 44H28C12.54 44 0 56.54 0 72H-1Z";

export const BINGKAI: Record<Tata, { takik: string; tepi: string }> = {
  desktop: { takik: takikBesar, tepi: tepiBesar(1392, 740) },
  tablet: { takik: takikBesar, tepi: tepiBesar(880, 960) },
  ponsel: {
    takik: "M-1-1H250V0C241.16 0 234 7.16 234 16C234.57 21.11 232.93 26.22 229.49 30.04C226.05 33.86 221.14 36.03 216 36H22C9.85 36 0 45.85 0 58H-1Z",
    tepi: "M250 .5C241.55.76 234.76 7.55 234.5 16C235.24 21.28 233.61 26.61 230.04 30.57C226.47 34.53 221.33 36.7 216 36.5H22C10.24 36.76.76 46.24.5 58V852C.5 869.4 14.6 883.5 32 883.5H334C351.4 883.5 365.5 869.4 365.5 852V32C365.5 14.6 351.4.5 334 .5Z",
  },
};
