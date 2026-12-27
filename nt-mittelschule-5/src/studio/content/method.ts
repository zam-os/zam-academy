// Lernbereich 1: how research works, tools and records, safety, models, and
// the language of science with tables and curves.
import { timing } from "../scenes/bonus";
import { CURVE, course, models, onCurve, safety, sugar, TOOLS, tools } from "../scenes/lab";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mixer, place, spot, talk, tap, tune } from "./make";

const GLASS: Control[] = [
	{ id: "a", label: "Wasser", stops: ["kalt", "warm"] },
	{ id: "b", label: "Zucker", stops: ["1 Stück", "3 Stücke"] },
	{ id: "c", label: "Umrühren", stops: ["nein", "ja"] },
];
const changed = (s: number[]): number => s.reduce((sum, stop) => sum + stop, 0);
const NAMES = ["die Temperatur", "die Zuckermenge", "das Umrühren"];
const compare = (s: number[]): string => {
	const other = NAMES.filter((_, i) => s[i]);
	if (!other.length) return "Beide Gläser sind genau gleich. So kannst du nichts vergleichen.";
	if (other.length === 1) return `Anders ist nur *${other[0]}*. Der Vergleich ist *fair*.`;
	if (other.length === 3) return "*Alles* ist anders. Was hat dann gewirkt?";
	return `Anders sind *${other.join("* und *")}*. Was hat dann gewirkt?`;
};
const research: StudioLesson = {
	id: "nt5-forscherweg",
	picture: sugar,
	explore: {
		kind: "tune",
		controls: GLASS,
		start: [1, 1, 1],
		read: compare,
		goal: (s) => changed(s) === 1,
	},
	finalLook: "a1 b0 c0 e",
	hook: "Das linke Glas bleibt. Regle das rechte so, dass der Vergleich *fair* wird!",
	found: "Ein Versuch ist nur fair, wenn du *genau eine Sache* veränderst.",
	pieces: [
		{
			title: "Am Anfang steht eine Frage",
			text: "Du beobachtest etwas im Alltag. Daraus wird eine genaue *Frage*: Löst sich Würfelzucker in warmem Wasser schneller? Dann überlegst du dir eine begründete *Vermutung*.",
			look: "a1 b0 c0 frage",
		},
		{
			title: "Nur eine Sache verändern",
			text: "Du testest die Wärme? Dann bleibt alles andere *gleich*: gleich viel Wasser, gleich große Zuckerstücke, gleiches Rühren. Vorher klärst du die *Sicherheitsregeln*.",
			look: "a1 b0 c0",
		},
		{
			title: "Auswerten",
			text: "Du beobachtest genau und wertest aus: Im warmen Wasser ist der Zucker zuerst *gelöst*. Jetzt vergleichst du: Hat deine Vermutung gestimmt?",
			look: "a1 b0 c0 e",
		},
	],
	rounds: [
		place(
			"steps",
			"Der Forscherweg",
			"Ordne die fünf Schritte.",
			[["s1", "1.", "cold"], ["s2", "2.", "cold"], ["s3", "3.", "tool"], ["s4", "4.", "tool"], ["s5", "5.", "safe"]],
			[
				["beobachten und eine Frage stellen", "s1", "Damit beginnt alles: Dir fällt etwas auf."],
				["eine Vermutung aufstellen", "s2", "Du überlegst, was herauskommt, bevor du etwas tust."],
				["Sicherheit klären und aufbauen", "s3", "Das kommt vor dem Versuch, aber nach dem Überlegen."],
				["Versuch durchführen, genau beobachten", "s4", "Erst muss alles sicher aufgebaut sein."],
				["auswerten und vergleichen", "s5", "Das geht erst, wenn du ein Ergebnis hast."],
			],
			"Fünf Schritte, immer in dieser Reihenfolge!",
		),
		tune(
			"Drei Fragen, drei Versuche",
			"Stell das rechte Glas passend zur Frage ein.",
			GLASS,
			[0, 1, 1],
			compare,
			[
				["Löst sich Zucker schneller, wenn man *umrührt*?", (s) => !s[0] && !s[1] && s[2] === 1, "Nur das Umrühren darf anders sein als im linken Glas."],
				["Löst sich Zucker in *warmem* Wasser schneller?", (s) => s[0] === 1 && !s[1] && !s[2], "Nur das Wasser darf anders sein. Alles andere bleibt wie links."],
				["Dauert es länger, wenn man *mehr Zucker* nimmt?", (s) => !s[0] && s[1] === 1 && !s[2], "Nur die Zuckermenge darf anders sein als im linken Glas."],
			],
			"Zu jeder Frage gehört genau eine Veränderung.",
		),
		mixer(
			"Ist das fair?",
			"Tarek testet, welcher Ball am höchsten springt. Wähle die fairen Bedingungen.",
			null,
			[
				["Beide Bälle fallen aus", [["der gleichen Höhe", "", true], ["verschiedenen Höhen", "Dann weißt du nicht, ob der Ball oder die Höhe wirkt."]], "."],
				["Sie landen auf", [["dem gleichen Boden", "", true], ["Teppich und Stein", "Der Boden wäre eine zweite Veränderung."]], "."],
				["Verschieden ist nur", [["der Ball", "", true], ["gar nichts", "Dann gibt es nichts zu vergleichen."]], "."],
			],
			"So zeigt der Versuch wirklich, welcher Ball besser springt.",
		),
	],
	tip: "Du testest nur die Wärme. Was darf sich dann nicht ändern?",
	slips: ["Das Umrühren wäre eine zweite Veränderung.", "Verschiedene Salzsorten wären eine zweite Veränderung."],
	practice: [
		choice("vermutung", "Was kommt direkt vor dem Versuch, aber nach der Frage?", "die Vermutung", [["die Auswertung", "Auswerten kannst du erst, wenn es ein Ergebnis gibt."], ["das Ergebnis", "Das Ergebnis liefert erst der Versuch."]], "Du überlegst vorher, was du erwartest, und begründest es.", "Du denkst nach, bevor du etwas tust."),
		tap("gleich", "Du testest nur die Wassertemperatur. Tippe an, was gleich bleiben muss.", ["Wassermenge", "Temperatur", "Zuckerstück", "Umrühren"], [0, 2, 3], "Nur die Temperatur darf verschieden sein.", "Verändert wird genau eine Sache."),
	],
	bonus: [
		{ ...bonusTap(
			"beleg",
			"Die Tabelle zeigt, wie lange es bei einem fairen Vergleich dauert, bis der Zucker gelöst ist. Welche zwei Aussagen passen zu den Messwerten?",
			["Im warmen Wasser geht es schneller.", "Im kalten Wasser dauert es doppelt so lange.", "Im warmen Wasser bleibt mehr Zucker übrig.", "Im kalten Wasser dauert es 20 Sekunden länger."],
			[0, 1],
			"Warm dauert es 30 Sekunden, kalt 60 Sekunden. Im warmen Wasser geht es also schneller. Im kalten Wasser dauert es doppelt so lange.",
			"Eine kürzere Zeit bedeutet schnelleres Lösen. Vergleiche beide Zeiten auch miteinander.",
		), diagram: timing },
		choice(
			"falschvermutet",
			"Dein Versuch zeigt etwas anderes, als du vermutet hast. Was tust du?",
			"Ich schreibe das Ergebnis ehrlich auf.",
			[["Ich passe meine erste Vermutung unbemerkt an.", "Dann lässt sich später nicht mehr prüfen, was du vorher vermutet hast."], ["Ich notiere nur die Ergebnisse, die zu meiner Vermutung passen.", "Für die Auswertung brauchst du auch die überraschenden Beobachtungen."]],
			"Ich schreibe das Ergebnis ehrlich auf. Nur so kann ich prüfen, ob die Beobachtung meine Vermutung stützt oder ihr widerspricht.",
		),
	],
	jobs: ["Plane einen fairen Versuch: Wo trocknet ein Tuch schneller?", "Hilf Lena, ihren Versuch fair zu machen."],
	starts: ["Meine Frage lautet: …", "Ich vermute, dass …", "Bei beiden Tüchern bleibt gleich: …"],
	topic: "fair vergleichen, Schritt für Schritt",
	note: "Nur eine Sache verändern!",
};

