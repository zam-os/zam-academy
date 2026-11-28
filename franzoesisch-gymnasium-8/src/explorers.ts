import { renderCitiesMap, renderGrandEstMap, renderQuebecMap } from "./france-map";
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

function buttons(label: string, steps: readonly { label: string; icon: string }[]): string {
	return `<div class="step-options" role="group" aria-label="${esc(label)}">${steps
		.map(
			(step, i) =>
				`<button type="button" data-step="${i}" aria-pressed="${i === 0}"><span aria-hidden="true">${esc(step.icon)}</span><strong>${esc(step.label)}</strong></button>`,
		)
		.join("")}</div>`;
}
function panels(contents: readonly string[]): string {
	return `<div class="step-results" aria-live="polite">${contents
		.map((content, i) => `<div data-step-panel="${i}"${i ? " hidden" : ""}>${content}</div>`)
		.join("")}</div>`;
}
const textPanel = (step: Step) =>
	`<p lang="fr">${esc(step.example)}</p><p class="small">${esc(step.detail)}</p>`;

function stepExplorer(label: string, steps: readonly Step[], classes = "", figure = ""): string {
	return `<figure class="step-explorer ${classes}" data-explorer><figcaption>${esc(label)}</figcaption>${figure}${buttons(label, steps)}${panels(steps.map(textPanel))}</figure>`;
}
function tileExplorer(label: string, steps: readonly TileStep[]): string {
	return `<figure class="step-explorer tile-explorer" data-explorer><figcaption>${esc(label)}</figcaption>${buttons(label, steps)}${panels(
		steps.map(
			(step) =>
				`<p class="tiles" lang="fr">${step.tiles
					.map(([text, role]) => `<span class="tile"${role ? ` data-role="${role}"` : ""}>${esc(text)}</span>`)
					.join("")}</p><p class="small">${esc(step.detail)}</p>`,
		),
	)}<p class="tile-legend small" aria-hidden="true"><span class="tile" data-role="p">Subjekt / Pronomen</span><span class="tile" data-role="v">Verb</span><span class="tile" data-role="x">Darauf kommt es an</span></p></figure>`;
}

