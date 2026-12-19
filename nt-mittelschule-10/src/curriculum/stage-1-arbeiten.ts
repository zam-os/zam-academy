import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import { CRITERIA, DATASETS, DECISIONS, DISPLAYS, TRENDS, bestOption, mean, weightedScores } from "../lab/methods";
import { MEDIA_STATEMENTS, scenarioParams, scenarioReadouts, scenarioSolved } from "../lab/scenarios";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const dataLab: LabDefinition = {
	kind: "data-trend",
	title: "Trends in Messreihen finden",
	intro: "Wähle eine Messreihe und eine Darstellung. Erkennst du einen Trend? Die Messreihen sind ausgedachte Modelldaten einer Klasse.",
	params: [select("ds", "Messreihe", DATASETS.map((d) => d.name)), select("disp", "Darstellung", DISPLAYS), select("tr", "Dein Trend", TRENDS)],
	readouts: [
		{ key: "verdict", label: "Rückmeldung", emphasis: true, compute: (v) => (v.tr === 0 ? "Wähle einen Trend." : v.tr === DATASETS[v.ds].trend ? "Richtig erkannt." : "Schau dir das Punktdiagramm an.") },
		{ key: "meaning", label: "Aussagekraft", compute: (v) => (v.tr === DATASETS[v.ds].trend ? DATASETS[v.ds].meaning : "erst nach dem richtigen Trend") },
		{ key: "mean", label: "Mittelwert der y‑Werte", digits: 1, compute: (v) => mean(DATASETS[v.ds].ys) },
	],
	goals: [
		goal("cress", "Stelle die Kresse-Messreihe als Punktdiagramm dar und erkenne ihren Trend.", (v) => v.ds === 0 && v.disp === 1 && v.tr === 1),
		goal("braking", "Erkenne den Trend des Bremswegs beim Spielzeugauto.", (v) => v.ds === 2 && v.tr === 3),
		goal("none", "Zeige, dass Schuhgröße und Mathenote keinen Zusammenhang haben.", (v) => v.ds === 3 && v.tr === 4),
	],
};

const mediaLab: LabDefinition = {
	kind: "media-check",
	title: "Aussagen aus Medien prüfen",
	intro: "Wähle eine Aussage aus einem Video, einem Post, einer Broschüre oder einem Buch. Ordne sie ein: fachlich richtig, fachlich falsch oder ein Werturteil.",
	params: scenarioParams(MEDIA_STATEMENTS, "Aussage", "Deine Einordnung"),
	readouts: scenarioReadouts(MEDIA_STATEMENTS),
	goals: [
		goal("brain", "Prüfe die Aussage über die 10 % des Gehirns.", (v) => scenarioSolved(MEDIA_STATEMENTS, v, 1)),
		goal("clone", "Ordne die Aussage über das Klonen von Menschen ein.", (v) => scenarioSolved(MEDIA_STATEMENTS, v, 3)),
		goal("ape", "Prüfe die Aussage über Mensch und Schimpanse.", (v) => scenarioSolved(MEDIA_STATEMENTS, v, 4)),
	],
};

const valueLab: LabDefinition = {
	kind: "value-matrix",
	title: "Entscheiden mit einem Wertesystem",
	intro: "Dein Handy ist langsam geworden. Drei Möglichkeiten haben Punkte für Umwelt, Kosten und Leistung (Sachwissen, Modellwerte). Wie wichtig dir jedes Kriterium ist, legst du mit den Gewichten fest (dein Wertesystem).",
	params: [slider("wu", "Gewicht Umwelt", 0, 3, 1, ""), slider("wk", "Gewicht Kosten", 0, 3, 1, ""), slider("wl", "Gewicht Leistung", 0, 3, 1, "")],
	readouts: [
		{ key: "best", label: "beste Möglichkeit", emphasis: true, compute: (v) => {
			const best = bestOption([v.wu, v.wk, v.wl]);
			return best < 0 ? "Gleichstand" : DECISIONS[best].name;
		} },
		{ key: "scores", label: "Summen", compute: (v) => weightedScores([v.wu, v.wk, v.wl]).join(" · ") },
	],
	goals: [
		goal("repair", "Verteile die Gewichte so, dass Reparieren eindeutig gewinnt.", (v) => bestOption([v.wu, v.wk, v.wl]) === 2),
		goal("new", "Verteile die Gewichte so, dass das neue Handy eindeutig gewinnt.", (v) => bestOption([v.wu, v.wk, v.wl]) === 0),
		goal("used", "Finde Gewichte, bei denen das gebrauchte Handy eindeutig gewinnt.", (v) => bestOption([v.wu, v.wk, v.wl]) === 1),
	],
};

