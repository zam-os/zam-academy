import { NET_PATTERNS, oppositeFace, SOLIDS } from "../../models";
import {
	cranePicture,
	diePicture,
	obliquePicture,
	parcelPicture,
	rampPicture,
	scissorsPicture,
} from "../scenes/s3b";
import type { StudioLesson } from "../types";

export const S3B: StudioLesson[] = [
	{
		id: "ge-7-winkel",
		picture: cranePicture,
		explore: {
			kind: "slide",
			from: "Start",
			to: "ganz herum",
			label: "Den Kran drehen",
			stops: [
				"40°: ein spitzer Winkel.",
				"90°: ein rechter Winkel, wie die Ecke im Heft.",
				"130°: stumpf, mehr als ein rechter Winkel.",
				"180°: gestreckt, eine gerade Linie.",
				"270°: überstumpf, mehr als halb herum.",
				"360°: einmal ganz herum!",
			],
			goal: 5,
		},
		finalLook: "4",
		hook: "Dreh den Kran einmal ganz herum! Wie heißen die Winkel?",
		found:
			"Ein ganzer Kreis hat *360°*. Dazwischen hat jeder Winkel einen eigenen Namen.",
		pieces: [
			{
				title: "Scheitel und Schenkel",
				text: "Ein Winkel hat einen *Scheitel* und zwei *Schenkel*. Er misst in Grad (°), wie weit die Schenkel auseinandergehen. Winkel heißen α, β, γ.",
				lab: { a: 60 },
				chips: [
					[
						{ role: "plain", label: "Drehpunkt", text: "Scheitel" },
						{ role: "plain", label: "zwei Halbgeraden", text: "Schenkel" },
						{ role: "result", text: "α = 60°" },
					],
				],
			},
			{
				title: "Sieben Namen",
				text: "An den Grenzen liegen *Nullwinkel*, *rechter*, *gestreckter* und *Vollwinkel*. Dazwischen heißen sie *spitz*, *stumpf* und *überstumpf*.",
				lab: { a: 135 },
				chips: [
					[
						{ role: "rule", label: "Grenzen", text: "0°, 90°, 180°, 360°" },
						{ role: "first", label: "über 0°, unter 90°", text: "spitz" },
					],
					[
						{ role: "second", label: "über 90°, unter 180°", text: "stumpf" },
						{ role: "warn", label: "über 180°, unter 360°", text: "überstumpf" },
					],
				],
			},
			{
				title: "Messen mit dem Geodreieck",
				text: "Lege den Nullpunkt auf den Scheitel und die lange Kante auf einen Schenkel. Nimm die Skala, die dort bei *0°* beginnt.",
				lab: { a: 120 },
				chips: [
					[
						{ role: "result", label: "richtig", text: "120°" },
						{ role: "warn", label: "falsche Skala", text: "60°" },
					],
				],
			},
			{
				title: "Über 180° hinaus",
				text: "So weit reicht das Geodreieck nicht. Miss den *kleinen Winkel* daneben und ziehe ihn von 360° ab.",
				lab: { a: 290 },
				chips: [
					[
						{ role: "first", label: "gemessen", text: "70°" },
						{ role: "result", label: "überstumpf", text: "360° − 70° = 290°" },
					],
				],
			},
		],
		read: (v) =>
			v.a % 90 === 0
				? [
						"Nullwinkel: Beide Schenkel liegen aufeinander.",
						"Genau 90°: ein rechter Winkel.",
						"Genau 180°: Die Schenkel bilden eine gerade Linie.",
						"270° ist mehr als halb herum, also überstumpf.",
						"Einmal ganz herum: ein Vollwinkel.",
					][v.a / 90]
				: v.a < 90
					? `Spitz: Bis zum rechten Winkel fehlen ${90 - v.a}°.`
					: v.a < 180
						? `Stumpf: ${v.a - 90}° mehr als ein rechter Winkel.`
						: `Überstumpf: ${v.a - 180}° mehr als ein gestreckter Winkel.`,
		orders: [
			{
				hint: "90° und noch einmal 45° weiter.",
				done: "135° liegt zwischen 90° und 180°: stumpf.",
			},
			{
				hint: "Beide Schenkel sollen eine gerade Linie bilden.",
				done: "180°: gestreckt, genau halb herum.",
			},
			{
				hint: "Dreh weiter als 180°, bis der Arm nach unten zeigt.",
				done: "270° ist überstumpf. Es bleibt ein rechter Winkel übrig.",
			},
		],
		tip: "Ist 135° größer als ein rechter Winkel?",
		slips: [
			"Spitze Winkel sind kleiner als 90°.",
			"Überstumpfe Winkel sind größer als 180°.",
		],
		job: "Stell deinen Kran ein!",
		start: "Mein Winkel ist …",
		sample:
			"Mein Winkel ist 220° groß. Er heißt überstumpf, denn er ist größer als 180° und kleiner als 360°. Übrig bleiben 140°.",
		points: [
			"Du nennst die *Größe* in Grad.",
			"Du sagst, *wie der Winkel heißt* und warum.",
		],
		plan: { a: 220 },
		topic: "Einmal ganz herum",
		note: "Der Winkel misst die Drehung.",
	},
	{
		id: "ge-8-winkelpaare",
		picture: scissorsPicture,
		explore: {
			kind: "slide",
			from: "fast zu",
			to: "offen",
			label: "Die Schere öffnen",
			stops: [
				"Vorne 16°, hinten 16°.",
				"Vorne 40°. Und hinten? Auch 40°!",
				"60° vorne, 60° hinten.",
				"90° auf beiden Seiten. Immer gleich!",
			],
			goal: 3,
		},
		finalLook: "2",
		hook: "Öffne die Schere! Vergleiche den Winkel vorne und hinten.",
		found:
			"Die beiden Winkel sind *immer gleich groß*. Sie heißen *Scheitelwinkel*.",
		pieces: [
			{
				title: "Gegenüber: gleich groß",
				text: "Zwei Geraden, die sich schneiden, bilden vier Winkel. Die *gegenüberliegenden* heißen *Scheitelwinkel*.",
				lab: { a: 50 },
				chips: [
					[
						{ role: "first", label: "Scheitelwinkel", text: "α = γ" },
						{ role: "second", label: "Scheitelwinkel", text: "β = δ" },
					],
				],
			},
			{
				title: "Nebeneinander: 180°",
				text: "Winkel *nebeneinander* heißen *Nebenwinkel*. Zusammen bilden sie eine gerade Linie, also 180°.",
				lab: { a: 120 },
				chips: [
					[{ role: "result", text: "α + β = 180°" }],
					[{ role: "plain", text: "120° + 60° = 180°" }],
				],
			},
			{
				title: "Einer verrät alle vier",
				text: "Kennst du *einen* Winkel, kannst du die anderen ausrechnen. Du musst nicht mehr messen.",
				lab: { a: 50 },
				chips: [
					[
						{ role: "first", label: "gegeben", text: "α = 50°" },
						{ role: "first", label: "gegenüber", text: "γ = 50°" },
					],
					[{ role: "second", label: "daneben", text: "β = δ = 180° − 50° = 130°" }],
				],
			},
		],
		read: (v) =>
			v.a === 90
				? "Alle vier Winkel sind gleich groß: Die Straßen stehen senkrecht."
				: `Neben α = ${v.a}° liegen zweimal ${180 - v.a}°.`,
		orders: [
			{
				hint: "Die vier Winkel sind zusammen 360°. Teile durch 4.",
				done: "Viermal 90°: Die Straßen stehen senkrecht aufeinander.",
			},
			{
				hint: "Rechne 180° − 60°.",
				done: "α = 120°, daneben 60°. Zusammen 180°.",
			},
			{
				hint: "Der Scheitelwinkel ist genauso groß wie α.",
				done: "α = 35°, also ist auch γ = 35°.",
			},
		],
		tip: "Nebenwinkel bilden zusammen eine gerade Linie.",
		slips: [
			"65° hat der Scheitelwinkel gegenüber.",
			"25° fehlen bis 90°. Du brauchst aber 180°.",
		],
		job: "Leg zwei Straßen über Kreuz!",
		start: "Mein Winkel α ist …",
		sample:
			"Mein Winkel α ist 75°. Der Scheitelwinkel γ ist auch 75°. Die Nebenwinkel sind 180° − 75° = 105° groß.",
		points: [
			"Du nennst den *Scheitelwinkel*.",
			"Du rechnest den *Nebenwinkel* aus.",
		],
		plan: { a: 75 },
		topic: "Die Schere und die Kreuzung",
		note: "Gegenüber gleich, daneben 180°.",
	},
	{
		id: "ge-9-koerper",
		picture: rampPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "Kiste", say: "Der Würfel bleibt liegen. Er hat nur ebene Flächen." },
				{ text: "Dose", say: "Der Zylinder rollt auf seiner gekrümmten Fläche." },
				{ text: "Ball", say: "Die Kugel rollt in jede Richtung. Sie hat keine Kante." },
			],
		},
		finalLook: "3",
		hook: "Leg etwas auf die Rampe! Was rollt hinunter?",
		found:
			"Nur Körper mit einer *gekrümmten Fläche* rollen. Ebene Flächen bleiben liegen.",
		pieces: [
			{
				title: "Ecken, Kanten, Flächen",
				text: "Zwei Flächen treffen sich an einer *Kante*, Kanten treffen sich an einer *Ecke*. *Würfel* und *Quader* haben gleich viele davon.",
				lab: { body: 1, show: 0 },
				chips: [
					[
						{ role: "first", label: "Ecken", text: "8" },
						{ role: "second", label: "Kanten", text: "12" },
						{ role: "result", label: "Flächen", text: "6" },
					],
				],
			},
			{
				title: "Prisma und Pyramide",
				text: "Das *Prisma* hat unten und oben das gleiche Vieleck, parallel zueinander. Bei der *Pyramide* laufen Dreiecke in einer Spitze zusammen.",
				lab: { body: 3, show: 0 },
				chips: [
					[{ role: "first", label: "dreiseitiges Prisma", text: "6 Ecken, 9 Kanten, 5 Flächen" }],
					[{ role: "second", label: "viereckige Pyramide", text: "5 Ecken, 8 Kanten, 5 Flächen" }],
				],
			},
			{
				title: "Runde Körper",
				text: "*Zylinder*, *Kegel* und *Kugel* haben eine *gekrümmte* Fläche. Kanten gibt es nur am Rand ihrer Kreise.",
				lab: { body: 4, show: 1 },
				chips: [
					[
						{ role: "first", label: "Zylinder", text: "2 Kreise, 2 Kanten" },
						{ role: "second", label: "Kegel", text: "1 Kreis, 1 Kante" },
					],
					[{ role: "result", label: "Kugel", text: "keine Kante, keine Ecke" }],
				],
			},
		],
		read: (v) => {
			const { form } = SOLIDS[v.body];
			return `Außen: ${form}.`;
		},
		orders: [
			{
				hint: "Er hat zwei Dreiecke und drei Rechtecke.",
				done: "Das dreiseitige Prisma: 6 Ecken, 9 Kanten, 5 Flächen.",
			},
			{
				hint: "Vier Ecken liegen unten, eine ist oben.",
				done: "Die viereckige Pyramide: 4 + 1 = 5 Ecken.",
			},
			{
				hint: "Denk an eine Eiswaffel.",
				done: "Der Kegel: ein Kreis unten, eine Spitze oben.",
			},
		],
		tip: "Welcher Körper hat gar keinen Rand?",
		slips: [
			"Der Zylinder hat zwei Kanten: die Ränder von Boden und Deckel.",
			"Der Kegel hat eine Kante: den Rand des Kreises.",
		],
		job: "Such dir einen Körper für dein Haus aus!",
		start: "Mein Körper hat …",
		sample:
			"Mein Körper hat 5 Ecken, 8 Kanten und 5 Flächen. Es ist eine Pyramide. Unten ist ein Viereck, außen sind vier Dreiecke.",
		points: [
			"Du zählst *Ecken, Kanten und Flächen*.",
			"Du beschreibst die *Form* der Flächen.",
		],
		plan: { body: 3, show: 0 },
		topic: "Was rollt die Rampe hinunter?",
		note: "Zähle Ecken, Kanten, Flächen.",
	},
	{
		id: "ge-10-netze",
		picture: parcelPicture,
		explore: {
			kind: "slide",
			from: "zu",
			to: "flach",
			label: "Das Paket aufklappen",
			stops: [
				"Ein Paket. Du siehst nur drei Seiten.",
				"Die Seiten klappen auf …",
				"… immer weiter …",
				"… jetzt siehst du schon alle.",
				"Ganz flach: Das ist das Netz mit 6 Rechtecken.",
			],
			goal: 4,
		},
		finalLook: "4",
		hook: "Was passiert, wenn du ein Paket ganz aufklappst?",
		found:
			"Es wird flach: ein *Netz*. Jede Farbe kommt *zweimal* vor.",
		pieces: [
			{
				title: "Das Netz",
				text: "Ein *Netz* zeigt alle Flächen eines Körpers flach nebeneinander. Beim Quader sind je zwei Rechtecke *gegenüber* gleich groß.",
				look: "4",
				chips: [
					[
						{ role: "first", label: "Quader", text: "6 Rechtecke" },
						{ role: "second", label: "Würfel", text: "6 gleiche Quadrate" },
					],
				],
			},
			{
				title: "So zeichnest du es",
				text: "Zeichne einen *Streifen aus vier Rechtecken*, der um den Körper reicht. Setze oben und unten je ein Rechteck an.",
				lab: { a: 4, b: 3, c: 2 },
				chips: [
					[{ role: "first", label: "Breite des Streifens", text: "2 · (4 + 2) = 12 cm" }],
					[{ role: "second", label: "oben und unten", text: "4 cm mal 2 cm" }],
				],
			},
			{
				title: "Alle Kanten zusammen",
				text: "Jede Kantenlänge kommt beim Quader *viermal* vor. So weißt du, wie viel Draht ein Modell braucht.",
				lab: { a: 5, b: 5, c: 5 },
				chips: [
					[{ role: "rule", label: "Quader", text: "4 · (a + b + c)" }],
					[{ role: "result", label: "Würfel mit 5 cm", text: "12 · 5 cm = 60 cm" }],
				],
			},
		],
		read: (v) =>
			v.a === v.b && v.b === v.c
				? "Sechs gleiche Quadrate: das Netz eines Würfels."
				: `Zwei Rechtecke ${v.a} mal ${v.b}, zwei ${v.c} mal ${v.b}, zwei ${v.a} mal ${v.c}.`,
		orders: [
			{
				hint: "Alle drei Kanten auf 3 cm.",
				done: "Sechs Quadrate mit 3 cm: ein Würfel.",
			},
			{
				hint: "a + c muss 7 sein und b + 2 · c muss 5 sein. Probiere c = 2.",
				done: "a = 5, b = 1, c = 2: 2 · 7 = 14 und 1 + 4 = 5.",
			},
			{
				hint: "48 : 4 = 12. Welche drei verschiedenen Zahlen bis 5 ergeben 12?",
				done: "3 + 4 + 5 = 12, also 4 · 12 cm = 48 cm.",
			},
		],
		tip: "Zähle am Paket: oben, unten, vorne, hinten, links, rechts.",
		slips: [
			"4 Rechtecke hat nur der Streifen. Oben und unten fehlen noch.",
			"12 ist die Zahl der Kanten.",
		],
		job: "Entwirf die Schachtel für dein Geschenk!",
		start: "Mein Netz besteht aus …",
		sample:
			"Mein Netz besteht aus 6 Rechtecken. Immer zwei sind gleich groß. Alle Kanten zusammen sind 4 · (4 + 3 + 2) = 36 cm lang.",
		points: [
			"Du beschreibst die *sechs Rechtecke*.",
			"Du rechnest die *Kantenlänge* aus.",
		],
		plan: { a: 4, b: 3, c: 2 },
		topic: "Das Paket klappt auf",
		note: "Jedes Rechteck gibt es zweimal.",
	},
	{
		id: "ge-11-schraegbild",
		picture: obliquePicture,
		explore: {
			kind: "beats",
			calls: ["Vorderseite", "Nach hinten", "Hinten verbinden", "Verdeckte Kanten"],
			captions: [
				"Ein leeres Blatt. Gleich steht hier ein Haus!",
				"Die Vorderseite: so breit und hoch wie in echt.",
				"Schräge Linien nach hinten: 45° und halb so lang.",
				"Jetzt die hinteren Ecken verbinden.",
				"Was du nicht sehen kannst, wird gestrichelt.",
			],
		},
		finalLook: "4",
		hook: "Das Papier ist flach. Wie wird daraus ein Haus mit Tiefe?",
		found:
			"Vier Schritte genügen, und das flache Bild sieht *räumlich* aus.",
		pieces: [
			{
				title: "Vorne: wahre Größe",
				text: "Zeichne zuerst die *Vorderseite*, so groß wie sie ist. 7 cm breit bleibt 7 cm breit.",
				look: "1",
				chips: [
					[{ role: "first", label: "Vorderseite", text: "wahre Größe" }],
				],
			},
			{
				title: "Nach hinten: schräg und halb",
				text: "Kanten nach hinten zeichnest du unter *45°* und nur *halb so lang*. Auf Karopapier hilft die Diagonale: Sie hat genau 45°.",
				lab: { a: 4, b: 4, c: 4 },
				chips: [
					[
						{ role: "first", label: "in echt", text: "4 cm tief" },
						{ role: "second", label: "gezeichnet", text: "4 cm : 2 = 2 cm" },
					],
				],
			},
			{
				title: "Verdeckt: gestrichelt",
				text: "Drei Kanten siehst du von vorne nicht. Zeichne sie *gestrichelt*. Die anderen neun ziehst du durch.",
				look: "4",
				chips: [
					[
						{ role: "result", label: "sichtbar", text: "9 Kanten" },
						{ role: "warn", label: "verdeckt", text: "3 Kanten" },
					],
				],
			},
		],
		read: (v) =>
			`Vorne ${v.a} mal ${v.b} cm in wahrer Größe. ${v.a === v.b && v.b === v.c ? "Alle Kanten gleich: ein Würfel." : `Die Tiefe ${v.c} cm wird halbiert.`}`,
		orders: [
			{
				hint: "Breite, Höhe und Tiefe auf 4 cm.",
				done: "Vorne 4 mal 4 cm, nach hinten nur 2 cm.",
			},
			{
				hint: "Breite 6, Höhe 3, Tiefe 4.",
				done: "Die Tiefe 4 cm zeichnest du 2 cm lang.",
			},
			{
				hint: "Welche Zahl geteilt durch 2 ergibt 1,5?",
				done: "3 cm : 2 = 1,5 cm.",
			},
		],
		tip: "Nach hinten zeichnest du nur die halbe Länge.",
		slips: [
			"6 cm wäre die volle Länge. Das gilt nur für die Vorderseite.",
			"12 cm wäre doppelt so lang. Nach hinten wird es kürzer.",
		],
		job: "Zeichne dein eigenes Haus räumlich!",
		start: "Zuerst zeichne ich …",
		sample:
			"Zuerst zeichne ich die Vorderseite: 5 cm breit und 4 cm hoch. Die Tiefe ist 6 cm, ich zeichne sie 3 cm lang unter 45°.",
		points: [
			"Du nennst die *Vorderseite* in wahrer Größe.",
			"Du erklärst, wie lang die *Tiefe* wird.",
		],
		plan: { a: 5, b: 4, c: 6 },
		topic: "Vom Blatt zum Haus",
		note: "Nach hinten: 45° und halb.",
	},
	{
		id: "ge-12-kopfgeometrie",
		picture: diePicture,
		explore: {
			kind: "beats",
			calls: ["Aufklappen", "Ganz flach legen", "Die 5 suchen"],
			captions: [
				"Oben liegt die 2. Rate zuerst: Was ist unten?",
				"Der Würfel klappt auf …",
				"Jetzt siehst du alle sechs Flächen.",
				"Zwischen 2 und 5 liegt genau eine Fläche. Die 5 war unten!",
			],
		},
		finalLook: "3",
		hook: "Oben liegt die 2. Was liegt unten? Stell es dir erst vor!",
		found:
			"*Gegenüber* liegen Flächen, zwischen denen in einer Reihe *genau eine* andere liegt.",
		pieces: [
			{
				title: "Der Spielwürfel-Trick",
				text: "Auf einem Spielwürfel ergeben die Augen gegenüber zusammen immer *7*.",
				look: "0",
				chips: [
					[
						{ role: "first", text: "1 und 6" },
						{ role: "second", text: "2 und 5" },
						{ role: "result", text: "3 und 4" },
					],
				],
			},
			{
				title: "Im Netz gegenüber",
				text: "In einer geraden Reihe überspringst du *eine* Fläche. Dann bist du auf der gegenüberliegenden Seite.",
				lab: { pattern: 0, face: 2 },
				chips: [
					[{ role: "first", label: "Reihe", text: "2, 3, 4, 5" }],
					[{ role: "result", label: "gegenüber", text: "2 und 4, 3 und 5" }],
				],
			},
			{
				title: "Das wird nie ein Würfel",
				text: "Ein *Viererblock* geht nicht um eine Ecke. Bei *fünf in einer Reihe* liegen zwei Flächen übereinander.",
				lab: { pattern: 5, face: 1 },
				chips: [
					[
						{ role: "warn", label: "nie", text: "2-mal-2-Block" },
						{ role: "warn", label: "nie", text: "5 in einer Reihe" },
					],
				],
			},
		],
		read: (v) => {
			const other = oppositeFace(NET_PATTERNS[v.pattern], v.face);
			return other === null
				? "Beim Falten liegen Flächen übereinander: kein Würfelnetz."
				: `Gefaltet liegt ${v.face} genau gegenüber von ${other}.`;
		},
		orders: [
			{
				hint: "Wähle „Kreuz“ und die Fläche 1. Stell dir vor, wie sie hochklappt.",
				done: "1 und 6 liegen sich gegenüber: Deckel und Boden.",
			},
			{
				hint: "Wähle das Muster, das wie eine Tafel Schokolade aussieht.",
				done: "In diesem Block liegen vier Quadrate um einen Punkt. Das wird nie ein Würfel.",
			},
			{
				hint: "Wähle „Treppe“ und die Fläche 2.",
				done: "2 und 5 liegen sich gegenüber. In der Treppe ist das schwer zu sehen!",
			},
		],
		tip: "Gegenüber sind es zusammen immer 7 Augen.",
		slips: [
			"2 + 4 = 6. Es müssen aber 7 sein.",
			"2 + 6 = 8. Das ist einer zu viel.",
		],
		job: "Falte ein Netz in deinem Kopf!",
		start: "In meinem Netz liegt …",
		sample:
			"In meinem Netz liegt die 3 gegenüber der 5. Dazwischen liegt genau eine Fläche, die 4. Das Muster ergibt einen Würfel.",
		points: [
			"Du nennst *zwei Flächen gegenüber*.",
			"Du begründest es mit der *Reihe*.",
		],
		plan: { pattern: 0, face: 3 },
		topic: "Was liegt unten?",
		note: "Eine dazwischen heißt: gegenüber.",
	},
];
