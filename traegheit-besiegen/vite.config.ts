import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/traegheit-besiegen/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/traegheit-besiegen/",
  plugins: [viteSingleFile()],
  server: {
    port: 5434,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
