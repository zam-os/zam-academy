// Lernbereich 2: the earth in space, its movements, its life and its age.
import { ages, forest, habitable, planets, satellites, shells, zoom } from "../scenes/space";
import { dayNight, HALVES, SEASONS, seasonAt, seasons } from "../scenes/sun";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mark, place, spot, tap, tune, type } from "./make";

const home: StudioLesson = {
	id: "geo-sonnensystem",
	picture: zoom,
	explore: {
		kind: "slide",
		from: "ganz nah",
		to: "sehr weit weg",
		label: "Abstand vom Ausgangspunkt",
		stops: [
			"Das ist die *Erde*, unser Planet.",
			"Um die Erde kreist der *Mond*.",
			"Acht Planeten kreisen um die *Sonne*: das *Sonnensystem*.",
			"Unser Sonnensystem ist ein winziger Teil der *Milchstraße*.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Flieg hinaus ins Weltall! Wie klein wird unsere *Erde*?",
	found: "Mond, Planet, Stern, Galaxie: Jedes Mal wird der Raum *unvorstellbar größer*.",
	pieces: [
		{
			title: "Stern, Planet, Mond",
			text: "Die *Sonne* ist ein *Stern*: Sie leuchtet selbst. *Planeten* kreisen um sie, *Monde* kreisen um Planeten. Erde und Mond leuchten nicht, sie werden beleuchtet.",
			look: "2",
			chips: [[c("sun", "leuchtet selbst", "Stern"), c("water", "kreist um die Sonne", "Planet"), c("plain", "kreist um einen Planeten", "Mond")]],
		},
		{
			title: "Acht Planeten",
			text: "Von innen nach außen: Merkur, Venus, *Erde*, Mars, Jupiter, Saturn, Uranus, Neptun. Dazwischen fliegen kleine Gesteinsbrocken: *Asteroiden*.",
			look: "namen",
			picture: planets,
		},
		{
			title: "Ein Bild lügt beim Maßstab",
			text: "Das ganze Sonnensystem liegt in der *Milchstraße*, einer *Galaxie* aus sehr vielen Sternen. Keine Buchseite zeigt *Größen und Abstände* zugleich richtig.",
			look: "3",
		},
	],
	rounds: [
		spot(
			"Planeten finden",
			"Zähle von der Sonne aus. Größen und Abstände stimmen hier nicht.",
			"0",
			[["merkur", 150, 200, "erster Planet, ganz nah an der Sonne", 26], ["erde", 262, 200, "dritter Planet, blau und grün", 30], ["mars", 320, 200, "vierter Planet, rötlich", 26], ["jupiter", 420, 200, "fünfter Planet, der größte, mit Streifen", 60], ["saturn", 556, 200, "sechster Planet mit breitem Ring", 60], ["neptun", 744, 200, "achter Planet, tiefblau, ganz außen", 40]],
			[
				["Unser Planet: der dritte.", "erde", "Zähle von links: Merkur, Venus, …"],
				["Der größte Planet: Jupiter.", "jupiter", "Suche die größte Kugel mit Streifen."],
				["Er ist am weitesten weg: Neptun.", "neptun", "Neptun ist der achte Planet, ganz rechts."],
				["Er hat einen breiten Ring: Saturn.", "saturn", "Suche die Kugel mit dem Ring."],
			],
			"Du kennst dich im Sonnensystem aus!",
			planets,
		),
		place(
			"rows",
			"Was ist was?",
			"Lege zu jeder Beschreibung das passende Objekt.",
			[["s", "Stern", "sun"], ["p", "Planet", "water"], ["m", "Mond", "plain"], ["g", "Galaxie", "people"]],
			[
				["die Sonne", "s", "Sie leuchtet selbst."],
				["der Saturn", "p", "Er kreist um die Sonne."],
				["der Begleiter der Erde", "m", "Er kreist um einen Planeten."],
				["die Milchstraße", "g", "Sie besteht aus sehr vielen Sternen."],
			],
			"Vier Arten von Himmelsobjekten, sauber getrennt!",
		),
		place(
			"steps",
			"Deine Adresse im Weltall",
			"Beginne beim Kleinsten.",
			[["1", "1. am kleinsten", "people"], ["2", "2.", "water"], ["3", "3.", "sun"], ["4", "4. am größten", "plain"]],
			[
				["dein Schulort", "1", "Nichts in der Liste ist kleiner."],
				["die Erde", "2", "Auf ihr liegt dein Schulort."],
				["das Sonnensystem", "3", "Dazu gehören Sonne und acht Planeten."],
				["die Milchstraße", "4", "In ihr liegt unser Sonnensystem."],
			],
			"Falls dir ein Außerirdischer schreiben will!",
		),
	],
	tip: "Welches der drei macht sein Licht selbst?",
	slips: ["Die Erde wird von der Sonne beleuchtet.", "Der Mond wirft nur Sonnenlicht zurück."],
	practice: [
		tap("t1", "Tippe auf alle *Planeten*.", ["Mars", "Sonne", "Venus", "Mond", "Jupiter"], [0, 2, 4], "Mars, Venus und Jupiter kreisen um die Sonne.", "Planeten kreisen um die Sonne."),
		type("w1", "Der wievielte Planet von der Sonne aus ist die Erde? Der …", ["dritte", "3.", "3", "drei"], "Merkur, Venus, Erde: Sie ist der dritte Planet.", "Zähle Merkur, Venus und so weiter."),
	],
	bonus: [
		bonusType("flug", "Eine Sonde startet bei der Erde und fliegt nach außen. Sie überquert erst die Bahn des Mars, dann noch zwei Planetenbahnen. Zu welchem Planeten gehört die letzte der drei Bahnen?",
			["Saturn", "Saturnbahn", "Saturns", "die Saturnbahn", "die Bahn des Saturn", "die Bahn des Saturns"], "Saturn kommt zuletzt. Von der Erde aus folgen nach außen Mars, Jupiter und Saturn.",
			"Suche den Mars in der Reihenfolge von innen nach außen. Zähle von dort zwei Bahnen weiter."),
		choice("begleiter", "Im Modell kreist Planet A um die Sonne. Körper B kreist um A. Welche Erklärung passt zu den Bahnen und zum Licht?",
			"Planet A und sein Mond B werfen Licht zurück.",
			[
				["A leuchtet selbst, weil ein Mond um ihn kreist.", "Ein Begleiter macht aus seinem Planeten keinen Stern."],
				["B ist ein zweiter Planet, weil er mit A um die Sonne reist.", "Achte darauf, um welchen Körper B im Modell direkt kreist."],
			], "A ist ein Planet und B sein Mond, weil B um A kreist. Beide werfen Licht der Sonne zurück. Die Sonne leuchtet selbst."),
	],
	jobs: ["Ordne Sonne, Erde, Erdmond und Milchstraße ein. Wie hängen sie zusammen?", "Auf einer Zeichnung sind Erde und Sonne fast gleich groß. Wie liest du sie richtig?"],
	starts: ["Die Sonne ist …", "Die Erde kreist …", "Das alles liegt in …"],
	topic: "Erde, Sonnensystem und Milchstraße",
	note: "Unsere Adresse: Erde, Sonnensystem, Milchstraße.",
};

const MONTH: Control = { id: "m", label: "Monat", stops: SEASONS.map(([month]) => month) };
const HALF: Control = { id: "h", label: "Ort", stops: ["Bayern", "Süden von Südamerika"] };
const readYear = ([m, h]: number[]): string => {
	const { name, day } = seasonAt(m, h);
	return `${SEASONS[m][0]}: Hier ist *${name}*. Es ist etwa *${day} Stunden* hell.`;
};
const moving: StudioLesson = {
	id: "geo-erdbewegungen",
	picture: dayNight,
	explore: {
		kind: "slide",
		from: "6 Uhr",
		to: "3 Uhr nachts",
		label: "Uhrzeit in Bayern",
		stops: [
			"*6 Uhr*: Die Nadel kommt aus dem Schatten ins Licht.",
			"*9 Uhr*: Bayern liegt auf der Tagseite.",
			"*12 Uhr*: Bayern zeigt zur Sonne. Es ist Mittag.",
			"*15 Uhr*: Die Erde dreht sich weiter nach Osten.",
			"*18 Uhr*: Bayern dreht sich in den Schatten.",
			"*21 Uhr*: Bayern liegt auf der Nachtseite.",
			"*0 Uhr*: Bayern zeigt von der Sonne weg.",
			"*3 Uhr*: Bald wird es wieder hell.",
		],
		goal: 6,
	},
	finalLook: "2",
	hook: "Dreh die Erde einmal um sich selbst! Wann ist es in Bayern *dunkel*?",
	found: "Die Sonne bleibt links stehen. *Die Erde dreht sich*, darum wechseln Tag und Nacht.",
	pieces: [
		{
			title: "Drehung: Tag und Nacht",
			text: "Die Erde dreht sich in etwa *24 Stunden* einmal um ihre *Achse*, von Westen nach Osten. Die beleuchtete Seite hat *Tag*, die andere *Nacht*.",
			look: "frei",
		},
		{
			title: "Umlauf: ein Jahr",
			text: "In etwa *einem Jahr* wandert die Erde um die Sonne. Dabei steht die Erdachse *schräg*: um etwa *23,5°* gegen die Senkrechte geneigt. Sie zeigt immer in dieselbe Richtung.",
			look: "m1 h0",
			picture: seasons,
		},
		{
			title: "Im Juni ist im Süden Winter",
			text: "Im Juni neigt sich der *Norden* zur Sonne: lange Tage, steile Strahlen, *Sommer*. Der Süden ist weggeneigt: Winter. Der *Abstand* zur Sonne ist für beide fast gleich.",
			look: "m1 h1",
			picture: seasons,
		},
	],
	rounds: [
		spot(
			"Welcher Ort ist gemeint?",
			"Die Erde dreht sich in Pfeilrichtung. Tippe auf den passenden Punkt.",
			"frei",
			[["mittag", ...HALVES.mittag, "Ort ganz links, der Sonne zugewandt", 32], ["nacht", ...HALVES.nacht, "Ort ganz rechts, auf der dunklen Seite", 32], ["abend", ...HALVES.abend, "Ort vorn in der Mitte, an der Schattengrenze", 32], ["morgen", ...HALVES.morgen, "Ort oben hinter dem Nordpol, an der Schattengrenze", 32]],
			[
				["Hier läutet es zur Mittagspause.", "mittag", "Mittags zeigt ein Ort genau zur Sonne."],
				["Hier schlafen alle: Mitternacht.", "nacht", "Um Mitternacht zeigt ein Ort genau von der Sonne weg."],
				["Hier geht gleich die Sonne unter.", "abend", "Der Pfeil führt diesen Ort vom Licht in den Schatten."],
				["Hier geht gleich die Sonne auf.", "morgen", "Dieser Ort kommt aus dem Schatten ins Licht."],
			],
			"Du liest die Tageszeit am Globus ab!",
		),
		tune(
			"Schicke die Erde durchs Jahr",
			"Wähle Monat und Ort. Achte darauf, wie steil der Strahl auftrifft.",
			[MONTH, HALF],
			[0, 0],
			readYear,
			[
				["Mach Sommer in Bayern!", ([m, h]) => h === 0 && m === 1, "Im Sommer neigt sich der Norden zur Sonne: Probiere Juni."],
				["Mach Winter in Bayern!", ([m, h]) => h === 0 && m === 3, "Im Winter fällt der Strahl flach ein: Probiere Dezember."],
				["Mach Sommer im Süden von Südamerika!", ([m, h]) => h === 1 && m === 3, "Dort ist es umgekehrt: Sommer ist, wenn bei uns Winter ist."],
			],
			"Nord und Süd haben immer die gegenteilige Jahreszeit!",
			{ picture: seasons },
		),
		place(
			"boxes",
			"Drehung oder Umlauf?",
			"Welche Bewegung der Erde steckt dahinter?",
			[["d", "Drehung um die Achse", "water"], ["u", "Umlauf mit schräger Achse", "sun"]],
			[
				["Nach der Nacht wird es wieder hell.", "d", "Das passiert jeden Tag."],
				["Die Sonne scheint über den Himmel zu wandern.", "d", "Das siehst du an einem einzigen Tag."],
				["Im Juni sind unsere Tage lang.", "u", "Das ändert sich im Lauf eines Jahres."],
				["Australien feiert Weihnachten im Sommer.", "u", "Hier geht es um die Jahreszeit."],
				["In Japan ist Abend, wenn bei uns Vormittag ist.", "d", "Hier geht es um die Tageszeit."],
			],
			"Tageszeit und Jahreszeit haben verschiedene Ursachen!",
		),
	],
	tip: "Die Achse steht schräg, aber nur ein wenig. Denk an den Globus im Klassenzimmer.",
	slips: ["Bei 90° würde die Achse in der Bahnebene liegen.", "Ohne Neigung gäbe es keine Jahreszeiten."],
	practice: [
		choice("c1", "Wie lange braucht die Erde für eine Drehung um sich selbst?", "etwa 24 Stunden", [["etwa einen Monat", "So lange braucht ungefähr der Mond um die Erde."], ["etwa ein Jahr", "So lange braucht sie um die Sonne."]], "Eine Drehung ergibt einen Tag und eine Nacht.", "Denk an Tag und Nacht."),
		tap("t1", "Was gilt im *Juni* in Bayern?", ["Die Tage sind lang.", "Die Strahlen fallen steil ein.", "Der Norden ist weggeneigt."], [0, 1], "Der Norden neigt sich zur Sonne: lange Tage, steile Strahlen.", "Im Juni beginnt bei uns der Sommer."),
	],
	bonus: [
		bonusType("w1", "In Bayern ist Herbst. Welche Jahreszeit hat gerade Australien?",
			["Frühling", "Frühjahr"], "In Australien ist Frühling. Wegen der schrägen Erdachse werden die Tage im Süden länger, während sie bei uns im Herbst kürzer werden.",
			"Australien liegt auf der Südhalbkugel. Dort endet gerade der Winter, wenn bei uns der Sommer endet."),
		choice("erdmodell", "Du lässt eine Modell-Erde mit *aufrechter Achse* um die Lampe laufen und sich drehen. Was passiert in Bayern bei gleichbleibendem Abstand zur Lampe?",
			"Tag und Nacht wechseln, die Tageslänge bleibt gleich.",
			[
				["Die Tageslänge wechselt, weil die Erde um die Lampe läuft.", "Prüfe, ob sich der Norden auf dieser Bahn einmal stärker zum Licht neigt."],
				["Es bleibt immer Tag, weil die Achse nicht mehr geneigt ist.", "Drehe die Kugel. Bleibt Bayern dabei auf der hellen Seite?"],
			], "Tag und Nacht wechseln durch die Drehung. Ohne Neigung wird Bayern auf der ganzen Bahn täglich gleich lange beleuchtet."),
	],
	jobs: ["Erkläre: Bei uns ist Sommer, in Australien Winter. Wie kann das sein?", "Jemand sagt: Im Sommer ist die Erde näher an der Sonne. Prüfe das."],
	starts: ["Die Erdachse steht …", "Im Juni neigt sich …", "Darum treffen die Strahlen …"],
	topic: "Tag und Nacht, Sommer und Winter",
	note: "Die Erde dreht sich und nimmt Bayern mit.",
};

const FAR: Control = { id: "a", label: "Abstand zur Sonne", stops: ["sehr nah", "mittel", "sehr weit"] };
const AIR: Control = { id: "l", label: "Lufthülle", stops: ["keine", "passend", "sehr dicht"] };
const readPlanet = ([a, l]: number[]): string =>
	a === 2
		? "So weit weg kommt wenig Sonnenenergie an. Wasser ist *gefroren*."
		: l === 2
			? "Die dichte Lufthülle hält sehr viel *Wärme* fest. Es wird viel zu heiß."
			: a === 0
				? "So nah an der Sonne ist es viel zu heiß. Das Wasser *verdampft*."
				: l === 0
					? "Der Abstand passt. Aber ohne *Lufthülle* bleibt kein Wasser flüssig. So ist es auf dem Mond."
					: "Beides passt zusammen: *Flüssiges Wasser* ist möglich!";
const alive: StudioLesson = {
	id: "geo-leben",
	picture: habitable,
	explore: { kind: "tune", controls: [FAR, AIR], start: [0, 0], read: readPlanet, goal: ([a, l]) => a === 1 && l === 1 },
	finalLook: "a1 l1",
	hook: "Baue einen Planeten, auf dem es *flüssiges Wasser* geben kann!",
	found: "Der richtige Abstand allein genügt nicht. Erst *mehrere Bedingungen zusammen* machen Leben möglich.",
	pieces: [
		{
			title: "Drei Dinge zusammen",
			text: "Leben, wie wir es kennen, braucht *flüssiges Wasser*, *Energie* und *passende Temperaturen*. Energie liefert die Sonne: Pflanzen wachsen mit ihrem Licht.",
			look: "a1 l1",
			chips: [[c("water", "Wasser"), c("sun", "Energie"), c("fire", "Temperatur")]],
		},
		{
			title: "Die Lufthülle",
			text: "Die *Atmosphäre* enthält wichtige *Gase*, hält *Wärme* und fängt einen Teil der schädlichen *Strahlung* ab. Eine zu dichte Hülle macht einen Planeten aber viel zu heiß.",
			look: "a1 l2",
		},
		{
			title: "Hinweis oder Beweis?",
			text: "Findet eine Sonde *Eis*, ist das ein spannender *Hinweis*. Bewiesen ist damit kein Leben. Bisher kennen wir nur einen belebten Planeten: *unsere Erde*.",
			look: "a2 l0",
		},
	],
	rounds: [
		tune(
			"Drei fremde Welten",
			"Stell den Planeten so ein, wie es verlangt wird.",
			[FAR, AIR],
			[1, 1],
			readPlanet,
			[
				["Hier ist alles Wasser gefroren.", ([a]) => a === 2, "Schieb den Planeten weit weg von der Sonne."],
				["Gleicher Abstand wie die Erde, trotzdem kein Meer.", ([a, l]) => a === 1 && l !== 1, "Lass den Abstand auf „mittel“ und ändere die Lufthülle."],
				["Hier kann es Meere geben.", ([a, l]) => a === 1 && l === 1, "Abstand und Lufthülle müssen beide passen."],
			],
			"Eine einzige Bedingung reicht nie!",
		),
		place(
			"boxes",
			"Wofür ist das gut?",
			"Ordne zu, was den Lebewesen auf der Erde hilft.",
			[["w", "Wasser", "water"], ["s", "Sonne", "sun"], ["l", "Lufthülle", "plain"]],
			[
				["Fische leben darin.", "w", "Fische schwimmen in Meeren, Flüssen und Seen."],
				["Du trinkst es jeden Tag.", "w", "Ohne Trinken hältst du nicht lange durch."],
				["Pflanzen wachsen mit ihrem Licht.", "s", "Licht kommt von einem Stern."],
				["Sie enthält Sauerstoff zum Atmen.", "l", "Du atmest Luft ein."],
				["Sie hält einen Teil der Strahlung ab.", "l", "Sie umgibt die Erde wie ein Schutz."],
			],
			"Alles greift ineinander!",
		),
		mark(
			"notes",
			"Welche Schlagzeile stimmt?",
			"Eine Sonde hat auf einem fernen Mond Eis gefunden. Tippe auf die Sätze, die man *belegen* kann.",
			[
				["Dort gibt es gefrorenes Wasser.", "Das hat die Sonde gemessen.", true],
				["Dort leben Außerirdische!", "Eis ist kein Lebewesen. Das ist nicht belegt."],
				["Forscher wollen genauer nachsehen.", "Ein Hinweis führt zu weiteren Untersuchungen.", true],
				["Bald ziehen wir dort ein!", "Davon weiß die Sonde nichts."],
			],
			"Du trennst Hinweis und Wunsch!",
		),
	],
	tip: "Suche die Antwort, in der mehrere Bedingungen vorkommen.",
	slips: ["Merkur ist aus Gestein und trotzdem kein Ort für Leben.", "Der Mond ist gleich weit weg wie die Erde und hat kein Meer."],
	practice: [
		tap("t1", "Was braucht Leben, wie wir es kennen?", ["flüssiges Wasser", "einen Ring", "Energie", "passende Temperaturen"], [0, 2, 3], "Wasser, Energie und Temperatur müssen zusammenpassen.", "Was brauchen Pflanzen und Tiere?"),
		choice("c1", "Was tut die Lufthülle der Erde?", "Sie hält Wärme und fängt einen Teil der Strahlung ab.", [["Sie erzeugt das Sonnenlicht.", "Licht erzeugt die Sonne selbst."], ["Sie hält den Mond fest.", "Mit dem Mond hat die Luft nichts zu tun."]], "Ohne Lufthülle wären die Tage sehr heiß und die Nächte eiskalt.", "Denk an eine Decke und einen Schirm."),
	],
	bonus: [
		choice("eisfund", "Eine Sonde misst Sonnenlicht und findet Wassereis. Welche Meldung bleibt bei den Messungen?",
			"Es gibt Energie und gefrorenes Wasser. Ob Wasser dort flüssig bleibt, ist offen.",
			[
				["Wo Licht auf Eis trifft, gibt es auch flüssiges Wasser.", "Weißt du, wie warm es an der Fundstelle wird?"],
				["Das Eis zeigt, dass es dort früher Leben gab.", "Wassereis kann auch ohne Lebewesen entstehen."],
			], "Licht liefert Energie und das Eis ist gefrorenes Wasser. Ob es flüssiges Wasser gibt, zeigen die Messungen nicht. Dafür fehlen Angaben zu den Bedingungen."),
		bonusTap("vergleich", "Im Modell kannst du den Abstand zum Stern und die Lufthülle ändern. Welche zwei Planeten zeigen dir, wie allein die Lufthülle die Temperatur verändert?",
			["A liegt nah am Stern und hat keine Lufthülle.", "B hat einen mittleren Abstand und keine Lufthülle.", "C liegt weit weg und hat eine sehr dichte Lufthülle.", "D hat einen mittleren Abstand und eine sehr dichte Lufthülle."],
			[1, 3], "Vergleiche B und D. Beide liegen in mittlerer Entfernung, aber B hat keine Lufthülle und D eine sehr dichte. Bei anderem Abstand würde sich auch die zugeführte Sonnenenergie ändern.",
			"Welche andere Einstellung im Modell verändert die Temperatur ebenfalls? Halte sie gleich."),
	],
	jobs: ["Erkläre drei Bedingungen, die Leben auf der Erde möglich machen.", "Eine Sonde findet Eis. Darf in der Zeitung „Leben gefunden“ stehen? Prüfe."],
	starts: ["Lebewesen brauchen …", "Die Sonne liefert …", "Die Lufthülle …"],
	topic: "Warum es auf der Erde Leben gibt",
	note: "Abstand und Lufthülle müssen beide passen.",
};

const orbit: StudioLesson = {
	id: "geo-satelliten",
	picture: satellites,
	explore: {
		kind: "choose",
		options: [
			{ text: "Wetter", say: "Der Satellit fotografiert *Wolken*. So erkennt man einen Sturm früh." },
			{ text: "Navigation", say: "Satelliten senden Signale. Dein Handy berechnet daraus deinen *Standort*." },
			{ text: "Verbindung", say: "Der Satellit gibt *Nachrichten* und Fernsehbilder über weite Strecken weiter." },
			{ text: "Wald", say: "Alte und neue Bilder zeigen, wo *Wald* verschwunden ist." },
		],
	},
	finalLook: "4",
	hook: "Gib dem *Satelliten* einen Auftrag! Was kann er für uns tun?",
	found: "Satelliten sehen große Gebiete auf einmal, *immer wieder*. So werden Veränderungen sichtbar.",
	pieces: [
		{
			title: "Was ist ein Satellit?",
			text: "Ein künstlicher *Satellit* ist von Menschen gebaut und kreist auf einer *Umlaufbahn* um die Erde. Er hilft bei Wetter, Navigation und Verbindung.",
			look: "2",
		},
		{
			title: "Bilder vergleichen",
			text: "*Erdbeobachtung* zeigt, wie sich Wolken oder Wälder verändern. Jedes Bild hat ein *Datum*, einen *Ausschnitt* und eine *Messmethode*. Darauf achtest du beim Vergleich.",
			look: "4",
		},
		{
			title: "Risiken",
			text: "Ein Start kann *scheitern*. Bei Zusammenstößen entsteht *Weltraumschrott*. Darum gehört zu jeder Mission ein Plan für ihr *Ende*, ohne neue Trümmer.",
			look: "schrott",
		},
	],
	rounds: [
		spot(
			"Was hat sich verändert?",
			"Zwei Satellitenbilder, derselbe Wald. Tippe rechts auf die Veränderung.",
			"0",
			[["see", 706, 306, "rechtes Bild: blauer See unten rechts", 44], ["kahl", 648, 216, "rechtes Bild: braune, kahle Stelle in der Mitte", 48], ["jung", 494, 100, "rechtes Bild: helle, junge Bäume oben links", 54], ["weg", 484, 270, "rechtes Bild: hellbraunes Band", 34]],
			[
				["Hier wurde Wald gefällt.", "kahl", "Suche eine braune Fläche, auf der links noch Bäume stehen."],
				["Hier wächst neuer Wald nach.", "jung", "Links ist die Stelle kahl, rechts hellgrün."],
				["Hier wurde ein Weg gebaut.", "weg", "Suche das helle Band, das links fehlt."],
				["Hier ist alles gleich geblieben.", "see", "Wasser siehst du auf beiden Bildern an derselben Stelle."],
			],
			"So arbeiten Forscherinnen und Forscher mit Satellitenbildern!",
			forest,
		),
		place(
			"boxes",
			"Nutzen, Risiko, Verantwortung",
			"Beurteile eine Mission. Ordne zu.",
			[["n", "Nutzen", "land"], ["r", "Risiko", "fire"], ["v", "Verantwortung", "people"]],
			[
				["Stürme früh erkennen", "n", "Das hilft vielen Menschen."],
				["Waldflächen über Jahre vergleichen", "n", "Das liefert wichtige Daten."],
				["Die Rakete explodiert beim Start.", "r", "Hier geht etwas schief."],
				["Ein Zusammenstoß erzeugt Trümmer.", "r", "Hier geht etwas schief."],
				["Das Ende der Mission vorher planen", "v", "Das verhindert neuen Weltraumschrott."],
			],
			"Du beurteilst eine Mission von allen Seiten!",
		),
		place(
			"steps",
			"Drei Folien für deinen Vortrag",
			"Du stellst eine Mission vor. Was kommt auf welche Folie?",
			[["1", "Folie 1", "map"], ["2", "Folie 2", "land"], ["3", "Folie 3", "fire"]],
			[
				["Ziel und Untersuchungsgebiet", "1", "Zuerst muss die Klasse wissen, worum es geht."],
				["Daten, Bilder und Nutzen", "2", "Erst das Ziel, dann die Ergebnisse."],
				["Risiken und Ende der Mission", "3", "Der kritische Blick kommt zum Schluss."],
			],
			"Dein Vortrag hat einen roten Faden!",
		),
	],
	tip: "Ein Satellit kann beobachten. Vorhersagen und Retten kann er nicht allein.",
	slips: ["Erdbeben lassen sich nicht auf den Tag genau vorhersagen.", "Ein Satellit misst, er räumt keine Gefahren weg."],
	practice: [
		tap("t1", "Wobei helfen Satelliten?", ["Wetterbericht", "Haare föhnen", "Standort finden", "Wälder beobachten"], [0, 2, 3], "Wetter, Standort und Wälder: Das alles geht von oben.", "Was braucht einen Blick von oben oder ein Signal?"),
		choice("c1", "Was ist *Weltraumschrott*?", "Trümmer und alte Teile auf Umlaufbahnen", [["Steine auf dem Mond", "Mondsteine kreisen nicht um die Erde."], ["Sternschnuppen", "Sternschnuppen sind verglühende Körnchen aus dem All."]], "Kaputte Satelliten und Raketenteile fliegen weiter um die Erde.", "Denk an Dinge, die Menschen dort zurücklassen."),
	],
	bonus: [
		bonusTap("waldvergleich", "Ein Satellit soll zeigen, ob ein Laubwald in fünf Jahren kleiner wurde. Welche zwei Aufnahmen passen am besten zusammen?",
			["Nordhang, Juli 2020, Farbfoto", "Südhang, Juli 2025, Farbfoto", "Nordhang, Januar 2025, Farbfoto", "Nordhang, Juli 2025, Farbfoto", "Nordhang, Juli 2025, Wärmebild"],
			[0, 3], "Die Farbfotos vom Nordhang stammen aus dem Juli 2020 und dem Juli 2025. Ort, Jahreszeit und Methode stimmen überein. So vergleichst du die Waldfläche fair.",
			"Halte Ort, Jahreszeit und Messmethode gleich. Nur das Jahr soll wechseln."),
		choice("missionsende", "Nach der letzten Messung bleibt ein Satellit ohne Steuerung auf seiner Bahn. Welches Risiko gehört in den Bericht zum Missionsende?",
			"Bei einem Zusammenstoß können Trümmer weitere Satelliten treffen.",
			[
				["Die Gefahr für andere Satelliten endet mit der Messung, weil das Gerät dann abgeschaltet ist.", "Auch ein ausgeschalteter Satellit bewegt sich weiter."],
				["Trümmer gefährden nur Satelliten, die vom selben Ort gestartet sind.", "Entscheidend ist, ob sich die Bahnen kreuzen. Was sagt dir der Startort darüber?"],
			], "Der Satellit bleibt nach der Messung auf seiner Bahn. Ein Zusammenstoß kann Trümmer erzeugen, die weitere Satelliten treffen. Deshalb plant man das Ende mit."),
	],
	jobs: ["Beschreibe Nutzen und Risiko einer Mission, die Wälder beobachtet.", "Plane drei Folien zu einer echten Mission. Welche Angaben musst du belegen?"],
	starts: ["Der Satellit zeigt …", "Das nützt, weil …", "Ein Risiko ist …"],
	topic: "Was Satelliten für uns tun",
	note: "Von oben sieht man, wo Wald fehlt.",
};

const deep: StudioLesson = {
	id: "geo-erdgeschichte",
	picture: ages,
	explore: {
		kind: "slide",
		from: "Anfang der Erde",
		to: "heute",
		label: "Reise durch die Zeit",
		stops: [
			"Vor *4,6 Milliarden Jahren*: Die Erde entsteht. Sie ist glühend heiß.",
			"Vor *3,5 Milliarden Jahren*: Im Meer leben schon winzige Lebewesen.",
			"Vor *400 Millionen Jahren*: Im Erdaltertum schwimmen Fische im Meer.",
			"Vor *150 Millionen Jahren*: Im Erdmittelalter leben Dinosaurier.",
			"In der *Erdneuzeit* breiten sich die Säugetiere aus. Später leben auch Mammuts.",
			"*Heute*: Menschen gibt es erst seit etwa 300 000 Jahren.",
		],
		goal: 5,
	},
	finalLook: "3",
	hook: "Reise durch die *Erdgeschichte*. Achte auf den roten Zeiger unten!",
	found: "Dinosaurier und Menschen drängen sich ganz am *Ende des Balkens*. Fast die ganze Zeit war die Erde ohne sie.",
	pieces: [
		{
			title: "Vier Abschnitte",
			text: "*Erdfrühzeit*, *Erdaltertum*, *Erdmittelalter*, *Erdneuzeit*. Sie sind sehr verschieden lang. Die Erdfrühzeit heißt auch *Erdurzeit* und füllt fast den ganzen Balken.",
			look: "2",
			chips: [[c("fire", "Erdfrühzeit"), c("water", "Erdaltertum")], [c("land", "Erdmittelalter"), c("sun", "Erdneuzeit")]],
		},
		{
			title: "Eine Linie aus 46 Stücken",
			text: "Teile die Zeit in *46 gleiche Stücke*. Jedes steht für 100 Millionen Jahre. Die Menschheit braucht vom letzten Stück nur einen *hauchdünnen Rand*.",
			look: "5",
		},
		{
			title: "Schalen wie bei einer Zwiebel",
			text: "Außen liegt die dünne *Erdkruste*, darunter der dicke *Erdmantel*, innen der *Erdkern*. Der Mantel ist größtenteils *fest*, verformt sich aber ganz langsam.",
			look: "namen",
			picture: shells,
		},
	],
	rounds: [
		place(
			"steps",
			"Was war zuerst?",
			"Lege die Ereignisse vom ältesten zum jüngsten.",
			[["1", "1. am ältesten", "fire"], ["2", "2.", "water"], ["3", "3.", "land"], ["4", "4. am jüngsten", "people"]],
			[
				["Die Erde entsteht.", "1", "Ohne Erde konnte nichts anderes geschehen."],
				["Im Meer schwimmen die ersten Fische.", "2", "Das Leben begann im Wasser."],
				["Dinosaurier leben an Land.", "3", "Das war im Erdmittelalter."],
				["Die ersten Menschen leben.", "4", "Menschen kamen erst ganz spät."],
			],
			"4,6 Milliarden Jahre in vier Karten!",
		),
		spot(
			"Schau ins Innere der Erde",
			"Tippe auf die richtige Schale.",
			"0",
			[["kruste", 505, 200, "ganz außen: dünner dunkler Rand", 22], ["mantel", 456, 200, "breite orange Schicht", 25], ["kern", 384, 200, "gelbe Mitte", 40]],
			[
				["Auf dieser dünnen Schale leben wir.", "kruste", "Wir leben ganz außen."],
				["Diese dicke Schale verformt sich langsam.", "mantel", "Sie liegt zwischen außen und innen."],
				["Das ist die Mitte der Erde.", "kern", "Geh ganz nach innen."],
			],
			"Kruste, Mantel, Kern: von außen nach innen!",
			shells,
		),
		place(
			"boxes",
			"Welches Modell hilft?",
			"Zeitlinie oder Schalenbild? Ordne zu.",
			[["z", "Zeitlinie", "sun"], ["s", "Schalenbild", "earth"]],
			[
				["Wann lebten Dinosaurier?", "z", "„Wann“ fragt nach der Zeit."],
				["Was kam vor der Erdneuzeit?", "z", "„Vor“ fragt nach einer Reihenfolge in der Zeit."],
				["Was liegt unter der Erdkruste?", "s", "„Unter“ fragt nach einem Ort im Inneren."],
				["Wo ist der Erdkern?", "s", "„Wo“ fragt nach einem Ort."],
			],
			"Die eine zeigt das Wann, das andere das Wo!",
		),
	],
	tip: "Beginne dort, wo wir leben, und grabe nach unten.",
	slips: ["Der Kern liegt innen, nicht außen.", "Luft, Meer und Mond sind keine Schalen des Erdinneren."],
	practice: [
		choice("c1", "In welchem Abschnitt lebten Dinosaurier?", "im Erdmittelalter", [["im Erdaltertum", "Damals gab es Fische, aber noch keine Dinosaurier."], ["in der Erdneuzeit", "Da waren die großen Dinosaurier schon ausgestorben."]], "Das Erdmittelalter dauerte bis vor etwa 66 Millionen Jahren.", "Schau noch einmal auf das Bild mit dem Langhals."),
		tap("t1", "Tippe auf die drei *Schalen der Erde*.", ["Kruste", "Wolke", "Mantel", "Kern"], [0, 2, 3], "Von außen nach innen: Kruste, Mantel, Kern.", "Eine der vier schwebt darüber."),
	],
	bonus: [
		bonusType("w1", "Auf einer Linie steht 1 cm für 100 Millionen Jahre. Wie viele Zentimeter lang ist die ganze Erdgeschichte?",
			["46", "46 cm", "sechsundvierzig"], "Die Linie ist etwa 46 cm lang. Die Erde ist rund 4 600 Millionen Jahre alt. 4 600 geteilt durch 100 ergibt 46.",
			"Schreibe das Erdalter in Millionen Jahren auf. Wie viele Abschnitte zu je 100 Millionen Jahren sind das?"),
		choice("modellfehler", "Ein Bild zeigt die Erdschalen, ein zweites die Erdzeitalter. Ben sagt, der dicke Mantel müsse das längste Zeitalter sein. Welche Korrektur passt?",
			"Der Mantel ist eine Schale. Die Erdfrühzeit dauert auf der Zeitlinie am längsten.",
			[
				["Der Kern ist am tiefsten und deshalb das längste Zeitalter.", "Die Tiefe im Schalenbild ist keine Zeitangabe."],
				["Die Erdneuzeit dauert am längsten, weil wir noch darin leben.", "Vergleiche die Länge der Zeitabschnitte, nicht ihr Ende."],
			], "Der Mantel ist eine Schale. Nur die Zeitlinie zeigt die Dauer. Dort nimmt die Erdfrühzeit den größten Teil ein.")
	],
	jobs: ["Vergleiche zwei Modelle: die Zeitlinie der Erdgeschichte und das Schalenbild der Erde.", "Eine Erduhr teilt drei Zeitalter in gleich große Stücke. Was kann man falsch verstehen?"],
	starts: ["Die Zeitlinie zeigt …", "Das Schalenbild zeigt …", "Bei beiden prüfe ich …"],
	topic: "Wie alt die Erde ist, wie sie aufgebaut ist",
	note: "Dinosaurier lebten im Erdmittelalter.",
};

export const SKY: StudioLesson[] = [home, moving, alive, orbit, deep];
