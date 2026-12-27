// Lernbereich 1, second part: Germany, Bavaria, the coast and the
// environment at home.
import {
	alpsAndCoast,
	apple,
	bavaria,
	bins,
	flat,
	germany,
	lunch,
	onBavaria,
	onGermany,
	relief,
	TOWNS,
} from "../scenes/home";
import type { StudioLesson } from "../types";
import { bonusTap, c, choice, mixer, place, spot, tap, tune, type } from "./make";

const country: StudioLesson = {
	id: "gpg5-deutschland",
	picture: relief,
	explore: {
		kind: "finds",
		spots: [
			{ id: "tief", x: 120, y: 300, r: 60, label: "flaches Land am Meer", ask: "Ganz im Norden:", answer: "das *Norddeutsche Tiefland*: flach bis zur Küste" },
			{ id: "mittel", x: 345, y: 270, r: 60, label: "bewaldete Berge", ask: "Danach:", answer: "das *Mittelgebirgsland*: Wald, bis knapp 1500 m" },
			{ id: "vor", x: 546, y: 318, r: 44, label: "Hügel mit See", ask: "Dann:", answer: "das *Alpenvorland*: Hügel und Seen, von Gletschern geformt" },
			{ id: "alpen", x: 712, y: 220, r: 70, label: "hohe Berge mit Schnee", ask: "Ganz im Süden:", answer: "die *Alpen*: steil und hoch" },
		],
	},
	finalLook: "0 tief mittel vor alpen hoch",
	hook: "Reise vom Meer bis zu den höchsten Gipfeln! Tippe die vier Landschaften an.",
	found: "Von Norden nach Süden steigt das Land an. Der höchste Berg ist die *Zugspitze*.",
	pieces: [
		{
			title: "16 Länder, eine Hauptstadt",
			text: "Deutschland ist ein *Bundesstaat* aus 16 Bundesländern. Die Hauptstadt heißt *Berlin*. Das flächengrößte Land ist *Bayern*.",
			picture: germany,
			look: "0",
		},
		{
			title: "Neun Nachbarn",
			text: "Neun Länder grenzen an Deutschland: von *Dänemark* im Norden bis *Österreich* und der *Schweiz* im Süden.",
			picture: germany,
			look: "land",
		},
		{
			title: "Die großen Flüsse",
			text: "Rhein, Elbe, Weser und Oder fließen nach Norden ins Meer. Der Main mündet in den Rhein. Nur die *Donau* fließt nach Osten: ins *Schwarze Meer*.",
			picture: germany,
			look: "0 rhein donau elbe weser oder main",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Großlandschaft ist gemeint?",
			"Ordne die Beschreibungen zu.",
			[
				["n", "Norddeutsches Tiefland", "land"],
				["m", "Mittelgebirgsland", "earth"],
				["v", "Alpenvorland", "sun"],
				["a", "Alpen", "water"],
			],
			[
				["weite Felder und Deiche", "n", "Das Land ist flach und reicht bis an Nord- und Ostsee."],
				["Harz, Rhön und Bayerischer Wald", "m", "Diese bewaldeten Berge werden knapp 1500 m hoch."],
				["Hügel und große Seen wie der Chiemsee", "v", "Gletscher der Eiszeit haben diese Landschaft geformt."],
				["steile Gipfel mit Schnee bis in den Sommer", "a", "So hohe Berge gibt es nur ganz im Süden."],
				["die Zugspitze mit 2962 m", "a", "Der höchste Berg liegt ganz im Süden."],
			],
			"Tiefland, Mittelgebirge, Alpenvorland, Alpen: vom Meer bis zum Gipfel.",
		),
		spot(
			"Finde es auf der Karte",
			"Tippe auf die richtige Stelle.",
			"karte",
			[
				["rhein", ...onGermany(7.75, 48.35), "Fluss im Südwesten", 24],
				["elbe", ...onGermany(11.6, 52.6), "Fluss von Tschechien zur Nordsee", 24],
				["donau", ...onGermany(11.4, 48.75), "Fluss im Süden", 24],
				["berlin", ...onGermany(13.4, 52.52), "roter Punkt im Osten", 24],
				["alpen", ...onGermany(10.99, 47.42), "südlicher Rand von Bayern", 22],
			],
			[
				["Hier regiert die Bundesregierung.", "berlin", "Gesucht ist die Hauptstadt."],
				["Dieser Fluss fließt nach Osten ins Schwarze Meer.", "donau", "Er fließt quer durch Bayern."],
				["Dieser Fluss kommt vom Bodensee und fließt zur Nordsee.", "rhein", "Er ist im Westen lange die Grenze zu Frankreich."],
				["Hier steht der höchste Berg.", "alpen", "Geh in Bayern ganz nach Süden."],
				["Dieser Fluss kommt aus Tschechien und fließt an Hamburg vorbei.", "elbe", "Such im Osten zwischen Berlin und dem Harz."],
			],
			"Du findest dich in Deutschland zurecht.",
			germany,
		),
		mixer(
			"Eine Flaschenpost ab Regensburg",
			"Wohin schwimmt der Brief?",
			null,
			[
				["Regensburg liegt an", [["der Donau", "", true], ["der Elbe", "Die Elbe fließt durch Ostdeutschland nach Hamburg."], ["dem Rhein", "Der Rhein fließt weit im Westen."]], "."],
				["Der Brief schwimmt nach", [["Norden", "So fließen Rhein, Elbe und Weser."], ["Osten", "", true], ["Westen", "Dort liegt die Quelle."]], "."],
				["Er kommt an im", [["Atlantik", "Dahin müsste er durch die Nordsee."], ["Bodensee", "Durch ihn fließt der Rhein."], ["Schwarzen Meer", "", true]], "."],
			],
			"Post angekommen! Nur die Donau schafft diesen Weg.",
		),
	],
	tip: "Such den Namen, der zu den Alpen gehört.",
	slips: ["Der Brocken liegt im Harz, also im Mittelgebirge.", "Der Große Arber ist der höchste Berg im Bayerischen Wald, aber viel niedriger."],
	practice: [
		type("laender", "Wie viele Bundesländer hat Deutschland?", ["16", "sechzehn"], "Deutschland hat 16 Bundesländer.", "Es sind mehr als zehn und weniger als zwanzig."),
		choice("hauptstadt", "Wie heißt die Hauptstadt von Deutschland?", "Berlin", [["München", "München ist die Hauptstadt von Bayern."], ["Hamburg", "Hamburg ist eine große Hafenstadt, aber nicht die Hauptstadt."]], "Berlin ist die Hauptstadt.", "Auf der Karte ist sie der rote Punkt."),
	],
	bonus: [
		bonusTap(
			"flussweg",
			"Ein Blatt treibt den Main hinunter und bis ins Meer. Welche zwei Angaben passen zu seinem Weg?",
			["Es gelangt in die Donau.", "Es gelangt in den Rhein.", "Es treibt weiter nach Norden.", "Es erreicht das Schwarze Meer."],
			[1, 2],
			"Der Main mündet in den Rhein. Der trägt das Blatt weiter nach Norden zur Nordsee. Ins Schwarze Meer fließt die Donau.",
			"Folge zuerst dem Main bis zu seiner Mündung. Welcher Fluss nimmt das Blatt mit?",
		),
		choice(
			"seenland",
			"Ein Zug fährt von der Nordseeküste zu den Alpen. Nach den bewaldeten Mittelgebirgen sieht Mia Hügel und viele Gletscherseen. Wo ist sie jetzt?",
			"Im Alpenvorland",
			[["Im Norddeutschen Tiefland", "Das flache Land an der Küste hat Mia schon verlassen."], ["Mitten in den Alpen", "Die hohen Berge liegen noch vor ihr."]],
			"Zwischen den Mittelgebirgen und den Alpen liegt das Alpenvorland. Dort formten Gletscher in der Eiszeit viele Seen.",
		),
	],
	jobs: ["Beschreibe die vier Landschaften.", "Donau und Rhein: Vergleiche ihren Weg."],
	starts: ["Im Norden liegt …", "Danach folgt …", "Ganz im Süden …"],
	topic: "vier Landschaften vom Meer bis zu den Alpen",
	note: "Vier Landschaften, 16 Länder, ein höchster Berg.",
};

