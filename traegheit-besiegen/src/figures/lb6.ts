import { arrow, badge, type FigureDef, FILL, hotspot, lines, person, svg, type Tone } from "./kit";

/** Example days: n = normal, k = small version, m = missed. The curve grows with every repetition. */
export const HABIT_DAYS = "nnnnnnnnnnnnmnnnnnnnnkkkkkkknnnnnnnnnnnnnn";
const HABIT_X0 = 46;
const HABIT_DX = 15.4;
const HABIT_RATE = 0.075;
const HABIT_TOP = 60;
const HABIT_ZERO = 232;

/** Share of the possible habit strength after each day; a missed day changes nothing. */
export function habitCurve(days: string): number[] {
  let value = 0;
  return [...days].map((d) => {
    if (d !== "m") value += (1 - value) * HABIT_RATE;
    return value;
  });
}

const DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] as const;
const PARTS_OF_DAY = ["Vormittag", "Nachmittag", "Abend"] as const;
const COL = 86;
const ROW = 68;
const GRID_X = 98;
const GRID_Y = 42;
/** Kim's example week: [day, part of the day, text]. */
const DUTIES: readonly (readonly [number, number, string])[] = [
  [0, 0, "Büro"],
  [1, 0, "Büro"],
  [2, 0, "Haushalt"],
  [3, 0, "Büro"],
  [4, 0, "Büro"],
  [0, 1, "Kind"],
  [1, 1, "Training"],
  [2, 1, "Kind"],
  [4, 1, "Training"],
  [5, 1, "Einkauf"],
  [6, 1, "Oma"],
  [0, 2, "Wäsche"],
];
const RECOVERY: readonly (readonly [number, number, string, string])[] = [
  [2, 2, "Toni", "anrufen"],
  [5, 0, "Rad fahren", "mit Kind"],
];

const STEPS = [
  { title: "Aufschreiben", text: ["Beispiel, Folge,", "Vorschlag, Termin"], h: 86, tone: "a" },
  { title: "Zum Arbeitgeber", text: ["Gespräch, Vorschlag,", "dann Beschwerde"], h: 136, tone: "b" },
  { title: "Zur Behörde", text: ["wenn der Arbeitgeber", "nicht abhilft"], h: 186, tone: "c" },
] as const;
const FLOOR = 270;

const cell = (day: number, part: number, fill: string, opacity = 1): string =>
  `<rect x="${GRID_X + day * COL + 3}" y="${GRID_Y + part * ROW + 3}" width="${COL - 6}" height="${ROW - 6}" rx="8" fill="${fill}" opacity="${opacity}"/>`;
const mid = (day: number): number => GRID_X + day * COL + COL / 2;
const row = (part: number): number => GRID_Y + part * ROW;

const dayDot = (d: string, x: number): string =>
  d === "m"
    ? `<circle data-day="m" cx="${x}" cy="262" r="5" fill="none" stroke="var(--warn)" stroke-width="2.2"/>`
    : `<circle data-day="${d}" cx="${x}" cy="262" r="${d === "k" ? 3.4 : 6}" fill="${d === "k" ? "var(--viz-c)" : "var(--viz-a)"}"/>`;

