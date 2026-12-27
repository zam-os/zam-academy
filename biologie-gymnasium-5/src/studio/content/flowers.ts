// Lernbereich 2.4: the flower, its plan, pollination, wind and bee, families.
import { build, cherryPlan, families, fits, flower, orchard, pistil, plantOrgans, pollen, rapePlan, windBee } from "../scenes/flowers";
import { gametes } from "../scenes/growing";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, place, spot, talk, tap, tune, type } from "./make";

const flowerLesson: StudioLesson = {
	id: "bg5-bluete",
	picture: flower,
	explore: {
		kind: "beats",
		calls: ["Außen beginnen", "Weiter nach innen", "Noch weiter", "In die Mitte"],
		captions: [
			"Eine *Kirschblüte*, aufgeschnitten. Die *Pinzette* liegt bereit.",
			"Fünf grüne *Kelchblätter*: Sie haben die Knospe *geschützt*.",
			"Fünf weiße *Kronblätter*: Farbe und Duft *locken Insekten an*.",
			"Viele *Staubblätter*: Hier entsteht der *Pollen*.",
			"In der Mitte das *Fruchtblatt*: der weibliche Teil mit der *Eizelle*.",
		],
	},
	finalLook: "0",
	hook: "Nimm die Kirschblüte auseinander, von *außen nach innen*. Jeder Teil hat eine Aufgabe!",
	found: "Die Blüte ist in *Kreisen* gebaut. Sie dient der *Fortpflanzung*.",
	pieces: [
		{
			title: "Das Staubblatt: männlich",
			text: "Ein dünner *Staubfaden* trägt den *Staubbeutel*. Darin entsteht der Pollen. Er enthält die *männlichen Keimzellen* der Pflanze.",
			look: "3",
		},
		{
			title: "Das Fruchtblatt: weiblich",
			text: "Oben die klebrige *Narbe*, darunter der *Griffel*, unten der dicke *Fruchtknoten*. In ihm liegt die *Samenanlage mit der Eizelle*.",
			picture: pistil,
			look: "0 narbe griffel knoten anlage",
		},
		{
			title: "Aus der Blüte wird die Kirsche",
			text: "Nach der Befruchtung wird die *Samenanlage zum Samen* und der *Fruchtknoten zur Frucht*. Blüten mit männlichen *und* weiblichen Teilen heißen *Zwitterblüten*.",
			picture: pollen,
			look: "4",
		},
	],
	rounds: [
		place(
			"boxes",
			"Blütenteil und Aufgabe",
			"Welcher Teil ist gemeint?",
			[["ke", "Kelchblatt", "plant"], ["kr", "Kronblatt", "mind"], ["st", "Staubblatt", "light"], ["fr", "Fruchtblatt", "tool"]],
			[
				["schützt die geschlossene Knospe", "ke", "Es sind die grünen Blätter außen."],
				["lockt mit Farbe und Duft Insekten an", "kr", "Diese Blätter fallen am meisten auf."],
				["bildet im Staubbeutel den Pollen", "st", "Der männliche Teil der Blüte."],
				["besteht aus Staubfaden und Staubbeutel", "st", "Der Name verrät es."],
				["fängt mit der klebrigen Narbe Pollen auf", "fr", "Die Narbe ist seine Spitze."],
				["enthält im Fruchtknoten die Samenanlage", "fr", "Der weibliche Teil in der Mitte."],
			],
			"Jeder Teil hat seine Aufgabe!",
		),
		spot(
			"Das Fruchtblatt unter der Lupe",
			"Tippe auf den passenden Teil.",
			"0",
			[["narbe", 400, 74, "oberste, breite Stelle", 36], ["griffel", 400, 160, "dünner Stiel", 36], ["knoten", 344, 300, "dicke Hülle unten", 26], ["anlage", 400, 294, "helles Inneres unten", 40]],
			[
				["Hier bleibt der *Pollen* hängen.", "narbe", "Such ganz oben."],
				["Er verbindet Narbe und Fruchtknoten.", "griffel", "Such den dünnen Stiel."],
				["Darin liegt die *Eizelle*.", "anlage", "Such das helle Innere."],
				["Aus ihm wird das *Fruchtfleisch* mit dem Kern.", "knoten", "Such die dicke grüne Hülle um die Samenanlage."],
			],
			"Alle vier Teile gefunden!",
			pistil,
		),
		place(
			"steps",
			"Eine Blüte untersuchen",
			"Arbeite mit der Pinzette von *außen nach innen*.",
			[["s1", "zuerst", "tool"], ["s2", "dann", "tool"], ["s3", "danach", "tool"], ["s4", "zuletzt", "tool"]],
			[
				["grüne Kelchblätter abnehmen", "s1", "Sie sitzen ganz außen."],
				["weiße Kronblätter ablösen", "s2", "Sie folgen auf den Kelch."],
				["Staubblätter vorsichtig abzupfen", "s3", "Sie stehen innerhalb der Krone."],
				["Fruchtblatt mit der Lupe ansehen", "s4", "Es steht in der Mitte."],
			],
			"Sauber zerlegt wie im Labor!",
		),
	],
	tip: "Wo saßen die gelben Beutel?",
	slips: ["Die Kronblätter locken nur an.", "Im Fruchtknoten liegt die Eizelle, nicht der Pollen."],
	practice: [
		tap("t1", "Welche Teile gehören zum *Fruchtblatt*?", ["Narbe", "Staubbeutel", "Griffel", "Fruchtknoten"], [0, 2, 3], "Der Staubbeutel gehört zum Staubblatt.", "Drei Teile, von oben nach unten."),
		type("t2", "Welche Blätter haben die *Knospe geschützt*?", ["Kelchblätter", "die Kelchblätter", "Kelchblatt"], "Sie sind grün und sitzen ganz außen.", "Grün, ganz außen."),
		choice("c2", "Warum heißt die Kirschblüte *Zwitterblüte*?", "Sie hat männliche und weibliche Teile.", [["Sie hat zwei Farben.", "Es geht um Staub- und Fruchtblätter."], ["Sie blüht zweimal im Jahr.", "Zähl nicht die Blütezeiten, schau auf die Teile."]], "Staubblätter und Fruchtblatt stehen in derselben Blüte.", "Welche Teile der Kirschblüte bilden Pollen? Welcher Teil enthält die Eizelle?"),
	],
	bonus: [
		choice("c1", "Eine Gärtnerin nimmt einer Kirschblüte alle *Staubblätter* weg. Kann daraus eine Kirsche werden?", "Ja, wenn Pollen einer anderen Kirschblüte auf die Narbe kommt.", [["Nein, denn ohne Staubblätter hat die Blüte keine Eizelle mehr.", "Die Eizelle liegt im Fruchtblatt, nicht in den Staubblättern."], ["Ja, auch ganz ohne Pollen.", "Ohne Pollen keine Befruchtung."]], "Das Fruchtblatt mit der Eizelle ist noch da.", "Aus welchem Teil wird die Kirsche? Ist er noch da?"),
		choice("frost", "In einer kalten Aprilnacht erfrieren in allen Kirschblüten die Fruchtknoten. Am Morgen sehen die weißen Blüten noch schön aus.\nWas wird aus der Ernte?", "Es gibt keine Kirschen.", [["Es gibt viele Kirschen, die Blüten sind ja noch da.", "Die Kronblätter fallen ab. Aus welchem Teil wird die Frucht?"], ["Es gibt Kirschen, wenn genug Bienen kommen.", "Auch mit Pollen kann ein erfrorener Fruchtknoten nicht wachsen."], ["Es gibt Kirschen ohne Kern.", "Fruchtfleisch und Kern entstehen beide aus dem Fruchtknoten."]], "Die Kronblätter locken nur an. Die Frucht entsteht aus dem Fruchtknoten, und der ist erfroren.", "Geh die Teile der Blüte durch: Welcher wird zur Kirsche?"),
	],
	jobs: ["Wie zerlegst du eine Kirschblüte und klebst die Teile geordnet auf?", "Blüte ohne Staubblätter: Kann eine Kirsche entstehen? Begründe!"],
	starts: ["Zuerst nehme ich …", "Dann folgen …", "In der Mitte …"],
	topic: "Bau der Kirschblüte",
	note: "Von außen: Kelch, Krone, Staubblätter, Fruchtblatt.",
};

