// Lernbereich 3: vertebrates, how they are built, grow up and behave.
import {
	bladder, bodies, bodyHeat, brooding, crossing, curves, dryTest, egg, feathers, fiveClasses, gills, legless, limbs, lizardDay, metamorphosis, seaAnimals, signals, TEMPS, winter,
} from "../scenes/vertebrates";
import type { StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, talk, tap, tune, type } from "./make";

const classes: StudioLesson = {
	id: "b6-wirbeltierklassen",
	picture: fiveClasses,
	explore: {
		kind: "finds",
		spots: [
			{ id: "fisch", x: 166, y: 350, r: 44, w: 100, label: "geflecktes Tier im Wasser", ask: "Im Wasser:", answer: "ein *Fisch*. Er hat Schuppen und atmet mit Kiemen." },
			{ id: "lurch", x: 410, y: 312, r: 44, w: 62, label: "braunes Tier am Ufer", ask: "Am Ufer:", answer: "eine *Amphibie*. Ihre Haut ist dünn und feucht." },
			{ id: "reptil", x: 610, y: 330, r: 34, w: 104, label: "langes grünes Tier auf dem Stein", ask: "Auf dem Stein:", answer: "ein *Reptil*. Seine Haut ist trocken und voller Hornschuppen." },
			{ id: "vogel", x: 130, y: 112, r: 52, w: 84, label: "schwarzes Tier auf dem Ast links", ask: "Auf dem linken Ast:", answer: "ein *Vogel*. Nur Vögel haben *Federn*." },
			{ id: "saeuger", x: 566, y: 196, r: 56, label: "rotbraunes Tier auf dem Ast rechts", ask: "Auf dem rechten Ast:", answer: "ein *Säugetier*. Es hat Haare und säugt seine Jungen." },
		],
	},
	finalLook: "0 fisch lurch reptil vogel saeuger",
	hook: "Fünf Tiere, die sich kaum ähneln. Tipp sie an und sieh *in sie hinein*!",
	found: "Alle fünf haben eine *Wirbelsäule*. Darum heißen sie *Wirbeltiere*.",
	pieces: [
		{
			title: "Was alle verbindet",
			text: "Jedes Wirbeltier hat ein *Skelett* im Körper. Seine Mitte ist die *Wirbelsäule* aus vielen kleinen Wirbeln.",
			look: "0 fisch lurch reptil vogel saeuger",
		},
		{
			title: "Fünf Klassen",
			text: "Schau zuerst auf die *Haut*. Dann auf *Atmung* und *Junge*.",
			chips: [
				[c("water", "Fische", "Schuppen, Kiemen"), c("plant", "Amphibien", "feuchte, dünne Haut")],
				[c("tool", "Reptilien", "trockene Hornschuppen"), c("plain", "Vögel", "Federn")],
				[c("animal", "Säugetiere", "Haare und Milch")],
			],
		},
		{
			title: "Wohnort zählt nicht",
			text: "Ein *Delfin* lebt im Meer und ist kein Fisch. Ein *Pinguin* schwimmt und ist ein Vogel. Prüfe immer *mehrere* Merkmale.",
			picture: seaAnimals,
			look: "0",
		},
	],
	rounds: [
		place(
			"rows",
			"Welche Haut gehört wozu?",
			"Ordne jeder Klasse ihre Körperbedeckung zu.",
			[["f", "Fische", "water"], ["a", "Amphibien", "plant"], ["r", "Reptilien", "tool"], ["v", "Vögel", "plain"], ["s", "Säugetiere", "animal"]],
			[
				["Schuppen unter einer Schleimschicht", "f", "Schleim und Schuppen passen zum Leben im Wasser."],
				["dünne, feuchte Haut mit Drüsen", "a", "Diese Haut trocknet leicht aus."],
				["trockene Schuppen aus Horn", "r", "Diese Haut schützt an Land vor dem Austrocknen."],
				["Federn", "v", "Die gibt es nur bei einer einzigen Klasse."],
				["Haare oder Fell", "s", "Denk an das Eichhörnchen."],
			],
			"Fünf Klassen, fünf Arten von Haut.",
		),
		spot(
			"Vier im Meer",
			"Alle vier leben am Meer, aber jedes Tier gehört zu einer *anderen* Klasse. Wer spricht?",
			"0",
			[["delfin", 206, 128, "großes graues Tier, das springt", 52, 130], ["pinguin", 620, 116, "schwarz-weißes Tier auf der Scholle", 62], ["hering", 214, 320, "silbernes Tier unten links", 40, 112], ["schildkroete", 580, 326, "Tier mit Panzer unten rechts", 50, 120]],
			[
				["„Ich atme mit *Lungen* und trinke als Baby *Milch*.“", "delfin", "Milch gibt es nur bei Säugetieren."],
				["„Ich habe *Federn*, aber fliegen kann ich nicht.“", "pinguin", "Wer trägt hier ein dichtes Federkleid?"],
				["„Ich atme mit *Kiemen*.“", "hering", "Wer muss nie zum Luftholen auftauchen?"],
				["„Ich habe *Hornschuppen* und lege Eier in den Sand.“", "schildkroete", "Such ein Reptil. Es trägt einen Panzer."],
			],
			"Säugetier, Vogel, Fisch und Reptil: alle vier erkannt!",
			seaAnimals,
		),
		place(
			"boxes",
			"Hilft das beim Einordnen?",
			"Welche Angabe verrät die Klasse? Welche passt zu vielen Klassen?",
			[["j", "verrät die Klasse", "plant"], ["n", "sagt zu wenig", "plain"]],
			[
				["Es hat Federn.", "j", "Federn haben nur Vögel."],
				["Es lebt im Wasser.", "n", "Dort leben Fische, Wale, Enten und Schildkröten."],
				["Es säugt seine Jungen.", "j", "Das tun nur Säugetiere."],
				["Es kann fliegen.", "n", "Das können auch Fledermäuse."],
				["Es legt Eier.", "n", "Das tun Vögel, Fische, Frösche und viele Reptilien."],
			],
			"Gute Merkmale gelten für *eine* Klasse.",
		),
	],
	tip: "Wie bekommen Delfinbabys ihre Nahrung?",
	slips: [
		"Dann wären auch Forelle und Frosch Säugetiere.",
		"Die Form passt zum Schwimmen. Über die Klasse sagt sie wenig.",
	],
	practice: [
		type("t1", "Forelle, Frosch, Amsel und Mensch haben etwas gemeinsam im Rücken.\nWie heißt es?", ["Wirbelsäule", "die Wirbelsäule", "eine Wirbelsäule"], "Die Wirbelsäule gab den Wirbeltieren ihren Namen.", "Sie besteht aus vielen kleinen *Wirbeln*."),
		choice("c1", "Ein Strauß kann nicht fliegen.\nWarum ist er trotzdem ein Vogel?", "wegen seiner Federn", [["wegen seiner langen Beine", "Lange Beine hat auch ein Pferd."], ["weil er Eier legt", "Das tun auch Frösche und Eidechsen."], ["weil er schnell läuft", "Tempo ist kein Merkmal einer Klasse."]], "Federn haben nur Vögel, ob sie fliegen oder nicht.", "Welches Merkmal gibt es nur bei einer Klasse?"),
		tap("t2", "Welche Tiere sind *Säugetiere*?", ["Fledermaus", "Wal", "Pinguin", "Igel"], [0, 1, 3], "Alle drei säugen ihre Jungen. Der Pinguin hat Federn und ist ein Vogel.", "Wer säugt seine Jungen?"),
	],
	bonus: [
		choice("b1", "Eine App hat die Regel: „Jedes Wirbeltier, das fliegt, ist ein Vogel.“\nWelches Tier zeigt, dass die Regel *falsch* ist?", "die Fledermaus", [["der Pinguin", "Er fliegt nicht. Die Regel sagt über ihn gar nichts."], ["die Amsel", "Sie fliegt und ist ein Vogel. Das passt zur Regel."], ["der Strauß", "Er fliegt nicht. Such ein Tier, das fliegt."]], "Ein Gegenbeispiel muss fliegen *und* darf kein Vogel sein. Fledermäuse sind Säugetiere.", "Das Gegenbeispiel muss fliegen, aber kein Vogel sein."),
		type("b2", "Ein Seepferdchen schwimmt aufrecht. Es hat eine Wirbelsäule, kleine Flossen und Kiemen. Das Männchen trägt die Eier in einer Tasche.\nZu welcher Klasse gehört es?", ["Fische", "Fisch", "die Fische", "den Fischen", "zu den Fischen", "Knochenfische"], "Fische atmen ihr ganzes Leben mit Kiemen und haben Flossen. Die Bruttasche und die Haltung ändern daran nichts.", "Achte auf die Atmung. Form und Tasche lenken nur ab."),
	],
	jobs: [
		"Delfin und Pinguin leben am Meer. Warum gehören sie nicht zusammen?",
		"„Alles, was fliegt, ist ein Vogel.“ Finde eine bessere Frage.",
	],
	starts: ["Der Delfin hat …", "Der Pinguin hat …", "Der Lebensraum …"],
	topic: "Fünf Klassen der Wirbeltiere",
	note: "Fünf Klassen, eine Wirbelsäule.",
};

