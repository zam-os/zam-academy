import {
	renderArchitectureSketch,
	renderBarChart,
	renderSuisseMap,
} from "./suisse-loire-map";
import { esc } from "./practice";
import type { Lesson } from "./types";

/**
 * Every lesson opens its workshop with one explorer. A pressed step button
 * reveals its panel; figures mark the matching part with `data-mark` (styled
 * through `:has()` in styles.css), so the picture and the text stay in step.
 */
interface Step {
	label: string;
	icon: string;
	example: string;
	detail: string;
}
/** A word tile: text and its role (v = verb, p = pronoun or subject, x = the point of the lesson). */
type Tile = readonly [string, "" | "v" | "p" | "x"];
interface TileStep {
	label: string;
	icon: string;
	tiles: readonly Tile[];
	detail: string;
}

function buttons(
	label: string,
	steps: readonly { label: string; icon: string }[],
): string {
	return `<div class="step-options" role="group" aria-label="${esc(label)}">${steps
		.map(
			(step, i) =>
				`<button type="button" data-step="${i}" aria-pressed="${i === 0}"><span aria-hidden="true">${esc(step.icon)}</span><strong>${esc(step.label)}</strong></button>`,
		)
		.join("")}</div>`;
}
function panels(contents: readonly string[]): string {
	return `<div class="step-results" aria-live="polite">${contents
		.map(
			(content, i) =>
				`<div data-step-panel="${i}"${i ? " hidden" : ""}>${content}</div>`,
		)
		.join("")}</div>`;
}
const textPanel = (step: Step) =>
	`<p lang="fr">${esc(step.example)}</p><p class="small">${esc(step.detail)}</p>`;

function stepExplorer(
	label: string,
	steps: readonly Step[],
	classes = "",
	figure = "",
): string {
	return `<figure class="step-explorer ${classes}" data-explorer><figcaption>${esc(label)}</figcaption>${figure}${buttons(label, steps)}${panels(steps.map(textPanel))}</figure>`;
}
function tileExplorer(label: string, steps: readonly TileStep[]): string {
	return `<figure class="step-explorer tile-explorer" data-explorer><figcaption>${esc(label)}</figcaption>${buttons(label, steps)}${panels(
		steps.map(
			(step) =>
				`<p class="tiles" lang="fr">${step.tiles
					.map(
						([text, role]) =>
							`<span class="tile"${role ? ` data-role="${role}"` : ""}>${esc(text)}</span>`,
					)
					.join("")}</p><p class="small">${esc(step.detail)}</p>`,
		),
	)}<p class="tile-legend small" aria-hidden="true"><span class="tile" data-role="p">Subjekt / Pronomen</span><span class="tile" data-role="v">Verb</span><span class="tile" data-role="x">Darauf kommt es an</span></p></figure>`;
}

/** Three distinct points in time on one arrow: earlier → later, never two at the same point. */
function timeline(
	label: string,
	steps: readonly Step[],
	axis: readonly [string, string],
): string {
	const xs = [110, 300, 490];
	const svg = `<svg class="timeline-figure" viewBox="0 0 600 130" role="img" aria-label="${esc(`${label}: ${steps.map((s) => s.label).join(", dann ")}`)}">
	<line x1="30" y1="62" x2="560" y2="62" class="axis"/><path d="M560 52 L582 62 L560 72 Z" class="axis-head"/>
	<text x="30" y="118" class="axis-label">${esc(axis[0])}</text><text x="582" y="118" text-anchor="end" class="axis-label">${esc(axis[1])}</text>
	${steps
		.map(
			(step, i) =>
				`<g data-mark="${i}"><circle cx="${xs[i]}" cy="62" r="13"/><text x="${xs[i]}" y="35" text-anchor="middle">${esc(step.label)}</text></g>`,
		)
		.join("")}</svg>`;
	return stepExplorer(label, steps, "timeline-explorer", svg);
}

function threeBoxSvg(
	ariaLabel: string,
	boxes: readonly [string, string, string, string, string, string],
	withArrows = false,
): string {
	return `<svg class="diagram-figure" viewBox="0 0 600 135" role="img" aria-label="${esc(ariaLabel)}">
	<g data-mark="0" class="diag-box"><rect x="14" y="20" width="174" height="86" rx="12"/><text x="101" y="54" text-anchor="middle" font-weight="700">${esc(boxes[0])}</text><text x="101" y="78" text-anchor="middle">${esc(boxes[1])}</text></g>
	${withArrows ? '<path d="M192 63 H216" class="diag-arrow"/>' : ""}
	<g data-mark="1" class="diag-box"><rect x="213" y="20" width="174" height="86" rx="12"/><text x="300" y="54" text-anchor="middle" font-weight="700">${esc(boxes[2])}</text><text x="300" y="78" text-anchor="middle">${esc(boxes[3])}</text></g>
	${withArrows ? '<path d="M391 63 H415" class="diag-arrow"/>' : ""}
	<g data-mark="2" class="diag-box"><rect x="412" y="20" width="174" height="86" rx="12"/><text x="499" y="54" text-anchor="middle" font-weight="700">${esc(boxes[4])}</text><text x="499" y="78" text-anchor="middle">${esc(boxes[5])}</text></g>
</svg>`;
}

// ── Stage 1: Projets, avenir et métiers ───────────────────────────────────
const futurTimeline: Step[] = [
	{
		label: "présent",
		icon: "▶",
		example: "Aujourd’hui, je prépare mon dossier.",
		detail: "Gegenwart: was gerade passiert.",
	},
	{
		label: "futur proche",
		icon: "→",
		example: "Ce soir, je vais envoyer un e-mail.",
		detail: "Nahe Zukunft / fester unmittelbarer Plan (aller + Infinitiv).",
	},
	{
		label: "futur simple",
		icon: "↦",
		example: "L’année prochaine, je ferai un stage et je prendrai des notes.",
		detail: "Fernere Zukunft, Vorhersage und logische Folge: Infinitiv (-re ohne -e) + -ai/-as/-a/-ons/-ez/-ont.",
	},
];

