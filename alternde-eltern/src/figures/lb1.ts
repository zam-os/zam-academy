import { R } from "../data/rechtsstand";
import { arrow, badge, type FigureDef, FILL, glyph, hotspot, lines, person, svg, type Tone } from "./kit";

/** Hours on a logarithmic axis: one minute at the left, ten years at the right. */
const HOUR = 1;
const MINUTE = HOUR / 60;
const DAY = 24 * HOUR;
const YEAR = 365.25 * DAY;
const AXIS_X0 = 172;
const AXIS_X1 = 696;
const AXIS_FROM = Math.log10(MINUTE);
const AXIS_TO = Math.log10(10 * YEAR);
export const tempoX = (hours: number): number =>
  AXIS_X0 + ((Math.log10(hours) - AXIS_FROM) / (AXIS_TO - AXIS_FROM)) * (AXIS_X1 - AXIS_X0);

/** How long the first signs take to build up; rough ranges for learning, not limits for a diagnosis. */
export const TEMPO_ROWS: readonly { readonly id: string; readonly name: string; readonly from: number; readonly to: number; readonly tone: Tone; readonly text: string }[] = [
  { id: "stroke", name: "Schlaganfall, TIA", from: MINUTE, to: HOUR, tone: "warn", text: "schlagartig" },
  { id: "delir", name: "Delir", from: HOUR, to: 3 * DAY, tone: "warn", text: "Stunden bis Tage" },
  { id: "depression", name: "Depression", from: 14 * DAY, to: YEAR, tone: "b", text: "Wochen bis Monate" },
  { id: "dementia", name: "Demenz", from: 90 * DAY, to: 10 * YEAR, tone: "a", text: "Monate bis Jahre" },
];
const TICKS: readonly (readonly [string, number])[] = [
  ["Minute", MINUTE],
  ["Stunde", HOUR],
  ["Tag", DAY],
  ["Monat", 30 * DAY],
  ["Jahr", YEAR],
  ["10 Jahre", 10 * YEAR],
];

const SHEET_ROWS: readonly { readonly name: string; readonly good: readonly string[]; readonly vague: string }[] = [
  { name: "Wann?", good: ["Dienstag, 3. November, abends"], vague: "„neulich“" },
  { name: "Was genau?", good: ["Herd an, Küche leer,", "Walter saß vor dem Fernseher"], vague: "„war durcheinander“" },
  { name: "Wie oft?", good: ["Zum zweiten Mal,", "zuerst am 20. Oktober"], vague: "„öfter mal“" },
  { name: "Was war anders?", good: ["Seit Montag erkältet,", "neue Tablette am Abend"], vague: "„nichts Besonderes“" },
];

/** Steps of background noise in a conversation; a drawing of the principle, no measured values. */
export const NOISE: readonly { readonly name: string; readonly rows: readonly string[]; readonly people: number; readonly noise: number }[] = [
  { name: "Fest mit Musik", rows: ["viele Stimmen,", "laute Musik"], people: 5, noise: 4 },
  { name: "Fernseher an", rows: ["zwei Gespräche", "gleichzeitig"], people: 4, noise: 3 },
  { name: "Radio aus", rows: ["eine Person", "spricht"], people: 3, noise: 1 },
  { name: "Zu zweit", rows: ["zugewandt,", "gutes Licht"], people: 2, noise: 0.5 },
];
const VOICE = 3;
const NOISE_PX = 26;
const NOISE_BASE = 236;

