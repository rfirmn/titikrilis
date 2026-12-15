// FAQ: tombol + aria-expanded. Tanpa skrip semua jawaban terbaca.
document.querySelectorAll<HTMLElement>("[data-butir]").forEach((butir) => {
  const tombol = butir.querySelector<HTMLButtonElement>("[data-tombol]");
  if (!tombol) return;
  const atur = (buka: boolean) => {
    butir.classList.toggle("buka", buka);
    tombol.setAttribute("aria-expanded", String(buka));
  };
  atur(butir.classList.contains("buka"));
  tombol.addEventListener("click", () => atur(tombol.getAttribute("aria-expanded") !== "true"));
});
