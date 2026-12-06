import { defineConfig } from "vitest/config";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/franzoesisch-gymnasium-11/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/franzoesisch-gymnasium-11/",
  plugins: [viteSingleFile()],
  server: {
    port: 5363,
    strictPort: true,
    open: false,
  },
  // The jsdom file starts slowly; with five workers at once it can miss the start timeout.
  test: { fileParallelism: false },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
