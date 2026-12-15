import { DURASI, SINGKAP, pantauGerakDikurangi } from "./gerak";

/**
 * Kemunculan bagian saat digulir (spesifikasi gerak bagian 5): saat 10% bagian terlihat, isinya naik 28 px dan
 * opasitasnya 0 -> 1 selama 650 ms `singkap`, jeda antaranak 80 ms, sekali saja. Hero dan navigasi tidak ikut.
 * Isi disembunyikan hanya oleh skrip ini (kelas .m-tunggu); skrip gagal = isi tetap tampil.
 * Langsung tampil bila: melompat lewat hash (bagian sudah terlewati), fokus papan tik masuk, gerak dikurangi, dicetak.
 */
const BAGIAN = "main > section[id]:not(#hero), #footer";
const JARAK = 28;
const MAKS_JEDA = 6;

function sasaran(bagian: Element): HTMLElement[] {
  let induk: Element = bagian;
  for (let kedalaman = 0; kedalaman < 3; kedalaman++) {
    const anak = Array.from(induk.children).filter((el): el is HTMLElement => {
      if (!(el instanceof HTMLElement)) return false;
      if (el.matches("script, style, template") || el.querySelector("[data-panggung]")) return false;
      const pos = getComputedStyle(el).position;
      return pos !== "absolute" && pos !== "fixed";
    });
    if (anak.length !== 1) return anak;
    induk = anak[0];
  }
  return [induk as HTMLElement];
}

const daftar = Array.from(document.querySelectorAll(BAGIAN)).map((bagian) => ({ bagian, el: sasaran(bagian), selesai: false }));

function tampil(item: (typeof daftar)[number], animasi: boolean) {
  if (item.selesai) return;
  item.selesai = true;
  io?.unobserve(item.bagian);
  item.el.forEach((el, i) => {
    el.classList.remove("m-tunggu");
    if (!animasi) return;
    el.animate(
      [
        { opacity: 0, transform: `translateY(${JARAK}px)` },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: DURASI.muncul, delay: Math.min(i, MAKS_JEDA) * DURASI.jedaAnak, easing: SINGKAP, fill: "backwards" },
    );
  });
}

let io: IntersectionObserver | null = null;
let dikurangi = false;
let aktif = false;

pantauGerakDikurangi((nilai) => {
  dikurangi = nilai;
  if (nilai) for (const item of daftar) tampil(item, false);
  else if (!aktif) mulai();
});

function mulai() {
  aktif = true;
  if (typeof IntersectionObserver === "undefined") return;
  for (const item of daftar) item.el.forEach((el) => el.classList.add("m-tunggu"));
  io = new IntersectionObserver(
    (entri) => {
      for (const e of entri) {
        const item = daftar.find((d) => d.bagian === e.target);
        if (!item) continue;
        if (e.isIntersecting) tampil(item, !dikurangi);
        else if (e.boundingClientRect.bottom <= 0) tampil(item, false); // sudah terlewati (lompat hash): tanpa gerak
      }
    },
    { threshold: [0.1] },
  );
  for (const item of daftar) io.observe(item.bagian);
  // Lompat lewat hash (atau gulir cepat): bagian yang sudah terlewati tampil tanpa gerak
  let menunggu = false;
  const periksaTerlewati = () => {
    menunggu = false;
    for (const item of daftar) if (!item.selesai && item.bagian.getBoundingClientRect().bottom <= 0) tampil(item, false);
  };
  window.addEventListener(
    "scroll",
    () => {
      if (menunggu) return;
      menunggu = true;
      requestAnimationFrame(periksaTerlewati);
    },
    { passive: true },
  );
  // Fokus papan tik masuk ke isi yang masih tersembunyi: tampilkan seketika
  document.addEventListener("focusin", (e) => {
    const item = daftar.find((d) => d.bagian.contains(e.target as Node));
    if (item) tampil(item, false);
  });
  window.addEventListener("beforeprint", () => daftar.forEach((item) => tampil(item, false)));
}