const futurIrregTiles: TileStep[] = [
	{
		label: "être / avoir",
		icon: "★",
		tiles: [
			["je", "p"],
			["ser", "x"],
			["ai", "v"],
			["·", ""],
			["elle", "p"],
			["aur", "x"],
			["a", "v"],
		],
		detail: "être → ser-, avoir → aur- + Zukunfts-Endungen.",
	},
	{
		label: "aller / faire",
		icon: "⇄",
		tiles: [
			["nous", "p"],
			["ir", "x"],
			["ons", "v"],
			["·", ""],
			["vous", "p"],
			["fer", "x"],
			["ez", "v"],
		],
		detail: "aller → ir-, faire → fer-.",
	},
	{
		label: "pouvoir / voir",
		icon: "rr",
		tiles: [
			["ils", "p"],
			["pourr", "x"],
			["ont", "v"],
			["·", ""],
			["on", "p"],
			["verr", "x"],
			["a", "v"],
		],
		detail: "Doppel-r im Stamm: pouvoir → pourr-, voir → verr-, envoyer → enverr-.",
	},
];

const verbesF9Svg = threeBoxSvg(
	"Besonderheiten der Verben s’en aller, fuir, recevoir und suivre.",
	[
		"s’en aller",
		"je m’en vais · allé",
		"fuir · suivre",
		"fuyons · suivons",
		"recevoir",
		"reçois · reçu",
	],
);
const verbesF9Steps: Step[] = [
	{
		label: "s’en aller",
		icon: "🚶",
		example: "Je m’en vais · Elle s’en est allée · Nous nous en irons.",
		detail: "Das en bleibt immer vor dem Verb bzw. Hilfsverb.",
	},
	{
		label: "fuir & suivre",
		icon: "↔",
		example: "Nous fuyons, j’ai fui · Je suis, nous suivons, j’ai suivi.",
		detail: "fuir wechselt i→y vor hörbarer Endung; suivre zeigt im Plural sein -v-.",
	},
	{
		label: "recevoir",
		icon: "✉",
		example: "Je reçois · nous recevons · j’ai reçu · je recevrai.",
		detail: "Vor o und u braucht das c eine Cédille (ç).",
	},
];

const metiersSvg = threeBoxSvg(
	"Drei Bausteine für Beruf und Praktikum: Berufsziel ohne Artikel, eigene Stärken, konkrete Tätigkeit im Betrieb.",
	[
		"1. Ziel",
		"devenir architecte",
		"2. Stärken",
		"fiable · créatif",
		"3. Praktikum",
		"stage en entreprise",
	],
	true,
);
const metiersSteps: Step[] = [
	{
		label: "Berufsziel",
		icon: "★",
		example: "Plus tard, je veux devenir architecte.",
		detail: "Nach être und devenir steht vor Berufen ohne Adjektiv kein Artikel.",
	},
	{
		label: "Stärken",
		icon: "💬",
		example: "Je suis fiable, patient(e) et organisé(e).",
		detail: "Eigenschaften nennen und direkt mit Aufgaben verbinden.",
	},
	{
		label: "Praktikum",
		icon: "🏢",
		example: "Je ferai un stage d’observation en entreprise.",
		detail: "Ablauf, Betrieb und Interesse am Team erklären (z. B. auch über DFJW/OFAJ).",
	},
];

const mediationStageSvg = threeBoxSvg(
	"Sprachmittlung bei Praktikum und Beruf: Kerninfo wählen, deutsche Begriffe umschreiben, passendes Register wählen.",
	[
		"1. Auswählen",
		"Wann · Wo · Wie?",
		"2. Umschreiben",
		"stage · conseiller",
		"3. Adressat",
		"tu oder vous?",
	],
	true,
);
const mediationStageSteps: Step[] = [
	{
		label: "Auswählen",
		icon: "✓",
		example: "En classe de troisième (9e année), on fait un stage d’une semaine en mars.",
		detail: "Nur die Informationen weitergeben, die der Partner wirklich braucht.",
	},
	{
		label: "Umschreiben",
		icon: "⇄",
		example: "Un conseiller d’orientation · une lettre de motivation.",
		detail: "Berufsberater, Lebenslauf (CV) und Betriebspraktikum verständlich erklären.",
	},
	{
		label: "Adressat",
		icon: "👤",
		example: "Demande assez tôt s’il reste des places disponibles.",
		detail: "Ton an eine Gleichaltrige (tu) oder an einen Betrieb (vous) anpassen.",
	},
];

const presentationSvg = threeBoxSvg(
	"Aufbau einer Kurzpräsentation mit Stichwortkarte: Einleitung, Hauptteil mit Folie, Schluss und Dank.",
	[
		"1. Einstieg",
		"Je vais présenter…",
		"2. Folie & Plan",
		"Passons au 2e point",
		"3. Schluss",
		"Merci de votre…",
	],
	true,
);
const presentationSteps: Step[] = [
	{
		label: "Einleitung",
		icon: "1",
		example: "Aujourd’hui, je vais vous présenter un métier passionnant.",
		detail: "Thema und kurze Gliederung frei anhand von Stichwörtern nennen.",
	},
	{
		label: "Folie & Plan",
		icon: "2",
		example: "Passons maintenant à la deuxième partie sur cette diapositive.",
		detail: "Klare Übergänge und Verweis auf das knappe Stichwort auf der Folie.",
	},
	{
		label: "Schluss",
		icon: "3",
		example: "Pour conclure… Merci de votre attention ! Des questions ?",
		detail: "Kurzes Fazit ziehen, mit de danken und Fragen einladen.",
	},
];

// ── Stage 2: Si … alors : conditions et conseils ──────────────────────────
const condPresentTiles: TileStep[] = [
	{
		label: "Futur vs. Cond.",
		icon: "!",
		tiles: [
			["je parler", "v"],
			["ai", "p"],
			["(futur)", ""],
			["≠", ""],
			["je parler", "v"],
			["ais", "x"],
			["(cond.)", ""],
		],
		detail: "Bei je entscheidet das Schluss-s: -ai = futur simple, -ais = conditionnel présent.",
	},
	{
		label: "Höfliche Bitte",
		icon: "🙏",
		tiles: [
			["Pourr", "v"],
			["iez", "x"],
			["-vous", "p"],
			["m’indiquer la gare ?", ""],
		],
		detail: "Stamm pourr- + Endung -iez macht jede Bitte sofort höflich.",
	},
	{
		label: "Ratschlag",
		icon: "💡",
		tiles: [
			["À ta place,", "x"],
			["tu", "p"],
			["devr", "v"],
			["ais", "x"],
			["réserver tôt.", ""],
		],
		detail: "Mit devrais / à ta place formulierst du freundliche Empfehlungen.",
	},
];

