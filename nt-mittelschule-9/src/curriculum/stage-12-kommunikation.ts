import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import { SENSORS, TRANSDUCERS, alarmOn, baseVoltage, ldr, ledOn, ntc, reedClosed } from "../lab/physics";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const pitch = (f: number) => (f < 300 ? "tief" : f < 700 ? "mittel" : "hoch");

const micLab: LabDefinition = {
	kind: "microphone",
	title: "Mikrofon und Lautsprecher",
	intro: "Wähle ein Gerät, die Lautstärke und die Tonhöhe. Das Bild zeigt Membran, Spule und Dauermagnet und die Wechselspannung (Modellwerte).",
	params: [select("dev", "Gerät", TRANSDUCERS), slider("a", "Lautstärke (Ausschlag der Membran)", 0, 10, 5, ""), slider("f", "Frequenz", 100, 1000, 300, "Hz", 100)],
	readouts: [
		{ key: "u", label: "Scheitelwert der Wechselspannung", unit: "mV", digits: 0, emphasis: true, compute: (v) => 2 * v.a },
		{ key: "f", label: "Schwingungen pro Sekunde", digits: 0, compute: (v) => (v.a ? v.f : 0) },
		{ key: "tone", label: "Ton", compute: (v) => (v.a ? `${pitch(v.f)}, ${v.a >= 8 ? "laut" : v.a >= 4 ? "mittellaut" : "leise"}` : "Stille") },
		{ key: "chain", label: "Umwandlung", compute: (v) => (v.dev === 0 ? "Schall → Membran schwingt → Spule bewegt sich im Magnetfeld → Wechselspannung" : "Wechselstrom in der Spule → wechselndes Magnetfeld → Spule und Membran schwingen → Schall") },
	],
	goals: [
		goal("loud", "Erzeuge mit dem Mikrofon die größte Wechselspannung.", (v) => v.dev === 0 && v.a === 10),
		goal("high", "Lass den Lautsprecher einen hohen Ton ab 800 Hz abgeben.", (v) => v.dev === 1 && v.a > 0 && v.f >= 800),
		goal("silence", "Zeige: Ohne Schall liefert das Mikrofon keine Spannung.", (v) => v.dev === 0 && v.a === 0),
	],
};

const sensorLab: LabDefinition = {
	kind: "sensors",
	title: "Sensoren nehmen Informationen auf",
	intro: "Wähle einen Sensor und ändere die Größe, die er misst. Er übersetzt sie in eine elektrische Größe, mit der eine Schaltung weiterarbeitet (Modellwerte).",
	params: [
		select("s", "Sensor", SENSORS.map((s) => s.name)),
		{ ...slider("light", "Helligkeit", 0, 100, 0, "%", 5), showIf: (v) => v.s === 0 },
		{ ...slider("t", "Temperatur", 0, 60, 20, "°C"), showIf: (v) => v.s === 1 },
		{ ...slider("d", "Abstand des Magneten", 0, 40, 30, "mm", 2), showIf: (v) => v.s === 2 },
	],
	readouts: [
		{ key: "out", label: "Signal", emphasis: true, compute: (v) => (v.s === 0 ? `Widerstand ${fmt(ldr(v.light), 1)} kΩ` : v.s === 1 ? `Widerstand ${fmt(ntc(v.t), 1)} kΩ` : reedClosed(v.d) ? "Kontakt geschlossen" : "Kontakt offen") },
		{ key: "measures", label: "misst", compute: (v) => SENSORS[v.s].quantity },
		{ key: "use", label: "Einsatz", compute: (v) => SENSORS[v.s].use },
	],
	goals: [
		goal("bright", "Lass den Widerstand des Fotowiderstands unter 20 kΩ sinken.", (v) => v.s === 0 && ldr(v.light) < 20),
		goal("fever", "Miss mit dem Heißleiter Fieber (ab 38 °C).", (v) => v.s === 1 && v.t >= 38),
		goal("window", "Schließe den Reed-Kontakt wie bei einem geschlossenen Fenster.", (v) => v.s === 2 && reedClosed(v.d)),
	],
};

const partsLab: LabDefinition = {
	kind: "components",
	title: "Leuchtdiode und Reed-Kontakt",
	intro: "Ein Stromkreis aus Batterie, Vorwiderstand, Reed-Kontakt und Leuchtdiode. Drehe die Leuchtdiode um oder bringe einen Magneten an den Reed-Kontakt.",
	params: [
		{ ...select("rev", "Leuchtdiode eingebaut in", ["Durchlassrichtung (lange Seite an Plus)", "Sperrrichtung (umgedreht)"]), value: 1 },
		select("mag", "Magnet", ["weit weg", "direkt am Reed-Kontakt"]),
	],
	readouts: [
		{ key: "led", label: "Leuchtdiode", emphasis: true, compute: (v) => (ledOn(v.rev, v.mag) ? "leuchtet" : "dunkel") },
		{ key: "reed", label: "Reed-Kontakt", compute: (v) => (v.mag ? "geschlossen: Kontaktzungen berühren sich" : "offen") },
		{ key: "why", label: "Grund", compute: (v) => (ledOn(v.rev, v.mag) ? "Stromkreis geschlossen, Diode in Durchlassrichtung" : v.rev ? "Diode sperrt: kein Strom in dieser Richtung" : "Stromkreis am Reed-Kontakt offen") },
	],
	goals: [
		goal("on", "Bring die Leuchtdiode zum Leuchten.", (v) => ledOn(v.rev, v.mag)),
		goal("blocked", "Zeige: In Sperrrichtung bleibt die Leuchtdiode auch mit Magnet dunkel.", (v) => v.rev === 1 && v.mag === 1),
		goal("open", "Zeige: Richtig eingebaut, aber ohne Magnet bleibt sie dunkel.", (v) => v.rev === 0 && v.mag === 0),
	],
};

