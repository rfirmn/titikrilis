/**
 * Panggung orkestrasi (bagian 04): keadaan per langkah dan putaran otomatis.
 * Berkas: components/panggung/{Panggung,Jalur,Tanda,Teks}.astro, data.ts (teks, koordinat, lintasan), panggung.css.
 *
 * KEADAAN DIAM: satu DOM untuk enam langkah. `data-langkah="1..6"` memilih semuanya lewat CSS, `data-pada="3 4"` =
 * hanya tampil pada langkah itu. `data-putar="ya|tidak"` memilih tombol Jeda atau Putar. Saat dijeda atau gerak
 * dikurangi tidak ada animasi yang tersisa, jadi yang tampil selalu keadaan diam dari CSS.
 *
 * PENGATUR WAKTU: satu langkah yang berputar = satu `Babak`, kumpulan animasi WAAPI ditambah `jam` (animasi kosong).
 * - Semua animasi dibuat sekaligus di awal langkah dengan `delay` masing-masing, dan `endDelay` menyamakan panjangnya
 *   dengan `jam`. Tidak ada setTimeout: bekukan = pause() semua, lanjut = play() semua, pindah posisi = currentTime.
 * - `jam` selesai → langkah berikutnya. Waktu diam sebelum pindah sudah termasuk di dalamnya.
 * - Babak berjalan hanya bila pengguna tidak menjeda DAN panggung terlihat DAN tab aktif (`selaraskan`).
 * - Melintasi batas tata letak: babak dibangun ulang untuk jalur yang baru pada waktu yang sama.
 *
 * PINDAH LANGKAH: keadaan lama disalin (berikut posisi animasinya) ke `.pg-bekas` di atas panggung lalu dilarutkan,
 * sedangkan panggung di bawahnya langsung memakai keadaan baru. Kartu tidak pernah digeser atau diubah ukurannya.
 */
import { lintasan, type NamaJalur, type NamaTitik, type Tata } from "../components/panggung/data";
import { pantauGerakDikurangi } from "./gerak";

export type Langkah = 1 | 2 | 3 | 4 | 5 | 6;
export interface DetailLangkah { dari: Langkah; ke: Langkah; olehPengguna: boolean }

export const panggung = document.querySelector<HTMLElement>("[data-panggung]");
const penjelasan = panggung?.querySelector<HTMLElement>("[data-penjelasan]") ?? null;
const tombolRel = [...(panggung?.querySelectorAll<HTMLButtonElement>("[data-ke]") ?? [])];

export function langkahSekarang(): Langkah {
  return Number(panggung?.dataset.langkah ?? 6) as Langkah;
}