const town = (id: string): [number, number] => {
	const found = TOWNS.find((t) => t[0] === id);
	if (!found) throw new Error(id);
	return onBavaria(found[2], found[3]);
};
const [mx, my] = town("mue");
const homeland: StudioLesson = {
	id: "gpg5-bayern",
	picture: bavaria,
	explore: {
		kind: "finds",
		spots: [
			{ id: "donau", x: onBavaria(11.45, 48.76)[0], y: onBavaria(11.45, 48.76)[1], r: 26, label: "großer Fluss quer durch die Mitte", ask: "Quer durch die Mitte:", answer: "die *Donau*" },
			{ id: "main", x: onBavaria(10.5, 50.0)[0], y: onBavaria(10.5, 50.0)[1], r: 26, label: "Fluss mit Schleifen im Norden", ask: "Mit Schleifen im Norden:", answer: "der *Main*" },
			{ id: "isar", x: onBavaria(12.1, 48.5)[0], y: onBavaria(12.1, 48.5)[1], r: 24, label: "Fluss von den Bergen zur Donau", ask: "Von den Bergen zur Donau:", answer: "die *Isar*" },
			{ id: "mue", x: mx, y: my, r: 24, label: "Stadt an diesem Fluss", ask: "Die Stadt an der Isar:", answer: "die Landeshauptstadt *München*" },
			{ id: "berg", x: onBavaria(10.99, 47.42)[0], y: onBavaria(10.99, 47.42)[1], r: 28, label: "Berg am unteren Rand", ask: "Ganz im Süden:", answer: "die *Zugspitze*" },
		],
	},
	finalLook: "0 donau main isar mue berg",
	hook: "Das ist Bayern von oben. Findest du die Flüsse, die Hauptstadt und den höchsten Berg?",
	found: "*München* liegt an der *Isar*. Flüsse sind gute Wegweiser.",
	pieces: [
		{
			title: "Sieben Regierungsbezirke",
			text: "Bayern liegt im *Südosten* Deutschlands. Es ist in *sieben Regierungsbezirke* gegliedert.",
			chips: [
				[c("sun", "Oberbayern"), c("sun", "Niederbayern"), c("sun", "Schwaben"), c("land", "Oberpfalz")],
				[c("fire", "Oberfranken"), c("fire", "Mittelfranken"), c("fire", "Unterfranken")],
			],
			look: "0",
		},
		{
			title: "Städte an der Donau",
			text: "Bei *Regensburg* erreicht die Donau ihren nördlichsten Punkt. In *Passau* münden Inn und Ilz in die Donau.",
			look: "0 donau inn reg pas",
		},
		{
			title: "Weitere Städte und ihre Flüsse",
			text: "*Würzburg* liegt am Main, *Augsburg* am Lech. *Nürnberg* ist die größte Stadt Frankens, durch sie fließt die Pegnitz. Im Osten liegt der Bayerische Wald.",
			look: "0 main lech wue aug nue",
		},
	],
	rounds: [
		spot(
			"Städte in Bayern",
			"Die Flüsse helfen dir. Tippe auf die Stadt.",
			"0",
			TOWNS.map(([id, , lon, lat], i) => [id, ...onBavaria(lon, lat), `Punkt ${i + 1}`, 24]),
			[
				["München", "mue", "Sie liegt im Süden an der Isar."],
				["Würzburg", "wue", "Sie liegt im Nordwesten am Main."],
				["Passau", "pas", "Sie liegt im Osten, wo der Inn in die Donau mündet."],
				["Regensburg", "reg", "Sie liegt am nördlichsten Punkt der Donau."],
				["Nürnberg", "nue", "Sie liegt in Mittelfranken, nördlich der Donau."],
				["Augsburg", "aug", "Sie liegt westlich von München in Schwaben."],
			],
			"Alle sechs Städte gefunden!",
		),
		place(
			"rows",
			"Stadt und Fluss",
			"Welcher Fluss gehört zu welcher Stadt?",
			[
				["m", "München", "people"],
				["w", "Würzburg", "people"],
				["r", "Regensburg", "people"],
				["a", "Augsburg", "people"],
				["n", "Nürnberg", "people"],
			],
			[
				["Isar", "m", "Sie kommt aus den Alpen und fließt durch die Landeshauptstadt."],
				["Main", "w", "Er schlängelt sich durch Franken."],
				["Donau", "r", "Hier erreicht sie ihren nördlichsten Punkt."],
				["Lech", "a", "Er fließt durch Schwaben."],
				["Pegnitz", "n", "Sie fließt durch die größte Stadt Frankens."],
			],
			"Wer die Flüsse kennt, findet auch die Städte.",
		),
		mixer(
			"Vom Main zu den Alpen",
			"Beschreibe einem Gast aus Hamburg die Reise.",
			["0 wue", "0 wue nue", "0 wue nue donau", "0 wue nue donau mue isar"],
			[
				["Du startest in Würzburg und fährst nach Südosten nach", [["Nürnberg", "", true], ["Passau", "Passau liegt ganz im Osten an der Grenze."], ["Hamburg", "Von dort kommt der Gast gerade."]], "."],
				["Weiter im Süden überquerst du", [["den Rhein", "Der fließt nicht durch Bayern."], ["die Donau", "", true], ["die Elbe", "Die fließt weit im Nordosten."]], "."],
				["Dann erreichst du an der Isar", [["Augsburg", "Augsburg liegt am Lech."], ["Regensburg", "Regensburg liegt an der Donau."], ["München", "", true]], "und fährst weiter in die Alpen."],
			],
			"Mit Städten und Flüssen findet der Gast ans Ziel.",
		),
	],
	tip: "Denk an deine Karte: Welcher Fluss kommt aus den Bergen und fließt durch die Hauptstadt?",
	slips: ["Am Main liegt zum Beispiel Würzburg.", "Der Inn mündet in Passau in die Donau."],
	practice: [
		type("bezirke", "Wie viele Regierungsbezirke hat Bayern?", ["sieben", "7"], "Es sind sieben, zum Beispiel Schwaben und die Oberpfalz.", "Es sind so viele wie die Tage einer Woche."),
		tap("franken", "Tippe die drei fränkischen Regierungsbezirke an.", ["Oberfranken", "Schwaben", "Mittelfranken", "Niederbayern", "Unterfranken"], [0, 2, 4], "Ober-, Mittel- und Unterfranken liegen im Norden Bayerns.", "Der Name verrät es."),
	],
	bonus: [
		choice(
			"boot",
			"Du fährst mit dem Boot auf der Donau von Regensburg nach Passau. In welche Richtung?",
			"nach Osten",
			[["nach Westen", "So geht es auf der Donau zurück in Richtung ihrer Quelle."], ["nach Norden", "Bei Regensburg erreicht der Fluss schon seinen nördlichsten Punkt."]],
			"Das Boot fährt insgesamt nach Osten. Die Donau durchquert Bayern von Westen nach Osten und erreicht Passau nach Regensburg.",
		),
		bonusTap(
			"postkarten",
			"Im Album sind zwei Postkarten falsch beschriftet. Welche beiden Städtenamen passen nicht zum Fluss?",
			["Nürnberg an der Pegnitz", "Würzburg am Lech", "Passau an der Donau", "Augsburg am Main"],
			[1, 3],
			"Würzburg am Lech und Augsburg am Main sind vertauscht. Würzburg liegt am Main und Augsburg am Lech.",
			"Überprüfe besonders den Main in Franken und den Lech im Süden.",
		),
	],
	jobs: ["Beschreibe, wo dein Wohnort liegt.", "Beschreibe eine Reise durch Bayern."],
	starts: ["Mein Wohnort liegt im Regierungsbezirk …", "Die nächste große Stadt ist …", "Nördlich davon …"],
	topic: "Städte, Flüsse und Berge in Bayern",
	note: "Flüsse führen dich zu Bayerns Städten.",
};

