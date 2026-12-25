// Lernbereich 3, first part: organ systems, healthy habits, the way of the
// food, nutrients and what a lunch box says.
import { foodWay, torso } from "../scenes/body";
import { CUBES, day, lunchBox, meal, risks, sugarGuess } from "../scenes/daily";
import type { Control, StudioLesson } from "../types";
import { c, choice, mixer, place, spot, tap, tune, type } from "./make";

const SYSTEMS: Control[] = [{ id: "a", label: "Organsystem", stops: ["Atmung", "Blutkreislauf", "Verdauung", "Nerven"] }];
const systems: StudioLesson = {
	id: "nt5-organsysteme-ueberblick",
	picture: torso,
	explore: {
		kind: "finds",
		spots: [
			{ id: "hirn", x: 400, y: 38, r: 36, label: "im Kopf", ask: "das Organ im Kopf", answer: "*Gehirn*: Es steuert deinen Körper." },
			{ id: "lunge", x: 346, y: 196, r: 32, label: "rosa Flügel", ask: "die rosa Flügel", answer: "*Lunge*: Sie nimmt Sauerstoff auf." },
			{ id: "herz", x: 412, y: 212, r: 28, label: "rot, zwischen den Flügeln", ask: "das rote Organ in der Mitte", answer: "*Herz*: Es pumpt das Blut durch deinen Körper." },
			{ id: "magen", x: 432, y: 264, r: 28, label: "Beutel unter dem Herzen", ask: "der Beutel darunter", answer: "*Magen*: Er macht aus Essen einen Brei." },
			{ id: "darm", x: 400, y: 338, r: 40, label: "lange Schläuche ganz unten", ask: "die langen Schläuche unten", answer: "*Darm*: Hier kommen Nährstoffe ins Blut." },
		],
	},
	finalLook: "0 hirn lunge herz magen darm",
	hook: "Röntgenblick an! Finde *fünf Organe* im Körper.",
	found: "Kein Organ arbeitet allein. Zusammen bilden sie *Organsysteme*.",
	pieces: [
		{
			title: "Was ist ein Organsystem?",
			text: "Mehrere *Organe* mit einer *gemeinsamen Aufgabe* bilden ein *Organsystem*. Luftröhre und Lunge gehören zum *Atmungssystem*.",
			look: "a0",
		},
		{
			title: "Vier wichtige Systeme",
			text: "Jedes hat seine Aufgabe:",
			chips: [
				[c("cold", "Sauerstoff rein, Kohlenstoffdioxid raus", "Atmung: Lunge")],
				[c("heat", "verteilt Sauerstoff und Nährstoffe", "Blutkreislauf: Herz, Adern")],
				[c("matter", "zerlegt die Nahrung", "Verdauung: Magen, Darm")],
				[c("light", "steuert alles", "Nerven: Gehirn, Rückenmark")],
			],
			look: "0 hirn lunge herz magen darm",
		},
		{
			title: "Das Blut verbindet alle",
			text: "Das *Blut* holt *Sauerstoff* aus der Lunge und *Nährstoffe* aus dem Darm. Beides bringt es zu den Muskeln. Das *Nervensystem* steuert das, oft ohne dass du es merkst.",
			look: "a1",
		},
	],
	rounds: [
		tune(
			"Schalte das System ein",
			"Welches Organsystem ist gemeint?",
			SYSTEMS,
			[0],
			([a]) => ["*Atmungssystem*: Luftröhre und Lunge.", "*Blutkreislaufsystem*: Herz und Blutgefäße.", "*Verdauungssystem*: Speiseröhre, Magen und Darm.", "*Nervensystem*: Gehirn, Rückenmark und Nerven."][a],
			[
				["Es gibt den Befehl: Fang den Ball!", ([a]) => a === 3, "Befehle kommen aus dem Gehirn."],
				["Es pumpt und verteilt.", ([a]) => a === 1, "Welches Organ ist eine Pumpe?"],
				["Es zerlegt dein Pausenbrot.", ([a]) => a === 2, "Wohin rutscht das Brot nach dem Schlucken?"],
				["Es holt Sauerstoff aus der Luft.", ([a]) => a === 0, "Womit atmest du?"],
			],
			"Vier Systeme, ein Körper.",
		),
		place(
			"boxes",
			"Wer gehört wohin?",
			"Sortiere Organe und Aufgaben.",
			[["a", "Atmung", "cold"], ["b", "Blutkreislauf", "heat"], ["v", "Verdauung", "matter"], ["n", "Nerven", "light"]],
			[
				["Luftröhre", "a", "Durch sie strömt Luft."],
				["gibt Kohlenstoffdioxid ab", "a", "Das atmest du aus."],
				["Adern", "b", "In den Adern fließt Blut."],
				["bringt Sauerstoff bis in die Zehe", "b", "Wer liefert überallhin?"],
				["Darm", "v", "Hier wird Nahrung zerlegt."],
				["Rückenmark", "n", "Es leitet Signale vom Gehirn weiter."],
				["lässt dich bei Hitze die Hand wegziehen", "n", "Hier läuft blitzschnell ein Signal."],
			],
			"Jedes Organ kennt sein Team.",
		),
		mixer(
			"Tor!",
			"Tarek sprintet zum Ball und schießt. Was passiert im Körper?",
			["a3", "a3", "a0", "a1"],
			[
				["Das Gehirn schickt Befehle über", [["die Nerven", "", true], ["die Speiseröhre", "Durch die Speiseröhre rutscht nur Essen."]], "."],
				["Die Lunge nimmt mehr", [["Sauerstoff", "", true], ["Kohlenstoffdioxid", "Das gibt sie ab."]], "auf."],
				["Das Herz schlägt schneller, damit mehr Blut", [["zu den Muskeln", "", true], ["in den Magen", "Beim Sprint arbeiten vor allem die Beine."]], "kommt."],
			],
			"Drei Systeme für ein Tor.",
		),
	],
	tip: "Wer holt etwas aus der Lunge und etwas aus dem Darm ab?",
	slips: ["Die Speiseröhre transportiert nur Nahrung zum Magen.", "Knochen stützen. Sie liefern keinen Sauerstoff."],
	practice: {
		1: [
			choice("begriff", "Was ist ein Organsystem?", "mehrere Organe mit einer gemeinsamen Aufgabe", [["ein besonders großes Organ", "Ein einzelnes Organ ist noch kein System."], ["alle Knochen zusammen", "Das wäre das Skelett."]], "Magen und Darm zum Beispiel arbeiten zusammen bei der Verdauung.", "System heißt: Mehrere arbeiten zusammen."),
			tap("nerven", "Was gehört zum Nervensystem?", ["Gehirn", "Rückenmark", "Magen", "Nerven"], [0, 1, 3], "Der Magen gehört zur Verdauung.", "Eines davon verdaut."),
		],
		2: [
			choice("aufregung", "Vor dem Referat klopft Janas Herz, obwohl sie still sitzt. Welches System gab den Befehl?", "das Nervensystem", [["das Verdauungssystem", "Magen und Darm geben dem Herzen keine Befehle."], ["das Skelett", "Knochen senden keine Befehle."]], "Das Gehirn meldet Aufregung, das Herz schlägt schneller."),
			tap("wandern", "Mila wandert bergauf. Welche Systeme arbeiten?", ["Atmungssystem", "Blutkreislaufsystem", "Nervensystem", "gar keines"], [0, 1, 2], "Der Körper arbeitet immer im Team."),
			choice("strohhalm", "Du atmest nur durch einen Strohhalm und sollst rennen. Warum schaffst du es nicht lange?", "Den Muskeln fehlt Sauerstoff.", [["Den Muskeln fehlen Knochen.", "Die Knochen sind noch da."], ["Der Magen bekommt keine Luft.", "Der Magen braucht zum Rennen keine Luft."]], "Durch den Halm kommt zu wenig Luft in die Lunge."),
		],
	},
	jobs: ["Was macht ein Organsystem beim Treppensteigen?", "Warum reicht gutes Essen allein nicht?"],
	starts: ["Ein Organsystem ist …", "Beim Treppensteigen steuert …", "Das Blut bringt …"],
	topic: "vier Organsysteme im Team",
	note: "Kein Organ arbeitet allein.",
};

