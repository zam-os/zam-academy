// Lernbereich 2: planet earth, first as a whole and then on globe and map.
import { slopes } from "../scenes/bonus";
import { bySize, cache, day, descent, fromMunich, heights, ladder, onNear, peach, rose, ROSE, roseAt, SHELLS, share, shield, stepsAway, sunPath, TOWNS, twoWays, gps } from "../scenes/planet";
import { habitable, planets } from "../scenes/space";
import { dayNight } from "../scenes/sun";
import { CITIES, contour, degrees, distanceText, greenland, grid, gridGlobe, LATS, LONS, metres, oceans, onWorld, ruler, SCALES, scales, turning, worldViews } from "../scenes/world";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mark, place, spot, talk, tap, tune, type } from "./make";

const home: StudioLesson = {
	id: "geogym5-sonnensystem",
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
			title: "Acht Planeten",
			text: "Die *Sonne* ist ein *Stern* aus glühend heißen Gasen. Um sie kreisen: Merkur, Venus, *Erde*, Mars, Jupiter, Saturn, Uranus, Neptun. Merkhilfe: „*M*ein *V*ater *e*rklärt *m*ir *j*eden *S*onntag *u*nseren *N*achthimmel.“",
			picture: planets,
			look: "namen",
		},
		{
			title: "Innen Gestein, außen Gas",
			text: "Die vier *inneren* sind kleine *Gesteinsplaneten*, die vier *äußeren* große *Gasplaneten*. Zum *Sonnensystem* gehören auch Monde, Zwergplaneten wie Pluto, Asteroiden und Kometen.",
			picture: planets,
			look: "0",
			chips: [[c("earth", "Merkur bis Mars", "Gestein"), c("sun", "Jupiter bis Neptun", "Gas")]],
		},
		{
			title: "Drehung und Umlauf",
			text: "*Achsendrehung* in etwa *24 Stunden*: Tag und Nacht. *Umlauf um die Sonne* in etwa *365 Tagen*: ein Jahr. Der Mond umrundet die Erde in rund einem *Monat*.",
			look: "frei",
		},
	],
	rounds: [
		spot(
			"Planeten finden",
			"Zähle von der Sonne aus. Größen und Abstände stimmen im Bild nicht.",
			"0",
			[["merkur", 150, 200, "erster Planet, ganz nah an der Sonne", 26], ["venus", 206, 200, "zweiter Planet, gelblich", 26], ["erde", 262, 200, "dritter Planet, blau und grün", 28], ["mars", 320, 200, "vierter Planet, rötlich", 26], ["jupiter", 420, 200, "fünfter Planet, der größte, mit Streifen", 60], ["saturn", 556, 200, "sechster Planet mit breitem Ring", 60], ["neptun", 744, 200, "achter Planet, tiefblau, ganz außen", 40]],
			[
				["Unser Planet: der dritte.", "erde", "Zähle von links: Merkur, Venus, …"],
				["Unser äußerer Nachbar: Mars.", "mars", "Mars ist der vierte Planet."],
				["Unser innerer Nachbar: Venus.", "venus", "Venus ist der zweite Planet."],
				["Der größte Planet: Jupiter.", "jupiter", "Suche die größte Kugel mit Streifen."],
				["Er ist am weitesten weg: Neptun.", "neptun", "Neptun ist der achte Planet, ganz rechts."],
			],
			"Du kennst dich im Sonnensystem aus!",
			planets,
		),
		place(
			"boxes",
			"Gestein oder Gas?",
			"Innen oder außen? Sortiere die Planeten.",
			[["g", "Gesteinsplanet", "earth"], ["a", "Gasplanet", "sun"]],
			[
				["Merkur", "g", "Merkur ist der Sonne am nächsten."],
				["Erde", "g", "Du stehst auf festem Boden."],
				["Mars", "g", "Er ist der vierte Planet, also noch innen."],
				["Jupiter", "a", "Er ist der erste der großen äußeren."],
				["Saturn", "a", "Er liegt noch hinter Jupiter."],
				["Neptun", "a", "Er ist ganz außen."],
			],
			"Vier innen, vier außen!",
		),
		place(
			"boxes",
			"Drehung oder Umlauf?",
			"Welche Bewegung der Erde steckt dahinter?",
			[["d", "Drehung um die Achse", "water"], ["u", "Umlauf um die Sonne", "sun"]],
			[
				["Nach der Nacht wird es wieder hell.", "d", "Das passiert jeden Tag."],
				["In Japan ist Abend, bei uns Vormittag.", "d", "Hier geht es um die Tageszeit."],
				["Das dauert etwa 24 Stunden.", "d", "So lang sind Tag und Nacht zusammen."],
				["Ein Jahr ist vorbei.", "u", "Das dauert viel länger als ein Tag."],
				["Das dauert etwa 365 Tage.", "u", "So viele Tage hat ein Jahr."],
			],
			"Tag und Jahr haben verschiedene Ursachen!",
		),
	],
	tip: "Denk an deine Nadel auf der Erdkugel: Wer hat sich bewegt?",
	slips: ["Der Umlauf dauert ein ganzes Jahr.", "Der Mond verdeckt die Sonne nur selten und kurz."],
	practice: [
		type("w1", "Der wievielte Planet von der Sonne aus ist die Erde? Der …", ["dritte", "3.", "3", "drei"], "Merkur, Venus, Erde: Sie ist der dritte Planet.", "Zähle Merkur, Venus und so weiter."),
		tap("t1", "Tippe auf alle *Planeten*.", ["Mars", "Sonne", "Venus", "Mond", "Jupiter"], [0, 2, 4], "Die Sonne ist ein Stern, der Mond kreist um die Erde.", "Planeten kreisen um die Sonne."),
	],
	bonus: [
		bonusType(
			"bewegungen",
			"Im Modell schafft die Erde genau einen Umlauf um die Sonne. Wie oft dreht sie sich in dieser Zeit ungefähr um sich selbst? Gib eine Zahl ein.",
			["365", "365 Mal", "365-mal"],
			"Ein Umlauf dauert rund 365 Tage. Pro Tag dreht sich die Erde etwa einmal um ihre Achse. Das ergibt rund 365 Drehungen.",
			"Vergleiche die Dauer eines Tages mit der eines Jahres.",
		),
		bonusTap(
			"paare",
			"Auf einem Plakat soll links ein innerer Gesteinsplanet stehen und rechts ein äußerer Planet. Welche Paare passen?",
			["Mars und Merkur", "Venus und Saturn", "Jupiter und Neptun", "Merkur und Uranus"],
			[1, 3],
			"Venus und Merkur gehören zu den vier inneren Gesteinsplaneten. Saturn und Uranus sind äußere Planeten. Daher passen Venus mit Saturn und Merkur mit Uranus.",
			"Teile die Planetenreihe nach dem Mars. Prüfe bei jedem Paar beide Plätze.",
		),
	],
	jobs: ["Beschreibe unser Sonnensystem: Was ist in der Mitte, was kreist innen, was außen?", "Erkläre einem Grundschulkind mit Lampe und Ball Tag, Nacht und Jahr."],
	starts: ["In der Mitte steht …", "Die vier inneren Planeten …", "Die Erde dreht sich …"],
	topic: "Acht Planeten, Tag und Nacht",
	note: "Die Erde dreht sich und nimmt Bayern mit.",
};

