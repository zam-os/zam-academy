// Lernbereich 3, second part: skeleton, spine, joints and muscles, and what
// keeps a back healthy.
import { canal } from "../scenes/bonus";
import { ANGLES, armPull, bones, discs, eggTest, healthy, joint, joints, pullAt, satchelScale, WEIGHTS } from "../scenes/body";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, choice, mixer, place, spot, tap, tune } from "./make";

const skeleton: StudioLesson = {
	id: "nt5-skelett-aufbau",
	picture: bones,
	explore: {
		kind: "finds",
		spots: [
			{ id: "schaedel", x: 400, y: 38, r: 34, label: "der Kopf", ask: "der Kopf", answer: "*Schädel*: ein Helm aus Knochen für das Gehirn." },
			{ id: "rippen", x: 436, y: 134, r: 26, label: "die gebogenen Knochen", ask: "die gebogenen Knochen", answer: "*Brustkorb*: Rippen und Brustbein schützen Herz und Lunge." },
			{ id: "wirbel", x: 400, y: 184, r: 22, label: "die kleinen Knochen in der Mitte", ask: "die kleinen Knochen in der Mitte", answer: "*Wirbelsäule*: Sie trägt dich und umhüllt das Rückenmark." },
			{ id: "becken", x: 400, y: 226, r: 24, label: "die Schale darunter", ask: "die Schale darunter", answer: "*Becken*: Es trägt den Oberkörper." },
			{ id: "bein", x: 372, y: 284, r: 28, label: "der längste Knochen", ask: "der längste Knochen", answer: "*Oberschenkelknochen*: Er ist der längste Knochen im Körper." },
		],
	},
	finalLook: "schaedel rippen wirbel becken bein",
	hook: "Hallo, ich bin dein Skelett! Tippe *fünf Knochen* an. Was schützen sie?",
	found: "Knochen *stützen* dich und *schützen* weiche Organe.",
	pieces: [
		{
			title: "Drei große Teile",
			text: "Über *200 Knochen* hast du. Sie bilden *Schädel*, *Rumpf* (Wirbelsäule, Brustkorb, Schultergürtel, Becken) und *Gliedmaßen* (Arme und Beine).",
			look: "kopf rumpf glieder",
		},
		{
			title: "Aufgabe 1: stützen",
			text: "Das Skelett gibt dir deine *aufrechte Form*. An den Knochen setzen die *Muskeln* an. Becken und Beine tragen dein Gewicht.",
			look: "becken bein",
		},
		{
			title: "Aufgabe 2: schützen",
			text: "Der *Schädel* schützt das Gehirn, der *Brustkorb* Herz und Lunge, die *Wirbel* das Rückenmark. Knochen *leben*: Blutgefäße versorgen sie, innen sind sie leicht gebaut.",
			look: "schaedel rippen wirbel",
		},
	],
	rounds: [
		place(
			"boxes",
			"Drei Teile",
			"Wohin gehört der Knochen?",
			[["s", "Schädel", "tool"], ["r", "Rumpf", "heat"], ["g", "Gliedmaßen", "cold"]],
			[
				["Unterkiefer", "s", "Er gehört zum Kopf."],
				["Stirnbein", "s", "Fass dir an die Stirn."],
				["Rippen", "r", "Sie liegen um die Brust."],
				["Becken", "r", "Es liegt zwischen Bauch und Beinen und zählt zum Rumpf."],
				["Fingerknochen", "g", "Finger gehören zum Arm."],
				["Oberschenkelknochen", "g", "Er gehört zum Bein."],
			],
			"Über 200 Knochen, gut sortiert.",
		),
		spot(
			"Schutzalarm!",
			"Welche Knochen schützen? Tippe sie an.",
			"0",
			[["schaedel", 400, 38, "Schädel", 34], ["rippen", 436, 134, "Rippen", 26], ["wirbel", 400, 184, "Wirbel in der Mitte", 22], ["bein", 372, 284, "Oberschenkel", 28]],
			[
				["Ein Ball fliegt auf den Kopf. Wer schützt das Gehirn?", "schaedel", "Das Gehirn liegt im Kopf."],
				["Ein Ellbogen trifft die Brust. Wer schützt Herz und Lunge?", "rippen", "Gesucht sind gebogene Knochen."],
				["Du fällst auf den Rücken. Wer schützt das Rückenmark?", "wirbel", "Gesucht sind viele kleine Knochen übereinander."],
				["Du springst. Welcher Knochen trägt am meisten?", "bein", "Gesucht ist der längste Knochen."],
			],
			"Dein Skelett passt auf dich auf.",
		),
		mixer(
			"Skelett oder Regenwurm?",
			"Ein Regenwurm hat keine Knochen. Was fehlt ihm?",
			["0", "becken bein", "rippen", "schaedel rippen wirbel becken bein"],
			[
				["Ohne Knochen kann er nicht", [["aufrecht stehen", "", true], ["fühlen", "Fühlen kann er mit seiner Haut sehr gut."]], "."],
				["Knochen schützen zum Beispiel", [["das Herz", "", true], ["die Haare", "Haare liegen außen und brauchen keinen Knochen."]], "."],
				["Muskeln brauchen Knochen als", [["festen Halt", "", true], ["Nahrung", "Muskeln fressen keine Knochen."]], "."],
			],
			"Stützen, schützen, Halt geben.",
		),
	],
	tip: "Leg eine Hand auf die Rippen und atme tief ein. Was spürst du?",
	slips: ["Das Gehirn liegt im Schädel.", "Das sind Knochen, keine Organe."],
	practice: [
		choice("gehirn", "Welcher Teil des Skeletts schützt das Gehirn?", "der Schädel", [["das Becken", "Das Becken ist viel weiter unten."], ["die Rippen", "Sie schützen Herz und Lunge."]], "Der Schädel umschließt das Gehirn wie ein Helm.", "Klopf dir vorsichtig an den Kopf."),
		tap("aufgaben", "Welche Aufgaben hat das Skelett?", ["stützen", "schützen", "verdauen", "Muskeln Halt geben"], [0, 1, 3], "Verdaut wird in Magen und Darm.", "Eine Antwort gehört zu Magen und Darm."),
	],
	bonus: [
		bonusTap(
			"knochenbau",
			"Ein Bauklotz ist durchgehend aus schwerem Stein. Welche zwei Unterschiede erklären, warum ein echter Knochen gut zum Körper passt?",
			["Innen ist er leicht gebaut.", "Blutgefäße versorgen ihn.", "Sein Inneres ist vollständig leer.", "Nur Muskeln brauchen eine Blutversorgung."],
			[0, 1],
			"Im Inneren ist der Knochen leicht gebaut. Das spart Gewicht. Blutgefäße versorgen ihn, denn ein Knochen besteht aus lebendem Gewebe.",
			"Was macht einen Knochen leicht? Woran erkennst du, dass er lebt?",
		),
		choice(
			"rumpfkiste",
			"Im Skelettmodell sind Becken, Schultergürtel und ein Oberarmknochen übrig. Welcher Teil gehört in die Kiste für Gliedmaßen?",
			"Der Oberarmknochen",
			[["Das Becken", "Das Becken trägt die Beine. Zu welchem Teil des Skeletts gehört es selbst?"], ["Der Schultergürtel", "Der Schultergürtel verbindet die Arme mit dem Rumpf. Gehört er selbst zum Arm?"]],
			"Der Oberarmknochen gehört zum Arm und damit zu den Gliedmaßen. Becken und Schultergürtel gehören zum Rumpf.",
		),
	],
	jobs: ["Nenne die drei Teile und erkläre Stützen und Schützen.", "Wozu ein Helm, wenn der Schädel hart ist?"],
	starts: ["Das Skelett besteht aus …", "Stützen heißt zum Beispiel, …", "Schützen heißt zum Beispiel, …"],
	topic: "Knochen stützen und schützen",
	note: "Über 200 Knochen tragen dich.",
};

