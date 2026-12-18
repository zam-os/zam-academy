import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/chemie-bos-13/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/chemie-bos-13/",
  plugins: [viteSingleFile()],
  server: {
    port: 5428,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
