import { fmt } from "../exercises/format";
import {
	ALKANE_BOILING,
	ALKANE_NAMES,
	ALKANE_USES,
	ALKENE_NAMES,
	ISOMERS,
	SUBSTRATES,
	alkaneFormula,
	alkaneState,
	alkeneFormula,
	biogasRate,
	methaneBurn,
} from "../lab/chemistry";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const biogasLab: LabDefinition = {
	kind: "biogas",
	title: "Eine Biogasanlage betreiben",
	intro: "In einem luftdichten Behälter zersetzen Bakterien Gülle oder Pflanzenreste zu Biogas, dessen Hauptbestandteil Methan ist. Wähle den Rohstoff, die Temperatur und ob Luft hineinkommt. Die Gasmengen sind Modellwerte.",
	params: [select("s", "Rohstoff", SUBSTRATES), slider("t", "Temperatur im Behälter", 10, 60, 20, "°C", 2), { ...select("air", "Luft", ["luftdicht verschlossen", "Luft strömt hinein"]), value: 1 }],
	readouts: [
		{ key: "gas", label: "Biogas pro Tonne und Tag", unit: "m³", digits: 0, emphasis: true, compute: (v) => biogasRate(v.s, v.t, v.air) },
		{ key: "bacteria", label: "Bakterien", compute: (v) => (v.air ? "Mit Sauerstoff bilden sie kein Methan." : biogasRate(v.s, v.t, v.air) === 0 ? "zu heiß oder zu kalt: keine Gasbildung" : "zersetzen die Stoffe unter Luftabschluss") },
		{ key: "use", label: "Nutzung", compute: (v) => (biogasRate(v.s, v.t, v.air) > 0 ? "Blockheizkraftwerk: Methan verbrennt zu Kohlenstoffdioxid und Wasser, liefert Strom und Wärme" : "–") },
	],
	goals: [
		goal("best", "Erzeuge mehr als 50 m³ Biogas pro Tonne und Tag.", (v) => biogasRate(v.s, v.t, v.air) > 50),
		goal("air", "Zeige: Selbst bei guter Temperatur (34 bis 42 °C) entsteht mit Luft kein Methan.", (v) => v.air === 1 && v.t >= 34 && v.t <= 42),
		goal("hot", "Zeige: Bei zu großer Hitze stellen die Bakterien die Gasbildung ein.", (v) => v.air === 0 && v.t >= 56),
	],
};

const equationLab: LabDefinition = {
	kind: "methane-equation",
	title: "Methan verbrennen: Teilchen zählen",
	intro: "Lege Methan- und Sauerstoffmoleküle bereit. Jedes Methanmolekül braucht zwei Sauerstoffmoleküle. In Wirklichkeit entsteht bei Sauerstoffmangel auch giftiges Kohlenstoffmonooxid; das Modell zeigt nur, was vollständig verbrennt.",
	params: [slider("m", "Methanmoleküle (CH₄)", 1, 4, 1, ""), slider("o", "Sauerstoffmoleküle (O₂)", 1, 8, 1, "")],
	readouts: [
		{ key: "burnt", label: "vollständig verbrannte Methanmoleküle", digits: 0, emphasis: true, compute: (v) => methaneBurn(v.m, v.o).burnt },
		{ key: "products", label: "Produkte", compute: (v) => { const b = methaneBurn(v.m, v.o); return b.burnt ? `${b.co2} CO₂ und ${b.water} H₂O` : "keine"; } },
		{ key: "left", label: "übrig", compute: (v) => { const b = methaneBurn(v.m, v.o); return b.leftMethane || b.leftOxygen ? `${b.leftMethane} CH₄, ${b.leftOxygen} O₂` : "nichts"; } },
	],
	goals: [
		goal("one", "Verbrenne ein Methanmolekül so, dass nichts übrig bleibt.", (v) => v.m === 1 && v.o === 2),
		goal("three", "Verbrenne drei Methanmoleküle vollständig, ohne dass etwas übrig bleibt.", (v) => v.m === 3 && v.o === 6),
		goal("short", "Zeige Sauerstoffmangel: Von vier Methanmolekülen verbrennen nur zwei.", (v) => v.m === 4 && methaneBurn(v.m, v.o).burnt === 2),
	],
};

const alkaneLab: LabDefinition = {
	kind: "alkanes",
	title: "Die homologe Reihe der Alkane",
	intro: "Verlängere die Kette Kohlenstoffatom für Kohlenstoffatom. Beobachte Name, Summenformel, Siedetemperatur und Zustand bei 20 °C.",
	params: [slider("n", "Kohlenstoffatome", 1, 10, 1, "")],
	readouts: [
		{ key: "name", label: "Name", emphasis: true, compute: (v) => ALKANE_NAMES[v.n - 1] },
		{ key: "formula", label: "Summenformel", compute: (v) => alkaneFormula(v.n) },
		{ key: "boil", label: "Siedetemperatur", unit: "°C", digits: 0, compute: (v) => ALKANE_BOILING[v.n - 1] },
		{ key: "state", label: "bei 20 °C", compute: (v) => alkaneState(v.n) },
		{ key: "use", label: "Verwendung", compute: (v) => ALKANE_USES[v.n - 1] },
	],
	goals: [
		goal("liquid", "Finde das erste Alkan, das bei 20 °C flüssig ist.", (v) => v.n === 5),
		goal("h18", "Finde das Alkan mit 18 Wasserstoffatomen.", (v) => v.n === 8),
		goal("lighter", "Finde das Gas in Feuerzeugen.", (v) => v.n === 4),
	],
};

