/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/super-eltern/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/super-eltern/",
  plugins: [viteSingleFile()],
  // A lab test reads the stylesheet rule that hides questions that do not apply.
  test: { css: true },
  server: {
    port: 5433,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
