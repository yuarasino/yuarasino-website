import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://yuarasino.net",
  trailingSlash: "always",
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "M PLUS U",
      subsets: ["latin", "japanese"],
      weights: ["400 700"],
      styles: ["normal"],
      cssVariable: "--font-m-plus-u",
    },
  ],
  vite: {
    css: {
      transformer: "lightningcss",
    },
  },
});