export const STAGE_ARBEITEN = makeStage(
	{
		id: "arbeiten",
		stageNumber: 1,
		title: "Naturwissenschaftlich arbeiten",
		subtitle: "Daten auswerten, Medien prüfen, begründet bewerten",
		icon: "🔍",
		accent: "#0f766e",
		badgeTitle: "Forschungsprofi",
		lehrplanLabel: "NT M10 · LB 1 Naturwissenschaftliches Arbeiten",
	},
	[
		{
			id: "daten-auswerten",
			title: "Daten auswerten: Trends und Zusammenhänge",
			subtitle: "Beurteile die Aussagekraft von Daten und finde Trends, Strukturen und Beziehungen.",
			section: "1",
			why: "Ob in der Klasse, in einer Studie oder in den Nachrichten: Zahlen überzeugen nur, wenn man weiß, was sie zeigen und was nicht. Mit ein paar Regeln erkennst du Trends und ihre Grenzen.",
			text: [
				"Messwerte stellt man in einer <strong>Tabelle</strong> zusammen und zeigt sie dann als <strong>Diagramm</strong>: Ein <strong>Punktdiagramm</strong> zeigt, wie eine Größe von einer anderen abhängt; ein <strong>Säulendiagramm</strong> vergleicht Werte; ein <strong>Liniendiagramm</strong> zeigt Verläufe über die Zeit. Ein Vorgang mit Rückmeldung, etwa die Regelung des Blutzuckers, lässt sich als <strong>Regelkreis</strong> zeichnen.",
				"Im Diagramm suchst du einen <strong>Trend</strong>: Steigt die Größe gleichmäßig (Gerade), immer stärker (Kurve), fällt sie, oder streuen die Punkte ohne Muster? Einzelne Punkte, die weit abseits liegen (<strong>Ausreißer</strong>), prüfst du gesondert. Den <strong>Mittelwert</strong> berechnest du als Summe aller Werte geteilt durch ihre Anzahl.",
				"Zur <strong>Aussagekraft</strong> gehören drei Fragen: Wie viele Messwerte sind es, und von wem? Wurde fair verglichen, also nur eine Größe verändert? Zeigt der Zusammenhang wirklich eine Ursache? Dass zwei Größen gemeinsam steigen, beweist noch nicht, dass die eine die andere verursacht.",
			],
			example: "Kresse wächst in 7 Tagen bei 4 h Licht 2,1 cm, bei 14 h Licht 6,8 cm. Im Punktdiagramm liegen die sechs Werte fast auf einer Geraden: Je mehr Licht, desto höher. Pro zusätzlicher Stunde Licht wächst sie etwa (6,8 − 2,1) cm : 10 h ≈ 0,47 cm mehr. Sechs Schalen sind ein Hinweis, kein Beweis; eine Wiederholung macht die Aussage sicherer.",
			rule: "Daten erst ordnen (Tabelle), dann passend darstellen (Punkt-, Säulen-, Liniendiagramm, Regelkreis) und einen Trend suchen. Aussagekraft prüfen: genug Messwerte, fairer Vergleich, Ursache oder nur gemeinsames Auftreten.",
			formulas: [
				{ name: "Mittelwert", html: "Mittelwert = Summe aller Werte : Anzahl der Werte", quantities: "" },
				{ name: "Änderung pro Einheit", html: "Steigung = (y<sub>2</sub> − y<sub>1</sub>) : (x<sub>2</sub> − x<sub>1</sub>)", quantities: "für einen gleichmäßigen Trend" },
			],
			quiz: { q: "Eine Umfrage zeigt: Wer mehr Eis isst, bekommt öfter Sonnenbrand. Was folgt daraus?", right: "Beides hängt am sonnigen Wetter; Eis verursacht keinen Sonnenbrand.", wrong: ["Eis macht die Haut empfindlich.", "Sonnenbrand macht Lust auf Eis."], why: "Ein gemeinsames Auftreten beweist keine Ursache." },
			lab: dataLab,
			exercises: [
				{
					id: "mittelwert",
					make: (rng, level) => {
						if (level === 1) {
							const base = rng.pick([12, 15, 20]);
							const values = [base - 2, base + 1, base, base + 3, base - 2];
							const m = mean(values);
							return numberTask(level, {
								prompt: `Fünf Gruppen messen die Zeit, bis ein Eiswürfel schmilzt, in Minuten: ${values.join("; ")}. Berechne den Mittelwert.`,
								given: [`Werte: ${values.join("; ")}`],
								hint: "Mittelwert = Summe : Anzahl",
								answer: m,
								unit: "min",
								digits: 1,
								steps: ["Alle Werte addieren.", `${values.reduce((a, b) => a + b, 0)} : 5`, `<strong>${fmt(m, 1)} min</strong>`],
								slips: [{ value: values.reduce((a, b) => a + b, 0), hint: "Teile die Summe noch durch die Anzahl der Werte." }],
							});
						}
						const d = DATASETS[0];
						const step = (d.ys[5] - d.ys[0]) / (d.xs[5] - d.xs[0]);
						return numberTask(level, {
							prompt: `Kresse: Bei ${d.xs[0]} h Licht pro Tag wird sie in 7 Tagen ${fmt(d.ys[0], 1)} cm hoch, bei ${d.xs[5]} h ${fmt(d.ys[5], 1)} cm. Um wie viele Zentimeter wächst sie im Mittel pro zusätzlicher Stunde Licht mehr?`,
							given: [`(${d.xs[0]} h | ${fmt(d.ys[0], 1)} cm)`, `(${d.xs[5]} h | ${fmt(d.ys[5], 1)} cm)`],
							hint: "",
							answer: step,
							unit: "cm",
							digits: 2,
							steps: [`Δy = ${fmt(d.ys[5], 1)} − ${fmt(d.ys[0], 1)} = ${fmt(d.ys[5] - d.ys[0], 1)} cm; Δx = ${d.xs[5] - d.xs[0]} h`, `${fmt(d.ys[5] - d.ys[0], 1)} : ${d.xs[5] - d.xs[0]}`, `<strong>${fmt(step, 2)} cm</strong> pro Stunde Licht`],
							slips: [{ value: d.ys[5] - d.ys[0], hint: "Teile die Zunahme noch durch die zusätzlichen Stunden." }],
						});
					},
				},
				choicePool("darstellung", "Punktdiagramm: Abhängigkeit · Säulendiagramm: Vergleich · Liniendiagramm: Verlauf · Regelkreis: Rückmeldung", [
					{ q: "Du willst zeigen, wie die Wuchshöhe von der Lichtdauer abhängt. Welche Darstellung passt?", right: "ein Punktdiagramm", wrong: ["ein Kreisdiagramm", "eine Liste in Worten"], why: "Jedes Wertepaar wird ein Punkt." },
					{ q: "Du willst die Datenmengen von vier Speichern vergleichen. Welche Darstellung passt?", right: "ein Säulendiagramm", wrong: ["ein Regelkreis", "ein Punktdiagramm ohne Achsen"], why: "Säulen lassen sich direkt vergleichen." },
					{ q: "Wie stellt man die Regelung des Blutzuckers übersichtlich dar?", right: "als Regelkreis mit Pfeilen", wrong: ["als Säulendiagramm", "als Tabelle mit einer Zeile"], why: "Ein Regelkreis zeigt die Rückmeldung." },
				], [
					{ q: "Im Punktdiagramm liegen alle Punkte nahe einer Geraden, nur einer liegt weit darüber. Wie gehst du vor?", right: "Den Ausreißer prüfen, z. B. die Messung wiederholen", wrong: ["Die Gerade durch den Ausreißer legen", "Alle anderen Punkte streichen"], why: "Oft steckt ein Messfehler dahinter." },
					{ q: "Warum wählt man für die Temperatur über einen Tag ein Liniendiagramm?", right: "Es zeigt den Verlauf über die Zeit.", wrong: ["Weil Temperaturen keine Zahlen sind", "Weil Säulen verboten sind"], why: "Die Zeit läuft auf der x‑Achse." },
					{ q: "Was gehört an jede Achse eines Diagramms?", right: "die Größe und ihre Einheit", wrong: ["nur eine Farbe", "der Name der Schule"], why: "Sonst kann niemand die Werte lesen." },
				]),
				choicePool("aussagekraft", "genug Messwerte · fairer Vergleich · Ursache oder nur gemeinsames Auftreten", [
					{ q: "Warum ist eine Messreihe mit nur zwei Werten wenig aussagekräftig?", right: "Zufall und Messfehler können das Ergebnis stark verfälschen.", wrong: ["Weil zwei Werte keine Zahlen sind", "Weil man zwei Werte nicht zeichnen kann"], why: "Mehr Messwerte machen die Aussage sicherer." },
					{ q: "Was ist ein fairer Vergleich?", right: "Nur eine Größe wird verändert, alles andere bleibt gleich.", wrong: ["Alle Größen werden gleichzeitig verändert.", "Man misst nur einmal."], why: "Sonst weiß man nicht, was gewirkt hat." },
					{ q: "Was ist ein Trend?", right: "eine Richtung, in die sich Werte insgesamt entwickeln", wrong: ["ein einzelner Messwert", "die Einheit einer Größe"], why: "Zum Beispiel: steigt, fällt, kein Muster." },
				], [
					{ q: "In Städten mit mehr Störchen werden mehr Babys geboren. Wie bewertest du das?", right: "Ein gemeinsames Auftreten ist kein Beweis für eine Ursache; beides kann von einem dritten Umstand abhängen.", wrong: ["Störche bringen also Babys.", "Babys locken Störche an."], why: "Korrelation heißt nicht Kausalität." },
					{ q: "Eine Klasse findet: Wer mehr schläft, reagiert schneller. Wie macht man die Aussage sicherer?", right: "mehr Personen messen und die Messung wiederholen", wrong: ["nur die schnellste Person befragen", "die Werte runden"], why: "Größere Stichproben verringern den Zufall." },
					{ q: "Ein Hersteller testet sein eigenes Produkt und findet es „am besten“. Was fehlt zur Aussagekraft?", right: "eine unabhängige Prüfung mit offengelegten Daten", wrong: ["eine schönere Grafik", "ein höherer Preis"], why: "Wer selbst profitiert, prüft nicht neutral." },
				]),
			],
			done: "Du stellst Daten passend dar, findest Trends und beurteilst, wie aussagekräftig sie sind.",
		},
		{
			id: "medien-pruefen",
			title: "Medien prüfen und fachlich diskutieren",
			subtitle: "Prüfe Darstellungen in Medien auf fachliche Richtigkeit und diskutiere folgerichtig.",
			section: "1",
			why: "Videos, Posts und Werbung erklären täglich Naturwissenschaft, oft gut, manchmal falsch. Wer prüfen kann, fällt auf Mythen nicht herein und kann in einer Diskussion sachlich bleiben.",
			text: [
				"Eine Darstellung in einem Medium prüfst du in Schritten: <strong>Wer</strong> steckt dahinter (Fachleute, Behörde, Firma, anonymes Konto)? <strong>Welche Belege</strong> werden genannt (Messungen, Studien, Quellenangaben)? <strong>Passt es zu deinem Fachwissen</strong>? Und finden <strong>andere seriöse Quellen</strong> dasselbe?",
				"Unterscheide drei Arten von Aussagen: Eine <strong>fachlich richtige Sachaussage</strong> lässt sich überprüfen und ist belegt. Eine <strong>fachlich falsche</strong> Aussage widerspricht gesicherten Befunden, etwa der Mythos, wir nutzten nur 10 % unseres Gehirns. Ein <strong>Werturteil</strong> sagt, was gut oder schlecht ist oder was man tun soll; es lässt sich nicht messen, sondern nur begründen.",
				"In einer <strong>Diskussion</strong> vertrittst du deinen Standpunkt mit Argumenten: Behauptung, Begründung mit Fachwissen, Beispiel. Einwände prüfst du ernsthaft: Ist das Gegenargument fachlich richtig? Dann änderst du deine Meinung oder grenzt sie ein. Sachlich bleiben heißt: Personen respektieren, Aussagen prüfen.",
			],
			example: "Ein Post sagt: „Der Mensch stammt vom Schimpansen ab.“ Prüfung: Kein Beleg genannt; Fachwissen aus dem Abschnitt Evolution: Mensch und Schimpanse haben gemeinsame Vorfahren. Die Aussage ist fachlich falsch. Ein Kommentar dazu: „Evolution sollte man in der Schule lernen.“ Das ist ein Werturteil; man kann es begründen, aber nicht messen.",
			rule: "Medien prüfen: Wer sagt es, welche Belege, passt es zum Fachwissen, bestätigen es andere seriöse Quellen? Sachaussagen sind richtig oder falsch, Werturteile werden begründet. Diskutieren: Behauptung, Begründung, Beispiel; Einwände ernsthaft prüfen.",
			formulas: [
				{ name: "Quellencheck", html: "Wer? · Welche Belege? · Passt es zum Fachwissen? · Andere Quellen?", quantities: "" },
				{ name: "Argument", html: "Behauptung → Begründung → Beispiel", quantities: "" },
			],
			quiz: { q: "Welche Aussage ist ein Werturteil?", right: "„Gentechnik bei Pflanzen sollte verboten werden.“", wrong: ["„Wasser siedet bei Normaldruck bei 100 °C.“", "„Die DNA ist eine Doppelhelix.“"], why: "„sollte“ bewertet; das lässt sich nicht messen." },
			lab: mediaLab,
			exercises: [
				choicePool("aussagearten", "fachlich richtig · fachlich falsch · Werturteil", [
					{ q: "„Beim Bremsen auf Eis ist der Bremsweg länger als auf trockener Straße.“ Was ist das?", right: "eine fachlich richtige Sachaussage", wrong: ["ein Werturteil", "eine fachlich falsche Aussage"], why: "Messungen bestätigen es." },
					{ q: "„Smartphones sind das Schlimmste, was der Jugend passiert ist.“ Was ist das?", right: "ein Werturteil", wrong: ["eine fachlich richtige Sachaussage", "eine Messung"], why: "„das Schlimmste“ bewertet." },
					{ q: "„Wir nutzen nur 10 % unseres Gehirns.“ Was ist das?", right: "eine fachlich falsche Aussage", wrong: ["eine fachlich richtige Sachaussage", "ein Werturteil"], why: "Alle Hirnbereiche sind aktiv, nur nicht gleichzeitig." },
				], [
					{ q: "„Kunststoff im Meer ist ein Problem, deshalb müssen wir weniger Verpackung kaufen.“ Wie ist der Satz aufgebaut?", right: "Sachaussage plus Werturteil (Handlungsaufforderung)", wrong: ["nur eine Sachaussage", "nur eine falsche Aussage"], why: "Der erste Teil ist belegbar, „müssen“ bewertet." },
					{ q: "Ein Influencer sagt, ein Saft „entgiftet“ den Körper. Wie prüfst du das?", right: "nach Belegen fragen und bei seriösen Gesundheitsquellen nachsehen", wrong: ["es glauben, weil er viele Follower hat", "den Saft kaufen und abwarten"], why: "Leber und Nieren entgiften; ein Beleg für den Saft fehlt." },
					{ q: "Woran erkennst du eine seriöse Quelle zu einem Naturwissenschaftsthema?", right: "Sie nennt Herausgeber, Datum und Belege und verkauft nichts.", wrong: ["Sie hat viele Ausrufezeichen.", "Sie ist besonders kurz."], why: "Transparenz macht Aussagen überprüfbar." },
				]),
				choicePool("quellen", "Wer? · Belege? · Fachwissen? · andere Quellen?", [
					{ q: "Was solltest du bei einem Video ohne Quellenangabe tun?", right: "die Aussage mit anderen, seriösen Quellen vergleichen", wrong: ["es sofort teilen", "nur die Kommentare lesen"], why: "Ohne Beleg ist eine Aussage nicht geprüft." },
					{ q: "Welche Quelle ist zum Thema Strahlung am verlässlichsten?", right: "das Bundesamt für Strahlenschutz", wrong: ["ein anonymes Forum", "eine Werbung für Schutzanhänger"], why: "Eine Fachbehörde nennt Belege." },
					{ q: "Was ist ein Beleg?", right: "eine überprüfbare Messung oder Studie", wrong: ["eine starke Meinung", "eine hohe Zahl an Likes"], why: "Belege kann man nachprüfen." },
				], [
					{ q: "Zwei seriöse Quellen nennen leicht verschiedene Zahlen. Was ist eine gute Erklärung?", right: "Unterschiedliche Messjahre oder Methoden; man prüft Datum und Methode.", wrong: ["Eine Quelle lügt sicher.", "Zahlen sind in der Naturwissenschaft egal."], why: "Daten haben immer einen Zusammenhang." },
					{ q: "Eine Grafik zeigt riesige Unterschiede, die y‑Achse beginnt aber nicht bei 0. Was prüfst du?", right: "ob die Unterschiede durch die abgeschnittene Achse übertrieben wirken", wrong: ["ob die Farben schön sind", "ob die Grafik groß genug ist"], why: "Achsen können täuschen." },
					{ q: "Warum ist „Das sagt doch jeder“ kein Argument?", right: "Viele Meinungen ersetzen keinen Beleg.", wrong: ["Weil niemand etwas sagt", "Weil es zu kurz ist"], why: "Auch verbreitete Mythen können falsch sein." },
				]),
				choicePool("diskutieren", "Behauptung · Begründung · Beispiel · Einwände ernst nehmen", [
					{ q: "Was gehört zu einem guten Argument?", right: "eine Behauptung mit fachlicher Begründung und Beispiel", wrong: ["eine laute Stimme", "ein Angriff auf die Person"], why: "So können andere es prüfen." },
					{ q: "Jemand bringt einen fachlich richtigen Einwand gegen deine Meinung. Was ist folgerichtig?", right: "die eigene Meinung überdenken oder genauer fassen", wrong: ["den Einwand überhören", "das Thema wechseln"], why: "Gute Diskussionen führen zu besseren Ergebnissen." },
					{ q: "Was heißt „sachlich bleiben“?", right: "Aussagen prüfen und Personen respektieren", wrong: ["nie widersprechen", "immer die eigene Meinung behalten"], why: "Kritik richtet sich gegen Argumente, nicht gegen Menschen." },
				], [
					{ q: "In einer Diskussion über Gentechnik sagt jemand: „Das ist unnatürlich, also schlecht.“ Wie antwortest du sachlich?", right: "Fragen, welche konkreten Risiken oder Werte gemeint sind, und Belege dafür prüfen", wrong: ["Die Person auslachen", "Zustimmen, um Streit zu vermeiden"], why: "„unnatürlich“ allein ist noch keine Begründung." },
					{ q: "Welcher Diskussionsbeitrag ist folgerichtig?", right: "„Bremswege wachsen mit v². Darum halte ich Tempo 30 vor Schulen für richtig.“", wrong: ["„Tempo 30 ist doof, weil ich es so sage.“", "„Wer Tempo 30 will, hat keine Ahnung.“"], why: "Sachaussage begründet das Werturteil." },
					{ q: "Was macht eine Diskussion über ein Naturwissenschaftsthema fair?", right: "Alle kommen zu Wort, und Behauptungen werden geprüft.", wrong: ["Nur die Lautesten sprechen.", "Es wird abgestimmt, was wahr ist."], why: "Wahrheit entscheidet keine Mehrheit." },
				]),
			],
			done: "Du prüfst Medienaussagen auf fachliche Richtigkeit und diskutierst folgerichtig.",
		},
		{
			id: "bewerten-nachhaltig",
			title: "Bewerten: Werte, Gesellschaft, Nachhaltigkeit",
			subtitle: "Verknüpfe Naturwissenschaft mit Gesellschaft, Technik und Umwelt und bewerte Handlungsoptionen nach einem Wertesystem.",
			section: "1",
			why: "Soll ich mein Handy reparieren oder ein neues kaufen? Darf man Embryonen untersuchen? Naturwissenschaft liefert die Fakten; entscheiden musst du mit Werten. Wer beides trennt, urteilt klarer.",
			text: [
				"Naturwissenschaftliche Erkenntnisse verändern Gesellschaft und Umwelt: Transistoren machten Smartphones möglich, Kunststoffe erleichtern den Alltag und belasten die Meere, die Gentechnik liefert Medikamente und wirft ethische Fragen auf. Solche Themen ordnest du <strong>historisch</strong> (Wie kam es dazu?), <strong>gesellschaftlich</strong> (Wen betrifft es?) und <strong>ökologisch</strong> (Was bedeutet es für die Umwelt?) ein.",
				"<strong>Nachhaltig</strong> handelt, wer heute so lebt, dass Menschen auch künftig gut leben können. Man betrachtet drei Seiten: <strong>ökologisch</strong> (Umwelt, Rohstoffe, Klima), <strong>ökonomisch</strong> (Kosten, Arbeitsplätze) und <strong>sozial</strong> (Gesundheit, Gerechtigkeit).",
				"Zum <strong>Bewerten</strong> brauchst du beides: <strong>Sachwissen</strong> (Was passiert? Welche Folgen sind belegt?) und ein <strong>Wertesystem</strong> (Was ist mir wichtig: Umweltschutz, Gesundheit, Freiheit, Kosten?). Eine Entscheidungstabelle macht das sichtbar: Jede Möglichkeit bekommt Punkte nach Sachwissen, jedes Kriterium ein Gewicht nach deinen Werten. Wer andere Werte hat, kann bei denselben Fakten anders entscheiden; das ist legitim, solange die Fakten stimmen.",
			],
			example: "Handy langsam: Reparieren hat 5 Punkte Umwelt, 4 Kosten, 2 Leistung; ein neues Handy 1, 1, 5. Ist dir Umwelt dreifach wichtig und Leistung einfach: Reparieren 3 · 5 + 1 · 4 + 1 · 2 = 21, Neukauf 3 · 1 + 1 · 1 + 1 · 5 = 9. Reparieren gewinnt. Bei Gewicht 3 für Leistung und 0 für alles andere gewinnt der Neukauf mit 15 zu 6.",
			rule: "Naturwissenschaft historisch, gesellschaftlich und ökologisch einordnen. Nachhaltigkeit: ökologisch, ökonomisch, sozial. Bewerten = Sachwissen (Punkte) plus Wertesystem (Gewichte); Werte offenlegen und Fakten prüfen.",
			formulas: [
				{ name: "Entscheidungstabelle", html: "Summe = Punkte<sub>1</sub> · Gewicht<sub>1</sub> + Punkte<sub>2</sub> · Gewicht<sub>2</sub> + …", quantities: "Punkte: Sachwissen · Gewichte: Wertesystem" },
				{ name: "Nachhaltigkeit", html: "ökologisch · ökonomisch · sozial", quantities: "drei Seiten" },
			],
			quiz: { q: "Zwei Personen kennen dieselben Fakten und entscheiden trotzdem verschieden. Woran liegt das?", right: "Sie gewichten die Kriterien nach unterschiedlichen Werten.", wrong: ["Eine von beiden muss falsch rechnen.", "Fakten sind immer Ansichtssache."], why: "Werte bestimmen, was wichtiger ist." },
			lab: valueLab,
			exercises: [
				{
					id: "entscheidungstabelle",
					make: (rng, level) => {
						if (level === 1) {
							const w = [rng.int(1, 3), rng.int(0, 2), rng.int(1, 3)];
							const scores = weightedScores(w);
							const p = DECISIONS[2].points;
							return numberTask(level, {
								prompt: `Entscheidungstabelle „Handy langsam“: Reparieren hat ${p[0]} Punkte Umwelt, ${p[1]} Punkte Kosten, ${p[2]} Punkte Leistung. Deine Gewichte: Umwelt ${w[0]}, Kosten ${w[1]}, Leistung ${w[2]}. Welche Summe erreicht Reparieren?`,
								given: [`Punkte ${p.join(", ")}`, `Gewichte ${w.join(", ")}`],
								hint: "Summe = Punkte · Gewicht, für jedes Kriterium, dann addieren",
								answer: scores[2],
								unit: "Punkte",
								digits: 0,
								steps: ["Jedes Kriterium: Punkte mal Gewicht.", `${p[0]} · ${w[0]} + ${p[1]} · ${w[1]} + ${p[2]} · ${w[2]}`, `<strong>${scores[2]} Punkte</strong>`],
								slips: [{ value: p[0] + p[1] + p[2], hint: "Multipliziere jede Punktzahl mit ihrem Gewicht." }],
							});
						}
						const w = rng.pick([[2, 1, 1], [1, 2, 0], [3, 0, 1]]);
						const scores = weightedScores(w);
						return numberTask(level, {
							prompt: `Jemand gewichtet ${CRITERIA.map((c, i) => `${c} ${w[i]}`).join(", ")}. Punkte: neues Handy 1/1/5, gebrauchtes 4/3/4, Reparieren 5/4/2 (Umwelt/Kosten/Leistung). Um wie viele Punkte liegt Reparieren vor dem neuen Handy?`,
							given: [`Gewichte ${w.join(", ")}`],
							hint: "",
							answer: scores[2] - scores[0],
							unit: "Punkte",
							digits: 0,
							steps: [`Reparieren: 5 · ${w[0]} + 4 · ${w[1]} + 2 · ${w[2]} = ${scores[2]}`, `neues Handy: 1 · ${w[0]} + 1 · ${w[1]} + 5 · ${w[2]} = ${scores[0]}`, `<strong>${scores[2] - scores[0]} Punkte</strong> Vorsprung`],
							slips: [{ value: scores[2], hint: "Ziehe noch die Summe des neuen Handys ab." }],
						});
					},
				},
				choicePool("sach-wert", "Sachwissen: belegbar · Wertesystem: was mir wichtig ist", [
					{ q: "Was gehört in der Entscheidungstabelle zum Sachwissen?", right: "die Punkte, z. B. wie viel Energie ein neues Gerät in der Herstellung braucht", wrong: ["die Gewichte", "deine Lieblingsfarbe"], why: "Sachwissen lässt sich belegen." },
					{ q: "Was gehört zum Wertesystem?", right: "wie wichtig dir Umwelt, Kosten oder Leistung sind", wrong: ["die Akkukapazität", "die Datenrate"], why: "Gewichte drücken Werte aus." },
					{ q: "Warum legt man die eigenen Werte offen?", right: "Damit andere verstehen, wie man zu seinem Urteil kommt.", wrong: ["Damit niemand widerspricht", "Weil Werte Fakten sind"], why: "Offene Werte machen Urteile nachvollziehbar." },
				], [
					{ q: "Darf man über Werte abstimmen, über Fakten aber nicht?", right: "Ja: Werte kann eine Gesellschaft aushandeln, Fakten werden geprüft.", wrong: ["Nein, über beides wird abgestimmt.", "Nein, über beides wird nur gemessen."], why: "Gesetze wie das Embryonenschutzgesetz sind ausgehandelte Werte." },
					{ q: "Ein Urteil beruht auf einer falschen Tatsache. Was folgt?", right: "Das Urteil muss überprüft werden, auch wenn die Werte gleich bleiben.", wrong: ["Nichts, Werte zählen mehr als Fakten.", "Das Urteil bleibt immer richtig."], why: "Gute Urteile brauchen richtige Fakten." },
					{ q: "Welche Werte stehen sich bei der Präimplantationsdiagnostik gegenüber?", right: "Schutz des Embryos und der Wunsch nach einem gesunden Kind", wrong: ["Datenrate und Speicherplatz", "Bremsweg und Reaktionszeit"], why: "Beides sind ernste Werte; Gesetze wägen sie ab." },
				]),
				choicePool("nachhaltigkeit", "ökologisch · ökonomisch · sozial · historisch und gesellschaftlich einordnen", [
					{ q: "Welche drei Seiten hat Nachhaltigkeit?", right: "ökologisch, ökonomisch, sozial", wrong: ["analog, digital, binär", "fest, flüssig, gasförmig"], why: "Umwelt, Wirtschaft und Menschen." },
					{ q: "Zu welcher Seite gehört „Arbeitsbedingungen beim Rohstoffabbau“?", right: "sozial", wrong: ["ökologisch", "ökonomisch"], why: "Es geht um Menschen und Gerechtigkeit." },
					{ q: "Was ist am nachhaltigsten?", right: "ein Gerät lange nutzen und reparieren", wrong: ["jedes Jahr ein neues Gerät kaufen", "Altgeräte wegwerfen"], why: "Spart Rohstoffe, Energie und Geld." },
				], [
					{ q: "Wie verknüpfst du die Erfindung des Transistors mit Gesellschaft und Umwelt?", right: "Er ermöglichte Computer und Smartphones, die Kommunikation veränderten, aber Energie und Rohstoffe brauchen.", wrong: ["Er hatte keine Folgen.", "Er ist nur für Physiker wichtig."], why: "Technik wirkt auf Alltag und Umwelt." },
					{ q: "Kunststoffverpackungen schützen Lebensmittel, landen aber auch im Meer. Wie bewertest du nachhaltig?", right: "Nutzen und Schaden abwägen: vermeiden, wo möglich, sonst sammeln und recyceln", wrong: ["Kunststoff überall verbieten, ohne Ersatz", "Das Meer ist groß genug."], why: "Nachhaltig heißt abwägen, nicht nur eine Seite sehen." },
					{ q: "Warum ist die historische Einordnung wichtig, z. B. bei der Gentechnik?", right: "Man versteht, warum Gesetze und Ängste entstanden sind und wie sich das Wissen verändert hat.", wrong: ["Weil früher alles besser war", "Weil Geschichte Fakten ersetzt"], why: "Kontext erklärt heutige Regeln." },
				]),
			],
			done: "Du ordnest naturwissenschaftliche Themen ein und bewertest Handlungsoptionen nachvollziehbar nach Werten.",
		},
	],
);
