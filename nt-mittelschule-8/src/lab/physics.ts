import type { LabValues } from "../model/types";

/**
 * Physics shared by the readouts, the goals and the drawings of the labs,
 * so a picture can never disagree with its numbers. All models are
 * simplified for Grade 8 and say so in the lessons.
 */

// ─── Etappe 1 · Naturwissenschaftliches Arbeiten ───────────────────────────

export const BALLS = [
	{ name: "Flummi", stone: 0.8, carpet: 0.6 },
	{ name: "Tennisball", stone: 0.55, carpet: 0.4 },
	{ name: "Knetkugel", stone: 0.02, carpet: 0.01 },
] as const;

export const FLOORS = ["Steinboden", "Teppich"] as const;

/** Bounce height in cm of a ball dropped from h cm (model without scatter). */
export function bounceHeight(ball: number, floor: number, h: number): number {
	const b = BALLS[ball];
	return Math.round((floor === 0 ? b.stone : b.carpet) * h);
}

/** Which of ball, floor and height differ between test A and test B. */
export function differences(v: LabValues): string[] {
	const changed: string[] = [];
	if (v.ballA !== v.ballB) changed.push("Ball");
	if (v.floorA !== v.floorB) changed.push("Boden");
	if (v.hA !== v.hB) changed.push("Fallhöhe");
	return changed;
}

export interface Statement {
	text: string;
	/** 1 sachlich (prüfbar), 2 wertend (Meinung). */
	kind: 1 | 2;
	topic: "technik" | "risiko" | "meinung";
	reason: string;
}

export const STATEMENTS: Statement[] = [
	{
		text: "Ein Elektromotor wandelt elektrische Energie in Bewegungsenergie um.",
		kind: 1,
		topic: "technik",
		reason: "Das lässt sich messen und prüfen.",
	},
	{
		text: "E-Roller sind die coolsten Fahrzeuge der Stadt.",
		kind: 2,
		topic: "meinung",
		reason: "„Cool“ ist eine persönliche Bewertung.",
	},
	{
		text: "Bei einem Kurzschluss kann ein dünner Draht so heiß werden, dass er glüht.",
		kind: 1,
		topic: "risiko",
		reason: "Das ist eine überprüfbare Beobachtung. Daraus folgt eine Sicherheitsregel.",
	},
	{
		text: "Experimente mit Magneten sind langweilig.",
		kind: 2,
		topic: "meinung",
		reason: "Ob etwas langweilig ist, empfindet jede Person anders.",
	},
	{
		text: "Starke Magnete können Herzschrittmacher stören.",
		kind: 1,
		topic: "risiko",
		reason: "Das ist eine technische Tatsache. Hersteller nennen dafür Abstände.",
	},
	{
		text: "Ein Generator ist die beste Erfindung aller Zeiten.",
		kind: 2,
		topic: "meinung",
		reason: "„Die beste“ ist eine Wertung, kein Messergebnis.",
	},
];

// ─── Etappe 2 · Magnetismus, Elektromagnetismus ─────────────────────────────

export const MAGNET_MATERIALS = [
	{ name: "Eisennagel", magnetic: true, metal: true },
	{ name: "Nickelmünze", magnetic: true, metal: true },
	{ name: "Kupferdraht", magnetic: false, metal: true },
	{ name: "Aluminiumfolie", magnetic: false, metal: true },
	{ name: "Holzstück", magnetic: false, metal: false },
	{ name: "zweiter Magnet", magnetic: true, metal: true },
] as const;

/** Relative force of a magnet at distance d cm (model: falls with 1/d²). */
export function magnetForce(d: number): number {
	return 16 / (d * d);
}

/**
 * The effect of the bar magnet on the chosen object: +1 attraction,
 * −1 repulsion, 0 none. For the second magnet, `like` 1 means equal poles face
 * each other.
 */
export function magnetEffect(material: number, like: number): -1 | 0 | 1 {
	const m = MAGNET_MATERIALS[material];
	if (!m.magnetic) return 0;
	if (material === 5 && like === 1) return -1;
	return 1;
}

/**
 * Direction (degrees, 0 = to the right, 90 = up in the drawing) of the
 * field of a bar magnet lying horizontally with its north pole on the right,
 * at the compass position `pos` degrees around it (dipole model).
 */
