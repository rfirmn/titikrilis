/**
 * Perilaku navigasi. Gerak (spesifikasi bagian 1): desktop = hanya lebar badan takik, ponsel = tinggi panel (60 ke 452),
 * 320 ms `singkap`; gerak dikurangi = ganti keadaan seketika.
 * - Desktop: terbuka saat kursor masuk badan takik, saat tombol diklik, atau saat fokus papan tik masuk.
 *   Esc menutup. Tutup 120 ms setelah kursor keluar (kecuali dikunci oleh klik).
 * - Ponsel: tombol Menu/Tutup membuka dan menutup panel; memilih tautan menutupnya.
 * - Menu tertutup: `inert` + disembunyikan CSS, jadi tidak bisa difokus.
 */
import { SINGKAP, DURASI, gerakDikurangi } from "./gerak";

const kepala = document.querySelector<HTMLElement>("[data-navigasi]");
const tepi = kepala?.querySelector<HTMLElement>(".navigasi__tepi");
const tombol = kepala?.querySelector<HTMLButtonElement>(".navigasi__tombol");
const menu = kepala?.querySelector<HTMLElement>(".navigasi__menu");
const badan = kepala?.querySelector<HTMLElement>(".takik-tepi__badan") ?? null;
const teksTombol = kepala?.querySelector<HTMLElement>("[data-label-tombol]");

if (kepala && tepi && tombol && menu) {
  const ponsel = window.matchMedia("(max-width: 767.98px)");
  const JEDA_TUTUP = 120;
  let kunci = false; // dibuka lewat klik: tetap terbuka walau kursor keluar
  let pewaktu: number | undefined;

  const terbuka = () => tombol.getAttribute("aria-expanded") === "true";
  let anim: Animation | null = null;

  function bersihkan() {
    anim?.cancel();
    anim = null;
    kepala!.removeAttribute("data-bergerak");
    for (const el of [tepi!, badan, menu!] as (HTMLElement | null)[]) el?.removeAttribute("style");
  }

  function atur(buka: boolean, animasi = true) {
    window.clearTimeout(pewaktu);
    const berubah = terbuka() !== buka;
    // Ukur sebelum apa pun berubah (juga bila gerakan sebelumnya masih berjalan)
    const lebarAwal = badan ? badan.getBoundingClientRect().width : 0;
    const tinggiBadanAwal = badan ? badan.getBoundingClientRect().height : 0;
    const bawahAwal = tepi!.getBoundingClientRect().bottom;
    bersihkan();
    tombol!.setAttribute("aria-expanded", String(buka));
    menu!.inert = !buka;
    if (teksTombol) teksTombol.textContent = buka ? tombol!.dataset.teksTutup ?? "Tutup" : tombol!.dataset.teksBuka ?? "Menu";
    if (!buka) kunci = false;

    const gerak = animasi && berubah && !gerakDikurangi();
    if (!gerak) {
      kepala!.toggleAttribute("data-terbuka", buka);
      return;
    }
    const opsi = { duration: DURASI.takik, easing: SINGKAP };
    if (ponsel.matches && badan) {
      // Tinggi panel 60 <-> terbuka. Badan di-overflow hidden selama bergerak.
      badan.style.overflow = "hidden";
      kepala!.setAttribute("data-terbuka", "");
      if (buka) {
        const akhir = badan.getBoundingClientRect().height;
        anim = badan.animate([{ height: `${bawahAwal}px` }, { height: `${akhir}px` }], opsi);
        anim.onfinish = bersihkan;
      } else {
        // tata letak terbuka dipertahankan sampai panel kembali setinggi 60
        anim = badan.animate([{ height: `${tinggiBadanAwal}px` }, { height: "60px" }], { ...opsi, fill: "forwards" });
        anim.onfinish = () => {
          bersihkan();
          if (!terbuka()) kepala!.removeAttribute("data-terbuka");
        };
      }
      return;
    }
    // Desktop: hanya lebar badan takik; menu menyerap selisih lebar supaya logo dan tombol tidak bergeser
    kepala!.toggleAttribute("data-terbuka", buka);
    if (!badan) return;
    const akhir = badan.getBoundingClientRect().width;
    if (Math.abs(akhir - lebarAwal) < 1) return;
    kepala!.setAttribute("data-bergerak", "");
    badan.style.overflow = "hidden";
    menu!.style.cssText = "flex: 1 1 0; min-width: 0; overflow: hidden;";
    menu!.animate([{ opacity: buka ? 0 : 1 }, { opacity: buka ? 1 : 0 }], { ...opsi, fill: "both" });
    anim = badan.animate([{ width: `${lebarAwal}px` }, { width: `${akhir}px` }], opsi);
    anim.onfinish = bersihkan;
  }

  atur(false, false);

  const adaFokusPapanTik = () => tepi.contains(document.activeElement) && document.activeElement?.matches(":focus-visible");

  tepi.addEventListener("pointerenter", (e) => {
    if (ponsel.matches || e.pointerType === "touch") return;
    window.clearTimeout(pewaktu);
    if (!terbuka()) atur(true);
  });
  tepi.addEventListener("pointerleave", (e) => {
    if (ponsel.matches || e.pointerType === "touch" || kunci) return;
    window.clearTimeout(pewaktu);
    pewaktu = window.setTimeout(() => {
      if (!adaFokusPapanTik()) atur(false);
    }, JEDA_TUTUP);
  });

  tombol.addEventListener("click", () => {
    if (!terbuka()) {
      atur(true);
      kunci = true;
    } else if (!kunci && !ponsel.matches) {
      kunci = true; // sudah terbuka karena kursor: klik mengunci
    } else {
      atur(false);
    }
  });

  tepi.addEventListener("focusin", (e) => {
    if (ponsel.matches) return;
    if (!terbuka() && (e.target as HTMLElement).matches(":focus-visible")) atur(true);
  });
  tepi.addEventListener("focusout", (e) => {
    const ke = e.relatedTarget as Node | null;
    if (ke && !tepi.contains(ke) && terbuka()) atur(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !terbuka()) return;
    const didalam = tepi.contains(document.activeElement);
    atur(false);
    if (didalam) tombol.focus();
  });

  document.addEventListener("pointerdown", (e) => {
    if (terbuka() && !tepi.contains(e.target as Node)) atur(false);
  });

  menu.addEventListener("click", (e) => {
    if ((e.target as Element).closest("a") && ponsel.matches) atur(false);
  });

  ponsel.addEventListener("change", () => atur(false, false));
}
