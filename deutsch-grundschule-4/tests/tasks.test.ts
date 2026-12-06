import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { checkAnswer, makeTask, markup, normaliseAnswer, plain, seeded } from "../src/exercises/tasks";
import { esc } from "../src/format";
import type { Level, Task } from "../src/types";

const RUNS = 80;

const GLUE =
	/^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|an|auf|in|im|zu|zur|zum|vom|von|mit|nach|bei|vor|über|für|am|ans|ins|beim)$/i;
const SUBJECT = /^(ich|du|er|sie|es|wir|ihr|man|tinto|tim|lea|mia|ben|oma)$/i;
const ARTICLE = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer)$/i;
/** Irregular finite verbs, plus anything ending in -t, -e, -st or -en. Not nouns or adjectives of this lesson. */
const NOT_VERB =
	/^(kalt|laut|wort|bindewort|satz|grund|sinn|ende|stelle|gegensatz|komma|film|wasser|hund|tür|schirm|jacke|geburtstag|brezen|sonne|ferien|kino|tee|kakao|haus|hause|stark|sehr|genau|sicher|froh|müde|lustig|drinnen|weiter|morgen|trotzdem|raus|vor|an|mit|ausverkauft|schwimmen|ruhig|märchen)$/i;
/** A bare separable verb ("hört zu") fills second position and the end at once. */
const PARTICLE = /^(ab|an|auf|aus|ein|her|hin|mit|vor|weg|zu|zurück)$/i;
const VERB = /(?:t|e|st|en)$|^(?:ist|sind|hat|mag|war|bin|bist|seid|wird|will|kann|muss|soll|darf|weiß|weiss)$/i;