export function barFieldAngle(pos: number): number {
	const a = (pos * Math.PI) / 180;
	const rx = Math.cos(a);
	const ry = Math.sin(a);
	// B ∝ 3 (m·r̂) r̂ − m with m = (1, 0)
	const dot = rx;
	const bx = 3 * dot * rx - 1;
	const by = 3 * dot * ry;
	return ((Math.atan2(by, bx) * 180) / Math.PI + 360) % 360;
}

/** Compass deflection in degrees near a straight wire: Earth field 1, wire field 0,4 per ampere. */
export function wireDeflection(current: number): number {
	return (Math.atan(0.4 * current) * 180) / Math.PI;
}

/** Field strength of a coil in the model: N · I / 100, the iron core multiplies by 8. */
export function coilStrength(turns: number, current: number, core: number): number {
	return (turns * current * (core ? 8 : 1)) / 100;
}

/** Paper clips the electromagnet holds in the model (at most 40 fit on it). */
export function clipsHeld(strength: number): number {
	return Math.min(40, Math.floor(strength + 1e-9));
}

/** Steps of the electric bell with an interrupter (Wagner'scher Hammer). */
export const BELL_STEPS = [
	"Strom fließt: Der Elektromagnet wird magnetisch.",
	"Der Anker wird angezogen, der Hammer schlägt an die Glocke.",
	"Dabei öffnet sich der Kontakt: Der Strom ist unterbrochen.",
	"Die Feder zieht den Anker zurück, der Kontakt schließt sich wieder.",
] as const;

/** Whether the lamp in the load circuit of a relay is on; contact 0 is a Schließer, 1 an Öffner. */
export function relayLoadOn(control: number, contact: number): boolean {
	const energized = control === 1;
	return contact === 0 ? energized : !energized;
}

export type Vec = [number, number, number];

export function cross(a: Vec, b: Vec): Vec {
	return [
		a[1] * b[2] - a[2] * b[1],
		a[2] * b[0] - a[0] * b[2],
		a[0] * b[1] - a[1] * b[0],
	];
}

/** Directions in the drawing: x to the right, y up, z out of the drawing plane. */
export const DIRECTIONS: Array<{ name: string; v: Vec }> = [
	{ name: "nach rechts", v: [1, 0, 0] },
	{ name: "nach links", v: [-1, 0, 0] },
	{ name: "nach oben", v: [0, 1, 0] },
	{ name: "nach unten", v: [0, -1, 0] },
	{ name: "aus der Zeichenebene heraus", v: [0, 0, 1] },
	{ name: "in die Zeichenebene hinein", v: [0, 0, -1] },
];

/** The name of a direction vector, or "keine Kraft" for the zero vector. */
export function directionName(v: Vec): string {
	const hit = DIRECTIONS.find(
		(d) => d.v[0] === v[0] && d.v[1] === v[1] && d.v[2] === v[2],
	);
	return hit ? hit.name : "keine Kraft";
}

/**
 * Lorentz force on a current in a magnetic field, F ∝ I × B (technical
 * current direction, right-hand rule: thumb I, index finger B, middle finger F).
 */
export function lorentzDirection(current: number, field: number): string {
	return directionName(cross(DIRECTIONS[current].v, DIRECTIONS[field].v));
}

/**
 * Leiterschaukel: the bar runs into the drawing plane (current 1) or out of it
 * (current 2) between the poles of a horseshoe magnet; field points down when
 * the north pole is on top (magnet 0). Returns −1 left, +1 right, 0 at rest.
 */
export function swingSide(current: number, magnet: number): -1 | 0 | 1 {
	if (current === 0) return 0;
	const i: Vec = current === 1 ? [0, 0, -1] : [0, 0, 1];
	const b: Vec = magnet === 0 ? [0, -1, 0] : [0, 1, 0];
	return cross(i, b)[0] > 0 ? 1 : -1;
}

/** Swing angle in degrees for a current of i ampere (model). */
export function swingAngle(i: number): number {
	return 4 * i;
}

/**
 * Torque on the rotor of a DC motor at rotor angle θ (0° = coil plane across
 * the field: dead point). With a commutator the current turns every half
 * turn, so the torque never brakes.
 */
