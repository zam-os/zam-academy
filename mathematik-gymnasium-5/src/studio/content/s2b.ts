import { quadPoints } from "../../lab/data";
import type { LabValues } from "../../model/types";
import { quadName } from "../../models";
import { cranePicture, kitePicture, stationPicture, tiltPicture } from "../scenes/s2b";
import type { StudioLesson } from "../types";

/** What the name of the figure on the grid stands for. */
const described = (v: LabValues): string =>
	({
		Quadrat: "Vier gleiche Seiten und vier rechte Winkel: ein Quadrat.",
		Rechteck: "Vier rechte Winkel, aber nicht alle Seiten gleich: ein Rechteck.",
		Raute: "Vier gleiche Seiten ohne rechten Winkel: eine Raute.",
		Parallelogramm: "Zwei Paare paralleler Seiten: ein Parallelogramm.",
		Drachenviereck: "Zwei Paare gleich langer Nachbarseiten: ein Drachenviereck.",
		Trapez: "Ein Paar paralleler Seiten genügt: ein Trapez.",
		"allgemeines Viereck": "Noch ist nichts Besonderes an diesem Viereck.",
		"kein einfaches Viereck": "So entsteht kein richtiges Viereck. Zieh die Ecken auseinander.",
	})[quadName(quadPoints(v))];