const HABITS: Control[] = [
	{ id: "a", label: "Schlaf", stops: ["6 Stunden", "10 Stunden"] },
	{ id: "b", label: "Handy", stops: ["bis zum Einschlafen", "30 Minuten vorher aus"] },
	{ id: "c", label: "Schulweg", stops: ["mit dem Auto", "mit dem Rad"] },
	{ id: "d", label: "Hände vor dem Essen", stops: ["nicht gewaschen", "mit Seife gewaschen"] },
];
const sum = (setting: number[]): number => setting.reduce((a, b) => a + b, 0);
const dayLook = (setting: number[]): string => `${setting.map((v, i) => `${"abcd"[i]}${v}`).join(" ")} n${sum(setting)}`;
const healthyDay: StudioLesson = {
	id: "nt5-gesund-im-alltag",
	picture: day,
	explore: {
		kind: "tune",
		controls: HABITS,
		start: [0, 0, 0, 0],
		look: dayLook,
		read: (setting) => ["Timos Akku ist *leer*. Der Tag wird schwer!", "Ein Anfang! Der Akku füllt sich *ein bisschen*.", "Der Akku ist *halb voll*.", "Fast geschafft! Es fehlt noch *eine* Gewohnheit.", "Der Akku ist *voll*. Timo ist fit für den Tag!"][sum(setting)],
		goal: (setting) => sum(setting) === 4,
	},
	finalLook: "a1 b1 c1 d1 n4",
	hook: "Timos *Akku* ist leer. Ändere seinen Tag, bis der Akku voll ist!",
	found: "*Vier kleine Gewohnheiten* halten deinen Körper fit.",
	pieces: [
		{
			title: "Schlafen lädt auf",
			text: "Kinder von zehn bis zwölf brauchen etwa *9 bis 11 Stunden Schlaf*. Dann speichert das Gehirn Gelerntes und die Muskeln erholen sich. Das Handy bleibt *30 Minuten vorher* aus.",
			look: "a1 b1 c0 d0 n2",
		},
		{
			title: "Bewegen und waschen",
			text: "*Bewegung an der frischen Luft* stärkt Herz, Lunge und Knochen. *Hände waschen* vor dem Essen und nach der Toilette, *Zähne putzen* zweimal am Tag.",
			look: "a0 b0 c1 d1 n2",
		},
		{
			title: "Klein anfangen",
			text: "Wechsle ab: *sitzen und bewegen*, Bildschirm und Pause. Kleine, *feste Gewohnheiten* klappen besser als ein riesiger Plan.",
			look: "a1 b1 c1 d1 n4",
		},
	],
	rounds: [
		place(
			"boxes",
			"Lädt auf oder kostet Kraft?",
			"Sortiere die Gewohnheiten.",
			[["p", "lädt den Akku", "safe"], ["m", "kostet Kraft", "heat"]],
			[
				["jeden Tag zur gleichen Zeit ins Bett", "p", "Feste Zeiten helfen beim Einschlafen."],
				["in der Pause draußen Fangen spielen", "p", "Bewegung an der Luft tut gut."],
				["nach der Toilette Hände waschen", "p", "So bleiben Keime weg."],
				["drei Stunden ohne Pause zocken", "m", "Augen und Rücken brauchen Pausen."],
				["mit dem Handy unter der Decke", "m", "Das helle Licht hält dich wach."],
				["nur fünf Stunden schlafen", "m", "Du brauchst fast doppelt so viel."],
			],
			"Du kennst deine Akku-Lader.",
		),
		tune(
			"Hilf Timo gezielt",
			"Ändere nur, was gefragt ist.",
			HABITS,
			[0, 0, 0, 0],
			(setting) => `Volle Felder im Akku: *${sum(setting)} von 4*.`,
			[
				["Timo gähnt in Mathe. Ändere die *zwei* Dinge für die Nacht!", ([a, b, w, h]) => a + b === 2 && w + h === 0, "Schlaf und Handy gehören zur Nacht. Der Rest bleibt, wie er war."],
				["Timo bekommt Bauchweh von Keimen. Was hilft noch?", ([a, b, , h]) => a + b === 2 && h === 1, "Lass die Nacht gut und wasch die Keime ab."],
				["Jetzt noch frische Luft am Morgen!", (setting) => sum(setting) === 4, "Wie kommt Timo mit Bewegung zur Schule?"],
			],
			"Schritt für Schritt zum vollen Akku.",
			{ look: dayLook },
		),
		mixer(
			"Ein Vorsatz, der hält",
			"Jana will gesünder leben. Bau einen Vorsatz, den sie durchhält.",
			null,
			[
				["Ich nehme mir", [["eine kleine Sache", "", true], ["alles auf einmal", "Wer alles ändert, gibt oft schnell auf."]], "vor."],
				["Ich mache sie", [["jeden Schultag zur gleichen Zeit", "", true], ["irgendwann", "Ohne feste Zeit vergisst man es leicht."]], "."],
				["Das heißt:", [["Um 20 Uhr liegt das Handy in der Küche", "", true], ["Nie wieder Handy", "So ein Verbot hält kaum jemand durch."]], "."],
			],
			"Klein, fest, machbar: So wird ein Vorsatz zur Gewohnheit.",
		),
	],
	tip: "Such etwas Kleines, das an jedem Schultag geht.",
	slips: ["Wer 20 Stunden wach bleibt, macht den Körper müde und krank.", "Ungewaschene Hände bringen Keime zum Essen."],
	practice: {
		1: [
			choice("schlaf", "Wie viel Schlaf brauchst du mit elf Jahren?", "etwa 9 bis 11 Stunden", [["etwa 5 bis 6 Stunden", "Dann bist du am nächsten Tag müde."], ["etwa 15 Stunden", "So lange schlafen nur Babys."]], "Im Schlaf lernt das Gehirn weiter und der Körper erholt sich.", "Rechne: von 21 Uhr bis 7 Uhr."),
			tap("haende", "Wann wäschst du dir die Hände?", ["vor dem Essen", "nach der Toilette", "nur am Sonntag", "nach dem Naseputzen"], [0, 1, 3], "Einmal in der Woche reicht nicht.", "Einmal pro Woche ist zu wenig."),
		],
		2: [
			choice("wecker", "Ben muss um 6:30 Uhr aufstehen und will 10 Stunden schlafen. Wann soll das Licht ausgehen?", "um 20:30 Uhr", [["um 22:30 Uhr", "Das wären nur 8 Stunden."], ["um 18:30 Uhr", "Das wären 12 Stunden."]], "Von 20:30 Uhr bis 6:30 Uhr sind es 10 Stunden."),
			choice("regen", "Mila will sich täglich bewegen. Heute regnet es stark. Was passt am besten?", "10 Minuten drinnen tanzen oder hüpfen", [["die Woche ausfallen lassen", "Eine kleine Form geht fast immer."], ["am Samstag alles nachholen", "Der Körper braucht regelmäßig Bewegung."]], "Eine feste Gewohnheit hat auch einen Regenplan."),
			tap("sitzen", "Du machst eine Stunde Hausaufgaben. Was tut dir gut?", ["zwischendurch aufstehen", "das Fenster öffnen", "nebenbei Videos schauen", "etwas Wasser trinken"], [0, 1, 3], "Videos nebenbei lenken ab und sind keine Pause."),
		],
	},
	jobs: ["Nenne drei gesunde Gewohnheiten und wie leicht sie fallen.", "Kann Timo seinen Plan durchhalten?"],
	starts: ["Leicht fällt mir …", "Schwer ist es, …", "Damit es klappt, …"],
	topic: "Timos leerer Akku",
	note: "Schlaf, Bewegung, saubere Hände, Pausen",
};