const HOP: Control[] = [
	{ id: "m", label: "Modell", stops: ["gerader Stab", "Doppel-S-Feder"] },
	{ id: "h", label: "Sprung", stops: ["klein", "groß"] },
];
const readHop = ([m, h]: number[]): string =>
	m ? "Die Feder *gibt nach*. Das Ei bleibt heil!" : h ? "Der harte Stoß geht *direkt nach oben*. Platsch!" : "Der Stab gibt nicht nach. Das Ei hat schon einen *Riss*.";
const spine: StudioLesson = {
	id: "nt5-wirbelsaeule",
	picture: eggTest,
	explore: {
		kind: "tune",
		controls: HOP,
		start: [0, 0],
		read: readHop,
		goal: ([m, h]) => m === 1 && h === 1,
	},
	finalLook: "m1 h1",
	hook: "Der *Eiertest*! Bring das Ei heil durch den *großen Sprung*.",
	found: "Die *Doppel-S-Form* federt Stöße ab, genau wie deine Wirbelsäule.",
	pieces: [
		{
			title: "Von vorn gerade, von der Seite geschwungen",
			text: "Von der Seite hat deine Wirbelsäule eine *Doppel-S-Form*. Sie gibt bei jedem Schritt nach *wie eine Feder*. So kannst du *aufrecht gehen*.",
			look: "m1 h0",
		},
		{
			title: "Wirbel und Bandscheiben",
			text: "Sie besteht aus vielen *Wirbeln*: Hals-, Brust- und Lendenwirbel, Kreuzbein und Steißbein. Zwischen den beweglichen liegen elastische *Bandscheiben* aus Knorpel mit weichem Kern: *Stoßdämpfer*!",
			picture: discs,
			look: "0",
		},
		{
			title: "Ein Tunnel für das Rückenmark",
			text: "Die Löcher der Wirbel bilden zusammen den *Wirbelkanal*. Darin liegt das empfindliche *Rückenmark* gut geschützt.",
			picture: discs,
			look: "0",
		},
	],
	rounds: [
		tune(
			"Drei Eier, drei Versuche",
			"Stell den Versuch so ein, dass passiert, was gefragt ist.",
			HOP,
			[1, 0],
			([m, h]) => `${m ? "Doppel-S-Feder" : "Gerader Stab"}, ${h ? "großer" : "kleiner"} Sprung: Das Ei ist *${m ? "heil" : h ? "zerbrochen" : "angeknackst"}*.`,
			[
				["Rührei! Das Ei soll ganz zerbrechen.", ([m, h]) => m === 0 && h === 1, "Welches Modell gibt nicht nach? Und welcher Sprung ist härter?"],
				["Das Ei hat nur einen Riss.", ([m, h]) => m === 0 && h === 0, "Derselbe Stab, aber ein kleinerer Sprung."],
				["Großer Sprung, und das Ei bleibt heil!", ([m, h]) => m === 1 && h === 1, "Nimm das Modell, das wie eine Feder nachgibt."],
			],
			"Federn schützt, starr sein nicht.",
		),
		place(
			"boxes",
			"Stab oder Wirbelsäule?",
			"Was passt zu welchem Modell?",
			[["s", "gerader Stab", "matter"], ["w", "Wirbelsäule", "body"]],
			[
				["Stöße gehen fast ungebremst nach oben.", "s", "Starre Dinge leiten Stöße weiter."],
				["ein einziges starres Stück", "s", "Er hat keine Gelenke."],
				["Bandscheiben dämpfen.", "w", "Bandscheiben gibt es nur in deinem Rücken."],
				["schwingt bei jedem Schritt mit", "w", "Die Doppel-S-Form federt."],
				["schützt das Rückenmark im Kanal", "w", "Ein Stab hat keinen Kanal."],
			],
			"Dein Rücken ist besser gebaut als jeder Stab.",
		),
		mixer(
			"Wie ein guter Turnschuh",
			"Nele vergleicht die Bandscheiben mit der Sohle ihrer Turnschuhe. Passt das?",
			["m0 h1", "m0 h0", "m1 h0", "m1 h1"],
			[
				["Bandscheiben liegen", [["zwischen den Wirbeln", "", true], ["im Magen", "Such sie im Rücken."]], "."],
				["Beim Springen werden sie", [["etwas zusammengedrückt", "", true], ["steinhart", "Dann könnten sie nicht dämpfen."]], "."],
				["Danach", [["federn sie zurück", "", true], ["bleiben sie platt", "Sie sind elastisch wie die Schuhsohle."]], "."],
			],
			"Der Vergleich passt: Beide dämpfen Stöße.",
		),
	],
	tip: "Was hat die Feder, was der Stab nicht hat? Und was liegt zwischen den Wirbeln?",
	slips: ["Genau das wäre der Stab: Er gibt nicht nach.", "Wirbelsäule und Becken sind fest verbunden."],
	practice: [
		choice("form", "Welche Form hat die Wirbelsäule von der Seite?", "ein doppeltes S", [["eine gerade Linie", "So sieht sie nur von vorn aus."], ["ein Kreis", "Dann könntest du nicht stehen."]], "Die Doppel-S-Form federt wie eine Feder.", "Schau dir das Modell mit dem heilen Ei an."),
		tap("teile", "Was gehört zur Wirbelsäule?", ["Wirbel", "Bandscheiben", "Rippen", "Wirbelkanal"], [0, 1, 3], "Die Rippen gehören zum Brustkorb.", "Eines davon schützt Herz und Lunge."),
	],
	bonus: [
		{ ...bonusType(
			"wirbelmodell",
			"Das Bild zeigt einen Stapel aus Modellwirbeln. Die Öffnungen liegen genau übereinander. Welcher Teil der Wirbelsäule entsteht so? Schreibe den Fachbegriff.",
			["Wirbelkanal", "der Wirbelkanal", "ein Wirbelkanal", "Spinalkanal", "Rückenmarkskanal"],
			"Die Öffnungen der Wirbel bilden zusammen den Wirbelkanal. In diesem geschützten Gang liegt das empfindliche Rückenmark.",
			"Gesucht ist der Hohlraum, nicht das, was in ihm liegt.",
		), diagram: canal },
		choice(
			"blick",
			"Nele will testen, wie die Form der Wirbelsäule Stöße abfedert. Welcher Vergleich macht den Einfluss der Form am deutlichsten?",
			"Gleiche Stöße auf zwei Drähte, die sich nur in der Form unterscheiden",
			[["Gleiche Stöße auf einen Holzstab und auf eine gebogene Metallfeder", "Neben der Form ändert sich auch das Material. Was könnte die Wirkung noch erklären?"], ["Verschieden starke Stöße auf zwei gleich gebogene Drähte", "Hier unterscheidet sich die Stärke des Stoßes. Unterscheiden sich auch die Formen?"]],
			"Ein gerader und ein doppelt gebogener Draht gleicher Art erhalten gleiche Stöße. So ändert Nele nur die Form und kann ihre Wirkung auf das Abfedern vergleichen.",
		),
	],
	jobs: ["Erkläre den Versuch mit Stab und Feder.", "Warum bist du morgens größer als abends?"],
	starts: ["Der gerade Stab …", "Die Doppel-S-Form …", "Die Bandscheiben …"],
	topic: "der Eiertest",
	note: "Die Doppel-S-Form federt Stöße ab.",
};

