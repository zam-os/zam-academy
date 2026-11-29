import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import { BALLS, FLOORS, STATEMENTS, bounceHeight, differences } from "../lab/physics";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const ballNames = BALLS.map((ball) => ball.name);

const hypothesisLab: LabDefinition = {
	kind: "hypothesis",
	title: "Zwei Versuche mit springenden Bällen",
	intro:
		"Stelle Versuch A und Versuch B ein. Ein fairer Vergleich ändert nur eine Größe. Die Rücksprunghöhe zeigt das Modell ohne Messfehler.",
	params: [
		select("ballA", "Versuch A: Ball", ballNames),
		select("floorA", "Versuch A: Boden", FLOORS),
		slider("hA", "Versuch A: Fallhöhe", 20, 200, 100, "cm", 20),
		select("ballB", "Versuch B: Ball", ballNames),
		select("floorB", "Versuch B: Boden", FLOORS),
		slider("hB", "Versuch B: Fallhöhe", 20, 200, 100, "cm", 20),
	],
	readouts: [
		{ key: "a", label: "Rücksprung A", unit: "cm", compute: (v) => bounceHeight(v.ballA, v.floorA, v.hA) },
		{ key: "b", label: "Rücksprung B", unit: "cm", compute: (v) => bounceHeight(v.ballB, v.floorB, v.hB) },
		{
			key: "fair",
			label: "Vergleich",
			emphasis: true,
			compute: (v) => {
				const changed = differences(v);
				if (changed.length === 0) return "Beide Versuche sind gleich: Es gibt nichts zu vergleichen.";
				if (changed.length === 1) return "Fair: Nur die Größe „" + changed[0] + "“ ist verschieden.";
				return "Nicht fair: " + changed.join(" und ") + " sind verschieden.";
			},
		},
	],
	goals: [
		goal(
			"height",
			"Prüfe fair die Hypothese „Je größer die Fallhöhe, desto höher der Rücksprung“: Ändere nur die Fallhöhe.",
			(v) => differences(v).join() === "Fallhöhe",
		),
		goal(
			"floor",
			"Zeige mit einem fairen Vergleich, dass der Boden den Rücksprung beeinflusst.",
			(v) => differences(v).join() === "Boden",
		),
		goal(
			"falsify",
			"Widerlege die Hypothese „Jeder Ball springt mindestens halb so hoch zurück“ mit Versuch B.",
			(v) => bounceHeight(v.ballB, v.floorB, v.hB) * 2 < v.hB,
		),
	],
};

const evaluateLab: LabDefinition = {
	kind: "evaluate",
	title: "Aussagen sortieren: sachlich oder wertend?",
	intro:
		"Wähle eine Aussage und ordne sie ein. Eine sachliche Aussage kann man durch Beobachten oder Messen prüfen. Eine wertende Aussage drückt eine Meinung aus.",
	params: [
		select("statement", "Aussage", ["Aussage wählen", ...STATEMENTS.map((_s, i) => "Aussage " + (i + 1))]),
		select("verdict", "Deine Einordnung", ["noch offen", "sachlich", "wertend"]),
	],
	readouts: [
		{
			key: "text",
			label: "Aussage",
			compute: (v) => (v.statement ? "„" + STATEMENTS[v.statement - 1].text + "“" : "Wähle eine der sechs Aussagen."),
		},
		{
			key: "check",
			label: "Rückmeldung",
			emphasis: true,
			compute: (v) => {
				if (!v.statement || !v.verdict) return "Noch nicht eingeordnet.";
				const s = STATEMENTS[v.statement - 1];
				return s.kind === v.verdict ? "Richtig. " + s.reason : "Noch nicht: Lässt sich die Aussage messen oder beobachten?";
			},
		},
	],
	goals: [
		goal(
			"fact",
			"Ordne eine sachliche Aussage über Technik richtig ein.",
			(v) => v.statement > 0 && STATEMENTS[v.statement - 1].topic === "technik" && v.verdict === 1,
		),
		goal(
			"opinion",
			"Ordne eine wertende Aussage richtig ein.",
			(v) => v.statement > 0 && STATEMENTS[v.statement - 1].kind === 2 && v.verdict === 2,
		),
		goal(
			"risk",
			"Finde eine sachliche Aussage, mit der man eine Sicherheitsregel begründen kann.",
			(v) => v.statement > 0 && STATEMENTS[v.statement - 1].topic === "risiko" && v.verdict === 1,
		),
	],
};