export const LB1_FIGURES: Readonly<Record<string, FigureDef>> = {
  "tempo-axis": {
    id: "tempo-axis",
    title: "Das Tempo verrät, wie eilig es ist",
    caption: "Die Zeitachse ist gestaucht: Jeder Schritt nach rechts steht für ein Vielfaches der Zeit davor. Die Balken zeigen grob, wie lange sich eine Veränderung aufbaut.",
    ariaLabel: "Vier Ursachen und ihr Tempo",
    parts: [
      {
        id: "stroke",
        label: "Schlaganfall, TIA",
        subtitle: "von einem Moment auf den anderen",
        detail: `Schwäche auf einer Seite, ein hängender Mundwinkel, fehlende Worte oder schlechtes Sehen kommen schlagartig. Ruf die ${R.notruf}, auch wenn es nach Minuten wieder vergeht.`,
      },
      {
        id: "delir",
        label: "Delir",
        subtitle: "in Stunden bis Tagen",
        detail: `Heute Vormittag war alles wie immer, am Abend ist jemand verwirrt oder ungewohnt still. Das ist zu Hause ein Fall für die ${R.notruf}, in der Klinik für das Personal.`,
      },
      {
        id: "depression",
        label: "Depression",
        subtitle: "über Wochen",
        detail: "Rückzug, Schlafprobleme, Schmerzen oder fehlende Freude halten über zwei Wochen an. Das gehört in die Hausarztpraxis, und es lässt sich behandeln.",
      },
      {
        id: "dementia",
        label: "Demenz",
        subtitle: "über Monate und Jahre",
        detail: "Gedächtnis und Alltag verändern sich langsam. Datierte Beobachtungen helfen in der Praxis. Wird jemand mit Demenz plötzlich verwirrter als sonst, ist auch das ein Notfall.",
      },
    ],
    renderSvg: (sel) => {
      const urgentTo = tempoX(7 * DAY);
      return svg(
        { aria: `Zeitachse von einer Minute bis zehn Jahre. ${TEMPO_ROWS.map((r) => `${r.name}: ${r.text}`).join(", ")}`, height: 306 },
        `<rect x="${AXIS_X0}" y="18" width="${(urgentTo - AXIS_X0).toFixed(1)}" height="232" rx="8" class="svg-warn-fill" opacity="0.12"/>
        <rect x="${urgentTo.toFixed(1)}" y="18" width="${(AXIS_X1 - urgentTo).toFixed(1)}" height="232" rx="8" class="svg-ok-fill" opacity="0.12"/>
        <text x="${AXIS_X0 + 10}" y="37" class="svg-small-strong">Plötzlich: ${R.notruf}</text>
        <text x="${AXIS_X1 - 10}" y="37" text-anchor="end" class="svg-small-strong">Langsam: Termin in der Praxis</text>
        ${TEMPO_ROWS.map((r, i) => {
          const y = 50 + i * 49;
          const x = tempoX(r.from);
          const w = tempoX(r.to) - x;
          return `<g ${hotspot("tempo-axis", i, sel, `${r.name}: ${r.text}`)}>
            <rect x="16" y="${y}" width="${AXIS_X1 - 16 + 8}" height="42" rx="9" class="svg-card" fill-opacity="0.72"/>
            ${badge(36, y + 21, i + 1, r.tone)}<text x="56" y="${y + 25.5}" class="svg-small-strong">${r.name}</text>
            <rect data-range="${r.id}" x="${x.toFixed(1)}" y="${y + 9}" width="${w.toFixed(1)}" height="24" rx="6" fill="${FILL[r.tone]}"/>
            <text x="${(i === 0 || i === 1 ? x + w + 8 : x - 8).toFixed(1)}" y="${y + 25.5}" text-anchor="${i < 2 ? "start" : "end"}" class="svg-sub">${r.text}</text>
          </g>`;
        }).join("")}
        ${arrow(AXIS_X0, 262, 708, 262, "var(--muted)", 2.4)}
        ${TICKS.map(([name, h], i) => `<path d="M${tempoX(h).toFixed(1)} 257V267" stroke="var(--muted)" stroke-width="2"/><text x="${i === TICKS.length - 1 ? 708 : tempoX(h).toFixed(1)}" y="285" text-anchor="${i === TICKS.length - 1 ? "end" : "middle"}" class="svg-sub">${name}</text>`).join("")}`,
      );
    },
  },
  "observation-sheet": {
    id: "observation-sheet",
    title: "Vier Fragen machen aus einem Gefühl eine Beobachtung",
    caption: "So könnte Kims Bogen über Walter aussehen. Rechts steht, was dieselbe Frage offen lässt.",
    ariaLabel: "Vier Zeilen des Beobachtungsbogens",
    parts: [
      { id: "when", label: "Wann?", subtitle: "Tag und Tageszeit", detail: "Mit einem Datum lässt sich später erkennen, ob etwas häufiger wird. Auch die Tageszeit kann helfen, etwa wenn abends mehr schiefgeht als morgens." },
      { id: "what", label: "Was genau?", subtitle: "Sehen und hören, nicht deuten", detail: "Schreib, was eine Kamera aufgenommen hätte. „Herd an, Küche leer“ kann die Praxis einordnen. „War durcheinander“ heißt für jeden etwas anderes." },
      { id: "often", label: "Wie oft?", subtitle: "Einmal ist keine Reihe", detail: "Jeder lässt einmal etwas an. Wichtig ist, ob es wieder vorkommt und ob die Abstände kürzer werden." },
      { id: "different", label: "Was war anders?", subtitle: "Infekt, Medikament, schlechte Nacht", detail: `Neue Tabletten, ein Infekt oder wenig Schlaf können viel erklären. Ist jemand plötzlich verwirrt, gehört das nicht auf den Bogen: Dann rufst du die ${R.notruf}.` },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: `Beobachtungsbogen. ${SHEET_ROWS.map((r) => `${r.name} ${r.good.join(" ")}, statt ${r.vague}`).join(". ")}`, height: 330 },
        `<rect x="16" y="14" width="688" height="40" rx="10" class="svg-card"/>
        ${glyph("book", 42, 34, "var(--accent)")}<text x="68" y="39" class="svg-label">Beobachtungsbogen Walter</text>
        <text x="688" y="39" text-anchor="end" class="svg-sub">zu ungenau wäre</text>
        ${SHEET_ROWS.map((r, i) => {
          const y = 62 + i * 65;
          return `<g ${hotspot("observation-sheet", i, sel, `${r.name} ${r.good.join(" ")}`)}>
            <rect x="16" y="${y}" width="688" height="58" rx="10" class="svg-card"/>
            ${badge(40, y + 29, i + 1, "a")}<text x="62" y="${y + 33}" class="svg-small-strong">${r.name}</text>
            ${lines(210, r.good.length > 1 ? y + 25 : y + 33, r.good, "svg-label", "start", 19)}
            <path d="M${520} ${y + 10}V${y + 48}" stroke="var(--line)" stroke-width="1.4"/>
            <text x="688" y="${y + 33}" text-anchor="end" class="svg-sub">${r.vague}</text>
          </g>`;
        }).join("")}`,
      ),
  },
  "clarify-path": {
    id: "clarify-path",
    title: "Vom ersten Verdacht zur Klarheit",
    caption: "Der übliche Weg führt über die Hausarztpraxis. Eine plötzliche Veränderung nimmt eine andere Abzweigung.",
    ariaLabel: "Fünf Stationen der Abklärung",
    parts: [
      { id: "start", label: "Auffälligkeit", subtitle: "Beobachtungen mit Datum", detail: `Etwas ist seit Wochen oder Monaten anders. Ihr sammelt Beobachtungen und macht einen Termin. Kam es plötzlich, rufst du die ${R.notruf}.` },
      { id: "gp", label: "Hausarztpraxis", subtitle: "Gespräch, Blut, Medikamente", detail: "Hier beginnt die Suche. Die Praxis kennt Vorerkrankungen und Medikamente und kann vieles schon klären. Nehmt eure Notizen und den Medikationsplan mit." },
      { id: "treatable", label: "Behandelbares", subtitle: "Nicht jede Vergesslichkeit ist eine Demenz", detail: "Eine Depression, die Schilddrüse, ein Vitaminmangel, zu wenig Flüssigkeit oder Nebenwirkungen können vergesslich machen. Vieles davon lässt sich behandeln." },
      { id: "experts", label: "Fachleute", subtitle: "Genaue Tests und ein Bild des Gehirns", detail: "Bleibt der Verdacht, helfen Praxen für Neurologie oder Psychiatrie und am Anfang auch eine Gedächtnisambulanz. Die Überweisung kommt meist aus der Hausarztpraxis." },
      { id: "plan", label: "Klarheit", subtitle: "Wissen, was kommt, und selbst planen", detail: "Ob Entwarnung, Behandlung oder Diagnose: Danach könnt ihr planen. Wer noch selbst entscheiden kann, legt jetzt fest, wer später helfen soll." },
    ],
    renderSvg: (sel) => {
      const box = (i: number, x: number, y: number, w: number, name: string, rows: readonly string[], tone: Tone): string =>
        `<g ${hotspot("clarify-path", i, sel, `${name}: ${rows.join(" ")}`)}><rect x="${x}" y="${y}" width="${w}" height="86" rx="12" class="svg-card"/>
        ${badge(x + 22, y + 24, i + 1, tone)}<text x="${x + 42}" y="${y + 28.5}" class="svg-small-strong">${name}</text>${lines(x + 16, y + 54, rows, "svg-sub")}</g>`;
      return svg(
        { aria: `Von der Auffälligkeit zur Hausarztpraxis, von dort zu behandelbaren Ursachen oder zu Fachleuten und zur Klarheit. Plötzliche Veränderung: ${R.notruf}`, height: 316 },
        `${box(0, 16, 114, 172, "Auffälligkeit", ["seit Wochen oder", "Monaten"], "a")}
        ${arrow(190, 157, 216, 157)}
        ${box(1, 220, 114, 186, "Hausarztpraxis", ["Gespräch, Blutprobe,", "alle Medikamente"], "a")}
        ${arrow(408, 138, 438, 78)}
        ${box(2, 442, 16, 262, "Behandelbares", ["Depression, Schilddrüse,", "Nebenwirkung, Vitaminmangel"], "ok")}
        ${arrow(408, 172, 438, 232)}
        ${box(3, 442, 208, 262, "Fachleute", ["Fachpraxis oder Gedächtnis-", "ambulanz: Tests und Bild"], "b")}
        ${arrow(520, 104, 520, 120, "var(--success)")}${arrow(520, 206, 520, 192, "var(--success)")}
        <g ${hotspot("clarify-path", 4, sel, "Klarheit: behandeln, planen, selbst festlegen")}><rect x="442" y="122" width="262" height="68" rx="12" class="svg-card"/>
        ${badge(464, 146, 5, "ok")}<text x="484" y="150.5" class="svg-small-strong">Klarheit</text><text x="458" y="176" class="svg-sub">behandeln, planen, festlegen</text></g>
        ${arrow(102, 202, 102, 240, "var(--warn)", 3)}
        <rect x="16" y="244" width="390" height="50" rx="12" class="svg-warn-fill" opacity="0.16"/>
        <text x="32" y="265" class="svg-small-strong">Plötzlich verwirrt oder teilnahmslos?</text><text x="32" y="283" class="svg-sub">Dann nicht der Termin, sondern die ${R.notruf}.</text>`,
      );
    },
  },
  "table-talk": {
    id: "table-talk",
    title: "Dieselbe Stimme, vier Räume",
    caption: "Die Stimme ist überall gleich laut. Was sich ändert, ist der Lärm daneben. Die Balken zeigen das Prinzip, keine Messwerte.",
    ariaLabel: "Vier Gesprächssituationen mit weniger werdendem Lärm",
    parts: [
      { id: "party", label: "Fest mit Musik", subtitle: "Der Lärm überdeckt die Stimme", detail: "Viele Stimmen und Musik mischen sich. Mit schlechtem Gehör bleibt nur ein Brei. Wer nichts versteht, nickt oder zieht sich zurück." },
      { id: "tv", label: "Fernseher an", subtitle: "Stimme und Lärm sind gleich laut", detail: "Zwei Gespräche und der Fernseher genügen, damit Worte verloren gehen. Schreien hilft wenig. Ausschalten hilft sofort." },
      { id: "quiet", label: "Radio aus", subtitle: "Die Stimme ragt heraus", detail: "Eine Person spricht, die anderen hören zu. Deutlich, eher tief und nicht zu schnell. Was nicht ankommt, sagst du mit anderen Worten noch einmal." },
      { id: "two", label: "Zu zweit", subtitle: "Das Gesicht hilft mit", detail: "Bei gutem Licht liest Hilde viel vom Mund und vom Gesicht ab. Klappt es zu zweit und in der Runde nicht, ist das ein guter Grund für einen Hörtest." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: `Gleich laute Stimme bei abnehmendem Lärm: ${NOISE.map((n) => n.name).join(", ")}. Schematisch, keine Messwerte`, height: 322 },
        `${NOISE.map((n, i) => {
          const x = 16 + i * 173.5;
          const cx = x + 84;
          const clear = VOICE > n.noise;
          const step = n.people > 3 ? 26 : 32;
          const start = cx - ((n.people - 1) * step) / 2;
          return `<g ${hotspot("table-talk", i, sel, `${n.name}: ${n.rows.join(" ")}`)}>
            <rect x="${x}" y="14" width="167" height="260" rx="12" class="svg-card"/>
            <text x="${cx}" y="38" text-anchor="middle" class="svg-small-strong">${n.name}</text>
            ${Array.from({ length: n.people }, (_, k) => person(start + k * step, 90, 36, k === 0 ? "var(--accent)" : "var(--muted)")).join("")}
            <rect data-bar="noise" x="${cx - 46}" y="${NOISE_BASE - n.noise * NOISE_PX}" width="38" height="${n.noise * NOISE_PX}" rx="5" fill="var(--muted)"/>
            <rect data-bar="voice" x="${cx + 8}" y="${NOISE_BASE - VOICE * NOISE_PX}" width="38" height="${VOICE * NOISE_PX}" rx="5" fill="${clear ? "var(--success)" : "var(--warn)"}"/>
            <line x1="${x + 18}" y1="${NOISE_BASE}" x2="${x + 149}" y2="${NOISE_BASE}" class="svg-grid"/>
            <text x="${cx - 27}" y="${NOISE_BASE + 17}" text-anchor="middle" class="svg-sub">Lärm</text><text x="${cx + 27}" y="${NOISE_BASE + 17}" text-anchor="middle" class="svg-sub">Stimme</text>
          </g>`;
        }).join("")}
        ${NOISE.map((n, i) => `<text x="${100 + i * 173.5}" y="292" text-anchor="middle" class="svg-sub">${n.rows[0]}</text><text x="${100 + i * 173.5}" y="308" text-anchor="middle" class="svg-sub">${n.rows[1]}</text>`).join("")}`,
      ),
  },
};
