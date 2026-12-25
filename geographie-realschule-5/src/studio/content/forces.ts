// Lernbereich 4: forces from inside and outside, and living with them.
import { belts, bottles, COUNTS, course, diving, elsewhere, flood, frost, JOURNEY, loss, plans, plates, rocks, slope, SPOTS, stones, volcano } from "../scenes/forces";
import { onWorld } from "../scenes/world";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, tune, type } from "./make";

const MOTION: Control = { id: "p", label: "Die Platten", stops: ["driften auseinander", "stoßen zusammen", "gleiten vorbei"] };
const TIME: Control = { id: "t", label: "Zeit", stops: ["am Anfang", "viel später", "noch viel später"] };
const readPlates = ([p, t]: number[]): string =>
	[
		["Ein *Riss* öffnet sich. Darunter ist es glühend heiß.", "Die Lücke füllt sich mit aufsteigendem *Magma*.", "Neues Gestein und ein *Vulkan* sind entstanden, wie auf Island."],
		["Zwei Platten *drücken* gegeneinander.", "Die Schichten *falten* sich nach oben.", "Ein *Faltengebirge* ist entstanden, wie die Alpen oder der Himalaya."],
		["Straße und Bach laufen noch *gerade* durch.", "Ein Ruck: Die *Erde bebt*, die Straße reißt.", "Nach vielen Beben ist alles weit *versetzt*, wie in Kalifornien."],
	][p][t];
const plate: StudioLesson = {
	id: "geo-platten",
	picture: plates,
	explore: { kind: "tune", controls: [MOTION, TIME], start: [0, 0], read: readPlates, goal: ([p, t]) => p === 1 && t === 2 },
	finalLook: "p1 t2",
	hook: "Lass zwei *Erdplatten* zusammenstoßen und warte sehr lange. Was wächst in der Mitte?",
	found: "Kräfte aus dem Erdinneren bauen *Gebirge*, *Vulkane* und lösen *Erdbeben* aus. Das dauert Millionen Jahre.",
	pieces: [
		{
			title: "Platten in Bewegung",
			text: "Die feste Erdhülle besteht aus großen *Platten*. Sie bewegen sich nur *wenige Zentimeter im Jahr*. Der Antrieb kommt *aus dem Erdinneren*. Solche Kräfte heißen *endogen*.",
			look: "p0 t1",
		},
		{
			title: "Island und Japan",
			text: "Bei *Island* driften Platten *auseinander*. Bei *Japan* bewegen sie sich *aufeinander zu*, und eine *taucht ab*. An beiden Orten gibt es *Vulkane und Erdbeben*.",
			look: "namen",
			picture: diving,
		},
		{
			title: "Das Muster auf der Karte",
			text: "Die meisten Vulkane (Dreiecke) liegen an *Plattengrenzen*, aber *nicht alle*. An welchem Tag das nächste Erdbeben kommt, verrät die Karte *nicht*.",
			look: "namen",
			picture: belts,
		},
	],
	rounds: [
		spot(
			"Wo passiert was?",
			"Gelb: auseinander. Rot: zusammen. Lila: seitlich vorbei. Tippe auf den Ort.",
			"0",
			[
				["island", ...onWorld(...SPOTS.island), "Dreieck oben in der Mitte, im Nordatlantik auf gelber Linie", 28],
				["japan", ...onWorld(...SPOTS.japan), "Dreieck rechts, an der Ostküste Asiens", 28],
				["himalaya", ...onWorld(...SPOTS.himalaya), "rote Linie mitten in Asien, ohne Dreieck", 26],
				["anden", ...onWorld(...SPOTS.anden), "Dreieck an der Westküste Südamerikas", 28],
				["hawaii", ...onWorld(...SPOTS.hawaii), "Dreieck ganz links, allein im Pazifik", 28],
			],
			[
				["Island: Platten driften auseinander.", "island", "Suche eine Insel im Nordatlantik auf der gelben Linie."],
				["Japan: Eine Meeresplatte taucht ab.", "japan", "Suche die Inseln im Osten von Asien."],
				["Himalaya: Zwei Kontinente stoßen zusammen.", "himalaya", "Das Gebirge liegt nördlich von Indien, auf der roten Linie."],
				["Hawaii: ein Vulkan mitten auf einer Platte.", "hawaii", "Suche ein Dreieck, das auf keiner Linie liegt."],
			],
			"Du liest das Muster der Erde!",
			belts,
		),
		tune(
			"Baue drei Landschaften",
			"Wähle Bewegung und Zeit.",
			[MOTION, TIME],
			[0, 0],
			readPlates,
			[
				["Lass einen Vulkan wie auf Island entstehen.", ([p, t]) => p === 0 && t === 2, "Auf Island driften die Platten auseinander. Das braucht viel Zeit."],
				["Versetze die Straße weit, wie in Kalifornien.", ([p, t]) => p === 2 && t === 2, "Dort gleiten Platten seitlich aneinander vorbei."],
				["Falte ein Gebirge wie den Himalaya auf.", ([p, t]) => p === 1 && t === 2, "Dafür müssen zwei Platten zusammenstoßen."],
			],
			"Drei Bewegungen, drei Landschaften!",
		),
		place(
			"boxes",
			"Von innen oder von außen?",
			"Woher kommt die Kraft? Ordne zu.",
			[["i", "aus dem Erdinneren", "fire"], ["a", "von außen", "water"]],
			[
				["Ein Vulkan bricht aus.", "i", "Magma steigt aus der Tiefe auf."],
				["Die Erde bebt.", "i", "Platten verhaken sich und rucken weiter."],
				["Ein Gebirge faltet sich auf.", "i", "Das machen Platten, die zusammenstoßen."],
				["Ein Fluss trägt sein Ufer ab.", "a", "Das macht fließendes Wasser."],
				["Wind weht Sand davon.", "a", "Wind wirkt an der Oberfläche."],
			],
			"Endogen heißt: Die Kraft kommt von innen!",
		),
	],
	tip: "Such den Vorgang, dessen Kraft aus der Tiefe kommt.",
	slips: ["Ein Fluss wirkt von außen auf die Erde.", "Wind wirkt von außen auf die Erde."],
	practice: {
		1: [
			tap("t1", "Was entsteht oder passiert oft an *Plattengrenzen*?", ["Vulkane", "Regenbogen", "Erdbeben", "Gebirge"], [0, 2, 3], "Ein Regenbogen entsteht durch Sonne und Regentropfen.", "Drei haben mit dem Erdinneren zu tun."),
			choice("c1", "Wie bewegen sich die Platten bei *Island*?", "auseinander", [["aufeinander zu", "So ist es bei Japan."], ["gar nicht", "Alle Platten bewegen sich langsam."]], "In die Lücke steigt Magma auf. So entsteht neues Gestein.", "Denk an den Riss im ersten Bild."),
		],
		2: [
			choice("c2", "Eine Karte zeigt viele Erdbeben rund um den Pazifik. Was darfst du daraus schließen?", "Dort liegen wahrscheinlich Plattengrenzen.", [["Morgen bebt dort sicher die Erde.", "Einen genauen Tag kann die Karte nicht nennen."], ["Der Pazifik verursacht die Beben.", "Das Wasser ist nicht der Antrieb."]], "Die Häufung passt zum Muster der Plattengrenzen. Den Zeitpunkt kennt niemand."),
			choice("c3", "Hawaii hat Vulkane, liegt aber mitten auf einer Platte. Was zeigt das?", "Nicht jeder Vulkan liegt an einer Plattengrenze.", [["Die Karte ist falsch.", "Das Muster gilt für viele, nicht für alle Vulkane."], ["Hawaii hat keine Vulkane.", "Auf Hawaii gibt es sehr aktive Vulkane."]], "Ein Muster kann Ausnahmen haben."),
			tap("t2", "Was haben *Island und Japan* gemeinsam?", ["Vulkane", "Platten, die auseinanderdriften", "Erdbeben", "Lage an Plattengrenzen"], [0, 2, 3], "Bei Japan bewegen sich die Platten aufeinander zu."),
		],
	},
	jobs: ["Vergleiche Island und Japan: Was ist verschieden, was ist gleich?", "Eine Karte zeigt viele Erdbeben am Pazifikrand. Was weißt du jetzt, was bleibt offen?"],
	starts: ["Bei Island driften …", "Bei Japan bewegen sich …", "An beiden Orten gibt es …"],
	topic: "Kräfte aus dem Inneren der Erde",
	note: "Zwei Platten stoßen zusammen, ein Gebirge wächst.",
};

