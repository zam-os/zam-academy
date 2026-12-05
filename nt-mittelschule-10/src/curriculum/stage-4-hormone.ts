import { fmt } from "../exercises/format";
import { GLANDS, MEALS, PERSONS, RECEPTOR_OPTIONS, STRESS_PHASES, bloodSugar, insulinRelease, stressConsequence, stressLoad, sugarState } from "../lab/biology";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const hormoneLab: LabDefinition = {
	kind: "hormone-lock",
	title: "Hormone: Schlüssel und Schloss",
	intro: "Wähle eine Hormondrüse. Ihr Hormon reist mit dem Blut durch den ganzen Körper. Wirken kann es nur an einer Zelle, deren Rezeptor wie ein Schloss zum Hormon passt.",
	params: [select("gland", "Hormondrüse", GLANDS.map((g) => g.name)), select("cell", "Zelle, die das Hormon erreicht", RECEPTOR_OPTIONS)],
	readouts: [
		{ key: "hormone", label: "Hormon", compute: (v) => GLANDS[v.gland].hormone },
		{ key: "area", label: "Wirkungsbereich", compute: (v) => GLANDS[v.gland].area },
		{ key: "effect", label: "Wirkung", emphasis: true, compute: (v) => (!v.gland ? "Wähle eine Drüse." : v.cell === 1 ? "keine: Der Schlüssel passt nicht ins Schloss." : GLANDS[v.gland].effect) },
	],
	goals: [
		goal("insulin", "Finde die Drüse, deren Hormon den Blutzucker senkt, und lass es an einer Zielzelle wirken.", (v) => v.gland === 3 && v.cell === 0),
		goal("digestion", "Finde ein Hormon, das die Verdauung steuert, und lass es wirken.", (v) => v.gland === 5 && v.cell === 0),
		goal("no-receptor", "Zeige, dass ein Hormon an einer Zelle ohne passenden Rezeptor nichts bewirkt.", (v) => v.gland > 0 && v.cell === 1),
	],
};

const glucoseLab: LabDefinition = {
	kind: "glucose-loop",
	title: "Der Regelkreis des Blutzuckers",
	intro: "Wähle, wer etwas isst, und was. Schiebe dann die Zeit nach dem Essen weiter. Die Kurve zeigt den Blutzucker in mg/dl (Modellwerte, gerundet).",
	params: [select("person", "Person", PERSONS), select("meal", "Mahlzeit", MEALS), slider("t", "Zeit nach dem Essen", 0, 240, 0, "min", 10)],
	readouts: [
		{ key: "sugar", label: "Blutzucker", unit: "mg/dl", digits: 0, emphasis: true, compute: (v) => bloodSugar(v.person, v.meal, v.t) },
		{ key: "insulin", label: "Insulin aus der Bauchspeicheldrüse", unit: "%", digits: 0, compute: (v) => insulinRelease(v.person, bloodSugar(v.person, v.meal, v.t)) },
		{ key: "state", label: "Bewertung", compute: (v) => sugarState(bloodSugar(v.person, v.meal, v.t)) },
	],
	goals: [
		goal("rise", "Lass den Blutzucker eines gesunden Menschen über 140 mg/dl steigen.", (v) => v.person === 0 && bloodSugar(0, v.meal, v.t) > 140),
		goal("back", "Zeige, dass der Regelkreis den Blutzucker nach dem Essen wieder unter 100 mg/dl bringt.", (v) => v.person === 0 && v.meal > 0 && v.t >= 120 && bloodSugar(0, v.meal, v.t) < 100),
		goal("diabetes", "Zeige, dass der Blutzucker ohne Insulin zwei Stunden nach dem Essen über 180 mg/dl liegt.", (v) => v.person === 1 && v.meal > 0 && v.t >= 120 && bloodSugar(1, v.meal, v.t) > 180),
	],
};

