import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import {
	BALL_RETURNS,
	ENERGY_FORMS,
	LAMPS,
	METER_DEVICES,
	PRICE_CT,
	PROCESSES,
	STANDBY_KWH_YEAR,
	STROKES,
	TIME_DEVICES,
	energyLeft,
	lampKwhYear,
	meterReading,
	strokeAt,
} from "../lab/physics";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const formsLab: LabDefinition = {
	kind: "energy-forms",
	title: "Energieformen in Vorgängen",
	intro: "Wähle einen Vorgang. Die Kette zeigt, in welchen Formen die Energie nacheinander vorliegt.",
	params: [select("process", "Vorgang", PROCESSES.map((p) => p.name))],
	readouts: [
		{ key: "start", label: "Am Anfang", compute: (v) => (v.process ? ENERGY_FORMS[PROCESSES[v.process].chain[0]] : "–") },
		{ key: "end", label: "Am Ende genutzt", emphasis: true, compute: (v) => (v.process ? ENERGY_FORMS[PROCESSES[v.process].chain.at(-1)!] : "–") },
		{ key: "note", label: "Hinweis", compute: (v) => PROCESSES[v.process].note },
	],
	goals: [
		goal("water", "Finde einen Vorgang, der mit Lageenergie beginnt und elektrische Energie liefert.", (v) => v.process === 5),
		goal("light", "Finde einen Vorgang, an dessen Ende Strahlungsenergie steht.", (v) => v.process > 0 && PROCESSES[v.process].chain.at(-1) === "rad"),
		goal("food", "Finde einen Vorgang, bei dem chemische Energie aus der Nahrung zu Bewegungsenergie wird.", (v) => v.process === 2),
	],
};

const chainLab: LabDefinition = {
	kind: "energy-chain",
	title: "Der springende Ball verliert Höhe",
	intro: "Ein Ball fällt aus einer Höhe und springt immer wieder hoch. Verfolge, wie viel der Lageenergie nach jedem Sprung noch da ist und wie viel entwertet wurde.",
	params: [select("ball", "Ball", BALL_RETURNS.map((b) => b.name)), slider("h", "Fallhöhe", 50, 200, 100, "cm", 50), slider("k", "Anzahl der Sprünge", 0, 8, 0, "")],
	readouts: [
		{ key: "height", label: "Sprunghöhe nach diesen Sprüngen", unit: "cm", digits: 1, compute: (v) => v.h * energyLeft(BALL_RETURNS[v.ball].r, v.k) },
		{ key: "left", label: "noch als Lageenergie", unit: "%", digits: 1, emphasis: true, compute: (v) => 100 * energyLeft(BALL_RETURNS[v.ball].r, v.k) },
		{ key: "lost", label: "entwertet (Wärme, Schall)", unit: "%", digits: 1, compute: (v) => 100 - 100 * energyLeft(BALL_RETURNS[v.ball].r, v.k) },
	],
	goals: [
		goal("fifth", "Zeige: Beim Tennisball ist nach drei Sprüngen weniger als ein Fünftel der Energie übrig.", (v) => v.ball === 1 && v.k === 3),
		goal("meter", "Lass den Flummi aus 2 m fallen und finde den ersten Sprung, nach dem er unter 1 m bleibt.", (v) => v.ball === 0 && v.h === 200 && v.k === 4),
		goal("rest", "Finde heraus, nach wie vielen Sprüngen beim Tennisball weniger als 5 % übrig sind.", (v) => v.ball === 1 && energyLeft(0.55, v.k) < 0.05),
	],
};

const engineLab: LabDefinition = {
	kind: "four-stroke",
	title: "Viertaktmotor im Modell",
	intro: "Drehe die Kurbelwelle. Für alle vier Takte braucht sie zwei Umdrehungen (720°).",
	params: [slider("angle", "Kurbelwinkel", 0, 720, 0, "°", 30)],
	readouts: [
		{ key: "stroke", label: "Takt", emphasis: true, compute: (v) => STROKES[strokeAt(v.angle)].name },
		{ key: "valves", label: "Ventile", compute: (v) => "Einlass " + (STROKES[strokeAt(v.angle)].inlet ? "offen" : "zu") + ", Auslass " + (STROKES[strokeAt(v.angle)].outlet ? "offen" : "zu") },
		{ key: "piston", label: "Kolben bewegt sich", compute: (v) => STROKES[strokeAt(v.angle)].piston },
		{ key: "energy", label: "Energie", compute: (v) => STROKES[strokeAt(v.angle)].energy },
	],
	goals: [
		goal("work", "Zeige den Takt, in dem chemische Energie zu Bewegungsenergie wird.", (v) => strokeAt(v.angle) === 2),
		goal("compress", "Zeige den Takt, in dem beide Ventile zu sind und der Kolben nach oben geht.", (v) => strokeAt(v.angle) === 1),
		goal("exhaust", "Zeige den Takt, in dem das Auslassventil offen ist.", (v) => strokeAt(v.angle) === 3),
	],
};

const powerLab: LabDefinition = {
	kind: "power",
	title: "Spannung, Stromstärke und Leistung",
	intro: "Wähle die Spannung und stelle die Stromstärke ein. Das Gerät nimmt die Leistung P = U · I auf.",
	params: [
		{ type: "choice", key: "u", label: "Spannung U", value: 230, options: [5, 12, 230].map((u) => ({ value: u, label: u + " V" })) },
		{ ...slider("i", "Stromstärke I", 0.5, 10, 1, "A", 0.5), digits: 1 },
	],
	readouts: [
		{ key: "p", label: "Leistung P", unit: "W", digits: 1, emphasis: true, compute: (v) => v.u * v.i },
		{ key: "kw", label: "in Kilowatt", unit: "kW", digits: 3, compute: (v) => (v.u * v.i) / 1000 },
		{ key: "like", label: "So viel braucht etwa", compute: (v) => deviceLike(v.u * v.i) },
	],
	goals: [
		goal("kettle", "Stelle an 230 V die Leistung eines Wasserkochers ein: mindestens 2 kW.", (v) => v.u === 230 && v.u * v.i >= 2000),
		goal("charger", "Stelle die Leistung eines Handy-Ladegeräts ein: 5 V und 10 W.", (v) => v.u === 5 && v.u * v.i === 10),
		goal("twelve", "Erreiche 60 W mit nur 12 V. Wie groß muss die Stromstärke sein?", (v) => v.u === 12 && v.u * v.i === 60),
	],
};

function deviceLike(p: number): string {
	if (p <= 15) return "ein Handy-Ladegerät oder eine LED-Lampe";
	if (p <= 100) return "ein Laptop";
	if (p <= 500) return "ein Fernseher oder eine Spielkonsole";
	if (p <= 1500) return "eine Mikrowelle";
	return "ein Wasserkocher oder ein Föhn";
}

const meterLab: LabDefinition = {
	kind: "energy-meter",
	title: "Mit dem Energiemessgerät messen",
	intro: "Stecke ein Gerät in das Energiemessgerät und lass es laufen. Die Anzeige zeigt die Energie in Kilowattstunden. Das Modell rechnet mit einem angenommenen Preis von 35 ct pro kWh.",
	params: [select("device", "Gerät", METER_DEVICES.map((d) => d.name)), slider("hours", "Laufzeit", 1, 24, 2, "h")],
	readouts: [
		{ key: "kwh", label: "Anzeige", unit: "kWh", digits: 2, emphasis: true, compute: (v) => meterReading(METER_DEVICES[v.device].watt, v.hours) },
		{ key: "cost", label: "Kosten bei 35 ct pro kWh", unit: "ct", digits: 1, compute: (v) => meterReading(METER_DEVICES[v.device].watt, v.hours) * PRICE_CT },
	],
	goals: [
		goal("fridge", "Miss den Kühlschrank einen ganzen Tag lang.", (v) => v.device === 3 && v.hours === 24),
		goal("most", "Finde das Gerät, das in einer Stunde am meisten Energie braucht.", (v) => v.device === 4 && v.hours === 1),
		goal("console", "Miss die Spielkonsole 4 Stunden lang und lies die Kosten ab.", (v) => v.device === 2 && v.hours === 4),
	],
};

const DURATIONS = [6, 10, 30, 60, 120, 300, 600];

