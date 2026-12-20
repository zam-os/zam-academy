import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/meister-klarheit-ordnung/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/meister-klarheit-ordnung/",
  plugins: [viteSingleFile()],
  server: {
    port: 5431,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
