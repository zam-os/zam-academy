import { type FigureDef, FILL, hotspot, lines, svg, type Tone } from "./kit";

/** Mean strength gain in percent, people from 50 on (peterson-2010). */
const GAINS = [
  { name: "Beinpresse", value: 29 },
  { name: "Brustpresse", value: 24 },
  { name: "Kniestrecken", value: 33 },
  { name: "Latzug", value: 25 },
] as const;
const GAIN_PX = 4.6;

/** Three points of the observed curve: weekly minutes and relative risk of death (momma-2022). */
const RISK_POINTS = [
  { minutes: 0, risk: 1 },
  { minutes: 40, risk: 0.83 },
  { minutes: 140, risk: 1 },
] as const;
const minuteX = (m: number): number => 408 + m * 1.8;
const riskY = (r: number): number => 246 - r * 168;

type Joint = readonly [number, number];
interface Pose {
  readonly head: Joint;
  /** Polylines of limbs, relative to the middle of the tile. */
  readonly limbs: readonly (readonly Joint[])[];
  /** Chair, wall, floor or band. */
  readonly prop: string;
}
const POSES: readonly Pose[] = [
  {
    head: [10, -36],
    limbs: [[[6, -24], [-10, 6], [16, 10], [12, 38], [21, 38]], [[4, -18], [30, -8]]],
    prop: '<path d="M-32 -18V38M-32 16H-6V38"/>',
  },
  {
    head: [-4, -46],
    limbs: [[[-6, -32], [-4, 2], [-6, 38], [-14, 38]], [[-4, 2], [22, 28], [29, 24]], [[-6, -26], [-30, -10]]],
    prop: '<path d="M-32 -12V38M-32 12H-46V38"/>',
  },
  {
    head: [-1, -38],
    limbs: [[[-5, -26], [-18, 6], [-32, 38], [-24, 38]], [[-6, -22], [14, -10], [29, -22]]],
    prop: '<path d="M33 -52V40"/>',
  },
  {
    head: [-14, -40],
    limbs: [[[-15, -27], [-14, 10], [18, 10], [30, 34], [38, 32]], [[-15, -20], [-31, -4], [-8, -4]]],
    prop: '<path d="M-34 10H2M-30 10V38M-4 10V38"/><path d="M-8 -4L34 30" stroke="var(--viz-b)" stroke-width="3.4"/>',
  },
  {
    head: [38, 4],
    limbs: [[[26, 10], [-10, 20], [-30, 36], [-48, 36]], [[24, 12], [24, 36], [40, 36]]],
    prop: '<path d="M-54 41H54"/>',
  },
];

const MOVES: readonly { readonly name: string; readonly variants: readonly [string, string, string] }[] = [
  { name: "Beine beugen", variants: ["Aufstehen vom hohen Sitz", "Aufstehen vom Stuhl", "Kniebeuge ohne Stuhl"] },
  { name: "Hüfte strecken", variants: ["Bein zurück, beide Hände fest", "Bein zurück, eine Hand fest", "Bein zurück mit Band"] },
  { name: "Drücken", variants: ["Liegestütz an der Wand", "an der Küchenzeile", "am Boden auf den Knien"] },
  { name: "Ziehen", variants: ["Rudern mit leichtem Band", "mit starkem Band", "mit doppeltem Band"] },
  { name: "Rumpf halten", variants: ["Unterarme und Knie, kurz", "Unterarme und Knie, länger", "Unterarme und Zehen"] },
];

/** One set of a person who could do twelve clean repetitions at most. */
const SET_PARTS: readonly { readonly from: number; readonly to: number; readonly name: string; readonly tone: Tone }[] = [
  { from: 1, to: 6, name: "Locker", tone: "ok" },
  { from: 7, to: 9, name: "Fordernd", tone: "c" },
  { from: 10, to: 10, name: "Aufhören", tone: "a" },
  { from: 11, to: 12, name: "In Reserve", tone: "b" },
];
const repX = (n: number): number => 62 + (n - 1) * 54;

