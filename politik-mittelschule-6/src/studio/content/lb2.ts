// LB 2: Zeit und Wandel (5 lessons: alltag, stadtspuren, wissen, seefahrt, reformation).
import {
	atlanticVoyage,
	grainToBread,
	knowledgeBridge,
	medievalTown,
	reformationTimeline,
} from "../scenes/history";
import type { StudioLesson } from "../types";
import { c, choice, mark, order, place, talk, tap } from "./make";

export const LB2: StudioLesson[] = [
	/* ---------- 2.1 Vom Korn zum Brot damals und heute ---------- */
	{
		id: "alltag",
		picture: grainToBread,
		explore: {
			kind: "beats",
			calls: [
				"Hof im Mittelalter: Sichel & Abgabe",
				"Stadt im Mittelalter: Zunft & Lehre",
				"Heute: Mähdrescher & Berufsschule",
			],
			captions: [
				"*Um 800*: *Karl der Große* regierte von wechselnden Königshöfen aus – *Grafen* setzten Befehle um, *Königsboten* prüften sie.",
				"*Hof damals*: Die Familie schnitt Korn mit *Sicheln* und musste dem *Grundherrn* einen Teil der Ernte abgeben.",
				"*Stadt damals*: Eine *Bäckerzunft* regelte Ausbildung und Meisterrecht; Lehrlinge lebten oft beim Meister.",
				"*Heute*: Ein *Mähdrescher* erntet das Feld; Auszubildende lernen im Betrieb und in der *Berufsschule* mit Vergütung.",
			],
		},
		finalLook: "3",
		hook: "Verfolge den Weg vom *Korn zum Brot*! Was änderte sich an Technik – und was an Regeln und Rechten?",
		found: "Nicht nur *Werkzeuge* änderten sich: Heute schützen *Ausbildungsvertrag*, *Berufsschule* und *Vergütung* statt Grundherrschaft und Zunftzwang!",
		pieces: [
			{
				title: "Herrschaft um 800 und Grundherrschaft",
				look: "0",
				text: "Um *800* regierte *Karl der Große* von wechselnden Königshöfen aus; *Grafen* handelten vor Ort, *Königsboten* kontrollierten sie. Im Jahr 800 krönte der Papst Karl zum Kaiser. Landbesitz gab Adeligen und Klöstern als *Grundherren* Macht über viele Bauernfamilien.",
				chips: [
					[
						c("fire", "Grafen & Boten", "Verwaltung im großen Reich"),
						c("earth", "Grundherr", "erhielt Abgaben von Höfen"),
					],
				],
			},
			{
				title: "Arbeit auf dem Hof und in der Zunftstadt",
				look: "2",
				text: "Auf dem Hof schnitten Bauernfamilien Roggen mit *Sicheln* und gaben einen Teil des Korns als *Abgabe* ab. In der Stadt legte die *Bäckerzunft* fest, wie Lehrlinge (oft im Haus des Meisters) ausgebildet wurden und wer eine eigene Backstube führen durfte.",
				chips: [
					[
						c("earth", "Land damals", "Sichel · Abgabe · Missernten"),
						c("sun", "Stadt damals", "Zunft · Meisterhaus · Regeln"),
					],
				],
			},
			{
				title: "Landwirtschaft und duale Ausbildung heute",
				look: "3",
				text: "Heute erntet oft ein *Mähdrescher*, und Maschinen kneten den Teig. Pacht wird frei im *Vertrag* vereinbart. Junge Menschen lernen in der *dualen Ausbildung* im Betrieb und in der *Berufsschule* – mit Anspruch auf *Ausbildungsvergütung*.",
				chips: [
					[
						c("land", "Technik", "Mähdrescher & Teigmaschinen"),
						c("law", "Rechte heute", "Berufsschule · Vergütung · Vertrag"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Auf dem Weg zum Brot",
				"Ordne jede Beobachtung dem passenden Umfeld zu.",
				[
					["hof", "Hof damals", "earth"],
					["stadt", "Stadt damals", "sun"],
					["heute", "Heute", "land"],
				],
				[
					["Die Familie schneidet Roggen mit Sicheln.", "hof", "Handarbeit prägte die Ernte."],
					["Ein Teil des Korns geht als Abgabe an den Grundherrn.", "hof", "Abgaben schränkten den eigenen Ertrag ein."],
					["Die Bäckerzunft entscheidet über die Aufnahme als Meister.", "stadt", "Zünfte ordneten das städtische Handwerk."],
					["Der Lehrling wohnt direkt über der Backstube des Meisters.", "stadt", "Haushalt und Werkstatt gehörten oft zusammen."],
					["Der Mähdrescher trennt auf dem Feld Körner von Halmen.", "heute", "Moderne Maschinen ersetzen viel Handarbeit."],
					["Zum Lehrvertrag gehören Berufsschule und Vergütung.", "heute", "Das prägt die heutige duale Ausbildung."],
				],
				"Perfekt verglichen!",
			),
			place(
				"boxes",
				"Nur Technik oder auch Rechte?",
				"Ein Museum behauptet, nur Werkzeuge hätten sich geändert. Sortiere die Beispiele!",
				[
					["tech", "Technik & Werkzeug", "water"],
					["recht", "Regeln & Rechte", "law"],
				],
				[
					["Sichel früher – Mähdrescher heute", "tech", "Hier verändert die Maschine die körperliche Arbeit."],
					["Teig von Hand – Knetmaschine heute", "tech", "Ein deutlicher technischer Unterschied."],
					["Abgabe an den Grundherrn – Pachtvertrag heute", "recht", "Hier geht es um Abhängigkeit und Vertrag."],
					["Zunftzwang – duale Lehre mit Vergütung heute", "recht", "Das zeigt veränderte Rechte in der Ausbildung."],
				],
				"Genau! Ein guter Vergleich prüft Technik UND Lebensbedingungen.",
			),
			mark(
				"text",
				"Aussagen über Mittelalter und Gegenwart prüfen",
				"Tippe die zwei *richtigen* Aussagen an.",
				[
					["Königsboten kontrollierten im Auftrag Karls des Großen die Grafen vor Ort.", "Genau – so hielt Karl die Verwaltung im Blick.", true],
					["Auch moderne Bäckereien beginnen früh, aber Berufsschule und Vergütung schützen Auszubildende.", "Richtig – die Arbeitsbedingungen sind vertraglich geregelt.", true],
					["Im Mittelalter durfte jeder sofort eine eigene Bäckerei ohne Zunft öffnen.", "In vielen Städten entschied gerade die Zunft über den Zugang."],
					["Bauern im Mittelalter mussten bei Missernten nie Hunger fürchten.", "Bei Missernten blieb nach den Abgaben oft sehr wenig zu essen."],
				],
				"Stark geprüft!",
			),
		],
		tip: "Überlege, wen Karl in die verschiedenen Regionen schickte, um die Grafen zu überprüfen.",
		slips: [
			"Zünfte gab es erst später in mittelalterlichen Städten, nicht als Boten Karls.",
			"Königsboten wurden von Karl selbst beauftragt, nicht vom Dorf gewählt.",
		],
		practice: [
			choice(
				"p1",
				"Wer kontrollierte im Auftrag *Karls des Großen* die Grafen in entfernten Gegenden?",
				"Königsboten",
				[
					["gewählte Gemeinderäte", "Gewählte Gemeinderäte gehören zur heutigen Demokratie."],
					["die Zunftmeister der Stadt", "Zünfte entstanden später im städtischen Handwerk."],
				],
				"Grafen setzten Befehle vor Ort um, und Königsboten reisten umher, um sie im Auftrag Karls zu prüfen.",
				"Im Wort steckt schon „König“ und „Bote“.",
			),
			choice(
				"p2",
				"Wie unterscheidet sich eine heutige *duale Ausbildung* von der Lehre in einer mittelalterlichen Zunft?",
				"Auszubildende lernen im Betrieb und in der Berufsschule.",
				[
					["Sie findet heute nur im Betrieb statt.", "Gerade das Zusammenspiel aus Praxis im Betrieb und Berufsschule heißt „dual“."],
					["Früher wählten Lehrlinge ihre Regeln und Vergütung selbst im Vertrag aus.", "Die Meister in der Zunft bestimmten die strengen Regeln der Lehre."],
				],
				"Die duale Ausbildung verbindet Betrieb und Berufsschule auf Grundlage eines Vertrags mit Vergütung.",
				"Wofür steht „dual“ (zweiteilig) in der heutigen Ausbildung?",
			),
			tap(
				"p3",
				"Welche zwei Punkte zeigen, dass sich nicht nur die *Technik*, sondern auch *Abhängigkeiten* verändert haben?",
				[
					"Statt Pflichtabgaben an einen Grundherrn gibt es heute vertragliche Pacht.",
					"Statt Zunftregeln gelten heute Ausbildungsvertrag und Vergütung.",
					"Heute wächst Roggen innerhalb von drei Tagen ohne Regen.",
					"Heute brauchen Bäcker überhaupt kein Getreide mehr für Brot.",
				],
				[0, 1],
				"Verträge, Pacht und Ausbildungsrechte zeigen den tiefen gesellschaftlichen Wandel jenseits der Maschinen.",
				"Suche nach Veränderungen bei Rechten und Verträgen.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Im Jahr 800 ließ sich Karl der Große vom Papst zum Kaiser krönen.\nWarum war das Bündnis mit der Kirche für seine Herrschaft wichtig?",
				"Kirche und Herrscher stützten einander und stärkten sein Ansehen.",
				[
					["Der Papst übernahm die Verwaltung aller Grafen.", "Die Kirche stützte Herrschaft geistlich und durch Schriftkundige, nicht als Grafenverwaltung."],
					["Dadurch brauchte Karl keine Königsboten mehr zur Prüfung entfernter Regionen.", "Grafen und Königsboten blieben weiter für die Verwaltung nötig."],
				],
				"Die Kaiserkrönung verband weltliche Macht und kirchlichen Rückhalt – beide Seiten stärkten einander.",
				"Denk daran, wie weltliche Herrscher und Kirche um 800 zusammenwirkten.",
			),
			choice(
				"b2",
				"Warum traf eine *Missernte* eine abhängige Bauernfamilie im Mittelalter besonders hart?",
				"Nach Abgaben blieb kaum genug zum Essen und Säen.",
				[
					["Die Grundherren überließen den Bauern bei Missernten sofort das Land.", "Die Abhängigkeit vom Grundherrn und die Abgaben blieben bestehen."],
					["Bauernfamilien konnten fehlendes Getreide ohne Mühe aus Übersee bestellen.", "Große Vorräte oder günstiger Zukauf von auswärts waren für arme Höfe kaum erreichbar."],
				],
				"Abgaben und fehlende Rücklagen machten Missernten schnell existenzbedrohend.",
				"Bedenke, wer zuerst seinen Anteil an der Ernte bekam.",
			),
		],
		jobs: [
			"Vergleiche die Arbeit auf dem Hof und in der Backstube im Mittelalter mit heute.",
			"Ergänze zwei Gegenbeispiele zu der Behauptung, allein die Technik habe sich verändert.",
		],
		starts: [
			"Auf dem Hof ersetzt heute der Mähdrescher …",
			"In der Backstube regelte früher die Zunft …",
			"Nicht nur die Technik änderte sich, denn …",
		],
		topic: "Karl der Große, Hof, Zunft und moderne duale Ausbildung",
		note: "Technik und Rechte haben die Arbeit grundlegend verändert.",
	},

	/* ---------- 2.2 Was verrät ein Tor mitten in der Stadt? ---------- */
	{
		id: "stadtspuren",
		picture: medievalTown,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "mauer",
					x: 392,
					y: 80,
					r: 56,
					label: "Verlauf der mittelalterlichen Stadtmauer",
					ask: "Woran erkennst du heute oft noch den alten Mauerring?",
					answer: "Die *Stadtmauer* schützte früher die Altstadt. Heute verrät sie oft ein Ring aus Grünanlagen oder Straßen wie am *Frauentor* in Nürnberg.",
				},
				{
					id: "tor",
					x: 126,
					y: 206,
					r: 54,
					label: "Altes Stadttor im Westen",
					ask: "Warum steht ein altes Stadttor heute oft mitten in der Stadt?",
					answer: "Früher kontrollierten Wachen am *Tor* den Zugang der Händler. Weil die Stadt über die Mauer hinauswuchs, markiert das Tor heute den alten Stadtrand.",
				},
				{
					id: "markt",
					x: 428,
					y: 206,
					r: 68,
					label: "Zentraler Marktplatz",
					ask: "Welche Bedeutung hat der Marktplatz früher und heute?",
					answer: "Früher kauften Menschen auf dem *Markt* Waren und hörten Neuigkeiten – auch heute ist er Treffpunkt für Wochenmarkt und Feste.",
				},
				{
					id: "graben",
					x: 688,
					y: 206,
					r: 56,
					label: "Straße Am Graben am äußeren Rand",
					ask: "Beweist der Straßenname „Am Graben“ allein schon einen alten Stadtgraben?",
					answer: "Nein! Der Name liefert nur eine *Vermutung* – erst ein *alter Stadtplan* oder das *Stadtarchiv* liefert einen Beleg!",
				},
			],
		},
		finalLook: "mauer tor markt graben",
		hook: "Erkunde den *erfundenen Stadtplan*! Tippe Mauer, Tor, Markt und Graben an – was ist Beleg, was Vermutung?",
		found: "Auf Spurensuche im Stadtbild gelten drei Schritte: *beobachten*, *vermuten* und mit einem *historischen Plan* prüfen!",
		pieces: [
			{
				title: "Stadttor und Mauer: früher und heute",
				look: "mauer tor",
				text: "Wie am *Frauentor* in Nürnberg schützten *Mauern* und kontrollierte *Stadttore* früher die Stadt; Händler brachten durch sie Waren herein. Als Städte später über den Mauerring hinauswuchsen, blieb das Tor als Orientierungspunkt und Erinnerung an den alten Stadtrand erhalten.",
				chips: [
					[
						c("fire", "Früher", "Schutz & Zugangskontrolle am Tor"),
						c("water", "Heute", "Orientierung · Grenze der Altstadt"),
					],
				],
			},
			{
				title: "Marktplatz und Rathaus als Mitte",
				look: "markt",
				text: "Auf dem *Marktplatz* trafen sich Menschen zum Handeln und um Neuigkeiten zu hören; daneben beriet der Rat im *Rathaus*. Auch heute bleiben solche Plätze lebendige Treffpunkte – obwohl viele Häuser umgebaut oder wiederaufgebaut wurden.",
				chips: [
					[
						c("sun", "Markt", "Handel & Treffpunkt bis heute"),
						c("law", "Wandel", "Umbau & Wiederaufbau beachten"),
					],
				],
			},
			{
				title: "Forschen in drei Schritten",
				look: "graben",
				text: "Trenne genau: Eine sichtbare Mauer ist eine *Beobachtung*. Ein Straßenname wie *„Am Graben“* liefert nur eine *Vermutung*. Erst ein *historischer Plan* des Ortes oder das *Stadtarchiv* prüft, ob dort wirklich ein Stadtgraben verlief.",
				chips: [
					[
						c("land", "1. Beobachten", "Was sehe ich wirklich?"),
						c("people", "2. Vermuten", "Was könnte hier gewesen sein?"),
					],
					[c("water", "3. Prüfen", "Alter Plan oder Stadtarchiv")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Spuren wie Forschende prüfen",
				"Trenne Beobachtung, Vermutung und Prüfschritt.",
				[
					["beo", "Beobachtung", "land"],
					["ver", "Vermutung", "sun"],
					["pru", "Prüfschritt", "water"],
				],
				[
					["Neben dem Weg steht ein Stück alter Mauer.", "beo", "Das Mauerstück kannst du direkt sehen."],
					["Auf dem Platz stehen heute Marktstände.", "beo", "Du beschreibst, was jetzt dort stattfindet."],
					["Vielleicht hielten hier früher Wachen die Händler an.", "ver", "Das ist eine mögliche Erklärung, noch kein Beweis."],
					["Vermutlich wurden dort schon im Mittelalter Waren verkauft.", "ver", "Die heutige Nutzung beweist das Alter allein nicht."],
					["Ich vergleiche den Weg mit einem Stadtplan von 1500.", "pru", "Der alte Plan liefert einen verlässlichen Beleg."],
					["Ich lese im Stadtarchiv nach, wann der Markt entstand.", "pru", "Du überprüfst deine Vermutung an Quellen."],
				],
				"Genau so arbeiten Historikerinnen und Historiker!",
			),
			talk(
				"Spurensuche in der Altstadt",
				"Ein Stadtführer testet im erfundenen Rundgang deinen Blick auf ein altes Tor.",
				"guide",
				"toni",
				[
					[
						"Schau, dieses Tor steht heute mitten zwischen Wohnvierteln. Lag es schon immer mitten in der Stadt?",
						[
							["Nein, es lag früher am Stadtrand – die Stadt ist später über die Mauer hinausgewachsen.", "Genau erkannt! Das Tor zeigt den alten Rand der Altstadt.", true],
							["Ja, im Mittelalter baute man Stadttore immer genau in der Mitte des Marktplatzes.", "Tore sicherten den äußeren Mauerring am Eingang zur Stadt."],
						],
					],
					[
						"Und woran erkennen wir sicher, ob es dort wirklich einen Stadtgraben gab?",
						[
							["An einem datierten historischen Stadtplan oder einer Quelle im Stadtarchiv.", "Richtig – ein Straßenname allein reicht als Beweis nicht!", true],
							["Allein daran, dass ein neues Geschäft nebenan „Zum Graben“ heißt.", "Geschäftsnamen können auch erst vor wenigen Jahren erfunden worden sein."],
						],
					],
				],
				"Mit dem Blick entdeckst du in jeder Altstadt echte Spuren!",
				"Super geprüft!",
			),
			mark(
				"notes",
				"Welche Spuren passen zum Stadtplan?",
				"Schau auf den Plan und tippe die zwei *sicheren Aussagen* an.",
				[
					["Der Mauerring umschließt die Altstadt mit dem zentralen Marktplatz.", "Genau das siehst du unmittelbar im Plan.", true],
					["Der Weg führt von außen durch das westliche Stadttor direkt Richtung Markt.", "Richtig abgelesen!", true],
					["Alle Häuser auf dem Markt stehen unverändert seit dem Jahr 1200.", "Ob Gebäude umgebaut wurden, zeigt der einfache Plan nicht."],
					["Der Marktplatz liegt außerhalb der Stadtmauer.", "Im Plan liegt der Markt geschützt innerhalb des Mauerrings."],
				],
				"Scharf beobachtet!",
				medievalTown,
				"mauer tor markt graben",
			),
		],
		tip: "Welcher Hinweis verbindet Bauwerk, genauen Ort und eine belegte Zeit?",
		slips: [
			"Auch neuere Straßen oder Gassen können eng sein.",
			"Ein Geschäftsname wie „Zum Ritter“ kann erst vor wenigen Jahren erfunden worden sein.",
		],
		practice: [
			choice(
				"p1",
				"Wie prüfst du am sichersten, ob eine Straße namens *„Am Graben“* wirklich einem früheren Stadtgraben folgt?",
				"mit einem historischen Stadtplan",
				[
					["anhand der heutigen Breite der Straße im Wohnviertel", "Die heutige Breite beweist keinen früheren Graben."],
					["anhand eines neuen Geschäftsnamens neben der Straße", "Heutige Geschäfte zeigen nicht die mittelalterliche Anlage."],
				],
				"Ein datierter alter Stadtplan oder das Stadtarchiv belegen die frühere Lage verlässlich.",
				"Welcher Prüfschritt verbindet Ort und Geschichte sicher?",
			),
			choice(
				"p2",
				"Wie hat sich die *Bedeutung eines Stadttors* vom Mittelalter bis heute verändert?",
				"Früher kontrollierte es den Zugang zur Stadt, heute erinnert es an den alten Stadtrand.",
				[
					["Früher war es Treffpunkt des Markts, heute dient es dem Zoll.", "Zoll- und Zugangskontrolle gehörten ins Mittelalter, nicht in den Alltag heute."],
					["Früher lag es in der Altstadtmitte, heute außerhalb am Fluss.", "Stadttore lagen im Mauerring am damaligen Stadtrand."],
				],
				"Ein erhaltenes Tor erinnert an die frühere Befestigung und macht die alte Stadtgrenze sichtbar.",
				"Vergleiche die frühere Schutzfunktion mit dem heutigen Stadtbild.",
			),
			order(
				"p3",
				"Bringe die vier Schritte einer *historischen Spurensuche* im Stadtbild in die richtige Folge!",
				[
					"Einen Mauerrest oder Straßennamen vor Ort genau beobachten",
					"Eine Vermutung über die frühere Nutzung formulieren",
					"Die Vermutung mit einem alten Stadtplan oder Archivbeleg prüfen",
					"Die Bedeutung früher und heute für die Menschen vergleichen",
				],
				"Beobachten → Vermuten → Prüfen → Vergleichen schützt vor voreiligen Schlüssen.",
				"Was kommt immer vor dem Vermuten und Prüfen?",
			),
		],
		bonus: [
			choice(
				"b1",
				"In einer Altstadt stehen Fachwerkhäuser mit der Jahreszahl „1954“ über der Tür neben einem alten Stadttor.\nWas zeigt das über mittelalterliche Stadtbilder heute?",
				"Einzelne Häuser wurden später um- oder wiederaufgebaut.",
				[
					["Das Stadttor ist ebenso jung wie das Haus.", "Grundriss und Tor können viel älter sein als einzelne wiederaufgebaute Häuser."],
					["Mittelalterliche Altstädte wurden alle erst nach 1950 neu angelegt.", "Der Grundriss und das Tor stammen aus dem Mittelalter; nur einzelne Häuser sind jünger."],
				],
				"Ein heutiges Stadtbild mischt oft alte Grundrisse mit jüngeren Um- und Wiederaufbauten – genau hinsehen lohnt sich.",
				"Überlege, warum ein Haus in einer alten Stadt aus dem Jahr 1954 stammen kann.",
			),
			choice(
				"b2",
				"Warum reicht es für eine Ausstellungstafel über den Marktplatz *nicht*, nur zu schreiben „Hier ist heute ein Festplatz“?",
				"Erst der Vergleich mit früher zeigt, welche Aufgaben der Markt über Jahrhunderte erfüllte.",
				[
					["Weil auf heutigen Marktplätzen kaum noch Menschen zusammenkommen.", "Gerade heute sind Marktplätze beliebte Treffpunkte für Wochenmärkte und Feste."],
					["Weil mittelalterliche Märkte ausschließlich am Abend stattfanden.", "Der Markt war tagsüber das wirtschaftliche und gesellschaftliche Zentrum der Stadt."],
				],
				"Gute historische Erklärungen verbinden frühere Aufgaben (Handel, Nachrichten) mit der heutigen Nutzung.",
				"Was gehört zu einer vollständigen Erklärung von Wandel und Kontinuität?",
			),
		],
		jobs: [
			"Erkläre am Stadtplan, warum Tor und Markt früher und heute wichtig waren.",
			"Beschreibe eine echte Spur aus deiner Stadt (oder dem Plan) samt Prüfschritt.",
		],
		starts: [
			"Am Stadttor kontrollierten früher Wachen …, heute …",
			"Auf dem Marktplatz tauschten Menschen …, heute …",
			"Mit einem alten Stadtplan würde ich prüfen, ob …",
		],
		topic: "Stadtmauer, Tor, Marktplatz und Spuren mit Plänen prüfen",
		note: "Beobachten, vermuten und mit alten Plänen prüfen.",
	},

	/* ---------- 2.3 Wie reist Wissen von Stadt zu Stadt? ---------- */
	{
		id: "wissen",
		picture: knowledgeBridge,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "medizin",
					x: 260,
					y: 276,
					r: 56,
					label: "Kanon der Medizin von Ibn Sina",
					ask: "Wie gelangte Ibn Sinas Medizinbuch an europäische Hochschulen?",
					answer: "Der Arzt *Ibn Sina* ordnete Krankheiten im *„Kanon der Medizin“* auf Arabisch; Gelehrte in *Toledo* übersetzten es ins *Lateinische*!",
				},
				{
					id: "papier",
					x: 532,
					y: 276,
					r: 56,
					label: "Papierherstellung statt Pergament",
					ask: "Welchen Weg nahm die Papierherstellung – und warum war Papier so wichtig?",
					answer: "Die Technik kam aus *China* über die *islamische Welt* und Spanien nach Europa. *Papier* war günstiger als Pergament aus Tierhaut – so entstanden viel mehr Bücher.",
				},
				{
					id: "musik",
					x: 684,
					y: 276,
					r: 56,
					label: "Oud und europäische Laute",
					ask: "Welche kulturelle Spur brachten Reisende und Händler mit?",
					answer: "Über Handel und Austausch gelangte das Zupfinstrument *Oud* nach Europa – Instrumentenbauer entwickelten daraus die europäische *Laute*!",
				},
			],
		},
		finalLook: "medizin papier musik",
		hook: "Tippe *Medizinbuch*, *Papierbogen* und *Oud* an! Wie gelangte Wissen von Bagdad über Toledo nach Europa?",
		found: "Gelehrte, Übersetzer und Händler verbanden Kulturen: *Medizin*, *Papier* und *Oud* zeigen, wie Wissen über Grenzen wächst!",
		pieces: [
			{
				title: "Bagdad und Toledo: Werkstätten der Übersetzung",
				look: "0",
				text: "In *Bagdad* und *Toledo* arbeiteten muslimische, jüdische und christliche Gelehrte. Sie übersetzten griechische Schriften ins Arabische, prüften sie weiter – und übersetzten arabische Werke wie *Ibn Sinas „Kanon der Medizin“* ins *Lateinische* für europäische Hochschulen.",
				chips: [
					[
						c("land", "Bagdad", "Griechisch → Arabisch · Forschung"),
						c("sun", "Toledo", "Arabisch → Latein · Austausch"),
					],
				],
			},
			{
				title: "Papiertechnik: günstiger als Pergament",
				look: "papier",
				text: "Die *Papierherstellung* (Fasern zu Brei, Bögen schöpfen) gelangte aus *China* über Zentralasien und die *islamische Welt* bis nach Westeuropa. Weil Papier deutlich günstiger war als *Pergament* aus Tierhaut, ließen sich Texte viel weiter verbreiten.",
				chips: [
					[
						c("earth", "Weg", "China → islamische Welt → Europa"),
						c("water", "Wirkung", "mehr Abschriften · Basis für Druck"),
					],
				],
			},
			{
				title: "Musikkultur und Wandel statt bloßem Kopieren",
				look: "musik",
				text: "Wissen und Kultur wurden nicht nur unverändert übernommen, sondern weiterentwickelt: Aus der orientalischen *Oud* entstand in Europa die *Laute*. Übersetzungen, Papier und später der Buchdruck halfen beim Übergang in die Neuzeit.",
				chips: [
					[
						c("fire", "Oud → Laute", "Kulturaustausch über Handel"),
						c("people", "Ergebnis", "Ideen prüfen und weiterdenken"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Drei Wege des Austauschs",
				"Ordne jedes Beispiel dem passenden Bereich zu.",
				[
					["med", "Medizin", "land"],
					["pap", "Papiertechnik", "earth"],
					["mus", "Musikkultur", "fire"],
				],
				[
					["Ibn Sina ordnet Krankheiten und Behandlungen systematisch.", "med", "Sein Kanon sammelte ärztliches Wissen."],
					["Studierende in Europa lesen den Kanon auf Latein.", "med", "Übersetzungen machten das Lehrbuch zugänglich."],
					["Fasern werden mit Wasser zu Brei verarbeitet und geschöpft.", "pap", "So entstehen Papierbögen."],
					["Für eine Abschrift werden viel weniger Tierhäute gebraucht.", "pap", "Papier war günstiger als Pergament."],
					["Der Klang der Oud inspiriert europäische Instrumentenbauer.", "mus", "Die Oud ist ein orientalisch geprägtes Zupfinstrument."],
					["Musiker begleiten ein Lied auf der europäischen Laute.", "mus", "Die Laute entwickelte die Oud weiter."],
				],
				"Stark! Medizin, Technik und Kultur greifen ineinander.",
			),
			place(
				"steps",
				"Der Weg des Papiers nach Europa",
				"Ordne die vier Stationen der Papierherstellung zeitlich und räumlich.",
				[
					["s1", "1.", "earth"],
					["s2", "2.", "land"],
					["s3", "3.", "sun"],
					["s4", "4.", "water"],
				],
				[
					["In China entwickeln Handwerker das Schöpfen von Papier.", "s1", "Dort begann die Geschichte des Papiers."],
					["Über Zentralasien gelangt die Technik in die islamische Welt.", "s2", "Papiermühlen verbreiten sich in großen Städten."],
					["Über das muslimisch geprägte Spanien erreicht Papier Westeuropa.", "s3", "Spanien war eine wichtige Brücke."],
					["Günstiges Papier erleichtert später massenhaften Buchdruck.", "s4", "Ohne Papier wäre der Druck kaum so wirksam gewesen."],
				],
				"Wunderbar nachvollzogen!",
			),
			mark(
				"text",
				"Wie funktioniert Wissensaustausch?",
				"Tippe die zwei *zutreffenden* Aussagen an.",
				[
					["In Städten wie Bagdad und Toledo arbeiteten Gelehrte verschiedener Religionen zusammen.", "Genau – muslimische, jüdische und christliche Gelehrte wirkten mit.", true],
					["Übersetzungen ins Lateinische öffneten arabische Fachbücher für Leser in ganz Europa.", "Richtig – Latein war die gemeinsame Gelehrtensprache in Europa.", true],
					["Papier wurde erstmals in Toledo erfunden, kurz nach dem europäischen Buchdruck.", "Papier stammte aus China und erreichte Europa lange vor Gutenberg."],
					["Europa übernahm Instrumente und Wissen immer völlig unverändert.", "Techniken und Instrumente wie die Oud wurden kreativ weiterentwickelt."],
				],
				"Klasse erkannt!",
			),
		],
		tip: "Denk an den Weg aus China über die islamische Welt bis nach Spanien.",
		slips: [
			"In Toledo wurden Texte übersetzt – die Erfindung des Papiers lag viel früher in China.",
			"Papier gab es in Europa schon lange vor Gutenbergs Buchdruck.",
		],
		practice: [
			choice(
				"p1",
				"Welches Werk des Arztes *Ibn Sina* diente lange an europäischen Hochschulen als Lehrbuch?",
				"der „Kanon der Medizin“",
				[
					["der „Augsburger Religionsfrieden“", "Das war ein politischer Vertrag von 1555, kein Medizinbuch."],
					["die Sammlung der „95 Thesen“", "Die 95 Thesen waren Martin Luthers Kritik am Ablasshandel."],
				],
				"Ibn Sina sammelte und ordnete medizinisches Wissen im „Kanon der Medizin“, der ins Lateinische übersetzt wurde.",
				"In welchem Buch ordnete Ibn Sina Krankheiten und Behandlungen?",
			),
			choice(
				"p2",
				"Warum half *Papier* so stark dabei, Wissen weiterzugeben?",
				"Es war günstiger herzustellen als Pergament aus Tierhaut.",
				[
					["Es hielt doppelt so lange wie Pergament.", "Pergament war sehr haltbar, aber teuer – Papier war vor allem günstiger."],
					["Nur auf geschöpftem Papier ließen sich arabische Schriften übersetzen.", "Übersetzungen gab es auch auf Pergament – Papier machte sie aber erschwinglicher."],
				],
				"Weil für Bücher keine teuren Tierhäute nötig waren, entstanden viel mehr Abschriften – und später Drucke.",
				"Vergleiche die Kosten von geschöpften Fasern mit denen von Tierhäuten.",
			),
			tap(
				"p3",
				"Welche zwei Aussagen beschreiben den *Austausch zwischen Morgenland und Abendland* richtig?",
				[
					"Gelehrte in Toledo übersetzten arabische Schriften ins Lateinische.",
					"Aus der orientalischen Oud entwickelte sich die europäische Laute.",
					"Griechische Schriften wurden in Bagdad verboten und verbrannt.",
					"Erst nach 1648 lernte Europa die Papierherstellung kennen.",
				],
				[0, 1],
				"Übersetzungszentren wie Toledo und kultureller Austausch über Handel prägten den Übergang in eine neue Zeit.",
				"Suche nach einem Beispiel aus Sprache/Text und einem aus der Musik.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Ein Museumsschild behauptet: „Wissen wanderte wie ein Paket – Europa übernahm alles unverändert.“\nWelcher Einwand trifft am besten?",
				"Gelehrte prüften und entwickelten Ideen weiter.",
				[
					["Europa übernahm nur Musikinstrumente, aber keine medizinischen Schriften.", "Gerade medizinische und naturwissenschaftliche Bücher wie der Kanon wurden übersetzt."],
					["Zwischen Bagdad und Spanien gab es im Mittelalter keinerlei Handelswege.", "Gerade Handel, Reisen und Übersetzungsschulen verbanden die Regionen."],
				],
				"Vom geschöpften Papier bis zur Laute zeigt sich: Austausch bedeutet immer auch Weiterentwicklung.",
				"Denk an den Weg von China über die islamische Welt und von der Oud zur Laute.",
			),
			choice(
				"b2",
				"Warum brauchte es für die Verbreitung von Ibn Sinas Werk in Europa *sowohl* Übersetzer *als auch* günstiges Papier?",
				"Übersetzung öffnete den Text; Papier schuf Exemplare.",
				[
					["Pergament ließ sich nicht mit Latein beschreiben.", "Pergament war sehr haltbar und wurde oft auf Latein beschrieben, war aber extrem teuer."],
					["Nur wer übersetzen konnte, besaß damals eine eigene Papiermühle.", "Übersetzen und Papiermachen waren verschiedene Berufe, die einander ergänzten."],
				],
				"Sprachlicher Zugang (Latein) und günstiges Material (Papier) wirkten zusammen.",
				"Trenne die Frage „Wer versteht den Text?“ von „Wie viele Kopien entstehen?“.",
			),
		],
		jobs: [
			"Erkläre an Ibn Sina und der Papierherstellung, wie Wissen in Europa mehr Menschen erreichte.",
			"Verbessere das Schild „Europa übernahm alles unverändert“ mit Beispielen aus Technik und Musik.",
		],
		starts: [
			"Gelehrte übersetzten Ibn Sinas Werk ins Lateinische, sodass …",
			"Günstigeres Papier half beim Verbreiten, weil …",
			"Auch Instrumente wandelten sich: Aus der Oud …",
		],
		topic: "Bagdad, Toledo, Ibn Sina, Papiertechnik und Oud",
		note: "Übersetzung und Papier trugen Wissen über Grenzen.",
	},

	/* ---------- 2.4 Wie gelang die Fahrt über den Atlantik? ---------- */
	{
		id: "seefahrt",
		picture: atlanticVoyage,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "kompass",
					x: 134,
					y: 152,
					r: 56,
					label: "Magnetkompass",
					ask: "Was zeigt der Magnetkompass auf hoher See – und was nicht?",
					answer: "Die Magnetnadel zeigt die *Himmelsrichtung* (Norden) für den Kurs – aber weder die Strecke noch den genauen Ort!",
				},
				{
					id: "segel",
					x: 406,
					y: 230,
					r: 86,
					label: "Karavelle mit schrägen Segeln",
					ask: "Warum war die Karavelle so wendig auf dem Atlantik?",
					answer: "Mit ihren *schrägen Segeln* konnte die *Karavelle* im Zickzack sogar gegen den Wind kreuzen.",
				},
				{
					id: "astrolab",
					x: 666,
					y: 152,
					r: 54,
					label: "Astrolabium",
					ask: "Wobei half das Astrolabium den Seeleuten?",
					answer: "Aus dem *Sonnenwinkel* über dem Horizont und Tabellen schätzten Seeleute die *geografische Breite*.",
				},
				{
					id: "druck",
					x: 134,
					y: 304,
					r: 54,
					label: "Gedruckter Reisebericht ab 1450",
					ask: "Wie half Gutenbergs Buchdruck ab 1450 den Seefahrern?",
					answer: "Bewegliche *Metalllettern* machten Reiseberichte und Windkarten in vielen Exemplaren verfügbar – auch wenn sich manche Irrtümer mitverbreiteten.",
				},
				{
					id: "kartoffel",
					x: 666,
					y: 304,
					r: 54,
					label: "Kartoffel aus den Anden",
					ask: "Was hat eine Atlantikfahrt um 1500 mit bayerischem Essen heute zu tun?",
					answer: "Die *Kartoffel* stammte aus den *Anden* – über die neuen Atlantikrouten kam sie nach Europa und später auf bayerische Felder!",
				},
			],
		},
		finalLook: "kompass segel astrolab druck kartoffel",
		hook: "Tippe alle fünf Erfindungen und Folgen rund um die *Karavelle* an! Welche Hilfe löste welches Problem?",
		found: "Erst *Kompass*, *Astrolabium*, *Karavelle* und *Buchdruck* zusammen machten weite Ozeanfahrten möglich – mit Folgen bis heute!",
		pieces: [
			{
				title: "Orientierung und Schiffbau um 1500",
				look: "kompass segel astrolab",
				text: "Kaufleute suchten Seewege zu den Gewürzmärkten Asiens und nutzten Wissen aus mehreren Weltregionen. Der *Magnetkompass* zeigte die *Himmelsrichtung*, das *Astrolabium* half über den Sonnenwinkel bei der *Breite*, und die *Karavelle* kreuzte mit schrägen Segeln gegen den Wind.",
				chips: [
					[
						c("water", "Kompass", "zeigt Nordrichtung"),
						c("sun", "Astrolabium", "schätzt Breitengrad"),
					],
					[c("earth", "Karavelle", "kreuzt gegen den Wind")],
				],
			},
			{
				title: "Buchdruck teilt Erfahrungen – und Irrtümer",
				look: "druck",
				text: "Ab etwa *1450* druckten Werkstätten mit *Gutenbergs beweglichen Metalllettern* viele Exemplare von Reiseberichten und Strömungskarten. Nachfolgende Mannschaften nutzten diese Erfahrungen für ihre Route – zugleich verbreiteten sich auch Fehler rasch.",
				chips: [
					[
						c("law", "ab 1450", "bewegliche Metalllettern"),
						c("people", "Folge", "Berichte & Strömungskarten teilen"),
					],
				],
			},
			{
				title: "1492: Zwei Perspektiven und Folgen bis heute",
				look: "kartoffel",
				text: "*1492* erreichte *Kolumbus* auf der Suche nach Asien Inseln der Karibik. Für die Bewohner dort war ihre Heimat keine „Entdeckung“; bald folgten *Eroberung* und *Zwangsarbeit*. Zugleich wanderten Pflanzen über den Atlantik: Die *Kartoffel* aus den Anden prägt heute auch Bayern.",
				chips: [
					[
						c("fire", "1492", "Perspektive vor Ort · Eroberung"),
						c("land", "Austausch", "Kartoffel Anden → Europa/Bayern"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Eine Expedition ausrüsten",
				"Welche Hauptaufgabe löst jedes Hilfsmittel?",
				[
					["kurs", "Kurs bestimmen", "water"],
					["antr", "Schiff bewegen", "earth"],
					["teil", "Wissen teilen", "sun"],
				],
				[
					["Eine Magnetnadel zeigt die Nordrichtung.", "kurs", "Mit der Bezugsrichtung hält man den Kurs."],
					["Der Steuermann vergleicht die Fahrt mit der Kompassrose.", "kurs", "Sie zeigt die Himmelsrichtungen."],
					["Schräg gestellte Segel fangen den Wind ein.", "antr", "Die Windkraft treibt das Schiff an."],
					["Die Karavelle kreuzt im Zickzack gegen den Wind.", "antr", "So kommt sie auch bei Gegenwind voran."],
					["Gedruckte Reiseberichte erreichen viele Häfen.", "teil", "Andere Mannschaften lernen daraus."],
					["Aufzeichnungen über Strömungen werden weitergegeben.", "teil", "Nachfolger planen damit die Rückfahrt."],
				],
				"Stark ausgerüstet!",
			),
			talk(
				"An Bord der Karavelle",
				"Der Steuermann erklärt dir im erfundenen Gespräch auf dem Atlantik seine Instrumente.",
				"sailor",
				"samira",
				[
					[
						"Mein Magnetkompass zeigt sauber nach Norden. Weiß ich damit auch, wie viele Meilen es noch bis zur Küste sind?",
						[
							["Nein, der Kompass zeigt nur die Richtung – weder Entfernung noch genauen Ort.", "Genau richtig! Für die Breite brauche ich noch das Astrolabium.", true],
							["Ja, die Magnetnadel zeigt genau die Zahl der fehlenden Kilometer an.", "Eine Magnetnadel reagiert nur auf das Erdmagnetfeld, nicht auf Entfernungen."],
						],
					],
					[
						"Und warum drucken wir nach der Heimkehr unsere Notizen über Winde und Strömungen?",
						[
							["Damit künftige Mannschaften die Erfahrungen nutzen und ihre Route besser planen können.", "Genau – geteiltes Wissen erleichterte die nächsten Fahrten!", true],
							["Damit kein anderes Schiff jemals dieselbe Strömung wiederfindet.", "Gedruckte Berichte verbreiteten Wissen gerade in vielen Häfen."],
						],
					],
				],
				"Du wärst eine aufmerksame Navigatorin!",
				"Sicher beantwortet!",
			),
			mark(
				"text",
				"„Entdeckung Amerikas“ kritisch prüfen",
				"Tippe die zwei *genauen* Aussagen über 1492 und die Folgen an.",
				[
					["Für die Menschen in der Karibik war ihre Heimat längst bekannt – „Entdeckung“ ist eine europäische Sicht.", "Sehr wichtig für historischen Perspektivwechsel!", true],
					["Über den atlantischen Austausch gelangte die Kartoffel aus den Anden nach Europa und später nach Bayern.", "Richtig – bis heute sichtbar auf unserem Teller.", true],
					["Kolumbus wollte 1492 gezielt Kartoffeln aus den Anden nach München bringen.", "Kolumbus suchte einen westlichen Seeweg zu den Gewürzmärkten Asiens."],
					["Gedruckte Reiseberichte um 1500 enthielten grundsätzlich keine Irrtümer.", "Mit dem Druck verbreiteten sich sowohl Erfahrungen als auch Irrtümer."],
				],
				"Prima durchdacht!",
			),
		],
		tip: "Worauf richtet sich eine Magnetnadel allein – und was kann sie nicht messen?",
		slips: [
			"Die Entfernung zur Küste lässt sich am Kompass nicht ablesen.",
			"Für die geografische Breite brauchte man Winkelmesser wie das Astrolabium.",
		],
		practice: [
			choice(
				"p1",
				"Wozu nutzten Seeleute um 1500 das *Astrolabium*?",
				"um aus dem Sonnenwinkel über dem Horizont und Tabellen die Breite zu schätzen",
				[
					["um mit schrägen Segeln gegen starken Wind zu kreuzen", "Gegen den Wind kreuzte die Karavelle mit schrägen Segeln."],
					["um Reiseberichte rasch mit Metalllettern zu drucken", "Das war Gutenbergs Buchdruck, kein Navigationsgerät."],
				],
				"Mit dem Astrolabium maß man den Winkel der Sonne über dem Horizont und bestimmte die Breite.",
				"Unterscheide Kompass (Richtung) und Astrolabium (Winkel/Breite).",
			),
			choice(
				"p2",
				"Wie hängen die *Atlantikfahrten um 1500* mit dem *Kartoffelanbau in Bayern* zusammen?",
				"Sie gelangte aus den Anden über den Atlantik nach Europa.",
				[
					["Bauern aus Bayern brachten sie nach Peru.", "Die Pflanze stammte umgekehrt aus den Anden Südamerikas."],
					["Kaufleute holten die Pflanze über Bagdad und Toledo aus Zentralasien.", "Kartoffeln stammten aus den Anden Südamerikas, nicht aus Zentralasien."],
				],
				"Durch die neuen Seewege wurden Pflanzen zwischen den Kontinenten ausgetauscht – so kam die Kartoffel nach Europa.",
				"Wo bauten Menschen schon vor 1492 Kartoffeln auf Terrassen an?",
			),
			tap(
				"p3",
				"Welche zwei *Voraussetzungen* machten weite Atlantikfahrten um 1500 leichter?",
				[
					"schräge Segel der Karavelle zum Kreuzen gegen den Wind",
					"Orientierung mit Magnetkompass und Astrolabium",
					"Dampfschiffe mit Kohlemotoren",
					"Satelliten-Navigation per Funk",
				],
				[0, 1],
				"Schiffbau (Karavelle) und Navigationshilfen (Kompass, Astrolabium) ergänzten einander um 1500.",
				"Prüfe genau, welche Technik es um 1500 wirklich schon gab.",
			),
		],
		bonus: [
			tap(
				"b1",
				"Ein Schiff um 1500 hat nur einen Magnetkompass an Bord – weder Astrolabium noch schräge Segel.\nWelche zwei *Probleme* bleiben auf dem offenen Atlantik ungelöst?",
				[
					"Gegenwind bremst das Schiff, weil schräge Segel zum Kreuzen fehlen.",
					"Ohne Astrolabium fehlt der Sonnenwinkel zum Schätzen der Breite.",
					"Die Magnetnadel kann nicht einmal mehr die Nordrichtung anzeigen.",
					"Ohne Buchdruck lassen sich die Segel nicht am Mast befestigen.",
				],
				[0, 1],
				"Der Kompass löst nur die Himmelsrichtung; gegen Wind helfen schräge Segel und für die Breite das Astrolabium.",
				"Überlege, was der Kompass schon leistet – und welche zwei Aufgaben offenbleiben.",
			),
			choice(
				"b2",
				"Warum problematisieren Historikerinnen heute die einfache Überschrift „Entdeckung Amerikas 1492“?",
				"Sie übernimmt allein die europäische Sicht.",
				[
					["Sie verschweigt, dass Kolumbus eigentlich den Seeweg nach Afrika suchte.", "Kolumbus suchte einen westlichen Seeweg zu den Gewürzmärkten Asiens."],
					["Sie behauptet, dass danach kein Pflanzenaustausch über den Atlantik erfolgte.", "Es geht um den einseitigen Blickwinkel: Dort lebten längst Menschen, und bald folgte Eroberung."],
				],
				"Ein Begriff wie „Entdeckung“ blickt nur aus europäischer Sicht und blendet aus, dass dort längst Menschen lebten und bald Eroberung folgte.",
				"Frag dich: Aus wessen Blickwinkel war das Land „neu entdeckt“?",
			),
		],
		jobs: [
			"Erkläre, wie Antrieb, Kursbestimmung und gedruckte Berichte Atlantikfahrten erleichterten.",
			"Kommentiere ein Fest zur „Entdeckung Amerikas“ mit Kartoffeln aus zwei Perspektiven.",
		],
		starts: [
			"Auf hoher See halfen drei Dinge zusammen: …",
			"Gedruckte Berichte nutzten späteren Mannschaften, weil …",
			"Aus Sicht der Bewohner der Karibik war das keine Entdeckung, denn …",
		],
		topic: "Kompass, Astrolabium, Karavelle, Buchdruck und Kartoffel",
		note: "Schiffbau, Kurs und Druck veränderten die Welt bis heute.",
	},

	/* ---------- 2.5 Warum spaltete sich die Kirche? ---------- */
	{
		id: "reformation",
		picture: reformationTimeline,
		explore: {
			kind: "beats",
			calls: [
				"1517: Luthers 95 Thesen & Druck",
				"1555: Augsburger Religionsfrieden",
				"1618–1648: Krieg & Westfälischer Friede",
			],
			captions: [
				"Streit um den *Ablass*: Manche Prediger weckten den Eindruck, Geld könne das Seelenheil sichern.",
				"*1517*: *Martin Luther* kritisiert in *95 Thesen* die Ablasspraxis – Druckereien verbreiten seine Schriften rasch; 1521 folgt in Worms der Bruch.",
				"*1555*: Der *Augsburger Religionsfrieden* erlaubt vielen *Landesherren* die Wahl zwischen katholisch und lutherisch – Untertanen meist nicht.",
				"*1618–1648*: Im *Dreißigjährigen Krieg* kämpfen Mächte um Religion und Einfluss; Hunger und Plünderungen treffen Familien bis zum *Westfälischen Frieden*.",
			],
		},
		finalLook: "1",
		hook: "Verfolge die vier Stationen von *1517 bis 1648*! Wie wurde aus einem Glaubensstreit auch ein Konflikt um Macht und Besitz?",
		found: "Die *Reformation* spaltete die Kirche, stärkte *Landesherren*, verteilte *Klosterbesitz* neu und führte zu langen Konflikten bis 1648!",
		pieces: [
			{
				title: "Anlass 1517: Ablasskritik und Buchdruck",
				look: "1",
				text: "Ein *Ablass* sollte nach kirchlicher Lehre zeitliche Strafen mindern, doch manche Prediger weckten den Eindruck, man könne Gottes Gnade kaufen. *Martin Luther* betonte *1517* in *95 Thesen* das Vertrauen auf Gottes Gnade. Der *Buchdruck* verbreitete seine Kritik rasch.",
				chips: [
					[
						c("fire", "1517", "95 Thesen gegen Ablasspraxis"),
						c("water", "Buchdruck", "rasche Verbreitung im Reich"),
					],
				],
			},
			{
				title: "Kirchenspaltung, Fürsten und Besitz",
				look: "2",
				text: "*1521* schloss der Papst Luther aus; auf dem *Reichstag in Worms* widerrief er nicht. Einige *Fürsten* schützten ihn und führten evangelische Kirchen ein. Manche Landesherren übernahmen *Klosterbesitz* und nutzten Erträge etwa für Schulen.",
				chips: [
					[
						c("people", "Glaube", "evangelische & katholische Kirche"),
						c("sun", "Wirtschaft", "Klosterbesitz neu verteilt"),
					],
				],
			},
			{
				title: "1555 Augsburg und 1618–1648 Krieg",
				look: "3",
				text: "Der *Augsburger Religionsfrieden (1555)* ließ oft die *Landesherren* das Bekenntnis wählen – nicht die einzelnen Untertanen. Im *Dreißigjährigen Krieg (1618–1648)* kämpften Mächte um Religion und Einfluss; Plünderungen brachten Hunger, bis der *Westfälische Friede* den Krieg im Reich beendete.",
				chips: [
					[
						c("law", "1555", "Landesherr wählt Bekenntnis"),
						c("fire", "1618–1648", "Krieg, Hunger → Friede 1648"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Die Folgen auseinanderhalten",
				"Welcher Gesichtspunkt steht jeweils im Mittelpunkt?",
				[
					["gla", "Glaube", "people"],
					["pol", "Politische Macht", "fire"],
					["wir", "Wirtschaft", "sun"],
				],
				[
					["Luther betont das Vertrauen auf Gottes Gnade.", "gla", "Das betrifft das Glaubensverständnis."],
					["Eine Gemeinde feiert nun evangelischen Gottesdienst.", "gla", "Hier ändert sich die religiöse Praxis."],
					["Ein Landesherr legt das Bekenntnis seines Gebiets fest.", "pol", "Es geht darum, wer politisch entscheiden darf."],
					["Herrscher kämpfen im Krieg um Einfluss im Reich.", "pol", "Einfluss betrifft die Machtverteilung."],
					["Einnahmen eines Klosterguts gehen an eine Schule.", "wir", "Die Nutzung von Besitz und Erträgen ändert sich."],
					["Geplünderte Höfe liefern im Krieg kaum noch Getreide.", "wir", "Ernte und Versorgung der Familien brechen ein."],
				],
				"Klar getrennt! Religiöse, politische und wirtschaftliche Folgen gehören zusammen ins Bild.",
			),
			place(
				"steps",
				"Zeitstrahl der Reformation",
				"Ordne die vier Schlüsseljahre von 1517 bis 1648 zeitlich.",
				[
					["s1", "1517", "water"],
					["s2", "1521", "fire"],
					["s3", "1555", "sun"],
					["s4", "1648", "land"],
				],
				[
					["Martin Luther kritisiert in 95 Thesen die Ablasspraxis.", "s1", "Damit begann die offene Debatte."],
					["Ausschluss aus der Kirche und Verweigerung des Widerrufs in Worms.", "s2", "Danach schützten einzelne Fürsten Luther."],
					["Augsburger Religionsfrieden: Landesherren wählen oft das Bekenntnis.", "s3", "Noch keine allgemeine persönliche Religionsfreiheit."],
					["Westfälischer Friede beendet den Dreißigjährigen Krieg im Reich.", "s4", "Danach mussten Dörfer und Felder wiederaufgebaut werden."],
				],
				"Alle vier Daten sitzen sicher!",
			),
			mark(
				"text",
				"Überschrift zum Zeitstrahl prüfen",
				"Ein Plakat behauptet: „Ab 1555 freie Wahl für alle und dauerhafter Frieden“. Tippe die zwei *Korrekturen* an!",
				[
					["1555 entschieden vielfach die Landesherren, nicht die einzelnen Untertanen.", "Genau – persönliche Religionsfreiheit gab es noch nicht.", true],
					["Zwischen 1618 und 1648 verwüstete der Dreißigjährige Krieg weite Landstriche.", "Richtig – von dauerhaftem Frieden konnte keine Rede sein.", true],
					["Luther lehnte 1517 den Buchdruck ab und verbot jede Übersetzung.", "Im Gegenteil: Gedruckte Schriften verbreiteten seine Kritik rasch."],
					["Im Dreißigjährigen Krieg ging es niemals um politische Macht.", "Mächte stritten um Religion UND politischen Einfluss."],
				],
				"Exakt korrigiert!",
			),
		],
		tip: "Überlege, ob 1555 schon jeder Mensch frei wählen durfte oder die Herrscher der Gebiete.",
		slips: [
			"Allgemeine persönliche Religionsfreiheit für alle Menschen gab es 1555 noch nicht.",
			"Über das Bekenntnis im Gebiet entschied der jeweilige weltliche Landesherr.",
		],
		practice: [
			choice(
				"p1",
				"Wogegen wandte sich *Martin Luther 1517* in seinen 95 Thesen vor allem?",
				"gegen die damalige Ablasspraxis",
				[
					["gegen die Finanzierung von Schulen aus Klostergütern", "Schulen wurden später teils gerade aus ehemaligem Klosterbesitz finanziert."],
					["gegen den Abschluss des Westfälischen Friedens", "Der Westfälische Friede wurde erst 1648, lange nach Luthers Tod, geschlossen."],
				],
				"Luther kritisierte den Eindruck, man könne sich mit Geld das Seelenheil kaufen; entscheidend sei Gottes Gnade.",
				"Worum ging es bei dem Streit um Geld und Sündenstrafen 1517?",
			),
			choice(
				"p2",
				"Warum bedeutete der *Augsburger Religionsfrieden (1555)* noch keine allgemeine persönliche Religionsfreiheit?",
				"Meist legten die Landesherren das Bekenntnis fest.",
				[
					["1555 blieb nur das katholische Bekenntnis.", "Luthers Bekenntnis wurde neben dem katholischen anerkannt – aber über den Landesherrn."],
					["Untertanen mussten jährlich vor dem Stadtrat ihr Bekenntnis prüfen lassen.", "Die Entscheidung über das Bekenntnis lag bei den Landesherren, nicht bei Stadträten."],
				],
				"1555 stärkte die Fürsten: Wer ein anderes Bekenntnis hatte, konnte nicht einfach frei vor Ort bleiben.",
				"Vergleiche das Wahlrecht der Fürsten 1555 mit Art. 4 Grundgesetz heute.",
			),
			tap(
				"p3",
				"Welche zwei *wirtschaftlichen Folgen* hingen mit Reformation und Dreißigjährigem Krieg zusammen?",
				[
					"Manche Landesherren nutzten übernommenen Klosterbesitz etwa für Schulen.",
					"Plünderungen im Krieg nahmen Bauernfamilien Ernte und Lebensgrundlage.",
					"Alle Abgaben für Bauern wurden schon 1517 abgeschafft.",
					"Der Buchdruck wurde 1521 in ganz Europa eingestellt.",
				],
				[0, 1],
				"Neuverteilung von Klosterbesitz und Kriegszerstörungen zeigten starke wirtschaftliche Wirkungen.",
				"Suche nach Folgen für Besitz, Erträge und Versorgung.",
			),
		],
		bonus: [
			choice(
				"b1",
				"In einem Dorf im Jahr 1556 wechselt plötzlich das Bekenntnis von katholisch zu evangelisch, obwohl viele Familien bleiben wollten.\nWelche Regel des Augsburger Religionsfriedens erklärt das?",
				"Der neue Landesherr durfte das Bekenntnis für sein Gebiet und die Untertanen festlegen.",
				[
					["Die Dorfbewohner hatten im Bürgerentscheid knapp dafür gestimmt.", "Bürgerentscheide gehören zur modernen Demokratie, nicht ins Jahr 1556."],
					["Die Nachbarstadt schrieb den umliegenden Dörfern den Glauben vor.", "Nach 1555 entschieden die jeweiligen Landesherren, nicht Nachbarstädte."],
				],
				"Ab 1555 legten vielfach die weltlichen Landesherren das Bekenntnis fest; persönliche Religionsfreiheit gab es noch nicht.",
				"Erinnere dich, wem der Augsburger Religionsfrieden die Wahl des Bekenntnisses gab.",
			),
			tap(
				"b2",
				"Im Dreißigjährigen Krieg (1618–1648) kämpften Fürsten und fremde Mächte jahrzehntelang im Reich.\nWelche zwei Aussagen treffen auf *Ursachen und Folgen* dieses Krieges zu?",
				[
					"Neben Glaubensfragen ging es Herrschern auch um politischen Einfluss im Reich.",
					"Plünderungen und zerstörte Ernten brachten vielen Bauernfamilien Hunger.",
					"Erst der Westfälische Friede von 1648 löste die ersten Kämpfe im Reich aus.",
					"Der Krieg blieb auf eine einzige Stadt beschränkt und verschonte das Land.",
				],
				[0, 1],
				"Der Krieg verband Konfessions- und Machtkonflikte und traf besonders die Landbevölkerung bis zum Frieden 1648.",
				"Prüfe Motive der Herrscher und Folgen für die Familien vor Ort.",
			),
		],
		jobs: [
			"Erkläre den Weg von Luthers Ablasskritik 1517 bis zur Kirchenspaltung.",
			"Korrigiere „Ab 1555 freie Wahl und dauerhafter Frieden“ mit Folgen für Familien bis 1648.",
		],
		starts: [
			"1517 kritisierte Martin Luther …",
			"Durch den Buchdruck und den Schutz einzelner Fürsten …",
			"1555 entschieden jedoch meist die Landesherren, und 1618–1648 …",
		],
		topic: "Ablasskritik 1517, Kirchenspaltung, 1555 und 1648",
		note: "Glaube, Fürstenmacht und Besitz veränderten sich tief.",
	},
];