const fish: StudioLesson = {
	id: "b6-fische",
	picture: gills,
	explore: {
		kind: "beats",
		calls: ["Maul auf", "Maul zu", "Ins Blut schauen"],
		captions: [
			"Eine *Bachforelle*. Ihr Kiemendeckel ist hier durchsichtig. Darunter liegen die roten *Kiemen*.",
			"Sie öffnet das Maul. Frisches Wasser strömt hinein, darin ist *Sauerstoff* gelöst.",
			"Sie schließt das Maul. Das Wasser strömt an den *Kiemen* vorbei und seitlich hinaus.",
			"Der Sauerstoff geht durch die dünne Kiemenhaut *ins Blut*.",
		],
	},
	finalLook: "2",
	hook: "Wie holt ein Fisch *Luft*, wo doch keine Luft da ist?",
	found: "Kiemen fischen *gelösten Sauerstoff* aus dem Wasser.",
	pieces: [
		{
			title: "Feine rote Blättchen",
			text: "*Kiemen* bestehen aus vielen dünnen Blättchen voller Blut. So ist viel Fläche da, um *gelösten Sauerstoff* aufzunehmen.",
			look: "2",
		},
		{
			title: "Gebaut für die Strömung",
			text: "Die Forelle ist vorn und hinten schmal: *stromlinienförmig*. Schleim macht sie glatt. Das Wasser bremst sie wenig.",
			chips: [
				[c("animal", "Schwanzflosse"), c("plain", "→"), c("water", "Antrieb")],
				[c("animal", "Brustflossen"), c("plain", "→"), c("water", "Lenken")],
			],
			look: "0",
		},
		{
			title: "Schweben ohne Mühe",
			text: "Viele Fische haben eine *Schwimmblase* mit Gas. Damit bleiben sie auf einer Höhe. Haie haben keine.",
			picture: bladder,
			look: "g1",
		},
	],
	rounds: [
		place(
			"steps",
			"Ein Atemzug der Forelle",
			"Bring die Schritte in die richtige Reihenfolge.",
			[["s1", "Schritt 1", "water"], ["s2", "Schritt 2", "body"], ["s3", "Schritt 3", "body"], ["s4", "Schritt 4", "animal"]],
			[
				["Wasser strömt durch das offene Maul.", "s1", "So beginnt jeder Atemzug."],
				["Das Wasser fließt an den Kiemen vorbei.", "s2", "Erst muss Wasser im Maul sein."],
				["Sauerstoff geht ins Blut über.", "s3", "Das passiert an den Kiemen."],
				["Das Blut bringt ihn zu den Muskeln.", "s4", "Dafür muss er schon im Blut sein."],
			],
			"Vom Bach bis in die Muskeln!",
		),
		place(
			"rows",
			"Welcher Teil hilft wobei?",
			"Ordne jedem Körperteil seine Aufgabe zu.",
			[["k", "Kiemen", "body"], ["s", "Schwanzflosse", "animal"], ["b", "Schwimmblase", "water"], ["f", "schmaler Körper", "tool"]],
			[
				["Sauerstoff aufnehmen", "k", "Hier fließt das Wasser vorbei."],
				["den Fisch vorwärtstreiben", "s", "Sie schlägt kräftig hin und her."],
				["auf einer Höhe schweben", "b", "Darin ist Gas."],
				["das Wasser wenig bremsen lassen", "f", "Denk an die Form der Forelle."],
			],
			"Jeder Teil hat seine Aufgabe.",
		),
		tune(
			"Die Schwimmblase",
			"Stell ein, wie viel Gas in der Schwimmblase ist. Ein *Modell*: Echte Fische schwimmen dabei auch mit den Flossen.",
			[{ id: "g", label: "Gas in der Blase", stops: ["wenig", "mittel", "viel"] }],
			[0],
			([g]) => ["Wenig Gas: Die Forelle *sinkt* zum Grund.", "Mittlere Menge: Sie *schwebt*.", "Viel Gas: Sie *steigt* nach oben."][g],
			[
				["Lass die Forelle in der Mitte *schweben*.", ([g]) => g === 1, "Weder viel noch wenig Gas."],
				["Oben tanzen Mücken. Lass sie *steigen*.", ([g]) => g === 2, "Mit mehr Gas wird sie im Wasser leichter."],
				["Ein Reiher kommt! Lass sie zum Grund *sinken*.", ([g]) => g === 0, "Mit weniger Gas geht es abwärts."],
			],
			"Mehr Gas: hinauf. Weniger Gas: hinunter.",
			{ picture: bladder },
		),
	],
	tip: "Welches Gas brauchst auch *du* zum Atmen?",
	slips: [
		"Wasserstoff steckt fest im Wasser. Kein Tier kann ihn atmen.",
		"Sand liefert keine Energie und kein Atemgas.",
	],
	practice: [
		type("t1", "Ein Fisch hat keine Lunge.\nWomit atmet er?", ["Kiemen", "mit Kiemen", "die Kiemen", "mit den Kiemen"], "In den feinen Blättchen der Kiemen geht Sauerstoff ins Blut.", "Sie liegen unter einem Deckel hinter dem Kopf."),
		choice("c1", "Emil baut eine Forelle aus Papier.\nWas kann er damit gut zeigen?", "ihre Körperform", [["wie sie atmet", "Papier nimmt keinen Sauerstoff auf."], ["wie ihre Muskeln arbeiten", "Papier hat keine Muskeln."], ["wovon sie lebt", "Am Modell siehst du kein Futter."]], "Ein Modell zeigt nur einen Teil des Originals. Hier ist es die Form.", "Was haben Papierfisch und Forelle gemeinsam?"),
		tap("t2", "Was hilft der Forelle, in der *Strömung* voranzukommen?", ["bunte Punkte", "schmaler Körper", "kräftige Schwanzflosse", "glatter Schleim"], [1, 2, 3], "Die Form und der Schleim lassen das Wasser vorbeigleiten, der Schwanz treibt an. Punkte tarnen nur.", "Drei Dinge helfen, eines hat mit Tarnung zu tun."),
	],
	bonus: [
		choice("b1", "Warmes Wasser enthält *weniger* Sauerstoff als kaltes. An einem heißen Tag schnappen Forellen an der Oberfläche.\nWas prüfst du zuerst?", "Temperatur und Sauerstoff im Bach", [["ob die Forellen Hunger haben", "Möglich. Aber der heiße Tag gibt dir einen anderen Hinweis."], ["ob Forellen Lungen haben", "Fische wie die Forelle atmen mit Kiemen."], ["wie viele Steine im Bach liegen", "Steine ändern den Sauerstoff kaum."]], "Das Schnappen ist ein Hinweis auf Sauerstoffmangel, aber noch kein Beweis. Darum misst du nach.", "Was hat der heiße Tag mit dem Wasser gemacht?"),
		order("b2", "Der Bach wird von der Quelle bis zum See immer wärmer. Kaltes Wasser enthält mehr Sauerstoff.\nOrdne vom *meisten* zum *wenigsten* Sauerstoff.", ["Quelle, 7 °C", "Oberlauf, 11 °C", "Unterlauf, 17 °C", "flacher See, 24 °C"], "Je wärmer das Wasser, desto weniger Sauerstoff kann es lösen. Darum leben Forellen gern in kühlen Bächen.", "Wo ist es am kältesten?"),
	],
	jobs: [
		"Erkläre zwei Körperteile, die der Forelle im Bach helfen.",
		"Fische schnappen an der Oberfläche. Was würdest du messen?",
	],
	starts: ["Die Kiemen …", "Der schmale Körper …", "Ein Papierfisch zeigt …"],
	topic: "Wie Fische atmen und schwimmen",
	note: "Wasser vorn hinein, an den Kiemen vorbei.",
};