const PLAN: Control[] = [
	{ id: "a", label: "Kelchblätter", stops: ["4", "5"] },
	{ id: "b", label: "Kronblätter", stops: ["4", "5"] },
	{ id: "c", label: "Staubblätter", stops: ["6", "viele"] },
	{ id: "d", label: "Fruchtblätter", stops: ["1", "2"] },
];
const planLine = ([a, b, s, d]: number[]): string => `Dein Diagramm: ${a + 4}, ${b + 4}, ${s ? "viele" : "6"}, ${d + 1}.`;
const plan: StudioLesson = {
	id: "bg5-bluetendiagramm",
	picture: cherryPlan,
	explore: {
		kind: "tune",
		controls: PLAN,
		start: [0, 0, 0, 1],
		read: ([a, b, s, d]) => (!b ? "Zähl die weißen *Kronblätter* links. Wie viele sind es?" : !a ? "Die Kirsche hat genauso viele *Kelchblätter* wie Kronblätter." : !s ? "Schau in die Blüte: Es sind *viele* Staubblätter." : d ? "In der Mitte sitzt nur *ein* Fruchtblatt." : "*Passt genau!* 5, 5, viele, 1: der Grundriss der Kirschblüte."),
		goal: ([a, b, s, d]) => a === 1 && b === 1 && s === 1 && d === 0,
	},
	finalLook: "a1 b1 c1 d0",
	hook: "Rechts entsteht ein *Grundriss* der Kirschblüte. Stell die Zahlen so ein, dass er passt!",
	found: "Ein *Blütendiagramm* zeigt die Blüte von oben, Kreis für Kreis.",
	pieces: [
		{
			title: "Feste Zeichen",
			text: "Grüne Bögen: *Kelchblätter*. Farbige Bögen: *Kronblätter*. Doppelovale: *Staubblätter*. In der Mitte der *Fruchtknoten*. Linien teilen ihn in *Kammern*.",
			look: "a1 b1 c1 d0",
		},
		{
			title: "Der Raps zum Vergleich",
			text: "Seine Kronblätter stehen *über Kreuz*. Der Fruchtknoten hat *zwei Kammern*, denn zwei Fruchtblätter sind verwachsen.",
			picture: rapePlan,
			look: "a0 b0 c0 d1",
			chips: [
				[c("mind", "5, 5, viele, 1", "Kirsche"), c("light", "4, 4, 6, 2", "Raps")],
			],
		},
		{
			title: "Was das Modell weglässt",
			text: "Das Diagramm ist ein *Modell*. Es zeigt *Anzahl und Anordnung* genau. *Größe, Farbe, Duft und Form* der echten Blüte zeigt es nicht.",
			picture: flower,
			look: "0",
		},
	],
	rounds: [
		tune(
			"Das Diagramm der Rapsblüte",
			"Stell den Grundriss ein. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			PLAN,
			[1, 1, 1, 0],
			planLine,
			[
				["*Kelch und Krone*: Der Raps hat von beiden je *vier* Blätter.", ([a, b]) => !a && !b, "Stell beide auf 4."],
				["Jetzt die *Staubblätter*: vier lange und zwei kurze.", ([a, b, s]) => !a && !b && !s, "Rechne: 4 + 2 = 6."],
				["Der Fruchtknoten hat *zwei Kammern*.", ([a, b, s, d]) => !a && !b && !s && d === 1, "Zwei Kammern heißen zwei Fruchtblätter."],
			],
			"4, 4, 6, 2: der Raps ist fertig!",
			{ picture: rapePlan },
		),
		place(
			"boxes",
			"Kirsche oder Raps?",
			"Zu welcher Blüte passt es?",
			[["k", "Kirschblüte", "mind"], ["r", "Rapsblüte", "light"]],
			[
				["5 Kronblätter", "k", "Die Kirsche hat fünf weiße Kronblätter."],
				["viele Staubblätter", "k", "Schau in die offene Kirschblüte."],
				["1 Fruchtblatt", "k", "Daraus wird eine Kirsche mit einem Kern."],
				["4 Kronblätter über Kreuz", "r", "Vier gelbe Blätter bilden ein Kreuz."],
				["6 Staubblätter: 4 lange, 2 kurze", "r", "Das ist typisch für den Raps."],
				["2 verwachsene Fruchtblätter", "r", "Daraus wird eine Schote."],
			],
			"Sauber gezählt!",
		),
		mark(
			"notes",
			"Was fehlt im Modell?",
			"Was zeigt ein Blütendiagramm *nicht*? Tippe auf vier Zettel.",
			[
				["Farbe der Kronblätter", "Rosa Bögen gibt es auch bei weißen Blüten.", true],
				["Duft", "Eine Zeichnung duftet nicht.", true],
				["Größe der Blüte", "Raps und Kirsche sind gleich groß gezeichnet.", true],
				["räumliche Form", "Der Grundriss ist flach.", true],
				["Zahl der Kelchblätter", "Die kannst du abzählen."],
				["Anordnung der Teile", "Genau die zeigt es."],
			],
			"Jedes Modell lässt etwas weg.",
		),
	],
	tip: "Kannst du an der Zeichnung riechen?",
	slips: ["Die Kronblätter kannst du im Diagramm abzählen.", "Die Anordnung zeigt es ganz genau."],
	practice: [
		tap("t1", "Was kannst du an einem Blütendiagramm *ablesen*?", ["Zahl der Kronblätter", "Duft", "Zahl der Staubblätter", "Anordnung"], [0, 2, 3], "Der Duft fehlt im Modell.", "Drei der vier sind richtig."),
		type("t2", "Wie viele *Kronblätter* hat eine Kirschblüte?", ["5", "fünf"], "Kirsche: 5, 5, viele, 1.", "Zähl die weißen Blätter im Bild."),
		choice("c2", "Zwei Diagramme sehen *gleich* aus, die Blüten aber nicht. Wie kann das sein?", "Größe und Farbe zeigt das Diagramm nicht.", [["Dann ist eines falsch.", "Nicht unbedingt: Das Modell lässt etwas weg."], ["Diagramme sind immer gleich.", "Raps und Kirsche haben verschiedene."]], "Gleich sind nur Anzahl und Anordnung.", "Was lässt ein Blütendiagramm alles weg?"),
	],
	bonus: [
		choice("c1", "Ein Diagramm zeigt *5 Kelchblätter, 5 Kronblätter, 2 Staubblätter, 2 Fruchtblätter*. Welche Blüte ist es?", "keine von beiden", [["die Kirsche", "Die Kirsche hat viele Staubblätter."], ["der Raps", "Der Raps hat vier Kronblätter."]], "So sieht das Diagramm des Wiesen-Salbeis aus.", "Vergleiche Zahl für Zahl mit Kirsche und Raps."),
		choice("tulip", "Eine Tulpe hat sechs bunte Blütenblätter, sechs Staubblätter und drei verwachsene Fruchtblätter. Grüne Kelchblätter hat sie nicht.\nWelches Blütendiagramm gehört zu ihr?", "6 farbige Bögen, 6 Doppelovale, 3 Kammern", [["3 grüne Bögen, 3 farbige Bögen, 6 Doppelovale, 3 Kammern", "Grüne Bögen stehen für Kelchblätter. Die hat die Tulpe nicht."], ["6 farbige Bögen, 6 Doppelovale, 1 Kammer", "Verwachsen sind drei Fruchtblätter."], ["6 farbige Bögen, 3 Doppelovale, 6 Kammern", "Doppelovale stehen für die Staubblätter. Zähl noch einmal."]], "Bunte Blätter werden farbige Bögen, Staubblätter werden Doppelovale, und jedes Fruchtblatt ergibt eine Kammer.", "Übersetze Teil für Teil: Blütenblätter, Staubblätter, Fruchtblätter."),
	],
	jobs: ["Wie kommst du von der echten Blüte zum Diagramm?", "Vergleiche Diagramm und echte Salbeiblüte: Was fehlt im Modell?"],
	starts: ["Zuerst zerlege ich …", "Dann zähle ich …", "Jeder Kreis …"],
	topic: "Die Blüte als Grundriss",
	note: "Kirsche: 5, 5, viele, 1. Raps: 4, 4, 6, 2.",
};

