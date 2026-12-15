import { gulirKe } from "./gulir";

/** CTA utama (a[data-cta]) menuju kolom alamat bagian 12 dan memindahkan fokus ke kolomnya. */
const ID = "alamat-aplikasi";

function kolom(): HTMLElement | null {
  const el = document.getElementById(ID);
  if (!el) return null;
  return el.matches("input, textarea, select") ? el : el.querySelector<HTMLElement>("input") ?? el;
}

function fokuskan(): boolean {
  const k = kolom();
  if (!k) return false;
  k.focus({ preventScroll: true });
  return true;
}

document.addEventListener("click", (e) => {
  const a = (e.target as Element | null)?.closest?.("a[data-cta]");
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const tujuan = document.getElementById(ID);
  if (!tujuan) return; // bukan di landing: biarkan tautan membawa ke /#alamat-aplikasi
  e.preventDefault();
  // Gulir ke bagian penutup (judul dan kolom terlihat di bawah navigasi), dengan gerak dan offset yang sama dengan tautan jangkar.
  gulirKe(tujuan.closest("section") ?? tujuan);
  if (location.hash !== `#${ID}`) history.pushState(null, "", `#${ID}`);
  fokuskan();
});

if (location.hash === `#${ID}`) window.addEventListener("load", () => fokuskan(), { once: true });
