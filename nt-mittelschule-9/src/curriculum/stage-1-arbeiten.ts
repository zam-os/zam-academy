import { fmt } from "../exercises/format";
import { ERRORS, GHS, HAZARD_SUBSTANCES, yeastGas } from "../lab/chemistry";
import { goal, select, slider } from "../lab/learning-controls";
import { STATEMENT_KINDS, STATEMENTS } from "../lab/methods";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const investigationLab: LabDefinition = {
	kind: "investigation",
	title: "Hefe, Zucker und Gas: eine Messreihe",
	intro: "Hypothese: Je mehr Zucker die Hefe bekommt, desto mehr Gas bildet sie. Stelle die Zuckermenge ein und prüfe, ob eine Fehlerquelle die Messwerte verfälscht. Die Werte sind Modellwerte.",
	params: [slider("sugar", "Zucker", 0, 10, 2, "g"), select("error", "Versuchsbedingung", ERRORS)],
	readouts: [
		{ key: "gas", label: "Gas nach 20 Minuten", unit: "ml", digits: 0, emphasis: true, compute: (v) => yeastGas(v.sugar, v.error) },
		{ key: "per", label: "Gas je Gramm Zucker", compute: (v) => (v.sugar ? fmt(yeastGas(v.sugar, v.error) / v.sugar, 0) + " ml" : "–") },
		{ key: "check", label: "Bewertung", compute: (v) => (v.error ? "Fehlerquelle: Die Werte sind zu klein." : v.sugar ? "Messwert passt zur Hypothese" : "Kontrollansatz: ohne Zucker kein Gas") },
	],
	goals: [
		goal("ml20", "Miss ohne Fehlerquelle genau 20 ml Gas.", (v) => v.error === 0 && yeastGas(v.sugar, v.error) === 20),
		goal("leak", "Finde die Fehlerquelle, die jeden Messwert halbiert, und miss damit.", (v) => v.error === 1 && v.sugar > 0),
		goal("control", "Mach den Kontrollansatz: Hefe ohne Zucker, ohne Fehlerquelle.", (v) => v.error === 0 && v.sugar === 0),
	],
};

const hazardLab: LabDefinition = {
	kind: "hazard",
	title: "Gefahrenpiktogramme lesen",
	intro: "Wähle einen Stoff und ein Gefahrenpiktogramm. Das Bild zeigt, ob das Etikett dieses Piktogramm trägt und was es bedeutet.",
	params: [select("s", "Stoff", HAZARD_SUBSTANCES.map((s) => s.name)), select("p", "Piktogramm", GHS.map((g) => g.code + " " + g.name))],
	readouts: [
		{ key: "has", label: "auf dem Etikett?", emphasis: true, compute: (v) => ((HAZARD_SUBSTANCES[v.s].pictograms as readonly number[]).includes(v.p) ? "ja" : "nein") },
		{ key: "meaning", label: "Bedeutung", compute: (v) => GHS[v.p].meaning },
		{ key: "measure", label: "Schutzmaßnahme", compute: (v) => GHS[v.p].measure },
	],
	goals: [
		goal("toxic", "Zeige das Piktogramm, das vor der Giftigkeit von Methanol warnt.", (v) => v.s === 1 && v.p === 5),
		goal("gas", "Zeige das Piktogramm der Gaskartusche, das vor dem Druck im Behälter warnt.", (v) => v.s === 3 && v.p === 3),
		goal("env", "Finde das Piktogramm, das Benzin trägt, Ethanol aber nicht, und das die Umwelt betrifft.", (v) => v.s === 2 && v.p === 8),
	],
};

