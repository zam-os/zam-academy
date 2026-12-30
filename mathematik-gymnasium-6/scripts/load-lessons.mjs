// The lessons are TypeScript. Vite, which builds the app, also turns them into
// a module that the checks in this folder can read.
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export async function loadLessons() {
	const outDir = mkdtempSync(join(tmpdir(), "zam-math-gy6-lessons-"));
	try {
		await build({
			root,
			configFile: false,
			logLevel: "error",
			build: {
				ssr: true,
				outDir,
				rollupOptions: {
					input: {
						curriculum: join(root, "src/curriculum/index.ts"),
						tasks: join(root, "src/studio/tasks.ts"),
						goals: join(root, "tests/witnesses.ts"),
						studio: join(root, "src/studio/content/index.ts"),
					},
					output: { entryFileNames: "[name].mjs", chunkFileNames: "[name].mjs" },
				},
			},
		});
		const read = (name) => import(pathToFileURL(join(outDir, name)).href);
		const { ALL_LESSONS, STAGES } = await read("curriculum.mjs");
		const { STUDIO } = await read("studio.mjs");
		return {
			ALL_LESSONS,
			STAGES,
			STUDIO,
			...(await read("tasks.mjs")),
			...(await read("goals.mjs")),
		};
	} finally {
		rmSync(outDir, { recursive: true, force: true });
	}
}
