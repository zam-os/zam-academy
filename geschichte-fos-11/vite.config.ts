import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/geschichte-fos-11/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/geschichte-fos-11/",
  plugins: [viteSingleFile()],
  server: {
    port: 5367,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
