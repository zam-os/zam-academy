export const ZAM_ACADEMY_APP_URL =
	"https://academy.zam-os.org/franzoesisch-gymnasium-5/";
export const ZAM_CELL_ID = "zam-academy:franzoesisch-gymnasium-5";
export const lessonLink = (id: string): string =>
	`${ZAM_ACADEMY_APP_URL}#lesson=${encodeURIComponent(id)}`;

/** Navigation must not resurrect an old query-string lesson or level after a reload. */
export function trainingBaseUrl(pathname: string, search: string): string {
	const params = new URLSearchParams(search);
	params.delete("lesson");
	params.delete("level");
	const query = params.toString();
	return `${pathname}${query ? `?${query}` : ""}`;
}

/** Old links carrying &level=1 or &level=2 still open their lesson. */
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
