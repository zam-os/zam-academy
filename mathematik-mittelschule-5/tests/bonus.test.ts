import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { ExerciseTask } from "../src/model/types";

// Reads every bonus task the way a child does, from its words, and calculates
// the answer a second time without the numbers inside the generator.
const strip = (html: string): string =>
	html
		.replace(/<\/?span[^>]*>/g, "")
		.replace(/<\/?[a-z][^>]*>/gi, " ")
		.replace(/&lt;/g, "<");
const read = (text: string): number =>
	Number(text.replace(/\./g, "").replace("−", "-").replace(",", "."));
const numbers = (text: string): number[] =>
	(text.match(/−?\d+(?:\.\d{3})*(?:,\d+)?/g) ?? []).map(read);
const roundTo = (n: number, unit: number): number =>
	Math.floor(n / unit + 0.5) * unit;
const WORDS = ["null", "eine", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"];
const QUARTERS: Record<string, number> = { "¼": 1, "½": 2, "¾": 3 };
/** "1 ½" and "¾" counted in quarters. */
const quarters = (text: string): number => {
	const [, whole = "0", part] = /^(?:(\d+)\s)?([¼½¾])$/.exec(text) ?? [];
	expect(QUARTERS, text).toHaveProperty([part]);
	return 4 * Number(whole) + QUARTERS[part];
};
/** All pairs of digits that make "3.2?9 + ?.144 = 5.403" true. */
const twoDigits = (one: string, two: string, sum: string): number[] => {
	const hits: number[][] = [];
	for (let a = 0; a <= 9; a++)
		for (let b = 0; b <= 9; b++)
			if (
				read(one.replace("?", String(a))) + read(two.replace("?", String(b))) ===
				read(sum)
			)
				hits.push([a, b]);
	expect(hits, one).toHaveLength(1);
	return hits[0];
};
/** The one number from 0 to 5.000 that fits. */
const search = (fits: (n: number) => boolean): number => {
	const hits = [];
	for (let n = 0; n <= 5000; n++) if (fits(n)) hits.push(n);
	expect(hits).toHaveLength(1);
	return hits[0];
};
const kindOfAngle = (a: number): string =>
	a < 90
		? "spitzer Winkel"
		: a === 90
			? "rechter Winkel"
			: a < 180
				? "stumpfer Winkel"
				: "gestreckter Winkel";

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

const SOLVE: Record<string, Solve> = {
	"nz-1-zahlenmenge/wortform-milliarden": (text) => {
		const [, b, m, t] =
			/„(\S+) Milliarden (\S+) Millionen (\S+)tausend“/.exec(text) ?? [];
		const digits = [b, m, t].map((word) => WORDS.indexOf(word));
		for (const d of digits) expect(d).toBeGreaterThan(1);
		// Written as a child writes it: every group behind the first has three digits.
		const number = `${digits[0]}00${digits[1]}00${digits[2]}000`;
		return [Number(number), Number(number.slice(0, -6))];
	},
	"nz-1-zahlenmenge/nachbarn": (text) => {
		const [from, to] = numbers(text);
		let count = 0;
		for (let n = from + 1; n < to; n++) count++;
		return [count];
	},
	"nz-1-zahlenmenge/groesste-zahl": (text) => {
		const places = numbers(text)[0];
		const largest = Number("9".repeat(places));
		return [largest, String(largest + 1).length];
	},
	"nz-2-stufenzahlen/stelle-wert": (text) => {
		const [number, digit] = numbers(text);
		const all = String(number);
		const [left, right] = [
			all.indexOf(String(digit)),
			all.lastIndexOf(String(digit)),
		];
		expect(left).toBeLessThan(right);
		expect([...all].filter((c) => c === String(digit))).toHaveLength(2);
		return [
			digit * 10 ** (all.length - 1 - left) -
				digit * 10 ** (all.length - 1 - right),
		];
	},
	"nz-2-stufenzahlen/zerlegung-zahl": (text) => {
		const parts = /durcheinandergeraten: (.+?)\. Welche/.exec(text)?.[1] ?? "";
		const products = parts.split(" + ").map((part) => part.split(" · ").map(read));
		expect(products.length).toBeGreaterThan(1);
		return [products.reduce((sum, [digit, unit]) => sum + digit * unit, 0)];
	},
	"nz-3-zahlenstrahl/ablesen": (text) => {
		const [from, to, strokes, k] = numbers(
			text.replace(/(\d+)\. Teil/, "$1 Teil"),
		);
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
		const unit =
			{ Hunderter: 100, Tausender: 1000, Zehntausender: 10000 }[
				/auf (\w+) gerundet/.exec(text)?.[1] ?? ""
			] ?? Number.NaN;
		let n = rounded;
		const step = text.includes("höchstens") ? 1 : -1;
		while (roundTo(n + step, unit) === rounded) n += step;
		return [n];
	},
	"nz-4-runden/runden-sinnvoll": (text) => {
		const [persons, seats] = numbers(text);
		let tables = 0;
		while (tables * seats < persons) tables++;
		return [tables];
	},
	"nz-7-addieren-subtrahieren/schriftlich-plus-minus": (text) => {
		const [, one, two, sum] =
			/verwischt: (\S+) \+ (\S+) = ([\d.]+)\./.exec(text) ?? [];
		return twoDigits(one, two, sum);
	},
	"nz-7-addieren-subtrahieren/fachbegriffe": (text) => {
		const [minuend, difference] = numbers(text);
		return [search((n) => minuend - n === difference)];
	},
	"nz-8-multiplizieren-dividieren/schriftlich-mal": (text) => {
		const [pallets, each, sold] = numbers(text);
		return [pallets * each - sold];
	},
	"nz-8-multiplizieren-dividieren/schriftlich-durch": (text) => {
		const [children, seats] = numbers(text);
		let [buses, left] = [0, children];
		while (left >= seats) {
			left -= seats;
			buses++;
		}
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
			factor === 1
				? "plausibel"
				: factor > 5
					? "etwa zehnmal zu groß"
					: "etwa zehnmal zu klein",
		];
	},
	"nz-folgen/schritte": (text) => {
		const [first, last] = numbers(text);
		const down = text.includes("abgezogen");
		// Try every step until the fourth number is right.
		const step = search((s) => s > 0 && first + (down ? -3 : 3) * s === last);
		return [first + (down ? -step : step), first + (down ? -2 : 2) * step];
	},
	"nz-folgen/faktor": (text) => {
		const [start, factor, goal] = numbers(text);
		let [figure, points] = [1, start];
		while (points < goal) {
			points *= factor;
			figure++;
		}
		expect(points, text).toBe(goal);
		return [figure];
	},
	"nz-rechenregeln/reihenfolge": (text) => {
		const [, one, two] = /Wert von (.+) größer als der Wert von (.+?)\?/.exec(text) ?? [];
		const value = (term: string): number => {
			const js = term.replace(/·/g, "*").trim();
			expect(js).toMatch(/^[\d\s()+*]+$/);
			return Function(`return ${js}`)();
		};
		return [value(one) - value(two)];
	},
	"nz-rechenregeln/vorteil": (text) => {
		const [shelves, boxes, lamps] = numbers(text);
		expect([100, 1000]).toContain(shelves * lamps);
		let all = 0;
		for (let s = 0; s < shelves; s++) all += boxes * lamps;
		return [all];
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
		const [account, price] = numbers(text);
		return [account - price];
	},
	"gz-3-zahlengerade/ablesen": (text) => {
		const [from, to, strokes, k] = numbers(
			text.replace(/(\d+)\. Teil/, "$1 Teil"),
		);
		return [from + (k * (to - from)) / (strokes + 1)];
	},
	"gz-3-zahlengerade/vergleichen": (text) => {
		const heights = numbers(text);
		expect(heights).toHaveLength(3);
		return [Math.min(...heights), Math.max(...heights) - Math.min(...heights)];
	},
	"gz-zustandsaenderungen/temperatur": (text) => {
		const [evening, one, two] = numbers(text);
		const sign = /erst um \d+ Grad wärmer und dann um \d+ Grad kälter/.test(text)
			? 1
			: -1;
		const hits = [];
		for (let t = -60; t <= 60; t++)
			if (t + sign * one - sign * two === evening) hits.push(t);
		return hits;
	},
	"gz-zustandsaenderungen/hoehe": (text) => {
		const [ground, deep, top, speed] = numbers(text);
		expect(ground).toBe(0);
		expect(deep).toBeLessThan(0);
		let [height, seconds] = [deep, 0];
		while (height < top) {
			height += speed;
			seconds++;
		}
		expect(height, text).toBe(top);
		return [seconds];
	},
	"ge-1-grundbegriffe/begriff": (text) => {
		const line = /steht (\S+)\. Welche/.exec(text)?.[1] ?? "";
		const ends = (line.match(/[[\]]/g) ?? []).length;
		return [["Gerade", "Halbgerade", "Strecke"][ends], ends];
	},
	"ge-1-grundbegriffe/strecken-auf-gerade": (text) => {
		const [ac, bd, ad] = numbers(text);
		// Try every place for B and C between A at 0 and D.
		const hits: number[] = [];
		for (let b = 1; b < ad; b++)
			for (let c = b + 1; c < ad; c++)
				if (c === ac && ad - b === bd) hits.push(c - b);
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
	"uf-1-umfang/umfang-berechnen": (text) => {
		const [long, wide] = numbers(text);
		expect(long, text).toBeGreaterThan(wide);
		const around = long + wide + long + wide;
		return [around - long, around - wide];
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
	"ge-koordinaten-erster-quadrant/koordinaten": (text) => {
		const [toX, toY, dx, dy] = numbers(text);
		const right = /Einheiten nach rechts/.test(text) ? 1 : -1;
		const up = /nach oben/.test(text) ? 1 : -1;
		const hits: number[][] = [];
		// Only the first quadrant is known in Grade 5.
		for (let x = 0; x <= 9; x++)
			for (let y = 0; y <= 9; y++)
				if (x + right * dx === toX && y + up * dy === toY) hits.push([x, y]);
		expect(hits, text).toHaveLength(1);
		expect(Math.min(toX, toY)).toBeGreaterThanOrEqual(0);
		return hits[0];
	},
	"ge-koordinaten-erster-quadrant/rechteck": (text) => {
		const [ax, ay, cx, cy] = numbers(text);
		return [Math.abs(cx - ax), Math.abs(cy - ay)];
	},
	"ge-winkel-bis-180/art": (text) => {
		const hour = numbers(text)[0];
		// The way from the 12 to the hour, clockwise and the other way round.
		const angle = Math.min(hour * 30, 360 - hour * 30);
		return [angle, kindOfAngle(angle)];
	},
	"ge-winkel-bis-180/skala": (text) => {
		const reading = numbers(text)[0];
		const angle = 180 - reading;
		const said = /einen (\w+)en Winkel/.exec(text)?.[1];
		expect(kindOfAngle(angle), text).toBe(`${said}er Winkel`);
		expect(kindOfAngle(reading), text).not.toBe(`${said}er Winkel`);
		return [angle];
	},
	"ge-umfang-dreieck/rand": (text) => {
		const [a, bInMm, joined, again] = numbers(text);
		const b = bInMm / 10;
		expect(again).toBe(joined);
		expect(a + b, "the triangle closes").toBeGreaterThan(joined);
		// Both outlines, without the side that lies inside from both of them.
		return [2 * (a + b + joined) - 2 * joined];
	},
	"ge-umfang-dreieck/fehlende-seite": (text) => {
		const [wire, base] = numbers(text);
		const leg = search((n) => base + n + n === wire);
		expect(2 * leg, "the triangle closes").toBeGreaterThan(base);
		return [leg];
	},
	"uf-3-flaechen-vergleichen/kaestchen-zaehlen": (text) => {
		const [tiles, size, squares] = numbers(text);
		const a = tiles * size;
		return [
			a > squares
				? "Boden A"
				: a < squares
					? "Boden B"
					: "keiner, sie sind gleich groß",
			a,
		];
	},
	"uf-3-flaechen-vergleichen/fliesen": (text) => {
		const [a, b, c, d, e, f] = numbers(text);
		return [(a * b - c * d) / (e * f)];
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
		const side = search((n) => n * n === numbers(text)[0]);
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
	"fl-flaecheneinheiten/nachbar": (text) => {
		const [amount, each] = numbers(text);
		return [(amount * 100) / each];
	},
	"fl-flaecheneinheiten/grosse-einheit": (text, task) => {
		const inMm2: Record<string, number> = { "mm²": 1, "cm²": 100, "dm²": 10_000, "m²": 1_000_000 };
		const size = (area: string): number => {
			const [amount, unit] = area.split(" ");
			return read(amount) * inMm2[unit];
		};
		const areas = text.match(/[\d.]+ (?:mm|cm|dm|m)²/g) ?? [];
		expect(areas).toEqual(optionsOf(task));
		const sizes = areas.map(size);
		const unit = /um wie viele (\S+) ist/.exec(text)?.[1] ?? "";
		return [
			only(task, (o) => size(o) === Math.max(...sizes)),
			(Math.max(...sizes) - Math.min(...sizes)) / inMm2[unit],
		];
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
		return [Math.floor((litres * 1000) / bottle)];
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
	"gr-alltagsbrueche/anteile": (text) => {
		const [all, each] = (text.match(/(?:\d+\s)?[¼½¾]/g) ?? []).map(quarters);
		let [count, left] = [0, all];
		while (left >= each) {
			left -= each;
			count++;
		}
		expect(left, `${text}: nothing left over`).toBe(0);
		return [count];
	},
	"gr-alltagsbrueche/komma": (text) => {
		const [first, metres, centimetres] = numbers(text);
		return [Math.round(first * 100) - 100 * metres - centimetres];
	},
	"da-1-diagramme/strichliste-lesen": (text) => {
		const count = (animal: string) => {
			const part = new RegExp(
				`${animal} (\\d) volles? Bündel(?: und (\\d) Striche?)?`,
			).exec(text);
			expect(part, text).toBeTruthy();
			return 5 * Number(part?.[1]) + Number(part?.[2] ?? 0);
		};
		return [
			numbers(text)[0] - count("beim Hund") - count("bei der Katze"),
		];
	},
	"da-1-diagramme/saeule-einteilung": (text, task) => {
		const [room, ...bars] = numbers(text);
		expect(bars).toHaveLength(3);
		const best = only(task, (option) =>
			bars.every((bar) => bar % read(option.split(" ")[0]) === 0 && bar / read(option.split(" ")[0]) <= room),
		);
		return [best, Math.max(...bars) / numbers(best)[0]];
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
	"gl-zahlenraetsel/additiv": (text) => {
		const [times, more, result] = numbers(text);
		const sign = text.includes("addiere") ? 1 : -1;
		return [search((n) => n * times + sign * more === result)];
	},
	"gl-zahlenraetsel/multiplikativ": (text) => {
		const [sum, times] = numbers(text);
		const small = search((n) => n + n * times === sum);
		return [small, sum - small];
	},
	"gl-rechteck-rueckwaerts/flaeche": (text) => {
		const [area, long] = numbers(text);
		const wide = search((n) => n * long === area);
		return [wide, long + wide + long + wide];
	},
	"gl-rechteck-rueckwaerts/umfang": (text) => {
		const [around, wide] = numbers(text);
		return [wide * search((n) => n + wide + n + wide === around)];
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
	it("never calls the right answer a typical mistake", () => {
		const wrong = new Set<string>();
		for (const lesson of ALL_LESSONS)
			for (const { id, make } of lesson.exercises)
				for (const level of [1, 2] as const)
					for (let seed = 1; seed <= 200; seed++)
						for (const field of make(createRng(seed), level).fields)
							if (
								field.kind === "number" &&
								field.slips?.some((slip) => slip.value === field.answer)
							)
								wrong.add(`${lesson.id}/${id} level ${level}`);
		expect([...wrong]).toEqual([]);
	});
	it("keeps gaps, points and words such as 4-mal on one line", () => {
		const open = new Set<string>();
		const kept = new Set<string>();
		for (const lesson of ALL_LESSONS)
			for (const { id, make } of lesson.exercises)
				for (const level of [1, 2] as const)
					for (let seed = 1; seed <= 40; seed++) {
						const { prompt } = make(createRng(seed), level);
						const rest = prompt.replace(/<span class="keep">.*?<\/span>/g, "");
						if (rest !== prompt) kept.add(`${lesson.id}/${id}`);
						if (/\?[\d.]|[\d.]\?\d|\? [=:+−]|[:+−] \?|; \?|\d \| \d|[\d…]-mal/.test(rest))
							open.add(`${lesson.id}/${id}`);
					}
		expect([...open]).toEqual([]);
		expect([...kept]).toEqual([
			"nz-3-zahlenstrahl/vergleichen",
			"nz-7-addieren-subtrahieren/schriftlich-plus-minus",
			"nz-folgen/schritte",
			"nz-folgen/faktor",
			"nz-rechenregeln/reihenfolge",
			"ge-2-lagebeziehungen/lage",
			"ge-koordinaten-erster-quadrant/koordinaten",
			"ge-koordinaten-erster-quadrant/rechteck",
			"uf-5-flaeche-rechteck/flaeche-berechnen",
			"gr-1-masszahl-schaetzen/einheit-waehlen",
			"da-3-verzerrungen/fehler-finden",
			"gl-zahlenraetsel/multiplikativ",
		]);
	});
});
