import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/gesunder-koerper/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/gesunder-koerper/",
  plugins: [viteSingleFile()],
  server: {
    port: 5435,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
