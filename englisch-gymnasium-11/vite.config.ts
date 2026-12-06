import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Served at https://academy.zam-os.org/englisch-gymnasium-11/; the
// single-file build also runs offline from the release zip.
export default defineConfig({
	base: "/englisch-gymnasium-11/",
	plugins: [viteSingleFile()],
	server: {
		port: 5361,
		strictPort: true,
		open: false,
	},
	build: {
		outDir: "dist",
		emptyOutDir: true,
		target: "es2022",
	},
});