const alarmLab: LabDefinition = {
	kind: "alarm",
	title: "Eine Alarmanlage mit Fotowiderstand",
	intro: "Fotowiderstand und einstellbarer Widerstand teilen die 9 V der Batterie. Ab etwa 0,7 V an der Basis schaltet der Transistor und der Summer ertönt. Teste deinen Entwurf bei verschiedener Helligkeit (Modellwerte).",
	params: [slider("light", "Helligkeit", 0, 100, 50, "%", 5), slider("poti", "einstellbarer Widerstand", 0, 1000, 500, "kΩ", 50)],
	readouts: [
		{ key: "r", label: "Widerstand des Fotowiderstands", unit: "kΩ", digits: 1, compute: (v) => ldr(v.light) },
		{ key: "ub", label: "Spannung an der Basis", unit: "V", digits: 2, emphasis: true, compute: (v) => baseVoltage(v.light, v.poti) },
		{ key: "alarm", label: "Summer", compute: (v) => (alarmOn(v.light, v.poti) ? "Alarm!" : "still") },
	],
	goals: [
		goal("dark", "Stelle den Regler so ein, dass bei Helligkeit 20 % Alarm ausgelöst wird.", (v) => v.light === 20 && alarmOn(v.light, v.poti)),
		goal("day", "Zeige: Bei voller Helligkeit bleibt die Anlage still.", (v) => v.light === 100 && !alarmOn(v.light, v.poti)),
		goal("sensitive", "Stelle die Anlage so empfindlich ein, dass sie sogar bei voller Helligkeit auslöst: ein Fehler im Entwurf.", (v) => v.light === 100 && alarmOn(v.light, v.poti)),
	],
};