const amphibians: StudioLesson = {
	id: "b6-amphibien",
	picture: metamorphosis,
	explore: {
		kind: "slide",
		from: "März",
		to: "Juli",
		label: "Monat im Weiher",
		stops: [
			"Im *März* legt das Grasfrosch-Weibchen *Laich*. Jeder dunkle Punkt ist ein Ei.",
			"Im *April* schwimmen *Kaulquappen*. Sie haben einen Ruderschwanz und atmen mit *Kiemen*.",
			"Im *Mai* wachsen die *Hinterbeine*.",
			"Im *Juni* sind auch die *Vorderbeine* da. Der Schwanz wird kürzer, und die *Lunge* arbeitet.",
			"Im *Juli* steigt ein winziger *Frosch* ans Ufer. Er ist kaum größer als dein Fingernagel.",
		],
		goal: 4,
	},
	finalLook: "2",
	hook: "Aus einem schwarzen Punkt wird ein Frosch! Schieb den Regler durch das *Jahr*.",
	found: "Diese Verwandlung heißt *Metamorphose*. Fast alles am Körper ändert sich.",
	pieces: [
		{
			title: "Eine große Verwandlung",
			text: "Bei der *Metamorphose* verschwindet der Schwanz, Beine wachsen, und statt Kiemen arbeiten *Lungen*.",
			chips: [
				[c("water", "Kiemen, Schwanz", "Kaulquappe")],
				[c("animal", "Lungen, vier Beine", "Frosch")],
			],
			leads: true,
			look: "3",
		},
		{
			title: "Haut, die mitatmet",
			text: "Die Haut der *Amphibien* ist dünn, feucht und voller Drüsen. Der Frosch nimmt auch *durch die Haut* Sauerstoff auf. Trocknet sie aus, stirbt er.",
			look: "4",
		},
		{
			title: "Zwei Lebensräume",
			text: "Den Sommer verbringt der Grasfrosch oft in *Wald und Wiese*. Zum Laichen wandert er zum *Wasser*. Straßen dazwischen sind gefährlich.",
			picture: crossing,
			look: "t1 z0",
		},
	],
	rounds: [
		place(
			"steps",
			"Vom Laich zum Frosch",
			"Bring die Verwandlung in die richtige Reihenfolge.",
			[["s1", "zuerst", "water"], ["s2", "dann", "water"], ["s3", "danach", "plant"], ["s4", "später", "plant"], ["s5", "zuletzt", "animal"]],
			[
				["Laichballen im Wasser", "s1", "Am Anfang stehen die Eier."],
				["Kaulquappe ohne Beine", "s2", "Sie schlüpft aus dem Ei."],
				["Kaulquappe mit Hinterbeinen", "s3", "Diese Beine kommen zuerst."],
				["vier Beine, kurzer Schwanz", "s4", "Die Vorderbeine wachsen später als die Hinterbeine."],
				["junger Frosch an Land", "s5", "Jetzt ist der Schwanz ganz weg."],
			],
			"Eine echte Verwandlung!",
		),
		place(
			"boxes",
			"Kaulquappe oder Frosch?",
			"Was passt zur jungen Kaulquappe, was zum erwachsenen Frosch?",
			[["k", "Kaulquappe", "water"], ["f", "erwachsener Frosch", "animal"]],
			[
				["atmet mit Kiemen", "k", "Das geht nur im Wasser."],
				["atmet mit Lungen und Haut", "f", "So kann er an Land leben."],
				["rudert mit dem Schwanz", "k", "Der Frosch hat keinen Schwanz mehr."],
				["springt mit langen Hinterbeinen", "f", "Am Anfang gibt es noch keine Beine."],
				["schabt Algen von Steinen", "k", "Der Frosch fängt lieber Insekten und Schnecken."],
			],
			"Dasselbe Tier, zwei ganz verschiedene Leben.",
		),
		tune(
			"Hilf den Fröschen",
			"Im März wandern Grasfrösche zum Weiher. Stell die Landschaft ein.",
			[
				{ id: "t", label: "Weiher", stops: ["ausgetrocknet", "mit Wasser"] },
				{ id: "z", label: "Straße", stops: ["ohne Schutz", "Zaun und Tunnel"] },
			],
			[0, 0],
			([t, z]) =>
				z === 0
					? t
						? "Wasser ist da. Aber viele Frösche werden auf der Straße *überfahren*."
						: "*Kein* sicherer Weg und *kein* Wasser."
					: t
						? "Die Frösche kommen *sicher* an und *laichen* im Weiher."
						: "Die Frösche kommen sicher an. Aber *ohne Wasser* gibt es keinen Laich.",
			[
				["Zeig: Ein neuer Weiher *allein* reicht nicht.", ([t, z]) => t === 1 && z === 0, "Der Weiher hat Wasser, aber die Straße bleibt gefährlich."],
				["Zeig: Auch ein sicherer Weg *allein* reicht nicht.", ([t, z]) => t === 0 && z === 1, "Der Tunnel ist da. Was fehlt am Ziel?"],
				["Jetzt soll es *klappen*.", ([t, z]) => t === 1 && z === 1, "Sie brauchen beides: den Weg und das Wasser."],
			],
			"Amphibien brauchen verbundene Lebensräume.",
			{ picture: crossing },
		),
	],
	tip: "Denk an den Regler: Was kam dazu, was verschwand?",
	slips: [
		"Er verwandelt sich nur einmal, und zwar zum Frosch.",
		"Vergleiche April und Juli: Auch Beine und Atmung haben sich geändert.",
	],
	practice: [
		type("t1", "Sie schlüpft aus dem Froschei, hat einen Schwanz und noch keine Beine.\nWie heißt sie?", ["Kaulquappe", "die Kaulquappe", "eine Kaulquappe"], "So heißt die Larve der Frösche und Kröten.", "Das Wort beginnt mit *Kaul*."),
		choice("c1", "Malik findet im April Laich im Gartenteich.\nWas ist richtig?", "Er schaut ihn sich nur an.", [["Er nimmt ihn in einem Glas mit.", "Im Glas wird es schnell zu warm, und der Sauerstoff fehlt."], ["Er legt ihn auf die Wiese.", "An der Luft trocknen die Eier aus."], ["Er setzt ihn in den Bach.", "In der Strömung wird der Laich fortgespült."]], "Alle heimischen Amphibien sind geschützt. Du darfst beobachten, aber nichts mitnehmen.", "Was braucht der Laich, um sich zu entwickeln?"),
		tap("t2", "Es ist heiß und trocken. Was tut einem Grasfrosch *gut*?", ["feuchtes Moos", "Schatten unter Blättern", "ein Bad im Weiher", "ein Platz in der prallen Sonne"], [0, 1, 2], "Seine dünne Haut trocknet schnell aus. In der Sonne wäre er in Gefahr.", "Was hält seine Haut feucht?"),
	],
	bonus: [
		choice("b1", "Am Zaun neben der Straße zählen Helfer Frösche:\n2023: 410, 2024: 280, 2025: 150.\nWas darfst du daraus schließen?", "Am Zaun kamen jedes Jahr weniger an.", [["Die Straße ist schuld.", "Warum es weniger sind, zeigen die Zahlen nicht."], ["2026 gibt es dort keine Frösche mehr.", "Das ist eine Vorhersage, keine Beobachtung."], ["Frösche sterben überall aus.", "Gezählt wurde nur an diesem einen Zaun."]], "Die Zahlen zeigen, *dass* es weniger wurden. Der Grund kann die Straße, Trockenheit oder etwas anderes sein.", "Bleib bei dem, was gezählt wurde."),
		tap("b2", "Der *Alpensalamander* lebt hoch in den Bergen, wo es kaum Tümpel gibt. Er bringt fertige Junge an Land zur Welt.\nWelche *zwei* Sätze stimmen?", ["Er ist deshalb ein Säugetier.", "Nicht jede Amphibie braucht einen Teich zum Laichen.", "Grasfrösche machen es genauso.", "Seine Entwicklung passt zum Leben ohne Tümpel."], [1, 3], "Lebende Junge machen noch kein Säugetier: Er hat feuchte Haut und keine Milch. Er zeigt, dass Regeln Ausnahmen haben.", "Was ist im Gebirge anders als am Weiher?"),
	],
	jobs: [
		"Beschreibe drei Veränderungen vom Laich zum jungen Frosch.",
		"Ein Teich hinter der Straße: Was fehlt noch?",
	],
	starts: ["Zuerst liegen …", "Die Kaulquappe …", "Am Ende …"],
	topic: "Vom Laich zum Frosch",
	note: "Im Mai wachsen die Hinterbeine.",
};

