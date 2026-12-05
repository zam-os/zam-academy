import type { ChoiceParam, LabReadout, LabValues } from "../model/types";
import { select } from "./learning-controls";

/**
 * Decision workshops: a learner picks a situation (or a statement) and then
 * one of three answers. Each situation has its own answer control, shown
 * only while that situation is selected, so an answer never carries over to
 * the next situation. Used by the labs on digital everyday life (LB 2), media
 * statements (LB 1) and human genetics law (3.4).
 */
export interface Scenario {
	/** Short name for the situation list. */
	name: string;
	/** The situation or statement in full. */
	text: string;
	/** Three answers; `correct` is the index of the right one. */
	options: [string, string, string];
	correct: number;
	/** The area the situation belongs to, e.g. "Datenschutz". */
	area: string;
	/** Why the right answer is right. */
	why: string;
}

export function scenarioParams(list: Scenario[], label = "Situation", answerLabel = "Deine Entscheidung"): ChoiceParam[] {
	return [
		select("s", label, [label + " wählen", ...list.map((sc) => sc.name)]),
		...list.map((sc, i) => ({
			...select("r" + (i + 1), answerLabel, ["noch offen", ...sc.options]),
			showIf: (v: LabValues) => v.s === i + 1,
		})),
	];
}

/** The answer chosen for the selected situation: −1 while open. */
export function chosen(v: LabValues): number {
	return v.s ? (v["r" + v.s] ?? 0) - 1 : -1;
}

export function scenarioReadouts(list: Scenario[]): LabReadout[] {
	return [
		{ key: "verdict", label: "Rückmeldung", emphasis: true, compute: (v) => {
			if (!v.s) return "Wähle eine Situation.";
			const sc = list[v.s - 1];
			const c = chosen(v);
			if (c < 0) return "Wähle eine Antwort.";
			return c === sc.correct ? "Richtig. " + sc.why : "Noch nicht. Bedenke: " + sc.why.split(". ")[0].replace(/\.$/, "") + ".";
		} },
		{ key: "area", label: "Bereich", compute: (v) => (v.s ? list[v.s - 1].area : "–") },
	];
}

export function scenarioSolved(list: Scenario[], v: LabValues, index: number): boolean {
	return v.s === index && chosen(v) === list[index - 1].correct;
}

// ─── LB 2 · Chancen und Risiken der digitalen Technik ───────────────────────

export const DIGITAL_SCENARIOS: Scenario[] = [
	{
		name: "Taschenlampen-App",
		text: "Eine kostenlose Taschenlampen-App will Zugriff auf deine Kontakte und deinen Standort.",
		options: ["Zugriff erlauben, sonst funktioniert sie vielleicht nicht", "Zugriff verweigern oder eine App ohne diese Berechtigungen wählen", "erlauben und die Datenschutzerklärung später lesen"],
		correct: 1,
		area: "Datenschutz",
		why: "Eine Taschenlampe braucht weder Kontakte noch Standort. Apps sollen nur die Daten bekommen, die sie für ihre Aufgabe brauchen.",
	},
	{
		name: "Offenes WLAN im Café",
		text: "Du willst im Café über das offene WLAN ohne Passwort dein Bankkonto prüfen.",
		options: ["den Bildschirm mit der Hand abdecken, dann ist es sicher", "es schnell erledigen, das Café hat ja ein WLAN", "die mobile Datenverbindung nutzen oder bis zu Hause im verschlüsselten Netz warten"],
		correct: 2,
		area: "Datenübertragung",
		why: "Daten in einem offenen WLAN können andere in Funkreichweite mitlesen. Für Bankgeschäfte gehört die Verbindung verschlüsselt.",
	},
	{
		name: "Handy am Abend",
		text: "Es ist 23 Uhr, morgen schreibst du eine Probe. Das Handy liegt neben dem Bett und vibriert ständig.",
		options: ["Handy stumm schalten und außerhalb des Bettes ablegen", "noch schnell alle Nachrichten beantworten", "die Helligkeit hochdrehen, um wach zu bleiben"],
		correct: 0,
		area: "Gesundheit",
		why: "Licht und Nachrichten halten wach, und Schlaf ist wichtig für Gedächtnis und Konzentration. Das Handy gehört nachts nicht ins Bett.",
	},
	{
		name: "Foto in der Klassengruppe",
		text: "Ein Freund schickt ein peinliches Foto einer Mitschülerin in die Klassengruppe.",
		options: ["weiterleiten, es ist ja schon verschickt", "einen lachenden Smiley dazu schreiben", "nicht weiterleiten, den Freund ansprechen und um Löschen bitten"],
		correct: 2,
		area: "Sozialverhalten",
		why: "Jeder Mensch hat ein Recht am eigenen Bild, und Bloßstellen ist Cybermobbing. Wer nicht mitmacht und Hilfe holt, handelt richtig.",
	},
	{
		name: "Neues Handy-Modell",
		text: "Dein Handy funktioniert noch gut, aber ein neues Modell ist erschienen.",
		options: ["das alte weiter nutzen oder reparieren und später ins Recycling geben", "sofort das neue kaufen und das alte in den Hausmüll werfen", "das neue kaufen und das alte in der Schublade vergessen"],
		correct: 0,
		area: "Energie und Rohstoffe",
		why: "Die Herstellung eines Handys braucht viel Energie und seltene Rohstoffe. Lange Nutzung und Recycling schonen beides.",
	},
];

// ─── LB 1 · Darstellungen in Medien prüfen ──────────────────────────────────

export const STATEMENT_KINDS: [string, string, string] = ["fachlich richtig", "fachlich falsch", "Werturteil: Meinung, keine Sachaussage"];

