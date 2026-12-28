import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { normalise } from "../src/practice";
import { STUDIO, studioLesson } from "../src/studio/content";
import { optionsOf, solves } from "../src/studio/engine";
import { plain } from "../src/studio/rich";
import {
	FRANCE_CITIES,
	FRANCE_RIVERS,
	type MapPoint,
} from "../src/studio/scenes/map";
import {
	BONUS_TASKS,
	bonusTasks,
	isBonus,
	requiredTasks,
	taskRow,
} from "../src/studio/stars";
import { dateLabel, MONTHS, numberWord, spokenTime } from "../src/studio/tools";
import type {
	ChoiceTask,
	PracticeTask,
	TapTask,
	TypeTask,
} from "../src/studio/types";
import type { Lesson } from "../src/types";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const clean = (text: string): string =>
	plain(text).replace(/\u00a0/g, " ").replace(/^~/, "").trim();

const ALL_BONUS = LESSONS.flatMap((lesson) =>
	bonusTasks(lesson).map((task, index) => ({
		key: `${lesson.id}:${task.id}`,
		lesson,
		task,
		index,
	})),
);
const EXTRA_REQUIRED = LESSONS.map((lesson) => {
	const task = requiredTasks(lesson)[3];
	return { key: `${lesson.id}:${task.id}`, lesson, task };
});