const reptiles: StudioLesson = {
	id: "b6-reptilien",
	picture: dryTest,
	explore: {
		kind: "slide",
		from: "10 Uhr",
		to: "16 Uhr",
		label: "Zeit in der Sonne",
		stops: [
			"Zwei nasse Schwämme, beide *100 g* schwer. Rechts liegen Schuppen aus Folie darüber: ein *Modell* für die Haut.",
			"Um *12 Uhr* ist der nackte Schwamm schon auf *74 g* getrocknet. Der andere wiegt noch *98 g*.",
			"Um *14 Uhr*: *52 g* und *96 g*. Aus dem nackten Schwamm verdunstet das Wasser.",
			"Um *16 Uhr*: *36 g* und *94 g*. Die Schuppen halten das Wasser fest.",
		],
		goal: 3,
	},
	finalLook: "2",
	hook: "Frosch und Eidechse in der *Sonne*: Wer trocknet schneller aus? Probier es am Modell!",
	found: "*Hornschuppen* halten Wasser im Körper. So kann die Eidechse auch trockene Orte nutzen.",
	pieces: [
		{
			title: "Trocken und dicht",
			text: "Die Haut der *Reptilien* ist trocken und mit *Hornschuppen* bedeckt. Sie atmen ihr Leben lang mit *Lungen*.",
			look: "3",
		},
		{
			title: "Kein Wasser nötig",
			text: "Die *Befruchtung* geschieht im Körper des Weibchens. Seine Eier haben eine *schützende Hülle* und liegen in warmer Erde. Eine Kaulquappe gibt es nicht.",
			chips: [
				[c("water", "Laich im Wasser", "Grasfrosch")],
				[c("tool", "Eier mit Hülle an Land", "Zauneidechse")],
			],
		},
		{
			title: "Eine Echse ohne Beine",
			text: "Die *Blindschleiche* ist weder Wurm noch Schlange. Sie hat *Hornschuppen* und eine Wirbelsäule: Sie gehört zu den *Echsen*.",
			picture: legless,
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Zauneidechse oder Grasfrosch?",
			"Ordne die Merkmale zu.",
			[["e", "Zauneidechse", "tool"], ["f", "Grasfrosch", "plant"]],
			[
				["trockene Hornschuppen", "e", "Diese Haut hält Wasser im Körper."],
				["dünne, feuchte Haut", "f", "Diese Haut trocknet schnell aus."],
				["Eier mit Hülle in warmer Erde", "e", "An Land brauchen Eier einen Schutz."],
				["Laich im Weiher", "f", "Er liegt ohne feste Hülle im Wasser."],
				["Junge sehen aus wie kleine Erwachsene", "e", "Hier gibt es keine Verwandlung."],
				["Junge leben als Kaulquappen", "f", "Denk an die Metamorphose."],
			],
			"Zwei Klassen, zwei Lebensweisen.",
		),
		place(
			"boxes",
			"A oder B?",
			"Beide sind lang und ohne Beine. Lies die Merkmale im *Bild* ab.",
			[["a", "A: Blindschleiche", "tool"], ["b", "B: Regenwurm", "body"]],
			[
				["Schuppen aus Horn", "a", "Schau in den oberen Kreis."],
				["viele Ringe am Körper", "b", "Schau in den unteren Kreis."],
				["eine Wirbelsäule", "a", "Die weiße Kette siehst du nur in einem Kreis."],
				["innen keine Knochen", "b", "In welchem Kreis fehlt die weiße Kette?"],
				["ein Kopf mit Auge", "a", "Such das kleine dunkle Auge."],
			],
			"Die Form täuscht, die Merkmale nicht.",
			legless,
		),
		talk(
			"Emil und die „Schlange“",
			"Emil hat am Weg eine Blindschleiche gesehen. Such für Romy die Antwort, die *stimmt*.",
			"emil",
			"romy",
			[
				["Keine Beine! Das war bestimmt ein Riesenwurm.", [["Stimmt, ohne Beine ist es ein Wurm.", "Fehlende Beine allein sagen wenig."], ["Schau auf die Haut: Sie hat Schuppen.", "", true], ["Nein, das war ein Aal.", "Aale leben im Wasser."]]],
				["Und wenn ich sie anfasse, um nachzusehen?", [["Lieber nicht. Ein Foto stört sie weniger.", "", true], ["Nimm sie am Schwanz, der ist fest.", "In Not wirft sie den Schwanz ab. Das schadet ihr."], ["Setz sie zu Hause ins Glas.", "Reptilien sind geschützt. Du darfst sie nicht mitnehmen."]]],
				["Womit finde ich heraus, wie sie heißt?", [["Ich frage, wer sie am schönsten findet.", "Geschmack hilft beim Bestimmen nicht."], ["Mit einer Fischtafel.", "Sie hat Lungen und Hornschuppen. Ist das ein Fisch?"], ["Mit einem Schlüssel für Reptilien.", "", true]]],
			],
			"Blindschleiche, Echse, Reptil. Alles klar!",
			"Merkmale prüfen, Abstand halten, Schlüssel benutzen.",
		),
	],
	tip: "Welche Haut half dem Schwamm, sein Wasser zu behalten?",
	slips: [
		"Federn hat ein Vogel, und Milch gibt es bei Säugetieren.",
		"Das ist der Frosch. Er ist eine Amphibie.",
	],
	practice: [
		choice("c1", "Eine Schlange liegt auf einem trockenen Stein in der Sonne.\nWarum trocknet sie nicht so schnell aus wie ein Frosch?", "Ihre Hornschuppen halten Wasser zurück.", [["Sie trinkt den ganzen Tag.", "Auf dem Stein gibt es kein Wasser."], ["Sie hat gar kein Wasser im Körper.", "Jedes Tier braucht Wasser im Körper."], ["Sie atmet durch die feuchte Haut.", "Das macht der Frosch. Gerade darum trocknet er aus."]], "Die trockene Schicht aus Horn lässt kaum Wasser hinaus.", "Denk an die zwei Schwämme."),
		tap("t2", "Welche Tiere sind *Reptilien*?", ["Kreuzotter", "Teichmolch", "Blindschleiche", "Meeresschildkröte"], [0, 2, 3], "Alle drei haben Hornschuppen. Der Teichmolch hat dünne, feuchte Haut und ist eine Amphibie.", "Wer hat trockene Schuppen aus Horn?"),
		type("t1", "Die Zauneidechse legt etwas mit einer schützenden Hülle in warme Erde.\nWas ist es?", ["Eier", "ein Ei", "ihre Eier", "Ei"], "Die Hülle schützt die Eier an Land vor dem Austrocknen.", "Daraus schlüpfen junge Eidechsen."),
	],
	bonus: [
		choice("b1", "Um 10 Uhr wiegt ein Schwamm mit Folie 100 g, um 16 Uhr 94 g. Der nackte fällt von 100 g auf 36 g.\nWie viel Gramm Wasser *mehr* hat der nackte verloren?", "58 g", [["64 g", "So viel hat er insgesamt verloren. Zieh noch ab, was der andere verlor."], ["6 g", "Das ist der Verlust des Schwamms mit Folie."], ["42 g", "Rechne zuerst beide Verluste aus."]], "Nackt: 100 − 36 = 64 g. Mit Folie: 100 − 94 = 6 g. Der Unterschied ist 64 − 6 = 58 g.", "Rechne erst beide Verluste aus, dann den Unterschied."),
		tap("b2", "Die *Waldeidechse* lebt auch in kühlen Bergwäldern. Sie behält ihre Eier im Bauch, bis die Jungen fertig sind.\nWelche *zwei* Sätze passen?", ["Im Körper bekommen die Eier mehr Wärme.", "Nicht alle Reptilien legen ihre Eier ab.", "Sie säugt ihre Jungen danach mit Milch.", "Sie ist deshalb keine Eidechse."], [0, 1], "Die Mutter kann sich sonnen und wärmt so die Eier mit. Ein Reptil bleibt sie trotzdem: Schuppen, Lungen, keine Milch.", "Was fehlt einem Ei im kühlen Waldboden?"),
	],
	jobs: [
		"Vergleiche Haut und Entwicklung von Eidechse und Frosch.",
		"„Ohne Beine ist es ein Wurm.“ Was antwortest du?",
	],
	starts: ["Die Haut der Eidechse …", "Die Haut des Froschs …", "Darum kann …"],
	topic: "Warum Eidechsen Sonne vertragen",
	note: "Schuppen halten das Wasser fest.",
};

