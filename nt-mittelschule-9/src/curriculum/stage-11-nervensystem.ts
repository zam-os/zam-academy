import { fmt } from "../exercises/format";
import {
	DAMAGE,
	DANGERS,
	NEURON_PARTS,
	PATH_STEPS,
	REACTIONS,
	SAFEGUARDS,
	SITUATIONS,
	STIMULI,
	protects,
	retention,
	rulerTime,
} from "../lab/biology";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const pathLab: LabDefinition = {
	kind: "nerve-path",
	title: "Vom Reiz zur Reaktion",
	intro: "Verfolge, wie eine Information durch das Nervensystem läuft, oder schau dir eine Nervenzelle genauer an.",
	params: [
		select("view", "Ansicht", ["Weg einer Information", "eine Nervenzelle"]),
		{ ...select("s", "Reiz", STIMULI.map((s) => s.name)), showIf: (v) => v.view === 0 },
		{ ...slider("step", "Station", 0, 5, 0, ""), showIf: (v) => v.view === 0 },
		{ ...select("part", "Teil der Nervenzelle", NEURON_PARTS.map((p) => p.name)), showIf: (v) => v.view === 1 },
	],
	readouts: [
		{ key: "station", label: "Station", emphasis: true, compute: (v) => (v.view === 0 ? PATH_STEPS[v.step].name : NEURON_PARTS[v.part].name) },
		{ key: "text", label: "Was geschieht", compute: (v) => (v.view === 0 ? PATH_STEPS[v.step].text : NEURON_PARTS[v.part].job || "–") },
		{ key: "example", label: "Im Beispiel", compute: (v) => {
			if (v.view === 1 || !v.s) return "–";
			const s = STIMULI[v.s];
			return v.step <= 1 ? s.sense : v.step === 5 ? s.reaction : "elektrische Signale in Nervenfasern";
		} },
	],
	goals: [
		goal("green", "Verfolge „Die Ampel wird grün“ bis zur Reaktion.", (v) => v.view === 0 && v.s === 1 && v.step === 5),
		goal("brain", "Zeige bei einem Reiz die Station, an der entschieden wird, was zu tun ist.", (v) => v.view === 0 && v.s > 0 && v.step === 3),
		goal("synapse", "Finde den Teil der Nervenzelle, der das Signal an die nächste Zelle weitergibt.", (v) => v.view === 1 && v.part === 4),
	],
};

const reflexLab: LabDefinition = {
	kind: "reflex",
	title: "Reflex oder bewusste Reaktion?",
	intro: "Wähle eine Reaktion. Beim Linealtest lässt jemand ein Lineal fallen, und du fängst es; aus der Fallstrecke folgt deine Reaktionszeit.",
	params: [
		select("r", "Reaktion", REACTIONS.map((r) => r.name)),
		{ ...slider("cm", "Fallstrecke des Lineals", 5, 30, 15, "cm"), showIf: (v) => v.r === 3 },
	],
	readouts: [
		{ key: "centre", label: "verarbeitet in", emphasis: true, compute: (v) => REACTIONS[v.r].centre || "–" },
		{ key: "conscious", label: "bewusst?", compute: (v) => (!v.r ? "–" : REACTIONS[v.r].conscious ? "ja, über das Großhirn" : "nein: Reflex") },
		{ key: "time", label: "Reaktionszeit", compute: (v) => (v.r === 3 ? fmt(rulerTime(v.cm), 2) + " s" : REACTIONS[v.r].time || "–") },
	],
	goals: [
		goal("knee", "Zeige einen Reflex, der im Rückenmark verschaltet wird.", (v) => v.r === 1),
		goal("ruler", "Fange das Lineal nach 20 cm: Wie lang war deine Reaktionszeit?", (v) => v.r === 3 && v.cm === 20),
		goal("eye", "Zeige den Reflex, der dein Auge schützt.", (v) => v.r === 2),
	],
};

const vegetativeLab: LabDefinition = {
	kind: "vegetative",
	title: "Sympathikus und Parasympathikus",
	intro: "Wähle eine Situation. Das vegetative Nervensystem stellt den Körper ein, ohne dass du es willst.",
	params: [select("s", "Situation", SITUATIONS.map((s) => s.name))],
	readouts: [
		{ key: "system", label: "überwiegt", emphasis: true, compute: (v) => SITUATIONS[v.s].system || "–" },
		{ key: "heart", label: "Herzschläge pro Minute (Beispiel)", digits: 0, compute: (v) => SITUATIONS[v.s].heart },
		{ key: "breath", label: "Atmung", compute: (v) => SITUATIONS[v.s].breath || "–" },
		{ key: "digestion", label: "Verdauung", compute: (v) => SITUATIONS[v.s].digestion || "–" },
		{ key: "pupils", label: "Pupillen", compute: (v) => SITUATIONS[v.s].pupils || "–" },
	],
	goals: [
		goal("rest", "Finde die Situation, in der der Parasympathikus überwiegt.", (v) => v.s === 1),
		goal("fast", "Bring das Herz auf über 150 Schläge pro Minute.", (v) => SITUATIONS[v.s].heart > 150),
		goal("stress", "Zeige: Auch Angst ohne Bewegung hemmt die Verdauung.", (v) => v.s === 2),
	],
};

const memoryLab: LabDefinition = {
	kind: "memory",
	title: "Lernen und Vergessen",
	intro: "Stelle ein, wie du Vokabeln lernst, und schau, wie viel du nach einigen Tagen noch weißt. Das Modell vereinfacht stark; die Richtung stimmt mit Lernstudien überein.",
	params: [
		{ ...select("att", "Aufmerksamkeit", ["abgelenkt (Handy nebenbei)", "aufmerksam"]), value: 1 },
		slider("reps", "Wiederholungen", 0, 4, 0, ""),
		select("spaced", "Verteilung", ["alles am Stück", "verteilt auf mehrere Tage"]),
		slider("days", "Tage danach", 0, 30, 0, ""),
	],
	readouts: [
		{ key: "kept", label: "noch gewusst", unit: "%", digits: 0, emphasis: true, compute: (v) => retention(v.att, v.reps, v.spaced, v.days) },
		{ key: "store", label: "Speicher", compute: (v) => (!v.att ? "gelangt nicht über das sensorische Gedächtnis hinaus" : v.reps >= 2 && v.spaced ? "Langzeitgedächtnis: gut verankert" : "Kurzzeitgedächtnis: wird schnell vergessen") },
	],
	goals: [
		goal("lost", "Zeige: Ohne Aufmerksamkeit helfen auch zwei Wiederholungen nicht.", (v) => v.att === 0 && v.reps >= 2),
		goal("forget", "Zeige, wie viel nach einer Woche ohne Wiederholung übrig ist (fast nichts).", (v) => v.att === 1 && v.reps === 0 && v.days >= 7),
		goal("keep", "Lerne so, dass du nach 30 Tagen noch mindestens die Hälfte weißt.", (v) => v.days === 30 && retention(v.att, v.reps, v.spaced, v.days) >= 50),
	],
};