const RATIOS = [
	{ ball: "Flummi", floor: "Steinboden", r: 0.8 },
	{ ball: "Flummi", floor: "Teppich", r: 0.6 },
	{ ball: "Tennisball", floor: "Steinboden", r: 0.55 },
	{ ball: "Tennisball", floor: "Teppich", r: 0.4 },
];

export const STAGE_ARBEITEN = makeStage(
	{
		id: "arbeiten",
		stageNumber: 1,
		title: "Wie Forschende arbeiten",
		subtitle: "Hypothesen prüfen, Daten auswerten, sachlich bewerten",
		icon: "🔎",
		accent: "#087c78",
		badgeTitle: "Forschungsprofi",
		lehrplanLabel: "NT8 · LB 1 Naturwissenschaftliches Arbeiten (physikalische Perspektive)",
	},
	[
		{
			id: "hypothesen",
			title: "Eine Vermutung im Versuch prüfen",
			subtitle: "Stelle eine Hypothese auf, plane einen fairen Versuch und werte die Messwerte aus.",
			section: "1",
			why: "Ob Elektromagnet, Motor oder Kraftwerk: In der Physik gilt nur, was ein Versuch zeigt. Mit einem fairen Versuch findest du heraus, welche Größe wirklich etwas bewirkt.",
			text: [
				"Naturwissenschaftlerinnen und Naturwissenschaftler gehen in Schritten vor. Sie stellen eine <strong>Frage</strong> und formulieren eine <strong>Hypothese</strong>: eine begründete Vermutung. Oft ist sie ein Je-desto-Satz, zum Beispiel „Je größer die Fallhöhe, desto höher springt der Ball zurück.“ Danach planen sie einen Versuch, messen, werten aus und prüfen die Hypothese.",
				"Ein Versuch ist <strong>fair</strong>, wenn du nur eine Größe änderst und alle anderen gleich lässt. Nur dann weißt du, was die Wirkung verursacht. Die Messwerte schreibst du in eine Tabelle und stellst sie in einem Diagramm dar. Passen sie zur Hypothese, ist sie <strong>bestätigt</strong> (verifiziert). Widerspricht eine zuverlässige Messung, ist sie <strong>widerlegt</strong> (falsifiziert). Prüfe auch, ob ein Messwert überhaupt zur Frage gehört.",
				"Im <strong>Protokoll</strong> stehen Frage, Hypothese, Material, Durchführung, Messwerte, Auswertung und Ergebnis. So kann jemand anderes den Versuch wiederholen.",
			],
			example:
				"Lea lässt einen Flummi auf Steinboden aus 50 cm, 100 cm und 150 cm fallen. Er springt 40 cm, 80 cm und 120 cm hoch. Jeder Rücksprung ist 0,8-mal so groß wie die Fallhöhe. Die Hypothese „Je größer die Fallhöhe, desto höher der Rücksprung“ ist für diesen Ball bestätigt. Einen Teppich hat sie dabei nicht getestet.",
			rule: "Ändere in einem Versuch nur eine Größe. Passen zuverlässige Messwerte zur Hypothese, ist sie bestätigt; widersprechen sie, ist sie widerlegt.",
			formulas: [
				{ name: "Erkenntnisweg", html: "Frage → Hypothese → Versuch planen → messen → auswerten → Hypothese prüfen", quantities: "Jeden Schritt im Protokoll festhalten." },
				{ name: "Fairer Versuch", html: "nur eine Größe ändern, alle anderen gleich lassen", quantities: "Sonst bleibt unklar, welche Größe wirkt." },
			],
			quiz: {
				q: "Du willst prüfen, ob der Boden den Rücksprung beeinflusst. Was änderst du?",
				right: "Nur den Boden; Ball und Fallhöhe bleiben gleich.",
				wrong: ["Boden und Ball gleichzeitig, damit es schneller geht.", "Nur die Fallhöhe, weil sie leicht zu messen ist."],
				why: "Ändert sich nur der Boden, kann nur er den Unterschied verursachen.",
			},
			lab: hypothesisLab,
			exercises: [
				choicePool(
					"fair",
					"Fair heißt: genau eine Größe ändern.",
					[
						{ q: "Welcher Vergleich prüft fair, ob die Fallhöhe den Rücksprung beeinflusst?", right: "Gleicher Ball, gleicher Boden, verschiedene Fallhöhen", wrong: ["Verschiedene Bälle aus verschiedenen Höhen", "Gleiche Fallhöhe, aber verschiedene Böden"], why: "Nur die Fallhöhe darf sich ändern." },
						{ q: "Was ist eine Hypothese?", right: "Eine begründete Vermutung, die man im Versuch prüfen kann", wrong: ["Das fertige Ergebnis am Ende des Protokolls", "Eine Liste der verwendeten Geräte"], why: "Die Hypothese steht vor dem Versuch und wird durch ihn geprüft." },
						{ q: "Welche Hypothese ist ein Je-desto-Satz?", right: "Je mehr Windungen die Spule hat, desto stärker ist der Elektromagnet.", wrong: ["Der Elektromagnet ist rot lackiert.", "Spulen gibt es in vielen Größen."], why: "Ein Je-desto-Satz verbindet zwei Größen, die sich gemeinsam ändern." },
					],
					[
						{ q: "Tim vergleicht einen Flummi auf Stein mit einem Tennisball auf Teppich. Was kann er daraus schließen?", right: "Nichts Sicheres, weil sich zwei Größen gleichzeitig geändert haben.", wrong: ["Dass der Teppich allein den Unterschied macht.", "Dass der Ball allein den Unterschied macht."], why: "Bei zwei geänderten Größen lässt sich die Wirkung keiner Größe zuordnen." },
						{ q: "Du prüfst, ob die Stromstärke die Kraft eines Elektromagneten beeinflusst. Was hältst du fest?", right: "Windungszahl und Eisenkern", wrong: ["Die Stromstärke", "Nichts, alles darf sich ändern"], why: "Die untersuchte Größe ändert sich, alle anderen bleiben gleich." },
						{ q: "Warum wiederholt man eine Messung mehrmals?", right: "Damit zufällige Messfehler auffallen und man einen Mittelwert bilden kann.", wrong: ["Damit das Protokoll länger wird.", "Weil die erste Messung immer falsch ist."], why: "Wiederholte Messungen machen das Ergebnis zuverlässiger." },
					],
				),
				{
					id: "ruecksprung",
					make: (rng, level) => {
						const r = rng.pick(RATIOS);
						if (level === 1) {
							const h = rng.stepped(40, 200, 20);
							const b = Math.round(r.r * h);
							return numberTask(level, {
								prompt: `Ein ${r.ball} fällt auf ${r.floor} aus ${h} cm Höhe und springt ${b} cm hoch. Wie viel Prozent der Fallhöhe erreicht er?`,
								given: [`Fallhöhe: ${h} cm`, `Rücksprung: ${b} cm`],
								hint: "Anteil in % = Rücksprung : Fallhöhe · 100",
								answer: r.r * 100,
								unit: "%",
								digits: 0,
								steps: ["Teile den Rücksprung durch die Fallhöhe.", `${b} cm : ${h} cm = ${fmt(r.r, 2)}`, `<strong>${fmt(r.r * 100, 0)} %</strong>`],
								slips: [{ value: (h / b) * 100, hint: "Du hast die Fallhöhe durch den Rücksprung geteilt. Rechne Rücksprung : Fallhöhe." }],
							});
						}
						const h1 = rng.pick([40, 60, 80, 100]);
						const h2 = rng.pick([120, 150, 180, 200]);
						const b1 = Math.round(r.r * h1);
						const b2 = r.r * h2;
						return numberTask(level, {
							prompt: `Ein ${r.ball} springt auf ${r.floor} aus ${h1} cm Fallhöhe ${b1} cm hoch. Die Hypothese lautet: Der Rücksprung ist proportional zur Fallhöhe. Welchen Rücksprung sagt sie für ${h2} cm Fallhöhe voraus?`,
							given: [`Messung: ${h1} cm → ${b1} cm`, `neue Fallhöhe: ${h2} cm`],
							hint: "",
							answer: b2,
							unit: "cm",
							digits: 1,
							steps: [`Bestimme den Anteil: ${b1} : ${h1} = ${fmt(r.r, 2)}`, `${fmt(r.r, 2)} · ${h2} cm`, `<strong>${fmt(b2, 1)} cm</strong>`],
							slips: [{ value: b1 + (h2 - h1), hint: "Proportional heißt: mit demselben Faktor multiplizieren, nicht denselben Betrag addieren." }],
						});
					},
				},
				choicePool(
					"auswerten",
					"Bestätigt: Daten passen. Widerlegt: zuverlässige Daten widersprechen.",
					[
						{ q: "Die Messwerte widersprechen der Hypothese, obwohl sauber gemessen wurde. Was gilt?", right: "Die Hypothese ist widerlegt.", wrong: ["Die Hypothese ist bestätigt.", "Man streicht die Messwerte einfach."], why: "Zuverlässige Messwerte entscheiden, nicht die Hoffnung." },
						{ q: "Was gehört nicht ins Versuchsprotokoll?", right: "Die Lieblingsfarbe der Versuchsleiterin", wrong: ["Die Hypothese", "Die Messwerte in einer Tabelle"], why: "Im Protokoll steht nur, was zum Versuch gehört." },
						{ q: "Womit stellst du eine Messreihe übersichtlich dar?", right: "Mit einer Tabelle und einem Diagramm", wrong: ["Mit einem einzigen Satz ohne Zahlen", "Nur mit einer Zeichnung des Aufbaus"], why: "Tabelle und Diagramm zeigen, wie die Größen zusammenhängen." },
					],
					[
						{ q: "Ein Messwert passt gar nicht zur Reihe; beim Messen ist der Ball weggerollt. Was ist sinnvoll?", right: "Den Versuch wiederholen und den Fehler im Protokoll notieren.", wrong: ["Den Wert ohne Hinweis ändern.", "Daraus schließen, dass die Hypothese falsch ist."], why: "Ein Ausreißer mit bekanntem Fehler wird wiederholt, nicht versteckt." },
						{ q: "Für die Frage „Hängt der Rücksprung vom Boden ab?“ hast du auch die Raumtemperatur notiert. Was gilt?", right: "Sie ist für die Frage wahrscheinlich nicht wichtig, schadet aber nicht.", wrong: ["Sie ist der wichtigste Messwert.", "Ohne sie ist der Versuch ungültig."], why: "Prüfe, ob ein Messwert zur Frage gehört." },
						{ q: "Ein Diagramm zeigt: Doppelte Fallhöhe, doppelter Rücksprung. Welche Formulierung passt?", right: "Rücksprung und Fallhöhe sind proportional.", wrong: ["Der Rücksprung ist immer gleich.", "Der Rücksprung wird mit der Höhe kleiner."], why: "Beim Verdoppeln der einen Größe verdoppelt sich die andere." },
					],
				),
			],
			done: "Du planst faire Versuche und entscheidest mit Daten, ob eine Hypothese stimmt.",
		},
		{
			id: "bewerten",
			title: "Sachlich prüfen, sicher handeln, Folgen abwägen",
			subtitle: "Unterscheide Tatsachen von Meinungen, begründe Sicherheitsregeln und vergleiche Handlungsmöglichkeiten.",
			section: "1",
			why: "Über Strom, Kraftwerke und Lärm hörst du viele Meinungen. Wer Fakten von Wertungen trennen kann, entscheidet besser und schützt sich beim Experimentieren.",
			text: [
				"Eine <strong>sachliche Aussage</strong> lässt sich durch Beobachten, Messen oder Nachlesen in verlässlichen Quellen prüfen: „Ein Elektromotor wandelt elektrische Energie in Bewegungsenergie um.“ Eine <strong>wertende Aussage</strong> drückt eine Meinung aus: „E-Roller sind cool.“ Beides darf man sagen, aber nur Sachaussagen kann man im Versuch prüfen.",
				"Mit Fachwissen begründest du <strong>Sicherheitsregeln</strong>. Versuche mit Strom machst du nur mit Kleinspannung aus dem Schülernetzgerät, nie an der Steckdose. Ein Kurzschluss kann Drähte stark erhitzen. Starke Magnete können Herzschrittmacher stören, Bankkarten löschen und Finger einklemmen. Netzgeräte und Messgeräte schaltest du erst ein, wenn die Lehrkraft den Aufbau geprüft hat.",
				"<strong>Modelle</strong> beschreiben komplexe Abläufe vereinfacht, zum Beispiel Feldlinien, die Elektronenbewegung oder das Modell eines Viertaktmotors. Sie zeigen ausgewählte Eigenschaften, nicht alles. Für eine <strong>Entscheidung</strong> vergleichst du die Folgen zweier Möglichkeiten mit sachlichen Argumenten und entscheidest dann begründet. Erfindungen wie der Elektromotor zeigen, wie Naturwissenschaft Technik und Gesellschaft verändert.",
			],
			example:
				"Zwei Möglichkeiten für 3 km Schulweg: E-Bike oder Auto der Eltern. Sachliche Folgen: Das E-Bike braucht viel weniger Energie und stößt beim Fahren keine Abgase aus; im Auto bist du bei Regen trocken. Wertend wäre: „Radfahren ist uncool.“ Die Entscheidung stützt sich auf die sachlichen Folgen.",
			rule: "Sachliche Aussagen kann man prüfen, wertende drücken eine Meinung aus. Entscheide, indem du die Folgen der Möglichkeiten sachlich vergleichst.",
			formulas: [
				{ name: "Sachlich oder wertend", html: "prüfbar durch Beobachten oder Messen → sachlich; Meinung → wertend", quantities: "Wörter wie „toll“, „schlimm“, „am besten“ zeigen oft eine Wertung." },
				{ name: "Entscheiden", html: "Möglichkeiten nennen → Folgen vergleichen → begründet entscheiden", quantities: "Kriterien: Sicherheit, Energie, Kosten, Umwelt" },
			],
			quiz: {
				q: "Welche Aussage ist sachlich?",
				right: "Ein Generator wandelt Bewegungsenergie in elektrische Energie um.",
				wrong: ["Generatoren sind langweilige Maschinen.", "Windräder sehen schöner aus als Kraftwerke."],
				why: "Die Energieumwandlung im Generator lässt sich messen und prüfen.",
			},
			lab: evaluateLab,
			exercises: [
				choicePool(
					"sachlich",
					"Kann man es messen oder beobachten? Dann ist es sachlich.",
					[
						{ q: "Welche Aussage ist wertend?", right: "Föhne sind überflüssig.", wrong: ["Ein Föhn enthält einen Elektromotor.", "Ein Föhn wandelt elektrische Energie in Wärme um."], why: "„Überflüssig“ ist eine persönliche Bewertung." },
						{ q: "Welche Aussage ist sachlich?", right: "Eine LED-Lampe braucht für die gleiche Helligkeit weniger Energie als eine Glühlampe.", wrong: ["LED-Licht ist ungemütlich.", "Glühlampen sind schöner."], why: "Den Energiebedarf kann man mit einem Energiemessgerät messen." },
						{ q: "„Lärm über 85 dB schadet auf Dauer dem Gehör.“ Wie ordnest du ein?", right: "sachlich", wrong: ["wertend", "weder sachlich noch wertend"], why: "Das ist durch Untersuchungen belegt und prüfbar." },
					],
					[
						{ q: "„Windräder verschandeln die Landschaft.“ Wie gehst du in einer Diskussion damit um?", right: "Als Meinung anerkennen und sachliche Argumente wie Energie und Kosten danebenstellen", wrong: ["Als Messergebnis behandeln", "Die Aussage als falsch bezeichnen, weil sie wertend ist"], why: "Wertungen gehören zur Diskussion, eine Entscheidung braucht aber auch Fakten." },
						{ q: "Welche Aussage mischt Tatsache und Wertung?", right: "„Das E-Auto fährt ohne Abgase und ist deshalb das tollste Auto.“", wrong: ["„Das E-Auto hat einen Elektromotor.“", "„Ich mag rote Autos.“"], why: "Der erste Teil ist prüfbar, „das tollste“ ist eine Wertung." },
						{ q: "Woran erkennst du in einem Zeitungsartikel eine Wertung?", right: "An Wörtern wie „gefährlich teuer“ oder „unverantwortlich“ ohne Messwerte", wrong: ["An Zahlen mit Einheiten", "An einer genauen Quellenangabe"], why: "Wertende Wörter ohne Belege zeigen eine Meinung." },
					],
				),
				choicePool(
					"sicherheit",
					"Begründe jede Regel mit einer physikalischen Gefahr.",
					[
						{ q: "Warum experimentierst du nicht an der Steckdose?", right: "Die Spannung von 230 V kann lebensgefährliche Ströme durch den Körper treiben.", wrong: ["Weil die Steckdose zu wenig Strom liefert.", "Weil Steckdosen nur Gleichspannung liefern."], why: "Nur Kleinspannung ist für Schülerversuche sicher." },
						{ q: "Warum ist ein Kurzschluss gefährlich?", right: "Es fließt ein sehr großer Strom, der Drähte stark erhitzt.", wrong: ["Weil dann gar kein Strom mehr fließt.", "Weil die Lampe dann zu hell leuchtet."], why: "Ohne Gerät im Stromkreis ist der Widerstand sehr klein, der Strom sehr groß." },
						{ q: "Warum hältst du starke Magnete von Bankkarten fern?", right: "Das Magnetfeld kann den Magnetstreifen löschen.", wrong: ["Weil Magnete Plastik schmelzen.", "Weil Bankkarten Magnete abstoßen."], why: "Daten auf Magnetstreifen sind magnetisch gespeichert." },
					],
					[
						{ q: "Ein Mitschüler hat einen Herzschrittmacher. Was folgt beim Versuch mit Neodym-Magneten?", right: "Er hält Abstand zu den starken Magneten.", wrong: ["Er darf die Magnete nur kurz anfassen.", "Es gibt keine Gefahr, weil Magnete nur Eisen anziehen."], why: "Starke Magnetfelder können die Elektronik stören." },
						{ q: "Ein Draht im Versuch wird heiß. Was tust du zuerst?", right: "Das Netzgerät ausschalten und die Lehrkraft holen", wrong: ["Den Draht mit der Hand prüfen", "Die Spannung erhöhen, um es genauer zu sehen"], why: "Erst Gefahr beenden, dann den Fehler suchen." },
						{ q: "Warum baust du eine Schaltung erst ohne Spannung auf?", right: "So kann man sie prüfen, bevor ein Strom fließt und etwas passieren kann.", wrong: ["Weil Kabel unter Spannung länger werden.", "Weil Messgeräte nur ausgeschaltet messen."], why: "Fehler im Aufbau führen sonst sofort zu Kurzschluss oder Schaden." },
					],
				),
				choicePool(
					"abwaegen",
					"Ein Modell vereinfacht. Entscheiden heißt: Folgen sachlich vergleichen.",
					[
						{ q: "Was zeigen magnetische Feldlinien?", right: "Ein Modell für Form und Richtung des Magnetfelds", wrong: ["Echte Drähte um den Magneten", "Den Weg der Elektronen im Magneten"], why: "Feldlinien gibt es nicht wirklich; sie veranschaulichen das Feld." },
						{ q: "Was gehört zu einer begründeten Entscheidung?", right: "Die Folgen beider Möglichkeiten mit Fakten vergleichen", wrong: ["Die Meinung der lautesten Person übernehmen", "Die erste Idee nehmen"], why: "Erst der Vergleich der Folgen macht eine Entscheidung begründet." },
						{ q: "Wie hat der Elektromotor den Alltag verändert?", right: "Viele Geräte und Maschinen werden elektrisch angetrieben, vom Föhn bis zur Bahn.", wrong: ["Er hat nur das Licht verbessert.", "Er wird nur in Kraftwerken benutzt."], why: "Elektromotoren stecken in sehr vielen Geräten." },
					],
					[
						{ q: "Eine Familie überlegt: alten Kühlschrank behalten oder sparsamen neuen kaufen. Welche Frage ist sachlich hilfreich?", right: "Wie viele Kilowattstunden braucht jedes Gerät im Jahr?", wrong: ["Welche Farbe ist gerade modern?", "Welches Gerät hat die schönere Werbung?"], why: "Energiebedarf und Kosten lassen sich vergleichen." },
						{ q: "Warum nutzt man im Unterricht ein Modell des Viertaktmotors statt eines echten Automotors?", right: "Am Modell sieht man die Abläufe vereinfacht und gefahrlos.", wrong: ["Weil das Modell genau gleich groß ist.", "Weil echte Motoren anders funktionieren."], why: "Ein Modell zeigt ausgewählte Eigenschaften anschaulich." },
						{ q: "Was ist eine Grenze des Elektronenmodells für den Strom?", right: "Es zeigt die Bewegung vereinfacht und nicht maßstäblich.", wrong: ["Es zeigt alle Eigenschaften des Stroms exakt.", "Es gilt nur für Wechselspannung."], why: "Jedes Modell lässt Eigenschaften weg." },
					],
				),
			],
			done: "Du trennst Tatsachen von Meinungen und begründest Sicherheitsregeln mit Physik.",
		},
	],
);