const birds: StudioLesson = {
	id: "b6-voegel",
	picture: feathers,
	explore: {
		kind: "choose",
		options: [
			{ text: "Schwungfeder", say: "Lang und fest. Mit ihr drückt der Flügel die Luft nach unten: Sie trägt beim *Fliegen*.", at: [312, 242, 44, 84] },
			{ text: "Daune", say: "Weich und verzweigt, versteckt unter den anderen. Sie hält *warme Luft* am Körper fest.", at: [214, 288, 46] },
			{ text: "Deckfeder", say: "Sie liegt wie ein Dachziegel über den Daunen: glatt, bunt und *schützend* gegen Regen.", at: [270, 160, 42] },
		],
	},
	finalLook: "1",
	hook: "Feder ist nicht gleich Feder! Diese *Kohlmeise* trägt *drei* Sorten.",
	found: "Fliegen, wärmen, schützen: Jede Feder ist für ihre *Aufgabe* gebaut.",
	pieces: [
		{
			title: "Leicht und fest",
			text: "Viele Knochen der Vögel sind *hohl* und trotzdem stabil. Die *Flügel* sind umgebaute Arme. *Luftsäcke* helfen der Lunge beim Atmen.",
			look: "1",
		},
		{
			title: "Ein Ei mit Vorrat",
			text: "Der *Keim* liegt auf dem *Dotter*. Dotter und *Eiweiß* sind seine Nahrung. Durch winzige Löcher in der *Schale* kommt Luft hinein.",
			picture: egg,
			look: "0 n",
		},
		{
			title: "Brüten heißt wärmen",
			text: "Vögel sind *gleichwarm*. Sie sitzen auf den Eiern, denn ohne *Wärme* entwickelt sich kein Küken.",
			picture: brooding,
			look: "d3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wozu dient die Feder?",
			"Ordne die Beschreibungen nach ihrer Aufgabe.",
			[["f", "fliegen", "water"], ["w", "wärmen", "light"], ["s", "schützen", "plant"]],
			[
				["lang und fest, sitzt am Flügel", "f", "Sie muss dem Druck der Luft standhalten."],
				["flauschig, liegt nah an der Haut", "w", "Zwischen den Ästchen bleibt Luft gefangen."],
				["glatt, liegt außen wie ein Dachziegel", "s", "Daran perlt der Regen ab."],
				["steckt auch in Winterjacken", "w", "Woran denkst du bei einer Daunenjacke?"],
				["bei Pinguinen ganz kurz, denn sie heben nie ab", "f", "Welche Aufgabe fällt beim Pinguin weg?"],
			],
			"Bau und Aufgabe passen zusammen.",
		),
		spot(
			"Im Ei",
			"Welcher Teil ist gemeint? Tipp ihn an.",
			"0",
			[["schale", 254, 236, "braune Linie ganz außen links", 36], ["luft", 400, 62, "hellblauer Raum ganz oben", 28, 66], ["eiweiss", 318, 316, "helle Masse links unten", 36], ["dotter", 400, 262, "große gelbe Kugel", 46], ["keim", 400, 182, "kleiner weißer Fleck auf der Kugel", 26]],
			[
				["„Aus mir wird das *Küken*.“", "keim", "Such den kleinen weißen Fleck."],
				["„Durch meine winzigen Löcher kommt *Luft*.“", "schale", "Such ganz außen."],
				["„Ich bin gelb und die *wichtigste Nahrung*.“", "dotter", "Such die große Kugel in der Mitte."],
				["„Hier macht das Küken seinen *ersten Atemzug*.“", "luft", "Such einen leeren Raum am oberen Ende."],
				["„Ich bin durchsichtig, voller *Wasser* und polstere.“", "eiweiss", "Such die helle Masse rund um die Kugel."],
			],
			"Fünf Teile, ein ganzer Brutkasten!",
			egg,
		),
		tune(
			"21 Tage bis zum Küken",
			"Schau in ein bebrütetes Hühnerei. Wähle den Tag.",
			[{ id: "d", label: "Bruttag", stops: ["1", "4", "12", "21"], slider: true }],
			[0],
			([d]) => ["*Tag 1*: Auf dem Dotter liegt nur die Keimscheibe.", "*Tag 4*: Adern überziehen den Dotter, das Herz schlägt.", "*Tag 12*: Das Küken hat Flaum. Ein Teil vom Dotter ist noch übrig.", "*Tag 21*: Der Dotter ist verbraucht, das Küken *schlüpft*."][d],
			[
				["Wann schlägt ein winziges *Herz*, aber noch ist kein Küken zu erkennen?", ([d]) => d === 1, "Such die roten Adern."],
				["Wann hat das Küken schon *Flaum*, ist aber noch im Ei?", ([d]) => d === 2, "Es braucht noch ungefähr neun Tage."],
				["Wann ist es *fertig*?", ([d]) => d === 3, "Schieb den Regler ans Ende."],
			],
			"Drei Wochen Wärme, und aus dem Fleck wird ein Küken.",
			{ picture: brooding },
		),
	],
	tip: "Was hat jeder Vogel, auch der Pinguin?",
	slips: [
		"Pinguine und Strauße fliegen nicht und sind trotzdem Vögel.",
		"Eier legen auch Fische, Frösche und viele Reptilien.",
	],
	practice: [
		choice("c1", "Im Winter plustert sich eine Amsel auf wie ein Ball.\nWas bringt ihr das?", "Mehr warme Luft bleibt am Körper.", [["Sie wird dadurch schwerer.", "Vom Aufplustern ändert sich ihr Gewicht nicht."], ["Sie kann so schneller fliegen.", "Als Ball fliegt es sich schlechter."], ["Neue Federn wachsen schneller.", "Aufplustern bewegt die Federn nur."]], "Zwischen den Federn steht Luft still. Sie hält die Wärme fest wie eine dicke Jacke.", "Was steckt zwischen den Federn?"),
		type("t1", "Er ist gelb und liefert dem Küken im Ei die meiste Nahrung.\nWie heißt dieser Teil?", ["Dotter", "der Dotter", "Eidotter", "Eigelb", "das Eigelb"], "Der Dotter wird während der Brutzeit immer kleiner.", "Man sagt auch *Eigelb*, das Fachwort beginnt mit D."),
		tap("t2", "Was braucht das Küken im Ei, um sich zu *entwickeln*?", ["Wärme", "Luft durch die Schale", "Milch der Mutter", "Dotter und Eiweiß"], [0, 1, 3], "Milch gibt es nur bei Säugetieren. Alles andere kommt von der Henne oder steckt im Ei.", "Welches gehört zu einer anderen Tierklasse?"),
	],
	bonus: [
		choice("b1", "Du willst prüfen, ob Daunen warm halten. Dafür hast du zwei gleiche Gläser mit 200 ml Wasser von 60 °C.\nWas machst du?", "Ein Glas in Daunen packen, beide messen.", [["Beide Gläser in Daunen packen.", "Dann fehlt dir ein Glas zum Vergleichen."], ["Ein Glas in Daunen packen und in den Kühlschrank stellen.", "Jetzt sind zwei Dinge verschieden: Daunen und Ort."]], "Nur die Daunen dürfen verschieden sein. Kühlt das eingepackte Glas langsamer ab, halten sie warm.", "Nur *eine* Sache darf an den Gläsern verschieden sein."),
		tap("b2", "Romy lässt eine echte Feder und eine aus Papier fallen. Die echte fällt langsamer.\nWelche *zwei* Fragen sind damit *noch nicht* beantwortet?", ["Wie schlägt ein Vogel mit den Flügeln?", "Welche der beiden fällt langsamer?", "Fallen beide verschieden schnell?", "Hält die Feder warm?"], [0, 3], "Der Versuch zeigt nur das Fallen. Über Flügelschlag und Wärme sagt er nichts.", "Was hat Romy beobachtet, was nicht?"),
	],
	jobs: [
		"Erkläre zwei Federsorten und ihre Aufgaben.",
		"„Die Papierfeder erklärt das Fliegen.“ Prüfe das.",
	],
	starts: ["Die Schwungfeder …", "Die Daune …", "Im Ei braucht …"],
	topic: "Federn, Flug und das Leben im Ei",
	note: "Die Schwungfeder trägt beim Fliegen.",
};

