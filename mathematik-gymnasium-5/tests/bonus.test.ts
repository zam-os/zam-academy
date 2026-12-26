import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { ExerciseTask } from "../src/model/types";

// Reads each bonus task the way a child does, from its words, and calculates
// the answer a second time without the numbers inside the generator.
const strip = (html: string): string =>
	html.replace(/<\/?span[^>]*>/g, "").replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<");
const read = (text: string): number =>
	Number(text.replace(/\./g, "").replace("−", "-").replace(",", "."));
const numbers = (text: string): number[] =>
	(text.match(/−?\d+(?:\.\d{3})*(?:,\d+)?/g) ?? []).map(read);
/** The value of "3 · (−2) + 4 : 2" as the page writes it. */
function value(term: string): number {
	const js = term
		.replace(/(\d)\.(?=\d{3})/g, "$1")
		.replace(/−/g, "-")
		.replace(/·/g, "*")
		.replace(/:/g, "/");
	expect(js, term).toMatch(/^[\d\s()+*/-]+$/);
	return Function(`return ${js}`)() as number;
}
const LETTERS: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
const fromRoman = (text: string): number =>
	[...text].reduce((sum, c, i) => {
		const [here, next] = [LETTERS[c], LETTERS[text[i + 1]] ?? 0];
		return sum + (here < next ? -here : here);
	}, 0);
const WORDS = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"];
const isPrime = (n: number): boolean => {
	for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
	return n > 1;
};
const roundTo = (n: number, unit: number): number =>
	Math.floor(n / unit + 0.5) * unit;
/** Opposite fields of the net, found by rolling a cube over the drawing. */
function opposite(html: string, field: number): number {
	const spots = [
		...html.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>(\d)<\/text>/g),
	].map((m) => ({ x: Number(m[1]), y: Number(m[2]), n: Number(m[3]) }));
	expect(spots).toHaveLength(6);
	const gaps = spots.flatMap((a) =>
		spots.map((b) => Math.abs(a.x - b.x)).filter((d) => d > 1),
	);
	const size = Math.min(...gaps);
	const at = (x: number, y: number) =>
		spots.find((s) => Math.hypot(s.x - x, s.y - y) < size / 4);
	const bottoms = new Map<number, number>();
	// faces: [bottom, top, north, south, west, east] as numbers of cube sides
	const roll = (
		s: (typeof spots)[number],
		[b, t, n, so, w, e]: number[],
	): void => {
		if (bottoms.has(s.n)) return;
		bottoms.set(s.n, b);
		const steps: [number, number, number[]][] = [
			[0, -size, [n, so, t, b, w, e]],
			[0, size, [so, n, b, t, w, e]],
			[-size, 0, [w, e, n, so, t, b]],
			[size, 0, [e, w, n, so, b, t]],
		];
		for (const [dx, dy, faces] of steps) {
			const next = at(s.x + dx, s.y + dy);
			if (next) roll(next, faces);
		}
	};
	roll(spots[0], [0, 1, 2, 3, 4, 5]);
	const side = bottoms.get(field) ?? 0;
	return [...bottoms].find(([, s]) => s === (side ^ 1))?.[0] ?? 0;
}

/** The one whole number that fits, found by trying all of them. */
const search = (fits: (n: number) => boolean, from = 0, to = 5000): number => {
	const hits = [];
	for (let n = from; n <= to; n++) if (fits(n)) hits.push(n);
	expect(hits).toHaveLength(1);
	return hits[0];
};
type Solve = (text: string, task: ExerciseTask) => (number | string)[];
/** The one option that fits; more or fewer than one is an error in the task. */
const only = (task: ExerciseTask, fits: (option: string) => boolean): string => {
	const field = task.fields[0];
	if (field.kind !== "choice") throw new Error("choice expected");
	const hits = field.options.map(strip).filter(fits);
	expect(hits, strip(task.prompt)).toHaveLength(1);
	return hits[0];
};
const holds = (equation: string): boolean => {
	const [left, right] = equation.split(" = ").map(value);
	return Math.abs(left - right) < 1e-9;
};
const estimate =
	(units: [number, number], plus: boolean): Solve =>
	(text) => {
		const [a, b, claimed] = numbers(text);
		const [x, y] = [roundTo(a, units[0]), roundTo(b, units[1])];
		const right = claimed === (plus ? a + b : a * b);
		return [plus ? x + y : x * y, right ? "kann stimmen" : "kann nicht stimmen"];
	};