const USE: Record<string, [ask: string, answer: string]> = {
	glas: ["ein breites Glas mit Strichen", "Im *Becherglas* mischst du Stoffe und schätzt Mengen ab."],
	reag: ["schmale Röhren in einem Ständer", "Im *Reagenzglas* prüfst du kleine Proben."],
	trich: ["ein Kegel mit Papier darin", "Der *Trichter* hilft beim Umfüllen und hält den Filter."],
	lupe: ["ein rundes Glas mit Griff", "Die *Lupe* zeigt feine Körner und Oberflächen groß."],
	waage: ["ein flaches Gerät mit Anzeige", "Die *Waage* misst die Masse in Gramm."],
	thermo: ["ein dünnes Röhrchen mit roter Säule", "Das *Thermometer* misst die Temperatur in Grad Celsius."],
};
const SPOTS: Record<string, [x: number, y: number, r: number]> = {
	glas: [76, 256, 62], reag: [212, 248, 62], trich: [348, 238, 62], lupe: [462, 222, 50], waage: [604, 280, 56], thermo: [734, 240, 60],
};
const devices: StudioLesson = {
	id: "nt5-geraete-und-protokoll",
	picture: tools,
	explore: {
		kind: "finds",
		spots: TOOLS.map(([id]) => {
			const [x, y, r] = SPOTS[id];
			return { id, x, y, r, label: USE[id][0], ask: USE[id][0], answer: USE[id][1] };
		}),
	},
	finalLook: "glas reag trich lupe waage thermo",
	hook: "Dein Labortisch ist gedeckt! Tippe die sechs Geräte an.",
	found: "Jedes Gerät hat *seine eigene Aufgabe*. Wähle immer das passende.",
	pieces: [
		{
			title: "Mischen, prüfen, umfüllen",
			text: "Im *Becherglas* mischst du. Kleine Proben kommen ins *Reagenzglas*, das im Ständer sicher steht. Mit dem *Trichter* füllst du um, ohne zu kleckern.",
			look: "glas reag trich",
		},
		{
			title: "Genau hinsehen und messen",
			text: "Die *Lupe* vergrößert. Die *Waage* misst die Masse in Gramm (g), das *Thermometer* die Temperatur in Grad Celsius (°C).",
			look: "lupe waage thermo",
		},
		{
			title: "Das Protokoll",
			text: "Frage, Vermutung, Geräte und Material, Durchführung, Beobachtung, Auswertung. *Beobachtung*: nur was du siehst oder misst. *Auswertung*: was es bedeutet.",
			look: "deut",
			chips: [[c("cold", "Das Wasser wird trüb.", "Beobachtung"), c("safe", "Der Stoff löst sich nicht.", "Auswertung")]],
		},
	],
	rounds: [
		spot(
			"Hol das richtige Gerät!",
			"Lies den Auftrag und tippe auf das passende Gerät.",
			"0",
			TOOLS.map(([id]) => [id, ...(SPOTS[id].slice(0, 2) as [number, number]), USE[id][0], SPOTS[id][2]]),
			[
				["Bestimme genau 15 g Kochsalz.", "waage", "Gramm ist die Einheit der Masse."],
				["Schau dir Zuckerkristalle ganz nah an.", "lupe", "Du brauchst ein Gerät, das vergrößert."],
				["Schüttle eine kleine Probe mit drei Tropfen Wasser.", "reag", "Für so wenig ist ein schmales Glas richtig."],
				["Gieß trübes Wasser durch ein Filterpapier.", "trich", "Welches Gerät hält das Papier?"],
				["Prüfe, ob das Wasser 40 °C hat.", "thermo", "Grad Celsius ist die Einheit der Temperatur."],
			],
			"Du findest dich im Labor zurecht!",
		),
		place(
			"boxes",
			"Beobachtung oder Auswertung?",
			"Nele hat Brausepulver in Wasser gegeben. Sortiere ihre Sätze.",
			[["b", "Beobachtung", "cold"], ["a", "Auswertung", "safe"]],
			[
				["Es steigen Bläschen auf.", "b", "Das kann Nele direkt sehen."],
				["Das Thermometer zeigt 17 °C.", "b", "Ein Messwert ist eine Beobachtung."],
				["Es zischt leise.", "b", "Das kann Nele direkt hören."],
				["Beim Auflösen entsteht ein Gas.", "a", "Das ist schon eine Erklärung für die Bläschen."],
				["Meine Vermutung war richtig.", "a", "Hier wird das Ergebnis mit der Vermutung verglichen."],
				["Das Pulver löst sich, also ist es wasserlöslich.", "a", "Das Wort „also“ zeigt eine Schlussfolgerung."],
			],
			"Erst beobachten, dann erklären. So trennst du sauber.",
		),
		place(
			"steps",
			"Protokoll-Puzzle",
			"Welcher Teil kommt wann?",
			[["p1", "1.", "cold"], ["p2", "2.", "cold"], ["p3", "3.", "tool"], ["p4", "4.", "tool"], ["p5", "5.", "light"], ["p6", "6.", "safe"]],
			[
				["Frage", "p1", "Damit beginnt jede Untersuchung."],
				["Vermutung", "p2", "Du überlegst, bevor du Geräte holst."],
				["Geräte und Material", "p3", "Vor dem Aufbau brauchst du eine Liste."],
				["Aufbau und Durchführung", "p4", "Jetzt wird der Versuch gemacht."],
				["Beobachtung", "p5", "Du schreibst auf, was du siehst und misst."],
				["Auswertung", "p6", "Ganz am Schluss erklärst du."],
			],
			"Mit so einem Protokoll kann jeder deinen Versuch wiederholen.",
		),
	],
	tip: "Such den Satz, den du nur mit Augen und Messgerät schreiben kannst.",
	slips: ["Das Wort „weil“ zeigt eine Erklärung.", "„Ist ein Wärmeleiter, da …“ erklärt schon."],
	practice: [
		choice("einheit", "In welcher Einheit zeigt die Laborwaage die Masse?", "Gramm (g)", [["Grad Celsius (°C)", "Das ist die Einheit der Temperatur."], ["Milliliter (ml)", "Damit misst du die Menge einer Flüssigkeit."]], "Die Waage misst die Masse in Gramm.", "Denk an die Waage in der Küche."),
		tap("auge", "Tippe alles an, was in die Beobachtung gehört.", ["Das Wasser wird gelb.", "Es riecht süß.", "Der Stoff ist ein Salz.", "Die Kerze erlischt."], [0, 1, 3], "Beobachtungen machst du mit deinen Sinnen oder Messgeräten.", "Was kannst du direkt wahrnehmen?"),
	],
	bonus: [
		bonusTap(
			"umzug",
			"Mia möchte eine Flüssigkeit durch eine enge Öffnung umfüllen und danach feine Körnchen vergrößert betrachten. Welche zwei Geräte erfüllen genau diese Aufgaben?",
			["Trichter", "Becherglas", "Lupe", "Reagenzglasständer"],
			[0, 2],
			"Der Trichter leitet die Probe durch die enge Öffnung. Die Lupe vergrößert die Körnchen. Ein Ständer hält das Reagenzglas nur fest.",
			"Was lenkt den Flüssigkeitsstrahl und was lässt kleine Dinge größer erscheinen?",
		),
		choice(
			"luecke",
			"Im Protokoll stehen alle Geräte und die gemessenen Temperaturen. Der nächsten Gruppe ist unklar, in welcher Reihenfolge sie die Geräte benutzen soll. Was fehlt?",
			"Die Beschreibung der Durchführung",
			[["Die Liste der Materialien", "Eine Liste nennt die Dinge. Wo steht, was man damit tut?"], ["Die Auswertung der Messwerte", "Die Auswertung erklärt die Ergebnisse. Gesucht ist der Ablauf davor."]],
			"In der Durchführung steht Schritt für Schritt, was die Gruppe mit den Geräten getan hat. So lässt sich der Ablauf wiederholen.",
		),
	],
	jobs: ["Schreib zwei Beobachtungen und zwei Auswertungen.", "Ordne die Protokollsätze zu."],
	starts: ["Ich sehe, dass …", "Nach drei Minuten …", "Das bedeutet: …"],
	topic: "sechs Geräte und ein Protokoll",
	note: "Erst beobachten, dann erklären.",
};