const condPasseTiles: TileStep[] = [
	{
		label: "mit avoir",
		icon: "a",
		tiles: [
			["Nous", "p"],
			["aurions", "x"],
			["dû", "v"],
			["vérifier l’horaire.", ""],
		],
		detail: "Conditionnel présent von avoir + Partizip: aurions dû, j’aurais aimé.",
	},
	{
		label: "mit être",
		icon: "ê",
		tiles: [
			["Claire", "p"],
			["serait", "x"],
			["montée", "v"],
			["dans le train.", ""],
		],
		detail: "Bei être wird das Partizip an das Subjekt angeglichen (Claire → -e).",
	},
	{
		label: "reflexiv",
		icon: "se",
		tiles: [
			["Ils", "p"],
			["se", ""],
			["seraient", "x"],
			["inscrits", "v"],
			["à temps.", ""],
		],
		detail: "Reflexive Verben nehmen être (ohne Angleichung bei direktem Objekt danach).",
	},
];

const si12Tiles: TileStep[] = [
	{
		label: "Typ I (real)",
		icon: "I",
		tiles: [
			["Si", "x"],
			["tu", "p"],
			["regardes", "v"],
			["ce film,", ""],
			["tu", "p"],
			["comprendras", "v"],
			[".", ""],
		],
		detail: "Reale Bedingung: si + présent → futur simple (oder présent / impératif).",
	},
	{
		label: "Typ II (gedacht)",
		icon: "II",
		tiles: [
			["Si", "x"],
			["j’", "p"],
			["avais", "v"],
			["le temps,", ""],
			["j’", "p"],
			["irais", "v"],
			["à Berne.", ""],
		],
		detail: "Vorstellung heute: si + imparfait → conditionnel présent (wie engl. If I had…, I would go…).",
	},
	{
		label: "Sperrregel!",
		icon: "⛔",
		tiles: [
			["Nach « si »", "x"],
			["niemals", ""],
			["-rai / -rais", "v"],
			["!", ""],
		],
		detail: "« Les si n’aiment pas les -rais »: direkt nach si steht nie futur oder conditionnel.",
	},
];

const si3Timeline: Step[] = [
	{
		label: "1. Bedingung",
		icon: "↶",
		example: "Si tu étais arrivé plus tôt (plus-que-parfait)…",
		detail: "Vergangene Vorbedingung nach si immer im plus-que-parfait (wie Klasse 8).",
	},
	{
		label: "2. Folge",
		icon: "?",
		example: "… tu aurais vu le début du match (conditionnel passé).",
		detail: "Unwirkliche Folge der Vergangenheit im conditionnel passé.",
	},
	{
		label: "3. Realität",
		icon: "●",
		example: "Mais tu es arrivé trop tard — on ne peut plus le changer.",
		detail: "Typ III blickt auf eine verpasste Situation zurück (engl. Type 3 conditional).",
	},
];

const lettreSvg = threeBoxSvg(
	"Aufbau einer Beratungs-E-Mail: Verständnis zeigen, Bedingung nennen, Ratschlag geben und passend schließen.",
	[
		"1. Reaktion",
		"Je comprends…",
		"2. Bedingung",
		"Si tu choisis…",
		"3. Rat & Schluss",
		"À ta place · Amitiés",
	],
	true,
);
const lettreSteps: Step[] = [
	{
		label: "Reaktion",
		icon: "✉",
		example: "Merci pour ton e-mail ! Je comprends ton hésitation.",
		detail: "Auf die Frage oder Situation des Empfängers freundlich eingehen.",
	},
	{
		label: "Bedingung",
		icon: "?",
		example: "Si tu acceptes ce stage, tu travailleras parfois le samedi.",
		detail: "Voraussetzungen und Folgen klar mit si-Sätzen erläutern.",
	},
	{
		label: "Rat & Ton",
		icon: "✓",
		example: "À ta place, j’appellerais d’abord. · Amitiés (tu) / Cordialement (vous).",
		detail: "Ratschläge im conditionnel formulieren und Anrede sowie Gruß anpassen.",
	},
];

const serviceSvg = threeBoxSvg(
	"Im Dienstleistungsgespräch: höflich begrüßen, Anliegen mit conditionnel vorbringen, bei Lücken umschreiben.",
	[
		"1. Begrüßen",
		"Bonjour, Madame !",
		"2. Bitten",
		"Auriez-vous… ?",
		"3. Umschreiben",
		"quelque chose pour…",
	],
	true,
);
const serviceSteps: Step[] = [
	{
		label: "Begrüßen",
		icon: "👋",
		example: "Bonjour, Monsieur. Pourriez-vous m’aider ?",
		detail: "Ohne « Bonjour, Madame / Monsieur » wirkt jede Frage am Schalter unhöflich.",
	},
	{
		label: "Bitten",
		icon: "💬",
		example: "Je voudrais un billet aller-retour · Auriez-vous un tarif réduit ?",
		detail: "Conditionnel présent (voudrais, auriez-vous) macht Wünsche verbindlich und höflich.",
	},
	{
		label: "Umschreiben",
		icon: "⇄",
		example: "C’est quelque chose pour… · Pourriez-vous parler plus lentement ?",
		detail: "Fehlt ein Wort oder stören Nebengeräusche, einfach umschreiben oder nachfragen.",
	},
];

