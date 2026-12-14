import type { Level, Track } from "../model/types";

/** Where this app is served; every ZAM card about it cites a lesson here. */
export const ZAM_ACADEMY_APP_URL =
  "https://academy.zam-os.org/geographie-gymnasium-12/";

/** The ZAM cell that keeps what this app teaches (cell.json in this folder). */
export const ZAM_CELL_ID = "zam-academy:geographie-gymnasium-12";
export const ZAM_CELL_TITLE = "Geographie 12 Gymnasium (ZAM Academy)";
/** Cards in cell.json; a test keeps this number equal to the cell. */
export const CARD_COUNT = 56;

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
  track?: Track;
}

/**
 * Reads `#lesson=<lesson id>` (as ZAM cards cite it), optionally with
 * `level=1|2`, from the URL hash or query. The caller checks that the
 * lesson exists.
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
  const track = params.get("track");
  if (track === "gA" || track === "eA") result.track = track;
  return result;
}