export function motorTorque(angle: number, commutator: number): number {
	const s = Math.sin((angle * Math.PI) / 180);
	const t = commutator ? Math.abs(s) : s;
	return Math.abs(t) < 1e-9 ? 0 : t;
}

export const MOTOR_DEVICES = [
	{
		name: "Gerät wählen",
		chain: "Wähle ein Gerät aus der Liste.",
		plus: "",
		minus: "",
	},
	{
		name: "Föhn",
		chain: "elektrische Energie → Bewegungsenergie (Gebläse) und Wärme (Heizdraht)",
		plus: "Motor und Heizdraht arbeiten zusammen: warme, bewegte Luft.",
		minus: "Der Heizdraht braucht viel Energie; kurz und nicht zu heiß föhnen.",
	},
	{
		name: "Ventilator",
		chain: "elektrische Energie → Bewegungsenergie der Luft",
		plus: "Bewegte Luft kühlt die Haut, bei wenig Energiebedarf.",
		minus: "Er kühlt den Raum nicht ab, er bewegt nur die Luft.",
	},
	{
		name: "Akkuschrauber",
		chain: "chemische Energie (Akku) → elektrische Energie → Bewegungsenergie",
		plus: "Mobil durch den Akku, kein Kabel nötig.",
		minus: "Akkus brauchen Rohstoffe und müssen richtig entsorgt werden.",
	},
	{
		name: "E-Bike",
		chain: "chemische Energie (Akku) → elektrische Energie → Bewegungsenergie",
		plus: "Leise und ohne Abgase beim Fahren, hilft am Berg.",
		minus: "Der Akku muss geladen werden; der Strom kommt aus Kraftwerken.",
	},
	{
		name: "Kühlschrank",
		chain: "elektrische Energie → Bewegungsenergie (Kompressor) → Wärme wird nach außen gepumpt",
		plus: "Der Motor springt nur an, wenn es innen zu warm wird.",
		minus: "Er läuft Tag und Nacht; ein sparsames Gerät lohnt sich.",
	},
] as const;

// ─── Etappe 3 · Elektromagnetische Induktion ────────────────────────────────

/**
 * Induction voltage in mV when a bar magnet moves in a coil: proportional to
 * the number of turns, the speed (1 to 5) and the field strength (1 weak,
 * 2 strong); the sign shows the direction of the needle.
 */
export function inductionVoltage(
	motion: number,
	speed: number,
	turns: number,
	strength: number,
): number {
	if (motion === 0) return 0;
	const u = (turns * speed * strength) / 100;
	return motion === 1 ? u : -u;
}

/** Voltage at time t (s) for DC (type 0) or AC (type 1) of amplitude û and frequency f. */
export function voltageAt(type: number, amplitude: number, f: number, t: number): number {
	return type === 0 ? amplitude : amplitude * Math.sin(2 * Math.PI * f * t);
}

/** Peak voltage of the model generator: 0,3 V per rotation per second, doubled by the strong magnet. */
export function generatorPeak(rotations: number, strong: number): number {
	return 0.3 * rotations * (strong ? 2 : 1);
}

/** Secondary voltage of an ideal transformer; a DC primary gives no lasting voltage. */
export function transformerVoltage(u1: number, n1: number, n2: number, ac: boolean): number {
	return ac ? (u1 * n2) / n1 : 0;
}

/** Secondary current of an ideal transformer without losses: I₁ : I₂ = N₂ : N₁. */
export function transformerCurrent(i1: number, n1: number, n2: number): number {
	return (i1 * n1) / n2;
}

export const PRIMARY_SOURCES = [
	{ label: "12 V Wechselspannung", u: 12, ac: true },
	{ label: "230 V Wechselspannung (Steckdose)", u: 230, ac: true },
	{ label: "12 V Gleichspannung (Akku)", u: 12, ac: false },
] as const;

// ─── Etappe 4 · Energie und elektrische Leistung ────────────────────────────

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