// ── Stage 3: Éviter les répétitions et préciser ───────────────────────────
const yTiles: TileStep[] = [
	{
		label: "Ort (à / dans / en)",
		icon: "📍",
		tiles: [
			["Tu vas à Lyon ?", ""],
			["→", ""],
			["Oui,", ""],
			["j’", "p"],
			["y", "x"],
			["vais", "v"],
			[".", ""],
		],
		detail: "Ortsangaben mit à, dans, en, sur oder chez ersetzt y vor dem Verb.",
	},
	{
		label: "Sache mit à",
		icon: "💭",
		tiles: [
			["Elle n’", ""],
			["y", "x"],
			["a pas pensé", "v"],
			[".", ""],
		],
		detail: "Sachen/Ideen mit à (penser à qc) → y; im passé composé vor avoir/être.",
	},
	{
		label: "≠ Person mit à",
		icon: "👤",
		tiles: [
			["à mon tuteur", ""],
			["→", ""],
			["Je", "p"],
			["lui", "x"],
			["écris", "v"],
			["(nie y!)", ""],
		],
		detail: "Personen nach à werden durch lui oder leur ersetzt, niemals durch y.",
	},
];

const enTiles: TileStep[] = [
	{
		label: "Teilungsartikel",
		icon: "🥖",
		tiles: [
			["des fruits", ""],
			["→", ""],
			["Nous", "p"],
			["en", "x"],
			["mangeons", "v"],
			[".", ""],
		],
		detail: "du / de la / de l’ / des ohne genaues Zahlwort wird vollständig zu en.",
	},
	{
		label: "mit Zahl / Menge",
		icon: "3",
		tiles: [
			["Il", "p"],
			["en", "x"],
			["a", "v"],
			["trois", "x"],
			[".", ""],
		],
		detail: "Die genaue Zahl (trois) oder Menge (beaucoup) bleibt am Satzende stehen!",
	},
	{
		label: "Ausdruck mit de",
		icon: "⇄",
		tiles: [
			["Je vais", "v"],
			["en", "x"],
			["prendre", "v"],
			["plusieurs.", "x"],
		],
		detail: "parler de qc, avoir envie/besoin de qc → en steht vor dem Infinitiv bzw. Verb.",
	},
];

const yOuEnTiles: TileStep[] = [
	{
		label: "ohne Vorwort",
		icon: "→",
		tiles: [
			["ce livre", ""],
			["→", ""],
			["Je", "p"],
			["l’", "x"],
			["ai lu", "v"],
			[".", ""],
		],
		detail: "Direktes Objekt ohne Präposition (lire qc) → le / la / les.",
	},
	{
		label: "à + Sache",
		icon: "à",
		tiles: [
			["à cette règle", ""],
			["→", ""],
			["Je dois", "v"],
			["y", "x"],
			["réfléchir.", "v"],
		],
		detail: "Verben mit à + Sache (répondre à, réfléchir à) → y.",
	},
	{
		label: "de + Sache",
		icon: "de",
		tiles: [
			["de ce voyage", ""],
			["→", ""],
			["Tout le monde", "p"],
			["en", "x"],
			["parle.", "v"],
		],
		detail: "Verben mit de + Sache (parler de, discuter de) → en.",
	},
];

const indefQuantTiles: TileStep[] = [
	{
		label: "chaque / chacun",
		icon: "1",
		tiles: [
			["Chaque", "x"],
			["élève (+ Nomen)", ""],
			["·", ""],
			["Chacune", "x"],
			["signe (allein)", "v"],
		],
		detail: "Chaque steht als unveränderlicher Begleiter vor einem Singularnomen; chacun/e allein als Pronomen.",
	},
	{
		label: "quelques / plusieurs",
		icon: "∞",
		tiles: [
			["quelques", "x"],
			["questions", ""],
			["·", ""],
			["plusieurs", "x"],
			["villes (unveränd.)", ""],
		],
		detail: "Plusieurs bleibt immer ohne -e (nie *plusieures).",
	},
	{
		label: "la plupart des",
		icon: "📊",
		tiles: [
			["La plupart des", "x"],
			["jeunes", "p"],
			["font", "v"],
			["un stage.", ""],
		],
		detail: "Nach la plupart des + Pluralnomen steht das Verb im Plural (font).",
	},
];

const indefVarTiles: TileStep[] = [
	{
		label: "tout / tous / toutes",
		icon: "∀",
		tiles: [
			["tous", "x"],
			["les jours [tu]", ""],
			["·", ""],
			["Tous", "x"],
			["sont là [tus]", "v"],
		],
		detail: "Gleicht sich immer an (tout, toute, tous, toutes). Als Pronomen klingt das -s von tous hörbar [tus].",
	},
	{
		label: "certain(e)s",
		icon: "≈",
		tiles: [
			["Certaines", "x"],
			["scènes", ""],
			["(ohne « des »!)", ""],
		],
		detail: "Certains / certaines steht im Plural direkt vor dem Nomen ohne Teilungsartikel.",
	},
	{
		label: "différents / divers",
		icon: "⇄",
		tiles: [
			["diverses", "x"],
			["raisons", ""],
			["(vor Nomen = mehrere)", ""],
		],
		detail: "Vor dem Nomen ohne Artikel bedeuten différents und diverses „verschiedene / mehrere“.",
	},
];

const diagrammesSteps: Step[] = [
	{
		label: "50 % · la moitié",
		icon: "½",
		example: "La moitié des élèves (20 sur 40) préfère les podcasts et la musique.",
		detail: "Spitzenwert im obersten Balken: genau die Hälfte der Befragten.",
	},
	{
		label: "25 % · un quart",
		icon: "¼",
		example: "Un quart (10 sur 40) regarde surtout des vidéos et des vlogs.",
		detail: "Genau halb so lang wie der oberste Balken (25 % vs. 50 %).",
	},
	{
		label: "15 % vs. 10 %",
		icon: "⇄",
		example: "Quinze pour cent jouent en ligne ; en revanche, dix pour cent lisent la presse.",
		detail: "Kleinere Anteile sauber mit en revanche oder par rapport à kontrastieren.",
	},
];