function onlyOption(
	task: ChoiceTask,
	fits: (option: string) => boolean,
): string {
	const options = [task.answer, ...task.wrong];
	const hits = options.filter((o) => fits(clean(o)));
	expect(hits, `${task.id}: ${task.question}`).toHaveLength(1);
	return hits[0];
}
function matchingIndices(
	task: TapTask,
	fits: (segment: string, i: number) => boolean,
): number[] {
	return task.segments.flatMap((segment, i) =>
		fits(clean(segment), i) ? [i] : [],
	);
}
function lineDistance(p: MapPoint, points: readonly MapPoint[]): number {
	return Math.min(
		...points.slice(1).map((b, i) => {
			const a = points[i];
			const dx = b[0] - a[0];
			const dy = b[1] - a[1];
			const t = Math.max(
				0,
				Math.min(
					1,
					((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy),
				),
			);
			return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
		}),
	);
}

const SMALL_WORDS = new Set(
	"welche welchem welcher welches warum wieso wozu wohin woran worauf womit wird werden sind sein eine einen einem einer eines dass damit nicht aber auch oder denn weil nach über unter durch beim ohne bitte frage satz form wort wörter auf französisch deutsch richtig falsch stimmt passt steht heißt bedeutet".split(
		" ",
	),
);
const topicWords = (t: PracticeTask): Set<string> => {
	const right =
		t.kind === "choice"
			? [t.answer]
			: t.kind === "type"
				? [t.answers[0]]
				: t.answers.map((i) => t.segments[i]);
	return new Set(
		[t.question, ...right]
			.join(" ")
			.replace(/[*\u00ad~]/g, "")
			.toLowerCase()
			.split(/[^a-zäöüßéèêëàâùûüîïôçœ0-9]+/)
			.filter((w) => /^\d+$/.test(w) || (w.length > 3 && !SMALL_WORDS.has(w)))
			.map((w) => w.slice(0, 6)),
	);
};

/* ---------- 1. Independent rule, morphology, tools & map checks ---------- */
type RuleCheck = (task: PracticeTask) => void;

const RULE_CHECKED: Record<string, RuleCheck> = {
	"f6-2-sons:b1": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("/ɔ̃/");
		const hits = matchingIndices(tap, (seg) =>
			/on(?![aeiouyéèêàîïôùûün])/i.test(seg),
		);
		expect(hits).toEqual(tap.answers);
	},
	"f6-2-sons:b2": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(c, (o) => {
				const [first, second] = o.split(/\s*–\s*/);
				return /é/.test(first ?? "") && /è/.test(second ?? "");
			}),
		).toBe(c.answer);
	},
	"f6-2-classe:b1": (task) => {
		const tap = task as TapTask;
		expect(matchingIndices(tap, (seg) => /ez\s*!$/.test(seg))).toEqual(
			tap.answers,
		);
	},
	"f6-2-classe:b2": (task) => {
		const c = task as ChoiceTask;
		const stem = /\*([a-zàâçéèêëîïôùûü]+)er\*/i.exec(c.question)?.[1] ?? "";
		const imp = `${stem.replace(/ét$/, "èt")}e`;
		expect(
			onlyOption(
				c,
				(o) =>
					!/^tu\b/i.test(o) && o.toLocaleLowerCase("fr").startsWith(`${imp} `),
			),
		).toBe(c.answer);
	},
	"f6-2-nombres:b1": (task) => {
		const c = task as ChoiceTask;
		const word = /\*([a-z -]+)\*/i.exec(c.question)?.[1] ?? "";
		const n = Array.from({ length: 101 }, (_, i) => i).find(
			(i) => numberWord(i) === word,
		);
		expect(n).toBe(78);
		expect(onlyOption(c, (o) => o === String(n))).toBe(c.answer);
	},
	"f6-2-nombres:b2": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(tap, (seg) =>
				numberWord(Number(seg)).startsWith("quatre-vingt"),
			),
		).toEqual(tap.answers);
	},
	"f6-2-articles:b1": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(tap, (seg) => /^[aeiouyéèêàh]/i.test(seg)),
		).toEqual(tap.answers);
	},
	"f6-2-animaux:b1": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(tap, (seg) => /\b(?:animals|cadeaus)\b/.test(seg)),
		).toEqual(tap.answers);
	},
	"f6-2-animaux:b2": (task) => {
		const t = task as TypeTask;
		const noun = /\*un ([a-z]+al)\*/i.exec(t.question)?.[1] ?? "";
		expect(noun).toBe("cheval");
		expect(solves(t, noun.replace(/al$/, "aux"))).toBe(true);
		expect(solves(t, `${noun}s`)).toBe(false);
	},
	"f6-2-accord:b1": (task) => {
		const tap = task as TapTask;
		// maison (f.) requires blanche (not blanc); grand/grande precedes the noun (grandes places).
		expect(
			matchingIndices(
				tap,
				(seg) => seg === "une maison blanc" || seg === "des places grandes",
			),
		).toEqual(tap.answers);
	},
	"f6-2-accord:b2": (task) => {
		const c = task as ChoiceTask;
		// un sac (m.): size before noun (petit), colour after noun (vert).
		expect(onlyOption(c, (o) => /\bun petit sac vert\b/.test(o))).toBe(
			c.answer,
		);
	},
	"f6-2-demonstratifs:b1": (task) => {
		const tap = task as TapTask;
		// ce before silent h (hôtel) is wrong; cet before feminine consonant noun (rue) is wrong.
		expect(
			matchingIndices(
				tap,
				(seg) => /^ce h/i.test(seg) || /^cet rue$/i.test(seg),
			),
		).toEqual(tap.answers);
	},
	"f6-2-demonstratifs:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Ces hôtels sont grands.")).toBe(true);
		expect(solves(t, "Cet hôtels sont grands.")).toBe(false);
		expect(solves(t, "Ces hôtel est grand.")).toBe(false);
	},
	"f6-2-maison:b1": (task) => {
		const c = task as ChoiceTask;
		const noun = /\*l’([a-zàâçéèêëîïôùûüœ]+)\*/i.exec(c.question)?.[1] ?? "";
		expect(noun).toBe("hôtel");
		expect(
			onlyOption(c, (o) => new RegExp(`à l’${noun}\\.?$`, "i").test(o)),
		).toBe(c.answer);
	},
	"f6-2-fiche:b2": (task) => {
		const t = task as TypeTask;
		const day = Number(/den (\d+)\./.exec(t.question)?.[1]);
		expect(day).toBe(5);
		expect(solves(t, dateLabel(day, MONTHS.indexOf("avril")))).toBe(true);
		expect(solves(t, "le 5er avril")).toBe(false);
	},
	"f6-2-er:b1": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(tap, (seg) => /\b\w+(?:e|es|ent)$/.test(seg)),
		).toEqual(tap.answers);
	},
	"f6-2-er:b2": (task) => {
		const c = task as ChoiceTask;
		expect(onlyOption(c, (o) => /^Elles \w+ent\b/.test(o))).toBe(c.answer);
	},
	"f6-2-er-ecriture:b1": (task) => {
		const c = task as ChoiceTask;
		const stem = /\*([a-z]+)cer\*/i.exec(c.question)?.[1]?.toLowerCase() ?? "";
		expect(stem).toBe("lan");
		expect(onlyOption(c, (o) => o === `nous ${stem}çons`)).toBe(c.answer);
	},
	"f6-2-er-ecriture:b2": (task) => {
		const tap = task as TapTask;
		expect(matchingIndices(tap, (seg) => !/(?:ons|ez)$/.test(seg))).toEqual(
			tap.answers,
		);
	},
	"f6-2-re:b2": (task) => {
		const tap = task as TapTask;
		const piece = studioLesson("f6-2-re").pieces[0];
		const chips = piece.kind === "text" ? (piece.chips ?? []).flat().map((c) => c.text).join(" ") : "";
		expect(chips).toContain("j’attend**s**");
		expect(chips).toContain("tu attend**s**");
		expect(matchingIndices(tap, (seg) => seg === "je" || seg === "tu")).toEqual(
			tap.answers,
		);
	},
	"f6-2-aller-faire:b1": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(tap, (seg) => /\b(?:faisons|faites)\b/.test(seg)),
		).toEqual(tap.answers);
	},
	"f6-2-aller-faire:b2": (task) => {
		const c = task as ChoiceTask;
		expect(onlyOption(c, (o) => /^On fait .* on va /.test(o))).toBe(c.answer);
	},
	"f6-2-questions:b1": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(
				tap,
				(seg) =>
					!/(?:^|\s)(?:où|comment|quel|quand|pourquoi)(?:\s|\?|$)/i.test(seg),
			),
		).toEqual(tap.answers);
	},
	"f6-2-questions:b2": (task) => {
		const c = task as ChoiceTask;
		expect(onlyOption(c, (o) => /^Où est-ce que Sam habite \?$/.test(o))).toBe(
			c.answer,
		);
	},
	"f6-2-quel:b1": (task) => {
		const c = task as ChoiceTask;
		expect(onlyOption(c, (o) => /^Où habite Sam \?$/.test(o))).toBe(c.answer);
	},
	"f6-2-quel:b2": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(
				tap,
				(seg) =>
					/^Quel jour|^Quels livres|^Quelles langues/.test(seg),
			),
		).toEqual(tap.answers);
	},
	"f6-2-negation:b1": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(
				tap,
				(seg) =>
					/\bpas (?:un|une|des)\b/i.test(seg) ||
					/\bne [aeiouyéèêà]/i.test(seg),
			),
		).toEqual(tap.answers);
	},
	"f6-2-negation-suite:b1": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(tap, (seg) => /\bpas (?:plus|jamais|rien)\b/.test(seg)),
		).toEqual(tap.answers);
	},
	"f6-2-objets:b1": (task) => {
		const tap = task as TapTask;
		const cities = new Set(Object.keys(FRANCE_CITIES));
		expect(
			matchingIndices(tap, (seg) => {
				const target = /(?:^|\s)à ([A-ZÉ][a-zàâçéèê]+)/.exec(seg)?.[1];
				return Boolean(target && !cities.has(target));
			}),
		).toEqual(tap.answers);
	},
	"f6-2-objets-directs:b1": (task) => {
		const tap = task as TapTask;
		// Pronoun before aller instead of infinitive, or unelided le before vowel.
		expect(
			matchingIndices(
				tap,
				(seg) =>
					/\b(?:le|la|les) (?:vais|vas|va|allons|allez|vont)\b/.test(seg) ||
					/\b(?:le|la) [aeiouyéèêàh]/i.test(seg),
			),
		).toEqual(tap.answers);
	},
	"f6-2-objets-directs:b2": (task) => {
		const c = task as ChoiceTask;
		expect(onlyOption(c, (o) => /\bveut le prendre\.$/.test(o))).toBe(
			c.answer,
		);
	},
	"f6-2-vouloir-pouvoir:b1": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(
				tap,
				(seg) =>
					!/\b(?:veux|pouvons|veulent|pourrait) [a-zàâçéèê]+(?:er|ir|re)\b/.test(
						seg,
					),
			),
		).toEqual(tap.answers);
	},
	"f6-2-ecole:b1": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(
				tap,
				(seg) => seg === "nous écrivons" || seg === "ils écrivent",
			),
		).toEqual(tap.answers);
	},
	"f6-2-ecole:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Ils écrivent une carte.")).toBe(true);
		expect(solves(t, "Elles écrivent une carte.")).toBe(true);
		expect(solves(t, "Ils écrient une carte.")).toBe(false);
	},
	"f6-2-loisirs:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Il prend le bus.")).toBe(true);
		expect(solves(t, "Il prends le bus.")).toBe(false);
	},
	"f6-2-loisirs:b2": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(
				tap,
				(seg) => !/\bprenent\b|\bIl prends\b/.test(seg),
			),
		).toEqual(tap.answers);
	},
	"f6-2-heures:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, `Il est ${spokenTime(3, 30)}.`)).toBe(true);
		expect(solves(t, "Il est trois heures et quart.")).toBe(false);
	},
	"f6-2-heures:b2": (task) => {
		const c = task as ChoiceTask;
		const spoken = spokenTime(15, 45);
		expect(spoken).toBe("quatre heures moins le quart");
		expect(
			onlyOption(c, (o) => o.includes("15 h 45") && o.includes(spoken)),
		).toBe(c.answer);
	},
	"f6-2-futur:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Nous n’allons pas travailler.")).toBe(true);
		expect(solves(t, "Nous n'allons pas travailler")).toBe(true);
		expect(solves(t, "Nous ne allons pas travailler.")).toBe(false);
	},
	"f6-2-futur:b2": (task) => {
		const c = task as ChoiceTask;
		expect(onlyOption(c, (o) => /\bpour [a-z]+er\b/.test(o))).toBe(c.answer);
	},
	"f6-2-france:b1": (task) => {
		const tap = task as TapTask;
		const riverOf = (city: string): string | undefined =>
			Object.entries(FRANCE_RIVERS).find(
				([, pts]) =>
					city in FRANCE_CITIES &&
					lineDistance(
						FRANCE_CITIES[city as keyof typeof FRANCE_CITIES],
						pts,
					) < 0.5,
			)?.[0];
		expect(
			matchingIndices(tap, (seg) => riverOf(seg) === "garonne"),
		).toEqual(tap.answers);
	},
	"f6-2-paris:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "allons")).toBe(true);
		expect(solves(t, "allez")).toBe(false);
	},
	"f6-2-achats:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Combien de livres ?")).toBe(true);
		expect(solves(t, "Combien de livres?")).toBe(true);
		expect(solves(t, "Combien des livres ?")).toBe(false);
	},
	"f6-2-achats:b2": (task) => {
		const c = task as ChoiceTask;
		const total = 2 + 1.5;
		const rest = 4 - total;
		expect(total).toBe(3.5);
		expect(rest).toBe(0.5);
		expect(
			onlyOption(
				c,
				(o) => o.startsWith("Ja") && o.includes("3,50 €") && o.includes("0,50 €"),
			),
		).toBe(c.answer);
	},
	"f6-2-accents:b1": (task) => {
		const tap = task as TapTask;
		const cities = new Set(Object.keys(FRANCE_CITIES));
		expect(
			matchingIndices(tap, (seg) => {
				const afterA = /\ba ([A-ZÉ][a-zàâçéèê]+)/.exec(seg)?.[1];
				return Boolean(
					(afterA && cities.has(afterA)) ||
						(/^Ou\b/.test(seg) && seg.endsWith("?")),
				);
			}),
		).toEqual(tap.answers);
	},
	"f6-2-accents:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Demain, je joue au tennis.")).toBe(true);
		expect(solves(t, "Demain joue je au tennis.")).toBe(false);
	},
};

