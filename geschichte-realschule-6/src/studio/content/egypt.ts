// Lernbereich 3: Egypt, the river, the king, the tombs and what makes a high culture.
import { building, fields, maat, nileMap, nileYear, regalia, sailing, society, statehood, tomb, writing } from "../scenes/egypt";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, talk, tap, tune, type } from "./make";

const SAIL: Control = { id: "s", label: "Segel", stops: ["unten", "oben"] };
const COURSE: Control = { id: "r", label: "Ziel", stops: ["Norden", "Süden"] };
const SAILING = [
	["Segel unten, Ziel Norden: Die *Strömung* trägt das Boot.", "Segel unten, Ziel Süden: Die Strömung schiebt das Boot *zurück*."],
	["Segel oben, Ziel Norden: Der Wind *bremst* das Boot.", "Segel oben, Ziel Süden: Der *Wind* schiebt das Boot gegen die Strömung."],
];
const nile: StudioLesson = {
	id: "g6-nil",
	picture: nileYear,
	explore: {
		kind: "slide",
		from: "Trockenzeit",
		to: "Ernte",
		label: "Zeit im Jahr am Nil",
		stops: [
			"Es ist heiß und trocken. Der Boden *reißt* auf.",
			"Etwa ab Juli *steigt* das Wasser: In Äthiopien regnet es heftig.",
			"*Achet*, die Zeit der Flut: Die Felder stehen unter Wasser.",
			"Das Wasser geht zurück. Es lässt schwarzen, fruchtbaren *Schlamm* liegen.",
			"*Peret*, die Zeit der Aussaat: Die Körner kommen in den feuchten Schlamm.",
			"*Schemu*, die Zeit der Ernte: Mit Sicheln schneiden alle das Korn.",
		],
		goal: 5,
	},
	finalLook: "5",
	hook: "Es regnet fast nie, und doch wächst hier Korn! Schieb den Nil durch ein ganzes *Jahr*.",
	found: "Die Flut bringt *Wasser* und *Schlamm*. Beides macht aus trockenem Land ein Feld.",
	pieces: [
		{
			title: "Grüner Streifen in der Wüste",
			text: "Links und rechts vom Nil liegt *Wüste*. Der Grieche Herodot nannte Ägypten ein *Geschenk des Nils*: ohne Fluss kein Feld, keine Vorräte, kein Staat.",
			picture: nileMap,
			look: "0 gruen",
		},
		{
			title: "Oben ist Süden",
			text: "Der Nil fließt von *Süden nach Norden*. Darum liegt *Oberägypten* im Süden und *Unterägypten* mit dem breiten Delta im Norden.",
			picture: nileMap,
			look: "ober unter",
		},
		{
			title: "Gemeinsam gegen Hunger",
			text: "Zu wenig Wasser brachte *Hunger*, zu viel zerstörte Dörfer. Treppen mit Strichen, die *Nilometer*, zeigten den Wasserstand. Dämme und Kanäle schaffte nur, wer *gemeinsam plante*.",
			look: "2",
			chips: [[c("water", "Fluthöhe messen"), c("plain", "→"), c("land", "Ernte schätzen"), c("plain", "→"), c("law", "Abgaben festlegen")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Drei Jahreszeiten",
			"Was geschieht wann?",
			[["a", "Achet: Flut", "water"], ["p", "Peret: Aussaat", "land"], ["s", "Schemu: Ernte", "sun"]],
			[
				["Die Felder stehen unter Wasser.", "a", "Das ist die Zeit der Überschwemmung."],
				["Viele Bauern helfen auf Baustellen.", "a", "Auf überfluteten Feldern gab es nichts zu tun."],
				["Schafe treten Körner in den Schlamm.", "p", "So kommt das Saatgut in den Boden."],
				["Kanäle bringen Wasser zu jungen Pflanzen.", "p", "Die Pflanzen wachsen erst noch."],
				["Schreiber zählen volle Getreidesäcke.", "s", "Gezählt wird, wenn das Korn geschnitten ist."],
			],
			"Der Nil bestimmt den Kalender!",
		),
		tune(
			"Mit Wind und Strömung",
			"Der Nil ist auch eine *Straße*. Stell Segel und Ziel ein.",
			[SAIL, COURSE],
			[1, 0],
			([s, r]) => SAILING[s][r],
			[
				["Bring Getreide nach *Unterägypten*, ans Meer.", ([s, r]) => s === 0 && r === 0, "Unterägypten liegt im Norden. Wohin zeigt die Strömung?"],
				["Fahr mit Waren nach *Oberägypten*.", ([s, r]) => s === 1 && r === 1, "Oberägypten liegt im Süden. Was hilft gegen die Strömung?"],
				["Zeig ein Boot, das *zurücktreibt*.", ([s, r]) => s === 0 && r === 1, "Was passiert ohne Segel, wenn man nach Süden will?"],
			],
			"Hin mit der Strömung, zurück mit dem Wind!",
			{ picture: sailing, look: ([s, r]) => `s${s} r${r}` },
		),
		mark(
			"notes",
			"Warum braucht der Nil Beamte?",
			"Welche vier Aufgaben schafft *kein Dorf allein*?",
			[
				["Dämme und Kanäle für viele Felder planen", "Wasser hält sich nicht an Dorfgrenzen.", true],
				["die Höhe der Flut messen", "Daraus schätzte man die Ernte im ganzen Land.", true],
				["Vorräte für schlechte Jahre anlegen", "Dafür brauchte man große Speicher.", true],
				["Abgaben berechnen und eintreiben", "Damit bezahlte der Staat seine Leute.", true],
				["das eigene Brot backen", "Das konnte jede Familie selbst."],
				["die Ziege melken", "Dafür braucht man keinen Beamten."],
			],
			"So half der Nil, dass ein starker Staat entstand.",
		),
	],
	tip: "Was lag nach der Flut auf den Feldern?",
	practice: [
		order("o1", "Ordne das *Jahr am Nil* ab der Flut.", ["Achet: Überschwemmung", "fruchtbarer Schlamm bleibt", "Peret: Aussaat", "Schemu: Ernte"], "Nach der Ernte begann alles wieder mit der nächsten Flut.", "Zuerst kommt das Wasser."),
		choice("c1", "Warum liegt *Unterägypten* im Norden?", "Weil der Nil nach Norden fließt.", [["Weil dort die Berge am höchsten sind.", "Im Norden liegt das flache Delta am Meer."], ["Weil Karten in Ägypten falsch waren.", "Der Name kommt vom Fluss, nicht von Karten."]], "Unten ist, wohin das Wasser fließt: ans Meer im Norden.", "Wohin fließt ein Fluss immer?"),
		tap("t1", "Was half gegen zu *viel* und zu *wenig* Wasser?", ["Dämme", "Pyramiden", "Kanäle", "Speicher voller Getreide"], [0, 2, 3], "Dämme schützen, Kanäle verteilen das Wasser, und Vorräte retten schlechte Jahre. Das schaffte niemand allein.", "Eines der vier war ein Königsgrab."),
	],
	bonus: [
		choice("b1", "Beispiel: In guten Jahren zeigt ein Nilometer 16 Ellen.\nJahr A: 12 Ellen.\nJahr B: 20 Ellen.\nWas erwarten die Beamten?", "Jahr A: Hunger. Jahr B: zerstörte Dörfer.", [["Jahr A: gute Ernte. Jahr B: noch bessere Ernte.", "Mehr Wasser ist nicht immer besser."], ["Jahr A: zerstörte Dörfer. Jahr B: Hunger.", "Vergleiche beide Zahlen mit den 16 Ellen."], ["In beiden Jahren gute Ernten.", "Beide Jahre weichen stark vom guten Wert ab."]], "Zu wenig Wasser: Viele Felder bleiben trocken. Zu viel: Die Flut reißt Dämme und Häuser weg. Gut war nur die Mitte.", "Welches Jahr hat zu wenig, welches zu viel Wasser?"),
		choice("b2", "Seit 1970 hält in Ägypten ein riesiger Staudamm die Nilflut zurück.\nDie Bauern können jetzt das ganze Jahr gießen.\nWas müssen sie seitdem *kaufen*, was früher der Nil brachte?", "Dünger für die Felder", [["Wasser zum Trinken", "Wasser gibt es am Stausee das ganze Jahr."], ["Saatgut für das Getreide", "Saatgut hat der Nil auch früher nicht gebracht."], ["Boote für die Ernte", "Boote haben die Menschen immer selbst gebaut."]], "Der fruchtbare Schlamm bleibt jetzt größtenteils hinter dem Damm liegen. Seine Aufgabe übernimmt gekaufter Dünger.", "Was blieb nach der alten Flut auf den Feldern liegen?"),
	],
	jobs: ["Warum gäbe es ohne den Nil keine Hochkultur in Ägypten?", "Wie half der Nil, dass ein Staat mit Beamten entstand?"],
	starts: ["Ägypten ist fast überall …", "Jedes Jahr brachte der Nil …", "Ohne die Flut …"],
	topic: "Achet, Peret und Schemu",
	note: "Erntezeit am Nil: Schemu.",
};

const LAYERS: Control = { id: "p", label: "Stufe", stops: ["ganz oben", "zweite", "dritte", "vierte", "ganz unten"] };
const SOCIETY = [
	"*Pharao:* Er steht allein an der Spitze und herrscht über Land, Heer und Tempel.",
	"*Wesir, hohe Beamte und Priester:* Sie verwalten Reich und Tempel.",
	"*Schreiber:* Sie zählen, rechnen und schreiben Befehle auf.",
	"*Handwerker und Händler:* Steinmetze, Töpfer, Bootsbauer, Kaufleute.",
	"*Bauern:* Sie sind die große Mehrheit und liefern Abgaben.",
];
const pharaoh: StudioLesson = {
	id: "g6-pharao",
	picture: regalia,
	explore: {
		kind: "finds",
		spots: [
			{ id: "sonne", x: 400, y: 46, r: 42, w: 120, label: "rote Scheibe mit Flügeln über dem Herrscher", ask: "Über ihm schwebt die Sonne:", answer: "Er gilt als *Sohn des Sonnengottes Re*." },
			{ id: "tuch", x: 400, y: 146, r: 44, label: "gestreiftes Tuch auf dem Kopf", ask: "Auf dem Kopf:", answer: "das *Königskopftuch*. An der Stirn wacht eine *Schlange*." },
			{ id: "bart", x: 400, y: 232, r: 40, label: "schmales gestreiftes Ding am Kinn", ask: "Am Kinn:", answer: "ein *künstlicher Bart*. Er ist angebunden und ein Zeichen der Macht." },
			{ id: "stab", x: 308, y: 256, r: 50, label: "gebogener Stab", ask: "Der gebogene Stab:", answer: "der *Krummstab*. Wie ein Hirte soll der Pharao sein Volk führen." },
			{ id: "geissel", x: 494, y: 262, r: 50, label: "Stab mit drei Schnüren", ask: "Der Stab mit Schnüren:", answer: "die *Geißel*. Auch sie zeigt seine *Macht*." },
		],
	},
	finalLook: "0 sonne tuch bart stab geissel",
	hook: "Jedes Zeichen an diesem Herrscher bedeutet etwas. Entdecke alle *fünf*!",
	found: "Der *Pharao* war König. Und er galt als *göttlich*.",
	pieces: [
		{
			title: "Sohn des Re, Hüter der Maat",
			text: "Seine Aufgabe war die *Maat*, die göttliche Ordnung aus Wahrheit und Gerechtigkeit. Er opferte den Göttern, führte das Heer, sprach Recht und baute Tempel.",
			picture: maat,
		},
		{
			title: "Einer herrscht: Monarchie",
			text: "Der Pharao regierte *allein* und *auf Lebenszeit*. Meist folgte sein *Sohn*. So eine Herrschaft heißt *Monarchie*, eine Herrscherfamilie *Dynastie*.",
			look: "0 tuch bart",
		},
		{
			title: "Wer hilft beim Herrschen?",
			text: "Der *Wesir* leitete die Verwaltung. Beamte und *Schreiber* zählten Abgaben. Ganz unten trugen die *Bauern* das meiste. Es gab auch Sklaven, oft Kriegsgefangene.",
			picture: society,
			look: "alle unfrei",
		},
	],
	rounds: [
		tune(
			"Die Pyramide der Gesellschaft",
			"Schieb durch die Stufen und such die richtige.",
			[LAYERS],
			[3],
			([p]) => SOCIETY[p],
			[
				["Wer *zählt* die Getreidesäcke und schreibt alles auf?", ([p]) => p === 2, "Zählen und Schreiben war ein eigener Beruf."],
				["Auf welcher Stufe stehen die *meisten* Menschen?", ([p]) => p === 4, "Achte auf die Punkte unter „Menschen“."],
				["Wer leitet für den Pharao die *Verwaltung*?", ([p]) => p === 1, "Der Wesir steht gleich unter dem Pharao."],
			],
			"Oben viel Macht, unten viele Menschen!",
			{ picture: society, look: ([p]) => `p${p}` },
		),
		place(
			"boxes",
			"Jeder König oder nur der Pharao?",
			"Was gilt für *jede* Monarchie? Was ist besonders? Was ist ein Urteil von heute?",
			[["m", "jede Monarchie", "law"], ["p", "nur beim Pharao", "sun"], ["u", "Urteil von heute", "people"]],
			[
				["Ein Einzelner herrscht auf Lebenszeit.", "m", "Das gilt auch für Könige in Europa."],
				["Meist erbt ein Kind die Herrschaft.", "m", "Erbfolge ist typisch für Monarchien."],
				["Er gilt als Sohn des Sonnengottes Re.", "p", "Re ist ein ägyptischer Gott."],
				["Er bewahrt die Maat.", "p", "Maat ist die göttliche Ordnung in Ägypten."],
				["Es ist unfair, dass ihn niemand abwählen kann.", "u", "Hier bewertet jemand mit heutigen Maßstäben."],
			],
			"Erst beschreiben, dann urteilen!",
		),
		talk(
			"Beim Bauern am Nil",
			"Das Gespräch ist erfunden. Versuch, *seine Sicht* zu verstehen.",
			"peasant",
			"frida",
			[
				["Warum schaust du so? Der Pharao sorgt für die Ordnung!", [["Glaubst du, ohne ihn käme die Flut nicht?", "", true], ["Du bist ja dumm.", "Er denkt wie die Menschen seiner Zeit. Frag lieber nach."], ["Wähl doch einen anderen!", "Wahlen kannte in Ägypten niemand."]]],
				["Genau. Er spricht für uns mit den Göttern.", [["Dann hängt für dich alles von ihm ab.", "", true], ["Dann ist er dein Angestellter.", "Der Pharao steht weit über dem Bauern."], ["Dann bist du auch ein Gott.", "Nur der Pharao galt als göttlich."]]],
				["Und wie ist das bei euch?", [["Wir wählen, und Kritik ist erlaubt.", "", true], ["Bei uns herrscht der Lehrer.", "In Deutschland geht alle Staatsgewalt vom Volk aus."], ["Ganz genauso.", "Bei uns darf man Regierungen abwählen."]]],
			],
			"Abwählen? So etwas habe ich noch nie gehört!",
			"Du kennst jetzt beide Sichten: seine und deine.",
		),
	],
	tip: "Wie viele herrschen, und wie lange?",
	practice: [
		type("t1", "Wie heißt die *göttliche Ordnung*, die der Pharao bewahren sollte?", ["Maat", "die Maat"], "Maat bedeutet Wahrheit, Gerechtigkeit und Ordnung zugleich.", "Das Wort hat vier Buchstaben und beginnt mit M."),
		tap("t2", "Was gehört zu einer *Monarchie* wie in Ägypten?", ["Ein Einzelner herrscht.", "Alle wählen neu.", "Er herrscht auf Lebenszeit.", "Die Herrschaft wird vererbt."], [0, 2, 3], "Alleinherrschaft, Lebenszeit und Vererbung gehören zusammen.", "Wahlen gab es in Ägypten nicht."),
		order("o1", "Ordne von *oben nach unten*.", ["Pharao", "Wesir", "Schreiber", "Bauern"], "Je weiter unten, desto weniger Macht und desto mehr Menschen.", "Wer stand ganz allein an der Spitze?"),
	],
	bonus: [
		choice("b1", "Großbritannien hat heute einen König.\nDie Gesetze beschließt dort aber das gewählte Parlament.\nWas unterscheidet diesen König vom Pharao?", "Er kann nicht allein bestimmen.", [["Er wird vom Volk gewählt.", "Gewählt wird das Parlament. König wird man durch Vererbung."], ["Er regiert nur ein Jahr lang.", "Auch er bleibt meist sein Leben lang König."], ["Nichts, beides ist genau dasselbe.", "Wer beschließt dort die Gesetze?"]], "Beides ist eine Monarchie: Der Titel wird vererbt. Die Macht liegt in Großbritannien aber beim Parlament und bei der Regierung.", "Wer macht dort die Gesetze?"),
		tap("b2", "Welche Sätze *beschreiben nicht*, sondern *urteilen*?", ["Der Pharao herrschte auf Lebenszeit.", "Das war ungerecht.", "Schreiber notierten die Abgaben.", "Die Bauern hätten sich wehren sollen."], [1, 3], "„Ungerecht“ und „hätten sollen“ zeigen eine Meinung. Die anderen beiden Sätze kannst du mit Quellen prüfen.", "Welche Sätze könnte jemand anders sehen als du?"),
	],
	jobs: ["Nenne drei Merkmale einer Monarchie am Beispiel Pharao.", "Beurteile seine Herrschaft: heute und mit Sicht von damals."],
	starts: ["Ein Einzelner …", "Er regiert …", "Beim Pharao kommt hinzu …"],
	topic: "König, Gott und Hüter der Maat",
	note: "Fünf Zeichen der Macht an einem Pharao.",
};

const pyramids: StudioLesson = {
	id: "g6-pyramiden",
	picture: building,
	explore: {
		kind: "beats",
		calls: ["Arbeiter rufen", "Weiterbauen!", "Spitze aufsetzen"],
		captions: [
			"Pharao *Cheops* will ein Grab für die Ewigkeit. Zuerst wird genau gemessen und *geplant*.",
			"Tausende kommen: *Handwerker* und viele *Bauern*, deren Felder gerade überflutet sind. Bäckereien versorgen sie.",
			"Block für Block auf Schlitten und Rampen: am Ende über *zwei Millionen* Steine!",
			"Fertig: ursprünglich rund *146 Meter* hoch. Über 3800 Jahre lang war kein Bauwerk der Welt höher!",
		],
	},
	finalLook: "3",
	hook: "Du bist *Baumeister*! Bau die größte Pyramide in Gizeh, Schritt für Schritt.",
	found: "So ein Bau gelingt nur mit *Plan*, vielen *Menschen* und genug *Brot*.",
	pieces: [
		{
			title: "Wer hat sie gebaut?",
			text: "Kein Sklavenheer! Bei Gizeh fand man eine *Arbeitersiedlung* mit Bäckereien. Die Arbeiter bekamen Brot, Bier und Fleisch, manche sogar eigene *Gräber*.",
			look: "1",
		},
		{
			title: "Leben nach dem Tod",
			text: "Die Ägypter glaubten an ein *Jenseits*. Deshalb wurde der Körper getrocknet, gesalbt und in Leinen gewickelt: eine *Mumie*. Ins Grab kamen Speisen, Möbel und Schmuck.",
			picture: tomb,
			look: "0 sarg",
		},
		{
			title: "Ein Bauwerk befragen",
			text: "Prüfe *Größe, Zweck* und *Aufwand*. Aus jeder Antwort ziehst du einen Schluss.",
			look: "3",
			chips: [[c("sun", "146 m hoch", "Größe"), c("plain", "→"), c("law", "große Macht")], [c("people", "Grab", "Zweck"), c("plain", "→"), c("fire", "Glaube ans Jenseits")], [c("earth", "Tausende Helfer", "Aufwand"), c("plain", "→"), c("water", "starke Verwaltung")]],
		},
	],
	rounds: [
		spot(
			"Blick ins Königsgrab",
			"Wozu lag das im Grab? Tipp es an.",
			"0",
			[["sarg", 330, 276, "goldene Kiste mit Gesicht", 60, 116], ["krug", 508, 300, "zwei Krüge", 52, 52], ["stuhl", 598, 288, "Möbelstück mit Lehne", 46, 40], ["zeichen", 420, 200, "Reihe kleiner Zeichen", 28, 196], ["gang", 150, 318, "dunkler schräger Weg", 46, 60]],
			[
				["Hier lag der *erhaltene Körper*, damit die Seele zurückfand.", "sarg", "Wo liegt eine Mumie?"],
				["Auch im Jenseits sollte niemand *Hunger* haben.", "krug", "Worin bewahrt man Essen und Trinken auf?"],
				["Durch diesen Weg kam der Sarg *hinein*.", "gang", "Such den Weg von außen nach innen."],
				["Hier stehen *Bilder und Schrift* für die Ewigkeit.", "zeichen", "Schau auf die Wand über dem Sarg."],
			],
			"Jeder Fund verrät ein Stück Glauben!",
			tomb,
		),
		place(
			"boxes",
			"Was verrät der Bau?",
			"Zieh aus jeder Beobachtung einen Schluss.",
			[["h", "Herrschaft", "law"], ["r", "Glaube", "people"], ["w", "Wissen", "water"]],
			[
				["Nur ein König bekam so ein riesiges Grab.", "h", "Die Größe zeigt seine besondere Stellung."],
				["Tausende wurden eingeteilt und versorgt.", "h", "Das zeigt eine starke Verwaltung im Dienst des Pharaos."],
				["Der tote König wurde mumifiziert.", "r", "Der Körper sollte für das Jenseits erhalten bleiben."],
				["Speisen und Möbel lagen im Grab.", "r", "Sie waren für ein Leben nach dem Tod gedacht."],
				["Die Seiten zeigen genau nach Norden, Osten, Süden und Westen.", "w", "Dafür musste man Sterne beobachten und messen."],
			],
			"So liest man ein Bauwerk wie ein Buch!",
		),
		mark(
			"text",
			"Prüfe den Film",
			"Ein Film erzählt vom Bau der Pyramide. Welche drei Sätze widersprechen den *Funden*?",
			[
				["Cheops lässt sich ein Grab bauen.", "Das stimmt: Pyramiden waren Königsgräber."],
				["Sklaven in Ketten schleppen die Steine.", "Falsch: Handwerker und Bauern bauten sie.", true],
				["Sie bekommen nichts zu essen.", "Falsch: Man fand Bäckereien und viele Tierknochen.", true],
				["Schlitten gleiten über Rampen.", "Das passt: Reste von Rampen sind bekannt."],
				["Wer stirbt, wird in den Nil geworfen.", "Falsch: Bei Gizeh gibt es Gräber der Arbeiter.", true],
				["Am Ende steht die Pyramide 146 Meter hoch.", "Das stimmt: So hoch war sie ursprünglich."],
			],
			"Funde schlagen Filmszenen!",
		),
	],
	tip: "Wozu diente die Pyramide?",
	practice: [
		type("t1", "Für welchen *Pharao* wurde die größte Pyramide in Gizeh gebaut?", ["Cheops", "für Cheops", "Pharao Cheops", "Chufu"], "Cheops heißt auf Ägyptisch Chufu.", "Der Name beginnt mit Ch."),
		choice("c1", "Was belegt, dass die Arbeiter *versorgt* wurden?", "ausgegrabene Bäckereien bei Gizeh", [["die gewaltige Höhe der Pyramide", "Die Höhe zeigt die Macht des Königs, nicht das Essen der Arbeiter."], ["der Sarg des Cheops", "Der Sarg erzählt vom König."]], "Neben den Pyramiden lagen Unterkünfte, Bäckereien und Gräber.", "Was braucht man, um Tausende satt zu machen?"),
		order("o1", "Wie wurde aus einem toten König eine *Mumie im Grab*?", ["Körper trocknen", "salben", "in Leinen wickeln", "mit Beigaben ins Grab legen"], "So sollte der Körper für die Seele erhalten bleiben.", "Womit verhindert man zuerst, dass etwas verfault?"),
	],
	bonus: [
		type("b1", "Rechne grob: 2 000 000 Steinblöcke in 20 Jahren.\nGearbeitet wird an 250 Tagen im Jahr.\nWie viele Blöcke müssen an *einem Tag* fertig werden?", ["400", "400 Blöcke", "400 Steine"], "20 · 250 = 5000 Arbeitstage. 2 000 000 : 5000 = 400. Bei zehn Stunden Arbeit sind das 40 Blöcke in jeder Stunde!", "Wie viele Arbeitstage sind es insgesamt?"),
		choice("b2", "In einem Arbeitergrab bei Gizeh liegt ein Skelett.\nDer Arm war gebrochen und ist gerade wieder zusammengewachsen.\nWas kannst du daraus schließen?", "Die Arbeit war gefährlich, und Verletzte wurden behandelt.", [["Die Arbeit war leicht und ungefährlich.", "Woher kommt dann der gebrochene Arm?"], ["Der Mann war in Wirklichkeit ein König.", "Könige lagen nicht in Arbeitergräbern."], ["Die Arbeit war gefährlich, aber um Verletzte kümmerte sich niemand.", "Ein Bruch wächst nur gerade zusammen, wenn man ihn ruhig hält."]], "Ein Knochen erzählt gleich zweierlei: vom Unfall und von der Pflege danach. Die Vorstellung vom Sklavenheer passt schlecht dazu.", "Der Bruch ist verheilt, und zwar gerade. Was heißt das?"),
	],
	jobs: ["Untersuche die Cheops-Pyramide: Größe, Zweck, Aufwand.", "„Sklaven bauten die Pyramiden.“ Nimm Stellung!"],
	starts: ["Die Größe zeigt …", "Der Zweck war …", "Für den Bau brauchte man …"],
	topic: "Ein Grab für die Ewigkeit",
	note: "Die Cheops-Pyramide war 146 Meter hoch.",
};

const highCulture: StudioLesson = {
	id: "g6-hochkultur",
	picture: statehood,
	explore: {
		kind: "choose",
		options: [
			{ text: "Staat", say: "Ohne Pharao und Beamte *plant* niemand Dämme, Vorräte und Schutz für das ganze Land.", at: [90, 280, 60] },
			{ text: "Schrift", say: "Ohne *Hieroglyphen* gibt es keine Listen, keine Befehle, keine Verträge.", at: [236, 280, 60] },
			{ text: "Berufe", say: "Ohne *Arbeitsteilung* müssen alle aufs Feld. Niemand töpfert oder meißelt.", at: [416, 290, 60] },
			{ text: "Großbauten", say: "Ohne Tempel und *Städte* fehlen die Orte, an denen alles zusammenkommt.", at: [650, 140, 70] },
			{ text: "Religion", say: "Ohne Tempel und *Priester* fehlt der gemeinsame Glaube, der die Ordnung stützt.", at: [560, 290, 56] },
			{ text: "Wissen", say: "Ohne *Kalender* und Rechnen weiß niemand, wann die Flut kommt.", at: [300, 82, 60, 120] },
		],
	},
	finalLook: "0",
	hook: "Was hält so ein großes Land zusammen? Nimm jeweils *ein Teil* weg und schau, was fehlt!",
	found: "Alle sechs zusammen machen eine *Hochkultur* aus. Ägypten hatte sie ab etwa *3000 v. Chr.*",
	pieces: [
		{
			title: "Heilige Zeichen",
			text: "Die *Hieroglyphen* sind Bild- und Lautzeichen. Geschrieben wurde auch auf *Papyrus*, aus dem Mark einer Sumpfpflanze. In *Mesopotamien* drückte man *Keilschrift* in Ton.",
			picture: writing,
		},
		{
			title: "Wissen, das man brauchte",
			text: "Nach der Flut waren die Grenzen der Felder weg. Also lernte man *messen*. Der Kalender hatte *365 Tage*: Der Stern Sirius kündigte die Flut an.",
			picture: fields,
			look: "1",
		},
		{
			title: "Nicht klüger, nur anders",
			text: "Zur gleichen Zeit lebten Menschen in Mitteleuropa in *Dörfern ohne Schrift*, wie *Ötzi*. Hochkultur sagt, wie ein Land *organisiert* ist, nicht wie klug jemand ist.",
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Prüfe Mesopotamien",
			"Zwischen *Euphrat und Tigris* lag die Stadt Uruk. Welches Merkmal erkennst du?",
			[["h", "Staat", "law"], ["s", "Schrift und Wissen", "water"], ["r", "Religion", "people"], ["a", "Arbeitsteilung", "earth"]],
			[
				["Ein König lässt Abgaben eintreiben.", "h", "Herrscher und Abgaben gehören zum Staat."],
				["Schreiber drücken Zeichen in Tontafeln.", "s", "Das ist die Keilschrift."],
				["Gelehrte beobachten Mond und Sterne.", "s", "Sternkunde gehört zum Wissen."],
				["Auf dem Stufenturm steht ein Tempel.", "r", "Tempel sind für die Götter da."],
				["Töpfer, Weber und Händler haben eigene Berufe.", "a", "Nicht alle müssen aufs Feld."],
			],
			"Auch Mesopotamien war eine Hochkultur!",
		),
		place(
			"boxes",
			"Ägypten und das Dorf von Ötzi",
			"Um 3000 v. Chr.: Was gab es *nur in Ägypten*, was *auch in Mitteleuropa*?",
			[["n", "nur in Ägypten", "sun"], ["b", "in beiden", "land"]],
			[
				["Schrift", "n", "In Mitteleuropa schrieb noch niemand."],
				["Beamte, die Abgaben zählen", "n", "Dafür braucht man einen Staat."],
				["Felder mit Getreide", "b", "Bauern gab es hier schon seit Jahrtausenden."],
				["feste Häuser", "b", "Auch die Bauern bei uns wohnten sesshaft."],
				["Werkzeug aus Kupfer", "b", "Denk an Ötzis Beil!"],
			],
			"Anders organisiert, nicht klüger!",
		),
		talk(
			"Waren die Ägypter klüger?",
			"Dein Mitschüler hat eine steile These.",
			"pupil",
			"levent",
			[
				["Die Ägypter waren viel klüger als die Leute bei uns!", [["Nein, sie lebten in einem großen Staat. Das ist etwas anderes.", "", true], ["Klar, sie hatten ja Pyramiden.", "Ein großer Bau zeigt gute Organisation, nicht klügere Köpfe."], ["Ja, bei uns lebte niemand.", "Hier lebten Bauern in Dörfern."]]],
				["Aber bei uns konnte ja keiner schreiben.", [["Ohne Staat und Abgaben brauchte man kaum Listen.", "", true], ["Weil sie zu faul waren.", "Schrift entsteht, wo man viel verwalten muss."], ["Sie haben die Schrift verboten.", "Dafür gibt es keinen Beleg."]]],
				["Und was konnten die Leute hier überhaupt?", [["Ötzi hatte ein Kupferbeil. Das konnte nicht jeder machen.", "", true], ["Gar nichts.", "Schau dir Ötzis Ausrüstung an!"], ["Sie bauten schon Autos.", "Das wäre ein Anachronismus."]]],
			],
			"Okay, dann nehme ich das „klüger“ zurück.",
			"Hochkultur heißt: anders organisiert.",
		),
	],
	tip: "Welches Merkmal fehlte in einem Dorf der Steinzeit?",
	practice: [
		type("t1", "Wie heißt die ägyptische *Schrift* aus Bild- und Lautzeichen?", ["Hieroglyphen", "die Hieroglyphen", "Hieroglyphe", "Hieroglyphenschrift"], "Das Wort kommt aus dem Griechischen und bedeutet heilige Zeichen.", "Das Wort beginnt mit Hiero…"),
		tap("t2", "Woran erkennst du eine *Hochkultur*?", ["Schrift", "Rentierjagd", "Staat mit Beamten", "große Tempel", "Zelte aus Fell"], [0, 2, 3], "Jagen und Umherziehen gehören zu einer anderen Lebensweise.", "Drei Merkmale gehören zu Ägypten."),
		choice("c1", "Warum *vermaßen* die Ägypter ihre Felder immer wieder neu?", "Weil die Flut die Grenzen verwischte.", [["Weil die Felder von allein immer größer wurden.", "Felder wachsen nicht von allein."], ["Weil der Pharao Seile sammelte.", "Die Seile waren ein Werkzeug, kein Schatz."]], "Der Schlamm deckte alles zu. Mit Seilen legte man die Grenzen neu fest.", "Was passiert mit einem Feld unter Wasser?"),
	],
	bonus: [
		type("b1", "So schrieb man in Ägypten Zahlen:\nStrich = 1, Bogen = 10, Spirale = 100.\nAuf einem Krug stehen 2 Spiralen, 3 Bögen und 4 Striche.\nWelche Zahl ist das?", ["234"], "2 · 100 + 3 · 10 + 4 · 1 = 234.", "Zähle zuerst die Hunderter."),
		choice("b2", "Das Reich der Inka in Südamerika hatte Herrscher, Beamte, Straßen und Tempel.\nStatt einer Schrift benutzte es Schnüre mit Knoten.\nWas zeigt das Beispiel?", "Eine Hochkultur muss nicht jedes Merkmal genau gleich erfüllen.", [["Ein Volk ohne Schrift kann keinen Herrscher und keine Beamten haben.", "Die Inka hatten Herrscher und Beamte."], ["Die Inka waren Jäger und Sammler.", "Jäger und Sammler bauen keine Straßen und Tempel."], ["Knotenschnüre sind eine ägyptische Erfindung.", "Davon steht nichts da. Südamerika liegt weit weg."]], "Mit Knoten hielten die Inka Zahlen fest. Die Liste der Merkmale ist ein Werkzeug zum Vergleichen, keine strenge Prüfung.", "Welche Merkmale erfüllen die Inka, welches nicht?"),
	],
	jobs: ["Begründe: Ägypten war um 3000 v. Chr. eine Hochkultur.", "„Die Ägypter waren klüger.“ Was antwortest du?"],
	starts: ["Ägypten hatte einen Staat mit …", "Die Schrift hieß …", "Außerdem gab es …"],
	topic: "Staat, Schrift und mehr",
	note: "Sechs Merkmale machen eine Hochkultur aus.",
};

export const EGYPT: readonly StudioLesson[] = [nile, pharaoh, pyramids, highCulture];