const pollination: StudioLesson = {
	id: "bg5-bestaeubung-befruchtung",
	picture: pollen,
	explore: {
		kind: "beats",
		calls: ["Biene weiterfliegen lassen", "Pollenkorn beobachten", "Schlauch weiterwachsen lassen", "Einige Wochen warten"],
		captions: [
			"Die Biene sammelt *Nektar*. Pollen bleibt an ihr hängen.",
			"Sie streift Pollen auf der klebrigen *Narbe* ab: *Bestäubung*!",
			"Das Pollenkorn keimt. Ein *Pollenschlauch* wächst durch den Griffel.",
			"Er erreicht die Samenanlage. Zwei Keimzellen *verschmelzen*: *Befruchtung*!",
			"Der Fruchtknoten ist zur *Kirsche* geworden, die Samenanlage zum *Samen*.",
		],
	},
	finalLook: "3",
	hook: "Eine Biene besucht zwei Kirschblüten. Was hat das mit *Kirschen* zu tun? Verfolge den Pollen!",
	found: "Erst kommt die *Bestäubung*, dann die *Befruchtung*.",
	pieces: [
		{
			title: "Bestäubung",
			text: "Pollen gelangt auf die *Narbe* einer Blüte *derselben Art*. Oft bringen ihn Insekten. Aber das allein *reicht noch nicht*.",
			look: "1",
		},
		{
			title: "Befruchtung",
			text: "Durch den *Pollenschlauch* gelangt eine *männliche Keimzelle* zur Eizelle. Wenn ihre *Zellkerne verschmelzen*, ist die Eizelle befruchtet.",
			look: "3",
		},
		{
			title: "Wie beim Menschen?",
			text: "Auch beim Menschen *verschmelzen* zwei Keimzellen. Aber Pflanzen brauchen *Wind oder Tiere*, und ihr Keimling ruht *im Samen*.",
			picture: gametes,
			look: "1",
		},
	],
	rounds: [
		place(
			"steps",
			"Von der Blüte zur Kirsche",
			"Bring die Schritte in die richtige Reihenfolge.",
			[["s1", "zuerst", "light"], ["s2", "dann", "light"], ["s3", "danach", "plant"], ["s4", "zuletzt", "body"]],
			[
				["Pollen bleibt an der Biene haften.", "s1", "Sie sammelt gerade Nektar."],
				["Die Biene streift Pollen auf der Narbe ab.", "s2", "Das geschieht an der nächsten Blüte."],
				["Ein Pollenschlauch wächst durch den Griffel.", "s3", "Erst muss der Pollen auf der Narbe liegen."],
				["Die Keimzelle verschmilzt mit der Eizelle.", "s4", "Dafür muss der Schlauch angekommen sein."],
			],
			"Jetzt kann eine Kirsche wachsen!",
		),
		place(
			"boxes",
			"Bestäubung oder Befruchtung?",
			"Zwei Wörter, zwei Vorgänge. Ordne zu.",
			[["be", "Bestäubung", "light"], ["fr", "Befruchtung", "body"]],
			[
				["Pollen landet auf der Narbe.", "be", "Das passiert außen an der Blüte."],
				["Eine Hummel bringt Pollen mit.", "be", "Sie überträgt den Pollen."],
				["Der Wind weht Pollen auf eine Haselblüte.", "be", "Auch der Wind überträgt Pollen."],
				["Zwei Zellkerne verschmelzen.", "fr", "Das passiert in der Samenanlage."],
				["Danach entsteht der Samen.", "fr", "Dafür muss die Eizelle befruchtet sein."],
			],
			"Den Unterschied hast du!",
		),
		place(
			"boxes",
			"Kirsche, Mensch oder beide?",
			"Vergleiche die Fortpflanzung.",
			[["b", "beide", "plant"], ["k", "nur Kirsche", "mind"], ["m", "nur Mensch", "body"]],
			[
				["Zwei Keimzellen verschmelzen.", "b", "Das ist bei beiden die Befruchtung."],
				["Aus der befruchteten Eizelle wird ein neues Lebewesen.", "b", "Das gilt für beide."],
				["Bienen und Hummeln bringen den Pollen.", "k", "Pflanzen können nicht zueinander gehen."],
				["Der Keimling ruht im Samen.", "k", "Der Mensch bildet keine Samen."],
				["Das Kind wächst in der Gebärmutter.", "m", "Eine Gebärmutter hat die Kirsche nicht."],
			],
			"Mehr gemeinsam, als man denkt!",
		),
	],
	tip: "Was wuchs durch den Griffel nach unten?",
	slips: ["Der Wind bringt Pollen nur bis zur Narbe.", "Die Biene kommt nur bis zur Narbe."],
	practice: [
		type("t1", "Wie heißt es, wenn Pollen auf die *Narbe* gelangt?", ["Bestäubung", "die Bestäubung"], "Die Befruchtung kommt erst danach.", "Es beginnt mit Be-, aber nicht mit Bef-."),
		tap("t2", "Was wird nach der Befruchtung aus der *Blüte*?", ["Samenanlage → Samen", "Fruchtknoten → Kirsche", "Kronblätter → Kern"], [0, 1], "Die Kronblätter fallen ab.", "Zwei Sätze stimmen."),
		tap("t3", "Was haben Kirsche und Mensch *gemeinsam*?", ["männliche Keimzellen", "Eizellen", "Pollenschlauch", "Verschmelzen der Zellkerne"], [0, 1, 3], "Einen Pollenschlauch gibt es nur bei Pflanzen.", "Eines davon gibt es nur bei Pflanzen."),
	],
	bonus: [
		choice("c2", "Die Narbe ist voller Pollen, aber der *Griffel* ist abgeknickt. Was fehlt?", "Der Pollenschlauch kommt nicht zur Eizelle: keine Befruchtung.", [["Nichts, mit der Bestäubung ist auch die Eizelle schon befruchtet.", "Bestäubung allein reicht nicht."], ["Es fehlt eine zweite Biene mit noch mehr Pollen.", "Pollen ist schon genug da."]], "Der Schlauch muss durch den Griffel wachsen.", "Welchen Weg nimmt der Pollenschlauch von der Narbe aus?"),
		choice("net", "Versuch am Kirschbaum mit je 100 Blüten:\nohne Netz: 38 Kirschen\nmit Netz gegen Insekten: 1 Kirsche\nmit Netz, Pollen einer anderen Kirschsorte mit dem Pinsel aufgetragen: 41 Kirschen\nWas zeigt der Versuch?", "Ohne Bestäubung gibt es kaum Kirschen.", [["Das Netz schadet den Blüten.", "Auch beim dritten Mal ist ein Netz da, trotzdem wachsen 41 Kirschen."], ["Der Wind bestäubt die Kirschblüten.", "Der Wind kommt auch durch das Netz. Dort wuchs aber nur eine Kirsche."], ["Aus jeder bestäubten Blüte wird eine Kirsche.", "Dann wären es 100 Kirschen gewesen."]], "Hält das Netz die Bienen ab, fehlt der Pollen. Mit dem Pinsel übernimmt der Mensch ihre Arbeit.", "Vergleiche die beiden Zeilen mit Netz. Was ist verschieden?"),
	],
	jobs: ["Erkläre den Unterschied zwischen Bestäubung und Befruchtung!", "Vergleiche Kirsche und Mensch: zwei Gemeinsamkeiten, zwei Unterschiede!"],
	starts: ["Bei der Bestäubung …", "Danach wächst …", "Bei der Befruchtung …"],
	topic: "Der Weg des Pollens",
	note: "Erst Bestäubung, dann Befruchtung!",
};