const stressLab: LabDefinition = {
	kind: "stress",
	title: "Stress: Nerven und Hormone arbeiten zusammen",
	intro: "Verfolge die Stressreaktion in drei Phasen. Bei Dauerstress kannst du einstellen, wie jemand gegensteuert. Die Belastung ist ein Modellwert, keine Messung.",
	params: [
		select("phase", "Phase", STRESS_PHASES),
		{ ...select("sport", "Sport an den meisten Tagen", ["nein", "ja"]), showIf: (v) => v.phase === 3 },
		{ ...select("breaks", "Pausen und Ruhephasen", ["nein", "ja"]), showIf: (v) => v.phase === 3 },
		{ ...slider("sleep", "Schlaf pro Nacht", 5, 10, 6, "h", 0.5), showIf: (v) => v.phase === 3 },
	],
	readouts: [
		{ key: "path", label: "Weg des Signals", compute: (v) => ["Wähle eine Phase.", "Gehirn → Nerven → Nebennierenmark → Adrenalin", "Hypothalamus → Hypophyse (Hormon) → Nebennierenrinde → Cortisol", "Cortisol bleibt dauerhaft erhöht"][v.phase] },
		{ key: "load", label: "Belastung bei Dauerstress", unit: "%", digits: 0, compute: (v) => (v.phase === 3 ? stressLoad(v.sport === 1, v.breaks === 1, v.sleep) : 0) },
		{ key: "result", label: "Folgen", emphasis: true, compute: (v) => ["Wähle eine Phase.", "Herz schlägt schneller, Atmung und Blutzucker steigen: bereit für Kampf oder Flucht.", "Energie wird über Stunden bereitgestellt; danach sinkt Cortisol wieder.", stressConsequence(stressLoad(v.sport === 1, v.breaks === 1, v.sleep))][v.phase] },
	],
	goals: [
		goal("alarm", "Zeige, welches Hormon dich in der Alarmphase in Sekunden bereit macht.", (v) => v.phase === 1),
		goal("recover", "Senke bei Dauerstress die Belastung unter 40 %, ohne Sport zu treiben.", (v) => v.phase === 3 && v.sport === 0 && stressLoad(false, v.breaks === 1, v.sleep) < 40),
		goal("sleep", "Zeige, dass zu wenig Schlaf die Belastung trotz Sport bei mindestens 70 % hält.", (v) => v.phase === 3 && v.sport === 1 && stressLoad(true, v.breaks === 1, v.sleep) >= 70),
	],
};