const digestion: StudioLesson = {
	id: "nt5-weg-der-nahrung",
	picture: foodWay,
	explore: {
		kind: "slide",
		from: "Biss",
		to: "Ende",
		label: "Weg des Apfels",
		stops: [
			"Ein Biss in den Apfel. Die Reise beginnt!",
			"*Mund*: Zähne zerkleinern, Speichel macht alles rutschig.",
			"*Speiseröhre*: Muskeln schieben den Bissen nach unten.",
			"*Magen*: Er knetet und mischt sauren Magensaft dazu.",
			"*Dünndarm*: Die Nährstoffe wandern ins Blut!",
			"*Dickdarm*: Der Körper holt sich Wasser zurück.",
			"*Enddarm*: Der Rest verlässt den Körper.",
		],
		goal: 6,
	},
	finalLook: "4",
	hook: "Reise mit dem *Apfel* durch den Körper! Wo kommen die Nährstoffe ins Blut?",
	found: "Im *Dünndarm* gehen die Nährstoffe ins Blut. Der Rest wandert weiter.",
	pieces: [
		{
			title: "Mund und Speiseröhre",
			text: "Die *Zähne* zerkleinern. Der *Speichel* beginnt, Stärke abzubauen. Wellen der Muskeln schieben den Bissen durch die *Speiseröhre*, sogar im Kopfstand!",
			look: "2",
		},
		{
			title: "Magen und Dünndarm",
			text: "Saurer *Magensaft* tötet viele Bakterien. Im meterlangen *Dünndarm* helfen Säfte aus *Leber, Gallenblase und Bauchspeicheldrüse*. Durch die *gefaltete Wand* gehen Nährstoffe ins Blut.",
			look: "4",
		},
		{
			title: "Dickdarm und Enddarm",
			text: "Der *Dickdarm* holt *Wasser* zurück. Unverdauliche Reste sammeln sich im *Enddarm* und verlassen den Körper.",
			look: "5",
		},
	],
	rounds: [
		place(
			"steps",
			"Die sechs Stationen",
			"Bring den Weg in die richtige Reihenfolge.",
			[["s1", "1.", "body"], ["s2", "2.", "body"], ["s3", "3.", "heat"], ["s4", "4.", "heat"], ["s5", "5.", "matter"], ["s6", "6.", "matter"]],
			[
				["Mund", "s1", "Hier geht es mit Zähnen los."],
				["Speiseröhre", "s2", "Sie verbindet Mund und Magen."],
				["Magen", "s3", "Hier wird geknetet."],
				["Dünndarm", "s4", "Er kommt direkt nach dem Magen."],
				["Dickdarm", "s5", "Hier wird Wasser zurückgeholt."],
				["Enddarm", "s6", "Hier ist die Reise zu Ende."],
			],
			"Sechs Stationen, ein langer Weg!",
		),
		spot(
			"Zeig es im Körper",
			"Tippe auf die richtige Stelle.",
			"0",
			[["mund", 210, 88, "Mund", 26], ["roehre", 210, 166, "langes gerades Rohr im Hals und in der Brust", 28], ["magen", 238, 264, "Beutel am Ende des Rohrs", 28], ["duenn", 214, 332, "dünne Schlingen in der Mitte des Bauchs", 28], ["dick", 160, 318, "dickerer Schlauch, der außen um die Schlingen läuft", 24]],
			[
				["Hier mischt sich Säure zum Brei.", "magen", "Gesucht ist der Beutel."],
				["Hier zermahlen Zähne das Essen.", "mund", "Die Reise beginnt ganz oben."],
				["Hier gehen Nährstoffe ins Blut.", "duenn", "Gesucht sind die dünnen Schlingen in der Mitte."],
				["Hier wird Wasser zurückgeholt.", "dick", "Gesucht ist der dickere Schlauch am Rand."],
				["Hier schieben Muskelwellen den Bissen.", "roehre", "Gesucht ist das lange gerade Rohr."],
			],
			"Du kennst den Weg auswendig!",
		),
		mixer(
			"Im Kopfstand trinken?",
			"Jonas behauptet: „Kopfüber kann man nicht schlucken.“ Stimmt das?",
			["0", "1", "2", "2"],
			[
				["Jonas hat", [["nicht recht", "", true], ["recht", "Im All gibt es kein Oben und Unten, und dort essen Menschen auch."]], "."],
				["Der Bissen fällt nicht, er wird", [["geschoben", "", true], ["gezogen von der Erde", "Dann ginge es im Kopfstand wirklich nicht."]], "."],
				["Das machen", [["Muskeln in der Speiseröhre", "", true], ["die Zähne", "Die Zähne zerkleinern nur."]], "."],
			],
			"Darum klappt Essen sogar im Weltall. Probier es aber nicht allein aus!",
		),
	],
	tip: "Denk an die gefaltete Wand mit dem roten Blutgefäß.",
	slips: ["In der Speiseröhre ist das Essen noch gar nicht zerlegt.", "Am Ende sind nur noch Reste übrig."],
	practice: {
		1: [
			choice("dick", "Was macht der Dickdarm?", "Er holt Wasser zurück.", [["Er kaut die Nahrung.", "Das machen die Zähne."], ["Er macht Magensaft.", "Der entsteht im Magen."]], "Aus dem flüssigen Rest wird Wasser ins Blut zurückgeholt.", "Denk an die blauen Tropfen."),
			tap("saft", "Wo wirken Verdauungssäfte auf das Essen?", ["Mund", "Magen", "Dünndarm", "Luftröhre"], [0, 1, 2], "In die Luftröhre darf nie Essen kommen.", "Eine Antwort gehört zur Atmung."),
		],
		2: [
			choice("falten", "Warum ist die Wand des Dünndarms so stark gefaltet?", "So ist viel mehr Fläche für Nährstoffe da.", [["Damit das Essen stecken bleibt.", "Es soll weiterwandern."], ["Damit er in den Magen passt.", "Der Dünndarm liegt hinter dem Magen."]], "Mehr Fläche heißt: Mehr Nährstoffe kommen ins Blut."),
			tap("danach", "Welche Stationen kommen erst nach dem Magen?", ["Dünndarm", "Speiseröhre", "Dickdarm", "Enddarm"], [0, 2, 3], "Die Speiseröhre führt vom Mund zum Magen."),
			choice("brot", "Kau Brot sehr lange. Es schmeckt süß! Warum?", "Der Speichel baut Stärke zu Zucker ab.", [["Im Brot war Zucker versteckt.", "Das klappt auch mit Brot ohne Zucker."], ["Die Zähne machen Zucker.", "Zähne zerkleinern nur."]], "Die Verdauung beginnt schon im Mund."),
		],
	},
	jobs: ["Verfolge ein Käsebrot durch vier Organe.", "Warum macht Schlingen Bauchdrücken?"],
	starts: ["Im Mund wird das Brot …", "Danach knetet …", "Im Dünndarm …"],
	topic: "die Reise eines Apfels",
	note: "Im Dünndarm gehen Nährstoffe ins Blut.",
};