const protectLab: LabDefinition = {
	kind: "nerve-protection",
	title: "Das Nervensystem schützen",
	intro: "Wähle eine Gefahr und eine Schutzmaßnahme. Passt sie, ist das Nervensystem geschützt.",
	params: [select("d", "Gefahr", DANGERS), select("m", "Maßnahme", SAFEGUARDS)],
	readouts: [
		{ key: "damage", label: "mögliche Folge", emphasis: true, compute: (v) => DAMAGE[v.d] || "–" },
		{ key: "safe", label: "geschützt?", compute: (v) => (!v.d ? "–" : protects(v.d, v.m) ? "ja: Diese Maßnahme schützt." : "nein: passende Maßnahme suchen") },
	],
	goals: [
		goal("helmet", "Schütze das Gehirn beim Radfahren.", (v) => v.d === 1 && protects(1, v.m)),
		goal("spine", "Schütze das Rückenmark beim Baden.", (v) => v.d === 2 && protects(2, v.m)),
		goal("noise", "Schütze die Hörsinneszellen vor Dauerlärm.", (v) => v.d === 3 && protects(3, v.m)),
	],
};

export const STAGE_NERVENSYSTEM = makeStage(
	{
		id: "nervensystem",
		stageNumber: 11,
		title: "Nervensystem",
		subtitle: "Aufbau, Reflexe, vegetatives Nervensystem, Gedächtnis und Schutz",
		icon: "🧠",
		accent: "#a83a6b",
		badgeTitle: "Nervensystem-Expertin und Nervensystem-Experte",
		lehrplanLabel: "NT9 · 4.4 Informationsaufnahme und -verarbeitung beim Menschen",
	},
	[
		{
			id: "nervensystem",
			title: "Aufbau und Funktion des Nervensystems",
			subtitle: "Beschreibe mit Modellen Aufbau und Funktion des Nervensystems und benenne seine Bestandteile.",
			section: "4.4",
			why: "Die Ampel wird grün, und du fährst los. Zwischen dem Licht und deinem Fuß auf dem Pedal liegt eine Kette von Signalen durch dein Nervensystem.",
			text: [
				"Das <strong>Zentralnervensystem</strong> (ZNS) besteht aus <strong>Gehirn</strong> und <strong>Rückenmark</strong>. Das <strong>periphere Nervensystem</strong> sind die Nerven, die den ganzen Körper durchziehen: <strong>sensorische Nerven</strong> leiten Signale von den Sinnesorganen zum ZNS, <strong>motorische Nerven</strong> leiten Befehle vom ZNS zu den Muskeln.",
				"Bausteine sind die <strong>Nervenzellen</strong>. Ihre <strong>Dendriten</strong> nehmen Signale auf, der <strong>Zellkörper</strong> mit Zellkern verarbeitet sie, die lange <strong>Nervenfaser</strong> (Axon) leitet sie als elektrische Signale weiter, oft mit bis zu 100 m pro Sekunde. An den <strong>Endknöpfchen</strong> geben Überträgerstoffe das Signal über einen winzigen Spalt, die <strong>Synapse</strong>, an die nächste Zelle weiter.",
				"<strong>Reizleitung und Verarbeitung</strong>: Reiz → Sinneszellen wandeln ihn in elektrische Signale um → sensorische Nerven → Gehirn verarbeitet und entscheidet → Rückenmark und motorische Nerven → Muskeln reagieren. Das <strong>Großhirn</strong> ist zuständig für Denken, Bewusstsein und bewusste Bewegungen, das <strong>Kleinhirn</strong> für Gleichgewicht und fein abgestimmte Bewegungen, der <strong>Hirnstamm</strong> für lebenswichtige Vorgänge wie Atmung und Herzschlag.",
			],
			example: "Ein Ball fliegt auf dich zu. Lichtsinneszellen im Auge melden ihn, der Sehnerv leitet das Signal zum Gehirn. Das Großhirn erkennt den Ball und schickt über Rückenmark und motorische Nerven den Befehl an die Armmuskeln. Bei 100 m pro Sekunde braucht ein Signal für 1 m Nervenfaser nur 1 : 100 = 0,01 s, also 10 Millisekunden.",
			rule: "ZNS: Gehirn und Rückenmark; peripheres Nervensystem: sensorische und motorische Nerven. Nervenzelle: Dendriten, Zellkörper, Nervenfaser, Endknöpfchen mit Synapse. Reiz → Sinneszelle → sensorischer Nerv → Gehirn → motorischer Nerv → Muskel.",
			formulas: [
				{ name: "Reiz-Reaktions-Kette", html: "Reiz → Sinneszellen → sensorische Nerven → Gehirn → motorische Nerven → Muskeln", quantities: "" },
				{ name: "Nervenzelle", html: "Dendriten → Zellkörper → Nervenfaser → Endknöpfchen (Synapse)", quantities: "Signal läuft in eine Richtung" },
			],
			quiz: { q: "Was gehört zum Zentralnervensystem?", right: "Gehirn und Rückenmark", wrong: ["die Nerven im Arm", "Auge und Ohr"], why: "Alles andere ist peripheres Nervensystem oder Sinnesorgan." },
			lab: pathLab,
			exercises: [
				choicePool("bausteine-nerven", "ZNS: Gehirn und Rückenmark · Nervenzelle: Dendrit, Zellkörper, Faser, Endknöpfchen", [
					{ q: "Welche Nerven leiten Befehle zu den Muskeln?", right: "motorische Nerven", wrong: ["sensorische Nerven", "Sehnerven"], why: "Sensorische Nerven leiten zum ZNS hin." },
					{ q: "Welcher Teil der Nervenzelle nimmt Signale auf?", right: "die Dendriten", wrong: ["die Endknöpfchen", "die Nervenfaser"], why: "Sie sind verzweigt wie ein Baum." },
					{ q: "Welcher Hirnteil steuert das Gleichgewicht?", right: "das Kleinhirn", wrong: ["das Großhirn", "das Rückenmark"], why: "Es stimmt Bewegungen fein ab." },
				], [
					{ q: "Was geschieht an einer Synapse?", right: "Überträgerstoffe geben das Signal über einen winzigen Spalt an die nächste Zelle.", wrong: ["Das Signal wird gespeichert.", "Die Nervenzelle teilt sich."], why: "So sind Nervenzellen verbunden." },
					{ q: "Warum fühlt ein Mensch mit verletztem Rückenmark seine Beine nicht mehr?", right: "Signale aus den Beinen erreichen das Gehirn nicht mehr.", wrong: ["Weil die Beine keine Sinneszellen haben", "Weil das Großhirn verletzt ist"], why: "Das Rückenmark ist die Hauptleitung." },
					{ q: "Was tun Sinneszellen?", right: "Sie wandeln Reize in elektrische Signale um.", wrong: ["Sie bewegen Muskeln.", "Sie speichern Erinnerungen."], why: "Am Anfang jeder Reiz-Reaktions-Kette." },
				]),
				{
					id: "leitung",
					make: (rng, level) => {
						if (level === 1) {
							const v = rng.pick([50, 80, 100]);
							const s = rng.pick([1, 2]);
							return numberTask(level, {
								prompt: `Ein Signal läuft mit ${v} m pro Sekunde durch eine ${s} m lange Nervenbahn. Wie viele Millisekunden braucht es?`,
								given: [`${v} m/s`, `${s} m`],
								hint: "Zeit = Weg : Geschwindigkeit; 1 s = 1000 ms",
								answer: (s / v) * 1000,
								unit: "ms",
								digits: 1,
								steps: [`${s} : ${v} = ${fmt(s / v, 3)} s`, `${fmt(s / v, 3)} · 1000`, `<strong>${fmt((s / v) * 1000, 1)} ms</strong>`],
								slips: [{ value: s / v, hint: "Das sind Sekunden; rechne in Millisekunden um." }],
							});
						}
						const v = rng.pick([60, 90, 120]);
						const s = rng.pick([1.8, 2.4]);
						return numberTask(level, {
							prompt: `Du trittst auf einen spitzen Stein. Das Signal läuft ${fmt(s, 1)} m vom Fuß zum Gehirn mit ${v} m pro Sekunde. Nach wie vielen Millisekunden kommt es an?`,
							given: [`${fmt(s, 1)} m`, `${v} m/s`],
							hint: "",
							answer: (s / v) * 1000,
							unit: "ms",
							digits: 1,
							steps: ["Zeit = Weg : Geschwindigkeit", `${fmt(s, 1)} : ${v} · 1000`, `<strong>${fmt((s / v) * 1000, 1)} ms</strong>`],
							slips: [{ value: s / v, hint: "Rechne Sekunden in Millisekunden um (· 1000)." }],
						});
					},
				},
				choicePool("weg", "Reiz → Sinneszelle → Nerv → Gehirn → Nerv → Muskel", [
					{ q: "Was steht am Anfang jeder Reiz-Reaktions-Kette?", right: "ein Reiz aus der Umwelt oder dem Körper", wrong: ["ein Muskel", "das Rückenmark"], why: "Er trifft auf Sinneszellen." },
					{ q: "Wo wird entschieden, wie du auf einen grünen Ampelschein reagierst?", right: "im Gehirn", wrong: ["im Auge", "im Fuß"], why: "Das Gehirn verarbeitet die Information." },
					{ q: "Wie werden Signale in Nervenfasern weitergeleitet?", right: "als elektrische Signale", wrong: ["als Schall", "als Licht"], why: "An den Synapsen helfen Überträgerstoffe." },
				], [
					{ q: "Warum reagierst du langsamer, wenn du abgelenkt bist?", right: "Das Gehirn muss mehrere Informationen gleichzeitig verarbeiten.", wrong: ["Weil die Nerven kürzer werden", "Weil die Muskeln schwächer sind"], why: "Die Verarbeitung dauert länger." },
					{ q: "Ein Ton erreicht dich und du drehst den Kopf. Welche Sinneszellen waren beteiligt?", right: "Hörsinneszellen im Ohr", wrong: ["Lichtsinneszellen im Auge", "Geschmackssinneszellen"], why: "Sie wandeln Schall in Signale um." },
					{ q: "Warum ist der Hirnstamm lebenswichtig?", right: "Er steuert Atmung und Herzschlag.", wrong: ["Er ist für das Rechnen zuständig.", "Er speichert Vokabeln."], why: "Diese Vorgänge laufen ohne dein Zutun." },
				]),
			],
			done: "Du beschreibst Aufbau und Funktion des Nervensystems und benennst seine Bestandteile.",
		},
		{
			id: "reflexe",
			title: "Reflexe: Schutz ohne Nachdenken",
			subtitle: "Erkläre Reflexe als Schutzmechanismen und grenze bewusste von unbewussten Handlungen ab.",
			section: "4.4",
			tracks: ["M"],
			why: "Bevor du merkst, dass die Herdplatte heiß ist, hast du die Hand schon weggezogen. Dein Körper hat ohne dich entschieden, zum Glück.",
			text: [
				"Ein <strong>Reflex</strong> ist eine unbewusste, sehr schnelle und immer gleich ablaufende Reaktion auf einen Reiz. Reflexe schützen den Körper: Der <strong>Lidschlussreflex</strong> schließt das Auge, wenn sich etwas nähert, der Hustenreflex befreit die Atemwege, der Rückziehreflex holt die Hand von heißen Gegenständen weg. Der <strong>Kniesehnenreflex</strong> hilft, beim Stolpern das Gleichgewicht zu halten.",
				"Der Weg eines Reflexes heißt <strong>Reflexbogen</strong>: Sinneszellen → sensorischer Nerv → Umschaltung im Rückenmark oder im Hirnstamm → motorischer Nerv → Muskel. Weil das Großhirn nicht beteiligt ist, ist der Weg kurz und die Reaktion schneller als jede bewusste Handlung. Erst danach meldet das Gehirn den Schmerz.",
				"Bei einer <strong>bewussten Handlung</strong> läuft das Signal bis ins Großhirn, wird dort erkannt und bewertet, und das Gehirn entscheidet. Das dauert länger, meist etwa 0,2 Sekunden oder mehr. Messen kannst du das mit dem Linealtest: Aus der Fallstrecke s folgt die Reaktionszeit t = √(2 · s : g) mit g ≈ 9,81 m/s².",
			],
			example: "Du fängst das fallende Lineal nach 20 cm. Reaktionszeit: t = √(2 · 0,20 m : 9,81 m/s²) ≈ 0,20 s. Der Kniesehnenreflex läuft dagegen in einem Bruchteil davon ab, weil er im Rückenmark umgeschaltet wird.",
			rule: "Reflexe sind unbewusst, schnell und gleichbleibend; sie schützen den Körper. Reflexbogen: Sinneszelle → sensorischer Nerv → Rückenmark (oder Hirnstamm) → motorischer Nerv → Muskel. Bewusste Handlungen laufen über das Großhirn und dauern länger.",
			formulas: [
				{ name: "Reflexbogen", html: "Sinneszelle → sensorischer Nerv → Rückenmark → motorischer Nerv → Muskel", quantities: "ohne Großhirn" },
				{ name: "Reaktionszeit (Linealtest)", html: "t = √(2 · s : g)", quantities: "s Fallstrecke in m, g ≈ 9,81 m/s²" },
			],
			quiz: { q: "Warum ist ein Reflex schneller als eine bewusste Handlung?", right: "Er wird im Rückenmark oder Hirnstamm umgeschaltet, ohne Umweg über das Großhirn.", wrong: ["Weil die Nerven dicker sind", "Weil man ihn vorher übt"], why: "Der Weg ist kürzer." },
			lab: reflexLab,
			exercises: [
				{
					id: "linealtest",
					make: (rng, level) => {
						if (level === 1) {
							const cm = rng.pick([10, 15, 20, 25]);
							return numberTask(level, {
								prompt: `Beim Linealtest fängst du das Lineal nach ${cm} cm. Berechne die Reaktionszeit mit t = √(2 · s : 9,81) (s in m).`,
								given: [`s = ${cm} cm = ${fmt(cm / 100, 2)} m`, "g ≈ 9,81 m/s²"],
								hint: "Erst 2 · s : 9,81, dann die Wurzel ziehen.",
								answer: rulerTime(cm),
								unit: "s",
								digits: 3,
								tolerance: 0.03,
								steps: [`2 · ${fmt(cm / 100, 2)} : 9,81 = ${fmt((2 * cm) / 100 / 9.81, 4)}`, `√${fmt((2 * cm) / 100 / 9.81, 4)}`, `<strong>≈ ${fmt(rulerTime(cm), 3)} s</strong>`],
								slips: [{ value: (2 * cm) / 100 / 9.81, hint: "Ziehe noch die Wurzel." }],
							});
						}
						const reflex = rng.pick([0.04, 0.05]);
						const conscious = rng.pick([0.2, 0.4]);
						return numberTask(level, {
							prompt: `Ein Rückziehreflex dauert ${fmt(reflex, 2)} s, eine bewusste Reaktion ${fmt(conscious, 2)} s. Wie viele Male schneller ist der Reflex?`,
							given: [`Reflex ${fmt(reflex, 2)} s`, `bewusst ${fmt(conscious, 2)} s`],
							hint: "",
							answer: conscious / reflex,
							unit: "",
							digits: 0,
							label: "Faktor",
							steps: ["Bewusste Zeit durch Reflexzeit.", `${fmt(conscious, 2)} : ${fmt(reflex, 2)}`, `<strong>${fmt(conscious / reflex, 0)}-mal</strong> so schnell`],
							slips: [{ value: conscious - reflex, hint: "Gefragt ist das Verhältnis, nicht der Unterschied." }],
						});
					},
				},
				choicePool("reflex-beispiele", "Reflex: unbewusst, schnell, gleich, schützt", [
					{ q: "Welche Reaktion ist ein Reflex?", right: "Das Augenlid schließt sich, wenn ein Insekt anfliegt.", wrong: ["Du schreibst eine Nachricht.", "Du entscheidest, ein Eis zu kaufen."], why: "Er läuft unbewusst ab." },
					{ q: "Wo wird der Kniesehnenreflex umgeschaltet?", right: "im Rückenmark", wrong: ["im Großhirn", "im Knie selbst"], why: "Der kurze Weg macht ihn schnell." },
					{ q: "Wozu dienen Reflexe?", right: "Sie schützen den Körper vor Gefahren.", wrong: ["Sie helfen beim Lernen von Vokabeln.", "Sie steuern bewusste Entscheidungen."], why: "Sie sind schneller als jedes Nachdenken." },
				], [
					{ q: "Warum spürst du den Schmerz an der heißen Herdplatte erst, nachdem die Hand schon weg ist?", right: "Der Reflex läuft über das Rückenmark, die Schmerzmeldung muss erst ins Gehirn.", wrong: ["Weil Hitze nicht weh tut", "Weil die Hand keine Sinneszellen hat"], why: "Reflex zuerst, Bewusstsein danach." },
					{ q: "Warum prüft eine Ärztin den Kniesehnenreflex mit einem Hämmerchen?", right: "Fehlt er, kann der Reflexbogen, z. B. Nerv oder Rückenmark, gestört sein.", wrong: ["Um die Knochen zu stärken", "Um das Knie zu kühlen"], why: "Ein einfacher Test des Nervensystems." },
					{ q: "Ist das Fangen eines Balls ein Reflex?", right: "Nein, es ist eine gelernte, bewusste Bewegung über das Großhirn.", wrong: ["Ja, weil es schnell geht", "Ja, weil es angeboren ist"], why: "Übung macht sie schneller, aber nicht unbewusst." },
				]),
				choicePool("reflexbogen", "Sinneszelle → sensorischer Nerv → Rückenmark → motorischer Nerv → Muskel", [
					{ q: "Welcher Teil fehlt im Reflexbogen?", right: "das Großhirn", wrong: ["der Muskel", "die Sinneszelle"], why: "Darum ist der Reflex unbewusst." },
					{ q: "Was leitet das Signal vom Rückenmark zum Muskel?", right: "ein motorischer Nerv", wrong: ["ein sensorischer Nerv", "das Blut"], why: "Motorisch heißt: zur Bewegung." },
					{ q: "Welcher Reflex wird im Hirnstamm umgeschaltet?", right: "der Lidschlussreflex", wrong: ["der Kniesehnenreflex", "das Fangen eines Lineals"], why: "Auge und Hirnstamm liegen nah beieinander." },
				], [
					{ q: "Was haben Reflex und bewusste Reaktion gemeinsam?", right: "Beide beginnen mit einem Reiz an Sinneszellen und enden an Muskeln.", wrong: ["Beide laufen über das Großhirn.", "Beide dauern gleich lang."], why: "Nur der Weg dazwischen unterscheidet sich." },
					{ q: "Warum wäre es gefährlich, wenn das Ausziehen der Hand von der Herdplatte bewusst entschieden werden müsste?", right: "Es dauerte länger, die Verbrennung würde schlimmer.", wrong: ["Weil das Gehirn Hitze nicht kennt", "Es wäre gar nicht gefährlich."], why: "Darum gibt es Schutzreflexe." },
					{ q: "Was unterscheidet einen Reflex von einer bewussten Handlung?", right: "Er läuft ohne Großhirn, schnell und immer gleich ab.", wrong: ["Er braucht mehr Zeit.", "Er ist immer erlernt."], why: "Bewusste Handlungen werden abgewogen." },
				]),
			],
			done: "Du erklärst Reflexe als Schutz und grenzt sie von bewussten Handlungen ab.",
		},
		{
			id: "vegetatives-nervensystem",
			title: "Das vegetative Nervensystem",
			subtitle: "Stelle Körperfunktionen dar, die das vegetative Nervensystem regelt.",
			section: "4.4",
			tracks: ["M"],
			why: "Dein Herz schlägt, du atmest, dein Essen wird verdaut, auch im Schlaf. Darum kümmert sich ein Teil deines Nervensystems, den du nicht steuern kannst.",
			text: [
				"Das <strong>vegetative Nervensystem</strong> regelt Lebensvorgänge, die nicht dem Willen unterliegen: <strong>Atmung</strong>, <strong>Herzschlag</strong>, Blutdruck, <strong>Verdauung</strong>, Körpertemperatur und Pupillenweite. Gesteuert wird es vom Hirnstamm und Zwischenhirn; seine Nerven reichen zu allen inneren Organen.",
				"Es hat zwei <strong>Gegenspieler</strong>. Der <strong>Sympathikus</strong> stellt den Körper auf Leistung ein, etwa bei Sport, Schreck oder Stress: Herzschlag und Atmung werden schneller, die Pupillen weit, die Muskeln besser durchblutet, die Verdauung wird gehemmt. Der <strong>Parasympathikus</strong> sorgt für Ruhe und Erholung: Herzschlag und Atmung werden langsamer, die Verdauung wird angeregt.",
				"Meist arbeiten beide zugleich, und je nach Lage überwiegt einer. Bei Dauerstress überwiegt der Sympathikus zu lange: Schlafprobleme, Magenbeschwerden und Erschöpfung können folgen. Pausen, Schlaf und Bewegung helfen, dass der Parasympathikus wieder zum Zug kommt.",
			],
			example: "Vor einer Prüfung schlägt das Herz schneller (etwa 110 Schläge pro Minute), der Mund wird trocken, der Magen kribbelt: Der Sympathikus überwiegt, die Verdauung ist gehemmt. Nach dem Mittagessen auf dem Sofa schlägt das Herz ruhig (etwa 60 Schläge pro Minute), der Darm arbeitet: Der Parasympathikus überwiegt.",
			rule: "Das vegetative Nervensystem regelt unwillkürlich Atmung, Herzschlag, Verdauung und mehr. Sympathikus: Leistung (Herz schneller, Verdauung gehemmt). Parasympathikus: Ruhe und Erholung (Herz langsamer, Verdauung angeregt). Sie sind Gegenspieler.",
			formulas: [
				{ name: "Sympathikus", html: "Herzschlag ↑ · Atmung ↑ · Pupillen weit · Verdauung ↓", quantities: "Leistung, Stress" },
				{ name: "Parasympathikus", html: "Herzschlag ↓ · Atmung ruhig · Pupillen eng · Verdauung ↑", quantities: "Ruhe, Erholung" },
			],
			quiz: { q: "Welcher Teil des vegetativen Nervensystems überwiegt beim Sprint?", right: "der Sympathikus", wrong: ["der Parasympathikus", "keiner"], why: "Er stellt den Körper auf Leistung ein." },
			lab: vegetativeLab,
			exercises: [
				{
					id: "puls",
					make: (rng, level) => {
						if (level === 1) {
							const beats = rng.pick([15, 18, 20, 28]);
							return numberTask(level, {
								prompt: `Du zählst ${beats} Herzschläge in 15 Sekunden. Wie viele Schläge pro Minute sind das?`,
								given: [`${beats} Schläge in 15 s`],
								hint: "1 Minute = 4 · 15 Sekunden",
								answer: beats * 4,
								unit: "Schläge pro Minute",
								digits: 0,
								steps: ["Eine Minute hat viermal 15 Sekunden.", `${beats} · 4`, `<strong>${beats * 4} Schläge pro Minute</strong>`],
								slips: [{ value: beats * 15, hint: "Multipliziere mit 4, nicht mit 15." }],
							});
						}
						const rest = rng.pick([60, 70, 80]);
						const sport = rng.pick([140, 160, 175]);
						return numberTask(level, {
							prompt: `Dein Ruhepuls ist ${rest} Schläge pro Minute, beim Sport ${sport}. Um wie viele Schläge pro Minute hat der Sympathikus den Herzschlag erhöht?`,
							given: [`Ruhe ${rest}`, `Sport ${sport}`],
							hint: "",
							answer: sport - rest,
							unit: "Schläge pro Minute",
							digits: 0,
							steps: ["Unterschied bilden.", `${sport} − ${rest}`, `<strong>${sport - rest} Schläge pro Minute</strong>`],
						});
					},
				},
				choicePool("gegenspieler", "Sympathikus: Leistung · Parasympathikus: Ruhe", [
					{ q: "Was regelt das vegetative Nervensystem?", right: "Atmung, Herzschlag und Verdauung", wrong: ["das Schreiben einer Nachricht", "das Lernen von Vokabeln"], why: "Vorgänge, die du nicht bewusst steuerst." },
					{ q: "Was bewirkt der Parasympathikus?", right: "Er beruhigt den Herzschlag und regt die Verdauung an.", wrong: ["Er macht die Pupillen weit.", "Er hemmt die Verdauung."], why: "Er ist für Ruhe und Erholung zuständig." },
					{ q: "Was passiert mit den Pupillen bei Schreck?", right: "Sie werden weit.", wrong: ["Sie werden eng.", "Sie bleiben gleich."], why: "Der Sympathikus überwiegt." },
				], [
					{ q: "Warum sollte man nicht direkt nach einem großen Essen einen Sprint laufen?", right: "Sympathikus und Parasympathikus stellen den Körper gegensätzlich ein; Verdauung und Leistung stören sich.", wrong: ["Weil Essen schwerer macht", "Weil der Parasympathikus die Beine lähmt"], why: "Beide sind Gegenspieler." },
					{ q: "Warum kann man vor Aufregung keinen Hunger haben?", right: "Der Sympathikus hemmt die Verdauung.", wrong: ["Weil der Magen schrumpft", "Weil der Parasympathikus überwiegt"], why: "Der Körper ist auf Leistung eingestellt." },
					{ q: "Was hilft bei Dauerstress, damit der Parasympathikus zum Zug kommt?", right: "Pausen, genug Schlaf und Bewegung", wrong: ["noch mehr Termine", "Energydrinks"], why: "Erholung braucht Ruhephasen." },
				]),
				choicePool("unwillkuerlich", "Unwillkürlich geregelt, aber beeinflussbar", [
					{ q: "Kannst du deinen Herzschlag direkt durch Willen anhalten?", right: "Nein, er wird vom vegetativen Nervensystem geregelt.", wrong: ["Ja, jederzeit", "Ja, aber nur im Schlaf"], why: "Unwillkürlich heißt: ohne Willen." },
					{ q: "Welcher Hirnteil steuert das vegetative Nervensystem mit?", right: "der Hirnstamm", wrong: ["das Kleinhirn", "die Netzhaut"], why: "Dort liegen Zentren für Atmung und Herzschlag." },
					{ q: "Welche Funktion kannst du teilweise bewusst beeinflussen?", right: "die Atmung", wrong: ["die Verdauung im Darm", "die Pupillenweite"], why: "Du kannst kurz die Luft anhalten, aber nicht beliebig lange." },
				], [
					{ q: "Warum hilft ruhiges, tiefes Atmen gegen Prüfungsangst?", right: "Es beruhigt das vegetative Nervensystem; der Parasympathikus gewinnt an Einfluss.", wrong: ["Weil es den Sympathikus verstärkt", "Weil es die Verdauung hemmt"], why: "Über die Atmung lässt sich der Körper etwas beruhigen." },
					{ q: "Warum steigt die Körpertemperatur beim Sport nicht ungebremst an?", right: "Das vegetative Nervensystem regelt Schwitzen und Hautdurchblutung.", wrong: ["Weil Muskeln keine Wärme erzeugen", "Weil man bewusst kühlt"], why: "Temperaturregelung läuft unwillkürlich." },
					{ q: "Was zeigt ein schneller Puls in Ruhe über längere Zeit?", right: "Er kann ein Zeichen für Stress oder Krankheit sein; ärztlich abklären.", wrong: ["Er ist immer ein Zeichen guter Fitness.", "Er hat nie eine Bedeutung."], why: "Der Ruhepuls zeigt, wie der Körper eingestellt ist." },
				]),
			],
			done: "Du stellst dar, wie das vegetative Nervensystem Herzschlag, Atmung und Verdauung regelt.",
		},
		{
			id: "gedaechtnis",
			title: "Gedächtnis und erfolgreiches Lernen",
			subtitle: "Erkläre mit einem Modell, wie das Gedächtnis Informationen verarbeitet und speichert, und leite Bedingungen für erfolgreiches Lernen ab.",
			section: "4.4",
			why: "Warum weißt du den Text eines Lieblingslieds nach Jahren noch, die Vokabeln von gestern aber nicht? Das Gedächtnis folgt Regeln, die du für dein Lernen nutzen kannst.",
			text: [
				"Das <strong>Mehrspeichermodell</strong> beschreibt drei Speicher. Das <strong>sensorische Gedächtnis</strong> (Ultrakurzzeitgedächtnis) hält alles, was die Sinne aufnehmen, für Bruchteile einer Sekunde bis wenige Sekunden. Nur, worauf du deine <strong>Aufmerksamkeit</strong> richtest, gelangt ins <strong>Kurzzeitgedächtnis</strong>. Es fasst nur etwa sieben Einheiten und hält sie für Sekunden bis Minuten.",
				"Ins <strong>Langzeitgedächtnis</strong> gelangt Information durch <strong>Wiederholen</strong>, <strong>Verknüpfen</strong> mit Bekanntem und Bedeutung oder Gefühle. Dort bleibt sie Jahre bis lebenslang; ihre Speicherfähigkeit ist sehr groß. Was nicht wiederholt wird, wird nach der <strong>Vergessenskurve</strong> schnell vergessen: anfangs viel, später weniger.",
				"<strong>Bedingungen für erfolgreiches Lernen</strong>: konzentriert und ohne Ablenkung lernen (Handy weg), in kleinen Portionen mit Pausen, über mehrere Tage <strong>verteilt</strong> wiederholen statt alles am Abend vorher, mit mehreren Sinnen lernen (lesen, sprechen, schreiben, zeichnen), sich selbst abfragen, genug schlafen (im Schlaf wird gefestigt), trinken und sich bewegen.",
			],
			example: "Ohne Wiederholung ist im Modell nach einem Tag nur noch etwa ein Drittel übrig, nach einer Woche fast nichts. Wer viermal verteilt über mehrere Tage wiederholt, weiß nach 30 Tagen noch etwa zwei Drittel. Viermal am Stück zu wiederholen hilft dagegen kaum.",
			rule: "Sensorisches Gedächtnis → (Aufmerksamkeit) → Kurzzeitgedächtnis → (Wiederholen, Verknüpfen) → Langzeitgedächtnis. Erfolgreich lernt, wer aufmerksam ist, verteilt wiederholt, Pausen macht, mehrere Sinne nutzt und genug schläft.",
			formulas: [
				{ name: "Mehrspeichermodell", html: "sensorisches Gedächtnis → Kurzzeitgedächtnis → Langzeitgedächtnis", quantities: "Sekundenbruchteile · Sekunden bis Minuten, etwa 7 Einheiten · Jahre" },
				{ name: "Lernregeln", html: "aufmerksam · verteilt wiederholen · Pausen · mehrere Sinne · Schlaf", quantities: "" },
			],
			quiz: { q: "Was ist nötig, damit Information vom sensorischen ins Kurzzeitgedächtnis gelangt?", right: "Aufmerksamkeit", wrong: ["Schlaf", "lautes Musikhören"], why: "Unbeachtetes ist nach Sekundenbruchteilen weg." },
			lab: memoryLab,
			exercises: [
				choicePool("speicher", "sensorisch → Kurzzeit → Langzeit", [
					{ q: "Wie viele Einheiten fasst das Kurzzeitgedächtnis ungefähr?", right: "etwa sieben", wrong: ["etwa tausend", "nur eine"], why: "Darum merkt man sich Telefonnummern in Gruppen." },
					{ q: "Welcher Speicher hält Informationen jahrelang?", right: "das Langzeitgedächtnis", wrong: ["das Kurzzeitgedächtnis", "das sensorische Gedächtnis"], why: "Dorthin gelangt nur, was wiederholt oder verknüpft wird." },
					{ q: "Was bringt Information ins Langzeitgedächtnis?", right: "Wiederholen und Verknüpfen mit Bekanntem", wrong: ["einmal schnell lesen", "Ablenkung"], why: "So wird sie verankert." },
				], [
					{ q: "Warum merkst du dir eine Handynummer leichter als 0151 23 45 67 als in einer Zahlenreihe?", right: "Gruppen sind weniger Einheiten für das Kurzzeitgedächtnis.", wrong: ["Weil Leerzeichen Information enthalten", "Weil das Langzeitgedächtnis Leerzeichen braucht"], why: "Etwa sieben Einheiten passen hinein." },
					{ q: "Warum erinnerst du dich an ein aufregendes Erlebnis besonders gut?", right: "Gefühle und Bedeutung helfen beim Speichern im Langzeitgedächtnis.", wrong: ["Weil das Kurzzeitgedächtnis größer wird", "Weil man es nie wiederholt"], why: "Was bedeutsam ist, wird besser verankert." },
					{ q: "Was zeigt die Vergessenskurve?", right: "Ohne Wiederholung vergisst man anfangs viel, später langsamer.", wrong: ["Man vergisst gleichmäßig jeden Tag gleich viel.", "Man vergisst nie etwas."], why: "Darum lohnt frühes Wiederholen." },
				]),
				{
					id: "vokabeln",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.pick([20, 30, 40, 50]);
							const p = rng.pick([30, 40, 60]);
							return numberTask(level, {
								prompt: `Du lernst ${n} Vokabeln und weißt am nächsten Tag noch ${p} %. Wie viele Vokabeln sind das?`,
								given: [`${n} Vokabeln`, `${p} % behalten`],
								hint: "Anzahl = Gesamtzahl · Prozent : 100",
								answer: (n * p) / 100,
								unit: "Vokabeln",
								digits: 0,
								steps: [`${p} % von ${n}`, `${n} · ${p} : 100`, `<strong>${(n * p) / 100} Vokabeln</strong>`],
							});
						}
						const n = rng.pick([40, 60]);
						const massed = rng.pick([10, 20]);
						const spaced = rng.pick([60, 70]);
						return numberTask(level, {
							prompt: `Zwei Lernende lernen je ${n} Vokabeln. Ana wiederholt alles am Abend vor dem Test und weiß nach zwei Wochen noch ${massed} %. Ben wiederholt verteilt über mehrere Tage und weiß noch ${spaced} %. Wie viele Vokabeln weiß Ben mehr?`,
							given: [`${n} Vokabeln`, `Ana ${massed} %`, `Ben ${spaced} %`],
							hint: "",
							answer: (n * (spaced - massed)) / 100,
							unit: "Vokabeln",
							digits: 0,
							steps: [`Ana: ${(n * massed) / 100}, Ben: ${(n * spaced) / 100}`, `${(n * spaced) / 100} − ${(n * massed) / 100}`, `<strong>${(n * (spaced - massed)) / 100} Vokabeln</strong>`],
							slips: [{ value: spaced - massed, hint: "Das ist der Unterschied in Prozentpunkten; rechne in Vokabeln um." }],
						});
					},
				},
				choicePool("lernregeln", "Aufmerksam, verteilt, mit Pausen, mit mehreren Sinnen, ausgeschlafen", [
					{ q: "Welche Lernweise ist am wirksamsten?", right: "über mehrere Tage verteilt wiederholen", wrong: ["alles am Abend vor der Prüfung", "nur einmal lesen"], why: "Verteiltes Wiederholen festigt das Langzeitgedächtnis." },
					{ q: "Was stört das Lernen am meisten?", right: "Ablenkung, z. B. durch Nachrichten auf dem Handy", wrong: ["eine kurze Pause", "ein Glas Wasser"], why: "Ohne Aufmerksamkeit erreicht nichts das Kurzzeitgedächtnis." },
					{ q: "Warum ist Schlaf für das Lernen wichtig?", right: "Im Schlaf wird Gelerntes gefestigt.", wrong: ["Weil man im Schlaf neue Vokabeln hört", "Schlaf ist dafür unwichtig."], why: "Das Gehirn sortiert und speichert." },
				], [
					{ q: "Warum hilft es, Vokabeln laut zu sprechen und aufzuschreiben?", right: "Mehrere Sinne schaffen mehr Verknüpfungen im Gedächtnis.", wrong: ["Weil das Kurzzeitgedächtnis dann größer wird", "Weil Schreiben müde macht"], why: "Mehr Wege führen zur Erinnerung." },
					{ q: "Warum ist sich selbst abfragen besser als nur nochmals lesen?", right: "Das Abrufen festigt die Erinnerung und zeigt Lücken.", wrong: ["Weil Lesen schadet", "Weil Abfragen schneller geht"], why: "Aktives Erinnern stärkt das Gedächtnis." },
					{ q: "Du hast eine Woche bis zur Prüfung. Welcher Plan passt zu den Lernregeln?", right: "jeden Tag 20 Minuten mit Pausen lernen und sich abfragen", wrong: ["am letzten Abend vier Stunden lernen", "nebenbei Videos schauen und lesen"], why: "Verteilt, aufmerksam, aktiv." },
				]),
			],
			done: "Du erklärst das Mehrspeichermodell und leitest Regeln für erfolgreiches Lernen ab.",
		},
		{
			id: "nervenschutz",
			title: "Das Nervensystem schützen",
			subtitle: "Beschreibe Gefährdungen des Nervensystems und leite Möglichkeiten zu seinem Schutz ab.",
			section: "4.4",
			why: "Ein verletztes Rückenmark heilt nicht wieder, eine kaputte Hörsinneszelle wächst nicht nach. Viele Schäden lassen sich mit einfachen Maßnahmen verhindern.",
			text: [
				"<strong>Körperliche Schäden</strong>: Stürze auf den Kopf führen zu Gehirnerschütterungen oder Hirnverletzungen. Ein Kopfsprung in flaches oder unbekanntes Wasser kann die Halswirbelsäule brechen und das Rückenmark verletzen: <strong>Querschnittslähmung</strong>. Nervenzellen im Gehirn und Rückenmark wachsen kaum nach; solche Schäden bleiben oft.",
				"<strong>Dauerbelastung durch Lärm</strong> zerstört Hörsinneszellen; Folgen sind Schwerhörigkeit und Ohrgeräusche (Tinnitus). Lärm setzt den Körper außerdem unter Stress. <strong>Dauerstress</strong>, Schlafmangel und Reizüberflutung beeinträchtigen Konzentration und Gedächtnis. <strong>Alkohol, Nikotin und andere Drogen</strong> wirken als Nervengifte und können abhängig machen; das junge Gehirn ist besonders empfindlich.",
				"<strong>Schutz</strong>: Helm beim Radfahren und Skaten, erst die Wassertiefe prüfen und mit den Füßen voran springen, Lautstärke über Kopfhörer begrenzen, Pausen vom Lärm und Gehörschutz bei Konzerten, feste Schlafzeiten, Pausen vom Bildschirm, Bewegung und Verzicht auf Drogen. Bei Verdacht auf eine Kopf- oder Rückenverletzung: nicht bewegen und Notruf 112.",
			],
			example: "Ein Radfahrer stürzt ohne Helm mit dem Kopf auf die Bordsteinkante: Gehirnerschütterung, im schlimmsten Fall eine bleibende Hirnverletzung. Mit Helm verteilt die Schale den Aufprall, der Schaum dämpft ihn. Der Helm schützt das Gehirn, das sich selbst kaum reparieren kann.",
			rule: "Das Nervensystem wird durch Unfälle, Lärm, Dauerstress, Schlafmangel und Drogen gefährdet; viele Schäden sind bleibend. Schutz: Helm, Füße voran ins unbekannte Wasser, Lautstärke begrenzen, Pausen und Schlaf, keine Drogen.",
			formulas: [
				{ name: "Gefahr → Schutz", html: "Sturz → Helm · flaches Wasser → Füße voran · Lärm → leiser, Pausen, Gehörschutz · Stress → Schlaf, Pausen, Bewegung", quantities: "" },
			],
			quiz: { q: "Warum soll man nie kopfüber in unbekanntes Wasser springen?", right: "Bei zu geringer Tiefe kann das Rückenmark verletzt werden: Querschnittslähmung.", wrong: ["Weil man dann nass wird", "Weil das Wasser zu kalt sein könnte"], why: "Rückenmarksschäden heilen meist nicht." },
			lab: protectLab,
			exercises: [
				choicePool("gefahren", "Unfälle, Lärm, Stress, Drogen", [
					{ q: "Was schützt beim Radfahren das Gehirn?", right: "ein Helm", wrong: ["eine Sonnenbrille", "Handschuhe"], why: "Er dämpft den Aufprall." },
					{ q: "Was kann Dauerlärm schädigen?", right: "die Hörsinneszellen im Ohr", wrong: ["die Zähne", "die Lunge"], why: "Sie wachsen nicht nach." },
					{ q: "Was tust du bei Verdacht auf eine Rückenverletzung?", right: "die Person nicht bewegen und den Notruf 112 wählen", wrong: ["die Person aufsetzen", "sie nach Hause bringen"], why: "Bewegung kann das Rückenmark weiter schädigen." },
				], [
					{ q: "Warum sind Schäden am Gehirn und Rückenmark oft bleibend?", right: "Nervenzellen dort wachsen kaum nach.", wrong: ["Weil sie keine Blutgefäße haben", "Weil sie zu klein sind"], why: "Darum ist Vorbeugen so wichtig." },
					{ q: "Warum ist Alkohol für Jugendliche besonders schädlich für das Nervensystem?", right: "Das Gehirn ist noch in Entwicklung und reagiert empfindlich.", wrong: ["Weil Jugendliche weniger Nerven haben", "Weil Alkohol nur auf Erwachsene wirkt"], why: "Auch das Risiko einer Abhängigkeit ist höher." },
					{ q: "Was zeigt ein Pfeifen im Ohr nach einem Konzert?", right: "Die Hörsinneszellen wurden überlastet; zu viel davon schädigt dauerhaft.", wrong: ["Das Ohr ist besonders gesund.", "Das Ohr hat sich an die Musik angepasst."], why: "Gehörschutz hilft." },
				]),
				choicePool("massnahmen", "Passende Maßnahme zur Gefahr", [
					{ q: "Welche Maßnahme schützt vor Gehörschäden durch Kopfhörer?", right: "Lautstärke begrenzen und Pausen machen", wrong: ["Kopfhörer nur nachts tragen", "lauter drehen, um Umgebungslärm zu übertönen"], why: "Dauer und Lautstärke bestimmen den Schaden." },
					{ q: "Was hilft gegen die Folgen von Dauerstress?", right: "feste Schlafzeiten, Pausen und Bewegung", wrong: ["mehr Bildschirmzeit am Abend", "weniger Schlaf"], why: "Das Nervensystem braucht Erholung." },
					{ q: "Wie springt man in Wasser, dessen Tiefe man nicht kennt?", right: "mit den Füßen voran, nachdem man die Tiefe geprüft hat", wrong: ["kopfüber mit Anlauf", "rückwärts mit dem Kopf zuerst"], why: "So schützt man Kopf und Halswirbelsäule." },
				], [
					{ q: "Eine Freundin spielt Musik stundenlang laut über Kopfhörer. Welcher Rat passt?", right: "leiser stellen und Pausen machen; bei Ohrgeräuschen zum Arzt", wrong: ["Ohrgeräusche ignorieren", "nur noch eine Seite nutzen"], why: "Hörschäden sind bleibend." },
					{ q: "Warum schützt ein Helm auch bei kurzen Wegen?", right: "Die meisten Stürze passieren unerwartet, auch auf kurzen Strecken.", wrong: ["Weil kurze Wege gefährlicher sind", "Ein Helm schützt nur bei langen Wegen."], why: "Ein Sturz kündigt sich nicht an." },
					{ q: "Warum gehören Bildschirmpausen zum Schutz des Nervensystems?", right: "Dauernde Reize verhindern Erholung und stören den Schlaf.", wrong: ["Weil Bildschirme radioaktiv sind", "Weil Bildschirme Nerven abschneiden"], why: "Pausen entlasten das Gehirn." },
				]),
				{
					id: "laerm",
					make: (rng, level) => {
						if (level === 1) {
							const h = rng.pick([2, 3, 4]);
							const days = rng.pick([5, 7]);
							return numberTask(level, {
								prompt: `Jemand hört ${h} Stunden am Tag laute Musik über Kopfhörer, an ${days} Tagen der Woche. Wie viele Stunden sind das pro Woche?`,
								given: [`${h} h pro Tag`, `${days} Tage`],
								hint: "Stunden pro Woche = Stunden pro Tag · Tage",
								answer: h * days,
								unit: "h",
								digits: 0,
								steps: ["Multiplizieren.", `${h} · ${days}`, `<strong>${h * days} h</strong>: Pausen und geringere Lautstärke schützen das Gehör.`],
							});
						}
						const need = rng.pick([9, 10]);
						const sleep = rng.pick([6, 7]);
						return numberTask(level, {
							prompt: `Jugendliche brauchen etwa ${need} Stunden Schlaf. Lena schläft unter der Woche (5 Nächte) nur ${sleep} Stunden. Wie viele Stunden Schlaf fehlen ihr pro Woche?`,
							given: [`Bedarf ${need} h`, `${sleep} h an 5 Nächten`],
							hint: "",
							answer: (need - sleep) * 5,
							unit: "h",
							digits: 0,
							steps: [`pro Nacht ${need} − ${sleep} = ${need - sleep} h`, `${need - sleep} · 5`, `<strong>${(need - sleep) * 5} h</strong>`],
							slips: [{ value: need - sleep, hint: "Das ist nur eine Nacht; es sind fünf." }],
						});
					},
				},
			],
			done: "Du beschreibst Gefahren für das Nervensystem und leitest Schutzmaßnahmen ab.",
		},
	],
);
