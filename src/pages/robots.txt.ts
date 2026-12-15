import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const baris = ["User-agent: *", "Allow: /"];
  if (site) baris.push("", `Sitemap: ${new URL("sitemap-index.xml", site).href}`);
  return new Response(baris.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
