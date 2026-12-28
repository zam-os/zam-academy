// What version 0.0 stored: a level, one mark for the sorting task of a lesson
// and the goals of four models. The marks become goals of the new workshop.
import { goalKey } from "../studio/stars";

/** The goals of the former model of a lesson; all of them made it count. */
export const FORMER_MODELS: Record<string, string[]> = {
	"b6-bluete": ["pollination", "fertilization", "fruit"],
	"b6-bestaeubung": ["pollination", "fertilization", "fruit"],
	"b6-keimung": ["dark", "dry", "air"],
	"b6-temperatur": ["bird-cold", "lizard-cold", "lizard-warm"],
	"b6-nahrungsnetz": ["loss", "alternative", "restore"],
};
/** In these lessons the third workshop round is the model of before. */
export const MODEL_ROUND = 3;

export function formerGoals(
	ids: Iterable<string>,
	workshopDone: string[],
	explored: unknown,
): { goals: string[]; whole: (id: string) => boolean } {
	const tried =
		explored && typeof explored === "object" && !Array.isArray(explored)
			? (explored as Record<string, unknown>)
			: {};
	const modelDone = (id: string): boolean => {
		const seen = tried[id];
		return (
			Array.isArray(seen) && FORMER_MODELS[id].every((goal) => seen.includes(goal))
		);
	};
	const goals: string[] = [];
	for (const id of ids)
		for (const round of [1, 2, 3]) {
			const model = id in FORMER_MODELS && round === MODEL_ROUND;
			if (model ? modelDone(id) : workshopDone.includes(id))
				goals.push(goalKey(id, round));
		}
	return {
		goals,
		whole: (id) =>
			workshopDone.includes(id) && (!(id in FORMER_MODELS) || modelDone(id)),
	};
}
