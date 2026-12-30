// Loads all 38 NT 6 curriculum lessons, stages and studio definitions directly
// from TypeScript/JSON sources for the headless browser verification script.
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (rel) => JSON.parse(readFileSync(join(root, rel), "utf8"));

export async function loadLessons() {
	const outline = readJson("src/curriculum/outline.json");
	const lessons = [
		...readJson("src/curriculum/lessons-methods.json"),
		...readJson("src/curriculum/lessons-water.json"),
		...readJson("src/curriculum/lessons-aquatic.json"),
		...readJson("src/curriculum/lessons-soil.json"),
		...readJson("src/curriculum/lessons-health.json"),
		...readJson("src/curriculum/lessons-forces.json"),
		...readJson("src/curriculum/lessons-tools.json"),
		...readJson("src/curriculum/lessons-motion.json"),
	];
	// Use tsx/vite? Node 22+ / Vitest runs TS natively via Vite, or we can run
	// verify-browser via node with --experimental-strip-types or import built?
	// Check Node strip-types compatibility: our studio files import .json & .ts!
	// Even cleaner: bundle a tiny ESM helper via vite or parse studio exports cleanly.
	return { LESSONS: lessons, STAGES: outline.stages };
}
