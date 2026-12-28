// Lernbereich 2, second half: the garden of the camp.
import {
	beanJar, beanLife, beeVisit, cherryCut, flyers, offspring, patch, pollenTest, ripening, travels, windOrBee,
} from "../scenes/plants";
import type { Control, StudioLesson } from "../types";
import { c, choice, order, place, spot, tap, tune, type } from "./make";

const multiply: StudioLesson = {
	id: "b6-vermehrung",
	picture: offspring,
	explore: {
		kind: "choose",
		options: [
			{ text: "Ausläufer", say: "Ein langer Trieb legt sich auf die Erde und bildet Wurzeln. Die neue Pflanze hat *dieselben* Perlen." },
			{ text: "Samen", say: "Eine Biene bringt Pollen, eine Erdbeere reift. Aus ihrem Samen wächst eine Pflanze mit einer *neuen* Mischung." },
			{ text: "Steckling", say: "Bei Minze reicht ein abgeschnittener Trieb. Er bekommt im Wasser Wurzeln und hat *dieselben* Perlen." },
		],
	},
	finalLook: "1",
	hook: "Aus einer Pflanze werden viele! Probier *drei Wege* aus und achte auf die Perlen.",
	found: "Nur beim *Samen* sind die Perlen neu gemischt.",
	pieces: [
		{
			title: "Mit Keimzellen",
			text: "Bei der *geschlechtlichen* Fortpflanzung verschmelzen zwei Keimzellen. Der Samen enthält eine *neue Mischung* der Anlagen.",
			look: "2",
		},
		{
			title: "Ohne Keimzellen",
			text: "*Ausläufer* und *Stecklinge* entstehen ohne Befruchtung. Das heißt *ungeschlechtliche* Fortpflanzung. Die neuen Pflanzen haben fast genau die Anlagen der Mutterpflanze.",
			look: "1",
		},
		{
			title: "Wozu gibt es beides?",
			text: "Ausläufer sind schnell und brauchen keine Biene. Samen bringen *Vielfalt*: Wird es trocken oder kommt eine Krankheit, halten manche Mischungen besser durch.",
			chips: [
				[c("plant", "Ausläufer"), c("plain", "→"), c("light", "schnell und gleich")],
				[c("animal", "Samen"), c("plain", "→"), c("mind", "bunt gemischt")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Mit oder ohne Befruchtung?",
			"Sortiere die fünf Beispiele.",
			[["g", "geschlechtlich", "animal"], ["u", "ungeschlechtlich", "plant"]],
			[
				["Eine Erdbeere bildet am Ausläufer eine neue Pflanze.", "u", "Dabei verschmelzen keine Keimzellen."],
				["Nach der Befruchtung entsteht ein Kirschkern.", "g", "Das Wort „Befruchtung“ verrät es."],
				["Ein Trieb der Minze bekommt im Glas Wurzeln.", "u", "Der Trieb ist ein Stück der alten Pflanze."],
				["Aus einem Bohnensamen wächst ein Keimling.", "g", "Ein Samen entsteht nach einer Befruchtung."],
				["Aus einer Kartoffelknolle wächst eine neue Pflanze.", "u", "Die Knolle ist ein Teil der Mutterpflanze, kein Samen."],
			],
			"Fünfmal richtig entschieden!",
		),
		place(
			"boxes",
			"Wer kommt woher?",
			"Vergleiche die Perlen im Beet mit denen der Mutterpflanze.",
			[["l", "vom Ausläufer", "plant"], ["s", "aus einem Samen", "animal"]],
			[
				["Pflanze A", "l", "Alle vier Perlen sind wie bei der Mutterpflanze."],
				["Pflanze B", "s", "Zwei Perlen haben eine andere Farbe."],
				["Pflanze C", "l", "Sieh genau hin: Stimmen alle vier Perlen überein?"],
				["Pflanze D", "s", "Rote Perlen hat die Mutterpflanze nicht."],
			],
			"Gleiche Perlen: Ausläufer. Neue Mischung: Samen.",
			patch,
		),
		place(
			"steps",
			"So entsteht eine Ausläuferpflanze",
			"Bring die Schritte in die richtige Reihenfolge.",
			[["s1", "Schritt 1", "plant"], ["s2", "Schritt 2", "plant"], ["s3", "Schritt 3", "water"], ["s4", "Schritt 4", "light"]],
			[
				["Die Mutterpflanze schickt einen langen Trieb aus.", "s1", "Ohne Trieb kann nichts Neues entstehen."],
				["Der Trieb berührt die Erde und bildet Wurzeln.", "s2", "Erst muss es den Trieb geben."],
				["Mit den Wurzeln versorgt sich die Jungpflanze selbst.", "s3", "Dafür braucht sie schon eigene Wurzeln."],
				["Die Verbindung zur Mutterpflanze vertrocknet.", "s4", "Das geht erst, wenn die junge Pflanze allein zurechtkommt."],
			],
			"Aus einer Pflanze sind zwei geworden.",
		),
	],
	tip: "Bei welchem Beispiel kommt *keine* Keimzelle vor?",
	slips: [
		"Das ist eine Befruchtung, also geschlechtlich.",
		"„Befruchtet“ heißt: Hier sind zwei Keimzellen verschmolzen.",
	],
	practice: [
		type("t1", "Frau Brandl schneidet einen Trieb Minze ab und stellt ihn ins Wasser. Er bekommt Wurzeln.\nWie heißt so ein Trieb?", ["Steckling", "ein Steckling", "der Steckling"], "Ein Steckling ist ein abgeschnittenes Stück, das zu einer ganzen Pflanze wird.", "Man *steckt* ihn später in die Erde."),
		choice("c1", "Eine junge Pflanze hat *andere* Perlen als ihre Mutterpflanze.\nWie ist sie entstanden?", "aus einem Samen", [["aus einem Ausläufer", "Dann wären alle vier Perlen gleich."], ["aus einem Steckling", "Ein Steckling ist ein Stück der Mutterpflanze. Er hat dieselben Perlen."], ["aus einer Knolle", "Auch eine Knolle ist ein Stück der Mutterpflanze."]], "Neue Mischungen gibt es nur, wenn zwei Keimzellen verschmelzen. Daraus entsteht ein Samen.", "Bei welchem Weg wird neu gemischt?"),
		tap("t2", "Welche Wege kommen *ohne* Bestäubung aus?", ["Ausläufer der Erdbeere", "Kern der Kirsche", "Samen der Bohne", "Steckling der Minze"], [0, 3], "Kern und Samen entstehen erst nach Bestäubung und Befruchtung.", "Wo braucht es Pollen?"),
	],
	bonus: [
		choice("b1", "Ein ganzes Feld besteht aus Ausläufern *einer* Erdbeerpflanze. Diese Sorte verträgt einen neuen Pilz nicht.\nWas droht dem Feld?", "Fast alle Pflanzen erkranken.", [["Nur die größte Pflanze erkrankt.", "Die Größe kommt oft von der Umwelt. Wie ist es mit den Anlagen?"], ["Jede zweite Pflanze erkrankt.", "Warum sollte die Hälfte besser geschützt sein?"], ["Keine Pflanze erkrankt.", "Lies noch einmal, was über die Sorte dasteht."]], "Alle Pflanzen haben fast dieselben Anlagen, also auch dieselbe Schwäche. Pflanzen aus Samen wären verschieden.", "Wie ähnlich sind sich Pflanzen aus Ausläufern?"),
		tap("b2", "Frau Brandl möchte viele Erdbeeren, die so süß sind wie ihre beste Pflanze.\nWelche *zwei* Sätze helfen ihr?", ["Aus Samen werden lauter gleiche Pflanzen.", "Ausläufer haben fast dieselben Anlagen.", "Auch gute Anlagen brauchen Sonne und Wasser.", "Ausläufer wachsen nur, wenn Bienen kommen."], [1, 2], "Ausläufer behalten die guten Anlagen. Ob die Früchte wirklich süß werden, hängt auch vom Platz im Beet ab.", "Denk an Anlagen und an die Umwelt."),
	],
	jobs: [
		"Vergleiche: Erdbeere aus einem Samen und aus einem Ausläufer.",
		"Lauter Ausläufer, trotzdem verschieden groß: Wie kommt das?",
	],
	starts: ["Beim Samen …", "Beim Ausläufer …", "Die Anlagen sind …"],
	topic: "Neue Pflanzen mit und ohne Samen",
	note: "Ein Ausläufer: dieselben Perlen wie die Mutter.",
};

const STAGE: Control = { id: "s", label: "Zeitpunkt", stops: ["offen", "bestäubt", "Pollenschlauch", "befruchtet", "reif"], slider: true };
const blossomLesson: StudioLesson = {
	id: "b6-bluete",
	picture: cherryCut,
	explore: {
		kind: "finds",
		spots: [
			{ id: "kelch", x: 296, y: 344, r: 34, w: 44, label: "grünes Blatt ganz außen", ask: "Außen, grün:", answer: "das *Kelchblatt*. Es schützt die Knospe." },
			{ id: "krone", x: 226, y: 262, r: 46, label: "großes weißes Blatt links", ask: "Groß und weiß:", answer: "das *Kronblatt*. Es lockt Insekten an." },
			{ id: "beutel", x: 520, y: 136, r: 44, label: "gelbe Punkte auf dünnen Fäden", ask: "Gelb auf dünnem Faden:", answer: "der *Staubbeutel*. Er bildet den *Pollen*." },
			{ id: "narbe", x: 400, y: 112, r: 34, label: "flache Spitze in der Mitte", ask: "Die Spitze in der Mitte:", answer: "die *Narbe*. Hier landet der Pollen." },
			{ id: "knoten", x: 400, y: 288, r: 44, label: "runder, dicker Teil unten in der Mitte", ask: "Der dicke Teil unten:", answer: "der *Fruchtknoten*. In ihm liegt die *Samenanlage* mit der Eizelle." },
		],
	},
	finalLook: "0 narbe knoten",
	hook: "Diese *Kirschblüte* ist aufgeschnitten. Tipp ihre fünf Teile an!",
	found: "Jedes Teil hat eine *Aufgabe*: schützen, anlocken, Pollen bilden, auffangen, aufbewahren.",
	pieces: [
		{
			title: "Drei Teile, ein Stempel",
			text: "In der Mitte steht der *Stempel*. Er besteht aus drei Teilen. Der *Griffel* verbindet oben und unten.",
			chips: [[c("plant", "Narbe", "oben")], [c("plant", "Griffel", "Mitte")], [c("plant", "Fruchtknoten", "unten")]],
			look: "0 narbe knoten",
		},
		{
			title: "Männlich und weiblich",
			text: "Die *Staubblätter* bilden Pollen für männliche Keimzellen. Im *Stempel* liegt die Eizelle. Eine Blüte mit beidem heißt *Zwitterblüte*.",
			look: "0 beutel knoten",
		},
		{
			title: "Nicht jede Blüte ist bunt",
			text: "Manche Blüten haben *keine* auffälligen Kronblätter. Trotzdem können sie Samen bilden: Ihren Pollen trägt der *Wind*.",
			picture: windOrBee,
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Aufgabe hat das Teil?",
			"Ordne die Blütenteile ihrer Aufgabe zu.",
			[["a", "schützen oder anlocken", "animal"], ["p", "Pollen bilden", "light"], ["s", "gehört zum Stempel", "plant"]],
			[
				["Kelchblätter", "a", "Sie liegen um die geschlossene Knospe."],
				["Staubbeutel", "p", "Sie sind gelb von lauter kleinen Körnern."],
				["Narbe", "s", "Sie ist die Spitze in der Mitte der Blüte."],
				["Kronblätter", "a", "Ihre Farbe fällt den Bienen auf."],
				["Griffel", "s", "Er verbindet Narbe und Fruchtknoten."],
				["Fruchtknoten", "s", "Er ist der dicke untere Teil in der Mitte."],
			],
			"Alle sechs Teile haben ihren Platz.",
		),
		spot(
			"Wer bin ich?",
			"Ein Blütenteil spricht. Tipp es im Bild an.",
			"0",
			[["kelch", 296, 344, "grünes Blatt ganz außen", 34, 44], ["krone", 226, 262, "großes weißes Blatt links", 46], ["beutel", 520, 136, "gelbe Punkte auf dünnen Fäden", 44], ["narbe", 400, 112, "flache Spitze in der Mitte", 34], ["griffel", 400, 200, "schmaler Stab in der Mitte", 34], ["knoten", 400, 288, "runder, dicker Teil unten in der Mitte", 44]],
			[
				["„Ich bin *klebrig* und fange Pollen auf.“", "narbe", "Such ganz oben in der Mitte."],
				["„In mir wächst später der *Samen* heran.“", "knoten", "Such den dicken Teil am unteren Ende."],
				["„Ohne mich gäbe es keinen *Pollen*.“", "beutel", "Such die gelben Punkte."],
				["„Durch mich muss der *Pollenschlauch* wachsen.“", "griffel", "Such den Weg zwischen Spitze und dickem Teil."],
				["„Früher lag ich *schützend* um die Knospe.“", "kelch", "Such etwas Grünes ganz außen."],
			],
			"Alle fünf erkannt!",
		),
		tune(
			"Von der Blüte zur Kirsche",
			"Schieb den Regler und such den richtigen Moment. Achte auf das *Teil*, das gerade gebraucht wird.",
			[STAGE],
			[0],
			([s]) => ["Die Blüte ist *offen*. Noch ist nichts passiert.", "*Narbe*: Pollen ist gelandet.", "*Griffel*: Ein Schlauch wächst hindurch.", "*Samenanlage*: Zwei Keimzellen sind verschmolzen.", "Der *Fruchtknoten* ist zur Kirsche geworden, die *Samenanlage* zum Samen im Kern."][s],
			[
				["Zeig den Moment, in dem die *Narbe* Pollen aufgefangen hat.", ([s]) => s === 1, "Such das gelbe Korn ganz oben. Der Schlauch fehlt noch."],
				["Zeig den Moment der *Befruchtung*.", ([s]) => s === 3, "Der Schlauch hat die Eizelle erreicht. Beide Keimzellen sind eins."],
				["Zeig, was aus dem *Fruchtknoten* geworden ist.", ([s]) => s === 4, "Schieb den Regler bis ganz ans Ende."],
			],
			"Aus dem Fruchtknoten wird die Frucht, aus der Samenanlage der Samen.",
			{ picture: ripening },
		),
	],
	tip: "Such den dicken Teil, aus dem später die Kirsche wird.",
	slips: [
		"Im Staubbeutel entsteht der Pollen.",
		"Kronblätter locken Insekten an. Nach der Blüte fallen sie ab.",
	],
	practice: [
		type("t1", "Er ist gelb, sitzt auf einem dünnen Faden und bildet Pollen.\nWie heißt dieses Blütenteil?", ["Staubbeutel", "der Staubbeutel", "Staubblatt", "das Staubblatt"], "Staubbeutel und Faden bilden zusammen das Staubblatt.", "Der Pollen sieht aus wie gelber *Staub*."),
		order("o1", "Ein Pollenschlauch wächst durch den Stempel nach unten.\nWo kommt er nacheinander vorbei?", ["Narbe", "Griffel", "Fruchtknoten", "Samenanlage"], "Er beginnt auf der Narbe, wächst durch den Griffel in den Fruchtknoten und endet an der Samenanlage.", "Beginne ganz oben in der Mitte der Blüte."),
		choice("c1", "Romy sieht am Morgen: Alle Kronblätter der Kirschblüte sind abgefallen.\nKann trotzdem eine Kirsche entstehen?", "Ja, der Stempel ist noch da.", [["Nein, die Kirsche wächst aus den Kronblättern.", "Aus den Kronblättern wird nichts mehr."], ["Nein, ohne Kronblätter stirbt der Baum.", "Der Baum lebt vom Licht auf seinen Laubblättern."], ["Ja, neue Kronblätter wachsen nach.", "Kronblätter wachsen nicht nach. Sie werden auch nicht mehr gebraucht."]], "War die Blüte schon bestäubt, haben die Kronblätter ihre Arbeit getan. Die Frucht entsteht aus dem Fruchtknoten.", "Aus welchem Teil wird die Kirsche?"),
	],
	bonus: [
		choice("b1", "Eine Blüte hat Staubblätter und einen Griffel. Die *Narbe* hat ein Käfer abgefressen.\nWas passiert vermutlich?", "Es wächst keine Frucht.", [["Es entsteht kein Pollen mehr.", "Pollen bilden die Staubbeutel. Die sind noch da."], ["Die Frucht wird nur kleiner.", "Überleg, wo der Pollen landen muss."], ["Die Blüte wird rot.", "Die Farbe hängt nicht von der Narbe ab."]], "Ohne Narbe findet der Pollen keinen Landeplatz. Ohne Schlauch gibt es keine Befruchtung und keine Frucht.", "Welche Aufgabe hat die Narbe? Was kommt danach?"),
		tap("b2", "Eine Gräserblüte ist winzig und grün. Lange Staubbeutel und große Narben hängen heraus.\nWelche *zwei* Sätze passen dazu?", ["Der Wind kann ihren Pollen leicht mitnehmen.", "Sie kann keine Samen bilden.", "Große Narben fangen Pollen aus der Luft.", "Sie braucht bunte Kronblätter zum Überleben."], [0, 2], "Farbe brauchen nur Blüten, die Tiere anlocken. Frei hängende Staubbeutel und große Narben passen zum Wind.", "Wer könnte hier den Pollen tragen?"),
	],
	jobs: [
		"Beschreibe den Stempel von oben nach unten.",
		"„Ohne bunte Blätter ist eine Blüte unfruchtbar.“ Stimmt das?",
	],
	starts: ["Oben sitzt …", "Darunter …", "Ganz unten liegt …"],
	topic: "Was jedes Blütenteil tut",
	note: "Unten im Fruchtknoten wartet die Eizelle.",
};

const TIME: Control = { id: "t", label: "Zeit", stops: ["gleich", "Tage später", "Wochen später"] };
const pollination: StudioLesson = {
	id: "b6-bestaeubung",
	picture: beeVisit,
	explore: {
		kind: "beats",
		calls: ["Biene landet", "Schlauch wächst", "Zellen verschmelzen", "Wochen vergehen"],
		captions: [
			"Die Biene war an einer Kirschblüte. An ihren Beinen klebt gelber *Pollen*.",
			"Pollen bleibt an der *Narbe* hängen. Das ist die *Bestäubung*.",
			"Aus dem Pollenkorn wächst ein *Pollenschlauch* nach unten. Er bringt männliche Keimzellen mit.",
			"Eine davon verschmilzt mit der Eizelle. Das ist die *Befruchtung*.",
			"Aus dem Fruchtknoten wird eine *Kirsche*, aus der Samenanlage der *Samen* darin.",
		],
	},
	finalLook: "1",
	hook: "Was macht die Biene mit der *Kirsche* zu tun? Schau genau hin!",
	found: "Die Biene bringt nur den Pollen. Die *Befruchtung* passiert erst Tage später.",
	pieces: [
		{
			title: "Zwei Wörter, zwei Schritte",
			text: "Sie klingen ähnlich, bedeuten aber Verschiedenes.",
			chips: [
				[c("light", "Pollen landet auf der Narbe", "Bestäubung")],
				[c("mind", "Zwei Keimzellen verschmelzen", "Befruchtung")],
			],
			leads: true,
			look: "2",
		},
		{
			title: "Wind oder Biene?",
			text: "*Insektenblüten* locken mit Farbe, Duft und *Nektar*. *Windblüten* brauchen das nicht: Sie streuen sehr viel leichten Pollen und haben große Narben.",
			picture: windOrBee,
			look: "0",
		},
		{
			title: "Nicht jedes Korn hat Glück",
			text: "Der Pollen muss zur *passenden* Art gehören. Und nicht aus jedem Korn wird ein Samen. Ohne Bestäubung aber gibt es *keine* Kirsche.",
			look: "4",
		},
	],
	rounds: [
		place(
			"steps",
			"Von der Biene zur Kirsche",
			"Bring die Schritte in die richtige Reihenfolge.",
			[["s1", "Schritt 1", "light"], ["s2", "Schritt 2", "plant"], ["s3", "Schritt 3", "mind"], ["s4", "Schritt 4", "body"]],
			[
				["Pollen gelangt auf die passende Narbe.", "s1", "Damit fängt alles an."],
				["Ein Pollenschlauch wächst zur Samenanlage.", "s2", "Erst muss Pollen auf der Narbe liegen."],
				["Männliche Keimzelle und Eizelle verschmelzen.", "s3", "Dafür muss der Schlauch unten angekommen sein."],
				["Samen und Frucht entwickeln sich.", "s4", "Das ist das Ergebnis der Befruchtung."],
			],
			"Bestäubung, Befruchtung, Frucht: genau so!",
		),
		place(
			"boxes",
			"Hasel oder Kirsche?",
			"Schau dir beide Blüten an. Was gehört zu welcher?",
			[["w", "Hasel: Windblüte", "water"], ["i", "Kirsche: Insektenblüte", "animal"]],
			[
				["streut sehr viel leichten Pollen", "w", "Der Wind trifft nur zufällig. Darum braucht es viel."],
				["auffällige weiße Kronblätter", "i", "Wer soll sie sehen? Der Wind nicht."],
				["lange, hängende Kätzchen", "w", "Sie schaukeln frei in der Luft."],
				["duftet und bietet Nektar", "i", "Das ist eine Belohnung für Tiere."],
				["blüht, bevor die Blätter kommen", "w", "So stehen dem Wind keine Blätter im Weg."],
			],
			"Der Wind braucht keine Einladung, die Biene schon.",
			windOrBee,
		),
		tune(
			"Dein eigener Versuch",
			"Bestäube eine *Kirschblüte*. Was passiert, und wann?",
			[
				{ id: "p", label: "Pollen von", stops: ["einer Kirsche", "einer Tulpe"] },
				{ id: "z", label: "Er landet auf", stops: ["dem Kronblatt", "der Narbe"] },
				TIME,
			],
			[1, 0, 0],
			([p, z, t]) =>
				z === 0
					? "Auf dem *Kronblatt* passiert nichts. Dort kann kein Schlauch wachsen."
					: p === 1
						? "*Tulpenpollen* passt nicht zur Kirsche. Es bleibt beim Landen."
						: ["Kirschpollen auf der Narbe: *bestäubt*. Der Weg nach unten beginnt erst.", "Der Schlauch ist da, die Keimzellen sind *verschmolzen*.", "Eine *Kirsche* hängt am Zweig."][t],
			[
				["Die Blüte ist *bestäubt*, aber noch nicht befruchtet.", ([p, z, t]) => p === 0 && z === 1 && t === 0, "Passender Pollen muss gerade erst auf der Narbe gelandet sein."],
				["Jetzt sind zwei Keimzellen *verschmolzen*.", ([p, z, t]) => p === 0 && z === 1 && t === 1, "Der Schlauch braucht ein paar Tage."],
				["Eine *Frucht* ist gewachsen.", ([p, z, t]) => p === 0 && z === 1 && t === 2, "Passender Pollen, richtige Stelle, und dann viel Geduld."],
			],
			"Richtiger Pollen, richtiger Ort, genug Zeit!",
			{ picture: pollenTest },
		),
	],
	tip: "Achte auf das Teil der Blüte, das klebrig ist.",
	slips: [
		"Dann ist die Frucht längst fertig. Bestäubung kommt viel früher.",
		"Das ist die Befruchtung. Sie kommt nach der Bestäubung.",
	],
	practice: [
		type("t1", "Aus einem Pollenkorn wächst etwas durch den Griffel nach unten.\nWie heißt es?", ["Pollenschlauch", "der Pollenschlauch", "ein Pollenschlauch"], "Im Pollenschlauch gelangen männliche Keimzellen zur Eizelle.", "Es ist lang und dünn wie ein Schlauch."),
		choice("c1", "Im Mai regnet es zwei Wochen lang. Die Bienen fliegen kaum.\nWas bedeutet das für den Kirschbaum?", "Er trägt weniger Kirschen.", [["Er bekommt keine Blätter.", "Blätter wachsen auch ohne Bienen."], ["Er blüht im Sommer noch einmal.", "Kirschbäume blühen nur im Frühling."], ["Er stellt auf Wind um.", "Eine Pflanze kann das nicht einfach entscheiden."]], "Ohne Besuch bleiben viele Blüten unbestäubt. Aus ihnen entsteht keine Frucht.", "Was bringen die Bienen zur Blüte?"),
		tap("t2", "Was passt zu einer Blüte, die *Insekten* anlockt?", ["riesige Mengen Pollen in der Luft", "süßer Nektar", "leuchtende Farben", "Duft"], [1, 2, 3], "Farbe, Duft und Nektar gelten Tieren. Pollenwolken gibt es bei Windblüten.", "Was bemerkt eine Biene?"),
	],
	bonus: [
		choice("b1", "Malik streift bei zehn Kirschblüten einen feinen Beutel über, bevor sie aufgehen. Keine Biene kommt heran.\nWozu macht er das?", "Er prüft, ob Bienen nötig sind.", [["Er schützt die Blüten vor Regen.", "Dann bräuchte er keinen Vergleich mit den offenen Blüten."], ["Er sammelt Kirschen für später.", "Noch gibt es keine Kirschen."], ["Er macht die Blüten zu Windblüten.", "Durch den Beutel ändert sich die Blüte nicht."]], "Die verhüllten Blüten sind sein Vergleich. Tragen nur die offenen Früchte, waren Besucher nötig.", "Womit kann er die zehn Blüten vergleichen?"),
		order("b2", "Ordne die Ereignisse an einer Kirschblüte.\nVorsicht: Eines passiert, *bevor* die Biene kommt.", ["Staubbeutel einer anderen Blüte öffnen sich.", "Eine Biene streift Pollen an der Narbe ab.", "Ein Schlauch erreicht die Samenanlage.", "Zwei Keimzellen werden eine.", "Der Fruchtknoten wird dick und rot."], "Erst braucht es Pollen, dann den Transport, dann Schlauch, Befruchtung und zuletzt die Frucht.", "Woher hat die Biene den Pollen?"),
	],
	jobs: [
		"Erkläre den Weg vom Pollen bis zur Befruchtung.",
		"Viel Pollen oder viel Duft: Welche Blüte nutzt Wind, welche Tiere?",
	],
	starts: ["Zuerst bringt …", "Danach wächst …", "Am Ende verschmelzen …"],
	topic: "Wie aus einer Blüte eine Kirsche wird",
	note: "Pollen auf der Narbe: Das ist Bestäubung.",
};

const FALL = [2, 1.2, 1.6, 1];
const flight = (f: number, k: number, h: number): string =>
	((FALL[k * 2 + f] * (h ? 0.5 : 1)).toFixed(1)).replace(".", ",");
const fruits: StudioLesson = {
	id: "b6-fruechte",
	picture: travels,
	explore: {
		kind: "choose",
		options: [
			{ text: "Löwenzahn", say: "Jede kleine Frucht hat einen *Haarkranz*. Der Wind trägt sie weit fort.", at: [250, 236, 48] },
			{ text: "Ahorn", say: "Zwei *Flügel* lassen die Frucht kreisen. Sie fällt langsamer, und der Wind treibt sie weiter.", at: [110, 186, 46] },
			{ text: "Klette", say: "Winzige *Haken* halten sich im Fell fest. Der Hund trägt die Frucht mit sich.", at: [486, 300, 44] },
			{ text: "Kirsche", say: "Die Amsel frisst das *süße Fleisch*. Den Kern lässt sie woanders fallen.", at: [716, 160, 62] },
		],
	},
	finalLook: "1",
	hook: "Pflanzen können nicht laufen. Wie kommen ihre *Samen* trotzdem weg? Tipp sie an!",
	found: "*Wind* oder *Tiere*: Die Bauweise der Frucht verrät ihren Weg.",
	pieces: [
		{
			title: "Was woraus wird",
			text: "Nach der Befruchtung wächst alles weiter. Die *Frucht* schützt den *Samen* und hilft ihm beim Reisen.",
			chips: [
				[c("plant", "Samenanlage"), c("plain", "→"), c("animal", "Samen mit Keimling")],
				[c("plant", "Fruchtknoten"), c("plain", "→"), c("body", "Frucht")],
			],
		},
		{
			title: "Warum so weit weg?",
			text: "Direkt unter der Mutterpflanze ist es schattig und eng. Weiter weg gibt es mehr *Licht*, *Wasser* und Platz.",
			look: "2",
		},
		{
			title: "Von der Natur gelernt",
			text: "Forscher schauen genau hin und bauen das Prinzip nach. Das heißt *Bionik*. Der *Klettverschluss* nutzt Haken wie die Klette.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wer reist wie?",
			"Achte auf den Bau der Frucht.",
			[["w", "mit dem Wind", "water"], ["f", "außen am Tier", "animal"], ["m", "gefressen", "body"]],
			[
				["Ahornfrucht mit Flügeln", "w", "Flügel nützen nur in der Luft."],
				["Klettfrucht mit Haken", "f", "Haken brauchen etwas zum Festhalten."],
				["saftige Kirsche mit hartem Kern", "m", "Süßes Fruchtfleisch ist eine Belohnung."],
				["Löwenzahnfrucht mit Haarkranz", "w", "Der Haarkranz wirkt wie ein Schirm."],
				["Holunderbeere mit kleinen Kernen", "m", "Vögel mögen die dunklen Beeren."],
			],
			"Am Bau erkennst du den Weg!",
		),
		tune(
			"Fliegt der Flügel besser?",
			"Malik lässt Papierflieger fallen. Flieger A bleibt gleich. Stell *Flieger B* so ein, dass der Vergleich *fair* ist.",
			[
				{ id: "f", label: "Flügel", stops: ["lang", "kurz"] },
				{ id: "k", label: "Büroklammern", stops: ["1", "2"] },
				{ id: "h", label: "Höhe", stops: ["2 m", "1 m"] },
			],
			[1, 1, 1],
			([f, k, h]) => `A fällt in *2,0 s*, B in *${flight(f, k, h)} s*. Unterschiede: *${f + k + h}*.`,
			[
				["Prüfe nur die *Flügellänge*.", ([f, k, h]) => f === 1 && k === 0 && h === 0, "Klammern und Höhe müssen wie bei A sein: 1 Klammer, 2 m."],
				["Prüfe nur das *Gewicht*.", ([f, k, h]) => f === 0 && k === 1 && h === 0, "Nur die Zahl der Klammern darf anders sein."],
				["Prüfe nur die *Höhe*.", ([f, k, h]) => f === 0 && k === 0 && h === 1, "Flügel und Klammern bleiben wie bei A."],
			],
			"Lange Flügel, wenig Gewicht: So bleibt ein Flieger länger in der Luft.",
			{ picture: flyers },
		),
		place(
			"rows",
			"Das gleiche Prinzip",
			"Welche Technik arbeitet *ähnlich* wie die Frucht?",
			[["k", "Klette: Haken", "animal"], ["l", "Löwenzahn: Schirm", "water"], ["a", "Ahorn: drehender Flügel", "plant"]],
			[
				["Klettverschluss am Schuh", "k", "Er hält an winzigen Schlaufen fest."],
				["Fallschirm", "l", "Er bremst den Fall mit viel Luftwiderstand."],
				["Rotor eines Hubschraubers", "a", "Er dreht sich im Kreis und trägt."],
			],
			"Gleiches Prinzip, aber keine ganze Pflanze!",
		),
	],
	tip: "Der Samen liegt innen, die Frucht außen herum.",
	slips: [
		"Der Staubbeutel bildet Pollen und vertrocknet danach.",
		"Kronblätter fallen nach der Bestäubung ab.",
	],
	practice: [
		choice("c1", "Romy findet eine Frucht mit vielen kleinen Haken.\nWie ist sie wohl hierhergekommen?", "im Fell eines Tieres", [["durch die Luft", "Haken helfen beim Fliegen nicht."], ["im Magen eines Vogels", "Dafür wäre sie saftig und süß."], ["aus eigener Kraft", "Früchte können nicht laufen."]], "Haken bleiben an Fell und Kleidung hängen. So reist die Frucht mit.", "Woran kann sich ein Haken festhalten?"),
		type("t1", "Ingenieure schauen sich Haken, Flügel und Schirme bei Pflanzen ab.\nWie heißt dieses Fachgebiet?", ["Bionik", "die Bionik"], "Bionik verbindet Biologie und Technik.", "Das Wort beginnt wie *Bio*logie und endet wie Tech*nik*."),
		tap("t2", "Welche Merkmale helfen beim Reisen *durch die Luft*?", ["ein Haarkranz", "dünne Flügel", "geringes Gewicht", "saftiges Fruchtfleisch"], [0, 1, 2], "Wer leicht ist und viel Fläche hat, fällt langsam. Fruchtfleisch macht schwer und lockt Tiere an.", "Was bremst den Fall?"),
	],
	bonus: [
		choice("b1", "Emil lässt Flieger A aus 2 m und Flieger B mit größeren Flügeln aus 3 m fallen. B ist länger in der Luft.\nWas hat er bewiesen?", "nichts, der Vergleich ist unfair", [["große Flügel sind immer besser", "Vielleicht. Aber was war noch verschieden?"], ["die Höhe spielt keine Rolle", "Das hat er gar nicht geprüft."], ["Flieger B ist leichter als A", "Gewogen hat er sie nicht."]], "Flügel und Höhe waren verschieden. Aus 3 m fällt jeder Flieger länger.", "Wie viele Dinge waren bei A und B verschieden?"),
		tap("b2", "Eine Mistel wächst oben auf Bäumen. Ihre Beeren sind weiß und klebrig.\nWelche *zwei* Sätze erklären, wie sie dorthin kommt?", ["Der Wind bläst die schweren Beeren hinauf.", "Die Mistel klettert vom Boden hinauf.", "Vögel fressen die Beeren.", "Klebrige Samen bleiben an Ästen hängen."], [2, 3], "Vögel tragen die Samen von Baum zu Baum. Der klebrige Schleim hält sie am Ast fest.", "Wer sitzt oft auf Ästen? Und wozu ist etwas klebrig?"),
	],
	jobs: [
		"Vergleiche Ahorn und Klette: Merkmal, Aufgabe, Technik.",
		"Zwei Papierflieger, zwei Höhen: Verbessere den Versuch.",
	],
	starts: ["Die Ahornfrucht hat …", "Damit kann sie …", "In der Technik …"],
	topic: "Wie Samen auf Reisen gehen",
	note: "Mit dem Haarkranz fliegt der Löwenzahn davon.",
};

const germination: StudioLesson = {
	id: "b6-keimung",
	picture: beanLife,
	explore: {
		kind: "beats",
		calls: ["Gießen", "Zwei Tage", "Eine Woche", "Einen Monat", "Den Sommer"],
		captions: [
			"Eine trockene Bohne liegt in der Erde. In ihr ruht ein winziger *Keimling*.",
			"Sie saugt Wasser auf und wird dick: Sie *quillt*.",
			"Zuerst kommt die *Keimwurzel*. Sie hält die Bohne fest und holt Wasser.",
			"Der *Keimspross* bricht durch die Erde. Noch lebt er vom Vorrat in der Bohne.",
			"Die Blätter sind grün. Jetzt braucht die Pflanze *Licht*.",
			"Sie hat geblüht und trägt *neue Bohnen*. Alles kann von vorn beginnen.",
		],
	},
	finalLook: "5",
	hook: "In jeder Bohne steckt eine *ganze Pflanze*. Weck sie auf!",
	found: "Vom Samen zum Samen: Das ist eine *Generation*.",
	pieces: [
		{
			title: "Drei Dinge zum Start",
			text: "Zum *Keimen* braucht die Bohne diese drei. *Licht* ist nicht nötig: In der Erde ist es ja dunkel.",
			chips: [[c("water", "Wasser"), c("water", "Sauerstoff"), c("light", "Wärme")]],
			look: "1",
		},
		{
			title: "Ein Vorrat für die Reise",
			text: "In der Bohne stecken *Reservestoffe*. Davon lebt der Keimling, bis er grüne Blätter hat.",
			look: "3",
		},
		{
			title: "Danach braucht sie mehr",
			text: "Zum *Weiterwachsen* braucht die grüne Pflanze *Licht*, Wasser, *Kohlenstoffdioxid* aus der Luft und *Mineralsalze* aus dem Boden.",
			look: "4",
		},
	],
	rounds: [
		place(
			"boxes",
			"Keimt sie oder nicht?",
			"Fünf Gläser mit gesunden Bohnen. Was erwartest du?",
			[["j", "Keimung möglich", "plant"], ["n", "keimt kaum", "body"]],
			[
				["feuchtes Papier, Luft, 20 °C", "j", "Hier ist alles da, was sie braucht."],
				["trockenes Papier, Luft, 20 °C", "n", "Ohne Wasser kann die Bohne nicht quellen."],
				["feucht, Luft, 20 °C, im dunklen Schrank", "j", "Licht ist zum Keimen nicht nötig."],
				["tief unter Wasser, 20 °C", "n", "Unter Wasser fehlt der Sauerstoff."],
				["feucht, Luft, im Kühlschrank bei 5 °C", "n", "Für Bohnen ist es dort zu kalt."],
			],
			"Wasser, Sauerstoff, Wärme: Fehlt eines, wird es schwer.",
		),
		place(
			"boxes",
			"Keimen oder weiterwachsen?",
			"Was braucht der Same zum Start? Was braucht erst die grüne Pflanze?",
			[["k", "schon zum Keimen", "water"], ["w", "erst zum Weiterwachsen", "plant"]],
			[
				["Wasser zum Quellen", "k", "Ohne Quellen geht es nicht los."],
				["Licht auf den Blättern", "w", "Im Boden gibt es weder Licht noch Blätter."],
				["geeignete Wärme", "k", "Bei 5 °C bleibt die Bohne liegen."],
				["Mineralsalze aus dem Boden", "w", "Am Anfang reicht der Vorrat in der Bohne."],
				["Sauerstoff aus der Luft", "k", "Auch ein Same muss atmen."],
			],
			"Zwei Abschnitte, verschiedene Bedürfnisse.",
		),
		tune(
			"Dein Bohnenglas",
			"Stell das Glas ein und beobachte, was die Bohnen tun. Es ist ein *Modell*, kein echter Versuch.",
			[
				{ id: "w", label: "Papier", stops: ["trocken", "feucht"] },
				{ id: "a", label: "Luft", stops: ["fehlt", "ist da"] },
				{ id: "t", label: "Temperatur", stops: ["5 °C", "20 °C"] },
				{ id: "l", label: "Licht", stops: ["dunkel", "hell"] },
			],
			[0, 0, 0, 1],
			([w, a, t, l]) => {
				const missing = [w ? "" : "Wasser", a ? "" : "Luft", t ? "" : "Wärme"].filter(Boolean);
				if (missing.length) return `Keine Keimung. Es fehlt: *${missing.join(", ")}*.`;
				return l ? "Die Bohnen *keimen* und werden grün." : "Die Bohnen *keimen* im Dunkeln. Sie bleiben aber blass und schwach.";
			},
			[
				["Lass die Bohnen im *Dunkeln* keimen.", ([w, a, t, l]) => w === 1 && a === 1 && t === 1 && l === 0, "Alles, was sie zum Keimen brauchen, muss da sein. Nur das Licht nicht."],
				["Zeig, dass ihnen nur das *Wasser* fehlt.", ([w, a, t]) => w === 0 && a === 1 && t === 1, "Luft und Wärme müssen stimmen. Das Papier bleibt trocken."],
				["Zeig, dass ihnen nur die *Luft* fehlt.", ([w, a, t]) => w === 1 && a === 0 && t === 1, "Wasser und Wärme müssen stimmen."],
			],
			"Du hast jede Bedingung einzeln geprüft!",
			{ picture: beanJar },
		),
	],
	tip: "Eine Bohne in der Erde liegt im Dunkeln. Was braucht sie also nicht?",
	slips: [
		"In der Erde ist kein Licht. Und ohne Wasser quillt sie nicht.",
		"Ihren Vorrat bringt die Bohne selbst mit.",
	],
	practice: [
		choice("c1", "Emil legt Bohnen tief in ein Glas Wasser. Es ist warm, aber sie keimen nicht.\nWas fehlt ihnen?", "Sauerstoff", [["Licht", "Bohnen keimen auch in dunkler Erde."], ["Dünger", "Am Anfang haben sie einen eigenen Vorrat."], ["Wärme", "Es ist warm genug. Lies noch einmal nach."]], "Auch Samen atmen. Unter Wasser bekommen sie zu wenig Sauerstoff.", "Was gibt es unter Wasser viel weniger als an der Luft?"),
		order("o1", "Bring das Leben einer Bohne in die richtige Reihenfolge.", ["Der Same quillt.", "Die Keimwurzel wächst.", "Der Spross wird grün.", "Die Pflanze blüht.", "Neue Bohnen reifen."], "Erst Wurzel, dann Spross, dann Blüte und Frucht. So schließt sich der Kreis.", "Was braucht die Pflanze zuerst: Wasser aus dem Boden oder Licht?"),
		tap("t2", "Ein Keimling steht zwei Wochen im dunklen Keller.\nWas beobachtest du?", ["Er ist blass.", "Er trägt schon Bohnen.", "Er ist lang und dünn.", "Er ist schwach."], [0, 2, 3], "Ohne Licht wird er nicht grün. Er streckt sich, bis der Vorrat aufgebraucht ist.", "Denk an das Glas im Dunkeln."),
	],
	bonus: [
		choice("b1", "Romy vergleicht zwei Gläser bei 20 °C:\nGlas 1: feucht, hell. Glas 2: feucht, dunkel.\nIn beiden keimen 9 von 10 Bohnen. Was zeigt das?", "Licht ist zum Keimen nicht nötig.", [["Licht ist für Pflanzen nie wichtig.", "Hier ging es nur ums Keimen, nicht ums Wachsen danach."], ["Wasser ist zum Keimen nicht nötig.", "Beide Gläser waren feucht. Das hat Romy nicht geprüft."], ["Bohnen keimen nur bei 20 °C.", "Andere Temperaturen kamen nicht vor."]], "Nur das Licht war verschieden, das Ergebnis gleich. Über das spätere Wachsen sagt der Versuch nichts.", "Was war in beiden Gläsern verschieden? Und wie war das Ergebnis?"),
		type("b2", "Eine Bohnenpflanze trägt 6 Hülsen mit je 5 Bohnen.\nIm nächsten Jahr keimen davon nur zwei Drittel.\nWie viele neue Pflanzen gibt es?", ["20", "zwanzig"], "6 · 5 = 30 Bohnen. Zwei Drittel davon sind 20. So wird aus einer Pflanze in einer Generation eine ganze Reihe.", "Rechne zuerst alle Bohnen aus. Teile dann durch 3."),
	],
	jobs: [
		"Drei Gläser: trocken, feucht, feucht und dunkel. Was erwartest du?",
		"„Dünger allein startet die Keimung.“ Plane einen Versuch dazu.",
	],
	starts: ["Im trockenen Glas …", "Im dunklen Glas …", "Später braucht die Pflanze …"],
	topic: "Was eine Bohne zum Keimen braucht",
	note: "Aus einer Bohne werden viele.",
};

export const PLANTS: StudioLesson[] = [multiply, blossomLesson, pollination, fruits, germination];