/* ---------- 2. Hand-verified semantic, cultural & pragmatic tasks ---------- */
type HandEntry =
	| string
	| { answers: number[]; texts: string[]; note: string };

const HAND_CHECKED: Record<string, HandEntry> = {
	"f6-2-bonjour:b1": "s’il vous plaît",
	"f6-2-bonjour:b2": "~unter Freunden beim Begrüßen und beim Verabschieden",
	"f6-2-moi:b1": { answers: [1], texts: ["Je suis onze ans."], note: "age uses avoir, not être" },
	"f6-2-moi:b2": "~Vor Vokal oder stummem h wird je zu j’, vor dem Konsonanten m bleibt je.",
	"f6-2-articles:b2": "Le chat est noir.",
	"f6-2-famille:b1": "~sein Vater oder ihr Vater",
	"f6-2-famille:b2": { answers: [0, 2], texts: ["Lina et Inès", "Zoé et Nathalie"], note: "all-female pairs take elles" },
	"f6-2-maison:b2": "de la",
	"f6-2-fiche:b1": { answers: [1, 3], texts: ["ma vraie date de naissance", "ma vraie adresse"], note: "private personal data stays private" },
	"f6-2-etre-avoir:b1": { answers: [0, 2], texts: ["Nous êtes amis.", "Ils sont dix ans."], note: "wrong verb form / être for age" },
	"f6-2-etre-avoir:b2": "~Wir sind in Bayonne.",
	"f6-2-re:b1": "Nous attendons Noé.",
	"f6-2-negation:b2": "Je n’aime pas les chiens.",
	"f6-2-negation-suite:b2": "Sam ne joue plus au parc.",
	"f6-2-objets:b2": "~Bei donner stehen COD und COI, bei attendre nur COD.",
	"f6-2-vouloir-pouvoir:b2": "Il veut jouer, mais il ne peut pas venir.",
	"f6-2-invitation:b1": "~wenn (verbindet Zeit und Handlung)",
	"f6-2-invitation:b2": { answers: [2, 3], texts: ["Wann?", "Wo?"], note: "missing time and place in invitation" },
	"f6-2-france:b2": "~Bezugsjahr und Gebiet aus dem EU-Profil",
	"f6-2-paris:b1": "~Sie hat keinen Maßstab und keine Abfahrten.",
	"f6-2-bretagne:b1": "Sur cette photo, il y a la mer.",
	"f6-2-bretagne:b2": "il y a",
	"f6-2-voyage:b1": "pour",
	"f6-2-voyage:b2": { answers: [0, 2], texts: ["la gare", "le quai"], note: "station vocabulary vs hotel/airport" },
	"f6-2-chemin:b1": "pour aller",
	"f6-2-chemin:b2": "~Den Hinweis auf das Museum rechts",
	"f6-2-ecouter-moi:b1": { answers: [0, 2, 3], texts: ["Name", "Alter", "Wohnort"], note: "three key profile facts" },
	"f6-2-ecouter-moi:b2": "~Gezielt noch einmal hören und prüfen",
	"f6-2-ecouter-courses:b1": "trois bananes",
	"f6-2-ecouter-courses:b2": "~Zur passenden Ware ergänzen und prüfen",
	"f6-2-affiche:b1": "~Als Hinweis, den der Text prüft",
	"f6-2-affiche:b2": { answers: [0, 2], texts: ["Samedi 6 juin", "De 15 h à 16 h"], note: "facts actually on the poster" },
	"f6-2-mediation:b1": "~Nachfragen oder Unsicherheit nennen",
	"f6-2-mediation:b2": "~Der Ausgang ist rechts.",
	"f6-2-message:b1": "Bonjour, Madame,",
	"f6-2-message:b2": { answers: [0, 2], texts: ["Uhrzeit und Ort", "Empfänger und Akzente"], note: "pre-send message checks" },
	"f6-2-fetes:b1": "Joyeux Noël !",
	"f6-2-fetes:b2": "~Jede Familie feiert unterschiedlich.",
	"f6-2-comptine:b1": "~Sie zeigen Sinn und helfen beim Merken.",
	"f6-2-comptine:b2": "Le chien est là.",
	"f6-2-lexique:b1": "~Abdecken → erinnern → prüfen",
	"f6-2-lexique:b2": "pommes",
	"f6-2-projet:b1": "~Sie verbinden sichtbare Dinge mit Wörtern.",
	"f6-2-projet:b2": { answers: [0, 2], texts: ["Herausgeber und Titel", "Datum und Ort"], note: "source verification criteria" },
	"f6-2-bd:b1": "Où est le chat ?",
	"f6-2-bd:b2": "Le chien est à droite du sac.",
};