export const LB6_FIGURES: Readonly<Record<string, FigureDef>> = {
  "habit-curve": {
    id: "habit-curve",
    title: "So wächst eine Gewohnheit, auch mit Lücke",
    caption: "Gezeichnet nach dem Muster aus der Lektion, keine Messwerte. Jeder Punkt ist ein Beispieltag. Wie lange es dauert, ist von Mensch zu Mensch sehr verschieden.",
    ariaLabel: "Start am Auslöser, ein Aussetzer, eine schwere Woche und das Ziel",
    parts: [
      {
        id: "start",
        label: "1 · Start",
        subtitle: "Dieselbe Handlung am selben Auslöser",
        detail: "Nach dem Abendessen eine Runde um den Block. Am Anfang bringt jede Wiederholung viel, und du musst noch bewusst daran denken.",
      },
      {
        id: "gap",
        label: "2 · Aussetzer",
        subtitle: "Ein leerer Punkt, die Kurve bleibt oben",
        detail: "Ein Tag fällt aus. Die Kurve steht kurz still, sie stürzt nicht ab. Am nächsten Abend geht es weiter, ohne Nachholen.",
      },
      {
        id: "small",
        label: "3 · Schwere Woche",
        subtitle: "Kleine Punkte zählen mit",
        detail: "Zwei Minuten vor der Haustür statt zwanzig um den Block. Der Auslöser bleibt derselbe, deshalb ist das keine Lücke.",
      },
      {
        id: "easy",
        label: "4 · Geht leichter",
        subtitle: "Der Abend erinnert dich von selbst",
        detail: "Irgendwann wird die Kurve flacher. Dann läuft vieles von allein. Das kann nach Wochen oder erst nach Monaten so sein.",
      },
    ],
    renderSvg: (sel) => {
      const curve = habitCurve(HABIT_DAYS);
      const x = (i: number): number => HABIT_X0 + 12 + i * HABIT_DX;
      const y = (v: number): number => HABIT_ZERO - v * (HABIT_ZERO - HABIT_TOP);
      const points = curve.map((v, i) => `${x(i).toFixed(1)} ${y(v).toFixed(1)}`);
      const gap = HABIT_DAYS.indexOf("m");
      const small = HABIT_DAYS.indexOf("k");
      const smallEnd = HABIT_DAYS.lastIndexOf("k");
      const end = HABIT_DAYS.length - 1;
      const station = (i: number, cx: number, cy: number, title: string, mid: number, ty: number, tone: Tone): string =>
        `<g ${hotspot("habit-curve", i, sel, title)}><rect x="${mid - 58}" y="${ty - 18}" width="${i ? 116 : 132}" height="26" rx="8" class="svg-card"/>
        ${lines(i ? mid : mid + 8, ty, [title], "svg-small-strong", "middle")}${badge(cx, cy, i + 1, tone)}</g>`;
      return svg(
        { aria: "Steigende Kurve über viele Tage, darunter für jeden Tag ein Punkt, ein Punkt ist leer", height: 322 },
        `<rect x="${(x(small) - 7).toFixed(1)}" y="${HABIT_TOP - 20}" width="${((smallEnd - small) * HABIT_DX + 14).toFixed(1)}" height="${270 - HABIT_TOP + 20}" rx="8" fill="var(--viz-c)" opacity="0.13"/>
        ${arrow(HABIT_X0, HABIT_ZERO, 706, HABIT_ZERO, "var(--muted)", 2)}${arrow(HABIT_X0, HABIT_ZERO, HABIT_X0, 22, "var(--muted)", 2)}
        ${lines(HABIT_X0 + 10, 30, ["geht von selbst"], "svg-sub")}
        <path data-habit-curve="1" d="M${points.join("L")}" fill="none" stroke="var(--viz-a)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
        ${[...HABIT_DAYS].map((d, i) => dayDot(d, x(i))).join("")}
        ${lines(706, 224, ["Tage"], "svg-sub", "end")}
        ${station(0, x(0), y(0.02) - 18, "Start am Auslöser", 137, 208, "a")}
        ${station(1, x(gap), y(curve[gap]!) - 1, "ein Tag fehlt", x(gap) + 50, y(curve[gap]!) + 34, "warn")}
        ${station(2, x(small + 3), y(curve[small + 3]!) - 1, "schwere Woche", x(small + 3), 176, "c")}
        ${station(3, x(end) - 6, y(curve[end]!) - 1, "geht leichter", 646, 112, "ok")}
        <circle cx="64" cy="298" r="6" fill="var(--viz-a)"/>${lines(78, 303, ["normale Fassung"], "svg-sub")}
        <circle cx="240" cy="298" r="3.4" fill="var(--viz-c)"/>${lines(252, 303, ["kleine Fassung"], "svg-sub")}
        <circle cx="404" cy="298" r="5" fill="none" stroke="var(--warn)" stroke-width="2.2"/>${lines(418, 303, ["ausgefallen"], "svg-sub")}`,
      );
    },
  },
  "week-grid": {
    id: "week-grid",
    title: "Kims Woche, von der Erholung her geplant",
    caption: "Die Nummern zeigen die Reihenfolge beim Eintragen. Leere Felder bleiben leer.",
    ariaLabel: "Erholung, Puffer, Pflichten und Neustart im Wochenplan",
    parts: [
      {
        id: "recovery",
        label: "1 · Erholung",
        subtitle: "Zwei Zeiten stehen zuerst",
        detail: "Mittwochabend und Samstagvormittag. Kommt etwas dazwischen, wandert die Zeit auf einen anderen Tag. Gestrichen wird sie nicht.",
      },
      {
        id: "buffer",
        label: "2 · Puffer",
        subtitle: "Donnerstagnachmittag bleibt frei",
        detail: "Hier landet, was dazwischenkommt. Kommt nichts, gehört die Zeit Kim.",
      },
      {
        id: "duties",
        label: "3 · Pflichten",
        subtitle: "Büro, Kind, Haushalt",
        detail: "Sie kommen in die Felder, die übrig sind. Passt nicht alles hinein, ist das eine wichtige Auskunft: Dann muss etwas weg.",
      },
      {
        id: "restart",
        label: "4 · Neustart",
        subtitle: "Ein Tag, eine Handlung, ein Hindernis weniger",
        detail: "Am Dienstagabend kommt das Tablet in die Küche. Am Mittwoch, wenn das Kind schläft, ruft Kim Toni an. Mehr muss der Neustart nicht können.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Wochenplan von Montag bis Sonntag mit zwei Zeiten für Erholung, einem Puffer, Pflichten und dem Neustart", height: 300 },
        `${DAYS.map((d, i) => lines(mid(i), 30, [d], "svg-label", "middle")).join("")}
        ${PARTS_OF_DAY.map((p, i) => lines(14, row(i) + ROW / 2 + 5, [p], "svg-sub")).join("")}
        ${DAYS.flatMap((_, d) => PARTS_OF_DAY.map((__, p) => cell(d, p, "var(--line)", 0.5))).join("")}
        <g ${hotspot("week-grid", 0, sel, "Erholung: Mittwochabend und Samstagvormittag")}>
          ${RECOVERY.map(([d, p, a, b]) => `<rect data-slot="recovery" x="${GRID_X + d * COL + 3}" y="${row(p) + 3}" width="${COL - 6}" height="${ROW - 6}" rx="8" class="svg-card"/>${cell(d, p, "var(--success)", 0.28)}${lines(mid(d), row(p) + 43, [a, b], "svg-small-strong", "middle", 15)}`).join("")}
          ${badge(GRID_X + 3 * COL - 19, row(2) + 18, 1, "ok")}${badge(GRID_X + 6 * COL - 19, row(0) + 18, 1, "ok")}</g>
        <g ${hotspot("week-grid", 2, sel, "Pflichten: Büro, Kind, Haushalt und Fahrten")}>
          ${DUTIES.map(([d, p, text]) => `<rect data-slot="duty" x="${GRID_X + d * COL + 3}" y="${row(p) + 3}" width="${COL - 6}" height="${ROW - 6}" rx="8" class="svg-card"/>${lines(mid(d), row(p) + 39, [text], "svg-tiny", "middle")}`).join("")}
          ${badge(GRID_X + 17, row(0) + 17, 3, "a")}</g>
        <g ${hotspot("week-grid", 1, sel, "Puffer: Donnerstagnachmittag bleibt frei")}>
          <rect data-slot="buffer" x="${GRID_X + 3 * COL + 3}" y="${row(1) + 3}" width="${COL - 6}" height="${ROW - 6}" rx="8" class="svg-card" stroke-dasharray="6 5"/>${badge(GRID_X + 3 * COL + 17, row(1) + 17, 2, "c")}${lines(mid(3), row(1) + 47, ["Puffer"], "svg-small-strong", "middle")}</g>
        <g ${hotspot("week-grid", 3, sel, "Neustart: Am Dienstagabend kommt das Tablet in die Küche, am Mittwoch folgt der Anruf")}>
          <rect data-slot="restart" x="${GRID_X + COL + 3}" y="${row(2) + 3}" width="${COL - 6}" height="${ROW - 6}" rx="8" class="svg-card"/>${badge(GRID_X + COL + 17, row(2) + 17, 4, "b")}${lines(mid(1), row(2) + 43, ["Tablet in", "die Küche"], "svg-tiny", "middle", 15)}
          <path d="M${mid(1)} ${row(3) + 2}V${row(3) + 18}H${mid(2)}" fill="none" stroke="var(--viz-b)" stroke-width="3"/>${arrow(mid(2), row(3) + 19, mid(2), row(3), "var(--viz-b)", 3)}${lines(mid(2) + 14, row(3) + 24, ["Dienstag vorbereiten, Mittwoch beginnen"], "svg-sub")}</g>`,
      ),
  },
  "load-stairs": {
    id: "load-stairs",
    title: "Stufe für Stufe zur kleineren Last",
    caption: "Die Treppe zeigt den üblichen Weg bei zu hoher Belastung. Bei unmittelbarer Gefahr gilt der rote Streifen.",
    ariaLabel: "Aufschreiben, Arbeitgeber, Behörde, Beratung und unmittelbare Gefahr",
    parts: [
      {
        id: "write",
        label: "1 · Aufschreiben",
        subtitle: "Vier Zeilen für das Gespräch",
        detail: "Ein Beispiel, das sich zählen lässt, die Folge, ein Vorschlag und ein Termin zum Nachfragen. So bleibt das Gespräch bei der Sache.",
      },
      {
        id: "employer",
        label: "2 · Zum Arbeitgeber",
        subtitle: "Er ist zuerst am Zug",
        detail: "Arbeitsmenge, Personal, Dienstplan und Pausen liegen bei ihm. Du darfst Vorschläge machen und dich beschweren, wenn die Maßnahmen nicht ausreichen.",
      },
      {
        id: "authority",
        label: "3 · Zur Behörde",
        subtitle: "Erst wenn der Arbeitgeber nicht abhilft",
        detail: "Hast du konkrete Anhaltspunkte und bringt die Beschwerde nichts, kannst du dich an die Arbeitsschutzbehörde deines Landes wenden. Nachteile dürfen dir daraus nicht entstehen.",
      },
      {
        id: "support",
        label: "4 · Beratung",
        subtitle: "Das Geländer auf jeder Stufe",
        detail: "Betriebs- oder Personalrat, Betriebsärztin und Fachkraft für Arbeitssicherheit kannst du jederzeit fragen, auch vor dem ersten Gespräch.",
      },
      {
        id: "danger",
        label: "5 · Gefahr",
        subtitle: "Sofort melden",
        detail: "Eine unmittelbare erhebliche Gefahr oder ein defektes Schutzsystem meldest du unverzüglich dem Arbeitgeber oder der Führungskraft. Dafür nimmst du nicht erst die Treppe.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Treppe mit drei Stufen, darüber ein Geländer für die Beratung, darunter ein roter Streifen für Gefahr", height: 348 },
        `${STEPS.map((s, i) => {
          const x = 16 + i * 230;
          const y = FLOOR - s.h;
          return `<g ${hotspot("load-stairs", i, sel, `Stufe ${i + 1}: ${s.title}, ${s.text.join(" ")}`)}>
          <rect data-step-height="${s.h}" x="${x}" y="${y}" width="228" height="${s.h}" rx="8" class="svg-card"/><rect x="${x}" y="${y}" width="228" height="7" rx="3" fill="${FILL[s.tone]}"/>
          ${badge(x + 24, y + 28, i + 1, s.tone)}${lines(x + 44, y + 33, [s.title], "svg-label")}${lines(x + 16, y + 56, s.text, "svg-sub", "start", 16)}</g>`;
        }).join("")}
        ${person(210, FLOOR - 86, 46, "var(--viz-a)")}
        <g ${hotspot("load-stairs", 3, sel, "Beratung: Betriebs- oder Personalrat, Betriebsärztin und Fachkraft, auf jeder Stufe")}>
          <path d="M30 184V140L470 44H704M260 134V90M490 84V44M690 84V44" fill="none" stroke="var(--success)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
          <rect x="16" y="16" width="290" height="58" rx="12" class="svg-card"/>${badge(40, 38, 4, "ok")}${lines(60, 40, ["Beratung auf jeder Stufe"], "svg-label")}${lines(60, 60, ["Betriebsrat, Betriebsärztin, Fachkraft"], "svg-sub")}</g>
        <g ${hotspot("load-stairs", 4, sel, "Unmittelbare Gefahr: sofort melden")}>
          <rect x="16" y="284" width="688" height="48" rx="12" class="svg-card"/><rect x="16" y="284" width="10" height="48" rx="4" fill="var(--warn)"/>${badge(48, 308, 5, "warn")}
          ${lines(70, 313, ["Unmittelbare Gefahr?"], "svg-label")}${lines(232, 313, ["Sofort melden. Hier wartest du auf keine Stufe."], "svg-sub")}</g>`,
      ),
  },
};
