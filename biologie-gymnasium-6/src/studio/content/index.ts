import { LESSONS } from "../../curriculum";
import type { Lesson } from "../../model/types";
import { initialOrder, shuffle } from "../../workshop";
import { fields, xOf, type Panel } from "../scenes/field";
import type { StudioLesson, PlaceRound, Role, PracticeTask } from "../types";
import s1 from "./station-1.json";
import s2 from "./station-2.json";
import s3 from "./station-3.json";
import s4 from "./station-4.json";
import s5 from "./station-5.json";
import s6 from "./station-6.json";
import s7 from "./station-7.json";
import s8 from "./station-8.json";
import s9 from "./station-9.json";

export const guides = [
	...s1,
	...s2,
	...s3,
	...s4,
	...s5,
	...s6,
	...s7,
	...s8,
	...s9,
];
const roles: Role[] = [
	"tool",
	"animal",
	"plant",
	"water",
	"mind",
	"light",
	"body",
];
/** Keep all of the original evidence cards, including their individual feedback. */
function sortRound({ workshop: w, id }: Lesson): PlaceRound {
	const timeline = w.kind === "timeline";
	const labels = timeline
		? w.entries.map((_, i) => String(i + 1))
		: w.categories;
	return {
		kind: "place",
		layout: timeline ? "steps" : "boxes",
		title: w.title,
		prompt: w.instruction,
		zones: labels.map((label, i) => ({ id: String(i), label, role: roles[i] })),
		cards: initialOrder(w, id).map((i) => ({
			id: String(i),
			text: w.entries[i].text,
			zone: String(w.entries[i].target),
			hint: w.entries[i].feedback,
		})),
		done: w.conclusion,
	};
}
function build(lesson: Lesson): StudioLesson {
	const { id, quiz } = lesson;
	const guide = guides.find((g) => g.id === id);
	if (!guide) throw new Error("Missing field notes for " + id);
	const { panels, mark, tip, note, hook } = guide;
	const picture = fields(panels);
	const tasks = guide.tasks as PracticeTask[];
	const options = panels.map(({ label, caption }: Panel, i) => ({
		text: label,
		say: caption,
		at: [xOf(i), 200, 180, 120] as [number, number, number, number],
	}));
	return {
		id,
		picture,
		explore: { kind: "choose", options },
		finalLook: "1 2 3",
		hook: hook + " Öffne die drei Lupen.",
		found: note,
		pieces: panels.map((p, i) => ({
			title: p.label,
			text: p.text,
			look: String(i + 1),
		})),
		rounds: [
			{
				kind: "spot",
				title: "Spurensuche",
				prompt: "Tippe auf das passende Bild.",
				look: "0",
				targets: panels.map(({ label }, i) => ({
					id: String(i + 1),
					x: xOf(i),
					y: 200,
					r: 180,
					w: 120,
					label,
				})),
				calls: shuffle(
					panels.map((p, i) => ({
						target: String(i + 1),
						text: p.ask,
						hint: p.text,
					})),
					id + "-spots",
				),
				done: note,
			},
			sortRound(lesson),
			{
				kind: "mark",
				layout: "notes",
				title: "Zwei passende Notizen",
				prompt: mark.question,
				need: 2,
				segments: shuffle(
					[...mark.right, ...mark.wrong].map((text, i) => ({
						text,
						target: i < 2,
						hint: i < 2 ? "Das passt. Noch eine Notiz fehlt." : mark.hint,
					})),
					id + "-notes",
				),
				done: note,
			},
		],
		tip,
		slips: quiz.wrong.map(() => quiz.explanation) as [string, string],
		practice: [tasks[0], tasks[1], tasks[2]],
		bonus: [tasks[3], tasks[4]],
		jobs: [lesson.tasks[1].prompt, lesson.tasks[2].prompt],
		topic: panels.map((p) => p.label).join(" · "),
		note,
	};
}
export const STUDIO = LESSONS.map(build);
export function studioLesson(id: string) {
	const found = STUDIO.find((l) => l.id === id);
	if (!found) throw new Error("Unknown lesson " + id);
	return found;
}
