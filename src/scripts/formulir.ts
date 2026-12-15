import { gerakDikurangi } from "./gerak";

// Formulir alamat: hanya validasi. Tanpa jaringan, tanpa penyimpanan.
const KOSONG = "Masukkan alamat web aplikasi Anda.";
const FORMAT = "Alamat belum lengkap. Contoh: https://aplikasianda.example";
const BENAR = "Pengiriman belum dibuka. Alamat ini tidak dikirim atau disimpan.";

function valid(nilai: string): boolean {
  const s = nilai.trim();
  if (/\s/.test(s)) return false;
  const m = /^(?:https?:\/\/)?([^\/?#]+)(?:[\/?#].*)?$/i.exec(s);
  if (!m) return false;
  const host = m[1].replace(/:\d+$/, "");
  return /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/i.test(host) && host.length <= 253;
}

const form = document.querySelector<HTMLFormElement>("[data-formulir]");
if (form) {
  const input = form.querySelector<HTMLInputElement>("#alamat-aplikasi")!;
  const pesan = form.querySelector<HTMLElement>("[data-pesan]")!;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    let galat = "";
    if (!v) galat = KOSONG;
    else if (!valid(v)) galat = FORMAT;
    input.setAttribute("aria-invalid", galat ? "true" : "false");
    pesan.textContent = galat || BENAR;
    pesan.classList.toggle("galat", !!galat);
    // Pesan muncul 180 ms easeOut (gerak dikurangi: seketika)
    if (!gerakDikurangi()) pesan.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
    if (galat) input.focus();
  });
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") input.setAttribute("aria-invalid", "false");
  });
}
