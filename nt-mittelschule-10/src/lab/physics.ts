/**
 * Physics models for LB 2 (Lebensgrundlage digitale Technik) and 4.3
 * (Lineare und beschleunigte Bewegungen). Numbers are rounded textbook values
 * or plain model values; the lessons say which.
 */

/** Energy forms with their names; draw.ts colours them alike. */
export const ENERGY_FORMS = {
	chem: "chemische Energie",
	heat: "Wärmeenergie",
	kin: "Bewegungsenergie",
	spring: "Spannenergie",
	pot: "Lageenergie",
	el: "elektrische Energie",
	rad: "Strahlungsenergie",
	nuc: "Kernenergie",
} as const;
export type EnergyForm = keyof typeof ENERGY_FORMS;

/** Gravitational acceleration as LehrplanPLUS writes it in a_B = μ · 9,81 m/s². */
export const G = 9.81;

// ─── LB 2 · Historische Entwicklung digitaler Geräte ────────────────────────

export interface DeviceGeneration {
	from: number;
	name: string;
	digital: boolean;
	note: string;
}

export const DEVICE_FAMILIES = ["Telefon", "Fernsehen", "Musik hören"] as const;

/** Generations of everyday devices in Germany with the year they spread (rounded). */
export const DEVICE_HISTORY: DeviceGeneration[][] = [
	[
		{ from: 1950, name: "Telefon mit Wählscheibe am Kabel", digital: false, note: "Die Stimme wird als schwankende Spannung durch das Kabel geschickt." },
		{ from: 1985, name: "Autotelefon im analogen C‑Netz", digital: false, note: "Erstes Mobiltelefon für viele: schwer, teuer, die Stimme analog per Funk." },
		{ from: 1992, name: "Handy im digitalen D‑Netz (GSM)", digital: true, note: "Die Stimme wird in Bits verwandelt: weniger Rauschen, SMS werden möglich." },
		{ from: 2007, name: "Smartphone mit Touchscreen", digital: true, note: "Telefon, Kamera, Navi und Internet in einem Gerät." },
	],
	[
		{ from: 1952, name: "Schwarz-Weiß-Fernseher mit Bildröhre", digital: false, note: "Das Bild kommt als analoges Funksignal über die Antenne." },
		{ from: 1967, name: "Farbfernseher", digital: false, note: "Farbe, aber noch analog: Störungen sieht man als Schnee im Bild." },
		{ from: 2003, name: "digitales Antennenfernsehen (DVB‑T)", digital: true, note: "Mehr Programme auf derselben Frequenz, weil Daten gepackt werden." },
		{ from: 2017, name: "DVB‑T2 HD und Streaming", digital: true, note: "Hochauflösende Bilder über Antenne oder Internet, auf Abruf." },
	],
	[
		{ from: 1950, name: "Schallplatte", digital: false, note: "Eine Rille, deren Form der Schallschwingung folgt; sie nutzt sich ab." },
		{ from: 1963, name: "Kompaktkassette", digital: false, note: "Magnetband zum Aufnehmen; jede Kopie rauscht etwas mehr." },
		{ from: 1982, name: "Compact Disc (CD)", digital: true, note: "Musik als Bits, vom Laser gelesen: jede Kopie ist gleich gut." },
		{ from: 2000, name: "MP3-Dateien auf Player und Handy", digital: true, note: "Gepackte Musikdateien: Tausende Lieder in der Hosentasche." },
	],
];

/** Index of the generation in use in a year (the first one before its start year). */
export function generationAt(family: number, year: number): number {
	const list = DEVICE_HISTORY[family];
	let index = 0;
	list.forEach((generation, i) => {
		if (year >= generation.from) index = i;
	});
	return index;
}

// ─── LB 2 · Analog-Digital-Wandlung ─────────────────────────────────────────

/** Samples per oscillation the lab offers. */
export const SAMPLE_COUNTS = [4, 8, 16, 32] as const;

/** Number of levels a converter with `bits` bits distinguishes. */
export function levels(bits: number): number {
	return 2 ** bits;
}

/** The level index (0 … 2^bits − 1) of a value in [−1; 1]. */
export function quantize(value: number, bits: number): number {
	const top = levels(bits) - 1;
	return Math.max(0, Math.min(top, Math.round(((value + 1) / 2) * top)));
}

