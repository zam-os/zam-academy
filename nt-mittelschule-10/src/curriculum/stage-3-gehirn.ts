import { fmt } from "../exercises/format";
import { BRAIN_PARTS, BRAIN_TASKS, SYMPTOM_LIMIT, SYNAPSE_SUBSTANCES, conductionTime, dopamine, hasSymptoms, synapse } from "../lab/biology";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const brainLab: LabDefinition = {
	kind: "brain-map",
	title: "Wer steuert was im Gehirn?",
	intro: "Wähle eine Situation aus dem Alltag und dann den Bereich des Gehirns, der sie vor allem steuert. Das Bild zeigt das Gehirn von der Seite.",
	params: [select("task", "Situation", BRAIN_TASKS.map((t) => t.name)), select("part", "Bereich des Gehirns", BRAIN_PARTS.map((p) => p.name))],
	readouts: [
		{ key: "verdict", label: "Rückmeldung", emphasis: true, compute: (v) => {
			if (!v.task) return "Wähle eine Situation.";
			if (!v.part) return "Wähle einen Bereich.";
			return v.part === BRAIN_TASKS[v.task].part ? "Richtig zugeordnet." : `Noch nicht. Gesucht ist der Bereich für: ${BRAIN_TASKS[v.task].name}`;
		} },
		{ key: "role", label: "Aufgaben des gewählten Bereichs", compute: (v) => BRAIN_PARTS[v.part].role },
	],
	goals: [
		goal("balance", "Finde den Bereich, der dich beim freihändigen Radfahren im Gleichgewicht hält.", (v) => v.task === 2 && v.part === 4),
		goal("breath", "Finde den Bereich, der deine Atmung im Schlaf steuert.", (v) => v.task === 3 && v.part === 5),
		goal("temperature", "Finde den Bereich, der deine Körpertemperatur regelt.", (v) => v.task === 4 && v.part === 2),
	],
};

const synapseLab: LabDefinition = {
	kind: "synapse",
	title: "Die Synapse zwischen Nerv und Muskel",
	intro: "Stelle ein, wie viele Signale pro Sekunde an der Nervenendigung ankommen, und gib ein Gift dazu. Das Bild zeigt den Spalt zwischen Nervenzelle und Muskel stark vergrößert (Modell).",
	params: [slider("rate", "Signale pro Sekunde", 0, 50, 0, "", 5), select("sub", "Stoff im Spalt", SYNAPSE_SUBSTANCES)],
	readouts: [
		{ key: "released", label: "ausgeschütteter Botenstoff", unit: "%", digits: 0, compute: (v) => synapse(v.rate, v.sub).released },
		{ key: "bound", label: "besetzte Rezeptoren", unit: "%", digits: 0, compute: (v) => synapse(v.rate, v.sub).bound },
		{ key: "muscle", label: "Muskel", emphasis: true, compute: (v) => synapse(v.rate, v.sub).muscle },
	],
	goals: [
		goal("twitch", "Lass den Muskel ohne Gift auf Signale reagieren.", (v) => v.sub === 0 && v.rate > 0),
		goal("curare", "Zeige, wie Curare lähmt: Botenstoff wird ausgeschüttet, der Muskel reagiert trotzdem nicht.", (v) => v.sub === 1 && v.rate > 0),
		goal("cramp", "Zeige, warum E 605 einen Dauerkrampf auslöst.", (v) => v.sub === 3 && v.rate > 0),
	],
};

const diseaseLab: LabDefinition = {
	kind: "brain-disease",
	title: "Parkinson im Modell",
	intro: "Bei Parkinson sterben Nervenzellen in der schwarzen Substanz des Mittelhirns ab, die den Botenstoff Dopamin bilden. Stelle ein, wie viele Zellen verloren sind, und ob ein Medikament gegeben wird (vereinfachtes Modell).",
	params: [slider("loss", "abgestorbene Dopamin-Zellen", 0, 100, 0, "%", 5), select("med", "Therapie", ["kein Medikament", "L‑Dopa (Vorstufe von Dopamin)"])],
	readouts: [
		{ key: "dopamine", label: "Dopamin im Vergleich zu gesund", unit: "%", digits: 0, emphasis: true, compute: (v) => dopamine(v.loss, v.med === 1) },
		{ key: "symptoms", label: "Symptome", compute: (v) => (hasSymptoms(v.loss, v.med === 1) ? "Zittern in Ruhe, steife Muskeln, langsame Bewegungen" : "keine deutlichen Symptome") },
	],
	goals: [
		goal("onset", "Finde den kleinsten Zellverlust, bei dem ohne Medikament Symptome auftreten.", (v) => v.med === 0 && v.loss === 75),
		goal("ldopa", "Zeige, dass L‑Dopa bei 80 % Zellverlust die Symptome lindert.", (v) => v.med === 1 && v.loss === 80 && !hasSymptoms(v.loss, true)),
		goal("limit", "Zeige die Grenze der Therapie: Zellverlust, bei dem auch L‑Dopa nicht mehr reicht.", (v) => v.med === 1 && hasSymptoms(v.loss, true)),
	],
};