const mammals: StudioLesson = {
	id: "b6-saeugetiere",
	picture: limbs,
	explore: {
		kind: "choose",
		options: [
			{ text: "Maulwurf", say: "Kurze, dicke Knochen und breite Finger: eine *Schaufel*." },
			{ text: "Fledermaus", say: "Riesig lange *Finger* spannen eine dünne Haut auf: ein *Flügel*." },
			{ text: "Delfin", say: "Ganz kurzer Arm, lange Fingerreihen, alles in einer *Flosse*." },
		],
	},
	finalLook: "2",
	hook: "Links dein Arm mit *vier Farben*. Findest du dieselben Knochen bei den Tieren wieder?",
	found: "Grabhand, Flügel, Flosse: Überall steckt *derselbe Bauplan*.",
	pieces: [
		{
			title: "Was alle verbindet",
			text: "*Säugetiere* säugen ihre Jungen mit *Milch*. Sie haben *Haare*, manche nur wenige. Sie atmen mit *Lungen* und sind *gleichwarm*.",
			chips: [[c("animal", "Milch"), c("animal", "Haare"), c("water", "Lungen")], [c("light", "gleichwarm")]],
			look: "0",
		},
		{
			title: "Ein Plan, viele Formen",
			text: "Oberarm, Unterarm, Handwurzel, Finger: Die *Reihenfolge* ist immer gleich. Länge und Dicke sind an die *Lebensweise* angepasst.",
			look: "3",
		},
		{
			title: "Meistens ist nicht immer",
			text: "Die *meisten* Säugetiere bringen lebende Junge zur Welt. Das *Schnabeltier* in Australien legt Eier. Seine Jungen trinken trotzdem *Milch*.",
			chips: [[c("mind", "Schnabeltier"), c("plain", "→"), c("plain", "legt Eier")], [c("mind", "Schnabeltier"), c("plain", "→"), c("animal", "gibt Milch")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Alle oder nur manche?",
			"Was gilt für *jedes* Säugetier?",
			[["a", "gilt für alle", "animal"], ["m", "gilt nur für manche", "plain"]],
			[
				["Die Jungen trinken Milch.", "a", "Davon hat die Klasse ihren Namen."],
				["Sie leben an Land.", "m", "Denk an Wale und Delfine."],
				["Sie atmen mit Lungen.", "a", "Sogar der Delfin taucht dafür auf."],
				["Sie bringen lebende Junge zur Welt.", "m", "Das Schnabeltier macht es anders."],
				["Sie haben eine Wirbelsäule.", "a", "Sie sind ja Wirbeltiere."],
				["Sie laufen auf vier Beinen.", "m", "Was ist mit Fledermaus und Mensch?"],
			],
			"Zwischen „alle“ und „die meisten“ liegt ein großer Unterschied.",
		),
		spot(
			"Knochen suchen",
			"Das ist der Flügel der Fledermaus. Tipp den Knochen an, den Arzu nennt.",
			"2",
			[["ober", 712, 212, "orange Linie ganz rechts", 44], ["unter", 606, 140, "zwei grüne Linien", 40, 60], ["wurzel", 526, 108, "kurzes graues Stück in der Mitte", 28], ["daumen", 520, 74, "kurze blaue Linie, die nach oben steht", 22], ["finger", 420, 190, "lange blaue Linien links", 60]],
			[
				["„Der *Oberarm*: der erste Knochen nach der Schulter.“", "ober", "Such dieselbe Farbe wie oben am Arm des Menschen."],
				["„Der *Unterarm*: zwei Knochen nebeneinander.“", "unter", "Such die Farbe der zwei Knochen in der Mitte deines Arms."],
				["„Die langen *Finger*. Sie spannen die Flughaut auf.“", "finger", "Such die Farbe der Fingerknochen."],
				["„Der *Daumen*. Damit klettert sie.“", "daumen", "Ein Finger ist kurz geblieben und steht nach oben."],
			],
			"Die Fledermaus fliegt mit den Händen!",
		),
		place(
			"rows",
			"Bau und Lebensweise",
			"Wer braucht welche Vordergliedmaßen?",
			[["m", "Maulwurf", "tool"], ["f", "Fledermaus", "mind"], ["d", "Delfin", "water"], ["p", "Pferd", "plant"]],
			[
				["breite Schaufel zum Graben", "m", "Er lebt in Gängen unter der Erde."],
				["Flughaut zwischen langen Fingern", "f", "Sie jagt nachts in der Luft."],
				["glatte Flosse zum Steuern", "d", "Er lebt im Meer."],
				["langes Bein mit Huf zum Laufen", "p", "Es lebt auf weiten Wiesen."],
			],
			"Vier Lebensweisen, ein Bauplan.",
		),
	],
	tip: "Was gibt dieser Tierklasse ihren Namen?",
	slips: [
		"Federn haben nur Vögel. Die Fledermaus hat ein Fell.",
		"Mit Kiemen atmen Fische. Beide Tiere atmen mit Lungen.",
	],
	practice: [
		type("t1", "Alle Säugetiere füttern ihre Jungen am Anfang mit derselben Nahrung.\nWas ist es?", ["Milch", "mit Milch", "Muttermilch"], "Milch enthält alles, was die Jungen am Anfang brauchen.", "Daher kommt das Wort *säugen*."),
		choice("c1", "Welches Tier hat *Flügel*, aber *keine* Federn?", "die Fledermaus", [["der Pinguin", "Seine Flügel sind voller kurzer Federn."], ["die Schleiereule", "Sie ist ein Vogel mit sehr weichen Federn."], ["das Huhn", "Es fliegt schlecht, hat aber Federn."]], "Ihre Flügel bestehen aus Haut zwischen langen Fingern. Sie ist ein Säugetier.", "Such ein Säugetier, das fliegt."),
		tap("t2", "Welche Knochen gibt es im Arm des Menschen *und* in der Flosse des Delfins?", ["Schwanzwirbel", "Oberarm", "Unterarm", "Finger"], [1, 2, 3], "Alle drei gehören zum gemeinsamen Bauplan. Schwanzwirbel sitzen nicht im Arm.", "Vergleiche die Farben im Bild."),
	],
	bonus: [
		tap("b1", "Das Schnabeltier hat einen Schnabel wie eine Ente, legt Eier, hat ein dichtes Fell und gibt Milch.\nWelche *zwei* Merkmale zeigen, dass es ein Säugetier ist?", ["der Schnabel", "das Fell", "die Milch", "die Eier"], [1, 2], "Schnabel und Eier passen auch zu Vögeln. Haare und Milch gibt es nur bei Säugetieren.", "Welche Merkmale gibt es bei keiner anderen Klasse?"),
		choice("b2", "Auf einer Karte steht: „*Alle* Säugetiere leben an Land.“\nWie wird der Satz mit *möglichst wenig* Änderung richtig?", "aus „alle“ wird „die meisten“", [["aus „alle“ wird „keine“", "Dann wäre auch der Hund kein Landtier."], ["aus „Land“ wird „Wasser“", "Dann stimmt es für Hund, Igel und Pferd nicht mehr."], ["aus „Säugetiere“ wird „Vögel“", "Auch das wäre falsch: Pinguine leben viel im Meer."]], "Wale und Delfine leben im Meer. Sonst stimmt der Satz. „Die meisten“ lässt Platz für Ausnahmen.", "Für wie viele Säugetiere stimmt der Satz?"),
	],
	jobs: [
		"Vergleiche den Arm von Maulwurf und Fledermaus.",
		"„Alle Säugetiere leben an Land und gebären Junge.“ Prüfe beides.",
	],
	starts: ["Beide haben …", "Beim Maulwurf …", "Bei der Fledermaus …"],
	topic: "Ein Bauplan für Hand, Flügel und Flosse",
	note: "Die Fledermaus fliegt mit langen Fingern.",
};

const ANIMALS = ["Amsel", "Eidechse"];
const temperature: StudioLesson = {
	id: "b6-temperatur",
	picture: lizardDay,
	explore: {
		kind: "beats",
		calls: ["Zum Morgen", "Zum Mittag", "Zum Abend"],
		captions: [
			"*6 Uhr:* Die Zauneidechse steckt in der kühlen Mauerritze. Ihr Körper hat nur *8 °C*, sie ist ganz steif.",
			"*10 Uhr:* Auf dem warmen Stein tankt sie Wärme. Mit *31 °C* wird sie flink und jagt.",
			"*14 Uhr:* Jetzt wäre der Stein zu heiß. Sie wechselt in den *Schatten* und bleibt bei *33 °C*.",
			"*20 Uhr:* Die Luft wird kühl. Ihr Körper hat noch *17 °C*, sie kriecht zurück in die Ritze.",
		],
	},
	finalLook: "1",
	hook: "Diese Eidechse hat keine Heizung im Körper. Begleite sie *einen Tag* lang! Die Werte sind erfunden.",
	found: "Ihre Temperatur folgt der *Umgebung*. Aber sie *wählt* den Platz.",
	pieces: [
		{
			title: "Gleichwarm",
			text: "Vögel und Säugetiere machen *selbst* Wärme und halten sie mit Federn oder Fell fest. Ihre Temperatur bleibt *fast gleich*. Das kostet viel Futter.",
			picture: bodies,
			look: "a0 t0",
		},
		{
			title: "Wechselwarm",
			text: "Reptilien, Amphibien und Fische sind *wechselwarm*. Ihr Körper wird mit der Umgebung warm oder kalt. Mit *Sonne und Schatten* können sie das steuern.",
			look: "2",
		},
		{
			title: "Drei Wege durch den Winter",
			text: "Der Igel hält *Winterschlaf*. Das Eichhörnchen hält *Winterruhe* und wacht oft zum Fressen auf. Die Eidechse fällt in *Kältestarre*.",
			picture: winter,
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Gleichwarm oder wechselwarm?",
			"Denk an die Tierklasse.",
			[["g", "gleichwarm", "light"], ["w", "wechselwarm", "water"]],
			[
				["Amsel", "g", "Vögel machen ihre Wärme selbst."],
				["Grasfrosch", "w", "Er ist eine Amphibie."],
				["Igel", "g", "Er ist ein Säugetier."],
				["Forelle", "w", "Ihr Körper ist etwa so warm wie der Bach."],
				["Mensch", "g", "Bei dir sind es rund 37 °C, im Sommer wie im Winter."],
				["Blindschleiche", "w", "Sie ist ein Reptil."],
			],
			"Nur Vögel und Säugetiere sind gleichwarm.",
		),
		place(
			"boxes",
			"Zwei Kurven",
			"Gemessen wurde die *Körpertemperatur* von zwei Tieren an einem Tag. Was passt zu welcher Kurve?",
			[["a", "Kurve A", "body"], ["b", "Kurve B", "water"]],
			[
				["bleibt den ganzen Tag bei etwa 41 °C", "a", "Such die Kurve, die fast gerade ist."],
				["ist um 6 Uhr am niedrigsten", "b", "Welche Kurve beginnt ganz unten?"],
				["steigt am Vormittag stark an", "b", "Welche Kurve klettert nach oben?"],
				["passt zu einer Amsel", "a", "Eine Amsel ist gleichwarm."],
				["passt zu einer Eidechse", "b", "Eine Eidechse ist wechselwarm."],
			],
			"Gerade heißt gleichwarm, geschwungen heißt wechselwarm.",
			curves,
		),
		tune(
			"Amsel und Eidechse",
			"Ändere die Luft und beobachte den Körper. Die Werte sind ein *Modell*.",
			[
				{ id: "a", label: "Tier", stops: ANIMALS },
				{ id: "t", label: "Luft in °C", stops: TEMPS.map(String), slider: true },
			],
			[1, 4],
			([a, t]) =>
				a === 0
					? TEMPS[t] <= 5
						? "Die Amsel *plustert* sich auf. Ihr Körper bleibt bei *41 °C*."
						: "Der Körper der Amsel bleibt bei *41 °C*."
					: TEMPS[t] <= 5
						? `Der Körper der Eidechse hat *${bodyHeat(1, TEMPS[t])} °C*. Sie liegt *starr* im Versteck.`
						: `Der Körper der Eidechse hat *${bodyHeat(1, TEMPS[t])} °C*.`,
			[
				["Was macht die *Amsel* bei höchstens *5 °C*?", ([a, t]) => a === 0 && TEMPS[t] <= 5, "Wähle die Amsel und schieb die Luft ganz nach links."],
				["Was macht die *Eidechse* bei höchstens *5 °C*?", ([a, t]) => a === 1 && TEMPS[t] <= 5, "Gleiche Kälte, anderes Tier."],
				["Wie warm wird die *Eidechse* bei mindestens *30 °C*?", ([a, t]) => a === 1 && TEMPS[t] >= 30, "Schieb die Luft weit nach rechts."],
			],
			"Der eine Körper heizt selbst, der andere folgt der Luft.",
			{ picture: bodies },
		),
	],
	tip: "Wo war die Eidechse um 10 Uhr, wo um 14 Uhr?",
	slips: [
		"Federn hat sie nicht, und ihre Temperatur schwankt stark.",
		"Doch: Sie sucht sich warme und kühle Plätze.",
	],
	practice: [
		choice("c1", "An einem kalten Oktobermorgen lässt sich eine Eidechse fast anfassen. Am Mittag flitzt sie sofort weg.\nWarum?", "Am Morgen ist ihr Körper noch zu kalt.", [["Am Morgen hat sie mehr Vertrauen zu dir.", "Mit Vertrauen hat das nichts zu tun."], ["Am Mittag hat sie mehr Angst.", "Sie ist nicht ängstlicher, aber beweglicher."], ["Am Morgen sieht sie nichts.", "Ihre Augen arbeiten auch früh."]], "Wechselwarme Tiere sind bei Kälte langsam. Erst die Sonne macht ihre Muskeln schnell.", "Was hat sich zwischen Morgen und Mittag geändert?"),
		type("t1", "Bei Vögeln und Säugetieren bleibt die Körpertemperatur fast immer dieselbe.\nWie nennt man solche Tiere?", ["gleichwarm", "gleichwarme Tiere", "gleichwarme", "Gleichwarme"], "Sie heizen mit Energie aus dem Futter.", "Das Wort besteht aus zwei Teilen: *gleich* und …"),
		tap("t2", "Wer verbringt den Winter in *Kältestarre*?", ["Zauneidechse", "Eichhörnchen", "Grasfrosch", "Igel"], [0, 2], "Beide sind wechselwarm und werden steif. Der Igel hält Winterschlaf, das Eichhörnchen Winterruhe.", "In Kältestarre fallen nur *wechselwarme* Tiere."),
	],
	bonus: [
		choice("b1", "Eine Spitzmaus wiegt 8 g und frisst jeden Tag etwa 8 g. Eine gleich schwere Eidechse frisst viel weniger.\nWarum braucht die Spitzmaus so viel?", "Sie heizt ihren Körper selbst.", [["Sie ist größer als die Eidechse.", "Beide sind gleich schwer."], ["Ihr Futter macht nicht satt.", "Beide fressen Insekten."], ["Sie friert nie und muss nicht heizen.", "Gerade das Heizen hält sie warm. Woher kommt die Energie?"]], "Ein Teil der Energie aus dem Futter wird zu Wärme. Kleine gleichwarme Tiere kühlen schnell aus und müssen ständig fressen.", "Wofür verbraucht ein gleichwarmes Tier Energie?"),
		tap("b2", "Du siehst nur eine Kurve: Die Körpertemperatur eines Tieres steigt von 10 °C auf 32 °C.\nWelche *zwei* Aussagen darfst du machen?", ["Es ist eine Zauneidechse.", "Es lag den ganzen Tag im Schatten.", "Es ist vermutlich wechselwarm.", "Seine Temperatur änderte sich um 22 Grad."], [2, 3], "Die Kurve zeigt nur Temperaturen: 32 − 10 = 22. Welche Art es ist und wo es lag, verrät sie nicht.", "Was kannst du wirklich an der Kurve ablesen?"),
	],
	jobs: [
		"Vergleiche Amsel und Eidechse an einem kühlen Morgen.",
		"Was verrät eine Temperaturkurve, und was nicht?",
	],
	starts: ["Die Amsel macht …", "Die Eidechse sucht …", "Beide …"],
	topic: "Gleichwarm und wechselwarm",
	note: "Auf dem Stein tankt sie Wärme: 31 °C.",
};

const behaviour: StudioLesson = {
	id: "b6-verhalten",
	picture: signals,
	explore: {
		kind: "finds",
		spots: [
			{ id: "gesang", x: 160, y: 74, r: 54, w: 92, label: "schwarzer Vogel mit offenem Schnabel", ask: "Oben links:", answer: "Ein Amselmännchen *singt*. Andere Amseln hören: Hier ist besetzt!" },
			{ id: "betteln", x: 622, y: 116, r: 44, w: 60, label: "drei offene Schnäbel im Nest", ask: "Im Nest:", answer: "Die Jungen sperren die Schnäbel auf. Das *Betteln* löst Füttern aus." },
			{ id: "hasen", x: 400, y: 252, r: 46, w: 74, label: "zwei braune Tiere mit langen Ohren", ask: "Auf dem Hügel:", answer: "Zwei *Feldhasen* sitzen sich gegenüber. Im März gehört das zur *Balz*." },
			{ id: "fauchen", x: 546, y: 308, r: 70, label: "orange Katze mit Buckel vor einem Hund", ask: "Vorn im Gras:", answer: "Die Katze *faucht* den Hund an. Das Signal heißt: Abstand!" },
		],
	},
	finalLook: "0 gesang betteln",
	hook: "Sieben Uhr früh, und alle *reden* schon! Finde *vier* Signale.",
	found: "*Laute, Farben, Haltung*: Signale lösen beim anderen etwas aus.",
	pieces: [
		{
			title: "Wer spricht mit wem?",
			text: "Unter Tieren *einer* Art heißt es *innerartlich*. Zwischen *verschiedenen* Arten heißt es *zwischenartlich*.",
			chips: [
				[c("animal", "Amsel"), c("plain", "→"), c("animal", "Amsel"), c("plain", "innerartlich")],
				[c("body", "Katze"), c("plain", "→"), c("body", "Hund"), c("plain", "zwischenartlich")],
			],
			look: "0 gesang fauchen",
		},
		{
			title: "Wozu das gut ist",
			text: "*Balz* führt Paare zusammen. Ein *Revier* sichert Futter. *Brutpflege* hilft den Jungen. Das alles nützt dem *Überleben* und der *Fortpflanzung*.",
			look: "0 betteln hasen",
		},
		{
			title: "Erst sehen, dann deuten",
			text: "„Die Amsel singt“ ist eine *Beobachtung*. „Sie verteidigt ihr Revier“ ist eine *Deutung*. „Sie ist glücklich“ kannst du nicht prüfen.",
			chips: [[c("tool", "Beobachtung")], [c("mind", "Deutung"), c("plain", "braucht Belege")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Eine Art oder zwei?",
			"Wer verständigt sich hier?",
			[["i", "innerartlich", "animal"], ["z", "zwischenartlich", "body"]],
			[
				["Ein Amselmännchen singt, ein anderes hält Abstand.", "i", "Beide sind Amseln."],
				["Eine Katze faucht einen Hund an.", "z", "Katze und Hund sind verschiedene Arten."],
				["Ein Küken piept, die Henne kommt.", "i", "Küken und Henne sind beide Hühner."],
				["Eine Blüte lockt mit ihrer Farbe eine Biene an.", "z", "Pflanze und Biene sind verschiedene Arten."],
				["Eine Biene zeigt den anderen tanzend den Weg.", "i", "Alle im Stock sind Honigbienen."],
			],
			"Auch Pflanzen senden Signale!",
		),
		place(
			"rows",
			"Welchen Nutzen hat es?",
			"Ordne jedem Verhalten seinen biologischen Nutzen zu.",
			[["r", "Gesang im Frühjahr", "water"], ["b", "Jungvögel betteln", "animal"], ["w", "Warnruf der Amsel", "body"], ["g", "Stare fliegen im Schwarm", "mind"]],
			[
				["Revier anzeigen und Partnerin anlocken", "r", "Das passiert zu Beginn der Brutzeit."],
				["Die Eltern bringen Futter.", "b", "Es geht um hungrige Junge."],
				["Andere fliehen vor der Katze.", "w", "Es geht um eine Gefahr."],
				["Der Einzelne wird seltener erwischt.", "g", "Unter vielen fällt einer kaum auf."],
			],
			"Verhalten hat einen Nutzen.",
		),
		mark(
			"notes",
			"Romys Protokoll",
			"Welche *drei* Sätze hat Romy wirklich *beobachtet*?",
			[
				["7:05 Uhr: Die Amsel singt auf dem Ast.", "Genau: Das kann jeder hören und sehen.", true],
				["Sie freut sich über die Sonne.", "Freude kannst du bei einer Amsel nicht sehen. Das ist gedeutet."],
				["7:12 Uhr: Eine zweite Amsel landet, die erste fliegt auf sie zu.", "Genau: Wer, wann und was geschah.", true],
				["Die erste ist eifersüchtig.", "Das ist ein Wort für menschliche Gefühle."],
				["7:13 Uhr: Die zweite Amsel fliegt weg.", "Genau: Das ist die Reaktion auf das Signal.", true],
			],
			"Zeit, Tier, Verhalten: So sieht ein gutes Protokoll aus.",
		),
	],
	tip: "Such zwei Tiere *verschiedener* Arten.",
	slips: [
		"Beide sind Amseln. Das ist innerartlich.",
		"„Derselben Art“ heißt innerartlich.",
	],
	practice: [
		choice("c1", "Romy will Amseln am Nest beobachten.\nWie geht sie vor?", "Sie bleibt weit weg und nimmt ein Fernglas.", [["Sie schiebt die Zweige beiseite.", "Dann finden auch Katzen und Elstern das Nest leichter."], ["Sie spielt laut Amselgesang ab.", "Das Männchen glaubt an einen Rivalen und verliert Kraft und Zeit."], ["Sie nimmt ein Junges vorsichtig in die Hand.", "Jungvögel gehören nicht in fremde Hände."]], "Gute Forscher stören nicht. Sonst beobachten sie nur noch, wie Tiere auf Menschen reagieren.", "Wie sieht sie viel, ohne zu stören?"),
		type("t1", "Rebhuhn, Hase und Pfau werben im Frühjahr um Partner.\nWie heißt dieses Verhalten?", ["Balz", "die Balz", "Balzverhalten", "das Balzverhalten"], "Bei der Balz zeigen sich die Tiere gegenseitig, dass sie sich paaren wollen.", "Ein kurzes Wort mit B."),
		tap("t2", "Womit können Tiere *Signale* geben?", ["mit Lauten", "mit Duft", "mit der Körperhaltung", "mit geschriebenen Wörtern"], [0, 1, 2], "Hunde markieren mit Duft, Katzen machen einen Buckel. Schreiben kann nur der Mensch.", "Was davon können nur Menschen?"),
	],
	bonus: [
		choice("b1", "Malik vermutet: „Mit dem Gesang halten Amseln Rivalen fern.“\nWelche Beobachtung *passt am besten* dazu?", "Beim Singen drehen fremde Männchen ab.", [["Die Amsel singt sehr schön.", "Schön ist deine Meinung, keine Reaktion eines Rivalen."], ["Amseln fressen gern Regenwürmer.", "Das stimmt, hat aber nichts mit dem Gesang zu tun."], ["Im Dezember singt kaum eine Amsel.", "Das zeigt, wann sie singen, nicht was der Gesang bei Rivalen bewirkt."]], "Die Vermutung spricht von Rivalen. Also musst du ihre Reaktion beobachten.", "Bei wem soll der Gesang etwas bewirken?"),
		tap("b2", "Eine harmlose *Schwebfliege* ist schwarz-gelb gestreift wie eine Wespe.\nWelche *zwei* Sätze erklären, was ihr das bringt?", ["Durch die Streifen bekommt sie einen Stachel.", "Vögel meiden sie, weil sie schon Wespen kennen.", "Andere Schwebfliegen haben Angst vor ihr.", "Ihr Aussehen wirkt als Signal auf andere Arten."], [1, 3], "Das Signal ist geborgt: Der Vogel hat Wespen als gefährlich kennengelernt und lässt auch die Fliege in Ruhe.", "Wer sieht die Streifen und was kennt er schon?"),
	],
	jobs: [
		"Plane eine Amselbeobachtung. Was schreibst du auf?",
		"„Der Vogel singt, weil er glücklich ist.“ Finde etwas Prüfbares.",
	],
	starts: ["Ich notiere …", "Ich sehe, dass …", "Das könnte bedeuten …"],
	topic: "Was Tiere einander sagen",
	note: "Gesang und Betteln: Signale im Garten.",
};

export const VERTEBRATES: StudioLesson[] = [classes, fish, amphibians, reptiles, birds, mammals, temperature, behaviour];