const cost = ([a, b, s]: number[]): string => {
	const paid = [a ? "Farbe" : "", b ? "Nektar" : "", s ? "viel Pollen" : ""].filter(Boolean);
	return paid.length ? `Diese Blüte bezahlt für: *${paid.join(", ")}*.` : "Diese Blüte spart überall. Aber so kommt kaum Pollen an.";
};
const windOrBee: StudioLesson = {
	id: "bg5-wind-tier",
	picture: windBee,
	explore: {
		kind: "choose",
		options: [
			{ text: "Der Wind weht", say: "*Hasel*: Riesige Wolken aus leichtem Pollen! Nur ganz wenige Körner treffen eine rote *Narbe*." },
			{ text: "Die Biene fliegt", say: "*Kirsche*: Die Biene fliegt *gezielt* von Blüte zu Blüte. Wenig klebriger Pollen genügt." },
		],
	},
	finalLook: "2",
	hook: "Die *Hasel* blüht im Februar, die *Kirsche* im April. Wie kommt ihr Pollen zur nächsten Blüte?",
	found: "Beide Wege klappen, aber jeder hat seinen *Preis*.",
	pieces: [
		{
			title: "Mit dem Wind",
			text: "Hasel, Birke und Gräser sparen sich *Farbe, Duft und Nektar*. Aber der Wind verteilt *zufällig*. Darum brauchen sie *riesige Mengen* leichten Pollen.",
			look: "1",
		},
		{
			title: "Mit Tieren",
			text: "Kirsche, Raps und Wiesen-Salbei bilden *Kronblätter, Duft und Nektar*. Das kostet *Stoffe und Energie*. Dafür tragen Insekten den Pollen *gezielt* weiter.",
			look: "2",
		},
		{
			title: "Und ohne Insekten?",
			text: "Tierblütige Pflanzen sind *abhängig*: Fehlen Bienen und Hummeln, bleibt die *Bestäubung aus*. Dann gibt es kaum Kirschen.",
			picture: orchard,
		},
	],
	rounds: [
		place(
			"boxes",
			"Wind oder Tier?",
			"Für welche Bestäubung ist das typisch?",
			[["w", "Windbestäubung", "water"], ["t", "Tierbestäubung", "light"]],
			[
				["unscheinbare Blüten ohne Kronblätter", "w", "Farbe würde dem Wind nichts nützen."],
				["riesige Mengen leichter Pollen", "w", "Der Wind verteilt zufällig."],
				["hängende Kätzchen, noch bevor Blätter da sind", "w", "So fliegt der Pollen ungehindert."],
				["leuchtende Farben und Duft", "t", "Sie locken Bestäuber an."],
				["Nektar als Belohnung", "t", "Damit bezahlt die Pflanze das Insekt."],
				["klebriger Pollen, der am Insekt haftet", "t", "So wird er mitgenommen."],
			],
			"Gut unterschieden!",
		),
		tune(
			"Bau eine passende Blüte",
			"Stell die Blüte ein. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "a", label: "Kronblätter", stops: ["unscheinbar", "leuchtend"] }, { id: "b", label: "Nektar", stops: ["keiner", "ja"] }, { id: "c", label: "Pollen", stops: ["wenig", "sehr viel"] }],
			[1, 0, 0],
			cost,
			[
				["Für den *Wind*, ohne etwas zu verschwenden.", (s) => fits(s) === "wind", "Der Wind sieht nichts und trinkt nichts. Aber er verteilt zufällig."],
				["Für die *Biene*, mit möglichst wenig Pollen.", (s) => fits(s) === "tier", "Die Biene braucht ein Zeichen und eine Belohnung."],
			],
			"Zwei Blüten, zwei Pläne!",
			{ picture: build },
		),
		place(
			"boxes",
			"Kosten oder Nutzen?",
			"Die Kirsche setzt auf Bienen. Was *kostet* das, was *bringt* es?",
			[["k", "Kosten und Nachteile", "tool"], ["n", "Nutzen", "plant"]],
			[
				["Nektar herstellen", "k", "Dafür braucht die Pflanze Stoffe und Energie."],
				["große weiße Kronblätter bilden", "k", "Auch das kostet Stoffe und Energie."],
				["Ohne Insekten keine Bestäubung", "k", "Abhängig zu sein ist ein Nachteil."],
				["Die Biene fliegt gezielt zur nächsten Kirschblüte.", "n", "So kommt der Pollen sicher an."],
				["Wenig Pollen genügt.", "n", "Hier spart die Pflanze."],
			],
			"Das ist eine Kosten-Nutzen-Analyse!",
		),
	],
	tip: "Trifft der Wind die Narbe mit Absicht?",
	slips: ["Um Insekten geht es bei der Hasel nicht.", "Der Pollen der Hasel ist gerade *leicht*."],
	practice: [
		tap("t1", "Welche Pflanzen werden vom *Wind* bestäubt?", ["Hasel", "Kirsche", "Birke", "Gräser"], [0, 2, 3], "Die Kirsche setzt auf Insekten.", "Drei davon haben unscheinbare Blüten."),
		type("t2", "Womit *belohnt* die Kirschblüte die Biene?", ["Nektar", "mit Nektar", "Nektar und Pollen"], "Der süße Saft ist die Belohnung.", "Es ist ein süßer Saft."),
		tap("t3", "Du findest eine Blüte mit *großen federigen Narben*, ohne Duft und Farbe. Was passt?", ["Windbestäubung", "viel leichter Pollen", "Nektar"], [0, 1], "Große Narben fangen Pollen aus der Luft.", "Ohne Duft und Farbe kommen keine Insekten. Wer bringt den Pollen dann?"),
	],
	bonus: [
		choice("c1", "Es gibt immer weniger *Insekten*. Wen trifft das am stärksten?", "Kirschbäume", [["Haselsträucher", "Die Hasel nutzt den Wind."], ["Gräser", "Gräser nutzen den Wind."]], "Kirschblüten brauchen Bestäuber. Fehlen die Insekten, ernten Obstbauern weniger.", "Welche Pflanzen brauchen Tiere für ihre Bestäubung?"),
		choice("sneeze", "Viele Menschen niesen, wenn Hasel, Birke und Gräser blühen. Bei Kirschblüten niest kaum jemand.\nWarum?", "Der Pollen der Windblütler fliegt überall umher.", [["Kirschblüten bilden keinen Pollen.", "Doch, in ihren Staubbeuteln."], ["Kirschblüten duften, und Duft hilft gegen Niesen.", "Der Duft lockt Insekten an. Gegen Niesen hilft er nicht."], ["Die Bienen fressen den Pollen von Hasel und Birke.", "Dann würde er die Menschen gerade nicht stören."]], "Er ist leicht, trocken und in riesigen Mengen in der Luft. Der klebrige Pollen der Kirsche haftet an Insekten.", "Wie kommt der Pollen jeweils zur nächsten Blüte?"),
	],
	jobs: ["Hasel: Was spart sie, was muss sie dafür tun? Mach eine Tabelle!", "Immer weniger Insekten: Wen trifft das, und was heißt das für Obstbauern?"],
	starts: ["Die Hasel spart …", "Dafür braucht sie …", "Der Wind …"],
	topic: "Wind und Biene im Vergleich",
	note: "Wind: viel Pollen. Biene: Nektar als Lohn.",
};

