import { R } from "../data/rechtsstand";
import { arrow, badge, type FigureDef, FILL, glyph, hotspot, lines, person, svg, type Tone } from "./kit";

/** Four ways to deal with Gerda's ladder. The steps 0 to 4 show a direction, nothing was measured. */
export const FREEDOM_STEPS: readonly {
  readonly name: readonly string[];
  readonly freedom: number;
  readonly danger: number;
  readonly rows: readonly string[];
  readonly tone: Tone;
}[] = [
  { name: ["Nichts", "sagen"], freedom: 4, danger: 4, rows: ["Gerda ahnt nichts", "von deiner Sorge."], tone: "a" },
  { name: ["Offen", "ansprechen"], freedom: 4, danger: 3, rows: ["Gerda weiß Bescheid", "und wählt selbst."], tone: "b" },
  { name: ["Zusammen", "anpassen"], freedom: 4, danger: 1, rows: ["Standfeste Leiter,", "putzen nicht allein."], tone: "ok" },
  { name: ["Heimlich", "wegnehmen"], freedom: 1, danger: 1, rows: ["Das Vertrauen", "leidet mit."], tone: "warn" },
];

const BRICKS: readonly { readonly name: string; readonly say: readonly string[]; readonly avoid: readonly string[]; readonly tone: Tone }[] = [
  { name: "Anlass", say: ["„Mir ist aufgefallen,", "dass die Wäsche", "im Flur steht.“"], avoid: ["„So geht das", "nicht weiter.“"], tone: "a" },
  { name: "Frage", say: ["„Wie kommst du", "im Moment damit", "zurecht?“"], avoid: ["„Du schaffst das", "doch nicht mehr.“"], tone: "b" },
  { name: "Zwei Wege", say: ["„Lieferdienst, oder", "einmal pro Woche", "eine Hilfe?“"], avoid: ["„Ich bestelle dir", "jetzt jemanden.“"], tone: "c" },
  { name: "Zeit", say: ["„Überleg in Ruhe.", "Ich frage am Sonntag", "noch einmal.“"], avoid: ["„Entscheide dich", "jetzt sofort.“"], tone: "ok" },
];

const strokes = (x: number, y: number, color: string, body: string): string =>
  `<g transform="translate(${x} ${y})" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${body}</g>`;
const CAR = '<path d="M-17 5V-1L-12 -3L-7 -10H7L12 -3L17 -1V5ZM-12 -3H12"/><circle cx="-9" cy="6" r="3.6"/><circle cx="9" cy="6" r="3.6"/>';
/** What replaces a trip: a car with a sign on the roof, people sharing a ride, a parcel, a bus. */
const WAY_ICONS = {
  taxi: (x: number, y: number, color: string) => strokes(x, y + 3, color, `${CAR}<path d="M-5 -10V-15H5V-10"/>`),
  ride: (x: number, y: number, color: string) => glyph("people", x, y, color),
  box: (x: number, y: number, color: string) => strokes(x, y, color, '<path d="M-14 -7L0 -13L14 -7V9L0 15L-14 9ZM-14 -7L0 -1L14 -7M0 -1V15"/>'),
  bus: (x: number, y: number, color: string) => strokes(x, y, color, '<path d="M-17 -11H17V8H-17ZM-17 -1H17M-6 -11V-1M6 -11V-1"/><circle cx="-9" cy="10" r="3.6"/><circle cx="9" cy="10" r="3.6"/>'),
} as const;

/** Walter's week: which trips the car made and what can replace them. */
export const TRIPS: readonly { readonly day: number; readonly trip: string; readonly way: readonly string[]; readonly icon: keyof typeof WAY_ICONS; readonly tone: Tone }[] = [
  { day: 1, trip: "Facharzt", way: ["Taxi"], icon: "taxi", tone: "a" },
  { day: 2, trip: "Chor", way: ["Mitfahren"], icon: "ride", tone: "b" },
  { day: 4, trip: "Einkauf", way: ["Lieferung"], icon: "box", tone: "c" },
  { day: 6, trip: "Friedhof", way: ["Bus"], icon: "bus", tone: "ok" },
];
const DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] as const;

const steps = (x: number, y: number, count: number, color: string, kind: string): string =>
  [0, 1, 2, 3].map((k) => `<rect ${k < count ? `data-step="${kind}"` : ""} x="${x + k * 34}" y="${y}" width="30" height="13" rx="3" ${k < count ? `fill="${color}"` : 'class="svg-track"'}/>`).join("");

