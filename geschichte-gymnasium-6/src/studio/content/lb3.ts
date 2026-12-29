import {
	assembly,
	athensWay,
	colonies,
	deciders,
	fighters,
	games,
	greekMap,
	leaving,
	lots,
	persianWars,
	polis,
	shards,
	theatre,
	twoKinds,
} from "../scenes/greece";
import { vaseSource } from "../scenes/gymnasium";
import type { StudioLesson } from "../types";
import { c, choice, mark, place, talk, tap, tune } from "./make";

export const LB3: StudioLesson[] = [
	/* ---------- 3.1 Landesnatur & Polis ---------- */
	{
		id: "gg6-griechenland-polis",
		span: [-800, -400],
		picture: polis,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "burg",
					x: 212,
					y: 132,
					r: 55,
					label: "Akropolis auf dem Hügel",
					ask: "Wo standen Tempel und Schutzburg hoch oben?",
					answer: "Auf der *Akropolis* (Oberstadt) über den Häusern.",
				},
				{
					id: "markt",
					x: 462,
					y: 240,
					r: 55,
					label: "Agora in der Stadtmitte",
					ask: "Wo trafen sich Bürger zum Handeln und Diskutieren?",
					answer: "Auf der *Agora*, dem Markt- und Versammlungsplatz.",
				},
				{
					id: "land",
					x: 692,
					y: 245,
					r: 55,
					label: "Umland mit Feldern",
					ask: "Was ernährte die Stadt direkt vor den Mauern?",
					answer: "Das *Umland* mit Feldern, Olivenhainen und Weinbergen.",
				},
				{
					id: "hafen",
					x: 640,
					y: 356,
					r: 50,
					label: "Hafen am Meer",
					ask: "Wie hielt die Polis Verbindung zu anderen Städten?",
					answer: "Über den *Hafen* – das Meer war die schnellste Straße.",
				},
			],
		},
		finalLook: "burg markt land hafen heer",
		hook: "Erkunde eine griechische *Polis*! Tippe die vier wichtigen Bereiche der Stadt an.",
		found: "Eine *Polis* vereinte befestigte Stadt (*Akropolis*, *Agora*), *Umland* und eigene Regierung – ganz ohne fernen Großkönig.",
		pieces: [
			{
				title: "Gebirge trennen, das Meer verbindet",
				picture: greekMap,
				look: "staedte meer name",
				text: "In Griechenland zerteilten schroffe *Gebirge*, tiefe Buchten und zahllose *Inseln* das Land in kleine Siedlungskammern. Statt eines zentralen Großreichs wie am Nil entstanden über hundert unabhängige Stadtstaaten (*Poleis*).",
				chips: [
					[
						c("earth", "Gebirge & Täler", "schwere Landwege"),
						c("water", "Ägäisches Meer", "Handel per Schiff"),
					],
				],
			},
			{
				title: "Aufbau einer Polis",
				look: "burg markt land hafen",
				text: "Zur *Polis* gehörten die befestigte Stadt mit *Akropolis* (Tempelburg) und *Agora* (Markt- und Politikplatz) sowie das fruchtbare *Umland*. Jede Polis hatte eigene Gesetze, Münzen und ein eigenes Heer.",
				chips: [
					[
						c("sun", "Akropolis", "Tempel & Schutz"),
						c("people", "Agora", "Markt & Debatte"),
						c("land", "Umland", "Äcker & Oliven"),
					],
				],
			},
			{
				title: "Ägypten und Griechenland im Naturraum-Vergleich",
				picture: greekMap,
				look: "staedte",
				text: "Am Nil zwang ein einziger großer Fluss die Menschen zur zentralen Zusammenarbeit unter dem Pharao. In Griechenland trennten Berge Städte wie *Athen*, *Sparta*, *Korinth* und *Theben* – sie regierten sich selbst.",
				chips: [
					[
						c("sun", "Ägypten", "ein Fluss → Großreich"),
						c("water", "Griechenland", "Berge & Meer → Poleis"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Geschichtskarte auswerten: sehen oder schließen?",
				"Trenne, was du direkt auf der Griechenland-Karte siehst, von dem, was du historisch daraus schließt.",
				[
					["seh", "sehe ich auf der Karte", "water"],
					["schluss", "schließe ich daraus", "law"],
				],
				[
					["Überall auf dem Festland liegen hohe Gebirgszüge.", "seh", "Die Gebirge sind direkt eingezeichnet."],
					["Viele Inseln und tiefe Buchten prägen die Ägäis.", "seh", "Das liest man unmittelbar aus der Karte."],
					["Jede Ebene bildete ihre eigene selbstständige Polis.", "schluss", "Das ist deine historische Folgerung aus der Landesnatur."],
					["Händler und Reisende nahmen oft lieber das Schiff als steile Pässe.", "schluss", "Auch das erschließt du aus Gebirgen und Buchten."],
				],
				"Genau! Erst genau beobachten, dann begründet deuten.",
				greekMap,
				"staedte meer name",
			),
			place(
				"rows",
				"Orte in der Polis und ihre Aufgabe",
				"Ordne jedem Teil der Polis seine wichtigste Funktion zu.",
				[
					["akro", "Akropolis", "sun"],
					["agora", "Agora", "people"],
					["umland", "Umland", "land"],
					["hafen", "Hafen", "water"],
				],
				[
					["Tempel der Stadtgottheit und Zuflucht bei Angriffen", "akro", "Hoch auf dem Burgberg lagen Tempel und Schutzmauer."],
					["Marktstände, Gespräche und politische Versammlungen", "agora", "Auf der Agora schlug das öffentliche Herz der Polis."],
					["Anbau von Getreide, Oliven und Wein für die Bewohner", "umland", "Ohne Umland konnte sich keine Polis ernähren."],
					["Austausch von Öl, Keramik und Getreide per Schiff", "hafen", "Über den Hafen lief der Fernhandel übers Meer."],
				],
				"Stark! Alle vier Bereiche hielten die Polis am Leben.",
				polis,
				"burg markt land hafen",
			),
			mark(
				"text",
				"Eigenständigkeit der Poleis prüfen",
				"Tippe die zwei Merkmale an, die *jede* Polis für sich allein regelte.",
				[
					["Jede Polis beschloss ihre eigenen Gesetze und hatte eine eigene Verfassung.", "Richtig: Athen und Sparta hatten völlig verschiedene Ordnungen.", true],
					["Alle griechischen Poleis gehorchten einem gemeinsamen Erbkönig in Athen.", "Nein – Griechenland war politisch zersplittert."],
					["Jede Polis stellte ihr eigenes Bürgerheer auf.", "Genau: Bürger verteidigten ihre eigene Stadt.", true],
					["Nur eine einzige Stadt in ganz Griechenland durfte Handel treiben.", "Viele Küstenstädte wie Korinth, Milet und Athen trieben Handel."],
				],
				"Richtig erkannt! Politisch blieb jede Polis unabhängig.",
			),
		],
		tip: "Das Wort steckt heute noch in „Politik“ und „Metropole“.",
		slips: [
			"Eine Provinz war später ein verwaltetes Gebiet im Römischen Reich.",
			"Ein zentrales Fluss-Großreich kennzeichnete Ägypten, nicht das gebirgige Griechenland.",
		],
		practice: [
			choice(
				"p1",
				"Welcher geografische Faktor begünstigte die Entstehung vieler kleiner Stadtstaaten in Griechenland am stärksten?",
				"Schroffe Gebirge und zahlreiche Inseln trennten die kleinen Täler klar.",
				[
					["Ein einziger riesiger Fluss durchzog eine flache Sandwüste ohne Berge.", "Das beschreibt Ägypten am Nil, nicht Griechenland."],
					["Ganz Griechenland bestand aus einer endlosen baumlosen Steppe ohne Küste.", "Griechenland hat eine extrem lange Küste und viele Inseln."],
				],
				"Hohe Gebirgszüge erschwerten Landwege zwischen den Tälern – so entwickelte jede Kammer ihre eigene Polis.",
				"Schau auf die Gebirge und Inseln der griechischen Karte.",
			),
			choice(
				"p2",
				"Welche Funktion hatte die *Agora* in einer griechischen Polis?",
				"Sie war Marktplatz und Treffpunkt für Gespräche, Recht und Politik.",
				[
					["Sie diente allein als abgeriegelter Palast eines Gottkönigs.", "Ein Gottkönig regierte in Ägypten, nicht auf der Agora."],
					["Sie war der unterirdische Schlafraum für fremde Kriegsgefangene.", "Die Agora lag offen im Zentrum des städtischen Lebens."],
				],
				"Auf der Agora handelten Bürger, hörten Neuigkeiten und diskutierten gemeinsame Fragen.",
				"Denk an einen zentralen Markt- und Versammlungsplatz.",
			),
			tap(
				"p3",
				"Welche zwei Aussagen beschreiben die *Eigenständigkeit* griechischer Poleis?",
				[
					"Jede Polis gab sich eigene Gesetze und Verfassung.",
					"Jede Polis stellte ihr eigenes Bürgerheer auf.",
					"Alle Griechen gehorchten einem gemeinsamen König.",
					"Nur eine einzige Küstenstadt durfte Handel treiben.",
				],
				[0, 1],
				"Politisch blieb jede Polis unabhängig – mit eigenen Gesetzen, Münzen und eigenem Heer.",
				"Trenne politische Unabhängigkeit von der Vorstellung eines zentralen Großreichs.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum wählten Griechen trotz kurzer Luftlinie zwischen zwei Städten oft den längeren Weg mit dem Schiff?",
				"Steile Pässe machten den Landtransport schwer und langsam.",
				[
					["Weil die griechischen Städte überhaupt keine Tiere oder Wege kannten.", "Es gab Saumpfade, aber schwere Fracht war per Schiff weit günstiger."],
					["Weil ein Gesetz der Poleis jede Reise über Land streng verbot.", "Kein Verbot, sondern schroffe Gebirge machten Landwege mühsam."],
				],
				"Über die vielen geschützten Buchten der Ägäis reisten Menschen und schwere Waren schneller als über Gebirgspässe.",
				"Vergleiche das Tragen schwerer Ölamphoren über steile Berge mit einem Segelboot.",
			),
			choice(
				"b2",
				"Vergleiche die Entstehung des Staats in Ägypten mit Griechenland.\nWarum entstand in Ägypten ein Großreich, in Griechenland aber eine Welt vieler Poleis?",
				"Der Nil einte ein Tal; Griechenlands Berge trennten viele Täler.",
				[
					["Weil die Griechen keine Schiffe bauen konnten und im Gebirge abgeschnitten blieben.", "Im Gegenteil: Griechen waren berühmte Seefahrer."],
					["Weil Ägypten aus hunderten steilen Felseninseln bestand.", "Inseln prägten die Ägäis, nicht das Niltal."],
				],
				"Der Naturraum gab unterschiedliche Rahmenbedingungen vor: zentraler Flussstaat am Nil versus zergliederte Gebirgs- und Inselwelt.",
				"Stelle Nil und Gebirge/Inseln einander direkt gegenüber.",
			),
		],
		jobs: [
			"Erkläre mithilfe der Griechenland-Karte, warum so viele unabhängige Poleis entstanden.",
			"Vergleiche die Rolle des Naturraums bei der Staatsbildung in Ägypten und Griechenland.",
		],
		starts: [
			"Die Landesnatur Griechenlands war geprägt von …",
			"Weil Gebirge die Täler trennten, entstanden …",
			"Im Unterschied dazu verband der Nil in Ägypten …",
		],
		topic: "Landesnatur Griechenlands und Aufbau der Polis",
		note: "Gebirge trennen, Meer verbindet – hunderte Poleis.",
	},

	/* ---------- 3.2 Kolonisation & Migration ---------- */
	{
		id: "gg6-kolonisation-migration",
		span: [-750, -550],
		picture: colonies,
		explore: {
			kind: "choose",
			options: [
				{ text: "Massalia (Marseille)", say: "Griechische Siedler gründeten um 600 v. Chr. *Massalia* im heutigen Südfrankreich." },
				{ text: "Neapolis (Neapel)", say: "*Neapolis* heißt „Neue Stadt“ – griechische Kultur prägte ganz Süditalien." },
				{ text: "Syrakus (Sizilien)", say: "Auswanderer aus Korinth gründeten 733 v. Chr. *Syrakus*, eine reiche selbstständige Polis." },
				{ text: "Byzantion (Istanbul)", say: "Am Bosporus kontrollierte *Byzantion* den Getreidehandel aus dem Schwarzen Meer." },
			],
		},
		finalLook: "5",
		hook: "Wohin segelten die griechischen Auswanderer ab dem 8. Jh. v. Chr.? Klick alle vier Ziele an!",
		found: "Rund ums Mittelmeer und Schwarze Meer entstanden neue, *politisch unabhängige* griechische Tochterstädte!",
		pieces: [
			{
				title: "Warum verließen Griechen ihre Heimat?",
				look: "3",
				text: "Ab etwa *750 v. Chr.* wuchs die Bevölkerung, doch fruchtbares Ackerland war im gebirgigen Griechenland knapp. Dazu kamen Missernten, Schulden, politischer Streit und die Suche nach neuen *Handelsplätzen*.",
				chips: [
					[
						c("land", "Landknappheit", "karge Bergtäler"),
						c("fire", "Streit & Not", "Schulden, Konflikte"),
						c("water", "Handel", "neue Häfen & Märkte"),
					],
				],
			},
			{
				title: "Selbstständige Tochterstädte",
				look: "5",
				text: "Eine Auswanderergruppe befragte oft das *Orakel von Delphi*, segelte los und gründete an fremder Küste eine *neue Polis* (z. B. *Syrakus*, *Massalia*). Sie regierte sich sofort selbst und blieb der Mutterstadt durch Sprache, Götter und Handel verbunden.",
				chips: [
					[
						c("law", "unabhängig", "eigene Gesetze"),
						c("sun", "verbunden", "Sprache, Kult, Handel"),
					],
				],
			},
			{
				title: "Kolonisation und heutige Migration vergleichen",
				picture: leaving,
				look: "0",
				text: "Damals wie heute wandern Menschen aus, um *bessere Lebensgrundlagen* zu finden, und nehmen Sprache und Bräuche mit. Doch heute wandern Einzelne oder Familien in *bestehende Staaten* ein – sie gründen keine eigenen Stadtstaaten mehr.",
				chips: [
					[
						c("people", "Gemeinsamkeit", "Hoffnung auf besseres Leben"),
						c("law", "Unterschied", "Einwanderung statt Stadtgründung"),
					],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Wie eine Tochterstadt entstand",
				"Ordne den Ablauf einer griechischen Koloniegründung von Anfang bis Ende.",
				[
					["s1", "1.", "fire"],
					["s2", "2.", "sun"],
					["s3", "3.", "water"],
					["s4", "4.", "earth"],
					["s5", "5.", "law"],
				],
				[
					["In der Heimat wird gutes Ackerland für die Bevölkerung knapp.", "s1", "Am Anfang stehen Not oder Landmangel."],
					["Die Auswanderer holen sich Rat beim Orakel von Delphi.", "s2", "Vor der Fahrt fragte man den Gott Apollon um Rat."],
					["Eine Gruppe segelt unter einem Anführer übers Mittelmeer.", "s3", "Dann folgt die Seereise an fremde Küsten."],
					["Am Zielhafen errichten die Siedler Häuser, Tempel und Mauern.", "s4", "Vor Ort wird die neue Stadt aufgebaut."],
					["Die Tochterstadt regiert sich als eigene Polis unabhängig selbst.", "s5", "Anders als spätere Kolonien blieb sie politisch frei."],
				],
				"Genau! So breitete sich die griechische Kultur im ganzen Mittelmeerraum aus.",
				colonies,
				"5",
			),
			place(
				"boxes",
				"Damals, heute oder beides?",
				"Vergleiche die griechische Kolonisation mit Migration in unserer Gegenwart.",
				[
					["damals", "nur damals", "earth"],
					["beide", "damals und heute", "people"],
					["heute", "nur heute", "law"],
				],
				[
					["Siedler gründen an fremder Küste eine eigene unabhängige Polis.", "damals", "Heute gibt es fast überall feste Staaten."],
					["Vor der Abreise wird das Orakel in Delphi befragt.", "damals", "Das gehörte zur griechischen Religion."],
					["Menschen suchen Schutz, Arbeit oder bessere Lebensbedingungen.", "beide", "Die Hoffnung auf eine bessere Zukunft verbindet beide Zeiten."],
					["Sprache, Rezepte und Bräuche reisen in die neue Heimat mit.", "beide", "Kultureller Austausch geschieht damals wie heute."],
					["Zugewanderte leben nach den Gesetzen bestehender Staaten oder stellen Asylanträge.", "heute", "Moderne Staatsgrenzen und Asylrecht gab es in der Antike nicht."],
				],
				"Stark verglichen! So erkennst du historische Gemeinsamkeiten und klare Unterschiede.",
				leaving,
				"0",
			),
			mark(
				"text",
				"Aussagen zur Kolonisation prüfen",
				"Tippe die zwei sachlich *richtigen* Aussagen zur griechischen Kolonisation an.",
				[
					["Viele heutige Städte wie Marseille und Neapel gehen auf griechische Gründungen zurück.", "Richtig: Massalia und Neapolis leben in den Namen fort.", true],
					["Die Siedler blieben Untertanen eines einzigen griechischen Kaisers.", "Es gab keinen griechischen Kaiser – jede Tochterstadt war frei."],
					["Durch die Kolonisation verbreiteten sich griechische Schrift, Architektur und Handel weit über das Mittelmeer.", "Genau: Selbst Süditalien hieß später „Großgriechenland“.", true],
					["Alle griechischen Siedlungen lagen weit weg vom Meer im Hochgebirge.", "Sie lagen fast immer an gut erreichbaren Küsten und Häfen."],
				],
				"Klasse ausgewertet!",
			),
		],
		tip: "Wer regierte eine griechische Tochterstadt?",
		slips: [
			"Es gab keinen fernen Großkönig über alle Griechen; jede Polis blieb frei.",
			"Die Auswanderer bauten eine neue dauerhafte Heimat und durften natürlich Handel treiben.",
		],
		practice: [
			choice(
				"p1",
				"Welcher Grund trieb ab dem 8. Jahrhundert v. Chr. viele Griechen zur Auswanderung übers Meer?",
				"Bevölkerungswachstum traf auf zu wenig fruchtbares Ackerland in den Bergtälern.",
				[
					["Alle griechischen Städte waren durch einen einzigen Vulkanausbruch völlig zerstört.", "Einzelne Krisen gab es, aber Hauptursachen waren Landknappheit und Handel."],
					["Ein persischer König befahl allen Griechen, nach Südfrankreich umzuziehen.", "Die Kolonisation begann lange vor den Perserkriegen."],
				],
				"Karge Böden, wachsende Bevölkerung, politische Konflikte und Handelsinteressen lösten die Kolonisation aus.",
				"Denke an die gebirgige Landesnatur Griechenlands.",
			),
			choice(
				"p2",
				"Was verband eine griechische Tochterstadt (wie Syrakus) weiterhin mit ihrer Mutterstadt (Korinth)?",
				"gemeinsame Sprache, Götterkulte und enge Handelsbeziehungen",
				[
					["strenge Steuerzahlungen und Befehle eines gemeinsamen Königs", "Politisch blieb die Tochterstadt in der Regel selbstständig."],
					["überhaupt nichts – jeder Kontakt war streng verboten", "Kultur, Religion und Handel blieben eng verknüpft."],
				],
				"Obwohl Tochterstädte politisch frei waren, pflegten sie Sprache, Götter und Handel mit der Mutterstadt.",
				"Überlege, was auch ohne politische Abhängigkeit verbindet.",
			),
			tap(
				"p3",
				"Tippe die zwei *heutigen Städte* an, die auf antike griechische Tochterstädte zurückgehen.",
				[
					"Marseille (Massalia)",
					"Neapel (Neapolis)",
					"Regensburg (Castra Regina)",
					"Aachen (Pfalz Karls des Großen)",
				],
				[0, 1],
				"Marseille und Neapel entstanden als griechische Gründungen; Regensburg war römisch, Aachen fränkisch.",
				"Schau auf die Küstenstädte am Mittelmeer.",
			),
		],
		bonus: [
			choice(
				"b1",
				"An den fremden Küsten lebten bereits andere Völker (z. B. Sikuler auf Sizilien oder Kelten in Südfrankreich).\nWie gestaltete sich das Verhältnis zu den Einheimischen?",
				"Es reichte von friedlichem Handel bis zu Landnahme und Streit.",
				[
					["Die Küsten rund um das ganze Mittelmeer waren vorher völlig menschenleer.", "Fast überall lebten schon einheimische Gruppen."],
					["Alle Einheimischen schenkten den Neuankömmlingen stets freiwillig ihr bestes Land.", "Landnahme führte mancherorts zu heftigen Spannungen, anderswo zu Handel."],
				],
				"Historische Begegnungen waren vielfältig: Neben Handel und Übernahme der Schrift gab es auch Verdrängung und Streit.",
				"Meide zu einseitige „immer nur friedlich“ oder „völlig leer“-Aussagen.",
			),
			choice(
				"b2",
				"Warum ist der Begriff „Kolonisation“ leicht missverständlich, wenn man an die Kolonien europäischer Staaten im 19. Jahrhundert denkt?",
				"Griechische Tochterstädte waren unabhängige Poleis, nicht fremdregiert.",
				[
					["Weil die Griechen gar keine Schiffe benutzten, um neue Orte zu erreichen.", "Schiffe waren gerade das wichtigste Verkehrsmittel der Griechen."],
					["Weil im 19. Jahrhundert niemand mehr in fremde Länder ausgewandert ist.", "Im 19. Jahrhundert gab es sehr wohl Auswanderung und fremdbeherrschte Kolonien."],
				],
				"Antike „Apoikien“ (Tochterstädte) regierten sich selbst – ganz anders als abhängige Kolonien der Neuzeit.",
				"Vergleiche die politische Freiheit einer antiken Tochterstadt mit späteren Kolonien.",
			),
		],
		jobs: [
			"Nenne zwei Ursachen der griechischen Kolonisation und zwei Zielorte von der Karte.",
			"Vergleiche eine antike Fahrt von Korinth nach Syrakus mit heutiger Migration (2 Gemeinsamkeiten, 2 Unterschiede).",
		],
		starts: [
			"Viele Griechen wanderten aus, weil …",
			"Sie gründeten zum Beispiel … und …",
			"Gemeinsam mit heutiger Migration ist …, anders ist jedoch …",
		],
		topic: "Griechische Kolonisation und Migration im Vergleich",
		note: "Selbstständige Tochterstädte – damals anders als heute.",
	},

	/* ---------- 3.3 Kultur, Olympia, Theater & Quellen ---------- */
	{
		id: "gg6-kultur-olympia-theater",
		span: [-776, -400],
		picture: games,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "tempel",
					x: 330,
					y: 165,
					r: 60,
					label: "Zeustempel in Olympia",
					ask: "Zu wessen Ehren fanden die Spiele in Olympia statt?",
					answer: "Für *Zeus*, den obersten Gott – Sport war zugleich *Gottesdienst*.",
				},
				{
					id: "lauf",
					x: 205,
					y: 330,
					r: 60,
					label: "Laufbahn im Stadion",
					ask: "Welche Wettbewerbe gab es ab 776 v. Chr.?",
					answer: "Zuerst den *Stadionlauf*, später Fünfkampf, Ringen und Wagenrennen.",
				},
				{
					id: "kranz",
					x: 472,
					y: 255,
					r: 50,
					label: "Olivenzweigkranz für den Sieger",
					ask: "Welchen Preis bekam ein Sieger in Olympia?",
					answer: "Kein Geld, sondern einen *Olivenzweigkranz* und höchsten Ruhm in seiner Polis!",
				},
				{
					id: "zaun",
					x: 742,
					y: 330,
					r: 55,
					label: "Abgrenzung am Rand",
					ask: "Wer war in Olympia von den Wettkämpfen – oder sogar vom Zuschauen – ausgeschlossen?",
					answer: "Sklaven und Nichtgriechen durften nicht antreten; verheiratete *Frauen* durften nicht einmal zusehen.",
				},
			],
		},
		finalLook: "tempel lauf kranz zaun",
		hook: "Tippe die vier Stellen in Olympia an! Was verband die zerstrittenen Poleis alle vier Jahre?",
		found: "Obwohl die Poleis oft stritten, teilten alle Griechen *Sprache, Götter, Olympia, Homer und Theater*!",
		pieces: [
			{
				title: "Was alle Griechen verband (Herodot VIII, 144)",
				picture: theatre,
				look: "0",
				text: "Der Historiker *Herodot* lässt die Athener 479 v. Chr. erklären, was alle Griechen eint: *gemeinsame Sprache*, *gleiche Götter und Heiligtümer* (wie *Olympia* und das *Orakel von Delphi*), *Homers Epen* (Ilias, Odyssee) und das *Theater*.",
				chips: [
					[
						c("law", "Sprache & Schrift", "griechisches Alphabet"),
						c("sun", "Götter & Orakel", "12 Olympier · Delphi"),
					],
					[
						c("land", "Olympia ab 776", "Gottesfriede"),
						c("people", "Theater & Homer", "Masken, Tragödie, Epen"),
					],
				],
			},
			{
				title: "Kriterienkatalog: Die Panathenäische Preisamphore",
				picture: vaseSource,
				look: "0",
				text: "Untersuche gegenständliche Quellen wie die *Panathenäische Preisamphore* (um 530 v. Chr.) in vier Schritten: Material/Gattung (schwarzfigurige Tonvase), Bild & Schrift (Läufer, Inschrift), Zweck (Siegerpreis mit Olivenöl) und Rückschluss (Stellenwert von Sport und Festen).",
				chips: [
					[
						c("earth", "1. Gattung & Zeit", "Tonamphore · um 530 v. Chr."),
						c("sun", "2. Bild & Schrift", "Läufer · Preis-Inschrift"),
					],
					[
						c("land", "3. Zweck", "Olivenöl für Sieger"),
						c("law", "4. Quellenwert", "belegt Feste & Kunst"),
					],
				],
			},
			{
				title: "Spuren bis in unsere Gegenwart",
				picture: vaseSource,
				look: "0",
				text: "Vieles aus der griechischen Kultur lebt bei uns weiter: *Olympische Spiele* alle vier Jahre, *Theater* und Wörter wie *Demokratie*, *Musik* und *Philosophie* – und in München zeigen Säulenbauten wie am Königsplatz griechische Vorbilder.",
				chips: [
					[
						c("sun", "Olympia & Theater", "bis heute weltweit"),
						c("law", "Baukunst & Wörter", "z. B. Königsplatz München"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Olympia damals und heute",
				"Vergleiche die antiken Olympischen Spiele (ab 776 v. Chr.) mit den Spielen heute.",
				[
					["damals", "nur in der Antike", "earth"],
					["beide", "damals und heute", "sun"],
					["heute", "nur heute", "water"],
				],
				[
					["Die Spiele sind ein religiöses Fest zu Ehren des Zeus.", "damals", "Damals gehörten Opfer und Gottesdienst untrennbar dazu."],
					["Nur freie griechische Männer dürfen teilnehmen.", "damals", "Frauen und Nichtgriechen waren ausgeschlossen."],
					["Die Spiele finden regelmäßig alle vier Jahre statt.", "beide", "Dieser Vierjahres-Takt (Olympiade) stammt aus der Antike."],
					["Sportler aus vielen Orten messen sich im fairen Wettkampf.", "beide", "Sportlicher Wettkampf verbindet Antike und Gegenwart."],
					["Frauen und Männer aus aller Welt gewinnen Gold, Silber und Bronze.", "heute", "Medaillen und weltweite Teilnahme sind modern."],
				],
				"Stark! So siehst du Kontinuität und Veränderung an Olympia.",
				games,
				"tempel lauf kranz zaun",
			),
			place(
				"rows",
				"Preisamphore nach Kriterien prüfen",
				"Ordne jeden Befund dem passenden Schritt zu.",
				[
					["was", "1. Material & Zeit", "earth"],
					["bild", "2. Bild & Schrift", "sun"],
					["zweck", "3. Zweck", "land"],
					["wert", "4. Rückschluss", "law"],
				],
				[
					["großes Tongefäß aus Athen, um 530 v. Chr.", "was", "Zuerst benennst du Art, Material und Alter."],
					["dunkle Läuferfiguren auf rötlichem Ton und Siegerinschrift", "bild", "Dann beschreibst du genau, was zu sehen ist."],
					["gefüllt mit kostbarem Olivenöl als Preis bei den Panathenäen", "zweck", "Das Gefäß hatte einen klaren praktischen Zweck."],
					["zeigt hohe Wertschätzung für Sport, Göttin Athene und Handwerk", "wert", "Zuletzt schließt du auf Werte der Gesellschaft."],
				],
				"Genau so wendest du den Kriterienkatalog auf archäologische Objekte an!",
				vaseSource,
				"0",
			),
			mark(
				"text",
				"Herodot (Historien VIII, 144) richtig auswerten",
				"Tippe die zwei kulturellen Klammern an, die *alle* Griechen nach Herodot verbanden.",
				[
					["die gemeinsame griechische Sprache und Schrift", "Richtig: Wer Griechisch sprach, galt als Teil der griechischen Welt.", true],
					["ein einziges gemeinsames Heer unter einem gesamtgriechischen König", "Gerade politisch blieben die Poleis streng getrennt."],
					["gemeinsame Götter, Heiligtümer und Feste wie Olympia und Delphi", "Genau: Religion und Heiligtümer einten alle Poleis.", true],
					["gleiche Gesetze und dieselbe Verfassung in Athen und Sparta", "Athen und Sparta hatten sehr unterschiedliche Verfassungen."],
				],
				"Hervorragend! Kulturelle Einheit trotz politischer Vielfalt – das war typisch griechisch.",
			),
		],
		tip: "Überlege, wie Athleten aus verfeindeten Städten überhaupt sicher nach Olympia reisen konnten.",
		slips: [
			"Die Poleis behielten ihre Armeen – der Frieden galt nur zeitlich begrenzt rund um die Spiele.",
			"Fast alle Poleis hatten eigene Heere; der Gottesfriede unterbrach Kämpfe nur vorübergehend.",
		],
		practice: [
			choice(
				"p1",
				"Welche Funktion hatte das *Orakel von Delphi* für die zerstrittene griechische Welt?",
				"Menschen aus allen Poleis holten dort religiösen Rat bei Gott Apollon.",
				[
					["Es war die gemeinsame Hauptstadt, in der alle griechischen Gesetze erlassen wurden.", "Delphi war ein gesamtgriechisches Heiligtum, keine Regierungshauptstadt."],
					["Dort lag die größte persische Kriegsflotte im Mittelmeer vor Anker.", "Delphi lag hoch im Gebirge und war ein griechisches Heiligtum."],
				],
				"Gemeinsame Heiligtümer wie Delphi und Olympia stärkten das Zusammengehörigkeitsgefühl aller Poleis.",
				"Denk an die Frage nach der Kolonisation: Wen fragten Auswanderer vor der Abreise?",
			),
			choice(
				"p2",
				"Warum trugen Schauspieler im antiken griechischen Freilichttheater große *Masken*?",
				"Auch Zuschauer in den hinteren Reihen erkannten Rolle und Gefühl gut.",
				[
					["Weil alle Stücke im dunklen Keller ohne Zuschauer gespielt wurden.", "Griechische Theater waren riesige offene Freilichtanlagen am Hang."],
					["Weil die Schauspieler während der Aufführung gar nicht sprechen durften.", "Gesprochene Dialoge und Chorgesang waren der Kern des Theaters."],
				],
				"Die großen Masken machten Figuren weithin sichtbar und zeigten, ob es um Tragödie oder Komödie ging.",
				"Stell dir vor, du sitzt in der letzten Steinreihe eines riesigen offenen Theaters.",
			),
			tap(
				"p3",
				"Welche zwei Werke oder Bräuche stärkten den kulturellen Zusammenhalt aller Griechen?",
				[
					"Homers Epen (Ilias und Odyssee)",
					"die zwölf olympischen Götter und die Spiele in Olympia",
					"eine einheitliche Verfassung für alle Poleis",
					"die Verehrung des ägyptischen Pharaos als Gottkönig",
				],
				[0, 1],
				"Homers Dichtungen, die Olympier und gemeinsame Feste verbanden alle Griechen trotz politischer Trennung.",
				"Suche kulturelle Gemeinsamkeiten statt politischer Einheit.",
			),
		],
		bonus: [
			choice(
				"b1",
				"479 v. Chr. betonten die Athener laut Herodot „gleiche Sprache, Heiligtümer und Sitten“.\nWas wollten sie Sparta damit zusichern?",
				"Im Perserkrieg sicherten sie Sparta ihren gemeinsamen Kampf zu.",
				[
					["Nach dem Ende des Römischen Reichs baten sie Karl den Großen um Handelsrechte.", "479 v. Chr. liegt über tausend Jahre vor Karl dem Großen."],
					["Sie forderten Sparta auf, alle Olympischen Spiele für immer abzuschaffen.", "Im Gegenteil: Sie beriefen sich gerade auf die gemeinsamen Heiligtümer."],
				],
				"Die Quelle entstand als politisches Bekenntnis zur griechischen Gemeinschaft in der Gefahr der Perserkriege.",
				"Achte auf die Jahreszahl 479 v. Chr. und darauf, an wen die Antwort ging.",
			),
			choice(
				"b2",
				"Eine Preisamphore (530 v. Chr.) zeigt Läufer und die Inschrift „Von den Wettkämpfen aus Athen“.\nWarum vereint sie drei Quellenarten?",
				"Es verbindet Tongefäß, Läuferbild und originale Inschrift.",
				[
					["Weil es heute im Museum erst neu gemalt und mit einem Buch verglichen wurde.", "Alle drei Elemente sind original aus der Antike erhalten."],
					["Weil darauf nur eine moderne Übersetzung von Herodot gedruckt ist.", "Die Vase stammt direkt aus dem 6. Jh. v. Chr. und nicht aus einem Buch."],
				],
				"Archäologische Funde verbinden oft mehrere Quellenmerkmale: Objekt (Ton), Bild (Läufer) und Text (Inschrift).",
				"Prüfe, welche drei Eigenschaften direkt an der Amphore sichtbar sind.",
			),
		],
		jobs: [
			"Untersuche die Panathenäische Preisamphore nach dem Kriterienkatalog (Merkmale & Quellenwert).",
			"Nenne anhand von Herodot (VIII, 144) drei griechische Gemeinsamkeiten und drei Spuren heute.",
		],
		starts: [
			"Bei der Panathenäischen Preisamphore handelt es sich um …",
			"Bild und Inschrift zeigen …",
			"Als historische Quelle verrät das Gefäß, dass …",
		],
		topic: "Olympia, Theater, Herodot und Kriterienkatalog Preisamphore",
		note: "Sprache, Götter, Olympia und Theater einten die Poleis.",
	},

	/* ---------- 3.4 Solon, Kleisthenes & Ostrakismos ---------- */
	{
		id: "gg6-weg-zur-demokratie-solon",
		span: [-600, -500],
		picture: athensWay,
		explore: {
			kind: "beats",
			calls: [
				"Adel übernimmt die Macht",
				"Solons Reformen 594 v. Chr.",
				"Zeit der Tyrannis",
				"Kleisthenes 508/507 v. Chr.",
			],
			captions: [
				"Ganz früh regierte in Athen ein einzelner König (*Monarchie*).",
				"Danach übernahmen reiche Adelsfamilien (*Aristokratie*) – viele Kleinbauern gerieten in Schuldknechtschaft!",
				"*Solon* (594 v. Chr.) verbot die *Schuldknechtschaft* und öffnete die Volksversammlung für alle Bürger.",
				"Trotzdem riss später ein Alleinherrscher (*Tyrannis*) die Macht an sich.",
				"*Kleisthenes* (508/507 v. Chr.) mischte die Bevölkerung in zehn *Phylen* neu, schuf den *Rat der 500* und das *Scherbengericht*!",
			],
		},
		finalLook: "4",
		hook: "Verfolge Athens Weg von der *Aristokratie* zur *Demokratie*! Klick Schritt für Schritt weiter.",
		found: "Erst *Solons* Befreiung der Bauern und *Kleisthenes’* neue Bezirke, *Rat der 500* und *Scherbengericht* brachten den Durchbruch!",
		pieces: [
			{
				title: "Krise der Aristokratie und Solons Reformen (594 v. Chr.)",
				look: "2",
				text: "Unter der Adelsherrschaft (*Aristokratie*) mussten verschuldete Bauern sich und ihre Familien als Sklaven verkaufen. *Solon* schaffte 594 v. Chr. die *Schuldknechtschaft* ab, erließ Schulden und teilte politische Rechte nach Vermögen statt nur nach edler Geburt ein.",
				chips: [
					[
						c("fire", "Aristokratie", "Adel regiert allein"),
						c("land", "Solon 594", "Ende der Schuldknechtschaft"),
					],
				],
			},
			{
				title: "Kleisthenes’ Neuordnung (508/507 v. Chr.)",
				look: "4",
				text: "Nach der *Tyrannis* brach *Kleisthenes* die Macht alter Adelsclans: Er teilte Attika in zehn gemischte Bezirke (*Phylen* aus Stadt, Küste und Binnenland) ein. Jede Phyle entsandte 50 Bürger in den neuen *Rat der 500*.",
				chips: [
					[
						c("law", "10 Phylen", "Stadt · Küste · Land gemischt"),
						c("people", "Rat der 500", "50 je Phyle"),
					],
				],
			},
			{
				title: "Das Scherbengericht (Ostrakismos)",
				picture: shards,
				look: "0",
				text: "Um eine neue *Tyrannis* zu verhindern, führte Athen das *Scherbengericht* (*Ostrakismos*) ein: Bürger ritzten den Namen eines zu mächtigen Politikers auf eine Tonscherbe (*Ostrakon*). Bei genügend Stimmen musste er Athen für *10 Jahre* verlassen – behielt aber sein Vermögen.",
				chips: [
					[
						c("earth", "Ostrakon", "Tonscherbe als Stimmzettel"),
						c("fire", "10 Jahre Bann", "Schutz vor Tyrannis"),
					],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Athens Verfassungsweg ordnen",
				"Bringe die fünf Stationen von der frühen Herrschaft bis zu Kleisthenes in die richtige Reihenfolge.",
				[
					["s1", "1.", "sun"],
					["s2", "2.", "fire"],
					["s3", "3.", "land"],
					["s4", "4.", "earth"],
					["s5", "5.", "law"],
				],
				[
					["Ein einzelner König herrscht über Athen.", "s1", "Ganz am Anfang stand das Königtum."],
					["Adelsfamilien regieren (Aristokratie), Kleinbauern verschulden sich.", "s2", "Der Adel entmachtete die Könige."],
					["Solon (594 v. Chr.) verbietet die Schuldknechtschaft.", "s3", "Solon schlichtete die soziale Krise."],
					["Ein Alleinherrscher (Tyrann) übernimmt die Macht.", "s4", "Nach Solon folgte die Tyrannis des Peisistratos."],
					["Kleisthenes (508/507 v. Chr.) schafft 10 Phylen und den Rat der 500.", "s5", "Damit legte Kleisthenes das Fundament der Demokratie."],
				],
				"Perfekt geordnet! Jetzt hast du den ganzen Verfassungsweg im Blick.",
			),
			place(
				"boxes",
				"Solon oder Kleisthenes?",
				"Ordne jede Maßnahme dem richtigen Reformer zu.",
				[
					["solon", "Solon (594 v. Chr.)", "land"],
					["kleis", "Kleisthenes (508/507 v. Chr.)", "law"],
				],
				[
					["Verbot der Schuldknechtschaft für athenische Bauern", "solon", "Das war Solons berühmteste soziale Reform."],
					["Einteilung der Bürger in vier Vermögensklassen statt Adelsherkunft", "solon", "Solon lockerte das Adelsmonopol über Vermögensklassen."],
					["Mischung von Stadt, Küste und Land in zehn neue Phylen", "kleis", "Kleisthenes durchbrach damit alte Adelsbündnisse."],
					["Gründung des Rats der 500 (50 Mitglieder je Phyle)", "kleis", "Der Rat der 500 ging aus Kleisthenes’ Phylen hervor."],
					["Einführung des Scherbengerichts gegen drohende Alleinherrscher", "kleis", "Der Ostrakismos sollte eine neue Tyrannis verhindern."],
				],
				"Genau! Beide Reformer leisteten ganz eigene Schritte zur Demokratie.",
			),
			talk(
				"Debatte über das Scherbengericht",
				"Ein Bürger auf der Agora fragt dich nach dem Scherbengericht. Argumentiere abwägend!",
				"citizen",
				"levent",
				[
					[
						"Wir ritzen heute Namen auf Tonscherben. Ist das Scherbengericht nicht ein genialer Schutz vor Tyrannen?",
						[
							["Es kann übermächtige Politiker stoppen, lässt sich aber auch gegen politische Rivalen missbrauchen.", "Stark! Du siehst sowohl den Schutz als auch die Missbrauchsgefahr.", true],
							["Es schützt perfekt, denn verbannte Politiker werden sofort hingerichtet.", "Nein – sie wurden nur 10 Jahre verbannt und behielten Besitz und Leben."],
						],
					],
					[
						"Was fanden Archäologen in einem Brunnen in Athen über die Scherben?",
						[
							["190 vorbeschriftete Scherben von wenigen Schreibern – sie deuten auf Kampagnen oder Schreibhilfe hin.", "Genau – der Fund zeigt Vorbereitung, die Forschende verschieden deuten!", true],
							["Alle Bürger mussten ihren Namen heimlich beim Pharao abgeben.", "Athen stimmte selbst auf der Agora ab, ganz ohne Pharao."],
						],
					],
				],
				"Stimmt – selbst eine Schutzregel der Demokratie kann ausgenutzt werden!",
				"Super abgewogen! Du kennst Nutzen und Risiken des Ostrakismos.",
			),
		],
		tip: "Im Wort steckt „Ostrakon“ (griechisch für Tonscherbe).",
		slips: [
			"Blutrache war ein altes Selbsthilfe-Mittel von Familien, kein Abstimmungsverfahren.",
			"Die zehn Strategen wurden nicht verlost, sondern gewählt – hier geht es um Verbannung.",
		],
		practice: [
			choice(
				"p1",
				"Warum mischte Kleisthenes in jeder seiner zehn *Phylen* Bürger aus Stadt, Küste und Binnenland?",
				"um alte Adelsclans aufzubrechen und echte Gemeinschaft zu stärken",
				[
					["Damit Bauern aus dem Binnenland nie wieder nach Athen reisen durften.", "Im Gegenteil: Sie sollten gemeinsam mit Stadtbürgern im Rat sitzen."],
					["Um zehn unabhängige kleine Königreiche rund um Athen zu gründen.", "Kleisthenes stärkte die gemeinsame Polis statt neuer Könige."],
				],
				"Durch gemischte Phylen konnten einzelne Adelsfamilien nicht mehr einfach ihre Heimatregion dominieren.",
				"Überlege, was passiert, wenn eine Gruppe nicht mehr aus einem einzigen Adelsdorf besteht.",
			),
			choice(
				"p2",
				"Was erreichte Solon 594 v. Chr. mit dem Verbot der *Schuldknechtschaft*?",
				"Verschuldete Bürger durften nicht mehr versklavt werden.",
				[
					["Alle Sklaven in ganz Griechenland erhielten sofort das volle Bürgerrecht.", "Nichtathenische Sklaven blieben weiterhin unfrei."],
					["Niemand in Athen musste jemals wieder Steuern oder Schulden zurückzahlen.", "Es ging darum, dass freie Bürger nicht mehr mit ihrer eigenen Freiheit hafteten."],
				],
				"Solon befreite verarmte athenische Bauern vor dem Verlust ihrer persönlichen Freiheit und stärkte die Bürgerschaft.",
				"Achte auf das Wort „Knechtschaft“: Womit mussten verschuldete Bauern vorher bezahlen?",
			),
			tap(
				"p3",
				"Welche zwei Aussagen über das *Scherbengericht* treffen zu?",
				[
					"Der Verbannte musste Athen für 10 Jahre verlassen, behielt aber sein Vermögen.",
					"Es sollte verhindern, dass ein einzelner Politiker zum Tyrannen aufstieg.",
					"Der Verbannte verlor sofort sein Leben und seinen gesamten Besitz.",
					"Auch Frauen und Sklaven durften eine Scherbe einwerfen.",
				],
				[0, 1],
				"Das Scherbengericht verbannte für 10 Jahre ohne Todesstrafe oder Enteignung – abstimmen durften aber nur männliche Vollbürger.",
				"Prüfe genau, wie streng die Strafe war und wozu das Verfahren diente.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Archäologen fanden in Athen 190 Tonscherben mit dem Namen „Themistokles“, geschrieben von nur wenigen Händen.\nWas legt dieser Fund über das Scherbengericht nahe?",
				"Scherben wurden vorab gefertigt – etwa für Kampagnen oder Schreibhilfe.",
				[
					["Dass Themistokles niemals wirklich gelebt hat und eine Erfindung ist.", "Die Scherben belegen gerade seine echte politische Rolle in Athen."],
					["Dass beim Scherbengericht stets jede Stimme spontan und ohne Einfluss entstand.", "Massenhaft vorbeschriftete Scherben zeigen zumindest organisierte Vorbereitung."],
				],
				"Der Fund belegt vorab beschriftete Scherben; ob Gegner damit Abstimmungen lenkten oder Schreibunkundigen halfen, bleibt historische Deutung.",
				"Unterscheide genau zwischen dem, was der Fund direkt zeigt, und möglichen Deutungen.",
			),
			choice(
				"b2",
				"Warum gilt Solon (594 v. Chr.) als wichtiger Wegbereiter, aber noch nicht als Vollender der attischen Demokratie?",
				"Er half Bauern, doch höchste Ämter blieben den Reichsten vorbehalten.",
				[
					["Weil Solon die Volksversammlung abschaffte und sich zum Pharao krönen ließ.", "Solon lehnte Alleinherrschaft gerade ab und stärkte die Versammlung."],
					["Weil Solon bereits Frauen und Sklaven in den Rat der 500 wählte.", "Frauen und Sklaven blieben in der gesamten Antike ausgeschlossen."],
				],
				"Solon ersetzte zwar Geburtsadel durch Vermögensklassen, doch echte Gleichheit der Bürger in Ämtern folgte erst später.",
				"Denk an Solons Einteilung nach Vermögen: Wer durfte die obersten Ämter bekleiden?",
			),
		],
		jobs: [
			"Erkläre kurz, was die Reformen von Solon (594) und Kleisthenes (508/507) veränderten.",
			"Beurteile das Scherbengericht: gerechter Schutz der Demokratie oder leicht missbrauchbar?",
		],
		starts: [
			"Solon (594 v. Chr.) veränderte Athen, indem er …",
			"Kleisthenes (508/507 v. Chr.) ging weiter und schuf …",
		],
		topic: "Aristokratie, Solon, Kleisthenes und Scherbengericht",
		note: "Schuldenfreiheit, 10 Phylen, Rat der 500, Ostrakismos.",
	},

	/* ---------- 3.5 Perserkriege & Ruderer ---------- */
	{
		id: "gg6-perserkriege-demokratie",
		span: [-500, -460],
		picture: persianWars,
		explore: {
			kind: "beats",
			calls: [
				"490 v. Chr.: Marathon",
				"480 v. Chr.: Salamis",
				"Athen führt den Seebund",
			],
			captions: [
				"Das riesige *Perserreich* grenzt an das kleine, zersplitterte Griechenland.",
				"*490 v. Chr.*: Schwer bewaffnete Fußsoldaten (*Hopliten*) besiegen ein persisches Heer bei *Marathon*.",
				"*480 v. Chr.*: In der Meerenge von *Salamis* besiegen die wendigen *Trieren* Athens die riesige persische Flotte!",
				"Nach dem Sieg übernimmt Athen die Führung im *Attischen Seebund* – gestützt auf seine Flotte und Ruderer.",
			],
		},
		finalLook: "2",
		hook: "Das kleine Griechenland gegen das riesige Perserreich! Klick dich durch die *Perserkriege*.",
		found: "Bei *Salamis* (480 v. Chr.) rettete die Flotte Athen – und gab den ärmeren *Ruderern* neues politisches Gewicht!",
		pieces: [
			{
				title: "David gegen Goliath: Die Perserkriege (490–479 v. Chr.)",
				look: "1",
				text: "Griechische Städte in Kleinasien erhoben sich gegen das gewaltige *Perserreich*; Athen half ihnen. 490 v. Chr. siegten Athens *Hopliten* bei *Marathon*, 480 v. Chr. zerschlug Athens Flotte bei *Salamis* die persische Übermacht.",
				chips: [
					[
						c("fire", "490: Marathon", "Hopliten siegen zu Land"),
						c("water", "480: Salamis", "Trieren siegen zur See"),
					],
				],
			},
			{
				title: "Hopliten und Theten (Ruderer)",
				picture: fighters,
				look: "0",
				text: "Ein *Hoplit* musste teure Bronze-Rüstung und Schild selbst bezahlen – das konnten nur wohlhabendere Bürger. Auf einer *Triere* (Kriegsschiff mit drei Ruderreihen) ruderten dagegen rund *170 ärmere Bürger* (*Theten*): Sie brauchten keine teure Rüstung, nur Kraft und Disziplin.",
				chips: [
					[
						c("earth", "Hoplit", "teure Rüstung · Landkampf"),
						c("water", "Thete (Ruderer)", "ohne Besitz · 170 je Schiff"),
					],
				],
			},
			{
				title: "Wie der Seesieg die Demokratie vorantrieb",
				look: "3",
				text: "Die *Theten* saßen zwar schon in der Volksversammlung, doch durch den Sieg von *Salamis* wurden Zehntausende Ruderer militärisch unverzichtbar. Ihr Selbstbewusstsein und politisches Gewicht wuchsen stark – so verlor der alte Adelsrat (Areopag) 462 v. Chr. seine Macht.",
				chips: [
					[
						c("people", "unverzichtbar", "Ruderer retten Athen"),
						c("law", "mehr Mitsprache", "Weg zur Blüte der Demokratie"),
					],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Vom Aufstand bis zur Stärkung der Demokratie",
				"Ordne die fünf Schritte der Perserkriege und ihrer politischen Folgen.",
				[
					["s1", "1.", "fire"],
					["s2", "2.", "earth"],
					["s3", "3.", "water"],
					["s4", "4.", "sun"],
					["s5", "5.", "law"],
				],
				[
					["um 500 v. Chr.: Griechische Städte in Kleinasien erheben sich gegen Persien.", "s1", "Damit begann der Konflikt mit dem Großkönig."],
					["490 v. Chr.: Athenische Hopliten besiegen die Perser bei Marathon.", "s2", "Zuerst siegte das Landheer bei Marathon."],
					["483 v. Chr.: Athen baut eine große Kriegsflotte aus Trieren.", "s3", "Zwischen beiden Zügen rüstete Athen zur See auf."],
					["480 v. Chr.: Die Flotte mit tausenden Theten siegt bei Salamis.", "s4", "Der Seesieg brachte die Wende."],
					["462 v. Chr.: Der alte Adelsrat verliert Macht, die Volksversammlung gewinnt Gewicht.", "s5", "Die unverzichtbaren Ruderer stärkten die Demokratie."],
				],
				"Genau! So hängen Kriegsverlauf und politische Mitsprache zusammen.",
			),
			place(
				"boxes",
				"Hoplit oder Ruderer (Thete)?",
				"Ordne jedes Merkmal dem passenden Kämpfer im antiken Athen zu.",
				[
					["hop", "Hoplit (Fußsoldat)", "earth"],
					["rud", "Ruderer / Thete (Flotte)", "water"],
				],
				[
					["kauft Bronzehelm, Panzer und Rundschild selbst", "hop", "Die schwere Ausrüstung war teuer."],
					["entscheidet die Landschlacht bei Marathon (490 v. Chr.)", "hop", "Bei Marathon kämpfte die Phalanx der Hopliten."],
					["gehört meist zu den ärmeren Bürgern ohne großen Landbesitz", "rud", "Theten waren die ärmste Bürgerklasse Athens."],
					["rudert in drei Reihen mit 170 Mann eine wendige Triere", "rud", "Trieren verlangten hunderte eingespielte Ruderer."],
					["gewinnt durch Salamis (480 v. Chr.) starkes politisches Gewicht", "rud", "Wer die Stadt rettet, fordert Mitsprache."],
				],
				"Stark unterschieden!",
				fighters,
				"0",
			),
			talk(
				"Nach dem Sieg von Salamis (480 v. Chr.)",
				"Ein Ruderer (Thete) kommt von seinem Schiff an Land und spricht mit einem reichen Adligen. Antworte als Thete!",
				"speaker",
				"plebeian",
				[
					[
						"Schön, dass ihr gerudert habt – aber die Politik im Rat überlasst besser weiter uns alten Adelsfamilien!",
						[
							["Wir Theten haben zu Zehntausenden Athen gerettet – deshalb gehört unsere Stimme voll in Politik und Ämter!", "Genau diese Forderung trieb den Ausbau der Demokratie voran!", true],
							["Du hast recht, arme Bürger sollten lieber gar nicht mehr zur Volksversammlung gehen.", "Gerade das Gegenteil geschah nach Salamis."],
						],
					],
					[
						"Und wie wollt ihr euch Zeit für ein politisches Amt leisten, wenn ihr täglich arbeiten müsst?",
						[
							["Mit einer Bezahlung für Ämter (Tagegelder), damit nicht nur Reiche mitentscheiden können!", "Treffer! Genau das führte Athen wenig später unter Perikles ein.", true],
							["Wir lassen einfach alle Schiffe verrotten und werden selbst Könige.", "Athen blieb eine Demokratie und stützte sich weiter auf seine Flotte."],
						],
					],
				],
				"Gegen tausende Ruderer in der Versammlung haben wir Adligen kein Gegenargument mehr.",
				"Klasse argumentiert! Du verstehst die historische Brücke von Salamis zu Perikles.",
			),
		],
		tip: "Wer ruderte die 200 Trieren?",
		slips: [
			"Reiche Bürger kämpften eher als Reiter oder Hopliten; an den Rudern saßen die ärmeren Theten.",
			"Der Perserkönig war ein Alleinherrscher – Athen verteidigte gerade seine Freiheit gegen ihn.",
		],
		practice: [
			choice(
				"p1",
				"Warum gelang der kleinen athenischen Flotte 480 v. Chr. bei *Salamis* der Sieg gegen die größere persische Flotte?",
				"In der engen Bucht rammten wendige Trieren die großen Perserschiffe.",
				[
					["Weil die persischen Schiffe im offenen Ozean durch Eisberge sanken.", "In der Ägäis gab es keine Eisberge."],
					["Weil Sparta alle 200 Trieren alleine ruderte und Athen nicht mitkämpfte.", "Den größten Teil der Flotte stellte und ruderte Athen selbst."],
				],
				"Die Enge vor Salamis nahm den Persern ihren Zahlenvorteil und spielte den schnellen Trieren in die Karten.",
				"Denke an die Meerenge von Salamis und die Beweglichkeit einer Triere.",
			),
			choice(
				"p2",
				"Was war eine *Triere*?",
				"ein schnelles griechisches Kriegsschiff mit drei Ruderreihen und Rammsporn",
				[
					["ein dreistöckiges Steinhaus auf der Akropolis von Athen", "Eine Triere war ein Kriegsschiff, kein Gebäude."],
					["eine besondere Bronzemünze für die Sieger in Olympia", "Trieren gehörten zur Seekriegsführung, nicht zu den Spielen."],
				],
				"Die Triere war das Rückgrat der athenischen Seemacht – gerudert von rund 170 freien Bürgern.",
				"Im Namen steckt „tri-“ für drei Reihen.",
			),
			tap(
				"p3",
				"Welche zwei Folgen hatten die Perserkriege für Athen?",
				[
					"Aufstieg Athens zur führenden Seemacht im Attischen Seebund",
					"wachsendes politisches Gewicht der ärmeren Bürger (Theten)",
					"Rückkehr Athens zu einer unbeschränkten Königsherrschaft",
					"dauerhafte Eingliederung Griechenlands ins Perserreich",
				],
				[0, 1],
				"Der Sieg machte Athen zur führenden Seemacht und stärkte die demokratische Mitsprache der Ruderer.",
				"Prüfe, was für Athen nach 480 v. Chr. tatsächlich wuchs.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Im Unterschied zu Athen blieb *Sparta* nach den Perserkriegen ein strenger Kriegerstaat unter Kontrolle weniger Vollbürger.\nWarum veränderte Salamis Athen so anders als Sparta?",
				"Athen brauchte arme Ruderer; Sparta blieb bei seiner kleinen Elite.",
				[
					["Weil Sparta gar nicht gegen die Perser gekämpft hat.", "Sparta kämpfte sehr wohl bei den Thermopylen und bei Plataiai."],
					["Weil Athen nach 480 v. Chr. alle ärmeren Bürger aus der Stadt auswies.", "Genau das Gegenteil: Athen brauchte die Theten dringend für die Flotte."],
				],
				"Militärische Bedeutung und politische Mitsprache hingen eng zusammen: Land-Elite in Sparta vs. Ruderer-Flotte in Athen.",
				"Vergleiche, auf welche Gruppen sich die Verteidigung in Athen und in Sparta stützte.",
			),
			choice(
				"b2",
				"Ein Historiker sagt: „Ohne die Ruderbänke von Salamis hätte der alte Adelsrat in Athen seine Macht viel länger behalten.“\nWelcher Zusammenhang stützt diese These?",
				"Wer die Stadt rettete, konnte glaubwürdig mehr Mitsprache fordern.",
				[
					["Die Ruderer erbeuteten bei Salamis die persische Krone und setzten sie dem Adel auf.", "Die Ruderer stärkten Volksversammlung und Gerichte, nicht den Adel."],
					["Die Adligen wanderten 480 v. Chr. geschlossen nach Ägypten aus.", "Die Adligen blieben in Athen, verloren aber schrittweise ihre Vorrechte."],
				],
				"Militärische Unverzichtbarkeit der Theten erhöhte ihr Selbstbewusstsein und den Druck auf Reformen gegen Adelsvorrechte.",
				"Verbinde den militärischen Einsatz der Theten mit ihrer politischen Forderung.",
			),
		],
		jobs: [
			"Erkläre den Zusammenhang zwischen Trieren-Flotte und dem politischen Aufstieg der Theten.",
			"Überlege, warum der Sieg von Salamis Athen anders veränderte als das Krieger-Sparta.",
		],
		starts: [
			"Für die 200 Trieren brauchte Athen …",
			"Weil die Theten die Stadt bei Salamis retteten, …",
		],
		topic: "Perserkriege, Trieren-Flotte und Aufstieg der Ruderer",
		note: "Salamis 480: Wer die Flotte rudert, redet politisch mit.",
	},

	/* ---------- 3.6 Attische Demokratie & Vergleich heute ---------- */
	{
		id: "gg6-attische-demokratie-perikles",
		span: [-460, -429],
		picture: assembly,
		explore: {
			kind: "beats",
			calls: [
				"Kinder bleiben zurück",
				"Frauen dürfen nicht mitstimmen",
				"Sklaven und Fremde bleiben außen vor",
				"Die Vollbürger stimmen ab!",
			],
			captions: [
				"Auf dem Hügel *Pnyx* in Athen versammeln sich Menschen zur *Volksversammlung* (*Ekklesia*).",
				"Kinder und Jugendliche haben noch kein Stimmrecht.",
				"*Frauen* sind politisch ausgeschlossen – sie dürfen auf der Pnyx nicht abstimmen.",
				"Auch *Sklaven* und zugezogene Fremde (*Metöken*) bleiben draußen.",
				"Nur erwachsene männliche *Vollbürger* heben die Hand – gut ein Achtel der Bevölkerung!",
			],
		},
		finalLook: "4",
		hook: "Wer darf im Athen des 5. Jh. v. Chr. abstimmen? Klick weiter und zähle, wer übrig bleibt!",
		found: "Athen erfand die *direkte Demokratie*, schloss aber Frauen, Fremde (*Metöken*) und Sklaven aus!",
		pieces: [
			{
				title: "Kriterienkatalog: Das Verfassungsschaubild lesen",
				picture: lots,
				look: "0",
				text: "Lies jedes Verfassungsschaubild in vier Schritten: Thema/Epoche klären, alle Organe & Besetzung (Wahl oder Los) nennen, Kontroll-Pfeile verfolgen – und prüfen, wer *ausgeschlossen* bleibt. In Athen wirkten vier Organe zusammen: *Volksversammlung* (*Ekklesia*), ausgeloster *Rat der 500*, *Volksgericht* und *10 gewählte Strategen*.",
				chips: [
					[
						c("law", "Volksversammlung", "Gesetze, Krieg, Frieden"),
						c("water", "Rat der 500", "gelost · bereitet vor"),
					],
					[
						c("earth", "Volksgericht", "geloste Richter"),
						c("fire", "10 Strategen", "gewählt · Heerführer"),
					],
				],
			},
			{
				title: "Losverfahren und Tagegelder unter Perikles",
				picture: lots,
				look: "0",
				text: "Damit Reiche keine Macht anhäuften, wurden fast alle Ämter *ausgelost* und auf ein Jahr begrenzt (nur Fachämter wie die 10 *Strategen* wurden gewählt). Unter *Perikles* halfen *Tagegelder*, damit auch arme Bürger Zeit für Ämter hatten.",
				chips: [
					[
						c("sun", "Losverfahren", "gleiche Chance für Bürger"),
						c("land", "Tagegeld", "ermöglicht Teilnahme Armer"),
					],
				],
			},
			{
				title: "Athen und heute im Vergleich",
				picture: twoKinds,
				look: "0",
				text: "Athen war eine *direkte Demokratie*: Vollbürger stimmten selbst über jedes Gesetz ab. Deutschland heute ist eine *repräsentative Demokratie* (gewählte Abgeordnete) – und erst heute gelten *allgemeines Wahlrecht* für Frauen und Männer sowie *Grundrechte* für alle ohne Sklaverei.",
				chips: [
					[
						c("people", "Athen", "direkt · nur männliche Bürger"),
						c("land", "Heute", "repräsentativ · alle ab 18"),
					],
				],
			},
		],
		rounds: [
			tune(
				"Wer darf entscheiden? Drei Epochen vergleichen",
				"Schalte zwischen Ägypten, Athen und heute um und löse die zwei Aufträge!",
				[
					{ id: "d", label: "Zeit", stops: ["Ägypten", "Athen (5. Jh. v. Chr.)", "Deutschland heute"] },
				],
				[0],
				([d]) =>
					[
						"Im Alten Ägypten entscheidet allein der Pharao.",
						"In Athen stimmen nur erwachsene männliche Vollbürger ab – Frauen, Metöken und Sklaven bleiben ausgeschlossen.",
						"Heute dürfen alle volljährigen Bürgerinnen und Bürger frei und gleich wählen.",
					][d],
				[
					[
						"Zeige, wie klein der Kreis der Stimmberechtigten im antiken Athen noch war.",
						([d]) => d === 1,
						"Wähle Athen (5. Jh. v. Chr.).",
					],
					[
						"Zeige den großen Unterschied zu unserer heutigen Demokratie.",
						([d]) => d === 2,
						"Schalte auf Deutschland heute.",
					],
				],
				"Stark! Ein Blick zeigt sofort, wie sehr sich das Wahlrecht erweitert hat.",
				{ picture: deciders },
			),
			place(
				"rows",
				"Die vier Organe der attischen Demokratie",
				"Ordne jedem Organ der athenischen Verfassung seine Hauptaufgabe zu.",
				[
					["ekk", "Volksversammlung (Ekklesia)", "law"],
					["rat", "Rat der 500", "water"],
					["ger", "Volksgericht", "earth"],
					["str", "10 Strategen", "fire"],
				],
				[
					["alle Vollbürger beschließen direkt Gesetze, Krieg und Frieden", "ekk", "Die Ekklesia war das oberste Entscheidungsorgan."],
					["ausgeloste Bürger bereiten Anträge für die Versammlung vor", "rat", "Der Rat der 500 lenkte die laufenden Geschäfte."],
					["große Gruppen ausgeloster Bürger fällen Gerichtsurteile", "ger", "Es gab keine Berufsrichter, sondern Laienrichter."],
					["gewählte Fachleute führen Flotte und Heer an", "str", "Für militärisches Können verließ man sich auf Wahlen statt Los."],
				],
				"Alle vier Organe sitzen perfekt!",
			),
			place(
				"boxes",
				"Athen damals, Deutschland heute oder beides?",
				"Sortiere jedes Merkmal sauber ein.",
				[
					["athen", "nur in Athen", "earth"],
					["beide", "in beiden", "sun"],
					["heute", "nur heute", "land"],
				],
				[
					["Fast alle politischen Ämter werden durch das Los verteilt.", "athen", "Bei uns wird gewählt, nicht gelost."],
					["Sklaverei besteht, Frauen und Fremde haben kein Wahlrecht.", "athen", "Diese Ausgrenzung widerspricht unseren Grundrechten."],
					["Die Mehrheit entscheidet nach offener Debatte.", "beide", "Mehrheitsprinzip und Meinungsstreit verbinden beide."],
					["Gewählte Abgeordnete beschließen im Parlament die Gesetze.", "heute", "Heute haben wir eine repräsentative Demokratie."],
					["Frauen und Männer wählen gleichberechtigt und geheim.", "heute", "In Athen stimmte man offen per Handzeichen ab – und ohne Frauen."],
				],
				"Hervorragend verglichen!",
				twoKinds,
				"0",
			),
		],
		tip: "Zähle genau: Wer fehlte alles auf der Pnyx, als die Hände gehoben wurden?",
		slips: [
			"Die Strategen wurden gerade gewählt – Frauen waren von Rat und Versammlung ausgeschlossen.",
			"Nur ein kleiner Teil der Einwohner Attikas zählte als vollberechtigte männliche Bürger.",
		],
		practice: [
			choice(
				"p1",
				"Warum wurden die 10 *Strategen* in Athen gewählt, während fast alle anderen Ämter ausgelost wurden?",
				"Für Heer und Flotte brauchte man besonderes militärisches Fachwissen.",
				[
					["Weil es in Athen nicht genügend Lostafeln für zehn weitere Namen gab.", "An Losgeräten mangelte es nicht – es ging um Fachwissen."],
					["Weil nur Sklaven und Metöken für das Amt des Strategen zugelassen waren.", "Strategen mussten athenische Vollbürger sein."],
				],
				"Wo besondere Sachkenntnis lebenswichtig war (Heerführung), setzte Athen auf Wahl und Wiederwahl statt Zufall.",
				"Überlege, was passieren könnte, wenn man einen Feldherrn einfach auslost.",
			),
			choice(
				"p2",
				"Welchen Zweck hatten die unter *Perikles* eingeführten *Tagegelder* (Diäten)?",
				"Sie glichen den Verdienstausfall aus, damit auch ärmere Bürger Ämter übernehmen konnten.",
				[
					["Sie waren eine Strafe, die jeder Bürger für den Besuch der Versammlung zahlen musste.", "Tagegelder wurden ausgezahlt, nicht als Strafe eingezogen."],
					["Damit bezahlten reiche Bürger fremde Söldner, damit diese für sie abstimmen.", "Jeder Bürger stimmte selbst ab – Tagegeld sicherte die eigene Teilnahme."],
				],
				"Ohne Entschädigung hätten Handwerker und Ruderer kein Amt für ein ganzes Jahr annehmen können.",
				"Frag dich, wovon ein armer Handwerker lebt, wenn er einen Tag lang im Rat arbeitet.",
			),
			tap(
				"p3",
				"Welche zwei Unterschiede trennen unsere moderne Demokratie von der *attischen Demokratie*?",
				[
					"Bei uns wählen Frauen und Männer gleichberechtigt, und Sklaverei ist verboten.",
					"Bei uns beschließen gewählte Abgeordnete Gesetze (repräsentative Demokratie).",
					"In Athen gab es gar keine Volksversammlung und keine Abstimmungen.",
					"Heute werden alle Minister und Richter per Los bestimmt.",
				],
				[0, 1],
				"Allgemeines gleiches Wahlrecht, Grundrechte ohne Sklaverei und repräsentative Parlamente unterscheiden heutige Demokratien von Athen.",
				"Prüfe, was heute gilt und im antiken Athen ganz anders war.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Im 5. Jh. v. Chr. lebten in Attika schätzungsweise 300 000 Menschen, doch nur rund 40 000 waren männliche Vollbürger.\nWelchen Anteil machten die stimmberechtigten Bürger ungefähr aus?",
				"knapp ein Siebtel bis ein Achtel der Gesamtbevölkerung",
				[
					["etwa die Hälfte aller Einwohnerinnen und Einwohner Attikas", "40 000 von 300 000 ist deutlich weniger als 150 000."],
					["rund drei Viertel aller Menschen in der gesamten Polis", "Die große Mehrheit (Frauen, Kinder, Metöken, Sklaven) durfte nicht abstimmen."],
				],
				"40 000 von 300 000 sind etwa 13 % (gut ein Achtel) – das zeigt deutlich die Grenzen der antiken „Volksherrschaft“.",
				"Teile 300 000 im Kopf grob durch 40 000.",
			),
			choice(
				"b2",
				"In der Ekklesia stimmten die Bürger offen per Handzeichen ab.\nWarum schützen heutige Demokratien dagegen die *geheime Wahl*?",
				"Damit niemand wegen seiner Stimme unter Druck gerät.",
				[
					["Damit niemand jemals erfährt, welche Partei die meisten Stimmen gewonnen hat.", "Das Gesamtergebnis ist öffentlich – nur die einzelne Stimme bleibt geheim."],
					["Weil geheime Stimmzettel schneller ausgezählt werden als erhobene Hände.", "Es geht um die Freiheit der Wahlentscheidung, nicht ums Tempo beim Zählen."],
				],
				"Bei offener Abstimmung können mächtige Nachbarn oder Arbeitgeber Druck ausüben; geheime Wahlen sichern freie Entscheidungen.",
				"Stell dir vor, dein Chef oder ein mächtiger Nachbar sieht sofort, wofür du stimmst.",
			),
		],
		jobs: [
			"Erkläre am Verfassungsschaubild, wie Ekklesia, Rat der 500, Gerichte und Strategen zusammenwirkten.",
			"Beurteile die attische Demokratie aus heutiger Sicht: Was beeindruckt, was müssen wir kritisieren?",
		],
		starts: [
			"Im Schaubild sieht man vier Organe der attischen Demokratie: …",
			"Bewundernswert für jene Zeit ist …, aber aus heutiger Sicht müssen wir kritisieren, dass …",
		],
		topic: "Attische Demokratie, Verfassungsschaubild und Vergleich heute",
		note: "Direkte Demokratie mit Los – aber ohne Frauen, Metöken, Sklaven.",
	},
];
