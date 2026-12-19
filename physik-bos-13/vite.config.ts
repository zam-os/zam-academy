/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/physik-bos-13/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/physik-bos-13/",
  plugins: [viteSingleFile()],
  // Tests read the stylesheet to check the contrast of the colour system.
  test: { css: true, testTimeout: 60_000 },
  server: {
    port: 5426,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