export const STAGE_KOMMUNIKATION = makeStage(
	{
		id: "kommunikation",
		stageNumber: 12,
		title: "Kommunikations- und Informationstechnik",
		subtitle: "Mikrofon, Lautsprecher, Sensoren, Bauteile und Schaltungen",
		icon: "📡",
		accent: "#3730a3",
		badgeTitle: "Elektronik-Tüftlerin und Elektronik-Tüftler",
		lehrplanLabel: "NT9 · 4.5 Kommunikations- und Informationstechnik",
	},
	[
		{
			id: "mikrofon-lautsprecher",
			title: "Mikrofon und Lautsprecher",
			subtitle: "Beschreibe die Funktionsweise von Mikrofon und Lautsprecher und benenne ihre Bestandteile.",
			section: "4.5",
			why: "Beim Telefonieren wird deine Stimme zu elektrischer Spannung und beim anderen wieder zu Schall. Mikrofon und Lautsprecher sind fast gleich gebaut, nur arbeiten sie in entgegengesetzter Richtung.",
			text: [
				"Ein <strong>dynamisches Mikrofon</strong> besteht aus einer dünnen <strong>Membran</strong>, an der eine <strong>Spule</strong> befestigt ist, und einem <strong>Dauermagneten</strong>. Schallwellen bringen die Membran zum Schwingen. Die Spule bewegt sich im Magnetfeld hin und her; dadurch wird eine <strong>Wechselspannung</strong> erzeugt (Induktion). Lauter Schall gibt größere Ausschläge und eine größere Spannung, hoher Ton schnellere Schwingungen.",
				"Der <strong>Lautsprecher</strong> arbeitet umgekehrt. Ein Wechselstrom fließt durch die <strong>Schwingspule</strong>; sie wird zum Elektromagneten mit wechselnder Polung. Der Dauermagnet zieht sie abwechselnd an und stößt sie ab. Die Spule bewegt die <strong>Membran</strong>, die die Luft zum Schwingen bringt: Schall entsteht. Der <strong>Korb</strong> hält alle Teile zusammen.",
				"Beispiele: Im <strong>Telefon</strong> wandelt das Mikrofon die Stimme in Wechselspannung um; sie wird übertragen und im Hörer vom Lautsprecher wieder zu Schall. Im <strong>Megafon</strong> verstärkt eine Schaltung die schwache Wechselspannung des Mikrofons, bevor der Lautsprecher sie laut wiedergibt.",
			],
			example: "Du sprichst einen Ton mit 300 Hz in ein Mikrofon. Die Membran schwingt 300-mal pro Sekunde, und es entsteht eine Wechselspannung mit 300 Schwingungen pro Sekunde. Sprichst du lauter, wird der Ausschlag größer und damit der Scheitelwert der Spannung.",
			rule: "Mikrofon: Schall → Membran → Spule im Magnetfeld → Wechselspannung. Lautsprecher: Wechselstrom → Schwingspule im Magnetfeld → Membran → Schall. Lautstärke bestimmt die Größe, Tonhöhe die Frequenz der Spannung.",
			formulas: [
				{ name: "Bestandteile", html: "Membran · Spule (Schwingspule) · Dauermagnet · Korb", quantities: "" },
				{ name: "Frequenz", html: "f = Schwingungen : Zeit", quantities: "Einheit Hertz (Hz): Schwingungen pro Sekunde" },
			],
			quiz: { q: "Was erzeugt ein Mikrofon aus Schall?", right: "eine Wechselspannung", wrong: ["Licht", "Wärme"], why: "Die Spule bewegt sich im Magnetfeld hin und her." },
			lab: micLab,
			exercises: [
				choicePool("bauteile-mikro", "Membran, Spule, Dauermagnet", [
					{ q: "Welches Teil des Lautsprechers bringt die Luft zum Schwingen?", right: "die Membran", wrong: ["der Dauermagnet", "das Kabel"], why: "Sie ist mit der Schwingspule verbunden." },
					{ q: "Was braucht ein Lautsprecher, damit sich die Spule bewegt?", right: "Wechselstrom in der Spule und einen Dauermagneten", wrong: ["nur Licht", "eine Batterie ohne Spule"], why: "Magnetfelder ziehen an und stoßen ab." },
					{ q: "In welchen Geräten arbeiten Mikrofon und Lautsprecher zusammen?", right: "im Telefon und im Megafon", wrong: ["in einer Glühlampe", "in einem Thermometer"], why: "Schall wird übertragen oder verstärkt." },
				], [
					{ q: "Warum kann man einen Lautsprecher auch als einfaches Mikrofon benutzen?", right: "Er ist gleich aufgebaut; Schall bewegt die Spule im Magnetfeld und erzeugt Spannung.", wrong: ["Weil er Strom speichert", "Das ist unmöglich."], why: "Die Umwandlung läuft dann umgekehrt." },
					{ q: "Was ändert sich an der Wechselspannung, wenn du lauter sprichst?", right: "Ihr Scheitelwert wird größer.", wrong: ["Ihre Frequenz wird kleiner.", "Sie wird zu Gleichspannung."], why: "Die Membran schwingt weiter aus." },
					{ q: "Wozu braucht ein Megafon eine Schaltung zwischen Mikrofon und Lautsprecher?", right: "Sie verstärkt die schwache Wechselspannung.", wrong: ["Sie wandelt Schall in Licht.", "Sie kühlt den Magneten."], why: "Sonst wäre der Lautsprecher kaum zu hören." },
				]),
				{
					id: "frequenz",
					make: (rng, level) => {
						if (level === 1) {
							const f = rng.pick([200, 300, 440, 500]);
							const t = rng.pick([2, 3, 5]);
							return numberTask(level, {
								prompt: `Ein Lautsprecher gibt einen Ton mit ${f} Hz ab. Wie oft schwingt die Membran in ${t} Sekunden?`,
								given: [`f = ${f} Hz`, `t = ${t} s`],
								hint: "Schwingungen = Frequenz · Zeit",
								answer: f * t,
								unit: "Schwingungen",
								digits: 0,
								steps: ["Hertz heißt: Schwingungen pro Sekunde.", `${f} · ${t}`, `<strong>${fmt(f * t, 0)} Schwingungen</strong>`],
							});
						}
						const f = rng.pick([250, 500, 1000]);
						return numberTask(level, {
							prompt: `Eine Mikrofonspannung schwingt ${f}-mal pro Sekunde. Wie viele Millisekunden dauert eine einzelne Schwingung?`,
							given: [`f = ${f} Hz`],
							hint: "",
							answer: 1000 / f,
							unit: "ms",
							digits: 0,
							steps: ["Eine Sekunde = 1000 ms, aufgeteilt auf alle Schwingungen.", `1000 : ${f}`, `<strong>${fmt(1000 / f, 0)} ms</strong>`],
							slips: [{ value: f / 1000, hint: "Teile 1000 ms durch die Zahl der Schwingungen." }],
						});
					},
				},
				choicePool("umwandlung", "Mikrofon: Schall → Spannung · Lautsprecher: Spannung → Schall", [
					{ q: "Welche Energieumwandlung findet im Lautsprecher statt?", right: "elektrische Energie → Schall (Bewegungsenergie der Luft)", wrong: ["Schall → elektrische Energie", "Licht → Wärme"], why: "Das Mikrofon wandelt umgekehrt." },
					{ q: "Was bewegt sich im Mikrofon zuerst, wenn Schall ankommt?", right: "die Membran", wrong: ["der Dauermagnet", "das Kabel"], why: "Sie nimmt die Druckschwankungen der Luft auf." },
					{ q: "Was hört man, wenn die Frequenz steigt?", right: "einen höheren Ton", wrong: ["einen lauteren Ton", "Stille"], why: "Frequenz bestimmt die Tonhöhe." },
				], [
					{ q: "Warum braucht ein Lautsprecher Wechselstrom und keinen Gleichstrom?", right: "Nur ein wechselnder Strom bewegt die Spule hin und her.", wrong: ["Weil Gleichstrom zu schwach ist", "Weil der Magnet Gleichstrom speichert"], why: "Gleichstrom würde die Membran nur einmal auslenken." },
					{ q: "Ein Ton wird leiser, die Tonhöhe bleibt. Was ändert sich an der Spannung im Lautsprecherkabel?", right: "Nur ihr Scheitelwert wird kleiner.", wrong: ["Nur ihre Frequenz wird kleiner.", "Beides bleibt gleich."], why: "Lautstärke und Tonhöhe sind getrennte Merkmale." },
					{ q: "Welche Rolle spielt der Dauermagnet im Mikrofon?", right: "In seinem Magnetfeld erzeugt die bewegte Spule eine Spannung.", wrong: ["Er zieht die Schallwellen an.", "Er speichert die Sprache."], why: "Ohne Magnetfeld keine Induktion." },
				]),
			],
			done: "Du beschreibst, wie Mikrofon und Lautsprecher Schall und Wechselspannung ineinander umwandeln.",
		},
		{
			id: "sensoren",
			title: "Sensoren in technischen Geräten",
			subtitle: "Begründe den Einsatz verschiedener Sensoren in technischen Geräten.",
			section: "4.5",
			why: "Dein Handy dimmt den Bildschirm im Dunkeln, die Heizung hält die Temperatur, die Alarmanlage merkt ein offenes Fenster. Dahinter stecken Sensoren.",
			text: [
				"Ein <strong>Sensor</strong> nimmt eine Größe aus der Umwelt auf und wandelt sie in ein elektrisches Signal um. Wie die Sinneszellen beim Menschen liefert er die Informationen, mit denen eine Schaltung arbeitet.",
				"Der <strong>Fotowiderstand</strong> (LDR) ist ein <strong>Lichtsensor</strong>: Je heller es ist, desto kleiner ist sein Widerstand. Einsatz: Straßenlaternen, Lichtschranken, automatische Bildschirmhelligkeit. Der <strong>Heißleiter</strong> (NTC) ist ein <strong>Temperatursensor</strong>: Je wärmer, desto kleiner sein Widerstand. Einsatz: Fieberthermometer, Heizungsregelung, Überwachung von Akkus. Der <strong>Reed-Kontakt</strong> schließt, wenn ein Magnet in die Nähe kommt. Einsatz: Fenster- und Türkontakte, Fahrradtacho.",
				"Welcher Sensor eingesetzt wird, richtet sich nach der Größe, die das Gerät erkennen soll: Licht, Temperatur, Magnetfeld, Schall (Mikrofon), Bewegung oder Druck. Gute Sensoren reagieren schnell und zuverlässig, sind klein und billig.",
			],
			example: "Eine Straßenlaterne soll bei Dämmerung angehen. Ein Fotowiderstand hat im Modell bei voller Helligkeit etwa 10 kΩ, im Dunkeln etwa 1000 kΩ. Steigt sein Widerstand stark an, schaltet die Schaltung die Lampe ein. Ein Temperatursensor wäre hier ungeeignet: Es wird abends nicht unbedingt kälter.",
			rule: "Sensoren wandeln Größen der Umwelt in elektrische Signale um. Fotowiderstand: heller → kleinerer Widerstand. Heißleiter: wärmer → kleinerer Widerstand. Reed-Kontakt: schließt bei Magnet. Die Aufgabe des Geräts bestimmt den Sensor.",
			formulas: [
				{ name: "Sensoren", html: "LDR: Licht ↑ → R ↓ · NTC: Temperatur ↑ → R ↓ · Reed: Magnet nah → Kontakt zu", quantities: "R Widerstand" },
			],
			quiz: { q: "Welcher Sensor eignet sich für eine Alarmanlage am Fenster?", right: "ein Reed-Kontakt mit Magnet am Fensterflügel", wrong: ["ein Heißleiter", "ein Mikrofon im Keller"], why: "Öffnet sich das Fenster, öffnet sich der Kontakt." },
			lab: sensorLab,
			exercises: [
				choicePool("welcher-sensor", "Licht: LDR · Temperatur: NTC · Magnet: Reed", [
					{ q: "Welcher Sensor misst die Temperatur?", right: "der Heißleiter (NTC)", wrong: ["der Fotowiderstand", "der Reed-Kontakt"], why: "Sein Widerstand sinkt bei Wärme." },
					{ q: "Was passiert mit dem Widerstand eines Fotowiderstands, wenn es hell wird?", right: "Er wird kleiner.", wrong: ["Er wird größer.", "Er bleibt gleich."], why: "Licht macht ihn leitfähiger." },
					{ q: "Wodurch schließt ein Reed-Kontakt?", right: "durch einen Magneten in der Nähe", wrong: ["durch Licht", "durch Wärme"], why: "Die Kontaktzungen werden magnetisch angezogen." },
				], [
					{ q: "Warum hat ein Handy einen Lichtsensor neben der Kamera?", right: "Es passt die Bildschirmhelligkeit an die Umgebung an.", wrong: ["Um die Temperatur zu messen", "Um Magnetfelder zu erkennen"], why: "Spart Akku und schont die Augen." },
					{ q: "Warum wird in Akkus ein Temperatursensor eingebaut?", right: "Damit das Laden abbricht, wenn der Akku zu heiß wird.", wrong: ["Damit er heller leuchtet", "Damit er sich schneller entlädt"], why: "Überhitzung kann gefährlich sein." },
					{ q: "Wie zählt ein Fahrradtacho die Umdrehungen des Rades?", right: "Ein Magnet an der Speiche schließt bei jeder Umdrehung kurz einen Reed-Kontakt.", wrong: ["Ein Fotowiderstand misst die Sonne.", "Ein Heißleiter misst die Reifentemperatur."], why: "Jeder Impuls ist eine Umdrehung." },
				]),
				{
					id: "tacho",
					make: (rng, level) => {
						if (level === 1) {
							const u = rng.pick([2, 2.2]);
							const n = rng.pick([100, 150, 200]);
							return numberTask(level, {
								prompt: `Ein Fahrradtacho zählt ${n} Impulse des Reed-Kontakts, einen pro Radumdrehung. Der Radumfang ist ${fmt(u, 1)} m. Welche Strecke ist das?`,
								given: [`${n} Impulse`, `Umfang ${fmt(u, 1)} m`],
								hint: "Strecke = Umdrehungen · Umfang",
								answer: n * u,
								unit: "m",
								digits: 0,
								steps: ["Jede Umdrehung legt einen Umfang zurück.", `${n} · ${fmt(u, 1)}`, `<strong>${fmt(n * u, 0)} m</strong>`],
							});
						}
						const n = rng.pick([150, 200, 250]);
						return numberTask(level, {
							prompt: `Der Reed-Kontakt eines Fahrradtachos schließt ${n}-mal pro Minute, der Radumfang ist 2 m. Welche Geschwindigkeit zeigt der Tacho in km/h an?`,
							given: [`${n} Impulse pro Minute`, "Umfang 2 m"],
							hint: "",
							answer: (n * 2 * 60) / 1000,
							unit: "km/h",
							digits: 0,
							steps: [`pro Minute ${n} · 2 m = ${n * 2} m`, `${n * 2} m · 60 : 1000`, `<strong>${fmt((n * 2 * 60) / 1000, 0)} km/h</strong>`],
							slips: [{ value: n * 2, hint: "Das sind Meter pro Minute; rechne in km/h um." }],
						});
					},
				},
				choicePool("einsatz", "Die Aufgabe bestimmt den Sensor.", [
					{ q: "Welchen Sensor braucht eine Straßenlaterne, die bei Dämmerung angeht?", right: "einen Lichtsensor (Fotowiderstand)", wrong: ["einen Temperatursensor", "einen Reed-Kontakt"], why: "Sie soll auf Helligkeit reagieren." },
					{ q: "Welchen Sensor braucht ein Heizungsthermostat?", right: "einen Temperatursensor", wrong: ["einen Lichtsensor", "ein Mikrofon"], why: "Er regelt nach der Raumtemperatur." },
					{ q: "Was haben Sensoren und Sinneszellen gemeinsam?", right: "Beide wandeln Reize aus der Umwelt in elektrische Signale um.", wrong: ["Beide bestehen aus Metall.", "Beide brauchen eine Batterie."], why: "Sie liefern Informationen zur Verarbeitung." },
				], [
					{ q: "Ein Kühlschrank soll Alarm geben, wenn die Tür zu lange offen ist. Welcher Sensor passt?", right: "ein Reed-Kontakt mit Magnet an der Tür", wrong: ["ein Fotowiderstand auf dem Dach", "ein Mikrofon im Gemüsefach"], why: "Er erkennt, ob die Tür geschlossen ist." },
					{ q: "Warum ist ein Heißleiter für eine Lichtschranke ungeeignet?", right: "Er reagiert auf Temperatur, nicht auf Licht.", wrong: ["Weil er zu klein ist", "Weil er keinen Widerstand hat"], why: "Der Sensor muss zur Messgröße passen." },
					{ q: "Warum werden in Autos viele verschiedene Sensoren verbaut?", right: "Viele Größen müssen überwacht werden: Temperatur, Abstand, Licht, Drehzahl.", wrong: ["Weil ein Sensor alles misst", "Nur aus Gründen des Designs"], why: "Jeder Sensor erfasst eine bestimmte Größe." },
				]),
			],
			done: "Du begründest, welcher Sensor in welchem technischen Gerät sinnvoll ist.",
		},
		{
			id: "bauteile",
			title: "Diode, Leuchtdiode, Reed-Kontakt und Transistor",
			subtitle: "Erkläre Funktion und Aufbau von Bauteilen, die Informationen in Schaltungen verarbeiten und ausgeben.",
			section: "4.5",
			why: "Fast jedes Gerät zeigt mit einer kleinen Leuchte an, ob es an ist. Diese Leuchte ist eine Leuchtdiode, und sie leuchtet nur, wenn man sie richtig herum einbaut.",
			text: [
				"Eine <strong>Diode</strong> lässt Strom nur in einer Richtung durch: in <strong>Durchlassrichtung</strong> leitet sie, in <strong>Sperrrichtung</strong> sperrt sie. Sie hat zwei Anschlüsse, die <strong>Anode</strong> (an Plus) und die <strong>Kathode</strong> (an Minus, auf dem Gehäuse mit einem Ring markiert). Im Schaltzeichen zeigt die Pfeilspitze die Durchlassrichtung.",
				"Eine <strong>Leuchtdiode</strong> (LED) ist eine Diode, die in Durchlassrichtung leuchtet. Das längere Bein ist die Anode. Sie braucht einen <strong>Vorwiderstand</strong>, sonst wird der Strom zu groß und sie geht kaputt. LEDs geben Informationen aus: Kontrollleuchten, Anzeigen, Bildschirme. Ein <strong>Reed-Kontakt</strong> besteht aus zwei Kontaktzungen aus Eisen in einem kleinen Glasröhrchen. Ein Magnet magnetisiert sie, sie ziehen sich an und schließen den Stromkreis.",
				"Der <strong>Transistor</strong> (vor allem im M-Zug) hat drei Anschlüsse: Basis, Kollektor und Emitter. Ein kleiner Strom in die Basis schaltet einen großen Strom zwischen Kollektor und Emitter ein. So arbeitet er als elektronischer <strong>Schalter</strong> oder <strong>Verstärker</strong>, z. B. im Megafon oder in einer Alarmanlage. Bei Siliziumtransistoren braucht die Basis dazu etwa 0,7 V.",
			],
			example: "Eine rote LED braucht etwa 2 V, die Batterie liefert 9 V. Am Vorwiderstand müssen also 9 V − 2 V = 7 V abfallen. Soll ein Strom von 0,02 A fließen, braucht man R = 7 V : 0,02 A = 350 Ω.",
			rule: "Dioden leiten nur in Durchlassrichtung; LEDs leuchten dabei und brauchen einen Vorwiderstand. Ein Reed-Kontakt schließt bei einem Magneten. Ein Transistor schaltet mit kleinem Basisstrom einen großen Strom: elektronischer Schalter und Verstärker.",
			formulas: [
				{ name: "Vorwiderstand einer LED", html: "R = (U<sub>Batterie</sub> − U<sub>LED</sub>) : I", quantities: "U Spannung in V, I Stromstärke in A, R in Ω" },
				{ name: "Transistor", html: "kleiner Basisstrom → großer Kollektorstrom", quantities: "Anschlüsse: Basis, Kollektor, Emitter" },
			],
			quiz: { q: "Warum leuchtet eine LED nicht, wenn man sie umgedreht einbaut?", right: "Sie ist dann in Sperrrichtung und lässt keinen Strom durch.", wrong: ["Weil die Batterie leer wird", "Weil sie zu heiß wird"], why: "Dioden leiten nur in eine Richtung." },
			lab: partsLab,
			exercises: [
				choicePool("diode", "Durchlassrichtung leitet, Sperrrichtung sperrt", [
					{ q: "Was macht eine Diode?", right: "Sie lässt Strom nur in eine Richtung durch.", wrong: ["Sie speichert Strom.", "Sie macht Strom lauter."], why: "Durchlass- und Sperrrichtung." },
					{ q: "Welches Bein einer LED ist die Anode?", right: "das längere", wrong: ["das kürzere", "beide gleich"], why: "Die Anode gehört an Plus." },
					{ q: "Woraus besteht ein Reed-Kontakt?", right: "aus zwei Kontaktzungen aus Eisen in einem Glasröhrchen", wrong: ["aus einem Halbleiterkristall", "aus einer Spule und einer Membran"], why: "Ein Magnet schließt sie." },
				], [
					{ q: "Warum braucht eine LED einen Vorwiderstand?", right: "Er begrenzt den Strom, damit die LED nicht zerstört wird.", wrong: ["Damit sie heller leuchtet", "Damit sie in Sperrrichtung leuchtet"], why: "Ohne ihn wird der Strom zu groß." },
					{ q: "Warum eignet sich ein Reed-Kontakt als Fensterkontakt?", right: "Er schließt nur, solange der Magnet am Fensterflügel nahe ist.", wrong: ["Weil er Licht misst", "Weil er Wärme erkennt"], why: "Öffnet man das Fenster, öffnet sich der Kontakt." },
					{ q: "Wozu dient ein Transistor in einer Alarmanlage?", right: "Ein schwaches Sensorsignal schaltet über ihn den Summer ein.", wrong: ["Er misst das Licht.", "Er erzeugt den Ton selbst."], why: "Er ist ein elektronischer Schalter." },
				]),
				{
					id: "vorwiderstand",
					make: (rng, level) => {
						const ub = rng.pick([5, 9, 12]);
						const ul = rng.pick([2, 3]);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Eine Batterie liefert ${ub} V, die Leuchtdiode braucht ${ul} V. Welche Spannung muss am Vorwiderstand abfallen?`,
								given: [`U<sub>Batterie</sub> = ${ub} V`, `U<sub>LED</sub> = ${ul} V`],
								hint: "Spannung am Vorwiderstand = Batteriespannung − LED-Spannung",
								answer: ub - ul,
								unit: "V",
								digits: 0,
								steps: ["Der Rest der Spannung liegt am Widerstand.", `${ub} − ${ul}`, `<strong>${ub - ul} V</strong>`],
								slips: [{ value: ub + ul, hint: "Ziehe die Spannung der LED ab." }],
							});
						}
						const i = rng.pick([0.01, 0.02]);
						return numberTask(level, {
							prompt: `Eine LED (${ul} V) soll an ${ub} V mit ${fmt(i, 2)} A leuchten. Welchen Vorwiderstand brauchst du?`,
							given: [`${ub} V`, `LED ${ul} V`, `I = ${fmt(i, 2)} A`],
							hint: "",
							answer: (ub - ul) / i,
							unit: "Ω",
							digits: 0,
							steps: [`Spannung am Widerstand: ${ub} − ${ul} = ${ub - ul} V`, `${ub - ul} : ${fmt(i, 2)}`, `<strong>${fmt((ub - ul) / i, 0)} Ω</strong>`],
							slips: [{ value: ub / i, hint: "Am Widerstand liegt nur die Spannung, die die LED übrig lässt." }],
						});
					},
				},
				choicePool("transistor", "Basis, Kollektor, Emitter: kleiner Strom schaltet großen", [
					{ q: "Wie viele Anschlüsse hat ein Transistor?", right: "drei", wrong: ["zwei", "vier"], why: "Basis, Kollektor, Emitter." },
					{ q: "Was steuert den Strom zwischen Kollektor und Emitter?", right: "ein kleiner Strom an der Basis", wrong: ["ein Magnet", "das Licht im Raum"], why: "So arbeitet der Transistor als Schalter." },
					{ q: "Welches Bauteil gibt in einer Schaltung eine Information als Licht aus?", right: "die Leuchtdiode", wrong: ["der Reed-Kontakt", "der Heißleiter"], why: "Sie zeigt z. B. an, ob ein Gerät an ist." },
				], [
					{ q: "Warum braucht man für einen Summer an einem Lichtsensor einen Transistor?", right: "Der Sensor liefert nur einen kleinen Strom, der Summer braucht einen größeren.", wrong: ["Weil der Summer sonst leuchtet", "Weil der Sensor Wechselstrom braucht"], why: "Der Transistor verstärkt beziehungsweise schaltet." },
					{ q: "Was passiert, wenn an der Basis eines Siliziumtransistors nur 0,3 V anliegen?", right: "Er schaltet nicht durch; der große Strom fließt nicht.", wrong: ["Er geht kaputt.", "Er leuchtet."], why: "Er braucht etwa 0,7 V." },
					{ q: "In welchem Gerät verstärken Transistoren Signale?", right: "im Megafon", wrong: ["in einer Taschenlampe ohne Elektronik", "in einem Magneten"], why: "Die schwache Mikrofonspannung wird verstärkt." },
				]),
			],
			done: "Du erklärst, wie Diode, Leuchtdiode, Reed-Kontakt und Transistor in Schaltungen arbeiten.",
		},
		{
			id: "schaltung-entwerfen",
			title: "Schaltpläne entwerfen und prüfen",
			subtitle: "Entwirf Schaltpläne zu einfachen technischen Geräten und überprüfe sie.",
			section: "4.5",
			tracks: ["M"],
			why: "Eine Alarmanlage soll losgehen, wenn jemand das Licht im Keller ausschaltet, aber nicht bei Tageslicht. Ob dein Entwurf das kann, zeigt erst der Test.",
			text: [
				"Ein <strong>Schaltplan</strong> zeigt mit genormten Schaltzeichen, wie Bauteile verbunden sind: Batterie, Widerstand, einstellbarer Widerstand (Potentiometer), Fotowiderstand, Transistor, Leuchtdiode, Summer und Leitungen. Man zeichnet mit Lineal, Leitungen waagrecht und senkrecht, Verbindungspunkte als Punkte.",
				"<strong>Alarmanlage mit Fotowiderstand</strong>: Fotowiderstand und einstellbarer Widerstand bilden einen <strong>Spannungsteiler</strong> an der Batterie; ihre Verbindung führt zur Basis des Transistors. Wird es dunkel, steigt der Widerstand des Fotowiderstands, an ihm liegt mehr Spannung. Erreicht sie etwa 0,7 V, schaltet der Transistor und der <strong>Summer</strong> im Kollektorkreis ertönt. Mit dem einstellbaren Widerstand legt man fest, bei welcher Helligkeit das passiert.",
				"<strong>Vorgehen</strong>: Aufgabe klären (Was soll das Gerät tun?), Bauteile auswählen, Schaltplan zeichnen, auf dem Steckbrett nachbauen und mit verschiedenen Bedingungen testen. Funktioniert es nicht, prüft man Leitungen, Polung von LED und Transistor und die Einstellung. Den Nachbau macht ihr im Unterricht; das Modell hier hilft beim Planen.",
			],
			example: "Bei Helligkeit 20 % hat der Fotowiderstand im Modell etwa 47,6 kΩ. Mit dem Regler auf 500 kΩ liegen an der Basis 9 V · 47,6 : (47,6 + 500) ≈ 0,78 V: Alarm. Bei voller Helligkeit sind es nur etwa 9 V · 9,9 : 509,9 ≈ 0,17 V: still. Der Entwurf erfüllt die Aufgabe.",
			rule: "Ein Schaltplan zeigt Bauteile mit Schaltzeichen. Bei der Alarmanlage teilen Fotowiderstand und einstellbarer Widerstand die Spannung; wird es dunkel, steigt die Spannung an der Basis, der Transistor schaltet den Summer. Jeden Entwurf baut man nach und testet ihn.",
			formulas: [
				{ name: "Spannungsteiler", html: "U<sub>Basis</sub> = U · R<sub>LDR</sub> : (R<sub>LDR</sub> + R<sub>Regler</sub>)", quantities: "U = 9 V; Transistor schaltet ab etwa 0,7 V" },
				{ name: "Vorgehen", html: "Aufgabe → Bauteile → Schaltplan → Nachbau → Test → Verbesserung", quantities: "" },
			],
			quiz: { q: "Warum schaltet die Alarmanlage bei Dunkelheit?", right: "Der Widerstand des Fotowiderstands steigt, die Spannung an der Basis wächst über 0,7 V.", wrong: ["Weil die Batterie im Dunkeln mehr Spannung liefert", "Weil der Summer Licht braucht"], why: "Der Spannungsteiler verschiebt sich." },
			lab: alarmLab,
			exercises: [
				{
					id: "spannungsteiler",
					make: (rng, level) => {
						const pairs: Array<[number, number]> = [[50, 400], [100, 800], [90, 360], [60, 540]];
						const [rl, rp] = rng.pick(pairs);
						const u = (9 * rl) / (rl + rp);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Fotowiderstand ${rl} kΩ, einstellbarer Widerstand ${rp} kΩ, Batterie 9 V. Welche Spannung liegt am Fotowiderstand (an der Basis)?`,
								given: [`R<sub>LDR</sub> = ${rl} kΩ`, `R<sub>Regler</sub> = ${rp} kΩ`, "U = 9 V"],
								hint: "U<sub>Basis</sub> = 9 V · R<sub>LDR</sub> : (R<sub>LDR</sub> + R<sub>Regler</sub>)",
								answer: u,
								unit: "V",
								digits: 1,
								tolerance: 0.03,
								steps: [`9 · ${rl} : (${rl} + ${rp})`, `9 · ${rl} : ${rl + rp}`, `<strong>${fmt(u, 1)} V</strong>: ${u >= 0.7 ? "Alarm" : "still"}`],
								slips: [{ value: (9 * rp) / (rl + rp), hint: "Gefragt ist die Spannung am Fotowiderstand, nicht am Regler." }],
							});
						}
						const dark = rng.pick([35, 70, 140]);
						const max = (dark * 8.3) / 0.7;
						return numberTask(level, {
							prompt: `Bei Dämmerung hat der Fotowiderstand ${dark} kΩ. Wie groß darf der Regler höchstens sein, damit dann gerade 0,7 V an der Basis liegen (Batterie 9 V)?`,
							given: [`R<sub>LDR</sub> = ${dark} kΩ`, "U = 9 V", "Schaltschwelle 0,7 V"],
							hint: "",
							answer: max,
							unit: "kΩ",
							digits: 0,
							tolerance: 0.02,
							steps: ["Am Fotowiderstand 0,7 V, am Regler 9 V − 0,7 V = 8,3 V; die Widerstände stehen im selben Verhältnis.", `${dark} · 8,3 : 0,7`, `<strong>≈ ${fmt(max, 0)} kΩ</strong>`],
							slips: [{ value: (dark * 9) / 0.7, hint: "Am Regler liegen nur 9 V − 0,7 V." }],
						});
					},
				},
				choicePool("schaltplan", "Schaltzeichen, Spannungsteiler, Transistor, Summer", [
					{ q: "Was zeigt ein Schaltplan?", right: "wie Bauteile mit Schaltzeichen verbunden sind", wrong: ["wie ein Gerät von außen aussieht", "den Preis der Bauteile"], why: "Er ist die Bauanleitung der Schaltung." },
					{ q: "Wozu dient der einstellbare Widerstand in der Alarmanlage?", right: "Damit legt man fest, bei welcher Helligkeit sie auslöst.", wrong: ["Er erzeugt den Ton.", "Er misst die Temperatur."], why: "Er verschiebt den Spannungsteiler." },
					{ q: "Welches Bauteil gibt in der Alarmanlage den Alarm aus?", right: "der Summer", wrong: ["der Fotowiderstand", "die Batterie"], why: "Der Transistor schaltet ihn ein." },
				], [
					{ q: "Die Alarmanlage löst schon bei Tageslicht aus. Was änderst du?", right: "den Regler auf einen größeren Widerstand stellen", wrong: ["eine stärkere Batterie einsetzen", "den Fotowiderstand abdecken"], why: "Dann bleibt die Basisspannung bei Licht unter 0,7 V." },
					{ q: "Der Summer bleibt auch im Dunkeln still. Was prüfst du zuerst?", right: "Leitungen, Polung des Transistors und die Einstellung des Reglers", wrong: ["die Farbe der Kabel", "die Größe des Steckbretts"], why: "Systematisch Fehler suchen." },
					{ q: "Warum testet man einen Entwurf bei verschiedener Helligkeit?", right: "Er muss im Dunkeln auslösen und bei Licht still bleiben.", wrong: ["Weil der Schaltplan sonst ungültig ist", "Damit die Batterie leer wird"], why: "Nur so ist die Aufgabe erfüllt." },
				]),
				choicePool("geraete", "Erst die Aufgabe, dann Bauteile und Schaltplan", [
					{ q: "Welches Bauteil brauchst du für eine Anlage, die bei offenem Fenster eine LED einschaltet?", right: "einen Reed-Kontakt", wrong: ["einen Heißleiter", "ein Mikrofon"], why: "Er erkennt den Magneten am Fenster." },
					{ q: "Was gehört zu jeder LED im Schaltplan?", right: "ein Vorwiderstand", wrong: ["ein Magnet", "ein Lautsprecher"], why: "Er begrenzt den Strom." },
					{ q: "Womit baut man eine Schaltung zum Testen auf?", right: "auf einem Steckbrett", wrong: ["auf einem Blatt Papier", "im Kühlschrank"], why: "Bauteile lassen sich ohne Löten verbinden." },
				], [
					{ q: "Eine Anlage soll bei Hitze einen Summer einschalten. Welchen Sensor setzt du statt des Fotowiderstands ein?", right: "einen Heißleiter (NTC)", wrong: ["einen Reed-Kontakt", "eine Leuchtdiode"], why: "Er reagiert auf Temperatur." },
					{ q: "Warum ist der erste Entwurf einer Schaltung selten perfekt?", right: "Erst der Test zeigt, ob alle Bedingungen erfüllt sind; dann verbessert man.", wrong: ["Weil Schaltpläne nie stimmen", "Weil Bauteile immer kaputt sind"], why: "Entwerfen, bauen, testen, verbessern." },
					{ q: "Wie zeichnet man Leitungen im Schaltplan?", right: "gerade, waagrecht und senkrecht, mit Punkten an Verbindungen", wrong: ["als Schlangenlinien", "gar nicht"], why: "So bleibt der Plan übersichtlich." },
				]),
			],
			done: "Du entwirfst den Schaltplan einer Alarmanlage und prüfst ihn mit Tests.",
		},
	],
);
