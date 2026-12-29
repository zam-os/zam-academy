import type { Level } from "../model/types";

/** Where this app is served; every ZAM card about it cites a lesson here. */
export const ZAM_ACADEMY_APP_URL =
	"https://academy.zam-os.org/politik-mittelschule-6/";

/** The ZAM cell that keeps what this app teaches (cell.json in this folder). */
export const ZAM_CELL_ID = "zam-academy:politik-mittelschule-6";
export const ZAM_CELL_TITLE =
	"Geschichte/Politik/Geographie 6 Mittelschule (ZAM Academy)";

/**
 * The link a ZAM card cites for a lesson. Lesson ids are a public contract:
 * renaming one breaks every card that cites it.
 */
export function lessonLink(lessonId: string): string {
	return `${ZAM_ACADEMY_APP_URL}#lesson=${encodeURIComponent(lessonId)}`;
}

/** What the learner says to their agent in ZAM to take the cell. */
export function zamEnrolRequest(): string {
	return `Nimm mich in die Zelle „${ZAM_CELL_TITLE}“ auf.`;
}

export interface ParsedTrainingDeepLink {
	lessonId?: string;
	level?: Level;
}

/**
 * Reads `#lesson=<lesson id>` (as ZAM cards cite it), optionally with
 * `level=1|2` from older links, from the URL hash or query.
 */
export function parseTrainingDeepLink(
	hash: string,
	search = "",
): ParsedTrainingDeepLink {
	const result: ParsedTrainingDeepLink = {};
	const cleanHash = hash.startsWith("#") ? hash.slice(1) : hash;
	const cleanSearch = search.startsWith("?") ? search.slice(1) : search;
	const combined = [cleanHash, cleanSearch].filter(Boolean).join("&");
	if (!combined) return result;

	const params = new URLSearchParams(combined);
	const rawLesson = params.get("lesson")?.trim();
	if (rawLesson && /^[a-z0-9-]{1,64}$/.test(rawLesson)) {
		result.lessonId = rawLesson;
	}
	const rawLevel = params.get("level")?.trim();
	if (rawLevel === "1" || rawLevel === "2") {
		result.level = Number(rawLevel) as Level;
	}
	return result;
}

/** Strips legacy lesson/level query parameters while keeping any unrelated ones. */
export function trainingBaseUrl(pathname: string, search = ""): string {
	const params = new URLSearchParams(
		search.startsWith("?") ? search.slice(1) : search,
	);
	params.delete("lesson");
	params.delete("level");
	params.delete("step");
	const rest = params.toString();
	return rest ? `${pathname}?${rest}` : pathname;
}
