import { defineConfig } from "vite";

export default defineConfig({
  base: "/Personal_Website/",
  esbuild: {
    jsx: "automatic"
  },
  build: {
    outDir: "dist"
  }
});
