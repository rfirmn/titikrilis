// Title/description halaman ketentuan, dibaca dari konten/seo.md (tidak disalin).
import seo from "../konten/seo.md?raw";

const baris = seo.split("\n").filter((l) => l.startsWith("|") && !l.startsWith("| ---") && !l.startsWith("| Halaman"));
const ambil = (halaman: string, slot: string) => {
  const b = baris.map((l) => l.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"))).find((c) => c[1] === halaman && c[2] === slot);
  return b?.[3] ?? "";
};
export const rawSeo: Record<string, { judul: string; deskripsi: string }> = {
  "kebijakan-privasi": { judul: ambil("Kebijakan privasi", "title"), deskripsi: ambil("Kebijakan privasi", "description") },
  "ketentuan-layanan": { judul: ambil("Ketentuan layanan", "title"), deskripsi: ambil("Ketentuan layanan", "description") },
};
