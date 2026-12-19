import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/deutsch-fos-11/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
	base: "/deutsch-fos-11/",
	plugins: [viteSingleFile()],
	server: {
		port: 5368,
		strictPort: true,
		open: false,
	},
	build: {
		outDir: "dist",
		emptyOutDir: true,
		target: "es2022",
	},
});
