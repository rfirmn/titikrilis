/**
 * Perilaku navigasi (tahap 2a: tanpa transisi; hanya mengganti keadaan).
 * - Desktop: terbuka saat kursor masuk badan takik, saat tombol diklik, atau saat fokus papan tik masuk.
 *   Esc menutup. Tutup 120 ms setelah kursor keluar (kecuali dikunci oleh klik).
 * - Ponsel: tombol Menu/Tutup membuka dan menutup panel; memilih tautan menutupnya.
 * - Menu tertutup: `inert` + disembunyikan CSS, jadi tidak bisa difokus.
 */
const kepala = document.querySelector<HTMLElement>("[data-navigasi]");
const tepi = kepala?.querySelector<HTMLElement>(".navigasi__tepi");
const tombol = kepala?.querySelector<HTMLButtonElement>(".navigasi__tombol");
const menu = kepala?.querySelector<HTMLElement>(".navigasi__menu");
const teksTombol = kepala?.querySelector<HTMLElement>("[data-label-tombol]");

if (kepala && tepi && tombol && menu) {
  const ponsel = window.matchMedia("(max-width: 767.98px)");
  const JEDA_TUTUP = 120;
  let kunci = false; // dibuka lewat klik: tetap terbuka walau kursor keluar
  let pewaktu: number | undefined;

  const terbuka = () => kepala.hasAttribute("data-terbuka");

  function atur(buka: boolean) {
    window.clearTimeout(pewaktu);
    kepala!.toggleAttribute("data-terbuka", buka);
    tombol!.setAttribute("aria-expanded", String(buka));
    menu!.inert = !buka;
    if (teksTombol) teksTombol.textContent = buka ? tombol!.dataset.teksTutup ?? "Tutup" : tombol!.dataset.teksBuka ?? "Menu";
    if (!buka) kunci = false;
  }

  atur(false);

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

  ponsel.addEventListener("change", () => atur(false));
}