const isomerLab: LabDefinition = {
	kind: "isomers",
	title: "Kette oder Verzweigung: Isomere vergleichen",
	intro: "Isomere haben dieselbe Summenformel, aber eine andere Struktur. Wähle ein Molekül und vergleiche Struktur, Siedetemperatur und Verwendung.",
	params: [select("i", "Molekül", ISOMERS.map((m) => m.name))],
	readouts: [
		{ key: "formula", label: "Summenformel", emphasis: true, compute: (v) => ISOMERS[v.i].formula || "–" },
		{ key: "boil", label: "Siedetemperatur", compute: (v) => (v.i ? fmt(ISOMERS[v.i].boiling, 0) + " °C" : "–") },
		{ key: "shape", label: "Kette", compute: (v) => (v.i ? (ISOMERS[v.i].branched ? "verzweigt" : "unverzweigt") : "–") },
		{ key: "use", label: "Verwendung", compute: (v) => ISOMERS[v.i].use || "–" },
	],
	goals: [
		goal("fridge", "Finde das Isomer von Butan, das in Kühlschränken als Kältemittel dient.", (v) => v.i === 2),
		goal("gas", "Finde das Isomer von Pentan, das bei 20 °C gasförmig ist.", (v) => v.i === 4),
		goal("octane", "Finde den Bezugsstoff mit der Oktanzahl 100.", (v) => v.i === 6),
	],
};

const alkeneLab: LabDefinition = {
	kind: "alkenes",
	title: "Alkane und Alkene im Vergleich",
	intro: "Wähle die Kettenlänge und ob zwei Kohlenstoffatome durch eine Doppelbindung verbunden sind. Das Bild zeigt die Strukturformel und den Nachweis mit Bromwasser (Lehrerversuch).",
	params: [slider("n", "Kohlenstoffatome", 2, 6, 2, ""), select("type", "Stoffklasse", ["Alkan (nur Einfachbindungen)", "Alken (eine Doppelbindung)"])],
	readouts: [
		{ key: "name", label: "Name", emphasis: true, compute: (v) => (v.type ? ALKENE_NAMES[v.n - 2] : ALKANE_NAMES[v.n - 1]) },
		{ key: "formula", label: "Summenformel", compute: (v) => (v.type ? alkeneFormula(v.n) : alkaneFormula(v.n)) },
		{ key: "h", label: "Wasserstoffatome", digits: 0, compute: (v) => (v.type ? 2 * v.n : 2 * v.n + 2) },
		{ key: "bromine", label: "Bromwasser", compute: (v) => (v.type ? "wird entfärbt: Doppelbindung nachgewiesen" : "bleibt braun") },
	],
	goals: [
		goal("ethene", "Zeige Ethen, das Reifegas von Früchten.", (v) => v.n === 2 && v.type === 1),
		goal("h8", "Finde das Alken mit 8 Wasserstoffatomen.", (v) => v.type === 1 && v.n === 4),
		goal("same", "Finde das Alkan, das genauso viele Wasserstoffatome hat wie Penten.", (v) => v.type === 0 && 2 * v.n + 2 === 10),
	],
};

