import { defineConfig } from "vite";

export default defineConfig({
  base: "/Personal-Website/",
  esbuild: {
    jsx: "automatic"
  },
  build: {
    outDir: "dist"
  }
});
