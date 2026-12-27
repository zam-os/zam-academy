import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { ExerciseTask } from "../src/model/types";

// Reads each bonus task the way a child does, from its words, and calculates
// the answer a second time without the numbers inside the generator.
const strip = (html: string): string =>
	html.replace(/<\/?span[^>]*>/g, "").replace(/<\/?[a-z][^>]*>/gi, " ").replace(/&lt;/g, "<");
const read = (text: string): number =>
	Number(text.replace(/\./g, "").replace("−", "-").replace(",", "."));
const numbers = (text: string): number[] =>
	(text.match(/−?\d+(?:\.\d{3})*(?:,\d+)?/g) ?? []).map(read);
const WORDS = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"];
const isPrime = (n: number): boolean => {
	for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
	return n > 1;
};
const roundTo = (n: number, unit: number): number =>
	Math.floor(n / unit + 0.5) * unit;
const LETTERS: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
const fromRoman = (text: string): number =>
	[...text].reduce((sum, c, i) => {
		const [here, next] = [LETTERS[c], LETTERS[text[i + 1]] ?? 0];
		return sum + (here < next ? -here : here);
	}, 0);
/** Signs of one Roman digit: 4 is IV and 9 is IX in every place. */
const ROMAN_SIGNS: Record<number, number> = {
	0: 0, 1: 1, 2: 2, 3: 3, 4: 2, 5: 1, 6: 2, 7: 3, 8: 4, 9: 2,
};
const HIGH: Record<string, number> = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
/** "2³ · 5" and "3 · 10⁴" as numbers. */
const powers = (text: string): number =>
	text
		.split(" · ")
		.map((factor) => {
			const [, base, high] = /^(\d+)([⁰¹²³⁴-⁹]?)$/.exec(factor.trim()) ?? [];
			expect(base, text).toBeTruthy();
			return Number(base) ** (high ? HIGH[high] : 1);
		})
		.reduce((a, b) => a * b, 1);

