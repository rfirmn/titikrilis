import { SINGKAP, pantauGerakDikurangi } from "./gerak";

/**
 * Angka samar 182/200 (bagian 02) bergulir seperti penghitung mekanik, sekali, saat pertama terlihat.
 * Permintaan pengguna 16 Desember 2026; tidak ada di SPESIFIKASI_GERAK.md.
 *
 * Teks asli tetap di DOM dan menjadi keadaan akhir. Selama bergulir, teks itu disembunyikan dan digantikan lapisan
 * berisi satu jendela per angka, diletakkan tepat di posisi karakter aslinya. Setelah selesai lapisan dibuang.
 * Semua ukuran memakai em supaya ikut mengecil/membesar bersama hurufnya.
 * Tanpa JavaScript atau gerak dikurangi: angka langsung diam.
 */
const DURASI = 1500;
const JEDA = 130;
/** Bagian angka yang harus terlihat sebelum mulai bergulir. */
const AMBANG = 0.4;
/** Angka muncul sambil mulai bergulir, supaya deretan nol tidak sempat terlihat diam. */
const MUNCUL = 280;
/** Ruang di kiri-kanan jendela (em): angka "1" lebih sempit daripada angka lain yang lewat di tempatnya. */
const RUANG = 0.3;
/** Tinggi angka Plus Jakarta Sans (em), untuk memudarkan tepi jendela tanpa menyentuh angka yang sudah berhenti. */
const TINGGI_ANGKA = 0.72;

const samar = document.querySelector<HTMLElement>("[data-angka-gulir]");

if (samar) {
  let lapisan: HTMLElement | null = null;
  let pita: { el: HTMLElement; langkah: number }[] = [];
  let selesai = false;
  let berputar = false;
  /** Jarak antarangka di pita (em). */
  let jarak = 1;

  const akhiri = () => {
    selesai = true;
    io.disconnect();
    lapisan?.remove();
    lapisan = null;
    samar.classList.remove("bergulir");
  };

  const bangun = () => {
    const gaya = getComputedStyle(samar);
    const huruf = parseFloat(gaya.fontSize);
    const baris = parseFloat(gaya.lineHeight);
    const induk = samar.getBoundingClientRect();
    const em = (px: number) => `${px / huruf}em`;
    jarak = Math.max(baris / huruf, 1.05);
    const baru = document.createElement("span");
    baru.className = "gulir";
    baru.style.cssText = `--jarak:${jarak}em;--baris:${em(baris)};--ruang:${RUANG}em;--pudar:${Math.max(0, (baris / huruf - TINGGI_ANGKA) * 0.475)}em`;
    pita = [];
    const rentang = document.createRange();
    for (const bagian of samar.querySelectorAll("span")) {
      const teks = bagian.firstChild;
      if (!teks?.textContent) continue;
      [...teks.textContent].forEach((karakter, i) => {
        rentang.setStart(teks, i);
        rentang.setEnd(teks, i + 1);
        const r = rentang.getBoundingClientRect();
        const jendela = document.createElement("span");
        jendela.className = "gulir__jendela";
        jendela.style.cssText = `left:${em(r.left - induk.left - RUANG * huruf)};top:${em((r.top + r.bottom - baris) / 2 - induk.top)};width:${em(r.width + 2 * RUANG * huruf)}`;
        const el = document.createElement("span");
        el.className = "gulir__pita";
        // Angka: dari 0, satu putaran penuh, lalu berhenti di angka aslinya. Garis miring diam.
        const langkah = /\d/.test(karakter) ? 10 + Number(karakter) : 0;
        for (let n = 0; n <= langkah; n++) {
          const sel = document.createElement("span");
          sel.className = "gulir__sel";
          sel.textContent = langkah ? String(n % 10) : karakter;
          el.append(sel);
        }
        jendela.append(el);
        baru.append(jendela);
        if (langkah) pita.push({ el, langkah });
      });
    }
    samar.append(baru);
    samar.classList.add("bergulir");
    lapisan = baru;
  };

  const putar = () => {
    berputar = true;
    lapisan?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: MUNCUL, easing: "ease-out", fill: "forwards" });
    const gerak = pita.map(({ el, langkah }, i) =>
      el.animate([{ transform: "translateY(0)" }, { transform: `translateY(${-langkah * jarak}em)` }], {
        duration: DURASI + i * JEDA,
        easing: SINGKAP,
        fill: "forwards",
      }),
    );
    Promise.all(gerak.map((a) => a.finished)).then(akhiri, () => {});
  };

  const io = new IntersectionObserver(
    (entri) => {
      const e = entri[entri.length - 1];
      if (selesai || berputar || !e.isIntersecting) return;
      if (!lapisan) bangun();
      if (e.intersectionRatio >= AMBANG) putar();
    },
    { threshold: [0, AMBANG] },
  );

  pantauGerakDikurangi((dikurangi) => {
    if (dikurangi) akhiri();
  });
  // Susunan angka berbeda di ponsel (dua baris): jangan teruskan posisi yang lama.
  matchMedia("(max-width: 767.98px)").addEventListener("change", akhiri);
  window.addEventListener("beforeprint", akhiri);
  // Posisi karakter baru benar setelah fontnya siap.
  document.fonts.ready.then(() => {
    if (!selesai) io.observe(samar);
  });
}