export const STAGE_GEHIRN = makeStage(
	{
		id: "gehirn",
		stageNumber: 3,
		title: "Das Gehirn",
		subtitle: "Gehirnbereiche, Nervenzellen und Synapsen, Erkrankungen des Gehirns",
		icon: "🧠",
		accent: "#7c3aed",
		badgeTitle: "Neuro-Profi",
		lehrplanLabel: "NT M10 · 3.1 Das Gehirn",
	},
	[
		{
			id: "gehirn",
			title: "Das Gehirn: Zentrale des Nervensystems",
			subtitle: "Erläutere die zentrale Bedeutung des Gehirns im Nervensystem und die Aufgaben seiner Bereiche.",
			section: "3.1",
			why: "Jeder Gedanke, jede Bewegung und jedes Gefühl hängt am Gehirn. Wer seine Bereiche kennt, versteht, warum ein Schlag auf den Hinterkopf das Gleichgewicht stört und warum ein Helm Leben rettet.",
			text: [
				"Das <strong>Nervensystem</strong> besteht aus dem <strong>Zentralnervensystem</strong> (Gehirn und Rückenmark) und den Nerven im ganzen Körper. Sinnesorgane melden Reize über Nerven an das Gehirn; das Gehirn verarbeitet sie, vergleicht sie mit Erinnerungen und schickt Befehle über das Rückenmark an Muskeln und Drüsen. Das Gehirn ist die <strong>Steuerzentrale</strong>: Es wiegt nur etwa 1,4 kg, verbraucht aber rund ein Fünftel der Energie des Körpers in Ruhe.",
				"<ul><li><strong>Großhirn</strong>: zwei Hälften mit gefalteter Rinde; Denken, Lernen, Sprache, bewusstes Wahrnehmen und willkürliche Bewegungen.</li><li><strong>Zwischenhirn</strong>: Thalamus (Filter für Sinneseindrücke) und Hypothalamus (regelt Körpertemperatur, Hunger, Durst und steuert über die Hirnanhangsdrüse Hormone).</li><li><strong>Mittelhirn</strong>: Schaltstelle für Seh- und Hörreflexe.</li><li><strong>Kleinhirn</strong>: Gleichgewicht und fein abgestimmte, geübte Bewegungen.</li><li><strong>Nachhirn</strong> (verlängertes Mark): Atmung, Herzschlag, Husten- und Schluckreflex.</li><li><strong>Limbisches System</strong>: ringförmige Strukturen um das Zwischenhirn; Gefühle, Antrieb und Gedächtnis.</li></ul>",
				"Die Bereiche arbeiten immer zusammen: Beim Fangen eines Balls sieht das Großhirn den Ball, das Kleinhirn stimmt die Bewegung ab, und das Nachhirn hält Atmung und Herzschlag in Gang. Weil das Nachhirn lebenswichtig ist, sind Verletzungen am Übergang zum Rückenmark so gefährlich.",
			],
			example: "Ein Radfahrer stürzt ohne Helm auf den Hinterkopf. Danach schwankt er beim Gehen und greift daneben, kann aber klar sprechen und rechnen. Hinter dem Großhirn, am Hinterkopf, liegt das Kleinhirn: Es steuert Gleichgewicht und Bewegungsabläufe. Das Großhirn mit Sprache und Denken ist offenbar nicht betroffen.",
			rule: "Gehirn und Rückenmark bilden das Zentralnervensystem; das Gehirn verarbeitet alle Meldungen und steuert den Körper. Großhirn: Denken, Sprache, willkürliche Bewegung. Zwischenhirn: Temperatur, Hunger, Hormone. Mittelhirn: Reflexe. Kleinhirn: Gleichgewicht. Nachhirn: Atmung, Herzschlag. Limbisches System: Gefühle, Gedächtnis.",
			formulas: [
				{ name: "Weg einer Information", html: "Reiz → Sinnesorgan → Nerv → Gehirn → Rückenmark → Nerv → Muskel", quantities: "" },
				{ name: "Zentralnervensystem", html: "Gehirn + Rückenmark", quantities: "" },
			],
			quiz: { q: "Welcher Bereich des Gehirns steuert Atmung und Herzschlag?", right: "das Nachhirn", wrong: ["das Großhirn", "das limbische System"], why: "Das Nachhirn (verlängertes Mark) steuert lebenswichtige Reflexe." },
			lab: brainLab,
			exercises: [
				choicePool("bereiche", "Großhirn · Zwischenhirn · Mittelhirn · Kleinhirn · Nachhirn · limbisches System", [
					{ q: "Welcher Bereich ist für das Lösen einer Rechenaufgabe zuständig?", right: "das Großhirn", wrong: ["das Kleinhirn", "das Nachhirn"], why: "Denken und Lernen sind Aufgaben der Großhirnrinde." },
					{ q: "Welcher Bereich regelt Hunger, Durst und Körpertemperatur?", right: "das Zwischenhirn (Hypothalamus)", wrong: ["das Kleinhirn", "das Großhirn"], why: "Der Hypothalamus ist der Regler für den inneren Zustand." },
					{ q: "Welcher Bereich sorgt dafür, dass du beim Balancieren nicht umfällst?", right: "das Kleinhirn", wrong: ["das Nachhirn", "das Zwischenhirn"], why: "Das Kleinhirn stimmt Gleichgewicht und Bewegungen ab." },
				], [
					{ q: "Nach einem Schlaganfall im Großhirn kann eine Frau nicht mehr sprechen, atmet aber normal. Warum?", right: "Sprache sitzt im Großhirn, die Atmung steuert das unverletzte Nachhirn.", wrong: ["Weil Sprechen ein Reflex ist", "Weil das Kleinhirn die Atmung steuert"], why: "Jeder Bereich hat eigene Aufgaben." },
					{ q: "Ein Geruch erinnert dich plötzlich an deine Kindheit, und du freust dich. Welcher Bereich ist besonders beteiligt?", right: "das limbische System", wrong: ["das Nachhirn", "das Mittelhirn"], why: "Es verknüpft Gefühle und Erinnerungen." },
					{ q: "Warum gilt eine Verletzung des Nachhirns als lebensgefährlich?", right: "Es steuert Atmung und Herzschlag.", wrong: ["Es speichert alle Erinnerungen.", "Es ist der größte Teil des Gehirns."], why: "Fällt es aus, stehen Atmung und Kreislauf still." },
				]),
				choicePool("zentrale", "Reiz → Sinnesorgan → Nerv → Gehirn → Nerv → Muskel", [
					{ q: "Was gehört zum Zentralnervensystem?", right: "Gehirn und Rückenmark", wrong: ["Gehirn und Herz", "alle Nerven in den Armen"], why: "Das Rückenmark verbindet Gehirn und Körper." },
					{ q: "Was macht das Gehirn mit den Meldungen der Sinnesorgane?", right: "Es verarbeitet sie und schickt Befehle an Muskeln und Drüsen.", wrong: ["Es speichert sie nur.", "Es leitet sie unverändert an die Haut weiter."], why: "Das Gehirn ist die Steuerzentrale." },
					{ q: "Wie gelangt der Befehl „Hand heben“ vom Gehirn zum Arm?", right: "über das Rückenmark und Nerven", wrong: ["über das Blut", "über die Haut"], why: "Nerven leiten elektrische Signale." },
				], [
					{ q: "Warum braucht das Gehirn so viel Energie, obwohl es klein ist?", right: "Milliarden Nervenzellen leiten und verarbeiten ständig Signale.", wrong: ["Weil es Muskeln bewegt", "Weil es Wärme speichert"], why: "Signalverarbeitung kostet Energie." },
					{ q: "Beim Fangen eines Balls arbeiten mehrere Bereiche. Welche Zuordnung stimmt?", right: "Großhirn sieht und plant, Kleinhirn stimmt die Bewegung ab.", wrong: ["Nachhirn sieht, Großhirn atmet.", "Limbisches System steuert den Gleichgewichtssinn."], why: "Bereiche teilen sich die Arbeit." },
					{ q: "Bei einer Querschnittslähmung ist das Rückenmark durchtrennt. Was folgt daraus?", right: "Befehle des Gehirns erreichen Muskeln unterhalb der Verletzung nicht mehr.", wrong: ["Das Gehirn kann nicht mehr denken.", "Der Körper spürt alles stärker."], why: "Das Rückenmark ist die Leitung zwischen Gehirn und Körper." },
				]),
				{
					id: "energie",
					make: (rng, level) => {
						if (level === 1) {
							const total = rng.pick([1800, 2000, 2400]);
							const share = 20;
							const brain = (total * share) / 100;
							return numberTask(level, {
								prompt: `Ein Jugendlicher verbraucht in Ruhe am Tag ${fmt(total, 0)} kcal. Das Gehirn braucht davon etwa ${share} %. Wie viel Energie ist das?`,
								given: [`Gesamt: ${fmt(total, 0)} kcal`, `Anteil: ${share} %`],
								hint: "Anteil = Gesamt · Prozentsatz : 100",
								answer: brain,
								unit: "kcal",
								digits: 0,
								steps: ["Prozentwert berechnen.", `${fmt(total, 0)} kcal · ${share} : 100`, `<strong>${fmt(brain, 0)} kcal</strong>`],
								slips: [{ value: total / share, hint: "Multipliziere mit dem Prozentsatz und teile durch 100." }],
							});
						}
						const brainKg = 1.4;
						const body = rng.pick([50, 56, 70]);
						const share = (brainKg / body) * 100;
						return numberTask(level, {
							prompt: `Das Gehirn wiegt etwa ${fmt(brainKg, 1)} kg, der ganze Körper ${body} kg. Welcher Anteil der Körpermasse ist das in Prozent? Vergleiche mit dem Energieanteil von etwa 20 %.`,
							given: [`Gehirn: ${fmt(brainKg, 1)} kg`, `Körper: ${body} kg`],
							hint: "",
							answer: share,
							unit: "%",
							digits: 1,
							steps: ["Anteil = Teil : Ganzes · 100", `${fmt(brainKg, 1)} : ${body} · 100`, `<strong>${fmt(share, 1)} %</strong>; das Gehirn braucht viel mehr Energie, als seine Masse vermuten lässt.`],
							slips: [{ value: body / brainKg, hint: "Teile das Gehirn durch den Körper, nicht umgekehrt." }],
						});
					},
				},
			],
			done: "Du erklärst, warum das Gehirn die Zentrale des Nervensystems ist, und ordnest seine Bereiche ihren Aufgaben zu.",
		},
		{
			id: "nervenzelle",
			title: "Nervenzellen und Synapsen",
			subtitle: "Beschreibe Aufbau und Vernetzung der Nervenzellen und erläutere die Bedeutung der Synapsen.",
			section: "3.1",
			why: "Nervenzellen sind die Kabel und Schalter deines Körpers. An den Synapsen greifen viele Medikamente, Drogen und Gifte an. Wer sie versteht, versteht auch, warum ein Pfeilgift lähmt.",
			text: [
				"Eine <strong>Nervenzelle</strong> (Neuron) besteht aus dem <strong>Zellkörper</strong> mit Zellkern, vielen kurzen, verzweigten <strong>Dendriten</strong>, die Signale von anderen Zellen aufnehmen, und einer langen <strong>Nervenfaser</strong> (Neurit), die das Signal weiterleitet. Am Ende verzweigt sich die Nervenfaser in <strong>Endknöpfchen</strong>. Ein <strong>Nerv</strong> ist ein Bündel aus vielen Nervenfasern, wie ein Kabel aus vielen Drähten.",
				"Entlang der Nervenfaser läuft das Signal <strong>elektrisch</strong>, bei umhüllten Fasern bis etwa 100 m/s. Zwischen einem Endknöpfchen und der nächsten Zelle liegt aber ein schmaler Spalt: die <strong>Synapse</strong>. Dort wird das Signal <strong>chemisch</strong> übertragen: Kommt ein Signal an, schüttet das Endknöpfchen einen <strong>Botenstoff</strong> aus Bläschen aus. Er wandert durch den Spalt und passt in <strong>Rezeptoren</strong> der nächsten Zelle; dort entsteht ein neues elektrisches Signal. Danach wird der Botenstoff schnell <strong>abgebaut</strong>, damit die Synapse für das nächste Signal frei ist.",
				"Synapsen machen das Nervensystem zu einem <strong>Netz</strong>: Eine Nervenzelle kann mit Tausenden anderen verbunden sein, Signale werden verstärkt, gehemmt oder verrechnet. Weil das Signal nur vom Endknöpfchen zum Rezeptor geht, läuft es in <strong>einer Richtung</strong>. Gifte und Medikamente setzen genau hier an: <strong>Curare</strong> besetzt die Rezeptoren am Muskel (Lähmung), <strong>Botulinumgift</strong> verhindert die Ausschüttung (Lähmung), das Insektengift <strong>E 605</strong> verhindert den Abbau (Dauerkrampf).",
			],
			example: "Das Signal vom großen Zeh zum Rückenmark läuft etwa 1 m weit mit 50 m/s. Es braucht t = s : v = 1 m : 50 m/s = 0,02 s = 20 ms. Jede Synapse auf dem Weg kostet zusätzlich knapp 1 ms, weil der Botenstoff erst durch den Spalt wandern muss.",
			rule: "Nervenzelle: Dendriten nehmen auf, Zellkörper verarbeitet, Nervenfaser leitet elektrisch weiter, Endknöpfchen geben ab. An der Synapse wird das Signal chemisch durch Botenstoffe übertragen: Ausschüttung, Bindung an Rezeptoren, Abbau. Synapsen verbinden Nervenzellen zu Netzen und sind Angriffsort vieler Gifte und Medikamente.",
			formulas: [
				{ name: "Leitungszeit", html: "t = s : v", quantities: "s: Länge der Nervenfaser · v: Leitungsgeschwindigkeit" },
				{ name: "Synapse", html: "Signal kommt an → Botenstoff ausgeschüttet → bindet an Rezeptor → neues Signal → Botenstoff abgebaut", quantities: "" },
			],
			quiz: { q: "Warum führt das Insektengift E 605 zu einem Dauerkrampf?", right: "Der Botenstoff wird nicht abgebaut und erregt den Muskel ständig.", wrong: ["Es verhindert die Ausschüttung des Botenstoffs.", "Es zerstört die Nervenfaser."], why: "Ohne Abbau bleibt der Botenstoff an den Rezeptoren." },
			lab: synapseLab,
			exercises: [
				choicePool("aufbau", "Dendriten · Zellkörper · Nervenfaser · Endknöpfchen · Synapse", [
					{ q: "Welcher Teil der Nervenzelle nimmt Signale von anderen Zellen auf?", right: "die Dendriten", wrong: ["die Endknöpfchen", "die Nervenfaser"], why: "Dendriten sind die Antennen der Zelle." },
					{ q: "Welcher Teil leitet das Signal über lange Strecken weiter?", right: "die Nervenfaser (Neurit)", wrong: ["der Zellkern", "die Dendriten"], why: "Sie kann über einen Meter lang sein." },
					{ q: "Was ist ein Nerv?", right: "ein Bündel aus vielen Nervenfasern", wrong: ["eine einzelne Nervenzelle", "ein Teil des Gehirns"], why: "Wie ein Kabel aus vielen Drähten." },
				], [
					{ q: "Warum kann ein Signal an der Synapse nur in einer Richtung laufen?", right: "Nur das Endknöpfchen schüttet Botenstoff aus, nur die nächste Zelle hat Rezeptoren.", wrong: ["Weil der Spalt eine Einbahnstraße aus Blut ist", "Weil Signale nur nach unten fallen"], why: "Sender und Empfänger sind verschieden gebaut." },
					{ q: "Warum leiten Nervenfasern zum Teil viel schneller als andere?", right: "Umhüllte Fasern leiten schneller als nicht umhüllte.", wrong: ["Weil sie Botenstoff durch die ganze Faser pumpen", "Weil sie kürzer sind"], why: "Die Hülle wirkt wie eine Isolierung." },
					{ q: "Was bedeutet „Vernetzung“ der Nervenzellen?", right: "Jede Zelle ist über Synapsen mit vielen anderen verbunden.", wrong: ["Alle Zellen sind zu einer einzigen verschmolzen.", "Nervenzellen bilden ein Netz aus Blutgefäßen."], why: "So können Signale verrechnet werden." },
				]),
				choicePool("synapse", "Ausschüttung → Bindung an Rezeptor → Abbau", [
					{ q: "Wie wird ein Signal an der Synapse übertragen?", right: "chemisch durch einen Botenstoff", wrong: ["durch einen Funken", "durch Licht"], why: "Der Botenstoff überbrückt den Spalt." },
					{ q: "Was passiert, wenn der Botenstoff an die Rezeptoren bindet?", right: "In der nächsten Zelle entsteht ein neues Signal.", wrong: ["Der Botenstoff wird zum Zellkern gebracht.", "Die Synapse schließt sich für immer."], why: "Schlüssel im Schloss löst das Signal aus." },
					{ q: "Warum wird der Botenstoff nach der Übertragung abgebaut?", right: "Damit die Synapse für das nächste Signal frei ist.", wrong: ["Damit der Muskel wächst", "Damit der Spalt größer wird"], why: "Sonst bliebe die Zelle dauernd erregt." },
				], [
					{ q: "Curare besetzt die Rezeptoren am Muskel. Was passiert?", right: "Der Muskel ist gelähmt, obwohl Botenstoff ausgeschüttet wird.", wrong: ["Der Muskel verkrampft dauerhaft.", "Die Nervenfaser leitet schneller."], why: "Der Botenstoff findet keinen freien Rezeptor." },
					{ q: "Botulinumgift wird in der Medizin gegen Muskelkrämpfe eingesetzt. Warum hilft es?", right: "Es hemmt die Ausschüttung des Botenstoffs, der Muskel entspannt sich.", wrong: ["Es baut den Muskel ab.", "Es verstärkt die Signale."], why: "In winziger Menge lähmt es nur den behandelten Muskel." },
					{ q: "Viele Rauschmittel wirken an Synapsen im Gehirn. Was ist eine mögliche Folge?", right: "Die Signalübertragung wird verändert; das Gehirn kann sich anpassen und abhängig werden.", wrong: ["Sie wirken nur auf die Haut.", "Sie verändern nur die Knochen."], why: "Synapsen passen sich an Dauerreize an." },
				]),
				{
					id: "leitungszeit",
					make: (rng, level) => {
						if (level === 1) {
							const s = rng.pick([0.5, 1, 1.5]);
							const v = rng.pick([50, 100]);
							const t = conductionTime(s, v);
							return numberTask(level, {
								prompt: `Ein Signal läuft über eine ${fmt(s, 1)} m lange Nervenfaser mit ${v} m/s. Wie viele Millisekunden braucht es?`,
								given: [`s = ${fmt(s, 1)} m`, `v = ${v} m/s`],
								hint: "t = s : v; 1 s = 1000 ms",
								answer: t,
								unit: "ms",
								digits: 0,
								steps: ["t = s : v", `${fmt(s, 1)} m : ${v} m/s = ${fmt(t / 1000, 3)} s`, `<strong>${fmt(t, 0)} ms</strong>`],
								slips: [{ value: t / 1000, hint: "Rechne Sekunden in Millisekunden um (· 1000)." }],
							});
						}
						const s = rng.pick([1, 1.2]);
						const fast = 100;
						const slow = rng.pick([1, 2]);
						const diff = conductionTime(s, slow) - conductionTime(s, fast);
						return numberTask(level, {
							prompt: `Ein Tastsignal läuft über eine umhüllte Faser mit ${fast} m/s, ein Schmerzsignal über eine dünne Faser ohne Hülle mit ${slow} m/s. Beide laufen ${fmt(s, 1)} m weit. Um wie viele Millisekunden kommt der Schmerz später an?`,
							given: [`s = ${fmt(s, 1)} m`],
							hint: "",
							answer: diff,
							unit: "ms",
							digits: 0,
							steps: ["Beide Zeiten mit t = s : v berechnen.", `${fmt(conductionTime(s, slow), 0)} ms − ${fmt(conductionTime(s, fast), 0)} ms`, `<strong>${fmt(diff, 0)} ms</strong>; darum spürt man bei einem Stoß erst den Druck, dann den Schmerz.`],
							slips: [{ value: conductionTime(s, slow), hint: "Ziehe noch die Zeit des schnellen Signals ab." }],
						});
					},
				},
			],
			done: "Du beschreibst Nervenzellen und erklärst, wie Synapsen Signale übertragen und warum Gifte dort wirken.",
		},
		{
			id: "gehirn-erkrankungen",
			title: "Erkrankungen des Gehirns: Parkinson und Demenz",
			subtitle: "Stelle Ursachen, Symptome, Therapie und Vorbeugung einer Erkrankung des Gehirns dar.",
			section: "3.1",
			why: "Fast jede Familie kennt jemanden mit Parkinson oder Demenz. Wer Ursachen und Grenzen der Therapie kennt, kann Betroffene besser verstehen und weiß, was man selbst vorbeugend tun kann.",
			text: [
				"<strong>Parkinson</strong>: Ursache ist das Absterben von Nervenzellen in der <strong>schwarzen Substanz</strong> des Mittelhirns. Sie bilden den Botenstoff <strong>Dopamin</strong>, der Bewegungen mitsteuert. Warum sie absterben, ist meist unbekannt. <strong>Symptome</strong> treten erst auf, wenn ein großer Teil der Zellen verloren ist: Zittern in Ruhe, steife Muskeln, verlangsamte, kleine Bewegungen, unsicherer Gang. <strong>Therapie</strong>: Das Medikament <strong>L‑Dopa</strong> ist eine Vorstufe von Dopamin, aus der die verbliebenen Zellen Dopamin bilden; dazu kommen Bewegungstherapie und Krankengymnastik. Heilbar ist Parkinson bisher nicht. Eine sichere Vorbeugung ist nicht bekannt; regelmäßige Bewegung gilt als günstig.",
				"<strong>Demenz</strong>, am häufigsten die <strong>Alzheimer-Krankheit</strong>: Nervenzellen und Synapsen im Großhirn gehen nach und nach zugrunde, zuerst in Bereichen für das Gedächtnis. <strong>Symptome</strong>: zuerst Vergesslichkeit für Neues, später Orientierungsprobleme, Sprachstörungen und Veränderungen der Persönlichkeit. <strong>Therapie</strong>: Medikamente können den Verlauf nur etwas verzögern; Gedächtnistraining, Bewegung und eine verlässliche Umgebung helfen im Alltag. <strong>Vorbeugung</strong>: Bewegung, geistige Aktivität, Kontakte zu anderen Menschen, gesunder Blutdruck, Nichtrauchen und wenig Alkohol senken das Risiko.",
				"Informationen zu Krankheiten findest du in vielen Medien. Seriöse Quellen sind etwa Fachgesellschaften, Krankenkassen, Patientenorganisationen und Gesundheitsportale von Behörden. Prüfe, wer hinter einer Seite steht und ob sie etwas verkaufen will (LB 1).",
			],
			example: "Im Modell bilden die verbliebenen Zellen ohne Medikament so viel Dopamin, wie Zellen übrig sind. Bei 75 % Zellverlust sind es 25 %, unter der Grenze von 30 %: Symptome treten auf. Mit L‑Dopa bilden die Zellen 2,5‑mal so viel: 25 % · 2,5 = 62,5 %, die Symptome werden schwächer. Sterben weiter Zellen ab (95 % Verlust: 5 % · 2,5 = 12,5 %), reicht auch L‑Dopa nicht mehr.",
			rule: "Erkrankungen des Gehirns beschreibt man nach Ursache, Symptomen, Therapie und Vorbeugung. Parkinson: Dopamin-Zellen im Mittelhirn sterben ab; Zittern, Steifheit, langsame Bewegungen; L‑Dopa lindert, heilt aber nicht. Demenz (Alzheimer): Nervenzellen im Großhirn gehen zugrunde; Gedächtnisverlust; Bewegung, geistige und soziale Aktivität senken das Risiko.",
			formulas: [
				{ name: "Steckbrief einer Erkrankung", html: "Ursache · Symptome · Therapie · Vorbeugung", quantities: "" },
				{ name: "Parkinson-Modell", html: "Dopamin = verbliebene Zellen · Faktor (ohne Medikament 1, mit L‑Dopa 2,5)", quantities: "Symptome unter 30 %" },
			],
			quiz: { q: "Warum hilft L‑Dopa bei Parkinson, heilt die Krankheit aber nicht?", right: "Die verbliebenen Zellen bilden daraus mehr Dopamin, doch das Absterben der Zellen geht weiter.", wrong: ["L‑Dopa lässt neue Nervenzellen wachsen.", "L‑Dopa wirkt nur gegen Kopfschmerzen."], why: "Es ersetzt den Botenstoff, nicht die Zellen." },
			lab: diseaseLab,
			exercises: [
				choicePool("steckbrief", "Ursache · Symptome · Therapie · Vorbeugung", [
					{ q: "Was ist die Ursache von Parkinson?", right: "Nervenzellen, die Dopamin bilden, sterben ab.", wrong: ["Ein Virus befällt die Muskeln.", "Zu viel Dopamin im Blut"], why: "Es fehlt der Botenstoff Dopamin." },
					{ q: "Was ist ein typisches frühes Symptom einer Alzheimer-Demenz?", right: "Man vergisst neue Informationen schnell.", wrong: ["Zittern der Hände in Ruhe", "plötzliches Fieber"], why: "Zuerst sind Gedächtnisbereiche betroffen." },
					{ q: "Was gehört zur Vorbeugung gegen Demenz?", right: "Bewegung, geistige Aktivität und Kontakte zu anderen Menschen", wrong: ["möglichst wenig schlafen", "nur noch fernsehen"], why: "Ein aktives Gehirn und ein gesunder Kreislauf senken das Risiko." },
				], [
					{ q: "Warum merkt man Parkinson oft erst spät?", right: "Symptome treten erst auf, wenn schon ein großer Teil der Dopamin-Zellen verloren ist.", wrong: ["Weil die Krankheit nur nachts auftritt", "Weil Parkinson keine Symptome hat"], why: "Das Gehirn kann einen Teil des Verlusts ausgleichen." },
					{ q: "Eine Website verspricht: „Diese Kapseln heilen Demenz in 4 Wochen.“ Wie bewertest du das?", right: "unseriös: Demenz ist bisher nicht heilbar, und die Seite will etwas verkaufen", wrong: ["glaubwürdig, weil es eine Website ist", "glaubwürdig, weil 4 Wochen kurz sind"], why: "Heilversprechen ohne Belege sind ein Warnzeichen." },
					{ q: "Warum gehört Krankengymnastik zur Parkinson-Therapie?", right: "Übungen halten Beweglichkeit und Gleichgewicht so lange wie möglich.", wrong: ["Sie lässt die Dopamin-Zellen nachwachsen.", "Sie ersetzt alle Medikamente."], why: "Therapie hilft im Alltag, auch wenn sie nicht heilt." },
				]),
				choicePool("parkinson-demenz", "Parkinson: Mittelhirn, Dopamin, Bewegung · Demenz: Großhirn, Gedächtnis", [
					{ q: "In welchem Bereich des Gehirns sterben bei Parkinson Zellen ab?", right: "im Mittelhirn (schwarze Substanz)", wrong: ["im Nachhirn", "im Rückenmark"], why: "Dort liegen die Dopamin-Zellen." },
					{ q: "Welche Fähigkeit ist bei Parkinson vor allem gestört?", right: "die Bewegung", wrong: ["das Sehen", "die Verdauung"], why: "Dopamin steuert Bewegungen mit." },
					{ q: "Welche Fähigkeit ist bei Demenz zuerst gestört?", right: "das Gedächtnis", wrong: ["das Gleichgewicht", "der Herzschlag"], why: "Gedächtnisbereiche des Großhirns sind früh betroffen." },
				], [
					{ q: "Ein älterer Mann zittert in Ruhe, hat steife Muskeln und geht mit kleinen Schritten, erinnert sich aber gut. Was passt eher?", right: "Parkinson", wrong: ["Alzheimer-Demenz", "eine Erkältung"], why: "Bewegungsstörungen ohne Gedächtnisverlust sprechen für Parkinson." },
					{ q: "Warum ist bei Demenz eine verlässliche, gleichbleibende Umgebung hilfreich?", right: "Vertraute Abläufe geben Orientierung, wenn das Gedächtnis nachlässt.", wrong: ["Weil Veränderungen das Gedächtnis heilen", "Weil Betroffene nichts mehr wahrnehmen"], why: "Gewohntes muss nicht neu gelernt werden." },
					{ q: "Welche Aussage zu beiden Krankheiten stimmt?", right: "Nervenzellen gehen verloren; Therapie kann lindern, aber bisher nicht heilen.", wrong: ["Beide sind ansteckend.", "Beide trifft man nur bei Kindern."], why: "Beides sind fortschreitende Erkrankungen." },
				]),
				{
					id: "parkinson-modell",
					make: (rng, level) => {
						if (level === 1) {
							const loss = rng.pick([50, 60, 70, 80]);
							const d = dopamine(loss, false);
							return numberTask(level, {
								prompt: `Im Parkinson-Modell sind ${loss} % der Dopamin-Zellen abgestorben. Wie viel Prozent Dopamin bilden die übrigen Zellen ohne Medikament?`,
								given: [`Zellverlust: ${loss} %`],
								hint: "Dopamin = 100 % − Zellverlust",
								answer: d,
								unit: "%",
								digits: 0,
								steps: ["Ohne Medikament bilden die verbliebenen Zellen ihren Anteil.", `100 % − ${loss} %`, `<strong>${d} %</strong>; ${d < SYMPTOM_LIMIT ? "unter" : "nicht unter"} der Grenze von 30 %`],
								slips: [{ value: loss, hint: "Gesucht sind die verbliebenen Zellen, nicht die abgestorbenen." }],
							});
						}
						const loss = rng.pick([76, 80, 84, 86]);
						const d = dopamine(loss, true);
						return numberTask(level, {
							prompt: `Bei einer Patientin sind ${loss} % der Dopamin-Zellen abgestorben. Mit L‑Dopa bilden die verbliebenen Zellen 2,5‑mal so viel Dopamin. Wie viel Prozent Dopamin erreicht sie im Modell?`,
							given: [`Zellverlust: ${loss} %`, "Faktor mit L‑Dopa: 2,5"],
							hint: "",
							answer: d,
							unit: "%",
							digits: 0,
							steps: [`verbliebene Zellen: 100 % − ${loss} % = ${100 - loss} %`, `${100 - loss} % · 2,5`, `<strong>${fmt(d, 0)} %</strong>; ${d < SYMPTOM_LIMIT ? "trotz Medikament unter 30 %" : "über 30 %: die Symptome werden schwächer"}`],
							slips: [{ value: 100 - loss, hint: "Multipliziere noch mit dem Faktor 2,5." }],
						});
					},
				},
			],
			done: "Du stellst Ursachen, Symptome, Therapie und Vorbeugung von Parkinson und Demenz dar.",
		},
	],
);
