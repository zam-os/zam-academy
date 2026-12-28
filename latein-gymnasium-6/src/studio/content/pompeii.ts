// Stage 5 (Italien, Vesuv & Pompeji — Pompēiī et Vesuvius): 5 studio lessons.
import {
	archimedesScene,
	italienKarteScene,
	kunstScene,
	pliniusScene,
	vesuvScene,
} from "../scenes/pompeii";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusType,
	c,
	mark,
	mixer,
	place,
	reqChoice,
	spot,
	talk,
} from "./make";

export const POMPEII: StudioLesson[] = [
	/* ---------- 24. l6-topografie-italien-mittelmeer ---------- */
	{
		id: "l6-topografie-italien-mittelmeer",
		picture: italienKarteScene,
		finalLook: "vesuv syrakus karthago athen",
		hook: "In Klasse 6 reist du weit über Rom hinaus: Tippe die vier Brennpunkte auf der Mittelmeerkarte an!",
		found: "Kampanien (Vesuv), Magna Graecia (Syrakus), Nordafrika (Karthago) und die Ägäis (Athen, Kreta, Troja) verbinden Geschichte und Mythos.",
		explore: {
			kind: "finds",
			spots: [
				{
					id: "vesuv",
					x: 290,
					y: 158,
					r: 44,
					label: "~Vesuv in Kampanien",
					ask: "Kampanien (Golf von Neapel):",
					answer: "Vesuv, *Pompēiī*, *Herculāneum* (direkt westlich des Vesuvs) und Flottenhafen *Mīsēnum*.",
				},
				{
					id: "syrakus",
					x: 334,
					y: 296,
					r: 44,
					label: "~Syrakus auf Sizilien",
					ask: "*Magna Graecia* (Sizilien):",
					answer: "*Syrācūsae* – blühende griechische Stadt, Heimat des Archimedes (212 v. Chr. von Rom erobert).",
				},
				{
					id: "karthago",
					x: 136,
					y: 340,
					r: 44,
					label: "~Karthago in Nordafrika",
					ask: "Nordafrika:",
					answer: "*Carthāgō* (und später *Zama*) – mächtige Handels- und Seefahrerrivalin Roms.",
				},
				{
					id: "athen",
					x: 628,
					y: 210,
					r: 44,
					label: "~Athen im östlichen Mittelmeer",
					ask: "Griechenland & Ägäis:",
					answer: "*Athēnae* (Attische Demokratie), *Crēta* (Labyrinth) und *Trōia* in Kleinasien.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Kampanien am Golf von Neapel und Apulien",
				look: "vesuv",
				text: "Südlich von Rom liegt Kampanien mit dem Vulkan Vesuv, den verschütteten Städten Pompeji und Herkulaneum (*Herculāneum*, direkt westlich des Vesuvs) sowie dem Flottenstützpunkt Misenum. Weiter östlich in Apulien liegt Cannae (216 v. Chr.).",
				chips: [
					[c("nom", "Pompēiī", "Kampanien"), c("nom", "Herculāneum", "westl. des Vesuvs"), c("abl", "Cannae", "Apulien")],
				],
			},
			{
				kind: "text",
				title: "Magna Graecia: griechisches Süditalien und Sizilien",
				look: "syrakus",
				text: "Seit dem 8. Jh. v. Chr. gründeten Griechen in Unteritalien und auf Sizilien blühende Städte (*Magna Graecia* = Großgriechenland). Die berühmteste war Syrakus (*Syrācūsae*), Heimat des Archimedes (212 v. Chr. von Rom erobert).",
				chips: [
					[c("nom", "Magna Graecia", "Süditalien & Sizilien"), c("dat", "Syrācūsae", "Heimat des Archimedes")],
				],
			},
			{
				kind: "text",
				title: "Drei Hauptschauplätze im Mittelmeerraum",
				look: "vesuv syrakus karthago athen",
				text: "Über Italien hinaus prägen drei Schauplätze dein Jahr: der Golf von Neapel (Vesuv / Misenum / Pompeji), Nordafrika (*Carthāgō* / *Zama*) und Griechenland / die Ägäis (*Athēnae*, *Crēta*, *Trōia*).",
				chips: [
					[c("abl", "Carthāgō", "Nordafrika"), c("nom", "Athēnae · Crēta · Trōia", "Ägäis")],
				],
			},
		],
		rounds: [
			spot(
				"Schauplätze auf der Karte treffen",
				"Tippe auf der Mittelmeerkarte den passenden Ort an.",
				"0",
				[
					["vesuv", 290, 158, "~Vesuv / Kampanien", 44],
					["syrakus", 334, 296, "~Syrakus / Sizilien", 44],
					["karthago", 136, 340, "~Karthago / Nordafrika", 44],
					["athen", 628, 210, "~Athen / Griechenland", 44],
				],
				[
					["~Heimat des Archimedes auf Sizilien", "syrakus", "Syrakus liegt auf der Insel Sizilien."],
					["~Golf von Neapel: Pompeji und Herkulaneum", "vesuv", "Kampanien liegt an der Westküste Italiens."],
					["~Roms Rivalin in Nordafrika", "karthago", "Karthago liegt links unten in Nordafrika."],
					["~Metropole der Attischen Demokratie", "athen", "Athen liegt rechts in Griechenland."],
				],
				"Du findest dich im gesamten antiken Mittelmeerraum zurecht!",
			),
			place(
				"boxes",
				"Städte in Regionen sortieren",
				"Ordne die sechs Stätten den drei Großräumen zu.",
				[
					["kamp", "Kampanien (Vesuv)", "verb"],
					["west", "Magna Graecia & Nordafrika", "dat"],
					["ost", "Griechenland & Ägäis", "nom"],
				],
				[
					["~Pompeji", "kamp", "Pompeji lag am Südostfuß des Vesuvs."],
					["~Herkulaneum", "kamp", "Herkulaneum lag direkt westlich des Vesuvs."],
					["~Syrakus", "west", "Syrakus war das Zentrum von Magna Graecia auf Sizilien."],
					["~Karthago", "west", "Karthago lag in Nordafrika nahe Sizilien."],
					["~Athen", "ost", "Athen war die Hauptstadt Attikas in Griechenland."],
					["~Troja", "ost", "Troja lag am Eingang der Ägäis in Kleinasien."],
				],
				"Alle sechs Schauplätze richtig eingeordnet!",
			),
			talk(
				"Seereise übers Mare Nostrum",
				"Ein römischer Seemann prüft Lucias Kurs auf der Karte. Wähle dreimal richtig.",
				"nauta",
				"lucia",
				[
					[
						"~Wir segeln vom Vesuv direkt nach Westen ans Meer – welche zweite verschüttete Stadt liegt dort?",
						[
							["~Herkulaneum (Herculāneum)", "Genau: direkt westlich des Vesuvs am Golf von Neapel.", true],
							["~Cannae in Apulien", "Cannae liegt auf der anderen Seite Italiens in Apulien."],
						],
					],
					[
						"~Weiter südlich erreichen wir die berühmte Griechenstadt auf Sizilien, Heimat des Archimedes!",
						[
							["~Syrakus (Syrācūsae)", "Richtig: 212 v. Chr. wurde Syrakus von Rom erobert.", true],
							["~Misenum", "Misenum war der Flottenhafen am Golf von Neapel."],
						],
					],
					[
						"~Und woher drohte Rom in den Punischen Kriegen die stärkste Flotte?",
						[
							["~Aus Karthago in Nordafrika", "Treffer: Karthago kontrollierte das westliche Mittelmeer.", true],
							["~Aus Kreta in der Ägäis", "Kreta ist die Insel des Labyrinth-Mythos, nicht Karthago."],
						],
					],
				],
				"~Optimē! Gute Fahrt übers Mittelmeer!",
				"Alle Kurse sitzen!",
				{ look: "vesuv syrakus karthago athen" },
			),
		],
		tips: [
			"Denke an die griechischen Städtegründungen wie Syrakus in Unteritalien und Sizilien.",
			"Wörtlich „Großgriechenland“: ___ *Graecia*.",
			"Karthago lag im heutigen Tunesien – auf welchem Kontinent?",
		],
		slips: [
			"Der Vesuv liegt in Kampanien (Mittel-/Süditalien), nicht in Griechenland.",
			"Hannibal stammte aus Karthago und sprach Punisch, nicht Griechisch als Amtssprache.",
		],
		extra: reqChoice(
			"p3",
			"Welche verschüttete Küstenstadt liegt direkt westlich des Vesuvs neben Pompeji?",
			"~Herkulaneum",
			[
				["~Cannae in Apulien", "Cannae liegt weiter östlich in Apulien (Schlacht 216 v. Chr.)."],
				["~Syrakus auf Sizilien", "Syrakus liegt auf der Insel Sizilien in Magna Graecia."],
			],
			"Genau: Herkulaneum (*Herculāneum*) liegt direkt westlich des Vesuvs am Golf von Neapel.",
			"Suche die zweite große verschüttete Stadt aus dem Jahr 79 n. Chr.",
		),
		bonus: [
			bonusType(
				"b1",
				"Welche bedeutende griechische Stadt in Magna Graecia auf Sizilien war die Heimat des Archimedes (212 v. Chr. von Rom erobert)?",
				["syrakus", "syrācūsae", "syracusae"],
				"Richtig: Syrakus (*Syrācūsae*) auf Sizilien war das Zentrum von Magna Graecia.",
				"Der Name der sizilischen Hafenstadt beginnt mit *Syr-*.",
			),
			bonusChoice(
				"b2",
				"Welche drei Hauptschauplätze im Mittelmeerraum prägen das Kultur- und Geschichtsprogramm von Klasse 6?",
				"~Golf von Neapel, Nordafrika und Griechenland/Ägäis",
				[
					["~Britannien (Hadrianswall), Ägypten (Nil) und Germanien (Limes)", "Diese Provinzen der späteren Kaiserzeit gehören nicht zu den Kernschauplätzen der 6. Klasse."],
					["~Nur die sieben Hügel der Stadt Rom ohne Italien und Mittelmeer", "Die sieben Hügel Roms waren Thema in Klasse 5; Klasse 6 öffnet den Blick aufs Mittelmeer."],
				],
				"Genau: Golf von Neapel (Vesuv/Pompeji), Nordafrika (Karthago/Zama) und Griechenland/Ägäis (Athen, Kreta, Troja).",
			),
		],
		again: "Geografie-Übersicht noch einmal öffnen",
		jobs: [
			"Ordne die sechs antiken Stätten ihren vier Regionen zu",
			"Erkläre an der Lage Karthagos, warum es zu Konflikten mit Rom kam",
		],
		starts: [
			"~Kampanien: Pompeji und …",
			"~Magna Graecia: …",
			"~Nordafrika: …",
		],
		topic: "Antikes Italien, Magna Graecia & Mittelmeer",
		card: ["Italia · Magna Graecia · Mare Nostrum", "vom Vesuv bis Karthago und Athen"],
	},

	/* ---------- 25. l6-vesuv-pompeji-herkulaneum ---------- */
	{
		id: "l6-vesuv-pompeji-herkulaneum",
		picture: vesuvScene,
		finalLook: "3",
		hook: "Verfolge Schritt für Schritt, wie der Vesuv im Jahr 79 n. Chr. ausbrach – und warum Pompeji und Herkulaneum zu einer Zeitkapsel wurden!",
		found: "Nach dem Vorbeben 62 n. Chr. begrub der Ausbruch 79 n. Chr. Pompeji unter Asche/Bimsstein und Herkulaneum unter bis zu 20 m pyroklastischer Glutmasse.",
		explore: {
			kind: "beats",
			calls: [
				"79 n. Chr.: Ausbruch starten",
				"Pyroklastische Ströme zeigen",
				"Zeitkapsel ausgraben",
			],
			captions: [
				"62 n. Chr. erschüttert ein Vorbeben Kampanien – noch ahnt kaum jemand den Vulkan.",
				"79 n. Chr. schießt eine Pinienwolke empor; Bimsstein (*lapillī*) und Asche regnen auf Pompeji.",
				"Glühende pyroklastische Ströme begraben Herkulaneum unter bis zu 20 m Gestein und Schlamm.",
				"Wie in einer Zeitkapsel bleiben *thermopōlia*, Fresken, Holz und verkohlte Papyri erhalten.",
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Vorbeben 62 n. Chr. und Katastrophe 79 n. Chr.",
				look: "1",
				text: "Nach einem Vorbeben im Jahr 62 n. Chr. brach der Vesuv 79 n. Chr. aus (literarisch als 24. August überliefert; Herbstfunde sprechen eher für den Herbst). Stundenlang fielen Bimsstein (*lapillī*) und Asche (*cinis*) auf Pompeji.",
				chips: [
					[c("abl", "~62 n. Chr.", "Vorbeben"), c("verb", "~79 n. Chr.", "Ausbruch"), c("nom", "lapillī · cinis", "Bimsstein & Asche")],
				],
			},
			{
				kind: "text",
				title: "Pompeji vs. Herkulaneum: verschiedene Erhaltung",
				look: "2",
				text: "In Pompeji lagerten sich mehrere Meter Asche und Bimsstein ab. In Herkulaneum hingegen versiegelte bis zu 20 m hohe pyroklastische Glutmasse die Stadt fast luftdicht – deshalb blieben dort sogar Holzstockwerke, Möbel und verkohlte Papyri erhalten!",
				chips: [
					[c("verb", "~Pompeji", "Asche & Bimsstein"), c("abl", "~Herkulaneum", "bis 20 m Glutmasse → Holz & Papyri")],
				],
			},
			{
				kind: "text",
				title: "Alltag in Pompeji: das thermopōlium",
				look: "3",
				text: "An den Straßen Pompejis siehst du bis heute Bäckereien, gemalte Wahlaufrufe (*dipintī*) und ein *thermopōlium* – einen römischen Schnellimbiss mit in die Theke eingelassenen Tongefäßen für warme Speisen und Getränke.",
				chips: [
					[c("acc", "thermopōlium", "römischer Schnellimbiss"), c("nom", "dipintī", "Wahlaufrufe")],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Chronik des Ausbruchs ordnen",
				"Bring die vier Ereignisse rund um den Vesuv in die richtige zeitliche Reihenfolge.",
				[
					["s1", "1. Warnzeichen", "abl"],
					["s2", "2. Beginn 79 n. Chr.", "acc"],
					["s3", "3. Nacht & Morgen", "verb"],
					["s4", "4. Für die Forschung", "gen"],
				],
				[
					["~62 n. Chr.: Vorbeben in Kampanien", "s1", "Das Vorbeben geschah 17 Jahre vor dem großen Ausbruch."],
					["~Pinienwolke, Bimsstein und Aschenregen über Pompeji", "s2", "Zuerst stieg die Wolke auf und es regnete *lapillī*."],
					["~Pyroklastische Ströme begraben Herkulaneum bis 20 m tief", "s3", "Die tödlichen Glutlawinen rasten danach die Hänge hinab."],
					["~Ausgrabung von Thermopōlia, Fresken und Papyri", "s4", "Die Zeitkapsel wird erst bei Ausgrabungen entdeckt."],
				],
				"Den Ablauf der Katastrophe hast du klar vor Augen!",
			),
			place(
				"boxes",
				"Pompeji oder Herkulaneum?",
				"Ordne die sechs typischen Befunde der richtigen Stadt zu.",
				[
					["pomp", "Pompeji", "verb"],
					["herk", "Herkulaneum", "abl"],
				],
				[
					["~Meterdicker Bimsstein- und Aschenregen (lapillī)", "pomp", "Über Pompeji regneten stundenlang *lapillī* und Asche."],
					["~Thermopōlium an der Geschäftsstraße", "pomp", "Zahlreiche Schnellimbisse säumen Pompejis Straßen."],
					["~Gemalte Wahlaufrufe (dipintī) an Hauswänden", "pomp", "Pompeji ist berühmt für seine gemalten Wahlinschriften."],
					["~Bis zu 20 m tiefe pyroklastische Glutmasse", "herk", "Herkulaneum versank unter gewaltigen pyroklastischen Strömen."],
					["~Erhaltene Holzstockwerke und Möbel", "herk", "Die luftdichte Versiegelung rettete organisches Holz in Herkulaneum."],
					["~Verkohlte Papyrusrollen (Villa dei Papiri)", "herk", "Die berühmten verkohlten Papyri stammen aus Herkulaneum."],
				],
				"Beide Ausgrabungsstätten sauber unterschieden!",
			),
			talk(
				"Spaziergang durch die Zeitkapsel",
				"Lucia und Marcus stehen vor einer Ausgrabungsstraße in Pompeji. Wähle dreimal richtig.",
				"lucia",
				"marcus",
				[
					[
						"~Schau die Theke mit den runden eingelassenen Tongefäßen! Wofür war ein thermopōlium?",
						[
							["~Ein römischer Schnellimbiss für warme Speisen und Getränke.", "Genau – man aß dort direkt an der Straße!", true],
							["~Ein öffentliches Schwimmbad für Soldaten.", "Bäder hießen *thermae*, ein *thermopōlium* war eine Garküche."],
						],
					],
					[
						"~Und warum blieben in Herkulaneum sogar Holzbetten und Papyri erhalten?",
						[
							["~Wegen der bis zu 20 m tiefen, luftdichten pyroklastischen Masse.", "Richtig: ohne Sauerstoff verrottete das Holz nicht.", true],
							["~Weil der Vesuv Herkulaneum gar nicht erreichte.", "Im Gegenteil: Herkulaneum lag ganz nah am Vulkan."],
						],
					],
					[
						"~Wann warnte eigentlich schon das große Vorbeben vor der Gefahr?",
						[
							["~Im Jahr 62 n. Chr., siebzehn Jahre vor 79 n. Chr.", "Treffer: 62 n. Chr. Vorbeben, 79 n. Chr. Ausbruch.", true],
							["~Im Jahr 218 v. Chr., als Hannibal kam.", "218 v. Chr. war Hannibals Alpenzug, fast 300 Jahre früher."],
						],
					],
				],
				"~Jetzt erkennen wir in den Ruinen viel mehr Details.",
				"Alle drei Fragen souverän beantwortet!",
				{ look: "3" },
			),
		],
		tips: [
			"Überlege, warum man in Pompeji noch Brotlaibe, Garküchen und Wahlinschriften sieht.",
			"Die zweistellige Jahreszahl nach Christus lautet römisch *LXXIX*.",
			"Der Fachbegriff für glühende Gas- und Asche-Lawinen beginnt mit *pyro-* (griech. Feuer).",
		],
		slips: [
			"Der Vesuv lag über 200 km südlich von Rom – Roms Senatsarchive waren nicht betroffen.",
			"Pompeji wurde nicht sofort wieder aufgebaut, sondern lag jahrhundertelang unter Asche verborgen.",
		],
		extra: reqChoice(
			"p3",
			"Was ist ein *thermopōlium* an den Straßen Pompejis?",
			"~Ein römischer Schnellimbiss für warme Speisen",
			[
				["~Ein großer Rundtempel für die Unterweltsgötter im Forum", "Ein Tempel heißt *templum*, kein *thermopōlium*."],
				["~Ein steinernes Hafenbecken für die kaiserliche Flotte", "Der Flottenhafen lag in Misenum; *thermopōlium* bedeutet „Warmverkauf“ (Garküche)."],
			],
			"Genau: An einem *thermopōlium* bekamen Passanten warme Speisen und Getränke aus eingelassenen Tongefäßen.",
			"In *thermo-* steckt „warm“ (griech. *thermós*).",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Worin unterscheidet sich die Erhaltung von Funden in Herkulaneum von der in Pompeji?",
				"~Bis 20 m Glutmasse erhielten dort sogar Holz und Papyri.",
				[
					["~In Herkulaneum gab es gar keinen Vulkanausbruch, sondern nur ein Erdbeben.", "Herkulaneum wurde 79 n. Chr. besonders tief von pyroklastischen Strömen begraben."],
					["~In Pompeji blieben nur Papyri erhalten, in Herkulaneum nur Wahlinschriften.", "Genau umgekehrt: die verkohlten Papyri (*Villa dei Papiri*) und Holzstockwerke stammen aus Herkulaneum."],
				],
				"Richtig: Bis zu 20 m pyroklastische Glutmasse versiegelten Herkulaneum und konservierten sogar Holz und verkohlte Papyri.",
			),
			bonusType(
				"b2",
				"In welchem Jahr nach Christus erschütterte bereits ein schweres Vorbeben Kampanien (vor dem Ausbruch 79 n. Chr.)? ___ n. Chr.",
				["62"],
				"Genau: Im Jahr 62 n. Chr. gab es bereits ein schweres Erdbeben am Golf von Neapel.",
				"Es geschah 17 Jahre vor dem großen Ausbruch von 79 n. Chr.",
			),
		],
		again: "Vesuv-Chronik noch einmal öffnen",
		jobs: [
			"Vergleiche Verschüttung und Erhaltung von Pompeji und Herkulaneum und nenne drei Alltagsfunde",
			"Erkläre, warum gerade unscheinbare Alltagsfunde für Archäologen so wertvoll sind",
		],
		starts: [
			"~In Pompeji fielen vor allem …",
			"~In Herkulaneum dagegen …",
			"~Typische Alltagsfunde sind …",
		],
		topic: "Vesuvausbruch 79 n. Chr. (Pompeji & Herkulaneum)",
		card: ["Pompēiī annō LXXIX opertī sunt.", "Pompeji wurde 79 n. Chr. verschüttet."],
	},

	/* ---------- 26. l6-plinius-vesuvbriefe [RECITE] ---------- */
	{
		id: "l6-plinius-vesuvbriefe",
		picture: pliniusScene,
		finalLook: "3",
		hook: "Erlebe den Vesuvausbruch durch die Augen des 17-jährigen Plinius: Klick Schritt für Schritt durch seine Briefe an Tacitus!",
		found: "Plinius d. J. schrieb *epist. 6,16* und *6,20* an Tacitus: Pinienwolke (*fōrma pīnus*), Rettungsfahrt von Misenum und „*Fortēs fortūna iuvat!*“.",
		explore: {
			kind: "beats",
			calls: [
				"Pinienwolke betrachten",
				"Rettungsfahrt starten",
				"Briefe an Tacitus öffnen",
			],
			captions: [
				"Misenum, 79 n. Chr.: Plinius d. J. (17) und sein Onkel Plinius d. Ä. (Flottenchef) blicken über den Golf.",
				"Eine gewaltige Wolke steigt wie eine Schirmpinie (*fōrma pīnus*) empor – heute „plinianische Eruption“!",
				"Plinius d. Ä. befiehlt die Rettungsfahrt von Misenum aus: „*Fortēs fortūna iuvat!*“ (6,16,11).",
				"Später schickt Plinius d. J. dem Historiker *Cornēlius Tacitus* die Briefe *6,16* und *6,20*.",
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Zwei Augenzeugenbriefe an Tacitus",
				look: "3",
				text: "Wir kennen den Ablauf von 79 n. Chr. dank der beiden Briefe (*epistulae 6,16* und *6,20*), die Plinius der Jüngere an den Geschichtsschreiber *Cornēlius Tacitus* richtete: 6,16 schildert die Rettungsfahrt und den Tod seines Onkels, 6,20 seine eigene Flucht.",
				chips: [
					[c("nom", "Plīnius d. J.", "Augenzeuge"), c("dat", "Cornēlius Tacitus", "Historiker"), c("abl", "~epist. 6,16 & 6,20", "Quelle")],
				],
			},
			{
				kind: "text",
				title: "Rettungsfahrt von Misenum: Fortēs fortūna iuvat!",
				look: "2",
				text: "Plinius der Ältere leitete die kaiserliche Flotte im Hafen *Misenum* auf der anderen Seite des Golfs. Um Menschen zu retten, ließ er die Schiffe auslaufen und rief das berühmte Sprichwort (*6,16,11*): „*Fortēs fortūna iuvat!*“ („Den Tapferen hilft das Glück!“).",
				chips: [
					[c("abl", "Mīsēnum", "Flottenhafen"), c("verb", "Fortēs fortūna iuvat!", "Mutspruch")],
				],
			},
			{
				kind: "text",
				title: "fōrma pīnus und die „plinianische Eruption“",
				look: "1",
				text: "In Brief *6,16* vergleicht Plinius die gewaltige Eruptionswolke mit einer Pinie (*fōrma pīnus*): hoher Stamm, der sich oben zu breiten Ästen ausdehnt. Nach ihm nennt die Vulkanologie solche Ausbrüche noch heute „plinianisch“.",
				chips: [
					[c("nom", "fōrma pīnus", "Pinienwolke"), c("acc", "~plinianische Eruption", "Vulkanologie")],
				],
			},
			{
				kind: "recite",
				title: "Plinius’ Bericht laut lesen",
				text: "Hör dir die lateinische Fassung aus Plinius’ Vesuvbriefen an und lies sie ausdrucksvoll laut mit!",
			},
		],
		rounds: [
			spot(
				"Spuren im Plinius-Bild finden",
				"Tippe im Bild genau den gesuchten Teil des Berichts an.",
				"2",
				[
					["wolke", 630, 60, "~Pinienwolke über dem Vesuv", 60],
					["flotte", 260, 256, "~Rettungsschiff von Misenum", 80],
					["brief", 112, 128, "~Briefrolle 6,16 und 6,20 an Tacitus", 52, 88],
					["berg", 630, 182, "~Vulkan Vesuv", 60],
				],
				[
					["fōrma pīnus", "wolke", "Tippe ganz oben rechts auf die Wolke in Pinienform!"],
					["~Briefe 6,16 & 6,20 an Tacitus", "brief", "Links oben schwebt die beschriftete Schriftrolle."],
					["~Rettungsflotte aus Misenum", "flotte", "Tippe auf das Schiff mit Plinius dem Älteren."],
					["Vesuvius", "berg", "Tippe auf den Bergkegel rechts."],
				],
				"Jedes Detail von Plinius’ Bericht im Bild wiedergefunden!",
			),
			mark(
				"text",
				"Schlüsselwörter im Plinius-Text",
				"Tippe die vier lateinischen Schlüsselwörter für Wolkenform, Mutspruch und Finsternis an.",
				[
					["Nūbēs", "„Die Wolke“ – such ihren Baumvergleich!"],
					["fōrmam", "„Gestalt“ – welches Wort direkt danach nennt den Baum?"],
					["pīnus", "Treffer: *fōrma pīnus* = Pinienwolke!", true],
					["habēbat.", "Verb."],
					["Fortēs", "Treffer: „Den Tapferen“!", true],
					["fortūna", "Treffer: „das Glück / Schicksal“!", true],
					["iuvat!", "Verb „hilft“."],
					["Fūmus", "„Rauch“ – welches zweite Wort nennt die Vulkanasche?"],
					["et", "Konjunktion."],
					["cinis", "Treffer: *cinis* = Asche!", true],
					["diem", "„Tag“."],
					["in", "Präposition."],
					["noctem", "„Nacht“."],
					["vertērunt.", "Verb."],
				],
				"Alle vier Schlüsselwörter im Text sicher erkannt!",
			),
			talk(
				"Interview mit Plinius",
				"Lucia befragt Plinius d. J. zu seinen Briefen. Wähle dreimal genau richtig.",
				"plinius",
				"lucia",
				[
					[
						"~An welchen römischen Geschichtsschreiber habe ich meine beiden Vesuvbriefe geschickt?",
						[
							["~An Cornēlius Tacitus.", "Genau: Tacitus brauchte den Bericht für sein Geschichtswerk.", true],
							["~An den griechischen Dichter Homer.", "Homer lebte Jahrhunderte früher in Griechenland."],
						],
					],
					[
						"~Von welchem Flottenhafen aus fuhr mein Onkel Plinius d. Ä. über den Golf?",
						[
							["~Von Misenum auf der anderen Seite des Golfs.", "Richtig: dort lag die kaiserliche Flotte.", true],
							["~Von Athen in Griechenland.", "Athen liegt Hunderte Kilometer weiter östlich."],
						],
					],
					[
						"~Und warum nennt man solche Ausbrüche heute nach mir „plinianisch“?",
						[
							["~Wegen der genauen Beschreibung der hoch aufsteigenden Pinienwolke.", "Treffer: hoher Stamm, der sich oben breit ausdehnt!", true],
							["~Weil ich den Ausbruch selbst erfunden habe.", "Ich war Augenzeuge und beschrieb echte Beobachtungen."],
						],
					],
				],
				"~Valē! Prüfe Quellen immer genau – auch meine Briefe.",
				"Gespräch souverän gelöst!",
				{ look: "3" },
			),
		],
		tips: [
			"Brief *6,16* berichtet vom mutigen Onkel und ging an einen berühmten römischen Historiker.",
			"Im Text steht *fōrmam pīnus* – welcher mediterrane Baum ist gemeint?",
			"„Den Tapferen hilft das Glück!“ – das lateinische Wort für Glück/Schicksal.",
		],
		slips: [
			"König Pyrrhos lebte über 350 Jahre vor dem Vesuvausbruch.",
			"Homer dichtete über Troja und Odysseus, nicht über den Vesuv.",
		],
		extra: reqChoice(
			"p3",
			"Von welchem Flottenhafen brach Plinius der Ältere zur Rettung auf, und welches Wort leitete ihn?",
			"~Von Misenum; sein Ausspruch war „Fortēs fortūna iuvat!“",
			[
				["~Von Karthago in Nordafrika; sein Ausspruch war „Hannibal ante portās!“", "Karthago liegt in Nordafrika, und der Ruf gehört zum 2. Punischen Krieg (211 v. Chr.)."],
				["~Von Syrakus auf Sizilien; sein Ausspruch war „Heureka!“", "„Heureka!“ gehört zu Archimedes von Syrakus, nicht zu Plinius."],
			],
			"Genau: Plinius d. Ä. kommandierte die Flotte in Misenum und rief laut Brief *6,16,11* „*Fortēs fortūna iuvat!*“.",
			"Suche den Flottenstützpunkt am Golf von Neapel.",
		),
		bonus: [
			bonusType(
				"b1",
				"An welchen römischen Geschichtsschreiber richtete Plinius der Jüngere seine zwei Vesuvbriefe (*6,16* und *6,20*)?",
				["tacitus", "cornelius tacitus", "cornēlius tacitus"],
				"Richtig: *Cornēlius Tacitus* bat Plinius um einen genauen Bericht über den Tod seines Onkels.",
				"Der Name des berühmten römischen Historikers beginnt mit *T-*.",
			),
			bonusChoice(
				"b2",
				"Warum verglich Plinius die Eruptionswolke mit einer Pinie (*fōrma pīnus*) – und wie nennt die Wissenschaft diesen Typ?",
				"~Hoher Stamm mit breiter Krone – „plinianische Eruption“",
				[
					["~Niedriger Busch direkt am Boden – heute heißt das „taciteische Wolke“.", "Genau umgekehrt: Die Wolke stieg kilometerhoch auf wie ein langer Pinienstamm."],
					["~Drei gleich hohe Gipfel – heute heißt das „pompejanische Welle“.", "Die Vulkanologie benennt diese Eruptionsform nach Plinius („plinianisch“)."],
				],
				"Genau: Ein hoher Stamm mit breiter Krone (*fōrma pīnus*) gab der „plinianischen Eruption“ ihren Namen.",
			),
		],
		again: "Plinius-Text noch einmal öffnen",
		jobs: [
			"Übersetze die drei Sätze aus Plinius’ Briefen und bewerte „Fortēs fortūna iuvat!“",
			"Beurteile Plinius’ Briefe kritisch: Was macht sie glaubwürdig, was ist literarisch gestaltet?",
		],
		starts: [
			"~Gaius Plinius schrieb über den Vesuv: …",
			"~Sein Onkel befahl den Seeleuten …",
		],
		topic: "Plinius der Jüngere als Augenzeuge (79 n. Chr.)",
		card: ["Fortēs fortūna iuvat!", "Den Tapferen hilft das Glück! (Plinius, epist. 6,16)"],
	},

	/* ---------- 27. l6-funde-kunst-museen ---------- */
	{
		id: "l6-funde-kunst-museen",
		picture: kunstScene,
		finalLook: "mosaik fresko vase",
		hook: "Tritt ein in ein römisches Haus und das Antikenmuseum: Tippe Mosaik, Fresko und griechische Vase an!",
		found: "Mosaike (*tessellae*, *CAVĒ CANEM*), Fresken (*al fresco* in feuchtem Kalkputz) und griechische Vasen verbinden Rom und Griechenland.",
		explore: {
			kind: "finds",
			spots: [
				{
					id: "mosaik",
					x: 153,
					y: 183,
					w: 105,
					r: 108,
					label: "~Bodenmosaik CAVĒ CANEM",
					ask: "Bodenmosaik:",
					answer: "Aus winzigen Steinchen (*tessellae*); *CAVĒ CANEM* warnt am Eingang: „Vorsicht vor dem Hund!“",
				},
				{
					id: "fresko",
					x: 400,
					y: 183,
					w: 105,
					r: 108,
					label: "~Pompejanisches Wandfresko",
					ask: "Wandfresko (*al fresco*):",
					answer: "Farben wurden direkt in feuchten Kalkputz gemalt, verbanden sich chemisch mit ihm und leuchten bis heute.",
				},
				{
					id: "vase",
					x: 647,
					y: 183,
					w: 105,
					r: 108,
					label: "~Griechische rotfigurige Vase",
					ask: "Griechische Vase (Museum):",
					answer: "Ab ca. 530 v. Chr. in Athen rotfigurig: Figuren bleiben im roten Ton auf dunklem Glanzton stehen → feine Pinselzeichnung!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Bodenmosaike aus tessellae und CAVĒ CANEM",
				look: "mosaik",
				text: "Auf der Eingangsschwelle (*faucēs*) pompejanischer Wohnhäuser warnten Mosaike mit einem Wachhund und der Inschrift *CAVĒ CANEM* („Vorsicht vor dem Hund!“). Prunkmosaike wie in der *Casa del Fauno* bestehen aus Hunderttausenden winziger *tessellae*.",
				chips: [
					[c("verb", "CAVĒ CANEM", "Vorsicht vor dem Hund!"), c("nom", "tessellae", "Mosaiksteinchen")],
				],
			},
			{
				kind: "text",
				title: "Warum Wandfresken noch heute leuchten",
				look: "fresko",
				text: "In der *al-fresco*-Technik malten Künstler direkt auf noch feuchten Kalkputz. Beim Trocknen verbanden sich die Farbpigmente chemisch mit dem Putz – darum blieben Pompejanisch-Rot, Scheinarchitekturen und Gärten über Jahrtausende farbkräftig.",
				chips: [
					[c("acc", "~al fresco", "auf feuchtem Kalkputz"), c("verb", "~chemisch verbunden", "dauerhaft leuchtend")],
				],
			},
			{
				kind: "text",
				title: "Antikenmuseen: schwarzfigurig vs. rotfigurig",
				look: "vase",
				text: "In Neapel, Athen sowie in den Staatlichen Antikensammlungen und der Glyptothek in München siehst du griechische Vasen im Original: Bei der um 530 v. Chr. in Athen entwickelten rotfigurigen Malerei bleiben die Figuren im roten Ton auf dunklem Glanzton-Grund stehen und erlauben feine Pinselzeichnung.",
				chips: [
					[c("nom", "~schwarzfigurig", "älter, Ritzlinien"), c("verb", "~rotfigurig (ab ca. 530 v. Chr.)", "feine Pinselzeichnung")],
				],
			},
		],
		rounds: [
			spot(
				"Museumsführung in drei Stationen",
				"Tippe das Kunstwerk an, das zur Beschreibung passt.",
				"0",
				[
					["mosaik", 153, 183, "~Mosaik CAVĒ CANEM", 108, 105],
					["fresko", 400, 183, "~Wandfresko", 108, 105],
					["vase", 647, 183, "~Griechische Vase", 108, 105],
				],
				[
					["~Aus Tausenden winziger tessellae gelegt", "mosaik", "Schau links auf das Schwellenmosaik mit dem Hund."],
					["~In feuchten Kalkputz gemalt (al fresco)", "fresko", "In der Mitte leuchtet das pompejanisch-rote Wandbild."],
					["~Rotfigurige Figuren im roten Ton auf dunklem Grund", "vase", "Rechts steht die griechische Amphora."],
				],
				"Perfekte Museumsführung!",
			),
			place(
				"boxes",
				"Kunstgattungen sortieren",
				"Ordne die sechs Merkmale der richtigen antiken Kunstform zu.",
				[
					["mosaik", "Bodenmosaik", "abl"],
					["fresko", "Wandfresko", "verb"],
					["vase", "Griechische Vase", "nom"],
				],
				[
					["tessellae", "mosaik", "*tessellae* sind die kleinen Mosaiksteinchen."],
					["CAVĒ CANEM", "mosaik", "Berühmtes Schwellenmosaik in Pompeji."],
					["~feuchter Kalkputz", "fresko", "Merkmal der *al-fresco*-Wandmalerei."],
					["~Pompejanisch-Rot", "fresko", "Typische Wandfarbe pompejanischer Zimmer."],
					["~schwarzfigurig", "vase", "Ältere griechische Vasentechnik."],
					["~rotfigurig (ab 530 v. Chr.)", "vase", "In Athen entwickelte Vasenmalerei mit feinem Pinsel."],
				],
				"Alle drei Kunstgattungen klar unterschieden!",
			),
			mixer(
				"Techniken genau erklären",
				"Wähle dreimal die fachlich genaue Begründung.",
				["0", "mosaik", "mosaik fresko", "mosaik fresko vase"],
				[
					[
						"Pompejanische Wandfresken blieben so leuchtend, weil die Farben",
						[
							["~direkt in feuchten Kalkputz gemalt wurden und sich chemisch verbanden.", "Genau: das ist die *al-fresco*-Technik!", true],
							["~erst nach dem Brand auf trockene Holzbretter geklebt wurden.", "Auf feuchtem Kalkputz – nicht auf Holz – entsteht ein Fresko."],
						],
					],
					[
						"Bei der um 530 v. Chr. entstandenen rotfigurigen Vasenmalerei",
						[
							["~bleiben die Figuren im roten Ton auf dunklem Glanzton-Grund stehen.", "Richtig: so konnten Maler Details fein mit dem Pinsel zeichnen!", true],
							["~werden alle Figuren tiefschwarz auf weißem Marmor eingeritzt.", "Schwarz auf hellem Ton war die ältere schwarzfigurige Technik (und Vasen bestehen aus Ton, nicht Marmor)."],
						],
					],
					[
						"Marmorskulpturen und griechische Vasen findest du in München am Königsplatz in",
						[
							["~Glyptothek und Staatlichen Antikensammlungen.", "Treffer: beide Museen liegen direkt am Königsplatz!", true],
							["~der Casa del Fauno.", "Die *Casa del Fauno* ist ein antikes Wohnhaus in Pompeji."],
						],
					],
				],
				"Du kennst Technik und Museen genau!",
			),
		],
		tips: [
			"*cavē!* = hüte dich! + *canem* (von *canis*) = vor dem …",
			"„al ___“ = italienisch „auf Frischputz“.",
			"Lateinischer Plural für die kleinen Würfelchen (*opus tessellātum*).",
		],
		slips: [
			"*canis* heißt „Hund“, nicht „Wein“ (*vīnum*).",
			"Das Mosaik lag als Warnung am Hauseingang, nicht auf einem Grabstein.",
		],
		extra: reqChoice(
			"p3",
			"Warum haben pompejanische Wandbilder (Fresken) über die Jahrhunderte ihre Leuchtkraft behalten?",
			"~Al-fresco: Farben wurden in feuchten Kalkputz gemalt.",
			[
				["~Die Römer überzogen jede Wand mit einer dicken Schicht aus Glas und Wachs.", "Die Haltbarkeit entsteht durch das Eindringen der Pigmente in feuchten Kalkputz."],
				["~Die Bilder wurden aus bunten Steinchen (tessellae) in den Fußboden gelegt.", "Bunte Steinchen (*tessellae*) bilden ein Bodenmosaik, kein Wandfresko."],
			],
			"Genau: Durch die *al-fresco*-Technik verbinden sich Farbpigmente chemisch mit dem Kalkputz.",
			"Denke an die Bedeutung von *al fresco* („auf Frischputz“).",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie unterscheidet sich die um 530 v. Chr. in Athen entwickelte rotfigurige Vasenmalerei von der älteren schwarzfigurigen?",
				"~Figuren bleiben im roten Ton stehen → feine Pinselzeichnung.",
				[
					["~Die Figuren werden schwarz aufgemalt und ihre Muskeln mit einem Metallstift eingeritzt.", "Das beschreibt die ältere schwarzfigurige Technik, nicht die rotfigurige!"],
					["~Rotfigurige Vasen zeigen ausschließlich römische Zahlen und niemals Mythen.", "Gerade griechische Vasen erzählen zahlreiche Mythen wie Theseus, Troja und Odysseus."],
				],
				"Richtig: In der rotfigurigen Technik bleiben die Figuren im roten Ton auf dunklem Glanzton-Grund stehen und erlauben feine Pinselzeichnung.",
			),
			bonusType(
				"b2",
				"Wie heißt das berühmte Skulpturenmuseum am Münchner Königsplatz gegenüber den Staatlichen Antikensammlungen?",
				["glyptothek"],
				"Genau: In der Münchner Glyptothek stehen antike griechische und römische Marmorskulpturen.",
				"Der Name beginnt mit *Glypt-* (griech. für Bildhauerei / Steinschnitt).",
			),
		],
		again: "Kunst-Übersicht noch einmal öffnen",
		jobs: [
			"Beschreibe drei typische Merkmale römisch-pompejanischer Wohnkultur an Mosaik und Fresko",
			"Vergleiche griechische Vasenmalerei mit römischen Mosaiken bei der Verbreitung von Mythen",
		],
		starts: [
			"~Im Eingangsbereich (faucēs) erkennt man …",
			"~An den Wänden fallen …",
		],
		topic: "Funde aus Pompeji & Antikenmuseen",
		card: ["CAVĒ CANEM!", "Vorsicht vor dem Hund! (Mosaik in Pompeji)"],
	},

	/* ---------- 28. l6-griechisches-geistesleben ---------- */
	{
		id: "l6-griechisches-geistesleben",
		picture: archimedesScene,
		finalLook: "3",
		hook: "Von Athen bis Syrakus: Klick die drei Stationen an und entdecke, wie Demokratie und Naturwissenschaft zusammenhängen!",
		found: "Die Attische Demokratie brachte direkte Mitbestimmung (aber schloss Frauen, Sklaven, Metöken aus); Archimedes verband Mathematik, Physik und Technik.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Attische Demokratie",
					say: "Athen (5. Jh. v. Chr.): Volksversammlung (*Ekklēsia*) und Losverfahren – aber ohne Frauen, Sklaven und Metöken.",
				},
				{
					text: "~Heureka! (Auftrieb)",
					say: "Archimedes (287–212 v. Chr.) entdeckte das Auftriebsprinzip (Auftrieb = Gewichtskraft des verdrängten Wassers) und das Hebelgesetz.",
				},
				{
					text: "~Nōlī turbāre circulōs!",
					say: "Bis 212 v. Chr. hielt Archimedes Roms Flotte mit Wurfmaschinen auf; sein überliefertes Wort: „Störe meine Kreise nicht!“",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Attische Demokratie: Chance und Grenzen",
				look: "1",
				text: "Im 5. Jh. v. Chr. entschieden männliche Vollbürger über 18 Jahren in der Athener *Ekklēsia* direkt über Gesetze und Krieg; viele Ämter wurden ausgelost, und vor dem Gesetz galt Gleichheit (*Isonomie*). Doch Frauen, Sklaven und Metöken (Zugezogene ohne Bürgerrecht) hatten kein Stimmrecht!",
				chips: [
					[c("nom", "~Ekklēsia", "Volksversammlung"), c("abl", "~Isonomie", "Gleichheit vor dem Gesetz"), c("verb", "~ohne Frauen, Sklaven, Metöken", "Grenze")],
				],
			},
			{
				kind: "text",
				title: "Archimedes: Hebelgesetz und Auftrieb („Heureka!“)",
				look: "2",
				text: "In Syrakus (Sizilien) erforschte Archimedes (ca. 287–212 v. Chr.) Mathematik und Physik. Beim Baden soll er mit dem Ruf „*Heureka!*“ („Ich hab’s gefunden!“) das Auftriebsprinzip entdeckt haben: Die Auftriebskraft entspricht der Gewichtskraft des verdrängten Wassers.",
				chips: [
					[c("abl", "~Heureka!", "Auftriebsprinzip"), c("nom", "~Hebelgesetz", "Mechanik")],
				],
			},
			{
				kind: "text",
				title: "Verteidigung von Syrakus bis 212 v. Chr.",
				look: "3",
				text: "Theorie und Technik gehörten bei Archimedes zusammen: Bei der Belagerung seiner Heimatstadt konstruierte er Verteidigungs- und Wurfmaschinen, mit denen Syrakus den römischen Schiffen bis 212 v. Chr. widerstand. Bei der Eroberung soll er gerufen haben: „*Nōlī turbāre circulōs meōs!*“",
				chips: [
					[c("verb", "~bis 212 v. Chr.", "Wurfmaschinen"), c("acc", "Nōlī turbāre circulōs meōs!", "Störe meine Kreise nicht!")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Athen oder Syrakus?",
				"Sortiere die sechs Begriffe richtig zu.",
				[
					["athen", "Attische Demokratie (Athen)", "nom"],
					["syrakus", "Archimedes (Syrakus)", "abl"],
				],
				[
					["~Ekklēsia (Volksversammlung)", "athen", "Die *Ekklēsia* tagte in Athen."],
					["~Losverfahren & Scherbengericht", "athen", "Instrumente der Attischen Demokratie."],
					["~Ausschluss von Frauen, Sklaven & Metöken", "athen", "Grenze des antiken Athener Bürgerrechts."],
					["~Auftriebsprinzip („Heureka!“)", "syrakus", "Physikalische Entdeckung des Archimedes."],
					["~Hebelgesetz", "syrakus", "Mechanisches Grundgesetz des Archimedes."],
					["~Verteidigungsmaschinen gegen Rom (bis 212 v. Chr.)", "syrakus", "Archimedes schützte damit Syrakus."],
				],
				"Politik in Athen und Naturwissenschaft in Syrakus klar getrennt!",
			),
			mark(
				"notes",
				"Wer durfte in Athen NICHT abstimmen?",
				"Tippe genau die drei Bevölkerungsgruppen an, die in der Attischen Demokratie kein Stimmrecht hatten.",
				[
					["~Männliche Vollbürger über 18", "Gerade sie bildeten die stimmberechtigte *Ekklēsia*!"],
					["~Frauen", "Treffer: Frauen hatten kein Stimmrecht in der *Ekklēsia*.", true],
					["~Sklaven", "Treffer: Sklaven waren völlig rechtlos.", true],
					["~Metöken (Zugezogene)", "Treffer: Zugewanderte ohne Bürgerrecht blieben ausgeschlossen.", true],
				],
				"Genau: Frauen, Sklaven und Metöken blieben ausgeschlossen!",
			),
			talk(
				"Zu Besuch bei Archimedes",
				"Lucia spricht in Syrakus mit Archimedes über Forschung und Belagerung. Wähle dreimal genau richtig.",
				"archimedes",
				"lucia",
				[
					[
						"~Woran habe ich beim Baden plötzlich „Heureka!“ gerufen?",
						[
							["~Am Auftriebsprinzip: Auftrieb gleich Gewichtskraft des verdrängten Wassers.", "Genau – so prüft man sogar den Goldgehalt einer Krone!", true],
							["~An der Erfindung des römischen Zwölftafelgesetzes.", "Die Zwölftafeln entstanden um 450 v. Chr. in Rom."],
						],
					],
					[
						"~Wie konnte meine Heimatstadt Syrakus der römischen Flotte bis 212 v. Chr. widerstehen?",
						[
							["~Mit deinen selbst gebauten Wurf- und Verteidigungsmaschinen.", "Richtig: Mathematik half direkt in der Praxis!", true],
							["~Mit einer Mauer aus Asche vom Vesuv.", "Der Vesuv brach erst fast 300 Jahre später aus."],
						],
					],
					[
						"~Und was bedeutet mein berühmter Satz „Nōlī turbāre circulōs meōs!“?",
						[
							["~„Störe meine Kreise nicht!“ (verneinter Imperativ *nōlī* + Infinitiv).", "Optimē! Grammatik und Geschichte sicher verbunden!", true],
							["~„Zeichne meine Kreise noch größer!“", "*nōlī* + Infinitiv ist ein Verbot („tu nicht …!“)."],
						],
					],
				],
				"~Bravō! Bleib immer neugierig und prüfe genau nach.",
				"Alle drei Fragen souverän gelöst!",
				{ look: "3" },
			),
		],
		tips: [
			"Achte auf zwei Dinge: direkte Abstimmung in der *Ekklēsia* UND wer ausgeschlossen blieb.",
			"Ein griechischer Ruf für „Ich hab’s gefunden!“ mit *H-*.",
			"Volksversammlung auf Griechisch beginnt mit *Ek-*.",
		],
		slips: [
			"Der römische Senat regierte in Rom, nicht im antiken Athen.",
			"Frauen und Sklaven hatten in der Attischen Demokratie gerade kein Stimmrecht.",
		],
		extra: reqChoice(
			"p3",
			"Welche Bevölkerungsgruppen hatten in der Attischen Demokratie kein Stimmrecht in der *Ekklēsia*?",
			"~Frauen, Sklaven und Metöken (Zugezogene ohne Bürgerrecht)",
			[
				["~Nur Handwerker und Seeleute unter 30 Jahren", "Auch arme männliche Vollbürger über 18 durften in der *Ekklēsia* abstimmen."],
				["~Niemand – alle Bewohnerinnen und Bewohner Athens durften frei abstimmen", "Die Mehrheit der Bevölkerung (Frauen, Sklaven, Metöken) blieb vom Bürgerrecht ausgeschlossen."],
			],
			"Genau: Nur männliche Vollbürger über 18 stimmten ab; Frauen, Sklaven und Metöken waren ausgeschlossen.",
			"Denke an die drei Gruppen ohne athenisches Vollbürgerrecht.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welches physikalische Prinzip verbindet man mit dem Bad-Erlebnis und „Heureka!“ des Archimedes?",
				"~Das Auftriebsprinzip (verdrängtes Wasser)",
				[
					["~Das Gesetz der pyroklastischen Ströme bei Vulkanausbrüchen", "Pyroklastische Ströme gehören zum Vesuvausbruch 79 n. Chr."],
					["~Die Entdeckung der Planetenbahnen um die Sonne", "Mit „Heureka!“ wird das Auftriebsprinzip im Wasser verbunden."],
				],
				"Richtig: Archimedes formulierte das Auftriebsprinzip – die Auftriebskraft entspricht der Gewichtskraft des verdrängten Wassers.",
			),
			bonusChoice(
				"b2",
				"Welche praktische Rolle spielte Archimedes bei der Belagerung seiner Heimatstadt Syrakus?",
				"~Er baute Wurf- und Verteidigungsmaschinen gegen Rom.",
				[
					["~Er handelte im römischen Senat das Zwölftafelgesetz für Sizilien aus.", "Archimedes verteidigte Syrakus als Ingenieur gegen die römische Belagerung."],
					["~Er führte 218 v. Chr. Hannibals Kriegselefanten über die Alpen.", "Den Alpenzug 218 v. Chr. führte Hannibal, nicht Archimedes."],
				],
				"Genau: Mit Verteidigungs- und Wurfmaschinen half Archimedes Syrakus, den römischen Schiffen bis 212 v. Chr. zu widerstehen.",
			),
		],
		again: "Übersicht Griechenland & Archimedes öffnen",
		jobs: [
			"Stelle Licht- und Schattenseiten der Attischen Demokratie in je zwei Punkten gegenüber",
			"Übersetze „Nōlī turbāre circulōs meōs!“ genau und verbinde Theorie und Praxis bei Archimedes",
		],
		starts: [
			"~Lichtseiten der Attischen Demokratie: …",
			"~Schattenseiten waren …",
		],
		topic: "Attische Demokratie & Archimedes",
		card: ["Nōlī turbāre circulōs meōs!", "Störe meine Kreise nicht! (Archimedes)"],
	},
];
