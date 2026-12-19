import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import {
	EXPERIMENTS,
	G,
	ROADS,
	acceleratedPath,
	acceleratedSpeed,
	deceleration,
	meanSpeed,
	stopping,
	toKmh,
	uniformPath,
} from "../lab/physics";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const uniformLab: LabDefinition = {
	kind: "uniform-motion",
	title: "Gleichförmig fahren",
	intro: "Stelle die Geschwindigkeit des Autos und die Zeit ein. Rechts siehst du das Weg-Zeit-, das Geschwindigkeit-Zeit- und das Beschleunigung-Zeit-Diagramm dieser Fahrt.",
	params: [slider("v", "Geschwindigkeit", 0, 30, 5, "m/s"), slider("t", "Zeit", 0, 20, 0, "s")],
	readouts: [
		{ key: "s", label: "zurückgelegter Weg", unit: "m", digits: 0, emphasis: true, compute: (v) => uniformPath(v.v, v.t) },
		{ key: "kmh", label: "Geschwindigkeit", unit: "km/h", digits: 1, compute: (v) => toKmh(v.v) },
		{ key: "a", label: "Beschleunigung", unit: "m/s²", digits: 0, compute: () => 0 },
	],
	goals: [
		goal("eighty", "Lass das Auto mit 10 m/s genau 80 m weit fahren.", (v) => v.v === 10 && uniformPath(v.v, v.t) === 80),
		goal("city", "Stelle die Geschwindigkeit ein, die 50 km/h am nächsten kommt.", (v) => v.v === 14),
		goal("quarter", "Lege in 10 s genau 250 m zurück.", (v) => v.t === 10 && uniformPath(v.v, v.t) === 250),
	],
};

const acceleratedLab: LabDefinition = {
	kind: "accelerated-motion",
	title: "Aus dem Stand beschleunigen",
	intro: "Das Fahrzeug startet aus dem Stand und beschleunigt gleichmäßig. Stelle die Beschleunigung und die Zeit ein und vergleiche die drei Diagramme mit der gleichförmigen Fahrt.",
	params: [slider("a", "Beschleunigung", 0.5, 5, 2, "m/s²", 0.5), slider("t", "Zeit", 0, 10, 0, "s", 0.5)],
	readouts: [
		{ key: "v", label: "Geschwindigkeit", unit: "m/s", digits: 1, emphasis: true, compute: (v) => acceleratedSpeed(v.a, v.t) },
		{ key: "kmh", label: "Geschwindigkeit", unit: "km/h", digits: 0, compute: (v) => toKmh(acceleratedSpeed(v.a, v.t)) },
		{ key: "s", label: "zurückgelegter Weg", unit: "m", digits: 1, compute: (v) => acceleratedPath(v.a, v.t) },
	],
	goals: [
		goal("bike", "Beschleunige mit 1 m/s² wie ein Radfahrer, bis er 6 m/s schnell ist.", (v) => v.a === 1 && acceleratedSpeed(v.a, v.t) === 6),
		goal("hundred-m", "Lege aus dem Stand genau 100 m zurück.", (v) => Math.abs(acceleratedPath(v.a, v.t) - 100) < 1e-9),
		goal("hundred-kmh", "Erreiche 100 km/h (rund 27,8 m/s) in höchstens 10 s.", (v) => toKmh(acceleratedSpeed(v.a, v.t)) >= 100),
	],
};

const dataLab: LabDefinition = {
	kind: "motion-data",
	title: "Geschwindigkeit aus Messwerten",
	intro: "Lichtschranken haben zu jeder halben Sekunde gemessen, wie weit ein Körper gekommen ist. Wähle zwei Zeitpunkte t₁ und t₂: Das Labor berechnet die mittlere Geschwindigkeit Δs : Δt dazwischen und zeichnet sie als Sekante ein.",
	params: [select("e", "Messreihe", EXPERIMENTS.map((x) => x.name)), slider("t1", "Zeitpunkt t₁", 0, 5, 0, "s", 0.5), slider("t2", "Zeitpunkt t₂", 0, 5, 1, "s", 0.5)],
	readouts: [
		{ key: "mean", label: "mittlere Geschwindigkeit Δs : Δt", emphasis: true, compute: (v) => (v.t2 > v.t1 ? fmt(meanSpeed(v.e, v.t1, v.t2), 2) + " m/s" : "Wähle t₂ später als t₁.") },
		{ key: "ds", label: "Δs", unit: "m", digits: 2, compute: (v) => EXPERIMENTS[v.e].s(v.t2) - EXPERIMENTS[v.e].s(v.t1) },
		{ key: "dt", label: "Δt", unit: "s", digits: 1, compute: (v) => v.t2 - v.t1 },
		{ key: "kind", label: "Art der Bewegung", compute: (v) => EXPERIMENTS[v.e].kind },
	],
	goals: [
		goal("toy", "Bestimme die Geschwindigkeit des Spielzeugautos aus zwei Messpunkten, die mindestens 2 s auseinanderliegen.", (v) => v.e === 0 && v.t2 - v.t1 >= 2),
		goal("cart", "Bestimme die mittlere Geschwindigkeit des Wagens zwischen 2 s und 4 s.", (v) => v.e === 1 && v.t1 === 2 && v.t2 === 4),
		goal("secant", "Finde beim Wagen zwei Zeitpunkte, zwischen denen die mittlere Geschwindigkeit genau 1,5 m/s beträgt.", (v) => v.e === 1 && v.t2 > v.t1 && Math.abs(meanSpeed(1, v.t1, v.t2) - 1.5) < 1e-9),
	],
};

