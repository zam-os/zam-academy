import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { normalise } from "../src/practice";
import {
	completion,
	freshProgress,
	isComplete,
	mergeProgress,
	parseProgress,
	recordTask,
	setPartnerListening,
	updateDraft,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { solves } from "../src/studio/engine";
import { plain } from "../src/studio/rich";
import {
	FRANCE_CITIES,
	FRANCE_RIVERS,
	type MapPoint,
} from "../src/studio/scenes/map";
import { cents } from "../src/studio/scenes/paris";
import {
	BONUS_TASKS,
	bonusKey,
	bonusPages,
	bonusSolved,
	bonusTasks,
	LEGACY_LEVEL2_IDS,
	LEGACY_LEVEL2_KEY,
	pageSolved,
	practiceTasks,
	requiredPages,
	requiredTasks,
	solvedKey,
	starsOf,
	tasksSolved,
} from "../src/studio/stars";
import {
	clockLabel,
	dateLabel,
	MONTHS,
	numberWord,
	spokenTime,
} from "../src/studio/tools";
import type {
	ChoiceTask,
	PracticeTask,
	TapTask,
	TypeTask,
} from "../src/studio/types";
import { parseTrainingDeepLink } from "../src/zam/zam-link";

const clean = (text: string): string => plain(text).replace(/^~/, "").trim();

const allBonus = LESSONS.flatMap((lesson) =>
	bonusTasks(lesson).map((task, index) => ({
		key: `${lesson.id}:${task.id}`,
		lesson,
		task,
		index,
	})),
);

/** Only the option that fits the predicate; fails if 0 or more than 1 fit. */
function onlyOption(
	task: ChoiceTask,
	fits: (option: string) => boolean,
): string {
	const options = [task.answer, ...task.wrong];
	const hits = options.filter((o) => fits(clean(o)));
	expect(hits, `${task.id}: ${task.question}`).toHaveLength(1);
	return hits[0];
}

/** Indices of every segment that fits the predicate. */
function matchingIndices(
	task: TapTask,
	fits: (segment: string, i: number) => boolean,
): number[] {
	return task.segments.flatMap((segment, i) =>
		fits(clean(segment), i) ? [i] : [],
	);
}

/** Distance from a point to a polyline, used to cross-check city–river geography. */
function lineDistance(p: MapPoint, points: readonly MapPoint[]): number {
	return Math.min(
		...points.slice(1).map((b, i) => {
			const a = points[i];
			const dx = b[0] - a[0];
			const dy = b[1] - a[1];
			const t = Math.max(
				0,
				Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)),
			);
			return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
		}),
	);
}

const DE_HOUR: Record<number, string> = {
	1: "eins",
	2: "zwei",
	3: "drei",
	4: "vier",
	5: "fünf",
	6: "sechs",
	7: "sieben",
	8: "acht",
	9: "neun",
	10: "zehn",
	11: "elf",
	12: "zwölf",
};

type RuleCheck = (task: PracticeTask) => void;

/* ---------- 1. Independent rule, morphology, tools & map checks (37 of 80) ---------- */

