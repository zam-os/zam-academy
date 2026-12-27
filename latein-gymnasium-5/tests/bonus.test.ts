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
	setPartnerRecitation,
	updateDraft,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { solves } from "../src/studio/engine";
import {
	conjugate,
	conjugateIrregular,
	decline,
	IRREGULAR,
	NOUNS,
	VERBS,
} from "../src/studio/forms";
import { plain } from "../src/studio/rich";
import { TABLES } from "../src/studio/tables";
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
import type { ChoiceTask, PracticeTask, TapTask, TypeTask } from "../src/studio/types";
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
function onlyOption(task: ChoiceTask, fits: (option: string) => boolean): string {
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
	return task.segments.flatMap((segment, i) => (fits(clean(segment), i) ? [i] : []));
}

/** Whether a Latin word's penultimate syllable is light (stress jumps to antepenult). */
function hasAntepenultStress(word: string): boolean {
	// Treat diphthongs (ae, oe, au) as single long syllable nuclei.
	const nuclei = [...word.matchAll(/ae|oe|au|[aeiouāēīōū]/gi)];
	if (nuclei.length < 3) return false;
	const penult = nuclei[nuclei.length - 2];
	const ult = nuclei[nuclei.length - 1];
	if (penult[0].length === 2 || /[āēīōū]/i.test(penult[0])) return false; // long by nature
	const between = word.slice(
		(penult.index ?? 0) + penult[0].length,
		ult.index ?? word.length,
	);
	return between.length <= 1; // 2+ consonants -> heavy by position
}

const ROMAN_MONTHS_FROM_MARCH = [
	"Mārtius",
	"Aprīlis",
	"Māius",
	"Iūnius",
	"Quīntīlis",
	"Sextīlis",
	"September",
	"Octōber",
	"November",
	"December",
];
const DE_ORDINAL: Record<number, string> = {
	1: "erste",
	2: "zweite",
	3: "dritte",
	4: "vierte",
	5: "fünfte",
	6: "sechste",
	7: "siebte",
	8: "achte",
	9: "neunte",
	10: "zehnte",
	11: "elfte",
	12: "zwölfte",
};

type RuleCheck = (task: PracticeTask) => void;

/* ---------- 1. Independent rule, morphology & calculation checks (29 of 88) ---------- */