const SOLVE: Record<string, Solve> = {
	"nz-2-grosse-zahlen/in-ziffern": (text) => {
		const [mrd, mio, tsd] = numbers(text);
		let [rest, zeros] = [mrd * 1e9 + mio * 1e6 + tsd * 1e3, 0];
		for (; rest > 0; rest = Math.floor(rest / 10)) if (rest % 10 === 0) zeros++;
		return [zeros];
	},
	"nz-2-grosse-zahlen/stufen-umrechnen": (text) => {
		const [seats, mio] = numbers(text);
		return [(mio * 1e6) / (seats * 1e3)];
	},
	"nz-3-stellenwert/zerlegen": (text) => {
		const unit = { Zehner: 10, Hunderter: 100, Tausender: 1000 }[
			/ 3 (\w+)\./.exec(text)?.[1] ?? ""
		];
		return [numbers(text)[0] + 3 * (unit ?? Number.NaN)];
	},
	"nz-4-roemisch/roemisch-lesen": (text) => {
		const [right, wrong] = [...text.matchAll(/[IVXLCDM]{2,}/g)].map(String);
		expect([...right].sort(), text).toEqual([...wrong].sort());
		return [fromRoman(right) - fromRoman(wrong)];
	},
	"nz-6-runden/runden-stelle": (text) => {
		const unit = text.includes("Tausender") ? 1000 : 100;
		let most = numbers(text)[0];
		while (roundTo(most + 1, unit) === numbers(text)[0]) most++;
		return [most];
	},
	"nz-7-negative-zahlen/temperatur": (text) => {
		const [evening, one, two] = numbers(text);
		const sign = /erst um \d+ Grad wärmer und dann um \d+ Grad kälter/.test(text) ? 1 : -1;
		return [search((t) => t + sign * one - sign * two === evening, -60)];
	},
	"nz-10-schriftlich/spalten": (text) => {
		const [, one, two, rest] = /verwischt: (\S+) − (\S+) = ([\d.]+)\./.exec(text) ?? [];
		const hits: number[][] = [];
		for (let a = 0; a <= 9; a++)
			for (let b = 0; b <= 9; b++)
				if (read(one.replace("?", String(a))) - read(two.replace("?", String(b))) === read(rest))
					hits.push([a, b]);
		expect(hits, text).toHaveLength(1);
		return hits[0];
	},
	"nz-10-schriftlich/ueberschlag": estimate([1e6, 1e6], true),
	"mu-1-multiplizieren/ueberschlag-produkt": estimate([100, 10], false),
	"nz-12-differenzen/differenz": (text) => {
		const [peak, cave] = numbers(text);
		return [peak + cave];
	},
	"mu-1-multiplizieren/produkt": (text) => {
		const digits = numbers(text.split(" zwei zweistellige")[0]);
		expect(new Set(digits).size, text).toBe(4);
		const products: number[] = [];
		for (let a = 10; a < 100; a++)
			for (let b = 10; b < 100; b++)
				if ([...`${a}${b}`].map(Number).sort().join() === [...digits].sort().join()) products.push(a * b);
		return [Math.max(...products)];
	},
	"nz-11-summen/summe": (text) => {
		const cards = numbers(text);
		expect(new Set(cards).size, text).toBe(5);
		const sums = cards.flatMap((a, i) => cards.slice(i + 1).map((b) => a + b));
		return [Math.min(...sums), Math.max(...sums)];
	},
	"nz-12-differenzen/temperaturunterschied": (text) => {
		const [before, after] = numbers(text);
		return [Math.abs(after - before)];
	},
	"nz-14-rechenvorteile/differenz-als-summe": (_, task) => [only(task, holds)],
	"mu-7-rechenvorteile/gesetz-erkennen": (_, task) => [only(task, holds)],
	"mu-7-rechenvorteile/geschickt-multiplizieren": (text) => {
		const [left, right] = (/Fragezeichens\? (.+)$/.exec(text)?.[1] ?? "").split(" = ");
		return [search((x) => value(left.replace("?", `(${x})`)) === value(right.replace("?", `(${x})`)), -200, 200)];
	},
	"te-2-punkt-vor-strich/reihenfolge": (text, task) => {
		const term = /berechnet (.+) und macht/.exec(text)?.[1] ?? "";
		const lines = task.given.map((line) => value(line.split(": ")[1].replace(/²/g, "**2")));
		expect(lines).toHaveLength(4);
		const right = value(term.replace(/²/g, "**2"));
		// Behind the mistake every line has the same wrong value.
		const first = lines.findIndex((line) => line !== right);
		expect(new Set(lines.slice(first)).size, task.given.join()).toBe(1);
		// The reason must describe what Ben wrote in that line.
		const [, x, y] = (
			[
				/^Zeile 1 ist falsch: (\d)² bedeutet \1 · \1 = (\d+), nicht \1 · 2\. /,
				/^Zeile 2 ist falsch: Ben rechnet zuerst (\d+) − (\d)\. Punkt kommt aber vor Strich\. /,
				/^Zeile 3 ist falsch: Vor der (\d+) steht ein Plus\. Ben zieht sie aber zusammen mit der (\d+) ab\. /,
			][first].exec(task.steps[0]) ?? []
		).map(Number);
		expect(task.given[first], task.steps[0]).toContain([`+ ${x * 2}`, `: ${x - y} · `, ` − ${x + y}`][first]);
		return [`Zeile ${first + 1}`, right];
	},
	"te-2-punkt-vor-strich/klammer-setzen": (text, task) => {
		const target = numbers(text)[0];
		return [only(task, (term) => value(term) === target)];
	},
	"nz-15-terme/term-art": (text) => {
		const term = /Term (.+)\. Welchen/.exec(text)?.[1] ?? "";
		// The last operation is the last sign outside of brackets.
		let depth = 0;
		let cut = -1;
		[...term].forEach((c, i) => {
			if (c === "(") depth++;
			if (c === ")") depth--;
			if (!depth && /[+−]/.test(c) && term[i + 1] === " ") cut = i;
		});
		const part = /Minuend|erster Summand/.test(text)
			? term.slice(0, cut)
			: term.slice(cut + 1);
		expect(part.trim(), text).toMatch(/[+−·:] /);
		return [value(part)];
	},
	"ge-1-koordinaten/achsen-abstand": (text) => {
		const [ax, ay, bx, by] = numbers(text);
		expect(ay).toBe(by);
		return [bx - ax];
	},
	"ge-2-schreibweisen/schreibweise": (text, task) => {
		const [, a, b, c, asked] =
			/Punkte (\w), (\w) und (\w)\. .* Punkt (\w) nicht/.exec(text) ?? [];
		const place = { [a]: 0, [b]: 1, [c]: 2 };
		const contains = (line: string): boolean => {
			const [, open, p, q, close] = /^(\[?)(\w)(\w)(\]?)$/.exec(line) ?? [];
			const [s, e, x] = [place[p], place[q], place[asked]];
			if (!open) return true;
			if (!close) return e > s ? x >= s : x <= s;
			return x >= Math.min(s, e) && x <= Math.max(s, e);
		};
		return [only(task, (line) => !contains(line.trim()))];
	},
	"ge-3-lot-abstand/lage-geraden": (text) => {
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
	"ge-6-punkte-bedingungen/entscheidung": (text, task) => {
		const [near, away] = numbers(text);
		const places = task.given.map((line) => numbers(line));
		return [
			only(task, (name) => {
				const [s, g] = places["ABC".indexOf(name.slice(-1))];
				return s <= near && g >= away;
			}),
		];
	},
	"mu-3-teilbarkeit/teilbar-pruefen": (text) => {
		const [more, one, two] = numbers(text);
		let n = more + 1;
		while (n % one || n % two) n++;
		return [n];
	},
	"mu-4-primfaktoren/aus-primfaktoren": (text) => {
		const [from, to] = numbers(text);
		let count = 0;
		for (let n = from + 1; n < to; n++) if (isPrime(n)) count++;
		return [count];
	},
	"mu-5-zaehlprinzip/kombinationen": (text) => {
		const [places, signs] = numbers(text);
		return [signs ** places];
	},
	"mu-6-vorzeichen/produkt-quotient": (text) => {
		const [start, rate, end] = numbers(text);
		return [(start - end) / rate];
	},
	"mu-6-vorzeichen/vorzeichen-zaehlen": (text) => {
		const [, product, result] = /\? (.+) · x = (.+)$/.exec(text) ?? [];
		return [read(result) / value(product)];
	},
	"mu-11-gleichungen/umkehraufgabe": (text) => {
		const [, factor, term] = /mit (.+)\. Das .* wie (.+)\. Wie/.exec(text) ?? [];
		return [value(term) / value(factor)];
	},
	"mu-11-gleichungen/gedachte-zahl": (text) => {
		const [all, result] = numbers(text);
		return [all / result];
	},
	"te-3-distributivgesetz/kopfrechnen": (text) => {
		const [n, near, , , all, less, lena] = numbers(text);
		expect(all - less).toBe(lena);
		return [lena - n * near];
	},
	"te-3-distributivgesetz/ausklammern": (text) => {
		const [left, right] = (/Fragezeichens\? (.+)$/.exec(text)?.[1] ?? "").split(" = ");
		return [search((x) => value(left.replace("?", `(${x})`)) === value(right.replace("?", `(${x})`)), -200, 200)];
	},
	"te-4-vorwaerts-rueckwaerts/vorwaerts-rechnen": (text) => {
		const [start, times, more, limit] = numbers(text);
		const sign = text.includes("addierst") ? 1 : -1;
		let [number, rounds] = [start, 0];
		do {
			number = number * times + sign * more;
			rounds++;
		} while (number <= limit && rounds < 50);
		return [rounds, number];
	},
	"te-5-sachaufgaben/kontostand": (text) => {
		const [money, fee] = numbers(text);
		let [left, months] = [money, 0];
		while (left >= 0) {
			left -= fee;
			months++;
		}
		return [months, left];
	},
	"gr-1-laenge-masse/umrechnen": (text) => {
		const [big, part, less, more] = numbers(text);
		return [big * 1000 + part - less * 1000 - more];
	},
	"gr-1-laenge-masse/vergleichen": (text) => {
		const [kg, g] = numbers(text);
		const bags = WORDS.indexOf(text.split(" ")[0].toLowerCase());
		expect(bags, text).toBeGreaterThan(2);
		return [search((one) => one * bags === 1000 * kg + g)];
	},
	"gr-2-geld-zeit/zeitspanne": (text) => {
		const [h, min, walk, ready] = numbers(text);
		const up = h * 60 + min - walk - ready;
		return [Math.floor(up / 60), up % 60];
	},
	"gr-3-kommaschreibweise/komma-in-klein": (text) => {
		const [, small, big] = / (g|m|cm|mm|kg|ct) in .* Einheit (\S+)\./.exec(text) ?? [];
		const base: Record<string, number> = { "g kg": 1000, "m km": 1000, "kg t": 1000, "cm m": 100, "ct €": 100, "mm cm": 10 };
		return [numbers(text)[0] / (base[`${small} ${big}`] ?? Number.NaN)];
	},
	"gr-3-kommaschreibweise/einheitentafel": (text) => {
		const [first, kg, g] = numbers(text);
		return [kg * 1000 + g - Math.round(first * 1000)];
	},
	"gr-4-rechnen/vervielfachen-teilen": (text) => {
		const [metres, piece] = numbers(text);
		return [Math.floor((metres * 100) / piece), (metres * 100) % piece];
	},
	"gr-4-rechnen/gemischte-einheiten": (text) => {
		const [count, book, block, bill] = numbers(text);
		return [bill - count * book - block];
	},
	"gr-4-rechnen/groesse-teilen": (text) => {
		const [metres, cut, pieces] = numbers(text);
		return [(metres * 100 - cut) / pieces];
	},
	"gr-5-schaetzen/was-passt": (text) => {
		const [door, house, real] = numbers(text);
		return [(house / door) * real];
	},
	"gr-5-schaetzen/kontrolle": (text) => {
		const [km, lanes, each] = numbers(text);
		return [((km * 1000) / each) * lanes];
	},
	"gr-7-massstab/massstab-bestimmen": (text) => {
		const [, from, first, second] = numbers(text);
		return [(first * from) / second];
	},
	"fl-1-rechteck/flaeche-berechnen": (text) => {
		const [long, wide, times, again] = numbers(text);
		expect(again).toBe(times);
		// Lay the photo side by side until the poster is covered.
		let area = 0;
		for (let row = 0; row < times; row++)
			for (let column = 0; column < again; column++) area += long * wide;
		return [area];
	},
	"fl-2-einheiten/flaeche-umrechnen": (text) => {
		const [amount, each] = numbers(text);
		return [(amount * 100) / each];
	},
	"fl-3-umfang-flaeche/u-und-a": (text) => {
		const [fence, long] = numbers(text);
		return [(fence / 2 - long) * long];
	},
	"fl-3-umfang-flaeche/gleicher-umfang": (text) => {
		const [around, , one, , two] = numbers(text);
		const area = (w: number) => w * (around / 2 - w);
		return [Math.abs(area(one) - area(two))];
	},
	"fl-4-naeherung/see-modellieren": (text) => {
		const [a, b, w, h] = numbers(text);
		expect(a, text).toBeGreaterThan(b);
		expect(w, text).toBeGreaterThan(h);
		return [(a * b) / (w * h)];
	},
	"fl-5-zerlegen/l-form": (text) => {
		const [long, wide, lawn, bed] = numbers(text);
		const size = search((n) => lawn + bed * n === long * wide);
		expect(size, text).toBeLessThan(wide);
		expect(bed, text).toBeLessThan(long);
		return [size];
	},
	"fl-5-zerlegen/zerlegen-teile": (text) => {
		const [a, b, c, d] = numbers(text);
		return text.startsWith("Zwei gleich große")
			? ["Zerlegen", 2 * a * b]
			: ["Ergänzen", a * b - c * d];
	},
	"fl-7-zusammengesetzt/schraegbild-fragen": (text) => {
		const [a, b, h] = numbers(text);
		return [4 * a + 4 * b + 4 * h];
	},
	"fl-8-kopfgeometrie/gegenflaeche": (_, task) => {
		const [seven, face, spots, others] = numbers(
			strip(task.prompt.replace(/<(svg|div|span)[\s\S]*$/, "")),
		);
		expect(spots + others).toBe(seven);
		return [opposite(task.prompt, face)];
	},
};

describe("the bonus tasks, calculated a second time from their words", () => {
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