const deep: StudioLesson = {
	id: "geogym5-schalenbau",
	picture: descent,
	explore: {
		kind: "slide",
		from: "Erdoberfläche",
		to: "Erdmittelpunkt",
		label: "Tiefe der Kapsel",
		stops: [
			"Bereit? Unter dir liegen *6371 km* bis zum Mittelpunkt.",
			"*Kruste*: festes Gestein. Tiefer als *12 km* hat noch niemand gebohrt.",
			"*Mantel*: heißes Gestein. Es bewegt sich, aber unvorstellbar langsam.",
			"*Äußerer Kern*: flüssiges Metall!",
			"*Innerer Kern*: heiß und trotzdem *fest*, weil der Druck so groß ist.",
		],
		goal: 4,
	},
	finalLook: "4",
	hook: "Steig in die Kapsel und fahr zum *Mittelpunkt der Erde*! In echt ginge das nicht.",
	found: "Die Kruste war nach einem Augenblick vorbei. Der größte Teil der Reise führte durch *Mantel und Kern*.",
	pieces: [
		{
			title: "Wie ein Pfirsich",
			text: "Die *Erdkruste* ist dünn wie die Haut eines Pfirsichs: unter den Kontinenten *30 bis 70 km*, unter den Ozeanen nur *5 bis 10 km* dick.",
			picture: peach,
			look: "0",
		},
		{
			title: "Kruste, Mantel, Kern",
			text: "Der *Mantel* reicht bis etwa *2900 km* Tiefe. Sein Gestein fließt langsam wie zähes Wachs. Der *Kern* besteht aus Metall: *außen flüssig, innen fest*.",
			look: "namen",
		},
		{
			title: "Woher wissen wir das?",
			text: "Niemand war je dort. Das tiefste Bohrloch reicht nur *12 km*. Aber *Erdbebenwellen* laufen durch die ganze Erde und verraten, was innen ist.",
			look: "1",
		},
	],
	rounds: [
		spot(
			"Tippe die Schale an",
			"Der Schnitt zeigt ein Viertel der Erde.",
			"schnitt",
			[["kruste", SHELLS.kruste[0], SHELLS.kruste[1], "dünner brauner Streifen ganz außen", 26], ["mantel", SHELLS.mantel[0], SHELLS.mantel[1], "breiter roter Bereich", 40], ["aussen", SHELLS.aussen[0], SHELLS.aussen[1], "oranger Bereich weiter innen", 40], ["innen", SHELLS.innen[0], SHELLS.innen[1], "hellgelber Bereich in der Mitte der Erde", 30]],
			[
				["Hier wohnen wir: die Erdkruste.", "kruste", "Sie liegt ganz außen und ist sehr dünn."],
				["Heißes Gestein, langsam wie Wachs: der Mantel.", "mantel", "Er ist die dickste Schale."],
				["Flüssiges Metall: der äußere Kern.", "aussen", "Er liegt gleich unter dem Mantel."],
				["Heiß und doch fest: der innere Kern.", "innen", "Er liegt ganz in der Mitte."],
			],
			"Alle Schalen gefunden!",
		),
		place(
			"boxes",
			"Kruste, Mantel oder Kern?",
			"Sortiere die Beschreibungen.",
			[["k", "Erdkruste", "land"], ["m", "Erdmantel", "fire"], ["n", "Erdkern", "sun"]],
			[
				["Hier stehen Häuser, hier wachsen Pflanzen.", "k", "Das ist die Schale unter deinen Füßen."],
				["unter den Ozeanen nur 5 bis 10 km dick", "k", "So dünn ist nur eine Schale."],
				["reicht bis in etwa 2900 km Tiefe", "m", "Die Kruste endet viel weiter oben."],
				["heißes Gestein, das langsam fließt", "m", "Gestein, kein Metall."],
				["vor allem Eisen und Nickel", "n", "Das sind Metalle."],
				["außen flüssig, innen fest", "n", "Diese Schale hat zwei Teile."],
			],
			"Du kennst die Erde von innen!",
		),
		mark(
			"notes",
			"Was stimmt?",
			"Kian erzählt von der Reise. Tippe auf die Sätze, die *stimmen*.",
			[
				["Erdbebenwellen verraten, wie es innen aussieht.", "Sie laufen durch die ganze Erde.", true],
				["Bis zum Mittelpunkt sind es rund 6371 km.", "So weit ist es wirklich.", true],
				["Der innere Kern ist fest, weil dort großer Druck herrscht.", "Trotz mehrerer Tausend Grad.", true],
				["Man hat schon ein Loch bis zum Kern gebohrt.", "Das tiefste Bohrloch ist nur etwa 12 km tief."],
				["Der ganze Mantel ist flüssige Lava.", "Er besteht aus Gestein, das sich nur sehr langsam bewegt."],
			],
			"Gut geprüft!",
		),
	],
	tip: "Wo hat die Kapsel im Metall geschaukelt?",
	slips: ["Die Kruste ist festes Gestein.", "Er ist fest, weil der Druck dort so groß ist."],
	practice: [
		choice("c1", "Welche Schale ist am dünnsten?", "die Erdkruste", [["der Erdmantel", "Er ist fast 2900 km dick."], ["der Erdkern", "Er ist viel dicker als die Kruste."]], "Sie ist dünn wie die Haut eines Pfirsichs.", "Auf ihr stehst du."),
		tap("t1", "Was passt zum *Erdkern*?", ["Eisen", "Nickel", "Granit", "Metall"], [0, 1, 3], "Granit ist ein Gestein der Kruste.", "Der Kern besteht aus Metall."),
	],
	bonus: [
		choice(
			"bohrung",
			"Zwei Bohrungen reichen je 12 km tief ins Gestein. Unter A ist die Kruste 40 km dick, unter B nur 8 km. Wo enden die Bohrungen?",
			"A in der Kruste, B im Mantel",
			[["beide in der Kruste", "Bei B ist die Kruste dünner als die Bohrung tief ist."], ["A im Mantel, B in der Kruste", "Vergleiche 12 km mit der Dicke jeder Kruste. Wo wird ihre Untergrenze zuerst erreicht?"]],
			"12 km sind weniger als 40 km. A endet in der Kruste. Bei B geht es nach 8 km noch 4 km in den Mantel.",
		),
		bonusType(
			"rest",
			"Der Mantel endet in etwa 2900 km Tiefe. Unter einem Kontinent beginnt er 50 km unter der Oberfläche. Wie dick ist er dort ungefähr, in km?",
			["2850", "2850 km", "2850km", "2 850", "2 850 km"],
			"Die 2900 km zählen von der Oberfläche. Ziehst du die 50 km Kruste ab, bleiben etwa 2850 km Mantel.",
			"Zeichne die beiden Grenzen ein. Der Abstand zwischen ihnen ist die Dicke des Mantels.",
		),
	],
	jobs: ["Beschreibe den Schalenbau der Erde von außen nach innen.", "Niemand hat tiefer als etwa 12 km gebohrt. Woher kennen wir das Erdinnere?"],
	starts: ["Ganz außen liegt …", "Darunter folgt …", "Im Inneren …"],
	topic: "Eine Fahrt zum Mittelpunkt der Erde",
	note: "Ankunft im inneren Kern: heiß und fest.",
};