const stone: StudioLesson = {
	id: "geo-gesteine",
	picture: rocks,
	explore: {
		kind: "slide",
		from: "Gebirge",
		to: "Vulkan",
		label: "Weg des Sandkorns",
		stops: [
			"Das Körnchen steckt noch im *Fels* am Berg.",
			"Regen und Frost lösen es. Ein *Fluss* trägt es fort.",
			"Im ruhigen Meer sinkt es zu Boden: *Ablagerung*.",
			"Neue Schichten drücken. Aus Sand wird *Sandstein*.",
			"Tief unten verändern *Druck und Hitze* das Gestein.",
			"Noch heißer: Das Gestein *schmilzt* zu Magma.",
			"Die Schmelze steigt auf, kühlt ab und wird wieder *fest*.",
		],
		goal: JOURNEY.length - 1,
	},
	finalLook: "3",
	hook: "Schick ein *Sandkorn* auf die Reise! Was wird unterwegs aus ihm?",
	found: "Gestein bleibt nicht für immer gleich. Es bricht, lagert sich ab, verändert sich, schmilzt: ein *Kreislauf*.",
	pieces: [
		{
			title: "Fest geworden: magmatisch",
			text: "*Magma* ist geschmolzenes Gestein in der Tiefe. Fließt es oben heraus, heißt es *Lava*. Kühlt es ab, entsteht *magmatisches Gestein*, zum Beispiel Granit.",
			look: "6",
		},
		{
			title: "Abgelagert: Sedimentgestein",
			text: "*Verwitterung* lockert Körner, ein *Fluss* trägt sie fort. Im ruhigen Wasser *lagern* sie sich ab. Neue Schichten verdichten und verkitten sie zu *Sandstein*.",
			look: "2",
		},
		{
			title: "Umgewandelt",
			text: "*Druck und Hitze* verändern Gestein, *ohne es ganz zu schmelzen*. So entsteht etwa *Gneis*. Es gibt viele Wege, aber *keine feste Reihenfolge*.",
			look: "namen",
			picture: stones,
			chips: [[c("fire", "Granit", "magmatisch"), c("sun", "Sandstein", "Sediment"), c("plain", "Gneis", "umgewandelt")]],
		},
	],
	rounds: [
		spot(
			"Steine bestimmen",
			"Schau genau hin: Körner, Schichten oder wellige Streifen?",
			"0",
			[["granit", 146, 200, "linker Stein, bunt gesprenkelt", 90], ["sand", 400, 200, "mittlerer Stein, gelb mit Schichten", 90], ["gneis", 654, 200, "rechter Stein, grau mit welligen Streifen", 90]],
			[
				["Sandkörner lagerten sich in Schichten ab.", "sand", "Suche waagerechte Schichten."],
				["Magma erstarrte langsam in der Tiefe.", "granit", "Suche viele verschiedene Körner, die ineinander sitzen."],
				["Druck und Hitze haben ihn umgewandelt.", "gneis", "Suche verbogene, wellige Streifen."],
			],
			"Granit, Sandstein, Gneis: alle erkannt!",
			stones,
		),
		place(
			"steps",
			"Vom Gebirge zum Sandstein",
			"Bringe den Weg in die richtige Reihenfolge.",
			[["1", "1.", "earth"], ["2", "2.", "water"], ["3", "3.", "sun"], ["4", "4.", "fire"]],
			[
				["Verwitterung lockert den Fels.", "1", "Zuerst muss sich ein Korn lösen."],
				["Ein Fluss trägt den Sand fort.", "2", "Jetzt reist das gelöste Korn."],
				["Der Sand lagert sich in einem Becken ab.", "3", "Wo das Wasser ruhig ist, sinkt der Sand."],
				["Schichten verdichten und verkitten ihn.", "4", "Erst am Ende ist der Stein fest."],
			],
			"Ein Weg, der sehr lange dauert!",
		),
		place(
			"boxes",
			"Wie ist es entstanden?",
			"Ordne den Vorgang der Gesteinsgruppe zu.",
			[["m", "magmatisch", "fire"], ["s", "Sediment", "sun"], ["u", "umgewandelt", "plain"]],
			[
				["Lava kühlt ab und wird fest.", "m", "Hier wird eine Schmelze fest."],
				["Magma erstarrt in der Tiefe.", "m", "Hier wird eine Schmelze fest."],
				["Sand wird abgelagert und verkittet.", "s", "Hier lagern sich Körner ab."],
				["Schlamm wird unter neuen Schichten fest.", "s", "Hier lagert sich etwas ab."],
				["Gestein verändert sich unter Druck, schmilzt aber nicht.", "u", "Hier bleibt das Gestein fest."],
			],
			"Drei Wege, drei Gruppen!",
		),
	],
	tip: "Der Name verrät es schon ein wenig.",
	slips: ["Magma ist geschmolzen, nicht aus Sand zusammengedrückt.", "Einen Satelliten bauen Menschen."],
	practice: {
		1: [
			choice("c1", "Was ist der Unterschied zwischen Magma und Lava?", "Magma ist in der Tiefe, Lava fließt an der Oberfläche.", [["Magma ist kalt, Lava ist heiß.", "Beide sind glühend heiß."], ["Magma ist fest, Lava ist flüssig.", "Beide sind geschmolzen."]], "Es ist dieselbe Schmelze an verschiedenen Orten.", "Achte auf den Ort im Bild."),
			tap("t1", "Welche Gesteine hast du kennengelernt?", ["Granit", "Asphalt", "Sandstein", "Gneis"], [0, 2, 3], "Asphalt stellen Menschen her.", "Eines davon liegt auf der Straße."),
		],
		2: [
			choice("c2", "Ein Schaubild sagt: „Jedes Gestein war zuerst Sandstein.“ Was sagst du?", "Falsch: Magma kann auch direkt erstarren.", [["Richtig, das ist die feste Reihenfolge.", "Im Kreislauf gibt es viele Wege."], ["Falsch: Sandstein gibt es gar nicht.", "Aus Sandstein sind sogar Kirchen gebaut."]], "Zeichne mehrere Pfeile: Es gibt keinen Pflichtweg."),
			type("w1", "In welchem Zustand ist Magma: fest oder geschmolzen?", ["geschmolzen", "flüssig"], "Erst beim Abkühlen wird aus Magma festes Gestein."),
			choice("c3", "Du findest einen Stein mit Muschelabdrücken in Schichten. Zu welcher Gruppe gehört er wahrscheinlich?", "Sedimentgestein", [["magmatisches Gestein", "In glühender Schmelze bleibt keine Muschel übrig."], ["Er ist kein Gestein.", "Auch Stein mit Abdrücken ist Gestein."]], "Muscheln sanken ins Sediment und wurden zugedeckt."),
		],
	},
	jobs: ["Erkläre einen möglichen Weg vom Gebirge zum Sandstein.", "Ein Schaubild sagt: Jedes Gestein muss zuerst Sandstein werden. Wie verbesserst du es?"],
	starts: ["Verwitterung lockert …", "Ein Fluss trägt …", "Später wird daraus …"],
	topic: "Der Kreislauf der Gesteine",
	note: "Aus losem Sand ist Sandstein geworden.",
};