const ELBOW: Control[] = [{ id: "a", label: "Ellbogen", stops: ANGLES.map((angle) => (angle === 160 ? "gestreckt" : angle === 40 ? "ganz gebeugt" : `${angle}°`)), slider: true }];
const readArm = ([a]: number[]): string =>
	({
		triceps: "Der *Trizeps* zieht und streckt den Arm.",
		none: "Der Arm hängt locker. Beide Muskeln haben Pause.",
		biceps: "Der *Bizeps* zieht, wird kurz und dick. Der Trizeps ist locker.",
	})[pullAt(ANGLES[a])];
const moving: StudioLesson = {
	id: "nt5-gelenke-und-muskeln",
	picture: armPull,
	explore: {
		kind: "tune",
		controls: ELBOW,
		start: [0],
		read: readArm,
		goal: ([a]) => a === 6,
	},
	finalLook: "a6",
	hook: "Beuge den Arm *ganz*! Welcher Muskel wird *dick*?",
	found: "Zum Beugen zieht der *Bizeps*, zum Strecken der *Trizeps*.",
	pieces: [
		{
			title: "So ist ein Gelenk gebaut",
			text: "Der *Gelenkkopf* sitzt in der *Gelenkpfanne*. Glatter *Knorpel* und *Gelenkschmiere* lassen beide gleiten. Außen hält die *Gelenkkapsel* alles zusammen.",
			picture: joint,
			look: "0",
		},
		{
			title: "Drei Gelenkformen",
			text: "*Kugelgelenk* (Schulter, Hüfte): alle Richtungen. *Scharniergelenk* (Ellbogen, Knie): beugen und strecken. *Sattelgelenk* (Daumen): vor und zurück, links und rechts.",
			picture: joints,
			look: "0",
		},
		{
			title: "Muskeln können nur ziehen",
			text: "*Sehnen* verbinden Muskel und Knochen. Ein Muskel kann sich nur *zusammenziehen*, nie drücken. Darum braucht jeder einen *Gegenspieler*, der zurückzieht.",
			look: "a4",
		},
	],
	rounds: [
		tune(
			"Muskel-Regie",
			"Stell den Arm so, dass es stimmt.",
			ELBOW,
			[2],
			readArm,
			[
				["Der Trizeps soll ziehen.", ([a]) => a === 0, "Der Trizeps streckt den Arm."],
				["Der Bizeps soll ziehen.", ([a]) => pullAt(ANGLES[a]) === "biceps", "Der Bizeps beugt den Arm."],
				["Beide Muskeln sollen Pause haben.", ([a]) => pullAt(ANGLES[a]) === "none", "Such eine Stellung zwischen Beugen und Strecken."],
			],
			"Immer zieht nur einer kräftig.",
		),
		place(
			"boxes",
			"Welches Gelenk ist das?",
			"Beweg dich selbst und sortiere!",
			[["k", "Kugelgelenk", "body"], ["s", "Scharniergelenk", "tool"], ["d", "Sattelgelenk", "matter"]],
			[
				["Schulter: Arm kreisen", "k", "Geht es in alle Richtungen?"],
				["Hüfte: Bein nach außen drehen", "k", "Drehen geht nur mit einer Kugel."],
				["Knie: Fußball schießen", "s", "Das Knie klappt wie eine Tür."],
				["Ellbogen: Glas zum Mund führen", "s", "Der Ellbogen klappt wie eine Tür."],
				["Daumen: Stift greifen", "d", "Der Daumen geht vor, zurück und zur Seite."],
			],
			"Kugel, Tür und Sattel: alles in dir.",
		),
		mixer(
			"Das Seil-Problem",
			"Ben sagt: „Ein Muskel reicht doch.“ Hilf ihm!",
			["a0", "a2", "a4", "a6"],
			[
				["Ein Muskel ist wie ein Seil: Er kann nur", [["ziehen", "", true], ["drücken", "Drück mal mit einem Seil!"]], "."],
				["Hat der Bizeps den Arm gebeugt, muss ihn", [["der Trizeps", "", true], ["die Sehne", "Die Sehne überträgt nur den Zug."]], "zurückziehen."],
				["Solche Muskelpaare heißen", [["Gegenspieler", "", true], ["Zwillinge", "Sie arbeiten gegeneinander, nicht gleich."]], "."],
			],
			"Zwei Seile, zwei Richtungen: Das ist das Gegenspielerprinzip.",
		),
	],
	tip: "Denk an ein Seil. Was kann es, was kann es nicht?",
	slips: ["Beide sind Muskeln, und beide haben Sehnen.", "Fast alle Gelenke haben Gegenspieler."],
	practice: [
		choice("sehne", "Was verbindet einen Muskel mit dem Knochen?", "eine Sehne", [["eine Bandscheibe", "Bandscheiben liegen zwischen Wirbeln."], ["eine Ader", "In Adern fließt Blut."]], "Sehnen sind zäh und übertragen den Zug.", "Du spürst eine hinten über der Ferse."),
		tap("gelenk", "Was gehört zu einem Gelenk?", ["Knorpel", "Gelenkschmiere", "Magensaft", "Gelenkkapsel"], [0, 1, 3], "Magensaft gehört zur Verdauung.", "Eines davon ist sauer und liegt im Bauch."),
	],
	bonus: [
		choice(
			"greifarm",
			"Ein Modellarm soll sich am oberen Ende in viele Richtungen bewegen und in der Mitte nur beugen und strecken. Welche Gelenke passen von oben nach unten?",
			"Kugelgelenk und Scharniergelenk",
			[["Scharniergelenk und Kugelgelenk", "Damit wäre das obere Gelenk auf eine Bewegungsebene beschränkt."], ["Kugelgelenk und Sattelgelenk", "Das untere Gelenk soll nur beugen und strecken. Ein Sattelgelenk erlaubt auch seitliche Bewegungen."]],
			"Oben erlaubt das Kugelgelenk viele Richtungen wie an der Schulter. In der Mitte genügt ein Scharniergelenk zum Beugen und Strecken wie am Ellbogen.",
		),
		bonusTap(
			"gleiten",
			"Im Gelenkmodell reiben die Knochenenden direkt aufeinander. Welche zwei fehlenden Bestandteile helfen im Körper beim Gleiten?",
			["Sehne", "Glatter Knorpel", "Gegenspieler des Muskels", "Gelenkschmiere"],
			[1, 3],
			"Glatter Knorpel bedeckt die Gelenkflächen. Gelenkschmiere lässt sie leicht aneinander vorbeigleiten. Zusammen vermindern sie die Reibung.",
			"Suche die glatte Schicht auf den Gelenkflächen und die Flüssigkeit dazwischen.",
		),
	],
	jobs: ["Beschreibe, wie du eine Flasche hebst und abstellst.", "Wozu braucht ein Gelenk Knorpel und Schmiere?"],
	starts: ["Beim Anheben zieht …", "Der Gegenspieler …", "Der Ellbogen ist ein …"],
	topic: "Muskeln als Gegenspieler",
	note: "Ein Muskel kann nur ziehen.",
};

