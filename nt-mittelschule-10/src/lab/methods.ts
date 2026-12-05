/**
 * LB 1 Naturwissenschaftliches Arbeiten: model data series for the data
 * workshop and the decision matrix for judging options by values. All
 * numbers are made-up classroom values, and the lessons say so.
 */

export interface DataSet {
	name: string;
	x: string;
	y: string;
	xs: number[];
	ys: number[];
	/** Index of the right trend in TRENDS. */
	trend: number;
	/** What the data can and cannot show. */
	meaning: string;
}

export const TRENDS = ["Trend wählen", "steigt gleichmäßig", "fällt", "steigt immer stärker", "kein erkennbarer Zusammenhang"] as const;
export const DISPLAYS = ["Tabelle", "Punktdiagramm", "Säulendiagramm"] as const;

export const DATASETS: DataSet[] = [
	{
		name: "Kresse: Licht und Wuchshöhe",
		x: "Licht pro Tag in h",
		y: "Höhe nach 7 Tagen in cm",
		xs: [4, 6, 8, 10, 12, 14],
		ys: [2.1, 3.0, 3.8, 4.9, 5.7, 6.8],
		trend: 1,
		meaning: "Sechs Schalen einer Klasse: Mehr Licht, höhere Kresse. Gleiche Erde, Wasser und Temperatur machen den Vergleich fair.",
	},
	{
		name: "Schlaf und Reaktionszeit",
		x: "Schlaf in der Nacht in h",
		y: "Reaktionszeit (Linealtest) in ms",
		xs: [5, 6, 7, 8, 9, 10],
		ys: [240, 225, 205, 195, 190, 192],
		trend: 2,
		meaning: "Wer mehr schläft, reagiert schneller; ab etwa 8 h ändert sich wenig. Sechs Personen sind zu wenige für eine sichere Aussage.",
	},
	{
		name: "Spielzeugauto: Tempo und Bremsweg",
		x: "Anfangsgeschwindigkeit in m/s",
		y: "Bremsweg in cm",
		xs: [0.5, 1, 1.5, 2, 2.5, 3],
		ys: [2, 8, 18, 32, 50, 72],
		trend: 3,
		meaning: "Der Bremsweg wächst immer stärker: doppeltes Tempo, vierfacher Weg. Das passt zu s = v² : (2 · a).",
	},
	{
		name: "Schuhgröße und Mathenote",
		x: "Schuhgröße",
		y: "Note in der letzten Mathe-Probe",
		xs: [37, 38, 40, 41, 43, 44],
		ys: [3, 1, 4, 2, 2, 3],
		trend: 4,
		meaning: "Die Punkte streuen ohne Muster. Ein Zusammenhang wäre hier auch nicht zu erwarten.",
	},
];

/** Arithmetic mean of a series. */
export function mean(values: number[]): number {
	return values.reduce((sum, value) => sum + value, 0) / values.length;
}

// ─── Bewerten mit einem Wertesystem ─────────────────────────────────────────

export const CRITERIA = ["Umwelt", "Kosten", "Leistung"] as const;

/** Options for "Mein Handy ist langsam geworden": points 1 (schlecht) to 5 (gut) per criterion. */
export const DECISIONS = [
	{ name: "neues Handy kaufen", points: [1, 1, 5] },
	{ name: "gebrauchtes Handy kaufen", points: [4, 3, 4] },
	{ name: "Akku tauschen lassen (reparieren)", points: [5, 4, 2] },
] as const;

/** Weighted points of every option for the given weights. */
export function weightedScores(weights: number[]): number[] {
	return DECISIONS.map((d) => d.points.reduce((sum, p, i) => sum + p * weights[i], 0));
}

/** Index of the single best option, or −1 for a tie at the top. */
export function bestOption(weights: number[]): number {
	const scores = weightedScores(weights);
	const top = Math.max(...scores);
	const winners = scores.filter((score) => score === top);
	return winners.length === 1 ? scores.indexOf(top) : -1;
}
