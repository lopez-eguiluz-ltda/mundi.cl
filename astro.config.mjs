// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://www.mundi.cl",

  // Astro 7 usa 'jsx' por defecto, que elimina los espacios entre elementos en líneas distintas
  compressHTML: true,

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react(), sitemap()],
});