export const MEDIA_STATEMENTS: Scenario[] = [
	{
		name: "„Nur 10 % des Gehirns …“",
		text: "Ein Video behauptet: „Wir nutzen nur 10 % unseres Gehirns.“",
		options: STATEMENT_KINDS,
		correct: 1,
		area: "Biologie: Gehirn",
		why: "Messungen der Hirnaktivität zeigen, dass alle Bereiche arbeiten, nur nicht alle gleichzeitig. Der Satz ist ein verbreiteter Mythos.",
	},
	{
		name: "„Doppelt so schnell …“",
		text: "Eine Verkehrsbroschüre schreibt: „Bei doppelter Geschwindigkeit wird der Bremsweg viermal so lang.“",
		options: STATEMENT_KINDS,
		correct: 0,
		area: "Physik: Bremsweg",
		why: "Der Bremsweg wächst mit dem Quadrat der Geschwindigkeit: s = v² : (2 · a). 2 · 2 = 4.",
	},
	{
		name: "„Klonen von Menschen …“",
		text: "Ein Kommentar sagt: „Das Klonen von Menschen muss verboten bleiben.“",
		options: STATEMENT_KINDS,
		correct: 2,
		area: "Biologie: Gentechnik",
		why: "„muss verboten bleiben“ ist eine Bewertung, die auf Werten beruht. Messungen allein entscheiden das nicht.",
	},
	{
		name: "„Vom Affen abstammen …“",
		text: "Ein Post behauptet: „Der Mensch stammt vom Schimpansen ab.“",
		options: STATEMENT_KINDS,
		correct: 1,
		area: "Biologie: Evolution",
		why: "Mensch und Schimpanse haben gemeinsame Vorfahren; keiner stammt vom anderen ab. Der Satz ist falsch.",
	},
	{
		name: "„Recycling löst alles …“",
		text: "Eine Werbung behauptet: „Kunststoffe lassen sich beliebig oft ohne Verlust recyceln.“",
		options: STATEMENT_KINDS,
		correct: 1,
		area: "Chemie: Kunststoffe",
		why: "Beim Einschmelzen werden die Ketten kürzer und Stoffe mischen sich. Werkstoffliches Recycling gelingt nur begrenzt oft.",
	},
	{
		name: "„Wasser ist ein Dipol …“",
		text: "Ein Schulbuch schreibt: „Wassermoleküle sind Dipole.“",
		options: STATEMENT_KINDS,
		correct: 0,
		area: "Chemie: Wasser",
		why: "Sauerstoff zieht die Bindungselektronen stärker an als Wasserstoff, und das Molekül ist gewinkelt. Das ist belegt.",
	},
];

// ─── 3.4 · Angewandte Humangenetik ──────────────────────────────────────────

export const LAW_KINDS: [string, string, string] = ["in Deutschland erlaubt", "in Deutschland verboten", "nur in Ausnahmefällen mit Genehmigung erlaubt"];

export const LAW_STATEMENTS: Scenario[] = [
	{
		name: "Künstliche Befruchtung",
		text: "Eine Eizelle einer Frau wird im Labor mit dem Samen ihres Partners befruchtet und ihr eingesetzt (In-vitro-Fertilisation).",
		options: LAW_KINDS,
		correct: 0,
		area: "Reproduktionsmedizin",
		why: "Die künstliche Befruchtung ist erlaubt, wenn der Embryo der Frau eingesetzt wird, von der die Eizelle stammt.",
	},
	{
		name: "Eizellspende",
		text: "Eine Frau bekommt die Eizelle einer anderen Frau eingesetzt.",
		options: LAW_KINDS,
		correct: 1,
		area: "Reproduktionsmedizin",
		why: "Das Embryonenschutzgesetz verbietet, einer Frau eine fremde Eizelle zu übertragen. In manchen anderen Ländern ist es erlaubt.",
	},
	{
		name: "Präimplantationsdiagnostik (PID)",
		text: "Embryonen aus dem Labor werden vor dem Einsetzen auf eine schwere Erbkrankheit untersucht.",
		options: LAW_KINDS,
		correct: 2,
		area: "Reproduktionsmedizin",
		why: "Die PID ist grundsätzlich verboten. Bei hohem Risiko für eine schwerwiegende Erbkrankheit kann eine Ethikkommission sie im Einzelfall erlauben.",
	},
	{
		name: "Menschen klonen",
		text: "Ein Labor will einen Embryo mit derselben Erbinformation wie ein lebender Mensch erzeugen.",
		options: LAW_KINDS,
		correct: 1,
		area: "Klonen",
		why: "Das Klonen von Menschen ist nach dem Embryonenschutzgesetz verboten und strafbar.",
	},
	{
		name: "Leihmutterschaft",
		text: "Eine Frau soll für ein anderes Paar ein Kind austragen und es nach der Geburt abgeben.",
		options: LAW_KINDS,
		correct: 1,
		area: "Reproduktionsmedizin",
		why: "Ärztinnen und Ärzte dürfen in Deutschland keine Befruchtung für eine Leihmutter durchführen; auch die Vermittlung ist verboten.",
	},
	{
		name: "Erbgut in der Keimbahn ändern",
		text: "Die Erbinformation einer Eizelle soll gezielt verändert werden, damit das Kind eine Eigenschaft bekommt.",
		options: LAW_KINDS,
		correct: 1,
		area: "Gentechnik am Menschen",
		why: "Eingriffe in die Keimbahn verbietet das Embryonenschutzgesetz: Die Änderung würde an alle Nachkommen weitergegeben.",
	},
];