export const PROCESSES: Array<{ name: string; chain: EnergyForm[]; note: string }> = [
	{ name: "Vorgang wählen", chain: [], note: "Wähle einen Vorgang aus der Liste." },
	{
		name: "Hüpfball fällt und springt",
		chain: ["pot", "kin", "spring", "kin", "pot"],
		note: "Beim Aufprall wird der Ball zusammengedrückt und speichert Spannenergie.",
	},
	{
		name: "Radfahren",
		chain: ["chem", "kin"],
		note: "Die Nahrung liefert chemische Energie für die Muskeln. Ein Teil wird Wärme.",
	},
	{
		name: "Taschenlampe mit Batterie",
		chain: ["chem", "el", "rad"],
		note: "Die LED gibt Licht ab und erwärmt sich ein wenig.",
	},
	{
		name: "Solarzelle lädt ein Handy",
		chain: ["rad", "el", "chem"],
		note: "Der Akku speichert die Energie als chemische Energie.",
	},
	{
		name: "Wasserkraftwerk",
		chain: ["pot", "kin", "el"],
		note: "Das Wasser im Stausee hat Lageenergie.",
	},
	{
		name: "Sonne strahlt",
		chain: ["nuc", "rad"],
		note: "Im Inneren der Sonne verschmelzen Atomkerne; dabei wird Kernenergie frei.",
	},
];

export const BALL_RETURNS = [
	{ name: "Flummi", r: 0.8 },
	{ name: "Tennisball", r: 0.55 },
] as const;

/** Share of the start energy (0 to 1) still stored as Lageenergie after k bounces. */
export function energyLeft(r: number, k: number): number {
	return r ** k;
}

/** The four strokes of the engine at crank angle θ (0° to 720°). */
export function strokeAt(angle: number): 0 | 1 | 2 | 3 {
	const a = Math.min(719.999, Math.max(0, angle));
	return Math.floor(a / 180) as 0 | 1 | 2 | 3;
}

export const STROKES = [
	{
		name: "1. Takt: Ansaugen",
		inlet: true,
		outlet: false,
		piston: "nach unten",
		energy: "Kraftstoff-Luft-Gemisch strömt ein (chemische Energie).",
	},
	{
		name: "2. Takt: Verdichten",
		inlet: false,
		outlet: false,
		piston: "nach oben",
		energy: "Das Gemisch wird zusammengedrückt und erwärmt sich.",
	},
	{
		name: "3. Takt: Arbeiten",
		inlet: false,
		outlet: false,
		piston: "nach unten",
		energy: "Die Zündkerze zündet: chemische Energie → Wärme → Bewegungsenergie.",
	},
	{
		name: "4. Takt: Ausstoßen",
		inlet: false,
		outlet: true,
		piston: "nach oben",
		energy: "Die heißen Abgase werden hinausgeschoben und nehmen Wärme mit.",
	},
] as const;

/** Piston position from 0 (top dead centre) to 1 (bottom dead centre). */
export function pistonPosition(angle: number): number {
	return (1 - Math.cos((angle * Math.PI) / 180)) / 2;
}

export const VOLTAGES = [5, 12, 230] as const;

export const METER_DEVICES = [
	{ name: "kein Gerät", watt: 0 },
	{ name: "LED-Fernseher", watt: 80 },
	{ name: "Spielkonsole", watt: 150 },
	{ name: "Kühlschrank (Mittelwert über den Tag)", watt: 25 },
	{ name: "Wasserkocher", watt: 2000 },
] as const;

/** What an energy meter shows after t hours, in kWh. */
export function meterReading(watt: number, hours: number): number {
	return (watt * hours) / 1000;
}

/** Example price per kWh used in the lessons; the real price is on the electricity bill. */
export const PRICE_CT = 35;

export const TIME_DEVICES = [
	{ name: "LED-Lampe", watt: 10 },
	{ name: "Laptop", watt: 60 },
	{ name: "Mikrowelle", watt: 1000 },
	{ name: "Föhn", watt: 2000 },
] as const;

export const LAMPS = [
	{ name: "Glühlampe", watt: 60 },
	{ name: "Halogenlampe", watt: 42 },
	{ name: "LED-Lampe", watt: 8 },
] as const;

/** Stand-by in the model: 10 W for 20 hours a day. */
export const STANDBY_KWH_YEAR = (10 * 20 * 365) / 1000;

/** Energy per year in kWh for a lamp of `watt` burning `hours` a day. */
export function lampKwhYear(watt: number, hours: number): number {
	return (watt * hours * 365) / 1000;
}

// ─── Etappe 5 · Energieversorgung durch Kraftwerke ──────────────────────────

