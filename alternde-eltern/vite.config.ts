import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/alternde-eltern/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/alternde-eltern/",
  plugins: [viteSingleFile()],
  server: {
    port: 5436,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