const statementsLab: LabDefinition = {
	kind: "statements",
	title: "Sachaussage, Werturteil oder Behauptung?",
	intro: "In Diskussionen über Kernenergie, Gentechnik oder Alkohol mischen sich verschiedene Arten von Aussagen. Ordne jede Aussage ein.",
	params: [select("st", "Aussage", STATEMENTS.map((s) => s.text)), select("k", "Art der Aussage", STATEMENT_KINDS)],
	readouts: [
		{ key: "ok", label: "Einordnung", emphasis: true, compute: (v) => (v.st === 0 ? "–" : STATEMENTS[v.st].kind === v.k ? "richtig" : "noch nicht richtig") },
		{ key: "why", label: "Begründung", compute: (v) => (v.st === 0 ? "Wähle eine Aussage." : STATEMENTS[v.st].kind === v.k ? STATEMENTS[v.st].why : "Frage dich: Lässt sich das messen, wird etwas bewertet oder fehlt ein Beleg?") },
	],
	goals: [
		goal("fact", "Ordne die Aussage über das Kohlenstoffdioxid eines Kernkraftwerks richtig ein.", (v) => v.st === 1 && v.k === 0),
		goal("value", "Ordne die Aussage „unnatürlich und deshalb falsch“ richtig ein.", (v) => v.st === 4 && v.k === 1),
		goal("claim", "Ordne die Behauptung aus dem Video richtig ein.", (v) => v.st === 5 && v.k === 2),
	],
};