const DRESS: Control[] = [
	{ id: "a", label: "Schutzbrille", stops: ["liegt da", "auf den Augen"] },
	{ id: "b", label: "Haare", stops: ["offen", "gebunden"] },
	{ id: "c", label: "Apfel", stops: ["auf dem Tisch", "weggeräumt"] },
];
const danger = (s: number[]): string => {
	if (!s[0]) return "Achtung: Ein *Spritzer* könnte ins Auge gehen!";
	if (!s[1]) return "Achtung: Offene Haare können *Feuer fangen* oder in ein Glas hängen!";
	if (!s[2]) return "Achtung: Am Apfel könnten *giftige Reste* kleben!";
	return "Brille auf, Haare gebunden, nichts zu essen: *Jana ist bereit!*";
};
const secure: StudioLesson = {
	id: "nt5-gefahrstoffe-und-sicherheit",
	picture: safety,
	explore: {
		kind: "tune",
		controls: DRESS,
		start: [0, 0, 0],
		read: danger,
		goal: (s) => changed(s) === 3,
	},
	finalLook: "a1 b1 c1 namen",
	hook: "Jana will loslegen, aber drei Dinge stimmen noch nicht. Mach alles *sicher*!",
	found: "Jede Regel verhindert *eine bestimmte Verletzung*.",
	pieces: [
		{
			title: "Rote Rauten warnen",
			text: "*Gefahrstoffpiktogramme* siehst du auf Flaschen in Schule und Haushalt. *Flamme*: entzündbar. *Ausrufezeichen*: reizend oder gesundheitsschädlich. *Tropfen auf Hand und Metall*: ätzend.",
			look: "a1 b1 c1 namen",
		},
		{
			title: "Brille, Haare, Tisch",
			text: "Die *Schutzbrille* hält Spritzer von den Augen fern. *Lange Haare* bindest du zusammen. Taschen und Hefte räumst du weg, damit nichts umfällt.",
			look: "a1 b1 c1",
		},
		{
			title: "Niemals probieren!",
			text: "Im Fachraum *isst, trinkst und kostest* du nichts und atmest nichts unbedacht ein. Klare Flüssigkeiten sehen aus wie Wasser und können trotzdem giftig oder ätzend sein.",
			look: "a1 b1 c0",
		},
	],
	rounds: [
		spot(
			"Welche Flasche ist es?",
			"Tippe auf die passende Flasche.",
			"a1 b1 c1",
			[["feuer", 450, 258, "Flasche mit einer Flamme in der Raute", 60], ["reiz", 584, 258, "Flasche mit einem Ausrufezeichen in der Raute", 60], ["aetz", 718, 258, "Flasche mit Tropfen auf Hand und Metall in der Raute", 60]],
			[
				["Brennspiritus: Halte ihn weg von Kerzen und Funken!", "feuer", "Such das Zeichen für „entzündbar“."],
				["Rohrreiniger: Er greift Haut und Metall sofort an.", "aetz", "Such die Tropfen auf Hand und Metall."],
				["Ein Mittel, das Haut und Augen reizen kann.", "reiz", "Such das Zeichen für „Achtung, reizend“."],
			],
			"Du liest Warnzeichen auf einen Blick.",
		),
		place(
			"rows",
			"Gefahr und Schutz",
			"Was hilft wogegen? Bilde Paare.",
			[["r1", "Beim Umfüllen spritzt es.", "heat"], ["r2", "Auf der Flasche ist eine Flamme.", "heat"], ["r3", "Ein Reiniger ist ätzend.", "heat"], ["r4", "Eine Kerze brennt auf dem Tisch.", "heat"]],
			[
				["Schutzbrille tragen", "r1", "Welcher Körperteil ist bei Spritzern besonders empfindlich?"],
				["weg von Zündquellen", "r2", "Der Stoff kann brennen. Wovon muss er weg?"],
				["Handschuhe, kein Hautkontakt", "r3", "Ätzende Stoffe greifen die Haut an."],
				["lange Haare zusammenbinden", "r4", "Was könnte beim Bücken Feuer fangen?"],
			],
			"Zu jeder Gefahr gehört ihre Regel.",
		),
		talk(
			"Ben hat Durst",
			"Ben steht vor einem Glas mit klarer Flüssigkeit. Was antwortest du?",
			"ben",
			"nele",
			[
				["Schau, da steht Wasser. Ich trinke schnell einen Schluck!", [["Stopp! Du weißt nicht, was das ist.", "", true], ["Riech erst mal fest daran.", "Auch der Dampf kann schaden. Riechen ist keine sichere Prüfung."]]],
				["Aber es ist doch ganz klar?", [["Auch Säure oder Alkohol sieht aus wie Wasser.", "", true], ["Stimmt, dann ist es Wasser.", "Klar heißt nicht harmlos. Viele Gefahrstoffe sind farblos."]]],
				["Und wie finde ich es heraus?", [["Schau auf das Etikett und frag die Lehrkraft.", "", true], ["Tauch den Finger hinein.", "Eine ätzende Flüssigkeit würde deine Haut angreifen."]]],
			],
			"Gut, dass du aufgepasst hast. Ich trinke draußen aus meiner Flasche!",
			"Du hast Ben vor einem Unfall bewahrt.",
		),
	],
	tip: "Kannst du am Aussehen erkennen, ob etwas giftig ist?",
	slips: ["Mit dem Stehen hat das nichts zu tun.", "Eine Flüssigkeit bleibt flüssig, auch auf der Zunge. Gerade das ist gefährlich."],
	practice: [
		choice("flamme", "Was bedeutet die Flamme in der roten Raute?", "Der Stoff ist entzündbar.", [["Der Stoff ist heiß.", "Das Zeichen sagt nichts über die Temperatur."], ["Der Stoff ist ätzend.", "Dafür stehen die Tropfen auf Hand und Metall."]], "Solche Stoffe hältst du von Kerzen und Funken fern.", "Was tun Flammen?"),
		tap("drei", "Tippe die drei Grundregeln für unbekannte Stoffe an.", ["Piktogramme prüfen", "kurz probieren", "Schutzbrille tragen", "nichts essen und trinken"], [0, 2, 3], "Zeichen prüfen, Augen schützen, nichts kosten.", "Eine Regel ist hier eine gefährliche Idee."),
	],
	bonus: [
		choice(
			"spiritus",
			"Auf einer Flasche sind Flamme und Ausrufezeichen. Was heißt das?",
			"Beide Gefahren gelten gleichzeitig.",
			[["Die Zeichen warnen nur vor einer Gefahr für die Haut.", "Die Flamme warnt vor einer weiteren Gefahr."], ["Das Ausrufezeichen verstärkt nur die Warnung vor Feuer.", "Jedes Bild hat eine eigene Bedeutung. Was sagt das Ausrufezeichen allein?"]],
			"Beide Gefahren gelten gleichzeitig. Die Flamme warnt vor Entzündbarkeit. Das Ausrufezeichen kann vor Reizung oder anderen gesundheitlichen Schäden warnen.",
		),
		bonusTap(
			"begriffe",
			"Auf einem Etikett siehst du Tropfen auf einer Hand und auf Metall. Welche zwei Schäden erklärt genau dieses Zeichen?",
			["Der Stoff kann durch Funken Feuer fangen.", "Der Stoff kann die Haut verätzen.", "Der Stoff kann Metall angreifen.", "Der Stoff kann nur die Haut leicht reizen."],
			[1, 2],
			"Die Tropfen stehen für Ätzwirkung. Der Stoff kann die Haut verätzen und Metall angreifen. Die Flamme wäre ein anderes Zeichen.",
			"Betrachte beide Oberflächen unter den Tropfen. Was geschieht mit ihnen?",
		),
	],
	jobs: ["Erkläre drei Sicherheitsregeln.", "Was soll Jonas mit dem offenen Reiniger tun?"],
	starts: ["Erstens tragen alle …, weil …", "Zweitens …", "Drittens …"],
	topic: "Warnzeichen lesen, sicher arbeiten",
	note: "Brille auf, nichts probieren!",
};