/** The voltage of a level, back in [−1; 1]. */
export function levelValue(level: number, bits: number): number {
	return (level / (levels(bits) - 1)) * 2 - 1;
}

/** The greatest rounding error in percent of the full range (half a step). */
export function roundingError(bits: number): number {
	return 100 / (2 * (levels(bits) - 1));
}

/** The samples of one sine oscillation: time share, true value and level. */
export function samples(count: number, bits: number): Array<{ t: number; value: number; level: number }> {
	return Array.from({ length: count }, (_e, i) => {
		const t = i / count;
		const value = Math.sin(2 * Math.PI * t);
		return { t, value, level: quantize(value, bits) };
	});
}

/** A level as a binary code with `bits` digits. */
export function binaryCode(level: number, bits: number): string {
	return level.toString(2).padStart(bits, "0");
}

// ─── LB 2 · Binärsystem ─────────────────────────────────────────────────────

/** The place values of one byte, highest first. */
export const PLACE_VALUES = [128, 64, 32, 16, 8, 4, 2, 1] as const;

/** A natural number written in binary digits. */
export function toBinary(n: number): string {
	return Math.max(0, Math.floor(n)).toString(2);
}

/** The value of a binary string. */
export function fromBinary(bits: string): number {
	return parseInt(bits, 2);
}

/** The value of eight bits given highest first. */
export function byteValue(bits: number[]): number {
	return bits.reduce((sum, bit, i) => sum + (bit ? PLACE_VALUES[i] : 0), 0);
}

// ─── LB 2 · Logische Schaltungen ────────────────────────────────────────────

export const GATES = ["UND", "ODER", "NICHT"] as const;

/** Output of a gate; NICHT reads only input A. */
export function gateOutput(gate: number, a: number, b: number): number {
	if (gate === 0) return a && b ? 1 : 0;
	if (gate === 1) return a || b ? 1 : 0;
	return a ? 0 : 1;
}

// ─── LB 2 · Datenübertragung ────────────────────────────────────────────────

export interface Link {
	name: string;
	carrier: string;
	/** Typical data rate in Mbit/s (rounded model value). */
	rate: number;
	security: string;
	interference: string;
}

export const LINKS: Link[] = [
	{ name: "Bluetooth", carrier: "Funk (elektromagnetische Wellen)", rate: 2, security: "kurze Reichweite, Koppeln nötig", interference: "Wände und andere Funkgeräte stören" },
	{ name: "WLAN zu Hause", carrier: "Funk (elektromagnetische Wellen)", rate: 100, security: "nur mit gutem Passwort und Verschlüsselung sicher", interference: "Wände, Abstand und Nachbar-WLANs bremsen" },
	{ name: "Mobilfunk 5G", carrier: "Funk (elektromagnetische Wellen)", rate: 300, security: "verschlüsselt; Empfang hängt vom Ort ab", interference: "Abstand zum Sendemast und viele Nutzer bremsen" },
	{ name: "DSL über Telefonkabel", carrier: "elektrische Signale im Kupferkabel", rate: 50, security: "Leitung schwer abzuhören", interference: "langes Kabel bis zum Verteiler bremst" },
	{ name: "Glasfaser", carrier: "Lichtimpulse in Glasfasern", rate: 1000, security: "Licht bleibt in der Faser, schwer abzuhören", interference: "kaum störanfällig" },
];

export const FILE_SIZES = [
	{ name: "Foto (5 MB)", mb: 5 },
	{ name: "Video (100 MB)", mb: 100 },
	{ name: "Spiel-Update (500 MB)", mb: 500 },
	{ name: "Spielfilm in HD (4 GB)", mb: 4000 },
] as const;

/** Transfer time in seconds: data in Mbit divided by the rate in Mbit/s (1 Byte = 8 Bit). */
export function transferTime(megabytes: number, rateMbit: number): number {
	return (megabytes * 8) / rateMbit;
}

// ─── LB 2 · Digitale Speicher ───────────────────────────────────────────────

export interface StorageMedium {
	name: string;
	kind: "optisch" | "magnetisch" | "elektronisch";
	/** Capacity in MB. */
	mb: number;
	how: string;
	moving: boolean;
}

