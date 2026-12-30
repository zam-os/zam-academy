import { ALL_LESSONS } from "../../curriculum";
import { fmt } from "../../exercises/format";
import type { StudioLesson } from "../types";
import { draw } from "../scenes/river";
import { stops } from "./stops";

/** The short version and the full lesson share quiz, model, lab goals and rule. */
export const STUDIO: StudioLesson[] = ALL_LESSONS.map<StudioLesson>(({ id, lab }) => {
	const {
		topic,
		hook,
		calls,
		captions,
		transfer,
		tip,
		slips,
		job,
		start,
		sample,
		points,
		hints,
		note,
	} = stops[id];
	const read: StudioLesson["read"] = (_, results) =>
		lab.readouts

			.map(({ key, label, unit, digits }) => {
				const value = results[key];
				const shown =
					typeof value === "number"
						? (Math.abs(value - Number(value.toFixed(digits ?? 3))) > 1e-10
								? "≈ "
								: "") + fmt(value, digits ?? 3)
						: value;
				return `${label}: ${shown}${unit ? " " + unit : ""}`;
			})
			.join(" · ");
	const order = (i: number) => ({ hint: hints[i], done: "Das passt!" });
	const plan: StudioLesson["plan"] = {};
	if (lab.kind === "share-anteile") {
		plan.num = 3;
		plan.den = 8;
	}
	return {
		id,
		topic,
		hook,
		picture: { label: topic, art: (look) => draw(lab.kind, Number(look), id) },
		explore: { calls, captions },
		finalLook: "2",
		found: note,
		pieces: [
			{ title: calls[0], text: captions[1], look: "1" },
			{ title: calls[1], text: captions[2], look: "2" },
			{ title: "So rechnest du weiter", text: transfer, look: "2" },
		],
		read,
		orders: [order(0), order(1), order(2)],
		tip,
		slips,
		job,
		start,
		sample,
		points,
		plan,
		note,
	};
});
const byId = new Map(STUDIO.map((row) => [row.id, row]));
export function studioLesson(id: string): StudioLesson {
	const row = byId.get(id);
	if (!row) throw Error(`Keine Lektion für ${id}`);
	return row;
}