const RULE_CHECKED: Record<string, RuleCheck> = {
	// gate.ts
	"l5-aussprache-betonung:t2": (task) => {
		const c = task as ChoiceTask;
		const word = /\*([a-zāēīōū]+)\*/i.exec(task.question)?.[1] ?? "";
		expect(word).toBeTruthy();
		// Penult vowel is short (no macron) and followed by >=2 consonants -> position length.
		expect(hasAntepenultStress(word)).toBe(false);
		expect(word).not.toMatch(/[āēīōū]/);
		expect(onlyOption(c, (o) => /zwei Konsonanten/i.test(o))).toBe(c.answer);
	},
	"l5-aussprache-betonung:t4": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("vorn betont");
		expect(onlyOption(c, (o) => hasAntepenultStress(o))).toBe(c.answer);
	},
	"l5-wortarten-wortfelder:t3": (task) => {
		const c = task as ChoiceTask;
		// A word field shares a topic with distinct stems; a word family shares the initial stem.
		const sharesStem = (row: string): boolean => {
			const words = row.split(/,\s*/).map((w) => normalise(w));
			return words.every((w) => w.slice(0, 2) === words[0].slice(0, 2));
		};
		expect(onlyOption(c, (o) => !sharesStem(o))).toBe(c.answer);
	},
	"l5-wendungen-sentenzen:t1": (task) => {
		const c = task as ChoiceTask;
		const year = /A\. D\. (\d+)/.exec(clean(c.question))?.[1];
		expect(year).toBeTruthy();
		expect(
			onlyOption(c, (o) => o.includes(year!) && /Jahr.*nach Christus/.test(o)),
		).toBe(c.answer);
	},
	// pantheon.ts
	"l5-a-o-deklination:t2": (task) => {
		const t = task as TypeTask;
		const accSg = decline(
			{ type: "o", stem: "agr", nominative: "ager", german: "das Feld" },
			0,
			3,
		);
		expect(solves(t, accSg)).toBe(true);
		expect(solves(t, "agerum")).toBe(false);
	},
	"l5-dritte-deklination:t2": (task) => {
		const c = task as ChoiceTask;
		const accSg = decline(
			{ type: "3n", stem: "mar", nominative: "mare", ium: true, german: "das Meer" },
			0,
			3,
		);
		expect(onlyOption(c, (o) => o === accSg)).toBe(c.answer);
	},
	"l5-dritte-deklination:b1": (task) => {
		const tap = task as TapTask;
		// Verify canonical forms from forms.ts (rēgem, cīvium), then flag invalid -xem / i-stem -um.
		expect(decline(NOUNS.rex, 0, 3)).toBe("rēgem");
		expect(decline(NOUNS.civis, 1, 1)).toBe("cīvium");
		const wrong = matchingIndices(
			tap,
			(seg) => /\b[a-zāēīōū]+xem\b/.test(seg) || /\b(?:cīv|nāv|urb)um\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"l5-u-e-deklination:t4": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("weiblich");
		// Derive feminine u-declension noun directly from the lesson's teaching chips (tagged "f.").
		const piece = studioLesson("l5-u-e-deklination").pieces[0];
		expect(piece.kind).toBe("text");
		const femChips = (piece.kind === "text" ? (piece.chips ?? []) : [])
			.filter((row) => row.some((chip) => chip.text === "f."))
			.map((row) => clean(row[0].text));
		expect(femChips.length).toBeGreaterThan(0);
		expect(onlyOption(c, (o) => femChips.includes(o))).toBe(c.answer);
	},
	"l5-adjektive-kng:b1": (task) => {
		const tap = task as TapTask;
		// Verify manus is feminine from l5-u-e-deklination takeaway and templa is neuter plural via forms.ts.
		expect(findLesson("l5-u-e-deklination")!.takeaway).toContain("manus f.");
		const neutPl = decline(
			{ type: "n", stem: "templ", german: "der Tempel" },
			1,
			0,
		);
		expect(neutPl).toBe("templa");
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bmanus [a-zāēīōū]+(?:us|er)\b/.test(seg) ||
				new RegExp(`\\b${neutPl} [a-zāēīōū]+ae\\b`).test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"l5-adjektive-kng:b2": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		// Singular verb (-t) requires a singular subject, so the -ēs adjective must agree with the Akk. Pl. noun (-ōs/-ās).
		expect(q).toMatch(/\b[a-zāēīōū]+it\./);
		expect(q).toMatch(/\b[a-zāēīōū]+ēs\b/);
		const accPlNoun = /\b([a-zāēīōū]+(?:ōs|ās))\b/i.exec(q)?.[1] ?? "";
		expect(accPlNoun).toBeTruthy();
		expect(
			onlyOption(c, (o) => o.includes(accPlNoun) && /Akkusativ Plural/.test(o)),
		).toBe(c.answer);
	},
	"l5-pronomina:t3": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("quae");
		// Feminine singular -a noun in the main clause before the relative pronoun.
		const relIdx = tap.segments.indexOf("quae");
		const hits = matchingIndices(
			tap,
			(seg, i) => i < relIdx && /^[a-zāēīōū]+a$/.test(seg),
		);
		expect(hits).toEqual(tap.answers);
	},
	"l5-numeralia:t4": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("zweiten");
		// Derive the 2nd ordinal from TABLES.numbers ("II", "duo", "secundus") and form Abl. Sg. m. (-ō).
		const ordinal2 = TABLES.numbers.rows[1][2];
		expect(ordinal2).toBe("secundus");
		const ablOrdinal = ordinal2.replace(/us$/, "ō");
		expect(
			onlyOption(c, (o) => new RegExp(`^in [a-zāēīōū]+ō ${ablOrdinal}$`).test(o)),
		).toBe(c.answer);
	},
	"l5-numeralia:b1": (task) => {
		const c = task as ChoiceTask;
		const month = /\*([A-Z][a-z]+)\*/.exec(task.question)?.[1] ?? "";
		const pos = ROMAN_MONTHS_FROM_MARCH.indexOf(month) + 1;
		expect(pos).toBeGreaterThan(0);
		expect(onlyOption(c, (o) => o.includes(`der ${DE_ORDINAL[pos]} Monat`))).toBe(
			c.answer,
		);
	},
	// circus.ts
	"l5-praesens-konjugationen:t4": (task) => {
		const c = task as ChoiceTask;
		// Imperative plural to friends -> ends in -te!
		expect(clean(c.question)).toContain("Freunde");
		expect(onlyOption(c, (o) => /te!$/.test(o))).toBe(c.answer);
	},
	"l5-praesens-konjugationen:b1": (task) => {
		const tap = task as TapTask;
		// Flag unshortened *dīce/*dūce/*face and a-conj verb with -unt instead of -ant.
		const aConjStems = new Set(["voc", "am", "laud", "clām", "port"]);
		const wrong = matchingIndices(tap, (seg) => {
			if (/\b(?:dīce|dūce|face)\b/i.test(seg)) return true;
			const m = /\b([a-zāēīōū]+)unt\b/i.exec(seg);
			return Boolean(m && aConjStems.has(m[1].toLowerCase()));
		});
		expect(wrong).toEqual(tap.answers);
	},
	"l5-esse-posse-velle:t4": (task) => {
		const c = task as ChoiceTask;
		// Tense 2 = Futur I, person 2 = 3. Sg.
		const fut3sg = conjugateIrregular(IRREGULAR.esse, 2, 2);
		expect(onlyOption(c, (o) => o === fut3sg)).toBe(c.answer);
	},
	"l5-esse-posse-velle:b1": (task) => {
		const tap = task as TapTask;
		// Derive valid present forms of velle from forms.ts; flag invalid vol* forms and Nōlī(te) clauses missing a -re infinitive.
		const validVelle = new Set(
			[0, 1, 2, 3, 4, 5].map((p) => conjugateIrregular(IRREGULAR.velle, 0, p)),
		);
		expect(validVelle.has("vult")).toBe(true);
		const wrong = matchingIndices(tap, (seg) => {
			const volForm = /\b(vol[a-zāēīōū]+)\b/i.exec(seg)?.[1];
			if (volForm && !validVelle.has(volForm.toLowerCase())) return true;
			if (/\bNōlī(?:te)?\b/.test(seg) && !/\b[a-zāēīōū]+re\b/.test(seg))
				return true;
			return false;
		});
		expect(wrong).toEqual(tap.answers);
	},
	"l5-imperfekt-futur1:t2": (task) => {
		const t = task as TypeTask;
		// Tense 2 = Futur I, person 0 = 1. Sg.
		const fut1sg = conjugate(VERBS.vocare, 2, 0);
		expect(solves(t, fut1sg)).toBe(true);
		expect(solves(t, "vocam")).toBe(false);
	},
	"l5-perfektbildung:t2": (task) => {
		const c = task as ChoiceTask;
		// s-perfect of -cere verb: c + s -> x + -ī.
		const inf = /\*([a-zāēīōū]+)cere\*/.exec(task.question)?.[1] ?? "";
		expect(inf).toBeTruthy();
		expect(onlyOption(c, (o) => o === `${inf}xī`)).toBe(c.answer);
	},
	"l5-plusquamperfekt-futur2:t3": (task) => {
		const tap = task as TapTask;
		// Tense 5 = Futur II, person 2 = 3. Sg.
		const fut2 = conjugate(VERBS.vocare, 5, 2);
		const hits = matchingIndices(tap, (seg) => seg === fut2);
		expect(hits).toEqual(tap.answers);
	},
	// aqueduct.ts
	"l5-rektion-wortstellung:t2": (task) => {
		const c = task as ChoiceTask;
		expect(findLesson("l5-rektion-wortstellung")!.takeaway).toContain("sine + Abl.");
		// 3rd declension Abl. Sg. ends in -e (patre), not -em (Akk) or -is (Gen).
		expect(onlyOption(c, (o) => /^sine [a-zāēīōū]+e$/.test(o))).toBe(c.answer);
	},
	"l5-rektion-wortstellung:t3": (task) => {
		const tap = task as TapTask;
		// Two words agreeing in Akk. Pl. m. (-ōs) across hyperbaton.
		const hits = matchingIndices(tap, (seg) => /ōs$/i.test(seg));
		expect(hits).toEqual(tap.answers);
	},
	"l5-ablativ-funktionen:t2": (task) => {
		const c = task as ChoiceTask;
		// Accompaniment of a person requires cum + Abl. Sg. f. (-ā), not bare ablative or -am.
		expect(onlyOption(c, (o) => /^cum [a-zāēīōū]+ā$/.test(o))).toBe(c.answer);
	},
	"l5-satzarten-nebensaetze:t4": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("Nein");
		expect(findLesson("l5-satzarten-nebensaetze")!.takeaway).toContain("num (Nein erwartet)");
		expect(onlyOption(c, (o) => /^Num\b/.test(o))).toBe(c.answer);
	},
	"l5-aci:t1": (task) => {
		const tap = task as TapTask;
		// AcI = Akkusativ (-um/-am/-ōs/-ās/-em) + Infinitiv (-re/-isse).
		const hits = matchingIndices(
			tap,
			(seg) => /um\.?$/.test(seg) || /re\.?$/.test(seg),
		);
		expect(hits).toEqual(tap.answers);
	},
	// colosseum.ts
	"l5-griechenland-rom:t4": (task) => {
		const tap = task as TapTask;
		// Object of cēpit = two Akk. Sg. words ending in -um / -em.
		const hits = matchingIndices(tap, (seg) => /(?:um|em)$/.test(seg));
		expect(hits).toEqual(tap.answers);
	},
	// forum.ts
	"l5-senat-werte:t2": (task) => {
		const tap = task as TapTask;
		// Cross-check accusative targets following ergā against the lesson's pietās piece chips.
		const piece = studioLesson("l5-senat-werte").pieces[1];
		const ergaNouns = new Set(
			(piece.kind === "text" ? (piece.chips ?? []) : [])
				.flat()
				.map((chip) => clean(chip.text).replace(/^ergā\s+/, "")),
		);
		const erga = tap.segments.indexOf("ergā");
		const hits = matchingIndices(
			tap,
			(seg, i) => i > erga && ergaNouns.has(seg) && /(?:ōs|ēs|am)$/.test(seg),
		);
		expect(hits).toEqual(tap.answers);
	},
	"l5-kalender-zeit:t3": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		const baseYear = Number(/(\d+)\s*v\.\s*Chr\.\s*ist das Jahr 1/.exec(q)?.[1]);
		const askYear = Number(/Welches Jahr ist (\d+)\s*v\.\s*Chr\./.exec(q)?.[1]);
		const auc = baseYear - askYear + 1;
		expect(auc).toBeGreaterThan(1);
		expect(onlyOption(c, (o) => o === `${auc} a. u. c.`)).toBe(c.answer);
	},
	// capitol.ts
	"l5-olympier:t3": (task) => {
		const tap = task as TapTask;
		// Derive the Capitoline Triad directly from l5-olympier's teaching piece "Die drei vom Kapitol".
		const piece = studioLesson("l5-olympier").pieces[1];
		expect(piece.title).toContain("Kapitol");
		const triad = new Set(
			(piece.kind === "text" ? (piece.chips ?? []) : []).flat().map((chip) => clean(chip.text)),
		);
		expect(triad.size).toBe(3);
		const hits = matchingIndices(tap, (seg) => triad.has(seg));
		expect(hits).toEqual(tap.answers);
	},
};