const timeLab: LabDefinition = {
	kind: "energy-time",
	title: "Energie = Leistung · Zeit",
	intro: "Wähle ein Gerät und eine Laufzeit. Die Energie wird in Wattstunden, Kilowattstunden und Joule angezeigt.",
	params: [
		select("device", "Gerät", TIME_DEVICES.map((d) => d.name + " (" + d.watt + " W)")),
		{ type: "choice", key: "min", label: "Laufzeit", value: 60, options: DURATIONS.map((m) => ({ value: m, label: m + " min" })) },
	],
	readouts: [
		{ key: "wh", label: "Energie", unit: "Wh", digits: 1, compute: (v) => (TIME_DEVICES[v.device].watt * v.min) / 60 },
		{ key: "kwh", label: "Energie", unit: "kWh", digits: 3, emphasis: true, compute: (v) => (TIME_DEVICES[v.device].watt * v.min) / 60000 },
		{ key: "j", label: "Energie", unit: "J", digits: 0, compute: (v) => TIME_DEVICES[v.device].watt * v.min * 60 },
	],
	goals: [
		goal("kwh", "Verbrauche mit dem Föhn genau 1 kWh.", (v) => v.device === 3 && v.min === 30),
		goal("laptop", "Lass den Laptop 5 Stunden laufen: 0,3 kWh.", (v) => v.device === 1 && v.min === 300),
		goal("joule", "Stelle 360 000 J mit der Mikrowelle ein.", (v) => v.device === 2 && v.min * 60 * 1000 === 360000),
	],
};

const savingLab: LabDefinition = {
	kind: "saving",
	title: "Energie sparen im Kinderzimmer",
	intro: "Drei Lampen leuchten gleich hell. Dazu kommen Geräte im Stand-by (im Modell 10 W, 20 Stunden am Tag). Das Modell rechnet mit 35 ct pro kWh.",
	params: [select("lamp", "Lampe", LAMPS.map((l) => l.name + " (" + l.watt + " W)")), slider("hours", "Lampe brennt pro Tag", 1, 8, 3, "h"), { ...select("standby", "Stand-by", ["Geräte ganz aus (Steckerleiste)", "Geräte im Stand-by"]), value: 1 }],
	readouts: [
		{ key: "lamp", label: "Lampe pro Jahr", unit: "kWh", digits: 1, compute: (v) => lampKwhYear(LAMPS[v.lamp].watt, v.hours) },
		{ key: "standby", label: "Stand-by pro Jahr", unit: "kWh", digits: 1, compute: (v) => (v.standby ? STANDBY_KWH_YEAR : 0) },
		{ key: "sum", label: "zusammen pro Jahr", unit: "kWh", digits: 1, emphasis: true, compute: (v) => lampKwhYear(LAMPS[v.lamp].watt, v.hours) + (v.standby ? STANDBY_KWH_YEAR : 0) },
		{ key: "euro", label: "Kosten pro Jahr", unit: "€", digits: 2, compute: (v) => ((lampKwhYear(LAMPS[v.lamp].watt, v.hours) + (v.standby ? STANDBY_KWH_YEAR : 0)) * PRICE_CT) / 100 },
	],
	goals: [
		goal("led", "Wähle die Lampe, die bei gleicher Helligkeit am wenigsten Energie braucht.", (v) => v.lamp === 2),
		goal("off", "Schalte die Geräte über die Steckerleiste ganz aus.", (v) => v.standby === 0),
		goal("twenty", "Bring den Jahresbedarf von Lampe und Stand-by unter 20 kWh.", (v) => lampKwhYear(LAMPS[v.lamp].watt, v.hours) + (v.standby ? STANDBY_KWH_YEAR : 0) < 20),
	],
};

