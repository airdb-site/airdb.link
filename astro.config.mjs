import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [sitemap({ filter: (url) => new URL(url).pathname !== "/" })],
  site: "https://airdb.link",
  output: "static",
  publicDir: "static",
});