/* ---------- 2. Hand-verified cultural, historical, pragmatic & translation tasks (59 of 88) ---------- */

const HAND_CHECKED: Record<string, string | number[]> = {
	"l5-grundwortschatz-lernen:t1": "~Der Junge läuft in den Wald.",
	"l5-grundwortschatz-lernen:b1": "~verhandelt (spricht mit dem Senat über den Krieg)",
	"l5-wortarten-wortfelder:b1": [0, 3],
	"l5-wortbildung-kontext:t2": "Schnelligkeit",
	"l5-wortbildung-kontext:t4": "~eifrig",
	"l5-wendungen-sentenzen:t4": "Ad rem!",
	"l5-europa-sprachen:t1": "liber",
	"l5-europa-sprachen:t2": "Tafel",
	"l5-a-o-deklination:t1": "~Die Jungen sehen den Bauern.",
	"l5-u-e-deklination:b1": "~Akkusativ Plural („er sieht die Heere“)",
	"l5-pronomina:t4": "~für sich selbst",
	"l5-imperfekt-futur1:b1": "~Bei *vidēre* (e-Konjugation) gehört das *e* zum Stamm; bei *dīcere* (konsonantisch) zeigt *-e-* das Futur I.",
	"l5-perfektbildung:t4": "~Heri heißt „gestern“.",
	"l5-plusquamperfekt-futur2:t1": "~Der Konsul sprach.",
	"l5-imperfekt-perfekt-gebrauch:t1": "~Die Sonne kam heraus.",
	"l5-imperfekt-perfekt-gebrauch:t3": "bellte",
	"l5-satzglieder-abfrage:t2": "~der Königin",
	"l5-satzglieder-abfrage:t4": "~nach Ort, Zeit und Attributen",
	"l5-kasus-gen-dat-akk:t2": "Mihi",
	"l5-kasus-gen-dat-akk:t4": "~Der Garten gehört der Königin.",
	"l5-ablativ-funktionen:t1": "~Womit?",
	"l5-satzarten-nebensaetze:t1": "~während der Vater schläft",
	"l5-aci:t2": "~Julia",
	"l5-rom-topografie:t1": "~am Tiber, nahe der Insel",
	"l5-rom-topografie:t3": "~Palatin und Aventin",
	"l5-spiele-bauten:t1": "~ein Amphitheater",
	"l5-spiele-bauten:t4": "~Sie wollten beim Volk beliebt sein.",
	"l5-thermen-aquaedukt-ostia:t1": "~Das Wasser beschädigt den Kanal.",
	"l5-thermen-aquaedukt-ostia:t4": "~Man traf sich, trieb Sport und konnte lesen.",
	"l5-caput-mundi-kunst:t1": "~Der Bogen stürzt ein.",
	"l5-caput-mundi-kunst:t3": "~Sie ist wahrscheinlich römisch.",
	"l5-griechenland-rom:t1": "~ionisch",
	"l5-senat-werte:b1": "fidēs",
	"l5-familie-namen:t2": "Maximus",
	"l5-familie-namen:b1": [0, 4],
	"l5-sklaven-gladiatoren:t1": "~Besitz seines Herrn",
	"l5-sklaven-gladiatoren:t2": [4, 6],
	"l5-schule-schreiben-kleidung:t1": "~Stil",
	"l5-schule-schreiben-kleidung:t3": "~Das ist verboten.",
	"l5-kalender-zeit:t2": "~im Juni",
	"l5-religion-auspizien:t2": [1, 2],
	"l5-religion-auspizien:b1": [2, 4],
	"l5-olympier:t1": "Iūnō",
	"l5-tod-unterwelt:t1": "~ein römischer Grabstein",
	"l5-tod-unterwelt:t2": [2],
	"l5-herkules-aeneas:t1": "~Herkules stellt sich dem Löwen.",
	"l5-herkules-aeneas:t4": "Latium",
	"l5-romulus-koenige-quellen:t1": "~Die Wölfin die Zwillinge",
	"l5-romulus-koenige-quellen:b1": "~Er lebte Jahrhunderte später, und aus der Frühzeit Roms gab es kaum Aufzeichnungen.",
	"l5-text-erschliessen:t1": "schola, discipulī, tabula",
	"l5-text-erschliessen:t2": [0, 5],
	"l5-uebersetzen-pruefen:t2": [3],
	"l5-uebersetzen-pruefen:t4": "~Ich sehe, dass der Junge läuft.",
	"l5-vortrag-stellungnahme:t1": "~nach *videt*",
	"l5-vortrag-stellungnahme:b1": "~eine eigene Begründung mit Beispiel aus Antike oder Gegenwart",
	"l5-lernplan-hilfsmittel:t3": "mittere",
	"l5-lernplan-hilfsmittel:b1": "~Sie wandert zurück in Fach 1, damit du sie bald wieder aktiv abrufst.",
	"l5-kreativ-gemeinsam:t1": "Mārs et Volcānus",
	"l5-kreativ-gemeinsam:t3": "Die Wölfin rettet die Jungen",
};

