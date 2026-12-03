import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/informatik-mittelschule-9/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/informatik-mittelschule-9/",
  plugins: [viteSingleFile()],
  server: {
    port: 5332,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