/** Ganti keadaan seketika. Hanya pindah oleh pengguna yang diumumkan ke pembaca layar. */
function pindahLangkah(ke: Langkah, olehPengguna = false): void {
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

/* ---------- Durasi (ms), SPESIFIKASI_GERAK.md bagian 2 ---------- */

/** Larut masuk ke tiap langkah saat berputar sendiri. */
const LARUT: Record<Langkah, number> = { 1: 500, 2: 450, 3: 400, 4: 500, 5: 450, 6: 400 };
const LARUT_REL = 250;
const LARUT_TOMBOL = 200;
/** Lama gerak setelah larut, lalu lama diam. */
const GERAK: Record<Langkah, number> = { 1: 850, 2: 1370, 3: 900, 4: 2760, 5: 2130, 6: 1530 };
const DIAM: Record<Langkah, number> = { 1: 2500, 2: 2500, 3: 2500, 4: 2700, 5: 2500, 6: 2600 };

const HALUS = "ease-in-out";
const KELUAR = "ease-out";

/* ---------- Babak ---------- */

interface Babak { jam: Animation; semua: Animation[]; larut: number }

function tataAktif(): Tata {
  const svg = [...panggung!.querySelectorAll<SVGSVGElement>(".pg-jalur--utama")].find((s) => getComputedStyle(s).display !== "none");
  return (svg?.dataset.tata ?? "desktop") as Tata;
}

/** Bangun animasi satu langkah dalam keadaan berhenti pada waktu 0. `data-langkah` harus sudah benar. */
function bangunBabak(langkah: Langkah, larut: number, diam: boolean): Babak {
  const akar = panggung!;
  const total = diam ? DIAM[langkah] : larut + GERAK[langkah] + DIAM[langkah];
  const semua: Animation[] = [];
  const jam = new Animation(new KeyframeEffect(akar, null, { duration: total }));
  semua.push(jam);
  // Gerak dikurangi: pengguna tetap boleh menekan Putar, tetapi langkah hanya berganti tanpa animasi.
  if (diam) return { jam, semua, larut: 0 };

  const tata = tataAktif();
  const gerak = (sasaran: string | Element | null, bingkai: Keyframe[], mulai: number, durasi: number, easing: string = HALUS, fill: FillMode = "both") => {
    const daftar = typeof sasaran === "string" ? akar.querySelectorAll(sasaran) : sasaran ? [sasaran] : [];
    for (const el of daftar) {
      const a = new Animation(new KeyframeEffect(el, bingkai, { delay: mulai, duration: durasi, endDelay: total - mulai - durasi, easing, fill }));
      semua.push(a);
    }
  };
  const simpul = (id: string, isi: string) => `[data-simpul="${id}"] ${isi}`;
  const naik = (px: number): Keyframe[] => [{ opacity: 0, transform: `translateY(calc(var(--u) * ${px}))` }, { opacity: 1, transform: "none" }];
  const muncul: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];
  /** Untuk elemen yang oleh CSS sudah disembunyikan pada langkah ini. */
  const hilang: Keyframe[] = [{ opacity: 1, visibility: "visible" }, { opacity: 0, visibility: "visible" }];
  const titik = (nama: NamaTitik) => akar.querySelector(`.pg-jalur[data-tata="${tata}"] [data-titik="${nama}"]`);
  /** Titik menyusuri jalur. `d` hanya diisi bila perjalanannya tidak utuh. */
  const jalan = (nama: NamaTitik, jalur: NamaJalur, mulai: number, durasi: number, easing: string = HALUS, fill: FillMode = "both", d = lintasan(tata, jalur)) => {
    const tetap = { offsetPath: `path("${d}")`, offsetRotate: "0deg", transform: "none" };
    gerak(titik(nama), [{ ...tetap, offsetDistance: "0%" }, { ...tetap, offsetDistance: "100%" }], mulai, durasi, easing, fill);
  };

  // Penjelasan yang baru naik 8 px selama larut.
  gerak(`.pg-keadaan[data-pada="${langkah}"]`, [{ transform: "translateY(calc(var(--u) * 8))" }, { transform: "none" }], 0, Math.max(larut, 1));

  const t = larut;
  if (langkah === 1) {
    for (const n of ["a", "b", "c", "d"] as const) jalan(n, "aplikasi-orkestrator", t + 200, 650);
  } else if (langkah === 2) {
    jalan("a", "orkestrator-pemindai", t, 770, "linear");
    jalan("b", "orkestrator-keamanan", t, 770, "linear");
    jalan("c", "orkestrator-aturan", t, 770, "linear");
    const [dari, sampai] = tata === "ponsel" ? [-64, 40] : [-110, 72];
    gerak(".pg-sapuan", [{ transform: `translateX(calc(var(--u) * ${dari}))` }, { transform: `translateX(calc(var(--u) * ${sampai}))` }], t, 770, "linear");
    gerak(".pg-bahan__terbaca", [{ transform: "translateX(-100%)" }, { transform: "none" }], t + 770, 600);
    gerak(".pg-bahan__terbaca > .pg-bahan__isi", [{ transform: "translateX(100%)" }, { transform: "none" }], t + 770, 600);
  } else if (langkah === 3) {
    const urutan = [["keamanan", [1]], ["aturan", [2, 4]], ["pemindai", [3]]] as const;
    urutan.forEach(([id, temuan], i) => {
      gerak(simpul(id, ".pg-cip"), naik(8), t + 300 * i, 300, KELUAR);
      gerak(simpul(id, ".pg-bahan"), [{ opacity: 1 }, { opacity: 0 }], t + 300 * i, 300, KELUAR);
      for (const n of temuan) gerak(`[data-temuan="${n}"]`, muncul, t + 300 * i, 300, KELUAR);
    });
  } else if (langkah === 4) {
    gerak(".pg-gelembung--tanya", [{ transform: "translateY(calc(var(--u) * 12))" }, { transform: "none" }], 0, Math.max(larut, 1));
    jalan("tanya", "pertanyaan", t + 150, 450);
    const jawab = t + 600 + 1600 + 60;
    gerak(".pg-gelembung--jawab", naik(12), jawab, 500);
    jalan("tanya", "jawaban", jawab, 500, HALUS, "forwards");
  } else if (langkah === 5) {
    jalan("a", "pemindai-validasi", t, 700, "linear");
    jalan("b", "keamanan-validasi", t, 700, "linear");
    jalan("c", "aturan-validasi", t, 700, "linear");
    jalan("d", "keamanan-validasi", t + 50, 700, "linear");
    const uji = t + 750;
    // Hasil jangan terlihat sebelum diuji: titik ke-4 tetap koral sampai tanda garis putus mulai muncul.
    const tanda4 = uji + 840;
    const koral = "var(--koral)";
    const d = titik("d");
    gerak(d?.querySelector(".pg-titik__halo") ?? null, [{ fill: koral }, { fill: koral }], 0, uji, "linear", "backwards");
    gerak(d?.querySelector(".pg-titik__inti") ?? null, [{ stroke: koral }, { stroke: koral }], 0, uji, "linear", "backwards");
    gerak('[data-temuan="4"]', [{ backgroundColor: koral, borderColor: koral }, { backgroundColor: koral, borderColor: koral }], 0, tanda4, "linear", "backwards");
    akar.querySelectorAll(".pg-ulangan").forEach((el, i) => {
      const lama = i < 3 ? 240 : 300;
      gerak(el.querySelector(".pg-tanda__hasil"), muncul, uji + 280 * i, lama, KELUAR);
      gerak(el.querySelector(".pg-tanda__wadah"), hilang, uji + 280 * i, lama, KELUAR);
    });
    // Status hasil menyusul setelah semua tanda. Sebelumnya dipakai status "Mengulang temuan" milik Langkah 1.
    const selesai = tanda4 + 300;
    gerak(simpul("validasi", '.pg-teks[data-pada="5"]'), muncul, selesai, 240, KELUAR);
    gerak(simpul("validasi", '.pg-teks[data-pada="1"]'), hilang, selesai, 240, KELUAR);
  } else {
    (["a", "b", "c", "d"] as const).forEach((nama, i) => {
      const mulai = t + 340 * i;
      jalan(nama, "validasi-rapor", mulai, 340);
      gerak(`[data-baris="${i + 1}"]`, [{ opacity: 0, transform: "translateX(calc(var(--u) * -10))" }, { opacity: 1, transform: "none" }], mulai, 340);
    });
    akar.querySelectorAll(".pg-tempat").forEach((el, i) => gerak(el, hilang, t + 340 * i, 340));
    gerak(".pg-kaki", muncul, t + 1020, 340);
    // Titik koral keluar sekali lagi dan berhenti di jalur, sama dengan keadaan diam. Di ponsel jalurnya terlalu pendek.
    if (tata !== "ponsel") {
      const akhir = getComputedStyle(titik("a")!).getPropertyValue("--t6").match(/-?[\d.]+(?=px)/g)!;
      const asal = lintasan(tata, "validasi-rapor").match(/^M[\d.]+ [\d.]+/)![0];
      jalan("a", "validasi-rapor", t + 1190, 340, KELUAR, "forwards", `${asal}L${akhir.join(" ")}`);
    }
  }
  return { jam, semua, larut };
}