export const S2B: StudioLesson[] = [
	{
		id: "ge-6-punkte-bedingungen",
		picture: stationPicture,
		explore: {
			kind: "beats",
			calls: ["5 km vom Rathaus", "3 km von der Straße", "Beides zugleich"],
			captions: [
				"Das Rathaus A liegt an der Straße g. Wo darf die Feuerwache stehen?",
				"5 km vom Rathaus: Alle diese Punkte liegen auf einem Kreis.",
				"3 km von der Straße: Das sind zwei Parallelen, auf jeder Seite eine.",
				"Wo sich Kreis und Parallelen treffen, passt beides: vier Plätze!",
			],
		},
		finalLook: "3",
		hook: "Die Feuerwache soll 5 km vom Rathaus und 3 km von der Straße liegen. Wo?",
		found:
			"Zeichne jede Bedingung als *Linie*. Wo sich die Linien treffen, gelten beide.",
		pieces: [
			{
				title: "Gleich weit von einem Punkt",
				text: "Alle Punkte mit dem Abstand r von M liegen auf der *Kreislinie* um M. Näher dran heißt innerhalb, weiter weg außerhalb.",
				look: "1",
				chips: [
					[
						{ role: "plain", label: "näher", text: "innerhalb" },
						{ role: "first", label: "genau r", text: "Kreislinie" },
						{ role: "plain", label: "weiter weg", text: "außerhalb" },
					],
				],
			},
			{
				title: "Gleich weit von einer Geraden",
				text: "Alle Punkte mit dem Abstand d von g liegen auf *zwei Parallelen*, auf jeder Seite eine. Dazwischen ist der Abstand kleiner.",
				look: "2",
				chips: [
					[
						{ role: "second", label: "genau d", text: "zwei Parallelen" },
						{ role: "plain", label: "höchstens d", text: "der ganze Streifen" },
					],
				],
			},
			{
				title: "Beides zugleich",
				text: "Zeichne beide Linien. Nur ihre *gemeinsamen Punkte* erfüllen beide Bedingungen.",
				lab: { r: 5, d: 3, px: 4, py: 3 },
				chips: [
					[
						{ role: "first", label: "von A", text: "5 km" },
						{ role: "second", label: "von g", text: "3 km" },
						{ role: "result", label: "gemeinsam", text: "4 Punkte" },
					],
				],
			},
		],
		read: (v) => {
			const circle = v.px ** 2 + v.py ** 2 === v.r ** 2;
			const line = Math.abs(v.py) === v.d;
			return circle && line
				? "P liegt auf dem Kreis und auf einer Parallelen."
				: circle
					? "P liegt auf dem Kreis, aber auf keiner Parallelen."
					: line
						? "P liegt auf einer Parallelen, aber nicht auf dem Kreis."
						: "P liegt auf keiner der drei Linien.";
		},
		orders: [
			{
				hint: "Radius 5 km. Dann mit P von A aus 4 nach rechts und 3 nach oben.",
				done: "P ist genau 5 km von A entfernt, also liegt P auf dem Kreis.",
			},
			{
				hint: "Abstand 2 km. Ziehe P unter die Gerade g auf die Linie.",
				done: "Auf dieser Linie sind es überall 2 km bis g.",
			},
			{
				hint: "Radius 5 km, Abstand 4 km. Suche links oben, wo sich beide Linien treffen.",
				done: "P(−3|4): 5 km von A und 4 km von g. Beides passt.",
			},
		],
		tip: "Solche Punkte gibt es auf beiden Seiten von g.",
		slips: [
			"Ein Kreis gehört zu einem Punkt. Hier geht es um eine Gerade.",
			"Auf einer Senkrechten ändert sich der Abstand zu g ständig.",
		],
		job: "Such einen Platz für deine Feuerwache!",
		start: "Meine Feuerwache liegt …",
		sample:
			"Meine Feuerwache liegt bei (4|−3). Von A sind es 5 km, also liegt sie auf dem Kreis. Von g sind es 3 km, also auch auf einer Parallelen.",
		points: [
			"Du nennst *beide Abstände*.",
			"Du sagst, auf welchen *Linien* sie liegt.",
		],
		plan: { r: 5, d: 3, px: 4, py: -3 },
		topic: "Ein Platz für die Feuerwache",
		note: "Kreis und Parallelen treffen sich.",
	},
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
				hint: "Der Arm soll genau senkrecht nach oben zeigen.",
				done: "90°: Die Ecke mit dem Punkt zeigt den rechten Winkel.",
			},
			{
				hint: "Beide Schenkel sollen eine gerade Linie bilden.",
				done: "180°: gestreckt, genau halb herum.",
			},
			{
				hint: "Übrig bleiben 130°. Rechne 360° − 130°.",
				done: "230° ist überstumpf: 50° mehr als ein gestreckter Winkel.",
			},
		],
		tip: "Ist 205° größer oder kleiner als 180°?",
		slips: [
			"Stumpfe Winkel sind kleiner als 180°.",
			"Gestreckt heißt nur der Winkel mit genau 180°.",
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
		id: "ge-8-vierecke",
		picture: kitePicture,
		explore: {
			kind: "finds",
			spots: [
				{ id: "fenster", x: 171, y: 225, r: 46, w: 46, label: "Fenster mit vier gleichen Seiten und vier rechten Winkeln", ask: "Quadrat:", answer: "das Fenster. Vier gleiche Seiten, vier rechte Winkel." },
				{ id: "tuer", x: 305, y: 262, r: 74, w: 40, label: "Hohe Tür mit vier rechten Winkeln", ask: "Rechteck:", answer: "die Tür. Vier rechte Winkel." },
				{ id: "schild", x: 520, y: 182, r: 60, w: 54, label: "Gelbes Schild, das auf der Spitze steht", ask: "Raute:", answer: "das Schild. Vier gleich lange Seiten." },
				{ id: "dach", x: 240, y: 108, r: 42, w: 150, label: "Dach, oben kürzer als unten", ask: "Trapez:", answer: "das Dach. Oben und unten sind parallel." },
				{ id: "drachen", x: 700, y: 88, r: 64, w: 48, label: "Roter Drachen am Himmel", ask: "Drachenviereck:", answer: "der Drachen. Zwei Paare gleich langer Nachbarseiten." },
			],
		},
		finalLook: "0 fenster tuer schild dach drachen",
		hook: "In dieser Straße stecken fünf besondere Vierecke. Findest du alle?",
		found:
			"Jedes Viereck hat einen Namen. Er verrät, was an *Seiten und Winkeln* besonders ist.",
		pieces: [
			{
				title: "Rechte Winkel",
				text: "Das *Rechteck* hat vier rechte Winkel. Sind auch alle Seiten gleich lang, ist es ein *Quadrat*. Darum ist jedes Quadrat auch ein Rechteck.",
				lab: { bx: 5, cx: 5, cy: 5, dx: 1, dy: 5 },
				chips: [
					[
						{ role: "result", label: "stimmt", text: "Quadrat → Rechteck" },
						{ role: "warn", label: "stimmt nicht", text: "Rechteck → Quadrat" },
					],
				],
			},
			{
				title: "Schief geschoben",
				text: "Beim *Parallelogramm* sind die Seiten gegenüber parallel und gleich lang. Sind alle vier gleich lang, ist es eine *Raute*.",
				lab: { bx: 6, cx: 9, cy: 4, dx: 4, dy: 4 },
				chips: [
					[
						{ role: "first", text: "Parallelogramm" },
						{ role: "second", label: "4 gleiche Seiten", text: "Raute" },
					],
				],
			},
			{
				title: "Mindestens ein Paar",
				text: "Ein *Trapez* hat mindestens ein Paar paralleler Seiten. Beim *Drachenviereck* sind je zwei Nachbarseiten gleich lang.",
				lab: { bx: 9, cx: 7, cy: 4, dx: 3, dy: 4 },
				chips: [
					[
						{ role: "first", label: "ein Paar parallel", text: "Trapez" },
						{ role: "second", label: "Nachbarseiten gleich", text: "Drachen" },
					],
				],
			},
			{
				title: "Der genaueste Name",
				text: "Eine Figur kann mehrere Namen tragen. Nimm den, der *am meisten* verrät. Jede Figur in der Reihe ist auch alles, was danach kommt.",
				look: "0 fenster tuer schild dach drachen",
				chips: [
					[
						{ role: "result", text: "Quadrat" },
						{ role: "first", text: "Rechteck" },
					],
					[
						{ role: "second", text: "Parallelogramm" },
						{ role: "rule", text: "Trapez" },
					],
				],
			},
		],
		read: described,
		orders: [
			{
				hint: "Stell D genau über A und C genau über B, beide gleich hoch.",
				done: "Vier rechte Winkel, aber nicht alle Seiten gleich lang: ein Rechteck.",
			},
			{
				hint: "C und D gleich hoch. Mach die obere Seite kürzer als die untere.",
				done: "Nur ein Paar Seiten ist parallel: ein Trapez.",
			},
			{
				hint: "Setze B auf (5|1), C auf (4|4) und D auf (1|5).",
				done: "Je zwei Nachbarseiten sind gleich lang: ein Drachenviereck.",
			},
		],
		tip: "Denk an das gelbe Schild in der Straße.",
		slips: [
			"Ein Quadrat hat immer vier rechte Winkel.",
			"Beim Rechteck sind alle Winkel rechte Winkel.",
		],
		job: "Entwirf dein eigenes Fenster!",
		start: "Mein Viereck heißt …",
		sample:
			"Mein Viereck heißt Parallelogramm. Die Seiten gegenüber sind parallel und gleich lang. Es hat keine rechten Winkel, darum ist es kein Rechteck.",
		points: [
			"Du nennst den *genauesten Namen*.",
			"Du begründest mit *Seiten oder Winkeln*.",
		],
		plan: { bx: 6, cx: 8, cy: 4, dx: 3, dy: 4 },
		topic: "Vierecke in der Straße",
		note: "Seiten und Winkel geben den Namen.",
	},
	{
		id: "ge-9-viereck-eigenschaften",
		picture: tiltPicture,
		explore: {
			kind: "slide",
			from: "gerade",
			to: "schief",
			label: "Den Rahmen kippen",
			stops: [
				"Vier gleich lange Latten, vier rechte Winkel: ein Quadrat.",
				"Die Latten bleiben gleich lang, die rechten Winkel sind weg: eine Raute.",
				"Noch schiefer, und immer noch eine Raute.",
			],
			goal: 2,
		},
		finalLook: "2",
		hook: "Kipp den Rahmen! Was ändert sich, was bleibt gleich?",
		found:
			"Die Seiten bleiben gleich lang. Jedes *Quadrat* ist eine *Raute*, aber nicht jede Raute ein Quadrat.",
		pieces: [
			{
				title: "Die Familie der Vierecke",
				text: "Jedes *Quadrat* ist auch Rechteck und Raute. Beide sind *Parallelogramme*. Und jedes Parallelogramm ist auch ein *Trapez*.",
				look: "3",
				chips: [
					[
						{ role: "result", text: "Quadrat → Raute" },
						{ role: "second", text: "Raute → Drachenviereck" },
					],
				],
			},
			{
				title: "„Jedes …“ begründen",
				text: "Ist jedes Rechteck ein Parallelogramm? Prüfe die *Eigenschaft*: Seiten gegenüber parallel? Beim Rechteck immer. Also ja!",
				lab: { bx: 8, cx: 8, cy: 5, dx: 1, dy: 5 },
				chips: [
					[{ role: "result", label: "stimmt", text: "Rechteck → Parallelogramm" }],
				],
			},
			{
				title: "„Jedes …“ widerlegen",
				text: "Ist jedes Rechteck ein Quadrat? Nein. Ein *Gegenbeispiel* genügt: Dieses hier ist 4 lang und 2 breit.",
				lab: { bx: 5, cx: 5, cy: 3, dx: 1, dy: 3 },
				chips: [
					[{ role: "warn", label: "stimmt nicht", text: "Rechteck → Quadrat" }],
				],
			},
			{
				title: "Im Kopf zusammenlegen",
				text: "Zwei gleiche Quadrate nebeneinander ergeben ein *Rechteck*. Die gemeinsame Seite liegt innen und zählt nicht zum Umfang.",
				look: "4",
				chips: [
					[
						{ role: "first", label: "Seiten", text: "10 cm und 5 cm" },
						{ role: "result", label: "Umfang", text: "6 · 5 cm = 30 cm" },
					],
				],
			},
		],
		read: described,
		orders: [
			{
				hint: "D und C gleich hoch, und oben genauso lang wie unten.",
				done: "Zwei Paare paralleler Seiten, kein rechter Winkel: ein Parallelogramm.",
			},
			{
				hint: "Setze B auf (6|1), C auf (9|5) und D auf (4|5).",
				done: "Vier gleich lange Seiten, kein rechter Winkel: eine Raute.",
			},
			{
				hint: "Richte die Raute auf: D genau über A, C genau über B.",
				done: "Das Quadrat ist zugleich Rechteck, Raute und Parallelogramm.",
			},
		],
		tip: "Welche Eigenschaft hat ein Rechteck immer?",
		slips: [
			"Ein schiefes Parallelogramm hat keinen rechten Winkel.",
			"Das Dach in der Straße ist ein Trapez, aber kein Rechteck.",
		],
		job: "Bau ein Viereck mit mehreren Namen!",
		start: "Mein Viereck ist auch …",
		sample:
			"Mein Viereck ist ein Quadrat. Es ist auch ein Rechteck, denn alle Winkel sind rechte Winkel. Und es ist eine Raute, denn alle Seiten sind gleich lang.",
		points: [
			"Du nennst *zwei Namen*.",
			"Du begründest mit *Seiten und Winkeln*.",
		],
		plan: { bx: 6, cx: 6, cy: 6, dx: 1, dy: 6 },
		topic: "Der Rahmen kippt",
		note: "Jedes Quadrat ist auch eine Raute.",
	},
];