const RAIN: Control = { id: "r", label: "Regen", stops: ["trocken", "starker Regen"] };
const PLANTS: Control = { id: "b", label: "Boden", stops: ["kahl", "bewachsen"] };
const TILT: Control = { id: "h", label: "Hang", stops: ["flach", "steil"] };
const readSlope = ([r, b, h]: number[]): string =>
	r === 0
		? "Ohne Regen spült hier *kein Wasser* Boden weg."
		: [
				"Wurzeln *halten den Boden* fest, das Wasser versickert.",
				"Der Hang ist steil. Trotzdem halten die Pflanzen *viel Boden* zurück.",
				"Ohne Pflanzen reißt das Wasser *Rinnen* in den Boden.",
				"Steil und kahl: Das Wasser schießt hinunter und nimmt *sehr viel Boden* mit.",
			][loss(r, b, h)];
const wear: StudioLesson = {
	id: "geo-abtragung",
	picture: slope,
	explore: { kind: "tune", controls: [RAIN, PLANTS, TILT], start: [0, 1, 0], read: readSlope, goal: ([r, b, h]) => loss(r, b, h) === 3 },
	finalLook: "r1 b0 h1",
	hook: "Wann verliert ein Feld am *meisten Boden*? Verstelle Regen, Pflanzen und Hang.",
	found: "Der Regen allein entscheidet nicht. *Kahl und steil* zusammen macht den Unterschied.",
	pieces: [
		{
			title: "Verwitterung",
			text: "Wasser *gefriert* im Spalt und braucht *mehr Platz*. Der Fels zerbricht *an Ort und Stelle*. Auch starker Wechsel von *Hitze und Kälte* lockert Gestein.",
			look: "f1",
			picture: frost,
		},
		{
			title: "Abtragung und Ablagerung",
			text: "*Erosion* heißt: Boden oder Gestein wird *abgetragen*. Wasser und Wind *transportieren* es. Wo das Wasser ruhiger wird, bleibt es liegen: *Sedimentation*.",
			look: "namen",
			picture: course,
		},
		{
			title: "Kräfte von außen",
			text: "Wasser, Wind und Temperatur wirken *von außen* auf die Erde: *exogene* Kräfte. *Pflanzen*, *Hang* und *Bodenart* bestimmen, wie viel verloren geht.",
			look: "r1 b1 h1",
		},
		{
			title: "Überall auf der Welt",
			text: "Der Fluss Colorado hat in Nordamerika den *Grand Canyon* ausgegraben. Der Nil hat in Ägypten ein *Delta* aus Schlamm abgelagert. In der *Sahara* häuft der Wind Dünen auf.",
			look: "0",
			picture: elsewhere,
		},
	],
	rounds: [
		tune(
			"Sprenge den Fels!",
			"Du hast nur Wasser und Frost.",
			[{ id: "f", label: "Zeit", stops: ["Tag: Regen", "Nacht: Frost", "Morgen: Tauwetter"] }],
			[0],
			([f]) => ["Regenwasser läuft in den *Spalt*.", "Das Wasser wird zu *Eis*. Es dehnt sich aus und *drückt*.", "Das Eis taut. Der Fels ist *zerbrochen*."][f],
			[
				["Lass das Wasser im Spalt gefrieren.", ([f]) => f === 1, "Wasser gefriert, wenn es unter 0 °C kalt wird."],
				["Lass es tauen: Was ist passiert?", ([f]) => f === 2, "Stell die Zeit auf den nächsten Morgen."],
			],
			"Frostsprengung: Verwitterung ganz ohne Hammer!",
			{ picture: frost },
		),
		spot(
			"Vier Vorgänge, ein Bild",
			"Tippe auf die Stelle, zu der der Satz passt.",
			"0",
			[["fels", 86, 96, "rissiger Fels oben links", 54], ["rinne", 236, 186, "braune Rinnen am Hang", 44], ["bach", 430, 270, "schneller Bach", 44], ["bank", 604, 328, "Sandbank im See", 46]],
			[
				["Frost lockert das Gestein.", "fels", "Suche die Risse."],
				["Regen trägt Boden vom Hang ab.", "rinne", "Suche die braunen Rinnen."],
				["Der Sand wird weitertransportiert.", "bach", "Suche schnell fließendes Wasser."],
				["Der Sand bleibt liegen.", "bank", "Suche die ruhige Stelle im See."],
			],
			"Verwitterung, Abtragung, Transport, Ablagerung!",
			course,
		),
		place(
			"boxes",
			"Lockern, wegtragen, ablagern",
			"Ordne die Beobachtungen zu.",
			[["v", "Verwitterung", "plain"], ["e", "Abtragung und Transport", "water"], ["s", "Ablagerung", "sun"]],
			[
				["Eis weitet einen Spalt im Fels.", "v", "Das Gestein bleibt noch an seinem Ort."],
				["Ein Bach nimmt Sand mit.", "e", "Hier bewegt sich das Material."],
				["Wind trägt feinen Boden vom Feld.", "e", "Hier bewegt sich das Material."],
				["Kies bleibt an einer ruhigen Stelle liegen.", "s", "Hier kommt das Material zur Ruhe."],
				["In der Sahara wächst eine Düne: Sand bleibt liegen.", "s", "Hier kommt das Material zur Ruhe."],
			],
			"Du hältst die Vorgänge gut auseinander!",
		),
	],
	tip: "Denk an die Rinnen am kahlen Hang.",
	slips: ["Erstarrung gehört zum Magma, also zu Kräften von innen.", "Die Drehung der Erde macht Tag und Nacht."],
	practice: {
		1: [
			choice("c1", "Warum kann Eis einen Fels sprengen?", "Wasser braucht als Eis mehr Platz.", [["Eis ist schärfer als Stein.", "Eis schneidet den Stein nicht."], ["Eis ist schwerer als Wasser.", "Eis ist sogar leichter: Es schwimmt."]], "Das Eis drückt den Spalt immer weiter auf.", "Was passiert mit einer vollen Flasche im Gefrierfach?"),
			tap("t1", "Was hält den Boden am Hang fest?", ["Wurzeln", "starker Regen", "eine Wiese", "Bäume"], [0, 2, 3], "Regen spült Boden weg, Pflanzen halten ihn.", "Alles, was wächst."),
		],
		2: [
			choice("c2", "Zwei Felder bekommen gleich viel Regen. Eines verliert viel mehr Boden. Woran kann das liegen?", "Es ist steiler und kahl.", [["Es hat mehr Regen bekommen.", "Beide bekamen gleich viel."], ["Es ist bewachsen.", "Pflanzen halten den Boden fest."]], "Hang, Pflanzen und Bodenart wirken zusammen."),
			choice("c3", "Nach dem Winter liegen lose Steine unter einer Felswand. Was ist wahrscheinlich passiert?", "Frost hat den Fels gelockert.", [["Der Wind hat sie dorthin getragen.", "Große Steine kann Wind kaum tragen."], ["Dort war ein Vulkan.", "Dafür gibt es keinen Hinweis."]], "Im Winter gefriert Wasser in den Spalten immer wieder."),
			choice("c4", "Der Nil hat an seiner Mündung in Ägypten viel Schlamm zurückgelassen. Wie heißt der Vorgang?", "Ablagerung", [["Verwitterung", "Der Schlamm war schon locker und kam mit dem Fluss."], ["Erstarrung", "Hier war kein heißes Magma im Spiel."]], "Nahe am Meer fließt der Nil langsam. Der Schlamm sinkt zu Boden."),
			tap("t2", "Welche Kräfte wirken *von außen*?", ["Wasser", "Plattenbewegung", "Wind", "Frost"], [0, 2, 3], "Plattenbewegungen haben ihren Antrieb im Erdinneren."),
		],
	},
	jobs: ["Beschreibe den Weg eines Sandkorns vom Hang bis zur Ablagerung im Bach.", "Zwei Felder bekommen gleich viel Regen. Warum verliert eines mehr Boden?"],
	starts: ["Zuerst lockert …", "Dann trägt der Regen …", "Im ruhigen Wasser …"],
	topic: "Wasser, Wind und Frost bei der Arbeit",
	note: "Steil und kahl: Hier geht viel Boden verloren.",
};