/* ---------- Larut antarkeadaan ---------- */

const PROPERTI_SALIN = ["opacity", "visibility", "transform", "offset-path", "offset-distance", "offset-rotate", "fill", "stroke", "background-color", "border-color"];
const bekas = new Set<HTMLElement>();

/** Salin tampilan sekarang, termasuk posisi di tengah animasi, ke atas panggung. Kembaliannya melarutkan salinan itu. */
function salinTampilan(babak: Babak | null): (durasi: number) => void {
  const akar = panggung!;
  const salinan = akar.cloneNode(true) as HTMLElement;
  const asli = [...akar.querySelectorAll("*")];
  const kembar = [...salinan.querySelectorAll<HTMLElement | SVGElement>("*")];
  const nomor = new Map(asli.map((el, i) => [el, i]));
  const sasaran = new Set(babak?.semua.map((a) => (a.effect as KeyframeEffect).target));
  for (const el of sasaran) {
    const i = el ? nomor.get(el) : undefined;
    if (!el || i === undefined) continue;
    const gaya = getComputedStyle(el);
    for (const p of PROPERTI_SALIN) kembar[i].style.setProperty(p, gaya.getPropertyValue(p));
  }
  for (const el of [salinan, ...kembar]) for (const nama of ["data-panggung", "data-penjelasan", "data-tombol-putar", "data-ke", "aria-live"]) el.removeAttribute(nama);
  salinan.classList.add("pg-bekas");
  salinan.setAttribute("aria-hidden", "true");
  salinan.inert = true;
  return (durasi) => {
    // Tepat di atas panggung, di bawah salinan sebelumnya yang mungkin masih larut.
    akar.after(salinan);
    bekas.add(salinan);
    salinan.animate([{ opacity: 1 }, { opacity: 0 }], { duration: durasi, easing: HALUS, fill: "forwards" }).onfinish = () => {
      salinan.remove();
      bekas.delete(salinan);
    };
  };
}

