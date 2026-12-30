// LB 3 — Mensch und Gesundheit (Pubertät, Geschlechtsorgane, Befruchtung, Schwangerschaft, Verhütung).
// Strictly neutral, age-appropriate, general/fictional examples; no personal body queries or dosing advice.
import {
	contraceptionScene,
	fertilisationScene,
	organsScene,
	pregnancyScene,
	pubertyScene,
} from "../scenes/s5-health";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	c,
	choice,
	mark,
	mixer,
	place,
	spot,
	talk,
	tap,
} from "./make";

export const HEALTH_LESSONS: StudioLesson[] = [
	{
		id: "nt6-pubertaet-hygiene",
		picture: pubertyScene,
		finalLook: "3",
		hook: "In der Pubertät verändert sich vieles – bei jedem Menschen im eigenen Tempo. Tippe die drei Bereiche an!",
		found:
			"Pubertät verläuft *individuell*; tägliche *Körperhygiene* wird wichtiger, und persönliche Grenzen werden respektiert!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Körper",
					say: "Wachstum, Haut, Schweißbildung und Stimme verändern sich – Start und Tempo sind von Mensch zu Mensch verschieden!",
					at: [161, 200, 82, 102],
				},
				{
					text: "Gefühle",
					say: "Auch Gefühle, Stimmung und Wunsch nach Selbstständigkeit ändern sich. Respekt und Privatsphäre sind wichtig!",
					at: [400, 200, 82, 102],
				},
				{
					text: "Hygiene",
					say: "Mehr Schweiß macht regelmäßiges Waschen und saubere Kleidung wichtiger – Duftspray allein ersetzt Waschen nicht!",
					at: [639, 200, 82, 102],
				},
			],
		},
		pieces: [
			{
				title: "Jeder entwickelt sich im eigenen Tempo",
				text: "In der *Pubertät* verändern sich Körper (z. B. Wachstum, Haut, Schweißdrüsen, Stimme) und Gefühle. Ganz normal ist: *Zeitpunkt und Verlauf unterscheiden sich von Mensch zu Mensch*.",
				look: "1",
				chips: [
					[
						c("body", "körperlich & seelisch", "Veränderungen"),
						c("safe", "individuelles Tempo", "völlig normal"),
					],
				],
			},
			{
				title: "Warum tägliche Körperhygiene wichtiger wird",
				text: "Weil *Schweißbildung* und Haut sich verändern, sind angemessenes *tägliches Waschen* und *saubere Kleidung* wichtiger. Ein *Duftspray* oder Deo kann Geruch kurz überdecken, *entfernt aber Schweiß und Verschmutzungen nicht*.",
				look: "3",
				chips: [
					[
						c("cold", "Waschen & saubere Kleidung", "reinigt wirklich"),
						c("matter", "Duftspray / Deo", "überdeckt nur"),
					],
				],
			},
			{
				title: "Respekt und persönliche Grenzen",
				text: "Niemand sollte wegen eines früheren oder späteren Entwicklungsstands ausgelacht werden. *Körperliche Unterschiede* und *persönliche Grenzen* (Privatsphäre) verdienen immer Respekt.",
				look: "2",
				chips: [
					[c("safe", "Respekt & Privatsphäre", "gilt für alle")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Körper, Gefühle oder Hygiene?",
				"Ordne die allgemeinen Beispiele dem passenden Bereich zu.",
				[
					["koerp", "Körperliche Veränderung", "body"],
					["seel", "Seelische Veränderung", "cold"],
					["hyg", "Hygiene", "safe"],
				],
				[
					["Wachstumsschub, veränderte Haut und stärkere Schweißbildung", "koerp", "Das sind körperliche Veränderungen in der Pubertät."],
					["Stärkere Stimmungsschwankungen und Wunsch nach eigener Privatsphäre", "seel", "Gefühle und Eigenständigkeit betreffen seelische Veränderungen."],
					["Nach dem Sport duschen und frische Kleidung anziehen", "hyg", "Reinigung und saubere Kleidung gehören zur Körperhygiene."],
					["Gesicht und Achseln regelmäßig mit Wasser waschen statt nur Deo sprühen", "hyg", "Regelmäßige Reinigung entfernt Schweiß und Schmutz."],
				],
				"Alle drei Bereiche sachlich geordnet!",
			),
			mark(
				"notes",
				"Was stimmt zur Pubertät?",
				"Tippe die zwei RICHTIGEN Aussagen an.",
				[
					["Zeitpunkt und Tempo der Pubertät unterscheiden sich von Mensch zu Mensch.", "Stimmt! Unterschiedliche Entwicklung ist völlig normal.", true],
					["Kräftiges Duftspray ersetzt das Waschen nach dem Sport vollständig.", "Nein – Duftspray überdeckt nur Geruch, entfernt aber keinen Schweiß."],
					["Stärkere Schweißbildung macht angemessene Reinigung und saubere Kleidung wichtiger.", "Genau das begründet tägliche Körperhygiene!", true],
					["Alle Jugendlichen in einer Klasse müssen sich genau gleichzeitig verändern.", "Nein, die Entwicklung verläuft individuell."],
				],
				"Beide sachlichen Aussagen getroffen!",
			),
			talk(
				"Respektvoll reagieren",
				"In einer fiktiven Geschichte wird eine Person ausgelacht, weil eine körperliche Veränderung bei ihr später beginnt.",
				"ben",
				"nele",
				[
					[
						"Ein paar Kinder machen Witze darüber, dass jemand noch nicht so groß ist wie die anderen. Was sagst du?",
						[
							["Hört auf – jeder Mensch entwickelt sich im eigenen Tempo, und darüber lacht man niemanden aus.", "", true],
							["Das stimmt schon, eigentlich müssten alle am selben Geburtstag gleich weit sein.", "Nein! Zeitpunkt und Verlauf der Pubertät sind bei jedem Menschen verschieden."],
							["Nimm einfach mehr Duftspray, dann merkt niemand etwas.", "Duftspray hat damit nichts zu tun – Respekt vor persönlichen Unterschieden zählt."],
						],
					],
					[
						"Und was gilt im Sport-Umkleideraum für persönliche Grenzen?",
						[
							["Unterschiede akzeptieren, Privatsphäre achten und niemanden kommentieren.", "", true],
							["Körper anderer genau vergleichen und bewerten.", "Vergleichen und Bewerten verletzt persönliche Grenzen."],
							["Nach dem Sport gar nicht waschen, sondern nur Deo nehmen.", "Waschen und frische Kleidung gehören zur passenden Hygiene."],
						],
					],
				],
				"Klare, respektvolle Haltung!",
				"Super reagiert!",
			),
		],
		tip: "Was ändert sich an Haut und Schweißdrüsen in der Pubertät?",
		slips: [
			"Die Pubertät richtet sich nicht nach einem festen Geburtstag – Zeitpunkt und Tempo sind individuell!",
			"Ein Duftspray kann Geruch höchstens überdecken, es wäscht aber Schweiß und Schmutz nicht ab.",
		],
		practice: [
			choice(
				"p1",
				"Warum reicht ein Duftspray nach dem Sport nicht als Ersatz für das Waschen aus?",
				"Es überdeckt höchstens Geruch, entfernt aber Schweiß und Verschmutzungen nicht.",
				[
					["Weil Duftspray die Körpergröße in der Pubertät sofort verändert.", "Duftspray beeinflusst das Wachstum nicht."],
					["Weil Schweiß in der Pubertät grundsätzlich überhaupt nicht mehr entsteht.", "Im Gegenteil: Die Schweißbildung nimmt in der Pubertät oft zu."],
				],
				"*Duftspray* entfernt weder Schweiß noch Verschmutzungen – angemessene Reinigung und *saubere Kleidung* bleiben nötig.",
				"Was macht Wasser mit Seife im Gegensatz zu bloßem Parfüm?",
			),
			choice(
				"p2",
				"Welche Aussage beschreibt den zeitlichen Ablauf der Pubertät treffend?",
				"Zeitpunkt und Verlauf unterscheiden sich von Mensch zu Mensch.",
				[
					["Sie beginnt bei allen exakt am 12. Geburtstag.", "Es gibt keinen festen Stichtag; die Entwicklung verläuft individuell."],
					["Nur sehr wenige Menschen erleben die Pubertät.", "Jeder Mensch durchläuft diese Entwicklungsphase, aber im eigenen Tempo."],
				],
				"Die Pubertät verläuft *individuell* – sowohl der Beginn als auch das Tempo unterscheiden sich.",
				"Überlege: Beginnen Wachstum und Veränderungen bei allen Gleichaltrigen exakt gleichzeitig?",
			),
			tap(
				"p3",
				"Tippe beide sinnvollen Hygienemaßnahmen im Alltag an.",
				[
					"regelmäßig waschen, besonders nach Schwitzen",
					"verschwitze Kleidung durch saubere Kleidung wechseln",
					"Waschen komplett durch starkes Parfüm ersetzen",
					"andere wegen ihres Entwicklungsstands auslachen",
				],
				[0, 1],
				"Angemessene tägliche *Reinigung* und *saubere Kleidung* passen zur verstärkten Schweißbildung.",
				"Welche zwei Handlungen entfernen Schweiß wirklich?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Nach dem Sport trocknet ein verschwitztes T-Shirt im Spind rasch wieder. Warum reicht bloßes Auslüften auf Dauer nicht aus?",
				"Schweißreste bleiben im Stoff und fördern Geruch und Hautreizungen.",
				[
					["Weil getrockneter Schweiß jeden Baumwollstoff nach einem Tag auflöst.", "Stoff löst sich nicht auf, aber Schweißrückstände und Geruch bleiben darin."],
					["Weil Jugendliche in der Pubertät nach dem Sport gar nicht schwitzen.", "Gerade in der Pubertät nimmt die Schweißbildung oft deutlich zu."],
				],
				"Erst *Waschen* und *frische Kleidung* entfernen Schweißreste wirklich statt nur kurz zu lüften.",
			),
			bonusChoice(
				"b2",
				"Zwei gleichaltrige 12-Jährige sind unterschiedlich groß und haben verschieden starke Hautunreinheiten. Welche fachliche Einschätzung stimmt?",
				"Beides ist normal, weil die Pubertät individuell unterschiedlich verläuft.",
				[
					["Wer mit 12 kleiner ist, entwickelt sich sicher krankhaft und braucht sofort Medikamente.", "Unterschiedliches Wachstumstempo ist in der Pubertät völlig normal."],
					["Hautunreinheiten zeigen immer mangelnde Sauberkeit, nicht hormonelle Veränderungen.", "In der Pubertät verändert sich die Haut durch Hormone; Pflege hilft, aber Pickel heißen nicht fehlende Sauberkeit."],
				],
				"Die Pubertät beginnt und verläuft *individuell* – Vergleiche oder Abwertungen passen fachlich nicht.",
			),
		],
		jobs: [
			"Nenne zwei allgemeine Veränderungen in der Pubertät und erkläre eine passende Hygienemaßnahme (ohne persönliche Angaben).",
			"Extra: Eine fiktive Person wird wegen einer später einsetzenden körperlichen Veränderung ausgelacht. Beurteile das Verhalten und formuliere eine respektvolle Antwort.",
		],
		starts: [
			"Allgemeine Veränderungen in der Pubertät sind zum Beispiel …",
			"Angemessene Körperhygiene wird wichtiger, weil …",
		],
		topic: "Pubertät: individuelle Veränderungen, Hygiene und Respekt",
		note: "Individueller Verlauf · Waschen & Respekt statt Deo allein.",
	},
	{
		id: "nt6-geschlechtsorgane",
		picture: organsScene,
		finalLook: "1",
		hook: "Schau dir beide sachlichen Schemazeichnungen und die Keimzellen in Ruhe an!",
		found:
			"*Organe* und *Keimzellen* sind verschieden: *Eierstöcke* und *Hoden* gehören zu den Organen, *Eizelle* und *Samenzelle* sind Keimzellen!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Weibliche Organe",
					say: "Eierstock (Eizellen reifen), Eileiter (Transport), Gebärmutter (Entwicklungsort), Vagina – Harnweg getrennt!",
				},
				{
					text: "Männliche Organe",
					say: "Zwei Hoden im Hodensack bilden Samenzellen; Samenleiter leiten sie über Prostata zur Harnröhre im Penis.",
				},
				{
					text: "Keimzellen",
					say: "Eizelle und Samenzelle sind Keimzellen – kein Organ wie Eierstock oder Hoden!",
				},
			],
		},
		pieces: [
			{
				title: "Weibliche Geschlechtsorgane sachlich benennen",
				text: "In den *Eierstöcken* reifen *Eizellen*. Die *Eileiter* transportieren eine Eizelle Richtung *Gebärmutter*, dem möglichen Entwicklungsort eines Embryos. Die *Vagina* ist ein eigener Kanal – die *Harnröhre* verläuft getrennt!",
				look: "1",
				chips: [
					[
						c("body", "Eierstock", "Eizellen reifen"),
						c("tool", "Eileiter", "Transport"),
						c("safe", "Gebärmutter", "Entwicklungsort"),
					],
				],
			},
			{
				title: "Männliche Geschlechtsorgane sachlich benennen",
				text: "In den beiden *Hoden* (im Hodensack unterhalb der Peniswurzel) entstehen *Samenzellen*. Über die *Samenleiter* und die *Prostata* gelangen sie in die *Harnröhre* im *Penis*.",
				look: "2",
				chips: [
					[
						c("cold", "Hoden", "bilden Samenzellen"),
						c("tool", "Samenleiter", "Transport"),
					],
				],
			},
			{
				title: "Organ und Keimzelle sauber unterscheiden",
				text: "Häufige Verwechslung: Die *Eizelle* ist eine *Keimzelle*, der *Eierstock* ist das *Organ*, in dem sie reift. Ebenso ist die *Samenzelle* eine Keimzelle, der *Hoden* ist das Organ.",
				look: "3",
				chips: [
					[
						c("body", "Eierstock / Hoden", "Organe"),
						c("cold", "Eizelle / Samenzelle", "Keimzellen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Keimzellen, Transport oder Entwicklung?",
				"Ordne jedes Organ seiner Hauptaufgabe zu.",
				[
					["keim", "Keimzellen", "body"],
					["tran", "Transport", "tool"],
					["entw", "Entwicklung", "safe"],
				],
				[
					["Eierstock: Hier reifen Eizellen.", "keim", "Der Eierstock ist für das Reifen der Eizellen zuständig."],
					["Hoden: Hier entstehen Samenzellen.", "keim", "In den Hoden werden die Samenzellen gebildet."],
					["Eileiter und Samenleiter: Wege für Keimzellen.", "tran", "Beide leiten Keimzellen weiter – Transport."],
					["Gebärmutter: Möglicher Entwicklungsort nach der Einnistung.", "entw", "Hier kann sich der Embryo entwickeln."],
				],
				"Alle Organe und Aufgaben klar getrennt!",
			),
			spot(
				"Weibliche Schemazeichnung beschriften",
				"Tippe in der neutralen Schemazeichnung das jeweils gesuchte Organ an.",
				"1",
				[
					["eierstock", 144, 176, "Linker Eierstock außen", 42, 42],
					["eileiter", 368, 134, "Rechter Eileiter oben", 44, 52],
					["gebaer", 280, 188, "Gebärmutter in der Mitte", 56, 56],
					["vagina", 280, 286, "Vagina unten mittig", 42, 42],
				],
				[
					["Wo reifen die Eizellen?", "eierstock", "Außen an den Seiten liegen die Eierstöcke."],
					["Wo kann sich nach einer Einnistung der Embryo entwickeln?", "gebaer", "In der Mitte liegt die birnenförmige Gebärmutter."],
					["Welcher Weg verbindet Eierstock und Gebärmutter?", "eileiter", "Oben führt der bogenförmige Eileiter zur Gebärmutter."],
				],
				"Alle Organe sicher im Schema gefunden!",
			),
			mark(
				"notes",
				"Fehler in einer Schülerzeichnung finden",
				"Tippe die zwei FALSCHEN Beschriftungen an.",
				[
					["Die Vagina wird als Harnröhre beschriftet.", "Treffer! Vagina und Harnröhre sind zwei getrennte Wege.", true],
					["In den Hoden entstehen Samenzellen.", "Das stimmt sachlich! Suche die Fehler."],
					["Eine einzelne Eizelle wird als Eierstock bezeichnet.", "Treffer! Die Eizelle ist eine Keimzelle, der Eierstock ist ein Organ.", true],
					["Die Samenleiter transportieren Samenzellen aus den Hoden weiter.", "Das stimmt! Suche die beiden falschen Beschriftungen."],
				],
				"Beide fachlichen Verwechslungen sauber korrigiert!",
			),
		],
		tip: "Welches Organ liegt mittig zwischen den beiden Eileitern und bietet Schutz und Raum fürs Wachsen?",
		slips: [
			"Im Eierstock reifen die Eizellen – für die Entwicklung eines Embryos ist die Gebärmutter zuständig.",
			"Der Eileiter ist der Transportweg (und meist Ort der Befruchtung), nicht der gewöhnliche Entwicklungsort!",
		],
		practice: [
			choice(
				"p1",
				"Welche Aufgabe haben die Hoden?",
				"In ihnen entstehen Samenzellen.",
				[
					["In ihnen entwickelt sich nach der Einnistung ein Embryo.", "Ein Embryo entwickelt sich in der Gebärmutter."],
					["Sie filtern Urin direkt aus dem Blut wie die Nieren.", "Hoden bilden Samenzellen und gehören nicht zum Ausscheiden von Urin."],
				],
				"In den beiden *Hoden* entstehen die männlichen Keimzellen (*Samenzellen*).",
				"Überlege: Welches männliche Organ liegt im Hodensack und bildet Samenzellen?",
			),
			choice(
				"p2",
				"Was unterscheidet die Eizelle vom Eierstock?",
				"Die Eizelle ist eine Keimzelle; der Eierstock ist ein Organ.",
				[
					["Beide Wörter bedeuten genau dasselbe Organ.", "Organ und einzelne Zelle sind zwei verschiedene Ebenen."],
					["Der Eierstock ist eine winzige Zelle, und die Eizelle ist das große Organ.", "Genau andersherum: Im Organ Eierstock reifen die Keimzellen (Eizellen)."],
				],
				"Unterscheide sauber: *Eizelle* = Keimzelle; *Eierstock* = Organ.",
				"Welche der beiden Bezeichnungen meint eine einzelne Zelle?",
			),
			tap(
				"p3",
				"Tippe beide Organe an, deren Hauptaufgabe der Transport von Keimzellen ist.",
				[
					"Eileiter",
					"Samenleiter",
					"Gebärmutter",
					"Harnblase",
				],
				[0, 1],
				"*Eileiter* und *Samenleiter* transportieren Eizellen beziehungsweise Samenzellen.",
				"Welche zwei Namen enthalten bereits das Wort „-leiter“?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Auf einer fehlerhaften Karteikarte steht: „Im Eierstock entwickelt sich der Embryo, und die Vagina ist die Harnröhre.“ Welche Korrektur ist komplett richtig?",
				"Entwicklung in der Gebärmutter; Vagina und Harnweg getrennt.",
				[
					["Entwicklung im Eileiter; Vagina gehört zur Blase.", "Der Entwicklungsort ist die Gebärmutter, und der Harnweg ist getrennt."],
					["Im Eierstock entstehen Samenzellen; die Gebärmutter leitet Urin ab.", "Im Eierstock reifen Eizellen, und die Gebärmutter hat nichts mit Harn zu tun."],
				],
				"In der *Gebärmutter* kann sich ein Embryo entwickeln; *Vagina* und *Harnröhre* sind getrennte Wege.",
			),
			bonusTap(
				"b2",
				"Tippe die zwei echten Keimzellen (und NICHT die Organe) an.",
				[
					"Eizelle",
					"Eierstock",
					"Samenzelle",
					"Hoden",
				],
				[0, 2],
				"*Eizelle* und *Samenzelle* sind Keimzellen; Eierstock und Hoden sind die zugehörigen Organe.",
				"Suche gezielt nach den beiden einzelnen Zellen.",
			),
		],
		jobs: [
			"Ordne Eierstock, Hoden, Eileiter, Samenleiter und Gebärmutter sachlich ihren Aufgaben zu.",
			"Extra: In einer Zeichnung ist die Vagina als Harnröhre beschriftet und eine Eizelle wird Eierstock genannt. Erkläre beide Fehler sachlich.",
		],
		starts: [
			"Die Aufgaben der Organe sind: Im Eierstock …, im Hoden …, über Eileiter und Samenleiter …, in der Gebärmutter …",
			"Organ und Keimzelle unterscheiden sich so: …",
		],
		topic: "Aufbau und Aufgaben der Geschlechtsorgane (sachlich)",
		note: "Eierstock/Hoden (Organe) ≠ Ei-/Samenzelle (Keimzellen).",
	},
	{
		id: "nt6-befruchtung",
		picture: fertilisationScene,
		finalLook: "3",
		hook: "Verfolge Schritt für Schritt den Weg von Ei- und Samenzelle bis zur Einnistung in der Gebärmutter!",
		found:
			"*Befruchtung* (meist im Eileiter) → *Zellteilungen* unterwegs → *Einnistung* in der Gebärmutterschleimhaut!",
		explore: {
			kind: "beats",
			calls: [
				"Befruchtung zeigen",
				"Zellteilungen starten",
				"Einnistung erreichen",
			],
			captions: [
				"Eizelle und Samenzelle begegnen sich meist im Eileiter.",
				"Befruchtung: Die Zellkerne von Ei- und Samenzelle vereinigen sich!",
				"Auf dem Weg zur Gebärmutter teilt sich die befruchtete Eizelle mehrfach zu einem frühen mehrzelligen Entwicklungsstand.",
				"Erst nach Tagen nistet sich dieser Zellverband in der Gebärmutterschleimhaut ein!",
			],
		},
		pieces: [
			{
				title: "Was bei der Befruchtung passiert",
				text: "Meist im *Eileiter* treffen Ei- und Samenzelle aufeinander. Bei der *Befruchtung* vereinigen sich die *Zellkerne* beider Keimzellen – damit wird ihre Erbinformation kombiniert.",
				look: "1",
				chips: [
					[
						c("body", "Befruchtung", "Zellkerne vereinen sich"),
						c("tool", "Ort", "meist im Eileiter"),
					],
				],
			},
			{
				title: "Zellteilungen auf dem Weg",
				text: "Die befruchtete Eizelle bleibt nicht sofort stehen: Auf dem Weg durch den Eileiter zur Gebärmutter folgen mehrere *Zellteilungen*, sodass ein *mehrzelliger früher Entwicklungsstand* entsteht.",
				look: "2",
				chips: [
					[c("cold", "Zellteilungen", "1 → 2 → 4 → viele Zellen")],
				],
			},
			{
				title: "Einnistung als eigener, späterer Schritt",
				text: "In der Gebärmutter folgt die *Einnistung* in die gut durchblutete *Gebärmutterschleimhaut*. Befruchtung, Zellteilungen und Einnistung geschehen also zeitlich und räumlich nacheinander – niemals im selben Augenblick!",
				look: "3",
				chips: [
					[
						c("safe", "Einnistung", "Gebärmutterschleimhaut"),
						c("matter", "zeitlich getrennt", "nicht gleichzeitig!"),
					],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Ablauf zeitlich richtig ordnen",
				"Lege die drei Schritte in die richtige zeitliche Reihenfolge.",
				[
					["z1", "1. Zuerst", "body"],
					["z2", "2. Danach", "cold"],
					["z3", "3. Schließlich", "safe"],
				],
				[
					["Befruchtung: Zellkerne von Ei- und Samenzelle vereinen sich im Eileiter.", "z1", "Alles beginnt mit der Befruchtung meist im Eileiter."],
					["Zellteilungen: Es entsteht unterwegs ein mehrzelliger Entwicklungsstand.", "z2", "Nach der Befruchtung folgen frühe Zellteilungen auf dem Weg."],
					["Einnistung: Der frühe Zellverband nistet sich in der Gebärmutterschleimhaut ein.", "z3", "Erst in der Gebärmutter erfolgt die Einnistung."],
				],
				"Reihenfolge und Orte sitzen perfekt!",
			),
			place(
				"boxes",
				"Befruchtung, Zellteilung oder Einnistung?",
				"Ordne jedes Merkmal genau dem passenden Vorgang zu.",
				[
					["bef", "Befruchtung", "body"],
					["zei", "Zellteilung", "cold"],
					["ein", "Einnistung", "safe"],
				],
				[
					["Vereinigung der Erbinformation aus beiden Zellkernen", "bef", "Das geschieht direkt bei der Befruchtung."],
					["Findet gewöhnlich im Eileiter statt", "bef", "Meist erfolgt die Befruchtung im Eileiter."],
					["Aus einer Zelle werden unterwegs mehrere Zellen", "zei", "Durch wiederholte Zellteilungen wächst die Zellzahl."],
					["Erfolgt in der Schleimhaut der Gebärmutter", "ein", "Die Einnistung geschieht in der Gebärmutterschleimhaut."],
				],
				"Alle drei Schritte klar voneinander abgegrenzt!",
			),
			talk(
				"Alles im selben Augenblick?",
				"Ein fehlerhaftes Schema legt Befruchtung, Einnistung und Geburt alle an denselben Punkt und Augenblick.",
				"jana",
				"nele",
				[
					[
						"Im Modell hier steht alles an einem einzigen Pfeil: „Befruchtung = Einnistung = Geburt“. Was stimmt daran nicht?",
						[
							["Die Schritte liegen räumlich und zeitlich weit getrennt: erst Befruchtung im Eileiter, dann Zellteilungen, dann Einnistung – und erst nach Monaten die Geburt.", "", true],
							["Eigentlich stimmt das – Einnistung passiert sogar noch vor der Befruchtung.", "Zuerst erfolgt die Befruchtung, erst nach Zellteilungen die Einnistung."],
							["Nur die Geburt kommt zuerst, der Rest stimmt.", "Die Geburt steht ganz am Ende der Schwangerschaft, nicht am Anfang."],
						],
					],
					[
						"Was genau entsteht auf dem Weg zwischen Eileiter und Gebärmutter?",
						[
							["Durch Zellteilungen ein mehrzelliger früher Entwicklungsstand.", "", true],
							["Sofort ein vollständig geborenes Kind.", "Es sind zunächst frühe Zellteilungen."],
							["Gar keine neuen Zellen, es bleibt monatelang nur eine Zelle.", "Die Zellteilungen beginnen bereits auf dem Weg zur Gebärmutter."],
						],
					],
				],
				"Perfekt korrigiert – Zeit und Ort gehören in jedes gute Modell!",
				"Fachlich sehr klar!",
			),
		],
		tip: "Welcher Schritt vereint die beiden Keimzellen – und welcher kommt erst nach dem Weg durch den Eileiter?",
		slips: [
			"Ohne vorherige Befruchtung gibt es nichts, das sich teilen oder einnisten könnte!",
			"Die ersten Zellteilungen beginnen schon auf dem Weg durch den Eileiter, also noch VOR der Einnistung!",
		],
		practice: [
			choice(
				"p1",
				"Was geschieht genau im Moment der Befruchtung?",
				"Die Zellkerne von Ei- und Samenzelle vereinigen sich.",
				[
					["Der Embryo nistet sich im Eierstock ein.", "Im Eierstock nistet sich kein Embryo ein."],
					["Die Eizelle teilt sich bereits, bevor überhaupt eine Samenzelle eintrifft.", "Bei der Befruchtung vereinen sich die Zellkerne von Ei- und Samenzelle."],
				],
				"Bei der *Befruchtung* vereinigen sich die *Zellkerne* (und damit die Erbinformation) von Ei- und Samenzelle.",
				"Überlege: Was vereinigt sich bei der Befruchtung im Inneren der Eizelle?",
			),
			choice(
				"p2",
				"Wo finden Befruchtung und Einnistung gewöhnlich statt?",
				"Befruchtung meist im Eileiter; Einnistung in der Gebärmutterschleimhaut.",
				[
					["Beides geschieht im selben Augenblick im Eierstock.", "Befruchtung und Einnistung liegen an verschiedenen Orten und Tagen."],
					["Befruchtung in der Blase; Einnistung im Samenleiter.", "Blase und Samenleiter sind dafür nicht zuständig."],
				],
				"Die *Befruchtung* erfolgt meist im *Eileiter*, die spätere *Einnistung* in der *Gebärmutterschleimhaut*.",
				"Überlege: Wo treffen Ei- und Samenzelle meist aufeinander, und wo nistet sich der Keim später ein?",
			),
			choice(
				"p3",
				"Was entsteht aus der befruchteten Eizelle noch auf dem Weg zur Gebärmutter?",
				"Durch Zellteilungen ein mehrzelliger früher Entwicklungsstand.",
				[
					["Sofort ein einzelner neuer Eierstock.", "Aus der befruchteten Eizelle entsteht ein früher mehrzelliger Entwicklungsstand."],
					["Nichts, sie teilt sich erst nach der Geburt.", "Die Zellteilungen beginnen schon kurz nach der Befruchtung."],
				],
				"Durch wiederholte *Zellteilungen* entsteht unterwegs ein *mehrzelliger früher Entwicklungsstand*.",
				"Überlege: Bleibt es unterwegs bei einer einzigen Zelle oder entstehen durch Teilungen viele?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Warum entsteht direkt nach der Verschmelzung der Zellkerne im Eileiter nicht sofort ein fertiges Baby?",
				"Die befruchtete Zelle teilt sich unterwegs erst mehrfach zum Mehrzeller und nistet sich später ein.",
				[
					["Weil die Samenzelle erst monatelang im Eierstock ruht.", "Die Zellteilungen beginnen schon bald nach der Befruchtung im Eileiter."],
					["Weil Befruchtung, Einnistung und Organbildung am selben Tag ablaufen.", "Zwischen Befruchtung, Einnistung und Organentwicklung vergehen Tage bis Monate."],
				],
				"Nach der *Befruchtung* folgen frühe *Zellteilungen* unterwegs, die spätere *Einnistung* und schrittweise Entwicklung.",
			),
			bonusTap(
				"b2",
				"Tippe beide Aussagen an, die räumlich UND zeitlich richtig sind.",
				[
					"Zellteilungen starten nach der Befruchtung auf dem Weg zur Gebärmutter",
					"Die Einnistung erfolgt in der Gebärmutterschleimhaut",
					"Befruchtung, Einnistung und Geburt geschehen am selben Tag",
					"Die Einnistung findet regulär im Eierstock statt",
				],
				[0, 1],
				"Nach der Befruchtung im Eileiter folgen *Zellteilungen* unterwegs und anschließend die *Einnistung* in der Gebärmutterschleimhaut.",
				"Prüfe jeweils Ort UND Zeitpunkt!",
			),
		],
		jobs: [
			"Beschreibe den Weg von der Befruchtung über die Zellteilungen bis zur Einnistung mit den jeweiligen Orten.",
			"Extra: Ein Modell legt Befruchtung, Einnistung und Geburt in denselben Augenblick. Korrigiere die zeitliche und räumliche Darstellung.",
		],
		starts: [
			"Meist im Eileiter geschieht zunächst …",
			"Auf dem Weg zur Gebärmutter folgen …, bis schließlich …",
		],
		topic: "Befruchtung, frühe Zellteilungen und Einnistung",
		note: "Befruchtung (Eileiter) → Zellteilungen → Einnistung (Gebärmutter).",
	},
	{
		id: "nt6-schwangerschaft",
		picture: pregnancyScene,
		finalLook: "2",
		hook: "Verfolge die vorgeburtliche Entwicklung von der Organanlage über die Versorgung durch die Plazenta bis zur Geburt!",
		found:
			"*Plazenta* und *Nabelschnur* versorgen das ungeborene Kind – doch die Plazenta hält *nicht alle schädigenden Stoffe* zurück!",
		explore: {
			kind: "beats",
			calls: [
				"Wachstum zeigen",
				"Plazenta & Nabelschnur",
				"Reifung & Geburt",
			],
			captions: [
				"In der frühen Entwicklung entstehen zunächst die Organanlagen – es ist kein winziger fertiger Mensch!",
				"Das Kind wächst und reift geschützt im Fruchtwasser (es atmet dort noch keine Luft).",
				"Plazenta & Nabelschnur liefern Sauerstoff und Nährstoffe und führen Abfall ab – Blutkreisläufe bleiben getrennt, aber einige Schadstoffe passieren!",
				"Nach Organanlage, Wachstum und Reifung folgt nach etwa neun Monaten die Geburt.",
			],
		},
		pieces: [
			{
				title: "Organanlage, Wachstum und Reifung",
				text: "In der *vorgeburtlichen Entwicklung* entsteht kein winziger fertiger Mensch, der bloß größer wird: *Organe und Körperformen entstehen erst*, *wachsen* und *reifen* Schritt für Schritt bis zur Geburt.",
				look: "0",
				chips: [
					[
						c("body", "1. Organanlage", "entsteht erst"),
						c("safe", "2. Wachstum & Reifung", "im Fruchtwasser"),
					],
				],
			},
			{
				title: "Versorgung über Plazenta und Nabelschnur",
				text: "Das ungeborene Kind atmet im Fruchtwasser keine Luft. *Plazenta* und *Nabelschnur* ermöglichen die *Versorgung mit Sauerstoff und Nährstoffen* sowie den *Abtransport von Abfallstoffen* – bei normalerweise *getrennten Blutkreisläufen*.",
				look: "2",
				chips: [
					[
						c("safe", "O₂ & Nährstoffe → Kind", "über Nabelschnur"),
						c("matter", "Abfallstoffe → zurück", "Blut getrennt"),
					],
				],
			},
			{
				title: "Wichtige Grenze der Plazenta",
				text: "Die Plazenta ist *keine vollständige Schutzbarriere*: *Einige schädigende Stoffe* (zum Beispiel Alkohol, Nikotin oder bestimmte Schadstoffe) können durch sie hindurch zum ungeborenen Kind gelangen.",
				look: "2",
				chips: [
					[c("heat", "keine volle Schutzmauer", "Schadstoffe teils durchlässig!")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Bereiche zuordnen",
				"Ordne die vier Aussagen zu.",
				[
					["ent", "Entwicklung", "body"],
					["ver", "Versorgung", "safe"],
					["mod", "Modellgrenze", "heat"],
				],
				[
					["Organe und Körperformen bilden sich erst nach und nach und reifen aus.", "ent", "Das beschreibt die vorgeburtliche Entwicklung."],
					["Über Plazenta und Nabelschnur gelangen Sauerstoff und Nährstoffe zum Kind.", "ver", "Sie sichern Versorgung und Abtransport von Abfallstoffen."],
					["Einige schädigende Substanzen können trotz Plazenta zum Kind gelangen.", "mod", "Das benennt klar die Grenze der Schutzfunktion."],
					["Ein Bild eines winzigen fertigen Menschen mit Lungenatmung im Bauch ist ungenau.", "mod", "Das deckt typische Modellfehler auf."],
				],
				"Entwicklung, Versorgung und Grenzen sicher getrennt!",
			),
			mixer(
				"Plazenta & Versorgung",
				"Wähle je Zeile die passende Aussage.",
				["0", "1", "2", "3"],
				[
					[
						"Die Blutkreisläufe von Mutter und Kind sind ",
						[
							["getrennt; Stoffe werden ausgetauscht.", "", true],
							["komplett vermischt.", "Die Blutkreisläufe bleiben regulär getrennt."],
							["völlig ohne Stoffaustausch.", "Über die Plazenta erfolgt der lebenswichtige Stoffaustausch."],
						],
					],
					[
						"Sauerstoff erhält das ungeborene Kind ",
						[
							["über Plazenta und Nabelschnur.", "", true],
							["durch Luftatmen im Fruchtwasser.", "Im Fruchtwasser wird keine Luft geatmet; Sauerstoff kommt über Plazenta und Nabelschnur."],
							["erst nach der Geburt.", "Sauerstoff ist von Anfang an für Wachstum und Entwicklung nötig."],
						],
					],
					[
						"Hält die Plazenta jeden Schadstoff ab?",
						[
							["Nein, einige gelangen zum Kind.", "", true],
							["Ja, ausnahmslos jeden Stoff.", "Sie ist keine lückenlose Schutzmauer."],
							["Sie lässt nur Sauerstoff durch.", "Auch Nährstoffe – und leider manche Schadstoffe – passieren sie."],
						],
					],
				],
				"Alle drei Aussagen sachlich korrekt!",
			),
			talk(
				"Zwei Fehler in einer Zeichnung verbessern",
				"Eine alte Zeichnung zeigt einen fertigen winzigen Menschen im Bauch, der Luft einatmet.",
				"timo",
				"nele",
				[
					[
						"Schau mal: Auf diesem alten Bild sitzt schon am Anfang ein winziger fertiger Mensch, der Luft atmet!",
						[
							["Da sind gleich zwei Fehler: Organe entstehen erst schrittweise, und Sauerstoff kommt über Plazenta und Nabelschnur statt durch Luftatmen!", "", true],
							["Nur das mit der Luft stimmt nicht – fertig ist der Mensch aber schon am ersten Tag.", "Auch Organe und Körperformen entstehen erst im Laufe der Entwicklung."],
							["Beides stimmt genau so.", "Im Fruchtwasser wird keine Luft geatmet, und Organe entwickeln sich erst allmählich."],
						],
					],
					[
						"Und was macht die Nabelschnur zusätzlich zur Lieferung von Nährstoffen?",
						[
							["Sie transportiert auch Abfallstoffe vom Kind zurück zur Plazenta.", "", true],
							["Sie bläst kühle Außenluft ins Fruchtwasser.", "Die Nabelschnur transportiert Blutgefäße für Stoffaustausch, keine Luft."],
							["Sie hält garantiert alle schädigenden Stoffe fern.", "Einige schädigende Stoffe können leider hindurchgelangen."],
						],
					],
				],
				"Super erklärt – beide Modellfehler sind raus!",
				"Fachlich sehr stark!",
			),
		],
		tip: "Prüfe beides: Bleiben die Blutkreisläufe getrennt, und hält die Plazenta wirklich *alle* Schadstoffe auf?",
		slips: [
			"Die Blutkreisläufe von Mutter und Kind bleiben normalerweise getrennt – es werden Stoffe ausgetauscht, nicht einfach Blut vermischt.",
			"Die Plazenta ist leider keine vollständige Schutzbarriere: Einige schädigende Stoffe können zum Kind gelangen!",
		],
		practice: [
			choice(
				"p1",
				"Welche doppelte Aufgabe erfüllen Plazenta und Nabelschnur?",
				"Versorgung mit Sauerstoff und Nährstoffen sowie Abtransport von Abfallstoffen.",
				[
					["Nur Einatmen von frischer Außenluft in das Fruchtwasser.", "Das Kind atmet im Fruchtwasser keine Luft."],
					["Vollständiges Fernhalten jedes einzelnen Schadstoffs bei direkter Blutvermischung.", "Blutkreisläufe bleiben getrennt, und nicht jeder Schadstoff wird aufgehalten."],
				],
				"*Plazenta* und *Nabelschnur* liefern *Sauerstoff und Nährstoffe* und führen *Abfallstoffe* ab.",
				"Überlege: Welche lebenswichtigen Stoffe gelangen zum Kind und was wird wieder abgeführt?",
			),
			choice(
				"p2",
				"Wie verläuft die vorgeburtliche Entwicklung in Grundzügen?",
				"Organe und Körperformen entstehen, wachsen und reifen.",
				[
					["Ein fertiger winziger Mensch schläft nur neun Monate lang ohne jede Veränderung.", "Organe und Körperformen bilden sich erst nach und nach und reifen aus."],
					["Alle Organe bilden sich erst nach der Geburt.", "Organanlage, Wachstum und Reifung geschehen bereits vor der Geburt."],
				],
				"In der vorgeburtlichen Entwicklung durchläuft das Kind *Organanlage*, *Wachstum* und *Reifung*.",
				"Überlege: Ist ein Embryo schon ein winziger fertiger Mensch, oder bilden sich Organe erst nach und nach?",
			),
			choice(
				"p3",
				"Warum sind Alkohol, Nikotin und bestimmte Schadstoffe in der Schwangerschaft gefährlich?",
				"Einige schädigende Stoffe können über die Plazenta zum ungeborenen Kind gelangen.",
				[
					["Weil die Plazenta sich dadurch sofort auflöst und verschwindet.", "Die Gefahr liegt darin, dass schädigende Stoffe die Plazenta passieren können."],
					["Weil die Blutkreisläufe nur dann getrennt sind, wenn man gar nichts isst.", "Die Blutkreisläufe sind normalerweise getrennt, trotzdem lassen sich bestimmte Schadstoffe nicht abhalten."],
				],
				"Da die Plazenta *keine lückenlose Barriere* ist, können bestimmte *schädigende Stoffe* das ungeborene Kind erreichen.",
				"Überlege: Kann die Plazenta absolut alle schädigenden Stoffe sicher fernhalten?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Warum ist der Satz „Die Plazenta trennt die Blutkreisläufe, also kann dem Kind von außen nichts schaden“ fachlich falsch?",
				"Obwohl die Blutkreisläufe getrennt bleiben, ermöglicht die Plazenta Stoffaustausch – und dabei passieren auch manche Schadstoffe.",
				[
					["Weil Mutter und Kind überhaupt keine Plazenta und keine Nabelschnur besitzen.", "Plazenta und Nabelschnur sind gerade die zentralen Versorgungsorgane."],
					["Weil die Plazenta nicht einmal Sauerstoff oder Nährstoffe durchlässt.", "Sauerstoff und Nährstoffe gehen über den Stoffaustausch durch – ebenso wie bestimmte Schadstoffe."],
				],
				"Getrennte Blutkreisläufe schließen *Stoffaustausch* nicht aus: Neben Sauerstoff und Nährstoffen können auch manche *Schadstoffe* durchdringen.",
			),
			bonusTap(
				"b2",
				"Tippe die zwei sachlich RICHTIGEN Aussagen über die vorgeburtliche Entwicklung an.",
				[
					"Das Kind erhält Sauerstoff über Plazenta und Nabelschnur statt durch Luftatmen",
					"Organanlage, Wachstum und Reifung erfolgen schrittweise",
					"Die Plazenta stoppt ausnahmslos alle schädigenden Substanzen",
					"Blutkreisläufe von Mutter und Kind fließen einfach direkt gemischt zusammen",
				],
				[0, 1],
				"Stoffaustausch über *Plazenta und Nabelschnur* sowie schrittweise *Organanlage, Wachstum und Reifung* sind sachlich korrekt.",
				"Prüfe jede Aussage genau auf Modellfehler (Luft, Blutvermischung, volle Schutzmauer).",
			),
		],
		jobs: [
			"Beschreibe die Aufgaben von Plazenta und Nabelschnur sowie eine Grenze ihres Schutzes.",
			"Extra: Eine Zeichnung zeigt im Bauch einen fertigen winzigen Menschen, der nur noch größer wird und Luft einatmet. Verbessere beide Modellfehler.",
		],
		starts: [
			"Plazenta und Nabelschnur haben die Aufgaben …",
			"Eine wichtige Grenze der Plazenta ist, dass …",
		],
		topic: "Vorgeburtliche Entwicklung, Plazenta und Geburt",
		note: "Organanlage, Wachstum, Reifung · Plazenta hat Schutzgrenzen.",
	},
	{
		id: "nt6-verhuetung",
		picture: contraceptionScene,
		finalLook: "0",
		hook: "Vergleiche Kondom und Pille sachlich nach Wirkungsweise, Infektionsschutz und Grenzen!",
		found:
			"*Kondom*: mechanische Barriere + geringeres STI-Risiko. *Pille*: hormonell, *kein* Schutz vor Infektionen!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Kondom",
					say: "Bildet eine Barriere, hält Samenzellen möglichst fern – und verringert das Risiko sexuell übertragbarer Infektionen (STI).",
					at: [217, 200, 86, 152],
				},
				{
					text: "Pille",
					say: "Wirkt hormonell zur Empfängnisverhütung, schützt aber NICHT vor sexuell übertragbaren Infektionen!",
					at: [583, 200, 86, 152],
				},
				{
					text: "Grenzen",
					say: "Keine Methode ist automatisch fehlerfrei – sachgerechte Anwendung und fachliche Beratung zählen!",
				},
			],
		},
		pieces: [
			{
				title: "Kondom: mechanische Barriere mit doppeltem Nutzen",
				text: "Ein *Kondom* bildet eine *mechanische Barriere*, die Samenzellen möglichst von der Eizelle fernhält. Zugleich *verringert es das Risiko sexuell übertragbarer Infektionen* (STI) bei richtiger Anwendung.",
				look: "1",
				chips: [
					[
						c("safe", "Kondom", "Barriere"),
						c("cold", "STI-Risiko", "verringert"),
					],
				],
			},
			{
				title: "Pille: hormonelle Empfängnisverhütung ohne STI-Schutz",
				text: "Die *Pille* wirkt *hormonell* zur Empfängnisverhütung und wird ärztlich verschrieben. Ganz wichtig: *Sie schützt nicht vor sexuell übertragbaren Infektionen* – Empfängnisverhütung und Infektionsschutz sind zwei verschiedene Dinge!",
				look: "2",
				chips: [
					[
						c("cold", "Pille", "hormonell"),
						c("heat", "Infektionsschutz", "KEINER!"),
					],
				],
			},
			{
				title: "Anwendung, Grenzen und Beratung",
				text: "*Keine Methode ist automatisch fehlerfrei*: Anwendungsfehler (z. B. falsche Größe, Beschädigung, vergessene Einnahme) senken den Schutz. Verlässliche Auskunft geben Ärztinnen, Ärzte und anerkannte Beratungsstellen – eine App ersetzt keine persönliche Beratung.",
				look: "3",
				chips: [
					[c("matter", "Grenzen beachten", "fachliche Beratung nötig")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Kondom, Pille oder Grenze für beide?",
				"Sortiere die vier sachlichen Aussagen genau zu.",
				[
					["kon", "Kondom", "safe"],
					["pil", "Pille", "cold"],
					["bei", "Beide: Grenze", "matter"],
				],
				[
					["Bildet eine mechanische Barriere für Samenzellen und senkt STI-Risiken.", "kon", "Barriere + geringeres Infektionsrisiko kennzeichnen das Kondom."],
					["Wirkt hormonell, bietet aber keinen Schutz vor Infektionen.", "pil", "Die Pille verhütet hormonell ohne STI-Schutz."],
					["Anwendungsfehler können die Schutzwirkung deutlich verringern.", "bei", "Keine Methode ist automatisch fehlerfrei."],
					["Bei Fragen hilft verlässliche ärztliche oder fachliche Beratung.", "bei", "Sachinformation im Unterricht ersetzt keine individuelle Beratung."],
				],
				"Wirkung, Schutz und Grenzen klar getrennt!",
			),
			mixer(
				"Methoden prüfen",
				"Wähle je Zeile die passende Aussage.",
				["0", "1", "2", "3"],
				[
					[
						"Ein Kondom wirkt ",
						[
							["als Barriere gegen Samenzellen.", "", true],
							["hormonell über das Blut.", "Hormonell wirkt die Pille; das Kondom wirkt als mechanische Barriere."],
							["nur gegen Infektionen, ohne Verhütung.", "Es dient sowohl der Verhütung als auch dem verringerten Infektionsrisiko."],
						],
					],
					[
						"Schützt die Pille vor Infektionen (STI)?",
						[
							["Nein, sie verhütet nur hormonell.", "", true],
							["Ja, genau wie ein Kondom.", "Die Pille bietet keinen Schutz vor Krankheitserregern."],
							["Ja, bei doppelter Einnahme.", "Das stimmt nicht – keine App gibt Einnahme-Ratschläge, und Hormone schützen nicht vor STI."],
						],
					],
					[
						"Das Versprechen „immer fehlerfrei“ ",
						[
							["stimmt nicht – jede Methode hat Grenzen.", "", true],
							["gilt ohne Ausnahme für beide.", "Fehler bei Lagerung oder Anwendung sind immer möglich."],
							["zeigt, dass beide gleich wirken.", "Beide haben unterschiedliche Wirkungsweisen und unterschiedlichen Infektionsschutz."],
						],
					],
				],
				"Sachlich sauber eingeordnet!",
			),
			talk(
				"Fiktive Infokarte verbessern",
				"Eine fiktive Infokarte behauptet: „Pille und Kondom sind völlig gleich und immer fehlerfrei.“",
				"mila",
				"nele",
				[
					[
						"Stimmt dieser Satz auf der fiktiven Infokarte?",
						[
							["Nein! Sie wirken unterschiedlich, bieten nicht denselben Infektionsschutz und keine Methode ist automatisch fehlerfrei.", "", true],
							["Ja, Hauptsache verhütet – dann ist auch der Infektionsschutz genau gleich.", "Empfängnisverhütung und Infektionsschutz müssen streng getrennt betrachtet werden."],
							["Nur das Kondom wirkt hormonell, der Rest stimmt.", "Genau umgekehrt: Die Pille wirkt hormonell, das Kondom als Barriere."],
						],
					],
					[
						"Wo bekommt man bei konkreten Fragen später verlässliche persönliche Auskunft?",
						[
							["Bei Ärztinnen, Ärzten oder anerkannten Beratungsstellen.", "", true],
							["Ausschließlich über Werbekarten mit Versprechen wie „immer fehlerfrei“.", "Werbung vereinfacht oft zu stark; fachliche Beratung prüft individuell."],
							["Nirgends, darüber darf man niemals sachlich sprechen.", "Sachliche Aufklärung und fachliche Beratung sind wichtig."],
						],
					],
				],
				"Klar, sachlich und realistisch verbessert!",
				"Sehr gut beurteilt!",
			),
		],
		tip: "Trenne genau zwischen Wirkungsweise (Barriere vs. Hormone) und Infektionsschutz (STI)!",
		slips: [
			"Die Pille wirkt hormonell zur Empfängnisverhütung – vor Krankheitserregern (STI) schützt sie nicht!",
			"Ein Kondom bildet eine Barriere für Samenzellen UND verringert Infektionsrisiken – es wirkt für beides.",
		],
		practice: [
			choice(
				"p1",
				"Wie wirkt ein Kondom bei richtiger Anwendung?",
				"Es bildet eine Barriere, die Samenzellen möglichst von der Eizelle fernhält.",
				[
					["Es verändert den Hormonhaushalt für mehrere Monate im Voraus.", "Hormonell wirkt die Pille; das Kondom wirkt mechanisch als Barriere."],
					["Es löst bereits befruchtete Zellen erst Wochen später wieder auf.", "Das Kondom verhindert als Barriere, dass Samenzellen die Eizelle erreichen."],
				],
				"Das *Kondom* wirkt als *mechanische Barriere* und verringert zugleich Infektionsrisiken.",
				"Überlege: Welche Methode hält Samenzellen mechanisch zurück und senkt zugleich Infektionsrisiken?",
			),
			choice(
				"p2",
				"Warum ist keine Verhütungsmethode automatisch fehlerfrei?",
				"Anwendungsfehler oder Schäden können den Schutz deutlich senken.",
				[
					["Weil Methoden im Alltag gar nicht wirken.", "Richtig angewendet bieten Methoden Schutz, haben aber reale Grenzen."],
					["Weil man niemals fachliche Beratung oder Informationen bekommen kann.", "Ärztinnen, Ärzte und Beratungsstellen bieten verlässliche Auskunft."],
				],
				"Realistische Bewertung berücksichtigt *Anwendungsgrenzen* – und verlässliche persönliche *fachliche Beratung*.",
				"Was kann selbst bei einer wirksamen Methode im Alltag schiefgehen?",
			),
			choice(
				"p3",
				"Warum reicht es nicht aus, Empfängnisverhütung und Infektionsschutz einfach gleichzusetzen?",
				"Die Methoden wirken unterschiedlich und bieten nicht denselben Infektionsschutz.",
				[
					["Weil keine einzige Methode jemals vor einer Schwangerschaft schützen kann.", "Beide Methoden dienen der Empfängnisverhütung, unterscheiden sich aber beim Infektionsschutz."],
					["Weil nur ein einziges Fachwort für beides existiert.", "Beide Schutzziele müssen getrennt betrachtet werden."],
				],
				"Wirkungsweise, *Infektionsschutz* und *Anwendungsgrenzen* unterscheiden sich zwischen den Methoden.",
				"Vergleiche Kondom und Pille in beiden Punkten.",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Welche Aussage über Kondom und Pille ist rundum sachlich korrekt?",
				"Beide haben unterschiedliche Wirkweisen und Grenzen; nur das Kondom senkt als Barriere auch Infektionsrisiken.",
				[
					["Beide garantieren ohne jede Ausnahme hundertprozentige Fehlerfreiheit.", "Keine Methode ist automatisch fehlerfrei; richtige Anwendung ist entscheidend."],
					["Das Kondom wirkt hormonell und schützt nicht vor Infektionen.", "Genau umgekehrt: Das Kondom ist eine Barriere mit verringertem STI-Risiko."],
				],
				"Nur eine sachliche Darstellung trennt *Wirkungsweise*, *Infektionsschutz* und *Anwendungsgrenzen*.",
			),
			bonusTap(
				"b2",
				"Tippe die zwei sachlichen Grenzen an, die bei Verhütungsmethoden realistisch beachtet werden müssen.",
				[
					"Keine Methode ist automatisch fehlerfrei",
					"Anwendungsfehler verringern die Schutzwirkung",
					"Die Pille ersetzt immer jeden Infektionsschutz",
					"Das Kondom hat keine empfängnisverhütende Wirkung",
				],
				[0, 1],
				"Realistische Bewertung berücksichtigt *Anwendung* und *Grenzen*, statt absolute Versprechen zu machen.",
				"Suche die zwei vorsichtigen, realistischen Aussagen heraus.",
			),
		],
		jobs: [
			"Vergleiche Kondom und Pille sachlich nach Wirkungsweise und Infektionsschutz.",
			"Extra: Eine fiktive Infokarte verspricht: „Pille und Kondom sind völlig gleich und immer fehlerfrei.“ Formuliere eine sachliche Verbesserung.",
		],
		starts: [
			"Das Kondom wirkt als … und bietet zugleich …",
			"Die Pille wirkt …, schützt aber nicht …",
		],
		topic: "Kondom und Pille sachlich unterscheiden",
		note: "Kondom: Barriere + STI-Schutz · Pille: hormonell, kein STI-Schutz.",
	},
];
