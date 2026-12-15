import { gerakDikurangi } from "./gerak";

/**
 * Gulir halus ke bagian (spesifikasi gerak bagian 1): desktop 600 ms, ponsel 400 ms, easeInOut,
 * offset setinggi navigasi (72 / 60 px). Gerakan roda, sentuhan, atau tombol gulir pengguna membatalkannya.
 * Gerak dikurangi: langsung melompat.
 */
const ponsel = () => window.matchMedia("(max-width: 767.98px)").matches;
const offset = () => (ponsel() ? 60 : 72);
const durasi = () => (ponsel() ? 400 : 600);

// easeInOut CSS: cubic-bezier(.42, 0, .58, 1)
function bezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
  const kx = (t: number) => 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3;
  const ky = (t: number) => 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
  return (x) => {
    let a = 0;
    let b = 1;
    for (let i = 0; i < 24; i++) {
      const m = (a + b) / 2;
      if (kx(m) < x) a = m;
      else b = m;
    }
    return ky((a + b) / 2);
  };
}
const easeInOut = bezier(0.42, 0, 0.58, 1);

let batal: (() => void) | null = null;

function posisiTujuan(el: Element): number {
  const maks = document.documentElement.scrollHeight - window.innerHeight;
  const y = el.getBoundingClientRect().top + window.scrollY - offset();
  return Math.max(0, Math.min(maks, y));
}

/** Gulirkan jendela sehingga bagian `el` berada di bawah navigasi. */
export function gulirKe(el: Element): void {
  batal?.();
  const mulai = window.scrollY;
  const akhir = posisiTujuan(el);
  if (gerakDikurangi() || Math.abs(akhir - mulai) < 2) {
    window.scrollTo(0, akhir);
    return;
  }
  const lama = durasi();
  const t0 = performance.now();
  let rafId = 0;
  const peristiwa = ["wheel", "touchstart", "touchmove", "pointerdown", "keydown"] as const;
  const berhenti = () => {
    cancelAnimationFrame(rafId);
    for (const p of peristiwa) window.removeEventListener(p, berhenti);
    if (batal === berhenti) batal = null;
  };
  batal = berhenti;
  for (const p of peristiwa) window.addEventListener(p, berhenti, { passive: true });
  const langkah = (now: number) => {
    const t = Math.min(1, (now - t0) / lama);
    // tujuan dihitung ulang tiap bingkai: tata letak bisa bergeser selama gulir
    const tujuan = t < 1 ? mulai + (posisiTujuan(el) - mulai) * easeInOut(t) : posisiTujuan(el);
    window.scrollTo(0, tujuan);
    if (t < 1) rafId = requestAnimationFrame(langkah);
    else berhenti();
  };
  rafId = requestAnimationFrame(langkah);
}

/** Pindahkan fokus ke bagian tujuan seperti navigasi jangkar bawaan peramban (titik awal fokus papan tik). */
export function fokusKe(el: HTMLElement): void {
  if (el.matches("a[href], button, input, select, textarea, [tabindex]")) {
    el.focus({ preventScroll: true });
    return;
  }
  el.setAttribute("tabindex", "-1");
  el.style.outline = "none";
  el.focus({ preventScroll: true });
  el.addEventListener(
    "blur",
    () => {
      el.removeAttribute("tabindex");
      el.style.outline = "";
    },
    { once: true },
  );
}

function tujuanJangkar(a: HTMLAnchorElement): HTMLElement | null {
  if (a.target && a.target !== "_self") return null;
  let url: URL;
  try {
    url = new URL(a.href, location.href);
  } catch {
    return null;
  }
  if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash || url.hash === "#") return null;
  return document.getElementById(decodeURIComponent(url.hash.slice(1)));
}

document.addEventListener("click", (e) => {
  const a = (e.target as Element | null)?.closest?.("a");
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (a.hasAttribute("data-cta")) return; // ditangani cta.ts
  const tujuan = tujuanJangkar(a);
  if (!tujuan) return;
  e.preventDefault();
  gulirKe(tujuan);
  if (location.hash !== new URL(a.href, location.href).hash) history.pushState(null, "", new URL(a.href, location.href).hash);
  fokusKe(tujuan);
});
