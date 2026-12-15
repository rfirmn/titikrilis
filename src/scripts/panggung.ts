/**
 * Panggung orkestrasi (bagian 04): keadaan diam dan pindah langkah. Belum ada gerak.
 *
 * RINGKASAN UNTUK AGEN MOTION
 * Berkas: components/panggung/{Panggung,Jalur,Tanda,Teks}.astro, data.ts (teks + koordinat), panggung.css.
 *
 * - Satu DOM untuk enam langkah. Akar `.panggung[data-panggung]` memegang `data-langkah="1..6"` dan
 *   `data-putar="ya|tidak"` (tombol menampilkan Jeda|Putar). Semua keadaan diam murni CSS dari `data-langkah`.
 * - `data-pada="3 4"` = elemen tampil hanya pada langkah itu (opacity + visibility). Untuk memunculkan berurutan,
 *   pindahkan langkah dulu lalu animasikan elemennya dari tersembunyi dengan WAAPI (fill "backwards" + delay);
 *   keadaan akhirnya sudah benar di CSS. Elemen keluar perlu dianimasikan sendiri karena visibility langsung berubah.
 * - Ukuran: 1 px desain = `var(--u)` (cqw). Posisi simpul lewat `left/top`, jadi `transform` bebas dipakai untuk gerak.
 * - Tiga tata letak: desktop >= 1160 px, tablet 768-1159 px, ponsel < 768 px. Simpulnya sama, hanya koordinatnya beda.
 *   Jalur punya SVG sendiri per tata letak (`svg.pg-jalur[data-tata]`, satu yang display-nya block; lapisan
 *   `--utama` di bawah simpul dan `--tanya` di atas tabir). Pakai `svgAktif()` di bawah, jangan menyimpannya
 *   melewati perubahan lebar layar.
 * - Jalur: `g.pg-lintas[data-jalur="aplikasi-orkestrator|orkestrator-{pemindai,keamanan,aturan}|
 *   {pemindai,keamanan,aturan}-validasi|validasi-rapor|pertanyaan|jawaban"]` berisi path `__dasar`, `__alas`,
 *   `__nyala` (krem), `__panah`. Arah path = arah jalan titik; path sama bisa dipakai untuk dashoffset dan offset-path.
 * - Titik: `g.pg-titik[data-titik="a|b|c|d|tanya"]`, pusatnya di (0,0), posisi diam dari `transform: var(--t1..6)`.
 *   Satuan di SVG = px desain, jadi `offset-path: path(d)` memakai `d` apa adanya. Saat offset-path aktif,
 *   animasikan `transform` menjadi `none` supaya tidak terjumlah, dan pasang `offset-rotate: 0deg`.
 *   Pada banyak langkah titik sengaja diam di balik kartu.
 * - Simpul: `.pg-simpul[data-simpul="aplikasi|orkestrator|pemindai|keamanan|aturan|validasi|rapor|pemilik"]`.
 *   Warna kartu lewat properti `--n-*` yang diatur per langkah.
 *   Langkah 2: `.pg-bahan__terbaca` (sapu dengan clip-path), `.pg-sapuan`. Langkah 3: `.pg-cip`, `.pg-temuan[data-temuan]`.
 *   Langkah 4: `.pg-gelembung--tanya`, `.pg-gelembung--jawab`, `.pg-tabir`. Langkah 5: `.pg-ulangan .pg-tanda__hasil`
 *   (4 buah, 3 centang + 1 putus) dan status "3 terulang, 1 tidak" (`[data-simpul=validasi] .pg-teks[data-pada="5"]`),
 *   yang harus menyusul setelah tanda. Langkah 6: `.pg-baris[data-baris="1..4"]`, `.pg-kaki`, `.pg-cahaya--rapor`.
 * - Kartu Agen validasi berkotak tetap di semua langkah; jangan menganimasikan ukurannya.
 * - Larut antarlangkah (250/500 ms) bisa diterapkan pada `.pg-adegan` dan `.pg-penjelasan`.
 * - Tanpa JavaScript (html:not(.js)): Langkah 6 diam, rel dan tombol hilang, keenam penjelasan tampil sebagai daftar.
 * - Yang tersisa: putar otomatis, mulai/berhenti saat terlihat, sambungkan klik `[data-tombol-putar]` ke `aturPutar`.
 *   Klik rel memanggil `pindahLangkah(n, { olehPengguna: true })`; pakai event `panggung:langkah` untuk mengatur ulang putaran.
 */
import { pantauGerakDikurangi } from "./gerak";

export type Langkah = 1 | 2 | 3 | 4 | 5 | 6;
export interface DetailLangkah { dari: Langkah; ke: Langkah; olehPengguna: boolean }

export const panggung = document.querySelector<HTMLElement>("[data-panggung]");
const penjelasan = panggung?.querySelector<HTMLElement>("[data-penjelasan]") ?? null;
const tombolRel = [...(panggung?.querySelectorAll<HTMLButtonElement>("[data-ke]") ?? [])];

export function langkahSekarang(): Langkah {
  return Number(panggung?.dataset.langkah ?? 6) as Langkah;
}

/** SVG jalur yang sedang tampil pada tata letak sekarang. */
export function svgAktif(lapisan: "utama" | "tanya"): SVGSVGElement | null {
  const semua = [...(panggung?.querySelectorAll<SVGSVGElement>(`.pg-jalur--${lapisan}`) ?? [])];
  return semua.find((s) => getComputedStyle(s).display !== "none") ?? null;
}

/** Ganti keadaan seketika. Hanya pindah oleh pengguna yang diumumkan ke pembaca layar. */
export function pindahLangkah(ke: Langkah, { olehPengguna = false } = {}): void {
  if (!panggung) return;
  const dari = langkahSekarang();
  penjelasan?.setAttribute("aria-live", olehPengguna ? "polite" : "off");
  panggung.dataset.langkah = String(ke);
  for (const t of tombolRel) {
    const n = Number(t.dataset.ke);
    if (n === ke) t.setAttribute("aria-current", "step");
    else t.removeAttribute("aria-current");
    t.toggleAttribute("data-lewat", n < ke);
  }
  panggung.dispatchEvent(new CustomEvent<DetailLangkah>("panggung:langkah", { detail: { dari, ke, olehPengguna } }));
}

/** Hanya mengganti tampilan tombol (ya = "Jeda", tidak = "Putar"). Putaran otomatis dibuat di tahap motion. */
export function aturPutar(berputar: boolean): void {
  if (panggung) panggung.dataset.putar = berputar ? "ya" : "tidak";
}

if (panggung) {
  for (const t of tombolRel) t.addEventListener("click", () => pindahLangkah(Number(t.dataset.ke) as Langkah, { olehPengguna: true }));

  let pertama = true;
  pantauGerakDikurangi((dikurangi) => {
    if (dikurangi) {
      aturPutar(false);
      pindahLangkah(6);
    } else if (pertama) pindahLangkah(1);
    pertama = false;
  });
}