export const PLANTS = [
	{
		name: "Wärmekraftwerk (Kohle oder Gas)",
		stations: [
			["Kessel", "Der Brennstoff verbrennt: chemische Energie → Wärmeenergie. Wasser wird zu heißem Dampf."],
			["Turbine", "Der Dampf dreht die Turbine: Wärmeenergie → Bewegungsenergie."],
			["Generator", "Die Turbine dreht den Generator: Bewegungsenergie → elektrische Energie."],
			["Kühlturm", "Der Dampf wird wieder zu Wasser. Ein großer Teil der Energie geht als Abwärme an die Umgebung."],
		],
	},
	{
		name: "Speicherwasserkraftwerk",
		stations: [
			["Stausee", "Das hochgelegene Wasser hat Lageenergie."],
			["Druckrohr", "Das Wasser strömt nach unten: Lageenergie → Bewegungsenergie."],
			["Turbine", "Das schnelle Wasser dreht die Turbine."],
			["Generator", "Die Turbine dreht den Generator: Bewegungsenergie → elektrische Energie."],
		],
	},
	{
		name: "Windkraftanlage",
		stations: [
			["Wind", "Bewegte Luft hat Bewegungsenergie."],
			["Rotor", "Der Wind dreht die Rotorblätter."],
			["Generator", "In der Gondel dreht der Rotor den Generator: Bewegungsenergie → elektrische Energie."],
			["Transformator", "Er erhöht die Spannung für das Stromnetz."],
		],
	},
] as const;

/** Typical efficiencies (rounded textbook values, the exact value depends on the plant). */
export const EFFICIENCIES = [
	{ name: "Kohlekraftwerk", eta: 0.4 },
	{ name: "Gas-und-Dampf-Kraftwerk", eta: 0.6 },
	{ name: "Wasserkraftwerk", eta: 0.9 },
] as const;

export const PLANT_PROFILES = [
	{
		name: "Kohlekraftwerk",
		eta: "etwa 40 %",
		fuel: "Brennstoff muss gekauft werden",
		co2: "hoher CO₂-Ausstoß im Betrieb",
		control: "steuerbar, aber langsam",
		fuelCost: true,
		emits: true,
		weather: false,
	},
	{
		name: "Gas-und-Dampf-Kraftwerk",
		eta: "etwa 60 %",
		fuel: "Erdgas muss gekauft werden",
		co2: "CO₂-Ausstoß im Betrieb, weniger als bei Kohle",
		control: "schnell steuerbar",
		fuelCost: true,
		emits: true,
		weather: false,
	},
	{
		name: "Speicherwasserkraftwerk",
		eta: "etwa 90 %",
		fuel: "kein Brennstoff, aber teurer Bau und Eingriff in die Landschaft",
		co2: "kein CO₂-Ausstoß im Betrieb",
		control: "schnell steuerbar, solange Wasser im Stausee ist",
		fuelCost: false,
		emits: false,
		weather: false,
	},
	{
		name: "Windkraftanlage",
		eta: "bis etwa 50 % der Windenergie",
		fuel: "kein Brennstoff, Kosten vor allem für Bau und Wartung",
		co2: "kein CO₂-Ausstoß im Betrieb",
		control: "wetterabhängig: Strom nur bei Wind",
		fuelCost: false,
		emits: false,
		weather: true,
	},
] as const;

/** Transmission in the model: 10 MW over a line with 20 Ω. */
export const LINE_POWER_W = 10_000_000;
export const LINE_RESISTANCE = 20;
export const LINE_VOLTAGES_KV = [20, 110, 220, 380] as const;

export function lineCurrent(kV: number): number {
	return LINE_POWER_W / (kV * 1000);
}

/** Heat lost in the line, as a share of the transmitted power (0 to 1). */
export function lineLossShare(kV: number): number {
	const i = lineCurrent(kV);
	return (i * i * LINE_RESISTANCE) / LINE_POWER_W;
}

// ─── Etappe 6 · Schall und Gehör ────────────────────────────────────────────

export const SOUND_SOURCES = ["Stimmgabel", "Gitarrensaite", "Lautsprecher", "Trommel"] as const;

export const MEDIA = [
	{ name: "Luft", speed: 343 },
	{ name: "Wasser", speed: 1480 },
	{ name: "luftleerer Raum (Vakuum)", speed: 0 },
] as const;