/** Three distinct points in time on one arrow: earlier → later, never two at the same point. */
function timeline(label: string, steps: readonly Step[], axis: readonly [string, string]): string {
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

// ── Échanger, dialoguer, résoudre ─────────────────────────────────────────
const board = `<div class="schedule departure-board" aria-hidden="true">
<table><thead><tr><th scope="col">Train</th><th scope="col">Destination</th><th scope="col">Départ</th><th scope="col">Voie</th><th scope="col">Info</th></tr></thead>
<tbody><tr><td>TGV</td><td><span data-mark="2">Strasbourg</span></td><td>14 h 20</td><td><s>2</s> <strong data-mark="1">5</strong></td><td><strong data-mark="0">retard 15 min</strong></td></tr>
<tr><td>TER</td><td>Colmar</td><td>14 h 35</td><td>1</td><td>à l’heure</td></tr></tbody></table>
<p class="small">Gestrichen: was nicht mehr gilt. Die Durchsage nennt dasselbe mit « au lieu de ».</p></div>`;
const voyageSteps: Step[] = [
	{ label: "Verspätung", icon: "⏱", example: "Le TGV a un retard d’environ quinze minutes.", detail: "Achte nach « un retard de … » auf die Minuten." },
	{ label: "Gleiswechsel", icon: "⇄", example: "Il part de la voie cinq au lieu de la voie deux.", detail: "Au lieu de nennt die alte Angabe, die nicht mehr gilt." },
	{ label: "Fahrziel", icon: "🚆", example: "Le TGV à destination de Strasbourg…", detail: "Global klären: Für welchen Zug gilt die Ansage?" },
];

const podcastSvg = `<svg class="diagram-figure" viewBox="0 0 600 135" role="img" aria-label="Podcast-Ablauf: Frage des Moderators, Füllwort zum Überhören, Antwort mit dem Detail.">
	<g data-mark="0" class="diag-box"><rect x="14" y="20" width="174" height="86" rx="12"/><text x="101" y="54" text-anchor="middle" font-weight="700">1. Frage</text><text x="101" y="78" text-anchor="middle">« Depuis quand ? »</text></g>
	<path d="M192 63 H216" class="diag-arrow"/>
	<g data-mark="2" class="diag-box"><rect x="220" y="28" width="150" height="70" rx="12"/><text x="295" y="57" text-anchor="middle" font-weight="700">2. Füllwort</text><text x="295" y="79" text-anchor="middle">« Euh… Ben… »</text></g>
	<path d="M374 63 H398" class="diag-arrow"/>
	<g data-mark="1" class="diag-box"><rect x="402" y="20" width="184" height="86" rx="12"/><text x="494" y="54" text-anchor="middle" font-weight="700">3. Detail</text><text x="494" y="78" text-anchor="middle">« depuis trois ans »</text></g>
</svg>`;
const podcast: Step[] = [
	{ label: "Frage", icon: "🎙", example: "Animateur : « Tu joues depuis quand ? »", detail: "Die Frage verrät dir vorab, welches Detail gleich folgt." },
	{ label: "Antwort", icon: "💬", example: "Chloé : « … je joue depuis trois ans. »", detail: "Hier steckt die gesuchte Information." },
	{ label: "Füllwort", icon: "…", example: "« Euh… », « Ben… », « Alors… »", detail: "Füllwörter geben Sprechenden Zeit zum Nachdenken – überhöre sie." },
];

const echangeSvg = `<svg class="diagram-figure" viewBox="0 0 600 140" role="img" aria-label="Dauervergleich: Brigitte-Sauzay-Programm insgesamt 6 Monate (3 plus 3), Voltaire-Programm insgesamt 12 Monate (6 plus 6).">
	<text x="18" y="34" font-weight="700">Sauzay (3 + 3 Monate)</text>
	<g data-mark="0" class="diag-box"><rect x="220" y="16" width="90" height="26" rx="5"/><rect x="314" y="16" width="90" height="26" rx="5"/><text x="265" y="34" text-anchor="middle">3 M. FR</text><text x="359" y="34" text-anchor="middle">3 M. DE</text></g>
	<text x="18" y="76" font-weight="700">Voltaire (6 + 6 Monate)</text>
	<g data-mark="1" class="diag-box"><rect x="220" y="58" width="180" height="26" rx="5"/><rect x="404" y="58" width="180" height="26" rx="5"/><text x="310" y="76" text-anchor="middle">6 M. FR</text><text x="494" y="76" text-anchor="middle">6 M. DE</text></g>
	<g data-mark="2" class="diag-box"><rect x="18" y="98" width="566" height="32" rx="8"/><text x="301" y="119" text-anchor="middle">Dolmetschen im Alltag: Aussagen mit « que » · Ja/Nein-Fragen mit « si »</text></g>
</svg>`;
const exchange: Step[] = [
	{ label: "Brigitte-Sauzay", icon: "3 + 3", example: "Trois mois en France, puis trois mois en Allemagne.", detail: "Drei Monate Gastfamilie und Schule je Land (8.–11. Klasse)." },
	{ label: "Voltaire", icon: "6 + 6", example: "Six mois en France, puis six mois en Allemagne.", detail: "Sechs Monate Aufenthalt je Land (8.–10. Klasse)." },
	{ label: "Dolmetschen", icon: "⇄", example: "Ma mère demande si tu as faim. Elle dit que le repas est prêt.", detail: "Fragen gibst du mit si weiter, Aussagen mit que." },
];

const invitation: Step[] = [
	{ label: "19 h 00", icon: "", example: "Trop tôt : on n’est pas encore prêt.", detail: "Zu früh zu klingeln stört bei den letzten Vorbereitungen." },
	{ label: "19 h 40", icon: "", example: "Le quart d’heure de politesse.", detail: "Etwa 10–15 Minuten nach 19:30 Uhr passt bei privaten Essenseinladungen." },
	{ label: "21 h 00", icon: "", example: "Beaucoup trop tard !", detail: "Anderthalb Stunden später ohne Nachricht ist unhöflich." },
];

const conflitsSvg = `<svg class="diagram-figure" viewBox="0 0 600 135" role="img" aria-label="Drei Schritte bei Konflikten: Wahrnehmung und Ich-Botschaft, Zuhören mit Empathie, Kompromiss.">
	<g data-mark="0" class="diag-box"><rect x="14" y="20" width="174" height="88" rx="12"/><text x="101" y="54" text-anchor="middle" font-weight="700">1. Ich-Botschaft</text><text x="101" y="78" text-anchor="middle">« Je suis déçu(e) »</text></g>
	<path d="M192 64 H216" class="diag-arrow"/>
	<g data-mark="1" class="diag-box"><rect x="220" y="20" width="166" height="88" rx="12"/><text x="303" y="54" text-anchor="middle" font-weight="700">2. Zuhören</text><text x="303" y="78" text-anchor="middle">« Je comprends »</text></g>
	<path d="M390 64 H414" class="diag-arrow"/>
	<g data-mark="2" class="diag-box"><rect x="418" y="20" width="168" height="88" rx="12"/><text x="502" y="54" text-anchor="middle" font-weight="700">3. Kompromiss</text><text x="502" y="78" text-anchor="middle">« On propose… »</text></g>
</svg>`;
const conflits: Step[] = [
	{ label: "Ich-Botschaft", icon: "💬", example: "Je suis déçu parce que j’attendais ton aide.", detail: "Eigene Gefühle ruhig nennen statt pauschal Vorwürfe zu machen." },
	{ label: "Zuhören", icon: "👂", example: "Je comprends ton point de vue.", detail: "Die Gründe des anderen anhören und Empathie zeigen." },
	{ label: "Kompromiss", icon: "🤝", example: "On peut trouver un compromis : chacun fait sa part.", detail: "Gemeinsam eine faire Lösung vereinbaren." },
];

const inversion: TileStep[] = [
	{ label: "Intonation", icon: "?", tiles: [["Tu", "p"], ["viens", "v"], ["?", ""]], detail: "Gesprochen steigt am Satzende einfach die Stimme." },
	{ label: "Inversion", icon: "⇄", tiles: [["Viens", "v"], ["-tu", "p"], ["avec nous ?", ""]], detail: "Verb und Pronomen tauschen den Platz und tragen einen Bindestrich." },
	{ label: "Mit -t-", icon: "-t-", tiles: [["A", "v"], ["-t-", "x"], ["il", "p"], ["un frère ?", ""]], detail: "Zwischen Vokal (-e/-a) und il, elle oder on steht -t-." },
];

const lequel: TileStep[] = [
	{ label: "le pull", icon: "♂", tiles: [["le", "x"], ["+", ""], ["quel", "x"], ["→", ""], ["Lequel", "p"], ["veux-tu ?", "v"]], detail: "Maskulin Singular: lequel." },
	{ label: "la veste", icon: "♀", tiles: [["la", "x"], ["+", ""], ["quelle", "x"], ["→", ""], ["Laquelle", "p"], ["veux-tu ?", "v"]], detail: "Feminin Singular: laquelle." },
	{ label: "les baskets", icon: "♀♀", tiles: [["les", "x"], ["+", ""], ["quelles", "x"], ["→", ""], ["Lesquelles", "p"], ["préfères-tu ?", "v"]], detail: "Feminin Plural: lesquelles; maskulin Plural wäre lesquels." },
];

const modeSvg = `<svg class="diagram-figure" viewBox="0 0 600 135" role="img" aria-label="Wortfeld Mode und Schule: Muster, Material, Schulfach.">
	<g data-mark="0" class="diag-box"><rect x="14" y="20" width="174" height="86" rx="12"/><text x="101" y="54" text-anchor="middle" font-weight="700">Muster</text><text x="101" y="78" text-anchor="middle">à carreaux / rayures</text></g>
	<g data-mark="1" class="diag-box"><rect x="208" y="20" width="174" height="86" rx="12"/><text x="295" y="54" text-anchor="middle" font-weight="700">Material</text><text x="295" y="78" text-anchor="middle">en laine · en coton</text></g>
	<g data-mark="2" class="diag-box"><rect x="402" y="20" width="184" height="86" rx="12"/><text x="494" y="54" text-anchor="middle" font-weight="700">Schule</text><text x="494" y="78" text-anchor="middle">la matière · la cour</text></g>
</svg>`;
const modeSteps: Step[] = [
	{ label: "Muster", icon: "▦", example: "Il porte une chemise à carreaux.", detail: "Muster schließt du mit « à » an: à carreaux, à rayures." },
	{ label: "Material", icon: "🧶", example: "J’aime ce pull très doux en laine.", detail: "Materialien stehen mit « en »: en laine, en coton." },
	{ label: "Schule", icon: "🏫", example: "Ma matière préférée est la biologie.", detail: "Wortfelder verbinden Kleidung, Fächer und Orte in ganzen Sätzen." },
];

// ── Décrire et nuancer ────────────────────────────────────────────────────
const paysSvg = `<svg class="diagram-figure" viewBox="0 0 600 135" role="img" aria-label="Länderpräpositionen: en für feminin/Vokal, au für maskulin, aux für Plural.">
	<g data-mark="0" class="diag-box"><rect x="14" y="20" width="178" height="86" rx="12"/><text x="103" y="54" text-anchor="middle" font-weight="700">en + f. / Vokal</text><text x="103" y="78" text-anchor="middle">en France · d’Italie</text></g>
	<g data-mark="1" class="diag-box"><rect x="210" y="20" width="178" height="86" rx="12"/><text x="299" y="54" text-anchor="middle" font-weight="700">au + m.</text><text x="299" y="78" text-anchor="middle">au Canada · du …</text></g>
	<g data-mark="2" class="diag-box"><rect x="406" y="20" width="180" height="86" rx="12"/><text x="496" y="54" text-anchor="middle" font-weight="700">aux + Plural</text><text x="496" y="78" text-anchor="middle">aux États-Unis · des</text></g>
</svg>`;
const countries: Step[] = [
	{ label: "en", icon: "la", example: "la France → en France · l’Italie → en Italie", detail: "Feminine Länder (meist auf -e) und Länder mit Vokal am Anfang: en." },
	{ label: "au", icon: "le", example: "le Canada → au Canada · le Mexique → au Mexique", detail: "Maskuline Länder: au (auch die Ausnahme le Mexique)." },
	{ label: "aux", icon: "les", example: "les États-Unis → aux États-Unis · les Pays-Bas → aux Pays-Bas", detail: "Länder im Plural: aux (Herkunft: des)." },
];

const adverbs: TileStep[] = [
	{ label: "doux → douce", icon: "→", tiles: [["doux", ""], ["→", ""], ["douce", "x"], ["→", ""], ["doucement", "v"]], detail: "Weibliche Form des Adjektivs + -ment." },
	{ label: "vrai", icon: "→", tiles: [["vrai", "x"], ["→", ""], ["vraiment", "v"]], detail: "Endung auf Vokal → direkt + -ment." },
	{ label: "bon → bien", icon: "!", tiles: [["bon", ""], ["→", ""], ["bien", "x"], ["/", ""], ["mal", "x"]], detail: "Unregelmäßig: bon → bien, mauvais → mal." },
];

const emment: TileStep[] = [
	{ label: "-ent", icon: "e", tiles: [["évid", ""], ["ent", "x"], ["→", ""], ["évid", ""], ["emment", "v"]], detail: "-ent wird zu -emment, ausgesprochen [amɑ̃]." },
	{ label: "-ant", icon: "a", tiles: [["cour", ""], ["ant", "x"], ["→", ""], ["cour", ""], ["amment", "v"]], detail: "-ant wird zu -amment, genauso ausgesprochen." },
	{ label: "-ément", icon: "é", tiles: [["précis", ""], ["→", ""], ["précis", ""], ["ément", "v"]], detail: "Hier hörst du [e]: précisément, énormément." },
];

const race = `<div class="race" aria-hidden="true">${[
	["Inès · 37,5 km/h", 96],
	["Léo · 33,3 km/h", 85],
	["Sami · 30,0 km/h", 77],
	["Emma · 30,0 km/h", 77],
]
	.map(
		([name, width], i) =>
			`<div class="lane" data-mark="${i === 0 ? 2 : i === 1 ? 0 : 1}"><span class="lane-name">${name}</span><span class="lane-bar" style="width:${width}%">🚴</span></div>`,
	)
	.join("")}</div>`;
const compare: Step[] = [
	{ label: "plus … que", icon: ">", example: "Léo roule plus vite que Sami.", detail: "Léos Balken ist länger als der von Sami (33,3 vs. 30,0 km/h)." },
	{ label: "mieux", icon: "★", example: "Elle s’exprime mieux qu’en septième classe.", detail: "Unregelmäßiger Komparativ zu bien: mieux (Superlativ: le mieux)." },
	{ label: "le plus", icon: "↑", example: "Inès roule le plus vite de tout le groupe.", detail: "Der längste Balken: immer mit unveränderlichem le (nie *la plus vite)." },
];

const emplois: TileStep[] = [
	{ label: "Präsens", icon: "▶", tiles: [["Nous", "p"], ["travaillons", "v"], ["souvent", "x"], ["en groupe.", ""]], detail: "Kurze häufige Adverbien stehen im Präsens direkt nach dem Verb." },
	{ label: "Passé composé", icon: "⇄", tiles: [["Elle", "p"], ["a", "v"], ["déjà", "x"], ["lu", "v"], ["ce texte.", ""]], detail: "déjà, souvent, beaucoup stehen zwischen Hilfsverb und Partizip." },
	{ label: "Satzanfang", icon: "↦", tiles: [["Heureusement,", "x"], ["le train", "p"], ["est arrivé", "v"], ["à l’heure.", ""]], detail: "Satzadverbien auf -ment stehen oft am Anfang (oder nach dem Partizip)." },
];

const negation: TileStep[] = [
	{ label: "Personne ne", icon: "∅", tiles: [["Personne", "p"], ["ne", "x"], ["répond", "v"], [".", ""]], detail: "Personne als Subjekt am Anfang, danach ne, ohne pas." },
	{ label: "ne … rien", icon: "∅", tiles: [["Nous", "p"], ["n’avons", "v"], ["rien", "x"], ["oublié", "v"], [".", ""]], detail: "Rien als Objekt steht im passé composé VOR dem Partizip." },
	{ label: "ne … personne", icon: "↔", tiles: [["Je", "p"], ["n’ai", "v"], ["rencontré", "v"], ["personne", "x"], [".", ""]], detail: "Personne als Objekt steht im passé composé NACH dem Partizip." },
];

const relief: TileStep[] = [
	{ label: "Subjekt", icon: "S", tiles: [["C’est", "x"], ["Léa", "p"], ["qui", "x"], ["a gagné", "v"], [".", ""]], detail: "C’est … qui hebt das Subjekt hervor." },
	{ label: "Ort / Objekt", icon: "⌖", tiles: [["C’est", "x"], ["à Lille", ""], ["que", "x"], ["mon cousin", "p"], ["travaille", "v"], [".", ""]], detail: "C’est … que hebt Objekt, Ort oder Zeitangabe hervor." },
	{ label: "Pronomen", icon: "!", tiles: [["C’est", "x"], ["moi", "p"], ["qui", "x"], ["ai raison", "v"], ["!", ""]], detail: "Betontes Pronomen moi + Verbform der 1. Person: ai." },
];

function pie(): string {
	const slices = [
		{ from: 0, to: 0.5, mark: 0, label: "à vélo · 1/2 (12)" },
		{ from: 0.5, to: 0.75, mark: 1, label: "en bus · 1/4 (6)" },
		{ from: 0.75, to: 11 / 12, mark: 2, label: "à pied · 1/6 (4)" },
		{ from: 11 / 12, to: 1, mark: -1, label: "en voiture · 1/12 (2)" },
	];
	const point = (t: number) => {
		const a = 2 * Math.PI * t - Math.PI / 2;
		return `${(100 + 88 * Math.cos(a)).toFixed(1)} ${(105 + 88 * Math.sin(a)).toFixed(1)}`;
	};
	return `<svg class="pie-figure" viewBox="0 0 400 210" role="img" aria-label="Kreisdiagramm: Hälfte mit dem Fahrrad, ein Viertel mit dem Bus, ein Sechstel zu Fuß, ein Zwölftel mit dem Auto.">${slices
		.map(
			(s, i) =>
				`<g${s.mark >= 0 ? ` data-mark="${s.mark}"` : ""} class="slice pie-legend"><path d="M100 105 L${point(s.from)} A88 88 0 ${s.to - s.from > 0.5 ? 1 : 0} 1 ${point(s.to)} Z"/><rect x="212" y="${44 + i * 36}" width="16" height="16" rx="3"/><text x="236" y="${57 + i * 36}">${esc(s.label)}</text></g>`,
		)
		.join("")}</svg>`;
}
const fractions: Step[] = [
	{ label: "la moitié", icon: "½", example: "La moitié des élèves vient au collège à vélo.", detail: "12 von 24: die Hälfte." },
	{ label: "un quart", icon: "¼", example: "Un quart des élèves prend le bus.", detail: "6 von 24: ein Viertel." },
	{ label: "un sixième", icon: "⅙", example: "Seulement un sixième vient à pied.", detail: "4 von 24: ein Sechstel, Zahl + -ième." },
];

// ── Raconter dans le temps ────────────────────────────────────────────────
const nearTime: Step[] = [
	{ label: "venir de", icon: "", example: "Je viens de rentrer de l’école.", detail: "Gerade eben geschehen." },
	{ label: "être en train de", icon: "", example: "Elle est en train de corriger les fautes.", detail: "Genau jetzt im Gang." },
	{ label: "aller", icon: "", example: "Dans un instant, nous allons commencer le film.", detail: "Gleich in naher Zukunft." },
];
const pqp: TileStep[] = [
	{ label: "avoir", icon: "a", tiles: [["Nous", "p"], ["avions", "x"], ["préparé", "v"], ["les gâteaux.", ""]], detail: "Imparfait von avoir + Partizip." },
	{ label: "être", icon: "ê", tiles: [["Lucie", "p"], ["était", "x"], ["partie", "v"], ["tôt.", ""]], detail: "Imparfait von être + Angleichung an Lucie (-e)." },
	{ label: "reflexiv", icon: "se", tiles: [["Elle", "p"], ["s’", ""], ["était", "x"], ["lavé", "v"], ["les mains", "x"]], detail: "Reflexiv mit être; folgt ein direktes Objekt wie les mains, bleibt lavé unverändert (sonst: elle s’était lavée)." },
];
const before: Step[] = [
	{ label: "plus-que-parfait", icon: "", example: "Avant mon arrivée, le train était déjà parti.", detail: "Zuerst (Vorzeitigkeit): Der Zug fährt ab." },
	{ label: "passé composé", icon: "", example: "Ensuite, je suis arrivé à la gare.", detail: "Danach (Haupthandlung): Ich komme am Bahnhof an." },
	{ label: "imparfait", icon: "", example: "Pendant tout le trajet, il faisait très froid.", detail: "Hintergrund / Wetter während der ganzen Szene." },
];
const reflexive: TileStep[] = [
	{ label: "Bejaht", icon: "+", tiles: [["Claire", "p"], ["s’", ""], ["est", "x"], ["levée", "v"], ["tôt.", ""]], detail: "Kein direktes Objekt danach → Partizip an Claire angeglichen." },
	{ label: "Verneint", icon: "−", tiles: [["Je", "p"], ["ne", "x"], ["me", ""], ["suis", "x"], ["pas", "x"], ["ennuyé.", "v"]], detail: "ne … pas umschließen Reflexivpronomen und Hilfsverb." },
	{ label: "Mit Objekt", icon: "→", tiles: [["Elles", "p"], ["se", ""], ["sont", "x"], ["lavé", "v"], ["les mains.", "x"]], detail: "Folgt ein direktes Objekt (les mains), bleibt lavé unverändert." },
];
const agreement: TileStep[] = [
	{ label: "que + avoir", icon: "←", tiles: [["la lettre", "x"], ["que", ""], ["j’", "p"], ["ai", ""], ["écrite", "x"]], detail: "Rezeptiv erkennen: la lettre (f. Sg.) steht vor j’ai → -e." },
	{ label: "les + avoir", icon: "←", tiles: [["Ces BD, je", "p"], ["les", "x"], ["ai", ""], ["trouvées", "x"], ["ici.", ""]], detail: "les verweist auf ces BD (f. Pl.) vor ai → -es." },
	{ label: "Objekt danach", icon: "→", tiles: [["Nous", "p"], ["avons", ""], ["chanté", "v"], ["une chanson.", "x"]], detail: "Steht das Objekt nach dem Verb, bleibt das Partizip unverändert." },
];
const courir: Step[] = [
	{ label: "courir", icon: "🏃", example: "je cours · nous courons · elles courent · j’ai couru", detail: "Präsens immer mit einem r; Partizip couru." },
	{ label: "rire", icon: "😄", example: "je ris · nous rions · ils rient · j’ai ri", detail: "Partizip ri ohne -t." },
	{ label: "sourire", icon: "🙂", example: "il sourit · nous avons souri", detail: "Wie rire konjugiert." },
];
const croire: Step[] = [
	{ label: "croire", icon: "💭", example: "je crois · nous croyons · ils croient · j’ai cru", detail: "Bei nous und vous steht y vor der Endung." },
	{ label: "mourir", icon: "✝", example: "je meurs · nous mourons · ils meurent", detail: "Stammwechsel zu eu im betonten Stamm." },
	{ label: "passé composé", icon: "ê", example: "elle est morte · il est mort", detail: "mourir bildet die Vergangenheit mit être und Angleichung." },
];

const recitSvg = `<svg class="diagram-figure" viewBox="0 0 600 140" role="img" aria-label="Erzählaufbau: Figuren und Beziehung (Zoé und Lucas), plötzliche Wende mit Soudain, Schluss mit Finalement.">
	<g data-mark="0" class="diag-box"><rect x="14" y="18" width="210" height="96" rx="12"/><text x="119" y="48" text-anchor="middle" font-weight="700">Figuren &amp; Beziehung</text><text x="119" y="74" text-anchor="middle">Zoé (curieuse)</text><text x="119" y="96" text-anchor="middle">↔ frère Lucas (prudent)</text></g>
	<path d="M228 66 H252" class="diag-arrow"/>
	<g data-mark="1" class="diag-box"><rect x="256" y="18" width="160" height="96" rx="12"/><text x="336" y="54" text-anchor="middle" font-weight="700">Wende (P.C.)</text><text x="336" y="82" text-anchor="middle">« Soudain… »</text></g>
	<path d="M420 66 H444" class="diag-arrow"/>
	<g data-mark="2" class="diag-box"><rect x="448" y="18" width="138" height="96" rx="12"/><text x="517" y="54" text-anchor="middle" font-weight="700">Schluss</text><text x="517" y="82" text-anchor="middle">« Finalement… »</text></g>
</svg>`;
const recitSteps: Step[] = [
	{ label: "Charaktere", icon: "👥", example: "Zoé est curieuse ; son frère Lucas est plus prudent.", detail: "Eigenschaften und Beziehung der Protagonisten im Blick behalten." },
	{ label: "Wendepunkt", icon: "⚡", example: "Soudain, des pas ont résonné dans l’escalier.", detail: "Soudain leitet das neue Ereignis im passé composé ein." },
	{ label: "Abschluss", icon: "✓", example: "Finalement, les deux élèves sont sortis sans danger.", detail: "Finalement rundet die Handlung logisch ab." },
];

// ── Grand Est, villes et Québec ───────────────────────────────────────────
const cities: Step[] = [
	{ label: "Marseille", icon: "⚓", example: "Marseille est un grand port au bord de la Méditerranée.", detail: "Hafenstadt am Mittelmeer: Vielfalt durch Zuwanderung aus vielen Ländern." },
	{ label: "Lille", icon: "🏭", example: "Lille se situe dans le Nord, tout près de la Belgique.", detail: "Nordstadt nahe Belgien: geprägt durch früheren Bergbau und Textilindustrie." },
];
const quebec: Step[] = [
	{ label: "Québec", icon: "★", example: "La capitale de la province est la ville de Québec.", detail: "Die Hauptstadt der Partnerprovinz liegt am Saint-Laurent." },
	{ label: "Montréal", icon: "●", example: "Montréal est la plus grande ville francophone.", detail: "Größte Stadt der Provinz am selben Strom." },
	{ label: "Saint-Laurent", icon: "≈", example: "Le fleuve Saint-Laurent relie Montréal à l’Atlantique.", detail: "Der Fluss fließt nach Nordosten Richtung Atlantik." },
];
const meals: Step[] = [
	{ label: "morgens", icon: "🌅", example: "France : le petit-déjeuner · Québec : le déjeuner", detail: "Das Frühstück heißt in Québec le déjeuner." },
	{ label: "mittags", icon: "☀", example: "France : le déjeuner · Québec : le dîner", detail: "Das Mittagessen heißt in Québec le dîner." },
	{ label: "abends", icon: "🌙", example: "France : le dîner · Québec : le souper", detail: "Das Abendessen heißt in Québec le souper." },
];
const mediation: Step[] = [
	{ label: "Altstadt", icon: "🏛", example: "On fait une visite guidée du vieux centre.", detail: "Historische Altstadt umschreibst du mit le vieux centre." },
	{ label: "Donau", icon: "⛴", example: "On fait une promenade en bateau sur le Danube.", detail: "Die Donau hat im Französischen den Namen le Danube." },
	{ label: "Dom", icon: "⛪", example: "Le rendez-vous est devant le Dom, la cathédrale.", detail: "Deutsche Eigennamen erklärst du knapp." },
];
const crenels = (x: number, y: number, count: number, width: number) =>
	Array.from({ length: count }, (_, i) => `<rect x="${x + i * 2 * width}" y="${y - 14}" width="${width}" height="14"/>`).join("");
const castle = `<svg class="castle-figure" viewBox="0 0 600 300" role="img" aria-label="Burgskizze: hoher Hauptturm hinter einer Mauer mit Zinnen, davor ein Wassergraben mit heruntergelassener Zugbrücke am Tor.">
	<rect x="0" y="250" width="600" height="50" class="castle-water"/>
	<g data-mark="0" class="castle-part"><rect x="250" y="44" width="100" height="160"/>${crenels(250, 44, 3, 20)}<text x="300" y="20" text-anchor="middle">le donjon</text></g>
	<g data-mark="2" class="castle-part"><rect x="60" y="140" width="480" height="110"/>${crenels(60, 140, 12, 20)}<text x="76" y="176">le rempart</text></g>
	<g data-mark="1" class="castle-part"><rect x="270" y="186" width="60" height="64" class="castle-gate"/><path d="M270 250 H330 L346 294 H254 Z"/><text x="356" y="290">le pont-levis</text></g>
	<text x="470" y="276" class="castle-label">les douves</text>
</svg>`;
const castleSteps: Step[] = [
	{ label: "le donjon", icon: "♜", example: "Le seigneur habite dans le donjon.", detail: "Der höchste Wohnturm in der Mitte (nicht das Verlies!)." },
	{ label: "le pont-levis", icon: "⇡", example: "On passe sur le pont-levis au-dessus des douves.", detail: "Die Zugbrücke über dem Wassergraben." },
	{ label: "le rempart", icon: "▥", example: "Les gardes observent depuis le rempart.", detail: "Die äußere Wehrmauer mit Zinnen." },
];
const sportFeasts: Step[] = [
	{ label: "Mai / juin", icon: "", example: "Roland-Garros : tennis sur terre battue à Paris.", detail: "Großes Grand-Slam-Sandplatzturnier Ende Mai / Anfang Juni." },
	{ label: "21 juin", icon: "", example: "La Fête de la musique : concerts gratuits dans la rue.", detail: "Am 21. Juni musizieren Profis und Amateure überall draußen." },
	{ label: "Juillet", icon: "", example: "La Tour de France et le maillot jaune.", detail: "Berühmtes Radrennen quer durch Regionen bis Paris." },
];
const newsCard = `<div class="news-card" lang="fr" aria-hidden="true"><p class="news-title" data-mark="0">TITRE : Un fait réel et vérifié</p><p data-mark="1">Chapeau : Qui ? Quoi ? Où ? Quand ? en deux phrases claires.</p><p class="small" data-mark="2">Source : Nom du site officiel consulté</p></div>`;
const newsSteps: Step[] = [
	{ label: "Titel", icon: "▤", example: "Un titre court qui annonce le sujet.", detail: "Die Schlagzeile benennt knapp das Thema." },
	{ label: "Vorspann", icon: "?", example: "Qui ? Quoi ? Où ? Quand ?", detail: "Die ersten Sätze beantworten sofort die Grundfragen." },
	{ label: "Quelle", icon: "✓", example: "Vérifier une source officielle et fiable.", detail: "Reale Ereignisse immer selbst prüfen und belegen." },
];

// ── Médias, langue et méthodes ────────────────────────────────────────────
const mediaSvg = `<svg class="diagram-figure" viewBox="0 0 600 135" role="img" aria-label="Medienbereiche: Musik, Bücher und Jugendzeitschriften, Film und TV.">
	<g data-mark="0" class="diag-box"><rect x="14" y="20" width="174" height="86" rx="12"/><text x="101" y="54" text-anchor="middle" font-weight="700">Musique</text><text x="101" y="78" text-anchor="middle">chansons · rythme</text></g>
	<g data-mark="1" class="diag-box"><rect x="208" y="20" width="174" height="86" rx="12"/><text x="295" y="54" text-anchor="middle" font-weight="700">Presse &amp; livres</text><text x="295" y="78" text-anchor="middle">revue · roman · BD</text></g>
	<g data-mark="2" class="diag-box"><rect x="402" y="20" width="184" height="86" rx="12"/><text x="494" y="54" text-anchor="middle" font-weight="700">Écrans &amp; TV</text><text x="494" y="78" text-anchor="middle">film · documentaire</text></g>
</svg>`;
const mediaSteps: Step[] = [
	{ label: "Musique", icon: "🎵", example: "J’adore les chansons francophones entraînantes.", detail: "Nach adorer steht der bestimmte Artikel: les chansons." },
	{ label: "Revue & livre", icon: "📖", example: "Elle lit une revue pour les jeunes.", detail: "Jugendzeitschriften und Romane als Lesestoff." },
	{ label: "Film & TV", icon: "🎬", example: "Je préfère un documentaire passionnant.", detail: "Mit Bewertungsadjektiven wie passionnant begründen." },
];

const scale = `<div class="register-scale" aria-hidden="true"><span class="scale-end">familier</span><span class="scale-bar"><i data-mark="0"></i><i data-mark="1"></i><i data-mark="2"></i></span><span class="scale-end">standard, höflich</span></div>`;
const registers: Step[] = [
	{ label: "familier", icon: "😎", example: "« T’as lu ce bouquin ? »", detail: "Unter engen Freunden – in offiziellen Situationen vermeiden." },
	{ label: "standard", icon: "🙂", example: "« Tu as lu ce livre ? »", detail: "Vollständige Formen: passt fast immer." },
	{ label: "höflich", icon: "🎩", example: "« Avez-vous lu cet article ? »", detail: "Für Erwachsene, Lehrkräfte und Gastfamilien." },
];

const chatSteps: Step[] = [
	{ label: "Netiquette", icon: "✉", example: "« Salut à tous ! Merci pour vos idées. »", detail: "Höflich grüßen und andere Meinungen respektieren." },
	{ label: "Datenschutz", icon: "🔒", example: "Ne publions pas d’adresses privées ni de photos sans accord.", detail: "Keine privaten Daten im offenen Chat teilen." },
	{ label: "Rap & Reim", icon: "🎤", example: "Sur mon vélo, j’écoute une chanson avant la leçon.", detail: "Kurze Zeilen mit Rhythmus und Reim." },
];

const talkSvg = `<svg class="diagram-figure" viewBox="0 0 600 135" role="img" aria-label="Aufbau eines Mini-Vortrags: Einstieg, Gliederung mit D'abord und Ensuite, Abschluss mit Dank.">
	<g data-mark="0" class="diag-box"><rect x="14" y="20" width="174" height="86" rx="12"/><text x="101" y="54" text-anchor="middle" font-weight="700">1. Einstieg</text><text x="101" y="78" text-anchor="middle">Je vais présenter…</text></g>
	<path d="M192 63 H216" class="diag-arrow"/>
	<g data-mark="1" class="diag-box"><rect x="220" y="20" width="166" height="86" rx="12"/><text x="303" y="54" text-anchor="middle" font-weight="700">2. Hauptteil</text><text x="303" y="78" text-anchor="middle">D’abord · Ensuite</text></g>
	<path d="M390 63 H414" class="diag-arrow"/>
	<g data-mark="2" class="diag-box"><rect x="418" y="20" width="168" height="86" rx="12"/><text x="502" y="54" text-anchor="middle" font-weight="700">3. Schluss</text><text x="502" y="78" text-anchor="middle">Merci ! Questions ?</text></g>
</svg>`;
const talk: Step[] = [
	{ label: "Einleitung", icon: "1", example: "Aujourd’hui, je vais vous présenter le château fort.", detail: "Das Thema klar ankündigen und nur Stichpunkte auf der Karte nutzen." },
	{ label: "Hauptteil", icon: "2", example: "D’abord, je parle des remparts ; ensuite, du donjon.", detail: "Mit D’abord, Ensuite, Enfin verständlich gliedern." },
	{ label: "Schluss", icon: "3", example: "Merci de votre attention ! Avez-vous des questions ?", detail: "Danken und Fragen des Publikums einladen." },
];

const words: TileStep[] = [
	{ label: "Präfix re-", icon: "↺", tiles: [["re", "x"], ["lire", ""]], detail: "re- bedeutet „noch einmal“: relire." },
	{ label: "Präfix im-", icon: "≠", tiles: [["im", "x"], ["possible", ""]], detail: "in- / im- verneint das Wort: unmöglich." },
	{ label: "Suffix -eur", icon: "👤", tiles: [["act", ""], ["eur", "x"]], detail: "-eur oder -euse bildet die handelnde Person." },
];

const paraphrase: Step[] = [
	{ label: "Person", icon: "👤", example: "C’est une personne qui soigne les malades.", detail: "le médecin: qui für die Person als Subjekt." },
	{ label: "Gegenstand", icon: "☂", example: "C’est un objet qu’on utilise quand il pleut.", detail: "le parapluie: qu’ für das Objekt." },
	{ label: "Ort", icon: "⌂", example: "C’est un endroit où on achète du pain.", detail: "la boulangerie: où für den Ort." },
];

const dictionary = `<div class="dict-card" lang="fr" aria-hidden="true"><strong>glace</strong> <span data-mark="0">[glas]</span> <em data-mark="1">n. f.</em><ol data-mark="2"><li lang="de">Eis (gefrorenes Wasser) : <span lang="fr">patiner sur la glace</span></li><li lang="de">(Speise-)Eis : <span lang="fr">une glace à la vanille</span></li><li lang="de">Spiegel : <span lang="fr">se regarder dans la glace</span></li></ol></div>`;
const dictSteps: Step[] = [
	{ label: "Lautschrift", icon: "[ ]", example: "[glas]", detail: "Die IPA-Zeichen zeigen die genaue Aussprache." },
	{ label: "Wortart", icon: "n. f.", example: "nom féminin : la glace / une glace", detail: "n. f. verrät dir Geschlecht und Artikel." },
	{ label: "Bedeutung", icon: "1 2 3", example: "une glace à la vanille → Speiseeis (Nr. 2)", detail: "Beispielsätze helfen gegen blindes Raten." },
];

const sounds: TileStep[] = [
	{ label: "solennel", icon: "[a]", tiles: [["sol", ""], ["enn", "x"], ["el", ""], ["→", ""], ["[sɔ.la.nɛl]", "v"]], detail: "Ausnahme: -enn- klingt hier wie kurzes [a] (wie in femme)." },
	{ label: "suspense", icon: "[s]", tiles: [["suspen", ""], ["se", "x"], ["→", ""], ["[sys.pɛns]", "v"]], detail: "Das letzte s bleibt hörbar!" },
	{ label: "le but", icon: "[t]", tiles: [["un bu", ""], ["t", "x"], ["!", ""], ["→", ""], ["[byt]", "v"]], detail: "Betont am Satzende spricht man das -t meist mit [byt]." },
];

const valences: TileStep[] = [
	{ label: "aider (ohne à)", icon: "≠", tiles: [["jemandem helfen", ""], ["→", ""], ["aider", "v"], ["mon père", "x"]], detail: "Deutsch Dativ, Französisch direktes Objekt: je l’aide." },
	{ label: "téléphoner à", icon: "≠", tiles: [["jemanden anrufen", ""], ["→", ""], ["téléphoner", "v"], ["à sa tante", "x"]], detail: "Deutsch Akkusativ, Französisch mit à: je lui téléphone." },
	{ label: "jouer de / à", icon: "♪", tiles: [["Gitarre spielen", ""], ["→", ""], ["jouer", "v"], ["de la guitare", "x"]], detail: "Instrumente mit de, Sportarten und Spiele mit à." },
];

export function renderExplorer(lesson: Lesson): string {
	const slug = lesson.id.split("-").slice(2).join("-");
	switch (slug) {
		case "voyage": return stepExplorer("Anzeigetafel · Départs", voyageSteps, "board-explorer", board);
		case "podcast": return stepExplorer("Podcast · Frage, Füllwort und Antwort", podcast, "", podcastSvg);
		case "echange": return stepExplorer("Austauschprogramme des DFJW", exchange, "", echangeSvg);
		case "invitation": return timeline("Einladung um 19:30 Uhr · Wann klingelst du?", invitation, ["früher", "später"]);
		case "conflits": return stepExplorer("Konflikte ruhig lösen · drei Schritte", conflits, "", conflitsSvg);
		case "inversion": return tileExplorer("Wortstellung · drei Arten zu fragen", inversion);
		case "lequel": return tileExplorer("Welcher? · quel + Nomen wird lequel", lequel);
		case "mode": return stepExplorer("Wortfeld Mode und Schule", modeSteps, "", modeSvg);
		case "pays": return stepExplorer("Länder · en, au oder aux?", countries, "", paysSvg);
		case "adverbes": return tileExplorer("Adverbwerkstatt · vom Adjektiv zum Adverb", adverbs);
		case "emment": return tileExplorer("Endungen · -emment, -amment, -ément", emment);
		case "plus-vite": return stepExplorer("Zeitfahren (10 km) · Vergleiche die Balken", compare, "race-explorer", race);
		case "emplois-adverbes": return tileExplorer("Satzstellung häufiger Adverbien", emplois);
		case "personne-rien": return tileExplorer("Verneinung · Wo steht was?", negation);
		case "mise-en-relief": return tileExplorer("Hervorheben · der Rahmen c’est … qui / que", relief);
		case "statistiques": return stepExplorer("Umfrage in einer 4e · 24 Schülerinnen und Schüler", fractions, "pie-explorer", pie());
		case "venir-de": return timeline("Zeitleiste · gerade eben, gerade jetzt, gleich", nearTime, ["vorher", "nachher"]);
		case "plus-que-parfait": return tileExplorer("Bauplan des plus-que-parfait", pqp);
		case "avant-apres": return timeline("Zeitleiste · Was war zuerst?", before, ["früher", "jetzt"]);
		case "pronominaux-passe": return tileExplorer("Reflexive Verben in der Vergangenheit", reflexive);
		case "accord-avoir": return tileExplorer("Angleichung nach avoir · Wo steht das Objekt?", agreement);
		case "courir-rire": return stepExplorer("Verbkarten · courir, rire, sourire", courir);
		case "croire-mourir": return stepExplorer("Verbkarten · croire und mourir", croire);
		case "recit": return stepExplorer("Figuren, Beziehung & Erzählbogen", recitSteps, "", recitSvg);
		case "grand-est": return renderGrandEstMap();
		case "marseille-lille": return stepExplorer("Zwei Großstädte · Wähle eine Stadt", cities, "map-explorer", renderCitiesMap());
		case "quebec": return stepExplorer("Québec auf der Lernskizze · Wähle einen Ort", quebec, "map-explorer", renderQuebecMap());
		case "quebecois": return stepExplorer("Mahlzeiten · Frankreich und Québec", meals);
		case "programme": return stepExplorer("Sprachmittlung · Deutsch → Französisch", mediation);
		case "chateau": return stepExplorer("Burgskizze · Wähle einen Teil", castleSteps, "castle-explorer", castle);
		case "sport-fetes": return timeline("Fest- und Sportkalender · Mai bis Juli", sportFeasts, ["Mai / Juni", "Juli"]);
		case "actualite": return stepExplorer("Aufbau Schülerzeitung · Wähle einen Teil", newsSteps, "news-explorer", newsCard);
		case "musique-medias": return stepExplorer("Musik & Medien · Wähle einen Bereich", mediaSteps, "", mediaSvg);
		case "registre": return stepExplorer("Sprachebenen · Wähle eine Stufe", registers, "scale-explorer", scale);
		case "chat-rap": return stepExplorer("Forum, Netiquette & Rap", chatSteps);
		case "expose": return stepExplorer("Mini-Vortrag · drei Teile", talk, "", talkSvg);
		case "mots": return tileExplorer("Wortbausteine", words);
		case "paraphrase": return stepExplorer("Umschreiben · Wähle ein Muster", paraphrase);
		case "outils": return stepExplorer("Wörterbucheintrag · Wähle einen Teil", dictSteps, "dict-explorer", dictionary);
		case "sons": return tileExplorer("Schreibung und IPA-Lautschrift", sounds);
		case "valences": return tileExplorer("Verbvalenzen · Deutsch und Französisch", valences);
		default: return "";
	}
}

export function bindExplorers(container: HTMLElement): void {
	for (const explorer of container.querySelectorAll<HTMLElement>("[data-explorer]")) {
		const steps = explorer.querySelectorAll<HTMLButtonElement>("[data-step]");
		const shown = explorer.querySelectorAll<HTMLElement>("[data-step-panel]");
		for (const button of steps) {
			button.addEventListener("click", () => {
				for (const step of steps) step.setAttribute("aria-pressed", String(step === button));
				for (const panel of shown) panel.hidden = panel.dataset.stepPanel !== button.dataset.step;
			});
		}
	}
}