/** Exact kept (t1..t4) vs newly written (b1/b2) bonus IDs across all 44 lessons. */
const KEPT_COUNT = 72;
const NEW_COUNT = 16;

describe("bonus tasks: quality rules and independent verification", () => {
	it("gives every lesson exactly two bonus tasks without tips and pins kept vs new IDs", () => {
		expect(STUDIO).toHaveLength(44);
		expect(allBonus).toHaveLength(44 * BONUS_TASKS);
		let kept = 0;
		let rewritten = 0;
		for (const { lesson, task } of allBonus) {
			expect(task.tip, `${lesson.id}:${task.id} must have no tip`).toBeUndefined();
			expect(task.id).toMatch(/^(t[1-4]|b[12])$/);
			if (task.id.startsWith("t")) {
				expect(LEGACY_LEVEL2_IDS[lesson.id]).toContain(task.id);
				kept++;
			} else rewritten++;
		}
		expect(kept).toBe(KEPT_COUNT);
		expect(rewritten).toBe(NEW_COUNT);
	});

	it("pins all 176 v0.1 level 2 transfer IDs across all 44 lessons", () => {
		expect(Object.keys(LEGACY_LEVEL2_IDS).sort()).toEqual(
			LESSONS.map((l) => l.id).sort(),
		);
		const total = Object.values(LEGACY_LEVEL2_IDS).reduce(
			(sum, ids) => sum + ids.length,
			0,
		);
		expect(total).toBe(176);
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
				expect(task.wrong.length, `${key} needs >= 3 choices`).toBeGreaterThanOrEqual(2);
				expect(task.hints, `${key} hints`).toHaveLength(task.wrong.length);
				const allOpts = [task.answer, ...task.wrong].map(clean);
				expect(new Set(allOpts).size, `${key} unique options`).toBe(allOpts.length);
				for (const hint of task.hints ?? []) {
					expect(clean(hint).length, `${key} hint length`).toBeGreaterThan(10);
					expect(clean(hint), `${key} hint != explain`).not.toBe(clean(task.explain));
				}
			} else if (task.kind === "tap") {
				expect(task.segments.length, `${key} segments`).toBeGreaterThanOrEqual(3);
				expect(task.answers.length, `${key} answers`).toBeGreaterThanOrEqual(1);
				expect(task.answers.length, `${key} not all segments`).toBeLessThan(task.segments.length);
				expect(new Set(task.answers).size, `${key} unique answers`).toBe(task.answers.length);
				for (const i of task.answers) {
					expect(i).toBeGreaterThanOrEqual(0);
					expect(i).toBeLessThan(task.segments.length);
				}
			} else {
				for (const r of req)
					if (r.kind === "type")
						expect(normalise(task.answers[0]), key).not.toBe(normalise(r.answers[0]));
				expect(
					normalise(clean(task.explain)),
					`${key} explain should mention answer`,
				).toContain(normalise(clean(task.answers[0])));
			}
		}
	});

	it("uses distinct target index pairs across all new b1 tap tasks (no clicking pattern)", () => {
		const newTaps = allBonus.filter(
			({ task }) => task.id.startsWith("b") && task.kind === "tap",
		);
		expect(newTaps).toHaveLength(7);
		const pairs = newTaps.map(({ task }) => (task as TapTask).answers.join(","));
		expect(new Set(pairs).size).toBe(newTaps.length);
	});

	it("verifies every single bonus task once by rule/morphology or hand-checked table", () => {
		const ruleKeys = Object.keys(RULE_CHECKED);
		const handKeys = Object.keys(HAND_CHECKED);
		for (const k of ruleKeys) expect(handKeys).not.toContain(k);
		expect([...ruleKeys, ...handKeys].sort()).toEqual(
			allBonus.map((b) => b.key).sort(),
		);
		expect(ruleKeys).toHaveLength(29);
		expect(handKeys).toHaveLength(59);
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
			else if (task.kind === "tap") expect(task.answers).toEqual(expected);
			else expect(task.answers).toContain(expected);
		},
	);
});