const HOUSES: Control = { id: "h", label: "Neue Häuser", stops: ["am Hang", "im Tal", "weiter weg"] };
const CARE: Control = { id: "v", label: "Vorsorge", stops: ["keine", "Messgerät und Fluchtweg"] };
const ERUPT: Control = { id: "a", label: "Vulkan", stops: ["ruhig", "bricht aus"] };
const readVolcano = ([h, v, a]: number[]): string =>
	a === 0
		? `Der Vulkan ist ruhig. ${v ? "Ein *Messgerät* überwacht ihn, der *Fluchtweg* ist markiert." : "Auf seinen Böden wächst viel. Aber *niemand misst* mit."}`
		: `${v ? "Alle wurden *rechtzeitig gewarnt*." : "Der Ausbruch kommt *überraschend*."} ${h === 2 ? "Die Lava erreicht die Häuser nicht." : "Die *Lava* trifft die Häuser."}`;
const NOBUILD: Control = { id: "n", label: "Aue am Fluss", stops: ["frei", "bebaut"] };
const WATER: Control = { id: "w", label: "Wasserstand", stops: ["normal", "Hochwasser"] };
const risk: StudioLesson = {
	id: "geo-naturrisiken",
	picture: volcano,
	explore: { kind: "tune", controls: [HOUSES, CARE, ERUPT], start: [0, 0, 0], read: readVolcano, goal: ([h, v, a]) => h === 2 && v === 1 && a === 1 },
	finalLook: "h2 v1 a1",
	hook: "Plane das Dorf so, dass bei einem *Ausbruch* Menschen und Häuser sicher sind!",
	found: "Den Ausbruch konntest du nicht verhindern. Aber *Standort und Vorsorge* haben den Schaden klein gehalten.",
	pieces: [
		{
			title: "Warum dort leben?",
			text: "Vulkanische Böden sind oft *fruchtbar*. Heißes Gestein liefert *Wärme und Strom*. Auch *Wind* und *Flüsse* liefern Energie. Naturkräfte bringen also auch *Nutzen*.",
			look: "h0 v0 a0",
		},
		{
			title: "Vorsorge senkt das Risiko",
			text: "*Gefahrenkarten* zeigen, wo man nicht bauen sollte. *Messgeräte* warnen, *Fluchtwege* werden geübt. Das alles senkt das Risiko. Einen Ausbruch verhindert es *nicht*.",
			look: "h2 v1 a0",
		},
		{
			title: "Platz für den Fluss",
			text: "Eine freie *Aue* nimmt *Hochwasser* auf. Ganz sicher ist man trotzdem nie. Im Ernstfall gilt, was *Behörden* und begleitende *Erwachsene* sagen.",
			look: "n0 w1",
			picture: flood,
		},
	],
	rounds: [
		tune(
			"Rette das Dorf am Fluss",
			"Links liegt die Aue, rechts das Dorf.",
			[NOBUILD, WATER],
			[1, 0],
			([n, w]) =>
				w === 0
					? n
						? "Normales Wasser: Die Häuser in der *Aue* stehen trocken."
						: "Normales Wasser: Die Aue ist eine grüne *Wiese* mit Bäumen."
					: n
						? "Der Fluss hat links *keinen Platz*. Das Wasser steigt im Dorf."
						: "Das Wasser breitet sich in der *Aue* aus. Das Dorf bleibt trocken.",
			[
				["Was passiert bei Hochwasser, wenn die Aue bebaut ist?", ([n, w]) => n === 1 && w === 1, "Lass die Aue bebaut und stell den Wasserstand hoch."],
				["Hochwasser kommt. Halte das Dorf trocken!", ([n, w]) => n === 0 && w === 1, "Der Fluss braucht Platz, bevor er das Dorf erreicht."],
			],
			"Platz für Wasser schützt die Orte flussabwärts!",
			{ picture: flood },
		),
		place(
			"boxes",
			"Nutzen, Vorsorge oder leeres Versprechen?",
			"Ordne die Sätze zu.",
			[["n", "Nutzen", "land"], ["v", "Vorsorge", "people"], ["x", "leeres Versprechen", "fire"]],
			[
				["Vulkanwärme heizt Häuser.", "n", "Hier hilft die Natur den Menschen."],
				["Ein Wasserrad erzeugt Strom.", "n", "Hier hilft die Natur den Menschen."],
				["Die Schule übt den Fluchtweg.", "v", "Das bereitet auf den Ernstfall vor."],
				["Neue Häuser stehen außerhalb der Gefahrenzone.", "v", "Das senkt den möglichen Schaden."],
				["Dieser Deich hält jedes Hochwasser ab.", "x", "Niemand kann jedes denkbare Hochwasser kennen."],
				["Unser Messgerät verhindert den Ausbruch.", "x", "Messen heißt nicht verhindern."],
			],
			"Du erkennst, was Schutz leisten kann!",
		),
		talk(
			"Frage an Herrn Brandl",
			"Der Bürgermeister will bauen. Frage klug nach!",
			"mayor",
			"kian",
			[
				["Wir bauen neue Häuser direkt in die Aue. Schön am Wasser!", [["Wohin fließt dann das Hochwasser?", "", true], ["Super, dann kann man aus dem Fenster angeln!", "Lustig, aber was passiert bei Hochwasser?"]]],
				["Hm. Wir bauen einfach einen Deich. Dann ist alles sicher.", [["Dann kann ja nie etwas passieren.", "Kein Deich hält jedes Hochwasser ab."], ["Ein Deich hilft, aber er schützt nicht vor jedem Hochwasser.", "", true]]],
				["Was schlägst du vor?", [["Zuerst die Gefahrenkarte und die Orte flussabwärts anschauen.", "", true], ["Einfach abstimmen, ohne Karte.", "Ohne Karte weiß niemand, wo das Wasser hinläuft."]]],
			],
			"Gute Fragen! Die nehme ich mit in den Gemeinderat.",
			"So fragt jemand, der räumlich denkt!",
		),
	],
	tip: "Vorsicht bei „jeden“ und „an jedem Ort“.",
	slips: ["Warnen ist nicht verhindern.", "Ein Deich nützt am Vulkan nichts."],
	practice: {
		1: [
			tap("t1", "Was ist *Vorsorge* am Vulkan?", ["Gefahrenkarte lesen", "Fluchtweg üben", "auf dem Krater zelten"], [0, 1], "Karten und Übungen senken das Risiko.", "Was hilft, bevor etwas passiert?"),
			choice("c1", "Warum leben Menschen trotz Gefahr am Vulkan?", "Die Böden sind oft fruchtbar.", [["Dort ist es immer kühl.", "Das stimmt nicht und wäre kein guter Grund."], ["Vulkane brechen nie aus.", "Manche brechen immer wieder aus."]], "Auf vulkanischen Böden wachsen viele Pflanzen besonders gut.", "Schau auf die grünen Felder am Hang."),
		],
		2: [
			choice("c2", "Eine Gemeinde will alle Auen bebauen. Welche Frage ist am wichtigsten?", "Wohin fließt das Wasser bei Hochwasser?", [["Welche Farbe bekommen die Dächer?", "Die Farbe ändert nichts am Risiko."], ["Wie heißt der Fluss?", "Der Name hilft beim Schutz nicht."]], "Orte flussabwärts können mehr Wasser abbekommen."),
			choice("c3", "Werbung: „Mit unserem Warnsystem sind Sie völlig sicher!“ Was stimmt daran nicht?", "Ein Warnsystem warnt, es beseitigt die Gefahr nicht.", [["Warnsysteme gibt es nicht.", "Es gibt sie, und sie helfen."], ["Warnsysteme lösen Ausbrüche aus.", "Sie messen nur."]], "Schutz senkt Risiken, völlige Sicherheit gibt es nicht."),
			tap("t2", "Welche Naturkräfte liefern *Energie*?", ["Wind", "fließendes Wasser", "Nebel", "Wärme aus der Erde"], [0, 1, 3], "Windräder, Wasserkraftwerke und Erdwärme nutzen Naturkräfte."),
		],
	},
	jobs: ["Erkläre am Vulkandorf einen Nutzen und zwei Möglichkeiten der Vorsorge.", "Ein Ort nutzt Wasserkraft und will alle Auen bebauen. Welche Frage stellst du?"],
	starts: ["Der Boden am Vulkan …", "Eine Gefahrenkarte hilft …", "Trotzdem kann …"],
	topic: "Naturkräfte nutzen und sich schützen",
	note: "Abstand und Warnung halten den Schaden klein.",
};