const imagine: StudioLesson = {
	id: "nt5-modelle-verstehen",
	picture: models,
	explore: {
		kind: "choose",
		options: [
			{ text: "Globus", say: "Der *Globus* zeigt die Kugelform und die schräge Erdachse. Die echte Erde hat aber Wasser, Wolken und Luft.", at: [84, 200, 90] },
			{ text: "Hautmodell", say: "Das *Hautmodell* zeigt die Schichten groß und bunt. Echte Haut ist dünn und lebt.", at: [250, 270, 70, 90] },
			{ text: "Kugelkiste", say: "Die *Kugeln* stehen für Wasserteilchen. Echte Teilchen sind unvorstellbar klein und nicht blau.", at: [412, 260, 70] },
		],
	},
	finalLook: "1",
	hook: "Drei Modelle stehen bereit. Tippe eines an und vergleiche es mit der *Wirklichkeit*!",
	found: "Ein Modell *zeigt etwas gut* und lässt anderes weg.",
	pieces: [
		{
			title: "Was ein Modell ist",
			text: "Ein *Modell* ist eine vereinfachte Nachbildung. Es zeigt Dinge, die zu groß, zu klein oder verborgen sind.",
			chips: [[c("matter", "die Erde", "zu groß"), c("matter", "Teilchen", "zu klein"), c("matter", "Hautschichten", "verborgen")]],
			look: "1",
		},
		{
			title: "Was der Globus gut zeigt",
			text: "Am Globus siehst du die *Kugelform* und die *schräge Erdachse*. Mit einer Lampe kannst du Tag und Nacht nachspielen.",
			look: "1",
		},
		{
			title: "Wo die Grenze liegt",
			text: "Kein Modell zeigt alles. Frag immer doppelt: Was zeigt es *gut*? Und wo *weicht es ab*? Echte Wasserteilchen sind zum Beispiel weder hart noch blau.",
			look: "3 4",
		},
	],
	rounds: [
		place(
			"boxes",
			"Globus: gut oder anders?",
			"Zeigt der Globus das gut? Oder ist es bei der echten Erde anders?",
			[["gut", "zeigt er gut", "safe"], ["anders", "ist in Wirklichkeit anders", "heat"]],
			[
				["die Kugelform", "gut", "Welche Form hat ein Globus? Und die Erde?"],
				["die schräge Erdachse", "gut", "Der Globus steht schief, genau wie die Erdachse."],
				["die Lage der Kontinente", "gut", "Auf der Kugel kannst du sie vergleichen."],
				["Gebirge sind fast glatt", "anders", "Echte Berge sind viele Kilometer hoch."],
				["Grenzen sind bunte Linien", "anders", "Aus dem Weltall sieht man keine gemalten Linien."],
				["das Meer ist aufgedruckt", "anders", "Echtes Meer besteht aus Wasser."],
			],
			"Du kennst Stärken und Grenzen des Globus.",
		),
		place(
			"rows",
			"Modell gesucht",
			"Jede Frage braucht ihr eigenes Modell.",
			[["f1", "Warum gibt es Tag und Nacht?", "light"], ["f2", "Welche Schichten hat die Haut?", "body"], ["f3", "Wie gefriert Wasser?", "cold"], ["f4", "Wie federt der Rücken?", "body"]],
			[
				["Globus und Lampe", "f1", "Denk an Sonne und Erde."],
				["bunter Schaumstoff", "f2", "Du brauchst etwas, das Schichten hat."],
				["Kugeln in einer Kiste", "f3", "Eis und Wasser bestehen aus Teilchen."],
				["Holzspulen mit Schaumstoff", "f4", "Denk an Wirbel und weiche Scheiben dazwischen."],
			],
			"Ein gutes Modell passt genau zur Frage.",
		),
		mixer(
			"Das Spielzeugauto als Modell",
			"Ergänze, was stimmt.",
			null,
			[
				["Ein Spielzeugauto zeigt gut", [["die Form", "", true], ["den Benzinverbrauch", "Ein Spielzeugauto braucht gar kein Benzin."]], "."],
				["Es weicht ab bei", [["der Größe", "", true], ["der Zahl der Räder", "Auch das kleine Auto hat vier Räder."]], "."],
				["Deshalb ist es", [["ein Modell, nicht das Original", "", true], ["nutzlos", "Für die Form ist es sehr nützlich."]], "."],
			],
			"Auch Spielzeug kann ein Modell sein!",
		),
	],
	tip: "Such die Antwort, die beides sagt: was das Modell zeigt und wie es wirklich ist.",
	slips: ["Auch echtes Wasser besteht aus Teilchen. Du siehst sie nur nicht.", "Modelle sind oft größer oder kleiner als das Original."],
	practice: [
		choice("modell", "Was ist ein Modell?", "eine vereinfachte Nachbildung", [["ein genaues Doppel", "Ein Modell lässt immer etwas weg."], ["eine falsche Erklärung", "Ein Modell hilft beim Erklären, auch wenn es vereinfacht."]], "Ein Modell zeigt nur einzelne Eigenschaften, aber die besonders gut.", "Denk an den Globus: Ist er genau wie die Erde?"),
		tap("wofuer", "Wofür brauchst du Modelle? Tippe an.", ["zu große Dinge", "zu kleine Dinge", "deinen Bleistift", "verborgene Dinge"], [0, 1, 3], "Den Bleistift kannst du direkt untersuchen.", "Eines davon liegt offen vor dir."),
	],
	bonus: [
		bonusTap(
			"lampe",
			"Eine Lampe beleuchtet einen Globus. Mia dreht ihn. Welche zwei Dinge kann sie mit diesem Modell untersuchen?",
			["Wie sich Wind in der Lufthülle bewegt", "Wie ein Ort ins Licht kommt", "Wie tief das Wasser im Meer ist", "Wie die Erdachse geneigt ist"],
			[1, 3],
			"Beim Drehen kommt ein Ort aus dem Schatten ins Licht. Die schräge Achse zeigt die Neigung der Erdachse. Echtes Meerwasser und eine Lufthülle fehlen.",
			"Was kannst du an der Kugel und bei ihrer Drehung wirklich sehen?",
		),
		choice(
			"grenze",
			"Ein Hautmodell aus Schaumstoff heilt nicht, wenn du es schneidest. Was zeigt das?",
			"eine Grenze des Modells",
			[["ein Beweis, dass Haut nicht heilen kann", "Das Modell besteht aus Schaumstoff. Welche Eigenschaften hat nur echte Haut?"], ["ein Fehler in der Reihenfolge der Schichten", "Die Reihenfolge der Schichten kannst du unabhängig von der Heilung prüfen."]],
			"Das ist eine Grenze des Modells. Die Schichten zeigen den Aufbau der Haut. Der Schaumstoff kann die Heilung lebender Haut nicht zeigen.",
		),
	],
	jobs: ["Vergleiche das Modell der Wirbelsäule mit der echten.", "Ist Haut wie eine Winterjacke? Prüfe den Vergleich."],
	starts: ["Das Modell zeigt gut, dass …", "Gemeinsam ist …", "Anders ist, dass …"],
	topic: "was Modelle zeigen und was nicht",
	note: "Ein Modell zeigt nie alles.",
};