/** Footprints seen from above: x, y of the middle of each foot; `up` marks the lifted one. */
const STANCES: readonly { readonly name: string; readonly hold: string; readonly feet: readonly (readonly [number, number])[]; readonly up?: boolean }[] = [
  { name: "Hüftbreit", hold: "beide Hände", feet: [[-20, 0], [20, 0]] },
  { name: "Füße eng", hold: "eine Hand", feet: [[-12, 0], [12, 0]] },
  { name: "Halb versetzt", hold: "Fingerspitzen", feet: [[-12, 15], [12, -15]] },
  { name: "Ferse an Zehen", hold: "Fingerspitzen", feet: [[0, 23], [0, -23]] },
  { name: "Ein Bein", hold: "Fingerspitzen", feet: [[-12, 0], [16, 0]], up: true },
];
const foot = (x: number, y: number, lifted: boolean): string =>
  `<path d="M${x - 9} ${y - 14}a9 15 0 0 1 18 0q0 12 -2 22a7 8 0 0 1 -14 0q-2 -10 -2 -22Z" ${lifted ? 'fill="none" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="4 3"' : 'fill="var(--viz-a)"'}/>`;

export const LB3_FIGURES: Readonly<Record<string, FigureDef>> = {
  "strength-evidence": {
    id: "strength-evidence",
    title: "Zwei Fragen, zwei Arten von Belegen",
    caption: "Links steht, was in Versuchen geprüft ist, rechts, was nur beobachtet wurde. Beide Skalen beginnen bei null.",
    ariaLabel: "Kraftzuwachs in Versuchen und beobachtetes Sterberisiko nach Minuten Krafttraining pro Woche",
    parts: [
      {
        id: "gain",
        label: "Kraft wächst",
        subtitle: "In Versuchen geprüft",
        detail:
          "In 47 Studien trainierten Menschen ab 50, im Mittel waren sie 67 Jahre alt. Ihre Kraft stieg je nach Übung um 24 bis 33 %. Hier ist das Training die Ursache.",
      },
      {
        id: "start",
        label: "Dein Anfang",
        subtitle: "Zweimal 15 Minuten",
        detail:
          "Zwei kurze Einheiten ergeben 30 Minuten pro Woche. Das reicht für vier Sätze je Muskelgruppe, wenn du drei Übungen machst.",
      },
      {
        id: "lowest",
        label: "Tiefster Punkt",
        subtitle: "Bei etwa 40 Minuten beobachtet",
        detail:
          "Menschen mit etwa 40 Minuten Krafttraining pro Woche hatten ein um 17 % niedrigeres Sterberisiko. Sie lebten aber oft auch sonst anders. Ob das Training die Ursache ist, bleibt offen.",
      },
      {
        id: "more",
        label: "Viel mehr",
        subtitle: "Oberhalb von etwa 140 Minuten unklar",
        detail:
          "Ab etwa 140 Minuten pro Woche war kein niedrigeres Sterberisiko mehr zu sehen. Die Daten dazu sind dünn. Wer gern mehr trainiert, muss deshalb nicht aufhören.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Links vier Balken für den Kraftzuwachs, rechts drei Punkte für das beobachtete Sterberisiko bei 0, 40 und 140 Minuten", height: 312 },
        `<g ${hotspot("strength-evidence", 0, sel, "Kraftzuwachs in Versuchen, 24 bis 33 Prozent")}>
          <rect x="14" y="12" width="336" height="288" rx="12" class="svg-card"/>
          <rect x="28" y="24" width="118" height="24" rx="8" fill="${FILL.ok}"/><text x="87" y="41" text-anchor="middle" class="svg-on-fill">geprüft</text>
          <text x="158" y="41" class="svg-small-strong">So viel Kraft kam dazu</text>
          ${GAINS.map(
            (g, i) => `<text x="28" y="${88 + i * 46}" class="svg-tiny">${g.name}</text>
            <rect data-gain="${g.value}" x="124" y="${72 + i * 46}" width="${(g.value * GAIN_PX).toFixed(1)}" height="24" rx="4" fill="${FILL.ok}"/>
            <text x="${(130 + g.value * GAIN_PX).toFixed(1)}" y="${88 + i * 46}" class="svg-small-strong">${g.value} %</text>`,
          ).join("")}
          ${lines(28, 268, ["Menschen ab 50, im Mittel 67 Jahre alt,", "47 Studien"], "svg-sub-tiny", "start", 16)}</g>
        <rect x="364" y="12" width="342" height="288" rx="12" fill="none" stroke="var(--line)" stroke-width="1.5"/>
        <rect x="378" y="24" width="118" height="24" rx="8" fill="${FILL.b}"/><text x="437" y="41" text-anchor="middle" class="svg-on-fill">beobachtet</text>
        <text x="508" y="41" class="svg-small-strong">Sterberisiko im Vergleich</text>
        <line x1="${minuteX(0)}" y1="${riskY(1)}" x2="${minuteX(155)}" y2="${riskY(1)}" class="svg-grid" stroke-dasharray="5 4"/>
        <text x="${minuteX(155)}" y="${riskY(1) - 7}" text-anchor="end" class="svg-sub-tiny">ohne Krafttraining = 1</text>
        <line x1="${minuteX(0)}" y1="${riskY(0)}" x2="${minuteX(155)}" y2="${riskY(0)}" stroke="var(--muted)" stroke-width="1.5"/>
        <text x="${minuteX(0) - 8}" y="${riskY(0) + 4}" text-anchor="end" class="svg-sub-tiny">0</text><text x="${minuteX(0) - 8}" y="${riskY(1) + 4}" text-anchor="end" class="svg-sub-tiny">1</text>
        <path d="M${minuteX(0)} ${riskY(1)}Q${minuteX(18)} ${riskY(0.83)} ${minuteX(40)} ${riskY(0.83)}T${minuteX(140)} ${riskY(1)}" fill="none" stroke="var(--viz-b)" stroke-width="2.4" stroke-dasharray="6 5"/>
        ${RISK_POINTS.map((p) => `<circle data-minutes="${p.minutes}" data-risk="${p.risk}" cx="${minuteX(p.minutes).toFixed(1)}" cy="${riskY(p.risk).toFixed(1)}" r="6" fill="var(--viz-b)"/>`).join("")}
        ${[0, 40, 140].map((m) => `<text x="${minuteX(m)}" y="264" text-anchor="middle" class="svg-sub-tiny">${m}</text>`).join("")}
        <text x="535" y="286" text-anchor="middle" class="svg-sub-tiny">Minuten pro Woche, Linie nur zur Orientierung</text>
        <g ${hotspot("strength-evidence", 1, sel, "Zweimal 15 Minuten pro Woche")}><rect x="378" y="176" width="128" height="40" rx="8" class="svg-card"/><text x="442" y="193" text-anchor="middle" class="svg-small-strong">2 × 15 Minuten</text><text x="442" y="208" text-anchor="middle" class="svg-sub-tiny">dein Anfang</text>
          <path d="M${minuteX(30)} 218V244" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/></g>
        <g ${hotspot("strength-evidence", 2, sel, "Tiefster Punkt bei etwa 40 Minuten, Risiko 0,83")}><rect x="446" y="122" width="92" height="40" rx="8" class="svg-card"/><text x="492" y="139" text-anchor="middle" class="svg-small-strong">0,83</text><text x="492" y="154" text-anchor="middle" class="svg-sub-tiny">bei 40 min</text></g>
        <g ${hotspot("strength-evidence", 3, sel, "Ab etwa 140 Minuten unklar")}><rect x="576" y="122" width="118" height="40" rx="8" class="svg-card"/><text x="635" y="139" text-anchor="middle" class="svg-small-strong">unklar</text><text x="635" y="154" text-anchor="middle" class="svg-sub-tiny">ab etwa 140 min</text></g>`,
      ),
  },
  "movement-patterns": {
    id: "movement-patterns",
    title: "Fünf Bewegungen, je drei Varianten",
    caption: "Wähle eine Bewegung. Darunter siehst du eine leichtere, eine mittlere und eine schwerere Variante.",
    ariaLabel: "Fünf Grundbewegungen mit Varianten",
    parts: [
      {
        id: "squat",
        label: "Beine beugen",
        subtitle: "Aufstehen und Hinsetzen",
        detail:
          "Kräftigt Oberschenkel und Gesäß. Setz dich langsam hin und plumps nicht. Je tiefer der Sitz, desto schwerer wird es.",
      },
      {
        id: "hip-extension",
        label: "Hüfte strecken",
        subtitle: "Das gestreckte Bein nach hinten führen",
        detail:
          "Kräftigt Gesäß und hintere Oberschenkel. Halt dich an einem festen Stuhl fest und geh nicht ins Hohlkreuz.",
      },
      {
        id: "push",
        label: "Drücken",
        subtitle: "Den Körper wegschieben",
        detail:
          "Kräftigt Brust, Schultern und Arme. Je flacher dein Körper liegt, desto mehr Gewicht tragen die Arme.",
      },
      {
        id: "pull",
        label: "Ziehen",
        subtitle: "Rudern mit dem Band",
        detail:
          "Kräftigt den oberen Rücken und die Arme. Leg das Band um die Füße und zieh die Ellbogen nach hinten. Prüf vorher, dass das Band keinen Riss hat.",
      },
      {
        id: "brace",
        label: "Rumpf halten",
        subtitle: "Gerade bleiben, ohne sich zu bewegen",
        detail:
          "Kräftigt Bauch und Rücken. Atme ruhig weiter. Sackt die Hüfte durch, ist der Satz zu Ende. Hier zählst du Sekunden statt Wiederholungen.",
      },
    ],
    renderSvg: (sel) => {
      const move = MOVES[sel]!;
      return svg(
        { aria: `Fünf Figuren für die Grundbewegungen. Gewählt: ${move.name}, von ${move.variants.join(" über ")}`, height: 302 },
        `${MOVES.map((m, i) => {
          const pose = POSES[i]!;
          const x = 14 + i * 139;
          return `<g ${hotspot("movement-patterns", i, sel, m.name)}><rect x="${x}" y="14" width="134" height="156" rx="12" class="svg-card"/>
          <g transform="translate(${x + 67} 78)" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="var(--muted)" stroke-width="3">${pose.prop}</g>
          <g stroke="var(--accent)" stroke-width="7">${pose.limbs.map((l) => `<path d="M${l.map((j) => j.join(" ")).join("L")}"/>`).join("")}</g>
          <circle cx="${pose.head[0]}" cy="${pose.head[1]}" r="9" fill="var(--accent)"/></g>
          <text x="${x + 67}" y="154" text-anchor="middle" class="svg-small-strong">${m.name}</text></g>`;
        }).join("")}
        <path d="M${81 + sel * 139} 174l-10 14h20Z" fill="var(--accent)"/>
        <rect x="14" y="188" width="692" height="100" rx="12" class="svg-card"/>
        ${move.variants
          .map((v, i) => {
            const x = 28 + i * 226;
            return `<rect x="${x}" y="204" width="212" height="68" rx="9" fill="var(--accent-soft)"/>
            ${[0, 1, 2].map((k) => `<rect x="${x + 14 + k * 15}" y="${234 - (k + 1) * 6}" width="11" height="${(k + 1) * 6}" rx="2" ${k <= i ? 'fill="var(--accent)"' : 'class="svg-track"'}/>`).join("")}
            <text x="${x + 70}" y="232" class="svg-sub">${["leichter", "mittel", "schwerer"][i]}</text>
            <text x="${x + 14}" y="256" class="svg-tiny" data-variant="${i}">${v}</text>`;
          })
          .join("")}`,
      );
    },
  },
  "set-end": {
    id: "set-end",
    title: "Wann ein Satz zu Ende ist",
    caption: "Ein Beispiel: Kim könnte an diesem Tag höchstens zwölf saubere Liegestütze. Jeder Kreis ist eine Wiederholung.",
    ariaLabel: "Zwölf Wiederholungen eines Satzes, geteilt in locker, fordernd, aufhören und Reserve",
    parts: [
      {
        id: "easy",
        label: "Locker",
        subtitle: "Wiederholung 1 bis 6",
        detail:
          "Die ersten Wiederholungen fallen leicht. Hört ein Satz hier schon auf, ist die Variante zu leicht oder du könntest noch mehr.",
      },
      {
        id: "hard",
        label: "Fordernd",
        subtitle: "Wiederholung 7 bis 9",
        detail: "Es wird anstrengend, die Bewegung bleibt aber sauber und du atmest weiter. Dieser Teil fordert die Muskeln.",
      },
      {
        id: "stop",
        label: "Aufhören",
        subtitle: "Nach Wiederholung 10",
        detail:
          "Kim merkt: Ein oder zwei gingen noch sauber, mehr nicht. Genau hier ist Schluss. Schaffst du so in jedem Satz 15, nimmst du die nächste Variante.",
      },
      {
        id: "reserve",
        label: "In Reserve",
        subtitle: "Wiederholung 11 und 12 machst du nicht",
        detail:
          "Bis zum letzten Rest zu gehen, brachte in 15 Studien keinen klaren Vorteil. Tut etwas weh, hörst du sofort auf, egal bei welcher Wiederholung.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Zwölf Kreise in einer Reihe: sechs locker, drei fordernd, einer zum Aufhören, zwei in Reserve", height: 232 },
        `${SET_PARTS.map((p, i) => {
          const x = repX(p.from) - 25;
          const w = repX(p.to) - repX(p.from) + 50;
          const mid = x + w / 2;
          const reserve = p.name === "In Reserve";
          return `<g ${hotspot("set-end", i, sel, `${p.name}: Wiederholung ${p.from}${p.to > p.from ? ` bis ${p.to}` : ""}`)}>
          <rect x="${x}" y="70" width="${w}" height="76" rx="12" class="svg-card"/>
          ${Array.from({ length: p.to - p.from + 1 }, (_, k) => {
            const n = p.from + k;
            return `<circle data-rep="${n}" cx="${repX(n)}" cy="108" r="19" ${reserve ? `fill="none" stroke="${FILL[p.tone]}" stroke-width="2.4" stroke-dasharray="5 4"` : `fill="${FILL[p.tone]}"`}/><text x="${repX(n)}" y="112.5" text-anchor="middle" class="${reserve ? "svg-small-strong" : "svg-on-fill"}">${n}</text>`;
          }).join("")}
          <text x="${mid}" y="${i === 2 ? 52 : 168}" text-anchor="middle" class="svg-small-strong">${p.name}</text></g>`;
        }).join("")}
        <path d="M${repX(10)} 58V68" stroke="var(--viz-a)" stroke-width="3" stroke-linecap="round"/>
        <text x="${repX(1) - 25}" y="34" class="svg-sub">Ein Satz, höchstens zwölf saubere Wiederholungen möglich</text>
        <text x="${repX(1) - 25}" y="206" class="svg-sub">Schmerz beendet den Satz sofort, egal bei welcher Wiederholung.</text>`,
      ),
  },
  "balance-ladder": {
    id: "balance-ladder",
    title: "Fünf Stufen bis zum Einbeinstand",
    caption: "Die Fußabdrücke siehst du von oben. Geh erst weiter, wenn eine Stufe ruhig gelingt, und bleib immer nah am Halt.",
    ariaLabel: "Fünf Standpositionen vom hüftbreiten Stand bis zum Einbeinstand",
    parts: [
      {
        id: "wide",
        label: "Hüftbreit",
        subtitle: "Beide Hände am Halt",
        detail: "Stell dich vor eine Küchenzeile oder einen festen Stuhl. Verlagere das Gewicht langsam von einem Fuß auf den anderen.",
      },
      {
        id: "narrow",
        label: "Füße eng",
        subtitle: "Eine Hand am Halt",
        detail: "Die Füße stehen nebeneinander und berühren sich. Schau geradeaus und atme ruhig weiter.",
      },
      {
        id: "semi",
        label: "Halb versetzt",
        subtitle: "Fingerspitzen am Halt",
        detail: "Ein Fuß steht einen halben Fuß weiter vorn. Wechsle nach ein paar Atemzügen die Seite.",
      },
      {
        id: "tandem",
        label: "Ferse an Zehen",
        subtitle: "Die Füße bilden eine Linie",
        detail: "Zur Seite bleibt kaum noch Standfläche. Gelingt das, kannst du so auch ein paar Schritte an der Küchenzeile entlanggehen.",
      },
      {
        id: "single",
        label: "Ein Bein",
        subtitle: "5 bis 10 Sekunden, dreimal je Seite",
        detail:
          "Heb einen Fuß knapp vom Boden und halt die Fingerspitzen am Halt. Das ist eine Übung. Wie lange du stehst, sagt dir nicht, wie alt du wirst.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Fünf Felder mit Fußabdrücken, von breit bis zu einem einzelnen Fuß", height: 252 },
        STANCES.map((s, i) => {
          const x = 14 + i * 139;
          const y = 14 + (4 - i) * 11;
          return `<g ${hotspot("balance-ladder", i, sel, `Stufe ${i + 1}: ${s.name}, Halt: ${s.hold}`)}><rect x="${x}" y="${y}" width="134" height="${238 - y}" rx="12" class="svg-card"/>
          <text x="${x + 14}" y="${y + 23}" class="svg-sub-tiny">Stufe ${i + 1}</text>
          <g transform="translate(${x + 67} 138)">${s.feet.map(([fx, fy], k) => foot(fx, fy, Boolean(s.up) && k === 1)).join("")}</g>
          <text x="${x + 67}" y="208" text-anchor="middle" class="svg-small-strong">${s.name}</text>
          <text x="${x + 67}" y="225" text-anchor="middle" class="svg-sub-tiny">${s.hold}</text></g>`;
        }).join(""),
      ),
  },
};