export const STAGE_ARBEITEN = makeStage(
	{
		id: "arbeiten",
		stageNumber: 1,
		title: "Wie Forschende arbeiten",
		subtitle: "Messreihen, Gefahrstoffe und Bewertungen",
		icon: "🔎",
		accent: "#087c78",
		badgeTitle: "Forscherin und Forscher",
		lehrplanLabel: "NT9 · LB 1 Naturwissenschaftliches Arbeiten",
	},
	[
		{
			id: "messreihe",
			title: "Untersuchen, messen, auswerten",
			subtitle: "Plane eine Untersuchung, werte Messwerte aus und finde Fehlerquellen.",
			section: "1",
			why: "Ob Hefe, Kunststoff oder Radioaktivität: Naturwissenschaft beruht auf sauber geplanten Versuchen und ehrlich ausgewerteten Daten.",
			text: [
				"Der <strong>naturwissenschaftliche Erkenntnisweg</strong>: Zu einer <strong>Frage</strong> stellst du eine <strong>Hypothese</strong> auf, also eine begründete Vermutung. Dann <strong>planst</strong> du einen Versuch, führst ihn durch und <strong>protokollierst</strong> Material, Durchführung und Messwerte.",
				"Für einen fairen Versuch veränderst du nur eine Größe und hältst alle anderen gleich. Ein <strong>Kontrollansatz</strong> zeigt, was ohne die veränderte Größe passiert. Messungen wiederholst du, damit Zufälle auffallen.",
				"Bei der <strong>Auswertung</strong> stellst du die Daten als Tabelle und Diagramm dar und suchst einen Zusammenhang, z. B. Proportionalität: doppelt so viel Zucker, doppelt so viel Gas. Passt ein Wert nicht, suchst du <strong>Fehlerquellen</strong> (undichte Stelle, falsche Temperatur, Ablesefehler). Am Ende vergleichst du das Ergebnis mit der Hypothese: bestätigt oder widerlegt.",
			],
			example: "Lina gibt Hefe mit 2, 4 und 6 g Zucker in Kolben bei 35 °C und fängt das Gas 20 Minuten lang auf: 8 ml, 16 ml und 12 ml. Die ersten beiden Werte zeigen 4 ml je Gramm. Bei 6 g wären 24 ml zu erwarten; der Stopfen war undicht. Nach der Wiederholung misst sie 24 ml: Die Hypothese ist bestätigt.",
			rule: "Frage, Hypothese, Planung, Durchführung mit Protokoll, Auswertung: Nur eine Größe wird verändert, ein Kontrollansatz vergleicht. Unpassende Werte deuten auf Fehlerquellen; erst dann wird die Hypothese bewertet.",
			formulas: [
				{ name: "Erkenntnisweg", html: "Frage → Hypothese → Planung → Experiment und Protokoll → Auswertung → Hypothese bestätigt oder widerlegt", quantities: "Fehlerquellen prüfen, Messung wiederholen" },
				{ name: "Proportionalität (Modell)", html: "Gasvolumen = 4 ml je g · Zuckermasse", quantities: "doppelte Ursache, doppelte Wirkung" },
			],
			quiz: { q: "Ein Messwert passt nicht zu den anderen. Was tust du zuerst?", right: "Nach einer Fehlerquelle suchen und die Messung wiederholen", wrong: ["Den Wert stillschweigend streichen", "Die Hypothese sofort verwerfen"], why: "Erst wenn der Wert sich bestätigt, sagt er etwas über die Hypothese." },
			lab: investigationLab,
			exercises: [
				{
					id: "proportional",
					make: (rng, level) => {
						if (level === 1) {
							const g = rng.int(2, 9);
							return numberTask(level, {
								prompt: `Im Modell bildet die Hefe 4 ml Gas je Gramm Zucker. Wie viel Gas entsteht mit ${g} g Zucker?`,
								given: ["4 ml je g", `${g} g Zucker`],
								hint: "Gasvolumen = 4 ml je g · Zuckermasse",
								answer: 4 * g,
								unit: "ml",
								digits: 0,
								steps: ["Das Gasvolumen ist proportional zur Zuckermasse.", `4 ml · ${g}`, `<strong>${4 * g} ml</strong>`],
								slips: [{ value: 4 + g, hint: "Die Menge je Gramm wird mit der Zuckermasse multipliziert, nicht addiert." }],
							});
						}
						const a = rng.pick([2, 3, 4, 5]);
						const per = rng.pick([3, 4, 5, 6]);
						const b = a + rng.int(2, 5);
						return numberTask(level, {
							prompt: `Bei ${a} g Zucker misst eine Gruppe ${a * per} ml Gas. Wie viel Gas erwartest du bei ${b} g, wenn die Hypothese der Proportionalität stimmt?`,
							given: [`${a} g → ${a * per} ml`, `${b} g → ?`],
							hint: "",
							answer: b * per,
							unit: "ml",
							digits: 0,
							steps: [`Je Gramm: ${a * per} ml : ${a} = ${per} ml`, `${per} ml · ${b}`, `<strong>${b * per} ml</strong>`],
							slips: [{ value: a * per + (b - a), hint: "Rechne erst aus, wie viel Gas je Gramm entsteht, und multipliziere dann." }],
						});
					},
				},
				choicePool("erkenntnisweg", "Frage, Hypothese, Experiment, Auswertung", [
					{ q: "Was ist eine Hypothese?", right: "Eine begründete Vermutung, die man im Experiment prüft", wrong: ["Das fertige Ergebnis eines Versuchs", "Eine Liste der Geräte"], why: "Sie steht am Anfang und wird bestätigt oder widerlegt." },
					{ q: "Was gehört in ein Protokoll?", right: "Material, Durchführung, Beobachtungen und Messwerte", wrong: ["Nur das Ergebnis, das man erwartet hat", "Nur die Namen der Gruppe"], why: "Andere sollen den Versuch nachvollziehen können." },
					{ q: "Wozu dient ein Kontrollansatz?", right: "Er zeigt, was ohne die veränderte Größe passiert.", wrong: ["Er ersetzt die eigentliche Messung.", "Er soll ein anderes Ergebnis liefern."], why: "Nur im Vergleich erkennt man die Wirkung." },
				], [
					{ q: "Eine Gruppe ändert gleichzeitig Zuckermenge und Temperatur. Was ist das Problem?", right: "Man weiß nicht, welche Größe die Gasmenge verändert hat.", wrong: ["Es gibt kein Problem, das spart Zeit.", "Die Hefe stirbt immer."], why: "Ein fairer Versuch verändert nur eine Größe." },
					{ q: "Warum wiederholt man Messungen?", right: "Damit zufällige Fehler auffallen und das Ergebnis verlässlicher wird", wrong: ["Damit die Tabelle länger wird", "Weil das erste Ergebnis immer falsch ist"], why: "Mehrere übereinstimmende Werte sind belastbarer." },
					{ q: "Die Messwerte widersprechen der Hypothese, Fehlerquellen sind ausgeschlossen. Was folgt?", right: "Die Hypothese ist widerlegt und muss verändert werden.", wrong: ["Man ändert die Messwerte.", "Man behält die Hypothese trotzdem."], why: "Auch eine widerlegte Hypothese ist ein Ergebnis." },
				]),
				choicePool("fehlerquellen", "Fehlerquellen machen Werte zu klein, zu groß oder unregelmäßig.", [
					{ q: "Der Stopfen eines Gärkolbens ist undicht. Wie wirkt sich das aus?", right: "Es wird zu wenig Gas gemessen.", wrong: ["Es wird zu viel Gas gemessen.", "Gar nicht"], why: "Ein Teil des Gases entweicht." },
					{ q: "Was ist ein Ablesefehler?", right: "Man liest die Skala schräg oder ungenau ab.", wrong: ["Man rechnet richtig.", "Man vergisst den Kontrollansatz."], why: "Augen auf Höhe der Skala halten." },
					{ q: "Ein Wasserbad ist kälter als geplant. Was ändert sich bei der Hefe?", right: "Sie arbeitet langsamer und bildet weniger Gas.", wrong: ["Sie bildet mehr Gas.", "Nichts"], why: "Temperatur beeinflusst die Hefe stark." },
				], [
					{ q: "Alle Werte einer Gruppe sind genau halb so groß wie bei den anderen. Was ist wahrscheinlich?", right: "Eine Fehlerquelle wirkte bei allen Messungen gleich, z. B. ein undichter Stopfen.", wrong: ["Ein Zufall bei einer einzigen Messung", "Die Hypothese ist widerlegt."], why: "Gleichmäßige Abweichungen deuten auf einen systematischen Fehler." },
					{ q: "Ein einzelner Wert weicht stark ab, alle anderen passen. Was tust du?", right: "Die Messung wiederholen und im Protokoll vermerken", wrong: ["Den Wert unbemerkt löschen", "Die Hypothese verwerfen"], why: "Ehrliche Daten zeigen auch Ausreißer." },
					{ q: "Warum gibt man in Diagrammen Einheiten und Achsenbeschriftungen an?", right: "Ohne sie lassen sich die Daten nicht richtig deuten.", wrong: ["Weil es schöner aussieht", "Das ist nicht nötig."], why: "Daten brauchen ihre Größen und Einheiten." },
				]),
			],
			done: "Du planst Untersuchungen, wertest Messreihen aus und erkennst Fehlerquellen.",
		},
		{
			id: "gefahrstoffe",
			title: "Gefahrstoffe sicher nutzen",
			subtitle: "Lies Gefahrenpiktogramme und leite Sicherheitsmaßnahmen ab.",
			section: "1",
			why: "Spiritus, Benzin, Gaskartuschen: Mit vielen Stoffen aus NT 9 arbeitest du auch zu Hause. Wer die Zeichen lesen kann, schützt sich und andere.",
			text: [
				"Gefährliche Stoffe tragen <strong>Gefahrenpiktogramme</strong>: schwarze Symbole in einer rot umrandeten, auf der Spitze stehenden Raute. Dazu kommen ein <strong>Signalwort</strong> („Gefahr“ für schwere, „Achtung“ für weniger schwere Gefahren), Gefahrenhinweise (H-Sätze) und Sicherheitshinweise (P-Sätze).",
				"Daraus leitest du <strong>Sicherheitsmaßnahmen</strong> ab: Schutzbrille, bei Bedarf Handschuhe, entzündbare Stoffe fern von Flammen, giftige Dämpfe nur im Abzug. Reste kommen in Sammelbehälter, niemals in den Ausguss.",
				"Auch im Alltag und bei moderner Technik gilt: <strong>Risiken kennen und abwägen</strong>. Spiritus nie in einen brennenden Grill gießen (Stichflamme), Gaskartuschen nicht in der Sonne lagern, beschädigte Akkus nicht laden. Bei radioaktiven Stoffen schützen Abstand, Abschirmung und kurze Zeit.",
			],
			example: "Auf einer Flasche Brennspiritus stehen das Flammen-Piktogramm (GHS02), das Ausrufezeichen (GHS07) und das Signalwort „Gefahr“. Also: nur fern von offenen Flammen verwenden, Augen schützen, Flasche gut verschließen und für Kinder unerreichbar aufbewahren.",
			rule: "Gefahrenpiktogramm, Signalwort sowie H- und P-Sätze zeigen die Gefahr eines Stoffes. Daraus folgen Schutzmaßnahmen und die richtige Entsorgung.",
			formulas: [
				{ name: "GHS02 Flamme", html: "entzündbar: Ethanol, Methanol, Benzin, Propan", quantities: "fern von Zündquellen" },
				{ name: "GHS06 Totenkopf · GHS08 Gesundheitsgefahr", html: "giftig: Methanol · schwere Gesundheitsschäden: Benzin, Methanol", quantities: "nicht einatmen, nicht verschlucken" },
				{ name: "GHS04 Gasflasche · GHS09 Umwelt", html: "Gas unter Druck: Gaskartusche · umweltgefährlich: Benzin", quantities: "vor Hitze schützen · nie in die Umwelt" },
			],
			quiz: { q: "Was bedeutet das Signalwort „Gefahr“ auf einem Etikett?", right: "Der Stoff hat eine schwere Gefahr.", wrong: ["Der Stoff ist ungefährlich.", "Der Stoff ist nur für Erwachsene."], why: "„Achtung“ steht für weniger schwere Gefahren." },
			lab: hazardLab,
			exercises: [
				choicePool("piktogramme", "Rote Raute, schwarzes Symbol: jedes Bild eine Gefahr.", [
					{ q: "Welches Piktogramm warnt vor entzündbaren Stoffen?", right: "Die Flamme (GHS02)", wrong: ["Der Totenkopf (GHS06)", "Die Gasflasche (GHS04)"], why: "Spiritus und Benzin tragen es." },
					{ q: "Welches Piktogramm trägt Methanol, Ethanol aber nicht?", right: "Den Totenkopf (GHS06)", wrong: ["Die Flamme (GHS02)", "Kein zusätzliches"], why: "Schon kleine Mengen Methanol sind giftig." },
					{ q: "Was zeigt das Piktogramm „Umwelt“ (GHS09)?", right: "Der Stoff schadet Gewässern und Lebewesen.", wrong: ["Der Stoff ist biologisch abbaubar.", "Der Stoff stammt aus der Natur."], why: "Solche Reste gehören in den Sonderabfall." },
				], [
					{ q: "Warum steht auf einer Gaskartusche die Gasflasche (GHS04)?", right: "Das Gas steht unter Druck; bei Hitze kann der Behälter bersten.", wrong: ["Weil das Gas giftig ist", "Weil die Kartusche aus Metall ist"], why: "Daher nicht in die Sonne oder neben Heizungen legen." },
					{ q: "Benzin trägt GHS08. Was folgt daraus für das Tanken?", right: "Dämpfe nicht einatmen und Benzin nicht verschlucken", wrong: ["Nichts, das Piktogramm gilt nur für Labore", "Man darf Benzin nur nachts tanken."], why: "Es kann schwere Gesundheitsschäden verursachen." },
					{ q: "Zwei Flaschen sehen gleich aus. Eine trägt die Flamme, die andere die Flamme und den Totenkopf. Was weißt du?", right: "Beide sind entzündbar, die zweite ist zusätzlich giftig.", wrong: ["Beide sind gleich gefährlich.", "Die erste ist giftig."], why: "Jedes Piktogramm steht für eine eigene Gefahr." },
				]),
				choicePool("sicherheit", "Gefahr kennen, Maßnahme ableiten", [
					{ q: "Was trägst du beim Experimentieren mit Brennspiritus immer?", right: "Eine Schutzbrille", wrong: ["Eine Sonnenbrille", "Keinen Schutz"], why: "Spritzer reizen die Augen stark." },
					{ q: "Wohin gehören Reste von Benzin aus einem Versuch?", right: "In den Sammelbehälter für organische Lösungsmittel", wrong: ["In den Ausguss", "In den Restmüll"], why: "Sie sind entzündbar und umweltgefährlich." },
					{ q: "Was machst du, bevor du mit einem neuen Stoff arbeitest?", right: "Etikett oder Sicherheitsdatenblatt lesen", wrong: ["Daran riechen", "Ihn erst einmal erhitzen"], why: "Dort stehen Gefahren und Schutzmaßnahmen." },
				], [
					{ q: "Warum darf man Spiritus nie in einen brennenden Grill gießen?", right: "Die Dämpfe entzünden sich explosionsartig, eine Stichflamme kann bis zur Flasche schlagen.", wrong: ["Weil Spiritus die Glut löscht", "Weil das Grillgut sonst nach Alkohol schmeckt"], why: "Entzündbare Flüssigkeiten nie in offenes Feuer." },
					{ q: "Ein Handy-Akku ist aufgebläht. Was ist richtig?", right: "Nicht mehr laden, nicht beschädigen und zur Sammelstelle bringen", wrong: ["Mit einer Nadel die Luft herauslassen", "Einfach weiter benutzen"], why: "Beschädigte Akkus können brennen." },
					{ q: "Welche drei Regeln schützen vor radioaktiver Strahlung?", right: "Abstand halten, abschirmen, kurz aufhalten", wrong: ["Hinschauen, anfassen, mitnehmen", "Wasser trinken, Sport treiben, schlafen"], why: "Weniger Strahlung erreicht den Körper." },
				]),
				choicePool("signalwort", "„Gefahr“ ist schwerer als „Achtung“.", [
					{ q: "Welches Signalwort steht für die schwerere Gefahr?", right: "Gefahr", wrong: ["Achtung", "Vorsicht"], why: "„Achtung“ steht für weniger schwere Gefahren." },
					{ q: "Was beschreiben die H-Sätze auf einem Etikett?", right: "Die Gefahren des Stoffes", wrong: ["Den Preis des Stoffes", "Die Herstellung des Stoffes"], why: "H steht für Gefahrenhinweis (hazard)." },
					{ q: "Was beschreiben die P-Sätze?", right: "Wie man sich schützt und richtig handelt", wrong: ["Wie viel der Stoff wiegt", "Wer den Stoff erfunden hat"], why: "P steht für Sicherheitshinweis (precaution)." },
				], [
					{ q: "Warum gibt es für Gefahrstoffe weltweit gleiche Piktogramme?", right: "Damit man die Gefahren in jedem Land ohne Übersetzung erkennt", wrong: ["Damit die Flaschen schöner aussehen", "Weil es nur wenige Stoffe gibt"], why: "Das System heißt GHS (global harmonisiert)." },
					{ q: "Ein Reinigungsmittel trägt kein Piktogramm. Was gilt?", right: "Es ist nicht als gefährlich eingestuft, trotzdem nach Anleitung verwenden.", wrong: ["Man darf es trinken.", "Es ist immer gefährlicher als Stoffe mit Piktogramm."], why: "Auch harmlose Stoffe gehören nicht in den Mund." },
					{ q: "Warum bewahrt man Gefahrstoffe in der Originalflasche auf?", right: "Nur dort stehen die Warnhinweise; in einer Saftflasche könnte jemand sie trinken.", wrong: ["Weil sie sonst verdunsten", "Das ist egal."], why: "Verwechslungen führen zu schweren Unfällen." },
				]),
			],
			done: "Du liest Gefahrenpiktogramme und leitest daraus Sicherheitsmaßnahmen ab.",
		},
		{
			id: "forschung-bewerten",
			title: "Naturwissenschaft bewerten und diskutieren",
			subtitle: "Unterscheide Sachaussagen von Werturteilen, prüfe Quellen und argumentiere.",
			section: "1",
			why: "Kernenergie, Gentechnik, Klimawandel: Hier entscheidet die Gesellschaft mit. Dafür brauchst du sicheres Fachwissen und einen klaren Blick dafür, was Wissen und was Meinung ist.",
			text: [
				"Eine <strong>Sachaussage</strong> beschreibt, was ist, und lässt sich durch Beobachtung, Messung oder Experiment überprüfen. Ein <strong>Werturteil</strong> sagt, was gut, richtig oder wünschenswert ist; dafür braucht es <strong>ethische und gesellschaftliche Werte</strong> wie Gesundheit, Gerechtigkeit oder Freiheit.",
				"Naturwissenschaft hat <strong>Chancen und Grenzen</strong>: Sie erklärt, was geschieht und was möglich ist, z. B. wie man ein Gen überträgt. Ob man es tun soll, entscheidet sie nicht allein. Erkenntnisse verändern Technik, Gesellschaft und Umwelt, und umgekehrt stellen Gesellschaft und Umwelt der Forschung neue Fragen.",
				"Beim <strong>Recherchieren</strong> prüfst du Quellen: Wer schreibt? Ist die Information aktuell? Werden Belege genannt? Verlässlich sind z. B. Behörden, Forschungseinrichtungen und Fachbücher. In einer <strong>Diskussion</strong> besteht ein gutes Argument aus Behauptung, Begründung und Beleg, in der Fachsprache formuliert.",
			],
			example: "In einer Diskussion über Kernenergie sagt Emre: „Ein Kernkraftwerk stößt im Betrieb kaum Kohlenstoffdioxid aus.“ Das ist eine Sachaussage. Mia antwortet: „Wir dürfen künftigen Generationen keinen Atommüll hinterlassen.“ Das ist ein Werturteil. Beide Aussagen können zugleich gelten; abgewogen wird mit Werten.",
			rule: "Sachaussagen lassen sich überprüfen, Werturteile beruhen auf Werten. Quellen werden geprüft, Argumente bestehen aus Behauptung, Begründung und Beleg. Naturwissenschaft zeigt Möglichkeiten und Folgen, die Entscheidung trifft die Gesellschaft.",
			formulas: [
				{ name: "Sachaussage oder Werturteil", html: "überprüfbar durch Messung → Sachaussage · „gut“, „schlecht“, „soll“ → Werturteil", quantities: "beide gehören in eine Bewertung" },
				{ name: "Argument", html: "Behauptung + Begründung + Beleg", quantities: "in der Fachsprache" },
				{ name: "Quellen prüfen", html: "Wer? Wann? Welche Belege?", quantities: "z. B. Behörden, Forschungseinrichtungen, Fachbücher" },
			],
			quiz: { q: "Welche Aussage ist ein Werturteil?", right: "Gentechnik bei Pflanzen sollte verboten werden.", wrong: ["Bakterien können menschliches Insulin bilden.", "Uran‑235 lässt sich durch Neutronen spalten."], why: "„sollte“ zeigt eine Bewertung." },
			lab: statementsLab,
			exercises: [
				choicePool("sach-oder-wert", "Messbar → Sachaussage; „soll“, „gut“ → Werturteil", [
					{ q: "„Methan ist der Hauptbestandteil von Erdgas.“ Was für eine Aussage ist das?", right: "Eine Sachaussage", wrong: ["Ein Werturteil", "Eine Frage"], why: "Man kann es messen." },
					{ q: "„Kernkraftwerke sind verantwortungslos.“ Was für eine Aussage ist das?", right: "Ein Werturteil", wrong: ["Eine Sachaussage", "Eine Messung"], why: "„verantwortungslos“ bewertet." },
					{ q: "„Gammastrahlung wird von Blei geschwächt.“ Was für eine Aussage ist das?", right: "Eine Sachaussage", wrong: ["Ein Werturteil", "Eine Hypothese ohne Prüfung"], why: "Das lässt sich im Versuch zeigen." },
				], [
					{ q: "Warum kann die Naturwissenschaft allein nicht entscheiden, ob Gentechnik erlaubt sein soll?", right: "Die Entscheidung hängt auch von Werten ab, die Menschen unterschiedlich gewichten.", wrong: ["Weil Gentechnik nicht erforscht ist", "Weil Forschende keine Meinung haben dürfen"], why: "Sie liefert Fakten über Chancen und Risiken, die Gewichtung ist eine Wertfrage." },
					{ q: "Wie verbindet ein gutes Argument Sachaussage und Werturteil?", right: "Es begründet eine Bewertung mit überprüfbaren Fakten.", wrong: ["Es verzichtet auf Fakten.", "Es wiederholt nur die eigene Meinung lauter."], why: "Fakten machen eine Bewertung nachvollziehbar." },
					{ q: "Welches Beispiel zeigt, dass Forschung die Gesellschaft verändert?", right: "Gentechnisch hergestelltes Insulin hat die Behandlung von Diabetes verändert.", wrong: ["Die Farbe von Schulheften", "Die Länge eines Schuljahres"], why: "Neue Erkenntnisse verändern Medizin und Alltag." },
				]),
				choicePool("quellen", "Wer? Wann? Belege?", [
					{ q: "Welche Quelle ist für Strahlenschutz am verlässlichsten?", right: "Das Bundesamt für Strahlenschutz", wrong: ["Ein anonymer Kommentar", "Ein Werbevideo für Schutzanhänger"], why: "Eine Fachbehörde nennt Belege." },
					{ q: "Was prüfst du bei einer Internetseite zuerst?", right: "Wer sie verfasst hat und ob Belege genannt werden", wrong: ["Wie bunt sie ist", "Wie viele Bilder sie hat"], why: "Herkunft und Belege zeigen die Verlässlichkeit." },
					{ q: "Warum ist das Datum einer Quelle wichtig?", right: "Zahlen und Erkenntnisse können veraltet sein.", wrong: ["Ältere Quellen sind immer besser.", "Es ist unwichtig."], why: "Besonders bei Energiezahlen ändert sich viel." },
				], [
					{ q: "Eine Seite verkauft ein Mittel gegen „Handystrahlen“ und warnt vor Radioaktivität. Was fällt auf?", right: "Wer verkauft, hat ein Interesse; die Behauptung braucht unabhängige Belege.", wrong: ["Die Seite ist sicher verlässlich.", "Wer etwas verkauft, kennt sich immer aus."], why: "Interessen können Aussagen färben." },
					{ q: "Zwei Quellen nennen verschiedene Anteile erneuerbarer Energien. Was tust du?", right: "Jahr, Bezugsgröße und Herkunft der Zahlen vergleichen", wrong: ["Die höhere Zahl nehmen", "Beide ignorieren"], why: "Oft beziehen sich Zahlen auf Strom oder auf die ganze Energie." },
					{ q: "Warum gibt man bei einer Präsentation seine Quellen an?", right: "Damit andere die Aussagen überprüfen können", wrong: ["Damit die Folie voller wird", "Weil es verboten ist, keine anzugeben"], why: "Nachprüfbarkeit gehört zur Naturwissenschaft." },
				]),
				choicePool("diskutieren", "Behauptung, Begründung, Beleg", [
					{ q: "Was gehört zu einem vollständigen Argument?", right: "Behauptung, Begründung und Beleg", wrong: ["Nur eine Behauptung", "Nur ein Beispiel ohne Behauptung"], why: "Erst die Begründung macht die Behauptung überzeugend." },
					{ q: "Wie diskutierst du sachgerecht?", right: "Ich höre zu, beziehe mich auf Argumente und nutze Fachbegriffe.", wrong: ["Ich unterbreche und werde laut.", "Ich wiederhole nur meine Meinung."], why: "Sachlichkeit hilft allen, sich eine Meinung zu bilden." },
					{ q: "Was zeigt eine Grenze der Naturwissenschaft?", right: "Sie kann nicht allein entscheiden, was richtig ist.", wrong: ["Sie kann nichts messen.", "Sie hat keine Methoden."], why: "Für Entscheidungen braucht es auch Werte." },
				], [
					{ q: "Eine Mitschülerin sagt: „Kernenergie ist sicher, weil ich das finde.“ Was fehlt?", right: "Eine Begründung mit überprüfbaren Belegen", wrong: ["Nichts, das reicht", "Ein lauteres Auftreten"], why: "Eine Meinung allein ist noch kein Argument." },
					{ q: "Was zeigt eine Chance naturwissenschaftlichen Handelns?", right: "Messungen der Radioaktivität helfen, Menschen zu schützen.", wrong: ["Forschung kann jede Frage endgültig entscheiden.", "Experimente sind nie gefährlich."], why: "Wissen hilft beim Schutz von Mensch und Umwelt." },
					{ q: "Wie gehst du mit einem Gegenargument um, das gut belegt ist?", right: "Es anerkennen und die eigene Position prüfen oder genauer begründen", wrong: ["Es übergehen", "Die Person abwerten"], why: "Gute Diskussionen verändern auch eigene Positionen." },
				]),
			],
			done: "Du unterscheidest Sachaussagen von Werturteilen, prüfst Quellen und argumentierst sachlich.",
		},
	],
);