export const STAGE_KOHLENWASSERSTOFFE = makeStage(
	{
		id: "kohlenwasserstoffe",
		stageNumber: 3,
		title: "Kohlenwasserstoffe",
		subtitle: "Methan, Alkane, Isoalkane und Alkene",
		icon: "🔥",
		accent: "#c2410c",
		badgeTitle: "Molekülbauerin und Molekülbauer",
		lehrplanLabel: "NT9 · 2.2 Kohlenwasserstoffe",
	},
	[
		{
			id: "methan",
			title: "Methan: Erdgas und Biogas",
			subtitle: "Erläutere die Bedeutung von Methan und stelle seine Verbrennung als Wortgleichung dar.",
			section: "2.2",
			why: "Die blaue Flamme am Gasherd, das Blockheizkraftwerk am Bauernhof: Beide verbrennen Methan, den einfachsten Kohlenwasserstoff.",
			text: [
				"<strong>Methan</strong> (CH₄) besteht aus einem Kohlenstoffatom und vier Wasserstoffatomen. Es ist ein farb- und geruchloses, brennbares Gas, leichter als Luft. Damit man undichte Leitungen bemerkt, wird Erdgas ein Geruchsstoff zugesetzt.",
				"<strong>Erdgas</strong> ist ein fossiler Rohstoff und besteht größtenteils aus Methan. <strong>Biogas</strong> entsteht in Biogasanlagen: Bakterien zersetzen Gülle, Mist und Pflanzenreste unter Luftabschluss. Sein Hauptbestandteil ist ebenfalls Methan, daneben Kohlenstoffdioxid. Biogas ist nachwachsend. Methan dient zum Heizen und Kochen, im Blockheizkraftwerk zur Erzeugung von Strom und Wärme und als Treibstoff.",
				"Bei der <strong>Verbrennung</strong> reagiert Methan mit Sauerstoff: <strong>Methan + Sauerstoff → Kohlenstoffdioxid + Wasser</strong>. Dabei wird Energie frei. Kohlenstoffdioxid weist man mit Kalkwasser nach (es wird trüb), Wasser an einer kalten Glasplatte, die beschlägt. Unverbranntes Methan ist ein starkes Treibhausgas.",
			],
			example: "Über eine Gasflamme hält Jonas eine kalte Glasplatte: Sie beschlägt mit Wassertröpfchen. Das Gas aus einem Trichter über der Flamme leitet er in Kalkwasser: Es wird trüb. Beide Produkte der Wortgleichung sind damit nachgewiesen.",
			rule: "Methan (CH₄) ist der Hauptbestandteil von Erdgas (fossil) und Biogas (nachwachsend). Methan + Sauerstoff → Kohlenstoffdioxid + Wasser; dabei wird Energie frei.",
			formulas: [
				{ name: "Verbrennung von Methan (Wortgleichung)", html: "Methan + Sauerstoff → Kohlenstoffdioxid + Wasser", quantities: "exotherm: Energie wird frei" },
				{ name: "Nachweise", html: "Kohlenstoffdioxid: Kalkwasser wird trüb · Wasser: kalte Glasplatte beschlägt", quantities: "Produkte der Verbrennung" },
			],
			quiz: { q: "Was ist der Hauptbestandteil von Biogas?", right: "Methan", wrong: ["Sauerstoff", "Wasserstoff"], why: "Bakterien bilden es unter Luftabschluss." },
			lab: biogasLab,
			exercises: [
				choicePool("methan-bedeutung", "Erdgas fossil, Biogas nachwachsend: beide vor allem Methan", [
					{ q: "Woraus entsteht Biogas?", right: "Aus Gülle und Pflanzenresten, die Bakterien unter Luftabschluss zersetzen", wrong: ["Aus Erdöl in der Raffinerie", "Aus Sauerstoff und Wasser"], why: "Die Bakterien brauchen Luftabschluss." },
					{ q: "Warum riecht Gas aus dem Herd, obwohl Methan geruchlos ist?", right: "Man setzt einen Geruchsstoff zu, damit Lecks auffallen.", wrong: ["Methan riecht stark.", "Der Herd riecht."], why: "So bemerkt man austretendes Gas rechtzeitig." },
					{ q: "Was ist Erdgas?", right: "Ein fossiler Rohstoff, der größtenteils aus Methan besteht", wrong: ["Ein nachwachsender Rohstoff", "Reiner Sauerstoff"], why: "Es entstand wie Erdöl vor Millionen Jahren." },
				], [
					{ q: "Warum gilt Biogas als nachwachsend, Erdgas nicht?", right: "Die Rohstoffe für Biogas wachsen jährlich nach, Erdgas entstand in Millionen Jahren.", wrong: ["Weil Biogas kein Methan enthält", "Weil Erdgas aus Pflanzen von heute stammt"], why: "Beide enthalten Methan; entscheidend ist die Herkunft." },
					{ q: "Warum ist es klimaschädlich, wenn Methan aus einer Biogasanlage entweicht?", right: "Unverbranntes Methan ist ein starkes Treibhausgas.", wrong: ["Weil Methan Sauerstoff verbraucht", "Das ist nicht schädlich."], why: "Darum muss die Anlage dicht sein." },
					{ q: "Was liefert ein Blockheizkraftwerk mit Biogas?", right: "Strom und Wärme zugleich", wrong: ["Nur Licht", "Neues Erdöl"], why: "Die Abwärme des Motors wird genutzt." },
				]),
				{
					id: "methananteil",
					make: (rng, level) => {
						if (level === 1) {
							const gas = rng.pick([100, 200, 400, 1000]);
							const share = rng.pick([50, 55, 60]);
							return numberTask(level, {
								prompt: `Biogas aus einer Anlage enthält ${share} % Methan. Wie viele m³ Methan sind in ${gas} m³ Biogas?`,
								given: [`${gas} m³ Biogas`, `${share} % Methan`],
								hint: "Methan = Biogas · Anteil : 100",
								answer: (gas * share) / 100,
								unit: "m³",
								digits: 0,
								steps: [`${share} % von ${gas} m³`, `${gas} · ${share} : 100`, `<strong>${fmt((gas * share) / 100, 0)} m³</strong>`],
							});
						}
						const daily = rng.pick([300, 500, 800]);
						const share = rng.pick([50, 60]);
						const week = (daily * share * 7) / 100;
						return numberTask(level, {
							prompt: `Eine Biogasanlage erzeugt jeden Tag ${daily} m³ Biogas mit ${share} % Methan. Wie viele m³ Methan sind das in einer Woche?`,
							given: [`${daily} m³ Biogas am Tag`, `${share} % Methan`, "7 Tage"],
							hint: "",
							answer: week,
							unit: "m³",
							digits: 0,
							steps: [`Methan am Tag: ${daily} · ${share} : 100 = ${fmt((daily * share) / 100, 0)} m³`, `${fmt((daily * share) / 100, 0)} m³ · 7`, `<strong>${fmt(week, 0)} m³</strong>`],
							slips: [{ value: daily * 7, hint: "Nur ein Teil des Biogases ist Methan." }],
						});
					},
				},
				choicePool("wortgleichung", "Methan + Sauerstoff → Kohlenstoffdioxid + Wasser", [
					{ q: "Welche Stoffe entstehen bei der Verbrennung von Methan?", right: "Kohlenstoffdioxid und Wasser", wrong: ["Sauerstoff und Wasserstoff", "Kohlenstoff und Methan"], why: "Kohlenstoff und Wasserstoff verbinden sich mit Sauerstoff." },
					{ q: "Womit weist du Kohlenstoffdioxid nach?", right: "Mit Kalkwasser, das trüb wird", wrong: ["Mit einer Glimmspanprobe", "Mit Iodlösung"], why: "Kalkwasser trübt sich durch Kohlenstoffdioxid." },
					{ q: "Welcher Stoff steht in der Wortgleichung links neben Methan?", right: "Sauerstoff", wrong: ["Wasser", "Kohlenstoffdioxid"], why: "Ausgangsstoffe stehen links." },
				], [
					{ q: "Über einer Gasflamme beschlägt eine kalte Glasplatte. Was zeigt das?", right: "Bei der Verbrennung entsteht Wasser.", wrong: ["Methan ist nass.", "Die Flamme kühlt die Platte."], why: "Der Wasserdampf kondensiert an der kalten Platte." },
					{ q: "Warum braucht ein Gasherd in der Küche Frischluft?", right: "Die Verbrennung verbraucht Sauerstoff.", wrong: ["Weil Methan Luft erzeugt", "Damit das Gas riecht"], why: "Ohne genug Sauerstoff verbrennt Methan nicht vollständig." },
					{ q: "Ist die Verbrennung von Methan exotherm oder endotherm?", right: "Exotherm: Es wird Energie frei.", wrong: ["Endotherm: Sie braucht dauernd Energie.", "Weder noch"], why: "Darum heizt und kocht man damit." },
				]),
			],
			done: "Du erklärst die Bedeutung von Methan und stellst seine Verbrennung als Wortgleichung dar.",
		},
		{
			id: "methan-formelgleichung",
			title: "Methan verbrennen: die Formelgleichung",
			subtitle: "Stelle die Verbrennung von Methan als ausgeglichene Formelgleichung dar.",
			section: "2.2",
			tracks: ["M"],
			why: "Atome gehen bei einer Reaktion nicht verloren. Die Formelgleichung zeigt genau, wie viele Moleküle zusammenpassen.",
			text: [
				"In der <strong>Formelgleichung</strong> stehen statt der Namen die Formeln: CH₄ (Methan), O₂ (Sauerstoff), CO₂ (Kohlenstoffdioxid) und H₂O (Wasser). Weil bei einer chemischen Reaktion keine Atome verloren gehen oder neu entstehen, muss links und rechts von jeder Atomsorte gleich viel stehen.",
				"Ausgleichen geht so: Ein Methanmolekül hat 1 C-Atom und 4 H-Atome. Das C-Atom landet in 1 CO₂, die 4 H-Atome in 2 H₂O. Rechts stehen dann 2 + 2 = 4 O-Atome; dafür braucht man links 2 O₂. Ergebnis: <strong>CH₄ + 2 O₂ → CO₂ + 2 H₂O</strong>.",
				"Ausgeglichen wird nur mit den großen Zahlen vor den Formeln (<strong>Koeffizienten</strong>). Die kleinen Zahlen in den Formeln (<strong>Indizes</strong>) ändert man nie, sonst wäre es ein anderer Stoff.",
			],
			example: "Drei Methanmoleküle verbrennen: 3 CH₄ + 6 O₂ → 3 CO₂ + 6 H₂O. Prüfe: links 3 C, 12 H, 12 O; rechts 3 C, 12 H und 6 + 6 = 12 O.",
			rule: "CH₄ + 2 O₂ → CO₂ + 2 H₂O. Jede Atomsorte kommt links und rechts gleich oft vor; ausgeglichen wird nur mit Koeffizienten.",
			formulas: [
				{ name: "Formelgleichung", html: "CH₄ + 2 O₂ → CO₂ + 2 H₂O", quantities: "1 C, 4 H, 4 O auf jeder Seite" },
				{ name: "Koeffizient und Index", html: "2 H₂O: 2 = Koeffizient (Anzahl Moleküle), ₂ = Index (Atome im Molekül)", quantities: "nur Koeffizienten ändern" },
			],
			quiz: { q: "Wie viele Sauerstoffmoleküle braucht ein Methanmolekül für die vollständige Verbrennung?", right: "Zwei", wrong: ["Eins", "Vier"], why: "Rechts stehen 4 O-Atome: 2 in CO₂ und 2 in 2 H₂O." },
			lab: equationLab,
			exercises: [
				{
					id: "sauerstoffbedarf",
					make: (rng, level) => {
						const n = rng.int(2, 9);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Wie viele Sauerstoffmoleküle braucht man, um ${n} Methanmoleküle vollständig zu verbrennen?`,
								given: [`${n} CH₄`, "CH₄ + 2 O₂ → CO₂ + 2 H₂O"],
								hint: "Je Methanmolekül 2 Sauerstoffmoleküle",
								answer: 2 * n,
								unit: "",
								digits: 0,
								label: "O₂-Moleküle",
								steps: ["Lies das Verhältnis 1 : 2 ab.", `${n} · 2`, `<strong>${2 * n} O₂</strong>`],
								slips: [{ value: n, hint: "Ein Methanmolekül braucht zwei Sauerstoffmoleküle." }],
							});
						}
						return numberTask(level, {
							prompt: `Ein Brenner verbrennt ${n} Methanmoleküle vollständig. Wie viele Sauerstoffatome stecken insgesamt in den entstandenen Produkten?`,
							given: [`${n} CH₄`],
							hint: "",
							answer: 4 * n,
							unit: "",
							digits: 0,
							label: "O-Atome",
							steps: [`Produkte: ${n} CO₂ und ${2 * n} H₂O`, `${n} · 2 + ${2 * n} · 1`, `<strong>${4 * n} O-Atome</strong>`],
							slips: [{ value: 2 * n, hint: "Zähle die O-Atome im Kohlenstoffdioxid und im Wasser." }],
						});
					},
				},
				choicePool("koeffizienten", "Koeffizienten ändern, Indizes nie", [
					{ q: "Was bedeutet die 2 in „2 H₂O“ vor der Formel?", right: "Zwei Wassermoleküle", wrong: ["Zwei Wasserstoffatome im Molekül", "Zwei Sauerstoffatome"], why: "Der Koeffizient zählt Moleküle." },
					{ q: "Warum darf man CO₂ nicht in CO₄ ändern, um auszugleichen?", right: "Dann wäre es ein anderer Stoff.", wrong: ["Das ist erlaubt.", "Weil 4 eine gerade Zahl ist"], why: "Indizes legen den Stoff fest." },
					{ q: "Wie viele H-Atome stehen in 2 H₂O?", right: "4", wrong: ["2", "3"], why: "2 Moleküle mit je 2 H-Atomen." },
				], [
					{ q: "Welche Gleichung ist richtig ausgeglichen?", right: "CH₄ + 2 O₂ → CO₂ + 2 H₂O", wrong: ["CH₄ + O₂ → CO₂ + H₂O", "CH₄ + 2 O₂ → CO₂ + H₂O"], why: "Nur dort stimmen C, H und O auf beiden Seiten." },
					{ q: "Warum muss eine Reaktionsgleichung ausgeglichen sein?", right: "Bei Reaktionen gehen keine Atome verloren und es entstehen keine neuen.", wrong: ["Damit sie schöner aussieht", "Weil Moleküle immer paarweise auftreten"], why: "Die Masse bleibt erhalten." },
					{ q: "Was entsteht, wenn zu wenig Sauerstoff für die vollständige Verbrennung da ist?", right: "Auch giftiges Kohlenstoffmonooxid und Ruß", wrong: ["Nur mehr Wasser", "Reiner Sauerstoff"], why: "Darum brauchen Gasthermen Luftzufuhr und Wartung." },
				]),
				choicePool("atome-zaehlen", "Zähle jede Atomsorte links und rechts.", [
					{ q: "Wie viele Atome hat ein Methanmolekül?", right: "5", wrong: ["4", "2"], why: "1 C-Atom und 4 H-Atome." },
					{ q: "Wie viele O-Atome stehen links in CH₄ + 2 O₂?", right: "4", wrong: ["2", "1"], why: "2 Moleküle mit je 2 O-Atomen." },
					{ q: "Wie viele O-Atome stehen rechts in CO₂ + 2 H₂O?", right: "4", wrong: ["3", "2"], why: "2 im CO₂ und je 1 in jedem Wassermolekül." },
				], [
					{ q: "Wie viele Wassermoleküle entstehen aus 5 Methanmolekülen?", right: "10", wrong: ["5", "20"], why: "Je Methanmolekül 2 H₂O." },
					{ q: "6 O₂ stehen bereit. Wie viele CH₄ verbrennen vollständig?", right: "3", wrong: ["6", "12"], why: "Je CH₄ werden 2 O₂ gebraucht." },
					{ q: "Wie viele Kohlenstoffdioxidmoleküle entstehen aus 4 Methanmolekülen?", right: "4", wrong: ["8", "2"], why: "Jedes C-Atom landet in einem CO₂." },
				]),
			],
			done: "Du stellst die Verbrennung von Methan als ausgeglichene Formelgleichung dar.",
		},
		{
			id: "alkane",
			title: "Die homologe Reihe der Alkane",
			subtitle: "Schließe vom Molekülbau der Alkane auf Eigenschaften und Verwendung.",
			section: "2.2",
			why: "Campinggas, Benzin, Kerzenwachs: alles Alkane. Nur die Länge der Kohlenstoffkette unterscheidet sie, und genau sie bestimmt, wofür man sie nutzt.",
			text: [
				"<strong>Alkane</strong> sind Kohlenwasserstoffe mit nur <strong>Einfachbindungen</strong>. Jedes Kohlenstoffatom hat vier Bindungen, jedes Wasserstoffatom eine. In der <strong>Valenzstrichformel</strong> zeichnet man jede Bindung als Strich. Ihre allgemeine Summenformel ist <strong>CₙH₂ₙ₊₂</strong>.",
				"In der <strong>homologen Reihe</strong> unterscheidet sich jedes Alkan vom nächsten um eine CH₂-Gruppe: Methan, Ethan, Propan, Butan, dann mit griechischen Zahlwörtern Pentan, Hexan, Heptan, Octan, Nonan, Decan. Alle Namen enden auf <strong>-an</strong>.",
				"Je länger die Kette, desto stärker ziehen sich die Moleküle an: Die <strong>Siedetemperatur steigt</strong>. Methan bis Butan sind bei 20 °C gasförmig, ab Pentan flüssig, sehr lange Alkane fest (Paraffin, Kerzenwachs). Alle Alkane sind brennbar, lösen sich nicht in Wasser, aber lösen Fette. Kurze Alkane nutzt man als Brenngase, mittlere als Benzin, längere als Diesel, Schmieröl oder Wachs.",
			],
			example: "Octan hat 8 Kohlenstoffatome. Mit CₙH₂ₙ₊₂: 2 · 8 + 2 = 18 Wasserstoffatome, also C₈H₁₈. Es siedet bei etwa 126 °C, ist bei 20 °C flüssig und ein Bestandteil von Benzin.",
			rule: "Alkane: nur Einfachbindungen, CₙH₂ₙ₊₂, Endung -an. Mit wachsender Kettenlänge steigt die Siedetemperatur: Gase, Flüssigkeiten, Feststoffe.",
			formulas: [
				{ name: "Alkane", html: "C<sub>n</sub>H<sub>2n+2</sub>", quantities: "n Kohlenstoffatome; Methan CH₄, Ethan C₂H₆, Propan C₃H₈, Butan C₄H₁₀" },
				{ name: "Siedetemperatur", html: "längere Kette → höhere Siedetemperatur", quantities: "bis Butan gasförmig, ab Pentan flüssig" },
			],
			quiz: { q: "Wie lautet die Summenformel von Hexan (6 Kohlenstoffatome)?", right: "C₆H₁₄", wrong: ["C₆H₁₂", "C₆H₆"], why: "2 · 6 + 2 = 14." },
			lab: alkaneLab,
			exercises: [
				{
					id: "wasserstoff",
					make: (rng, level) => {
						const n = rng.int(2, 10);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Wie viele Wasserstoffatome hat das Alkan ${ALKANE_NAMES[n - 1]} mit ${n} Kohlenstoffatomen?`,
								given: [`n = ${n}`],
								hint: "Alkane: CₙH₂ₙ₊₂",
								answer: 2 * n + 2,
								unit: "",
								digits: 0,
								label: "H-Atome",
								steps: ["Setze n in 2 · n + 2 ein.", `2 · ${n} + 2`, `<strong>${2 * n + 2}</strong>`],
								slips: [{ value: 2 * n, hint: "Die beiden Kettenenden tragen je ein Wasserstoffatom mehr: + 2." }],
							});
						}
						return numberTask(level, {
							prompt: `Ein Alkan hat ${2 * n + 2} Wasserstoffatome. Wie viele Kohlenstoffatome hat es?`,
							given: [`${2 * n + 2} H-Atome`],
							hint: "",
							answer: n,
							unit: "",
							digits: 0,
							label: "C-Atome",
							steps: [`2 · n + 2 = ${2 * n + 2}`, `n = (${2 * n + 2} − 2) : 2`, `<strong>${n}</strong> (${ALKANE_NAMES[n - 1]})`],
							slips: [{ value: (2 * n + 2) / 2, hint: "Ziehe zuerst die 2 ab, dann teile durch 2." }],
						});
					},
				},
				choicePool("namen", "Meth-, Eth-, Prop-, But-, dann Zahlwörter; Endung -an", [
					{ q: "Wie heißt das Alkan mit 3 Kohlenstoffatomen?", right: "Propan", wrong: ["Butan", "Ethan"], why: "Meth (1), Eth (2), Prop (3), But (4)." },
					{ q: "Welche Endung haben alle Alkane?", right: "-an", wrong: ["-en", "-ol"], why: "Methan, Ethan, Propan …" },
					{ q: "Um welche Gruppe unterscheiden sich benachbarte Alkane?", right: "Um eine CH₂-Gruppe", wrong: ["Um ein Sauerstoffatom", "Um zwei Kohlenstoffatome"], why: "Das kennzeichnet eine homologe Reihe." },
				], [
					{ q: "Welche Formel gehört zu Pentan?", right: "C₅H₁₂", wrong: ["C₅H₁₀", "C₄H₁₀"], why: "Pent steht für 5, 2 · 5 + 2 = 12." },
					{ q: "Wie viele Bindungen hat jedes Kohlenstoffatom in einem Alkan?", right: "Vier Einfachbindungen", wrong: ["Zwei", "Eine Doppelbindung"], why: "Kohlenstoff ist vierbindig." },
					{ q: "Warum heißt die Reihe „homolog“?", right: "Ihre Glieder sind gleich gebaut und unterscheiden sich schrittweise um CH₂.", wrong: ["Weil alle gleich sieden", "Weil sie alle gasförmig sind"], why: "Ähnlicher Bau, schrittweise Änderung." },
				]),
				choicePool("eigenschaften", "Längere Kette, höhere Siedetemperatur", [
					{ q: "Welches Alkan ist bei 20 °C flüssig?", right: "Octan", wrong: ["Propan", "Methan"], why: "Ab Pentan sind Alkane flüssig." },
					{ q: "Lösen sich Alkane in Wasser?", right: "Nein, aber sie lösen Fette.", wrong: ["Ja, sehr gut", "Nur Methan"], why: "Fettflecken lassen sich mit Waschbenzin entfernen." },
					{ q: "Was haben alle Alkane gemeinsam?", right: "Sie sind brennbar.", wrong: ["Sie sind alle fest.", "Sie enthalten Sauerstoff."], why: "Sie verbrennen zu Kohlenstoffdioxid und Wasser." },
				], [
					{ q: "Warum siedet Decan höher als Butan?", right: "Längere Moleküle ziehen sich stärker an.", wrong: ["Decan ist leichter.", "Butan hat mehr Kohlenstoffatome."], why: "Mehr Kontaktfläche bedeutet stärkere Anziehung." },
					{ q: "Warum füllt man Campingkocher mit Propan, nicht mit Octan?", right: "Propan ist bei Raumtemperatur ein Gas und lässt sich als Brenngas nutzen.", wrong: ["Octan brennt nicht.", "Propan ist flüssig."], why: "Kurze Alkane sind Gase." },
					{ q: "Woraus besteht Kerzenwachs (Paraffin)?", right: "Aus sehr langen Alkanen, die bei Raumtemperatur fest sind", wrong: ["Aus Methan", "Aus Wasser"], why: "Lange Ketten bedeuten hohe Schmelztemperaturen." },
				]),
			],
			done: "Du leitest aus dem Bau der Alkane ihre Formel, ihre Eigenschaften und ihre Verwendung ab.",
		},
		{
			id: "isoalkane",
			title: "Isoalkane: gleiche Formel, andere Struktur",
			subtitle: "Beschreibe ausgewählte Isoalkane und vergleiche Eigenschaften und Verwendung der Isomere.",
			section: "2.2",
			tracks: ["M"],
			why: "Im Kühlschrank kühlt Isobutan, im Tank sorgt Isooctan für einen ruhig laufenden Motor. Beide unterscheiden sich von ihren Geschwistern nur durch Verzweigungen.",
			text: [
				"Ab Butan kann man die Kohlenstoffatome verschieden anordnen: als gerade Kette oder <strong>verzweigt</strong>. Stoffe mit <strong>gleicher Summenformel, aber unterschiedlicher Struktur</strong> heißen <strong>Isomere</strong>. Butan und <strong>Isobutan</strong> (2‑Methylpropan) haben beide die Formel C₄H₁₀.",
				"Verzweigte Moleküle sind kompakter. Sie berühren sich weniger und ziehen sich schwächer an: Ihre <strong>Siedetemperatur ist niedriger</strong>. Butan siedet bei etwa −1 °C, Isobutan bei etwa −12 °C. Neopentan (C₅H₁₂) ist bei 20 °C sogar ein Gas, Pentan eine Flüssigkeit.",
				"Auch chemisch unterscheiden sich Isomere: <strong>Isooctan</strong> (2,2,4‑Trimethylpentan) verbrennt im Motor gleichmäßig und klopft kaum. Es ist der Bezugsstoff mit der <strong>Oktanzahl 100</strong>, unverzweigtes Heptan hat die Oktanzahl 0. Isobutan dient als Kältemittel in Kühlschränken und als Treibgas.",
			],
			example: "Benzin „Super“ hat die Oktanzahl 95. Es klopft so wenig wie ein Gemisch aus 95 % Isooctan und 5 % Heptan. Ein verzweigtes Molekül wie Isooctan siedet mit etwa 99 °C deutlich niedriger als unverzweigtes Octan mit etwa 126 °C.",
			rule: "Isomere haben dieselbe Summenformel, aber eine andere Struktur. Verzweigte Isoalkane sieden niedriger; Isooctan ist besonders klopffest (Oktanzahl 100).",
			formulas: [
				{ name: "Isomere von C₄H₁₀", html: "Butan (unverzweigt, etwa −1 °C) · Isobutan (verzweigt, etwa −12 °C)", quantities: "gleiche Summenformel" },
				{ name: "Oktanzahl", html: "Isooctan = 100 · Heptan = 0", quantities: "Maß für die Klopffestigkeit" },
			],
			quiz: { q: "Was haben Butan und Isobutan gemeinsam?", right: "Die Summenformel C₄H₁₀", wrong: ["Die Siedetemperatur", "Die Strukturformel"], why: "Sie sind Isomere: gleiche Formel, andere Struktur." },
			lab: isomerLab,
			exercises: [
				choicePool("isomere", "Gleiche Summenformel, andere Struktur", [
					{ q: "Was sind Isomere?", right: "Stoffe mit gleicher Summenformel und unterschiedlicher Struktur", wrong: ["Stoffe mit gleicher Struktur", "Stoffe mit gleichem Namen"], why: "Die Atome sind anders angeordnet." },
					{ q: "Welche Formel hat Isobutan?", right: "C₄H₁₀", wrong: ["C₃H₈", "C₄H₈"], why: "Wie Butan, nur verzweigt." },
					{ q: "Ab welchem Alkan gibt es Isomere?", right: "Ab Butan", wrong: ["Ab Methan", "Ab Decan"], why: "Erst ab vier Kohlenstoffatomen ist eine Verzweigung möglich." },
				], [
					{ q: "Warum gibt es von Propan kein verzweigtes Isomer?", right: "Bei drei Kohlenstoffatomen ergibt jede Anordnung wieder dieselbe Kette.", wrong: ["Weil Propan ein Gas ist", "Weil Propan Sauerstoff enthält"], why: "Eine Verzweigung braucht ein viertes Kohlenstoffatom." },
					{ q: "Woran erkennst du im Namen „2‑Methylpropan“ eine Verzweigung?", right: "Am Kohlenstoffatom 2 der Propankette hängt eine Methylgruppe.", wrong: ["An der Zahl 2 für zwei Moleküle", "Gar nicht"], why: "Der Name beschreibt die Struktur." },
					{ q: "Haben Pentan und Neopentan dieselbe Molekülmasse?", right: "Ja, beide sind C₅H₁₂.", wrong: ["Nein, Neopentan ist schwerer.", "Nein, Pentan hat mehr Atome."], why: "Gleiche Summenformel, gleiche Atome." },
				]),
				choicePool("isomer-eigenschaften", "Verzweigt: niedrigere Siedetemperatur", [
					{ q: "Welches Isomer siedet niedriger: Butan oder Isobutan?", right: "Isobutan", wrong: ["Butan", "Beide gleich"], why: "Verzweigte Moleküle ziehen sich schwächer an." },
					{ q: "Wozu nutzt man Isobutan im Kühlschrank?", right: "Als Kältemittel", wrong: ["Als Treibstoff", "Als Kleber"], why: "Es verdampft leicht und nimmt dabei Wärme auf." },
					{ q: "Welcher Stoff hat die Oktanzahl 100?", right: "Isooctan", wrong: ["Heptan", "Methan"], why: "Er ist der Bezugsstoff für Klopffestigkeit." },
				], [
					{ q: "Warum hat ein verzweigtes Molekül eine niedrigere Siedetemperatur?", right: "Es ist kompakter, die Moleküle berühren sich weniger und ziehen sich schwächer an.", wrong: ["Es hat weniger Atome.", "Es ist schwerer."], why: "Die Anziehung hängt von der Kontaktfläche ab." },
					{ q: "Warum mischt man Benzin verzweigte Kohlenwasserstoffe bei?", right: "Sie sind klopffest; der Motor läuft gleichmäßiger.", wrong: ["Weil sie billiger riechen", "Damit Benzin fest wird"], why: "Klopfen schadet dem Motor." },
					{ q: "Neopentan ist bei 20 °C gasförmig, Pentan flüssig. Was zeigt das?", right: "Die Struktur beeinflusst die Eigenschaften, nicht nur die Summenformel.", wrong: ["Neopentan hat weniger Kohlenstoffatome.", "Das ist ein Messfehler."], why: "Beide sind C₅H₁₂." },
				]),
				{
					id: "oktanzahl",
					make: (rng, level) => {
						if (level === 1) {
							const iso = rng.pick([80, 85, 90, 92, 95, 98]);
							return numberTask(level, {
								prompt: `Ein Testgemisch aus ${iso} % Isooctan und ${100 - iso} % Heptan klopft genauso wie ein Benzin. Welche Oktanzahl hat das Benzin?`,
								given: [`${iso} % Isooctan`, `${100 - iso} % Heptan`],
								hint: "Oktanzahl = Anteil Isooctan in Prozent",
								answer: iso,
								unit: "",
								digits: 0,
								label: "Oktanzahl",
								steps: ["Die Oktanzahl ist der Isooctan-Anteil des gleichwertigen Gemischs.", `${iso} % Isooctan`, `<strong>${iso}</strong>`],
								slips: [{ value: 100 - iso, hint: "Die Oktanzahl gibt den Anteil Isooctan an, nicht den Anteil Heptan." }],
							});
						}
						const octane = rng.pick([91, 95, 98]);
						return numberTask(level, {
							prompt: `Ein Benzin hat die Oktanzahl ${octane}. Wie viel Prozent Heptan enthält das Testgemisch, das genauso klopft?`,
							given: [`Oktanzahl ${octane}`],
							hint: "",
							answer: 100 - octane,
							unit: "%",
							digits: 0,
							steps: [`Isooctan: ${octane} %`, `100 % − ${octane} %`, `<strong>${100 - octane} %</strong>`],
							slips: [{ value: octane, hint: "Gefragt ist der Rest neben dem Isooctan." }],
						});
					},
				},
			],
			done: "Du beschreibst Isoalkane und vergleichst Eigenschaften und Verwendung von Isomeren.",
		},
		{
			id: "alkene",
			title: "Alkene: Kohlenwasserstoffe mit Doppelbindung",
			subtitle: "Stelle Struktur- und Summenformeln der Alkene auf und beschreibe ihre Eigenschaften.",
			section: "2.2",
			tracks: ["M"],
			why: "Ethen lässt Bananen reifen und ist der Grundstoff für die meisten Plastiktüten. Seine Doppelbindung macht es so vielseitig.",
			text: [
				"<strong>Alkene</strong> haben zwischen zwei Kohlenstoffatomen eine <strong>Doppelbindung</strong> (C=C). Dafür fehlen zwei Wasserstoffatome: Die allgemeine Summenformel ist <strong>CₙH₂ₙ</strong>. Ihre Namen enden auf <strong>-en</strong>: Ethen, Propen, Buten, Penten, Hexen.",
				"<strong>Ethen</strong> (C₂H₄) ist das einfachste Alken: ein farbloses, süßlich riechendes, brennbares Gas. Früchte geben es als Reifegas ab. In der Industrie ist es der Ausgangsstoff für Polyethylen.",
				"Die Doppelbindung macht Alkene <strong>reaktionsfreudiger</strong> als Alkane: Andere Atome können sich an sie anlagern. Daran erkennt man sie: Alkene <strong>entfärben Bromwasser</strong>, Alkane nicht (Lehrerversuch, Brom ist giftig). Wie Alkane sind Alkene brennbar und lösen sich nicht in Wasser.",
			],
			example: "Propen hat 3 Kohlenstoffatome. Mit CₙH₂ₙ: 2 · 3 = 6, also C₃H₆. Propan hat dagegen C₃H₈: Die Doppelbindung kostet zwei Wasserstoffatome. Gibt man Propen in Bromwasser, verschwindet die braune Farbe.",
			rule: "Alkene haben eine C=C-Doppelbindung, die Formel CₙH₂ₙ und die Endung -en. Sie sind reaktionsfreudiger als Alkane und entfärben Bromwasser.",
			formulas: [
				{ name: "Alkene", html: "C<sub>n</sub>H<sub>2n</sub>", quantities: "Ethen C₂H₄, Propen C₃H₆, Buten C₄H₈" },
				{ name: "Nachweis der Doppelbindung", html: "Bromwasser wird entfärbt", quantities: "Alkane: keine Entfärbung" },
			],
			quiz: { q: "Wie lautet die Summenformel von Buten?", right: "C₄H₈", wrong: ["C₄H₁₀", "C₄H₆"], why: "Alkene: CₙH₂ₙ, 2 · 4 = 8." },
			lab: alkeneLab,
			exercises: [
				{
					id: "alken-formel",
					make: (rng, level) => {
						const n = rng.int(2, 6);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Wie viele Wasserstoffatome hat ${ALKENE_NAMES[n - 2]} mit ${n} Kohlenstoffatomen?`,
								given: [`n = ${n}`, "Alken"],
								hint: "Alkene: CₙH₂ₙ",
								answer: 2 * n,
								unit: "",
								digits: 0,
								label: "H-Atome",
								steps: ["Setze n in 2 · n ein.", `2 · ${n}`, `<strong>${2 * n}</strong>`],
								slips: [{ value: 2 * n + 2, hint: "Das wäre das Alkan; die Doppelbindung kostet zwei Wasserstoffatome." }],
							});
						}
						return numberTask(level, {
							prompt: `Ein Alken hat ${2 * n} Wasserstoffatome. Wie viele Kohlenstoffatome hat es?`,
							given: [`${2 * n} H-Atome`, "Alken"],
							hint: "",
							answer: n,
							unit: "",
							digits: 0,
							label: "C-Atome",
							steps: [`2 · n = ${2 * n}`, `n = ${2 * n} : 2`, `<strong>${n}</strong> (${ALKENE_NAMES[n - 2]})`],
							slips: [{ value: n - 1, hint: "Für ein Alken gilt CₙH₂ₙ, nicht CₙH₂ₙ₊₂." }],
						});
					},
				},
				choicePool("alken-bau", "Doppelbindung, CₙH₂ₙ, Endung -en", [
					{ q: "Welche Bindung hat jedes Alken?", right: "Eine Doppelbindung zwischen zwei Kohlenstoffatomen", wrong: ["Nur Einfachbindungen", "Eine Bindung zu Sauerstoff"], why: "Das unterscheidet Alkene von Alkanen." },
					{ q: "Welche Endung haben Alkene?", right: "-en", wrong: ["-an", "-ol"], why: "Ethen, Propen, Buten …" },
					{ q: "Was ist die Formel von Ethen?", right: "C₂H₄", wrong: ["C₂H₆", "CH₄"], why: "2 · 2 = 4 Wasserstoffatome." },
				], [
					{ q: "Warum hat ein Alken zwei Wasserstoffatome weniger als das Alkan mit gleich vielen Kohlenstoffatomen?", right: "Die Doppelbindung belegt je eine Bindung der beiden Kohlenstoffatome.", wrong: ["Weil Alkene kleiner sind", "Weil Wasserstoff verdampft"], why: "Jedes C-Atom hat trotzdem vier Bindungen." },
					{ q: "Welches Alkan hat genauso viele Wasserstoffatome wie Hexen (C₆H₁₂)?", right: "Pentan (C₅H₁₂)", wrong: ["Hexan (C₆H₁₄)", "Butan (C₄H₁₀)"], why: "Beide haben 12 H-Atome." },
					{ q: "Gibt es ein Alken mit nur einem Kohlenstoffatom?", right: "Nein, eine Doppelbindung braucht zwei Kohlenstoffatome.", wrong: ["Ja, Methen", "Ja, Methan"], why: "Das kleinste Alken ist Ethen." },
				]),
				choicePool("alken-eigenschaften", "Doppelbindung: reaktionsfreudig", [
					{ q: "Woran erkennt man ein Alken im Versuch?", right: "Es entfärbt Bromwasser.", wrong: ["Es färbt Iodlösung blau.", "Es trübt Kalkwasser ohne Verbrennung."], why: "Brom lagert sich an die Doppelbindung an." },
					{ q: "Wozu dient Ethen bei Früchten?", right: "Als Reifegas", wrong: ["Als Schutz vor Schimmel", "Als Farbstoff"], why: "Eine reife Banane lässt Äpfel daneben schneller reifen." },
					{ q: "Woraus stellt man Polyethylen her?", right: "Aus Ethen", wrong: ["Aus Methan", "Aus Ethanol"], why: "Viele Ethenmoleküle verbinden sich zu langen Ketten." },
				], [
					{ q: "Warum ist ein Alken reaktionsfreudiger als ein Alkan?", right: "An die Doppelbindung können sich andere Atome anlagern.", wrong: ["Weil es Sauerstoff enthält", "Weil es flüssig ist"], why: "Die Doppelbindung öffnet sich bei Reaktionen." },
					{ q: "Warum führt man den Bromwasserversuch nur als Lehrerversuch durch?", right: "Brom ist giftig und ätzend.", wrong: ["Weil er langweilig ist", "Weil Alkene explodieren"], why: "Gefahrstoffe bestimmen, wer experimentiert." },
					{ q: "Bromwasser bleibt mit einem Kohlenwasserstoff braun. Was folgt?", right: "Er hat keine Doppelbindung, wahrscheinlich ein Alkan.", wrong: ["Es ist sicher Ethen.", "Er enthält Brom."], why: "Nur Doppelbindungen entfärben Bromwasser." },
				]),
			],
			done: "Du stellst Formeln der Alkene auf und beschreibst, was die Doppelbindung bewirkt.",
		},
	],
);