export const STAGE_ENERGIE = makeStage(
	{
		id: "energie",
		stageNumber: 4,
		title: "Energie und elektrische Leistung",
		subtitle: "Energieformen, Viertaktmotor, Leistung und Energiekosten",
		icon: "⚡",
		accent: "#946200",
		badgeTitle: "Energiedetektiv",
		lehrplanLabel: "NT8 · 2.3 Energie und elektrische Leistung",
	},
	[
		{
			id: "energieformen",
			title: "Energie hat viele Formen",
			subtitle: "Beschreibe den Energiebegriff, Energieformen und die Einheiten Joule und Kilowattstunde.",
			section: "2.3",
			why: "Nahrung, Benzin, Strom und Sonnenlicht haben eines gemeinsam: Sie liefern Energie. Wer die Energieformen kennt, versteht Rechnungen, Etiketten und Kraftwerke.",
			text: [
				"<strong>Energie</strong> braucht man, um etwas zu bewegen, zu erwärmen, zu beleuchten oder elektrische Geräte zu betreiben. Energie liegt in verschiedenen <strong>Formen</strong> vor: chemische Energie (Nahrung, Benzin, Akku), Wärmeenergie, Bewegungsenergie, Spannenergie (gespannte Feder), Lageenergie (Gegenstand in der Höhe), elektrische Energie, Strahlungsenergie (Licht, Sonne) und Kernenergie.",
				"Die Einheit der Energie ist <strong>1 Joule (J)</strong>, benannt nach dem Physiker James Prescott Joule. Ein Joule ist wenig: Um eine Tafel Schokolade (100 g) einen Meter hochzuheben, braucht man etwa 1 J. Deshalb nutzt man auch <strong>1 kJ = 1000 J</strong> und für elektrische Energie die <strong>Kilowattstunde</strong>: 1 kWh = 3600 kJ = 3 600 000 J.",
				"Im M-Zug gilt zusätzlich: 1 J = 1 Newtonmeter (Nm) = 1 Wattsekunde (Ws).",
			],
			example:
				"Ein Müsliriegel enthält etwa 400 kJ chemische Energie, das sind 400 000 J. Eine Kilowattstunde elektrische Energie entspricht 3600 kJ, also so viel wie in etwa neun solchen Riegeln steckt.",
			rule: "Energie tritt in verschiedenen Formen auf. Ihre Einheit ist 1 Joule (J); 1 kJ = 1000 J und 1 kWh = 3600 kJ.",
			formulas: [
				{ name: "Einheiten der Energie", html: "1 kJ = 1000 J · 1 kWh = 3600 kJ = 3 600 000 J", quantities: "Joule nach James Prescott Joule" },
				{ name: "M-Zug", html: "1 J = 1 Nm = 1 Ws", quantities: "Newtonmeter, Wattsekunde" },
			],
			quiz: { q: "Welche Energieform steckt in einem geladenen Akku?", right: "Chemische Energie", wrong: ["Lageenergie", "Spannenergie"], why: "Im Akku ist Energie in Stoffen gespeichert." },
			lab: formsLab,
			exercises: [
				{
					id: "einheiten",
					make: (rng, level) => {
						if (level === 1) {
							const kj = rng.pick([2, 5, 12, 40, 250, 400]);
							return numberTask(level, {
								prompt: `Wie viele Joule sind ${kj} kJ?`,
								given: [`${kj} kJ`],
								hint: "1 kJ = 1000 J",
								answer: kj * 1000,
								unit: "J",
								digits: 0,
								steps: ["Kilo bedeutet tausend.", `${kj} · 1000 J`, `<strong>${fmt(kj * 1000, 0)} J</strong>`],
								slips: [{ value: kj / 1000, hint: "Ein Kilojoule ist mehr als ein Joule: Multipliziere mit 1000." }],
							});
						}
						const kwh = rng.pick([0.5, 2, 3, 5, 10]);
						return numberTask(level, {
							prompt: `Ein E-Bike-Akku speichert etwa ${fmt(kwh, 1)} kWh. Wie viele Kilojoule sind das?`,
							given: [`${fmt(kwh, 1)} kWh`],
							hint: "",
							answer: kwh * 3600,
							unit: "kJ",
							digits: 0,
							steps: ["1 kWh = 3600 kJ", `${fmt(kwh, 1)} · 3600 kJ`, `<strong>${fmt(kwh * 3600, 0)} kJ</strong>`],
							slips: [{ value: kwh * 1000, hint: "1 kWh sind 3600 kJ, nicht 1000 kJ." }],
						});
					},
				},
				choicePool(
					"formen",
					"Chemisch, Wärme, Bewegung, Spann, Lage, elektrisch, Strahlung, Kern",
					[
						{ q: "Welche Energieform hat ein Stein auf einem Berg?", right: "Lageenergie", wrong: ["Strahlungsenergie", "Elektrische Energie"], why: "Er befindet sich in der Höhe und kann herunterfallen." },
						{ q: "Welche Energieform hat ein gespannter Bogen?", right: "Spannenergie", wrong: ["Wärmeenergie", "Kernenergie"], why: "Er ist verformt und kann den Pfeil beschleunigen." },
						{ q: "Welche Energieform liefert die Sonne zur Erde?", right: "Strahlungsenergie", wrong: ["Chemische Energie", "Spannenergie"], why: "Licht und Wärmestrahlung erreichen die Erde." },
					],
					[
						{ q: "Ein Radfahrer rollt einen Berg hinab. Welche Umwandlung passiert vor allem?", right: "Lageenergie → Bewegungsenergie", wrong: ["Bewegungsenergie → Lageenergie", "Strahlungsenergie → chemische Energie"], why: "Er verliert Höhe und wird schneller." },
						{ q: "In welcher Energieform speichern Pflanzen Sonnenlicht?", right: "Als chemische Energie in Stoffen wie Zucker", wrong: ["Als Lageenergie in den Blättern", "Als Spannenergie im Stängel"], why: "Bei der Fotosynthese entstehen energiereiche Stoffe." },
						{ q: "Welche Energieform wird in einem Kernkraftwerk zuerst umgewandelt?", right: "Kernenergie", wrong: ["Lageenergie", "Spannenergie"], why: "Bei der Kernspaltung wird Energie aus Atomkernen frei." },
					],
				),
				choicePool(
					"begriff",
					"Energie: Fähigkeit zu bewegen, zu erwärmen, zu beleuchten. Einheit Joule.",
					[
						{ q: "Was ist die Einheit der Energie?", right: "Joule (J)", wrong: ["Watt (W)", "Volt (V)"], why: "Watt ist die Einheit der Leistung, Volt die der Spannung." },
						{ q: "Wie viele Joule sind 1 kJ?", right: "1000 J", wrong: ["100 J", "3600 J"], why: "Kilo bedeutet tausend." },
						{ q: "Nach wem ist das Joule benannt?", right: "Nach James Prescott Joule", wrong: ["Nach James Watt", "Nach Heinrich Hertz"], why: "Joule erforschte Wärme und Energie." },
					],
					[
						{ q: "Warum gibt die Stromrechnung Kilowattstunden statt Joule an?", right: "Ein Haushalt braucht Millionen Joule; kWh sind handlichere Zahlen.", wrong: ["Weil Strom keine Energie ist.", "Weil Joule nur für Wärme gilt."], why: "1 kWh sind 3,6 Millionen Joule." },
						{ q: "Was haben ein Müsliriegel und ein geladener Akku gemeinsam?", right: "Beide speichern chemische Energie.", wrong: ["Beide speichern Lageenergie.", "Beide enthalten keine Energie."], why: "Die Energie ist in Stoffen gespeichert." },
						{ q: "Welche Aussage über Energie stimmt?", right: "Man kann Energie umwandeln, aber nicht aus dem Nichts erzeugen.", wrong: ["Kraftwerke erzeugen Energie aus dem Nichts.", "Energie verschwindet beim Benutzen."], why: "Das ist der Energieerhaltungssatz." },
					],
				),
			],
			done: "Du ordnest Energieformen zu und rechnest mit Joule, Kilojoule und Kilowattstunden.",
		},
		{
			id: "energieumwandlung",
			title: "Energie wird umgewandelt, nicht verbraucht",
			subtitle: "Stelle Energieumwandlungsketten dar und leite Energieerhaltung und Energieentwertung ab.",
			section: "2.3",
			why: "Alltagssprache sagt „Energie verbrauchen“. Physikalisch geht keine Energie verloren, sie wird nur in weniger nützliche Formen umgewandelt.",
			text: [
				"Bei jedem Vorgang wird Energie von einer Form in eine andere <strong>umgewandelt</strong>. Eine <strong>Energieumwandlungskette</strong> zeigt die Formen nacheinander, zum Beispiel beim Hüpfball: Lageenergie → Bewegungsenergie → Spannenergie (beim Aufprall) → Bewegungsenergie → Lageenergie.",
				"Der <strong>Energieerhaltungssatz</strong> sagt: Energie kann weder erzeugt noch vernichtet werden. Die Summe aller Energien bleibt gleich. Trotzdem springt der Ball jedes Mal weniger hoch. Ein Teil der Energie wird bei jedem Aufprall zu Wärme und Schall. Diese Energie ist nicht weg, aber kaum noch nutzbar: Sie ist <strong>entwertet</strong>.",
				"Auch beim Radfahren wird chemische Energie aus der Nahrung in Bewegungsenergie umgewandelt. Ein Teil wird Wärme: Du schwitzt, und Reifen und Lager werden warm.",
			],
			example:
				"Ein Flummi fällt aus 100 cm und springt 80 cm hoch. Nach dem Sprung sind noch 80 % der Lageenergie vorhanden. 20 % wurden beim Aufprall zu Wärme und Schall. Zusammen sind es weiterhin 100 %.",
			rule: "Energie wird umgewandelt, nicht verbraucht. Die Gesamtenergie bleibt erhalten. Ein Teil wird dabei entwertet, meist zu Wärme.",
			formulas: [
				{ name: "Energieerhaltung", html: "zugeführte Energie = genutzte Energie + entwertete Energie", quantities: "Energie geht nicht verloren." },
				{ name: "Energiekette Hüpfball", html: "Lage → Bewegung → Spann → Bewegung → Lage", quantities: "bei jedem Aufprall: Wärme und Schall" },
			],
			quiz: { q: "Warum springt ein Ball nach jedem Aufprall weniger hoch?", right: "Ein Teil der Energie wird zu Wärme und Schall.", wrong: ["Die Energie wird vernichtet.", "Die Erde zieht ihn nach jedem Sprung stärker an."], why: "Die entwertete Energie fehlt als Lageenergie." },
			lab: chainLab,
			exercises: [
				{
					id: "erhaltung",
					make: (rng, level) => {
						if (level === 1) {
							const total = rng.pick([100, 200, 500, 1000, 1200]);
							const share = rng.pick([0.3, 0.4, 0.6, 0.75, 0.8]);
							const used = total * share;
							return numberTask(level, {
								prompt: `Ein Gerät bekommt ${fmt(total, 0)} J zugeführt. ${fmt(used, 0)} J davon werden genutzt. Wie viel Energie wird entwertet?`,
								given: [`zugeführt: ${fmt(total, 0)} J`, `genutzt: ${fmt(used, 0)} J`],
								hint: "entwertet = zugeführt − genutzt",
								answer: total - used,
								unit: "J",
								digits: 0,
								steps: ["Energie bleibt erhalten: Was nicht genutzt wird, ist entwertet.", `${fmt(total, 0)} J − ${fmt(used, 0)} J`, `<strong>${fmt(total - used, 0)} J</strong>`],
								slips: [{ value: total + used, hint: "Die entwertete Energie ist der Rest, also eine Differenz." }],
							});
						}
						const h = rng.pick([100, 120, 150, 200]);
						const r = rng.pick([0.4, 0.55, 0.6, 0.8]);
						const b = h * r;
						return numberTask(level, {
							prompt: `Ein Ball fällt aus ${h} cm und springt ${fmt(b, 0)} cm hoch. Wie viel Prozent seiner Lageenergie wurden beim Aufprall entwertet?`,
							given: [`Fallhöhe: ${h} cm`, `Rücksprung: ${fmt(b, 0)} cm`],
							hint: "",
							answer: 100 - r * 100,
							unit: "%",
							digits: 0,
							steps: [`Die Lageenergie ist proportional zur Höhe: ${fmt(b, 0)} : ${h} = ${fmt(r * 100, 0)} % sind übrig.`, `100 % − ${fmt(r * 100, 0)} %`, `<strong>${fmt(100 - r * 100, 0)} %</strong>`],
							slips: [{ value: r * 100, hint: "Das ist der Anteil, der noch da ist. Gefragt ist der entwertete Anteil." }],
						});
					},
				},
				choicePool(
					"ketten",
					"Schreibe die Formen in der Reihenfolge, in der sie auftreten.",
					[
						{ q: "Welche Kette passt zu einer Taschenlampe mit Batterie?", right: "chemische Energie → elektrische Energie → Strahlungsenergie", wrong: ["Strahlungsenergie → chemische Energie → Lageenergie", "elektrische Energie → Kernenergie → Licht"], why: "Die Batterie liefert Strom, die Lampe gibt Licht ab." },
						{ q: "Welche Energieform hat der Hüpfball im Moment des stärksten Zusammendrückens?", right: "Spannenergie", wrong: ["Lageenergie", "Strahlungsenergie"], why: "Er ist verformt wie eine Feder." },
						{ q: "Was passiert beim Radfahren mit der chemischen Energie der Nahrung?", right: "Sie wird in Bewegungsenergie und Wärme umgewandelt.", wrong: ["Sie verschwindet.", "Sie wird zu Lageenergie der Nahrung."], why: "Muskeln bewegen das Rad und erwärmen sich." },
					],
					[
						{ q: "Welche Kette beschreibt ein Pumpspeicherkraftwerk beim Hochpumpen?", right: "elektrische Energie → Bewegungsenergie → Lageenergie", wrong: ["Lageenergie → Bewegungsenergie → elektrische Energie", "Strahlungsenergie → Wärme → Lageenergie"], why: "Strom treibt Pumpen an, das Wasser wird nach oben gebracht." },
						{ q: "Eine Solarzelle lädt einen Akku. Welche Form steht am Ende der Kette?", right: "Chemische Energie", wrong: ["Strahlungsenergie", "Lageenergie"], why: "Der Akku speichert die Energie in Stoffen." },
						{ q: "Ein Skateboarder fährt eine Halfpipe hinab und auf der anderen Seite hinauf. Welche Kette passt?", right: "Lageenergie → Bewegungsenergie → Lageenergie", wrong: ["Bewegungsenergie → Strahlungsenergie → Wärme", "Spannenergie → Kernenergie → Lageenergie"], why: "Unten ist er am schnellsten, oben am höchsten." },
					],
				),
				choicePool(
					"entwertung",
					"Gesamtenergie bleibt, nutzbare Energie nimmt ab.",
					[
						{ q: "Was bedeutet Energieentwertung?", right: "Energie wird in eine kaum noch nutzbare Form umgewandelt, meist Wärme.", wrong: ["Energie wird vernichtet.", "Energie wird mehr."], why: "Die Energie bleibt, ist aber weniger nützlich." },
						{ q: "Was sagt der Energieerhaltungssatz?", right: "Energie kann weder erzeugt noch vernichtet werden.", wrong: ["Energie wird bei jedem Vorgang weniger.", "Energie entsteht in Kraftwerken neu."], why: "Sie wird nur umgewandelt." },
						{ q: "Welcher Satz ist physikalisch richtig?", right: "Das Handy wandelt elektrische Energie um.", wrong: ["Das Handy vernichtet Energie.", "Das Handy erzeugt Energie."], why: "Physikalisch wird Energie umgewandelt." },
					],
					[
						{ q: "Ein Ball springt nach einer Weile nicht mehr. Wo ist seine Energie geblieben?", right: "Sie steckt als Wärme in Ball, Boden und Luft.", wrong: ["Sie ist verschwunden.", "Sie ist in den Ball zurückgeflossen und wartet dort."], why: "Die Energie ist entwertet, aber nicht weg." },
						{ q: "Warum spricht man im Alltag trotzdem von „Energieverbrauch“?", right: "Weil die nutzbare Energie weniger wird, auch wenn die Gesamtenergie bleibt.", wrong: ["Weil Energie wirklich verschwindet.", "Weil Physiker sich nicht einig sind."], why: "Gemeint ist der Verlust an nutzbarer Energie." },
						{ q: "Ein Pendel schwingt immer weniger weit. Was gilt?", right: "Durch Reibung wird Bewegungsenergie zu Wärme entwertet.", wrong: ["Die Energie wird vernichtet.", "Das Pendel gewinnt Lageenergie."], why: "Reibung entwertet Energie." },
					],
				),
			],
			done: "Du stellst Energieketten dar und erklärst Energieerhaltung und Energieentwertung.",
		},
		{
			id: "viertaktmotor",
			title: "Der Viertaktmotor",
			subtitle: "Beschreibe mit einem Modell die vier Takte und die Energieumwandlung.",
			section: "2.3",
			why: "Viertaktmotoren treiben Autos, Rasenmäher und Motorroller an. Am Modell siehst du, wie aus chemischer Energie Bewegung wird und warum so viel Wärme entsteht.",
			text: [
				"Im Zylinder bewegt sich ein <strong>Kolben</strong> auf und ab. Über die Pleuelstange dreht er die <strong>Kurbelwelle</strong>. Oben im Zylinder sitzen das <strong>Einlassventil</strong>, das <strong>Auslassventil</strong> und die <strong>Zündkerze</strong>. Für einen vollständigen Ablauf dreht sich die Kurbelwelle zweimal.",
				"<ol><li><strong>Ansaugen:</strong> Der Kolben geht nach unten, das Einlassventil ist offen, ein Gemisch aus Kraftstoff und Luft strömt ein.</li><li><strong>Verdichten:</strong> Beide Ventile sind zu, der Kolben geht nach oben und presst das Gemisch zusammen.</li><li><strong>Arbeiten:</strong> Die Zündkerze zündet. Das Gemisch verbrennt, die heißen Gase dehnen sich aus und drücken den Kolben nach unten.</li><li><strong>Ausstoßen:</strong> Das Auslassventil ist offen, der Kolben schiebt die Abgase hinaus.</li></ol>",
				"Energieumwandlung: chemische Energie des Kraftstoffs → Wärmeenergie der Gase → Bewegungsenergie des Kolbens und der Kurbelwelle. Nur der Arbeitstakt liefert Energie; die anderen Takte laufen mit dem Schwung weiter. Ein großer Teil der Energie geht als Wärme mit Abgasen und Kühlung verloren.",
			],
			example:
				"Ein Motor bekommt mit dem Kraftstoff 100 kJ chemische Energie. Etwa 30 kJ werden zu Bewegungsenergie, etwa 70 kJ werden als Wärme entwertet: über die Abgase, das Kühlwasser und die Reibung.",
			rule: "Ansaugen, Verdichten, Arbeiten, Ausstoßen: Im Arbeitstakt wird chemische Energie über Wärme in Bewegungsenergie umgewandelt.",
			formulas: [
				{ name: "Vier Takte", html: "Ansaugen → Verdichten → Arbeiten → Ausstoßen", quantities: "zwei Umdrehungen der Kurbelwelle" },
				{ name: "Energieumwandlung", html: "chemische Energie → Wärmeenergie → Bewegungsenergie", quantities: "großer Teil wird Wärme (Abgase, Kühlung)" },
			],
			quiz: { q: "In welchem Takt wird der Kolben durch die heißen Gase nach unten gedrückt?", right: "Im Arbeitstakt", wrong: ["Im Ansaugtakt", "Im Verdichtungstakt"], why: "Nach der Zündung dehnen sich die heißen Gase aus." },
			lab: engineLab,
			exercises: [
				choicePool(
					"takte",
					"Ansaugen → Verdichten → Arbeiten → Ausstoßen",
					[
						{ q: "Welcher Takt folgt auf das Verdichten?", right: "Arbeiten", wrong: ["Ansaugen", "Ausstoßen"], why: "Nach dem Verdichten zündet die Zündkerze." },
						{ q: "In welchem Takt ist nur das Einlassventil offen?", right: "Ansaugen", wrong: ["Arbeiten", "Ausstoßen"], why: "Das Gemisch strömt ein." },
						{ q: "Was macht der Kolben beim Verdichten?", right: "Er geht nach oben und presst das Gemisch zusammen.", wrong: ["Er geht nach unten und saugt an.", "Er bleibt stehen."], why: "Beide Ventile sind dabei zu." },
					],
					[
						{ q: "Wie oft dreht sich die Kurbelwelle bei einem vollständigen Ablauf der vier Takte?", right: "Zweimal", wrong: ["Einmal", "Viermal"], why: "Jeder Takt ist eine halbe Umdrehung." },
						{ q: "Warum braucht ein Viertaktmotor ein Schwungrad?", right: "Nur der Arbeitstakt treibt an; der Schwung trägt durch die anderen drei Takte.", wrong: ["Weil er sonst Wechselstrom erzeugt.", "Weil das Schwungrad Kraftstoff speichert."], why: "Drei Takte brauchen Energie, die gespeichert sein muss." },
						{ q: "Warum sind beim Verdichten beide Ventile zu?", right: "Damit das Gemisch nicht entweicht und zusammengepresst werden kann.", wrong: ["Damit Abgase hineinströmen.", "Damit die Zündkerze abkühlt."], why: "Nur ein geschlossener Raum kann verdichtet werden." },
					],
				),
				{
					id: "anteil",
					make: (rng, level) => {
						const e = rng.pick([50, 80, 100, 200, 400]);
						const share = rng.pick([0.25, 0.3, 0.35]);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Ein Motor bekommt ${e} kJ chemische Energie. ${fmt(share * 100, 0)} % davon werden zu Bewegungsenergie. Wie viel Bewegungsenergie ist das?`,
								given: [`${e} kJ`, `${fmt(share * 100, 0)} %`],
								hint: "Anteil = Energie · Prozentsatz : 100",
								answer: e * share,
								unit: "kJ",
								digits: 1,
								steps: [`${fmt(share * 100, 0)} % von ${e} kJ`, `${e} kJ · ${fmt(share * 100, 0)} : 100`, `<strong>${fmt(e * share, 1)} kJ</strong>`],
							});
						}
						return numberTask(level, {
							prompt: `Ein Rasenmähermotor wandelt ${fmt(share * 100, 0)} % der chemischen Energie des Benzins in Bewegungsenergie um. Er bekommt ${e} kJ. Wie viel Energie wird als Wärme entwertet?`,
							given: [`${e} kJ`, `genutzt: ${fmt(share * 100, 0)} %`],
							hint: "",
							answer: e * (1 - share),
							unit: "kJ",
							digits: 1,
							steps: [`Entwertet werden 100 % − ${fmt(share * 100, 0)} % = ${fmt((1 - share) * 100, 0)} %.`, `${e} kJ · ${fmt((1 - share) * 100, 0)} : 100`, `<strong>${fmt(e * (1 - share), 1)} kJ</strong>`],
							slips: [{ value: e * share, hint: "Das ist die genutzte Bewegungsenergie. Gefragt ist die entwertete Wärme." }],
						});
					},
				},
				choicePool(
					"energie",
					"Chemische Energie → Wärme → Bewegung, viel Abwärme.",
					[
						{ q: "Welche Energieform steckt im Kraftstoff?", right: "Chemische Energie", wrong: ["Elektrische Energie", "Lageenergie"], why: "Sie wird beim Verbrennen frei." },
						{ q: "Was zündet das Gemisch?", right: "Die Zündkerze", wrong: ["Das Auslassventil", "Die Kurbelwelle"], why: "Ein Funke entzündet das verdichtete Gemisch." },
						{ q: "Warum wird ein Automotor heiß?", right: "Ein großer Teil der Energie wird zu Wärme.", wrong: ["Weil er aus Eisen ist.", "Weil die Sonne ihn aufheizt."], why: "Nur ein Teil wird zu Bewegungsenergie." },
					],
					[
						{ q: "Warum braucht ein Automotor eine Kühlung?", right: "Sonst würde die entstehende Wärme den Motor beschädigen.", wrong: ["Weil kalte Motoren mehr Energie erzeugen.", "Weil das Kühlwasser Kraftstoff ist."], why: "Viel Energie wird entwertet und muss abgeführt werden." },
						{ q: "Was haben Viertaktmotor und Elektromotor gemeinsam?", right: "Beide liefern Bewegungsenergie.", wrong: ["Beide verbrennen Kraftstoff.", "Beide haben eine Zündkerze."], why: "Der Elektromotor nutzt elektrische, der Viertakter chemische Energie." },
						{ q: "Ein Modell des Viertaktmotors ist aus Plexiglas. Was kann es nicht zeigen?", right: "Die echte Verbrennung mit hohen Temperaturen", wrong: ["Die Reihenfolge der Takte", "Die Bewegung der Ventile"], why: "Ein Modell vereinfacht; es zeigt den Ablauf, nicht alle Eigenschaften." },
					],
				),
			],
			done: "Du beschreibst die vier Takte und führst sie auf die Energieumwandlung zurück.",
		},
		{
			id: "leistung",
			title: "Leistung: wie schnell Energie umgewandelt wird",
			subtitle: "Unterscheide den Alltagsbegriff von der physikalischen Leistung und rechne mit P = U · I.",
			section: "2.3",
			why: "Auf jedem Gerät steht eine Leistung in Watt. Sie sagt dir, wie viel Energie das Gerät in jeder Sekunde umwandelt.",
			text: [
				"Im Alltag sagt man „eine gute Leistung“ für ein gutes Ergebnis, etwa im Sport oder in der Schule. In der Physik ist die <strong>Leistung P</strong> etwas anderes: Sie gibt an, wie viel Energie in einer Sekunde umgewandelt wird. Ein Gerät mit großer Leistung wandelt in kurzer Zeit viel Energie um.",
				"Die Einheit der Leistung ist <strong>1 Watt (W)</strong>, benannt nach James Watt, der die Dampfmaschine verbesserte. 1 kW = 1000 W, 1 MW = 1000 kW = 1 000 000 W. Im M-Zug zusätzlich: 1 mW = 0,001 W, 1 GW = 1000 MW, und 1 W = 1 VA (Voltampere).",
				"Für die <strong>elektrische Leistung</strong> gilt: <strong>P = U · I</strong>. Ein Gerät an 230 V, durch das 2 A fließen, hat die Leistung 230 V · 2 A = 460 W.",
			],
			example:
				"Ein Wasserkocher wird an 230 V betrieben, es fließen 8,7 A. Seine Leistung ist P = 230 V · 8,7 A = 2001 W, also etwa 2 kW. Ein Handy-Ladegerät mit 5 V und 2 A hat nur 10 W.",
			rule: "Die elektrische Leistung gibt an, wie schnell ein Gerät Energie umwandelt: P = U · I. Einheit: 1 Watt (W); 1 kW = 1000 W.",
			formulas: [
				{ name: "Elektrische Leistung", html: "P = U · I", quantities: "P in W, U in V, I in A" },
				{ name: "Einheiten", html: "1 kW = 1000 W · 1 MW = 1000 kW", quantities: "M-Zug: 1 mW = 0,001 W, 1 GW = 1000 MW, 1 W = 1 VA" },
			],
			quiz: { q: "Was gibt die physikalische Leistung an?", right: "Wie viel Energie pro Sekunde umgewandelt wird", wrong: ["Wie gut eine Note ist", "Wie viel Energie ein Gerät insgesamt speichert"], why: "Leistung ist Energie pro Zeit." },
			lab: powerLab,
			exercises: [
				{
					id: "pui",
					make: (rng, level) => {
						if (level === 1) {
							const u = rng.pick([5, 12, 24, 230]);
							const i = rng.pick([0.5, 1.5, 2, 2.5, 4]);
							return numberTask(level, {
								prompt: `An einem Gerät liegen ${u} V, es fließen ${fmt(i, 1)} A. Berechne die Leistung.`,
								given: [`U = ${u} V`, `I = ${fmt(i, 1)} A`],
								hint: "P = U · I",
								answer: u * i,
								unit: "W",
								digits: 1,
								steps: ["Setze in P = U · I ein.", `${u} V · ${fmt(i, 1)} A`, `<strong>${fmt(u * i, 1)} W</strong>`],
								slips: [{ value: u / i, hint: "Leistung ist das Produkt aus Spannung und Stromstärke." }],
							});
						}
						const p = rng.pick([460, 690, 1150, 2070, 2300]);
						return numberTask(level, {
							prompt: `Auf einem Gerät steht „230 V, ${fmt(p, 0)} W“. Welche Stromstärke fließt im Betrieb?`,
							given: [`U = 230 V`, `P = ${fmt(p, 0)} W`],
							hint: "",
							answer: p / 230,
							unit: "A",
							digits: 1,
							steps: ["Stelle P = U · I nach I um: I = P : U", `${fmt(p, 0)} W : 230 V`, `<strong>${fmt(p / 230, 1)} A</strong>`],
							slips: [{ value: p * 230, hint: "Teile die Leistung durch die Spannung." }],
						});
					},
				},
				{
					id: "einheiten",
					make: (rng, level) => {
						if (level === 1) {
							const kw = rng.pick([0.5, 1.2, 2, 3.5, 11]);
							return numberTask(level, {
								prompt: `Ein Gerät hat die Leistung ${fmt(kw, 1)} kW. Wie viele Watt sind das?`,
								given: [`P = ${fmt(kw, 1)} kW`],
								hint: "1 kW = 1000 W",
								answer: kw * 1000,
								unit: "W",
								digits: 0,
								steps: ["Kilo bedeutet tausend.", `${fmt(kw, 1)} · 1000 W`, `<strong>${fmt(kw * 1000, 0)} W</strong>`],
							});
						}
						const mw = rng.pick([2, 3, 5]);
						const w = rng.pick([2000, 2500, 1000]);
						return numberTask(level, {
							prompt: `Eine Windkraftanlage hat ${mw} MW Leistung. Wie viele Wasserkocher mit je ${fmt(w, 0)} W könnte sie gleichzeitig betreiben?`,
							given: [`${mw} MW`, `${fmt(w, 0)} W pro Wasserkocher`],
							hint: "",
							answer: (mw * 1_000_000) / w,
							unit: "",
							digits: 0,
							label: "Wasserkocher",
							steps: [`${mw} MW = ${fmt(mw * 1_000_000, 0)} W`, `${fmt(mw * 1_000_000, 0)} W : ${fmt(w, 0)} W`, `<strong>${fmt((mw * 1_000_000) / w, 0)}</strong>`],
							slips: [{ value: (mw * 1000) / w, hint: "1 MW sind 1 000 000 W, nicht 1000 W." }],
						});
					},
				},
				choicePool(
					"begriff",
					"Physikalische Leistung = umgewandelte Energie pro Zeit.",
					[
						{ q: "In welchem Satz ist „Leistung“ physikalisch gemeint?", right: "Der Föhn hat eine Leistung von 2000 W.", wrong: ["Lena hat im Sport eine tolle Leistung gezeigt.", "Die Schulleistung ist gestiegen."], why: "Nur der Föhn-Satz meint Energie pro Zeit." },
						{ q: "Was ist die Einheit der Leistung?", right: "Watt (W)", wrong: ["Joule (J)", "Hertz (Hz)"], why: "Benannt nach James Watt." },
						{ q: "Welches Gerät hat die größere Leistung?", right: "Ein Wasserkocher mit 2000 W", wrong: ["Eine LED-Lampe mit 8 W", "Ein Ladegerät mit 10 W"], why: "Er wandelt pro Sekunde am meisten Energie um." },
					],
					[
						{ q: "Zwei Wasserkocher bringen gleich viel Wasser zum Kochen. Einer braucht 2 Minuten, der andere 4. Was gilt?", right: "Der schnellere hat die größere Leistung.", wrong: ["Der langsamere hat die größere Leistung.", "Beide haben gleiche Leistung."], why: "Gleiche Energie in kürzerer Zeit heißt größere Leistung." },
						{ q: "Gleiche Leistung bei kleinerer Spannung: Was muss sich ändern?", right: "Die Stromstärke muss größer sein.", wrong: ["Die Stromstärke muss kleiner sein.", "Nichts, die Spannung ist egal."], why: "P = U · I." },
						{ q: "Wie viel Watt sind 1 GW (M-Zug)?", right: "1 000 000 000 W", wrong: ["1 000 000 W", "1000 W"], why: "Giga bedeutet Milliarde." },
					],
				),
			],
			done: "Du unterscheidest Alltags- und Physikbegriff der Leistung und rechnest mit P = U · I.",
		},
		{
			id: "energiemessung",
			title: "Energie messen und Kosten berechnen",
			subtitle: "Bestimme mit dem Energiemessgerät den Energiebedarf von Geräten und berechne die Kosten.",
			section: "2.3",
			why: "Strom kostet Geld. Mit einem Energiemessgerät findest du heraus, welches Gerät viel braucht, und kannst die Kosten berechnen.",
			text: [
				"Ein <strong>Energiemessgerät</strong> wird zwischen Steckdose und Gerät gesteckt. Es zeigt an, wie viel elektrische Energie das Gerät seit dem Einstecken umgewandelt hat, meist in <strong>Kilowattstunden (kWh)</strong>. Auch der Stromzähler im Haus misst in kWh.",
				"Die <strong>Kosten</strong> berechnest du so: Kosten = Energie in kWh · Preis pro kWh. Den Preis findest du auf der Stromrechnung. Die Aufgaben hier rechnen mit Beispielpreisen.",
				"Vergleiche Geräte über gleich lange Zeiträume. Ein Wasserkocher hat eine große Leistung, läuft aber nur kurz. Ein Kühlschrank hat eine kleine Leistung, läuft aber Tag und Nacht. Erst die gemessene Energie zeigt, was wirklich viel kostet.",
			],
			example:
				"Ein Energiemessgerät zeigt am Kühlschrank nach einer Woche 4,2 kWh. Bei einem Preis von 35 ct pro kWh kostet das 4,2 · 35 ct = 147 ct = 1,47 €. Aufs Jahr gerechnet (52 Wochen) sind das etwa 76 €.",
			rule: "Das Energiemessgerät zeigt die elektrische Energie in kWh. Kosten = Energie in kWh · Preis pro kWh.",
			formulas: [
				{ name: "Kosten", html: "Kosten = Energie (kWh) · Preis pro kWh", quantities: "Preis steht auf der Stromrechnung" },
				{ name: "Zählerstand", html: "Energie = Endstand − Anfangsstand", quantities: "in kWh" },
			],
			quiz: { q: "Was zeigt ein Energiemessgerät an?", right: "Wie viel elektrische Energie ein Gerät umgewandelt hat", wrong: ["Wie warm ein Gerät ist", "Wie alt ein Gerät ist"], why: "Es misst die elektrische Energie, meist in kWh." },
			lab: meterLab,
			exercises: [
				{
					id: "kosten",
					make: (rng, level) => {
						const price = rng.pick([30, 32, 35, 40]);
						if (level === 1) {
							const kwh = rng.pick([0.5, 1.2, 2.5, 4, 6.4]);
							return numberTask(level, {
								prompt: `Ein Energiemessgerät zeigt ${fmt(kwh, 1)} kWh. Eine kWh kostet ${price} ct. Wie viel kostet die Energie?`,
								given: [`${fmt(kwh, 1)} kWh`, `${price} ct pro kWh`],
								hint: "Kosten = kWh · Preis pro kWh",
								answer: kwh * price,
								unit: "ct",
								digits: 1,
								steps: ["Multipliziere Energie und Preis.", `${fmt(kwh, 1)} · ${price} ct`, `<strong>${fmt(kwh * price, 1)} ct</strong>`],
								slips: [{ value: price / kwh, hint: "Multipliziere die Energie mit dem Preis." }],
							});
						}
						const start = rng.pick([12345.6, 20480.2, 8765.4]);
						const used = rng.pick([150, 210, 275, 320]);
						const euro = (used * price) / 100;
						return numberTask(level, {
							prompt: `Der Stromzähler stand am 1. März auf ${fmt(start, 1)} kWh und am 1. April auf ${fmt(start + used, 1)} kWh. Was kostet der März bei ${price} ct pro kWh in Euro?`,
							given: [`Anfang: ${fmt(start, 1)} kWh`, `Ende: ${fmt(start + used, 1)} kWh`, `${price} ct pro kWh`],
							hint: "",
							answer: euro,
							unit: "€",
							digits: 2,
							steps: [`Energie: ${fmt(start + used, 1)} kWh − ${fmt(start, 1)} kWh = ${used} kWh`, `${used} · ${price} ct = ${fmt(used * price, 0)} ct`, `<strong>${fmt(euro, 2)} €</strong>`],
							slips: [{ value: used * price, hint: "Das Ergebnis ist in Cent. Rechne in Euro um (100 ct = 1 €)." }, { value: ((start + used) * price) / 100, hint: "Rechne nur mit der Differenz der Zählerstände." }],
						});
					},
				},
				{
					id: "vergleich",
					make: (rng, level) => {
						if (level === 1) {
							const a = rng.pick([1.4, 2.1, 3.5]);
							const factor = rng.pick([2, 5, 7]);
							const b = a / factor;
							return numberTask(level, {
								prompt: `Nach einer Woche zeigt das Messgerät beim alten Kühlschrank ${fmt(a, 1)} kWh, beim neuen ${fmt(b, 2)} kWh. Wie viel Mal so viel Energie braucht der alte?`,
								given: [`alt: ${fmt(a, 1)} kWh`, `neu: ${fmt(b, 2)} kWh`],
								hint: "Teile den größeren Wert durch den kleineren.",
								answer: factor,
								unit: "",
								digits: 1,
								label: "Faktor",
								steps: ["Vergleiche durch Teilen.", `${fmt(a, 1)} : ${fmt(b, 2)}`, `<strong>${fmt(factor, 1)}-mal</strong>`],
							});
						}
						const week = rng.pick([0.7, 1.4, 2.1, 2.8]);
						const price = rng.pick([30, 35, 40]);
						const euro = (week * 52 * price) / 100;
						return numberTask(level, {
							prompt: `Eine Spielkonsole braucht laut Energiemessgerät ${fmt(week, 1)} kWh pro Woche. Was kostet sie in einem Jahr (52 Wochen) bei ${price} ct pro kWh, in Euro?`,
							given: [`${fmt(week, 1)} kWh pro Woche`, `${price} ct pro kWh`],
							hint: "",
							answer: euro,
							unit: "€",
							digits: 2,
							steps: [`Energie im Jahr: ${fmt(week, 1)} kWh · 52 = ${fmt(week * 52, 1)} kWh`, `${fmt(week * 52, 1)} · ${price} ct = ${fmt(week * 52 * price, 0)} ct`, `<strong>${fmt(euro, 2)} €</strong>`],
							slips: [{ value: (week * price) / 100, hint: "Das sind die Kosten für eine Woche. Rechne auf 52 Wochen hoch." }],
						});
					},
				},
				choicePool(
					"messen",
					"Messgerät zwischen Steckdose und Gerät, Anzeige in kWh.",
					[
						{ q: "Wo wird das Energiemessgerät angeschlossen?", right: "Zwischen Steckdose und Gerät", wrong: ["Im Batteriefach des Geräts", "Am Wasserhahn"], why: "Der ganze Strom des Geräts fließt hindurch." },
						{ q: "In welcher Einheit rechnet der Stromversorger ab?", right: "In Kilowattstunden (kWh)", wrong: ["In Kilowatt (kW)", "In Volt (V)"], why: "Bezahlt wird die Energie, nicht die Leistung." },
						{ q: "Was misst der Stromzähler im Keller?", right: "Die elektrische Energie des ganzen Haushalts", wrong: ["Die Spannung der Steckdose", "Die Temperatur im Haus"], why: "Er zählt die Kilowattstunden." },
					],
					[
						{ q: "Warum misst man einen Kühlschrank mindestens einen ganzen Tag lang?", right: "Sein Motor springt nur zeitweise an; erst über längere Zeit ergibt sich ein guter Mittelwert.", wrong: ["Weil das Messgerät erst nach 24 Stunden startet.", "Weil Kühlschränke nachts keinen Strom brauchen."], why: "Kurze Messungen können täuschen." },
						{ q: "Ein Wasserkocher hat 2000 W, ein Kühlschrank etwa 25 W im Mittel. Welcher kostet im Jahr mehr?", right: "Das hängt von der Laufzeit ab; erst die gemessene Energie zeigt es.", wrong: ["Immer der Wasserkocher, weil er mehr Watt hat", "Immer der Kühlschrank, weil er größer ist"], why: "Energie hängt von Leistung und Zeit ab." },
						{ q: "Warum ist der Preis in den Aufgaben nur ein Beispiel?", right: "Strompreise ändern sich; der echte Preis steht auf der Stromrechnung.", wrong: ["Weil Strom eigentlich nichts kostet.", "Weil es überall denselben festen Preis gibt."], why: "Für echte Rechnungen nimmst du den Preis deines Vertrags." },
					],
				),
			],
			done: "Du bestimmst mit dem Messgerät den Energiebedarf und berechnest Kosten.",
		},
		{
			id: "elektrische-energie",
			title: "Elektrische Energie berechnen",
			subtitle: "Berechne die elektrische Energie mit E = P · t und E = U · I · t.",
			section: "2.3",
			tracks: ["M"],
			why: "Mit E = P · t berechnest du ohne Messgerät, wie viel Energie ein Gerät braucht, und kannst Geräte vor dem Kauf vergleichen.",
			text: [
				"Die elektrische Energie hängt von der Leistung und von der Zeit ab: <strong>E = P · t</strong>. Mit P = U · I gilt auch <strong>E = U · I · t</strong>.",
				"Rechnest du P in Watt und t in Sekunden, erhältst du die Energie in Wattsekunden: 1 Ws = 1 J. Rechnest du P in Kilowatt und t in Stunden, erhältst du Kilowattstunden. 1 kWh = 1000 W · 3600 s = 3 600 000 Ws = 3 600 000 J.",
				"So kannst du Geräte vergleichen: Ein Föhn mit 2000 W braucht in 30 Minuten 2 kW · 0,5 h = 1 kWh. Eine LED-Lampe mit 10 W braucht für 1 kWh ganze 100 Stunden.",
			],
			example:
				"Ein Laptop mit 60 W läuft 5 Stunden. E = P · t = 0,06 kW · 5 h = 0,3 kWh. In Joule: 60 W · 18 000 s = 1 080 000 J.",
			rule: "Elektrische Energie: E = P · t = U · I · t. Mit P in kW und t in h erhältst du kWh; 1 kWh = 3 600 000 J.",
			formulas: [
				{ name: "Elektrische Energie", html: "E = P · t = U · I · t", quantities: "E in J (Ws) oder kWh, P in W oder kW, t in s oder h" },
				{ name: "Umrechnung", html: "1 kWh = 3 600 000 J · 1 J = 1 Ws", quantities: "1 h = 3600 s" },
			],
			quiz: { q: "Ein Gerät mit 1 kW läuft 2 Stunden. Wie viel Energie braucht es?", right: "2 kWh", wrong: ["0,5 kWh", "2 kW"], why: "E = 1 kW · 2 h = 2 kWh; kW ist die Einheit der Leistung." },
			lab: timeLab,
			exercises: [
				{
					id: "ept",
					make: (rng, level) => {
						if (level === 1) {
							const w = rng.pick([20, 60, 100, 500, 1200, 2000]);
							const h = rng.pick([0.5, 2, 3, 5, 8]);
							const kwh = (w / 1000) * h;
							return numberTask(level, {
								prompt: `Ein Gerät mit ${fmt(w, 0)} W läuft ${fmt(h, 1)} h. Berechne die Energie in kWh.`,
								given: [`P = ${fmt(w, 0)} W = ${fmt(w / 1000, 2)} kW`, `t = ${fmt(h, 1)} h`],
								hint: "E = P · t (P in kW, t in h)",
								answer: kwh,
								unit: "kWh",
								digits: 2,
								steps: [`P in kW: ${fmt(w / 1000, 2)} kW`, `${fmt(w / 1000, 2)} kW · ${fmt(h, 1)} h`, `<strong>${fmt(kwh, 2)} kWh</strong>`],
								slips: [{ value: w * h, hint: "Das ist die Energie in Wattstunden. Rechne in kWh um." }],
							});
						}
						const w = rng.pick([800, 1000, 1500, 2000]);
						const min = rng.pick([6, 12, 15, 30, 45]);
						const kwh = (w / 1000) * (min / 60);
						return numberTask(level, {
							prompt: `Eine Mikrowelle mit ${fmt(w, 0)} W läuft ${min} Minuten. Wie viel elektrische Energie braucht sie in kWh?`,
							given: [`P = ${fmt(w, 0)} W`, `t = ${min} min`],
							hint: "",
							answer: kwh,
							unit: "kWh",
							digits: 3,
							steps: [`t = ${min} min = ${fmt(min / 60, 2)} h, P = ${fmt(w / 1000, 1)} kW`, `${fmt(w / 1000, 1)} kW · ${fmt(min / 60, 2)} h`, `<strong>${fmt(kwh, 3)} kWh</strong>`],
							slips: [{ value: (w / 1000) * min, hint: "Rechne die Minuten zuerst in Stunden um." }],
						});
					},
				},
				{
					id: "uit",
					make: (rng, level) => {
						if (level === 1) {
							const u = rng.pick([3, 6, 9, 12]);
							const i = rng.pick([0.2, 0.5, 1, 2]);
							const s = rng.pick([10, 30, 60, 120]);
							return numberTask(level, {
								prompt: `Ein Motor liegt an ${u} V, es fließen ${fmt(i, 1)} A, er läuft ${s} s. Berechne die elektrische Energie in Joule.`,
								given: [`U = ${u} V`, `I = ${fmt(i, 1)} A`, `t = ${s} s`],
								hint: "E = U · I · t",
								answer: u * i * s,
								unit: "J",
								digits: 0,
								steps: ["Setze in E = U · I · t ein.", `${u} V · ${fmt(i, 1)} A · ${s} s`, `<strong>${fmt(u * i * s, 0)} J</strong>`],
								slips: [{ value: u * i, hint: "Das ist die Leistung in W. Multipliziere noch mit der Zeit in Sekunden." }],
							});
						}
						const kwh = rng.pick([0.1, 0.25, 0.5, 2]);
						return numberTask(level, {
							prompt: `Ein Akku liefert ${fmt(kwh, 2)} kWh. Wie viele Joule sind das?`,
							given: [`E = ${fmt(kwh, 2)} kWh`],
							hint: "",
							answer: kwh * 3_600_000,
							unit: "J",
							digits: 0,
							steps: ["1 kWh = 1000 W · 3600 s = 3 600 000 J", `${fmt(kwh, 2)} · 3 600 000 J`, `<strong>${fmt(kwh * 3_600_000, 0)} J</strong>`],
							slips: [{ value: kwh * 3600, hint: "Das wären Kilojoule. Gefragt sind Joule." }],
						});
					},
				},
				choicePool(
					"einheiten",
					"1 J = 1 Ws, 1 kWh = 3 600 000 J",
					[
						{ q: "Welche Einheit erhältst du, wenn du Watt mit Sekunden multiplizierst?", right: "Wattsekunden, also Joule", wrong: ["Watt", "Kilowattstunden"], why: "1 Ws = 1 J." },
						{ q: "Was ist der Unterschied zwischen kW und kWh?", right: "kW ist eine Leistung, kWh eine Energie.", wrong: ["Beides ist dasselbe.", "kWh ist eine Leistung, kW eine Energie."], why: "kWh = Leistung · Zeit." },
						{ q: "Wie hängt die Energie von der Laufzeit ab?", right: "Doppelte Laufzeit, doppelte Energie", wrong: ["Doppelte Laufzeit, halbe Energie", "Die Laufzeit spielt keine Rolle."], why: "E = P · t." },
					],
					[
						{ q: "Warum braucht eine LED-Lampe mit 10 W für 1 kWh 100 Stunden?", right: "10 W · 100 h = 1000 Wh = 1 kWh", wrong: ["Weil LEDs keine Energie brauchen", "Weil 10 W schon 1 kWh sind"], why: "E = P · t." },
						{ q: "Welche Größe ist bei E = U · I · t gleich der Leistung?", right: "U · I", wrong: ["I · t", "U · t"], why: "P = U · I, also E = P · t." },
						{ q: "Was ist 1 Joule im M-Zug noch?", right: "1 Newtonmeter und 1 Wattsekunde", wrong: ["1 Volt und 1 Ampere", "1 Kilowatt"], why: "1 J = 1 Nm = 1 Ws." },
					],
				),
			],
			done: "Du berechnest elektrische Energie mit E = P · t und E = U · I · t und rechnest Einheiten um.",
		},
		{
			id: "energiesparen",
			title: "Energie sparen im Alltag",
			subtitle: "Vergleiche den Energiebedarf von Geräten und entwickle Möglichkeiten zum Energiesparen.",
			section: "2.3",
			why: "Jede Kilowattstunde, die du nicht brauchst, spart Geld und schont Ressourcen. Oft genügen kleine Änderungen.",
			text: [
				"<strong>Stand-by</strong>: Viele Geräte sind nach dem Ausschalten mit der Fernbedienung nicht ganz aus. Sie brauchen weiter Energie, Tag und Nacht. Eine schaltbare Steckerleiste trennt sie ganz vom Netz.",
				"<strong>Energieeffiziente Technik</strong>: Eine LED-Lampe gibt mit etwa 8 W so viel Licht wie eine alte Glühlampe mit 60 W. Die Glühlampe wandelt den größten Teil der Energie in Wärme statt in Licht um. Beim Kauf zeigt das Energielabel (Klassen A bis G), wie sparsam ein Gerät ist.",
				"Weitere Ideen: Licht ausschalten, wenn niemand im Raum ist; Wasser nur so viel kochen, wie man braucht; Wäsche an der Luft trocknen; Ladegeräte nach dem Laden ausstecken. Mit dem Energiemessgerät kannst du prüfen, was eine Maßnahme bringt.",
			],
			example:
				"Das Messgerät zeigt für eine Glühlampe im Monat 5,4 kWh, für eine gleich helle LED-Lampe 0,72 kWh. Die LED spart 4,68 kWh im Monat. In 12 Monaten sind das 56,16 kWh, bei 35 ct pro kWh etwa 19,66 €.",
			rule: "Energie sparst du, indem du Stand-by vermeidest, effiziente Geräte wie LED-Lampen nutzt und Geräte nur so lange laufen lässt, wie nötig.",
			formulas: [
				{ name: "Ersparnis", html: "gesparte Energie = Energie alt − Energie neu", quantities: "Kosten = kWh · Preis pro kWh" },
				{ name: "Effizienz", html: "LED ≈ 8 W statt Glühlampe 60 W", quantities: "gleiche Helligkeit, weniger Wärme" },
			],
			quiz: { q: "Warum braucht eine Glühlampe mehr Energie als eine gleich helle LED-Lampe?", right: "Sie wandelt den größten Teil der Energie in Wärme um.", wrong: ["Weil sie heller leuchtet.", "Weil sie aus Glas ist."], why: "Bei gleicher Helligkeit wird mehr Energie entwertet." },
			lab: savingLab,
			exercises: [
				{
					id: "ersparnis",
					make: (rng, level) => {
						const old = rng.pick([5.4, 3.6, 7.2]);
						const now = rng.pick([0.72, 0.9, 1.08]);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Das Energiemessgerät zeigt für eine Glühlampe im Monat ${fmt(old, 1)} kWh, für eine LED-Lampe ${fmt(now, 2)} kWh. Wie viele kWh spart die LED im Monat?`,
								given: [`Glühlampe: ${fmt(old, 1)} kWh`, `LED: ${fmt(now, 2)} kWh`],
								hint: "Ersparnis = alt − neu",
								answer: old - now,
								unit: "kWh",
								digits: 2,
								steps: ["Ziehe den neuen Wert vom alten ab.", `${fmt(old, 1)} kWh − ${fmt(now, 2)} kWh`, `<strong>${fmt(old - now, 2)} kWh</strong>`],
							});
						}
						const price = rng.pick([30, 35, 40]);
						const euro = ((old - now) * 12 * price) / 100;
						return numberTask(level, {
							prompt: `Eine Glühlampe braucht laut Messgerät ${fmt(old, 1)} kWh im Monat, eine LED-Lampe ${fmt(now, 2)} kWh. Wie viel Euro spart die LED in einem Jahr bei ${price} ct pro kWh?`,
							given: [`Glühlampe: ${fmt(old, 1)} kWh pro Monat`, `LED: ${fmt(now, 2)} kWh pro Monat`, `${price} ct pro kWh`],
							hint: "",
							answer: euro,
							unit: "€",
							digits: 2,
							steps: [`Ersparnis pro Monat: ${fmt(old - now, 2)} kWh, im Jahr: ${fmt((old - now) * 12, 2)} kWh`, `${fmt((old - now) * 12, 2)} · ${price} ct = ${fmt((old - now) * 12 * price, 1)} ct`, `<strong>${fmt(euro, 2)} €</strong>`],
							slips: [{ value: ((old - now) * price) / 100, hint: "Das ist die Ersparnis für einen Monat. Rechne auf 12 Monate hoch." }],
						});
					},
				},
				choicePool(
					"standby",
					"Stand-by braucht Energie, auch wenn das Gerät „aus“ ist.",
					[
						{ q: "Was hilft am besten gegen Stand-by-Verluste?", right: "Eine schaltbare Steckerleiste ausschalten", wrong: ["Das Gerät mit der Fernbedienung ausschalten", "Den Bildschirm abdecken"], why: "Nur so ist das Gerät vom Netz getrennt." },
						{ q: "Warum braucht ein Fernseher im Stand-by Energie?", right: "Er wartet auf das Signal der Fernbedienung.", wrong: ["Er braucht im Stand-by keine Energie.", "Er lädt sich auf."], why: "Ein Empfänger bleibt eingeschaltet." },
						{ q: "Welches Ladegerät verschwendet Energie?", right: "Eines, das ohne Handy in der Steckdose steckt", wrong: ["Eines, das ausgesteckt in der Schublade liegt", "Keines, Ladegeräte brauchen nie Energie"], why: "Auch im Leerlauf wird es warm." },
					],
					[
						{ q: "Ein Gerät braucht im Stand-by 5 W, 20 Stunden am Tag. Warum lohnt sich das Ausschalten?", right: "Über ein Jahr kommen so viele Kilowattstunden zusammen.", wrong: ["Weil 5 W gefährlich sind.", "Weil Stand-by die Spannung erhöht."], why: "Kleine Leistung mal lange Zeit ergibt viel Energie." },
						{ q: "Welche Aussage ist sachlich?", right: "Eine Steckerleiste mit Schalter verhindert Stand-by-Verluste.", wrong: ["Stand-by ist total nervig.", "Energiesparen ist uncool."], why: "Sie beschreibt eine prüfbare Wirkung." },
						{ q: "Wie prüfst du, ob dein Router viel Energie braucht?", right: "Mit dem Energiemessgerät über einen Tag messen", wrong: ["Ihn anfassen und schätzen", "Auf die Farbe der Lämpchen achten"], why: "Messen ist zuverlässiger als Schätzen." },
					],
				),
				choicePool(
					"effizient",
					"Gleicher Nutzen mit weniger Energie: effizient.",
					[
						{ q: "Welche Lampe ist am effizientesten?", right: "Die LED-Lampe", wrong: ["Die Glühlampe", "Die Halogenlampe"], why: "Sie braucht bei gleicher Helligkeit am wenigsten Energie." },
						{ q: "Was zeigt das Energielabel auf einem Kühlschrank?", right: "Wie sparsam das Gerät ist", wrong: ["Wie kalt es innen ist", "Wie schwer es ist"], why: "Die Effizienzklasse reicht von A bis G." },
						{ q: "Welche Idee spart Energie beim Wasserkochen?", right: "Nur so viel Wasser kochen, wie man braucht", wrong: ["Den Wasserkocher randvoll füllen", "Das Wasser zweimal kochen"], why: "Jedes Liter mehr braucht mehr Energie." },
					],
					[
						{ q: "Ein neuer Kühlschrank kostet mehr, braucht aber weniger Energie. Wie entscheidest du sachlich?", right: "Die eingesparten Stromkosten über die Jahre mit dem Mehrpreis vergleichen", wrong: ["Immer das billigste Gerät kaufen", "Das Gerät mit der schönsten Farbe kaufen"], why: "Eine begründete Entscheidung vergleicht Kosten über die Nutzungsdauer." },
						{ q: "Warum ist Wäsche an der Luft trocknen sparsamer als im Trockner?", right: "Der Trockner braucht elektrische Energie für Heizung und Motor.", wrong: ["Weil Luft Energie liefert, die bezahlt werden muss.", "Weil der Trockner Energie erzeugt."], why: "Sonne und Wind trocknen kostenlos." },
						{ q: "Eine Klasse lässt in der Pause das Licht an. Welche Maßnahme ist am wirksamsten?", right: "Eine Person ist dafür zuständig, das Licht beim Verlassen auszuschalten.", wrong: ["Hellere Lampen einbauen", "Die Fenster schließen"], why: "Licht, das nicht leuchtet, braucht keine Energie." },
					],
				),
			],
			done: "Du vergleichst den Energiebedarf von Geräten und kennst wirksame Wege zum Energiesparen.",
		},
	],
);