describe("legacy progress protection (AGENTS.md section 3)", () => {
	// Representative lessons across kept/new layouts, recitation and ownText:
	// - both kept + recitation: l5-aussprache-betonung (t2, t4)
	// - b1 at index 0, t4 at index 1: l5-u-e-deklination (b1, t4)
	// - t2 at index 0, b1 at index 1: l5-dritte-deklination (t2, b1)
	// - both rewritten: l5-adjektive-kng (b1, b2)
	// - ownText + recitation + t1/b1: l5-vortrag-stellungnahme (t1, b1)
	const samples = [
		findLesson("l5-aussprache-betonung")!,
		findLesson("l5-u-e-deklination")!,
		findLesson("l5-dritte-deklination")!,
		findLesson("l5-adjektive-kng")!,
		findLesson("l5-vortrag-stellungnahme")!,
	];

	function satisfyExtras(
		progress: ReturnType<typeof freshProgress>,
		lessonId: string,
		slot: 1 | 2 = 1,
	): void {
		const lesson = findLesson(lessonId)!;
		if (lesson.recitation) setPartnerRecitation(progress, lessonId, true);
		if (STUDIO.find((s) => s.id === lessonId)?.ownText) {
			const text = "Der Frieden ist die Grundlage für ein gutes Leben aller Menschen.";
			updateDraft(progress, lessonId, slot, text);
			progress.writingDone.push(writingKey(lessonId, slot));
		}
	}

	it("keeps every task solved on former level 1 counting", () => {
		const lesson = samples[1];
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
		const lesson = samples[2]; // l5-dritte-deklination: t2 kept (index 0), b1 new (index 1)
		const old = {
			...freshProgress(),
			level: 2,
			solved: [
				solvedKey(lesson.id, 2, "t2"), // kept
				solvedKey(lesson.id, 2, "t1"), // retired
			],
		};
		const p = parseProgress(JSON.stringify(old));
		const [pBonus0, pBonus1] = bonusPages(lesson);
		expect(pageSolved(p, lesson, pBonus0)).toBe(true);
		expect(pageSolved(p, lesson, pBonus1)).toBe(false);
		expect(bonusSolved(p, lesson)).toBe(false);
		expect(tasksSolved(p, lesson)).toBe(false);
		expect(p.solved).toEqual([bonusKey(lesson.id, "t2")]);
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
				// Required pages remain unsolved.
				for (const page of requiredPages(lesson))
					expect(pageSolved(p, lesson, page)).toBe(false);
			}
		},
	);

	it("never lets two tabs with partial legacy level 2 keys combine into a finished lesson", () => {
		const lesson = samples[1]; // l5-u-e-deklination
		const stored = freshProgress();
		stored.goals = [1, 2, 3].map((g) => `${lesson.id}:${g}`);
		stored.solved = [solvedKey(lesson.id, 2, "t1"), solvedKey(lesson.id, 2, "t2")];
		const own = freshProgress();
		own.goals = [1, 2, 3].map((g) => `${lesson.id}:${g}`);
		own.solved = [solvedKey(lesson.id, 2, "t3"), solvedKey(lesson.id, 2, "t4")];
		const merged = mergeProgress(stored, own, freshProgress());
		expect(tasksSolved(merged, lesson)).toBe(false);
		expect(isComplete(merged, lesson.id)).toBe(false);
		expect(merged.solved).toEqual([bonusKey(lesson.id, "t4")]);
	});

	it("opens legacy &level=1 and &level=2 links cleanly", () => {
		expect(parseTrainingDeepLink("#lesson=l5-aci&level=1")).toEqual({
			lessonId: "l5-aci",
		});
		expect(parseTrainingDeepLink("#lesson=l5-aci&level=2")).toEqual({
			lessonId: "l5-aci",
		});
		expect(parseTrainingDeepLink("", "?lesson=l5-aci&level=2")).toEqual({
			lessonId: "l5-aci",
		});
	});
});
