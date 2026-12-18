import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://sergisantana.github.io",
  base: "/CV",
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
});
