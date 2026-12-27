/** Where this app is served; every ZAM card about it cites a lesson here. */
export const ZAM_ACADEMY_APP_URL =
	"https://academy.zam-os.org/geschichte-realschule-6/";

/** The ZAM cell that keeps what this app teaches (cell.json in this folder). */
export const ZAM_CELL_ID = "zam-academy:geschichte-realschule-6";

/**
 * The link a ZAM card cites for a lesson. Lesson ids are a public contract:
 * renaming one breaks every card that cites it.
 */
export function lessonLink(lessonId: string): string {
	return `${ZAM_ACADEMY_APP_URL}#lesson=${encodeURIComponent(lessonId)}`;
}

/**
 * Navigation must not resurrect an old query-string lesson after a reload.
 * Links from the time of the two levels still carry "level"; it is dropped.
 */
export function trainingBaseUrl(pathname: string, search: string): string {
	const params = new URLSearchParams(search);
	params.delete("lesson");
	params.delete("level");
	const query = params.toString();
	return `${pathname}${query ? `?${query}` : ""}`;
}

/**
 * Reads `#lesson=<lesson id>` (as ZAM cards cite it) from the URL hash or
 * query. The caller checks that the lesson exists.
 */
export function parseTrainingDeepLink(
	hash: string,
	search = "",
): { lessonId?: string } {
	const params = new URLSearchParams(
		[hash.replace(/^#/, ""), search.replace(/^\?/, "")]
			.filter(Boolean)
			.join("&"),
	);
	const lessonId = params.get("lesson")?.trim();
	return lessonId && /^[a-z0-9-]{1,64}$/.test(lessonId) ? { lessonId } : {};
}