type Solve = (text: string, task: ExerciseTask) => (number | string)[];
const optionsOf = (task: ExerciseTask, index = 0): string[] => {
	const field = task.fields[index];
	if (field.kind !== "choice") throw new Error("choice expected");
	return field.options.map(strip);
};
/** The one option that fits; more or fewer than one is an error in the task. */
const only = (
	task: ExerciseTask,
	fits: (option: string) => boolean,
	index = 0,
): string => {
	const hits = optionsOf(task, index).filter(fits);
	expect(hits, strip(task.prompt)).toHaveLength(1);
	return hits[0];
};
/** The one whole number that fits, found by trying all of them. */
const search = (fits: (n: number) => boolean, from = 0, to = 5000): number => {
	const hits = [];
	for (let n = from; n <= to; n++) if (fits(n)) hits.push(n);
	expect(hits).toHaveLength(1);
	return hits[0];
};
/** The value of "(6 + 7) · 3²" as the page writes it. */
const value = (term: string): number => {
	const js = term.replace(/²/g, "**2").replace(/·/g, "*").trim();
	expect(js, term).toMatch(/^[\d\s()+*]+$/);
	return Function(`return ${js}`)() as number;
};
/** The number x that makes "a + ? = c" and the like true. */
const missing = (text: string): number => {
	const equation = text.split("Fragezeichens? ")[1].replace(/−/g, "-");
	const [left, right] = equation.split(" = ");
	const js = left.replace(/:/g, "/").replace(/·/g, "*").replace("?", "(x)");
	expect(js).toMatch(/^[\dx\s()+*/-]+$/);
	const holds = Function("x", `return ${js} === ${right}`);
	const hits = [];
	for (let x = -400; x <= 400; x++) if (x && holds(x)) hits.push(x);
	expect(hits, text).toHaveLength(1);
	return hits[0];
};
// What is true about triangles and quadrilaterals, written down a second time.
const TRIANGLES: Record<string, boolean> = {
	"Ein Dreieck kann zwei rechte Winkel haben.": false,
	"Ein Dreieck kann zwei stumpfe Winkel haben.": false,
	"Ein gleichseitiges Dreieck kann rechtwinklig sein.": false,
	"Jedes gleichschenklige Dreieck ist auch gleichseitig.": false,
	"Ein stumpfwinkliges Dreieck hat drei stumpfe Winkel.": false,
	"Ein rechtwinkliges Dreieck kann gleichschenklig sein.": true,
	"Ein stumpfwinkliges Dreieck kann gleichschenklig sein.": true,
	"Jedes gleichseitige Dreieck ist auch gleichschenklig.": true,
	"Jedes gleichseitige Dreieck ist spitzwinklig.": true,
	"In einem rechtwinkligen Dreieck sind zwei Winkel spitz.": true,
};
/** Real quadrilaterals as corners; the statements are measured on them. */
type Point = [number, number];
const SHAPES: Record<string, Point[]> = {
	square: [[0, 0], [4, 0], [4, 4], [0, 4]],
	rectangle: [[0, 0], [6, 0], [6, 4], [0, 4]],
	rhombus: [[0, 0], [5, 0], [8, 4], [3, 4]],
	parallelogram: [[0, 0], [6, 0], [8, 3], [2, 3]],
	trapezium: [[0, 0], [9, 0], [6, 3], [1, 3]],
	equalLegs: [[0, 0], [8, 0], [6, 3], [2, 3]],
	rightTrapezium: [[0, 0], [8, 0], [5, 3], [0, 3]],
	kite: [[0, 0], [3, 2], [0, 7], [-3, 2]],
};
const facts = (p: Point[]) => {
	const side = (i: number): Point => [
		p[(i + 1) % 4][0] - p[i % 4][0],
		p[(i + 1) % 4][1] - p[i % 4][1],
	];
	const long = (i: number) => Math.hypot(...side(i));
	const same = (a: number, b: number) => Math.abs(a - b) < 1e-9;
	const parallel = (i: number, j: number) => {
		const [a, b] = [side(i), side(j)];
		return same(a[0] * b[1], a[1] * b[0]);
	};
	const angle = (i: number) => {
		const [a, b] = [side(i + 3), side(i)];
		return Math.acos((-a[0] * b[0] - a[1] * b[1]) / (long(i + 3) * long(i)));
	};
	const right = [0, 1, 2, 3].filter((i) => same(angle(i), Math.PI / 2)).length;
	const pairs = [parallel(0, 2), parallel(1, 3)].filter(Boolean).length;
	const all = [1, 2, 3].every((i) => same(long(0), long(i)));
	return {
		"vier gleich lange Seiten": all,
		"vier rechte Winkel": right === 4,
		"zwei Paare paralleler Seiten": pairs === 2,
		"ein Paar paralleler Seiten": pairs >= 1,
		"ein Quadrat": all && right === 4,
		"ein Rechteck": right === 4,
		"eine Raute": all,
		"ein Parallelogramm": pairs === 2,
		"Ein Winkel misst 90°.": right > 0,
		"Zwei Nachbarseiten sind gleich lang.": [0, 1, 2, 3].some((i) => same(long(i), long(i + 1))),
		"Gegenüberliegende Seiten sind parallel.": pairs === 2,
		"Gegenüberliegende Seiten sind gleich lang.": same(long(0), long(2)) && same(long(1), long(3)),
		"Gegenüberliegende Winkel sind gleich groß.": same(angle(0), angle(2)) && same(angle(1), angle(3)),
		"Die beiden anderen Seiten sind auch parallel.": pairs === 2,
		"Die beiden anderen Seiten sind gleich lang.":
			(parallel(0, 2) && same(long(1), long(3))) || (parallel(1, 3) && same(long(0), long(2))),
	} as Record<string, boolean>;
};
const enough = (given: string, extra: string, target: string): boolean => {
	const own = Object.values(SHAPES).map(facts);
	for (const name of [given, extra, target]) expect(own[0], name).toHaveProperty([name]);
	const left = own.filter((f) => f[given] && f[extra]);
	expect(left.length).toBeGreaterThan(0);
	return left.every((f) => f[target]);
};
const SOLVE: Record<string, Solve> = {
	"nz-1-zahlenmenge/nachbarn": (text) => {
		const [from, to] = numbers(text);
		let count = 0;
		for (let n = from + 1; n < to; n++) count++;
		return [count];
	},
	"nz-1-zahlenmenge/groesste-zahl": (text) => {
		const [places] = numbers(text);
		const most = Number("9".repeat(places));
		expect(String(most + 1).length, text).toBeGreaterThan(places);
		return [most, String(most + 1).length];
	},
	"nz-2-stufenzahlen/stelle-wert": (text) => {
		const [number, digit] = numbers(text);
		const all = String(number);
		const [left, right] = [all.indexOf(String(digit)), all.lastIndexOf(String(digit))];
		expect(left).toBeLessThan(right);
		expect([...all].filter((c) => c === String(digit))).toHaveLength(2);
		return [digit * 10 ** (all.length - 1 - left) - digit * 10 ** (all.length - 1 - right)];
	},
	"nz-2-stufenzahlen/zerlegung-zahl": (text) => {
		const [, sum] = /durcheinandergeraten: (.+)\. Welche/.exec(text) ?? [];
		return [value(sum.replace(/\./g, ""))];
	},
	"nz-3-zahlenstrahl/ablesen": (text) => {
		const [from, to, strokes, k] = numbers(text.replace(/(\d+)\. Teil/, "$1 Teil"));
		return [from + (k * (to - from)) / (strokes + 1)];
	},
	"nz-3-zahlenstrahl/vergleichen": (text) => {
		const [, left, right] = /stimmt\? (\S+) < (\S+)$/.exec(text) ?? [];
		for (let d = 9; d >= 0; d--)
			if (read(left.replace("?", String(d))) < read(right)) return [d];
		return [];
	},
	"nz-4-runden/runden-stelle": (text) => {
		const rounded = numbers(text)[0];
		const unit = { Hunderter: 100, Tausender: 1000, Zehntausender: 10000 }[
			/auf (\w+) gerundet/.exec(text)?.[1] ?? ""
		] ?? Number.NaN;
		let n = rounded;
		const step = text.includes("höchstens") ? 1 : -1;
		while (roundTo(n + step, unit) === rounded) n += step;
		return [n];
	},
	"nz-4-runden/runden-sinnvoll": (text) => {
		const [guests, seats] = numbers(text);
		let tables = 0;
		while (tables * seats < guests) tables++;
		// The usual rule would leave somebody without a chair.
		expect(roundTo(guests, seats) / seats, text).toBeLessThan(tables);
		return [tables];
	},
	"nz-5-dualsystem/dual-zu-dezimal": (text) => {
		const [, old, digit] = /Dualzahl ([01]+) .* eine ([01]) an/.exec(text) ?? [];
		return [Number.parseInt(old + digit, 2)];
	},
	"nz-5-dualsystem/dezimal-zu-dual": (text) => {
		const dual = numbers(text)[0].toString(2);
		expect(dual).toHaveLength(6);
		return [dual.replace(/0/g, "").length];
	},
	"nz-6-roemisch/roemisch-zu-dezimal": (text) => {
		const [built, changed] = (text.match(/[IVXLCDM]{2,}/g) ?? []).map(fromRoman);
		return [changed - built];
	},
	"nz-6-roemisch/dezimal-zu-roemisch": (text) => {
		const digits = [...String(numbers(text)[0]).padStart(4, "0")].map(Number);
		return [digits.reduce((sum, d) => sum + ROMAN_SIGNS[d], 0)];
	},
	"nz-6-roemisch/vor-nachteile": (text, task) => {
		const [n] = numbers(text);
		const places = n.toString(2).length;
		expect(places, text).toBeGreaterThan(String(n).length);
		return [places, only(task, (o) => o.startsWith("Dualzahlen werden lang"), 1)];
	},
	"nz-7-addieren-subtrahieren/schriftlich-plus-minus": (text) => {
		const [, one, two, sum] = /verwischt: (\S+) \+ (\S+) = ([\d.]+)\./.exec(text) ?? [];
		const hits: number[][] = [];
		for (let a = 0; a <= 9; a++)
			for (let b = 0; b <= 9; b++)
				if (read(one.replace("?", String(a))) + read(two.replace("?", String(b))) === read(sum))
					hits.push([a, b]);
		expect(hits, text).toHaveLength(1);
		return hits[0];
	},
	"nz-7-addieren-subtrahieren/fachbegriffe": (text) => {
		const [, minuend, difference] =
			/Minuend ist (\S+)\. Der Wert der Differenz ist (\S+)\. .* der Subtrahend\?/.exec(text) ?? [];
		return [search((n) => read(minuend) - n === read(difference))];
	},
	"nz-8-multiplizieren-dividieren/schriftlich-mal": (text) => {
		const [pallets, each, sold] = numbers(text);
		return [pallets * each - sold];
	},
	"nz-8-multiplizieren-dividieren/schriftlich-durch": (text) => {
		const [children, seats] = numbers(text);
		let [buses, left] = [0, children];
		for (; left >= seats; left -= seats) buses++;
		return [buses, left];
	},
	"nz-9-sachaufgaben/mehrschritt": (text) => {
		const [children, all, bus] = numbers(text);
		return [search((entry) => bus + children * entry === all)];
	},
	"nz-9-sachaufgaben/plausibel": (text) => {
		const [a, b, claim] = numbers(text);
		const factor = claim / (a * b);
		return [
			roundTo(a, 10) * roundTo(b, 10),
			factor === 1 ? "plausibel" : factor > 5 ? "etwa zehnmal zu groß" : "etwa zehnmal zu klein",
		];
	},
	"nz-10-rechenregeln/terme": (text) => {
		const [, one, two] = /Wert von (.+) größer als der Wert von (.+?)\?/.exec(text) ?? [];
		return [value(one) - value(two)];
	},
	"nz-10-rechenregeln/term-aufstellen": (text, task) => {
		const [packs, each, single] = numbers(text);
		let cards = single;
		for (let pack = 0; pack < packs; pack++) cards += each;
		return [only(task, (o) => value(o) === cards), cards];
	},
	"nz-11-rechengesetze/vorteilhaft": (text) => {
		const [first, second, price] = numbers(text);
		return [first * price + second * price];
	},
	"nz-11-rechengesetze/gesetz-erkennen": (text) => {
		const [a, b, again] = numbers(text);
		expect(again, text).toBe(b);
		return [a * b];
	},
	"nz-12-potenzen/potenzwert": (text) => {
		const [, power, product, factors] =
			/Berechne (\S+) und vergleiche mit (\S+)\. .* Produkt (.+)\?/.exec(text) ?? [];
		expect(value(factors), text).toBe(read(product));
		return [powers(power), powers(power) - read(product)];
	},
	"nz-12-potenzen/quadratzahlen": (text) => {
		const [tiles] = numbers(text);
		return [search((side) => side * side === tiles)];
	},
	"nz-13-zehnerpotenzen/ausschreiben": (text) => {
		const [, one, two] = /Berechne (.+) \+ (.+)\. Schreibe/.exec(text) ?? [];
		return [powers(one) + powers(two)];
	},
	"nz-13-zehnerpotenzen/exponent-finden": (text) => {
		const [front, a] = numbers(text);
		const unit = text.includes("Tausend") ? 1e3 : text.includes("Millionen") ? 1e6 : 1e9;
		return [Math.round(Math.log10((front * unit) / a))];
	},
	"nz-14-wachstum/anzahl-nach-schritten": (text) => {
		const [each, , rounds] = numbers(text);
		let [all, fresh] = [1, 1];
		for (let i = 0; i < rounds; i++) {
			fresh *= each;
			all += fresh;
		}
		return [all];
	},
	"nz-14-wachstum/schritte-finden": (text) => {
		const [hours, end] = numbers(text);
		expect(text).toContain("Am Anfang ist es ein Bakterium");
		let [time, now] = [0, 1];
		for (; now < end; now += now) time += hours;
		expect(now, text).toBe(end);
		return [time];
	},
	"nz-15-teilbarkeit/regel-anwenden": (text) => {
		const [more, one, two] = numbers(text);
		let n = more + 1;
		while (n % one || n % two) n++;
		return [n];
	},
	"nz-15-teilbarkeit/teilermenge": (text) => {
		const n = numbers(text)[0];
		let count = 0;
		for (let a = 1; a * a <= n; a++) if (n % a === 0) count++;
		return [count];
	},
	"nz-16-primfaktoren/prim-erkennen": (text) => {
		const [from, to] = numbers(text);
		let count = 0;
		for (let n = from + 1; n < to; n++) if (isPrime(n)) count++;
		return [count];
	},
	"nz-16-primfaktoren/zerlegen": (text, task) => {
		const n = powers(/zerlegung (.+?)\. Wie/.exec(text)?.[1] ?? "");
		return [n, only(task, (o) => n % read(o) === 0, 1)];
	},
	"nz-17-ggt-kgv/ggt": (text) => {
		const [apples, pears] = numbers(text);
		let bags = apples;
		while (apples % bags || pears % bags) bags--;
		return [bags];
	},
	"nz-17-ggt-kgv/kgv": (text) => {
		const [one, two] = numbers(text);
		let second = 1;
		while (second % one || second % two) second++;
		return [second];
	},
	"nz-18-kombinatorik/zaehlprinzip": (text) => {
		const [shirts, pants, shoes] = numbers(text);
		let count = 0;
		for (let s = 0; s < shirts; s++)
			for (let p = 0; p < pants; p++)
				for (let f = 0; f < shoes; f++) if (s || p) count++;
		return [count];
	},
	"nz-18-kombinatorik/ohne-wiederholung": (text) => {
		const digits = numbers(text);
		expect(text).toContain(`${WORDS[digits.length]}stellige`);
		expect(new Set(digits).size, text).toBe(digits.length);
		expect(digits, text).not.toContain(0);
		let all = [""];
		for (const _ of digits) all = all.flatMap((n) => digits.map((d) => n + d));
		return [all.filter((n) => new Set(n).size === digits.length).length, all.length];
	},
	"gz-1-negative-zahlen/temperatur": (text) => {
		const [before, after] = numbers(text);
		// Count the degrees one by one.
		let change = 0;
		for (let t = before; t !== after; t += Math.sign(after - before)) change++;
		expect(text).toContain(after > before ? "wärmer" : "kälter");
		return [change];
	},
	"gz-1-negative-zahlen/situation": (text) => {
		const [, before, price] = /sind (\S+) €\. Sie bezahlt .* für (\S+) €/.exec(text) ?? [];
		return [read(before) - read(price)];
	},
	"gz-2-begriffe/gegenzahl-betrag": (text) => {
		const limit = numbers(text)[0];
		let count = 0;
		for (let n = -100; n <= 100; n++) if (Math.abs(n) < limit) count++;
		return [count];
	},
	"gz-2-begriffe/wahr-falsch": (text) => {
		const [size] = numbers(text);
		const hits: number[] = [];
		for (let n = -500; n <= 500; n++) if (Math.abs(n) === size) hits.push(n);
		return [hits.length, hits[hits.length - 1] - hits[0]];
	},
	"gz-3-zahlengerade/ablesen": (text) => {
		const [from, to, strokes, k] = numbers(text.replace(/(\d+)\. Teil/, "$1 Teil"));
		return [from + (k * (to - from)) / (strokes + 1)];
	},
	"gz-3-zahlengerade/vergleichen": (text) => {
		const heights = numbers(text).sort((a, b) => a - b);
		expect(heights, text).toHaveLength(3);
		return [heights[0], heights[2] - heights[0]];
	},
	"gz-4-addieren-subtrahieren/plus-minus": (text) => [missing(text)],
	"gz-4-addieren-subtrahieren/konto": (text) => {
		const [deposit, debit, end] = numbers(text);
		expect(text).toMatch(/eingezahlt, danach .* abgebucht/);
		return [search((start) => start + deposit - debit === end, -200)];
	},
	"gz-5-multiplizieren-dividieren/produkt": (text) => {
		const [product, sum] = numbers(text);
		const hits: number[][] = [];
		for (let a = -100; a <= 100; a++)
			for (let b = a; b <= 100; b++) if (a * b === product && a + b === sum) hits.push([a, b]);
		expect(hits, text).toHaveLength(1);
		return hits[0];
	},
	"gz-5-multiplizieren-dividieren/quotient": (text) => [missing(text)],
	"gz-6-verbindungen/gemischt": (text) => [missing(text)],
	"gz-6-verbindungen/vorteilhaft-alltag": (text) => {
		const [plus, rounds, fines, minus, solved] = numbers(text);
		expect(minus, text).toBeLessThan(0);
		let points = solved * plus;
		for (let round = 0; round < rounds; round++) points += fines * minus;
		return [points];
	},
	"ge-1-grundbegriffe/begriff": (text) => {
		const [, start, end] = /steht (\[?)[A-Z]{2}(\]?)\./.exec(text) ?? [];
		const fixed = start.length + end.length;
		return [["Gerade", "Halbgerade", "Strecke"][fixed], fixed];
	},
	"ge-1-grundbegriffe/strecken-auf-gerade": (text) => {
		const [ac, bd, ad] = numbers(text);
		// Try every place for B and C between A at 0 and D.
		const hits: number[] = [];
		for (let b = 1; b < ad; b++)
			for (let c = b + 1; c < ad; c++) if (c === ac && ad - b === bd) hits.push(c - b);
		expect(hits, text).toHaveLength(1);
		return hits;
	},
	"ge-2-lagebeziehungen/lage": (text) => {
		const pairs = [...text.matchAll(/(\w) ([⊥∥]) (\w)/g)];
		expect(pairs).toHaveLength(4);
		// Draw g flat and every further line flat or upright.
		const flat: Record<string, boolean> = { g: true };
		for (const [, from, sign, to] of pairs) {
			expect(flat).toHaveProperty(from);
			expect(flat).not.toHaveProperty(to);
			flat[to] = sign === "∥" ? flat[from] : !flat[from];
		}
		return [Object.values(flat).filter(Boolean).length - 1];
	},
	"ge-2-lagebeziehungen/abstand": (text) => {
		const [h, k] = numbers(text);
		// g lies at 0, h above it.
		return [Math.abs(h - (text.includes("verschiedenen Seiten") ? -k : k))];
	},
	"ge-3-kreis/radius-durchmesser": (text) => {
		const [cans, box] = numbers(text);
		return [box / cans / 2];
	},
	"ge-3-kreis/sektoren": (text) => {
		const [pieces, rest] = numbers(text);
		return [search((eaten) => ((pieces - eaten) * 360) / pieces === rest)];
	},
	"ge-4-dreiecke/nach-seiten": (text) => {
		const [wire, base] = numbers(text);
		const leg = (wire - base) / 2;
		expect(2 * leg, "the triangle closes").toBeGreaterThan(base);
		expect(leg, "exactly two equal sides").not.toBe(base);
		return [leg];
	},
	"ge-4-dreiecke/nach-winkeln": (text, task) => {
		for (const claim of optionsOf(task)) expect(TRIANGLES).toHaveProperty([claim]);
		return [only(task, (claim) => TRIANGLES[claim] === text.endsWith("Welche ist wahr?"))];
	},
	"ge-5-vierecke/eigenschaft-name": (text, task) => {
		const [, given, target] = /Viereck hat (.+?)\. Was .* sicher (.+) ist\?/.exec(text) ?? [];
		return [only(task, (extra) => enough(given, extra, target))];
	},
	"ge-5-vierecke/wahr-falsch": (text) => {
		const [long, wide] = numbers(text);
		return [long - wide, long === 2 * wide ? "ein Quadrat" : "ein Rechteck"];
	},
	"ge-6-koordinatensystem/koordinaten-lesen": (text) => {
		const [toX, toY, dx, dy] = numbers(text);
		const right = text.includes("nach rechts") ? 1 : -1;
		const up = text.includes("nach oben") ? 1 : -1;
		const x = search((n) => n + right * dx === toX, -50);
		const y = search((n) => n + up * dy === toY, -50);
		expect(Math.min(x, y), "not only the first quadrant").toBeLessThan(0);
		return [x, y];
	},
	"ge-6-koordinatensystem/vierter-punkt": (text) => {
		const [ax, ay, bx, by, cx, cy] = numbers(text);
		const [x, y] = [ax + cx - bx, ay + cy - by];
		expect((bx - ax) * (cx - bx) + (by - ay) * (cy - by), text).toBe(0);
		// The hint says: D lies above A and as high as C.
		expect([x, y > ay, y], text).toEqual([ax, true, cy]);
		return [x, y];
	},
	"ge-7-winkel/winkelart": (text) => {
		const [small] = numbers(text);
		return [search((wide) => wide > 180 && wide + small === 360)];
	},
	"ge-7-winkel/uhr": (text) => {
		const [, h1, m1, h2, m2] = (/von (\d+):(\d+) Uhr bis (\d+):(\d+) Uhr/.exec(text) ?? []).map(Number);
		return [((h2 * 60 + m2 - h1 * 60 - m1) * 360) / 60];
	},
	"ge-8-winkelpaare/nebenwinkel-scheitelwinkel": (text) => {
		const by = numbers(text)[0];
		for (let small = 1; small < 90; small++)
			if (180 - small === (text.includes("-mal") ? small * by : small + by)) return [small];
		return [];
	},
	"ge-8-winkelpaare/alle-vier": (text) => {
		const [pair] = numbers(text);
		return [(360 - pair) / 2];
	},
	"ge-9-koerper/zaehlen": (text) => {
		const [models] = numbers(text);
		const [, name, base] = /Knetkugeln: (\S+)(?: \((\S+)(?:seitig|eckig)\))?\. Jede/.exec(text) ?? [];
		const n = base ? WORDS.indexOf(base) : 4;
		expect(["Prisma", "Pyramide", "Würfel", "Quader"], text).toContain(name);
		expect(n, text).toBeGreaterThan(2);
		// Bottom, top or tip, and what joins them.
		const [edges, corners] = name === "Pyramide" ? [n + n, n + 1] : [n + n + n, n + n];
		return [models * edges, models * corners];
	},
	"ge-9-koerper/erkennen": (text) => {
		const [e, k, f] = text.includes("Prisma") ? [6, 9, 5] : [8, 12, 6];
		const cuts = text.includes("einer Ecke") ? 1 : numbers(text)[0];
		expect(/jeweils|jedes Mal/.test(text), text).toBe(cuts > 1);
		// Each cut replaces a corner by three and adds three edges and a face.
		const after = { Ecken: e + 2 * cuts, Kanten: k + 3 * cuts, Flächen: f + cuts };
		expect(after.Ecken - after.Kanten + after.Flächen, "Euler").toBe(2);
		return [after[/Wie viele (\S+) hat/.exec(text)?.[1] as keyof typeof after]];
	},
	"ge-10-netze/kantenlaenge": (text) => {
		const [a, b, c] = numbers(text);
		return [[a, b, c, a, b, c, a, b, c, a, b, c].reduce((sum, edge) => sum + edge, 0)];
	},
	"ge-10-netze/netzmasse": (text) => {
		const [, long, high, deep] = (/(\d+) cm lang, (\d+) cm hoch und (\d+) cm tief/.exec(text) ?? []).map(Number);
		expect(text).toContain("vier Rechtecke nebeneinander, der Deckel über dem vorderen, der Boden darunter");
		// Front, side, back, side in a row; lid, front, bottom in a column.
		return [long + deep + long + deep, deep + high + deep];
	},
	"ge-11-schraegbild/tiefe": (text) => {
		const [wide, high, drawn] = numbers(text);
		const deep = drawn + drawn;
		return [deep, 4 * wide + 4 * high + 4 * deep];
	},
	"ge-11-schraegbild/kanten-im-bild": (text) => {
		const deep = Number(/Tiefe (\d+) cm/.exec(text)?.[1]);
		return [deep / 2, deep / 2 + deep / 2 + deep / 2 + deep / 2];
	},
	"ge-12-kopfgeometrie/spielwuerfel": (text) => {
		const [dice, top] = numbers(text);
		let hidden = 7 - top;
		for (let i = 1; i < dice; i++) hidden += 7;
		return [hidden];
	},
	"ge-12-kopfgeometrie/netz-oder-nicht": (text) => {
		const [, ...f] =
			/Flächen (\d), (\d), (\d) und (\d) in einer Reihe, die (\d) über der (\d) und die (\d) unter der (\d)\. .* der (\d) gegenüber/
				.exec(text)?.map(Number) ?? [];
		// The row goes round the cube, the other two close it above and below.
		const sides = new Map<number, number[]>([
			[f[0], [1, 0, 0]], [f[1], [0, 1, 0]], [f[2], [-1, 0, 0]], [f[3], [0, -1, 0]],
			[f[4], [0, 0, 1]], [f[6], [0, 0, -1]],
		]);
		expect([...sides.keys()].sort(), text).toEqual([1, 2, 3, 4, 5, 6]);
		const asked = sides.get(f[8]) ?? [];
		const hit = [...sides].find(([, side]) => side.every((v, i) => v + asked[i] === 0));
		return [hit?.[0] ?? 0];
	},
	"gr-1-masszahl-schaetzen/einheit-waehlen": (text) => {
		const n = numbers(text);
		if (text.includes("Stau")) return [((n[0] * 1000) / n[2]) * n[1]];
		if (text.includes("Herz")) return [n[0] * 60 * 24];
		return [(n[0] / 3) * n[1]];
	},
	"gr-1-masszahl-schaetzen/schaetzen": (text) => {
		const [door, house, real] = numbers(text);
		return [(house / door) * real];
	},
	"gr-2-laenge-masse/umrechnen": (text) => {
		const [big, part, less, more] = numbers(text);
		return [big * 1000 + part - less * 1000 - more];
	},
	"gr-2-laenge-masse/gemischt": (text) => {
		const [kg, g] = numbers(text);
		const bags = WORDS.indexOf(text.split(" ")[0].toLowerCase());
		expect(bags, text).toBeGreaterThan(2);
		return [search((one) => one * bags === 1000 * kg + g)];
	},
	"gr-3-geld-zeit-hohlmass/zeitspanne": (text) => {
		const [h, min, walk, ready] = numbers(text);
		const up = h * 60 + min - walk - ready;
		return [Math.floor(up / 60), up % 60];
	},
	"gr-3-geld-zeit-hohlmass/geld-hohlmass": (text) => {
		const [litres, bottle] = numbers(text);
		let full = 0;
		for (let left = litres * 1000; left >= bottle; left -= bottle) full++;
		return [full];
	},
	"gr-4-schreibweisen/komma-kleine-einheit": (text) => {
		const [first, whole, small] = numbers(text);
		const base = / km | kg /.test(text) ? 1000 : 100;
		return [Math.round(first * base) - whole * base - small];
	},
	"gr-4-schreibweisen/alltagsbruch": (text) => {
		const [, times, part, from, to] = /(\d+)-mal (.) (\w+)\. .* in (\w+)\?/.exec(text) ?? [];
		const quarters = { "¼": 1, "½": 2, "¾": 3 }[part] ?? Number.NaN;
		const units: Record<string, number> = { "kg g": 1000, "l ml": 1000, "km m": 1000, "h min": 60 };
		return [(Number(times) * quarters * units[`${from} ${to}`]) / 4];
	},
	"gr-5-massstab/karte-wirklichkeit": (text) => {
		const [, from, cm, , to] = numbers(text);
		return [search((other) => other * to === cm * from)];
	},
	"gr-5-massstab/massstab-zeichnen": (text, task) => {
		const [long, wide, sheetLong, sheetWide] = numbers(text);
		const size = (scale: string): number[] =>
			[long, wide].map((metres) => (metres * 100) / Number(scale.replace("1 : ", "")));
		const fits = (scale: string): boolean => {
			const [a, b] = size(scale);
			return (a <= sheetLong && b <= sheetWide) || (b <= sheetLong && a <= sheetWide);
		};
		// The options run from the largest picture to the smallest.
		const best = optionsOf(task).filter(fits)[0];
		return [best, size(best)[0]];
	},
	"gr-5-massstab/massstab-bestimmen": (text, task) => {
		const [real, image] = numbers(text);
		expect(image, text).toBeGreaterThan(real);
		return [only(task, (o) => o === "Vergrößerung"), search((n) => n * real === image)];
	},
	"gr-6-dreisatz/preis": (text) => {
		const [n, total, euro] = numbers(text);
		let [count, left] = [0, euro * 100];
		while (left >= total / n) {
			left -= total / n;
			count++;
		}
		return [count, left];
	},
	"gr-6-dreisatz/strecke": (text, task) => {
		if (text.includes("Drucker")) {
			const [pages, seconds, wanted] = numbers(text);
			return [only(task, (o) => o.startsWith("ja, ")), (seconds * wanted) / pages];
		}
		const [age, size, later] = numbers(text);
		expect(later, text).toBe(2 * age);
		return [only(task, (o) => o.startsWith("nein, Kinder wachsen nicht")), size + size];
	},
	"gr-7-sachaufgaben/packungen": (text) => {
		const [children, each, size] = numbers(text);
		let bars = 0;
		while (bars < children * each) bars += size;
		return [bars - children * each];
	},
	"gr-7-sachaufgaben/tabelle": (text) => {
		const [adult, child, , adults, paid] = numbers(text);
		return [search((kids) => adults * adult + kids * child === paid)];
	},
	"uf-1-umfang/umfang-berechnen": (text) => {
		const [long, wide] = numbers(text);
		expect(long, text).toBeGreaterThan(wide);
		// Both borders, without the long side of each that lies inside.
		return [2 * (long + wide + long + wide) - long - long];
	},
	"uf-1-umfang/seite-rueckwaerts": (text) => {
		const [fence, long] = numbers(text);
		return [search((wide) => long + wide + long + wide === fence)];
	},
	"uf-2-umfang-vielecke/vieleck": (text) => {
		const [, shape, word] = /Ein (\S+)eck mit (\S+) gleich langen/.exec(text) ?? [];
		const corners = WORDS.indexOf(word);
		expect(corners, text).toBeGreaterThan(4);
		expect(word.slice(0, 4), text).toBe(shape.toLowerCase().slice(0, 4));
		const [square] = numbers(text);
		return [search((side) => corners * side === 4 * square)];
	},
	"uf-2-umfang-vielecke/l-form": (text) => {
		const [long, short, wide, deep] = numbers(text);
		expect(deep, text).toBeLessThan(short);
		// Walk around the eight sides; the notch starts 1 cm from the corner.
		const before = 1;
		const after = long - wide - before;
		expect(after, text).toBeGreaterThan(0);
		return [before + deep + wide + deep + after + short + long + short];
	},
	"uf-3-flaechen-vergleichen/kaestchen-zaehlen": (text, task) => {
		const [tiles, each, b] = numbers(text);
		const a = tiles * each;
		const name = a > b ? "Boden A" : a < b ? "Boden B" : "keiner";
		return [only(task, (o) => o.startsWith(name)), a];
	},
	"uf-3-flaechen-vergleichen/fliesen": (text) => {
		const [a, b, c, d, e, f] = numbers(text);
		return [(a * b - c * d) / (e * f)];
	},
	"uf-4-flaecheneinheiten/umrechnen": (text) => {
		const [amount, each] = numbers(text);
		return [(amount * 100) / each];
	},
	"uf-4-flaecheneinheiten/vergleichen-addieren": (text) => {
		const [hectares, meadow] = numbers(text);
		return [search((field) => meadow + field === hectares * 100)];
	},
	"uf-5-flaeche-rechteck/flaeche-berechnen": (text) => {
		const [long, wide, times, again] = numbers(text);
		expect(again).toBe(times);
		// Lay the photo side by side until the poster is covered.
		let area = 0;
		for (let row = 0; row < times; row++)
			for (let column = 0; column < again; column++) area += long * wide;
		return [area];
	},
	"uf-5-flaeche-rechteck/seite-aus-flaeche": (text) => {
		const [area] = numbers(text);
		const side = search((n) => n * n === area);
		return [side, side + side + side + side];
	},
	"uf-6-zusammengesetzt/l-form": (text) => {
		const [long, wide, lawn, bed] = numbers(text);
		const size = search((n) => lawn + bed * n === long * wide);
		expect(size, text).toBeLessThan(wide);
		expect(bed, text).toBeLessThan(long);
		return [size];
	},
	"uf-6-zusammengesetzt/wohnung": (text) => {
		const [long, wide, path] = numbers(text);
		// Two long strips along the sides and two short ones with the corners.
		return [2 * long * path + 2 * (wide + 2 * path) * path];
	},
	"da-1-diagramme/strichliste-lesen": (text) => {
		const count = (animal: string) => {
			const part = new RegExp(`${animal} (\\d) volles? Bündel(?: und (\\d) Striche?)?`).exec(text);
			expect(part, text).toBeTruthy();
			return 5 * Number(part?.[1]) + Number(part?.[2] ?? 0);
		};
		return [numbers(text)[0] - count("beim Hund") - count("bei der Katze")];
	},
	"da-1-diagramme/saeule-einteilung": (text, task) => {
		const [strokes, ...values] = numbers(text).reverse();
		expect(values, text).toHaveLength(3);
		// The highest column needs most of the lines, but not many more.
		const lines = (o: string) => Math.max(...values) / numbers(o)[0];
		return [only(task, (o) => lines(o) >= strokes / 2 && lines(o) <= strokes * 1.2)];
	},
	"da-2-vierfeldertafel/fehlender-wert": (text) => {
		const [all, bus, girls, girlsBus] = numbers(text);
		const cells = { girlsBike: girls - girlsBus, boysBus: bus - girlsBus };
		const boysBike = all - girlsBus - cells.girlsBike - cells.boysBus;
		expect(Math.min(cells.girlsBike, cells.boysBus, boysBike), text).toBeGreaterThan(0);
		return [boysBike];
	},
	"da-2-vierfeldertafel/fragen": (text, task) => {
		const [bus, bike] = numbers(text);
		const more = (o: string) => /(\d+) Kind(?:er)? mehr mit dem (Bus|Fahrrad)/.exec(o);
		return [
			bus + bike,
			only(
				task,
				(o) => {
					if (bus === bike) return o === "Beide Gruppen sind gleich groß.";
					const [, n, how] = more(o) ?? [];
					return Number(n) === (how === "Bus" ? bus - bike : bike - bus);
				},
				1,
			),
		];
	},
	"da-3-verzerrungen/wirkung": (text) => {
		const [a, b, start] = numbers(text);
		expect(a - start, "looks twice as high").toBe(2 * (b - start));
		return [a === 2 * b ? "ja" : "nein", b + b];
	},
	"da-3-verzerrungen/fehler-finden": (text) => {
		const [start, a, b] = numbers(text);
		return [(b - start) / (a - start)];
	},
};

