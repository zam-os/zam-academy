import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/wirtschaft-bos-12/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
  base: "/wirtschaft-bos-12/",
  plugins: [viteSingleFile()],
  server: {
    port: 5403,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