const brakingLab: LabDefinition = {
	kind: "braking",
	title: "Reaktionsweg, Bremsweg, Anhalteweg",
	intro: "Ein Kind läuft auf die Straße. Bis zum Bremsen vergeht die Reaktionszeit, dann bremst das Auto mit a = μ · 9,81 m/s². Die Haftreibungszahlen μ sind gerundete Modellwerte.",
	params: [slider("v", "Anfangsgeschwindigkeit", 30, 130, 80, "km/h", 10), select("road", "Fahrbahn", ROADS.map((r) => `${r.name} (μ = ${String(r.mu).replace(".", ",")})`)), slider("tr", "Reaktionszeit", 0.5, 2, 1, "s", 0.5)],
	readouts: [
		{ key: "total", label: "Anhalteweg", unit: "m", digits: 1, emphasis: true, compute: (v) => stopping(v.v, v.road, v.tr).total },
		{ key: "reaction", label: "Reaktionsweg", unit: "m", digits: 1, compute: (v) => stopping(v.v, v.road, v.tr).reaction },
		{ key: "braking", label: "Bremsweg", unit: "m", digits: 1, compute: (v) => stopping(v.v, v.road, v.tr).braking },
		{ key: "a", label: "Bremsverzögerung", unit: "m/s²", digits: 2, compute: (v) => deceleration(v.road) },
	],
	goals: [
		goal("city", "Bestimme den Anhalteweg bei 50 km/h auf trockener Straße mit 1 s Reaktionszeit.", (v) => v.v === 50 && v.road === 0 && v.tr === 1),
		goal("double", "Stelle 100 km/h auf trockener Straße ein und vergleiche den Bremsweg mit dem bei 50 km/h.", (v) => v.v === 100 && v.road === 0),
		goal("snow", "Finde die höchste Geschwindigkeit, bei der du auf Schnee mit 1 s Reaktionszeit vor einem Hindernis in 40 m Entfernung anhältst.", (v) => v.road === 2 && v.tr === 1 && stopping(v.v, 2, 1).total <= 40 && stopping(v.v + 10, 2, 1).total > 40),
	],
};