// ── Stage 4: Jeunes, débats et vie sociale ────────────────────────────────
const debatSvg = threeBoxSvg(
	"Gesprächssignale im Streitgespräch: Einwand einleiten, teilweise zustimmen, Gegenposition markieren.",
	[
		"1. Einwand",
		"Mais attends !",
		"2. Einräumen",
		"D’accord, mais…",
		"3. Kontrast",
		"Au contraire…",
	],
	true,
);
const debatSteps: Step[] = [
	{
		label: "Einwand",
		icon: "✋",
		example: "Mais attends, Lina ! On se parle beaucoup plus sans écran.",
		detail: "Unterbrechungen im Hörtext weisen auf einen Sprecherwechsel hin.",
	},
	{
		label: "Einräumen",
		icon: "⚖",
		example: "D’accord, on discute plus. Mais si mes parents appellent ?",
		detail: "Nach « D’accord, … mais … » folgt der eigene Gegenpunkt!",
	},
	{
		label: "Gegenposition",
		icon: "⇄",
		example: "Au contraire, sans écran, on profite vraiment de la pause.",
		detail: "Au contraire macht klar, dass zwei gegensätzliche Positionen vorliegen.",
	},
];

const lifestyleSvg = threeBoxSvg(
	"Lebensrealitäten Jugendlicher: Wohnort und Mobilität, Zugang zu Kultur und Medien, Aussageabsicht eines Artikels.",
	[
		"Wohnort",
		"ville · campagne",
		"Teilhabe",
		"médiathèque · accès",
		"Absicht",
		"montrer · comparer",
	],
);
const lifestyleSteps: Step[] = [
	{
		label: "Wohnort",
		icon: "🚌",
		example: "À la campagne, Inès passe plus de temps dans les transports.",
		detail: "Stadt und Land prägen Schulweg und Freizeitangebote unterschiedlich.",
	},
	{
		label: "Teilhabe",
		icon: "📚",
		example: "Une médiathèque gratuite facilite l’accès à la culture pour tous.",
		detail: "Soziale Bedingungen bestimmen mit, welche Arbeitsmittel zu Hause bereitstehen.",
	},
	{
		label: "Absicht",
		icon: "🔍",
		example: "L’article compare deux réalités sans généraliser.",
		detail: "Beim Lesen prüfen, ob der Text sachlich abwägt oder einseitig wirbt.",
	},
];

const opinionSvg = threeBoxSvg(
	"Höflich diskutieren: Standpunkt begründen, zustimmen, respektvoll widersprechen.",
	[
		"Meinung",
		"Je suis persuadé que",
		"Zustimmung",
		"Je partage ton avis",
		"Einwand",
		"Je comprends, mais…",
	],
);
const opinionSteps: Step[] = [
	{
		label: "Meinung",
		icon: "💬",
		example: "À mon avis… · Je suis persuadé(e) que… · D’un côté…, de l’autre…",
		detail: "Breiteres Spektrum statt immer nur « je pense que » nutzen.",
	},
	{
		label: "Zustimmung",
		icon: "👍",
		example: "Je partage tout à fait ton avis ! · Tu as raison sur ce point.",
		detail: "Konkret benennen, welchem Argument des Partners man zustimmt.",
	},
	{
		label: "Höflicher Einwand",
		icon: "🤝",
		example: "Je comprends ton point de vue, mais je ne suis pas tout à fait d’accord.",
		detail: "Im Französischen Ablehnung stets höflich abfedern statt hart abzublocken.",
	},
];

const rolesSvg = threeBoxSvg(
	"Perspektivwechsel im Rollenspiel: Sorgen der Eltern oder Lehrkraft verstehen, eigenen Vorschlag machen, Vertrauen finden.",
	[
		"Perspektive",
		"votre inquiétude",
		"Verantwortung",
		"respecter l’horaire",
		"Lösung",
		"faire confiance",
	],
	true,
);
const rolesSteps: Step[] = [
	{
		label: "Sorge hören",
		icon: "👂",
		example: "Je sais que tu t’inquiètes pour mon devoir de lundi.",
		detail: "Zeigen, dass man die Gründe der Eltern oder Lehrkraft verstanden hat.",
	},
	{
		label: "Verantwortung",
		icon: "🏫",
		example: "En tant que professeur, je dois respecter tout le programme.",
		detail: "In der fremden Rolle passende Sorgen, Ziele und Anreden verwenden.",
	},
	{
		label: "Abmachung",
		icon: "✓",
		example: "Si je révise mercredi, je veux bien te faire confiance dimanche.",
		detail: "Konkrete Zeiten und Bedingungen verbinden Freiheit mit Zuverlässigkeit.",
	},
];

const connecteursTiles: TileStep[] = [
	{
		label: "Reihenfolge / Zusatz",
		icon: "+",
		tiles: [
			["D’abord", "x"],
			[", …", ""],
			["De plus", "x"],
			["/ En outre,", "x"],
			["…", ""],
		],
		detail: "Gedanken Schritt für Schritt ordnen und neue Argumente anfügen.",
	},
	{
		label: "Gegensatz",
		icon: "≠",
		tiles: [
			["Cependant", "x"],
			["/ Pourtant,", "x"],
			["il faut", "v"],
			["prévoir du temps.", ""],
		],
		detail: "Einen wichtigen Einwand oder eine Gegenposition sauber abgrenzen.",
	},
	{
		label: "Folge & Schluss",
		icon: "→",
		tiles: [
			["C’est pourquoi", "x"],
			["/ Par conséquent,", "x"],
			["nous", "p"],
			["proposons…", "v"],
		],
		detail: "Logische Konsequenz und Fazit klar markieren.",
	},
];

const intonationTiles: TileStep[] = [
	{
		label: "Sinneinheiten",
		icon: "|",
		tiles: [
			["L’année prochaine,", "x"],
			["|", ""],
			["si j’ai le temps,", "x"],
			["|", ""],
			["je ferai un stage.", "v"],
		],
		detail: "Sinnblöcke zusammenhängend sprechen; Atempause nur an Satzgrenzen.",
	},
	{
		label: "Bindung (liaison)",
		icon: "‿",
		tiles: [
			["nous", "p"],
			["‿", "x"],
			["organisons", "v"],
			["·", ""],
			["un", "p"],
			["‿", "x"],
			["atelier", ""],
		],
		detail: "Stummes -s oder -n klingt vor Vokal im selben Block weich hinüber.",
	},
	{
		label: "Melodie ↗ / ↘",
		icon: "♪",
		tiles: [
			["À dix heures, ↗", "x"],
			["le train part. ↘", "v"],
		],
		detail: "Vor dem Komma steigt die Stimme leicht (↗); am Satzende fällt sie ab (↘).",
	},
];

