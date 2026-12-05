import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/informatik-mittelschule-10/; the single-file build also runs
// offline from the release zip. The SQLite engine (sql.js, WebAssembly) is
// inlined into the page as a data URL by the single-file plugin.
export default defineConfig({
  base: "/informatik-mittelschule-10/",
  plugins: [viteSingleFile()],
  server: {
    port: 5348,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
    chunkSizeWarningLimit: 2000,
  },
});