export const STAGE_HORMONE = makeStage(
	{
		id: "hormone",
		stageNumber: 4,
		title: "Steuerung durch Hormone",
		subtitle: "Hormone, der Regelkreis des Blutzuckers und Stress",
		icon: "🩸",
		accent: "#c2410c",
		badgeTitle: "Hormon-Kenner",
		lehrplanLabel: "NT M10 · 3.2 Steuerung und Regelung von Körperfunktionen durch Hormone",
	},
	[
		{
			id: "hormone",
			title: "Hormone als Signalstoffe",
			subtitle: "Beschreibe, wie Hormone als biochemische Signalstoffe wirken, und benenne ihre wichtigen Wirkungsbereiche.",
			section: "3.2",
			why: "Hormone steuern, wie du wächst, wie dein Körper Energie nutzt und wann du hungrig wirst. Sie erklären die Pubertät genauso wie Diabetes.",
			text: [
				"<strong>Hormone</strong> sind <strong>biochemische Signalstoffe</strong>. <strong>Hormondrüsen</strong> geben sie ins Blut ab; mit dem Blut erreichen sie jede Stelle des Körpers. Schon winzige Mengen wirken. Im Vergleich zu Nervensignalen wirken Hormone <strong>langsamer</strong>, dafür oft <strong>länger</strong> und im ganzen Körper.",
				"Ein Hormon wirkt nur an <strong>Zielzellen</strong>, die einen passenden <strong>Rezeptor</strong> haben. Hormon und Rezeptor passen zusammen wie <strong>Schlüssel und Schloss</strong> (<strong>Schlüssel-Schloss-Prinzip</strong>). Bindet das Hormon an den Rezeptor, verändert die Zelle ihre Arbeit, z. B. nimmt sie Traubenzucker auf. Zellen ohne passenden Rezeptor merken nichts vom Hormon.",
				"<ul><li><strong>Wachstum und Entwicklung</strong>: Wachstumshormon der Hirnanhangsdrüse (Hypophyse); Östrogen und Testosteron aus Eierstöcken und Hoden steuern die Pubertät und den Menstruationszyklus.</li><li><strong>Stoffwechsel</strong>: Thyroxin der Schilddrüse bestimmt den Grundumsatz; Insulin und Glukagon der Bauchspeicheldrüse regeln den Blutzucker; Adrenalin der Nebennieren stellt bei Stress Energie bereit.</li><li><strong>Verdauung</strong>: Hormone der Magen- und Darmwand, etwa Gastrin, regen die Bildung von Verdauungssäften an.</li></ul>Die Hypophyse ist eine übergeordnete Drüse: Gesteuert vom Hypothalamus im Zwischenhirn, regt sie mit eigenen Hormonen andere Drüsen an.",
			],
			example: "Nach einem Mittagessen steigt der Blutzucker. Die Bauchspeicheldrüse gibt Insulin ins Blut. Insulin erreicht auch Haut- und Knochenzellen, wirkt aber vor allem an Leber-, Muskel- und Fettzellen: Sie haben Insulin-Rezeptoren und nehmen Traubenzucker auf. Die Leber speichert ihn als Glykogen.",
			rule: "Hormone sind Signalstoffe, die Drüsen ins Blut abgeben. Sie wirken nur an Zielzellen mit passendem Rezeptor (Schlüssel-Schloss-Prinzip). Wirkungsbereiche: Wachstum und Entwicklung, Stoffwechsel, Verdauung.",
			formulas: [
				{ name: "Weg eines Hormons", html: "Hormondrüse → Blut → Zielzelle mit Rezeptor → Wirkung", quantities: "" },
				{ name: "Schlüssel-Schloss-Prinzip", html: "Hormon (Schlüssel) passt nur in seinen Rezeptor (Schloss)", quantities: "" },
			],
			quiz: { q: "Warum wirkt Insulin nicht an jeder Zelle, obwohl es überall im Blut ist?", right: "Nur Zellen mit einem passenden Rezeptor reagieren darauf.", wrong: ["Insulin wird im Blut sofort zerstört.", "Insulin wirkt nur in der Bauchspeicheldrüse."], why: "Schlüssel-Schloss-Prinzip." },
			lab: hormoneLab,
			exercises: [
				choicePool("wirkungsbereiche", "Wachstum und Entwicklung · Stoffwechsel · Verdauung", [
					{ q: "Zu welchem Wirkungsbereich gehört das Wachstumshormon?", right: "Wachstum und Entwicklung", wrong: ["Verdauung", "Blutzucker"], why: "Es lässt Knochen und Muskeln wachsen." },
					{ q: "Welche Drüse bildet Insulin?", right: "die Bauchspeicheldrüse", wrong: ["die Schilddrüse", "die Hypophyse"], why: "Insulin senkt den Blutzucker." },
					{ q: "Welches Hormon bestimmt den Grundumsatz des Körpers?", right: "Thyroxin der Schilddrüse", wrong: ["Gastrin", "Testosteron"], why: "Thyroxin steigert den Energieumsatz der Zellen." },
				], [
					{ q: "Die Schilddrüse eines Kindes bildet zu wenig Thyroxin. Was ist eine mögliche Folge?", right: "Wachstum und Stoffwechsel verlangsamen sich, das Kind ist oft müde.", wrong: ["Der Blutzucker steigt stark.", "Der Magen bildet zu viel Saft."], why: "Thyroxin treibt Stoffwechsel und Entwicklung an." },
					{ q: "Warum kann man Hormone im Blut messen, um Krankheiten zu erkennen?", right: "Drüsen geben sie ins Blut ab; zu viel oder zu wenig zeigt eine Störung.", wrong: ["Weil Hormone das Blut rot färben", "Weil Hormone nur im Blut wirken"], why: "Das Blut transportiert die Hormone." },
					{ q: "Welche Hormone steuern die Entwicklung in der Pubertät?", right: "Östrogen und Testosteron", wrong: ["Insulin und Glukagon", "Gastrin und Thyroxin"], why: "Sie kommen aus Eierstöcken und Hoden." },
				]),
				choicePool("schluessel-schloss", "Drüse → Blut → Zielzelle mit Rezeptor", [
					{ q: "Was ist ein Hormon?", right: "ein Signalstoff, den eine Drüse ins Blut abgibt", wrong: ["eine Nervenzelle", "ein Verdauungsenzym im Darm"], why: "Hormone reisen mit dem Blut." },
					{ q: "Was ist eine Zielzelle?", right: "eine Zelle mit einem Rezeptor für das Hormon", wrong: ["jede Zelle im Blut", "die Zelle, die das Hormon bildet"], why: "Nur sie reagiert." },
					{ q: "Wie unterscheiden sich Hormone von Nervensignalen?", right: "Hormone wirken langsamer, aber länger und im ganzen Körper.", wrong: ["Hormone sind schneller als Nervensignale.", "Hormone wirken nur in den Fingern."], why: "Der Weg über das Blut braucht Zeit." },
				], [
					{ q: "Ein Medikament hat dieselbe Form wie ein Hormon, löst am Rezeptor aber nichts aus. Was bewirkt es?", right: "Es blockiert den Rezeptor, das Hormon kann nicht mehr wirken.", wrong: ["Es verstärkt das Hormon immer.", "Es wirkt an allen Zellen."], why: "Ein falscher Schlüssel im Schloss blockiert es." },
					{ q: "Warum reichen schon winzige Mengen eines Hormons?", right: "Die Bindung an den Rezeptor setzt in der Zelle viele Vorgänge in Gang.", wrong: ["Weil Hormone sehr schwer sind", "Weil Hormone sich im Blut vermehren"], why: "Ein Signal wird in der Zelle verstärkt." },
					{ q: "Welche Aufgabe hat die Hirnanhangsdrüse (Hypophyse)?", right: "Sie regt mit eigenen Hormonen andere Drüsen an.", wrong: ["Sie verdaut Fett.", "Sie leitet Nervensignale ins Rückenmark."], why: "Sie ist eine übergeordnete Drüse." },
				]),
				{
					id: "hormonmenge",
					make: (rng, level) => {
						if (level === 1) {
							const hours = rng.pick([2, 3, 4]);
							const rate = rng.pick([1.5, 2, 2.5]);
							const total = hours * rate;
							return numberTask(level, {
								prompt: `Eine Bauchspeicheldrüse gibt nach einer Mahlzeit ${hours} Stunden lang im Mittel ${fmt(rate, 1)} Einheiten Insulin pro Stunde ab. Wie viele Einheiten sind das insgesamt?`,
								given: [`${hours} h`, `${fmt(rate, 1)} Einheiten pro h`],
								hint: "Menge = Zeit · Menge pro Stunde",
								answer: total,
								unit: "Einheiten",
								digits: 1,
								steps: ["Menge pro Stunde mal Zeit.", `${hours} · ${fmt(rate, 1)}`, `<strong>${fmt(total, 1)} Einheiten</strong>`],
								slips: [{ value: rate / hours, hint: "Multipliziere die Menge pro Stunde mit der Zeit." }],
							});
						}
						const s = rng.pick([1, 1.5]);
						const v = rng.pick([50, 100]);
						const nerve = s / v;
						const ratio = 60 / nerve;
						return numberTask(level, {
							prompt: `Das Blut braucht für einen Umlauf durch den Körper etwa 60 s; so lange ist ein Hormon mindestens unterwegs. Ein Nervensignal läuft ${fmt(s, 1)} m mit ${v} m/s. Wie viel Mal so lange braucht das Hormon wie das Nervensignal?`,
							given: ["Hormon: 60 s", `Nerv: s = ${fmt(s, 1)} m, v = ${v} m/s`],
							hint: "",
							answer: ratio,
							unit: "",
							digits: 0,
							steps: [`Nervensignal: t = s : v = ${fmt(s, 1)} m : ${v} m/s = ${fmt(nerve, 3)} s`, `60 s : ${fmt(nerve, 3)} s`, `<strong>${fmt(ratio, 0)}‑mal</strong> so lange: Nerven sind schnell, Hormone wirken dafür länger.`],
							slips: [{ value: nerve, hint: "Berechne zuerst die Zeit des Nervensignals und teile dann 60 s durch sie." }],
						});
					},
				},
			],
			done: "Du erklärst das Schlüssel-Schloss-Prinzip und die wichtigsten Wirkungsbereiche der Hormone.",
		},
		{
			id: "blutzucker-regelkreis",
			title: "Der Regelkreis des Blutzuckers",
			subtitle: "Erläutere mit einer Schemazeichnung, wie Hormone eine Körperfunktion steuern.",
			section: "3.2",
			why: "Gehirn und Muskeln brauchen ständig Traubenzucker, zu viel davon schädigt aber Gefäße und Nerven. Der Regelkreis des Blutzuckers zeigt, wie der Körper einen Wert stabil hält, und erklärt Diabetes.",
			text: [
				"Der <strong>Blutzuckerspiegel</strong> gibt an, wie viel Traubenzucker (Glucose) im Blut gelöst ist, meist in mg pro Deziliter (mg/dl). Nüchtern liegt er bei Gesunden zwischen etwa 70 und 100 mg/dl. Nach einer Mahlzeit steigt er, kehrt aber bald zurück.",
				"Das regelt ein <strong>Regelkreis</strong>: Die Bauchspeicheldrüse misst den Blutzucker (Fühler). Steigt er über den Sollwert, gibt sie <strong>Insulin</strong> ab. Insulin bewirkt, dass Leber-, Muskel- und Fettzellen Glucose aufnehmen; die Leber speichert sie als Glykogen. Der Blutzucker sinkt. Fällt er unter den Sollwert, gibt die Bauchspeicheldrüse <strong>Glukagon</strong> ab: Die Leber baut Glykogen ab, der Blutzucker steigt. Insulin und Glukagon sind <strong>Gegenspieler</strong>. Weil die Wirkung auf den Wert zurückwirkt, spricht man von einer <strong>negativen Rückkopplung</strong>.",
				"Bei <strong>Typ‑1‑Diabetes</strong> bildet die Bauchspeicheldrüse kein Insulin mehr, weil das Immunsystem die bildenden Zellen zerstört hat. Betroffene müssen Insulin spritzen oder über eine Pumpe zuführen. Bei <strong>Typ‑2‑Diabetes</strong> reagieren die Zielzellen schlechter auf Insulin; Übergewicht und Bewegungsmangel begünstigen ihn. Ballaststoffreiche Nahrung lässt den Blutzucker langsamer steigen als ein zuckerreiches Getränk.",
			],
			example: "Nach einer Limonade steigt der Blutzucker im Modell innerhalb von 30 min von 85 auf 150 mg/dl. Die Bauchspeicheldrüse misst den hohen Wert und gibt Insulin ab. Nach 120 min liegt er wieder bei etwa 98 mg/dl. Ohne Insulin (Typ‑1‑Diabetes) liegt er nach 120 min bei etwa 258 mg/dl und sinkt nicht.",
			rule: "Regelkreis Blutzucker: Fühler Bauchspeicheldrüse; zu hoch → Insulin → Zellen nehmen Glucose auf, Leber speichert Glykogen → Wert sinkt; zu niedrig → Glukagon → Leber gibt Glucose ab → Wert steigt. Insulin und Glukagon sind Gegenspieler. Typ‑1‑Diabetes: kein Insulin; Typ‑2‑Diabetes: Zellen reagieren schlecht auf Insulin.",
			formulas: [
				{ name: "Regelkreis", html: "Blutzucker zu hoch → Insulin → Glucose in die Zellen → Blutzucker sinkt", quantities: "Gegenspieler: Glukagon hebt den Blutzucker" },
				{ name: "Umrechnung", html: "100 mg/dl = 1 g/l", quantities: "1 dl = 0,1 l" },
			],
			quiz: { q: "Was passiert im Regelkreis, wenn der Blutzucker zu niedrig ist?", right: "Die Bauchspeicheldrüse gibt Glukagon ab, die Leber gibt Glucose ins Blut.", wrong: ["Die Bauchspeicheldrüse gibt mehr Insulin ab.", "Die Muskeln speichern mehr Glucose."], why: "Glukagon ist der Gegenspieler des Insulins." },
			lab: glucoseLab,
			exercises: [
				choicePool("regelkreis", "Fühler · Insulin senkt · Glukagon hebt · negative Rückkopplung", [
					{ q: "Welches Organ misst im Regelkreis den Blutzucker?", right: "die Bauchspeicheldrüse", wrong: ["das Herz", "die Niere"], why: "Sie ist Fühler und Hormondrüse zugleich." },
					{ q: "Was bewirkt Insulin?", right: "Zellen nehmen Glucose auf, der Blutzucker sinkt.", wrong: ["Die Leber gibt Glucose ab.", "Der Blutzucker steigt."], why: "Insulin öffnet den Zellen den Zugang zur Glucose." },
					{ q: "Was heißt negative Rückkopplung?", right: "Die Wirkung gleicht die Abweichung vom Sollwert aus.", wrong: ["Die Wirkung verstärkt die Abweichung.", "Es gibt keine Wirkung."], why: "So bleibt der Wert stabil." },
				], [
					{ q: "Warum steigt der Blutzucker nach Müsli langsamer als nach Limonade?", right: "Ballaststoffe und Stärke werden langsamer zu Glucose verdaut.", wrong: ["Müsli enthält kein Kohlenhydrat.", "Limonade wird nicht verdaut."], why: "Zucker im Getränk gelangt sehr schnell ins Blut." },
					{ q: "Warum müssen Menschen mit Typ‑1‑Diabetes Insulin zuführen?", right: "Ihre Bauchspeicheldrüse bildet kein Insulin mehr.", wrong: ["Ihre Zellen haben zu viele Rezeptoren.", "Sie essen zu wenig Zucker."], why: "Der Regelkreis hat sein Stellglied verloren." },
					{ q: "Ein Sportler läuft eine Stunde. Wie reagiert der Regelkreis?", right: "Der Blutzucker sinkt, Glukagon lässt die Leber Glucose nachliefern.", wrong: ["Insulin steigt stark an.", "Nichts, Sport verbraucht keinen Zucker."], why: "Muskeln verbrauchen Glucose." },
				]),
				choicePool("diabetes", "Typ 1: kein Insulin · Typ 2: Zellen reagieren schlecht", [
					{ q: "Was ist bei Typ‑2‑Diabetes gestört?", right: "Die Zielzellen reagieren schlechter auf Insulin.", wrong: ["Die Bauchspeicheldrüse fehlt.", "Das Blut enthält keinen Zucker."], why: "Das Schloss klemmt." },
					{ q: "Was begünstigt Typ‑2‑Diabetes?", right: "Übergewicht und Bewegungsmangel", wrong: ["viel Bewegung", "viel Gemüse"], why: "Bewegung verbessert die Wirkung von Insulin." },
					{ q: "Ab etwa welchem Wert gilt der Blutzucker im Modell als stark erhöht?", right: "über 180 mg/dl", wrong: ["über 50 mg/dl", "über 90 mg/dl"], why: "Nüchtern sind es bei Gesunden 70 bis 100 mg/dl." },
				], [
					{ q: "Ein Mensch mit Typ‑1‑Diabetes spritzt Insulin, isst aber nichts. Was droht?", right: "eine Unterzuckerung, weil Insulin den Blutzucker weiter senkt", wrong: ["ein sehr hoher Blutzucker", "nichts"], why: "Die Insulinmenge muss zur Mahlzeit passen." },
					{ q: "Warum ist dauerhaft hoher Blutzucker gefährlich?", right: "Er schädigt mit der Zeit Blutgefäße und Nerven, z. B. an Augen und Füßen.", wrong: ["Er macht die Knochen weich.", "Er färbt die Haut blau."], why: "Zucker greift Gefäßwände an." },
					{ q: "Was senkt das Risiko für Typ‑2‑Diabetes am wirksamsten?", right: "regelmäßige Bewegung und ausgewogene Ernährung", wrong: ["Limonade statt Wasser", "möglichst viel sitzen"], why: "Beides hält Gewicht und Insulinwirkung im gesunden Bereich." },
				]),
				{
					id: "blutzucker-rechnen",
					make: (rng, level) => {
						if (level === 1) {
							const from = rng.pick([80, 85, 90]);
							const to = from + rng.pick([45, 60, 75]);
							const minutes = 30;
							const rate = (to - from) / minutes;
							return numberTask(level, {
								prompt: `Nach einem Getränk steigt der Blutzucker in ${minutes} min von ${from} auf ${to} mg/dl. Um wie viel mg/dl steigt er im Mittel pro Minute?`,
								given: [`${from} mg/dl → ${to} mg/dl`, `${minutes} min`],
								hint: "Anstieg pro Minute = (Endwert − Anfangswert) : Zeit",
								answer: rate,
								unit: "mg/dl",
								digits: 1,
								steps: [`Anstieg: ${to} − ${from} = ${to - from} mg/dl`, `${to - from} : ${minutes}`, `<strong>${fmt(rate, 1)} mg/dl</strong> pro Minute`],
								slips: [{ value: to - from, hint: "Teile den Anstieg noch durch die Zeit." }],
							});
						}
						const blood = rng.pick([4.5, 5, 6]);
						const sugar = rng.pick([80, 90, 100]);
						const grams = blood * sugar / 100;
						return numberTask(level, {
							prompt: `Ein Mensch hat ${fmt(blood, 1)} l Blut mit einem Blutzucker von ${sugar} mg/dl. Wie viel Gramm Traubenzucker sind im ganzen Blut gelöst?`,
							given: [`${fmt(blood, 1)} l Blut`, `${sugar} mg/dl`],
							hint: "",
							answer: grams,
							unit: "g",
							digits: 2,
							steps: [`${sugar} mg/dl = ${sugar * 10} mg/l = ${fmt(sugar / 100, 1)} g/l`, `${fmt(blood, 1)} l · ${fmt(sugar / 100, 1)} g/l`, `<strong>${fmt(grams, 2)} g</strong>, etwa ein Teelöffel`],
							slips: [{ value: blood * sugar, hint: "Rechne mg/dl zuerst in g/l um: 100 mg/dl = 1 g/l." }, { value: blood * sugar / 10, hint: "1 dl ist 0,1 l: 100 mg/dl = 1 g/l." }],
						});
					},
				},
			],
			done: "Du erläuterst den Regelkreis des Blutzuckers mit Insulin und Glukagon und erklärst Diabetes.",
		},
		{
			id: "stress",
			title: "Stress: Nerven- und Hormonsystem",
			subtitle: "Erläutere das Zusammenwirken von Nerven- und Hormonsystem bei Stress und bewerte Strategien zur Stressbewältigung.",
			section: "3.2",
			why: "Prüfungen, Streit, ein Beinahe-Unfall: Stress gehört zum Leben und kann sogar helfen. Wer weiß, was im Körper passiert, erkennt Dauerstress früh und kann gezielt gegensteuern.",
			text: [
				"Ein <strong>Stressor</strong> ist ein Reiz, den wir als Bedrohung oder Herausforderung empfinden: ein Hund, der plötzlich bellt, eine Prüfung, Lärm oder Streit. Sinnesorgane melden ihn ans Gehirn. Die Antwort kommt in zwei Wegen: über <strong>Nerven</strong> und über <strong>Hormone</strong>.",
				"<strong>Alarmphase (Sekunden)</strong>: Das Gehirn schickt über Nerven ein Signal an das <strong>Nebennierenmark</strong>. Es schüttet <strong>Adrenalin</strong> aus. Das Herz schlägt schneller, die Atmung wird tiefer, die Leber gibt Glucose ins Blut, Muskeln werden besser durchblutet: Der Körper ist bereit für Kampf oder Flucht. <strong>Widerstandsphase (Minuten bis Stunden)</strong>: Der Hypothalamus regt über ein Hormon die Hypophyse an, diese wiederum die <strong>Nebennierenrinde</strong>. Sie gibt <strong>Cortisol</strong> ab, das über Stunden Energie bereitstellt. Ist der Stress vorbei, sinken beide Hormone wieder.",
				"<strong>Dauerstress</strong>: Hält der Stress über Wochen an, ohne dass sich der Körper erholt, bleibt Cortisol erhöht. Mögliche Folgen sind <strong>Schlafstörungen</strong>, Kopfschmerzen, ein geschwächtes Immunsystem, <strong>Bluthochdruck</strong> und andere <strong>Herz-Kreislauf-Beschwerden</strong>. <strong>Gegenstrategien</strong>: Sport und Bewegung bauen die bereitgestellte Energie ab, Ruhe- und Erholungsphasen, genug Schlaf, gesunde Ernährung, Zeitplanung und Gespräche mit Vertrauten. Alkohol, Nikotin oder Energydrinks lösen die Ursache nicht und belasten zusätzlich.",
			],
			example: "Lena hat drei Wochen lang jeden Tag Prüfungsstress und schläft nur 6 h. Im Modell liegt ihre Belastung bei 100 %. Geht sie täglich joggen (−25) und macht feste Pausen (−25), sind es 50 %. Schläft sie zusätzlich 8 h statt 6 h, sinkt die Belastung um weitere 2 · 10 = 20 Punkte auf 30 %: Der Körper erholt sich.",
			rule: "Stressreaktion: Nerven lösen in Sekunden Adrenalin aus dem Nebennierenmark aus (Alarm); über Hypothalamus und Hypophyse folgt Cortisol aus der Nebennierenrinde (Widerstand). Dauerstress hält Cortisol hoch: Schlafstörungen, Herz-Kreislauf-Beschwerden. Gegenstrategien: Bewegung, Ruhephasen, Schlaf, gesunde Ernährung.",
			formulas: [
				{ name: "Alarm", html: "Stressor → Gehirn → Nerven → Nebennierenmark → Adrenalin", quantities: "Sekunden" },
				{ name: "Widerstand", html: "Hypothalamus → Hypophyse → Nebennierenrinde → Cortisol", quantities: "Minuten bis Stunden" },
			],
			quiz: { q: "Warum hilft Sport gegen Stress?", right: "Bewegung verbraucht die bereitgestellte Energie und senkt die Stresshormone.", wrong: ["Sport erhöht Cortisol dauerhaft.", "Sport ersetzt den Schlaf."], why: "Die Stressreaktion bereitet auf Bewegung vor." },
			lab: stressLab,
			exercises: [
				choicePool("stressreaktion", "Alarm: Nerven, Adrenalin · Widerstand: Hormone, Cortisol", [
					{ q: "Welches Hormon macht den Körper in der Alarmphase in Sekunden bereit?", right: "Adrenalin", wrong: ["Insulin", "Thyroxin"], why: "Das Nebennierenmark schüttet es auf ein Nervensignal aus." },
					{ q: "Welche Wirkung hat Adrenalin?", right: "Herz schlägt schneller, Blutzucker steigt", wrong: ["Herz schlägt langsamer, Verdauung steigt", "Pupillen werden eng, Atmung flacher"], why: "Energie für Kampf oder Flucht." },
					{ q: "Welches Hormon stellt über Stunden Energie bereit?", right: "Cortisol aus der Nebennierenrinde", wrong: ["Gastrin aus dem Magen", "Östrogen aus dem Eierstock"], why: "Es folgt der Alarmphase." },
				], [
					{ q: "Warum arbeiten bei Stress Nerven- und Hormonsystem zusammen?", right: "Nerven lösen die schnelle Reaktion aus, Hormone halten sie länger aufrecht.", wrong: ["Weil Hormone schneller sind als Nerven", "Weil Nerven Cortisol bilden"], why: "Schnell und lang anhaltend ergänzen sich." },
					{ q: "Was ist ein Stressor?", right: "ein Reiz, den man als Bedrohung oder Herausforderung erlebt", wrong: ["ein Stresshormon", "ein Teil der Niere"], why: "Zum Beispiel Lärm oder eine Prüfung." },
					{ q: "Bei einem Beinahe-Unfall zittern dir danach die Knie. Warum?", right: "Adrenalin hat die Muskeln in Bereitschaft versetzt, die Energie wurde nicht verbraucht.", wrong: ["Weil das Nachhirn ausgefallen ist", "Weil Insulin fehlt"], why: "Die Stressreaktion klingt erst langsam ab." },
				]),
				choicePool("bewaeltigung", "Bewegung · Ruhephasen · Schlaf · gesunde Ernährung", [
					{ q: "Was ist eine mögliche Folge von Dauerstress?", right: "Schlafstörungen", wrong: ["schnelleres Wachstum der Knochen", "bessere Abwehrkräfte"], why: "Cortisol bleibt erhöht." },
					{ q: "Welche Strategie hilft gegen Dauerstress?", right: "feste Ruhe- und Erholungsphasen", wrong: ["mehr Energydrinks", "auf Schlaf verzichten"], why: "Der Körper braucht Zeit zur Erholung." },
					{ q: "Welche Strategie beugt Stress vor?", right: "Aufgaben planen und rechtzeitig anfangen", wrong: ["alles auf den letzten Tag schieben", "Probleme nie ansprechen"], why: "Planung verhindert Druck in letzter Minute." },
				], [
					{ q: "Max trinkt bei Lernstress viele Energydrinks. Wie bewertest du das?", right: "ungünstig: Koffein hält wach, löst den Stress nicht und stört den Schlaf", wrong: ["sinnvoll: mehr Energie heißt weniger Stress", "egal, Getränke haben keine Wirkung"], why: "Schlaf ist eine der wichtigsten Gegenstrategien." },
					{ q: "Warum kann ein wenig Stress vor einer Prüfung sogar nützen?", right: "Kurzzeitig erhöht er Aufmerksamkeit und Leistungsbereitschaft.", wrong: ["Weil Stress den Lernstoff ersetzt", "Weil Stress nie Folgen hat"], why: "Schaden richtet vor allem Dauerstress an." },
					{ q: "Eine Freundin fühlt sich seit Wochen überlastet und schläft schlecht. Was ist ein guter Rat?", right: "mit Vertrauten oder der Schulsozialarbeit sprechen und Erholung einplanen", wrong: ["noch mehr leisten, bis es vorbei ist", "nachts am Handy entspannen"], why: "Dauerstress braucht Unterstützung und Pausen." },
				]),
				{
					id: "stressmodell",
					make: (rng, level) => {
						if (level === 1) {
							const sport = rng.pick([true, false]);
							const sleep = rng.pick([7, 8, 9]);
							const load = stressLoad(sport, true, sleep);
							return numberTask(level, {
								prompt: `Im Stressmodell startet die Belastung bei 100 %. Sport senkt sie um 25 Punkte, Pausen um 25 Punkte, jede Stunde Schlaf über 6 h um 10 Punkte. Jemand macht Pausen, ${sport ? "treibt Sport" : "treibt keinen Sport"} und schläft ${sleep} h. Wie hoch ist die Belastung?`,
								given: [`Pausen: ja`, `Sport: ${sport ? "ja" : "nein"}`, `Schlaf: ${sleep} h`],
								hint: "Belastung = 100 − 25 (Pausen) − 25 (Sport) − 10 · (Schlaf − 6)",
								answer: load,
								unit: "%",
								digits: 0,
								steps: ["Alle Abzüge von 100 abziehen.", `100 − 25${sport ? " − 25" : ""} − 10 · ${sleep - 6}`, `<strong>${load} %</strong>`],
								slips: [{ value: 100 - 25 - (sport ? 25 : 0) - 10 * sleep, hint: "Nur die Stunden über 6 h zählen." }],
							});
						}
						const target = rng.pick([30, 40]);
						const hours = 6 + (100 - 25 - 25 - target) / 10;
						return numberTask(level, {
							prompt: `Im Stressmodell (Start 100 %, Sport −25, Pausen −25, jede Stunde Schlaf über 6 h −10) treibt jemand Sport und macht Pausen. Wie viele Stunden muss er schlafen, damit die Belastung auf ${target} % sinkt?`,
							given: ["Sport: ja", "Pausen: ja", `Ziel: ${target} %`],
							hint: "",
							answer: hours,
							unit: "h",
							digits: 0,
							steps: [`Nach Sport und Pausen: 100 − 50 = 50 %; noch ${50 - target} Punkte`, `${50 - target} : 10 = ${(50 - target) / 10} h über 6 h`, `<strong>${hours} h</strong> Schlaf`],
							slips: [{ value: (50 - target) / 10, hint: "Addiere noch die 6 h, ab denen gezählt wird." }],
						});
					},
				},
			],
			done: "Du erklärst das Zusammenwirken von Nerven und Hormonen bei Stress und bewertest Strategien gegen Dauerstress.",
		},
	],
);