const coast: StudioLesson = {
	id: "gpg5-bayern-kueste",
	picture: alpsAndCoast,
	explore: {
		kind: "tune",
		controls: [
			{ id: "a", label: "Alpen", stops: ["Sommer", "Winter"] },
			{ id: "b", label: "Nordsee", stops: ["Ebbe", "Flut"] },
		],
		start: [0, 1],
		read: ([a, b]) =>
			`${["Kühe weiden auf der Alm.", "Schnee liegt. Am steilen Hang droht eine Lawine."][a]} ${["Das Wasser ist weg. Das Watt liegt frei.", "Das Wasser steht hoch. Der Deich schützt das Haus."][b]}`,
		goal: ([a, b]) => a === 1 && b === 0,
	},
	finalLook: "a1 b0",
	hook: "Links die Alpen, rechts die Nordsee. Mach es in den Bergen Winter und am Meer Ebbe!",
	found: "In den Bergen drohen *Lawinen*, am Meer *Sturmfluten*.",
	pieces: [
		{
			title: "Natur und Mensch",
			text: "Berge, Flüsse und Klima gehören zum *Naturraum*. Häuser, Wege, Landwirtschaft und Bräuche machen daraus einen *Kulturraum*.",
			look: "a0 b1",
		},
		{
			title: "Ebbe und Flut",
			text: "Etwa alle sechs Stunden wechselt der Wasserstand. Bei Ebbe liegt das *Watt* frei: Meeresboden aus *Schlick und Sand* voller kleiner Tiere.",
			look: "a0 b0",
		},
		{
			title: "Schutz vor Gefahren",
			text: "*Deiche* schützen das flache Land vor *Sturmfluten*. In den Alpen sind Lawinen und Muren gefährlich. Beide Räume haben Nationalparks und viele Urlaubsgäste.",
			look: "a1 b1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Alpen, Küste oder beide?",
			"Wo gilt das?",
			[
				["a", "Alpen", "earth"],
				["k", "Küste", "water"],
				["b", "beide", "plain"],
			],
			[
				["über den Meeresboden wandern", "k", "Dafür braucht es Ebbe."],
				["Kühe auf Almen", "a", "Almen sind Wiesen in den Bergen."],
				["Geld verdienen mit Urlaubsgästen", "b", "Wo machen Menschen Ferien: nur hier oder auch dort?"],
				["ein Nationalpark schützt die Natur", "b", "Denk an Berchtesgaden und das Wattenmeer."],
				["Lawinen versperren Straßen", "a", "Dafür braucht es steile, verschneite Hänge."],
				["Deiche schützen Dörfer", "k", "Deiche halten das Meer ab."],
			],
			"Vieles ist verschieden, Urlaub und Naturschutz gibt es in beiden.",
		),
		tune(
			"Mach es möglich",
			"Stell Berge und Meer so ein, dass es klappt.",
			[
				{ id: "a", label: "Alpen", stops: ["Sommer", "Winter"] },
				{ id: "b", label: "Nordsee", stops: ["Ebbe", "Flut"] },
			],
			[1, 1],
			([a, b]) => `Alpen: ${["Sommer", "Winter"][a]} · Nordsee: ${["Ebbe", "Flut"][b]}`,
			[
				["Lena will im Watt Krebse suchen.", ([, b]) => b === 0, "Das Wasser muss weg sein."],
				["Das Segelboot soll fahren.", ([, b]) => b === 1, "Ein Boot braucht genug Wasser."],
				["Resi bringt die Kühe auf die Alm. Toni wandert im Watt.", ([a, b]) => a === 0 && b === 0, "Die Kühe brauchen Gras, Toni braucht trockenen Meeresboden."],
			],
			"Die Natur bestimmt, was die Menschen tun können.",
		),
		place(
			"boxes",
			"Naturraum oder Kulturraum?",
			"Hat das die Natur geformt oder der Mensch gemacht?",
			[
				["n", "Naturraum", "land"],
				["m", "Kulturraum", "people"],
			],
			[
				["Berge", "n", "Niemand hat sie gebaut."],
				["Watt", "n", "Ebbe und Flut formen es."],
				["Klima", "n", "Regen und Kälte macht kein Mensch."],
				["Seilbahn", "m", "Wer hat sie gebaut?"],
				["Hafen", "m", "Wer hat ihn angelegt?"],
				["Bräuche", "m", "Wer feiert sie?"],
			],
			"Zuerst die Natur, dann das, was Menschen daraus machen.",
		),
	],
	tip: "Was kommt bei Sturm vom Meer?",
	slips: ["Lawinen gibt es in steilen, verschneiten Bergen.", "Gegen Erdbeben hilft kein Deich."],
	practice: [
		choice("watt", "Was ist das Watt?", "Meeresboden, der bei Ebbe frei liegt", [["ein Berg an der Küste", "Das Land an der Nordsee ist flach."], ["ein Schiff zum Fischen", "Fischerboote heißen dort Kutter."]], "Das Watt besteht aus Schlick und Sand.", "Darauf kann man wandern, wenn das Wasser weg ist."),
		tap("alpen", "Was gehört in die Alpen? Tippe drei an.", ["Alm", "Deich", "Seilbahn", "Leuchtturm", "Lawine"], [0, 2, 4], "Deich und Leuchtturm stehen an der Küste.", "Was braucht steile Berge?"),
	],
	bonus: [
		bonusTap(
			"beide",
			"Was gibt es in den Alpen und an der Nordsee? Tippe zwei an.",
			["Nationalparks", "Ebbe und Flut", "Urlaubsgäste", "Almen"],
			[0, 2],
			"Nationalparks schützen in den Alpen und am Wattenmeer die Natur. Beide Landschaften ziehen Urlaubsgäste an, etwa zum Wandern oder Baden.",
			"Vergleiche, wo Menschen Urlaub machen und wo sie die Natur schützen.",
		),
		choice(
			"kultur",
			"Eine Ausstellung trennt Naturraum und Kulturraum. Welches Bildpaar zeigt in beiden Regionen, wie Menschen die Landschaft gestaltet haben?",
			"Eine Seilbahn und ein Hafen",
			[["Eine Seilbahn und das Watt", "Der Meeresboden fällt durch die Gezeiten trocken. Gehört er zum Kulturraum?"], ["Ein Berggipfel und ein Hafen", "Den Hafen haben Menschen gebaut. Wie entstand der Berg selbst?"]],
			"Die Seilbahn in den Alpen und der Hafen an der Küste gehören zum Kulturraum. Menschen haben beide für den Verkehr gebaut.",
		),
	],
	jobs: ["Vergleiche die Alpen und die Nordseeküste.", "Vergleiche deinen Wohnort mit der Küste."],
	starts: ["In den Alpen gibt es …", "An der Küste dagegen …", "Beide Räume haben …"],
	topic: "Alm und Watt im Vergleich",
	note: "Natur prägt, wie Menschen leben und arbeiten.",
};