// ── Stage 5: Suisse, Versailles et 22 janvier ─────────────────────────────
const suisseWordsSvg = threeBoxSvg(
	"Besonderheiten des Schweizer Französisch: Zehnerzahlen septante/huitante/nonante, Alltagswörter und Mahlzeiten.",
	[
		"Zahlen",
		"70 septante · 90 nonante",
		"Alltag",
		"natel · action",
		"Mahlzeiten",
		"dîner (12h) · souper",
	],
);
const suisseWordsSteps: Step[] = [
	{
		label: "Zahlen 70 / 80 / 90",
		icon: "70",
		example: "70 septante · 80 huitante (Vaud/Fribourg/Valais) · 90 nonante.",
		detail: "Klare Zehnerformen statt soixante-dix und quatre-vingt-dix (in Genève bleibt meist quatre-vingts).",
	},
	{
		label: "Alltagswörter",
		icon: "📱",
		example: "Mon natel (Handy) · une action au supermarché (Sonderangebot).",
		detail: "Regionale Helvetismen verstehen und freundlich mit Standardfranzösisch verknüpfen.",
	},
	{
		label: "Mahlzeiten",
		icon: "🍽",
		example: "Le déjeuner (morgens) · le dîner (mittags) · le souper (abends).",
		detail: "Genau wie in Québec: ein vertrauter Zusammenhang aus Klasse 8!",
	},
];

const versaillesTimeline: Step[] = [
	{
		label: "1661",
		icon: "☀",
		example: "Louis XIV commence à transformer le pavillon de chasse.",
		detail: "Mit Beginn der Alleinherrschaft lässt der Sonnenkönig Versailles ausbauen.",
	},
	{
		label: "1682",
		icon: "👑",
		example: "La cour et le gouvernement s’installent officiellement à Versailles.",
		detail: "Strenge Hofetikette (l’étiquette) bindet und kontrolliert den französischen Adel.",
	},
	{
		label: "Aujourd’hui",
		icon: "🏛",
		example: "Un musée mondial de l’histoire et de l’art français.",
		detail: "Heute zieht Versailles Besucher aus aller Welt an und macht den Absolutismus sichtbar.",
	},
];

const amitieTimeline: Step[] = [
	{
		label: "22 janv. 1963",
		icon: "🕊",
		example: "Traité de l’Élysée (de Gaulle / Adenauer) et création de l’OFAJ.",
		detail: "Beginn der Aussöhnung und Gründung des Deutsch-Französischen Jugendwerks.",
	},
	{
		label: "22 janv. 2003",
		icon: "🏫",
		example: "Lancement de la Journée franco-allemande dans les écoles.",
		detail: "Zum 40. Jahrestag am 22. Januar 2003 wird der jährliche Aktionstag für Schulen eingeführt.",
	},
	{
		label: "22 janv. 2019",
		icon: "🤝",
		example: "Signature du traité d’Aix-la-Chapelle (Vertrag von Aachen).",
		detail: "Vertiefung der Zusammenarbeit in Bildung, Kultur und Europa.",
	},
];

const newsCard = `<div class="news-card" lang="fr" aria-hidden="true"><p class="news-title" data-mark="0">TITRE : Un fait culturel ou sportif vérifié</p><p data-mark="1">Chapeau : Qui ? Quoi ? Où ? Quand ? — sans chiffres inventés.</p><p class="small" data-mark="2">Source : Site officiel · Auteur &amp; date contrôlés</p></div>`;
const newsSteps: Step[] = [
	{
		label: "Schlagzeile",
		icon: "▤",
		example: "Un titre précis qui résume le fait principal.",
		detail: "Keine Klick-Übertreibungen, sondern das echte Thema knapp benennen.",
	},
	{
		label: "W-Fragen",
		icon: "?",
		example: "Qui ? Quoi ? Où ? Quand ?",
		detail: "Alle vier Grundfragen im Vorspann beantworten, ohne Zahlen zu erfinden.",
	},
	{
		label: "Quelle & Datum",
		icon: "✓",
		example: "Vérifier l’auteur, la date et comparer avec une source officielle.",
		detail: "Auch Online-Übersetzer kritisch gegenlesen und nie blind kopieren.",
	},
];

// ── Stage 6: Romans, vlogs, presse et méthodes ────────────────────────────
const romanSvg = threeBoxSvg(
	"Erschließung eines Jugendromans: Figuren und Gefühle, Beziehung zueinander, wörtliche Rede und Zitat.",
	[
		"Figuren",
		"Inès (prudente)",
		"Beziehung",
		"confiance · solidarité",
		"Gestaltung",
		"citation · dialogue",
	],
);
const romanSteps: Step[] = [
	{
		label: "Charaktere",
		icon: "👤",
		example: "Inès hésite parce qu’elle ne veut pas blesser Samira.",
		detail: "Aus Handlungen und Gedanken Eigenschaften und Motive erschließen.",
	},
	{
		label: "Beziehung",
		icon: "👥",
		example: "Yanis parle à voix basse et lui tend le dossier oublié.",
		detail: "Kleine Gesten verraten Nähe, Vertrauen oder Spannung zwischen Protagonisten.",
	},
	{
		label: "Sprache & Zitat",
		icon: "❝",
		example: "« Tu n’as vraiment rien dit ? » (dialogue direct, citation).",
		detail: "Wörtliche Rede macht die Szene direkt; jede Deutung mit Zitat belegen.",
	},
];

