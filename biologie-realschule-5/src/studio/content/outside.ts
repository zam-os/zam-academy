// The grounds of the station: four lessons on animals and four on plants.
import {
	breeding,
	cabbage,
	cowLife,
	flower,
	grain,
	plantOrgans,
	rabbits,
	seasons,
	wheatThenNow,
	wildlife,
} from "../scenes/outside";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, tune, type } from "./make";

const wild: StudioLesson = {
	id: "b5-wildtiere",
	picture: wildlife,
	explore: {
		kind: "finds",
		spots: [
			{ id: "horn", x: 220, y: 112, r: 46, label: "rotes Tier auf dem Ast", ask: "Auf dem Ast:", answer: "Das *Eichhörnchen* klettert mit scharfen Krallen." },
			{ id: "maus", x: 104, y: 238, r: 34, label: "dunkles Loch im Baum", ask: "Im Baumloch:", answer: "Die *Fledermaus* schläft am Tag und jagt nachts Insekten." },
			{ id: "igel", x: 268, y: 350, r: 46, label: "stacheliges Tier am Laubhaufen", ask: "Im Laub:", answer: "Der *Igel* hält hier Winterschlaf. Stacheln schützen ihn." },
			{ id: "fuchs", x: 474, y: 284, r: 42, label: "Tier hinter der Hecke", ask: "Am Waldrand:", answer: "Der *Rotfuchs* findet Mäuse mit Nase und Ohren." },
			{ id: "hase", x: 646, y: 306, r: 50, label: "Tier mit langen Ohren auf dem Acker", ask: "Auf dem Acker:", answer: "Der *Feldhase* flieht mit seinen langen Hinterbeinen." },
		],
	},
	finalLook: "0",
	hook: "Hier am Waldrand wohnen fünf Säugetiere. Findest du alle?",
	found: "Körper, Nahrung und Lebensweise passen zum *Lebensraum*. Das heißt *Angepasstheit*.",
	pieces: [
		{
			title: "Das Eichhörnchen",
			text: "Es lebt tagsüber in den Bäumen. Für den Winter legt es *Vorräte* an.",
			chips: [
				[c("animal", "scharfe Krallen", "Körper"), c("plant", "klettern", "Nutzen")],
				[c("animal", "buschiger Schwanz", "Körper"), c("plant", "Gleichgewicht", "Nutzen")],
				[c("animal", "Nagezähne", "Körper"), c("plant", "Nüsse öffnen", "Nutzen")],
			],
		},
		{
			title: "Der Igel",
			text: "Er ist in der Dämmerung und nachts unterwegs. Er sucht Käfer, Larven, Würmer und Schnecken. Im Laubhaufen hält er *Winterschlaf*.",
			chips: [[c("animal", "Stacheln", "Körper"), c("plant", "Schutz vor Feinden", "Nutzen")]],
		},
		{
			title: "Gefahren",
			text: "Straßen zerschneiden den *Lebensraum*. Ohne Hecken und Laub fehlen Nahrung und Verstecke.",
			chips: [[c("tool", "Straßen"), c("tool", "ausgeräumte Felder"), c("tool", "aufgeräumte Gärten")]],
		},
		{
			title: "Schutz und Streit",
			text: "Wildbrücken, Hecken und Rücksicht im Wald helfen. Bei Biber oder Wolf gibt es manchmal *Interessenkonflikte* mit der Landwirtschaft. Dann braucht es faire Lösungen.",
			chips: [
				[c("plant", "Wildbrücke"), c("plant", "Hecke"), c("plant", "Laubhaufen")],
				[c("animal", "Tiere schützen", "Naturschutz"), c("plain", "↔"), c("tool", "Felder nutzen", "Landwirtschaft")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Gut angepasst",
			"Welcher Körperteil hilft wobei?",
			[
				["klettern", "am Stamm klettern", "plant"],
				["halten", "beim Springen das Gleichgewicht halten", "plant"],
				["nuss", "Nüsse und Zapfen öffnen", "plant"],
				["feind", "Feinde abwehren", "plant"],
				["flucht", "schnell fliehen", "plant"],
			],
			[
				["scharfe Krallen", "klettern", "Sie haken sich in die Rinde."],
				["buschiger Schwanz", "halten", "Er wirkt wie eine Balancierstange."],
				["Nagezähne", "nuss", "Sie sind hart und scharf wie ein Meißel."],
				["Stacheln", "feind", "Wer hineinbeißt, tut sich weh."],
				["lange Hinterbeine", "flucht", "Der Feldhase springt damit weit."],
			],
			"Zu jedem Merkmal gehört ein Nutzen.",
		),
		place(
			"boxes",
			"Igel oder Eichhörnchen?",
			"Zu welchem Steckbrief gehören die Karten?",
			[
				["igel", "Igel", "animal"],
				["horn", "Eichhörnchen", "animal"],
			],
			[
				["frisst Käfer und Schnecken", "igel", "Er sucht sein Futter am Boden."],
				["frisst Nüsse und Zapfen", "horn", "Dafür braucht man Nagezähne."],
				["nachts unterwegs", "igel", "Das andere Tier ist am Tag aktiv."],
				["am Tag unterwegs", "horn", "Der Igel kommt erst in der Dämmerung."],
				["schläft im Laub durch den Winter", "igel", "Er hält Winterschlaf."],
				["versteckt Vorräte", "horn", "Es wird auch im Winter wach und hat Hunger."],
			],
			"Zwei Tiere, zwei Lebensweisen.",
		),
		place(
			"rows",
			"Was hilft?",
			"Lege zu jeder Gefahr die passende Hilfe.",
			[
				["strasse", "Eine Straße trennt den Wald.", "tool"],
				["garten", "Der Garten ist ganz aufgeräumt.", "tool"],
				["feld", "Auf dem Feld fehlt jede Deckung.", "tool"],
				["auto", "Rehe laufen vor Autos.", "tool"],
			],
			[
				["Grünbrücke bauen", "strasse", "Darüber kommen Tiere sicher auf die andere Seite."],
				["Laubhaufen liegen lassen", "garten", "Dort findet der Igel Futter und Winterquartier."],
				["Hecken pflanzen", "feld", "Hecken bieten Schutz und Nahrung."],
				["am Schild Wildwechsel langsam fahren", "auto", "Wer langsam fährt, kann rechtzeitig bremsen."],
			],
			"So bekommen Wildtiere ihren Platz.",
		),
	],
	tips: [
		"Wo lebt das Eichhörnchen? Was braucht es dort?",
		"Wo schläft der Igel im Winter? Was frisst er?",
		"Zwei Seiten wollen Verschiedenes: Schutz und Nutzung.",
	],
	own: tap(
		"t2",
		"Welche zwei Dinge helfen dem Igel im Garten?",
		["Schotterfläche", "Reisighaufen", "kurz gemähter Rasen", "dichte Hecke"],
		[1, 3],
		"Hecke und Reisig bieten Verstecke und viele Insekten.",
		"Wo findet der Igel Käfer und ein Versteck?",
	),
	bonus: [
		choice(
			"unknown",
			"Ein Säugetier hat Schwimmhäute, ein wasserdichtes Fell und kräftige Nagezähne.\nWie lebt es?",
			"am Bach, es frisst Rinde und Pflanzen",
			[
				["am Bach, es frisst vor allem Fische", "Der Ort passt. Wer Fische fängt, braucht aber spitze Zähne."],
				["in Bäumen, es frisst Nüsse und Zapfen", "Die Zähne passen. Wozu dann Schwimmhäute?"],
				["unter der Erde, es frisst Würmer", "Schwimmhäute und Nagezähne passen nicht dazu."],
			],
			"Es ist der Biber. Schwimmhäute und Fell passen zum Wasser, Nagezähne zu Rinde und Zweigen.",
			"Schließ aus jedem Merkmal einzeln: Wozu Schwimmhäute? Wozu Nagezähne?",
		),
		choice(
			"weight",
			"Ein Igel wiegt im November 1000 g und im April nur noch 700 g. Er ist gesund.\nWie erklärst du das?",
			"Er lebte im Winterschlaf von seinem Fett.",
			[
				["Er hat im Winter seine Vorräte gefressen.", "Vorräte versteckt das Eichhörnchen. Der Igel schläft."],
				["Er hat über den Winter alle Stacheln verloren.", "Der Igel behält sein Stachelkleid."],
				["Er hat im Winter besonders viel gejagt.", "Im Winter gibt es kaum Käfer. Der Igel schläft dann."],
			],
			"Im Winterschlaf frisst der Igel nichts. Sein Körper zehrt vom Fett, das er sich im Herbst angefressen hat.",
			"Was macht der Igel zwischen November und April? Frisst er dabei?",
		),
	],
	again: "Die beiden Steckbriefe noch einmal lesen",
	jobs: [
		"Beschreibe Igel oder Eichhörnchen: Nahrung, zwei Körpermerkmale, Lebensweise.",
		"Nenne zwei Gefahren für Wildtiere und zwei Schutzmaßnahmen.",
	],
	starts: ["Der Igel frisst …", "Sein Körper passt dazu: …", "Im Winter …"],
	note: "Fünf Säugetiere am Waldrand entdeckt. Leise sein!",
};

const breeds: StudioLesson = {
	id: "b5-haustiere-zucht",
	picture: breeding,
	explore: {
		kind: "slide",
		from: "Wildtier",
		to: "heute",
		label: "Zeitreise",
		stops: [
			"Der *Wolf* lebt im Rudel. Menschen geht er aus dem Weg.",
			"Vor vielen tausend Jahren bleiben zutraulichere Wölfe in der Nähe der Menschen.",
			"Über viele Generationen wird daraus der *Haushund*.",
			"Heute gibt es sehr viele *Rassen*. Menschen haben sie gezüchtet.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Dackel und Schäferhund haben denselben Vorfahren. Reise in die Vergangenheit!",
	found: "Alle Hunde stammen vom *Wolf* ab.",
	pieces: [
		{
			title: "Domestizierung",
			text: "Über viele Generationen wurden aus Wildtieren Haustiere. Dieser lange Vorgang heißt *Domestizierung*.",
			chips: [
				[c("animal", "Wolf"), c("plain", "→"), c("animal", "Haushund")],
				[c("animal", "Wildschwein"), c("plain", "→"), c("animal", "Hausschwein")],
				[c("animal", "Auerochse"), c("plain", "→"), c("animal", "Hausrind")],
			],
		},
		{
			title: "Zähmen ist weniger",
			text: "Beim *Zähmen* gewöhnt sich ein einzelnes Tier an Menschen. Seine Jungen sind wieder wild.",
			chips: [
				[c("tool", "ein Tier", "Zähmung"), c("plain", "ein Leben lang")],
				[c("animal", "eine Tierart", "Domestizierung"), c("plain", "viele Generationen")],
			],
		},
		{
			title: "Züchtung",
			text: "Bei der *Züchtung* wählen Menschen Elterntiere mit gewünschten Merkmalen aus, zum Beispiel viel Milch oder eine feine Nase. So entstehen *Rassen*.",
			look: "3",
		},
		{
			title: "Nutzen und Kehrseite",
			text: "Nutztiere geben Nahrung, Wolle und Leder und pflegen Weiden. Züchtet man nur auf Leistung oder Aussehen, können Tiere krank werden.",
			chips: [
				[c("plant", "Milch, Eier, Wolle, Landschaftspflege", "Nutzen")],
				[c("body", "Atemnot, Gelenkprobleme", "Kehrseite")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Wer stammt von wem ab?",
			"Lege zu jedem Wildtier das passende Haustier.",
			[
				["wolf", "Wolf", "animal"],
				["schwein", "Wildschwein", "animal"],
				["ur", "Auerochse", "animal"],
				["kan", "Wildkaninchen", "animal"],
			],
			[
				["Haushund", "wolf", "Beide leben gern in einer Gruppe."],
				["Hausschwein", "schwein", "Durch Zucht wurde es heller und weniger behaart."],
				["Hausrind", "ur", "Beide haben Hörner und fressen Gras."],
				["Zwergkaninchen", "kan", "Beide haben lange Ohren und nagen gern."],
			],
			"Zu jedem Haustier gehört ein wilder Vorfahre.",
		),
		place(
			"boxes",
			"Zähmen, domestizieren, züchten",
			"Welches Wort passt?",
			[
				["z", "Zähmung", "tool"],
				["d", "Domestizierung", "animal"],
				["r", "Züchtung von Rassen", "plant"],
			],
			[
				["Eine junge Krähe wird zutraulich.", "z", "Es geht nur um dieses eine Tier."],
				["Aus Wölfen werden über viele Generationen Hunde.", "d", "Eine ganze Tierart verändert sich dauerhaft."],
				["Kühe mit viel Milch werden verpaart.", "r", "Menschen wählen die Elterntiere gezielt aus."],
				["Aus Auerochsen werden Hausrinder.", "d", "Aus einem Wildtier wird ein Haustier."],
				["Kleine Hunde werden ausgewählt: der Dackel entsteht.", "r", "So entsteht eine neue Rasse."],
			],
			"Drei Wörter, drei verschiedene Vorgänge.",
		),
		place(
			"boxes",
			"Nutzen oder Kehrseite?",
			"Was bringt die Zucht, was schadet den Tieren?",
			[
				["n", "Nutzen für Menschen", "plant"],
				["k", "Kehrseite für Tiere", "body"],
			],
			[
				["Wolle für Pullover", "n", "Schafe liefern diesen Rohstoff."],
				["Atemnot durch eine sehr kurze Nase", "k", "Hier leidet das Tier."],
				["Milch und Käse", "n", "Das sind Lebensmittel."],
				["Kranke Gelenke durch zu viel Gewicht", "k", "Hier leidet das Tier."],
				["Schafe halten Wiesen offen", "n", "Das nennt man Landschaftspflege."],
			],
			"Wer züchtet, trägt Verantwortung.",
		),
	],
	tips: [
		"Es dauert sehr lange und betrifft viele Tiere.",
		"Vergleiche Fell, Farbe und Scheu.",
		"Was bekommst du vom Schaf? Und was macht es auf der Wiese?",
	],
	own: tap(
		"t2",
		"Tipp die zwei Merkmale an, die Wolf und Hund gemeinsam haben.",
		["scheu gegenüber Menschen", "gute Nase", "viele Rassen", "kräftiges Raubtiergebiss"],
		[1, 3],
		"Gute Sinne und das Gebiss sind geblieben. Scheu ist der Wolf, viele Rassen hat der Hund.",
		"Ein Merkmal passt nur zum Wolf und eines nur zum Hund.",
	),
	bonus: [
		choice(
			"wool",
			"Hirte A lässt nur die Schafe mit der meisten Wolle Junge bekommen.\nHirte B schert alle seine Schafe besonders oft.\nWessen Lämmer haben nach vielen Jahren mehr Wolle?",
			"die von A, denn er wählt die Eltern aus",
			[
				["die von B, denn er schert öfter", "Scheren verändert nur das einzelne Schaf, nicht seine Lämmer."],
				["bei beiden, denn Wolle wächst immer nach", "Sie wächst nach, aber dadurch nicht dichter."],
				["bei keinem, denn Lämmer haben keine Wolle", "Auch Lämmer bekommen Wolle."],
			],
			"Züchtung heißt: Die passenden Eltern auswählen. Ihre Lämmer erben die dichte Wolle.",
			"Was bekommen Lämmer von ihren Eltern mit? Und was nicht?",
		),
		choice(
			"fox",
			"Forscher wählten bei Füchsen über viele Generationen immer die zutraulichsten Eltern aus. Heute sind schon die Welpen zutraulich.\nWas zeigt der Versuch?",
			"So kann eine Domestizierung beginnen.",
			[
				["So wird ein einzelner Fuchs gezähmt.", "Beim Zähmen wären die Jungen wieder scheu."],
				["So wird aus einem Fuchs ein Wolf.", "Es bleiben Füchse, nur sind sie zutraulicher."],
				["So verlernen Füchse das Jagen.", "Um das Jagen geht es in dem Versuch nicht."],
			],
			"Viele Generationen, gezielte Auswahl und zutrauliche Junge: So ähnlich wurde wohl auch aus dem Wolf der Hund.",
			"Es geht um viele Generationen, und schon die Welpen sind verändert. Ist das noch Zähmen?",
		),
	],
	again: "Den Vergleich von Wolf und Hund noch einmal lesen",
	jobs: [
		"Vergleiche Wolf und Hund. Was ist Domestizierung, was ist Züchtung?",
		"Nenne drei Vorteile der Nutztierhaltung und eine Kehrseite der Zucht.",
	],
	starts: ["Wolf und Hund haben beide …", "Der Wolf ist …, der Hund …", "Domestizierung bedeutet …"],
	note: "Schäferhund, Dackel und Co.: lauter Wolfsenkel!",
};

const cattle: StudioLesson = {
	id: "b5-nutztiere-haltung",
	picture: cowLife,
	explore: {
		kind: "finds",
		spots: [
			{ id: "maul", x: 214, y: 240, r: 42, label: "Maul des Rindes", ask: "Maul:", answer: "Breite *Mahlzähne* zerreiben Gras und Heu." },
			{ id: "magen", x: 344, y: 242, r: 52, label: "Bauch des Rindes", ask: "Bauch:", answer: "Der *Magen* hat vier Teile. Das Rind ist ein Wiederkäuer." },
			{ id: "klauen", x: 268, y: 360, r: 32, label: "Füße des Rindes", ask: "Füße:", answer: "Rinder laufen auf paarigen *Klauen*." },
			{ id: "herde", x: 622, y: 262, r: 60, label: "zwei Rinder im Hintergrund", ask: "Dahinter:", answer: "Rinder leben in einer *Herde* mit Rangordnung." },
		],
	},
	finalLook: "a1 b1 c1 d1",
	hook: "Was braucht ein Rind, damit es ihm gut geht? Sein Körper verrät es dir.",
	found: "Wer Körperbau und Lebensweise kennt, weiß, was *artgerecht* ist.",
	pieces: [
		{
			title: "Ein Wiederkäuer",
			text: "Das Rind schluckt Gras zuerst fast unzerkaut. Später kommt es zurück ins Maul und wird gründlich gekaut: *Wiederkäuen*.",
			chips: [
				[c("body", "Pansen"), c("body", "Netzmagen")],
				[c("body", "Blättermagen"), c("body", "Labmagen")],
			],
			look: "0 magen",
		},
		{
			title: "Aus dem Merkmal wird ein Bedürfnis",
			text: "Jedes Merkmal des Rindes sagt dir, was es im Stall und auf der Weide braucht.",
			chips: [
				[c("animal", "Wiederkäuer"), c("plain", "→"), c("plant", "Gras, Heu, Wasser")],
				[c("animal", "Herdentier"), c("plain", "→"), c("plant", "Artgenossen")],
				[c("animal", "ruht lange im Liegen"), c("plain", "→"), c("plant", "weicher Boden")],
			],
		},
		{
			title: "Artgerechte Haltung",
			text: "Dazu gehören auch Platz zum Gehen, frische Luft und Tageslicht. Das gilt genauso für andere Nutztiere wie *Legehennen*.",
			look: "a1 b1 c1 d1",
		},
		{
			title: "Dauernd angebunden",
			text: "In enger *Anbindehaltung* ohne Auslauf kann das Rind kaum gehen, sich nicht umdrehen und niemandem ausweichen.",
			look: "a0 b0 c0 d0",
		},
	],
	rounds: [
		tune(
			"Einen Stall einrichten",
			"Verändere den Stall, bis er zum Rind passt.",
			[
				{ id: "a", label: "Platz", stops: ["angebunden", "Laufstall"] },
				{ id: "b", label: "Boden", stops: ["hart", "Stroh"] },
				{ id: "c", label: "Futter", stops: ["nur Körner", "Heu und Gras"] },
				{ id: "d", label: "Gesellschaft", stops: ["allein", "Herde"] },
			],
			[0, 0, 0, 0],
			(s) =>
				s.every(Boolean)
					? "Dieser Stall passt zum Rind."
					: `Noch nicht passend: ${[[s[0], "Platz"], [s[1], "Boden"], [s[2], "Futter"], [s[3], "Gesellschaft"]].filter(([ok]) => !ok).map(([, name]) => name).join(", ")}.`,
			[
				["Es ist ein Wiederkäuer. Gib ihm das richtige Futter.", (s) => s[2] === 1, "Sein Magen ist für faserreiche Pflanzen gebaut."],
				["Es liegt viele Stunden am Tag. Mach den Boden weich.", (s) => s[1] === 1, "Worauf würdest du dich lieber legen?"],
				["Es ist ein Herdentier und will gehen. Ändere Platz und Gesellschaft.", (s) => s[0] === 1 && s[3] === 1, "Beides muss stimmen: frei gehen und andere Rinder treffen."],
			],
			"Aus dem engen Stall ist ein guter Laufstall geworden.",
		),
		place(
			"steps",
			"Der Weg des Grases",
			"Bring das Wiederkäuen in die richtige Reihenfolge.",
			[
				["s1", "zuerst", "plant"],
				["s2", "dann", "body"],
				["s3", "danach", "body"],
				["s4", "zum Schluss", "body"],
			],
			[
				["Gras abrupfen und schlucken", "s1", "Am Anfang steht das Fressen auf der Weide."],
				["im Pansen einweichen", "s2", "Das Gras wird zuerst im großen Pansen gesammelt."],
				["im Maul noch einmal kauen", "s3", "Beim Ruhen kommt das eingeweichte Gras zurück."],
				["im Labmagen verdauen", "s4", "Das ist der letzte der vier Mägen."],
			],
			"Deshalb liegt das Rind so lange da und kaut.",
		),
		mark(
			"notes",
			"Wie geht es den Legehennen?",
			"Welche drei Beobachtungen sprechen für eine gute Haltung?",
			[
				["Die Hennen können nach draußen.", "Auslauf passt zu ihrem Verhalten.", true],
				["Es ist den ganzen Tag dunkel.", "Tiere brauchen Tageslicht."],
				["Sie scharren im Sand.", "So können sie sich beschäftigen.", true],
				["Sie stehen dicht gedrängt.", "Dann kann keine Henne ausweichen."],
				["Es gibt Platz zum Ausweichen.", "Das verhindert Streit.", true],
			],
			"Artgerecht heißt: Das Tier darf sich natürlich verhalten.",
		),
	],
	tips: [
		"Denk an Herde, Wiederkäuen und langes Liegen.",
		"Wie zerkleinert man harte Halme?",
		"Was brauchen Tiere, um sich natürlich zu verhalten?",
	],
	own: tap(
		"t2",
		"Welche zwei Bedürfnisse verletzt eine dauerhafte Anbindehaltung?",
		["Bewegung", "Trinken", "freier Kontakt zu Artgenossen", "Verdauen"],
		[0, 2],
		"Angebunden kann das Rind weder gehen noch andere Tiere frei aufsuchen.",
		"Was kann ein Rind an einer kurzen Kette nicht mehr tun?",
	),
	bonus: [
		tap(
			"hens",
			"Wilde Hühner schlafen auf Ästen, scharren nach Futter und baden im Staub.\nWelche drei Dinge gehören deshalb in einen Hühnerstall?",
			["Sitzstangen", "ein Teich", "lockere Streu", "ein Sandbad", "ein glatter, leerer Boden"],
			[0, 2, 3],
			"Zu jedem Verhalten gehört etwas im Stall: Stangen zum Schlafen, Streu zum Scharren, Sand zum Baden.",
			"Such zu jedem Verhalten etwas Passendes: schlafen, scharren, baden.",
		),
		choice(
			"lying",
			"Gesunde Kühe liegen am Tag etwa 12 Stunden.\nIn einem Stall liegen sie nur 7 Stunden und stehen viel herum.\nWas prüfst du zuerst?",
			"ob der Liegeplatz weich und groß genug ist",
			[
				["ob die Kühe zu viel Heu bekommen", "Heu ist gutes Futter und hält nicht vom Liegen ab."],
				["ob die Kühe zu viel Auslauf haben", "Auslauf tut ihnen gut."],
				["ob die Kühe oft genug gebürstet werden", "Das mögen Kühe gern. Zum Liegen brauchen sie etwas anderes."],
			],
			"Auf hartem oder engem Boden legen sich Kühe ungern hin. Ihr Verhalten verrät, was im Stall nicht stimmt.",
			"Wo legst du dich lieber hin: auf Beton oder auf Stroh?",
		),
	],
	again: "Den Steckbrief des Hausrinds noch einmal lesen",
	jobs: [
		"Beschreibe Körperbau und Lebensweise des Rinds. Leite vier Bedürfnisse ab.",
		"Beurteile: dauerhaft angebunden oder Laufstall mit Weide?",
	],
	starts: ["Das Rind hat …", "Es lebt …", "Deshalb braucht es …"],
	note: "Laufstall, Stroh, Heu und eine Herde. So passt es!",
};

const pets: StudioLesson = {
	id: "b5-heimtiere-verantwortung",
	picture: rabbits,
	explore: {
		kind: "finds",
		spots: [
			{ id: "platz", x: 146, y: 268, r: 62, label: "enger Gitterkäfig", ask: "Käfig:", answer: "Weg damit! Kaninchen brauchen *Platz* zum Hoppeln." },
			{ id: "partner", x: 330, y: 318, r: 46, label: "erster freier Platz", ask: "Allein?", answer: "Ein *Artgenosse* muss dazu. Kaninchen sind gesellig." },
			{ id: "heu", x: 460, y: 336, r: 46, label: "zweiter freier Platz", ask: "Futter:", answer: "*Heu und Zweige* nutzen die Zähne ab, die ständig wachsen." },
			{ id: "haus", x: 646, y: 266, r: 50, label: "dritter freier Platz", ask: "Ruhe:", answer: "Im *Versteck* fühlen sie sich sicher." },
		],
	},
	finalLook: "0 platz partner heu haus",
	hook: "Diesem Kaninchen geht es nicht gut. Tipp an, was sich ändern muss!",
	found: "*Artgerecht* heißt: Das Tier kann leben, wie es seiner Art entspricht.",
	pieces: [
		{
			title: "Mitgeschöpfe",
			text: "Tiere fühlen Schmerz und Angst. Wer ein *Heimtier* hält, übernimmt Verantwortung, jeden Tag und viele Jahre lang.",
			look: "0 platz haus heu partner",
		},
		{
			title: "Nie allein",
			text: "Kaninchen und Meerschweinchen sind *gesellige Tiere*. Sie werden mindestens zu zweit gehalten und brauchen viel mehr Platz als einen Käfig.",
			look: "0 platz partner",
		},
		{
			title: "Katze und Hund",
			text: "Jede Tierart hat eigene Bedürfnisse.",
			chips: [
				[c("animal", "Katze"), c("plant", "klettern, kratzen, sich zurückziehen")],
				[c("animal", "Hund"), c("plant", "täglicher Auslauf, Erziehung, Familienanschluss")],
			],
		},
		{
			title: "Vor dem Kauf",
			text: "Prüf sachlich, ob ein Tier zu euch passt. Das niedliche Gesicht reicht nicht als Grund.",
			chips: [
				[c("tool", "Zeit"), c("tool", "Platz"), c("tool", "Kosten")],
				[c("tool", "Betreuung im Urlaub"), c("tool", "Lebenserwartung")],
			],
		},
	],
	rounds: [
		talk(
			"Malik will ein Kaninchen",
			"Du bist Romy. Hilf Malik, ehrlich zu prüfen.",
			"malik",
			"romy",
			[
				[
					"Ich kaufe heute ein Kaninchen! Es ist so süß.",
					[
						["Super, nimm gleich das kleinste!", "Süß allein ist kein gutes Kriterium."],
						["Warte! Hast du jeden Tag Zeit dafür?", "Du fragst nach einem sachlichen Kriterium.", true],
					],
				],
				[
					"Ja, nach den Hausaufgaben. Ein Käfig passt neben mein Bett.",
					[
						["Ein Käfig ist zu eng. Und es braucht einen Partner.", "Platz und Artgenossen gehören dazu.", true],
						["Prima, dann ist ja alles klar.", "Im engen Käfig allein leidet es."],
					],
				],
				[
					"Zwei Kaninchen? Und wer füttert sie im Urlaub?",
					[
						["Sie können zwei Wochen hungern.", "Das wäre Tierquälerei."],
						["Das klären wir vorher. Und die Tierarztkosten auch.", "So planst du verantwortungsvoll.", true],
					],
				],
			],
			"Gut, ich rede erst mit meinen Eltern.",
			"Ihr habt an Zeit, Platz, Partner, Urlaub und Kosten gedacht.",
		),
		place(
			"boxes",
			"Artgerecht oder nicht?",
			"Beurteile diese Haltungen.",
			[
				["ja", "artgerecht", "plant"],
				["nein", "nicht artgerecht", "body"],
			],
			[
				["zwei Kaninchen im großen Gehege", "ja", "Partner und Platz sind da."],
				["ein Meerschweinchen allein", "nein", "Meerschweinchen brauchen Artgenossen."],
				["Katze mit Kratzbaum und Rückzugsort", "ja", "Sie kann klettern, kratzen und ruhen."],
				["Hund den ganzen Tag allein in der Wohnung", "nein", "Ihm fehlen Auslauf und Familie."],
				["Kaninchen nur mit Weichfutter", "nein", "Die Zähne nutzen sich nicht ab."],
			],
			"Du schaust auf das Tier, nicht nur auf das Aussehen.",
		),
		place(
			"rows",
			"Warum braucht es das?",
			"Lege zu jedem Bedürfnis den Grund.",
			[
				["heu", "Heu und Zweige", "plant"],
				["partner", "ein Artgenosse", "animal"],
				["versteck", "ein Häuschen", "tool"],
				["platz", "ein großes Gehege", "plant"],
			],
			[
				["Die Zähne wachsen ein Leben lang nach.", "heu", "Was nutzt Zähne ab?"],
				["Kaninchen sind gesellig.", "partner", "Gesellig heißt: gern mit anderen zusammen."],
				["Sie ziehen sich bei Angst zurück.", "versteck", "Wo würdest du dich verstecken?"],
				["Sie wollen hoppeln und sich aufrichten.", "platz", "Dafür ist es im Käfig zu eng."],
			],
			"Jedes Bedürfnis hat einen biologischen Grund.",
		),
	],
	tips: [
		"Leben Kaninchen in der Natur allein oder in Gruppen?",
		"Was passiert mit Zähnen, die immer weiterwachsen?",
		"Ein Hund braucht jeden Tag Zeit. Und im Urlaub?",
	],
	own: tap(
		"t2",
		"Welche zwei Fragen gehören auf die Checkliste vor dem Kauf?",
		["Wer versorgt das Tier in den Ferien?", "Welche Farbe passt zu meinem Zimmer?", "Können wir den Tierarzt bezahlen?", "Bekomme ich dafür viele Likes?"],
		[0, 2],
		"Betreuung und Kosten sind sachliche Kriterien.",
		"Es geht um das Wohl des Tieres und nicht um dein Zimmer oder um Likes.",
	),
	bonus: [
		choice(
			"hamster",
			"Goldhamster leben in der Natur allein in ihrem Bau. Tom hält einen Goldhamster.\nMia sagt: „Du brauchst zwei. Kaninchen darf man auch nie allein halten!“\nHat Mia recht?",
			"Nein, Hamster sind Einzelgänger.",
			[
				["Ja, jedes Tier braucht einen Partner.", "Schau, wie Goldhamster in der Natur leben."],
				["Nein, kleine Tiere fühlen nichts.", "Auch kleine Tiere fühlen Schmerz und Angst."],
				["Ja, Hamster sind kleine Kaninchen.", "Es sind verschiedene Tierarten mit verschiedenen Bedürfnissen."],
			],
			"Artgerecht heißt nicht für jede Art dasselbe. Zwei Goldhamster in einem Gehege würden kämpfen.",
			"Artgerecht heißt: so, wie es zur Lebensweise dieser Tierart passt.",
		),
		type(
			"costs",
			"Zwei Kaninchen kosten im Monat 50 € für Futter und Einstreu.\nDazu kommen im Jahr zwei Besuche beim Tierarzt für je 60 €.\nWie viel Euro sind das in einem Jahr?",
			["720", "720 €", "720 Euro", "720€"],
			"12 · 50 € = 600 €, dazu 2 · 60 € = 120 €. Zusammen sind das 720 €, und das viele Jahre lang.",
			"Ein Jahr hat 12 Monate. Zähl dann beide Besuche beim Tierarzt dazu.",
		),
	],
	again: "Die Haltungen A und B noch einmal lesen",
	jobs: [
		"Beurteile Haltung A und B mit vier Kriterien.",
		"Schreib eine Checkliste mit vier Fragen vor dem Kauf und begründe sie.",
	],
	starts: ["Haltung A ist …, weil …", "In Haltung B …", "Wichtig ist auch …"],
	note: "Zu zweit, mit Platz, Heu und Häuschen. Viel besser!",
};

const organsOfPlants: StudioLesson = {
	id: "b5-bluetenpflanzen-bau",
	picture: plantOrgans,
	explore: {
		kind: "finds",
		spots: [
			{ id: "wurzel", x: 400, y: 350, r: 38, label: "Teil in der Erde", ask: "In der Erde:", answer: "Die *Wurzel* hält fest und nimmt Wasser auf." },
			{ id: "spross", x: 398, y: 262, r: 30, label: "Stängel über der Erde", ask: "Der Stängel:", answer: "Die *Sprossachse* trägt die Blätter und leitet Stoffe." },
			{ id: "blatt", x: 494, y: 236, r: 36, label: "grünes Blatt rechts", ask: "Grün im Licht:", answer: "Das *Laubblatt* bildet mit Licht Nährstoffe." },
			{ id: "bluete", x: 412, y: 150, r: 32, label: "weiße Teile oben", ask: "Weiß und auffällig:", answer: "Die *Blüte* dient der Fortpflanzung." },
		],
	},
	finalLook: "0 wurzel spross blatt bluete",
	hook: "Eine Ackerbohne, von der Wurzel bis zur Spitze. Was macht welcher Teil?",
	found: "Vier *Pflanzenorgane*, vier Aufgaben. Auch Pflanzen haben Organe.",
	pieces: [
		{
			title: "Derselbe Bauplan",
			text: "Gänseblümchen, Tulpe und Apfelbaum sehen verschieden aus. Alle haben denselben *Grundbauplan* aus vier Organen.",
			chips: [
				[c("animal", "Blüte"), c("plant", "Laubblatt")],
				[c("tool", "Sprossachse"), c("body", "Wurzel")],
			],
		},
		{
			title: "Unten: Wurzel und Sprossachse",
			text: "Die *Wurzel* nimmt Wasser und Mineralsalze auf. Die *Sprossachse*, also Stängel oder Stamm, leitet beides nach oben und verteilt Nährstoffe.",
			look: "0 wurzel spross",
		},
		{
			title: "Oben: Laubblatt und Blüte",
			text: "Aus Licht, Wasser und Kohlenstoffdioxid bilden *Laubblätter* Nährstoffe wie Zucker. Aus *Blüten* werden Samen und Früchte.",
			look: "0 blatt bluete",
		},
		{
			title: "Arbeitsteilung",
			text: "Kein Organ kann alles allein. Das ist wie bei Herz, Lunge und Magen in deinem Körper: *Arbeitsteilung*.",
			chips: [
				[c("body", "Herz, Lunge, Magen", "Mensch")],
				[c("plant", "Wurzel, Sprossachse, Laubblatt, Blüte", "Pflanze")],
			],
		},
	],
	rounds: [
		spot(
			"Wer macht das?",
			"Tipp das Organ an, das diese Aufgabe hat.",
			"0",
			[
				["wurzel", 400, 350, "Teil in der Erde", 38],
				["spross", 398, 262, "Stängel über der Erde", 30],
				["blatt", 494, 236, "grünes Blatt rechts", 36],
				["bluete", 412, 150, "weiße Teile oben", 32],
			],
			[
				["Ich halte die Pflanze im Boden fest.", "wurzel", "Such unter der Erde."],
				["Aus mir werden Samen und Früchte.", "bluete", "Such den auffälligen, hellen Teil."],
				["Ich fange das Licht ein.", "blatt", "Such eine große grüne Fläche."],
				["Ich leite Wasser nach oben.", "spross", "Such die Verbindung zwischen Wurzel und Blättern."],
			],
			"Alle vier Organe sind gefunden.",
		),
		place(
			"boxes",
			"Karten für vier Organe",
			"Zu welchem Organ gehört die Karte?",
			[
				["w", "Wurzel", "body"],
				["s", "Sprossachse", "tool"],
				["l", "Laubblatt", "plant"],
				["b", "Blüte", "animal"],
			],
			[
				["nimmt Mineralsalze auf", "w", "Mineralsalze sind im Boden."],
				["hebt die Blätter ins Licht", "s", "Welcher Teil trägt die Blätter?"],
				["bildet Zucker", "l", "Dafür braucht es Licht."],
				["lockt Insekten an", "b", "Welcher Teil fällt auf?"],
				["verankert die Pflanze", "w", "Welcher Teil steckt in der Erde?"],
				["hat Leitungsbahnen von unten nach oben", "s", "Welcher Teil verbindet unten und oben?"],
			],
			"Vier Spezialisten in einer Pflanze.",
		),
		mixer(
			"Haben Pflanzen Organe?",
			"Jemand sagt: „Nur Tiere haben Organe.“ Widerlege das.",
			null,
			[
				[
					"Ein Organ ist",
					[
						["ein Körperteil mit einer besonderen Aufgabe.", "Das gilt für Tiere und Pflanzen.", true],
						["immer rot und weich.", "Aussehen macht kein Organ."],
					],
				],
				[
					"Bei der Pflanze sind das",
					[
						["Herz und Lunge.", "Die gibt es nur bei Tieren und Menschen."],
						["Wurzel, Sprossachse, Laubblatt und Blüte.", "Jedes davon hat seine Aufgabe.", true],
					],
				],
				[
					"Ein abgeschnittenes Blatt",
					[
						["lebt nicht lange allein.", "Ihm fehlen Wasser und Halt.", true],
						["lebt einfach weiter.", "Ohne Wurzel bekommt es kein Wasser."],
					],
				],
			],
			"Arbeitsteilung gibt es bei Mensch und Pflanze.",
		),
	],
	tips: [
		"Zähl von unten nach oben.",
		"Welches Organ steckt in der Erde?",
		"Die Sprossachse hat zwei Aufgaben: tragen und leiten.",
	],
	own: choice(
		"t1",
		"Du isst eine Karotte. Welches Pflanzenorgan ist das?",
		"Wurzel",
		[
			["Blüte", "Aus der Blüte entstehen Samen und Früchte."],
			["Laubblatt", "Das Laubblatt ist das Grün oben an der Karotte."],
		],
		"Die Karotte ist eine dicke Wurzel. Sie speichert Nährstoffe.",
		"Welcher Teil der Pflanze wächst unter der Erde?",
	),
	bonus: [
		tap(
			"leaves",
			"Gemüse kann von jedem Pflanzenorgan stammen.\nBei welchen zwei Gemüsen isst du Laubblätter?",
			["Karotte", "Spinat", "Spargel", "Kopfsalat", "Tomate"],
			[1, 3],
			"Die Karotte ist eine Wurzel und der Spargel eine Sprossachse. Die Tomate ist eine Frucht und entsteht aus der Blüte.",
			"Denk an die ganze Pflanze: Was wächst unten, was ist ein Stängel, was entsteht aus einer Blüte?",
		),
		choice(
			"ink",
			"Romy schneidet eine weiße Tulpe ab und stellt sie in blau gefärbtes Wasser. Am nächsten Tag ist die Blüte bläulich.\nWas zeigt der Versuch?",
			"Die Sprossachse leitet Wasser.",
			[
				["Die Wurzel nimmt die Farbe auf.", "Die abgeschnittene Tulpe hat keine Wurzel mehr."],
				["Die Blüte bildet nachts blaue Farbe.", "Ohne gefärbtes Wasser bliebe die Tulpe weiß."],
				["Die Blätter fangen blaues Licht ein.", "Die Farbe kommt aus dem Wasser und nicht vom Licht."],
			],
			"Die Farbe reist mit dem Wasser durch die Leitungsbahnen im Stängel bis in die Blüte.",
			"Woher kommt die blaue Farbe? Und welches Organ liegt zwischen Wasser und Blüte?",
		),
	],
	again: "Den Grundbauplan noch einmal lesen",
	jobs: [
		"Nenne die vier Organe einer Blütenpflanze und ihre Hauptaufgabe.",
		"Widerlege die Schüleraussage und erkläre die Arbeitsteilung bei Mensch und Pflanze.",
	],
	starts: ["Die Wurzel …", "Die Sprossachse …", "Das Laubblatt …", "Die Blüte …"],
	note: "Wurzel, Sprossachse, Laubblatt, Blüte: ein gutes Team.",
};

const blossoms: StudioLesson = {
	id: "b5-bluete-vielfalt",
	picture: flower,
	explore: {
		kind: "slide",
		from: "außen",
		to: "innen",
		label: "Teil der Blüte",
		stops: [
			"Ganz außen: Grüne *Kelchblätter* schützen die Knospe.",
			"Dann kommen weiße *Kronblätter*. Sie locken Insekten an.",
			"Weiter innen: *Staubblätter* mit Blütenstaub. Das ist der männliche Teil.",
			"In der Mitte: der *Stempel*. Das ist der weibliche Teil.",
		],
		goal: 3,
	},
	finalLook: "4",
	hook: "Eine Kirschblüte, in der Mitte aufgeschnitten. Wandere von außen nach innen!",
	found: "Kelch, Krone, Staubblätter, Stempel: So ist die *Kirschblüte* gebaut.",
	pieces: [
		{
			title: "Das Staubblatt",
			text: "Ein *Staubblatt* besteht aus dem dünnen Staubfaden und dem gelben *Staubbeutel*. Darin entsteht der Blütenstaub.",
			look: "2",
		},
		{
			title: "Der Stempel",
			text: "Der *Stempel* hat drei Teile. Im Fruchtknoten liegen die Samenanlagen.",
			chips: [
				[c("plant", "Narbe", "oben, oft klebrig")],
				[c("plant", "Griffel", "Mitte")],
				[c("plant", "Fruchtknoten", "unten, mit Samenanlagen")],
			],
			look: "3",
		},
		{
			title: "Blüten das ganze Jahr",
			text: "Das *Schneeglöckchen* blüht schon im Februar oder März. Es nutzt Nährstoffe aus seiner *Zwiebel*. Margerite und Klee blühen im Sommer.",
			picture: seasons,
		},
		{
			title: "Vielfalt schützen",
			text: "Viele verschiedene Blüten ernähren viele Insekten. Diese *Biodiversität* braucht Schutz: Seltene Wildblumen bleiben stehen.",
			chips: [
				[c("plant", "viele Blüten"), c("plain", "→"), c("animal", "viele Insekten"), c("plain", "→"), c("animal", "viele Vögel")],
			],
		},
	],
	rounds: [
		spot(
			"Teile der Kirschblüte",
			"Tipp den gesuchten Teil an.",
			"4",
			[
				["kelch", 506, 318, "grünes Blatt außen", 30],
				["krone", 556, 240, "weißes Blatt", 36],
				["staub", 488, 136, "gelbe Köpfchen", 34],
				["narbe", 400, 136, "oberes Ende in der Mitte", 28],
				["knoten", 400, 316, "dicker unterer Teil in der Mitte", 28],
			],
			[
				["ein Kronblatt", "krone", "Kronblätter sind groß, weiß und auffällig."],
				["die Narbe", "narbe", "Sie ist das obere Ende des Stempels."],
				["ein Kelchblatt", "kelch", "Kelchblätter sind grün und sitzen außen."],
				["die Staubbeutel", "staub", "Sie sind gelb und voller Blütenstaub."],
				["der Fruchtknoten", "knoten", "Er ist der dicke untere Teil des Stempels."],
			],
			"Du kennst jeden Teil der Blüte.",
		),
		place(
			"rows",
			"Teil und Aufgabe",
			"Lege zu jeder Aufgabe den passenden Blütenteil.",
			[
				["schutz", "schützt die Knospe", "plant"],
				["lock", "lockt Insekten an", "animal"],
				["staub", "bildet den Blütenstaub", "light"],
				["samen", "enthält die Samenanlagen", "plant"],
				["fang", "nimmt den Blütenstaub auf", "plant"],
			],
			[
				["Kelchblatt", "schutz", "Es umschließt die geschlossene Blüte."],
				["Kronblatt", "lock", "Es ist groß und auffällig gefärbt."],
				["Staubblatt", "staub", "Der Name verrät es schon."],
				["Fruchtknoten", "samen", "Aus ihm wird später die Kirsche."],
				["Narbe", "fang", "Sie ist oft klebrig."],
			],
			"Jeder Teil hilft, dass neue Samen entstehen.",
		),
		mixer(
			"Warum so früh?",
			"Erkläre, warum das Schneeglöckchen im kalten Frühjahr blühen kann.",
			null,
			[
				[
					"Seine Nährstoffe kommen",
					[
						["aus der Zwiebel im Boden.", "Dort hat es sie im Vorjahr gespeichert.", true],
						["aus dem Schnee.", "Schnee besteht nur aus Wasser."],
					],
				],
				[
					"Es bekommt viel Licht, weil die Bäume",
					[
						["schon dichte Blätter haben.", "Im März sind sie noch kahl."],
						["noch keine Blätter haben.", "Bis zum Boden scheint die Sonne.", true],
					],
				],
				[
					"Für frühe Insekten ist es",
					[
						["eine wichtige Nahrung.", "Im März blüht sonst noch wenig.", true],
						["ein Winterquartier.", "In einer Blüte überwintern sie nicht."],
					],
				],
			],
			"Der Speicher unter der Erde gibt ihm Vorsprung.",
		),
	],
	tips: [
		"Denk an die Mitte der Blüte, von oben nach unten.",
		"Welcher Teil liegt ganz außen und ist grün?",
		"Insekten brauchen vom Frühling bis zum Herbst Futter.",
	],
	own: choice(
		"petal",
		"Welche Teile der Kirschblüte locken Insekten an?",
		"die Kronblätter",
		[
			["die Kelchblätter", "Sie sind grün und schützen die Knospe."],
			["die Fruchtknoten", "Sie sitzen tief in der Mitte und enthalten die Samenanlagen."],
		],
		"Die weißen Kronblätter leuchten weit. Der süße Nektar lockt zusätzlich.",
		"Bei der Kirsche sind diese Teile weiß und fallen von Weitem auf.",
	),
	bonus: [
		choice(
			"t1",
			"Du isst eine Kirsche. Aus welchem Blütenteil ist sie entstanden?",
			"aus dem Fruchtknoten",
			[
				["aus einem Kronblatt", "Kronblätter welken und fallen ab."],
				["aus einem Staubblatt", "Staubblätter bilden nur den Blütenstaub."],
			],
			"Im Fruchtknoten liegen die Samenanlagen. Er wächst nach der Bestäubung zur Frucht.",
			"In einer Kirsche steckt ein Kern mit dem Samen. In welchem Blütenteil liegen die Samenanlagen?",
		),
		choice(
			"gap",
			"Auf einer Wiese blühen nur zwei Arten:\nSchneeglöckchen im Februar und März\nWilde Möhren von Juni bis September\nWelche Pflanze hilft den Insekten dort am meisten?",
			"Löwenzahn, er blüht im April und Mai",
			[
				["Krokus, er blüht im Februar und März", "Dann blüht schon das Schneeglöckchen."],
				["Königskerze, sie blüht ab Juli", "Im Juli blühen schon die Wilden Möhren."],
			],
			"Im April und Mai blüht dort sonst nichts. Der Löwenzahn schließt diese Lücke.",
			"Zähl die Monate von Februar bis September auf. In welchen blüht dort nichts?",
		),
	],
	again: "Die Untersuchung der zwei Blüten noch einmal lesen",
	jobs: [
		"Beschreibe die Kirschblüte von außen nach innen mit den Aufgaben.",
		"Warum blüht das Schneeglöckchen so früh? Warum bleiben Wildblumen stehen?",
	],
	starts: ["Ganz außen sitzen …", "Danach folgen …", "In der Mitte …"],
	note: "Kirschblüte: fünf Kelchblätter, fünf Kronblätter, in der Mitte ein Stempel.",
};

const crops: StudioLesson = {
	id: "b5-wild-kulturpflanzen",
	picture: cabbage,
	explore: {
		kind: "choose",
		options: [
			{ text: "Pflanzen mit dichtem Blattkopf", say: "Über viele Jahre entsteht der *Weißkohl* mit einem festen Kopf aus Blättern." },
			{ text: "Pflanzen mit dickem Stängel", say: "Es entsteht der *Kohlrabi*. Seine Knolle ist eine verdickte Sprossachse." },
			{ text: "Pflanzen mit dichtem Blütenstand", say: "Es entsteht der *Blumenkohl*. Du isst seinen verdickten Blütenstand." },
			{ text: "Pflanzen mit krausen Blättern", say: "Es entsteht der *Grünkohl* mit seinen krausen Blättern." },
		],
	},
	finalLook: "alle",
	hook: "Aus diesem bitteren Wildkohl wird Gemüse. Welche Pflanzen säst du immer wieder aus?",
	found: "Aus einer *Wildpflanze* wurden durch Auswahl viele *Kulturpflanzen*.",
	pieces: [
		{
			title: "So geht Züchtung",
			text: "Menschen säten immer die Pflanzen weiter aus, die ihnen am besten passten. Nach vielen Generationen war daraus eine *Kulturpflanze* geworden.",
			chips: [
				[c("plant", "größere Früchte"), c("plant", "weniger bitter")],
				[c("plant", "weniger Stacheln"), c("plant", "mehr Ertrag")],
			],
		},
		{
			title: "Weizen",
			text: "Körner von *Wildgräsern* sind klein und fallen leicht aus. Beim *Kulturweizen* sind sie dick und bleiben bis zur Ernte in der Ähre.",
			picture: wheatThenNow,
		},
		{
			title: "Nutzen und Preis",
			text: "Kulturpflanzen ernähren Milliarden Menschen. Dafür haben viele Sorten *Abwehrkräfte* verloren und brauchen Pflege.",
			chips: [
				[c("light", "hoher Ertrag", "Nutzen")],
				[c("body", "anfällig für Schädlinge und Trockenheit", "Preis")],
			],
		},
		{
			title: "Alte Sorten bewahren",
			text: "Wildpflanzen und alte *Landsorten* sind oft robust. Mit ihnen kann man später wieder widerstandsfähige Pflanzen züchten.",
			chips: [
				[c("tool", "robuste Landsorte"), c("plain", "+"), c("light", "ertragreiche Sorte")],
				[c("plain", "→"), c("plant", "neue, widerstandsfähige Sorte")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Was wurde vergrößert?",
			"Welcher Teil des Wildkohls wurde besonders gezüchtet?",
			[
				["weiss", "Weißkohl", "plant"],
				["rabi", "Kohlrabi", "plant"],
				["blume", "Blumenkohl", "plant"],
				["gruen", "Grünkohl", "plant"],
			],
			[
				["fester Kopf aus Blättern", "weiss", "Schneidest du ihn auf, siehst du viele Schichten Blätter."],
				["dicke Sprossachse", "rabi", "Die Knolle sitzt über der Erde am Stängel."],
				["dicker Blütenstand", "blume", "Der Name hilft dir."],
				["krause Blätter", "gruen", "Er bildet keinen Kopf."],
			],
			"Vier Gemüse, ein Vorfahre.",
		),
		place(
			"steps",
			"Eine neue Sorte züchten",
			"Bring die Schritte in die richtige Reihenfolge.",
			[
				["s1", "Schritt 1", "plant"],
				["s2", "Schritt 2", "plant"],
				["s3", "Schritt 3", "plant"],
				["s4", "Schritt 4", "plant"],
			],
			[
				["viele Pflanzen anbauen und vergleichen", "s1", "Zum Auswählen brauchst du erst eine Auswahl."],
				["die Pflanze mit den größten Körnern wählen", "s2", "Das geht erst nach dem Vergleichen."],
				["ihre Samen wieder aussäen", "s3", "Dafür musst du schon gewählt haben."],
				["viele Jahre lang wiederholen", "s4", "Eine neue Sorte entsteht nicht in einem Jahr."],
			],
			"Geduld gehört zur Züchtung.",
		),
		place(
			"boxes",
			"Wild oder gezüchtet?",
			"Welche Merkmale passen wohin?",
			[
				["w", "Wildpflanze", "tool"],
				["k", "Kulturpflanze", "plant"],
			],
			[
				["kleiner, herber Apfel", "w", "Süß und groß wurde er erst durch Zucht."],
				["große, saftige Früchte", "k", "Darauf haben Menschen lange gezüchtet."],
				["Körner fallen leicht aus", "w", "So verbreitet sich das Gras von selbst."],
				["Körner bleiben in der Ähre", "k", "Das ist praktisch für die Ernte."],
				["braucht viel Pflege", "k", "Viele Abwehrkräfte gingen verloren."],
				["schützt sich mit Bitterstoffen", "w", "Das hält Tiere vom Fressen ab."],
			],
			"Zucht bringt Ertrag, kostet aber Abwehrkräfte.",
		),
	],
	tips: [
		"Was ist für die Ernte praktisch?",
		"Die Knolle wächst über der Erde am Stängel.",
		"Bitterstoffe und Stacheln schützen eine Pflanze. Was, wenn sie fehlen?",
	],
	own: choice(
		"t3",
		"Du willst besonders süße Erdbeeren züchten. Welche Samen säst du aus?",
		"die von den süßesten Erdbeeren",
		[
			["die von den größten Blättern", "Du willst süße Früchte, keine großen Blätter."],
			["irgendwelche", "Ohne Auswahl keine Züchtung."],
		],
		"Züchtung bedeutet gezielte Auswahl nach dem gewünschten Merkmal.",
		"Welches Merkmal sollen die neuen Pflanzen bekommen?",
	),
	bonus: [
		choice(
			"t1",
			"Warum ist es für Wildgras gut, wenn die Körner leicht ausfallen?",
			"So verbreitet es seine Samen.",
			[
				["So lässt es sich besser ernten.", "Für die Ernte ist das gerade schlecht."],
				["So werden die Körner größer.", "Das Ausfallen macht sie nicht größer."],
			],
			"Was der Wildpflanze hilft, stört den Menschen beim Ernten.",
			"Denk nicht an den Menschen, sondern an die Pflanze: Was soll aus ihren Körnern werden?",
		),
		choice(
			"broccoli",
			"Bleibt Brokkoli zu lange auf dem Beet, öffnen sich daran viele kleine gelbe Blüten.\nWelchen Teil des Wildkohls haben Menschen beim Brokkoli vergrößert?",
			"den Blütenstand",
			[
				["die Laubblätter", "Die Blätter sind beim Weißkohl und beim Grünkohl vergrößert."],
				["die Sprossachse", "Die dicke Sprossachse gehört zum Kohlrabi."],
				["die Wurzel", "Aus einer Wurzel öffnen sich keine Blüten."],
			],
			"Die grünen Röschen sind lauter Knospen. Der Brokkoli ist also ein naher Verwandter des Blumenkohls.",
			"Die grünen Röschen werden zu Blüten. Bei welcher Kohlsorte ist derselbe Teil verdickt?",
		),
	],
	again: "Den Vergleich von Kohl und Weizen noch einmal lesen",
	jobs: [
		"Beschreibe an Kohl oder Weizen, was Menschen durch Züchtung verändert haben.",
		"Warum sollen wir Wildpflanzen und alte Landsorten erhalten?",
	],
	starts: ["Der Wildkohl …", "Beim Kohlrabi wurde …", "Menschen wählten …"],
	note: "Ein Wildkohl, vier Gemüse. Verrückt!",
};

const FIELD_TARGETS: [string, number, number, string, number][] = [
	["weizen", 70, 110, "erster Halm von links", 46],
	["roggen", 196, 110, "zweiter Halm von links", 46],
	["gerste", 326, 110, "dritter Halm von links", 46],
	["hafer", 458, 110, "vierter Halm von links", 46],
	["mais", 602, 180, "Pflanze mit gelbem Kolben", 44],
	["kartoffel", 712, 366, "Knollen in der Erde", 40],
];
const FIELD_FACTS: [string, string][] = [
	["Dichte Ähre, kaum Grannen:", "*Weizen* für Brot und Nudeln."],
	["Schlanke Ähre mit Grannen:", "*Roggen* für dunkles Brot."],
	["Sehr lange Grannen:", "*Gerste* für Tierfutter und Malz."],
	["Lockere Rispe:", "*Hafer* für Haferflocken und Futter."],
	["Große Kolben:", "*Mais* für Futter, Essen und Biogas."],
	["Knollen in der Erde:", "*Kartoffel*. Sie speichert Stärke."],
];
const cereals: StudioLesson = {
	id: "b5-nutzpflanzen-getreide",
	picture: grain,
	explore: {
		kind: "finds",
		spots: FIELD_TARGETS.map(([id, x, y, label, r], i) => ({
			id,
			x,
			y,
			r,
			label,
			ask: FIELD_FACTS[i][0],
			answer: FIELD_FACTS[i][1],
		})),
	},
	finalLook: "0 weizen roggen gerste hafer mais kartoffel",
	hook: "Sechs Pflanzen vom Acker. Tipp sie an und finde heraus, wie sie heißen!",
	found: "Getreide erkennst du an der Form: *Ähre*, *Rispe* oder *Kolben*.",
	pieces: [
		{
			title: "Ähre, Rispe, Kolben",
			text: "*Grannen* sind lange Borsten an den Körnern. Gerste hat besonders lange.",
			chips: [
				[c("light", "Weizen, Roggen, Gerste", "Ähre")],
				[c("light", "Hafer", "Rispe"), c("light", "Mais", "Kolben")],
			],
		},
		{
			title: "Die Kartoffel",
			text: "Ihre *Knollen* gehören zur Sprossachse und speichern *Stärke*. Man häufelt Erde an und schützt sie vor Frost. Grüne Teile und Beeren sind giftig!",
			look: "0 kartoffel",
		},
		{
			title: "Mehr als Essen",
			text: "*Nutzpflanzen* liefern auch Rohstoffe und Energie.",
			chips: [
				[c("tool", "Baumwolle, Flachs, Holz, Rapsöl", "Rohstoffe")],
				[c("light", "Mais für Biogas, Brennholz", "Energie")],
			],
		},
		{
			title: "Wenn überall dasselbe wächst",
			text: "In einer *Monokultur* vermehren sich Schädlinge leicht. Zu viel Dünger belastet Boden und Grundwasser. *Fruchtwechsel* und Blühstreifen helfen.",
			chips: [
				[c("body", "jedes Jahr dieselbe Pflanze", "Problem"), c("plain", "→"), c("body", "viele Schädlinge")],
				[c("plant", "Fruchtwechsel, Blühstreifen", "Lösung")],
			],
		},
	],
	rounds: [
		spot(
			"Auf dem Acker",
			"Tipp die gesuchte Pflanze an.",
			"0",
			FIELD_TARGETS,
			[
				["Hafer", "hafer", "Hafer hat eine lockere Rispe."],
				["Gerste", "gerste", "Gerste hat die längsten Grannen."],
				["Mais", "mais", "Mais hat große gelbe Kolben."],
				["Weizen", "weizen", "Weizen hat eine dichte Ähre fast ohne Grannen."],
				["Kartoffel", "kartoffel", "Schau in die Erde."],
				["Roggen", "roggen", "Roggen hat eine schlanke Ähre mit Grannen."],
			],
			"Du erkennst jede Pflanze auf dem Feld.",
		),
		place(
			"rows",
			"Was wird daraus?",
			"Lege zu jeder Pflanze eine typische Verwendung.",
			[
				["weizen", "Weizen", "light"],
				["roggen", "Roggen", "light"],
				["gerste", "Gerste", "light"],
				["hafer", "Hafer", "light"],
				["mais", "Mais", "light"],
			],
			[
				["Weißbrot und Nudeln", "weizen", "Helles Mehl kommt meist von diesem Getreide."],
				["dunkles Mischbrot", "roggen", "Dieses Mehl ist dunkler."],
				["Malz und Tierfutter", "gerste", "Malz entsteht aus dem Getreide mit den längsten Grannen."],
				["Flocken fürs Müsli", "hafer", "Die Körner aus der Rispe werden gewalzt."],
				["Popcorn und Biogas", "mais", "Popcorn kommt aus dem Kolben."],
			],
			"Von jedem Feld kommt etwas anderes auf den Tisch.",
		),
		place(
			"boxes",
			"Nahrung, Rohstoff oder Energie?",
			"Wofür wird die Pflanze hier genutzt?",
			[
				["n", "Nahrung", "plant"],
				["r", "Rohstoff", "tool"],
				["e", "Energie", "light"],
			],
			[
				["Haferflocken", "n", "Du isst sie zum Frühstück."],
				["Baumwolle für ein T-Shirt", "r", "Daraus wird Stoff."],
				["Mais für die Biogasanlage", "e", "Daraus entsteht Strom oder Wärme."],
				["Holzbalken im Dach", "r", "Damit wird gebaut."],
				["Kartoffeln im Topf", "n", "Du isst sie."],
				["Brennholz im Ofen", "e", "Es macht das Zimmer warm."],
			],
			"Pflanzen können viel mehr als satt machen.",
		),
	],
	tips: [
		"Ist es eine Ähre, eine Rispe oder ein Kolben?",
		"Schau auf deine Kleidung und auf Möbel.",
		"Was passiert, wenn Schädlinge jedes Jahr ihr Lieblingsessen finden?",
	],
	own: choice(
		"t3",
		"Du findest einen Halm mit dichter Ähre und besonders langen Grannen. Was ist es?",
		"Gerste",
		[
			["Weizen", "Weizen hat kaum Grannen."],
			["Hafer", "Hafer hat eine lockere Rispe."],
		],
		"Die sehr langen Grannen sind typisch für Gerste.",
		"Kolben, Rispe oder Ähre? Und wie lang sind die Grannen?",
	),
	bonus: [
		choice(
			"eyes",
			"Kartoffelknollen wachsen unter der Erde. Trotzdem gehören sie zur Sprossachse und nicht zur Wurzel.\nWoran erkennst du das?",
			"Aus ihren „Augen“ wachsen neue Triebe.",
			[
				["Sie liegen nur knapp unter der Erde.", "Auch Wurzeln können dicht unter der Erde liegen."],
				["Sie speichern sehr viel Stärke.", "Auch manche Wurzeln speichern Nährstoffe, zum Beispiel die Karotte."],
				["Sie haben eine braune Schale.", "Die Farbe verrät nicht, welches Organ es ist."],
			],
			"Die „Augen“ sind Knospen. Knospen sitzen an der Sprossachse, an einer Wurzel gibt es keine.",
			"Denk an eine alte Kartoffel im Keller. Was passiert an ihren „Augen“?",
		),
		choice(
			"rotation",
			"Ein Schädling überwintert im Boden und frisst nur Kartoffeln.\nWelcher Plan für vier Jahre macht es ihm am schwersten?",
			"Kartoffel, Weizen, Klee, Roggen",
			[
				["Kartoffel, Kartoffel, Weizen, Roggen", "Im zweiten Jahr findet er sofort wieder Futter."],
				["Kartoffel, Weizen, Kartoffel, Klee", "Er muss nur ein Jahr warten, dann gibt es wieder Kartoffeln."],
				["Weizen, Kartoffel, Kartoffel, Klee", "Zwei Jahre Kartoffeln hintereinander: Da vermehrt er sich."],
			],
			"Nach den Kartoffeln findet er drei Jahre lang kein Futter. So wirkt der Fruchtwechsel.",
			"Zähl bei jedem Plan: Wie viele Jahre muss der Schädling ohne Kartoffeln auskommen?",
		),
	],
	again: "Den Überblick zu Getreide und Kartoffel noch einmal lesen",
	jobs: [
		"Beschreibe die Kartoffel und nenne zu fünf Getreidearten eine Verwendung.",
		"Welche zwei Aufgaben haben Nutzpflanzen noch? Was ist das Problem der Monokultur?",
	],
	starts: ["Die Kartoffel …", "Aus Weizen macht man …", "Hafer erkennt man …"],
	note: "Ähre, Rispe, Kolben, Knolle. Jetzt habe ich Hunger!",
};

export const ANIMALS: StudioLesson[] = [wild, breeds, cattle, pets];
export const PLANTS: StudioLesson[] = [organsOfPlants, blossoms, crops, cereals];
