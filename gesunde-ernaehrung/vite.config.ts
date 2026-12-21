import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/gesunde-ernaehrung/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/gesunde-ernaehrung/",
  plugins: [viteSingleFile()],
  server: {
    port: 5432,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
