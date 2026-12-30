// Compiles TypeScript curriculum and studio modules for Node QA scripts.
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export async function loadLessons() {
  const outDir = mkdtempSync(join(tmpdir(), "zam-inf-gym6-lessons-"));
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
            studio: join(root, "src/studio/content/index.ts"),
            tasks: join(root, "src/studio/tasks.ts"),
            rich: join(root, "src/studio/rich.ts"),
          },
          output: { entryFileNames: "[name].mjs", chunkFileNames: "[name].mjs" },
        },
      },
    });
    const read = (name) => import(pathToFileURL(join(outDir, name)).href);
    const { ALL_LESSONS, STAGES } = await read("curriculum.mjs");
    const { STUDIO } = await read("studio.mjs");
    const { makeTask } = await read("tasks.mjs");
    const { plain: richPlain } = await read("rich.mjs");
    return { ALL_LESSONS, STAGES, STUDIO, makeTask, richPlain };
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
}