describe("one row of tasks and bonus quality rules", () => {
	it.each(LESSONS.map((l) => l.id))(
		"%s: four required tasks, two bonus tasks",
		(id) => {
			const lesson = lessonOf(id);
			const row = taskRow(lesson);
			expect(requiredTasks(lesson)[0].id).toBe("quiz");
			expect(row.map((_, page) => isBonus(lesson, page))).toEqual([
				false,
				false,
				false,
				false,
				true,
				true,
			]);
			expect(new Set(row.map((t) => t.id)).size).toBe(6);
			expect(new Set(row.map((t) => t.question)).size).toBe(6);
		},
	);

	it.each(LESSONS.map((l) => l.id))(
		"%s: newly authored required task does not repeat the quick check or short answers",
		(id) => {
			const [quick, short0, short1, extra] = requiredTasks(lessonOf(id));
			const extraWords = topicWords(extra);
			const answersOf = (task: PracticeTask): string[] =>
				task.kind === "choice"
					? [normalise(clean(task.answer))]
					: task.kind === "type"
						? task.answers.map((a) => normalise(clean(a)))
						: [
								task.answers
									.map((i) => normalise(clean(task.segments[i])))
									.sort()
									.join("|"),
							];
			const extraAnswers = new Set(answersOf(extra));
			for (const base of [quick, short0, short1]) {
				const baseWords = topicWords(base);
				const same = [...baseWords].filter((word) => extraWords.has(word));
				const denom = Math.max(1, Math.min(baseWords.size, extraWords.size));
				expect(
					same.length / denom,
					`${id} (${base.id} vs ${extra.id}): ${same.join(" ")}`,
				).toBeLessThan(0.6);
				for (const ans of answersOf(base))
					expect(
						extraAnswers.has(ans),
						`${id} (${base.id} vs ${extra.id}) shares exact answer "${ans}"`,
					).toBe(false);
			}
			// Frozen lessons.json short tasks must also stay distinct from the quick check question.
			for (const s of [short0, short1])
				expect(normalise(clean(s.question))).not.toBe(
					normalise(clean(quick.question)),
				);
		},
	);

	it.each(LESSONS.map((l) => l.id))(
		"%s names answers by their words, never by position",
		(id) => {
			const place =
				/\b(erste|zweite|dritte|vierte|letzte|obere|untere|mittlere)[nrsm]? (Antwort|Satz|Möglichkeit|Plan|Karte)\b/iu;
			for (const t of taskRow(lessonOf(id))) {
				const allText = [
					t.explain,
					t.tip ?? "",
					t.kind === "choice" ? t.hints.join(" ") : (t.help ?? ""),
				].join(" ");
				expect(allText, `${id}:${t.id}`).not.toMatch(place);
			}
		},
	);

	it.each(ALL_BONUS)("$key is no guess, has no upfront tip, and gives help after a wrong try", ({
		key,
		lesson,
		task,
	}) => {
		expect(task.tip, `${key} must not have an upfront tip`).toBeUndefined();
		expect(clean(task.explain).length, `${key} explain`).toBeGreaterThan(15);
		const req = requiredTasks(lesson);
		for (const r of req) {
			expect(task.id, key).not.toBe(r.id);
			expect(normalise(clean(task.question)), key).not.toBe(
				normalise(clean(r.question)),
			);
		}
		if (task.kind === "choice") {
			expect(task.wrong.length, `${key} >= 3 options`).toBeGreaterThanOrEqual(
				2,
			);
			const opts = [task.answer, ...task.wrong].map(clean);
			expect(new Set(opts).size, `${key} unique options`).toBe(opts.length);
			expect(task.hints, `${key} hints`).toHaveLength(task.wrong.length);
			expect(new Set(task.hints).size, `${key} distinct hints`).toBe(
				task.wrong.length,
			);
			for (const hint of task.hints) {
				expect(clean(hint).length, `${key} hint`).toBeGreaterThan(10);
				expect(clean(hint), `${key} hint != explain`).not.toBe(
					clean(task.explain),
				);
			}
		} else if (task.kind === "tap") {
			expect(clean(task.help ?? "").length, `${key} help`).toBeGreaterThan(10);
			expect(task.segments.length, `${key} segments`).toBeGreaterThanOrEqual(3);
			expect(new Set(task.segments).size, `${key} unique segments`).toBe(
				task.segments.length,
			);
			expect(task.answers.length, `${key} answers`).toBeGreaterThanOrEqual(1);
			expect(task.answers.length, `${key} not all`).toBeLessThan(
				task.segments.length,
			);
		} else {
			expect(clean(task.help ?? "").length, `${key} help`).toBeGreaterThan(10);
			for (const r of req)
				if (r.kind === "type")
					expect(normalise(task.answers[0]), `${key} != ${r.id}`).not.toBe(
						normalise(r.answers[0]),
					);
			const ans = normalise(clean(task.answers[0]));
			const q = normalise(clean(task.question));
			if (ans.length > 2)
				expect(
					new RegExp(`(?<![\\p{L}\\d])${ans.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\d])`, "iu").test(q),
					`${key} question leaks answer`,
				).toBe(false);
		}
	});

	it("keeps a number on one line with its unit (non-breaking space)", () => {
		const torn = /\d (mm|cm²?|km\/h|m|kg|m?g|mL|kJ|dB|s|h|€|°C|%|Uhr|Minuten|Jahre)(?!\p{L})/u;
		for (const lesson of LESSONS)
			for (const task of taskRow(lesson)) {
				// Skip lessons.json frozen prompts/quiz (index 0..2); check all newly authored text.
				if (task.id === "quiz" || task.id.startsWith("short-")) continue;
				expect(
					JSON.stringify({ ...task, answers: [] }),
					`${lesson.id}:${task.id}`,
				).not.toMatch(torn);
			}
	});

	it("does not give the answer away by its length or its position", () => {
		for (const [label, part] of [
			["bonus", ALL_BONUS],
			["extra required", EXTRA_REQUIRED],
		] as const) {
			const choices = part.flatMap(({ key, task }) =>
				task.kind === "choice" ? [{ key, task }] : [],
			);
			const longest = choices.filter(({ task }) =>
				task.wrong.every((wrong) => clean(wrong).length < clean(task.answer).length),
			);
			const shortest = choices.filter(({ task }) =>
				task.wrong.every((wrong) => clean(wrong).length > clean(task.answer).length),
			);
			expect(
				longest.length,
				`${label}: longest ${longest.map((c) => c.key).join(", ")}`,
			).toBeLessThanOrEqual(Math.ceil(choices.length / 3));
			expect(
				shortest.length,
				`${label}: shortest ${shortest.map((c) => c.key).join(", ")}`,
			).toBeLessThanOrEqual(Math.ceil(choices.length / 3));
			for (const pos of [0, 1, 2])
				expect(
					choices.filter(
						({ key, task }) =>
							optionsOf(key.replace(":", ""), task.answer, task.wrong)[pos] ===
							task.answer,
					).length,
					`${label} pos ${pos}`,
				).toBeGreaterThan(choices.length / 7);
		}
	});

	it("stays within the Grade 6 2FS curriculum boundary (no Grade 7+ grammar)", () => {
		const forbidden =
			/\b(passé composé|imparfait|subjonctif|Relativsatz|j’ai mangé|nous avons fait|le lui|me le)\b/i;
		for (const { key, task } of [...ALL_BONUS, ...EXTRA_REQUIRED]) {
			const texts =
				task.kind === "choice"
					? [task.question, task.answer, ...task.wrong, ...task.hints, task.explain]
					: task.kind === "tap"
						? [task.question, ...task.segments, task.explain, task.help ?? ""]
						: [task.question, ...task.answers, task.explain, task.help ?? ""];
			for (const text of texts) expect(text, key).not.toMatch(forbidden);
		}
	});

	it("covers every single one of the 92 bonus tasks via rule/tool check or documented hand-check", () => {
		expect(STUDIO).toHaveLength(46);
		expect(ALL_BONUS).toHaveLength(46 * BONUS_TASKS);
		const ruleKeys = Object.keys(RULE_CHECKED);
		const handKeys = Object.keys(HAND_CHECKED);
		for (const k of ruleKeys) expect(handKeys).not.toContain(k);
		expect([...ruleKeys, ...handKeys].sort()).toEqual(
			ALL_BONUS.map((b) => b.key).sort(),
		);
	});

	it.each(ALL_BONUS.filter((b) => b.key in RULE_CHECKED))(
		"independently verifies by rule: $key",
		({ key, task }) => {
			RULE_CHECKED[key](task);
		},
	);

	it.each(ALL_BONUS.filter((b) => b.key in HAND_CHECKED))(
		"matches hand-checked answer: $key",
		({ key, task }) => {
			const expected = HAND_CHECKED[key];
			if (task.kind === "choice") expect(task.answer).toBe(expected);
			else if (task.kind === "tap") {
				const entry = expected as {
					answers: number[];
					texts: string[];
					note: string;
				};
				expect(entry.note.length).toBeGreaterThan(5);
				expect(task.answers).toEqual(entry.answers);
				expect(task.answers.map((i) => clean(task.segments[i]))).toEqual(
					entry.texts,
				);
			} else expect(task.answers).toContain(expected);
		},
	);
});
