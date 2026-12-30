/** Where this app is served; every ZAM card about it cites a lesson here. */
export const ZAM_ACADEMY_APP_URL =
  "https://academy.zam-os.org/mathematik-mittelschule-6/";

/** The ZAM cell that keeps what this app teaches (cell.json in this folder). */
export const ZAM_CELL_ID = "zam-academy:mathematik-mittelschule-6";
export const ZAM_CELL_TITLE = "Mathematik 6 Mittelschule (ZAM Academy)";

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
}

/**
 * Reads `#lesson=<lesson id>` (as ZAM cards cite it) from the URL hash or
 * query. The caller checks that the lesson exists. A `level=1|2` from an older
 * link has no meaning any more and is ignored.
 */
export function parseTrainingDeepLink(
  hash: string,
  search = "",
): ParsedTrainingDeepLink {
  const result: ParsedTrainingDeepLink = {};
  const cleanHash = hash.startsWith("#") ? hash.slice(1) : hash;
  const cleanSearch = search.startsWith("?") ? search.slice(1) : search;
  const combined = [cleanSearch, cleanHash].filter(Boolean).join("&");
  if (!combined) return result;

  const params = new URLSearchParams(combined);
  const rawLesson = params.get("lesson")?.trim();
  if (rawLesson && /^[a-z0-9-]{1,64}$/.test(rawLesson)) {
    result.lessonId = rawLesson;
  }
  return result;
}

/** Navigation must not resurrect an old query-string lesson after a reload. */
export function trainingBaseUrl(pathname: string, search: string): string {
  const params = new URLSearchParams(search);
  params.delete("lesson");
  params.delete("level");
  const query = params.toString();
  return `${pathname}${query ? `?${query}` : ""}`;
}
