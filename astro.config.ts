import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://yuarasino.net",
  trailingSlash: "always",
  vite: {
    css: {
      transformer: "lightningcss",
    },
  },
});