export const STAGE_BEWEGUNGEN = makeStage(
	{
		id: "bewegungen",
		stageNumber: 9,
		title: "Lineare und beschleunigte Bewegungen",
		subtitle: "Bewegungsdiagramme, Geschwindigkeit, Beschleunigung und Bremsweg",
		icon: "🚗",
		accent: "#b4233c",
		badgeTitle: "Bewegungsprofi",
		lehrplanLabel: "NT M10 · 4.3 Lineare und beschleunigte Bewegungen",
	},
	[
		{
			id: "gleichfoermige-bewegung",
			title: "Gleichförmige Bewegung",
			subtitle: "Erstelle und lies Diagramme gleichförmiger Bewegungen und rechne mit v = Δs : Δt.",
			section: "4.3",
			why: "Ein Zug, der mit konstanter Geschwindigkeit fährt, legt in jeder Sekunde gleich viel Weg zurück. Mit einer Formel und einem Diagramm sagst du voraus, wann er ankommt.",
			text: [
				"Eine Bewegung auf gerader Bahn mit gleichbleibender Geschwindigkeit heißt <strong>gleichförmig geradlinig</strong>. In gleichen Zeitabschnitten Δt legt der Körper gleiche Wegabschnitte Δs zurück. Die <strong>Geschwindigkeit</strong> ist v = Δs : Δt, gemessen in m/s oder km/h. Umrechnung: 1 m/s = 3,6 km/h.",
				"Startet die Bewegung bei s = 0, gilt das <strong>Weg-Zeit-Gesetz</strong> s(t) = v · t. Im <strong>Weg-Zeit-Diagramm</strong> (t nach rechts, s nach oben) ist das eine Gerade durch den Ursprung; je steiler, desto schneller. Im <strong>Geschwindigkeit-Zeit-Diagramm</strong> ist es eine waagrechte Linie, denn v ändert sich nicht. Die Beschleunigung ist null: Im <strong>Beschleunigung-Zeit-Diagramm</strong> liegt die Linie auf der Zeitachse.",
				"Aus einem Weg-Zeit-Diagramm liest du die Geschwindigkeit als Steigung ab: Wähle zwei Punkte auf der Geraden und berechne Δs : Δt. Zum Beschreiben in Worten nennst du, ob der Körper steht, gleichförmig fährt oder schneller wird, und wie schnell.",
			],
			example: "Ein Radfahrer fährt in 20 s gleichmäßig 100 m. v = 100 m : 20 s = 5 m/s = 5 · 3,6 km/h = 18 km/h. In einer Minute schafft er s = 5 m/s · 60 s = 300 m. Im Weg-Zeit-Diagramm ist das eine Gerade mit der Steigung 5 m pro Sekunde.",
			rule: "Gleichförmige Bewegung: v = Δs : Δt bleibt gleich, s(t) = v · t. Weg-Zeit-Diagramm: Gerade durch den Ursprung, Steigung = Geschwindigkeit. Geschwindigkeit-Zeit-Diagramm: waagrechte Linie. 1 m/s = 3,6 km/h.",
			formulas: [
				{ name: "Geschwindigkeit", html: "v = Δs : Δt", quantities: "v in m/s, Δs in m, Δt in s" },
				{ name: "Weg-Zeit-Gesetz", html: "s(t) = v · t", quantities: "gleichförmig, Start bei s = 0" },
				{ name: "Umrechnung", html: "1 m/s = 3,6 km/h", quantities: "von km/h zu m/s: durch 3,6" },
			],
			quiz: { q: "Wie sieht das Weg-Zeit-Diagramm einer gleichförmigen Bewegung aus?", right: "eine Gerade durch den Ursprung", wrong: ["eine waagrechte Linie", "eine nach oben gebogene Kurve"], why: "In gleichen Zeiten kommen gleiche Wege dazu." },
			lab: uniformLab,
			exercises: [
				{
					id: "geschwindigkeit",
					make: (rng, level) => {
						if (level === 1) {
							const v = rng.pick([2, 4, 5, 8]);
							const t = rng.pick([10, 15, 25]);
							return numberTask(level, {
								prompt: `Ein Läufer legt in ${t} s gleichmäßig ${v * t} m zurück. Wie groß ist seine Geschwindigkeit in m/s?`,
								given: [`Δs = ${v * t} m`, `Δt = ${t} s`],
								hint: "v = Δs : Δt",
								answer: v,
								unit: "m/s",
								digits: 1,
								steps: ["Weg durch Zeit.", `${v * t} m : ${t} s`, `<strong>${v} m/s</strong>`],
								slips: [{ value: t / (v * t), hint: "Teile den Weg durch die Zeit, nicht umgekehrt." }],
							});
						}
						const km = rng.pick([12, 18, 24]);
						const minutes = rng.pick([15, 20, 30]);
						const kmh = km / (minutes / 60);
						return numberTask(level, {
							prompt: `Ein Bus fährt auf einer Landstraße gleichmäßig ${km} km in ${minutes} Minuten. Wie schnell ist er in km/h?`,
							given: [`Δs = ${km} km`, `Δt = ${minutes} min`],
							hint: "",
							answer: kmh,
							unit: "km/h",
							digits: 0,
							steps: [`${minutes} min = ${fmt(minutes / 60, 2)} h`, `v = ${km} km : ${fmt(minutes / 60, 2)} h`, `<strong>${fmt(kmh, 0)} km/h</strong>`],
							slips: [{ value: km / minutes, hint: "Rechne die Minuten in Stunden um, bevor du teilst." }],
						});
					},
				},
				{
					id: "weg",
					make: (rng, level) => {
						if (level === 1) {
							const v = rng.pick([3, 6, 12]);
							const t = rng.pick([20, 30, 45]);
							return numberTask(level, {
								prompt: `Ein Roller fährt gleichförmig mit ${v} m/s. Wie weit kommt er in ${t} s?`,
								given: [`v = ${v} m/s`, `t = ${t} s`],
								hint: "s = v · t",
								answer: v * t,
								unit: "m",
								digits: 0,
								steps: ["Geschwindigkeit mal Zeit.", `${v} m/s · ${t} s`, `<strong>${v * t} m</strong>`],
							});
						}
						const kmh = rng.pick([36, 54, 72, 108]);
						const t = rng.pick([2, 3, 4]);
						const s = (kmh / 3.6) * t;
						return numberTask(level, {
							prompt: `Ein Autofahrer schaut bei ${kmh} km/h ${t} Sekunden lang auf sein Handy. Wie viele Meter fährt er in dieser Zeit „blind“?`,
							given: [`v = ${kmh} km/h`, `t = ${t} s`],
							hint: "",
							answer: s,
							unit: "m",
							digits: 0,
							steps: [`${kmh} km/h : 3,6 = ${fmt(kmh / 3.6, 1)} m/s`, `s = ${fmt(kmh / 3.6, 1)} m/s · ${t} s`, `<strong>${fmt(s, 0)} m</strong>, ohne auf die Straße zu sehen`],
							slips: [{ value: kmh * t, hint: "Rechne km/h zuerst in m/s um: durch 3,6." }],
						});
					},
				},
				choicePool("diagramme-gleichfoermig", "s‑t: Gerade · v‑t: waagrecht · a‑t: null · steiler = schneller", [
					{ q: "Im Weg-Zeit-Diagramm ist Gerade A steiler als Gerade B. Was folgt daraus?", right: "Körper A ist schneller als Körper B.", wrong: ["Körper A ist langsamer.", "Beide sind gleich schnell."], why: "Die Steigung ist die Geschwindigkeit." },
					{ q: "Wie sieht das Geschwindigkeit-Zeit-Diagramm einer gleichförmigen Bewegung aus?", right: "eine waagrechte Linie", wrong: ["eine Gerade durch den Ursprung", "eine Parabel"], why: "v ändert sich nicht." },
					{ q: "Eine waagrechte Linie im Weg-Zeit-Diagramm bedeutet …", right: "Der Körper steht still.", wrong: ["Er fährt mit konstanter Geschwindigkeit.", "Er bremst."], why: "Der Weg ändert sich nicht." },
				], [
					{ q: "Ein Weg-Zeit-Diagramm zeigt: 0 bis 10 s Gerade bis 50 m, 10 bis 20 s waagrecht bei 50 m. Wie beschreibst du die Bewegung?", right: "10 s lang mit 5 m/s fahren, dann 10 s stehen", wrong: ["20 s lang gleichmäßig fahren", "erst stehen, dann fahren"], why: "Steigung 50 m : 10 s = 5 m/s, danach keine Änderung." },
					{ q: "Zwei Autos fahren gleichförmig. Im Geschwindigkeit-Zeit-Diagramm liegt die Linie von Auto A höher. Was gilt im Weg-Zeit-Diagramm?", right: "Die Gerade von A ist steiler.", wrong: ["Die Gerade von A ist flacher.", "Beide Geraden sind waagrecht."], why: "Höhere Geschwindigkeit = größere Steigung." },
					{ q: "Welche Größe hat eine gleichförmige Bewegung immer null?", right: "die Beschleunigung", wrong: ["die Geschwindigkeit", "den Weg"], why: "Die Geschwindigkeit ändert sich nicht." },
				]),
			],
			done: "Du beschreibst gleichförmige Bewegungen in Diagrammen und berechnest Geschwindigkeit und Weg.",
		},
		{
			id: "beschleunigte-bewegung",
			title: "Gleichmäßig beschleunigte Bewegung",
			subtitle: "Erstelle Diagramme gleichmäßig beschleunigter Bewegungen und verbinde sie mit v = a · t und s = ½ · a · t².",
			section: "4.3",
			why: "Beim Anfahren an der Ampel wird ein Auto jede Sekunde ein Stück schneller. Wie weit es dabei kommt, wächst nicht gleichmäßig, sondern immer stärker.",
			text: [
				"Nimmt die Geschwindigkeit in gleichen Zeitabschnitten um gleich viel zu, heißt die Bewegung <strong>gleichmäßig beschleunigt</strong>. Die <strong>Beschleunigung</strong> ist a = Δv : Δt, gemessen in m/s² („Meter pro Sekunde pro Sekunde“). a = 2 m/s² heißt: Jede Sekunde wird der Körper um 2 m/s schneller.",
				"Startet der Körper aus dem Stand, gilt das <strong>Geschwindigkeit-Zeit-Gesetz</strong> v(t) = a · t: eine Gerade durch den Ursprung im v‑t‑Diagramm. Für den Weg gilt das <strong>Weg-Zeit-Gesetz</strong> s(t) = ½ · a · t²: Im s‑t‑Diagramm ist das ein nach oben geöffneter Parabelast. Doppelte Zeit heißt doppelte Geschwindigkeit, aber vierfacher Weg. Das a‑t‑Diagramm ist eine waagrechte Linie in der Höhe a.",
				"Die Steigung im v‑t‑Diagramm ist die Beschleunigung. Der Weg ist die Fläche unter der Linie im v‑t‑Diagramm, hier ein Dreieck: ½ · t · v = ½ · t · a · t = ½ · a · t².",
			],
			example: "Ein Auto beschleunigt aus dem Stand in 8 s gleichmäßig auf 20 m/s (72 km/h). a = 20 m/s : 8 s = 2,5 m/s². Weg: s = ½ · 2,5 m/s² · (8 s)² = ½ · 2,5 · 64 m = 80 m.",
			rule: "Gleichmäßig beschleunigt (Start aus dem Stand): a = Δv : Δt bleibt gleich, v(t) = a · t, s(t) = ½ · a · t². v‑t‑Diagramm: Gerade durch den Ursprung; s‑t‑Diagramm: Parabelast; a‑t‑Diagramm: waagrechte Linie.",
			formulas: [
				{ name: "Beschleunigung", html: "a = Δv : Δt", quantities: "a in m/s², Δv in m/s, Δt in s" },
				{ name: "Geschwindigkeit-Zeit-Gesetz", html: "v(t) = a · t", quantities: "Start aus dem Stand" },
				{ name: "Weg-Zeit-Gesetz", html: "s(t) = ½ · a · t<sup>2</sup>", quantities: "Start aus dem Stand" },
			],
			quiz: { q: "Ein Körper beschleunigt gleichmäßig aus dem Stand. Wie ändert sich der Weg, wenn sich die Zeit verdoppelt?", right: "Er wird viermal so groß.", wrong: ["Er verdoppelt sich.", "Er bleibt gleich."], why: "s = ½ · a · t²; (2t)² = 4t²." },
			lab: acceleratedLab,
			exercises: [
				{
					id: "beschleunigung",
					make: (rng, level) => {
						if (level === 1) {
							const a = rng.pick([1.5, 2, 2.5, 4]);
							const t = rng.pick([4, 6, 8]);
							return numberTask(level, {
								prompt: `Ein Motorrad wird in ${t} s gleichmäßig von 0 auf ${fmt(a * t, 1)} m/s schneller. Wie groß ist die Beschleunigung?`,
								given: [`Δv = ${fmt(a * t, 1)} m/s`, `Δt = ${t} s`],
								hint: "a = Δv : Δt",
								answer: a,
								unit: "m/s²",
								digits: 1,
								steps: ["Geschwindigkeitsänderung durch Zeit.", `${fmt(a * t, 1)} m/s : ${t} s`, `<strong>${fmt(a, 1)} m/s²</strong>`],
								slips: [{ value: t / (a * t), hint: "Teile Δv durch Δt, nicht umgekehrt." }],
							});
						}
						const kmh = 100;
						const t = rng.pick([5, 8, 10, 12]);
						const a = kmh / 3.6 / t;
						return numberTask(level, {
							prompt: `Ein Werbeprospekt verspricht: „Von 0 auf 100 km/h in ${t} Sekunden.“ Wie groß ist die mittlere Beschleunigung?`,
							given: ["Δv = 100 km/h", `Δt = ${t} s`],
							hint: "",
							answer: a,
							unit: "m/s²",
							digits: 2,
							steps: [`100 km/h : 3,6 = ${fmt(100 / 3.6, 2)} m/s`, `a = ${fmt(100 / 3.6, 2)} m/s : ${t} s`, `<strong>${fmt(a, 2)} m/s²</strong>`],
							slips: [{ value: 100 / t, hint: "Rechne km/h zuerst in m/s um: durch 3,6." }],
						});
					},
				},
				{
					id: "weg-beschleunigt",
					make: (rng, level) => {
						if (level === 1) {
							const a = rng.pick([1, 2, 3]);
							const t = rng.pick([4, 5, 6]);
							return numberTask(level, {
								prompt: `Ein Wagen startet aus dem Stand und beschleunigt ${t} s lang mit ${a} m/s². Welchen Weg legt er zurück?`,
								given: [`a = ${a} m/s²`, `t = ${t} s`],
								hint: "s = ½ · a · t²",
								answer: 0.5 * a * t * t,
								unit: "m",
								digits: 1,
								steps: ["Zeit quadrieren, mit a und ½ multiplizieren.", `½ · ${a} · ${t}² = ½ · ${a} · ${t * t}`, `<strong>${fmt(0.5 * a * t * t, 1)} m</strong>`],
								slips: [{ value: a * t * t, hint: "Vergiss den Faktor ½ nicht." }, { value: 0.5 * a * t, hint: "Die Zeit muss quadriert werden." }],
							});
						}
						const a = rng.pick([2, 4, 5]);
						const v = rng.pick([20, 30]);
						const t = v / a;
						const s = 0.5 * a * t * t;
						return numberTask(level, {
							prompt: `Ein Flugzeug-Modell beschleunigt auf der Startbahn aus dem Stand gleichmäßig mit ${a} m/s². Es hebt bei ${v} m/s ab. Wie lang muss die Startbahn mindestens sein?`,
							given: [`a = ${a} m/s²`, `v = ${v} m/s`],
							hint: "",
							answer: s,
							unit: "m",
							digits: 1,
							steps: [`Zeit bis zum Abheben: t = v : a = ${v} : ${a} = ${fmt(t, 2)} s`, `s = ½ · ${a} · ${fmt(t, 2)}²`, `<strong>${fmt(s, 1)} m</strong>`],
							slips: [{ value: v * t, hint: "Das wäre gleichförmig mit Endgeschwindigkeit; beschleunigt ist der Weg halb so groß." }],
						});
					},
				},
				choicePool("diagramme-beschleunigt", "s‑t: Parabelast · v‑t: Gerade durch den Ursprung · a‑t: waagrecht", [
					{ q: "Wie sieht das v‑t‑Diagramm einer gleichmäßig beschleunigten Bewegung aus dem Stand aus?", right: "eine Gerade durch den Ursprung", wrong: ["eine waagrechte Linie", "eine Parabel"], why: "v = a · t wächst gleichmäßig." },
					{ q: "Welche Größe liest du als Steigung im v‑t‑Diagramm ab?", right: "die Beschleunigung", wrong: ["den Weg", "die Zeit"], why: "Steigung = Δv : Δt = a." },
					{ q: "Was bedeutet a = 3 m/s²?", right: "Jede Sekunde wird der Körper um 3 m/s schneller.", wrong: ["Der Körper fährt 3 m pro Sekunde.", "Der Körper fährt 3 Sekunden lang."], why: "Beschleunigung ist Geschwindigkeitsänderung pro Zeit." },
				], [
					{ q: "Im s‑t‑Diagramm wird die Kurve immer steiler. Was beschreibt sie?", right: "Der Körper wird immer schneller.", wrong: ["Der Körper bremst.", "Der Körper steht."], why: "Die Steigung im s‑t‑Diagramm ist die Geschwindigkeit." },
					{ q: "Zwei Wagen beschleunigen aus dem Stand. Im v‑t‑Diagramm ist die Gerade von B doppelt so steil. Was gilt für die Wege nach gleicher Zeit?", right: "B ist doppelt so weit gekommen.", wrong: ["B ist viermal so weit gekommen.", "Beide sind gleich weit."], why: "s = ½ · a · t²: doppeltes a, gleiche Zeit → doppelter Weg." },
					{ q: "Ein Auto beschleunigt 4 s lang und fährt dann gleichförmig weiter. Wie sieht das v‑t‑Diagramm aus?", right: "erst ansteigende Gerade, dann waagrechte Linie", wrong: ["erst waagrecht, dann ansteigend", "eine einzige Parabel"], why: "Erst nimmt v zu, dann bleibt v gleich." },
				]),
			],
			done: "Du beschreibst beschleunigte Bewegungen in Diagrammen und rechnest mit a, v(t) und s(t).",
		},
		{
			id: "bewegungen-messen",
			title: "Bewegungen messen und auswerten",
			subtitle: "Bestimme Geschwindigkeiten und Beschleunigungen aus Messdaten und Bewegungsdiagrammen.",
			section: "4.3",
			why: "Radarfallen, Fitness-Apps und Sportlehrkräfte machen dasselbe: Sie messen Zeiten und Wege und rechnen daraus Geschwindigkeiten aus. Du kannst das auch mit einer Stoppuhr und einem Maßband.",
			text: [
				"Im Experiment misst man zu mehreren Zeitpunkten den zurückgelegten Weg, zum Beispiel mit Lichtschranken, einem Video oder Stoppuhr und Maßband. Aus der <strong>Messtabelle</strong> berechnest du für zwei Zeitpunkte t₁ und t₂ die <strong>mittlere Geschwindigkeit</strong> v = Δs : Δt = (s₂ − s₁) : (t₂ − t₁).",
				"Sind die Wegabschnitte in gleichen Zeitabschnitten gleich groß, ist die Bewegung gleichförmig. Werden sie immer größer, wird der Körper schneller. Bei einer gleichmäßig beschleunigten Bewegung ist die mittlere Geschwindigkeit zwischen t₁ und t₂ so groß wie die Geschwindigkeit genau in der Mitte dieses Zeitraums. Aus zwei solchen Geschwindigkeiten bestimmst du die Beschleunigung a = Δv : Δt.",
				"Im <strong>Diagramm</strong> trägst du die Messpunkte ein. Liegen sie im s‑t‑Diagramm auf einer Geraden, ist die Steigung die Geschwindigkeit. Messwerte streuen immer etwas; zeichne deshalb eine Ausgleichsgerade und bestimme die Steigung aus zwei weit auseinanderliegenden Punkten.",
			],
			example: "Ein Wagen rollt eine schiefe Ebene hinab: t = 0 s, 1 s, 2 s, 3 s; s = 0 m; 0,3 m; 1,2 m; 2,7 m. Die Abschnitte 0,3 m, 0,9 m, 1,5 m werden größer: beschleunigt. Mittlere Geschwindigkeit zwischen 1 s und 3 s: (2,7 m − 0,3 m) : 2 s = 1,2 m/s; das ist v bei 2 s. Zwischen 0 s und 1 s: 0,3 m/s, also v bei 0,5 s. a = (1,2 − 0,3) m/s : 1,5 s = 0,6 m/s².",
			rule: "Aus Messwerten: v = (s₂ − s₁) : (t₂ − t₁). Gleiche Wegabschnitte in gleichen Zeiten: gleichförmig; wachsende Abschnitte: beschleunigt. Bei gleichmäßiger Beschleunigung gilt die mittlere Geschwindigkeit für die Mitte des Zeitraums; a = Δv : Δt.",
			formulas: [
				{ name: "mittlere Geschwindigkeit", html: "v = (s<sub>2</sub> − s<sub>1</sub>) : (t<sub>2</sub> − t<sub>1</sub>)", quantities: "aus zwei Messpunkten" },
				{ name: "Beschleunigung aus Messwerten", html: "a = (v<sub>2</sub> − v<sub>1</sub>) : (t<sub>2</sub> − t<sub>1</sub>)", quantities: "v in m/s, t in s" },
			],
			quiz: { q: "In einer Messreihe kommen in jeder Sekunde 0,4 m dazu. Welche Bewegung ist das?", right: "eine gleichförmige Bewegung mit 0,4 m/s", wrong: ["eine beschleunigte Bewegung mit 0,4 m/s²", "eine Bremsung"], why: "Gleiche Abschnitte in gleichen Zeiten." },
			lab: dataLab,
			exercises: [
				{
					id: "messtabelle",
					make: (rng, level) => {
						if (level === 1) {
							const v = rng.pick([0.5, 1.5, 2.5]);
							const t1 = rng.pick([1, 2]);
							const t2 = t1 + rng.pick([2, 3]);
							return numberTask(level, {
								prompt: `Eine Messreihe zeigt: Bei t₁ = ${t1} s ist ein Spielzeugauto ${fmt(v * t1, 2)} m weit, bei t₂ = ${t2} s ${fmt(v * t2, 2)} m. Wie groß ist seine mittlere Geschwindigkeit?`,
								given: [`s₁ = ${fmt(v * t1, 2)} m bei ${t1} s`, `s₂ = ${fmt(v * t2, 2)} m bei ${t2} s`],
								hint: "v = (s₂ − s₁) : (t₂ − t₁)",
								answer: v,
								unit: "m/s",
								digits: 2,
								steps: [`Δs = ${fmt(v * t2, 2)} m − ${fmt(v * t1, 2)} m = ${fmt(v * (t2 - t1), 2)} m; Δt = ${t2 - t1} s`, `${fmt(v * (t2 - t1), 2)} : ${t2 - t1}`, `<strong>${fmt(v, 2)} m/s</strong>`],
								slips: [{ value: (v * t2) / (t2 - t1), hint: "Rechne mit der Differenz Δs = s₂ − s₁, nicht mit s₂ allein." }],
							});
						}
						const a = rng.pick([0.4, 0.6, 0.8]);
						const s = (t: number) => 0.5 * a * t * t;
						return numberTask(level, {
							prompt: `Ein Wagen rollt aus dem Stand eine schiefe Ebene hinab. Messwerte: t = 0 s, 1 s, 2 s, 3 s; s = 0 m; ${fmt(s(1), 2)} m; ${fmt(s(2), 2)} m; ${fmt(s(3), 2)} m. Bestimme die Beschleunigung.`,
							given: ["Messtabelle s(t)"],
							hint: "",
							answer: a,
							unit: "m/s²",
							digits: 2,
							steps: [
								`Mittlere Geschwindigkeiten: 0 bis 1 s: ${fmt(s(1), 2)} m/s (gilt bei 0,5 s); 2 bis 3 s: ${fmt(s(3) - s(2), 2)} m/s (gilt bei 2,5 s)`,
								`a = (${fmt(s(3) - s(2), 2)} − ${fmt(s(1), 2)}) m/s : 2 s`,
								`<strong>${fmt(a, 2)} m/s²</strong>; Probe: s(3) = ½ · ${fmt(a, 2)} · 9 = ${fmt(s(3), 2)} m`,
							],
							slips: [{ value: s(3) / 3, hint: "Das ist eine mittlere Geschwindigkeit. Die Beschleunigung ist die Änderung der Geschwindigkeit pro Sekunde." }],
						});
					},
				},
				{
					id: "aus-diagramm",
					make: (rng, level) => {
						if (level === 1) {
							const v = rng.pick([4, 6, 9]);
							const t = rng.pick([5, 10]);
							return numberTask(level, {
								prompt: `Im Weg-Zeit-Diagramm eines Radfahrers verläuft eine Gerade durch den Ursprung und den Punkt (${t} s | ${v * t} m). Wie schnell fährt er?`,
								given: [`Punkt (${t} s | ${v * t} m)`, "Gerade durch den Ursprung"],
								hint: "Steigung = Δs : Δt",
								answer: v,
								unit: "m/s",
								digits: 1,
								steps: [`Steigungsdreieck vom Ursprung: Δs = ${v * t} m, Δt = ${t} s`, `${v * t} : ${t}`, `<strong>${v} m/s</strong>`],
							});
						}
						const v2 = rng.pick([12, 15, 18]);
						const t = rng.pick([4, 6]);
						const a = v2 / t;
						return numberTask(level, {
							prompt: `Das Geschwindigkeit-Zeit-Diagramm eines E-Rollers zeigt eine Gerade, die in ${t} s gleichmäßig von 0 auf ${v2} km/h steigt. Bestimme die Beschleunigung in m/s².`,
							given: [`Δv = ${v2} km/h`, `Δt = ${t} s`],
							hint: "",
							answer: a / 3.6,
							unit: "m/s²",
							digits: 2,
							steps: [`${v2} km/h : 3,6 = ${fmt(v2 / 3.6, 2)} m/s`, `a = ${fmt(v2 / 3.6, 2)} m/s : ${t} s`, `<strong>${fmt(a / 3.6, 2)} m/s²</strong>`],
							slips: [{ value: a, hint: "Rechne km/h in m/s um: durch 3,6." }],
						});
					},
				},
				choicePool("auswerten", "gleiche Abschnitte: gleichförmig · wachsende Abschnitte: beschleunigt · Ausgleichsgerade", [
					{ q: "Messwerte: 0 m, 2 m, 4 m, 6 m nach 0, 1, 2, 3 s. Was beschreibt die Messreihe?", right: "eine gleichförmige Bewegung mit 2 m/s", wrong: ["eine beschleunigte Bewegung", "einen ruhenden Körper"], why: "In jeder Sekunde 2 m mehr." },
					{ q: "Messwerte: 0 m, 1 m, 4 m, 9 m nach 0, 1, 2, 3 s. Was beschreibt die Messreihe?", right: "eine gleichmäßig beschleunigte Bewegung", wrong: ["eine gleichförmige Bewegung", "eine Bremsung"], why: "Die Abschnitte 1, 3, 5 m wachsen gleichmäßig." },
					{ q: "Warum bestimmt man die Steigung aus zwei weit auseinanderliegenden Punkten?", right: "Messfehler fallen dann weniger ins Gewicht.", wrong: ["Weil nahe Punkte verboten sind", "Weil sich die Einheit sonst ändert"], why: "Ein kleiner Fehler bei großem Δs verfälscht wenig." },
				], [
					{ q: "Bei einer Messung liegt ein Punkt weit neben der Geraden aller anderen. Was ist sinnvoll?", right: "Die Messung prüfen oder wiederholen und den Ausreißer begründet weglassen", wrong: ["Die Gerade durch diesen Punkt zwingen", "Alle anderen Punkte streichen"], why: "Ein Ausreißer ist oft ein Messfehler." },
					{ q: "Ein Video zeigt einen Ball, der eine Rampe hinunterrollt: Die Abstände zwischen den Bildern werden größer. Was folgt?", right: "Der Ball wird schneller.", wrong: ["Der Ball wird langsamer.", "Der Ball rollt gleichförmig."], why: "Gleiche Zeit zwischen den Bildern, mehr Weg." },
					{ q: "Wie bestimmst du aus einem v‑t‑Diagramm den zurückgelegten Weg?", right: "als Fläche unter der Linie", wrong: ["als Steigung der Linie", "als Wert am Ende der Linie"], why: "Bei konstantem v: Rechteck v · t; bei Beschleunigung: Dreieck." },
				]),
			],
			done: "Du bestimmst Geschwindigkeiten und Beschleunigungen aus Messwerten und Diagrammen.",
		},
		{
			id: "bremsweg",
			title: "Bremsweg und Anhalteweg",
			subtitle: "Schätze und berechne den Bremsweg aus Anfangsgeschwindigkeit und Bremsverzögerung und bewerte kritische Verkehrssituationen.",
			section: "4.3",
			why: "Vor einer Schule zählt jeder Meter: Ob ein Auto rechtzeitig hält, hängt von der Geschwindigkeit, der Straße und der Aufmerksamkeit des Fahrers ab. Der Bremsweg wächst dabei viel stärker, als die meisten denken.",
			text: [
				"Der <strong>Anhalteweg</strong> besteht aus zwei Teilen. <strong>Reaktionsweg</strong>: In der Reaktionszeit (oft rund 1 s) fährt das Auto ungebremst weiter, s<sub>R</sub> = v<sub>A</sub> · t<sub>R</sub>. <strong>Bremsweg</strong>: Danach bremst es gleichmäßig von der Anfangsgeschwindigkeit v<sub>A</sub> bis zum Stillstand.",
				"Die <strong>Bremsverzögerung</strong> hängt von der Haftung zwischen Reifen und Straße ab: a<sub>B</sub> = μ<sub>Haft</sub> · 9,81 m/s². Die Haftreibungszahl μ ist auf trockenem Asphalt groß (im Modell 0,8), auf nasser Straße kleiner (0,5), auf Schnee (0,2) und Eis (0,1) sehr klein. Die Bremszeit ist t = v<sub>A</sub> : a<sub>B</sub>, der Bremsweg s<sub>B</sub> = ½ · v<sub>A</sub> · t = v<sub>A</sub>² : (2 · a<sub>B</sub>).",
				"Weil v<sub>A</sub> quadriert wird, gilt: <strong>doppelte Geschwindigkeit, vierfacher Bremsweg</strong>. Darum gibt es Tempo 30 vor Schulen, Abstandsregeln, Winterreifen und Assistenzsysteme. Ablenkung durch das Handy verlängert die Reaktionszeit und damit den Reaktionsweg. In der Fahrschule lernt man Faustformeln, die mit einer schwächeren, normalen Bremsung rechnen; sie liefern längere Bremswege.",
			],
			example: "50 km/h auf trockener Straße, 1 s Reaktionszeit: v<sub>A</sub> = 50 : 3,6 ≈ 13,9 m/s. Reaktionsweg ≈ 13,9 m. a<sub>B</sub> = 0,8 · 9,81 m/s² ≈ 7,85 m/s². Bremsweg = 13,9² : (2 · 7,85) m ≈ 12,3 m. Anhalteweg ≈ 26,2 m. Bei 100 km/h ist der Bremsweg mit ≈ 49,2 m viermal so lang.",
			rule: "Anhalteweg = Reaktionsweg + Bremsweg. Reaktionsweg: s = v · t_R. Bremsverzögerung: a = μ · 9,81 m/s². Bremsweg: s = v² : (2 · a) = ½ · v · t. Doppelte Geschwindigkeit, vierfacher Bremsweg.",
			formulas: [
				{ name: "Bremsverzögerung", html: "a<sub>B</sub> = μ<sub>Haft</sub> · 9,81 m/s<sup>2</sup>", quantities: "μ Haftreibungszahl (ohne Einheit)" },
				{ name: "Bremsweg", html: "s<sub>B</sub> = ½ · v<sub>A</sub> · t = v<sub>A</sub><sup>2</sup> : (2 · a<sub>B</sub>)", quantities: "v_A Anfangsgeschwindigkeit in m/s, t Bremszeit" },
				{ name: "Anhalteweg", html: "s = v<sub>A</sub> · t<sub>R</sub> + v<sub>A</sub><sup>2</sup> : (2 · a<sub>B</sub>)", quantities: "Reaktionsweg + Bremsweg" },
			],
			quiz: { q: "Ein Auto fährt doppelt so schnell. Wie ändert sich sein Bremsweg?", right: "Er wird viermal so lang.", wrong: ["Er wird doppelt so lang.", "Er bleibt gleich."], why: "Der Bremsweg wächst mit v²." },
			lab: brakingLab,
			exercises: [
				{
					id: "bremsweg-rechnen",
					make: (rng, level) => {
						if (level === 1) {
							const v = rng.pick([10, 15, 20]);
							const a = rng.pick([4, 5, 8]);
							const s = (v * v) / (2 * a);
							return numberTask(level, {
								prompt: `Ein Auto fährt mit ${v} m/s und bremst mit ${a} m/s² bis zum Stillstand. Wie lang ist der Bremsweg?`,
								given: [`v_A = ${v} m/s`, `a_B = ${a} m/s²`],
								hint: "s<sub>B</sub> = v<sub>A</sub>² : (2 · a<sub>B</sub>)",
								answer: s,
								unit: "m",
								digits: 1,
								steps: ["Geschwindigkeit quadrieren, durch 2 · a teilen.", `${v}² : (2 · ${a}) = ${v * v} : ${2 * a}`, `<strong>${fmt(s, 1)} m</strong>`],
								slips: [{ value: (v * v) / a, hint: "Teile durch 2 · a, nicht nur durch a." }, { value: v / (2 * a), hint: "Die Geschwindigkeit muss quadriert werden." }],
							});
						}
						const kmh = rng.pick([50, 70, 100]);
						const road = rng.pick([0, 1]);
						const stop = stopping(kmh, road, 1);
						return numberTask(level, {
							prompt: `Ein Auto fährt mit ${kmh} km/h, Fahrbahn: ${ROADS[road].name} (μ = ${fmt(ROADS[road].mu, 1)}). Ein Hindernis taucht auf, der Fahrer reagiert nach 1 s. Wie lang ist der Anhalteweg?`,
							given: [`v_A = ${kmh} km/h`, `μ = ${fmt(ROADS[road].mu, 1)}`, "Reaktionszeit 1 s"],
							hint: "",
							answer: stop.total,
							unit: "m",
							digits: 1,
							steps: [
								`v_A = ${kmh} : 3,6 = ${fmt(kmh / 3.6, 2)} m/s; Reaktionsweg ${fmt(stop.reaction, 1)} m`,
								`a_B = ${fmt(ROADS[road].mu, 1)} · 9,81 = ${fmt(deceleration(road), 2)} m/s²; Bremsweg = ${fmt(kmh / 3.6, 2)}² : (2 · ${fmt(deceleration(road), 2)}) = ${fmt(stop.braking, 1)} m`,
								`<strong>${fmt(stop.total, 1)} m</strong>`,
							],
							slips: [{ value: stop.braking, hint: "Addiere noch den Reaktionsweg." }, { value: kmh + (kmh * kmh) / (2 * deceleration(road)), hint: "Rechne km/h zuerst in m/s um: durch 3,6." }],
						});
					},
				},
				{
					id: "verzoegerung",
					make: (rng, level) => {
						if (level === 1) {
							const mu = rng.pick([0.1, 0.5, 0.7]);
							return numberTask(level, {
								prompt: `Die Haftreibungszahl zwischen Reifen und Straße ist μ = ${fmt(mu, 1)}. Wie groß ist die Bremsverzögerung?`,
								given: [`μ = ${fmt(mu, 1)}`],
								hint: "a<sub>B</sub> = μ · 9,81 m/s²",
								answer: mu * G,
								unit: "m/s²",
								digits: 2,
								steps: ["μ mal 9,81 m/s².", `${fmt(mu, 1)} · 9,81`, `<strong>${fmt(mu * G, 2)} m/s²</strong>`],
							});
						}
						const kmh = rng.pick([36, 54, 72]);
						const road = rng.pick([1, 2]);
						const t = kmh / 3.6 / deceleration(road);
						return numberTask(level, {
							prompt: `Ein Auto fährt mit ${kmh} km/h, Fahrbahn: ${ROADS[road].name} (μ = ${fmt(ROADS[road].mu, 1)}). Es macht eine Vollbremsung. Wie viele Sekunden dauert die Bremsung bis zum Stillstand?`,
							given: [`v_A = ${kmh} km/h`, `μ = ${fmt(ROADS[road].mu, 1)}`],
							hint: "",
							answer: t,
							unit: "s",
							digits: 2,
							steps: [`v_A = ${fmt(kmh / 3.6, 0)} m/s; a_B = ${fmt(ROADS[road].mu, 1)} · 9,81 = ${fmt(deceleration(road), 2)} m/s²`, `t = v_A : a_B = ${fmt(kmh / 3.6, 0)} : ${fmt(deceleration(road), 2)}`, `<strong>${fmt(t, 2)} s</strong>`],
							slips: [{ value: kmh / deceleration(road), hint: "Rechne km/h in m/s um: durch 3,6." }],
						});
					},
				},
				choicePool("verkehr", "Anhalteweg = Reaktionsweg + Bremsweg · v² · Straße · Aufmerksamkeit", [
					{ q: "Woraus besteht der Anhalteweg?", right: "aus Reaktionsweg und Bremsweg", wrong: ["nur aus dem Bremsweg", "aus Bremsweg und Sicherheitsabstand"], why: "Erst reagieren, dann bremsen." },
					{ q: "Warum ist der Bremsweg auf Schnee viel länger als auf trockener Straße?", right: "Die Haftreibungszahl ist kleiner, also auch die Bremsverzögerung.", wrong: ["Weil Schnee das Auto schneller macht", "Weil die Reaktionszeit länger ist"], why: "a = μ · 9,81 m/s² wird kleiner." },
					{ q: "Was verlängert den Reaktionsweg?", right: "Ablenkung, z. B. durch das Handy", wrong: ["Winterreifen", "trockene Straße"], why: "Die Reaktionszeit wird länger." },
				], [
					{ q: "Warum gilt vor Schulen oft Tempo 30 statt 50?", right: "Bei 30 km/h ist der Anhalteweg viel kürzer; das Auto hält oft noch rechtzeitig.", wrong: ["Weil Kinder schneller laufen", "Weil Autos bei 30 km/h nicht bremsen müssen"], why: "Reaktionsweg und Bremsweg sinken beide; der Bremsweg mit v²." },
					{ q: "Ein Auto fährt bei Nebel mit 100 km/h. Die Sichtweite beträgt 50 m. Ist das sicher?", right: "Nein: Allein der Bremsweg auf trockener Straße ist schon rund 49 m, dazu kommt der Reaktionsweg.", wrong: ["Ja, solange man aufmerksam ist", "Ja, weil Nebel die Straße nicht rutschig macht"], why: "Man muss innerhalb der Sichtweite anhalten können." },
					{ q: "Welche Sicherheitsvorkehrung verkürzt den Bremsweg selbst?", right: "Winterreifen bei Schnee", wrong: ["ein lauteres Radio", "eine höhere Geschwindigkeit"], why: "Sie erhöhen die Haftung, also μ." },
				]),
			],
			done: "Du berechnest Reaktionsweg, Bremsweg und Anhalteweg und begründest Regeln im Straßenverkehr.",
		},
	],
);