export const MEDIA: StorageMedium[] = [
	{ name: "CD", kind: "optisch", mb: 700, how: "Ein Laser tastet Vertiefungen (Pits) in der Scheibe ab.", moving: true },
	{ name: "DVD", kind: "optisch", mb: 4700, how: "Wie die CD, aber mit kleineren Pits und einem Laser mit kürzerer Wellenlänge.", moving: true },
	{ name: "Blu-ray Disc", kind: "optisch", mb: 25000, how: "Blauer Laser, noch kleinere Pits: mehr Daten auf derselben Fläche.", moving: true },
	{ name: "Festplatte (HDD)", kind: "magnetisch", mb: 2000000, how: "Ein Schreib-Lese-Kopf magnetisiert winzige Bereiche einer drehenden Scheibe.", moving: true },
	{ name: "USB-Stick", kind: "elektronisch", mb: 64000, how: "Ladungen in Speicherzellen aus Transistoren (Flash-Speicher).", moving: false },
	{ name: "SSD", kind: "elektronisch", mb: 1000000, how: "Viele Flash-Speicherchips; schnell und ohne bewegliche Teile.", moving: false },
];

export const CONTENTS = [
	{ name: "Musikalbum (100 MB)", mb: 100 },
	{ name: "Spielfilm (4 GB)", mb: 4000 },
	{ name: "10 000 Fotos (50 GB)", mb: 50000 },
	{ name: "Video-Archiv (1,5 TB)", mb: 1500000 },
] as const;

/** Share of a medium (in %) that a content fills; above 100 it does not fit. */
export function fill(medium: number, content: number): number {
	return (CONTENTS[content].mb / MEDIA[medium].mb) * 100;
}

/** A size in MB written with the largest fitting unit (1 GB = 1000 MB, 1 TB = 1000 GB). */
export function sizeText(mb: number): string {
	const format = (value: number) => (Math.round(value * 10) / 10).toString().replace(".", ",");
	if (mb >= 1000000) return format(mb / 1000000) + " TB";
	if (mb >= 1000) return format(mb / 1000) + " GB";
	return format(mb) + " MB";
}

// ─── 4.3 · Bewegungen ───────────────────────────────────────────────────────

/** Path of a uniform motion: s = v · t (m/s, s, m). */
export function uniformPath(v: number, t: number): number {
	return v * t;
}

/** Speed of a uniformly accelerated motion from rest: v = a · t. */
export function acceleratedSpeed(a: number, t: number): number {
	return a * t;
}

/** Path of a uniformly accelerated motion from rest: s = ½ · a · t². */
export function acceleratedPath(a: number, t: number): number {
	return 0.5 * a * t * t;
}

/** km/h to m/s. */
export function toMs(kmh: number): number {
	return kmh / 3.6;
}

/** m/s to km/h. */
export function toKmh(ms: number): number {
	return ms * 3.6;
}

/** Measurement series of the lab: path s(t) in metres. */
export const EXPERIMENTS = [
	{ name: "Spielzeugauto auf der Fahrbahn", s: (t: number) => 0.4 * t, kind: "gleichförmig" },
	{ name: "Wagen auf der schiefen Ebene", s: (t: number) => 0.3 * t * t, kind: "gleichmäßig beschleunigt" },
	{ name: "Radfahrer auf dem Radweg", s: (t: number) => 5 * t, kind: "gleichförmig" },
] as const;

/** Mean speed between two times of an experiment: Δs : Δt. */
export function meanSpeed(experiment: number, t1: number, t2: number): number {
	const s = EXPERIMENTS[experiment].s;
	return (s(t2) - s(t1)) / (t2 - t1);
}

export const ROADS = [
	{ name: "trockener Asphalt", mu: 0.8 },
	{ name: "nasser Asphalt", mu: 0.5 },
	{ name: "Schnee", mu: 0.2 },
	{ name: "Glatteis", mu: 0.1 },
] as const;

/** Braking deceleration a_B = μ · 9,81 m/s². */
export function deceleration(road: number): number {
	return ROADS[road].mu * G;
}

/** Stopping distance in metres for a speed in km/h: reaction path plus braking path. */
export function stopping(kmh: number, road: number, reaction: number): { reaction: number; braking: number; total: number; time: number } {
	const v = toMs(kmh);
	const a = deceleration(road);
	const reactionPath = v * reaction;
	const braking = (v * v) / (2 * a);
	return { reaction: reactionPath, braking, total: reactionPath + braking, time: v / a };
}