const FOOD: Control[] = [
	{ id: "a", label: "Vollkornnudeln", stops: ["ohne", "dazu"] },
	{ id: "b", label: "Linsen", stops: ["ohne", "dazu"] },
	{ id: "c", label: "Olivenöl", stops: ["ohne", "dazu"] },
	{ id: "d", label: "Paprika und Wasser", stops: ["ohne", "dazu"] },
];
const JOBS_OF_FOOD = ["schnelle Energie", "Baustoffe", "Energiespeicher", "Schutz und Regler"];
const readMeal = (setting: number[]): string => {
	const open = JOBS_OF_FOOD.filter((_, i) => !setting[i]);
	if (open.length === 4) return "Der Teller ist *leer*. Keine Lampe leuchtet.";
	return open.length ? `Es fehlt noch: *${open.join(", ")}*.` : "Alle Lampen an! Der Körper bekommt *alles, was er braucht*.";
};
const nutrients: StudioLesson = {
	id: "nt5-naehrstoffe-und-energie",
	picture: meal,
	explore: {
		kind: "tune",
		controls: FOOD,
		start: [0, 0, 0, 0],
		read: readMeal,
		goal: (setting) => sum(setting) === 4,
	},
	finalLook: "a1 b1 c1 d1",
	hook: "Füll Milas Teller, bis *alle vier Lampen* leuchten!",
	found: "Jede Gruppe hat ihre Aufgabe. Erst *zusammen* sind sie stark.",
	pieces: [
		{
			title: "Drei liefern Energie",
			text: "Und sie sind auch Baustoffe:",
			chips: [
				[c("light", "schnelle Energie: Brot, Nudeln, Obst", "Kohlenhydrate")],
				[c("matter", "Speicher und Kälteschutz: Öl, Nüsse, Butter", "Fette")],
				[c("heat", "Muskeln: Linsen, Quark, Eier, Fisch", "Eiweiße")],
			],
			look: "a1 b1 c1 d0",
		},
		{
			title: "Vier halten alles am Laufen",
			text: "Sie liefern keine Energie, sind aber unverzichtbar:",
			chips: [
				[c("cold", "Transport im Blut", "Wasser"), c("safe", "z. B. Vitamin C im Obst", "Vitamine")],
				[c("plain", "Calcium für Knochen", "Mineralstoffe"), c("tool", "Eisen für den Sauerstoff", "Spurenelemente")],
			],
			look: "a0 b0 c0 d1",
		},
		{
			title: "Und Zusatzstoffe?",
			text: "Farbstoffe und Konservierungsstoffe in Fertigprodukten braucht der Körper *nicht* als Nährstoff. Bei der Verdauung werden Nährstoffe in *kleinste Bausteine* zerlegt.",
			look: "a1 b1 c1 d1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Aufgabe hat es?",
			"Sortiere die Lebensmittel nach ihrem wichtigsten Nährstoff.",
			[["k", "Kohlenhydrate", "light"], ["f", "Fette", "matter"], ["e", "Eiweiße", "heat"], ["r", "Regler und Transport", "safe"]],
			[
				["Haferflocken", "k", "Getreide liefert schnelle Energie."],
				["Reis", "k", "Reis ist Getreide mit viel Stärke."],
				["Rapsöl", "f", "Öl besteht fast nur aus einem Nährstoff."],
				["Walnüsse", "f", "Nüsse sind ein ergiebiger Speicher."],
				["Quark", "e", "Er liefert Baustoffe für Muskeln."],
				["Fisch", "e", "Er liefert Baustoffe für Muskeln."],
				["Leitungswasser", "r", "Es transportiert Stoffe im Blut."],
				["Vitamin C in Paprika", "r", "Vitamine liefern keine Energie."],
			],
			"Du liest einen Teller wie ein Profi.",
		),
		tune(
			"Koch nach Wunsch",
			"Leg nur das auf den Teller, was gefragt ist.",
			FOOD,
			[0, 0, 0, 0],
			readMeal,
			[
				["Nur schnelle Energie für den Sprint!", ([a, b, k, d]) => a === 1 && b + k + d === 0, "Kohlenhydrate sind der schnelle Treibstoff. Nur sie!"],
				["Dazu Baustoffe für die Muskeln!", ([a, b, k, d]) => a + b === 2 && k + d === 0, "Welches Lebensmittel liefert viel Eiweiß?"],
				["Und jetzt eine ausgewogene Mahlzeit!", (setting) => sum(setting) === 4, "Es fehlen noch Fett sowie Vitamine und Wasser."],
			],
			"So schmeckt es dem ganzen Körper.",
		),
		mixer(
			"Drei Gruppen im Vergleich",
			"Stell die Sätze richtig.",
			["a0 b0 c0 d0", "a1 b0 c0 d0", "a1 b0 c1 d0", "a1 b1 c1 d0"],
			[
				["Schnelle Energie liefern", [["Kohlenhydrate", "", true], ["Farbstoffe", "Farbstoffe liefern keine Energie."]], "."],
				["Am meisten Energie pro Gramm steckt in", [["Fetten", "", true], ["Wasser", "Wasser liefert gar keine Energie."]], "."],
				["Muskeln wachsen mit", [["Eiweißen", "", true], ["Vitaminen allein", "Vitamine regeln Vorgänge. Baustoff ist etwas anderes."]], "."],
			],
			"Treibstoff, Speicher, Baustoff: Das sind die großen drei.",
		),
	],
	tip: "Gesucht ist der schnelle Treibstoff. Was isst du vor dem Sport?",
	slips: ["Farbstoffe machen nur bunt.", "Spurenelemente sind wichtig, liefern aber keine Energie."],
	practice: {
		1: [
			choice("eiweiss", "Wofür braucht dein Körper Eiweiße vor allem?", "als Baustoff für Muskeln", [["als Farbe für die Haut", "Dafür sorgen die Pigmente."], ["als Ersatz für Wasser", "Wasser kann nichts ersetzen."]], "Eiweiße bauen Muskeln und Gewebe auf.", "Denk ans Wachsen."),
			tap("energie", "Welche drei liefern Energie?", ["Kohlenhydrate", "Wasser", "Fette", "Eiweiße"], [0, 2, 3], "Wasser transportiert, liefert aber keine Energie.", "Eines davon kommt aus dem Hahn."),
		],
		2: [
			choice("baer", "Bären fressen sich im Herbst dick. Welcher Nährstoff hilft ihnen im Winter?", "Fett als Energiespeicher", [["Vitamin C als Speicher", "Vitamine liefern keine Energie."], ["Wasser als Heizung", "Wasser liefert keine Energie."]], "Fett speichert viel Energie und schützt vor Kälte."),
			choice("knochen", "Jonas mag keine Milch. Welchen Stoff für die Knochen muss er anders bekommen, etwa aus Brokkoli?", "den Mineralstoff Calcium", [["den Farbstoff Rot", "Knochen brauchen keinen Farbstoff."], ["das Spurenelement Zucker", "Zucker ist ein Kohlenhydrat."]], "Calcium macht Knochen fest. Es steckt auch in grünem Gemüse."),
			tap("fruehstueck", "Haferflocken, Joghurt, Beeren und Nüsse: Was steckt darin?", ["Kohlenhydrate", "Eiweiße", "nur Farbstoffe", "Fette und Vitamine"], [0, 1, 3], "So ein Frühstück hat von allem etwas."),
		],
	},
	jobs: ["Welche Nährstoffe stecken im Mittagessen?", "Warum ersetzt das bunte Getränk kein Obst?"],
	starts: ["Die Kartoffeln liefern …", "Im Quark steckt …", "Der Salat bringt …"],
	topic: "vier Lampen und ein Teller",
	note: "Energie, Baustoff, Speicher, Regler",
};