function constituents(clause: string): string[][] {
	const words = clause
		.replace(/[„“"”]/g, "")
		.replace(/[^\p{L}\p{N}]+/gu, " ")
		.trim()
		.split(/\s+/)
		.filter(Boolean);
	const parts: string[][] = [];
	for (const word of words) {
		if (parts.length > 0 && GLUE.test(parts.at(-1)!.at(-1)!)) parts.at(-1)!.push(word);
		else parts.push([word]);
	}
	return parts;
}

function clausesOf(text: string): string[] {
	const out: string[] = [];
	for (const sentence of text.replace(/\([^)]*\)/g, " ").split(/[.!?;:…]+/))
		for (const piece of sentence.split(/,/))
			for (const bit of piece.split(/\b(?:und|oder|aber|denn|weil|dass|obwohl)\b/i)) {
				const words = bit.trim().split(/\s+/).filter(Boolean);
				if (words.length < 2) continue;
				out.push(words.join(" "));
			}
	return out;
}

/** Subject + finite verb, and nothing after it but a separable particle: second position and the end coincide. */
function verbIsSecondAndLast(clause: string): boolean {
	const parts = constituents(clause);
	const head = parts[0]?.[0] ?? "";
	const subjectLike = (parts[0]?.length === 1 && SUBJECT.test(head)) || (parts[0]?.length === 2 && ARTICLE.test(head));
	const verb = parts[1]?.length === 1 ? parts[1][0] : "";
	if (!subjectLike || !VERB.test(verb) || NOT_VERB.test(verb)) return false;
	if (parts.length === 2) return true;
	const particle = parts[2]?.length === 1 ? parts[2][0] : "";
	return parts.length === 3 && PARTICLE.test(particle);
}

function tasks(lessonId: string, level: Level): Task[] {
	const lesson = LESSONS.find((l) => l.id === lessonId);
	if (!lesson) throw new Error(lessonId);
	return Array.from({ length: RUNS }, (_, i) => makeTask(lesson.id, lesson.generators, level, i + 1));
}

describe("Generierte Aufgaben", () => {
	for (const lesson of LESSONS) {
		it(`${lesson.id}: 80 gültige Aufgaben je Stufe, die Stufen unterscheiden sich`, () => {
			expect(lesson.generators[1].length).toBeGreaterThanOrEqual(2);
			expect(lesson.generators[2].length).toBeGreaterThanOrEqual(2);
			const prompts: Record<Level, Set<string>> = { 1: new Set(), 2: new Set() };
			for (const level of [1, 2] as Level[]) {
				const list = tasks(lesson.id, level);
				for (const t of list) {
					const where = `${lesson.id} L${level}: ${t.prompt} ${t.material ?? ""}`;
					prompts[level].add(t.prompt);
					const visible = [t.prompt, t.material ?? "", t.hint, t.explanation, ...(t.options ?? []), ...t.accept].join(" ");
					expect(visible, where).not.toMatch(/undefined|NaN|\[object|null/);
					expect(t.key, where).not.toBe("");
					expect(t.hint.length, where).toBeGreaterThan(10);
					expect(t.accept.length, where).toBeGreaterThan(0);
					expect(checkAnswer(t, t.accept[0]).correct, where).toBe(true);
					if (t.kind === "choice") {
						const options = t.options ?? [];
						expect(options.length, where).toBeGreaterThanOrEqual(2);
						expect(new Set(options).size, where).toBe(options.length);
						expect(options.filter((o) => t.accept.includes(o)), where).toHaveLength(1);
						for (const o of options)
							if (!t.accept.includes(o)) expect(checkAnswer(t, o).correct, `${where} → ${o}`).toBe(false);
					} else {
						expect(checkAnswer(t, "").correct).toBe(false);
						// The answer is never printed in the task, except when copying it out is the task.
						if (!t.prompt.includes("heraus"))
							expect(plain(`${t.prompt} ${t.material ?? ""}`).includes(t.accept[0]), where).toBe(false);
					}
					for (const [wrong, hint] of Object.entries(t.mistakes ?? {})) {
						expect(hint.length, where).toBeGreaterThan(5);
						if (!t.accept.includes(wrong)) expect(checkAnswer(t, wrong), where).toEqual({ correct: false, hint });
					}
				}
				// Enough variety: at least six different questions per level.
				expect(new Set(list.map((t) => t.key)).size, `${lesson.id} L${level}`).toBeGreaterThanOrEqual(6);
			}
			const shared = [...prompts[1]].filter((p) => prompts[2].has(p));
			expect(shared, `${lesson.id}: level must change the task`).toEqual([]);
		});
	}

	it("never repeats the previous task when another one exists", () => {
		for (const lesson of LESSONS)
			for (const level of [1, 2] as Level[]) {
				let previous: string | undefined;
				for (let i = 1; i <= 40; i++) {
					const t = makeTask(lesson.id, lesson.generators, level, i, previous);
					expect(t.key, `${lesson.id} L${level} #${i}`).not.toBe(previous);
					previous = t.key;
				}
			}
	});

	it("is reproducible for the same attempt", () => {
		const l = LESSONS[1];
		expect(makeTask(l.id, l.generators, 2, 17)).toEqual(makeTask(l.id, l.generators, 2, 17));
		const a = seeded(5);
		const b = seeded(5);
		expect([a(), a(), a()]).toEqual([b(), b(), b()]);
	});
});

describe("Gleichwertige Antworten zählen", () => {
	const all = (id: string, level: Level) => {
		const l = LESSONS.find((x) => x.id === id);
		if (!l) throw new Error(id);
		return Array.from({ length: 200 }, (_, i) => makeTask(l.id, l.generators, level, i + 1));
	};
	it("accepts every word order behind the verb in the Umstellprobe", () => {
		const t = all("satzglieder-umstellprobe", 2).find((x) => x.kind === "text" && x.accept[0] === "Im Hof spielen die Kinder nach der Schule Fußball.");
		expect(t).toBeDefined();
		expect(checkAnswer(t as Task, "Im Hof spielen nach der Schule die Kinder Fußball.").correct).toBe(true);
		expect(checkAnswer(t as Task, "Im Hof die Kinder spielen nach der Schule Fußball.").correct).toBe(false);
	});
	it("accepts the short genitive and both perfect forms of schwimmen", () => {
		const baum = all("vier-faelle", 2).find((x) => x.accept[0] === "des Baumes");
		expect(checkAnswer(baum as Task, "des Baums").correct).toBe(true);
		const swim = all("zeitformen", 2).find((x) => x.accept[0] === "ist geschwommen");
		expect(checkAnswer(swim as Task, "hat geschwommen").correct).toBe(true);
	});
	it("accepts a weil or dass sentence in front, but keeps the order of aber and denn", () => {
		const tasks = all("saetze-verbinden", 2).filter((x) => x.key.startsWith("verbinde:"));
		const weil = tasks.find((x) => x.accept[0] === "Tim lacht laut, weil der Film lustig ist.");
		expect(checkAnswer(weil as Task, "Weil der Film lustig ist, lacht Tim laut.").correct).toBe(true);
		const dass = tasks.find((x) => x.accept[0] === "Ich weiß genau, dass Tinto Brezen mag.");
		expect(checkAnswer(dass as Task, "Dass Tinto Brezen mag, weiß ich genau.").correct).toBe(true);
		expect(checkAnswer(dass as Task, "Dass Tinto Brezen mag weiß ich genau.").hint).toMatch(/Komma/);
		const aber = tasks.find((x) => x.accept[0] === "Mia ist müde, aber sie spielt weiter.");
		expect(aber?.accept).toHaveLength(1);
	});
	it("keeps verb-second and verb-final in different places", () => {
		// A clause of only subject + finite verb ("Es klingelt.") puts the verb
		// in second position and at the end at once. Every clause in this lesson
		// has another part, so the two positions can be told apart.
		const lesson = LESSONS.find((l) => l.id === "saetze-verbinden");
		if (!lesson || lesson.workshop.kind !== "machine") throw new Error("saetze-verbinden");
		const texts = [
			...lesson.paragraphs,
			...lesson.example.lines,
			lesson.takeaway,
			lesson.check.wrong,
			lesson.check.explanation,
			lesson.quiz.answer,
			...lesson.quiz.wrong,
			lesson.workshop.intro,
		];
		const words = lesson.workshop.controls.find((c) => c.id === "wort")?.options ?? [];
		const orders = lesson.workshop.controls.find((c) => c.id === "folge")?.options ?? [];
		for (const wort of words)
			for (const folge of orders) texts.push(lesson.workshop.view({ wort, folge }).display);
		for (const level of [1, 2] as Level[])
			for (const t of all("saetze-verbinden", level))
				texts.push(t.prompt, t.material ?? "", t.hint, t.explanation, ...t.accept, ...(t.options ?? []));
		expect(texts.flatMap(clausesOf).filter(verbIsSecondAndLast)).toEqual([]);
		expect(lesson.example.lines.join("\n")).toContain("denn es regnet stark");
		expect(lesson.example.lines.join("\n")).toContain("weil es stark regnet");
	});
	it("counts every noun in the 'zwei Nomen' sentences", () => {
		// A first name is a noun too; the sentences hold exactly the two asked for.
		const names = /\b(lea|tim|mia|ben|tinto)\b/;
		for (const t of all("nomen-artikel", 2).filter((x) => x.key.startsWith("zwei-nomen:")))
			expect(t.material, t.key).not.toMatch(names);
	});
	it("fits the person-noun hint to the drawn verb", () => {
		const person = all("wortfamilien", 2).filter((x) => x.key.startsWith("person:"));
		expect(new Set(person.map((t) => t.key)).size).toBeGreaterThan(5);
		for (const t of person) {
			const verb = t.key.slice("person:".length);
			expect(t.hint, t.key).toContain(`„${verb.replace(/en$/, "")}“`);
			expect(t.hint.includes("Umlaut"), t.key).toBe(/[äöü]/.test(t.accept[1]));
		}
	});
	it("offers no second correct article in the case gaps", () => {
		// "___ Nachbarn" also took "den" (dative plural); such nouns are not used.
		for (const t of all("vier-faelle", 1).filter((x) => x.key.startsWith("artikel-fall:")))
			expect(t.material, t.key).not.toMatch(/Nachbarn/);
	});
});

describe("Antworten prüfen", () => {
	const t: Task = {
		prompt: "p",
		kind: "text",
		accept: ["Mia sagt: „Ich komme mit.“"],
		hint: "h",
		explanation: "e",
		key: "k",
		mistakes: { Hunt: "Verlängere!" },
	};
	it("ignores spaces and the quote style, not letters or case", () => {
		expect(checkAnswer(t, '  Mia  sagt: "Ich komme mit."  ').correct).toBe(true);
		expect(checkAnswer(t, "Mia sagt: „Ich komme mit.“").correct).toBe(true);
		expect(checkAnswer(t, "mia sagt: „ich komme mit.“")).toEqual({
			correct: false,
			hint: "Fast! Schau noch einmal auf große und kleine Anfangsbuchstaben.",
		});
		expect(checkAnswer(t, "Mia sagt: „Ich komme mit“").correct).toBe(false);
		expect(checkAnswer(t, "Hunt")).toEqual({ correct: false, hint: "Verlängere!" });
		expect(normaliseAnswer("a  b")).toBe("a b");
	});
	it("treats imperative direct speech with exclamation mark and accepts ASCII quotes", () => {
		const speechTasks = tasks("woertliche-rede", 2).filter((x) =>
			x.key.startsWith("umschreiben:") && x.material?.includes("Packt eure Hefte ein"),
		);
		expect(speechTasks.length).toBeGreaterThan(0);
		for (const speechTask of speechTasks) {
			expect(speechTask.material).toBe("„Packt eure Hefte ein!“, sagt der Lehrer.");
			expect(checkAnswer(speechTask, 'Der Lehrer sagt: "Packt eure Hefte ein!"').correct).toBe(true);
			expect(checkAnswer(speechTask, 'Der Lehrer sagt: "Packt eure Hefte ein."').correct).toBe(false);
		}
	});
	it("underlines marked parts and escapes the rest", () => {
		expect(markup("Ich sehe [[den <Hund>]].", esc)).toBe('Ich sehe <u class="mark">den &lt;Hund&gt;</u>.');
	});
});