const parts: StudioLesson = {
	id: "geogym5-kontinente",
	picture: bySize,
	explore: {
		kind: "choose",
		options: [
			{ text: "Asien", say: "Platz *1*: Asien ist der *größte* Kontinent.", at: [...onWorld(92, 50), 46] },
			{ text: "Afrika", say: "Platz *2*: Afrika liegt südlich von Europa.", at: [...onWorld(20, 6), 40] },
			{ text: "Nordamerika", say: "Platz *3*: Nordamerika liegt jenseits des Atlantiks.", at: [...onWorld(-102, 47), 40] },
			{ text: "Südamerika", say: "Platz *4*: Südamerika hängt an Nordamerika.", at: [...onWorld(-60, -12), 36] },
			{ text: "Antarktis", say: "Platz *5*! Diese Karte zieht sie viel zu sehr in die Breite.", at: [...onWorld(-50, -80), 26, 110] },
			{ text: "Europa", say: "Platz *6*: Europa hängt mit Asien zusammen.", at: [...onWorld(18, 52), 28] },
			{ text: "Australien", say: "Platz *7*: Australien ist der *kleinste* Kontinent.", at: [...onWorld(134, -25), 34] },
		],
	},
	finalLook: "1",
	hook: "Sieben Kontinente, sieben Plätze. Tippe sie an! Wer ist der *größte*, wer der *kleinste*?",
	found: "Asien, Afrika, Nordamerika, Südamerika, Antarktis, Europa, Australien: *vom größten zum kleinsten*.",
	pieces: [
		{
			title: "Mehr Wasser als Land",
			text: "Rund *70 Prozent* der Erdoberfläche sind Wasser, nur etwa *30 Prozent* sind Land. Der *Pazifik* allein ist größer als alles Land zusammen.",
			picture: share,
			look: "0",
		},
		{
			title: "Drei große Ozeane",
			text: "*Pazifischer*, *Atlantischer* und *Indischer Ozean*. Oft zählt man auch das Nordpolarmeer und den Südlichen Ozean dazu. Nordsee und Ostsee sind *Nebenmeere* des Atlantiks.",
			picture: oceans,
			look: "namen",
		},
		{
			title: "Europa und Asien",
			text: "Beide hängen zusammen. Die *Grenze* haben Menschen festgelegt. Sie verläuft unter anderem am *Uralgebirge*.",
			look: "6",
		},
	],
	rounds: [
		spot(
			"Kontinente und Ozeane",
			"Jetzt ohne Namen! Tippe auf den gesuchten Kontinent oder Ozean.",
			"0",
			[
				["afrika", ...onWorld(20, 6), "gelber Kontinent in der Mitte", 40],
				["austral", ...onWorld(134, -25), "lila Kontinent rechts unten", 32],
				["sued", ...onWorld(-60, -12), "orange Kontinent links unten", 36],
				["antarktis", ...onWorld(-50, -80), "weißer Kontinent ganz unten", 30, 120],
				["pazifik", ...onWorld(-140, -8), "Meer ganz links, neben dem orangen Kontinent", 46],
				["atlantik", ...onWorld(-34, 26), "Meer links vom gelben Kontinent", 34],
				["indisch", ...onWorld(80, -26), "Meer rechts vom gelben Kontinent", 38],
			],
			[
				["Afrika", "afrika", "Afrika liegt südlich von Europa."],
				["Der Atlantik", "atlantik", "Er liegt zwischen Amerika und Europa mit Afrika."],
				["Südamerika", "sued", "Südamerika hängt unten an Nordamerika."],
				["Der Indische Ozean", "indisch", "Er liegt zwischen Afrika und Australien."],
				["Die Antarktis", "antarktis", "Sie liegt rund um den Südpol."],
				["Der Pazifik", "pazifik", "Der größte Ozean liegt westlich von Amerika."],
			],
			"Du findest dich auf der ganzen Welt zurecht!",
			oceans,
		),
		place(
			"boxes",
			"Kontinent, Ozean oder Nebenmeer?",
			"Drei Kisten für die Erdoberfläche.",
			[["k", "Kontinent", "land"], ["o", "Ozean", "water"], ["n", "Nebenmeer", "map"]],
			[
				["Asien", "k", "Das ist die größte Landmasse."],
				["Antarktis", "k", "Unter dem Eis liegt Land."],
				["Pazifik", "o", "Er ist der größte Ozean."],
				["Indischer Ozean", "o", "Der Name verrät es."],
				["Nordsee", "n", "Sie gehört zum Atlantik."],
				["Ostsee", "n", "Auch sie gehört zum Atlantik."],
			],
			"Land und Meer sauber sortiert!",
		),
		place(
			"steps",
			"Groß, mittel, klein",
			"Fünf Kontinente: Beginne mit dem größten.",
			[["1", "1. am größten", "land"], ["2", "2.", "land"], ["3", "3.", "land"], ["4", "4.", "land"], ["5", "5. am kleinsten", "land"]],
			[
				["Asien", "1", "Kein Kontinent ist größer."],
				["Afrika", "2", "Afrika ist Platz zwei."],
				["Südamerika", "3", "Es ist kleiner als Afrika, aber größer als Europa."],
				["Europa", "4", "Nur Australien ist noch kleiner."],
				["Australien", "5", "Kein Kontinent ist kleiner."],
			],
			"Die Rangliste stimmt!",
		),
	],
	tip: "Stell dir einen Flug nach New York vor.",
	slips: ["Der Pazifik liegt auf der anderen Seite Amerikas.", "Er liegt zwischen Afrika und Australien."],
	practice: [
		type("w1", "Wie viele Kontinente unterscheiden wir hier?", ["7", "sieben"], "Asien, Afrika, Nordamerika, Südamerika, Antarktis, Europa, Australien.", "Nord- und Südamerika zählen einzeln."),
		tap("t1", "Tippe auf die *drei großen Ozeane*.", ["Atlantik", "Ostsee", "Pazifik", "Bodensee", "Indischer Ozean"], [0, 2, 4], "Die Ostsee ist ein Nebenmeer, der Bodensee ein See.", "Zwei sind viel zu klein."),
	],
	bonus: [
		bonusType(
			"anteil",
			"Ein Globus ist in 200 gleich große Flächen eingeteilt. Ungefähr wie viele davon braucht man für das gesamte Land?",
			["60"],
			"Von je 100 Flächen sind rund 30 Land. Bei zweimal 100 sind das zweimal 30, also etwa 60 Landflächen.",
			"Wie viele von 100 Flächen sind Land? Übertrage das Verhältnis auf 200.",
		),
		bonusTap(
			"grenze",
			"Eine neue Karte zeichnet die Grenze zwischen Europa und Asien am Ural etwas anders. Welche zwei Aussagen gelten trotzdem?",
			["Europa und Asien trennt überall ein Meer.", "Eine Kontinentgrenze muss genau auf einem Gebirgskamm liegen.", "Europa und Asien hängen zusammen.", "Die Grenze beruht auf einer Vereinbarung."],
			[2, 3],
			"Europa und Asien hängen als Landmasse zusammen. Die Grenze ist eine Vereinbarung. Sie orientiert sich am Ural, muss aber keinem Gebirgskamm genau folgen.",
			"Wer hat den Grenzverlauf am Ural festgelegt?",
		),
	],
	jobs: ["Beschreibe, wo Europa liegt: Welche Kontinente und Ozeane sind Nachbarn?", "Mit dem Schiff von Hamburg nach Sydney und zurück: Woran kommst du vorbei?"],
	starts: ["Europa hängt zusammen mit …", "Im Westen liegt …", "Südlich von Europa …"],
	topic: "Sieben Kontinente, drei große Ozeane",
	note: "Asien ist der größte Kontinent.",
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
	id: "geogym5-erde-einzigartig",
	picture: habitable,
	explore: { kind: "tune", controls: [FAR, AIR], start: [0, 0], read: readPlanet, goal: ([a, l]) => a === 1 && l === 1 },
	finalLook: "a1 l1",
	hook: "Baue einen Planeten, auf dem es *flüssiges Wasser* geben kann!",
	found: "Ein passender Abstand allein genügt nicht. Erst *mehrere Bedingungen zusammen* machen Leben möglich.",
	pieces: [
		{
			title: "Abstand und Wasser",
			text: "Bei uns ist es weder so heiß wie auf der *Venus* noch so kalt wie auf dem *Mars*. Darum gibt es *flüssiges Wasser*: die Grundlage allen Lebens.",
			look: "a1 l1",
		},
		{
			title: "Die Lufthülle",
			text: "Die *Atmosphäre* enthält *Sauerstoff* zum Atmen. Sie hält *Wärme* fest, sodass es nachts nicht eiskalt wird, und schützt vor gefährlicher *Strahlung* aus dem All.",
			look: "a1 l0",
		},
		{
			title: "Schutzschild und Boden",
			text: "Das *Magnetfeld* lenkt geladene Teilchen von der Sonne ab. Auf *Böden* wachsen Pflanzen. Alle diese *Lebensgrundlagen* sind empfindlich: Schmutz in Luft, Wasser und Boden gefährdet sie.",
			picture: shield,
			look: "0",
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
			"Wer leistet was?",
			"Ordne jeder Lebensgrundlage ihre Aufgabe zu.",
			[["l", "Lufthülle", "plain"], ["w", "Wasser", "water"], ["a", "Abstand zur Sonne", "sun"]],
			[
				["enthält Sauerstoff zum Atmen", "l", "Du atmest Luft ein."],
				["schützt vor Strahlung aus dem All", "l", "Sie umgibt die Erde wie eine Hülle."],
				["füllt Meere, Seen und Flüsse", "w", "Darin schwimmen Fische."],
				["Pflanzen, Tiere und Menschen bestehen großteils daraus", "w", "Du trinkst es jeden Tag."],
				["Es wird weder zu heiß noch zu kalt.", "a", "Das hängt davon ab, wie weit die Sonne weg ist."],
				["Auf dem Merkur stimmt er nicht: Tags ist es glühend heiß.", "a", "Merkur ist der Sonne am nächsten."],
			],
			"Alles greift ineinander!",
		),
		mark(
			"notes",
			"Warum lebt auf dem Mars niemand?",
			"Tippe auf die Gründe, die *stimmen*.",
			[
				["Der Mars ist weiter von der Sonne weg.", "Er ist der vierte Planet.", true],
				["Seine Lufthülle ist sehr dünn.", "Sie hält kaum Wärme.", true],
				["Heute gibt es dort an der Oberfläche kein flüssiges Wasser.", "Dafür ist es zu kalt und die Luft zu dünn.", true],
				["Der Mars hat keinen festen Boden.", "Er ist ein Gesteinsplanet."],
				["Dort scheint keine Sonne.", "Die Sonne scheint auch auf den Mars."],
			],
			"Drei gute Gründe gefunden!",
		),
	],
	tip: "Du hast es gerade gebaut: Welche zwei Regler mussten passen?",
	slips: ["Merkur ist der Sonne am nächsten. Dort ist es viel zu heiß.", "Der größte Planet ist Jupiter."],
	practice: [
		tap("t1", "Was macht die Erde zum *Lebensraum*?", ["flüssiges Wasser", "ein breiter Ring", "Lufthülle mit Sauerstoff", "passender Abstand zur Sonne"], [0, 2, 3], "Einen Ring hat zum Beispiel der Saturn. Zum Leben braucht man ihn nicht.", "Was brauchen Pflanzen und Tiere?"),
		choice("c1", "Was tut die Lufthülle nachts?", "Sie hält Wärme fest.", [["Sie leuchtet.", "Licht kommt von der Sonne."], ["Sie verschwindet.", "Sie ist immer da."]], "Ohne Lufthülle wären die Nächte eiskalt.", "Denk an eine Bettdecke."),
	],
	bonus: [
		choice(
			"schutz",
			"Ein Planet hat eine Lufthülle wie die Erde, aber kein Magnetfeld. Welche Schutzwirkung fehlt ihm deshalb?",
			"Geladene Teilchen von der Sonne werden abgelenkt.",
			[["Nachts bleibt Wärme in der Lufthülle.", "Das Speichern von Wärme ist eine Aufgabe der Atmosphäre."], ["Die Luft schirmt einen Teil der gefährlichen Strahlung ab.", "Hier ist die Lufthülle noch vorhanden. Was lenkt Teilchen aus dem All ab?"]],
			"Das Magnetfeld lenkt geladene Teilchen von der Sonne ab. Diese Ablenkung fehlt. Die Lufthülle kann weiter Wärme halten und vor Strahlung schützen.",
		),
		bonusTap(
			"lebensraum",
			"Ein Fluss bringt Schadstoffe auf Äcker. In den Böden bleiben sie liegen. Welche Lebensgrundlagen sind damit nachweislich verschmutzt?",
			["das Wasser im Fluss", "die Luft über den Äckern", "das Wasser in einem benachbarten See", "der Boden der Äcker"],
			[0, 3],
			"Der Fluss führt Schadstoffe im Wasser. Sie bleiben im Boden der Äcker liegen. Für diese beiden Lebensgrundlagen ist Verschmutzung belegt. Für Luft und See fehlen Beobachtungen.",
			"Folge dem beschriebenen Weg der Schadstoffe. Wo wurden sie tatsächlich festgestellt?",
		),
	],
	jobs: ["Erkläre: Warum gibt es Leben auf der Erde, auf dem Mars nach heutigem Wissen nicht?", "Welche drei Bedingungen sucht man bei fernen Planeten? Begründe jede."],
	starts: ["Der Abstand zur Sonne …", "Flüssiges Wasser …", "Die Lufthülle …"],
	topic: "Warum es auf der Erde Leben gibt",
	note: "Abstand und Lufthülle passen: Meere sind möglich.",
};

const TRIP: Control = { id: "w", label: "Schulweg", stops: ["Auto", "Bus", "Rad"] };
const SNACK: Control = { id: "p", label: "Pause", stops: ["Einwegplastik", "Dose und Flasche"] };
const LIGHT: Control = { id: "l", label: "Licht im leeren Raum", stops: ["an", "aus"] };
const readDay = ([w, p, l]: number[]): string =>
	`${["Ein Auto für ein Kind: viele *Abgase*.", "Ein Bus für viele Kinder: *wenig Abgase* für jedes.", "Mit dem Rad: *keine Abgase*."][w]} ${p ? "Kein Müll." : "Müll nach jeder Pause."} ${l ? "Strom gespart." : "Strom verschwendet."}`;