const descMonoSvg = threeBoxSvg(
	"Szenenbeschreibung und innerer Monolog: Vorder-/Hintergrund, Stimmung, innere Gedanken in der Ich-Form.",
	[
		"Raumordnung",
		"au premier plan · fond",
		"Stimmung",
		"atmosphère · visage",
		"Monolog",
		"je · Fragen · si…",
	],
);
const descMonoSteps: Step[] = [
	{
		label: "Vorder-/Hintergrund",
		icon: "🖼",
		example: "Au premier plan, la valise ; à l’arrière-plan, le train sous la pluie.",
		detail: "Von vorn nach hinten systematisch beschreiben.",
	},
	{
		label: "Atmosphäre",
		icon: "🌦",
		example: "Une lumière grise crée une atmosphère mélancolique.",
		detail: "Farben, Wetter und Mimik zu einem Gesamteindruck bündeln.",
	},
	{
		label: "Innerer Monolog",
		icon: "💭",
		example: "« Pourquoi ai-je si peur ? Si j’osais monter… »",
		detail: "Ich-Perspektive, direkte Selbstfragen, Ausrufe und Gedankenexperimente.",
	},
];

const vlogSvg = threeBoxSvg(
	"Film- und Vlog-Mittel: Nahaufnahme für Gefühle, Totale für den Raum, Schnitt und Selbstdarstellung.",
	[
		"Kamera (nah)",
		"gros plan (Mimik)",
		"Kamera (weit)",
		"plan d’ensemble (Raum)",
		"Schnitt & Vlog",
		"montage · mise en scène",
	],
);
const vlogSteps: Step[] = [
	{
		label: "gros plan",
		icon: "🎥",
		example: "Le gros plan montre un sourire ou une hésitation dans le regard.",
		detail: "Schafft Nähe und betont Emotionen.",
	},
	{
		label: "plan d’ensemble",
		icon: "🏞",
		example: "Le plan d’ensemble situe la personne seule dans une grande cour.",
		detail: "Zeigt das Verhältnis zwischen Figur und Umgebung.",
	},
	{
		label: "Vlog-Kritik",
		icon: "✂",
		example: "Montage rapide + lien sponsorisé = mise en scène de soi.",
		detail: "Perfektes Tempo, geschnittene Pausen und Produktlinks kritisch durchschauen.",
	},
];

const interviewSvg = threeBoxSvg(
	"Umarbeitung in ein Audio-/Video-Interview: Intro, offene Fragen, Regiehinweise.",
	[
		"1. Intro",
		"Jingle · Begrüßung",
		"2. Offene Frage",
		"Comment · Qu’est-ce qui",
		"3. Clip-Regie",
		"[gros plan · texte]",
	],
	true,
);
const interviewSteps: Step[] = [
	{
		label: "Anmoderation",
		icon: "🎙",
		example: "[Jingle 3 s] Bonjour à tous ! Aujourd’hui, nous rencontrons Romain.",
		detail: "Das Thema spannend einführen statt bloß Daten vorzulesen.",
	},
	{
		label: "Offene Fragen",
		icon: "?",
		example: "Qu’est-ce qui vous passionne ? Comment avez-vous commencé ?",
		detail: "Offene W-Fragen regen lebendige Antworten an (statt Ja/Nein).",
	},
	{
		label: "Regiehinweise",
		icon: "🎬",
		example: "[Gros plan, souriante] · [Texte à l’écran : trois conseils]",
		detail: "Kamerawechsel, Musik und Einblendungen direkt im Skript mitplanen.",
	},
];

const medPresseSvg = threeBoxSvg(
	"Regionalpresse ins Französische mitteln: Passiv vermeiden, Kulturspezifisches umschreiben, Fristen klären.",
	[
		"1. Aktiv formulieren",
		"Vous pouvez vous inscrire",
		"2. Umschreiben",
		"ville jumelée",
		"3. Prüfen",
		"avant le 30 juin",
	],
	true,
);
const medPresseSteps: Step[] = [
	{
		label: "Aktiv statt Passiv",
		icon: "⇄",
		example: "Vous pouvez participer gratuitement · Il faut s’inscrire avant…",
		detail: "Deutsche Passivkonstruktionen in natürliche aktive Sätze (vous / on) verwandeln.",
	},
	{
		label: "Umschreiben",
		icon: "💬",
		example: "L’association du jumelage · le centre de loisirs pour les jeunes.",
		detail: "Deutsche Einrichtungen anschaulich für französische Jugendliche erklären.",
	},
	{
		label: "Frist & Adressat",
		icon: "📅",
		example: "Gratuit · de 14 à 17 ans · inscription obligatoire avant le 30 juin.",
		detail: "Alle wichtigen Daten und Fristen eindeutig im passenden Ton weitergeben.",
	},
];

const dictionary = `<div class="dict-card" lang="fr" aria-hidden="true"><strong>cours</strong> / <strong>cour</strong> <span data-mark="0">[kuʁ]</span> <em data-mark="1">n. m. ≠ n. f.</em><ol data-mark="2"><li lang="de">le cours (n. m.) · Unterricht m. : <span lang="fr">suivre un cours d’histoire</span></li><li lang="de">la cour (n. f.) · Schulhof m. : <span lang="fr">la cour de récréation</span></li><li lang="de">la cour (n. f.) · Hof m. : <span lang="fr">la cour de Louis XIV</span></li></ol></div>`;
const dictSteps: Step[] = [
	{
		label: "Lautschrift & Homophone",
		icon: "[ ]",
		example: "[kuʁ] — cours und cour klingen identisch!",
		detail: "Nur die Schreibung (mit oder ohne -s) und der Artikel unterscheiden die Wörter.",
	},
	{
		label: "Wortart prüfen",
		icon: "n. m./f.",
		example: "n. m. = Unterricht / Flusslauf · n. f. = Schulhof / Königshof.",
		detail: "Immer Wortart und Geschlecht prüfen, bevor du den Treffer übernimmst.",
	},
	{
		label: "Kontext & falsche Freunde",
		icon: "1 2 3",
		example: "rester ≠ to rest (bleiben!) · demander ≠ verlangen (fragen/bitten!).",
		detail: "Beispielsätze lesen, Wortfamilien vernetzen und englische falsche Freunde ausschließen.",
	},
];