const curveTargets = CURVE.map((_, i): [string, number, number, string, number] => [
	`${i}p`,
	...onCurve(i),
	`Punkt über ${i * 2} Minuten`,
	36,
]);
const language: StudioLesson = {
	id: "nt5-fachsprache-und-diagramme",
	picture: course,
	explore: {
		kind: "slide",
		from: "Start",
		to: "10 Minuten",
		label: "Zeit",
		stops: [
			"*0 min*: Das Wasser hat 20 °C. Die Kerze brennt.",
			"*2 min*: 32 °C. Die rote Säule steigt.",
			"*4 min*: 44 °C. Die Punkte bilden eine Linie.",
			"*6 min*: 56 °C. Immer gleich viel dazu!",
			"*8 min*: 68 °C.",
			"*10 min*: 80 °C. Die Linie zeigt den ganzen Verlauf.",
		],
		goal: 5,
	},
	finalLook: "5",
	hook: "Eine Kerze erwärmt Wasser. Lass die Zeit laufen und sieh, wie dein *Diagramm* wächst!",
	found: "Ein *Diagramm* zeigt auf einen Blick, wie sich ein Wert verändert.",
	pieces: [
		{
			title: "Erst die Tabelle",
			text: "Messwerte sammelst du in einer *Tabelle*. Im Kopf jeder Spalte stehen immer *Größe und Einheit*.",
			chips: [
				[c("cold", "Zeit in min"), c("cold", "0"), c("cold", "2"), c("cold", "4")],
				[c("heat", "Temperatur in °C"), c("heat", "20"), c("heat", "32"), c("heat", "44")],
			],
			look: "2",
		},
		{
			title: "Dann das Diagramm",
			text: "Im *Liniendiagramm* siehst du den *Verlauf* und kannst Werte schnell *vergleichen*. Die Zeit steht unten, der Messwert links.",
			look: "5",
		},
		{
			title: "Fachsprache ist genau",
			text: "„Der Zucker ist verschwunden“ stimmt nicht. Genau heißt es: „Der Zucker hat sich *im Wasser gelöst*.“ Fachwörter findest du in verlässlichen *Quellen*, etwa im Lexikon.",
			look: "5",
		},
	],
	rounds: [
		spot(
			"Lies das Diagramm ab",
			"Tippe auf den richtigen Punkt.",
			"fertig",
			curveTargets,
			[
				["Welche Temperatur hatte das Wasser nach 4 Minuten?", "2p", "Such unten die 4 und geh gerade nach oben."],
				["Wann waren es genau 20 °C?", "0p", "Such links die 20 und geh nach rechts."],
				["Wo ist der höchste Wert?", "5p", "Der höchste Punkt liegt ganz oben."],
				["Zeig den Wert nach 8 Minuten.", "4p", "Such unten die 8 und geh gerade nach oben."],
			],
			"Du kannst Diagramme lesen!",
		),
		mixer(
			"Beschrifte das Diagramm",
			"Ohne Beschriftung weiß niemand, was gemessen wurde.",
			["leer", "leer", "leer", "fertig"],
			[
				["Unten steht", [["Zeit in min", "", true], ["Minuten und so", "Schreib die Größe und dahinter die Einheit."], ["Temperatur in °C", "Unten steht, was von selbst weiterläuft."]], "."],
				["Links steht", [["Temperatur in °C", "", true], ["heiß", "Das ist keine Messgröße mit Einheit."], ["Zeit in min", "Die Zeit steht schon unten."]], "."],
				["Die Linie", [["steigt gleichmäßig", "", true], ["bleibt gleich", "Schau: Jeder Punkt liegt höher als der vorige."]], "."],
			],
			"Jetzt kann jeder dein Diagramm lesen.",
		),
		place(
			"rows",
			"Genau gesagt",
			"Welcher Fachsatz passt?",
			[["a1", "Das Thermometer ging hoch.", "plain"], ["a2", "Das Salz ist weg.", "plain"], ["a3", "Das Wasser fliegt weg.", "plain"], ["a4", "Der Griff wird nicht heiß.", "plain"]],
			[
				["Die Temperatur stieg um 12 °C.", "a1", "Such Messgröße, Zahl und Einheit."],
				["Das Salz hat sich gelöst.", "a2", "Salz verschwindet nicht, es verteilt sich im Wasser."],
				["Das Wasser verdampft.", "a3", "Aus Flüssigkeit wird Gas."],
				["Der Griff ist ein Isolator.", "a4", "Ein Stoff, der Wärme schlecht leitet, hat einen eigenen Namen."],
			],
			"Fachsprache sagt genau, was geschieht.",
		),
	],
	tip: "Such den Satz mit den Wörtern „löst sich“ und „Lösung“.",
	slips: ["Zaubern ist keine Erklärung. Das Salz ist noch im Wasser.", "Salz wird im Wasser nicht zu Gas."],
	practice: [
		choice("kopf", "Was gehört in den Kopf jeder Tabellenspalte?", "Größe und Einheit", [["nur die Zahl", "Zahlen stehen in den Zeilen darunter."], ["dein Name", "Dein Name steht oben auf dem Blatt."]], "Zum Beispiel „Temperatur in °C“.", "Denk an „Zeit in min“."),
		tap("fach", "Tippe die Sätze in Fachsprache an.", ["Das Eis schmilzt bei 0 °C.", "Das Zeug wurde matschig.", "Der Zucker löst sich im Wasser.", "Es wurde irgendwie wärmer."], [0, 2], "Fachsprache nennt Stoff, Vorgang und oft einen Messwert.", "Wörter wie „irgendwie“ sind ungenau."),
	],
	bonus: [
		bonusType(
			"ablesen",
			"Ein Thermometer zeigt nach 0, 2 und 4 Minuten 10 °C, 15 °C und 20 °C. Welcher Wert ist nach 6 Minuten zu erwarten, wenn es gleichmäßig weitergeht?",
			["25", "25 °C", "25°C", "25 Grad"],
			"Alle 2 Minuten steigt die Temperatur um 5 °C. Von Minute 4 bis Minute 6 kommen zu 20 °C nochmals 5 °C dazu. Das ergibt 25 °C.",
			"Vergleiche, um wie viele Grad die Temperatur von einer Messung zur nächsten steigt.",
		),
		bonusTap(
			"quelle",
			"Du suchst Fakten zum UV-Schutz. Welche Quellen sind verlässlich?",
			["Kinderlexikon", "Werbung für Sonnencreme", "Seite einer Behörde", "Video ohne Namen"],
			[0, 2],
			"Ein Kinderlexikon und die Seite einer Behörde sind hier die verlässlichen Quellen. Sie haben eine erkennbare Redaktion oder Fachstelle. Werbung will etwas verkaufen, beim namenlosen Video ist die Herkunft unklar.",
			"Achte darauf, wer die Informationen verantwortet und ob jemand etwas verkaufen will.",
		),
	],
	jobs: ["Mach aus dem Text drei Stichpunkte.", "Was fehlt der Tabelle? Und was zeigt das Diagramm?"],
	starts: ["Fest ist Wasser …", "Flüssig ist es …", "In Fachsprache heißt der Satz: …"],
	topic: "Tabelle, Diagramm und Fachsprache",
	note: "Größe und Einheit gehören dazu.",
};

export const METHOD: StudioLesson[] = [research, devices, secure, imagine, language];