const BACK: Control[] = [
	{ id: "h", label: "Jonas hebt", stops: ["mit rundem Rücken", "aus den Knien"] },
	{ id: "t", label: "Mila trägt", stops: ["über einer Schulter", "mit beiden Gurten"] },
	{ id: "s", label: "Jana sitzt", stops: ["krumm am Handy", "aufrecht"] },
];
const PACK: Control[] = [
	{ id: "b", label: "Bücher", stops: ["alle der Woche", "nur für heute"] },
	{ id: "f", label: "Flaschen", stops: ["zwei volle", "eine"] },
	{ id: "k", label: "Gurte", stops: ["einer, lang", "beide, eng"] },
];
const kilo = (b: number, f: number): string => WEIGHTS[b][f].toFixed(1).replace(".", ",");
const posture: StudioLesson = {
	id: "nt5-haltung-und-sport",
	picture: healthy,
	explore: {
		kind: "tune",
		controls: BACK,
		start: [0, 0, 0],
		read: (setting) => ["Aua! Drei Rücken tun weh.", "Ein Rücken atmet auf.", "Schon zwei Rücken geht es gut.", "Alle drei Rücken sind *entlastet*!"][setting.reduce((a, b) => a + b, 0)],
		goal: ([h, t, s]) => h + t + s === 3,
	},
	finalLook: "h1 t1 s1",
	hook: "Drei Kinder, drei schmerzende Rücken. *Hilf allen dreien!*",
	found: "Gerader Rücken, beide Gurte, aufrecht sitzen: Das tut gut.",
	pieces: [
		{
			title: "Was dem Rücken schadet",
			text: "Lange *einseitige oder schiefe Belastung* und schwache Muskeln fördern *Haltungsschäden*: einen *Rundrücken* (oben zu rund) oder ein *Hohlkreuz* (unten zu stark gebogen).",
			look: "h0 t0 s0",
		},
		{
			title: "Heben und tragen",
			text: "*In die Knie gehen*, Last *nah am Körper*, Rücken gerade, aus den Beinen aufstehen. Ranzen mit *beiden Gurten* eng tragen. Richtwert: höchstens etwa *10 bis 15 %* deines Gewichts.",
			look: "h1 t1 s0",
		},
		{
			title: "Bewegen statt erstarren",
			text: "Setz dich oft anders hin, steh auf, *streck dich*. *Schwimmen, Radfahren oder Turnen* machen die Rumpfmuskeln stark und schonen die Gelenke.",
			look: "h1 t1 s1",
		},
	],
	rounds: [
		tune(
			"Milas Ranzen auf der Waage",
			"Mila wiegt 40 kg. 10 bis 15 % davon sind 4 bis 6 kg.",
			PACK,
			[0, 0, 0],
			([b, f, k]) => `Der Ranzen wiegt *${kilo(b, f)} kg*. Er ist ${WEIGHTS[b][f] > 6 ? "*zu schwer*" : "*in Ordnung*"} und sitzt ${k ? "*eng am Rücken*" : "*schief*"}.`,
			[
				["Bring den Ranzen unter 6 kg!", ([b]) => b === 1, "Was wiegt am meisten?"],
				["Er soll so leicht wie möglich sein.", ([b, f]) => b === 1 && f === 1, "Eine Flasche kannst du in der Schule nachfüllen."],
				["Jetzt noch richtig aufsetzen!", ([b, f, k]) => b + f + k === 3, "Wie verteilt sich das Gewicht auf beide Schultern?"],
			],
			"Leicht gepackt und eng getragen!",
			{ picture: satchelScale },
		),
		place(
			"steps",
			"Die schwere Kiste",
			"Bring das Heben in die richtige Reihenfolge.",
			[["s1", "1.", "tool"], ["s2", "2.", "tool"], ["s3", "3.", "safe"], ["s4", "4.", "safe"]],
			[
				["nah an die Kiste stellen", "s1", "Zuerst kommt der richtige Platz."],
				["in die Knie gehen, Rücken gerade", "s2", "Erst runter, dann greifen."],
				["Kiste eng an den Körper ziehen", "s3", "Vor dem Aufstehen kommt die Last an den Bauch."],
				["mit den Beinen aufstehen", "s4", "Die Kraft kommt am Ende aus den Beinen."],
			],
			"So heben auch Profis.",
		),
		place(
			"boxes",
			"Gut oder schlecht für den Rücken?",
			"Sortiere den Alltag.",
			[["g", "tut gut", "safe"], ["s", "belastet", "heat"]],
			[
				["abends den Ranzen ausmisten", "g", "So bleibt er leicht."],
				["zwischen Aufgaben aufstehen", "g", "Wechsel hält den Rücken wach."],
				["zweimal die Woche schwimmen", "g", "Das stärkt die Rumpfmuskeln."],
				["Tasche immer an derselben Schulter", "s", "Das belastet nur eine Seite."],
				["zwei Stunden gebeugt zocken", "s", "Der Nacken trägt die ganze Zeit den Kopf."],
				["Kiste mit rundem Rücken hochreißen", "s", "Ein Ruck am runden Rücken drückt auf die Bandscheiben."],
			],
			"Dein Rücken sagt danke!",
		),
	],
	tip: "Woher kommt die Kraft: aus dem Rücken oder aus den Beinen?",
	slips: ["Ein Ruck mit rundem Rücken belastet die Bandscheiben stark.", "Einseitig ziehen belastet nur eine Seite."],
	practice: [
		choice("ranzen", "Wie trägst du den Ranzen richtig?", "mit beiden Gurten, eng am Rücken", [["mit einem Gurt, schön locker", "So hängt das Gewicht an einer Seite."], ["am Griff in der Hand", "Dann zieht das Gewicht nur an einer Seite."]], "So verteilt sich das Gewicht auf beide Schultern.", "Denk an Mila im Bild."),
		tap("sport", "Welche Sportarten schonen die Gelenke?", ["Schwimmen", "Radfahren", "ständig von der Mauer springen", "Turnen"], [0, 1, 3], "Harte Sprünge belasten die Gelenke.", "Eines davon ist kein Sport, sondern ein harter Stoß."),
	],
	bonus: [
		bonusType(
			"ausgleich",
			"In der linken Tasche sind 4 kg, in der rechten 2 kg. Wie viel muss von links nach rechts umgepackt werden, damit beide gleich schwer sind?",
			["1", "1 kg", "1 Kilogramm", "ein Kilo", "ein Kilogramm", "eins", "1 Kilo"],
			"1 kg wechselt die Seite. Links bleiben 3 kg und rechts sind dann auch 3 kg. So verteilt sich das Gewicht gleichmäßig.",
			"Jedes umgepackte Kilo macht die eine Seite leichter und die andere genauso viel schwerer.",
		),
		bonusTap(
			"lernplatz",
			"Nele sitzt beim Lernen lange in derselben Haltung. Welche zwei Änderungen bringen Abwechslung in die Belastung ihres Rückens?",
			["Während der ganzen Lernzeit steif aufrecht sitzen", "Sich immer auf denselben Arm stützen", "Zwischendurch aufstehen und sich strecken", "Die Sitzhaltung öfter wechseln"],
			[2, 3],
			"Wer aufsteht und sich streckt, unterbricht das Sitzen. Ein Wechsel der Sitzhaltung verteilt die Belastung anders. So bleibt der Rücken nicht lange in derselben Position.",
			"Überlege, welche Vorschläge Bewegung in den Lernalltag bringen.",
		),
	],
	jobs: ["Nenne zwei Haltungsschäden und vier Regeln dagegen.", "Ist der Ranzen mit 8,2 kg zu schwer?"],
	starts: ["Ein Rundrücken entsteht, wenn …", "Beim Heben …", "Beim Lernen …"],
	topic: "drei Rücken und ihre Tricks",
	note: "Beide Gurte, gerader Rücken, viel Bewegung",
};

export const MOVING: StudioLesson[] = [skeleton, spine, moving, posture];