function buangBekas(): void {
  for (const el of bekas) el.remove();
  bekas.clear();
}

/* ---------- Pengatur putaran ---------- */

if (panggung) {
  const akar = panggung;
  let dikurangi = false;
  /** Pilihan pengguna lewat tombol. Tidak pernah diubah oleh gulir atau pergantian tab. */
  let putar = false;
  let dijedaPengguna = false;
  let menyentuhLayar = false;
  let terlihat = false;
  let babak: Babak | null = null;

  const aturPutar = (nilai: boolean) => {
    putar = nilai;
    akar.dataset.putar = nilai ? "ya" : "tidak";
  };

  const batalkan = () => {
    const lama = babak;
    babak = null;
    for (const a of lama?.semua ?? []) a.cancel();
  };

  /** Jalankan atau bekukan babak sesuai keadaan sekarang. */
  const selaraskan = () => {
    if (!babak) return;
    const jalan = putar && terlihat && !document.hidden;
    if (jalan === (babak.jam.playState === "running")) return;
    const waktu = babak.jam.currentTime ?? 0;
    for (const a of babak.semua) {
      if (jalan) a.play();
      else a.pause();
      a.currentTime = waktu;
    }
  };

  const pasangBabak = (langkah: Langkah, larut: number, waktu: "awal" | "tiba" | number = "awal") => {
    const b = bangunBabak(langkah, larut, dikurangi);
    babak = b;
    const posisi = waktu === "awal" || dikurangi ? 0 : waktu === "tiba" ? larut + GERAK[langkah] : waktu;
    for (const a of b.semua) {
      a.pause();
      a.currentTime = posisi;
    }
    b.jam.onfinish = () => {
      if (babak === b) ganti((langkah % 6) + 1 as Langkah);
    };
    selaraskan();
  };

  /** Satu-satunya jalan untuk mengganti keadaan: salin, batalkan, pindah, bangun, larutkan. */
  const ganti = (ke: Langkah, { larut = LARUT[ke], olehPengguna = false, waktu = "awal" as "awal" | "tiba", putarBaru = putar } = {}) => {
    const larutkan = dikurangi ? null : salinTampilan(babak);
    batalkan();
    if (putarBaru !== putar) aturPutar(putarBaru);
    if (ke !== langkahSekarang() || olehPengguna) pindahLangkah(ke, olehPengguna);
    if (putar) pasangBabak(ke, larut, waktu);
    larutkan?.(larut);
  };

  for (const t of tombolRel) {
    t.addEventListener("click", () => {
      terlihat = menyentuhLayar;
      ganti(Number(t.dataset.ke) as Langkah, { larut: LARUT_REL, olehPengguna: true });
    });
  }

  akar.querySelector("[data-tombol-putar]")?.addEventListener("click", () => {
    terlihat = menyentuhLayar;
    dijedaPengguna = putar;
    ganti(langkahSekarang(), { larut: LARUT_TOMBOL, waktu: "tiba", putarBaru: !putar });
  });

  // Mulai setelah cukup terlihat (35% panggung atau setengah layar), berhenti setelah benar-benar keluar.
  new IntersectionObserver(
    (catatan) => {
      const c = catatan[catatan.length - 1];
      menyentuhLayar = c.isIntersecting;
      const cukup = c.intersectionRatio >= 0.35 || c.intersectionRect.height >= (c.rootBounds?.height ?? innerHeight) / 2;
      terlihat = c.isIntersecting && (terlihat || cukup);
      selaraskan();
    },
    { threshold: [0, 0.1, 0.2, 0.3, 0.35, 0.5] },
  ).observe(akar);
  document.addEventListener("visibilitychange", selaraskan);

  // Melintasi batas tata letak: salinan lama dibuang, animasi dibangun ulang untuk jalur yang tampil sekarang.
  for (const kueri of ["(min-width: 768px)", "(min-width: 1160px)"]) {
    matchMedia(kueri).addEventListener("change", () => {
      buangBekas();
      if (!babak) return;
      const { jam, larut } = babak;
      const waktu = Number(jam.currentTime ?? 0);
      batalkan();
      pasangBabak(langkahSekarang(), larut, waktu);
    });
  }

  pantauGerakDikurangi((nilai) => {
    dikurangi = nilai;
    buangBekas();
    batalkan();
    aturPutar(!nilai && !dijedaPengguna);
    if (nilai) pindahLangkah(6);
    else if (putar) {
      pindahLangkah(1);
      pasangBabak(1, 0);
    }
  });
}