describe("the bonus tasks, calculated a second time from their words", () => {
	it("knows every generator of the package", () => {
		expect(Object.keys(SOLVE)).toEqual(
			ALL_LESSONS.flatMap((l) => l.exercises.map((g) => `${l.id}/${g.id}`)),
		);
	});
	it.each(Object.keys(SOLVE))("%s", (key) => {
		const [lessonId, id] = key.split("/");
		const make = ALL_LESSONS.find((l) => l.id === lessonId)?.exercises.find(
			(g) => g.id === id,
		)?.make;
		if (!make) throw new Error(`Missing generator ${key}`);
		const wrong: string[] = [];
		for (let seed = 1; seed <= 300; seed++) {
			const task = make(createRng(seedFrom(`${key}:${seed}`)), 2);
			const text = strip(task.prompt).replace(/\s+/g, " ").trim();
			const mine = SOLVE[key](text, task);
			const given = task.fields.map((f) =>
				f.kind === "number" ? f.answer : strip(f.options[f.correctIndex]),
			);
			const same =
				mine.length === given.length &&
				mine.every((m, i) =>
					typeof m === "number"
						? Math.abs(m - Number(given[i])) < 1e-9
						: m === given[i],
				);
			if (!same) wrong.push(`${text} → ${mine} / ${given}`);
		}
		expect(wrong.slice(0, 3)).toEqual([]);
	});
	it("names every answer in the solution it shows", () => {
		const open = new Set<string>();
		let seen = 0;
		for (const lesson of ALL_LESSONS)
			for (const { id, make } of lesson.exercises)
				for (const level of [1, 2] as const)
					for (let seed = 1; seed <= 100; seed++) {
						const { fields, steps } = make(createRng(seed), level);
						seen++;
						const way = strip(steps.join(" ")).replace(/\s+/g, " ").toLowerCase();
						const shown = [...numbers(way), ...(way.match(/:\d\d/g) ?? []).map((m) => Number(m.slice(1)))];
						for (const field of fields) {
							const named =
								field.kind === "number"
									? shown.includes(Number(field.answer)) || (field.answer === 0 && /\bkein/.test(way))
									: strip(field.options[field.correctIndex])
											.toLowerCase()
											.replace(/\.$/, "")
											.split(", ")
											.some((part) => way.includes(part));
							if (!named) open.add(`${lesson.id}/${id} level ${level}: ${field.label}`);
						}
					}
		expect([...open]).toEqual([]);
		expect(seen).toBeGreaterThan(10_000);
	});
	it("asks for nothing it has no field for", () => {
		const open = new Set<string>();
		let twice = 0;
		for (const lesson of ALL_LESSONS)
			for (const { id, make } of lesson.exercises)
				for (const level of [1, 2] as const)
					for (let seed = 1; seed <= 100; seed++) {
						const { prompt, fields } = make(createRng(seed), level);
						const text = strip(prompt).replace(/\s+/g, " ").trim();
						const asked =
							(text.match(/[\p{L}\d²³€%)“]\?(?!\d)/gu) ?? []).length +
							(text.match(/ und (?:um )?(?:wie|was|wo|welche[rs]?) /g) ?? []).length;
						if (asked > 1) twice++;
						if (asked > fields.length) open.add(`${lesson.id}/${id} level ${level}`);
					}
		expect([...open]).toEqual([]);
		expect(twice).toBeGreaterThan(100);
	});
	it("keeps a number or an equation with a gap on one line", () => {
		const open = new Set<string>();
		let kept = 0;
		for (const lesson of ALL_LESSONS)
			for (const { id, make } of lesson.exercises)
				for (const level of [1, 2] as const)
					for (let seed = 1; seed <= 40; seed++) {
						const { prompt } = make(createRng(seed), level);
						const rest = prompt.replace(/<span class="keep">.*?<\/span>/g, "");
						if (rest !== prompt) kept++;
						if (/\?[\d.]|[\d.]\?\d|\? [=:+−]|[:+−] \?/.test(rest)) open.add(`${lesson.id}/${id}`);
					}
		expect([...open]).toEqual([]);
		expect(kept).toBeGreaterThan(200);
	});
});
