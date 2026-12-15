import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Satu-satunya pengaturan alamat situs: SITE_URL (env atau berkas .env). Boleh kosong (lihat web/ARAHAN_WEB.md).
try {
  process.loadEnvFile(".env");
} catch {
  /* tanpa .env */
}
const SITE_URL = (process.env.SITE_URL ?? "").trim().replace(/\/+$/, "");

export default defineConfig({
  site: SITE_URL || undefined,
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: SITE_URL ? [sitemap()] : [],
});