const RULE_CHECKED: Record<string, RuleCheck> = {
	// rencontres.ts
	"f5-sons:t2": (task) => {
		const tap = task as TapTask;
		expect(findLesson("f5-sons")!.takeaway).toContain("Nasallaute");
		expect(clean(tap.question)).toContain("/ɔ̃/");
		// Nasal /ɔ̃/: "on" not followed by a vowel or another n (so "bonne" is excluded).
		const hits = matchingIndices(tap, (seg) => /on(?![aeiouyéèêàîïôùûün])/i.test(seg));
		expect(hits).toEqual(tap.answers);
	},
	"f5-sons:b1": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("zuerst das geschlossene /e/");
		expect(
			onlyOption(c, (o) => {
				const [first, second] = o.split(/\s*–\s*/);
				return /é/.test(first ?? "") && /è/.test(second ?? "");
			}),
		).toBe(c.answer);
	},
	"f5-classe:t3": (task) => {
		const tap = task as TapTask;
		const hits = matchingIndices(tap, (seg) => /ez\s*!$/.test(seg));
		expect(hits).toEqual(tap.answers);
	},
	"f5-classe:b1": (task) => {
		const c = task as ChoiceTask;
		const stem = /\*([a-zàâçéèêëîïôùûü]+)er\*/i.exec(c.question)?.[1] ?? "";
		expect(stem).toBeTruthy();
		// Regular -er imperative for tu: no subject pronoun and final -s dropped (é -> è before silent -e).
		const imperative = `${stem.replace(/ét$/, "èt")}e`;
		expect(
			onlyOption(
				c,
				(o) =>
					!/^tu\b/i.test(o) &&
					o.toLocaleLowerCase("fr").startsWith(`${imperative} `),
			),
		).toBe(c.answer);
	},
	"f5-nombres:t1": (task) => {
		const c = task as ChoiceTask;
		const word = /\*([a-z -]+)\*/i.exec(c.question)?.[1] ?? "";
		const n = Array.from({ length: 101 }, (_, i) => i).find(
			(i) => numberWord(i) === word,
		);
		expect(n).toBeDefined();
		expect(onlyOption(c, (o) => o === String(n))).toBe(c.answer);
	},
	"f5-nombres:t2": (task) => {
		const tap = task as TapTask;
		const hits = matchingIndices(tap, (seg) =>
			numberWord(Number(seg)).startsWith("quatre-vingt"),
		);
		expect(hits).toEqual(tap.answers);
	},
	// vie.ts
	"f5-articles:t3": (task) => {
		const tap = task as TapTask;
		const hits = matchingIndices(tap, (seg) => /^[aeiouyéèêàh]/i.test(seg));
		expect(hits).toEqual(tap.answers);
	},
	"f5-animaux:t1": (task) => {
		const tap = task as TapTask;
		const takeaway = findLesson("f5-animaux")!.takeaway;
		const irregularSingles = [...takeaway.matchAll(/([a-z]+)\/[a-z]+x\b/g)].map(
			(m) => m[1],
		);
		expect(irregularSingles.length).toBeGreaterThanOrEqual(2);
		const wrong = matchingIndices(tap, (seg) =>
			irregularSingles.some((sg) => seg.endsWith(` ${sg}s`)),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"f5-animaux:t2": (task) => {
		const t = task as TypeTask;
		const noun = /\*un ([a-z]+al)\*/i.exec(t.question)?.[1] ?? "";
		expect(noun).toBeTruthy();
		const plural = noun.replace(/al$/, "aux");
		expect(solves(t, plural)).toBe(true);
		expect(solves(t, `${noun}s`)).toBe(false);
	},
	"f5-maison:t1": (task) => {
		const c = task as ChoiceTask;
		// Parse the elided noun (l’<noun>) from the question and verify à does not contract before l’.
		const noun = /\*l’([a-zàâçéèêëîïôùûüœ]+)\*/i.exec(c.question)?.[1] ?? "";
		expect(noun).toBeTruthy();
		expect(
			onlyOption(c, (o) => new RegExp(`(?:^|\\s)à l’${noun}(?:[\\s.!?]|$)`, "i").test(o)),
		).toBe(c.answer);
	},
	"f5-fiche:t2": (task) => {
		const t = task as TypeTask;
		const day = Number(/am (\d+)\./.exec(t.question)?.[1]);
		expect(day).toBeGreaterThan(1);
		const monthIndex = MONTHS.indexOf("avril");
		expect(monthIndex).toBe(3);
		expect(solves(t, dateLabel(day, monthIndex))).toBe(true);
		expect(solves(t, `le ${day}er avril`)).toBe(false);
	},
	// verbes.ts
	"f5-er:b1": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("Verbendung stumm");
		// Silent -er endings (-e, -es, -ent); audible plural endings (-ons, -ez) are excluded.
		const hits = matchingIndices(tap, (seg) => /\b\w+(?:e|es|ent)$/.test(seg));
		expect(hits).toEqual(tap.answers);
	},
	"f5-er:t3": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("zwei Mädchen");
		expect(onlyOption(c, (o) => /^elles \w+ent$/.test(o))).toBe(c.answer);
	},
	"f5-er-ecriture:t2": (task) => {
		const c = task as ChoiceTask;
		const stem = /\*([a-z]+)cer\*/i.exec(c.question)?.[1]?.toLowerCase() ?? "";
		expect(stem).toBeTruthy();
		expect(onlyOption(c, (o) => o === `nous ${stem}çons`)).toBe(c.answer);
	},
	"f5-er-ecriture:t3": (task) => {
		const tap = task as TapTask;
		// è appears before silent endings (-tes, -re), not before audible -tons / -rez.
		const hits = matchingIndices(tap, (seg) => !/(?:ons|ez)$/.test(seg));
		expect(hits).toEqual(tap.answers);
	},
	"f5-re:t3": (task) => {
		const tap = task as TapTask;
		// Cross-check subjects taking -s from f5-re's teaching piece chips.
		const piece = studioLesson("f5-re").pieces[0];
		const row = piece.kind === "text" ? (piece.chips?.[0] ?? []) : [];
		const sSubjects = new Set(
			row
				.filter((_, i) => row[i + 1]?.text === "s")
				.map((chip) => (chip.text.startsWith("j’") ? "je" : chip.text.split(" ")[0])),
		);
		expect(sSubjects.size).toBe(2);
		const hits = matchingIndices(tap, (seg) => sSubjects.has(seg));
		expect(hits).toEqual(tap.answers);
	},
	"f5-aller-faire:t2": (task) => {
		const tap = task as TapTask;
		const piece = studioLesson("f5-aller-faire").pieces[1];
		const faireForms = new Set(
			(piece.kind === "text" ? (piece.chips ?? []) : [])
				.flat()
				.map((chip) => chip.text.split(" ")[1]),
		);
		expect(faireForms.size).toBe(5);
		const hits = matchingIndices(tap, (seg) =>
			seg.split(/\s+/).some((w) => faireForms.has(w)),
		);
		expect(hits).toEqual(tap.answers);
	},
	"f5-aller-faire:t3": (task) => {
		const c = task as ChoiceTask;
		const piece = studioLesson("f5-aller-faire").pieces[0];
		const sg3 = (piece.kind === "text" ? (piece.chips?.[0] ?? []) : [])
			.find((chip) => chip.text.startsWith("elle "))
			?.text.split(" ")[1];
		expect(sg3).toBe("va");
		expect(onlyOption(c, (o) => o.startsWith(`On ${sg3} `))).toBe(c.answer);
	},
	// echanges.ts
	"f5-questions:t3": (task) => {
		const tap = task as TapTask;
		// Yes/no questions contain no question word (où, comment, quel, quand, pourquoi).
		const hits = matchingIndices(
			tap,
			(seg) =>
				!/(?:^|\s)(?:où|comment|quel|quand|pourquoi)(?:\s|\?|$)/i.test(seg),
		);
		expect(hits).toEqual(tap.answers);
	},
	"f5-questions:b1": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("est-ce que");
		expect(clean(c.question)).toContain("wo");
		const subject = /(?:^|\s)([A-ZÉ][a-zàâçéèê]+)(?=\s)/.exec(
			clean(c.question).replace(/^Du /, ""),
		)?.[1];
		expect(subject).toBeTruthy();
		// Structure rule: question word Où + est-ce que + nominal subject before verb + ?.
		expect(
			onlyOption(
				c,
				(o) => new RegExp(`^Où est-ce que ${subject} [a-zàâçéèê]+\\s\\?$`).test(o),
			),
		).toBe(c.answer);
	},
	"f5-quel:t2": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("Wohnort");
		// Nominal-subject inversion with où (no mixed est-ce que).
		expect(onlyOption(c, (o) => /^Où (?!est-ce que)\w+ Noé \?$/.test(o))).toBe(
			c.answer,
		);
	},
	"f5-quel:t3": (task) => {
		const tap = task as TapTask;
		const piece = studioLesson("f5-quel").pieces[0];
		const validPairs = new Set(
			(piece.kind === "text" ? (piece.chips ?? []) : [])
				.flat()
				.map((chip) => chip.text.toLocaleLowerCase("fr")),
		);
		expect(validPairs.size).toBe(4);
		const hits = matchingIndices(tap, (seg) =>
			validPairs.has(seg.replace(/\s*\?$/, "").toLocaleLowerCase("fr")),
		);
		expect(hits).toEqual(tap.answers);
	},
	"f5-negation:t2": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bpas (?:un|une|des)\b/i.test(seg) ||
				/\bne [aeiouyéèêà]/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"f5-objets:b1": (task) => {
		const tap = task as TapTask;
		const cities = new Set(Object.keys(FRANCE_CITIES));
		// COI = à + person (not a city in FRANCE_CITIES, which with habiter is a place adverbial).
		const hits = matchingIndices(tap, (seg) => {
			const target = /(?:^|\s)à ([A-ZÉ][a-zàâçéèê]+)/.exec(seg)?.[1];
			return Boolean(target && !cities.has(target));
		});
		expect(hits).toEqual(tap.answers);
	},
	"f5-vouloir-pouvoir:t3": (task) => {
		const tap = task as TapTask;
		// After conjugated modal (veux/pouvons/veulent), the second verb must be an infinitive (-er/-ir/-re).
		const wrong = matchingIndices(
			tap,
			(seg) => !/\b(?:veux|pouvons|veulent) [a-zàâçéèê]+(?:er|ir|re)\./.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// journee.ts
	"f5-ecole:b1": (task) => {
		const tap = task as TapTask;
		// Cross-check each infinitive's taught vous-form against the lessons/studio corpus.
		const corpus = [
			...LESSONS.flatMap((l) => [l.takeaway, ...l.paragraphs, l.quiz.explanation]),
			...STUDIO.flatMap((s) =>
				s.pieces.flatMap((p) =>
					p.kind === "text" ? [p.text, ...(p.chips ?? []).flat().map((c) => c.text)] : [],
				),
			),
		].join(" ");
		const vousForm = (inf: string): string => {
			const stem = inf === "être" ? "êt" : inf === "écrire" ? "écriv" : inf.slice(0, 2);
			const m = new RegExp(`\\bvous (${stem}[a-zàâçéèê]+)\\b`, "i").exec(corpus);
			expect(m, `vous-form for ${inf}`).toBeTruthy();
			return m![1].toLocaleLowerCase("fr");
		};
		const hits = matchingIndices(tap, (seg) => !vousForm(seg).endsWith("ez"));
		expect(hits).toEqual(tap.answers);
	},
	"f5-loisirs:t1": (task) => {
		const t = task as TypeTask;
		const ilsPrendre = /ils ([a-z]+)/.exec(findLesson("f5-loisirs")!.takeaway)?.[1];
		expect(ilsPrendre).toBe("prennent");
		const expected = `ap${ilsPrendre}`;
		expect(solves(t, expected)).toBe(true);
		expect(solves(t, "apprenent")).toBe(false);
	},
	"f5-loisirs:b1": (task) => {
		const tap = task as TapTask;
		// Ball sports take jouer au; sport/vélo take faire du.
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bfais(?:ons|ait)? au\b/i.test(seg) ||
				/\bjoue(?:s|nt|ons)? du\b/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"f5-heures:t1": (task) => {
		const c = task as ChoiceTask;
		const phrase = /à ([^.*]+)\.\*/.exec(c.question)?.[1] ?? "";
		let foundHour: number | undefined;
		for (let h = 1; h <= 11; h++)
			if (spokenTime(h, 30) === phrase) foundHour = h;
		expect(foundHour).toBeDefined();
		// French "h heures et demie" = German "halb (h + 1)".
		expect(
			onlyOption(c, (o) => o === `um halb ${DE_HOUR[foundHour! + 1]}`),
		).toBe(c.answer);
	},
	"f5-heures:t3": (task) => {
		const tap = task as TapTask;
		const special = new Set([clockLabel(12, 0), clockLabel(0, 0)]);
		const hits = matchingIndices(tap, (seg) => special.has(seg));
		expect(hits).toEqual(tap.answers);
	},
	"f5-futur:t2": (task) => {
		const tap = task as TapTask;
		// Futur proche = aller + infinitive (not aller + à + place).
		const hits = matchingIndices(tap, (seg) =>
			/\b(?:vas|va|allez) [a-zàâçéèê]+(?:er|ir|re)\./.test(seg),
		);
		expect(hits).toEqual(tap.answers);
	},
	// france.ts
	"f5-france:t1": (task) => {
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
		const rivers = tap.segments.map((seg) => riverOf(clean(seg)));
		const shared = rivers.find(
			(r, i) => r !== undefined && rivers.indexOf(r) !== i,
		);
		expect(shared).toBe("garonne");
		const hits = matchingIndices(tap, (_, i) => rivers[i] === shared);
		expect(hits).toEqual(tap.answers);
	},
	"f5-france:t2": (task) => {
		const c = task as ChoiceTask;
		// Lyon lies on the Rhône, which flows south (increasing y) to the Mediterranean.
		expect(lineDistance(FRANCE_CITIES.Lyon, FRANCE_RIVERS.rhone)).toBeLessThan(0.5);
		const mouth = FRANCE_RIVERS.rhone.at(-1)!;
		expect(mouth[1]).toBeGreaterThan(FRANCE_CITIES.Lyon[1]);
		expect(Math.abs(mouth[1] - FRANCE_CITIES.Marseille[1])).toBeLessThan(30);
		expect(onlyOption(c, (o) => o.includes("Mittelmeer"))).toBe(c.answer);
	},
	"f5-achats:t1": (task) => {
		const c = task as ChoiceTask;
		const budget = Number(/(\d+)\s*€/.exec(c.question)?.[1]) * 100;
		const diff = budget - cents(2, 1);
		expect(diff).toBeGreaterThan(0);
		const euroText = `${(diff / 100).toFixed(2).replace(".", ",")} €`;
		expect(
			onlyOption(c, (o) => o.startsWith("Ja") && o.includes(euroText)),
		).toBe(c.answer);
	},
	"f5-achats:t3": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\b(?:deux|trois|quatre) de\b/i.test(seg) ||
				/\b(?:beaucoup|un peu|combien) des\b/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// comprendre.ts
	"f5-affiche:t2": (task) => {
		const t = task as TypeTask;
		const [, start, end] = /De (\d+) h à (\d+) h/.exec(t.question) ?? [];
		const hours = Number(end) - Number(start);
		expect(hours).toBeGreaterThan(0);
		expect(solves(t, String(hours))).toBe(true);
		expect(solves(t, String(hours + 1))).toBe(false);
	},
	// outils.ts
	"f5-accents:t3": (task) => {
		const tap = task as TapTask;
		const cities = new Set(Object.keys(FRANCE_CITIES));
		// General accent grave rules: "a" before a city (preposition à, not verb avoir) or sentence-initial "Ou" in a question (où, not conjunction ou).
		const wrong = matchingIndices(tap, (seg) => {
			const afterA = /\ba ([A-ZÉ][a-zàâçéèê]+)/.exec(seg)?.[1];
			return Boolean((afterA && cities.has(afterA)) || (/^Ou\b/.test(seg) && seg.endsWith("?")));
		});
		expect(wrong).toEqual(tap.answers);
	},
};

/* ---------- 2. Hand-verified semantic, cultural & pragmatic tasks (43 of 80) ---------- */

type HandEntry =
	| string
	| { answers: number[]; texts: string[]; note: string };

const HAND_CHECKED: Record<string, HandEntry> = {
	"f5-bonjour:t3": "s’il vous plaît", // polite request in shop
	"f5-bonjour:b1": "~unter Freunden – sowohl beim Begrüßen als auch beim Verabschieden", // register of Salut !
	"f5-moi:t2": { answers: [1], texts: ["Je suis onze ans."], note: "age uses avoir, not être" },
	"f5-moi:b1": "~Vor Vokal oder stummem h wird je zu j’, vor dem Konsonanten m bleibt je.", // elision rule
	"f5-articles:t1": "Le chat est noir.", // definite vs indefinite article in context
	"f5-famille:t1": "~sein Vater oder ihr Vater", // son depends on noun gender, not owner
	"f5-famille:t3": { answers: [0, 2], texts: ["Lina et Inès", "Zoé et Nathalie"], note: "female pairs take elles, mixed pairs take ils" },
	"f5-maison:t3": "de la", // no contraction of de before la
	"f5-fiche:t1": { answers: [1, 3], texts: ["ma date de naissance", "mon adresse"], note: "private personal data not shared publicly" },
	"f5-etre-avoir:t1": { answers: [0, 2], texts: ["Nous êtes amis.", "Ils sont dix ans."], note: "wrong verb form / être instead of avoir for age" },
	"f5-etre-avoir:t3": "~Wir sind in Marseille.", // nous sommes + location
	"f5-re:t2": "Nous attendons Noé.", // regular -re plural -ons
	"f5-negation:t3": "Je n’aime pas les chiens.", // elided n’ + definite article preserved after aimer
	"f5-objets:t1": "J’attends le bus.", // attendre takes direct object (COD)
	"f5-vouloir-pouvoir:b1": "Il veut jouer, mais il ne peut pas venir.", // vouloir vs negated pouvoir + infinitive
	"f5-ecole:t3": "à la bibliothèque", // school room semantics
	"f5-futur:t3": "Nous n’allons pas jouer.", // ne ... pas brackets aller, not infinitive
	"f5-invitation:t1": { answers: [1], texts: ["Uhrzeit"], note: "missing time in invitation" },
	"f5-invitation:b1": "Quand … Parce que", // time question (Samedi) vs reason answer (pourquoi)
	"f5-paris:t1": "~Das geht nicht. Schau in den aktuellen Fahrplan.", // source awareness
	"f5-paris:t2": { answers: [3], texts: ["Après,"], note: "sequence connector for a day plan" },
	"f5-bretagne:t1": "~Es ist ein bekanntes Gericht, aber nicht jeder isst es ständig.", // stereotype check
	"f5-bretagne:t2": { answers: [0, 2], texts: ["À gauche, il y a une maison.", "Le chat est devant la porte."], note: "spatial sentences for picture description" },
	"f5-voyage:t1": "~zu Bahnsteig 6", // quai vs heure/chambre
	"f5-voyage:t2": "sortie", // travel sign vocabulary
	"f5-ecouter-moi:t2": { answers: [1], texts: ["Emma, 11, Nice"], note: "onze = 11, Nice = city" },
	"f5-ecouter-moi:b1": "~weiterhören, zuerst das Thema sichern und Einzelheiten erst beim zweiten Hören klären", // global-before-detail listening
	"f5-ecouter-courses:t1": "5", // cinq pommes = 5 apples
	"f5-ecouter-courses:t3": { answers: [0, 2, 4], texts: ["trois", "un peu de", "beaucoup de"], note: "quantity expressions" },
	"f5-affiche:t1": "~um Musik am Freitagabend", // poster cues: notes + concert + vendredi 18 h
	"f5-mediation:t1": "~Zu Bahnsteig 3.", // selective mediation for location question
	"f5-mediation:t2": "combien", // price question
	"f5-message:t1": { answers: [1, 3], texts: ["Tag", "Ort"], note: "missing day and place in message" },
	"f5-message:t2": "Vous pouvez répéter, s’il vous plaît ?", // polite register to teacher
	"f5-fetes:b1": "~Interessiert fragen, welche Feste es feiert – jede Familie hat eigene Bräuche.", // intercultural respect
	"f5-fetes:b2": { answers: [0, 3], texts: ["Pour son anniversaire, il a deux gâteaus.", "Pour Noël, je dis : Joyeux anniversaire !"], note: "gâteaux plural + wrong festival wish" },
	"f5-comptine:t1": { answers: [1], texts: ["Bonjour, les amis."], note: "correct plural article les" },
	"f5-comptine:b1": "~Das -t am Ende von chat ist stumm – beide Wörter enden hörbar auf /a/.", // silent final -t creates rhyme
	"f5-lexique:t1": "~abdecken und aus dem Kopf aufsagen", // active recall strategy
	"f5-lexique:t3": { answers: [0, 2, 4], texts: ["un cahier", "un stylo", "la classe"], note: "school word field" },
	"f5-accents:t1": "français", // ç before a for soft /s/
	"f5-projet:t1": "~Nein, nicht ohne Erlaubnis.", // image rights
	"f5-projet:b1": "~Du prüfst Quelle und Datum mit einem Erwachsenen und schreibst wenige eigene, sichere Sätze.", // source check & own short sentences
};

/** Exact kept (t1..t3) vs newly written (b1/b2) bonus IDs across all 40 lessons. */
const KEPT_COUNT = 64;
const NEW_COUNT = 16;

describe("bonus tasks: quality rules and independent verification", () => {
	it("gives every lesson exactly two bonus tasks without tips and pins kept vs new IDs", () => {
		expect(STUDIO).toHaveLength(40);
		expect(allBonus).toHaveLength(40 * BONUS_TASKS);
		let kept = 0;
		let rewritten = 0;
		for (const { lesson, task } of allBonus) {
			expect(task.tip, `${lesson.id}:${task.id} must have no tip`).toBeUndefined();
			expect(task.id).toMatch(/^(t[1-3]|b[12])$/);
			if (task.id.startsWith("t")) {
				expect(LEGACY_LEVEL2_IDS[lesson.id]).toContain(task.id);
				kept++;
			} else rewritten++;
		}
		expect(kept).toBe(KEPT_COUNT);
		expect(rewritten).toBe(NEW_COUNT);
	});

	it("pins all 120 v0.1 level 2 transfer IDs across all 40 lessons", () => {
		expect(Object.keys(LEGACY_LEVEL2_IDS).sort()).toEqual(
			LESSONS.map((l) => l.id).sort(),
		);
		const total = Object.values(LEGACY_LEVEL2_IDS).reduce(
			(sum, ids) => sum + ids.length,
			0,
		);
		expect(total).toBe(120);
	});

	it("never offers a two-button guess, gives real hints and complete explanations", () => {
		for (const { key, lesson, task } of allBonus) {
			const req = requiredTasks(lesson);
			for (const r of req) {
				expect(task.id, key).not.toBe(r.id);
				expect(normalise(clean(task.question)), key).not.toBe(
					normalise(clean(r.question)),
				);
			}
			expect(clean(task.explain).length, `${key} explain`).toBeGreaterThan(15);
			if (task.kind === "choice") {
				expect(
					task.wrong.length,
					`${key} needs >= 3 choices`,
				).toBeGreaterThanOrEqual(2);
				expect(task.hints, `${key} hints`).toHaveLength(task.wrong.length);
				const allOpts = [task.answer, ...task.wrong].map(clean);
				expect(new Set(allOpts).size, `${key} unique options`).toBe(
					allOpts.length,
				);
				for (const hint of task.hints ?? []) {
					expect(clean(hint).length, `${key} hint length`).toBeGreaterThan(10);
					expect(clean(hint), `${key} hint != explain`).not.toBe(
						clean(task.explain),
					);
				}
			} else if (task.kind === "tap") {
				expect(task.segments.length, `${key} segments`).toBeGreaterThanOrEqual(3);
				expect(task.answers.length, `${key} answers`).toBeGreaterThanOrEqual(1);
				expect(task.answers.length, `${key} not all segments`).toBeLessThan(
					task.segments.length,
				);
				expect(new Set(task.answers).size, `${key} unique answers`).toBe(
					task.answers.length,
				);
				for (const i of task.answers) {
					expect(i).toBeGreaterThanOrEqual(0);
					expect(i).toBeLessThan(task.segments.length);
				}
			} else {
				for (const r of req)
					if (r.kind === "type")
						expect(normalise(task.answers[0]), key).not.toBe(
							normalise(r.answers[0]),
						);
				expect(
					normalise(clean(task.explain)),
					`${key} explain should mention answer`,
				).toContain(normalise(clean(task.answers[0])));
			}
		}
	});

	it("uses distinct target index pairs across all new tap tasks (no clicking pattern)", () => {
		const newTaps = allBonus.filter(
			({ task }) => task.id.startsWith("b") && task.kind === "tap",
		);
		expect(newTaps).toHaveLength(5);
		const pairs = newTaps.map(({ task }) => (task as TapTask).answers.join(","));
		expect(new Set(pairs).size).toBe(newTaps.length);
	});

	it("stays within the Grade 5 Gymnasium curriculum boundary (no Grade 6+ grammar)", () => {
		const forbidden = /\b(passé composé|imparfait|subjonctif|j’ai mangé|nous avons fait|le lui|me le)\b/i;
		for (const { key, task } of allBonus) {
			const texts =
				task.kind === "choice"
					? [task.question, task.answer, ...task.wrong, ...(task.hints ?? []), task.explain]
					: task.kind === "tap"
						? [task.question, ...task.segments, task.explain]
						: [task.question, ...task.answers, task.explain];
			for (const text of texts) expect(text, key).not.toMatch(forbidden);
		}
	});

	it("verifies every single bonus task once by rule/tools/map or hand-checked table", () => {
		const ruleKeys = Object.keys(RULE_CHECKED);
		const handKeys = Object.keys(HAND_CHECKED);
		for (const k of ruleKeys) expect(handKeys).not.toContain(k);
		expect([...ruleKeys, ...handKeys].sort()).toEqual(
			allBonus.map((b) => b.key).sort(),
		);
		expect(ruleKeys).toHaveLength(37);
		expect(handKeys).toHaveLength(43);
	});

	it.each(allBonus.filter((b) => b.key in RULE_CHECKED))(
		"independently verifies by rule: $key",
		({ key, task }) => {
			RULE_CHECKED[key](task);
		},
	);

	it.each(allBonus.filter((b) => b.key in HAND_CHECKED))(
		"matches hand-checked answer: $key",
		({ key, task }) => {
			const expected = HAND_CHECKED[key];
			if (task.kind === "choice") expect(task.answer).toBe(expected);
			else if (task.kind === "tap") {
				const entry = expected as { answers: number[]; texts: string[]; note: string };
				expect(entry.note.length).toBeGreaterThan(5);
				expect(task.answers).toEqual(entry.answers);
				expect(task.answers.map((i) => clean(task.segments[i]))).toEqual(entry.texts);
			} else expect(task.answers).toContain(expected);
		},
	);
});

describe("legacy progress protection (AGENTS.md section 3)", () => {
	// Representative lessons across kept/new layouts, listening and ownText:
	// - both kept: f5-france (t1, t2)
	// - t3 kept + b1 new: f5-bonjour (t3, b1)
	// - listening + t2 kept + b1 new: f5-ecouter-moi (t2, b1)
	// - ownText + t1 kept + b1 new: f5-invitation (t1, b1)
	// - both rewritten: f5-fetes (b1, b2)
	const samples = [
		findLesson("f5-france")!,
		findLesson("f5-bonjour")!,
		findLesson("f5-ecouter-moi")!,
		findLesson("f5-invitation")!,
		findLesson("f5-fetes")!,
	];

	function satisfyExtras(
		progress: ReturnType<typeof freshProgress>,
		lessonId: string,
		slot: 1 | 2 = 1,
	): void {
		const lesson = findLesson(lessonId)!;
		if (lesson.listening) setPartnerListening(progress, lessonId, true);
		if (STUDIO.find((s) => s.id === lessonId)?.ownText) {
			const text = "Salut, Noé ! Oui, je viens samedi à quinze heures au parc.";
			updateDraft(progress, lessonId, slot, text);
			progress.writingDone.push(writingKey(lessonId, slot));
		}
	}

	it("keeps every task solved on former level 1 counting", () => {
		const lesson = samples[0];
		const old = {
			...freshProgress(),
			level: 1,
			quizDone: [lesson.id],
			solved: [solvedKey(lesson.id, 1, "short-0")],
		};
		const p = parseProgress(JSON.stringify(old));
		expect(pageSolved(p, lesson, 0)).toBe(true);
		expect(pageSolved(p, lesson, 1)).toBe(true);
		expect(pageSolved(p, lesson, 2)).toBe(false);
		expect(tasksSolved(p, lesson)).toBe(false);
	});

	it("keeps kept level 2 tasks counting under :bonus: and never credits rewritten b1/b2 IDs", () => {
		const lesson = samples[1]; // f5-bonjour: t3 kept (index 0), b1 new (index 1)
		const old = {
			...freshProgress(),
			level: 2,
			solved: [
				solvedKey(lesson.id, 2, "t3"), // kept
				solvedKey(lesson.id, 2, "t1"), // retired
			],
		};
		const p = parseProgress(JSON.stringify(old));
		const [pBonus0, pBonus1] = bonusPages(lesson);
		expect(pageSolved(p, lesson, pBonus0)).toBe(true);
		expect(pageSolved(p, lesson, pBonus1)).toBe(false);
		expect(bonusSolved(p, lesson)).toBe(false);
		expect(tasksSolved(p, lesson)).toBe(false);
		expect(p.solved).toEqual([bonusKey(lesson.id, "t3")]);
	});

	it.each(samples)(
		"keeps a finished lesson finished with all three stars when only former level 2 was solved: $id",
		(lesson) => {
			const old = {
				...freshProgress(),
				level: 2,
				goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
				solved: LEGACY_LEVEL2_IDS[lesson.id].map((tid) =>
					solvedKey(lesson.id, 2, tid),
				),
			};
			satisfyExtras(old, lesson.id, 2);
			const p = parseProgress(JSON.stringify(old));
			expect(p.solved).toContain(solvedKey(lesson.id, 2, LEGACY_LEVEL2_KEY));
			expect(tasksSolved(p, lesson)).toBe(true);
			expect(bonusSolved(p, lesson)).toBe(true);
			expect(starsOf(p, lesson)).toEqual([true, true, true]);
			expect(isComplete(p, lesson.id)).toBe(true);
			expect(completion(p).completed).toBe(1);
			for (const page of bonusPages(lesson)) {
				const task = practiceTasks(lesson)[page];
				if (task.id.startsWith("b")) expect(pageSolved(p, lesson, page)).toBe(false);
			}
			// Survives JSON roundtrip and reload.
			const reloaded = parseProgress(JSON.stringify(p));
			expect(tasksSolved(reloaded, lesson)).toBe(true);
			expect(bonusSolved(reloaded, lesson)).toBe(true);
			expect(starsOf(reloaded, lesson)).toEqual([true, true, true]);
			expect(isComplete(reloaded, lesson.id)).toBe(true);
		},
	);

	it.each(samples)(
		"never lets a new bonus answer complete any half-done former level 2: $id",
		(lesson) => {
			const oldIds = LEGACY_LEVEL2_IDS[lesson.id];
			const maxMask = (1 << oldIds.length) - 1;
			for (let mask = 1; mask < maxMask; mask++) {
				const subset = oldIds.filter((_, i) => (mask & (1 << i)) !== 0);
				const old = {
					...freshProgress(),
					level: 2,
					goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
					solved: subset.map((tid) => solvedKey(lesson.id, 2, tid)),
				};
				satisfyExtras(old, lesson.id, 1);
				const p = parseProgress(JSON.stringify(old));
				for (const bonus of bonusTasks(lesson))
					recordTask(p, lesson.id, bonus.id, true);
				expect(tasksSolved(p, lesson)).toBe(false);
				expect(isComplete(p, lesson.id)).toBe(false);
				expect(completion(p).completed).toBe(0);
				expect(starsOf(p, lesson)).toEqual([true, false, true]);
				for (const page of requiredPages(lesson))
					expect(pageSolved(p, lesson, page)).toBe(false);
			}
		},
	);

	it("never lets two tabs with partial legacy level 2 keys combine into a finished lesson", () => {
		const lesson = samples[0]; // f5-france
		const stored = freshProgress();
		stored.goals = [1, 2, 3].map((g) => `${lesson.id}:${g}`);
		stored.solved = [solvedKey(lesson.id, 2, "t1"), solvedKey(lesson.id, 2, "t2")];
		const own = freshProgress();
		own.goals = [1, 2, 3].map((g) => `${lesson.id}:${g}`);
		own.solved = [solvedKey(lesson.id, 2, "t3")];
		const merged = mergeProgress(stored, own, freshProgress());
		expect(tasksSolved(merged, lesson)).toBe(false);
		expect(isComplete(merged, lesson.id)).toBe(false);
		expect([...merged.solved].sort()).toEqual([
			bonusKey(lesson.id, "t1"),
			bonusKey(lesson.id, "t2"),
		]);
	});

	it("never migrates a synthetic :2:b1 key into :bonus:b1", () => {
		const lesson = samples[4]; // f5-fetes (b1, b2)
		const p = parseProgress(
			JSON.stringify({
				...freshProgress(),
				solved: [solvedKey(lesson.id, 2, "b1")],
			}),
		);
		expect(p.solved).toEqual([]);
		expect(pageSolved(p, lesson, bonusPages(lesson)[0])).toBe(false);
	});

	it("migrates raw :2: keys in both resetAt branches of mergeProgress", () => {
		const lesson = samples[0]; // f5-france
		const newer = {
			...freshProgress(),
			resetAt: 200,
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
			solved: [solvedKey(lesson.id, 2, "t1"), solvedKey(lesson.id, 2, "t3")],
		};
		const older = { ...freshProgress(), resetAt: 100 };
		const fromStored = mergeProgress(newer, older, freshProgress());
		expect(fromStored.solved).toEqual([bonusKey(lesson.id, "t1")]);
		expect(tasksSolved(fromStored, lesson)).toBe(false);
		const fromOwn = mergeProgress(older, newer, freshProgress());
		expect(fromOwn.solved).toEqual([bonusKey(lesson.id, "t1")]);
		expect(tasksSolved(fromOwn, lesson)).toBe(false);
	});

	it("opens legacy &level=1 and &level=2 links cleanly", () => {
		expect(parseTrainingDeepLink("#lesson=f5-france&level=1")).toEqual({
			lessonId: "f5-france",
		});
		expect(parseTrainingDeepLink("#lesson=f5-france&level=2")).toEqual({
			lessonId: "f5-france",
		});
		expect(parseTrainingDeepLink("", "?lesson=f5-france&level=2")).toEqual({
			lessonId: "f5-france",
		});
	});
});
