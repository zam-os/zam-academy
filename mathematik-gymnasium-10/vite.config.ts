import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/mathematik-gymnasium-10/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/mathematik-gymnasium-10/",
  plugins: [viteSingleFile()],
  server: {
    port: 5339,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