const energy: StudioLesson = {
	id: "gpg5-energie",
	picture: flat,
	explore: {
		kind: "tune",
		controls: [
			{ id: "l", label: "Lampe", stops: ["an", "aus"] },
			{ id: "f", label: "Fenster", stops: ["lange gekippt", "kurz ganz offen"] },
			{ id: "t", label: "Fernseher", stops: ["Stand-by", "ganz aus"] },
			{ id: "d", label: "Topf", stops: ["ohne Deckel", "mit Deckel"] },
		],
		start: [0, 0, 0, 0],
		read: (all) => {
			const saved = all.reduce((sum, value) => sum + value, 0);
			return saved === 4 ? "Kein roter Balken mehr. Die Wohnung spart Energie." : `Noch ${4 - saved} ${saved === 3 ? "Stelle verschwendet" : "Stellen verschwenden"} Energie.`;
		},
		goal: (all) => all.every((value) => value === 1),
	},
	finalLook: "l1 f1 t1 d1",
	hook: "Niemand ist im Wohnzimmer und trotzdem läuft alles. Bring die roten Balken weg!",
	found: "Vier Handgriffe, und die Wohnung *spart Energie*.",
	pieces: [
		{
			title: "Warum sparen?",
			text: "Strom und Heizwärme entstehen oft noch aus *Kohle, Öl oder Gas*. Die Abgase belasten das Klima. Am besten ist Energie, die gar nicht erst verbraucht wird.",
			look: "l0 f0 t0 d0",
		},
		{
			title: "Richtig lüften",
			text: "*Stoßlüften* heißt: das Fenster mehrmals am Tag für ein paar Minuten ganz öffnen, statt es zu kippen. Frische Luft kommt herein und die Wände bleiben warm.",
			look: "l1 f1 t0 d0",
		},
		{
			title: "Strom und kurze Wege",
			text: "Im *Stand-by* verbrauchen Geräte weiter Strom. Eine Steckdosenleiste mit Schalter hilft. Kurze Wege gehst du zu Fuß oder fährst mit dem Rad.",
			look: "l1 f1 t1 d0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Energie-Detektiv",
			"Spart das Energie oder verschwendet es sie?",
			[
				["s", "spart Energie", "land"],
				["v", "verschwendet Energie", "fire"],
			],
			[
				["Fernseher über Nacht im Stand-by", "v", "Im Stand-by fließt weiter Strom."],
				["Lena schaltet beim Hinausgehen das Licht aus", "s", "Licht im leeren Raum nützt niemandem."],
				["Heizung an, Fenster stundenlang gekippt", "v", "Die Wärme entweicht ständig nach draußen."],
				["800 m zur Schule mit dem Rad", "s", "Ein Fahrrad braucht keinen Treibstoff."],
				["Nudelwasser mit Deckel kochen", "s", "Mit Deckel kocht das Wasser schneller."],
			],
			"Fall gelöst! Energie sparen ist oft nur eine Gewohnheit.",
		),
		mixer(
			"Tipps für die Klasse",
			"Schreib drei Tipps für ein Plakat.",
			["l0 f0 t0 d0", "l1 f0 t0 d0", "l1 f1 t0 d0", "l1 f1 t1 d1"],
			[
				["In der Pause", [["lassen wir das Licht an", "Dann brennt es für niemanden."], ["schalten wir das Licht aus", "", true], ["holen wir mehr Lampen", "Das verbraucht noch mehr Strom."]], "."],
				["Im Winter lüften wir", [["fünf Minuten ganz offen", "", true], ["den ganzen Tag gekippt", "Dabei kühlen Wände und Möbel aus."], ["gar nicht", "Dann wird die Luft feucht und verbraucht."]], "."],
				["Den Computer", [["lassen wir im Stand-by", "Auch dann fließt Strom."], ["schalten wir ganz aus", "", true], ["lassen wir über Nacht laufen", "Nachts sitzt niemand davor."]], "."],
			],
			"Dein Plakat hilft der ganzen Klasse.",
		),
		place(
			"rows",
			"Warum hilft das?",
			"Lege zu jedem Tipp den Grund.",
			[
				["d", "Deckel auf den Topf", "fire"],
				["s", "Stoßlüften", "water"],
				["l", "Leiste mit Schalter", "sun"],
				["r", "mit dem Rad fahren", "land"],
			],
			[
				["Das Wasser kocht schneller.", "d", "Hier bleibt die Hitze im Topf."],
				["Die Wände kühlen nicht aus.", "s", "Hier geht es um Luft und Wärme im Zimmer."],
				["Kein Gerät wartet mehr im Stand-by.", "l", "Hier geht es um Geräte."],
				["Man braucht keinen Treibstoff.", "r", "Hier geht es um einen Weg."],
			],
			"Wer den Grund kennt, vergisst den Tipp nicht.",
		),
	],
	tip: "Die Luft soll schnell wechseln, die Wände sollen warm bleiben.",
	slips: ["Beim Kippen entweicht die Wärme stundenlang.", "Ohne Lüften wird die Luft feucht und verbraucht."],
	practice: [
		tap("sparen", "Tippe drei Dinge an, die Energie sparen.", ["Licht aus", "Stand-by", "Deckel auf den Topf", "Fenster lange kippen", "Stoßlüften"], [0, 2, 4], "Stand-by und langes Kippen verschwenden Energie.", "Denk an die vier Handgriffe im Wohnzimmer."),
		choice("standby", "Was bedeutet Stand-by?", "Das Gerät wartet und verbraucht weiter Strom.", [["Das Gerät ist ganz aus.", "Achte auf das kleine rote Licht."], ["Das Gerät lädt sich selbst auf.", "Von allein bekommt es keine Energie."]], "Erst ganz ausgeschaltet fließt kein Strom mehr.", "Was zeigt das rote Licht am Fernseher?"),
	],
	bonus: [
		choice(
			"solar",
			"Tonis Oma sagt: „Wir haben Solarstrom, also muss ich nicht sparen.“ Was antwortest du?",
			"Auch Solaranlagen brauchen Platz und Material.",
			[["Sparen hilft nur bei Strom aus Kohle.", "Denk auch daran, was man zum Bau der Anlagen braucht."], ["Nur die Kosten auf der Rechnung zählen.", "Für die Umwelt zählt auch, was für die Stromerzeugung gebaut wird."]],
			"Auch Solaranlagen brauchen Platz und Material. Wer weniger Strom braucht, kommt mit weniger Anlagen aus.",
		),
		bonusTap(
			"heizvergleich",
			"Zwei Schulen haben gleich gute Gasheizungen. In einer bleibt nach dem Umbau mehr Wärme im Haus. Was ändert sich bei gleicher Raumtemperatur und gleichem Wetter? Wähle zwei.",
			["Die Heizung braucht gleich viel Gas.", "Sie muss öfter nachheizen.", "Sie verbrennt weniger Gas.", "Es entstehen weniger Abgase."],
			[2, 3],
			"Weil weniger Wärme entweicht, muss die Schule weniger nachheizen. Sie verbrennt weniger Gas. Dabei entstehen auch weniger Abgase.",
			"Folge dem Weg vom Brennstoff über die Heizung bis zum Schornstein.",
		),
	],
	jobs: ["Nenne drei eigene Spartipps und einen Grund.", "Mach eine Woche lang den Energie-Check."],
	starts: ["Ich schalte …", "Im Winter lüfte ich …", "Das hilft, weil …"],
	topic: "vier Handgriffe gegen Verschwendung",
	note: "Kurz und ganz öffnen statt lange kippen.",
};