export const EAR_STATIONS = [
	{ name: "Schallquelle", part: "außen", job: "Ein schwingender Körper erzeugt Schallwellen in der Luft." },
	{ name: "Ohrmuschel", part: "äußeres Ohr", job: "Sie fängt den Schall auf und leitet ihn in den Gehörgang." },
	{ name: "Gehörgang", part: "äußeres Ohr", job: "Er führt den Schall zum Trommelfell." },
	{ name: "Trommelfell", part: "Grenze zum Mittelohr", job: "Es wird von den Schallwellen in Schwingung versetzt." },
	{ name: "Hammer", part: "Mittelohr", job: "Er nimmt die Schwingung des Trommelfells auf." },
	{ name: "Amboss", part: "Mittelohr", job: "Er gibt die Schwingung vom Hammer weiter." },
	{ name: "Steigbügel", part: "Mittelohr", job: "Er überträgt die Schwingung verstärkt auf das Innenohr." },
	{ name: "Schnecke", part: "Innenohr", job: "Hörsinneszellen wandeln die Schwingungen in Nervensignale um." },
	{ name: "Hörnerv und Gehirn", part: "Nervensystem", job: "Das Gehirn verarbeitet die Signale: Wir hören ein Geräusch." },
] as const;

export const STRING_TENSIONS = [
	{ label: "locker", t: 1 },
	{ label: "mittel", t: 2 },
	{ label: "straff", t: 4 },
] as const;

/** Frequency in Hz of the model string: 440 Hz at 60 cm and medium tension. */
export function stringFrequency(lengthCm: number, tension: number): number {
	return 440 * (60 / lengthCm) * Math.sqrt(tension / 2);
}

export function pitchWord(f: number): string {
	if (f < 300) return "tiefer Ton";
	if (f < 600) return "mittlerer Ton";
	return "hoher Ton";
}

export function loudnessWord(amplitude: number): string {
	if (amplitude <= 3) return "leise";
	if (amplitude <= 7) return "mittellaut";
	return "laut";
}

export const NOISE_SOURCES = [
	{ name: "Flüstern", db: 30 },
	{ name: "Gespräch", db: 60 },
	{ name: "Straßenverkehr", db: 80 },
	{ name: "Rasenmäher", db: 90 },
	{ name: "Kopfhörer sehr laut", db: 100 },
	{ name: "Diskothek", db: 105 },
] as const;

export const NOISE_MEASURES = [
	{ name: "keine Maßnahme", where: "", minus: 0 },
	{ name: "leiser stellen", where: "an der Quelle", minus: 20 },
	{ name: "Schallschutzwand", where: "auf dem Ausbreitungsweg", minus: 15 },
	{ name: "Gehörschutzstöpsel", where: "am Ohr", minus: 25 },
	{ name: "Kapselgehörschutz", where: "am Ohr", minus: 30 },
] as const;

/** Level at the ear in dB (model: the measure lowers the level by a fixed amount). */
export function levelAtEar(source: number, measure: number): number {
	return NOISE_SOURCES[source].db - NOISE_MEASURES[measure].minus;
}

export function hearingRisk(db: number): string {
	if (db >= 120) return "Schmerzgrenze: sofortige Gefahr für das Gehör";
	if (db >= 85) return "auf Dauer schädlich für das Gehör";
	return "auf Dauer unbedenklich";
}

/** A drawing direction (degrees, 0 = right, counter-clockwise) in words. */
export function directionWord(angle: number): string {
	const words = ["nach rechts", "nach rechts oben", "nach oben", "nach links oben", "nach links", "nach links unten", "nach unten", "nach rechts unten"];
	const a = ((angle % 360) + 360) % 360;
	return words[Math.round(a / 45) % 8];
}

/**
 * Needle direction of a compass at angle φ around a wire seen from above:
 * Earth's field points up (north), the wire's field circles the wire,
 * clockwise for a current into the drawing (current 1), counter-clockwise
 * out of it (current 2).
 */
export function needleNearWire(current: number, amps: number, phi: number): number {
	const p = (phi * Math.PI) / 180;
	const k = current === 0 ? 0 : 0.4 * amps * (current === 1 ? 1 : -1);
	const bx = k * Math.sin(p);
	const by = 1 - k * Math.cos(p);
	return ((Math.atan2(by, bx) * 180) / Math.PI + 360) % 360;
}
