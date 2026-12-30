// LB 2.3 — Stoffkreislauf, Boden (Waldnetz, Fotosynthese, Bodenleben, Bodenschutz).
import {
	foodwebScene,
	photosynthesisScene,
	soilLifeScene,
	soilScene,
} from "../scenes/s4-soil";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusType,
	c,
	choice,
	mixer,
	place,
	spot,
	talk,
	tap,
	type,
} from "./make";

export const SOIL_LESSONS: StudioLesson[] = [
	{
		id: "c6-waldnetz",
		picture: foodwebScene,
		finalLook: "3",
		hook: "Verfolge im Wald den Weg der Stoffe vom Blatt über Raupe, Meise und Sperber bis zu den Zersetzern!",
		found:
			"*Erzeuger*, *Verbraucher* und *Zersetzer* bilden einen *Stoffkreislauf* – aber *Energie* kreist nicht wie Stoffe zurück!",
		explore: {
			kind: "beats",
			calls: [
				"Verbraucher ergänzen",
				"Zersetzer zeigen",
				"Energie prüfen",
			],
			captions: [
				"Grüne Pflanzen (z. B. Blätter) sind Erzeuger am Start.",
				"Der Pfeil zeigt vom Futter zum Fresser: Blatt → Raupe → Meise → Sperber.",
				"Zersetzer bauen tote Reste ab und machen Mineralstoffe im Boden wieder verfügbar.",
				"Stoffe schließen den Kreis – aber verbrauchte Energie fließt nicht ins Blatt zurück; es braucht immer neues Sonnenlicht!",
			],
		},
		pieces: [
			{
				title: "Drei Rollen im Wald-Ökosystem",
				text: "Im Wald wirken *Erzeuger* (grüne Pflanzen), *Verbraucher* (Tiere wie Raupe, Blattlaus, Meise, Sperber) und *Zersetzer* (Bodentiere, Pilze, Bakterien) zusammen. Der Pfeil *→* zeigt immer *vom Futter zum Fresser* („wird gefressen von“).",
				look: "1",
				chips: [
					[
						c("safe", "Erzeuger", "Pflanzen"),
						c("matter", "Verbraucher", "Tiere"),
						c("tool", "Zersetzer", "Bodenleben"),
					],
				],
			},
			{
				title: "Wie Zersetzer den Stoffkreislauf schließen",
				text: "*Zersetzer* bauen abgestorbene Blätter und Tierreste ab. Dabei gelangen *Mineralstoffe* zurück in den Boden und werden wieder von Pflanzen aufgenommen – so schließt sich der *Stoffkreislauf*.",
				look: "2",
				chips: [
					[c("safe", "Reste → Zersetzer → Mineralstoffe → Pflanzen", "Stoffkreislauf")],
				],
			},
			{
				title: "Stoffe kreisen – Energie nicht!",
				text: "Wichtiger Unterschied: *Stoffe* bleiben im Kreislauf erhalten, aber *Energie kreist nicht* vollständig zu den Pflanzen zurück! Darum braucht der Wald ständig neue Lichtenergie von der Sonne.",
				look: "3",
				chips: [
					[
						c("safe", "Stoffe", "kreisen über Zersetzer"),
						c("heat", "Energie", "kein geschlossener Kreis!"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Erzeuger, Verbraucher oder Zersetzer?",
				"Ordne jedes Lebewesen im Wald seiner Rolle zu.",
				[
					["erz", "Erzeuger", "safe"],
					["ver", "Verbraucher", "matter"],
					["zer", "Zersetzer", "tool"],
				],
				[
					["Buchenblatt mit grünem Blattgrün", "erz", "Grüne Pflanzen erzeugen energiereiche Stoffe."],
					["Raupe, die an jungen Blättern frisst", "ver", "Tiere fressen andere Lebewesen – sie sind Verbraucher."],
					["Meise und Sperber im Waldnahrungsnetz", "ver", "Auch fleischfressende Tiere sind Verbraucher."],
					["Pilze und Bakterien, die Falllaub zu Mineralstoffen abbauen", "zer", "Zersetzer schließen den Stoffkreislauf."],
				],
				"Alle drei Wald-Rollen sicher eingeordnet!",
			),
			mixer(
				"Stoffkreislauf prüfen",
				"Wähle je Zeile die richtige Aussage.",
				["0", "1", "2", "3"],
				[
					[
						"Ein Pfeil (Blatt → Raupe) bedeutet: ",
						[
							["„wird gefressen von“ (Futter → Fresser).", "", true],
							["„frisst das Lebewesen rechts“.", "Andersherum! Der Pfeil zeigt vom Futter zum Fresser."],
							["„zeigt die Flugrichtung an“.", "Es geht um den Weg der Nahrung, nicht um Flugwege."],
						],
					],
					[
						"Zersetzer machen für Pflanzen frei: ",
						[
							["Mineralstoffe im Boden.", "", true],
							["fertigen Traubenzucker.", "Traubenzucker stellen grüne Pflanzen selbst her."],
							["verbrauchte Sonnenenergie.", "Energie kreist nicht zurück; es braucht neues Sonnenlicht."],
						],
					],
					[
						"Ein Nahrungsnetz zeigt besser als eine Kette: ",
						[
							["Tiere fressen oft mehrere Arten.", "", true],
							["Pfeile sind dort egal.", "Auch im Nahrungsnetz gilt die feste Pfeilrichtung."],
							["Energie läuft im Kreis.", "Energie bildet keinen geschlossenen Kreislauf."],
						],
					],
				],
				"Perfekt erklärt!",
			),
			talk(
				"Plakatfehler im Wald-Kreislauf",
				"Ben hat auf sein Plakat gezeichnet: „Blatt → Raupe → Meise → Energie zurück ins Blatt“.",
				"ben",
				"nele",
				[
					[
						"Schau, mein Kreis ist zu: Am Ende geht die Energie einfach wieder zurück ins Blatt!",
						[
							["Stopp! Mineralstoffe kehren über Zersetzer zurück – Energie kreist aber nicht zurück!", "", true],
							["Klasse, Energie und Stoffe drehen sich beide ewig im selben Kreis.", "Stoffe kreisen; neue Energie kommt immer wieder von der Sonne."],
							["Dann streichen wir lieber die Zersetzer ganz aus dem Plakat.", "Gerade die Zersetzer schließen den Stoffkreislauf über Mineralstoffe."],
						],
					],
					[
						"Wie verbessere ich mein Plakat richtig?",
						[
							["Zersetzer ergänzen, Mineralstoffe zur Pflanze führen und Sonne als Energiequelle zeichnen.", "", true],
							["Alle Pfeile umdrehen, damit der Sperber am Anfang steht.", "Pfeile zeigen immer vom Futter zum Fresser."],
							["Nur das Wort „Traubenzucker“ an die Zersetzer schreiben.", "Zersetzer liefern Mineralstoffe, keinen fertigen Traubenzucker."],
						],
					],
				],
				"Stark! Stoffkreislauf und Energiefluss sauber getrennt.",
				"Super verbessert!",
			),
		],
		tip: "Unterscheide: Was geben Zersetzer in den Boden zurück – Mineralstoffe, Traubenzucker oder verbrauchte Energie?",
		slips: [
			"Traubenzucker bauen grüne Pflanzen selbst auf; Zersetzer liefern Mineralstoffe aus abgebauten Resten.",
			"Stoffe kreisen über Zersetzer – aber verbrauchte Energie kehrt nicht im Kreis zu den Pflanzen zurück!",
		],
		practice: [
			choice(
				"p1",
				"In welche Richtung zeigt ein Nahrungspfeil im Wald-Nahrungsnetz?",
				"Vom Futter zum Fresser („wird gefressen von“).",
				[
					["Vom größten Raubtier rückwärts bis zum einzelnen grünen Blatt.", "Der Pfeil startet beim Futter und zeigt zum Fresser."],
					["Immer nach Süden zum Waldboden hin.", "Die Pfeilrichtung beschreibt die Nahrungsbeziehung, keine Himmelsrichtung."],
				],
				"Ein Nahrungspfeil zeigt immer *vom Futter zum Fresser* und bedeutet „*wird gefressen von*“.",
				"Lies „Blatt → Raupe“ laut vor!",
			),
			choice(
				"p2",
				"Welche drei großen Gruppen wirken im Stoffkreislauf des Waldes zusammen?",
				"Erzeuger, Verbraucher und Zersetzer.",
				[
					["Nur Bäume und Wind.", "Tiere (Verbraucher) und Bodenlebewesen (Zersetzer) gehören zwingend dazu."],
					["Fische, Wasserkraftwerke und Regenwolken.", "Das sind keine drei ökologischen Gruppen des Wald-Stoffkreislaufs."],
				],
				"*Erzeuger* (Pflanzen), *Verbraucher* (Tiere) und *Zersetzer* bilden den Stoffkreislauf.",
				"Überlege: Welche drei großen Gruppen arbeiten im Wald zusammen (bauen auf, fressen, bauen ab)?",
			),
			tap(
				"p3",
				"Tippe beide Aussagen an, die für den Stoffkreislauf im Wald stimmen.",
				[
					"Zersetzer bauen tote Reste zu Mineralstoffen ab",
					"Pflanzen nehmen Mineralstoffe aus dem Boden wieder auf",
					"Energie kreist verlustfrei wie Stoffe zurück ins Blatt",
					"Zersetzer beliefern Bäume direkt mit fertigem Traubenzucker",
				],
				[0, 1],
				"*Zersetzer* bauen Reste ab; *Mineralstoffe* gelangen in den Boden und werden wieder von Pflanzen aufgenommen.",
				"Welche zwei Sätze beschreiben den echten Weg der Stoffe?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Stell dir vor, alle Zersetzer in einem Waldstück würden plötzlich fehlen. Was wäre die langfristige Folge?",
				"Falllaub häuft sich an und Mineralstoffe fehlen den Pflanzen im Boden.",
				[
					["Die Bäume würden doppelt so schnell wachsen, weil weniger Tiere fressen.", "Ohne Abbau von Resten werden kaum Mineralstoffe wieder frei."],
					["Der Wald bräuchte gar kein Sonnenlicht mehr.", "Pflanzen brauchen immer Licht – und zudem Mineralstoffe über den Boden."],
				],
				"Ohne *Zersetzer* stockt der *Stoffkreislauf*: Reste werden nicht abgebaut und Mineralstoffe fehlen im Boden.",
			),
			bonusChoice(
				"b2",
				"Warum braucht ein Wald jeden Tag neues Sonnenlicht, obwohl der Stoffkreislauf durch Zersetzer geschlossen ist?",
				"Weil Energie nicht im Kreis zurückfließt.",
				[
					["Weil die Zersetzer täglich alle Mineralstoffe vernichten.", "Zersetzer vernichten keine Stoffe, sondern machen Mineralstoffe verfügbar."],
					["Weil Raupen und Meisen ausschließlich reines Licht fressen statt Pflanzen oder Insekten.", "Tiere nehmen Nahrung auf; grüne Pflanzen brauchen ständig neue Lichtenergie."],
				],
				"Stoffe bleiben im Kreislauf, aber *Energie kreist nicht* – grüne Pflanzen brauchen fortlaufend neue Lichtenergie.",
			),
		],
		jobs: [
			"Beschreibe die Nahrungskette Blatt → Raupe → Meise und ergänze den Rückweg der Stoffe über Zersetzer.",
			"Extra: Ein Plakat zeigt „Blatt → Raupe → Meise → Energie zurück ins Blatt“. Verbessere die Darstellung und erkläre, warum ein Netz besser als nur eine Kette sein kann.",
		],
		starts: [
			"In der Nahrungskette Blatt → Raupe → Meise bedeutet der Pfeil …",
			"Der Stoffkreislauf schließt sich über Zersetzer, indem …",
		],
		topic: "Wald-Nahrungsnetz, Stoffkreislauf und Energiefluss",
		note: "Erzeuger, Verbraucher, Zersetzer · Stoffe kreisen, Energie nicht.",
	},
	{
		id: "c6-fotosynthese",
		picture: photosynthesisScene,
		finalLook: "3",
		hook: "Schritt für Schritt zum grünen Blatt: Entdecke, was Pflanzen für die Fotosynthese brauchen und herstellen!",
		found:
			"*Wasser + Kohlenstoffdioxid → Traubenzucker + Sauerstoff* – mit *Blattgrün* und *Lichtenergie* (Licht ist kein Stoff)!",
		explore: {
			kind: "beats",
			calls: [
				"Ausgangsstoffe holen",
				"Lichtenergie zeigen",
				"Produkte bilden",
			],
			captions: [
				"Im grünen Blatt liegt der Farbstoff Blattgrün.",
				"Ausgangsstoffe: Wasser über die Wurzeln und Kohlenstoffdioxid aus der Luft!",
				"Sonnenlicht liefert Energie für die Stoffbildung – Licht ist KEIN Stoff!",
				"Produkte: energiereicher Traubenzucker und Sauerstoff (vereinfachte Wortgleichung)!",
			],
		},
		pieces: [
			{
				title: "Die vereinfachte Wortgleichung",
				text: "Grüne Pflanzen sind *Produzenten*: Mit *Blattgrün* und *Lichtenergie* bilden sie aus den Ausgangsstoffen *Wasser* (über Wurzeln) und *Kohlenstoffdioxid* (aus der Luft) die Produkte *Traubenzucker* und *Sauerstoff*.",
				look: "3",
				chips: [
					[
						c("cold", "Wasser + Kohlenstoffdioxid", "Ausgangsstoffe"),
						c("safe", "→ Traubenzucker + Sauerstoff", "Produkte"),
					],
				],
			},
			{
				title: "Licht ist Energie, kein Stoff!",
				text: "Ganz wichtig: *Licht* steht nicht als Stoff auf der linken Seite – es liefert die *Energiezufuhr* für die Stoffbildung. Auch das *Blattgrün* hilft beim Einfangen der Lichtenergie und wird dabei nicht wie ein Ausgangsstoff verbraucht.",
				look: "2",
				chips: [
					[
						c("light", "Licht = Energiezufuhr", "kein Ausgangsstoff!"),
						c("safe", "Blattgrün", "fängt Licht ein"),
					],
				],
			},
			{
				title: "Warum Bäume nicht „Erde fressen“",
				text: "Aus dem Boden nehmen Pflanzen Wasser und Mineralstoffe auf – aber ihre energiereichen Baustoffe (wie *Traubenzucker*) stellen sie selbst bei der *Fotosynthese* her. Darum heißen grüne Pflanzen *Produzenten* (Erzeuger).",
				look: "1",
				chips: [
					[c("safe", "Grüne Pflanzen = Produzenten", "bauen eigene Stoffe auf")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Ausgangsstoff, Produkt oder Energiezufuhr?",
				"Ordne jeden Bestandteil der Fotosynthese richtig ein.",
				[
					["aus", "Ausgangsstoff", "cold"],
					["pro", "Produkt", "safe"],
					["ene", "Energiezufuhr", "light"],
				],
				[
					["Wasser (über die Wurzeln aufgenommen)", "aus", "Wasser ist einer der beiden Ausgangsstoffe."],
					["Kohlenstoffdioxid aus der Luft", "aus", "Kohlenstoffdioxid ist der zweite Ausgangsstoff."],
					["Traubenzucker (energiereicher Stoff)", "pro", "Traubenzucker wird neu gebildet – ein Produkt."],
					["Sauerstoff (wird an die Luft abgegeben)", "pro", "Sauerstoff entsteht als zweites Produkt."],
					["Sonnenlicht", "ene", "Licht ist kein Stoff, sondern Energiezufuhr!"],
				],
				"Die ganze Fotosynthese-Gleichung sitzt!",
			),
			mixer(
				"Wortgleichung sicher lesen",
				"Ergänze jeden Satz ohne Verwechslung.",
				["0", "1", "2", "3"],
				[
					[
						"Die beiden Ausgangsstoffe der vereinfachten Fotosynthese sind ",
						[
							["Wasser und Kohlenstoffdioxid.", "", true],
							["Traubenzucker und Sauerstoff.", "Das sind die Produkte rechts vom Pfeil!"],
							["Licht und Erde.", "Licht ist Energie, kein Stoff – und Erde ist kein einzelner Ausgangsstoff."],
						],
					],
					[
						"Sonnenlicht spielt bei der Fotosynthese die Rolle der ",
						[
							["Energiezufuhr für die Stoffbildung.", "", true],
							["verbrauchten Nahrung aus dem Waldboden.", "Licht ist Energie, keine Bodennahrung."],
							["Ausgangsstoffe, die zu Sauerstoff zerfallen.", "Licht ist kein chemischer Stoff."],
						],
					],
					[
						"Grüne Pflanzen heißen Produzenten, weil sie ",
						[
							["mit Lichtenergie aus Wasser und CO₂ energiereiche Stoffe aufbauen.", "", true],
							["alle fertigen Baustoffe einfach aus der Erde aufsaugen.", "Die energiereichen Stoffe bauen Pflanzen selbst bei der Fotosynthese auf."],
							["nachts Sauerstoff in reines Licht verwandeln.", "Bei der Fotosynthese wird Lichtenergie genutzt, nicht aus Sauerstoff erzeugt."],
						],
					],
				],
				"Sauber formuliert!",
			),
			talk(
				"Frisst ein Baum fertige Erde?",
				"Timo glaubt, ein Baum bekomme all seine Baustoffe fertig aus der Erde und Licht sei seine Nahrung.",
				"timo",
				"nele",
				[
					[
						"Ein riesiger Baum holt sich doch all seine Stoffe fertig aus dem Boden – und Licht frisst er als Nahrung!",
						[
							["Nicht ganz: Aus Wasser und CO₂ baut das Blatt mit Lichtenergie selbst Traubenzucker auf!", "", true],
							["Ja, darum wird der Boden unter jedem Baum bald ein riesiges Loch.", "Der größte Teil der Pflanzenmasse stammt aus CO₂ aus der Luft und Wasser."],
							["Nein, Bäume nehmen über Wurzeln überhaupt kein Wasser auf.", "Wasser und Mineralstoffe kommen über die Wurzeln – die Stoffbildung passiert im Blatt."],
						],
					],
					[
						"Und warum genau nennt man grüne Pflanzen dann Produzenten?",
						[
							["Weil sie mithilfe von Lichtenergie selbst energiereiche Stoffe wie Traubenzucker erzeugen.", "", true],
							["Weil sie Erde in reines Sonnenlicht umwandeln.", "Licht ist die Energiequelle, kein Produkt."],
							["Weil sie gar kein Kohlenstoffdioxid brauchen.", "Kohlenstoffdioxid aus der Luft ist ein zentraler Ausgangsstoff."],
						],
					],
				],
				"Wow – ein Großteil eines Baums entsteht aus Luft und Wasser mit Sonnenenergie!",
				"Klasse erklärt!",
			),
		],
		tip: "Ausgangsstoffe stehen LINKS vom Reaktionspfeil – was nimmt die Pflanze auf?",
		slips: [
			"Traubenzucker und Sauerstoff stehen RECHTS vom Pfeil: Sie sind die entstehenden Produkte!",
			"Licht ist Energiezufuhr (kein Stoff), und Blattgrün ist kein verbrauchter Ausgangsstoff.",
		],
		practice: [
			choice(
				"p1",
				"Ist Licht ein chemischer Ausgangsstoff der Fotosynthese?",
				"Nein, Licht liefert Energie für die Stoffbildung.",
				[
					["Ja, Licht wiegt genauso viel wie Wasser.", "Licht ist kein Stoff mit Masse, sondern Energie."],
					["Ja, Licht wird direkt zu festem Holz.", "Ausgangsstoffe sind Wasser und Kohlenstoffdioxid; Licht liefert die Energie."],
				],
				"*Licht* ist kein Stoff, sondern die *Energiezufuhr* für die Fotosynthese.",
				"Überlege: Ist Licht ein wägbarer Stoff oder liefert es die Energie für die Umwandlung?",
			),
			choice(
				"p2",
				"Welche beiden Produkte entstehen bei der vereinfachten Fotosynthese?",
				"Traubenzucker und Sauerstoff.",
				[
					["Wasser und Kohlenstoffdioxid.", "Das sind die Ausgangsstoffe auf der linken Seite."],
					["Mineralstoffe und trockene Bodenkrümel.", "Mineralstoffe stammen aus dem Boden; schau rechts vom Pfeil auf die beiden neu gebildeten Produkte."],
				],
				"Rechts vom Pfeil entstehen *Traubenzucker* und *Sauerstoff*.",
				"Überlege: Welche zwei Stoffe entstehen bei der Fotosynthese als Produkte?",
			),
			tap(
				"p3",
				"Tippe beide Dinge an, die grüne Pflanzen zu Produzenten machen.",
				[
					"Sie bauen aus Wasser und CO₂ energiereiche Stoffe auf",
					"Sie nutzen dazu Lichtenergie und Blattgrün",
					"Sie fressen fertige Insekten wie ein Sperber",
					"Sie zersetzen nur totes Laub ohne Licht",
				],
				[0, 1],
				"Grüne Pflanzen heißen *Produzenten*, weil sie mithilfe von *Lichtenergie* und *Blattgrün* aus Wasser und CO₂ energiereiche Stoffe aufbauen.",
				"Welche zwei Aussagen beschreiben genau die Fotosynthese?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Eine Topfpflanze steht zwei Wochen lang in einer völlig dunklen Kammer, bekommt aber genug Wasser und Luft. Warum kann sie keine Fotosynthese betreiben?",
				"Ohne Licht fehlt die nötige Energiezufuhr für die Stoffbildung.",
				[
					["Weil im Dunkeln plötzlich kein Kohlenstoffdioxid mehr in der Luft existiert.", "CO₂ ist weiterhin in der Luft, aber es fehlt die Lichtenergie."],
					["Weil Wasser im Dunkeln sofort zu festem Eis erstarrt.", "Dunkelheit lässt Wasser bei Zimmertemperatur nicht gefrieren."],
				],
				"Neben Wasser, CO₂ und Blattgrün ist *Lichtenergie* zwingend für die Fotosynthese erforderlich.",
			),
			bonusChoice(
				"b2",
				"Woher stammt der Sauerstoff, den grüne Pflanzen im Sonnenlicht an die Luft abgeben?",
				"Er entsteht als Produkt der Fotosynthese aus den Ausgangsstoffen.",
				[
					["Die Pflanze saugt ihn einfach fertig aus trockenen Steinen auf.", "Sauerstoff entsteht als Produkt der chemischen Stoffbildung im Blatt."],
					["Er entsteht direkt aus dem Sonnenlicht ganz ohne Wasser und Kohlenstoffdioxid.", "Licht ist nur Energie – für Stoffbildung braucht es Wasser und Kohlenstoffdioxid."],
				],
				"Bei der Fotosynthese entstehen aus *Wasser und Kohlenstoffdioxid* mithilfe von Lichtenergie *Traubenzucker und Sauerstoff*.",
			),
		],
		jobs: [
			"Schreibe die vereinfachte Wortgleichung der Fotosynthese auf und erkläre, woher die Ausgangsstoffe kommen und welche Rolle Licht spielt.",
			"Extra: Jemand sagt: „Ein Baum bekommt alle Stoffe für sein Wachstum fertig aus dem Boden; Licht ist seine Nahrung.“ Erkläre genauer, wie die grüne Pflanze Stoffe bildet und warum sie Produzent heißt.",
		],
		starts: [
			"Die vereinfachte Wortgleichung der Fotosynthese lautet: …",
			"Die Ausgangsstoffe stammen aus …; Licht ist dabei …",
		],
		topic: "Fotosynthese: vereinfachte Wortgleichung und Produzenten",
		note: "Wasser + CO₂ → Traubenzucker + O₂ (Licht = Energie).",
	},
	{
		id: "c6-bodenleben",
		picture: soilLifeScene,
		finalLook: "2",
		hook: "Schau durch die Bodenlupe auf drei wichtige Bodentiere – zähle genau ihre Beine!",
		found:
			"*Regenwurm* (0 Beine), *Milbe* (8 Beine) und *Landassel* (14 Beine) zerkleinern Reste – *Pilze & Bakterien* bauen sie weiter ab!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Regenwurm",
					say: "Geringelter Körper, 0 Beine → Ringelwurm! Zerkleinert und mischt Laub und Erde.",
					at: [148, 196, 82, 82],
				},
				{
					text: "Erwachsene Milbe",
					say: "8 Beine → Spinnentier (kein Insekt!). Hilft beim Zerkleinern feiner Reste.",
					at: [404, 196, 82, 82],
				},
				{
					text: "Erwachsene Landassel",
					say: "7 Beinpaare (= 14 Beine) → Krebstier! Pilze und Bakterien bauen danach weiter ab.",
					at: [656, 196, 82, 82],
				},
			],
		},
		pieces: [
			{
				title: "Drei Bodentiere an Körperbau und Beinzahl erkennen",
				text: "Vergleiche Körperbau und Beinzahl: Der *Regenwurm* hat einen geringelten Körper *ohne Beine* (*Ringelwurm*). Eine erwachsene *Milbe* hat *acht Beine* (*Spinnentier*). Eine erwachsene *Landassel* hat *sieben Beinpaare* (14 Beine, *Krebstier*).",
				look: "0",
				chips: [
					[
						c("heat", "Regenwurm: 0 Beine", "Ringelwurm"),
						c("matter", "Milbe: 8 Beine", "Spinnentier"),
						c("cold", "Landassel: 14 Beine", "Krebstier"),
					],
				],
			},
			{
				title: "Teamarbeit bei der Zersetzung",
				text: "*Bodentiere* zerkleinern und durchmischen Laub- und Pflanzenreste. Danach bauen *Pilze* und *Bakterien* diese Reste weiter ab, bis wieder *Mineralstoffe* für Pflanzen frei werden.",
				look: "3",
				chips: [
					[
						c("matter", "Bodentiere", "zerkleinern & mischen"),
						c("safe", "Pilze & Bakterien", "bauen weiter ab"),
					],
				],
			},
			{
				title: "Grenze beim Bestimmen beachten",
				text: "Körperbau und Beinzahl sind hilfreiche Merkmale, ersetzen aber keine vollständige Bestimmungshilfe! Bei einem *beschädigten Tier* fehlen vielleicht Beine – prüfe darum immer mehrere Merkmale vorsichtig.",
				look: "2",
				chips: [
					[c("tool", "mehrere Merkmale prüfen", "Vorsicht bei Schäden!")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welcher Gruppe gehört der Zersetzer an?",
				"Sortiere alle vier Karten richtig ein.",
				[
					["ring", "Ringelwurm", "heat"],
					["spin", "Spinnentier", "matter"],
					["kreb", "Krebstier", "cold"],
					["weit", "Weiterer Zersetzer", "safe"],
				],
				[
					["Regenwurm mit geringeltem Körper und 0 Beinen", "ring", "Geringelt und beinlos → Ringelwurm."],
					["Erwachsene Milbe mit genau 8 Beinen", "spin", "Acht Beine kennzeichnen Spinnentiere."],
					["Erwachsene Landassel mit 7 Beinpaaren (14 Beinen)", "kreb", "Landasseln sind Krebstiere mit 7 Beinpaaren."],
					["Bodenpilze und Bakterien, die Reste chemisch weiter abbauen", "weit", "Pilze und Bakterien sind weitere zentrale Zersetzer."],
				],
				"Alle vier Boden-Gruppen treffsicher sortiert!",
			),
			spot(
				"Unter der Bodenlupe bestimmen",
				"Tippe jeweils das gesuchte Bodentier an.",
				"0",
				[
					["wurm", 148, 196, "Regenwurm links ohne Beine", 84, 84],
					["milbe", 404, 196, "Milbe in der Mitte mit 8 Beinen", 84, 84],
					["assel", 656, 196, "Landassel rechts mit 14 Beinen", 84, 84],
				],
				[
					["Welches Tier gehört zu den Spinnentieren (8 Beine)?", "milbe", "In der Mitte sitzt die Milbe mit 8 Beinen."],
					["Welches Tier ist ein Krebstier mit 7 Beinpaaren?", "assel", "Rechts liegt die Landassel mit 14 Beinen."],
					["Welches Tier ist ein Ringelwurm ohne Beine?", "wurm", "Links kriecht der geringelte Regenwurm."],
				],
				"Alle drei Bodentiere sofort gefunden!",
			),
			talk(
				"Beschädigtes Tier mit sechs Beinen?",
				"Jonas findet im Laub ein beschädigtes Tier mit 6 sichtbaren Beinen und ruft: „Ganz sicher ein Insekt!“",
				"jonas",
				"nele",
				[
					[
						"Ich zähle genau 6 Beine – dann ist das zu hundert Prozent sicher ein Insekt!",
						[
							["Vorsicht! Wenn das Tier beschädigt ist, könnten z. B. einer Milbe 2 Beine fehlen – prüfe weitere Merkmale!", "", true],
							["Klar, 6 sichtbare Beine beweisen immer ohne Zweifel ein Insekt.", "Bei beschädigten Tieren kann die Beinzahl täuschen."],
							["Nein, 6 Beine hat eigentlich immer der Regenwurm.", "Regenwürmer haben gar keine Beine."],
						],
					],
					[
						"Wie gehe ich beim Bestimmen sicherer vor?",
						[
							["Körpergliederung, Fühler und eine richtige Bestimmungshilfe prüfen – und das Tier vorsichtig wieder aussetzen.", "", true],
							["Einfach nach der Farbe raten.", "Farbe allein reicht nicht zum sicheren Bestimmen."],
							["Das Tier gar nicht beobachten, sondern sofort Regenwurm ins Heft schreiben.", "Sauberes Bestimmen prüft mehrere erkennbare Merkmale."],
						],
					],
				],
				"Stimmt – gerade bei Schäden reicht ein Merkmal allein nie aus!",
				"Vorsichtig und klug geprüft!",
			),
		],
		tip: "Zähle genau: Insekten haben 6 Beine, Landasseln 14 – welche Gruppe hat 8 Beine?",
		slips: [
			"Insekten wie Käfer haben 6 Beine – für 8 Beine passt eine andere Tiergruppe!",
			"Erwachsene Landasseln (Krebstiere) besitzen 7 Beinpaare, also 14 Beine – nicht 8!",
		],
		practice: [
			choice(
				"p1",
				"Woran erkennst du einen Regenwurm und zu welcher Gruppe gehört er?",
				"Geringelter Körper ohne Beine – Ringelwürmer.",
				[
					["Acht feine Beine und harter Panzer – Spinnentiere.", "Das passt eher zu Milben; Regenwürmer sind beinlos."],
					["Sieben Beinpaare – Krebstiere.", "Sieben Beinpaare kennzeichnen die Landassel."],
				],
				"Der *Regenwurm* hat einen *geringelten Körper ohne Beine* und gehört zu den *Ringelwürmern*.",
				"Überlege: Welches bekannte Bodentier hat einen weichen, geringelten Körper ganz ohne Beine?",
			),
			choice(
				"p2",
				"Wie arbeiten Bodentiere, Pilze und Bakterien bei der Zersetzung zusammen?",
				"Bodentiere zerkleinern und mischen Reste; Pilze und Bakterien bauen sie weiter ab.",
				[
					["Pilze fressen zuerst die Regenwürmer, und danach trocknen Bakterien das Laub.", "Sie ergänzen sich schrittweise beim Abbau toter Reste."],
					["Bodentiere allein verwandeln Steine sofort in reinen Sauerstoff.", "Zersetzer bauen organische Reste zu Mineralstoffen ab, nicht Steine zu Sauerstoff."],
				],
				"*Bodentiere* zerkleinern und mischen die Streu; *Pilze und Bakterien* bauen die Reste weiter zu Mineralstoffen ab.",
				"Wer übernimmt die grobe Vorarbeit, und wer baut ganz fein weiter ab?",
			),
			type(
				"p3",
				"Wie viele Beine hat eine erwachsene Milbe (als Zahl)?",
				["8", "8 Beine", "acht"],
				"Eine erwachsene Milbe gehört zu den *Spinnentieren* und besitzt *8 Beine*.",
				"Spinnentiere haben zwei Beine mehr als Insekten.",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Eine erwachsene Landassel besitzt 7 Beinpaare. Wie viele einzelne Beine sind das zusammen?",
				["14", "14 Beine", "vierzehn"],
				"7 Beinpaare = 7 · 2 = *14 Beine*. Erwachsene Landasseln gehören zu den *Krebstieren*.",
				"Ein Paar sind immer 2 Beine – rechne 7 mal 2.",
			),
			bonusChoice(
				"b2",
				"Warum baut kleingehacktes Laub durch Regenwürmer und Asseln viel schneller ab als ganze, unzerkleinerte Blätter?",
				"Zerkleinerte Reste bieten Pilzen und Bakterien viel mehr Angriffsfläche.",
				[
					["Weil Pilze und Bakterien nur grüne, lebende Blätter an Bäumen abbauen können.", "Zersetzer bauen abgestorbene Reste ab – zerkleinert viel schneller."],
					["Weil ganze Blätter überhaupt keine Mineralstoffe enthalten.", "Die Stoffe sind schon im Blatt, werden aber zerkleinert viel schneller freigesetzt."],
				],
				"Durch das *Zerkleinern und Mischen* vergrößern Bodentiere die Oberfläche für *Pilze und Bakterien*.",
			),
		],
		jobs: [
			"Vergleiche Regenwurm, erwachsene Milbe und erwachsene Landassel nach Körperbau und Beinzahl und erkläre eine Aufgabe der Bodenlebewesen.",
			"Extra: Eine Gruppe findet in echter Streu ein beschädigtes Tier mit nur sechs sichtbaren Beinen und ordnet es allein deshalb sicher den Insekten zu. Beurteile die Sicherheit und plane die weitere Bestimmung.",
		],
		starts: [
			"Regenwurm, Milbe und Landassel unterscheiden sich in Körperbau und Beinzahl so: …",
			"Bei der Zersetzung arbeiten Bodentiere, Pilze und Bakterien zusammen, indem …",
		],
		topic: "Bodenlebewesen bestimmen und Zersetzung erklären",
		note: "Regenwurm (0), Milbe (8), Assel (14) · Pilze & Bakterien.",
	},
	{
		id: "c6-bodenschutz",
		picture: soilScene,
		finalLook: "1",
		hook: "Entdecke die vier Schichten des Bodens, was offene Poren leisten – und was Asphalt oder Schadstoffe anrichten!",
		found:
			"Boden speichert und filtert Wasser *nur begrenzt* – offene, bepflanzte Böden und weniger Schadstoffe schützen Boden und Gewässer!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "4 Bodenschichten",
					say: "Von oben nach unten: Streu, belebter Oberboden, verwitterter Unterboden und Gestein.",
				},
				{
					text: "Offener Boden",
					say: "Pflanzenwurzeln und offene Poren nehmen Regen auf, speichern Wasser und erhalten Lebensraum!",
				},
				{
					text: "Versiegelter Asphalt",
					say: "Auf Asphalt läuft Regen ungebremst ab – kein Speicher, kaum Bodenleben!",
				},
				{
					text: "Filtergrenze",
					say: "Achtung: Boden filtert zwar Schmutzteilchen, hält aber nicht alle gelösten Schadstoffe und Keime zurück!",
				},
			],
		},
		pieces: [
			{
				title: "Vier Schichten des vereinfachten Bodenprofils",
				text: "Ein vereinfachtes *Bodenprofil* hat von oben nach unten vier Schichten: *Streu* (Laub & Reste), *belebter Oberboden* (Humus & Bodenleben), *verwitterter Unterboden* und ganz unten festes *Gestein*.",
				look: "0",
				chips: [
					[
						c("safe", "1. Streu · 2. Oberboden", "oben, belebt"),
						c("matter", "3. Unterboden · 4. Gestein", "darunter"),
					],
				],
			},
			{
				title: "Lebensraum, Speicher – und begrenzte Filterwirkung",
				text: "Offener Boden ist *Lebensraum*, *Wasserspeicher* und *Filter*. Aber die *Filterwirkung ist begrenzt*: Sie hält nicht alle *gelösten Schadstoffe* und *Krankheitserreger* sicher zurück – gefiltertes Bodenwasser ist nicht automatisch Trinkwasser!",
				look: "3",
				chips: [
					[
						c("cold", "Speicher & Filter", "wichtige Funktion"),
						c("heat", "Filtergrenze!", "gelöste Stoffe & Keime"),
					],
				],
			},
			{
				title: "Wie wir Boden und Gewässer schützen",
				text: "*Versiegelung* (vollständiger Asphalt) und *Verdichtung* zerstören Poren und Speicher. *Pflanzenbedeckung*, *offene bepflanzte Teilflächen* und *weniger Schadstoffeinträge* erhalten Lebensraum, Wasserspeicherung und Grundwasserschutz.",
				look: "2",
				chips: [
					[
						c("safe", "Pflanzen & offene Poren", "schützen Boden"),
						c("heat", "Asphalt & Schadstoffe", "belasten"),
					],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Bodenschichten von oben nach unten",
				"Ordne die vier Schichten des Bodenprofils in der richtigen Reihenfolge.",
				[
					["b1", "1. Ganz oben", "safe"],
					["b2", "2. Darunter", "matter"],
					["b3", "3. Tiefer", "tool"],
					["b4", "4. Ganz unten", "plain"],
				],
				[
					["Streu (Laub und Pflanzenreste)", "b1", "Ganz oben liegt die Streuschicht."],
					["Belebter Oberboden (dunkel, humusreich)", "b2", "Direkt unter der Streu liegt der belebte Oberboden."],
					["Verwitterter Unterboden", "b3", "Darunter folgt der verwitterte Unterboden."],
					["Festes Ausgangsgestein", "b4", "Ganz unten bildet Gestein die Basis."],
				],
				"Das Bodenprofil sitzt von oben bis unten!",
			),
			place(
				"boxes",
				"Bodenfunktion, Schutz oder Belastung?",
				"Sortiere die vier Punkte sauber ein.",
				[
					["fkt", "Bodenfunktion", "cold"],
					["sch", "Schutzmaßnahme", "safe"],
					["bel", "Belastung", "heat"],
				],
				[
					["Offene Poren nehmen Regen auf und speichern Wasser.", "fkt", "Wasserspeicherung ist eine wichtige Bodenfunktion."],
					["Bepflanzte, offene Teilflächen auf dem Schulhof anlegen.", "sch", "Das schützt Lebensraum und Versickerung."],
					["Öl oder Chemikalien auf ungeschützten Boden schütten.", "bel", "Schadstoffe können trotz begrenztem Filter ins Grundwasser gelangen."],
					["Große Flächen vollständig mit dichtem Asphalt versiegeln.", "bel", "Versiegelung verhindert Versickerung und zerstört Lebensraum."],
				],
				"Alle drei Bereiche treffsicher unterschieden!",
			),
			talk(
				"Schulhof komplett asphaltieren?",
				"Der ganze Schulhof soll komplett mit Asphalt zugegossen werden, damit er nach Regen schnell sauber aussieht.",
				"mila",
				"tarek",
				[
					[
						"Wenn der ganze Hof asphaltiert ist, gibt es keinen Matsch mehr – hat das überhaupt Nachteile?",
						[
							["Ja! Regen kann nicht versickern, der Wasserspeicher fehlt und Bodenlebewesen verlieren Lebensraum.", "", true],
							["Nein, Asphalt filtert Regenwasser viel besser als Erde.", "Dichter Asphalt lässt gar kein Wasser versickern."],
							["Nur wenn es schneit – im Sommer ist voller Asphalt am besten für den Boden.", "Auch im Sommer heizt sich Asphalt stark auf und lässt keinen Regen in den Boden."],
						],
					],
					[
						"Welcher Kompromiss ist besser für unseren Schulhof?",
						[
							["Feste Wege da, wo sie nötig sind – kombiniert mit offenen, bepflanzten Teilflächen.", "", true],
							["Alles versiegeln und dafür zwei Plastikpflanzen hinstellen.", "Nur echte offene, bepflanzte Bodenflächen speichern Wasser und bieten Lebensraum."],
							["Schadstoffe auf den Boden schütten, weil der Boden ja alles wegfiltert.", "Die Filterwirkung des Bodens ist begrenzt!"],
						],
					],
				],
				"Guter Vorschlag: sauber begehbar UND trotzdem offener Lebensraum!",
				"Klug abgewogen!",
			),
		],
		tip: "Was kann selbst durch enge Bodenporen hindurchrutschen?",
		slips: [
			"Kein Boden filtert ausnahmslos alle Stoffe – besonders gelöste Schadstoffe und winzige Keime können durchkommen.",
			"Auch völlig klares Wasser kann unsichtbare gelöste Stoffe oder Krankheitserreger enthalten!",
		],
		practice: [
			choice(
				"p1",
				"Wie lautet die richtige Reihenfolge des vereinfachten Bodenprofils von oben nach unten?",
				"Streu, belebter Oberboden, verwitterter Unterboden, Gestein.",
				[
					["Gestein, Streu, belebter Oberboden, verwitterter Unterboden.", "Gestein liegt ganz unten, Streu ganz oben."],
					["Verwitterter Unterboden, Gestein, Streu, belebter Oberboden.", "Laub (Streu) sammelt sich immer oben auf dem belebten Oberboden."],
				],
				"Von oben nach unten folgen *Streu*, *belebter Oberboden*, *verwitterter Unterboden* und *Gestein*.",
				"Wo liegt herabgefallenes Laub – und wo der feste Fels?",
			),
			choice(
				"p2",
				"Warum ist es wichtig, möglichst wenig Schadstoffe auf den Boden gelangen zu lassen?",
				"Die Filterwirkung ist begrenzt und hält nicht alle Schadstoffe sicher zurück.",
				[
					["Weil Boden überhaupt kein Wasser durchlässt und sofort versteinert.", "Offener Boden lässt Wasser durch – genau deshalb können gelöste Schadstoffe mitwandern."],
					["Weil Schadstoffe nur die oberste Laubstreu verfärben und niemals tiefer sinken.", "Gelöste Stoffe können bis ins Grundwasser durchsickern."],
				],
				"Da die *Filterwirkung begrenzt* ist, schützt nur das Vermeiden von *Schadstoffeinträgen* Boden und Grundwasser sicher.",
				"Was passiert mit gelösten Stoffen im Sickerwasser?",
			),
			tap(
				"p3",
				"Tippe beide Vorteile von offenen, bepflanzten Bodenflächen statt komplettem Asphalt an.",
				[
					"Sie erhalten Lebensraum für Bodenlebewesen",
					"Sie ermöglichen Aufnahme und Speicherung von Regenwasser",
					"Sie verwandeln jedes Sickerwasser garantiert in geprüftes Trinkwasser",
					"Sie sorgen dafür, dass Regen sofort ungebremst in den Kanal schießt",
				],
				[0, 1],
				"Offene, bepflanzte Flächen erhalten *Lebensraum* und ermöglichen die *Aufnahme und Speicherung von Wasser*.",
				"Überlege: Was leistet unversiegelter, lockerer Boden bei starkem Regen und für Kleintiere?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Auf einem Schulweg fahren täglich schwere Baustellenfahrzeuge über eine ungeschützte Wiese. Warum schadet das dem Boden als Wasserspeicher?",
				"Verdichtung presst offene Bodenporen zu – weniger Versickerung.",
				[
					["Reifen verwandeln Unterboden in Sand.", "Das Problem ist mechanische Verdichtung der Poren."],
					["Weil dadurch neue Streuschichten entstehen, die zu viel Regen aufsaugen.", "Streu und lockere Poren helfen beim Speichern; Verdichtung zerstört die Poren."],
				],
				"Schwere Fahrzeuge *verdichten* den Boden: Offene Poren gehen verloren, Wasser staut sich oder fließt ab.",
			),
			bonusChoice(
				"b2",
				"In einem Schülerversuch läuft schlammiges Wasser durch eine Sandsäule und kommt unten klar heraus. Was beweist dieser Versuch – und was nicht?",
				"Er zeigt, dass feste Trübstoffe zurückgehalten werden, beweist aber keine Trinkwasserqualität.",
				[
					["Er beweist, dass man jedes klare Bodenwasser direkt ohne Prüfung trinken darf.", "Gelöste Schadstoffe und Krankheitserreger bleiben trotz Klarheit möglich."],
					["Er beweist, dass Boden gar keine Filterwirkung besitzt.", "Grobe Trübstoffe wurden sehr wohl herausgefiltert – die Wirkung ist vorhanden, aber begrenzt."],
				],
				"Der Boden filtert grobe Partikel, entfernt aber *gelöste Stoffe* und *Keime* nicht sicher.",
			),
		],
		jobs: [
			"Nenne die vier Schichten des vereinfachten Bodenprofils, zwei Bodenfunktionen und eine passende Schutzmaßnahme.",
			"Extra: Ein Schulhof soll vollständig asphaltiert werden, damit er nach Regen schnell sauber aussieht. Vergleiche dies mit offenen, bepflanzten Teilflächen und begründe einen Vorschlag.",
		],
		starts: [
			"Die vier Schichten des Bodenprofils heißen von oben nach unten …",
			"Wichtige Bodenfunktionen sind …; wir schützen sie durch …",
		],
		topic: "Bodenschichten, Wasserspeicher, Filtergrenze und Bodenschutz",
		note: "4 Schichten · Speicher & begrenzter Filter · offene Böden schützen.",
	},
];