const total = (days: number[]): number => days.reduce((a, b) => a + b, 0);
const green: StudioLesson = {
	id: "geo-umwelt",
	picture: plans,
	explore: {
		kind: "choose",
		options: [
			{ text: "Parkplatz", say: "Platz für viele Autos. Aber der Boden ist *versiegelt*: Regen versickert nicht, Tiere finden nichts." },
			{ text: "Spielbereich", say: "Kinder haben Platz. Ein Teil des Regens *versickert*, für Tiere bleibt nur wenig." },
			{ text: "Blühfläche", say: "Insekten finden *Nahrung*, Regen versickert. Autos haben hier keinen Platz." },
		],
	},
	finalLook: "3",
	hook: "Eine *Wiese*, drei Pläne. Probiere alle aus! Welcher gewinnt überall?",
	found: "Kein Plan gewinnt überall. Wer eine Fläche nutzt, muss *abwägen*.",
	pieces: [
		{
			title: "Nutzungskonflikt",
			text: "Menschen brauchen Flächen zum *Wohnen*, *Fahren*, *Erholen*, für *Landwirtschaft* und *Energie*. Wollen mehrere dieselbe Fläche verschieden nutzen, ist das ein *Nutzungskonflikt*.",
			look: "2",
		},
		{
			title: "Folgen vergleichen",
			text: "*Asphalt* bietet Stellplätze, aber Wasser versickert nicht und Lebensraum geht verloren. Eine *Blühfläche* gibt Insekten Nahrung, bietet aber *keine Stellplätze*. Nenne immer deine *Kriterien*.",
			look: "1",
		},
		{
			title: "Selbst handeln und prüfen",
			text: `Eine Klasse nutzt jetzt Mehrwegflaschen und *zählt nach*: vorher *${total(COUNTS[0])}*, nachher *${total(COUNTS[1])}* Einwegflaschen an drei Tagen. So prüfst du, ob dein Handeln *wirkt*.`,
			look: "0",
			picture: bottles,
		},
	],
	rounds: [
		place(
			"boxes",
			"Wer wünscht sich was?",
			"Vier Personen reden über die Wiese. Ordne ihre Sätze zu.",
			[["a", "Parkplatz", "plain"], ["s", "Spielbereich", "people"], ["b", "Blühfläche", "land"]],
			[
				["„Ich finde nie einen Platz für mein Auto.“", "a", "Hier geht es ums Auto."],
				["„Der Bus fährt abends nicht mehr.“", "a", "Diese Person muss mit dem Auto kommen."],
				["„Wir wollen klettern und toben!“", "s", "Hier geht es ums Spielen."],
				["„Bienen brauchen Nahrung.“", "b", "Bienen suchen Blüten."],
				["„Der Regen soll im Boden versickern.“", "b", "Welche Fläche ist gar nicht versiegelt?"],
			],
			"Hinter jedem Wunsch steckt ein Grund!",
		),
		mixer(
			"Deine Rede im Gemeinderat",
			"Wähle in jeder Zeile den Satzteil, der fair begründet.",
			["0", "1", "3", "2"],
			[
				["Ein Parkplatz", [["bietet Stellplätze, versiegelt aber den Boden", "", true], ["ist immer schlecht", "„Immer“ ist keine Begründung."], ["ist grau und hässlich", "Das ist Geschmack, kein Kriterium."]], "."],
				["Eine Blühfläche", [["löst alle Probleme der Stadt", "Das kann keine einzelne Fläche."], ["hilft Insekten, bietet aber keine Stellplätze", "", true], ["ist sinnlos", "Auch das ist nur ein Urteil ohne Grund."]], "."],
				["Bevor wir entscheiden,", [["prüfen wir Bedarf, Wasser und Lebensraum", "", true], ["werfen wir eine Münze", "Eine Münze kennt keine Folgen."], ["fragen wir nur die Autofahrer", "Dann fehlen die anderen Sichtweisen."]], "."],
			],
			"Fair gesprochen, gut begründet!",
		),
		mark(
			"notes",
			"Behauptung oder Beobachtung?",
			"Tippe auf die Sätze, die man erst noch *prüfen* muss.",
			[
				["Der Hof ist ganz asphaltiert.", "Das siehst du sofort."],
				["Neue Bäume lösen alle Hitzeprobleme.", "Ja: „Alle“ müsste man erst nachmessen.", true],
				["Heute lagen sechs Flaschen im Müll.", "Das wurde gezählt."],
				["Mit Mehrwegflaschen gibt es nie wieder Abfall.", "Ja: „Nie wieder“ müsste man lange prüfen.", true],
			],
			"Du verlangst Belege. Sehr gut!",
		),
	],
	tip: "Konflikt heißt: Zwei wollen Verschiedenes mit derselben Sache.",
	slips: ["Zwei Namen für eine Straße sind kein Streit um eine Fläche.", "Ein Globus im Klassenzimmer verbraucht keine Fläche."],
	practice: {
		1: [
			choice("c1", "Was heißt *versiegelt*?", "Der Boden ist dicht bedeckt, Regen versickert nicht.", [["Der Boden ist besonders fruchtbar.", "Unter Asphalt wächst nichts."], ["Der Boden ist mit Blumen bepflanzt.", "Dann kann Regen versickern."]], "Asphalt und Beton versiegeln den Boden.", "Denk an Asphalt."),
			tap("t1", "Was kannst du selbst für die *Umwelt* tun?", ["Dinge länger nutzen", "Mehrwegflasche mitnehmen", "das Licht brennen lassen", "zu Fuß gehen"], [0, 1, 3], "Weniger Abfall, weniger Energie, kurze Wege zu Fuß.", "Eine Antwort verschwendet Energie."),
		],
		2: [
			choice("c2", "Eine Klasse nutzt Mehrwegflaschen. Wie prüft sie die *Wirkung*?", "Sie zählt Einwegflaschen vorher und nachher.", [["Sie malt ein Plakat.", "Ein Plakat wirbt, misst aber nichts."], ["Sie kreuzt „erledigt“ an.", "Ein Kreuzchen zeigt keine Wirkung."]], "Wer vorher und nachher zählt, kann vergleichen."),
			type("w1", `Vorher waren es ${total(COUNTS[0])} Einwegflaschen, nachher ${total(COUNTS[1])}. Wie viele wurden gespart?`, [String(total(COUNTS[0]) - total(COUNTS[1])), `${total(COUNTS[0]) - total(COUNTS[1])} Flaschen`], `${total(COUNTS[0])} − ${total(COUNTS[1])} = ${total(COUNTS[0]) - total(COUNTS[1])}. Es kann aber auch andere Gründe geben, zum Beispiel kranke Kinder.`),
			tap("t2", "Welche *Kriterien* passen zum Vergleich von Parkplatz und Blühfläche?", ["Versickert der Regen?", "Finden Tiere Nahrung?", "Welcher Plan ist schöner gemalt?", "Wer braucht Stellplätze?"], [0, 1, 3], "Kriterien fragen nach Folgen und Bedarf, nicht nach der Zeichnung."),
		],
	},
	jobs: ["Vergleiche Parkplatz und Blühfläche auf derselben Wiese. Nutze zwei Kriterien.", "Plane eine kleine Umweltschutzhandlung für deine Schule. Wie prüfst du ihre Wirkung?"],
	starts: ["Ein Parkplatz bietet …", "Eine Blühfläche kann …", "Beim Kriterium Wasser …"],
	topic: "Eine Fläche, viele Wünsche",
	note: "Hier versickert Regen, und Bienen finden Nahrung.",
};

export const FORCES: StudioLesson[] = [plate, stone, wear, risk, green];
