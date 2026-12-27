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
/** The value of "3 · (−2) + 4 : 2" as the page writes it. */
function value(term: string): number {
	const js = term
		.replace(/(\d)\.(?=\d{3})/g, "$1")
		.replace(/−/g, "-")
		.replace(/·/g, "*")
		.replace(/:/g, "/");
	if (!/^[\d\s()+*/-]+$/.test(js)) throw new Error(`Not a term: ${term}`);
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
/** Points a line has in common with a circle, from the sign of r² − d². */
const common = (radius: number, far: number): number =>
	Math.sign(radius * radius - far * far) + 1;
/** Points two circles have in common: how far their crossing lies off the axis. */
const meet = (far: number, one: number, two: number): number => {
	const along = far * far + one * one - two * two;
	return Math.sign(4 * far * far * one * one - along * along) + 1;
};
// Sentences to judge, written down a second time: does the statement hold,
// does doubling the first quantity double the second?
const JUDGED: Record<string, boolean> = {
	"Jede ganze Zahl ist auch eine natürliche Zahl.": false,
	"Die Gegenzahl einer Zahl ist immer negativ.": false,
	"Es gibt eine kleinste ganze Zahl.": false,
	"Jede natürliche Zahl ist auch eine ganze Zahl.": true,
	"Es gibt eine kleinste natürliche Zahl.": true,
	"Zwei verschiedene Zahlen können denselben Betrag haben.": true,
	"Jede ganze Zahl hat genau eine Gegenzahl.": true,
	"Ein Viereck mit zwei gleich langen Seiten ist immer ein Drachenviereck.": false,
	"Ein Viereck mit vier rechten Winkeln ist immer ein Quadrat.": false,
	"Ein Viereck mit vier gleich langen Seiten ist immer ein Quadrat.": false,
	"Ein Viereck mit genau einem Paar paralleler Seiten ist ein Parallelogramm.": false,
	"Ein Viereck mit zwei Paaren paralleler Seiten ist ein Parallelogramm.": true,
	"Ein Rechteck mit zwei gleich langen Nachbarseiten ist ein Quadrat.": true,
	"Eine Raute mit einem rechten Winkel ist ein Quadrat.": true,
	"Ein Parallelogramm mit einem rechten Winkel ist ein Rechteck.": true,
	"Ein Kind singt ein Lied in 3 Minuten. Wie lange brauchen 4 Kinder, die es gemeinsam singen?": false,
	"Mit 5 Jahren ist Mia 110 cm groß. Wie groß ist sie mit 10 Jahren?": false,
	"Ein Kind läuft 100 m in 20 Sekunden. Wie lange braucht es für 10 km?": false,
	"Ein Zug fährt gleichmäßig 80 km in 1 Stunde. Wie weit kommt er in 2 Stunden?": true,
	"Ein Buch ist 3 cm dick. Wie hoch ist ein Stapel aus 5 gleichen Büchern?": true,
	"Eine Maschine füllt in 1 Stunde 200 Flaschen. Wie viele füllt sie in 3 Stunden?": true,
	"1 kg Äpfel kostet 3 €. Was kosten 4 kg?": true,
};
const isFalse = (sentence: string): boolean => {
	const text = sentence.replace(/\s+/g, " ").trim();
	expect(JUDGED).toHaveProperty([text]);
	return !JUDGED[text];
};
const THINGS: Record<string, string> = {
	"ein klassischer Flugdrachen mit zwei kurzen und zwei langen Stäben als Rand": "Drachenviereck",
	"die Vorderseite eines Dachs, unten länger als oben und oben und unten parallel, seitlich schräg": "Trapez",
	"ein schief gedrückter Bilderrahmen, bei dem gegenüberliegende Leisten parallel bleiben und benachbarte Leisten verschieden lang sind": "Parallelogramm",
	"ein Schachbrett von oben": "Quadrat",
	"ein Blatt Papier im Format DIN A4": "Rechteck",
	"ein auf die Spitze gestelltes Karo auf einer Spielkarte mit vier gleich langen Seiten ohne rechte Winkel": "Raute",
};
const SOLVE: Record<string, Solve> = {
	"nz-1-unendlich/nachfolger-vorgaenger": (text) => {
		const [claimed] = numbers(text);
		return [claimed + 1];
	},
	"nz-1-unendlich/stellenzahl": (text) => {
		const [places] = numbers(text);
		expect(places, text).toBeGreaterThan(1);
		// Nine digits may stand in front, ten in every other place.
		return [Number(`9${"0".repeat(places - 1)}`)];
	},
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
	"nz-3-stellenwert/wert-der-ziffer": (text) => {
		const [number, digit] = numbers(text);
		const all = String(number);
		expect(all.split(String(digit)), text).toHaveLength(2);
		const behind = all.length - 1 - all.indexOf(String(digit));
		expect(behind, text).toBeGreaterThan(0);
		return [digit * 10 ** (behind - 1)];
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
	"nz-4-roemisch/roemisch-schreiben": (text) => {
		const [, one, two] = /Berechne ([IVXLCDM]+) \+ ([IVXLCDM]+) und/.exec(text) ?? [];
		return [fromRoman(one) + fromRoman(two)];
	},
	"nz-5-zahlenstrahl/ablesen": (text) => {
		const [from, to, strokes, k] = numbers(text);
		return [from + (k * (to - from)) / (strokes + 1)];
	},
	"nz-5-zahlenstrahl/einteilung-waehlen": (text) => {
		const [length, end] = numbers(text);
		return [search((step) => step * length === end, 1, 100000)];
	},
	"nz-6-runden/runden-stelle": (text) => {
		const unit = text.includes("Tausender") ? 1000 : 100;
		let most = numbers(text)[0];
		while (roundTo(most + 1, unit) === numbers(text)[0]) most++;
		return [most];
	},
	"nz-6-runden/runden-sinnvoll": (text) => {
		const [children, seats] = numbers(text);
		let buses = 0;
		while (buses * seats < children) buses++;
		return [buses];
	},
	"nz-7-negative-zahlen/temperatur": (text) => {
		const [evening, one, two] = numbers(text);
		const sign = /erst um \d+ Grad wärmer und dann um \d+ Grad kälter/.test(text) ? 1 : -1;
		return [search((t) => t + sign * one - sign * two === evening, -60)];
	},
	"nz-7-negative-zahlen/situation": (text) => {
		const [, before, price] = /hat (\S+) € auf dem Konto\. Sie bezahlt .* für (\S+) €/.exec(text) ?? [];
		return [read(before) - read(price)];
	},
	"nz-8-zahlengerade/ordnen": (text) => {
		const heights = numbers(text).sort((a, b) => a - b);
		expect(new Set(heights).size, text).toBe(4);
		const place = ["zweitniedrigste", "drittniedrigste"].findIndex((word) => text.includes(word));
		expect(place, text).toBeGreaterThan(-1);
		return [heights[place + 1]];
	},
	"nz-8-zahlengerade/betrag-abstand": (text) => {
		const [one, two] = numbers(text);
		let steps = 0;
		for (let n = Math.min(one, two); n < Math.max(one, two); n++) steps++;
		return [steps];
	},
	"nz-9-aussagen/gegenbeispiel-waehlen": (text, task) => {
		const parts = (o: string) => /^(\S+) [+−] (\S+)$/.exec(o)?.slice(1).map(value) ?? [];
		const against = text.includes("Die Differenz zweier natürlicher Zahlen ist immer eine natürliche Zahl")
			? (o: string) => value(o) < 0
			: text.includes("ist immer größer als jede der beiden Zahlen")
				? (o: string) => value(o) <= Math.max(...parts(o))
				: text.includes("etwas abziehst, wird das Ergebnis immer kleiner")
					? (o: string) => value(o) >= parts(o)[0]
					: () => false;
		return [only(task, against)];
	},
	"nz-9-aussagen/wahr-falsch": (_, task) => [only(task, isFalse)],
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
	"nz-11-summen/summe": (text) => {
		const cards = numbers(text);
		expect(new Set(cards).size, text).toBe(5);
		const sums = cards.flatMap((a, i) => cards.slice(i + 1).map((b) => a + b));
		return [Math.min(...sums), Math.max(...sums)];
	},
	"nz-11-summen/vor-rechenzeichen": (text) => {
		const [, start, up, down] =
			/Stockwerk (\S+)\. Er fährt (\d+) Stockwerke nach oben und dann (\d+) Stockwerke nach unten/.exec(text) ?? [];
		let floor = read(start);
		for (let n = 0; n < Number(up); n++) floor++;
		for (let n = 0; n < Number(down); n++) floor--;
		return [floor];
	},
	"nz-12-differenzen/differenz": (text) => {
		const [peak, cave] = numbers(text);
		return [peak + cave];
	},
	"nz-12-differenzen/temperaturunterschied": (text) => {
		const [before, after] = numbers(text);
		return [Math.abs(after - before)];
	},
	"nz-13-gleichungen/umkehraufgabe": (text) => {
		const [a, b] = numbers(text);
		const step = text.startsWith("Maya denkt sich eine Zahl. Sie subtrahiert")
			? (x: number) => x - a
			: text.startsWith("Maya subtrahiert von der Zahl")
				? (x: number) => a - x
				: text.includes("Nach einer Buchung von x Euro")
					? (x: number) => a + x
					: () => Number.NaN;
		return [search((x) => step(x) === b, -500, 500)];
	},
	"nz-13-gleichungen/probieren": (text) => {
		const [, a, b, tried, got, how] =
			/bei (\S+) − x = (\S+): Mit x = (\S+) erhält er (\S+)\. Das ist zu (klein|groß)\./.exec(text) ?? [];
		expect(read(a) - read(tried), text).toBe(read(got));
		expect(read(got) < read(b) ? "klein" : "groß", text).toBe(how);
		return [search((x) => read(a) - x === read(b), -500, 500)];
	},
	"nz-14-rechenvorteile/geschickt-rechnen": (text) => {
		const [, start, tools, sale, trip] =
			/Anfangsstand (\S+) €, Ausgabe .* (\S+) €, Einnahme .* (\S+) €, Ausgabe .* (\S+) €\. Wie/.exec(text) ?? [];
		return [read(start) - read(tools) + read(sale) - read(trip)];
	},
	"nz-14-rechenvorteile/differenz-als-summe": (_, task) => [only(task, holds)],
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
	"nz-15-terme/term-wert": (text) => {
		const [, a, b, c, d] =
			/von der Summe aus (\S+) und (\S+) die Differenz aus (\S+) und (\S+)\. Welchen/.exec(text) ?? [];
		return [read(a) + read(b) - (read(c) - read(d))];
	},
	"ge-1-koordinaten/punkt-verschieben": (text) => {
		const [ax, ay, cx, cy] = numbers(text);
		// The hint says: as high as A and right below C.
		expect(cx, text).toBeGreaterThan(ax);
		expect(cy, text).toBeGreaterThan(ay);
		return [cx, ay];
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
	"ge-2-schreibweisen/kreis-lesen": (text, task) => {
		const [radius, far] = numbers(text);
		const place = far < radius ? "innerhalb" : far > radius ? "außerhalb" : "auf der Kreislinie";
		return [only(task, (o) => o.startsWith(place))];
	},
	"ge-3-lot-abstand/abstand-ablesen": (text) => {
		const [ax, ay, bx, by, cx, cy, dx, dy] = numbers(text);
		expect([by, dy], text).toEqual([ay, cy]);
		expect(ax !== bx && cx !== dx && ay !== cy, text).toBe(true);
		return [Math.max(ay, cy) - Math.min(ay, cy)];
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
	"ge-4-kreis-gerade/gerade-benennen": (text) => {
		const [reach, road] = numbers(text);
		return [common(reach, road)];
	},
	"ge-4-kreis-gerade/tangente-radius": (text) => {
		const [far] = numbers(text);
		if (text.includes("kleinsten") && text.includes("eine Sekante")) {
			let radius = 1;
			while (common(radius, far) !== 2) radius++;
			return [radius];
		}
		expect(text).toMatch(/größten ganzzahligen Radius .* eine Passante ist/);
		let radius = 2 * far;
		while (common(radius, far) !== 0) radius--;
		return [radius];
	},
	"ge-5-zwei-kreise/kreise-lage": (text) => {
		const [far, one, two] = numbers(text);
		return [meet(far, one, two)];
	},
	"ge-5-zwei-kreise/mittelpunktsabstand": (text) => {
		const [small, big] = numbers(text);
		expect(small, text).toBeLessThan(big);
		// Touching from inside: the centre of the small circle lies in the big one.
		return [search((far) => meet(far, big, small) === 1, 1, big)];
	},
	"ge-6-punkte-bedingungen/wo-liegen-sie": (text) => {
		const [radius, far] = numbers(text);
		// One parallel on each side of the line through M.
		return [common(radius, far) + common(radius, far)];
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
	"ge-7-winkel/winkelart": (text) => {
		const [round, full, minutes] = numbers(text);
		expect([round, full], text).toEqual([60, 360]);
		return [(minutes * full) / round];
	},
	"ge-7-winkel/ueberstumpf-rechnen": (text) => {
		const [hour] = numbers(text);
		expect([6, 12], text).not.toContain(hour);
		const one = (hour * 360) / 12;
		return [Math.min(one, 360 - one)];
	},
	"ge-8-vierecke/name-finden": (text, task) => {
		const [, thing] = /ordnest du zu: (.+)\? Gib/.exec(text) ?? [];
		expect(THINGS, text).toHaveProperty([thing]);
		return [only(task, (o) => o === THINGS[thing])];
	},
	"ge-8-vierecke/koordinaten-viereck": (text) => {
		const [ax, ay, bx, by, cx, cy] = numbers(text);
		return [ax + cx - bx, ay + cy - by];
	},
	"ge-9-viereck-eigenschaften/jedes-ist": (_, task) => [only(task, isFalse)],
	"ge-9-viereck-eigenschaften/kopfgeometrie": (text) => {
		const [side] = numbers(text);
		expect(text).toContain("zwei gleich große Quadrate");
		// Eight sides, two of them lie inside.
		return [8 * side - 2 * side];
	},
	"mu-1-multiplizieren/produkt": (text) => {
		const digits = numbers(text.split(" zwei zweistellige")[0]);
		expect(new Set(digits).size, text).toBe(4);
		const products: number[] = [];
		for (const a of digits)
			for (const b of digits)
				for (const c of digits)
					for (const d of digits)
						if (a && c && new Set([a, b, c, d]).size === 4) products.push((10 * a + b) * (10 * c + d));
		return [Math.max(...products)];
	},
	"mu-1-multiplizieren/ueberschlag-produkt": estimate([100, 10], false),
	"mu-2-dividieren/quotient": (text) => {
		const [apples, box] = numbers(text);
		let [full, left] = [0, apples];
		for (; left >= box; left -= box) full++;
		return [full, left];
	},
	"mu-2-dividieren/rest-deuten": (text) => {
		const [fans, seats] = numbers(text);
		let buses = 0;
		while (buses * seats < fans) buses++;
		return [buses];
	},
	"mu-3-teilbarkeit/teilbar-pruefen": (text) => {
		const [more, one, two] = numbers(text);
		let n = more + 1;
		while (n % one || n % two) n++;
		return [n];
	},
	"mu-3-teilbarkeit/ziffer-ergaenzen": (text) => {
		const [, pattern, by] = /kleinste Ziffer .* in (\S+) einsetzen, damit die Zahl durch (\d+) teilbar/.exec(text) ?? [];
		for (let d = 0; d <= 9; d++)
			if (read(pattern.replace("?", String(d))) % Number(by) === 0) return [d];
		return [];
	},
	"mu-4-primfaktoren/zerlegung-finden": (text) => {
		let [rest, count] = [numbers(text)[0], 0];
		for (let p = 2; rest > 1; p++) for (; rest % p === 0; rest /= p) count++;
		return [count];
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
	"mu-5-zaehlprinzip/zaehlprinzip-erkennen": (text) => {
		const sauces = numbers(text);
		expect(sauces, text).toHaveLength(3);
		return [sauces.flatMap((n, dish) => Array.from({ length: n }, (_, k) => `${dish}/${k}`)).length];
	},
	"mu-5-zaehlprinzip/ohne-wiederholung": (text) => {
		const [children, ...places] = numbers(text);
		expect(places, text).toEqual([1, 2, 3]);
		const all = Array.from({ length: children }, (_, k) => k);
		return [all.flatMap((a) => all.flatMap((b) => all.filter((c) => a !== b && b !== c && a !== c))).length];
	},
	"mu-6-vorzeichen/produkt-quotient": (text) => {
		const [start, rate, end] = numbers(text);
		return [(start - end) / rate];
	},
	"mu-6-vorzeichen/vorzeichen-zaehlen": (text) => {
		const [, product, result] = /\? (.+) · x = (.+)$/.exec(text) ?? [];
		return [read(result) / value(product)];
	},
	"mu-7-rechenvorteile/geschickt-multiplizieren": (text) => {
		const [left, right] = (/Fragezeichens\? (.+)$/.exec(text)?.[1] ?? "").split(" = ");
		return [search((x) => value(left.replace("?", `(${x})`)) === value(right.replace("?", `(${x})`)), -200, 200)];
	},
	"mu-7-rechenvorteile/gesetz-erkennen": (_, task) => [only(task, holds)],
	"mu-8-potenzen/potenzwert": (text) => {
		const [, bracket, inside, bare] = /hat (?:(\((−\d+)\))|−(\d+))²\?/.exec(text) ?? [];
		return [bracket ? read(inside) * read(inside) : -(read(bare) * read(bare))];
	},
	"mu-8-potenzen/exponent-finden": (text) => {
		const [, base, result] = /passt: (\d+) x = (\S+)\?/.exec(text) ?? [];
		return [search((x) => Number(base) ** x === read(result), 1, 20)];
	},
	"mu-9-quadratzahlen/quadrat-abrufen": (text) => {
		const [area] = numbers(text);
		return [search((side) => side * side === area)];
	},
	"mu-9-quadratzahlen/quadrat-vergleich": (text) => {
		const [between] = numbers(text);
		const root = search((n) => n * n < between && between < (n + 1) * (n + 1));
		return [root * root];
	},
	"mu-10-zehnerpotenzen/zehnerpotenz": (text) => {
		const [, digits, word, front] = /rund (\S+)( Millionen| Milliarden)? .* als (\d+) · 10 n/.exec(text) ?? [];
		const size = read(digits) * ({ " Millionen": 1e6, " Milliarden": 1e9 }[word] ?? 1);
		return [search((n) => Number(front) * 10 ** n === size, 1, 12)];
	},
	"mu-10-zehnerpotenzen/verdoppeln": (text) => {
		let [area, days] = [numbers(text)[0], 0];
		for (; area < numbers(text)[1]; area += area) days++;
		return [days];
	},
	"mu-11-gleichungen/umkehraufgabe": (text) => {
		const [, factor, term] = /mit (.+)\. Das .* wie (.+)\. Wie/.exec(text) ?? [];
		return [value(term) / value(factor)];
	},
	"mu-11-gleichungen/gedachte-zahl": (text) => {
		const [all, result] = numbers(text);
		return [all / result];
	},
	"te-1-gliedern/termart": (text) => {
		const [, a, b, c] = /Addiere zum Produkt aus (\S+) und (\S+) die Zahl (\S+)\.$/.exec(text) ?? [];
		return [read(a) * read(b) + read(c)];
	},
	"te-1-gliedern/teil-benennen": (text) => {
		const [, , second] = /Term (.+) − (.+): Er ist eine Differenz\. .* der Subtrahend\?/.exec(text) ?? [];
		return [value(second)];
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
	"te-3-distributivgesetz/kopfrechnen": (text) => {
		const [n, near, , , all, less, lena] = numbers(text);
		expect(all - less).toBe(lena);
		return [lena - n * near];
	},
	"te-3-distributivgesetz/ausklammern": (text) => {
		const [left, right] = (/Fragezeichens\? (.+)$/.exec(text)?.[1] ?? "").split(" = ");
		return [search((x) => value(left.replace("?", `(${x})`)) === value(right.replace("?", `(${x})`)), -200, 200)];
	},
	"te-4-vorwaerts-rueckwaerts/zahl-zurueck": (text) => {
		const [out, end] = numbers(text);
		return [search((money) => (money - out) / 2 === end)];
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
	"te-5-sachaufgaben/klassenfahrt": (text) => {
		const [children, , pays, entry] = numbers(text);
		expect(text).toContain("Nur die Kinder zahlen");
		return [children * pays - children * entry];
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
	"gr-2-geld-zeit/umrechnen-geld-zeit": (text) => {
		let [seconds, minutes] = [numbers(text)[0], 0];
		for (; seconds >= 60; seconds -= 60) minutes++;
		return [minutes, seconds];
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
	"gr-6-dreisatz/preis": (text) => {
		const [way, time, wanted] = numbers(text);
		return [(way * wanted) / time];
	},
	"gr-6-dreisatz/passt-dreisatz": (_, task) => [only(task, isFalse)],
	"gr-7-massstab/karte-wirklichkeit": (text) => {
		const [way, , scale] = numbers(text);
		return [search((cm) => cm * scale === way * 100000)];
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
	"fl-1-rechteck/fliesen": (text) => {
		const [long, high, tile] = numbers(text);
		const [row, rows] = [Math.round(long * 100) / tile, Math.round(high * 100) / tile];
		expect([row % 1, rows % 1], text).toEqual([0, 0]);
		return [row * rows];
	},
	"fl-2-einheiten/flaeche-umrechnen": (text) => {
		const [amount, each] = numbers(text);
		return [(amount * 100) / each];
	},
	"fl-2-einheiten/flaeche-mit-komma": (text) => {
		const [, area] = /von (\S+) cm²\. Wie viele dm²/.exec(text) ?? [];
		return [read(area) / (10 * 10)];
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
	"fl-4-naeherung/zu-gross-zu-klein": (text) => {
		const [a, b, c, d] = numbers(text);
		expect(c < a && d < b, text).toBe(true);
		return [a * b - c * d];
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
	"fl-6-oberflaeche/oberflaeche-berechnen": (text) => {
		const [long, wide, high] = numbers(text);
		expect(text).toContain("ohne Deckel");
		return [long * wide + (long + wide + long + wide) * high];
	},
	"fl-6-oberflaeche/waende-streichen": (text) => {
		const [long, wide, high, door] = numbers(text);
		return [(long + wide + long + wide) * high - door];
	},
	"fl-7-zusammengesetzt/wuerfel-aufgesetzt": (text) => {
		const [cubes, edge] = numbers(text);
		// Six faces each, two of them lost wherever two cubes touch.
		return [(cubes * 6 - (cubes - 1) * 2) * edge * edge];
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
	"fl-8-kopfgeometrie/im-kopf-rechnen": (text) => {
		const [edge] = numbers(text);
		expect(text).toContain("ohne ihn hochzuheben");
		return [6 * edge * edge - edge * edge];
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