const GUESS: Control[] = [{ id: "z", label: "Würfelzucker", stops: CUBES.map((n) => `${n} Stück`), slider: true }];
const BOX: Control[] = [
	{ id: "a", label: "Zum Beißen", stops: ["Schokocroissants", "Vollkornbrot mit Käse"] },
	{ id: "b", label: "Zum Knabbern", stops: ["Chips", "Apfel und Gurke"] },
	{ id: "c", label: "Zum Trinken", stops: ["Limonade", "Wasser"] },
];
const eating: StudioLesson = {
	id: "nt5-ernaehrung-bewerten",
	picture: sugarGuess,
	explore: {
		kind: "tune",
		controls: GUESS,
		start: [0],
		read: ([z]) => (z < 4 ? `*${CUBES[z]} Stück*? Es ist noch *mehr*!` : z === 4 ? "*Rund 16 Stück!* So viel steckt in einer halben Literflasche." : "*20 Stück* sind etwas zu viel. Geh ein Stück zurück."),
		goal: ([z]) => z === 4,
	},
	finalLook: "z4",
	hook: "Schätze: Wie viel *Würfelzucker* steckt in einer *halben Literflasche Limonade*?",
	found: "Rund *16 Stück*! Getrunken merkst du davon fast nichts.",
	pieces: [
		{
			title: "Versteckter Zucker",
			text: "Limo liefert in kurzer Zeit *viel Zucker*, macht aber *nicht satt*. Ein Glas ab und zu ist kein Problem. Es zählen die *Gewohnheiten* über Monate und Jahre.",
			look: "z4",
		},
		{
			title: "Was auf Dauer droht",
			text: "Zu viel Zucker und Fett fördern *Karies*, *Übergewicht* bis zur Fettleibigkeit (*Adipositas*) und später *Diabetes Typ 2*. Überschüssige Energie speichert der Körper als Fett.",
			picture: risks,
			look: "0",
		},
		{
			title: "So einfach geht es besser",
			text: "*Wasser* oder ungesüßter Tee, jeden Tag buntes *Gemüse und Obst*, *Vollkorn* statt Weißmehl, Zeit beim Essen. Und: *Zutatenliste lesen!*",
			picture: lunchBox,
			look: "a1 b1 c1",
		},
	],
	rounds: [
		tune(
			"Pack die Pausenbox um",
			"Tausche aus, bis die Box für jeden Tag passt.",
			BOX,
			[0, 0, 0],
			([a, b, d]) => `Gut für jeden Tag: *${a + b + d} von 3*.`,
			[
				["Tausche zuerst den *größten Zuckerlieferanten* unter den Getränken!", ([, , d]) => d === 1, "16 Stück Würfelzucker stecken in der Flasche."],
				["Jetzt etwas, das *lange satt* macht!", ([a, , d]) => a === 1 && d === 1, "Vollkorn sättigt länger als Weißmehl."],
				["Und zuletzt etwas *Frisches* statt Fett und Salz!", ([a, b, d]) => a + b + d === 3, "Chips sind fett und salzig. Was ist frisch?"],
			],
			"Diese Box macht dich bis zum Schluss fit.",
			{ picture: lunchBox },
		),
		place(
			"boxes",
			"Jeden Tag oder ab und zu?",
			"Nichts ist verboten. Aber wie oft?",
			[["t", "gut für jeden Tag", "safe"], ["a", "nur ab und zu", "heat"]],
			[
				["ungesüßter Früchtetee", "t", "Ohne Zucker darfst du viel davon trinken."],
				["Naturjoghurt mit Beeren", "t", "Hier ist kein Zucker zugesetzt."],
				["Karotten zum Knabbern", "t", "Gemüse geht immer."],
				["Eistee aus der Flasche", "a", "Schau auf die Zutatenliste: Zucker!"],
				["Burger mit Pommes", "a", "Viel Fett und Salz auf einmal."],
				["Gummibärchen", "a", "Sie bestehen zum größten Teil aus Zucker."],
			],
			"Die Mischung macht es.",
		),
		mixer(
			"Zutatenliste lesen",
			"Die Zutat, von der am meisten drin ist, steht ganz vorn. Prüfe: „Zucker, Palmöl, Haselnüsse, Kakao …“",
			null,
			[
				["Am meisten steckt darin", [["Zucker", "", true], ["Haselnuss", "Haselnüsse stehen erst an dritter Stelle."]], "."],
				["An zweiter Stelle steht", [["Fett", "", true], ["Eiweiß", "Palmöl ist ein Fett."]], "."],
				["Aufs Brot passt es", [["ab und zu", "", true], ["dreimal am Tag", "Bei so viel Zucker und Fett besser selten."]], "."],
			],
			"Wer die Liste liest, lässt sich nicht täuschen.",
		),
	],
	tip: "Zähl die Würfel im Bild: Was machen sie mit deinen Zähnen?",
	slips: ["Auch flüssiger Zucker landet im Blut.", "Viel Zucker schützt nicht, er erhöht das Risiko."],
	practice: {
		1: [
			tap("folgen", "Was kann zu viel Zucker auf Dauer fördern?", ["Karies", "Übergewicht", "bessere Augen", "Diabetes Typ 2"], [0, 1, 3], "Von Zucker werden die Augen nicht besser.", "Drei Krankheiten hast du gerade kennengelernt."),
			choice("durst", "Was ist der beste Durstlöscher für jeden Tag?", "Wasser", [["Limonade", "Darin steckt sehr viel Zucker."], ["Energydrink", "Er enthält viel Zucker und Koffein."]], "Wasser löscht Durst ganz ohne Zucker.", "Es kommt aus der Leitung."),
		],
		2: [
			type("rechnung", "Ein Stück Würfelzucker wiegt 3 g. In einem Becher Joghurt stecken 24 g Zucker. Wie viele Stück sind das?", ["8", "8 Stück", "acht"], "24 geteilt durch 3 ist 8."),
			choice("vergleich", "Zwei Müslis: A hat 28 g, B hat 6 g Zucker pro 100 g. Welches ist für jeden Tag besser?", "Müsli B", [["Müsli A", "A hat mehr als viermal so viel Zucker."], ["Beide sind gleich gut.", "Vergleiche die Zahlen pro 100 g."]], "Der Vergleich pro 100 g ist immer fair."),
			choice("fest", "Ben isst auf dem Geburtstag zwei Stück Torte. Wie bewertest du das?", "In Ordnung, es ist eine Ausnahme.", [["Davon wird Ben sofort krank.", "Einmal macht nicht krank."], ["Das sollte Ben jeden Tag so machen.", "Dann wäre es eine schlechte Gewohnheit."]], "Entscheidend ist, was du an den meisten Tagen isst."),
		],
	},
	jobs: ["Nenne Folgen und drei Verbesserungen für die Pause.", "Stimmt die Werbung auf dem Müsliriegel?"],
	starts: ["Auf Dauer drohen …", "Statt Limonade …", "In meine Box kommt …"],
	topic: "16 Stück Würfelzucker",
	note: "So viel Zucker steckt in 0,5 l Limo.",
};

export const BODY: StudioLesson[] = [systems, healthyDay, digestion, nutrients, eating];
