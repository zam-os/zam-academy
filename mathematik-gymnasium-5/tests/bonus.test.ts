import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { ExerciseTask } from "../src/model/types";

// Reads each bonus task the way a child does, from its words, and calculates
// the answer a second time without the numbers inside the generator.
const strip = (html: string): string => html.replace(/<[^>]+>/g, " ");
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
		return [mrd * 1e9 + mio * 1e6 + tsd * 1e3 + 1e6];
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
	"nz-6-runden/runden-stelle": (text) => {
		const unit = text.includes("Tausender") ? 1000 : 100;
		let most = numbers(text)[0];
		while (roundTo(most + 1, unit) === numbers(text)[0]) most++;
		return [most];
	},
	"nz-10-schriftlich/ueberschlag": estimate([1e6, 1e6], true),
	"mu-1-multiplizieren/ueberschlag-produkt": estimate([100, 10], false),
	"nz-12-differenzen/differenz": (text) => {
		const [peak, cave] = numbers(text);
		return [peak + cave];
	},
	"nz-12-differenzen/temperaturunterschied": (text) => {
		const [before, after] = numbers(text);
		return [Math.abs(after - before)];
	},
	"nz-14-rechenvorteile/differenz-als-summe": (_, task) => [only(task, holds)],
	"mu-7-rechenvorteile/gesetz-erkennen": (_, task) => [only(task, holds)],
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
		const turns = (text.match(/[⊥∥]/g) ?? []).map((s) => (s === "⊥" ? 1 : 0));
		const name = (n: number) => (n % 2 ? "senkrecht zueinander" : "parallel");
		const [one, two, three] = turns;
		return [name(one + two), name(one + two + three)];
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
		const [price, count, bill] = numbers(text);
		return [bill * 100 - price * count];
	},
	"te-3-distributivgesetz/ausklammern": (text) => {
		const [r1, one, r2, two, taken] = numbers(text);
		return [r1 * one + r2 * two - taken];
	},
	"gr-1-laenge-masse/umrechnen": (text) => {
		const [big, part, less, more] = numbers(text);
		return [big * 1000 + part - less * 1000 - more];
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
	"fl-1-rechteck/flaeche-berechnen": (text) => {
		const [a, b, c, d, , price] = numbers(text.replace("m²", "m"));
		return [(a * b + c * d) * price];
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
});