const protect: StudioLesson = {
	id: "geogym5-erde-schuetzen",
	picture: day,
	explore: { kind: "tune", controls: [TRIP, SNACK, LIGHT], start: [0, 0, 0], read: readDay, goal: ([w, p, l]) => w > 0 && p === 1 && l === 1 },
	finalLook: "w2 p1 l1",
	hook: "Malins Schultag belastet die Erde. Ändere alle *drei Dinge*!",
	found: "Drei kleine Änderungen, jeden Tag. Machen *viele* mit, wirkt es.",
	pieces: [
		{
			title: "Was die Erde belastet",
			text: "Fabriken, Heizungen und Autos verbrennen Kohle, Erdöl und Erdgas. *Abgase* verschmutzen die Luft. *Kohlenstoffdioxid* verstärkt den *Klimawandel*.",
			look: "w0 p0 l0",
		},
		{
			title: "Müll und dichter Boden",
			text: "*Plastikmüll* landet in Flüssen und Meeren. Tiere fressen ihn oder verfangen sich. Unter Häusern, Straßen und Parkplätzen ist der Boden *versiegelt*: Regen kann nicht versickern.",
			look: "w1 p0 l1",
		},
		{
			title: "Was du tun kannst",
			text: "Kurze Wege *ohne Auto*, Licht aus, Müll *vermeiden* und trennen, *regional und saisonal* essen. Gemeinsam geht mehr: mit einer Sammelaktion oder einem Schulgarten.",
			look: "w2 p1 l1",
			chips: [[c("land", "Rad, Bus, zu Fuß", "Wege"), c("sun", "ausschalten", "Strom"), c("map", "vermeiden", "Müll")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Schützt oder belastet?",
			"Was tut der Erde gut, was nicht?",
			[["s", "schützt", "land"], ["b", "belastet", "fire"]],
			[
				["Äpfel aus der Region im Herbst kaufen", "s", "Der Weg zu dir ist kurz."],
				["mit dem Bus zum Training fahren", "s", "Viele teilen sich ein Fahrzeug."],
				["Verpackungen in den richtigen Müll werfen", "s", "So kann man sie wiederverwerten."],
				["den Fernseher nachts im Stand-by lassen", "b", "Er verbraucht weiter Strom."],
				["Müll am Seeufer liegen lassen", "b", "Tiere können ihn fressen."],
				["eine Wiese für Parkplätze zubetonieren", "b", "Dort versickert kein Regen mehr."],
			],
			"Du erkennst, was zählt!",
		),
		place(
			"rows",
			"Was schützt du damit?",
			"Lege zu jeder Lebensgrundlage eine passende Tat.",
			[["l", "Luft", "plain"], ["w", "Wasser", "water"], ["b", "Boden", "earth"]],
			[
				["zu Fuß zur Schule gehen", "l", "Wer läuft, macht keine Abgase."],
				["Müll am Bach einsammeln", "w", "Sonst treibt er bis ins Meer."],
				["auf dem Schulhof Pflaster gegen ein Beet tauschen", "b", "Dort versickert wieder Regen."],
			],
			"Luft, Wasser, Boden: alles geschützt!",
		),
		talk(
			"Überzeuge Kian",
			"Kian zweifelt. Wähle die Antwort, die wirklich überzeugt.",
			"kian",
			"malin",
			[
				["Ob ich Rad fahre, ist doch egal!", [["Allein ist es wenig. Aber wir sind 25 in der Klasse.", "", true], ["Stimmt, dann ist es egal.", "Damit gibst du auf. Viele kleine Taten zählen zusammen."], ["Autos sind immer böse.", "Das überzeugt niemanden. Manche brauchen ein Auto."]]],
				["Und was bringt das Lichtausschalten?", [["Für Strom wird oft noch Kohle oder Gas verbrannt.", "", true], ["Im Dunkeln schläft man besser.", "Das hat mit dem Schutz der Erde nichts zu tun."], ["Lampen gehen sonst kaputt.", "Darum geht es hier nicht."]]],
				["Erdbeeren im Winter schmecken aber gut.", [["Im Juni aus der Region haben sie einen kurzen Weg.", "", true], ["Obst ist immer schlecht für die Erde.", "Das stimmt nicht. Es kommt auf Weg und Jahreszeit an."], ["Dann kauf eben zwei Schalen.", "Das macht es nicht besser."]]],
			],
			"Okay, morgen komme ich mit dem Rad!",
			"Gute Gründe überzeugen!",
		),
	],
	tip: "Wo wird kein Benzin verbrannt?",
	slips: ["Licht im leeren Raum verschwendet Strom.", "Im Winter haben Erdbeeren oft einen langen Weg."],
	practice: [
		choice("c1", "Was passiert auf *versiegeltem* Boden?", "Regen kann nicht versickern.", [["Pflanzen wachsen schneller.", "Unter Beton wächst nichts."], ["Der Boden wird fruchtbar.", "Er bekommt weder Luft noch Wasser."]], "Beton und Asphalt schließen den Boden ab.", "Denk an einen Parkplatz im Regen."),
		tap("t1", "Was hilft gegen *Müll*?", ["Brotdose", "Trinkflasche zum Nachfüllen", "alles einzeln verpackt kaufen"], [0, 1], "Der beste Müll ist der, der nicht entsteht.", "Was kannst du immer wieder benutzen?"),
	],
	bonus: [
		choice(
			"saison",
			"Eure Apfelsaison dauert von September bis Oktober. Welches Angebot erfüllt beide Ziele, kurze Wege und Obst zur Erntezeit?",
			"frische Äpfel vom Nachbarhof im Oktober",
			[["eingelagerte Äpfel vom Nachbarhof im März", "Der Weg ist kurz. Wann ist auf dem Hof Erntezeit?"], ["frische Äpfel aus einer 600 km entfernten Region im Oktober", "Die Jahreszeit passt. Vergleiche die Transportwege."]],
			"Im Oktober kommen die frischen Äpfel vom Nachbarhof zur Erntezeit auf den Tisch. Der Hof liegt nah, also ist auch der Weg kurz.",
		),
		bonusTap(
			"plastik",
			"Nach einem Fest am Bach findet die Klasse Plastiktüten und Schnüre. Welche beiden Beobachtungen zeigen, dass dieser Müll Tiere direkt gefährdet?",
			["ein Vogel mit einer Schnur um das Bein", "ein Auto mit laufendem Motor am Ufer", "Plastik im Magen eines Fisches", "eine ölige Schicht auf dem Wasser"],
			[0, 2],
			"Der Vogel hat sich in der Schnur verfangen, der Fisch hat Plastik verschluckt. Öl und Abgase können ebenfalls schaden, belegen aber keine Gefahr durch Plastik.",
			"Welche Spuren zeigen, dass ein Tier mit dem gefundenen Material in Berührung kam?",
		),
	],
	jobs: ["Nenne drei Dinge, die du für die Erde tust. Was schützt du damit jeweils?", "Schlage ein Projekt „Unsere Schule schützt die Erde“ vor. Warum gemeinsam?"],
	starts: ["Ich kann …", "Damit schütze ich …", "Wenn viele mitmachen, …"],
	topic: "Was ein einziger Schultag ändern kann",
	note: "Rad, Dose, Licht aus: geschafft!",
};

const ZOOM: string[] = [
	"*Rosenheim*: Du siehst Straßen, Häuser und den Fluss.",
	"Der *Landkreis*: Orte, Straßen, der Chiemsee.",
	"*Bayern*: Rosenheim liegt im Süden.",
	"*Deutschland*: Bayern liegt im Südosten.",
	"*Europa*: Deutschland liegt in der Mitte.",
	"Die *Erde*: Rosenheim ist nur noch ein Punkt.",
];
const levels: StudioLesson = {
	id: "geogym5-globus-karte",
	picture: ladder,
	explore: { kind: "slide", from: "ganz nah", to: "ganz weit", label: "Wie weit zoomst du hinaus?", stops: ZOOM, goal: 5 },
	finalLook: "5",
	hook: "Zoome aus Rosenheim hinaus, bis du die *ganze Erde* siehst!",
	found: "Du siehst immer *mehr Raum*, aber immer *weniger Einzelheiten*.",
	pieces: [
		{
			title: "Der Globus: unverzerrt",
			text: "Der *Globus* ist ein verkleinertes Modell der Erde. Formen und *Größenverhältnisse* stimmen. Aber er ist unhandlich und zeigt keine Straßen.",
			look: "5",
		},
		{
			title: "Die Karte: flach und verzerrt",
			text: "Eine Kugel lässt sich nicht ohne Fehler flach machen. Darum ist *jede Weltkarte verzerrt*. Oft wirken Gebiete nahe den *Polen* viel zu groß.",
			picture: worldViews,
			look: "0",
		},
		{
			title: "Die passende Maßstabsebene",
			text: "Schulweg: *Stadtplan*. Radtour: *Radkarte*. Lage Bayerns: *Deutschlandkarte*. Lage Deutschlands in der Welt: *Weltkarte oder Globus*.",
			look: "2",
			chips: [[c("map", "Heimatort", "ganz nah"), c("land", "Bayern"), c("water", "Erde", "ganz weit")]],
		},
	],
	rounds: [
		tune(
			"Welche Karte brauchst du?",
			"Stell den Ausschnitt ein, der zur Frage passt.",
			[{ id: "m", label: "Ausschnitt", stops: ["Stadt", "Landkreis", "Bayern", "Deutschland", "Europa", "Erde"], slider: true }],
			[5],
			([m]) => ZOOM[m],
			[
				["Wo liegt Bayern in Deutschland?", ([m]) => m === 3, "Du brauchst ganz Deutschland auf einem Blatt."],
				["Welche Straße führt zum Schwimmbad?", ([m]) => m === 0, "Einzelne Straßen siehst du nur ganz nah."],
				["An welche Kontinente grenzt der Atlantik?", ([m]) => m === 5, "Dafür musst du weit hinauszoomen."],
			],
			"Zu jeder Frage der passende Ausschnitt!",
			{ look: ([m]) => String(m) },
		),
		tune(
			"Grönland auf Reisen",
			"Auf der Weltkarte wirkt Grönland riesig. Schieb es zum Vergleich nach Afrika.",
			[{ id: "g", label: "Ort von Grönland", stops: ["echter Platz", "weiter südlich", "vor Nordafrika", "in Westafrika", "am Äquator"] }],
			[0],
			([g]) =>
				[
					"Hoch im Norden zieht die Karte Grönland stark *in die Breite*.",
					"Schon etwas weiter südlich wird es auf der Karte *schmaler*.",
					"Die Fläche ist *immer gleich groß*, nur die Karte zeigt sie anders.",
					"Jetzt passt Grönland *bequem* nach Westafrika.",
					"Am Äquator verzerrt die Karte kaum: *Afrika* ist rund 14-mal so groß.",
				][g],
			[
				["Schieb Grönland nach Westafrika.", ([g]) => g === 3, "Schieb es noch weiter nach Süden, bis es auf Afrika liegt."],
				["Schieb es bis an den Äquator.", ([g]) => g === 4, "Der Äquator ist die rote gestrichelte Linie."],
				["Bring es zurück an seinen Platz.", ([g]) => g === 0, "Grönland liegt weit im Norden, nahe am Nordpol."],
			],
			"Die Karte hat geschummelt, der Globus nicht!",
			{ picture: greenland },
		),
		place(
			"boxes",
			"Globus, Weltkarte oder beide?",
			"Was passt wozu?",
			[["g", "nur Globus", "water"], ["k", "nur Weltkarte", "map"], ["b", "beide", "land"]],
			[
				["zeigt die Größe Grönlands richtig", "g", "Nur eine Kugel verzerrt nicht."],
				["passt gefaltet in den Rucksack", "k", "Eine Kugel lässt sich nicht falten."],
				["zeigt alle Kontinente auf einen Blick", "k", "Den Globus musst du drehen."],
				["zeigt den Äquator", "b", "Auf beiden ist er eingezeichnet."],
				["ist eine verkleinerte Darstellung der Erde", "b", "Beide sind viel kleiner als die Erde."],
			],
			"Beide haben ihre Stärken!",
		),
	],
	tip: "Nur auf einer Kugel muss nichts gezogen oder gequetscht werden.",
	slips: ["Straßen sind auf dem Globus viel zu klein.", "Einwohnerzahlen zeigt eine thematische Karte."],
	practice: [
		choice("c1", "Warum ist jede Weltkarte verzerrt?", "weil sich eine Kugel nicht ohne Fehler flach machen lässt", [["weil sie falsch gedruckt ist", "Auch die beste Karte verzerrt etwas."], ["weil die Erde eine Scheibe ist", "Die Erde ist eine Kugel."]], "Etwas wird immer gezogen oder gequetscht.", "Denk an eine Orangenschale."),
		tap("t1", "Was ist *größer* als Bayern?", ["Rosenheim", "Deutschland", "Europa", "ein Landkreis"], [1, 2], "Rosenheim und der Landkreis liegen in Bayern.", "Denk an das Hinauszoomen."),
	],
	bonus: [
		choice(
			"auswahl",
			"Dein Austauschkind möchte zuerst den Schulweg durch die Straßen sehen und dann Bayern innerhalb Deutschlands finden. Welche Reihenfolge passt am besten?",
			"Stadtplan, dann Deutschlandkarte",
			[["Deutschlandkarte, dann Stadtplan", "Überlege, auf welcher Karte die Straßen rund um die Schule zu erkennen sind."], ["Stadtplan, dann Globus", "Für die Lage eines Bundeslandes brauchst du die Grenzen innerhalb Deutschlands."]],
			"Der Stadtplan zeigt die einzelnen Straßen des Schulwegs. Die Deutschlandkarte zeigt dann, wo Bayern im ganzen Land liegt.",
		),
		bonusTap(
			"pole",
			"Nahe den Polen wirken Inseln auf einer Weltkarte riesig. Welche zwei Prüfschritte helfen beim Größenvergleich?",
			["Nur diese Karte größer ausdrucken", "Die Flächen auf einem Globus vergleichen", "Die mögliche Verzerrung am Pol beachten", "Die Karte so drehen, dass Norden unten ist"],
			[1, 2],
			"Am Pol kann die flache Karte Flächen stark verzerren. Beachte diese Verzerrung und vergleiche die Flächen am Globus. Drehen und Vergrößern ändern die Verhältnisse auf dem Blatt nicht.",
			"Welche Schritte berücksichtigen, was beim Übertragen der Kugel auf Papier passiert?",
		),
	],
	jobs: ["Ordne deinen Wohnort ein: vom Ort über den Landkreis bis zur Erde.", "„Grönland ist fast so groß wie Afrika.“ Nimm Stellung dazu."],
	starts: ["Mein Ort liegt im Landkreis …", "Bayern liegt …", "Deutschland liegt …"],
	topic: "Vom Heimatort bis zur ganzen Erde",
	note: "Rosenheim, von ganz weit weg gesehen.",
};

const directions: StudioLesson = {
	id: "geogym5-himmelsrichtungen",
	picture: sunPath,
	explore: {
		kind: "slide",
		from: "morgens",
		to: "abends",
		label: "Tageszeit",
		stops: [
			"*Morgens* geht die Sonne ungefähr im *Osten* auf.",
			"*Vormittags* steigt sie. Sie steht im *Südosten*.",
			"*Mittags* steht sie bei uns im *Süden*, am höchsten.",
			"*Nachmittags* sinkt sie. Sie steht im *Südwesten*.",
			"*Abends* geht sie ungefähr im *Westen* unter.",
		],
		goal: 4,
	},
	finalLook: "2",
	hook: "Schick die Sonne über den Himmel! Du blickst nach *Süden*.",
	found: "Osten, Süden, Westen: Die Sonne wird zum *Kompass am Himmel*.",
	pieces: [
		{
			title: "Acht Richtungen",
			text: "Vier *Haupthimmelsrichtungen*: Norden, Osten, Süden, Westen. Dazwischen liegen vier *Nebenhimmelsrichtungen*: NO, SO, SW und NW.",
			picture: rose,
			look: "namen",
		},
		{
			title: "Karten sind genordet",
			text: "Fast immer gilt: oben *Norden*, unten *Süden*, rechts *Osten*, links *Westen*. So beschreibst du Lagen: „Nürnberg liegt *nördlich* von München.“",
			picture: fromMunich,
			look: "0",
		},
		{
			title: "Kompass und Sonne",
			text: "Die *Kompassnadel* zeigt nach *Norden*. Mittags steht die Sonne bei uns im Süden: gegen *12 Uhr*, in der Sommerzeit gegen *13 Uhr*. *Moos* an Bäumen ist kein sicheres Zeichen.",
			look: "2",
		},
	],
	rounds: [
		spot(
			"Die Windrose",
			"Nur Norden ist beschriftet. Tippe auf die gesuchte Richtung.",
			"0",
			ROSE.filter(([id]) => id !== "N").map(([id, , turn], i) => [id, ...roseAt(turn), `Kreis Nummer ${i + 1} im Uhrzeigersinn nach Norden`, 30] as [string, number, number, string, number]),
			[
				["Osten", "O", "Auf einer genordeten Karte liegt Osten rechts."],
				["Südwesten", "SW", "Zwischen Süden (unten) und Westen (links)."],
				["Süden", "S", "Süden liegt Norden gegenüber."],
				["Nordosten", "NO", "Zwischen Norden und Osten."],
				["Nordwesten", "NW", "Zwischen Norden und Westen."],
			],
			"Alle Richtungen sitzen!",
			rose,
		),
		spot(
			"Von München aus gesehen",
			"Welche Stadt ist gemeint? Tippe auf ihren Punkt.",
			"0",
			TOWNS.filter(([name]) => name !== "München").map(([name, lon, lat]) => [name, ...onNear(lon, lat), `schwarzer Punkt bei ${name}`, 34] as [string, number, number, string, number]),
			[
				["Sie liegt im Norden von München.", "Ingolstadt", "Norden ist oben."],
				["Sie liegt weit im Osten.", "Passau", "Osten ist rechts."],
				["Sie liegt im Süden, in den Alpen.", "Garmisch", "Süden ist unten."],
				["Sie liegt im Westen.", "Augsburg", "Westen ist links."],
			],
			"Du beschreibst jede Lage genau!",
			fromMunich,
		),
		tune(
			"Dreh die Karte",
			"Der Kompass liegt fest. Drehe das Kartenblatt.",
			[{ id: "d", label: "Nordpfeil der Karte zeigt nach", stops: ["unten", "links", "oben", "rechts"] }],
			[0],
			([d]) =>
				[
					"Der Nordpfeil zeigt nach Süden. So läufst du *in die falsche Richtung*.",
					"Der Nordpfeil zeigt nach Westen. Das passt *noch nicht*.",
					"Nordpfeil und Nadel zeigen *in dieselbe Richtung*. Jetzt stimmt die Karte!",
					"Der Nordpfeil zeigt nach Osten. Das passt *noch nicht*.",
				][d],
			[
				["So hält Kian die Karte: Norden links.", ([d]) => d === 1, "Achte auf den roten Pfeil mit dem N auf der Karte."],
				["Hilf Kian: Richte sie nach dem Kompass aus.", ([d]) => d === 2, "Der Pfeil auf der Karte muss zeigen wie die rote Nadel."],
			],
			"Jetzt passt die Karte zur Wirklichkeit!",
			{ picture: turning },
		),
	],
	tip: "Wo stand die Sonne in der Mitte ihres Bogens?",
	slips: ["Im Norden steht sie bei uns mittags nie.", "Im Osten geht sie morgens auf."],
	practice: [
		choice("c1", "Wohin zeigt die Nadel eines Kompasses?", "nach Norden", [["zur Sonne", "Die Nadel ist magnetisch, nicht lichtempfindlich."], ["immer nach oben", "Sie dreht sich waagrecht."]], "Die magnetische Nadel zeigt nach Norden.", "Dort ist es auf der Karte oben."),
		tap("t1", "Welche sind *Nebenhimmelsrichtungen*?", ["Südosten", "Westen", "Nordwesten", "Norden"], [0, 2], "Sie liegen zwischen zwei Haupthimmelsrichtungen.", "Ihr Name besteht aus zwei Richtungen."),
	],
	bonus: [
		bonusType(
			"w1",
			"Augsburg liegt westlich von München. In welcher Himmelsrichtung liegt München von Augsburg aus?",
			["Osten", "im Osten", "östlich", "Ost"],
			"Von München nach Augsburg geht es nach Westen. Für den Rückweg kehrt sich die Richtung um. München liegt von Augsburg aus im Osten.",
			"Stell dir den Hinweg als Pfeil vor. Drehe ihn für den Rückweg um.",
		),
		choice(
			"gedreht",
			"Der Nordpfeil zeigt auf deinem Plan nach rechts. In welchen beiden Richtungen liegen dann der obere und der untere Blattrand, vom Mittelpunkt aus gesehen?",
			"oben Westen, unten Osten",
			[["oben Osten, unten Westen", "Dreh eine Windrose so, dass Norden rechts liegt. Wohin wandert Osten?"], ["oben Norden, unten Süden", "Hier ist der Nordpfeil gedreht. Norden liegt am rechten Rand."]],
			"Mit Norden rechts folgt im Uhrzeigersinn unten Osten, links Süden und oben Westen. Der obere Rand liegt also im Westen, der untere im Osten.",
		),
	],
	jobs: ["Beschreibe den Weg von deiner Wohnung zur Schule mit Himmelsrichtungen.", "15 Uhr, Sommerzeit, Sonne: Wie findest du im Wald ungefähr Süden? Wie sicher ist das?"],
	starts: ["Zuerst gehe ich nach …", "Die Sonne steht um 13 Uhr …", "Danach wandert sie weiter nach …"],
	topic: "Sonne, Kompass und Windrose",
	note: "Mittags steht die Sonne im Süden.",
};

const LAT: Control = { id: "b", label: "Breite", stops: ["34° Süd", "0° (Äquator)", "30° Nord", "48° Nord"] };
const LON: Control = { id: "l", label: "Länge", stops: ["78,5° West", "0° (Greenwich)", "11,5° Ost", "31° Ost", "151° Ost"] };
const readGrid = ([b, l]: number[]): string => {
	const town = CITIES.find(([, lat, lon]) => lat === b && lon === l);
	const spelled = `${degrees(LATS[b], "Nord", "Süd")} und ${degrees(LONS[l], "Ost", "West")}`;
	if (town) return `${spelled}: Hier liegt *${town[0]}*!`;
	return b === 1 && l === 1
		? "0° und 0°: Hier kreuzen sich *Äquator* und *Nullmeridian*, im Meer vor Afrika."
		: `${spelled}: Hier liegt keine der vier gesuchten Städte.`;
};
const net: StudioLesson = {
	id: "geogym5-gradnetz",
	picture: grid,
	explore: { kind: "tune", controls: [LAT, LON], start: [1, 1], read: readGrid, goal: ([b, l]) => b === 3 && l === 2 },
	finalLook: "b3 l2",
	hook: "Finde *München*! Es liegt bei 48° Nord und 11,5° Ost.",
	found: "Eine Linie allein genügt nicht. Erst wo sich *Breite und Länge kreuzen*, liegt der Ort.",
	pieces: [
		{
			title: "Breite: Nord oder Süd",
			text: "*Breitenkreise* laufen parallel zum *Äquator* (0°). Er trennt *Nord- und Südhalbkugel*. Bis zu den Polen zählt man *90°*.",
			look: "breite",
			picture: gridGlobe,
		},
		{
			title: "Länge: Ost oder West",
			text: "*Längenhalbkreise* (Meridiane) laufen von Pol zu Pol. Der *Nullmeridian* geht durch *Greenwich* in London. Von dort zählt man bis *180°* nach Osten oder Westen.",
			look: "laenge",
			picture: gridGlobe,
		},
		{
			title: "Erst Breite, dann Länge",
			text: "Ein Grad hat *60 Minuten* (′). München liegt genauer bei *48° 8′ N, 11° 35′ O*: auf der *Nordhalbkugel* und östlich von Greenwich.",
			look: "b3 l2",
			chips: [[c("water", "48° 8′ N", "Breite"), c("map", "11° 35′ O", "Länge")]],
		},
	],
	rounds: [
		tune(
			"Drei Städte, drei Suchzettel",
			"Stell Breite und Länge ein. Welche Stadt taucht auf?",
			[LAT, LON],
			[1, 1],
			readGrid,
			[
				["34° Süd, 151° Ost", ([b, l]) => b === 0 && l === 4, "Süd liegt unter dem Äquator, Ost rechts vom Nullmeridian."],
				["30° Nord, 31° Ost", ([b, l]) => b === 2 && l === 3, "Nord liegt über dem Äquator, Ost rechts vom Nullmeridian."],
				["0°, 78,5° West", ([b, l]) => b === 1 && l === 0, "0° Breite ist der Äquator. West liegt links vom Nullmeridian."],
			],
			"Sydney, Kairo, Quito: alle gefunden!",
		),
		spot(
			"Linien auf der Kugel",
			"Tippe auf die gesuchte Linie oder Stelle.",
			"0",
			[["aequator", 409, 260, "dicke rote Linie rund um die Mitte", 24], ["null", 292, 145, "dicke violette Linie von oben nach unten", 24], ["pol", 330, 60, "weißer Punkt ganz oben", 24], ["breit", 418, 174, "dünne weiße Linie, waagerecht über der roten", 24]],
			[
				["Der Äquator", "aequator", "Er ist gleich weit von beiden Polen entfernt."],
				["Der Nullmeridian durch Greenwich", "null", "Meridiane laufen von Pol zu Pol."],
				["Hier treffen sich alle Meridiane.", "pol", "Sie laufen an den Polen zusammen."],
				["Ein Breitenkreis der Nordhalbkugel", "breit", "Er läuft parallel zum Äquator, nur weiter oben."],
			],
			"Du liest das Gradnetz auch auf der Kugel!",
			gridGlobe,
		),
		place(
			"boxes",
			"Breite oder Länge?",
			"Ordne die Angaben zu.",
			[["b", "geographische Breite", "water"], ["l", "geographische Länge", "map"]],
			[
				["48° N", "b", "Nord und Süd gehören zur Breite."],
				["verläuft parallel zum Äquator", "b", "Das gilt für alle Breitenkreise."],
				["34° S", "b", "Nord und Süd gehören zur Breite."],
				["11° O", "l", "Ost und West gehören zur Länge."],
				["verläuft von Pol zu Pol", "l", "Das gilt für alle Meridiane."],
				["Nullmeridian durch Greenwich", "l", "Er läuft von Pol zu Pol."],
			],
			"Nord und Süd, Ost und West: sauber sortiert!",
		),
	],
	tip: "Die Stadt liegt in England.",
	slips: ["Seit 1884 gilt international der Meridian durch Greenwich.", "Berlin liegt etwa 13° östlich davon."],
	practice: [
		choice("c1", "Welche Angabe nennst du immer *zuerst*?", "die geographische Breite", [["die geographische Länge", "Sie kommt an zweiter Stelle."], ["die Höhe über dem Meer", "Sie gehört nicht zum Gradnetz."]], "Erst Breite, dann Länge: 48° N, 12° O.", "Wie begann der Suchzettel für München?"),
		tap("t1", "Welche Angaben gehören zur *Südhalbkugel*?", ["34° S", "48° N", "10° S", "12° O"], [0, 2], "S heißt: südlich des Äquators.", "Achte auf den Buchstaben hinter der Zahl."),
	],
	bonus: [
		bonusType(
			"minuten",
			"Ein Schiff fährt auf demselben Meridian von 48° 45′ N bis 49° N. Wie viele Minuten der Breite liegen dazwischen?",
			["15", "15′", "15 Minuten"],
			"Ein Grad hat 60 Minuten. Von 48° 45′ bis zum nächsten vollen Grad fehlen 60 − 45, also 15 Minuten.",
			"Schreibe 49° als 48° und 60 Minuten.",
		),
		choice(
			"c3",
			"Warum reicht für einen Notruf „48° N“ nicht?",
			"Der ganze Breitenkreis passt. Die Länge fehlt.",
			[["Die Angabe gilt für den ganzen Meridian. Die Breite fehlt.", "N kennzeichnet den Abstand nördlich des Äquators. Welche Linien laufen parallel dazu?"], ["Der Ort ist erst mit Minuten der Breite genau genug bestimmt.", "Auch 48° 1′ N wäre eine ganze Linie. Welche zweite Richtung fehlt?"]],
			"48° N bezeichnet einen ganzen Breitenkreis. Erst die Länge legt fest, wo auf diesem Kreis Hilfe gebraucht wird.",
		),
	],
	jobs: ["München 48° N, 12° O. Sydney 34° S, 151° O. Was verraten dir die Zahlen?", "Ein Schiff funkt „0°, 0°“. Wo ist es, und warum helfen Gradangaben bei Notrufen?"],
	starts: ["München liegt auf der …", "Die erste Zahl …", "Die zweite Zahl …"],
	topic: "Wie zwei Zahlen einen Ort finden",
	note: "48° N, 11,5° O: Das ist München.",
};

const steep: StudioLesson = {
	id: "geogym5-hoehen",
	picture: contour,
	explore: {
		kind: "slide",
		from: "flach",
		to: "steil",
		label: "Steilheit des Berges",
		stops: [
			"Der Berg ist *flach*. Rechts liegen die Linien *weit* auseinander.",
			"Er wird steiler. Die Linien *rücken zusammen*.",
			"Noch steiler: Von oben sieht der Berg *schmal* aus.",
			"Sehr *steil*: Die Linien liegen *dicht* beieinander.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Mach den Berg *steiler*! Was passiert mit den Linien auf der Karte rechts?",
	found: "Der Berg bleibt *400 m hoch*. Nur die Linien rücken zusammen: *dicht* heißt steil.",
	pieces: [
		{
			title: "Höhenlinien",
			text: "Eine *Höhenlinie* verbindet alle Punkte *gleicher Höhe* über dem Meeresspiegel. *Dicht* beieinander heißt *steil*, *weit* auseinander heißt *flach*. Geschlossene Ringe zeigen einen *Gipfel*.",
			picture: heights,
			look: "0",
		},
		{
			title: "Höhenschichten",
			text: "Die Flächen dazwischen werden gefärbt: *Grün* im Tiefland, dann *Gelb* und *Braun*, *Weiß* im Hochgebirge. Ein *Höhenpunkt* wie „2962“ nennt die genaue Höhe.",
			picture: heights,
			look: "1",
			chips: [[c("land", "Tiefland", "Grün"), c("earth", "höher", "Gelb, Braun"), c("plain", "Hochgebirge", "Weiß")]],
		},
		{
			title: "Schummerung und Profil",
			text: "Die *Schummerung* zeichnet Schatten, als käme Licht von *Nordwesten*: Der Berg wirkt plastisch. Ein *Profil* ist ein Schnitt durch das Gelände, gezeichnet aus Höhenlinien.",
			picture: heights,
			look: "2",
		},
	],
	rounds: [
		tune(
			"Drei Arten, ein Berg",
			"Wähle die Darstellung, die gemeint ist.",
			[{ id: "a", label: "Darstellung", stops: ["Höhenlinien", "Höhenschichten", "Schummerung"] }],
			[0],
			([a]) => ["Linien verbinden Punkte *gleicher Höhe*.", "*Farben* zeigen die Höhenstufen.", "*Schatten* machen den Berg plastisch."][a],
			[
				["Auf einen Blick: Wo ist es tief, wo hoch? Die Farbe verrät es.", ([a]) => a === 1, "Suche die Darstellung mit Grün, Gelb und Braun."],
				["Als würde Licht von Nordwesten darauf scheinen.", ([a]) => a === 2, "Suche die Darstellung mit Licht und Schatten."],
				["Hier liest du ab: Diese Punkte liegen alle 200 m hoch.", ([a]) => a === 0, "Suche die Darstellung mit den Zahlen."],
			],
			"Drei Arten, ein Berg!",
			{ picture: heights, look: ([a]) => String(a) },
		),
		mark(
			"notes",
			"Ein Weg für die Familie",
			"Weg A kreuzt auf *1 km* zehn Höhenlinien, Weg B auf *2 km* auch zehn. Zwischen zwei Linien liegen 20 m. Was stimmt?",
			[
				["Beide Wege gewinnen gleich viel Höhe.", "Zehn Linien, jedes Mal 20 m.", true],
				["Weg A ist steiler.", "Er schafft dieselbe Höhe auf der halben Strecke.", true],
				["Weg B passt besser zu kleinen Kindern.", "Er steigt sanfter an.", true],
				["Weg B führt doppelt so hoch hinauf.", "Die Zahl der Linien ist gleich."],
			],
			"Karte gelesen, Familie glücklich!",
		),
		spot(
			"Wo ist es steil?",
			"Schau auf die Abstände der Linien und tippe.",
			"0",
			[["steil", 130, 200, "linke Seite, Linien sehr dicht", 46], ["flach", 640, 200, "rechte Seite, Linien weit auseinander", 60], ["gipfel", 220, 194, "innerster Ring mit einem Dreieck", 30]],
			[
				["Hier ist der Hang steil.", "steil", "Suche dicht liegende Linien."],
				["Hier steigt es sanft an.", "flach", "Suche weit auseinander liegende Linien."],
				["Hier ist der Gipfel.", "gipfel", "Suche den kleinsten geschlossenen Ring."],
			],
			"Du siehst Berge auf flachem Papier!",
			twoWays,
		),
	],
	tip: "Was geschah mit den Linien, als der Berg steiler wurde?",
	slips: ["Auf flachem Gelände liegen die Linien weit auseinander.", "Flüsse sind blaue Linien."],
	practice: [
		choice("c1", "Was verbindet eine Höhenlinie?", "Punkte gleicher Höhe", [["die höchsten Gipfel", "Gipfel haben verschiedene Höhen."], ["zwei Dörfer", "Dörfer verbinden Straßen."]], "Wer auf einer Höhenlinie läuft, geht weder bergauf noch bergab.", "Es steckt schon im Namen."),
		type("w1", "Von Linie zu Linie sind es 20 m. Du steigst über fünf Abstände. Wie viele Höhenmeter sind das?", ["100", "100 m", "hundert"], "5 · 20 m = 100 m.", "Rechne 20 + 20 + …"),
	],
	bonus: [
		{ ...choice(
			"anstiege",
			"Beide Wege führen auf derselben waagrechten Strecke gleichmäßig bergauf. Welcher Weg ist steiler und warum?",
			"B, weil er auf gleicher Strecke mehr Höhe gewinnt.",
			[["A, weil der Weg höher endet.", "Die Gipfelhöhe allein verrät noch nichts über den Anstieg."], ["Beide sind gleich steil, weil ihre waagrechten Strecken gleich lang sind.", "Die Strecke ist gleich. Vergleiche zusätzlich den Höhengewinn."]],
			"A steigt von 800 auf 900 m, also um 100 m. B steigt von 200 auf 400 m, also um 200 m. Auf derselben Strecke ist B deshalb steiler.",
		), diagram: slopes },
		bonusTap(
			"schatten",
			"Ein Kartenzeichner soll einen Berg plastisch zeigen und die genaue Gipfelhöhe angeben. Welche zwei Einträge erfüllen je eine dieser Aufgaben?",
			["Schummerung mit Licht aus Nordwesten", "ein weißes Farbfeld", "die Höhenlinie 1200 m am Hang", "Höhenpunkt 1456 m am Gipfel"],
			[0, 3],
			"Die Schummerung mit Licht aus Nordwesten lässt den Berg räumlich wirken. Der Höhenpunkt 1456 m nennt die genaue Gipfelhöhe. Farbe und Hanglinie liefern diese Zahl nicht.",
			"Suche eine Darstellung mit Schatten und eine Zahl genau am höchsten Punkt.",
		),
	],
	jobs: ["Woran erkennst du auf der Wanderkarte, ob ein Weg steil oder flach ist?", "Weg A: 1 km, zehn Linien. Weg B: 2 km, zehn Linien. Welcher passt für Kinder?"],
	starts: ["Eine Höhenlinie verbindet …", "Liegen die Linien dicht, …", "Liegen sie weit auseinander, …"],
	topic: "Berge auf flachem Papier lesen",
	note: "Dichte Linien heißt: Hier wird es steil!",
};

const SCALE: Control = { id: "m", label: "Maßstab", stops: ["1 : 25 000", "1 : 50 000"] };
const LENGTH: Control = { id: "w", label: "Strecke auf der Karte", stops: Array.from({ length: 8 }, (_, i) => `${i + 1} cm`) };
const readScale = ([m, w]: number[]): string =>
	`${w + 1} cm auf der Karte sind *${distanceText(metres(w + 1, SCALES[m]))}* in Wirklichkeit.`;
const measure: StudioLesson = {
	id: "geogym5-massstab",
	picture: ruler,
	explore: { kind: "tune", controls: [SCALE, LENGTH], start: [0, 0], read: readScale, goal: ([m, w]) => metres(w + 1, SCALES[m]) === 2000 },
	finalLook: "m0 w7",
	hook: "Stell Karte und Strecke so ein, dass es in Wirklichkeit *2 km* sind!",
	found: "Zwei Wege führen zu 2 km: *8 cm* bei 1 : 25 000 oder *4 cm* bei 1 : 50 000.",
	pieces: [
		{
			title: "Was die Zahl bedeutet",
			text: "*1 : 25 000* heißt: *1 cm* auf der Karte sind *25 000 cm* in Wirklichkeit. Durch 100 geteilt: *250 m*. Durch weitere 1000 geteilt: Kilometer.",
			look: "m0 w0",
		},
		{
			title: "Großer und kleiner Maßstab",
			text: "*Großer Maßstab* (1 : 5000): kleiner Ausschnitt, *viele* Einzelheiten, etwa ein Stadtplan. *Kleiner Maßstab* (1 : 10 000 000): großer Raum, *wenige* Einzelheiten, etwa Europa.",
			look: "0",
			picture: scales,
		},
		{
			title: "Luftlinie und Weg",
			text: "Kartenstrecke *mal* Maßstabszahl ergibt die *Luftlinie*. Der Weg mit Kurven ist *länger*: Miss ihn mit einem *Faden* und lege den Faden ans Lineal.",
			look: "weg",
			picture: scales,
		},
	],
	rounds: [
		tune(
			"Miss die Strecke",
			"Wie lang muss die Strecke auf der Karte sein?",
			[SCALE, LENGTH],
			[0, 0],
			readScale,
			[
				["1 km auf der Karte 1 : 25 000", ([m, w]) => m === 0 && w === 3, "1 cm sind 250 m. Wie oft passt das in 1000 m?"],
				["3 km auf der Karte 1 : 50 000", ([m, w]) => m === 1 && w === 5, "1 cm sind 500 m. Wie oft passt das in 3000 m?"],
				["750 m auf der Karte 1 : 25 000", ([m, w]) => m === 0 && w === 2, "Rechne 250 m plus 250 m plus …"],
			],
			"Du misst wie ein Profi!",
		),
		place(
			"steps",
			"6,4 cm bei 1 : 50 000",
			"Bringe die Rechnung in die richtige Reihenfolge.",
			[["1", "1.", "map"], ["2", "2.", "map"], ["3", "3.", "map"], ["4", "4.", "land"]],
			[
				["6,4 cm auf der Karte messen", "1", "Zuerst brauchst du die Kartenstrecke."],
				["6,4 cm · 50 000 = 320 000 cm", "2", "Kartenstrecke mal Maßstabszahl."],
				["320 000 cm = 3200 m", "3", "Durch 100 geteilt ergibt Meter."],
				["3200 m = 3,2 km", "4", "Durch 1000 geteilt ergibt Kilometer."],
			],
			"Eine Rechnung, vier klare Schritte!",
		),
		place(
			"boxes",
			"Großer oder kleiner Maßstab?",
			"Achtung, das klingt oft verkehrt herum!",
			[["g", "großer Maßstab", "land"], ["k", "kleiner Maßstab", "map"]],
			[
				["Stadtplan 1 : 5000", "g", "Hier ist wenig verkleinert."],
				["Wanderkarte 1 : 25 000", "g", "Du erkennst einzelne Wege."],
				["zeigt einzelne Häuser und Gartenwege", "g", "Viele Einzelheiten heißt: großer Maßstab."],
				["Weltkarte 1 : 90 000 000", "k", "Hier ist riesig viel verkleinert."],
				["Deutschlandkarte 1 : 4 500 000", "k", "Ein ganzes Land passt auf eine Seite."],
			],
			"Große Zahl, kleiner Maßstab: verstanden!",
		),
	],
	tip: "1 cm sind hier 500 m.",
	slips: ["Eine Null ist beim Umrechnen verloren gegangen.", "Eine Null ist dazugekommen."],
	practice: [
		type("w1", "Karte 1 : 25 000: Wie viele Meter sind 1 cm?", ["250", "250 m"], "25 000 cm : 100 = 250 m.", "Streiche zwei Nullen."),
		choice("c1", "Was misst das Lineal zwischen zwei Orten?", "die Luftlinie", [["die Länge der Straße", "Straßen haben Kurven."], ["die Fahrzeit", "Zeit misst du mit der Uhr."]], "Die Luftlinie ist die gerade Verbindung.", "Ein Lineal ist gerade."),
	],
	bonus: [
		bonusType(
			"rueckweg",
			"Der Radweg ist 3 km lang. Du legst einen Faden entlang des Wegs auf eine Karte im Maßstab 1 : 50 000. Wie viele Zentimeter Faden brauchst du?",
			["6", "6 cm", "6cm", "sechs"],
			"1 cm steht für 50 000 cm, also 500 m. In 3000 m passen 500 m sechsmal. Der Faden muss 6 cm lang sein.",
			"Rechne erst in Meter um. Wie oft passt die Strecke für einen Zentimeter auf der Karte in 3 km?",
		),
		bonusTap(
			"ausschnitt",
			"Zwei gleich große Kartenblätter zeigen denselben Mittelpunkt. A hat den Maßstab 1 : 5000, B den Maßstab 1 : 100 000. Welche Aussagen stimmen?",
			["A bietet mehr Platz für einzelne Häuser.", "B reicht weiter ins Umland.", "A zeigt den größeren Ausschnitt.", "B zeigt dieselbe Straße länger als A."],
			[0, 1],
			"Bei A stehen 50 m für jeden Zentimeter, bei B 1000 m. A bietet mehr Platz für einzelne Häuser. B reicht mit demselben Blatt weiter ins Umland.",
			"Vergleiche, wie viel Wirklichkeit jeweils auf einen Zentimeter Papier passt.",
		),
	],
	jobs: ["Karte 1 : 25 000, 8 cm Luftlinie: Wie weit ist es? Erkläre deinen Rechenweg.", "Du planst 30 km. Karte 1 : 100 000, Route 24 cm. Passt das? Warum wird es länger?"],
	starts: ["1 cm entspricht …", "8 cm entsprechen …", "Der Weg auf der Straße …"],
	topic: "Wie lang die Strecke wirklich ist",
	note: "8 cm auf dieser Karte sind 2 km.",
};

const NORTH: Control = { id: "n", label: "nördliche Breite", stops: ["48,1520", "48,1521", "48,1522", "48,1523", "48,1524"], slider: true };
const EAST: Control = { id: "e", label: "östliche Länge", stops: ["11,5920", "11,5921", "11,5922", "11,5923", "11,5924"], slider: true };
const media: StudioLesson = {
	id: "geogym5-geomedien",
	picture: cache,
	explore: {
		kind: "tune",
		controls: [NORTH, EAST],
		start: [0, 0],
		read: (at) => (stepsAway(at) === 0 ? "*0 m*: Hier ist die Dose versteckt!" : `Noch etwa *${stepsAway(at)} m* bis zum Versteck.`),
		goal: (at) => stepsAway(at) === 0,
	},
	finalLook: "n3 e2",
	hook: "Schatzsuche im Park! Geh, bis dein Handy *48,1523 und 11,5922* anzeigt.",
	found: "Jede Stelle der Erde hat ihre *Koordinaten*. Schon die vierte Stelle hinter dem Komma sind nur *einige Meter*.",
	pieces: [
		{
			title: "Satelliten finden dich",
			text: "Dein Handy empfängt Signale von *Navigationssatelliten* wie GPS oder *Galileo*. Daraus berechnet es seine *Position*: im Freien meist auf wenige Meter genau.",
			picture: gps,
			look: "0",
		},
		{
			title: "Digitale Geomedien",
			text: "*Online-Karten*, *Navigations-Apps* und *Luftbilder*, etwa im *BayernAtlas*: Du kannst zoomen, Ebenen ein- und ausblenden und Routen berechnen lassen.",
			look: "n0 e4",
		},
		{
			title: "Grenzen kennen",
			text: "*Ohne Akku oder Empfang* geht nichts. Und wer seinen *Standort teilt*, gibt Daten über sich preis. Darum kannst du auch eine *Papierkarte* lesen.",
			picture: gps,
			look: "leer",
		},
	],
	rounds: [
		place(
			"boxes",
			"Stärke oder Grenze?",
			"Was können digitale Karten gut, was nicht?",
			[["s", "Stärke", "land"], ["g", "Grenze", "fire"]],
			[
				["vom Stadtplan bis zur Weltkarte zoomen", "s", "Das kann keine Papierkarte."],
				["eine Route mit Ankunftszeit berechnen", "s", "Das spart viel Arbeit."],
				["ein Luftbild über die Karte legen", "s", "So vergleichst du Karte und Wirklichkeit."],
				["Ohne Akku bleibt der Bildschirm schwarz.", "g", "Dann stehst du ohne Karte da."],
				["Im tiefen Tal fehlt manchmal der Empfang.", "g", "Berge halten Signale ab."],
				["Ein geteilter Standort verrät, wo du bist.", "g", "Das geht nicht jeden etwas an."],
			],
			"Klug genutzt heißt: beides kennen!",
		),
		mark(
			"notes",
			"Regeln fürs Geocaching",
			"Beim *Geocaching* suchst du einen versteckten Behälter mit Koordinaten. Welche Regeln gelten?",
			[
				["Auf den Wegen bleiben.", "Das schützt Pflanzen und Tiere.", true],
				["Schutzgebiete und Privatgrund achten.", "Dort hast du nichts zu suchen.", true],
				["Nichts beschädigen.", "Der nächste Mensch will auch suchen.", true],
				["Den Behälter mit nach Hause nehmen.", "Er bleibt im Versteck, für alle."],
				["Büsche ausreißen, um besser zu sehen.", "Das zerstört die Natur."],
			],
			"So macht die Suche allen Spaß!",
		),
		talk(
			"Darf jeder wissen, wo du bist?",
			"Luis zeigt Leonie eine App. Hilf Leonie bei den Antworten.",
			"luis",
			"leonie",
			[
				["Die App will ständig meinen Standort. Soll ich „immer“ antippen?", [["Nur, wenn du die Karte gerade benutzt.", "", true], ["Klar, immer ist am einfachsten.", "Dann sammelt die App auch Daten, wenn du sie nicht brauchst."], ["Ist doch egal.", "Der Standort verrät viel über dich."]]],
				["Ich stelle meinen Standort jeden Tag öffentlich ins Netz.", [["Dann kann jeder sehen, wo du wohnst.", "", true], ["Super, dann finden dich alle.", "Auch Fremde. Das ist gefährlich."], ["Das machen doch alle.", "Das macht es nicht sicherer."]]],
				["Und im Wald ohne Empfang?", [["Da hilft eine Wanderkarte aus Papier.", "", true], ["Einfach schneller laufen.", "Ohne Richtung hilft Tempo nicht."], ["Das Handy schütteln.", "Davon kommt kein Signal."]]],
			],
			"Gut, ich stelle es gleich um!",
			"Deine Daten gehören dir!",
		),
	],
	tip: "Was kreist hoch über dem Park?",
	slips: ["Ein Kompass zeigt nur eine Richtung.", "Die Uhrzeit verrät nicht, wo du bist."],
	practice: [
		tap("t1", "Was sind *digitale Geomedien*?", ["Navigations-App", "Schulatlas aus Papier", "BayernAtlas im Internet", "Online-Karte"], [0, 2, 3], "Der gedruckte Atlas ist auch nützlich, aber nicht digital.", "Digital heißt: am Bildschirm."),
		choice("c1", "Wie genau ist die Position im Freien meistens?", "auf wenige Meter genau", [["auf 100 km genau", "Dann fände niemand den Weg."], ["auf den Millimeter genau", "So genau ist ein Handy nicht."]], "Zwischen hohen Häusern oder im Tal wird es ungenauer.", "Reicht es, um einen Baum im Park zu finden?"),
	],
	bonus: [
		bonusTap(
			"privat",
			"Nia teilt jeden Morgen von zu Hause bis zur Schule ihren Standort öffentlich. Welche zwei Dinge lassen sich aus dieser Spur ablesen?",
			["wer mit ihr geht", "warum sie einen Umweg nimmt", "wo ihre Wege beginnen", "wann sie das Haus verlässt"],
			[2, 3],
			"Die Spur zeigt Startorte und Zeiten. Andere können erkennen, wo Nias Wege beginnen und wann sie das Haus verlässt. Begleitung und Gründe für Umwege bleiben offen.",
			"Was verraten die Punkte und Uhrzeiten auf der Karte wirklich?",
		),
		choice(
			"orientieren",
			"Der Akku ist leer. Du hast einen Papierplan und stehst an einer Kreuzung mit zwei Straßenschildern. Wie bestimmst du mit den Schildern deinen Standort am genauesten?",
			"Beide Straßennamen suchen und ihren Schnittpunkt markieren.",
			[["Nur die längere Straße suchen und ihre Mitte markieren.", "Ein Straßenname passt zu vielen Stellen. Was grenzt die Stelle weiter ein?"], ["Den letzten Standort vor dem Ausfall auf dem Plan markieren.", "Seit dem letzten Signal kannst du weitergegangen sein. Welche Hinweise hast du jetzt?"]],
			"Wo sich beide Straßen auf dem Plan kreuzen, passen beide Schilder. Ihr Schnittpunkt grenzt den Standort genauer ein als eine Straße oder der letzte Handyort.",
		),
	],
	jobs: ["Vergleiche Navigations-App und Wanderkarte. Nenne je zwei Vorteile.", "Eure Klasse geht Geocachen im Stadtpark. Schreibe vier Regeln, begründe zwei."],
	starts: ["Die App kann …", "Die Wanderkarte braucht …", "Beide zeigen …"],
	topic: "Schatzsuche mit Koordinaten",
	note: "48,1523 und 11,5922: Schatz gefunden!",
};

export const PLANET: StudioLesson[] = [home, deep, parts, alive, protect, levels, directions, net, steep, measure, media];