export function renderExplorer(lesson: Lesson): string {
	const slug = lesson.id.split("-").slice(2).join("-");
	switch (slug) {
		case "futur-simple":
			return timeline("Zeitachse · Vom Heute in die Zukunft", futurTimeline, [
				"heute",
				"morgen",
			]);
		case "futur-irreguliers":
			return tileExplorer(
				"Unregelmäßige Stämme im futur simple",
				futurIrregTiles,
			);
		case "verbes-f9":
			return stepExplorer(
				"Vier Pflichtverben · Stammwechsel und Formen",
				verbesF9Steps,
				"",
				verbesF9Svg,
			);
		case "metiers-stage":
			return stepExplorer(
				"Berufswunsch und Praktikum · drei Bausteine",
				metiersSteps,
				"",
				metiersSvg,
			);
		case "mediation-stage":
			return stepExplorer(
				"Sprachmittlung Praktikum · Deutsch → Französisch",
				mediationStageSteps,
				"",
				mediationStageSvg,
			);
		case "presentation":
			return stepExplorer(
				"Kurzpräsentation mit Notizen · drei Teile",
				presentationSteps,
				"",
				presentationSvg,
			);
		case "conditionnel-present":
			return tileExplorer(
				"Bauplan des conditionnel présent",
				condPresentTiles,
			);
		case "conditionnel-passe":
			return tileExplorer("Bauplan des conditionnel passé", condPasseTiles);
		case "si-type-1-2":
			return tileExplorer("Bedingungssätze · Typ I und Typ II", si12Tiles);
		case "si-type-3":
			return timeline("Zeitleiste · si-Satz Typ III", si3Timeline, [
				"Vorvergangenheit",
				"Rückblick heute",
			]);
		case "lettre-conseils":
			return stepExplorer(
				"Beratungs-E-Mail · drei Schritte",
				lettreSteps,
				"",
				lettreSvg,
			);
		case "services-quotidien":
			return stepExplorer(
				"Dienstleistungsgespräch · drei Schritte",
				serviceSteps,
				"",
				serviceSvg,
			);
		case "pronom-y":
			return tileExplorer("Adverbialpronomen « y »", yTiles);
		case "pronom-en":
			return tileExplorer("Adverbialpronomen « en »", enTiles);
		case "y-ou-en":
			return tileExplorer("Pronomen-Wahl · le/la, lui, y oder en?", yOuEnTiles);
		case "indefinis-quantite":
			return tileExplorer(
				"Indefinita · chaque, chacun, plusieurs, la plupart",
				indefQuantTiles,
			);
		case "indefinis-variete":
			return tileExplorer(
				"Indefinita · tout, certain, différent, divers",
				indefVarTiles,
			);
		case "diagrammes":
			return stepExplorer(
				"Schülerumfrage (n = 40) · Anteile im Balkendiagramm",
				diagrammesSteps,
				"bar-explorer",
				renderBarChart(),
			);
		case "debat-ecoute":
			return stepExplorer(
				"Streitgespräch im Hörtext · drei Signale",
				debatSteps,
				"",
				debatSvg,
			);
		case "lifestyle-medias":
			return stepExplorer(
				"Lebenswelten Jugendlicher · drei Blickwinkel",
				lifestyleSteps,
				"",
				lifestyleSvg,
			);
		case "opinion-politesse":
			return stepExplorer(
				"Diskussion · Meinung, Zustimmung, höflicher Einwand",
				opinionSteps,
				"",
				opinionSvg,
			);
		case "roles-perspectives":
			return stepExplorer(
				"Perspektivwechsel · Eltern, Lehrkräfte, Jugendliche",
				rolesSteps,
				"",
				rolesSvg,
			);
		case "connecteurs-structure":
			return tileExplorer("Textstruktur · Konnektoren", connecteursTiles);
		case "intonation-flux":
			return tileExplorer("Sinneinheiten, Bindung und Melodie", intonationTiles);
		case "suisse-romande":
			return renderSuisseMap();
		case "francais-suisse":
			return stepExplorer(
				"Schweizer Französisch · Zahlen, Alltag und Mahlzeiten",
				suisseWordsSteps,
				"",
				suisseWordsSvg,
			);
		case "roi-soleil-versailles":
			return timeline(
				"Versailles · Vom Jagdschloss bis heute",
				versaillesTimeline,
				["1661", "Heute"],
			);
		case "architecture-chateaux":
			return renderArchitectureSketch();
		case "amitie-22-janvier":
			return timeline(
				"22. Januar · Meilensteine der Freundschaft",
				amitieTimeline,
				["1963", "2019"],
			);
		case "actualite-sources":
			return stepExplorer(
				"Aktuelle Meldung · Aufbau und Quellenprüfung",
				newsSteps,
				"news-explorer",
				newsCard,
			);
		case "roman-personnages":
			return stepExplorer(
				"Jugendroman · Figuren, Beziehung und Zitat",
				romanSteps,
				"",
				romanSvg,
			);
		case "description-monologue":
			return stepExplorer(
				"Szenenbeschreibung & innerer Monolog",
				descMonoSteps,
				"",
				descMonoSvg,
			);
		case "film-vlog":
			return stepExplorer(
				"Film & Vlog · Kamera, Schnitt, Inszenierung",
				vlogSteps,
				"",
				vlogSvg,
			);
		case "interview-creatif":
			return stepExplorer(
				"Umarbeitung · Vom Sachtext zum Interview-Clip",
				interviewSteps,
				"",
				interviewSvg,
			);
		case "mediation-presse":
			return stepExplorer(
				"Regionalpresse mitteln · Deutsch → Französisch",
				medPresseSteps,
				"",
				medPresseSvg,
			);
		case "dictionnaire-strategies":
			return stepExplorer(
				"Wörterbuch, Wortfamilien & falsche Freunde",
				dictSteps,
				"dict-explorer",
				dictionary,
			);
		default:
			return "";
	}
}

export function bindExplorers(container: HTMLElement): void {
	for (const explorer of container.querySelectorAll<HTMLElement>(
		"[data-explorer]",
	)) {
		const steps = explorer.querySelectorAll<HTMLButtonElement>("[data-step]");
		const shown = explorer.querySelectorAll<HTMLElement>("[data-step-panel]");
		for (const button of steps) {
			button.addEventListener("click", () => {
				for (const step of steps)
					step.setAttribute("aria-pressed", String(step === button));
				for (const panel of shown)
					panel.hidden = panel.dataset.stepPanel !== button.dataset.step;
			});
		}
	}
}