const familyLesson: StudioLesson = {
	id: "bg5-pflanzenfamilien",
	picture: families,
	explore: {
		kind: "finds",
		spots: [
			{ id: "kreuz", x: 98, y: 104, r: 66, label: "gelbe Blüte von oben", ask: "Vier Kronblätter:", answer: "Sie stehen *über Kreuz*. Daher der Name *Kreuzblütler*." },
			{ id: "schote", x: 306, y: 204, r: 36, label: "schmale Frucht am Stängel", ask: "Die Frucht:", answer: "eine lange *Schote*, typisch für Kreuzblütler." },
			{ id: "lippe", x: 594, y: 110, r: 46, label: "blauviolette Blüte", ask: "Diese Blüte:", answer: "eine *Ober- und eine Unterlippe*. Ein *Lippenblütler*!" },
			{ id: "kante", x: 716, y: 160, r: 50, label: "Querschnitt des Stängels", ask: "Der Stängel im Schnitt:", answer: "*vierkantig*. Das kannst du sogar fühlen." },
			{ id: "paar", x: 560, y: 304, r: 48, label: "Blätter am Stängel", ask: "Die Blätter:", answer: "Sie stehen sich *paarweise gegenüber*." },
		],
	},
	finalLook: "0 kreuz schote lippe kante paar",
	hook: "Links *Raps*, rechts *Wiesen-Salbei*. Finde fünf Merkmale, die ihre Familie verraten!",
	found: "Pflanzen mit vielen *gemeinsamen Merkmalen* gehören zu einer *Familie*.",
	pieces: [
		{
			title: "Ein Bauplan für alle",
			text: "Jede Samenpflanze hat *Wurzel, Sprossachse, Laubblätter und Blüten*. Unterschiede gibt es in *Form, Zahl und Anordnung* dieser Teile.",
			picture: plantOrgans,
		},
		{
			title: "Kreuzblütler",
			text: "Raps, Senf und Radieschen: *4 Kelch-* und *4 Kronblätter über Kreuz*, *6 Staubblätter* (4 lange, 2 kurze). Die Frucht ist eine *Schote*.",
			look: "0 kreuz schote",
		},
		{
			title: "Lippenblütler",
			text: "Wiesen-Salbei, Taubnessel und Pfefferminze: Krone mit *Ober- und Unterlippe*, *vierkantiger* Stängel, Blätter *paarweise gegenüber*. Viele duften stark.",
			look: "0 lippe kante paar",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Familie?",
			"Ordne die Merkmale zu.",
			[["k", "Kreuzblütler", "light"], ["l", "Lippenblütler", "mind"]],
			[
				["4 Kronblätter über Kreuz", "k", "Daher kommt der Name."],
				["6 Staubblätter: 4 lange, 2 kurze", "k", "Wie bei der Rapsblüte."],
				["Die Frucht ist eine Schote.", "k", "Wie beim Raps."],
				["Krone mit Ober- und Unterlippe", "l", "Daher kommt der Name."],
				["vierkantiger Stängel", "l", "Fühl einmal an einer Taubnessel."],
				["Blätter stehen sich paarweise gegenüber.", "l", "Wie beim Wiesen-Salbei."],
			],
			"Zwei Familien, klar getrennt!",
		),
		mark(
			"notes",
			"Worauf kannst du dich verlassen?",
			"Welche Merkmale verraten die *Familie*? Tippe auf drei Zettel.",
			[
				["Zahl der Kronblätter", "Der Blütenbau ändert sich kaum.", true],
				["Zahl der Staubblätter", "Auch das ist Blütenbau.", true],
				["Stellung der Blätter", "Gegenständig oder nicht, das hilft.", true],
				["Größe der Pflanze", "Sie hängt vom Boden und vom Alter ab."],
				["Ort, an dem sie wächst", "An einem Ort wachsen viele Familien."],
			],
			"Der Blütenbau verrät am meisten.",
		),
		talk(
			"Ein Fund für die Station",
			"Arzu zeigt dir eine Pflanze. Ordne sie ein.",
			"arzu",
			"romy",
			[
				["Schau, was ich gefunden habe! Worauf achtest du zuerst?", [["Auf den Bau der Blüte.", "", true], ["Auf die Größe der Pflanze.", "Die Größe wechselt stark. Schau auf die Blüte."]]],
				["Sie hat vier gelbe Kronblätter über Kreuz und sechs Staubblätter.", [["Dann ist es ein Kreuzblütler.", "", true], ["Dann ist es ein Lippenblütler.", "Lippenblütler haben Ober- und Unterlippe."]]],
				["Welche Frucht erwartest du?", [["Eine schmale Schote.", "", true], ["Eine runde Kirsche.", "Die Kirsche hat fünf Kronblätter und viele Staubblätter."]]],
			],
			"Stimmt! Es ist Senf.",
			"Familie erkannt, noch vor dem Namen!",
		),
	],
	tip: "Schau auf die Pflanze rechts im Bild.",
	slips: ["Vier Kronblätter über Kreuz haben Kreuzblütler.", "Kätzchen haben windblütige Pflanzen wie die Hasel."],
	practice: [
		tap("t1", "Welche Pflanzen sind *Kreuzblütler*?", ["Raps", "Taubnessel", "Senf", "Radieschen"], [0, 2, 3], "Die Taubnessel ist ein Lippenblütler.", "Drei der vier sind richtig."),
		type("t2", "Wie heißt die *Frucht* der Kreuzblütler?", ["Schote", "die Schote", "eine Schote"], "Du siehst sie am Raps.", "Sie ist lang und schmal."),
		tap("t3", "Welche Organe haben *alle* Samenpflanzen?", ["Wurzel", "Schote", "Sprossachse", "Laubblätter"], [0, 2, 3], "Die Schote ist nur eine Fruchtform.", "Eines davon gibt es nur bei manchen Pflanzen, zum Beispiel beim Raps."),
	],
	bonus: [
		choice("c1", "Eine Pflanze duftet nach *Minze*, der Stängel ist *vierkantig*. Welche Blüte erwartest du?", "eine mit Ober- und Unterlippe", [["eine mit vier Kronblättern über Kreuz", "Das wäre ein Kreuzblütler."], ["ein hängendes Kätzchen", "Kätzchen hat zum Beispiel die Hasel."]], "Vierkantiger Stängel und Duft sprechen für Lippenblütler.", "Zu welcher Familie gehört der vierkantige Stängel?"),
		choice("pair", "Vier Pflanzen von einer Wiese:\nNummer 1: 20 cm hoch, weiß, 4 Kronblätter über Kreuz, 6 Staubblätter\nNummer 2: 90 cm hoch, gelb, 4 Kronblätter über Kreuz, 6 Staubblätter\nNummer 3: 20 cm hoch, weiß, 5 Kronblätter, viele Staubblätter\nNummer 4: 90 cm hoch, gelb, 5 Kronblätter, viele Staubblätter\nWelche beiden sind Kreuzblütler?", "Nummer 1 und 2", [["Nummer 1 und 3", "Sie sind gleich hoch und weiß. Schau auf den Blütenbau!"], ["Nummer 2 und 4", "Sie sind gleich hoch und gelb. Schau auf den Blütenbau!"], ["Nummer 3 und 4", "Ihr Blütenbau ist gleich. Kreuzblütler haben aber vier Kronblätter."]], "4 Kronblätter über Kreuz und 6 Staubblätter: Das ist der Bauplan der Kreuzblütler. Höhe und Farbe täuschen leicht.", "Streich Höhe und Farbe in Gedanken durch. Was bleibt?"),
	],
	jobs: ["Nenne die Grundorgane und zwei Merkmale, die Familien unterscheiden!", "Vier gelbe Kronblätter über Kreuz, Schoten: Welche Familie? Begründe!"],
	starts: ["Jede Samenpflanze hat …", "Familien unterscheiden sich in …", "Zum Beispiel …"],
	topic: "Ordnung in der Vielfalt",
	note: "Kreuz oder Lippe? Die Blüte verrät die Familie.",
};

export const FLOWERS = [flowerLesson, plan, pollination, windOrBee, familyLesson];
