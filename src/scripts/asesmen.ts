// Interaksi jawaban asesmen (bagian 06). Tanpa animasi; transisi menyusul di tahap lain.
const akar = document.querySelector<HTMLElement>("[data-asesmen]");

if (akar) {
  const radio = Array.from(akar.querySelectorAll<HTMLInputElement>("input[data-opsi]"));
  const tanggapan = Array.from(akar.querySelectorAll<HTMLElement>("[data-tanggapan]"));
  const pengumuman = akar.querySelector<HTMLElement>("[data-pengumuman]");

  const tampilkan = (kunci: string, umumkan: boolean): void => {
    akar.dataset.keadaan = kunci;
    let aktif: HTMLElement | null = null;
    for (const t of tanggapan) {
      const cocok = t.dataset.tanggapan === kunci;
      if (cocok) {
        t.setAttribute("data-aktif", "");
        aktif = t;
      } else t.removeAttribute("data-aktif");
    }
    if (umumkan && pengumuman && aktif) {
      const judul = aktif.querySelector(".tanggapan__judul")?.textContent?.trim() ?? "";
      const isi = aktif.querySelector(".tanggapan__isi")?.textContent?.trim() ?? "";
      const label = aktif.querySelector(".tanggapan__status span")?.textContent?.trim() ?? "";
      const status = aktif.querySelector(".tanggapan__status")?.lastElementChild?.textContent?.trim() ?? "";
      pengumuman.textContent = `${judul}. ${isi} ${label}: ${status}.`;
    }
  };

  for (const r of radio) {
    r.addEventListener("change", () => {
      if (r.checked) tampilkan(r.value, true);
    });
  }

  for (const tombol of akar.querySelectorAll<HTMLButtonElement>("[data-ulang]")) {
    tombol.addEventListener("click", () => {
      for (const r of radio) r.checked = false;
      tampilkan("0", true);
      radio[0]?.focus();
    });
  }

  // Muat ulang dengan pilihan yang dipulihkan peramban
  const dipilih = radio.find((r) => r.checked);
  tampilkan(dipilih ? dipilih.value : "0", false);
}
