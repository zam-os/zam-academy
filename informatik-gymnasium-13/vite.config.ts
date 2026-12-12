import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/informatik-gymnasium-13/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/informatik-gymnasium-13/",
  plugins: [viteSingleFile()],
  server: {
    port: 5387,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