export const LB2_FIGURES: Readonly<Record<string, FigureDef>> = {
  "freedom-scale": {
    id: "freedom-scale",
    title: "Vier Wege, mit Gerdas Leiter umzugehen",
    caption: "Jeder Weg hat Folgen auf beiden Seiten. Die Kästchen zeigen nur die Richtung, gemessen ist hier nichts.",
    ariaLabel: "Vier Wege zwischen Freiheit und Eingriff",
    parts: [
      { id: "silent", label: "Nichts sagen", subtitle: "Volle Freiheit, volle Gefahr", detail: "Gerda macht weiter wie bisher. Das ist erlaubt, aber Gerda erfährt nicht, was dich beschäftigt, und kann nichts ändern." },
      { id: "talk", label: "Offen ansprechen", subtitle: "Gerda entscheidet mit mehr Wissen", detail: "Du sagst, was dir Sorgen macht, und fragst, wie Gerda es sieht. Vielleicht kennt Gerda die Gefahr längst, vielleicht auch nicht." },
      { id: "adapt", label: "Zusammen anpassen", subtitle: "Weniger Gefahr, fast nichts verloren", detail: "Eine standfeste Leiter mit Haltebügel, putzen nur, wenn jemand im Haus ist. Gerda behält die Arbeit. Meist ist das der beste kleine Schritt." },
      { id: "secret", label: "Heimlich wegnehmen", subtitle: "Diese Gefahr sinkt, der Preis ist hoch", detail: "Gerda steigt nicht mehr auf diese Leiter, vielleicht aber auf einen Stuhl. Und beim nächsten Problem erzählt Gerda dir weniger." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: FREEDOM_STEPS.map((s) => `${s.name.join(" ")}: Freiheit ${s.freedom} von 4, Sturzgefahr ${s.danger} von 4`).join(". "), height: 300 },
        `<text x="18" y="30" class="svg-small-strong">Gerda bestimmt</text><text x="702" y="30" text-anchor="end" class="svg-small-strong">Andere bestimmen</text>
        ${arrow(130, 26, 574, 26, "var(--muted)", 2.4)}
        ${FREEDOM_STEPS.map((s, i) => {
          const x = 16 + i * 173.5;
          return `<g ${hotspot("freedom-scale", i, sel, `${s.name.join(" ")}: Freiheit ${s.freedom} von 4, Sturzgefahr ${s.danger} von 4`)}><rect x="${x}" y="48" width="167" height="236" rx="12" class="svg-card"/>
            ${badge(x + 28, 78, i + 1, s.tone)}${lines(x + 48, 74, s.name, "svg-small-strong", "start", 16)}
            <text x="${x + 16}" y="116" class="svg-sub">Gerdas Freiheit</text>${steps(x + 16, 126, s.freedom, "var(--viz-b)", "freedom")}
            <text x="${x + 16}" y="170" class="svg-sub">Sturzgefahr</text>${steps(x + 16, 180, s.danger, "var(--warn)", "danger")}
            <line x1="${x + 16}" y1="212" x2="${x + 151}" y2="212" class="svg-grid"/>
            ${lines(x + 16, 238, s.rows, "svg-tiny", "start", 18)}</g>`;
        }).join("")}`,
      ),
  },
  "offer-bricks": {
    id: "offer-bricks",
    title: "Vier Bausteine für den Anfang",
    caption: "Oben steht ein möglicher Satz für Kim und Walter, unten einer, der Druck macht. Kein Satz überzeugt sicher.",
    ariaLabel: "Anlass, Frage, zwei Wege und Zeit",
    parts: [
      { id: "reason", label: "Anlass", subtitle: "Sag, was du gesehen hast", detail: "Beschreib eine Beobachtung und bleib bei dir: „Mir ist aufgefallen …“, „Das beschäftigt mich.“ Ein Urteil über Walter gehört nicht hinein." },
      { id: "question", label: "Frage", subtitle: "Frag offen und hör zu", detail: "„Wie kommst du damit zurecht?“ oder „Was wünschst du dir?“ Vielleicht stört Walter die Wäsche gar nicht, sondern das Tragen in den Keller." },
      { id: "choice", label: "Zwei Wege", subtitle: "Biete eine echte Wahl an", detail: "Beide Möglichkeiten müssen für dich in Ordnung sein. Kleine Schritte sind leichter anzunehmen: einmal in der Woche statt jeden Tag." },
      { id: "time", label: "Zeit", subtitle: "Lass das Nein stehen", detail: "Walter darf ablehnen und nachdenken. Mach einen neuen Termin aus und halte ihn ein. Bis dahin legst du nicht nach." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: BRICKS.map((b) => `${b.name}: ${b.say.join(" ")} statt ${b.avoid.join(" ")}`).join(". "), height: 296 },
        BRICKS.map((b, i) => {
          const x = 16 + i * 173.5;
          return `<g ${hotspot("offer-bricks", i, sel, `${b.name}: ${b.say.join(" ")}`)}><rect x="${x}" y="16" width="167" height="264" rx="12" class="svg-card"/>
            <rect x="${x + 12}" y="28" width="143" height="34" rx="7" fill="${FILL[b.tone]}" opacity="0.2"/>
            ${badge(x + 32, 45, i + 1, b.tone)}<text x="${x + 52}" y="49.5" class="svg-label">${b.name}</text>
            <circle cx="${x + 24}" cy="86" r="8" fill="${FILL.ok}"/><text x="${x + 24}" y="90" text-anchor="middle" class="svg-on-fill">✓</text>
            <text x="${x + 38}" y="90.5" class="svg-sub">zum Beispiel</text>
            ${lines(x + 16, 114, b.say, "svg-tiny", "start", 18)}
            <line x1="${x + 16}" y1="176" x2="${x + 151}" y2="176" class="svg-grid"/>
            <circle cx="${x + 24}" cy="200" r="8" fill="${FILL.warn}"/><text x="${x + 24}" y="204" text-anchor="middle" class="svg-on-fill">✕</text>
            <text x="${x + 38}" y="204.5" class="svg-sub">macht Druck</text>
            ${lines(x + 16, 228, b.avoid, "svg-tiny", "start", 18)}</g>`;
        }).join(""),
      ),
  },
  "two-answers": {
    id: "two-answers",
    title: "Zwei Antworten auf denselben Satz",
    caption: "Beide Antworten sind ehrlich. Nur eine nimmt auf, was Mehmet gerade fühlt.",
    ariaLabel: "Mehmets Satz und zwei Antworten",
    parts: [
      { id: "sentence", label: "Mehmets Satz", subtitle: "Was steckt dahinter?", detail: "Vielleicht Hunger, vielleicht Sehnsucht, vielleicht eine Pflicht von früher. Für Mehmet ist der Satz wahr. Deshalb lohnt sich die Frage nach dem Gefühl." },
      { id: "correct", label: "Berichtigen", subtitle: "Richtig, aber es hilft nicht weiter", detail: "Mehmet kann die Berichtigung nicht festhalten. Zurück bleibt das Gefühl, etwas falsch gemacht zu haben, und oft beginnt ein Streit." },
      { id: "feeling", label: "Gefühl aufnehmen", subtitle: "Ein Gespräch über die Mutter", detail: "Die Frage behauptet nichts Falsches und lädt zum Erzählen ein. Mehmet merkt: Jemand hört mir zu." },
      { id: "lead", label: "Weiterführen", subtitle: "Etwas anbieten, das jetzt geht", detail: "Danach kommt ein kleiner Schritt in die Gegenwart: Tisch decken, Suppe wärmen, Jacke aufhängen. Oft wird es ruhiger, manchmal nicht." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Mehmet sagt: Ich muss los, meine Mutter wartet mit dem Essen. Berichtigen führt oft zu Streit. Das Gefühl aufnehmen führt zu einem Gespräch und dann zu einem Schritt, der jetzt geht", height: 318 },
        `<g ${hotspot("two-answers", 0, sel, "Mehmets Satz: Meine Mutter wartet mit dem Essen")}><rect x="196" y="14" width="328" height="66" rx="14" class="svg-card"/>
          ${person(226, 70, 44, "var(--accent)")}${badge(262, 36, 1, "a")}<text x="282" y="40.5" class="svg-small-strong">Mehmet</text>
          <text x="252" y="65" class="svg-tiny">„Meine Mutter wartet mit dem Essen.“</text></g>
        ${arrow(290, 84, 190, 114)}${arrow(430, 84, 530, 114)}
        <g ${hotspot("two-answers", 1, sel, "Berichtigen: Deine Mutter ist doch lange tot")}><rect x="16" y="118" width="336" height="80" rx="12" class="svg-card"/>
          ${badge(40, 143, 2, "warn")}<text x="60" y="147.5" class="svg-small-strong">Berichtigen</text>
          <text x="32" y="178" class="svg-tiny">„Deine Mutter ist doch lange tot.“</text></g>
        <g ${hotspot("two-answers", 2, sel, "Gefühl aufnehmen: Deine Mutter kocht wohl sehr gut?")}><rect x="368" y="118" width="336" height="80" rx="12" class="svg-card"/>
          ${badge(392, 143, 3, "ok")}<text x="412" y="147.5" class="svg-small-strong">Gefühl aufnehmen</text>
          <text x="384" y="178" class="svg-tiny">„Deine Mutter kocht wohl sehr gut?“</text></g>
        ${arrow(184, 202, 184, 226)}${arrow(536, 202, 536, 226)}
        <rect x="16" y="230" width="336" height="72" rx="12" class="svg-warn-fill" opacity="0.16"/>
        ${glyph("choice", 46, 266, "var(--warn)")}${lines(74, 262, ["Oft: Widerspruch, Scham oder Streit.", "Die Jacke bleibt an."], "svg-tiny", "start", 19)}
        <g ${hotspot("two-answers", 3, sel, "Weiterführen: Komm, wir decken den Tisch")}><rect x="368" y="230" width="336" height="72" rx="12" class="svg-card"/>
          ${badge(392, 254, 4, "ok")}<text x="412" y="258.5" class="svg-small-strong">Weiterführen</text>
          <text x="384" y="286" class="svg-tiny">„Komm, wir decken den Tisch.“</text>${glyph("cup", 672, 266, "var(--success)")}</g>`,
      ),
  },
  "trip-week": {
    id: "trip-week",
    title: "Walters Woche ohne eigenes Auto",
    caption: "Oben die Wege, die bisher das Auto erledigt hat, unten ein möglicher Ersatz. Walter sucht mit aus.",
    ariaLabel: "Vier Wege der Woche und ihr Ersatz",
    parts: [
      { id: "doctor", label: "Facharzt", subtitle: "Taxi in die Kreisstadt", detail: "Selten, aber wichtig. Das Geld für Steuer, Versicherung und Benzin fällt weg und reicht für manche Taxifahrt. Rechnet es zusammen aus." },
      { id: "choir", label: "Chor", subtitle: "Mit jemandem mitfahren", detail: "Eine Fahrgemeinschaft hält auch die Verabredung am Leben. Am besten fragt Walter selbst, wer sowieso vorbeikommt." },
      { id: "shopping", label: "Einkauf", subtitle: "Liefern lassen", detail: "Viele Märkte liefern bis an die Tür. Die Liste schreibt Walter. Kleine Einkäufe zu Fuß bleiben, wenn der Weg passt." },
      { id: "grave", label: "Friedhof", subtitle: "Bus, bei Regen Taxi", detail: "Fahrt die Strecke das erste Mal zusammen. Dann kennt Walter Haltestelle, Uhrzeit und Rückweg." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: TRIPS.map((t) => `${DAYS[t.day]}: ${t.trip}, Ersatz ${t.way.join(" ")}`).join("; "), height: 312 },
        `${DAYS.map((d, i) => {
          const x = 16 + i * 98.6;
          const free = !TRIPS.some((t) => t.day === i);
          return `<text x="${x + 46}" y="32" text-anchor="middle" class="svg-label">${d}</text>${free ? `<rect x="${x}" y="44" width="92" height="230" rx="10" fill="none" stroke="var(--line)" stroke-dasharray="4 5"/><text x="${x + 46}" y="163" text-anchor="middle" class="svg-sub">frei</text>` : ""}`;
        }).join("")}
        ${TRIPS.map((t, i) => {
          const x = 16 + t.day * 98.6;
          return `<g ${hotspot("trip-week", i, sel, `${DAYS[t.day]}: ${t.trip}, Ersatz ${t.way.join(" ")}`)}><rect x="${x}" y="44" width="92" height="230" rx="10" class="svg-card"/>
            ${strokes(x + 46, 76, "var(--muted)", CAR)}<text x="${x + 46}" y="108" text-anchor="middle" class="svg-small-strong">${t.trip}</text>
            ${arrow(x + 46, 120, x + 46, 156, FILL[t.tone], 3)}
            <rect x="${x + 7}" y="166" width="78" height="96" rx="8" fill="${FILL[t.tone]}" opacity="0.2"/>
            ${WAY_ICONS[t.icon](x + 46, 196, FILL[t.tone])}${lines(x + 46, 240, t.way, "svg-small-strong", "middle")}</g>`;
        }).join("")}
        <text x="360" y="298" text-anchor="middle" class="svg-sub">Unmittelbare Gefahr auf der Straße: ${R.polizei}</text>`,
      ),
  },
};
