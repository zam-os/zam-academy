// Stage 7 (Mythen, Ovid & Unterwelt — Theātrum): 6 studio lessons.
import {
	ikarusScene,
	kretaScene,
	odysseusScene,
	orpheusScene,
	ovidScene,
	trojaScene,
} from "../scenes/theatrum";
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

export const THEATRUM: StudioLesson[] = [
	/* ---------- 34. l6-europa-theseus ---------- */
	{
		id: "l6-europa-theseus",
		picture: kretaScene,
		finalLook: "2",
		hook: "Zwei große Sagen rund um Kreta – und zwei berühmte Namen bis heute: Klick alle drei Szenen durch!",
		found: "Europa (weißer Stier → Kontinent), Theseus & Ariadne (Fadenknäuel im Labyrinth) und das vergessene weiße Segel (Ägeus → Ägäis).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Europa & weißer Stier",
					say: "Iuppiter trug Prinzessin Europa als sanfter weißer Stier (*taurus albus*) nach Kreta → Name unseres Kontinents.",
				},
				{
					text: "~Theseus & Ariadnefaden",
					say: "Mit Ariadnes Wollknäuel (*fīlum Ariadnae*) fand Theseus nach dem Sieg über den Minotaurus aus dem Labyrinth.",
				},
				{
					text: "~Schwarzes Segel & Ägäis",
					say: "Theseus vergaß das weiße Siegessegel; sein Vater König Ägeus stürzte sich verzweifelt ins Meer (Ägäisches Meer).",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Europa und der weiße Stier",
				look: "1",
				text: "Am Strand von Phönizien verwandelte sich Iuppiter in einen sanften weißen Stier (*taurus albus*) und trug die Königstochter Europa übers Meer bis nach Kreta. Nach ihr trägt noch heute unser Erdteil seinen Namen.",
				chips: [
					[c("nom", "Eurōpa"), c("gen", "taurus albus", "weißer Stier"), c("acc", "īnsula Crēta", "Kreta")],
				],
			},
			{
				kind: "text",
				title: "Theseus, Ariadne und der Minotaurus",
				look: "2",
				text: "Auf Kreta baute Daedalus das Labyrinth für den Minotaurus. Als der Athener Königssohn Theseus ihn besiegte, half ihm Königstochter Ariadne mit einem Wollknäuel („Ariadnefaden“), mit dem er den Rückweg zum Ausgang wiederfand.",
				chips: [
					[c("nom", "Thēseus"), c("verb", "fīlum Ariadnae", "Ariadnefaden"), c("abl", "in labyrinthō", "auf Kreta")],
				],
			},
			{
				kind: "text",
				title: "Schwarzes Segel und das Ägäische Meer",
				look: "3",
				text: "Auf der Heimfahrt vergaß Theseus, statt des schwarzen Trauersegels (*vēlum nigrum*) das weiße Siegessegel (*vēlum album*) zu hissen. Sein wartender Vater König Ägeus hielt ihn für tot und stürzte sich ins Meer – daher der Name Ägäisches Meer.",
				chips: [
					[c("verb", "vēlum nigrum", "vergessen!"), c("nom", "~Ägäisches Meer", "nach König Ägeus")],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Die Theseus-Sage in Reihenfolge",
				"Ordne die vier Stationen der Kreta-Sage chronologisch.",
				[
					["s1", "1. Anlass", "nom"],
					["s2", "2. Hilfe auf Kreta", "gen"],
					["s3", "3. Im Labyrinth", "verb"],
					["s4", "4. Tragische Rückkehr", "dat"],
				],
				[
					["~Athen muss junge Opfer nach Kreta schicken – Theseus meldet sich", "s1", "Damit beginnt Theseus’ Reise nach Kreta."],
					["~Ariadne schenkt Theseus Schwert und Wollknäuel", "s2", "Ohne Ariadnes Faden gäbe es keinen Ausweg."],
					["~Theseus besiegt den Minotaurus und folgt dem Faden zurück", "s3", "Das geschieht im Labyrinth des Daedalus."],
					["~Vergessenes weißes Segel → König Ägeus stürzt ins Meer", "s4", "Das tragische Ende auf der Heimfahrt."],
				],
				"Die gesamte Theseus-Sage hast du klar gegliedert!",
			),
			place(
				"rows",
				"Zeichen und Figuren zuordnen",
				"Verbinde jedes Motiv mit seiner Bedeutung im Mythos.",
				[
					["stier", "Gestalt Iuppiters bei der Entführung Europas", "nom"],
					["faden", "Ariadnes Geschenk für den Rückweg aus dem Labyrinth", "verb"],
					["insel", "Schauplatz von Europas Ankunft und dem Labyrinth", "abl"],
					["segel", "löste aus Verzweiflung den Tod von König Ägeus aus", "dat"],
				],
				[
					["~weißer Stier (taurus albus)", "stier", "Als zahmer weißer Stier trug Iuppiter Europa fort."],
					["~Wollknäuel (Ariadnefaden)", "faden", "Theseus rollte den Faden im Labyrinth ab."],
					["~Insel Kreta", "insel", "Auf Kreta herrschte König Minos."],
					["~schwarzes Segel (vēlum nigrum)", "segel", "Theseus vergaß, das weiße Segel zu hissen."],
				],
				"Alle vier Motive perfekt verknüpft!",
			),
			talk(
				"Namen auf der Landkarte",
				"Lucia und Marcus betrachten eine Karte der Ägäis. Wähle dreimal richtig.",
				"lucia",
				"marcus",
				[
					[
						"~In welcher Gestalt brachte Iuppiter eigentlich Europa nach Kreta?",
						[
							["~Als sanfter weißer Stier (taurus albus).", "Genau – und nach ihr heißt unser ganzer Kontinent!", true],
							["~Als dreiköpfiger Hund Cerberus.", "Cerberus bewachte die Unterwelt, nicht Europa."],
						],
					],
					[
						"~Und wie fand Theseus im dunklen Labyrinth überhaupt wieder hinaus?",
						[
							["~Mit Ariadnes Wollknäuel, dem berühmten Ariadnefaden.", "Richtig: er folgte dem abgerollten Faden zum Ausgang.", true],
							["~Mit Flügeln aus Wachs und Federn.", "Wachsflügel baute später Daedalus für sich und Ikarus."],
						],
					],
					[
						"~Warum heißt das Meer zwischen Griechenland und Kleinasien „Ägäisches Meer“?",
						[
							["~Weil König Ägeus das schwarze Segel sah und sich ins Meer stürzte.", "Treffer: Theseus hatte vergessen, das weiße Siegessegel zu hissen.", true],
							["~Weil König Minos dort das Labyrinth unter Wasser baute.", "Der Name knüpft im Mythos an Theseus’ Vater Ägeus an."],
						],
					],
				],
				"~Mythen erklären echte Namen auf der Landkarte!",
				"Alle drei Fragen souverän gelöst!",
				{ look: "3" },
			),
		],
		tips: [
			"Welches Hilfsmittel schenkte Ariadne dem Theseus vor dem Eintritt ins Labyrinth?",
			"Im Lateinischen heißt das Tier *taurus* („weißer ___“).",
			"Die große Mittelmeerinsel mit König Minos heißt …",
		],
		slips: [
			"Ruderboote kommen im Labyrinth nicht vor; entscheidend war Ariadnes Faden.",
			"Nicht Poseidon zerstörte die Mauern – Theseus nutzte Ariadnes List.",
		],
		extra: reqChoice(
			"p3",
			"Wie erklärt der Mythos um Theseus’ Vater Ägeus den Namen des Ägäischen Meeres?",
			"~Schwarzes Segel vergessen → König Ägeus stürzte ins Meer.",
			[
				["~König Ägeus segelte mit Europa auf einem weißen Stier durch das Meer.", "Europa wurde von Iuppiter als Stier getragen, nicht von König Ägeus."],
				["~Ägeus besiegte den Minotaurus direkt im Wasser vor der Insel Kreta.", "Den Minotaurus besiegte Theseus im Labyrinth auf Kreta."],
			],
			"Genau: Theseus vergaß, das weiße Siegessegel zu hissen; aus Verzweiflung stürzte sich König Ägeus ins Meer.",
			"Denke an den Unterschied zwischen *vēlum nigrum* und *vēlum album*.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wer erbaute laut Mythos auf Kreta das verschlungene Labyrinth für den Minotaurus?",
				"~Der Erfinder Daedalus im Auftrag von König Minos.",
				[
					["~Der griechische Feldherr Odysseus während seiner zehnjährigen Irrfahrt.", "Odysseus irrte nach dem Trojanischen Krieg über das Meer; das Labyrinth baute Daedalus."],
					["~Der Sänger Orpheus im Auftrag des Unterweltgottes Hades.", "Orpheus stieg mit seiner Leier in die Unterwelt hinab, nicht ins kretische Labyrinth."],
				],
				"Richtig: Der berühmte Erfinder Daedalus entwarf im Auftrag von König Minos das Labyrinth auf Kreta.",
			),
			bonusType(
				"b2",
				"Ergänze das lateinische Adjektiv für „weiß“ im Ausdruck „ein weißer Stier“: *taurus ___*",
				["albus"],
				"Genau: *taurus albus* („weißer Stier“, ebenso *vēlum album* = weißes Segel).",
				"Das Adjektiv *albus, -a, -um* (wie in *vēlum album*) im Maskulinum Singular.",
			),
		],
		again: "Kreta-Mythen noch einmal öffnen",
		jobs: [
			"Erzähle die Theseus-Sage in drei Schritten und erkläre zwei Namen aus diesem Mythos",
			"Übersetze die lateinischen Sätze zu Europa & Theseus und erkläre geografische Mythennamen",
		],
		starts: [
			"~1. Anlass: Athen musste …",
			"~2. Im Labyrinth half Ariadne …",
			"~3. Auf der Rückkehr …",
		],
		topic: "Europa & Theseus auf Kreta",
		card: ["fīlum Ariadnae · vēlum album", "Ariadnes Faden · das weiße Segel"],
	},

	/* ---------- 35. l6-daedalus-ikarus ---------- */
	{
		id: "l6-daedalus-ikarus",
		picture: ikarusScene,
		finalLook: "2",
		hook: "Zieh den Regler vom Flügelbau auf Kreta über die sichere Mitte bis hoch zur Sonne – und erlebe, was Maß und Übermut bedeuten!",
		found: "Daedalus baut Flügel aus Federn, Leinenfäden und Wachs (*cēra*) und warnt „*Inter utrumque volā!*“ – Ikarus stürzt aus *Hybris* ab.",
		explore: {
			kind: "slide",
			from: "Bau auf Kreta",
			to: "Sonne (Hybris)",
			label: "Flughöhe von Daedalus und Ikarus",
			stops: [
				"Auf Kreta baut Daedalus Flügel aus drei Materialien: Federn (*pennae*), Leinenfäden (*līnum*) und Wachs (*cēra*).",
				"Zu tief am Meer: Die feuchte Meeresgischt macht die Federn schwer!",
				"Goldene Mitte! „*Inter utrumque volā!*“ (Ovid, Met. 8,206) – genau zwischen Meer und Sonne!",
				"Zu hoch aus *Hybris* (Selbstüberschätzung): Die Sonne schmilzt das Wachs (*cēra*), Ikarus stürzt ins Ikarische Meer.",
			],
			goal: 3,
		},
		pieces: [
			{
				kind: "text",
				title: "Drei Materialien für künstliche Flügel",
				look: "0",
				text: "König Minos hielt Daedalus und Ikarus auf Kreta fest. Nach Ovid (*Metamorphosen 8*) baute der Erfinder Flügel aus drei Materialien: Vogelfedern (*pennae*), Leinenfäden (*līnum*) in der Mitte und Bienenwachs (*cēra*) am unteren Ende.",
				chips: [
					[c("nom", "pennae", "Federn"), c("abl", "līnum", "Leinenfäden"), c("acc", "cēra", "Wachs")],
				],
			},
			{
				kind: "text",
				title: "Der Rat des rechten Maßes (Ovid, Met. 8,206)",
				look: "2",
				text: "Vor dem Start mahnt der Vater mit dem berühmten Satz: „*Inter utrumque volā!*“ („Fliege genau in der Mitte zwischen beidem!“) – nicht zu tief ans schwere Wasser, nicht zu hoch zur glühenden Sonne.",
				chips: [
					[c("verb", "Inter utrumque volā!", "Flieg genau in der Mitte! (Met. 8,206)")],
				],
			},
			{
				kind: "text",
				title: "Hybris: Überschreiten menschlicher Grenzen",
				look: "3",
				text: "Im Rausch des Fliegens vergisst Ikarus das Maß und steigt zur Sonne auf: Das Wachs schmilzt (*cēra līquēscit*), er stürzt ins Ikarische Meer. Der Mythos warnt vor *Hybris* – hochmütiger Selbstüberschätzung gegenüber Natur und Göttern.",
				chips: [
					[c("verb", "~Hybris", "Übermut / Grenzüberschreitung"), c("nom", "cēra līquēscit", "Wachs schmilzt")],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Der Flug in vier Stationen",
				"Ordne den Ablauf des Daedalus-und-Ikarus-Mythos.",
				[
					["s1", "1. Gefangenschaft", "nom"],
					["s2", "2. Warnung", "gen"],
					["s3", "3. Übermut", "verb"],
					["s4", "4. Folge", "dat"],
				],
				[
					["~Daedalus baut auf Kreta Flügel aus Federn, Fäden und Wachs", "s1", "So beginnt der Fluchtplan von der Insel."],
					["~Daedalus mahnt: „Inter utrumque volā!“", "s2", "Die Warnung folgt unmittelbar vor dem Abflug."],
					["~Ikarus steigt aus Hybris immer höher zur Sonne", "s3", "Im Flugrausch vergisst Ikarus das rechte Maß."],
					["~Das Wachs schmilzt und Ikarus stürzt ins Meer", "s4", "Das tragische Ende der Grenzüberschreitung."],
				],
				"Den ganzen Spannungsbogen hast du im Griff!",
			),
			place(
				"boxes",
				"Warum droht Gefahr unten und oben?",
				"Ordne die sechs Folgen und Begriffe den beiden Extremen zu.",
				[
					["tief", "Zu tief am Meer", "nom"],
					["hoch", "Zu hoch an der Sonne", "verb"],
				],
				[
					["~Feuchtigkeit der Meeresgischt", "tief", "Unten spritzt das Meerwasser an die Flügel."],
					["~Schwere, nasse Federn", "tief", "Wasser macht die *pennae* zu schwer zum Fliegen."],
					["~Verlust der Flughöhe über den Wellen", "tief", "Nasse Flügel ziehen Ikarus ins Meer."],
					["~Glühende Sonnenhitze", "hoch", "Oben brennt die Sonne auf das Fluggerät."],
					["~Schmelzendes Bienenwachs (cēra)", "hoch", "In der Hitze verliert *cēra* jeden Halt."],
					["~Hybris (menschliche Selbstüberschätzung)", "hoch", "Ikarus überschreitet hochmütig seine Grenze."],
				],
				"Genau darum rettet nur *Inter utrumque volā!*!",
			),
			talk(
				"Kurz vor dem Abflug auf Kreta",
				"Daedalus bereitet Ikarus auf die Flucht vor. Wähle dreimal genau passend.",
				"daedalus",
				"ikarus",
				[
					[
						"~Aus welchen drei Dingen habe ich deine Schwingen zusammengefügt?",
						[
							["~Aus Federn (pennae), Leinenfäden (līnum) und Wachs (cēra).", "Genau – darum sind sie leicht, aber empfindlich!", true],
							["~Aus Eisen, Bronze und schwerem Marmor.", "Metall wäre viel zu schwer zum Fliegen!"],
						],
					],
					[
						"~Welche Flugbahn musst du unbedingt einhalten?",
						[
							["~Inter utrumque volā! Genau in der Mitte zwischen Meer und Sonne.", "Richtig – kein Extrem auf beiden Seiten!", true],
							["~So hoch hinauf zur Sonne, wie ich nur komme!", "Genau diese *Hybris* wäre dein Untergang!"],
						],
					],
					[
						"~Was warnt der Mythos Menschen noch heute?",
						[
							["~Vor Hybris: Selbstüberschätzung und dem Verlust des rechten Maßes.", "Treffer – ob im Sport oder bei moderner Technik!", true],
							["~Vor dem Bau jeglicher Schiffe oder Häuser.", "Erfindergeist selbst ist gut – gefährlich ist nur Maßlosigkeit."],
						],
					],
				],
				"~Bleib dicht hinter mir in der Mitte!",
				"Gespräch perfekt gelöst!",
				{ look: "2" },
			),
		],
		tips: [
			"*inter* = zwischen, *utrumque* = beides (Meer unten und Sonne oben).",
			"Bienen___ (lateinisch *cēra*) hielt die Federn zusammen.",
			"Das griechische Fachwort für maßlosen Übermut beginnt mit *H-*.",
		],
		slips: [
			"Tief am Meer würden die Federn von der Feuchtigkeit schwer werden.",
			"Zu hoch an der Sonne schmilzt das Wachs sofort – beides ist gefährlich!",
		],
		extra: reqChoice(
			"p3",
			"Aus welchen drei Materialien baute Daedalus nach Ovid (*Met. 8*) die Flügel für die Flucht aus Kreta?",
			"~Aus Federn, Leinenfäden und Wachs (cēra)",
			[
				["~Aus Holzbrettern, Eisenstangen und Lederriemen", "Ovid beschreibt ausdrücklich *pennae*, *līnum* und *cēra*."],
				["~Aus Schilfrohr, Papyrus und schwarzem Segeltuch", "Segeltuch gehört zur Theseus-Sage, nicht zu Daedalus’ Flügeln."],
			],
			"Genau: Federn (*pennae*), Leinenfäden (*līnum*) und Bienenwachs (*cēra*).",
			"Denke an das Material, das in der Sonne schmolz, plus Fäden und Vogelschwingen.",
		),
		bonus: [
			bonusType(
				"b1",
				"Vervollständige Daedalus’ berühmten Rat des rechten Maßes (Ovid, Met. 8,206): *Inter ___ volā!* („Flieg zwischen beidem!“)",
				["utrumque"],
				"Richtig: *Inter utrumque volā!* – die goldene Mitte zwischen Meer und Sonne.",
				"Das lateinische Wort für „beides“ beginnt mit *utr-*.",
			),
			bonusChoice(
				"b2",
				"Welche Botschaft verbindet die Antike mit dem Begriff *Hybris* im Ikarus-Mythos?",
				"~Warnung vor Selbstüberschätzung und Maßlosigkeit",
				[
					["~Lob für blinden Wagemut ohne Rücksicht auf Naturgesetze", "Im Gegenteil: Gerade das Ignorieren von Grenzen führt zum Absturz."],
					["~Strafe für zu langsames Rudern vor der Insel der Sirenen", "Die Sirenen gehören zu Odysseus’ Irrfahrten, nicht zu Ikarus."],
				],
				"Genau: *Hybris* bezeichnet maßlose Selbstüberschätzung, die die dem Menschen gesetzten Grenzen missachtet.",
			),
		],
		again: "Ikarus-Text noch einmal öffnen",
		jobs: [
			"Übersetze alle drei Abschnitte zu Daedalus & Ikarus und markiere das PC *gaudēns*",
			"Deute den Ikarus-Mythos für heute (z. B. Technik oder Sport)",
		],
		starts: [
			"~Daedalus fertigte Flügel …",
			"~Der Vater mahnt den Sohn: …",
		],
		topic: "Daedalus & Ikarus: Erfindergeist & Hybris",
		card: ["Inter utrumque volā!", "Flieg genau in der Mitte! (Ovid, Met. 8,206)"],
	},

	/* ---------- 36. l6-orpheus-eurydike-unterwelt ---------- */
	{
		id: "l6-orpheus-eurydike-unterwelt",
		picture: orpheusScene,
		finalLook: "2",
		hook: "Begleite den Sänger Orpheus in die Unterwelt – klick Schritt für Schritt durch Ovids *Metamorphosen 10*!",
		found: "Orpheus’ Gesang und Leier (*lyra*) erweichen *Plūtō* und *Prōserpina*, doch gegen das Gebot (*ne flectat retro sua lumina*) bleibt der Tod endgültig.",
		explore: {
			kind: "beats",
			calls: [
				"Vor dem Thron singen",
				"Das Göttergebot hören",
				"Kurz vor dem Licht",
			],
			captions: [
				"Nach einem Schlangenbiss stirbt Eurydike; Orpheus steigt lebendig in den Orcus hinab.",
				"Vor *Plūtō* und *Prōserpina* rühren sein Gesang und die Leier (*lyra*) selbst Schatten und Steine.",
				"Die Götter geben Eurydike frei – unter einer Bedingung (Ovid, Met. 10,51): *ne flectat retro sua lumina*.",
				"Dicht vor dem Sonnenlicht packt ihn bange Sorge – er schaut zurück, und Eurydike schwindet für immer.",
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Macht der Kunst vor Plūtō und Prōserpina",
				look: "1",
				text: "In *Metamorphosen 10* steigt Orpheus in die Unterwelt (Orcus) hinab und singt mit seiner Leier (*lyra*) vor dem Herrscherpaar *Plūtō* und *Prōserpina*. Dass selbst Schatten, Tiere und Steine lauschen, symbolisiert die überwältigende Macht der Kunst über Schmerz und Natur.",
				chips: [
					[c("nom", "Plūtō & Prōserpina", "Unterweltspaar"), c("abl", "lyra", "Macht der Kunst")],
				],
			},
			{
				kind: "text",
				title: "Die einzige Bedingung (Ovid, Met. 10,51)",
				look: "2",
				text: "Die Götter erlauben Eurydikes Rückkehr unter einer strengen Auflage: Auf dem gesamten Weg nach oben darf Orpheus seine Augen kein einziges Mal zurückwenden – bei Ovid (*Met. 10,51*) indirekt formuliert: *ne flectat retro sua lumina*.",
				chips: [
					[c("verb", "ne flectat retro sua lumina", "Ovid, Met. 10,51 (Blickverbot)")],
				],
			},
			{
				kind: "text",
				title: "Der Bruch des Gebots und die Endgültigkeit des Todes",
				look: "3",
				text: "Kurz vor dem Tageslicht blickt Orpheus aus Liebe und Angst (*timōre commōtus*) zurück – sofort gleitet Eurydike zurück in die Schatten. So zeigt der Mythos: Selbst größte Kunst hebt die Endgültigkeit des Todes nicht auf.",
				chips: [
					[c("nom", "timōre commōtus", "PC: von Angst bewegt"), c("abl", "~Tod bleibt endgültig", "Deutung")],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Orpheus’ Weg in vier Schritten",
				"Ordne die vier Szenen aus Ovids *Metamorphosen 10*.",
				[
					["s1", "1. Verlust", "nom"],
					["s2", "2. Gesang", "dat"],
					["s3", "3. Bedingung", "verb"],
					["s4", "4. Ausgang", "abl"],
				],
				[
					["~Eurydike stirbt am Schlangenbiss; Orpheus steigt in den Orcus", "s1", "Das Unglück löst den Abstieg aus."],
					["~Orpheus rührt Plūtō und Prōserpina mit seiner Leier (lyra)", "s2", "Sein Gesang bewegt das Herrscherpaar der Unterwelt."],
					["~Auflage: ne flectat retro sua lumina (nicht zurückblicken!)", "s3", "Das strenge Gebot gilt für den gesamten Aufstieg."],
					["~Rückblick vor dem Ausgang → Eurydike kehrt in die Schatten zurück", "s4", "Der Mythos endet mit der Endgültigkeit des Todes."],
				],
				"Den ganzen Orpheus-Mythos kennst du sicher!",
			),
			mark(
				"text",
				"Schlüsselstellen im Orpheus-Text",
				"Tippe genau die vier lateinischen Schlüsselwörter (Unterweltsgötter, Rückwärts-Adverb und PC-Partizip) an.",
				[
					["Orpheus", "Der Sänger."],
					["ante", "Präposition „vor“."],
					["Plūtōnem", "Treffer: Herrscher der Unterwelt.", true],
					["Prōserpinamque", "Treffer: Herrscherin der Unterwelt.", true],
					["cecinit,", "Verb „sang“."],
					["nē", "Verneinter Nebensatz."],
					["oculōs", "„Augen“."],
					["retrō", "Treffer: „zurück“ (wie in Ovids *ne flectat retro sua lumina*).", true],
					["flecteret.", "Verb „wende“."],
					["Sed", "„Aber“."],
					["timōre", "Ablativ im PC."],
					["commōtus", "Treffer: PPP im PC („von Angst bewegt“).", true],
					["respexit.", "Hauptverb „blickte zurück“."],
				],
				"Alle vier Schlüsselwörter sauber markiert!",
			),
			talk(
				"Gespräch über Kunst und Grenze",
				"Lucia spricht mit Orpheus über seine Geschichte bei Ovid. Wähle dreimal genau passend.",
				"orpheus",
				"lucia",
				[
					[
						"~Vor welchem Herrscherpaar der Unterwelt habe ich gesungen?",
						[
							["~Vor Plūtō und Prōserpina.", "Genau – selbst die Totenrichter weinten bei meinem Lied.", true],
							["~Vor König Minos und Ariadne auf Kreta.", "Minos und Ariadne gehören in den Kreta-Mythos."],
						],
					],
					[
						"~Wie formuliert Ovid in Met. 10,51 das strenge Verbot für meinen Aufstieg?",
						[
							["~ne flectat retro sua lumina – dass ich meine Augen nicht zurückwende.", "Richtig: genau das ist Ovids Wortlaut!", true],
							["~Inter utrumque volā – dass ich genau in der Mitte fliege.", "Das sagte Daedalus zu Ikarus (*Met. 8,206*)."],
						],
					],
					[
						"~Und was symbolisiert die Wirkung meiner Leier auf Schatten und Steine?",
						[
							["~Die überwältigende Macht der Kunst über Schmerz und Natur.", "Treffer – doch am Ende bleibt der Tod endgültig.", true],
							["~Die Erfindung neuer Kriegsmaschinen für Rom.", "Kriegsmaschinen konstruierte Archimedes, nicht Orpheus."],
						],
					],
				],
				"~Danke, dass du meine Geschichte so genau liest.",
				"Gespräch souverän gelöst!",
				{ look: "2" },
			),
		],
		tips: [
			"Orpheus musste beim Aufstieg blind vertrauen – was durfte er nicht tun?",
			"Orpheus’ Saiteninstrument heißt lateinisch *lyra* (deutsch: ___).",
			"Lateinisches Adverb für „zurück“ in Ovids *ne flectat ___ sua lumina*.",
		],
		slips: [
			"Cerberus blieb am Tor – Orpheus musste keinen Tausch mit ihm eingehen.",
			"Das Verbot betraf nicht seine Leier, sondern den Blick zurück zu Eurydike.",
		],
		extra: reqChoice(
			"p3",
			"Vor welchem unterirdischen Herrscherpaar sang Orpheus um die Rückkehr Eurydikes?",
			"~Vor Plūtō und Prōserpina",
			[
				["~Vor Iuppiter und Iūnō auf dem Olymp", "Iuppiter und Iūnō herrschten im Himmel, nicht in der Unterwelt."],
				["~Vor Venus und Minerva vor Troja", "Venus und Minerva stritten beim Paris-Urteil, nicht im Orcus."],
			],
			"Genau: *Plūtō* und *Prōserpina* herrschten über die Unterwelt (Orcus).",
			"Suche das Götterpaar der römischen Unterwelt.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Was symbolisiert die bewegende Wirkung von Orpheus’ Gesang und Leier (*lyra*) auf Schatten und Steine?",
				"~Die Macht der Kunst über Schmerz und Natur",
				[
					["~Die militärische Überlegenheit der römischen Legionen im Kampf", "Orpheus kämpft nicht mit Waffen, sondern wirkt allein durch Musik und Gesang."],
					["~Dass Menschen den Tod dauerhaft durch Gesetze abschaffen können", "Gerade der tragische Ausgang zeigt, dass der Tod endgültig bleibt."],
				],
				"Richtig: Orpheus’ Gesang verkörpert die überwältigende Macht der Kunst über Schmerz und selbst die unerbittliche Natur.",
			),
			bonusChoice(
				"b2",
				"Mit welcher lateinischen Wendung formuliert Ovid (*Met. 10,51*) das Blickverbot beim Aufstieg aus der Unterwelt?",
				"ne flectat retro sua lumina",
				[
					["Inter utrumque volā", "Das ist Daedalus’ Rat an Ikarus (*Met. 8,206*)."],
					["Fortēs fortūna iuvat", "Das ist der Mutspruch von Plinius dem Älteren (*epist. 6,16*)."],
				],
				"Genau: Ovid formuliert die Auflage indirekt mit *ne flectat retro sua lumina* („dass er seine Augen nicht zurückwende“).",
			),
		],
		again: "Orpheus-Text noch einmal öffnen",
		jobs: [
			"Übersetze die drei Zeilen zu Orpheus und erkläre das PC *commōtus*",
			"Vergleiche den Orpheus-Mythos mit römischer Bestattungstradition aus Klasse 5",
		],
		starts: [
			"~Orpheus stieg in den Orcus …",
			"~Das Partizip commōtus stimmt …",
		],
		topic: "Orpheus & Eurydike (Unterwelt bei Ovid)",
		card: ["ne flectat retro sua lumina", "dass er seine Augen nicht zurückwende (Ovid, Met. 10,51)"],
	},

	/* ---------- 37. l6-trojanischer-krieg ---------- */
	{
		id: "l6-trojanischer-krieg",
		picture: trojaScene,
		finalLook: "3",
		hook: "Vom goldenen Apfel bis zum hölzernen Pferd: Klick alle drei großen Abschnitte des Trojanischen Krieges durch!",
		found: "Paris-Urteil (*Iūnō, Minerva, Venus*), 10 Jahre Krieg (*Hektor* vs. *Achilles*) und Odysseus’ List mit dem Trojanischen Pferd.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Paris-Urteil",
					say: "Überliefert durch spätere Epen: Um den goldenen Apfel der Eris streiten *Iūnō*, *Minerva* und *Venus*; Paris wählt Venus (Helena).",
				},
				{
					text: "~Hektor vs. Achilles",
					say: "Homers *Ilias* besingt den zehnjährigen Kampf vor Troja: Trojas Verteidiger Hektor unterliegt Achilles (Achillesferse).",
				},
				{
					text: "~Trojanisches Pferd",
					say: "Ebenfalls aus späteren Epen und Vergil: Odysseus’ List mit dem Holzpferd – trotz Laokoons Warnung (*Timeō Danaōs et dōna ferentēs!*).",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Auslöser: das Paris-Urteil (spätere Epen)",
				look: "1",
				text: "Am mythologischen Beginn steht das Paris-Urteil um den goldenen Apfel der Zwietracht (Eris: „Für die Schönste!“) zwischen *Iūnō* (Macht), *Minerva* (Kriegsruhm) und *Venus* (Helena). Paris wählt Venus – bekannt ist diese Vorgeschichte vor allem aus späteren Epen, nicht aus der *Ilias* selbst.",
				chips: [
					[c("nom", "Iūnō", "Macht"), c("abl", "Minerva", "Kriegsruhm"), c("verb", "Venus", "Helena → Paris")],
				],
			},
			{
				kind: "text",
				title: "Zehn Jahre Krieg: Hektor gegen Achilles",
				look: "2",
				text: "Zehn Jahre belagerten die Griechen unter Agamemnon die Mauern Trojas. In Homers *Ilias* stehen sich die größten Vorkämpfer gegenüber: Hektor als Verteidiger Trojas und Achilles als stärkster Kämpfer der Griechen (später an der „Achillesferse“ getroffen).",
				chips: [
					[c("nom", "~Hektor", "Verteidiger Trojas"), c("verb", "~Achilles", "stärkster Grieche")],
				],
			},
			{
				kind: "text",
				title: "Das Trojanische Pferd und Laokoons Warnung",
				look: "3",
				text: "Nach zehn Jahren siegte List über Gewalt (überliefert in späteren Epen und bei Vergil): Nach dem Plan des Odysseus (*Ulixēs*) bauten die Griechen das hölzerne „Trojanische Pferd“. Priester Laokoon warnte vergeblich: *Timeō Danaōs et dōna ferentēs!* („Ich fürchte die Griechen, selbst wenn sie Geschenke bringen!“).",
				chips: [
					[c("acc", "dōna ferentēs", "PPA: Geschenke bringend"), c("nom", "Ulixēs", "List statt Kraft")],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Stationen des Trojanischen Krieges",
				"Bring die vier großen Abschnitte in die richtige Reihenfolge.",
				[
					["s1", "1. Auslöser", "acc"],
					["s2", "2. Belagerung", "nom"],
					["s3", "3. Zweikampf", "verb"],
					["s4", "4. Entscheidung", "dat"],
				],
				[
					["~Paris-Urteil um den goldenen Apfel (zugunsten der Venus)", "s1", "Damit beginnt der Konflikt um Helena."],
					["~Zehnjährige Belagerung Trojas durch das Griechenheer", "s2", "Zehn Jahre halten Trojas Mauern stand."],
					["~Zweikampf zwischen Hektor und Achilles", "s3", "Höhepunkt der Kämpfe vor den Mauern Trojas."],
					["~Einnahme Trojas durch Odysseus’ hölzernes Pferd", "s4", "Erst die Kriegslist bringt die Entscheidung."],
				],
				"Vom Apfel bis zum Holzpferd perfekt geordnet!",
			),
			place(
				"rows",
				"Figuren vor Troja erkennen",
				"Ordne jeder Figur ihre genaue Rolle im Mythos zu.",
				[
					["par", "wählte Venus und entführte Helena nach Troja", "acc"],
					["hek", "tapferster Verteidiger Trojas im großen Zweikampf", "nom"],
					["ach", "stärkster Kämpfer der Griechen (verwundbar an der Ferse)", "verb"],
					["lao", "warnte vergeblich vor dem „Danaergeschenk“", "abl"],
				],
				[
					["~Paris", "par", "Der trojanische Prinz entschied den Göttinnenstreit."],
					["~Hektor", "hek", "Hektor verteidigte Troja gegen die Griechen."],
					["~Achilles", "ach", "Achilles besiegte Hektor und hatte eine einzige Schwachstelle."],
					["~Laokoon", "lao", "Priester Laokoon rief: *Timeō Danaōs et dōna ferentēs!*"],
				],
				"Alle vier Hauptfiguren sicher zugeordnet!",
			),
			mixer(
				"Versprechen und Warnungen prüfen",
				"Wähle dreimal die sachlich genaue Aussage.",
				["0", "1", "2", "3"],
				[
					[
						"Um den goldenen Apfel der Zwietracht stritten die drei Göttinnen",
						[
							["Iūnō, Minerva, Venus", "Genau: Macht (*Iūnō*), Kriegsruhm (*Minerva*) und Helena (*Venus*).", true],
							["Prōserpina, Ariadnē, Eurōpa", "Diese drei gehören zu Unterwelt und Kreta, nicht zum Paris-Urteil."],
						],
					],
					[
						"Die Erzählungen vom Paris-Urteil und vom hölzernen Pferd stehen vor allem in",
						[
							["~späteren Epen (und bei Vergil), nicht in der Ilias selbst.", "Richtig! Die *Ilias* erzählt einen Ausschnitt des zehnten Kriegsjahres.", true],
							["~den Vesuvbriefen von Plinius dem Jüngeren.", "Plinius schrieb über den Vesuvausbruch 79 n. Chr."],
						],
					],
					[
						"In Laokoons Warnung *Timeō Danaōs et dōna ferentēs!* ist *ferentēs*",
						[
							["~ein PPA („bringend / selbst wenn sie Geschenke bringen“).", "Treffer: Akk. Pl. PPA zu *Danaōs*!", true],
							["~ein PPP („nachdem Geschenke gebracht worden waren“).", "*-ntēs* zeigt eindeutig das PPA (gleichzeitig aktiv)!"],
						],
					],
				],
				"Mythos und Grammatik top verbunden!",
			),
		],
		tips: [
			"Zehn Jahre Gewalt scheiterten – womit überlistete Odysseus die Trojaner?",
			"Römischer Name der Göttin der Liebe (griech. Aphrodite).",
			"Lateinisch *Ulixēs* – der erfindungsreichste Held der Griechen.",
		],
		slips: [
			"Paris war Trojaner und kämpfte gegen die Griechen; er öffnete ihnen nicht die Tore.",
			"Der Vesuv liegt in Italien und brach erst Jahrhunderte später (79 n. Chr.) aus.",
		],
		extra: reqChoice(
			"p3",
			"Wer standen sich im großen Zweikampf vor Troja als Vorkämpfer beider Seiten gegenüber?",
			"~Hektor (Troja) und Achilles (Griechen)",
			[
				["~Theseus als Verteidiger Trojas und Daedalus als Feldherr der Griechen", "Theseus und Daedalus gehören in die Kreta-Sagen."],
				["~Hannibal als Verteidiger Trojas und Scipio als Vorkämpfer der Griechen", "Hannibal und Scipio waren historische Feldherren der Punischen Kriege."],
			],
			"Genau: Hektor verteidigte Troja und unterlag dem griechischen Vorkämpfer Achilles.",
			"Der Grieche gab der „___ferse“ seinen Namen.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welcher Wettstreit stand am mythologischen Auslöser des Trojanischen Krieges?",
				"~Das Paris-Urteil um den goldenen Apfel der Eris",
				[
					["~Ein Bogenwettkampf auf der Insel Ithaka zwischen Odysseus und den Freiern", "Der Bogenwettkampf steht ganz am Ende von Odysseus’ Heimkehr nach dem Krieg."],
					["~Ein Musikwettstreit zwischen Orpheus und Plūtō im Orcus", "Orpheus stieg nach dem Tod Eurydikes in die Unterwelt."],
				],
				"Richtig: Das Paris-Urteil zwischen *Iūnō*, *Minerva* und *Venus* um den goldenen Apfel der Zwietracht löste den Krieg aus.",
			),
			bonusChoice(
				"b2",
				"Wie übersetzt du Laokoons Warnruf *Timeō Danaōs et dōna ferentēs!* (mit PPA *ferentēs*) richtig?",
				"~Ich fürchte die Griechen, auch wenn sie Geschenke bringen!",
				[
					["~Ich danke den Griechen sehr, weil sie Geschenke geschickt haben!", "*timeō* heißt „ich fürchte“, nicht „ich danke“, und *ferentēs* ist PPA („bringend“)."],
					["~Die Griechen fürchten das riesige hölzerne Pferd auf dem Meer!", "*Timeō* ist 1. Person Singular („ich fürchte“) mit Akkusativobjekt *Danaōs*."],
				],
				"Genau: *ferentēs* ist PPA zu *Danaōs* → „Ich fürchte die Griechen, selbst wenn sie Geschenke bringen!“",
			),
		],
		again: "Troja-Übersicht noch einmal öffnen",
		jobs: [
			"Erkläre den Zusammenhang zwischen Paris-Urteil, den drei Göttinnen und dem Krieg um Troja",
			"Deute Laokoons Warnung „Timeō Danaōs et dōna ferentēs!“ und List vs. Gewalt",
		],
		starts: [
			"~Auslöser war der goldene Apfel …",
			"~Paris entschied sich für …",
		],
		topic: "Der Trojanische Krieg & das Holzpferd",
		card: ["Timeō Danaōs et dōna ferentēs!", "Ich fürchte die Griechen, selbst wenn sie Geschenke bringen!"],
	},

	/* ---------- 38. l6-irrfahrten-odysseus ---------- */
	{
		id: "l6-irrfahrten-odysseus",
		picture: odysseusScene,
		finalLook: "polyphem kirke sirenen ithaka",
		hook: "Zehn Jahre auf Irrfahrt über das Meer: Tippe alle vier Stationen des Odysseus (*Ulixēs*) an und entdecke, wie Klugheit siegt!",
		found: "Bei Polyphem (*Nēmō*), Kirke, Sirenen (Wachs & Mast) und auf Ithaka (Penelope & Telemachos) siegen Verstand, Geduld und Treue.",
		explore: {
			kind: "finds",
			spots: [
				{
					id: "polyphem",
					x: 208,
					y: 108,
					w: 164,
					r: 72,
					label: "~Kyklop Polyphem",
					ask: "Polyphem:",
					answer: "Sprachlist *Nēmō* („Niemand“ / griech. *Outis*) – die anderen Kyklopen halfen nicht; Flucht unter Schafen!",
				},
				{
					id: "kirke",
					x: 592,
					y: 108,
					w: 164,
					r: 72,
					label: "~Zauberin Kirke",
					ask: "Kirke:",
					answer: "Verwandelte Gefährten in Schweine; mit einem magischen Kraut zwang Odysseus sie zur Rückverwandlung.",
				},
				{
					id: "sirenen",
					x: 208,
					y: 292,
					w: 164,
					r: 72,
					label: "~Die Sirenen",
					ask: "Sirenen:",
					answer: "Wachs (*cēra*) in die Ohren der Ruderer, Odysseus selbst fest an den Schiffsmast gebunden (*ad mālum alligātus est*).",
				},
				{
					id: "ithaka",
					x: 592,
					y: 292,
					w: 164,
					r: 72,
					label: "~Heimkehr nach Ithaka",
					ask: "Ithaka (nach 20 Jahren):",
					answer: "Sieg im Bogenwettkampf und Wiedersehen mit Penelope & Sohn Telemachos – Klugheit, Geduld und Treue!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Die Sprachlist bei Polyphem: Nēmō!",
				look: "polyphem",
				text: "In Homers *Odyssee* irrt Odysseus (lat. *Ulixēs*) nach Troja zehn Jahre übers Meer. Beim einäugigen Riesen Polyphem nennt er sich „Niemand“ (*Nēmō* / griech. *Outis*): Als der geblendete Riese brüllt „Niemand tut mir weh!“, gehen die anderen Kyklopen fort.",
				chips: [
					[c("nom", "Ulixēs", "Odysseus"), c("verb", "Nēmō!", "Sprachlist (Outis)"), c("abl", "~unter Schafen", "Flucht")],
				],
			},
			{
				kind: "text",
				title: "Kirke und die Sirenen: Selbstkontrolle",
				look: "kirke sirenen",
				text: "Bei der Zauberin Kirke rettet ein Gegenkraut die in Schweine verwandelten Gefährten. Vor den Sirenen verklebt Odysseus den Ruderern die Ohren mit Wachs (*cēra*) und lässt sich selbst an den Schiffsmast binden (*ipse ad mālum alligātus est*).",
				chips: [
					[c("abl", "cērā clausit", "Ohren mit Wachs"), c("verb", "ad mālum alligātus est", "an den Mast gebunden")],
				],
			},
			{
				kind: "text",
				title: "Heimkehr nach Ithaka: Penelope und Telemachos",
				look: "ithaka",
				text: "Im zwanzigsten Jahr kehrt Odysseus nach Ithaka zurück, besiegt als Bettler die Freier im Bogenwettkampf und vereint sich wieder mit seiner Frau Penelope und Sohn Telemachos. Beide verkörpern Klugheit, Voraussicht, Geduld und gegenseitige Treue.",
				chips: [
					[c("nom", "~Ithaka", "Heimat"), c("gen", "~Penelope & Telemachos", "Geduld & Treue")],
				],
			},
		],
		rounds: [
			spot(
				"Die vier Abenteuer auf See treffen",
				"Tippe genau die Station der Irrfahrten an, die zur Beschreibung passt.",
				"0",
				[
					["polyphem", 208, 108, "~Polyphem", 72, 164],
					["kirke", 592, 108, "~Kirke", 72, 164],
					["sirenen", 208, 292, "~Sirenen", 72, 164],
					["ithaka", 592, 292, "~Ithaka", 72, 164],
				],
				[
					["Nēmō mē vulnerāvit!", "polyphem", "Oben links wartet der Kyklop Polyphem."],
					["~Gefährten in Schweine verwandelt", "kirke", "Oben rechts liegt die Insel der Zauberin Kirke."],
					["Aurēs cērā clausit!", "sirenen", "Unten links locken die Sirenen."],
					["~Bogenprobe nach 20 Jahren", "ithaka", "Unten rechts liegt die Heimatinsel Ithaka."],
				],
				"Alle vier Abenteuer sicher verortet!",
			),
			place(
				"rows",
				"Gefahr und kluge Lösung verbinden",
				"Ordne jeder Gefahr genau die Lösung zu, mit der Odysseus überlebt.",
				[
					["poly", "Deckname „Niemand“ (*Nēmō*) & Flucht unter Schafen", "verb"],
					["kirk", "Schutzkraut zwingt zur Rückverwandlung", "dat"],
					["sire", "Wachs in die Ohren & Fesselung am Mast", "abl"],
					["itha", "Verkleidung als Bettler & Sieg im Bogenwettkampf", "nom"],
				],
				[
					["~Kyklop Polyphem", "poly", "Bei Polyphem half die *Nēmō*-Sprachlist."],
					["~Zauberin Kirke", "kirk", "Kirke hatte Gefährten in Schweine verwandelt."],
					["~Gesang der Sirenen", "sire", "Gegen den Gesang halfen *cēra* und der Schiffsmast."],
					["~Freier auf Ithaka", "itha", "Auf Ithaka warteten Penelope und die Freier."],
				],
				"Bei jedem Abenteuer siegte Verstand über blinde Gewalt!",
			),
			talk(
				"An Deck mit Odysseus",
				"Marcus fragt Odysseus nach seinen Tricks. Wähle dreimal genau passend.",
				"odysseus",
				"marcus",
				[
					[
						"~Warum eilten die anderen Kyklopen Polyphem nicht zu Hilfe?",
						[
							["~Weil er brüllte „Niemand (Nēmō) tut mir weh!“", "Genau – ein Wortspiel rettete uns das Leben!", true],
							["~Weil alle Kyklopen Wachs in den Ohren hatten.", "Wachs benutzte ich erst später bei den Sirenen!"],
						],
					],
					[
						"~Warum ließ ich mich vor den Sirenen an den Mast binden, statt selbst Wachs zu nehmen?",
						[
							["~Um den Gesang zu hören, ohne ins Meer springen zu können.", "Richtig: Neugier verbunden mit kluger Selbstkontrolle!", true],
							["~Weil ich das Schiff allein durch den Sturm steuern musste.", "Gesteuert und gerudert haben meine tauben Gefährten."],
						],
					],
					[
						"~Wer wartete zwanzig Jahre lang treu auf Ithaka auf mich?",
						[
							["~Deine Frau Penelope und dein Sohn Telemachos.", "Treffer: Geduld und gegenseitige Treue!", true],
							["~Ariadne und König Minos.", "Ariadne und Minos lebten auf Kreta, nicht auf Ithaka."],
						],
					],
				],
				"~Kluger Kopf schlägt rohe Gewalt – merk dir das!",
				"Alle drei Fragen souverän gelöst!",
				{ look: "polyphem kirke sirenen ithaka" },
			),
		],
		tips: [
			"Wie schützte Odysseus die Ohren seiner Ruderer – und wie sicherte er sich selbst?",
			"Lateinisch *Nēmō* (deutsch „Niemand“, griech. *Outis*).",
			"Die griechische Insel beginnt mit *I-* und endet auf *-a*.",
		],
		slips: [
			"In Schweine verwandelte Kirke die Gefährten, und der Faden gehörte zu Ariadne.",
			"Mit Wachsflügeln flogen Daedalus und Ikarus, nicht Odysseus.",
		],
		extra: reqChoice(
			"p3",
			"Welche Eigenschaften kennzeichnen Odysseus und seine Frau Penelope auf Ithaka nach 20 Jahren?",
			"~Klugheit, Voraussicht, Geduld und Treue",
			[
				["~Hybris, Ungeduld und blinde Selbstüberschätzung", "Das kennzeichnet Ikarus, nicht Odysseus und Penelope!"],
				["~Verzicht auf jede List zugunsten eines sofortigen Zweikampfs", "Odysseus handelt stets mit List, Voraussicht und Geduld."],
			],
			"Genau: Klugheit, Voraussicht, Geduld und gegenseitige Treue prägen Odysseus und Penelope (mit Sohn Telemachos).",
			"Denke an das zwanzigjährige Warten und die überlegte Rückkehr.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Mit welcher Sprachlist entkam Odysseus dem einäugigen Kyklopen Polyphem?",
				"~Er nannte sich „Niemand“ (Nēmō / Outis).",
				[
					["~Er behauptete, er sei der Meeresgott Neptūnus persönlich.", "Gerade Neptūnus verfolgte Odysseus – die List war der Name „Niemand“ (*Nēmō*)."],
					["~Er rief „Hannibal ante portās!“ und floh im hölzernen Pferd.", "Das hölzerne Pferd diente vor Troja, nicht in Polyphems Höhle."],
				],
				"Richtig: Als Polyphem schrie „Niemand tut mir weh!“, halfen die übrigen Kyklopen nicht.",
			),
			bonusType(
				"b2",
				"Wie heißt der Sohn von Odysseus und Penelope, der mit seiner Mutter auf Ithaka wartete?",
				["telemachos", "telemachus", "tēlemachos"],
				"Genau: Sohn Telemachos wartete zusammen mit Penelope zwanzig Jahre auf Odysseus.",
				"Der griechische Name beginnt mit *Tele-*.",
			),
		],
		again: "Odysseus-Text noch einmal öffnen",
		jobs: [
			"Übersetze die drei Zeilen über *Ulixēs* und erkläre *alligātus est* und *ipse*",
			"Vergleiche Odysseus bei Polyphem und bei den Sirenen im Blick auf Klugheit & Selbstkontrolle",
		],
		starts: [
			"~Ulixēs irrte nach dem Trojanischen Krieg …",
			"~alligātus est ist …",
		],
		topic: "Irrfahrten und Heimkehr des Odysseus",
		card: ["Nēmō mē vulnerāvit!", "Niemand hat mich verletzt! (Odysseus bei Polyphem)"],
	},

	/* ---------- 39. l6-ovid-bild-text-vergleich [RECITE] ---------- */
	{
		id: "l6-ovid-bild-text-vergleich",
		picture: ovidScene,
		finalLook: "3",
		hook: "Ein Mythos im Buch und derselbe Mythos an der Museumswand: Klick alle drei Blickwinkel durch!",
		found: "Ovid (*Metamorphōsēs*) entfaltet Gefühle, Reden und Zeitverlauf; Bilder verdichten alles auf einen Augenblick mit festen Attributen.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Ovids Text (Ablauf)",
					say: "In den *Metamorphōsēs* (200+ Verwandlungssagen) schildert Ovid innere Gefühle, direkte Reden und ein zeitliches Nacheinander.",
				},
				{
					text: "~Antikes Bild (Attribute)",
					say: "Fresko, Vase oder Relief wählen einen einzigen fruchtbaren Augenblick und kennzeichnen Figuren durch feste Attribute (Stier, Leier, Flügel, Faden).",
				},
				{
					text: "~Bild-Text-Vergleich",
					say: "Prüfe immer 3 Fragen: 1. Welche Attribute? 2. Welcher Moment? 3. Wo deckt sich das Bild mit Ovid, wo setzt der Künstler eigene Akzente?",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Ovid und seine Metamorphosen",
				look: "1",
				text: "Der römische Dichter *Pūblius Ovidius Nāsō* – kurz Ovid (43 v. Chr.–ca. 17 n. Chr.) – sammelte in seinem großen Versepos *Metamorphōsēs* („Verwandlungen“) über zweihundert griechisch-römische Mythen von Europa bis Orpheus.",
				chips: [
					[c("nom", "Ovidius", "43 v. Chr.–ca. 17 n. Chr."), c("acc", "Metamorphōsēs", "200+ Verwandlungssagen")],
				],
			},
			{
				kind: "text",
				title: "Figuren im Museum an Attributen erkennen",
				look: "2",
				text: "Auf antiken Vasen, Fresken und Mosaiken stehen meist keine Namensschilder. Du erkennst Figuren zuerst an festen *Attributen* (typischen Gegenständen): weißer Stier → Europa, Flügel → Ikarus, Leier (*lyra*) → Orpheus, Fadenknäuel → Ariadne/Theseus.",
				chips: [
					[c("verb", "~Stier", "Europa"), c("nom", "~Flügel", "Ikarus"), c("dat", "~Leier", "Orpheus"), c("gen", "~Faden", "Ariadne")],
				],
			},
			{
				kind: "text",
				title: "Stärke des Textes vs. Stärke des Bildes",
				look: "3",
				text: "Beim Bild-Text-Vergleich erkennst du zwei verschiedene Stärken: Ein erzählender Text entfaltet innere Gefühle, direkte Reden und ein zeitliches Nacheinander (Vorher → Höhepunkt → Folge), während ein Bild einen einzigen spannungsvollen Augenblick auf einen Blick zeigt.",
				chips: [
					[c("nom", "~Text", "Gefühle, Reden, Ablauf"), c("verb", "~Bild", "1 Augenblick + Attribute")],
				],
			},
			{
				kind: "recite",
				title: "Laut lesen",
				text: "Hör den Text an oder lies ihn laut vor.",
			},
		],
		rounds: [
			place(
				"rows",
				"Attribute ohne Namensschild erkennen",
				"Ordne jedes typische Bildzeichen seiner mythologischen Figur zu.",
				[
					["eur", "Europa", "nom"],
					["ika", "Ikarus", "acc"],
					["orp", "Orpheus", "dat"],
					["the", "Theseus & Ariadne", "gen"],
				],
				[
					["~weißer Stier im Meer", "eur", "Der Stier (*taurus albus*) kennzeichnet Europa."],
					["~Flügel aus Federn und Wachs", "ika", "Die Schwingen weisen auf Daedalus und Ikarus."],
					["~Leier (lyra) vor Schatten", "orp", "Die Leier ist das feste Attribut des Sängers Orpheus."],
					["~Wollknäuel vor einem Labyrinth", "the", "Das Fadenknäuel zeigt Ariadne und Theseus."],
				],
				"Jedes Attribut sofort ohne Namensschild gedeutet!",
			),
			place(
				"boxes",
				"Text oder Kunstwerk?",
				"Ordne die sechs Merkmale beim Bild-Text-Vergleich zu.",
				[
					["text", "Erzähltext (Ovid)", "nom"],
					["bild", "Kunstwerk (Fresko)", "verb"],
				],
				[
					["~Zeitliches Nacheinander (Vorher → Höhepunkt → Folge)", "text", "Ein Text erzählt Handlung Schritt für Schritt."],
					["~Direkte Reden (z. B. „Inter utrumque volā!“)", "text", "Wörtliche Rede kann der Text voll aussprechen."],
					["~Innere Gedanken und Gefühle der Figuren", "text", "Gedanken und Ängste lassen sich im Text direkt schildern."],
					["~Ein einziger fruchtbarer Augenblick auf einen Blick", "bild", "Das Bild friert den entscheidenden Wendepunkt ein."],
					["~Erkennbare Attribute (Stier, Leier, Flügel)", "bild", "Feste Bildzeichen ersetzen im Gemälde lange Beschreibungen."],
					["~Farben, Blickrichtungen und Raumwirkung gleichzeitig", "bild", "Ein Fresko zeigt Szene und Figuren simultan."],
				],
				"Du beherrschst den Bild-Text-Vergleich wie ein Profi!",
				{ look: "3" },
			),
			talk(
				"Werkstattgespräch mit Ovid",
				"Lucia vergleicht Ovids *Metamorphosen* mit einem Fresko in Pompeji. Wähle dreimal treffend.",
				"ovid",
				"lucia",
				[
					[
						"~Wie heißt mein großes Werk mit über zweihundert Verwandlungssagen?",
						[
							["~Die Metamorphosen (Metamorphōsēs).", "Genau – „Verwandlungen“ auf Deutsch!", true],
							["~Die Vesuvbriefe an Tacitus.", "Die Vesuvbriefe schrieb Plinius der Jüngere."],
						],
					],
					[
						"~Woran erkennst du auf einer antiken Vase ohne Inschrift sofort Orpheus oder Europa?",
						[
							["~An ihren festen Attributen wie Leier oder weißem Stier.", "Richtig: Attribute sind die Bildsprache der Antike!", true],
							["~An der Jahreszahl in römischen Ziffern unten rechts.", "Antike Vasen tragen keine römischen Jahreszahlen."],
						],
					],
					[
						"~Und was kann mein Gedicht, was ein einzelnes Wandbild nicht genauso zeigen kann?",
						[
							["~Innere Gefühle, direkte Reden und den ganzen zeitlichen Ablauf.", "Optimē! Genau das macht den Vergleich so spannend.", true],
							["~Es zeigt ausschließlich einen einzigen starren Augenblick ohne Verlauf.", "Einen einzelnen Augenblick zeigt gerade das Bild!"],
						],
					],
				],
				"~Lies genau und schau genau – beides gehört zusammen!",
				"Alle drei Fragen souverän gelöst!",
				{ look: "3" },
			),
		],
		tips: [
			"Bild = 1 Moment & Attribute; Text = Ablauf.",
			"Der Titel bedeutet auf Deutsch „Verwandlungen“.",
			"Welches Musikinstrument hält Orpheus immer in der Hand?",
		],
		slips: [
			"Auf griechischen Vasen und pompejanischen Fresken wimmelt es von menschlichen und göttlichen Figuren.",
			"Gerade der Vergleich von Text und Bild ist fester Bestandteil des Lateinunterrichts.",
		],
		extra: reqChoice(
			"p3",
			"Woran erkennt man mythologische Figuren auf antiken Vasen, Fresken oder Mosaiken zuerst?",
			"~An festen Attributen (Stier, Leier, Flügel, Faden)",
			[
				["~Immer an langen lateinischen Übersetzungen unter jedem Bild", "Antike Bilder verlassen sich vor allem auf visuelle Zeichen, nicht auf lange Texte."],
				["~Daran, dass alle Götter immer eine purpurne Senatorentoga tragen", "Mythenfiguren tragen charakteristische Attribute, keine Senatorentoga."],
			],
			"Genau: Feste Attribute wie Stier, Leier, Flügel oder Fadenknäuel machen jede Figur sofort erkennbar.",
			"Denke an das Fachwort für typische Erkennungsgegenstände im Bild.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Worin liegt beim Bild-Text-Vergleich typischerweise die Stärke des erzählenden Textes?",
				"~Gefühle, direkte Reden und zeitliches Nacheinander",
				[
					["~Er verzichtet auf jede zeitliche Abfolge und zeigt nur Farben und Formen.", "Farben und ein einzelner Moment sind gerade die Stärken des Bildes!"],
					["~Er ersetzt jede historische Quelle wie Plinius’ Vesuvbriefe.", "Ovid schreibt mythische Dichtung, keine historischen Augenzeugenbriefe."],
				],
				"Richtig: Der Text entfaltet innere Gefühle, direkte Reden und zeitliches Nacheinander; das Bild zeigt einen Augenblick.",
			),
			bonusType(
				"b2",
				"Wie heißt der römische Dichter, der in den *Metamorphōsēs* über zweihundert Mythen erzählt hat?",
				["ovid", "ovidius", "pūblius ovidius nāsō", "publius ovidius naso"],
				"Genau: *Pūblius Ovidius Nāsō* (Ovid, 43 v. Chr.–ca. 17 n. Chr.).",
				"Sein kurzer deutscher Name hat nur vier Buchstaben und beginnt mit *O-*.",
			),
		],
		again: "Leitfaden Bild-Text-Vergleich öffnen",
		jobs: [
			"Entwirf ein gedankliches Wandbild zu Orpheus & Eurydike (Moment, Attribute, Plus des Textes)",
			"Vergleiche Plinius d. J. und Ovid als zwei verschiedene Literaturquellen in Klasse 6",
		],
		starts: [
			"~Als Augenblick würde ich …",
			"~Ohne Namensschild erkennt man die Figuren an …",
		],
		topic: "Ovid (*Metamorphosen*) & Bild-Text-Vergleich",
		card: ["Ovidius in Metamorphōsibus cecinit.", "Ovid sang in den Metamorphosen."],
	},
];