const shopping: StudioLesson = {
	id: "gpg5-umwelt-alltag",
	picture: apple,
	explore: {
		kind: "choose",
		options: [
			{ text: "Apfel aus Bayern", say: "Dieser Apfel fährt nur wenige Kilometer vom Hof bis in den Laden." },
			{ text: "Apfel aus Neuseeland", say: "Dieser Apfel reist mehr als 18 000 km mit dem Schiff um die halbe Welt." },
		],
	},
	finalLook: "2",
	hook: "Zwei Äpfel liegen im Laden. Probiere beide aus: Welchen Weg haben sie hinter sich?",
	found: "*Regional* heißt: kurzer Weg, weniger Treibstoff.",
	pieces: [
		{
			title: "Regional und saisonal",
			text: "*Regional* heißt: aus der Nähe. *Saisonal* heißt: zur passenden Jahreszeit draußen gewachsen. Das spart lange Wege und beheizte Gewächshäuser.",
			look: "1",
		},
		{
			title: "Müll vermeiden",
			text: "Am besten ist Müll, der gar nicht erst entsteht. Dabei helfen *Brotdose*, *Trinkflasche* und *Stofftasche*. Dinge kannst du auch reparieren, tauschen oder weitergeben.",
			picture: lunch,
		},
		{
			title: "Richtig trennen",
			text: "Was übrig bleibt, wird getrennt. Aus altem Papier wird neues. Welche Tonne wofür da ist, legt jede *Gemeinde* selbst fest.",
			chips: [[c("land", "erst vermeiden"), c("sun", "dann wiederverwenden"), c("water", "dann richtig trennen")]],
			picture: bins,
		},
	],
	rounds: [
		place(
			"boxes",
			"Welcher Schritt ist das?",
			"Ordne die Handlungen zu.",
			[
				["v", "vermeiden", "land"],
				["w", "wiederverwenden", "sun"],
				["t", "trennen", "water"],
			],
			[
				["Mia nimmt eine Brotdose mit", "v", "So entsteht keine Verpackung."],
				["Die alte Jacke geht an den Cousin", "w", "Die Jacke wird weiter benutzt."],
				["Der leere Joghurtbecher kommt zu den Wertstoffen", "t", "Der Müll ist schon da und wird sortiert."],
				["Paul kauft Äpfel lose auf dem Markt", "v", "Lose Ware braucht keine Schale aus Plastik."],
				["Altpapier kommt in die Papiertonne", "t", "Daraus wird neues Papier."],
			],
			"Erst vermeiden, dann wiederverwenden, zuletzt richtig trennen.",
		),
		spot(
			"Wohin mit dem Müll?",
			"Tippe auf den passenden Behälter.",
			"0",
			[
				["p", 110, 250, "blauer Behälter", 74],
				["g", 303, 250, "grüner Behälter", 74],
				["f", 496, 250, "gelber Behälter", 74],
				["b", 689, 250, "brauner Behälter", 74],
			],
			[
				["Bananenschale", "b", "Sie war einmal eine Pflanze."],
				["alte Zeitung", "p", "Woraus besteht sie?"],
				["leeres Marmeladenglas", "g", "Es zerbricht, wenn es fällt."],
				["leerer Joghurtbecher", "f", "Er ist leicht und lässt sich zerdrücken."],
			],
			"Sauber getrennt! Frag nach, wie es deine Gemeinde regelt.",
			bins,
		),
		mixer(
			"Einkaufen im Juni",
			"Samira kauft für ein Frühstück ein. Entscheide mit.",
			null,
			[
				["Obst:", [["Erdbeeren vom Hof nebenan", "", true], ["Erdbeeren aus Übersee", "Im Juni wachsen sie auch bei uns."], ["Trauben aus Südafrika", "Der Weg ist sehr lang."]]],
				["Zum Tragen nimmt Samira", [["drei Plastiktüten", "Die landen bald im Müll."], ["eine Stofftasche", "", true], ["einen neuen Karton", "Auch der wird schnell zu Müll."]], "."],
				["Das Wasser kommt", [["aus Einwegflaschen", "Leere Flaschen werden zu Müll."], ["in Dosen aus dem Automaten", "Auch Dosen werden zu Müll."], ["aus dem Wasserhahn in die Trinkflasche", "", true]], "."],
			],
			"Kurzer Weg, kaum Müll: ein gutes Frühstück.",
		),
	],
	tip: "Welcher Müll macht gar keine Arbeit?",
	slips: ["In der falschen Tonne kann er nicht gut verwertet werden.", "Im Wald schadet er Tieren und Pflanzen und ist verboten."],
	practice: [
		choice("regional", "Was bedeutet „regional einkaufen“?", "Lebensmittel aus der Nähe kaufen", [["nur im Supermarkt kaufen", "Es kommt darauf an, woher das Essen stammt."], ["alles im Internet bestellen", "Auch das Paket hat oft einen langen Weg."]], "Regionales hat einen kurzen Weg in den Laden.", "Denk an den Apfel vom Hof."),
		tap("vermeiden", "Womit vermeidest du Müll in der Pause? Tippe drei an.", ["Brotdose", "Alufolie", "Trinkflasche", "Stofftasche", "Einwegbecher"], [0, 2, 3], "Diese drei benutzt du immer wieder.", "Was kannst du morgen wieder mitnehmen?"),
	],
	bonus: [
		choice(
			"hofladen",
			"Der Hof nebenan verkauft im Winter Tomaten aus seinem beheizten Gewächshaus. Welcher Vorteil bleibt und welcher fehlt?",
			"Kurzer Weg, aber Energie zum Heizen nötig",
			[["Kurzer Weg und Anbau ohne Heizenergie", "Prüfe, wie die Tomaten im Winter warm bleiben."], ["Langer Transport, dafür Ernte im Freien", "Achte darauf, wo und wie die Tomaten wachsen."]],
			"Der Hof ist nah, also ist der Weg kurz. Die Tomaten wachsen im Winter im beheizten Gewächshaus. Das braucht Heizenergie.",
		),
		bonusTap(
			"papier",
			"Die Schule zieht in eine andere Gemeinde. Welche zwei Schritte helfen, aus alten Heften wieder Papier zu machen?",
			["Papier getrennt sammeln", "Die frühere Tonnenfarbe ungeprüft übernehmen", "Papier mit allen Verpackungen mischen", "Örtliche Sammelregeln erfragen"],
			[0, 3],
			"Getrennt gesammeltes Papier lässt sich wiederverwerten. Die Klasse sollte die örtlichen Sammelregeln erfragen, weil jede Gemeinde sie selbst festlegt.",
			"Was muss getrennt bleiben und wer legt den richtigen Sammelort fest?",
		),
	],
	jobs: ["Warum ist der Apfel aus der Nähe oft besser?", "Prüfe einen Tag lang deinen Müll."],
	starts: ["Der Apfel aus der Region …", "Der Apfel aus Neuseeland …", "Deshalb …"],
	topic: "kurze Wege und weniger Müll",
	note: "Vermeiden kommt vor Wiederverwenden und Trennen.",
};

export const HOME: StudioLesson[] = [country, homeland, coast, energy, shopping];
