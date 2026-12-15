/**
 * Util gerak bersama, sengaja tipis. Motion tiap bagian dibuat di skrip bagian itu sendiri.
 * Sumber: design/SPESIFIKASI_GERAK.md (singkap = cubic-bezier(.22,1,.36,1)).
 */

/** Easing `singkap`, sama dengan variabel CSS --ease-singkap. */
export const SINGKAP = "cubic-bezier(0.22, 1, 0.36, 1)";
export const SINGKAP_TITIK = [0.22, 1, 0.36, 1] as const;

/** Durasi baku (ms) dari spesifikasi gerak. */
export const DURASI = {
  takik: 320,
  muncul: 650,
  jedaAnak: 80,
} as const;

export type PemantauGerak = (dikurangi: boolean) => void;

const KUERI = "(prefers-reduced-motion: reduce)";

function kueri(): MediaQueryList | null {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia(KUERI) : null;
}

/** Nilai prefers-reduced-motion saat ini. */
export function gerakDikurangi(): boolean {
  return kueri()?.matches ?? false;
}

/**
 * Berlangganan perubahan prefers-reduced-motion (juga saat berubah ketika halaman terbuka).
 * `pemantau` dipanggil sekali segera dengan nilai saat ini, lalu tiap kali berubah.
 * Mengembalikan fungsi untuk berhenti berlangganan.
 */
export function pantauGerakDikurangi(pemantau: PemantauGerak): () => void {
  const mq = kueri();
  if (!mq) {
    pemantau(false);
    return () => {};
  }
  const saatBerubah = (e: MediaQueryListEvent) => pemantau(e.matches);
  pemantau(mq.matches);
  mq.addEventListener("change", saatBerubah);
  return () => mq.removeEventListener("change", saatBerubah);
}

/** Opsi WAAPI siap pakai; durasi 0 bila gerak dikurangi. */
export function opsiAnimasi(durasi: number, tambahan: KeyframeAnimationOptions = {}): KeyframeAnimationOptions {
  return { duration: gerakDikurangi() ? 0 : durasi, easing: SINGKAP, fill: "both", ...tambahan };
}
