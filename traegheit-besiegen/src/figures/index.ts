import { esc } from "../workshop";

export interface FigurePart {
  readonly id: string;
  readonly label: string;
  readonly subtitle: string;
  readonly detail: string;
}

export interface FigureDef {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly ariaLabel: string;
  /** Three to five stations; the picture and the tabs below it show the same ones. */
  readonly parts: readonly FigurePart[];
  readonly renderSvg: (selectedIndex: number) => string;
}

type Tone = "a" | "b" | "c" | "ok" | "warn";

const FILL: Record<Tone, string> = {
  a: "var(--viz-a)",
  b: "var(--viz-b)",
  c: "var(--viz-c)",
  ok: "var(--success)",
  warn: "var(--warn)",
};

function hotspot(figId: string, index: number, sel: number, label: string): string {
  const active = index === sel;
  return `class="svg-hotspot${active ? " is-selected" : ""}" role="button" tabindex="0" aria-pressed="${active}" aria-label="${esc(label)}" data-figure="${figId}" data-part="${index}"`;
}

function badge(cx: number, cy: number, num: number, tone: Tone): string {
  return `<circle cx="${cx}" cy="${cy}" r="12" fill="${FILL[tone]}"/><text x="${cx}" y="${cy + 4.5}" text-anchor="middle" class="svg-badge-num">${num}</text>`;
}

/** Text lines below each other, `y` is the baseline of the first line. */
function lines(x: number, y: number, texts: readonly string[], css = "svg-sub", anchor = "start", gap = 17): string {
  return texts
    .map((t, i) => `<text x="${x}" y="${y + i * gap}" text-anchor="${anchor}" class="${css}">${esc(t)}</text>`)
    .join("");
}

function svg(def: { readonly aria: string; readonly height: number }, body: string): string {
  return `<svg class="figure-svg" viewBox="0 0 720 ${def.height}" role="group" aria-label="${esc(def.aria)}">
    <rect x="0" y="0" width="720" height="${def.height}" rx="14" class="svg-canvas"/>${body}</svg>`;
}

/** Arrow with a drawn head, so no marker id can collide between two pictures on one page. */
export function arrow(x1: number, y1: number, x2: number, y2: number, color = "var(--muted)", width = 2.4, dash = ""): string {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const size = 5 + width * 1.6;
  const at = (turn: number): string =>
    `${(x2 - size * Math.cos(angle + turn)).toFixed(1)} ${(y2 - size * Math.sin(angle + turn)).toFixed(1)}`;
  const bx = (x2 - size * 0.7 * Math.cos(angle)).toFixed(1);
  const by = (y2 - size * 0.7 * Math.sin(angle)).toFixed(1);
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="${width}" ${dash ? `stroke-dasharray="${dash}"` : ""}/><path d="M${x2} ${y2}L${at(0.5)}L${at(-0.5)}Z" fill="${color}"/>`;
}

/** Simple person glyph: head and rounded shoulders, `h` is the total height, (x, y) the feet centre. */
export function person(x: number, y: number, h: number, fill: string): string {
  const r = h * 0.2;
  const w = h * 0.3;
  const shoulder = y - h + r * 2 + 2;
  return `<circle cx="${x}" cy="${y - h + r}" r="${r}" fill="${fill}"/><path d="M${x - w} ${y}V${shoulder + w}a${w} ${w} 0 0 1 ${2 * w} 0V${y}Z" fill="${fill}"/>`;
}

export type GlyphName = "work" | "sofa" | "moon" | "sun";

/** Small line drawings, 36 × 36 around the centre (x, y). */
export function glyph(name: GlyphName, x: number, y: number, color: string): string {
  const shapes: Record<GlyphName, string> = {
    work: '<rect x="-15" y="-7" width="30" height="20" rx="3"/><path d="M-6 -7V-13H6V-7M-15 2H15"/>',
    sofa: '<path d="M-12 -1V-9a4 4 0 0 1 4 -4H8a4 4 0 0 1 4 4V-1M-16 1a4 4 0 0 1 7 0V5H9V1a4 4 0 0 1 7 0V12H-16ZM-12 12V16M12 12V16"/>',
    moon: '<path d="M10 8A13 13 0 1 1 -3 -13A10.5 10.5 0 0 0 10 8Z"/>',
    sun: '<circle r="7"/><path d="M0 -12V-16M0 12V16M-12 0H-16M12 0H16M-8.5 -8.5L-11.5 -11.5M8.5 8.5L11.5 11.5M-8.5 8.5L-11.5 11.5M8.5 -8.5L11.5 -11.5"/>',
  };
  return `<g transform="translate(${x} ${y})" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${shapes[name]}</g>`;
}

const CYCLE = [
  { x: 40, y: 30, title: "Belastung", sub: ["Viel los, wenig Pausen"], glyph: "work", tone: "b" },
  { x: 440, y: 30, title: "Abend", sub: ["Gedanken kreisen weiter"], glyph: "sofa", tone: "a" },
  { x: 440, y: 214, title: "Schlaf", sub: ["Schlechter oder kürzer"], glyph: "moon", tone: "a" },
  { x: 40, y: 214, title: "Nächster Tag", sub: ["Weniger Kraft am Morgen"], glyph: "sun", tone: "c" },
] as const;

const STATES = [
  { x: 24, y: 24, title: "Schläfrigkeit", sign: "Lider schwer, Wegnicken", first: "Schlafen", tone: "a" },
  { x: 452, y: 24, title: "Geistige Ermüdung", sign: "Sätze dreimal lesen", first: "Pause oder Wechsel", tone: "b" },
  { x: 452, y: 206, title: "Körperliche Ermüdung", sign: "Arme und Beine schwer", first: "Ruhe, Essen, Trinken", tone: "c" },
  { x: 24, y: 206, title: "Langeweile", sign: "Nichts fordert den Kopf", first: "Passende Aufgabe", tone: "ok" },
] as const;

const IMPULSE = [
  { title: ["Situation", "wählen"], sub: ["In die Bücherei", "gehen"] },
  { title: ["Situation", "verändern"], sub: ["Handy in den", "Flur legen"] },
  { title: ["Aufmerksamkeit", "lenken"], sub: ["Auf den Text", "schauen"] },
  { title: ["Anders", "bewerten"], sub: ["„Serie läuft", "nicht weg“"] },
  { title: ["Drang", "unterdrücken"], sub: ["Sich zusammen-", "reißen"] },
] as const;

const URGENCY = [
  { pill: "Sofort 112", text: "Akute Suizidgefahr, Krampfanfall oder Verwirrtheit im Entzug", tone: "warn" },
  { pill: "Sofort anhalten", text: "Am Steuer einnicken oder gegen den Schlaf kämpfen", tone: "warn" },
  { pill: "Heute Hilfe", text: "Suizidgedanken ohne Plan für heute", tone: "b" },
  { pill: "Termin", text: "Zwei Wochen gedrückt, ungeklärt müde; vor dem Alkoholentzug", tone: "a" },
  { pill: "Selbst ausprobieren", text: "Klarer Grund, keine Warnzeichen, sonst geht es gut", tone: "ok" },
] as const;

/** Minutes to pixels in the time picture. */
const T0 = 196;
const PX = 3.2;

export const FIGURES: Readonly<Record<string, FigureDef>> = {
  "recovery-cycle": {
    id: "recovery-cycle",
    title: "Der Kreislauf hat vier Stationen und mehrere Ausgänge",
    caption: "Wähle eine Station im Bild oder über die Tasten darunter.",
    ariaLabel: "Kreislauf aus Belastung, Abend, Schlaf und nächstem Tag",
    parts: [
      {
        id: "load",
        label: "1 · Belastung",
        subtitle: "Hier beginnt der Kreislauf",
        detail:
          "Ein voller Tag macht Abschalten schwerer. Ansatz: einen Termin streichen, eine Aufgabe abgeben, Pausen schützen. Ist die Last dauerhaft zu hoch, geht es nur über diese Station.",
      },
      {
        id: "evening",
        label: "2 · Abend",
        subtitle: "Gedanken an die Arbeit laufen weiter",
        detail:
          "Ansatz: den Arbeitstag bewusst beenden. Schreib auf, womit es morgen losgeht, und mach dann etwas, das nichts mit der Arbeit zu tun hat.",
      },
      {
        id: "sleep",
        label: "3 · Schlaf",
        subtitle: "Er leidet mit, wenn Abschalten nicht gelingt",
        detail:
          "Wer schlechter abschaltet, berichtet im Schnitt schlechteren Schlaf. Ansatz: zur geplanten Zeit ins Bett gehen, statt den Abend immer weiter zu verlängern.",
      },
      {
        id: "next-day",
        label: "4 · Nächster Tag",
        subtitle: "Dieselbe Arbeit wirkt schwerer",
        detail:
          "Mit weniger Kraft fühlt sich der gleiche Tag voller an, und der Kreislauf beginnt von vorn. Ansatz: den Tag nach einer schlechten Nacht nicht zusätzlich füllen.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Kreislauf aus vier Stationen: Belastung, Abend, Schlaf, nächster Tag", height: 330 },
        `${arrow(284, 73, 434, 73)}${arrow(560, 120, 560, 210)}${arrow(436, 257, 286, 257)}${arrow(160, 210, 160, 120)}
        <circle cx="360" cy="165" r="50" class="svg-card"/>
        ${lines(360, 160, ["Kreislauf"], "svg-label", "middle")}${lines(360, 178, ["Denkmodell"], "svg-sub", "middle")}
        ${CYCLE.map(
          (c, i) => `<g ${hotspot("recovery-cycle", i, sel, `Station ${i + 1}: ${c.title}. ${c.sub[0]}`)}>
          <rect x="${c.x}" y="${c.y}" width="240" height="86" rx="12" class="svg-card"/>
          ${glyph(c.glyph, c.x + 34, c.y + 43, FILL[c.tone])}
          ${lines(c.x + 64, c.y + 38, [c.title], "svg-label")}${lines(c.x + 64, c.y + 59, c.sub)}
          ${badge(c.x + 220, c.y + 20, i + 1, c.tone)}</g>`,
        ).join("")}`,
      ),
  },
  "state-compass": {
    id: "state-compass",
    title: "Zustands-Kompass: Welche Müdigkeit ist es?",
    caption: "Die Nadel zeigt auf den gewählten Zustand. Der Kompass ist eine Denkhilfe und misst nichts.",
    ariaLabel: "Kompass mit den Zuständen Schläfrigkeit, geistige Ermüdung, körperliche Ermüdung und Langeweile",
    parts: [
      {
        id: "sleepy",
        label: "Schläfrigkeit",
        subtitle: "Könnte ich jetzt einschlafen?",
        detail:
          "Zeichen: schwere Lider, Gähnen, Wegnicken im Sitzen. Erste Reaktion: schlafen, notfalls 10 bis 20 Minuten. In diesem Zustand nicht Auto fahren.",
      },
      {
        id: "mental",
        label: "Geistige Ermüdung",
        subtitle: "Habe ich lange konzentriert gearbeitet?",
        detail:
          "Zeichen: Flüchtigkeitsfehler, denselben Satz mehrmals lesen, Gereiztheit. Erste Reaktion: kurze Pause ohne Bildschirmarbeit oder eine andere Art von Aufgabe.",
      },
      {
        id: "physical",
        label: "Körperliche Ermüdung",
        subtitle: "Habe ich mich körperlich angestrengt?",
        detail:
          "Zeichen: schwere Arme und Beine, der Kopf kann klar sein. Erste Reaktion: ausruhen, essen, trinken. Wird es nach kleiner Anstrengung tagelang schlechter, gehört das in die Praxis.",
      },
      {
        id: "bored",
        label: "Langeweile",
        subtitle: "Hat mich überhaupt etwas gefordert?",
        detail:
          "Zeichen: Du willst etwas tun, findest aber nichts, das den Kopf beschäftigt. Erste Reaktion: eine Aufgabe mit mehr Anspruch, Neuem oder Sinn, nicht noch mehr Ausruhen.",
      },
    ],
    renderSvg: (sel) => {
      const target = [
        [306, 118],
        [414, 118],
        [414, 226],
        [306, 226],
      ][sel]!;
      return svg(
        { aria: "Zustands-Kompass mit vier Feldern", height: 344 },
        `<circle cx="360" cy="172" r="82" class="svg-card"/>
        <circle cx="360" cy="172" r="70" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 7"/>
        ${arrow(360, 172, target[0]!, target[1]!, "var(--accent)", 5)}<circle cx="360" cy="172" r="8" fill="var(--accent)"/>
        ${STATES.map(
          (s, i) => `<g ${hotspot("state-compass", i, sel, `${s.title}: ${s.sign}. Zuerst: ${s.first}`)}>
          <rect x="${s.x}" y="${s.y}" width="244" height="114" rx="12" class="svg-card"/>
          <rect x="${s.x}" y="${s.y + 12}" width="6" height="90" rx="3" fill="${FILL[s.tone]}"/>
          ${lines(s.x + 20, s.y + 30, [s.title], "svg-label")}
          ${lines(s.x + 20, s.y + 53, [s.sign])}
          ${lines(s.x + 20, s.y + 80, ["Zuerst:"], "svg-sub")}
          ${lines(s.x + 20, s.y + 98, [s.first], "svg-small-strong")}</g>`,
        ).join("")}`,
      );
    },
  },
  "impulse-timeline": {
    id: "impulse-timeline",
    title: "Wann setzt welche Strategie an?",
    caption: "Links ist der Drang noch klein, rechts schon groß. Die Kurve ist ein Schema ohne Messwerte.",
    ariaLabel: "Zeitachse mit fünf Strategien von früh nach spät",
    parts: [
      {
        id: "select",
        label: "1 · Wählen",
        subtitle: "Die Versuchung kommt gar nicht vor",
        detail: "Sam schreibt in der Bücherei. Dort läuft keine Serie, also muss Sam auch keiner widerstehen.",
      },
      {
        id: "modify",
        label: "2 · Verändern",
        subtitle: "Der Ort bleibt, die Umgebung wird anders",
        detail:
          "Sam bleibt zu Hause, legt aber das Handy in den Flur, schaltet die automatische Wiedergabe aus und stellt die Unterlagen bereit.",
      },
      {
        id: "attend",
        label: "3 · Hinschauen",
        subtitle: "Die Aufmerksamkeit lenken",
        detail: "Das Handy liegt in Sichtweite. Sam richtet den Blick auf den Text und dreht das Display um.",
      },
      {
        id: "appraise",
        label: "4 · Bewerten",
        subtitle: "Anders über die Versuchung denken",
        detail:
          "Der Reiz wirkt schon. Sam sagt sich, dass die Serie auch morgen noch da ist. Das kostet mehr Mühe als ein Handy im Flur.",
      },
      {
        id: "suppress",
        label: "5 · Unterdrücken",
        subtitle: "Zuletzt bleibt nur Zusammenreißen",
        detail:
          "Der Drang ist jetzt am stärksten. Manchmal geht es nicht anders, als Plan für jeden Abend ist es der mühsamste Weg.",
      },
    ],
    renderSvg: (sel) => {
      const xs = [82, 221, 360, 499, 638];
      const ys = [142, 128, 104, 74, 44];
      return svg(
        { aria: "Zeitachse mit fünf Strategien, dazu die ansteigende Stärke des Drangs", height: 330 },
        `${lines(28, 28, ["Stärke des Drangs (Schema)"], "svg-small-strong")}
        <path d="M28 146C130 144 190 138 260 122S430 96 499 74S640 46 692 30V168H28Z" fill="var(--viz-b)" opacity="0.16"/>
        <path d="M28 146C130 144 190 138 260 122S430 96 499 74S640 46 692 30" fill="none" stroke="var(--viz-b)" stroke-width="3"/>
        ${arrow(28, 178, 694, 178)}
        ${IMPULSE.map(
          (s, i) => `<g ${hotspot("impulse-timeline", i, sel, `Strategie ${i + 1}: ${s.title.join(" ")}. Beispiel: ${s.sub.join(" ")}`)}>
          <line x1="${xs[i]}" y1="${ys[i]}" x2="${xs[i]}" y2="196" class="svg-grid"/>
          <rect x="${xs[i]! - 65}" y="196" width="130" height="112" rx="12" class="svg-card"/>
          ${badge(xs[i]!, 178, i + 1, i < 2 ? "ok" : i < 4 ? "b" : "warn")}
          ${lines(xs[i]!, 222, s.title, "svg-card-title", "middle", 16)}
          ${lines(xs[i]!, 266, s.sub, "svg-sub", "middle", 16)}</g>`,
        ).join("")}`,
      );
    },
  },
  "help-ladder": {
    id: "help-ladder",
    title: "Erst die Gefahr, dann der Rest",
    caption: "Von oben nach unten wird es weniger dringend. Prüfe immer zuerst die oberste Stufe.",
    ariaLabel: "Fünf Stufen der Dringlichkeit",
    parts: [
      {
        id: "call-112",
        label: "Sofort 112",
        subtitle: "Ein Leben ist in Gefahr",
        detail:
          "Ruf die 112 und bleib bei der Person, bis Hilfe da ist. Das gilt auch, wenn du unsicher bist, ob es wirklich so ernst ist.",
      },
      {
        id: "stop-driving",
        label: "Sofort anhalten",
        subtitle: "Schläfrig am Steuer",
        detail:
          "Halt an der nächsten sicheren Stelle an und schlaf 10 bis 20 Minuten. Bist du danach noch schläfrig, fährst du nicht weiter.",
      },
      {
        id: "today",
        label: "Heute Hilfe",
        subtitle: "Ernst, aber gerade keine akute Gefahr",
        detail:
          "Praxis, psychiatrische Klinik oder Krisendienst noch am selben Tag. Zum Reden ist die TelefonSeelsorge rund um die Uhr da. Spitzt es sich zu: 112.",
      },
      {
        id: "appointment",
        label: "Termin",
        subtitle: "Beschwerden halten an",
        detail:
          "Hausarztpraxis oder psychotherapeutische Sprechstunde. Wer viel trinkt und aufhören will, macht den Termin, bevor er aufhört. Bis dahin keine Selbstdiagnose.",
      },
      {
        id: "self-help",
        label: "Selbst ausprobieren",
        subtitle: "Klarer Grund und keine Warnzeichen",
        detail:
          "Schlaf, Pausen, ein kleiner erster Schritt. Bleibt es trotzdem über Wochen schlecht, wird daraus ein Termin.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Fünf Stufen der Dringlichkeit, oben die dringendste", height: 332 },
        `${arrow(26, 24, 26, 310, "var(--muted)", 3)}
        ${URGENCY.map((u, i) => {
          const y = 20 + i * 60;
          return `<g ${hotspot("help-ladder", i, sel, `${u.pill}: ${u.text}`)}>
          <rect x="50" y="${y}" width="646" height="50" rx="12" class="svg-card"/>
          <rect x="60" y="${y + 10}" width="164" height="30" rx="8" fill="${FILL[u.tone]}"/>
          <text x="142" y="${y + 30}" text-anchor="middle" class="svg-on-fill">${esc(u.pill)}</text>
          ${lines(240, y + 30, [u.text], "svg-tiny")}</g>`;
        }).join("")}`,
      ),
  },
  "avoidance-loop": {
    id: "avoidance-loop",
    title: "Aufgabe, Gefühl, Ausweichen und der Ausstieg",
    caption: "Die Erleichterung nach dem Ausweichen hält den Kreislauf am Laufen.",
    ariaLabel: "Kreislauf des Aufschiebens mit Ausstieg",
    parts: [
      {
        id: "task",
        label: "1 · Aufgabe",
        subtitle: "Sie ist unklar, langweilig oder macht Druck",
        detail: "Kim sieht die Belege für die Steuererklärung. Die Aufgabe selbst ist noch gar nicht das Problem.",
      },
      {
        id: "feeling",
        label: "2 · Gefühl",
        subtitle: "Überforderung, Unsicherheit, Langeweile",
        detail:
          "In Kims Bauch zieht sich etwas zusammen. Wer dieses Gefühl bemerkt und benennt, hat schon einen Ansatzpunkt gefunden.",
      },
      {
        id: "avoid",
        label: "3 · Ausweichen",
        subtitle: "Kurz erleichtert, die Aufgabe bleibt",
        detail:
          "Kim putzt das Bad. Das Gefühl lässt nach, und genau das belohnt das Ausweichen. Morgen fühlt sich die Aufgabe noch unangenehmer an.",
      },
      {
        id: "exit",
        label: "4 · Ausstieg",
        subtitle: "Benennen, dann ein kleiner Schritt",
        detail:
          "„Ich bin überfordert, weil es so viele Belege sind. Ich lege jetzt nur die Mappe auf den Tisch.“ Kein Vorwurf, dafür ein Handgriff.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Kreislauf aus Aufgabe, Gefühl und Ausweichen, dazu ein Ausstieg beim Gefühl", height: 330 },
        `${arrow(212, 78, 262, 78, "var(--viz-b)", 3)}${arrow(334, 128, 272, 208, "var(--viz-b)", 3)}${arrow(158, 208, 104, 128, "var(--viz-b)", 3)}
        ${lines(118, 178, ["kurz", "erleichtert"], "svg-sub", "end", 15)}
        ${arrow(444, 90, 500, 140, "var(--success)", 4)}
        ${(
          [
            { x: 28, y: 32, w: 182, title: "Aufgabe", sub: ["Belege sortieren"], tone: "a" },
            { x: 264, y: 32, w: 182, title: "Gefühl", sub: ["„Das ist zu viel.“"], tone: "b" },
            { x: 124, y: 210, w: 182, title: "Ausweichen", sub: ["Erst mal Bad putzen"], tone: "warn" },
            { x: 502, y: 118, w: 192, title: "Ausstieg", sub: ["Gefühl benennen,", "Mappe hinlegen"], tone: "ok" },
          ] as const
        )
          .map(
            (c, i) => `<g ${hotspot("avoidance-loop", i, sel, `${c.title}: ${c.sub.join(" ")}`)}>
          <rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.sub.length > 1 ? 108 : 92}" rx="12" class="svg-card"/>
          ${badge(c.x + 24, c.y + 26, i + 1, c.tone)}
          ${lines(c.x + 46, c.y + 31, [c.title], "svg-label")}${lines(c.x + 18, c.y + 64, c.sub)}</g>`,
          )
          .join("")}`,
      ),
  },
  "first-step-stairs": {
    id: "first-step-stairs",
    title: "Die Wand und die Treppe",
    caption: "Dieselbe Steuererklärung, einmal als ein Block und einmal in Handgriffen.",
    ariaLabel: "Vergleich: hohe Wand gegen Treppe mit kleinen Stufen",
    parts: [
      {
        id: "wall",
        label: "1 · Die Wand",
        subtitle: "„Steuererklärung machen“",
        detail: "Als ein einziger Block ist die Aufgabe so hoch, dass man nicht sieht, wo man anfassen soll.",
      },
      {
        id: "friction",
        label: "2 · Die Steine davor",
        subtitle: "Weg, Vorbereitung, Ablenkung",
        detail:
          "Liegt die Mappe im Keller und das Handy auf dem Tisch, ist auch die kleinste Stufe mühsam. Räum die Steine schon am Vorabend weg.",
      },
      {
        id: "step",
        label: "3 · Die erste Stufe",
        subtitle: "„Mappe auf den Tisch legen“",
        detail: "Ein Handgriff ist sichtbar, dauert wenige Minuten und hat ein klares Ende. Mehr muss am Anfang nicht sein.",
      },
      {
        id: "next",
        label: "4 · Die nächsten Stufen",
        subtitle: "Weitermachen fällt oft leichter",
        detail:
          "Begonnene Aufgaben werden eher wieder aufgenommen. Eine Garantie ist das nicht, deshalb legst du die nächste Stufe gleich mit fest.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Links eine hohe Wand, rechts eine Treppe mit kleinen Stufen und Steinen davor", height: 340 },
        `<line x1="20" y1="300" x2="700" y2="300" stroke="var(--muted)" stroke-width="2"/>
        ${person(44, 299, 62, "var(--viz-a)")}
        <g ${hotspot("first-step-stairs", 0, sel, "Die Wand: Steuererklärung machen, alles auf einmal")}>
          <rect x="84" y="66" width="164" height="234" rx="6" class="svg-card"/>
          <path d="M84 113H248M84 160H248M84 207H248M84 254H248M166 66V113M125 113V160M207 113V160M166 160V207M125 207V254M207 207V254M166 254V300" class="svg-grid"/>
          <rect x="94" y="146" width="144" height="62" rx="8" class="svg-card"/>
          ${lines(166, 171, ["Steuererklärung", "machen"], "svg-card-title", "middle", 18)}
        </g>${badge(166, 46, 1, "warn")}
        ${person(290, 299, 62, "var(--viz-a)")}
        <g ${hotspot("first-step-stairs", 1, sel, "Steine vor der Treppe: Weg, Vorbereitung, Ablenkung")}>
          <rect x="314" y="218" width="82" height="82" rx="10" class="svg-card"/>
          <ellipse cx="335" cy="290" rx="16" ry="9" fill="var(--viz-b)"/><ellipse cx="371" cy="290" rx="17" ry="9" fill="var(--viz-b)" opacity="0.7"/><ellipse cx="354" cy="275" rx="14" ry="8" fill="var(--viz-b)" opacity="0.85"/>
          ${lines(355, 237, ["Reibung"], "svg-card-title", "middle")}
        </g>${badge(355, 200, 2, "b")}
        <g ${hotspot("first-step-stairs", 2, sel, "Die erste Stufe: Mappe auf den Tisch legen")}>
          <rect x="404" y="252" width="120" height="48" rx="4" class="svg-card"/>
          ${lines(464, 272, ["Mappe auf", "den Tisch"], "svg-small-strong", "middle", 16)}
        </g>${badge(464, 234, 3, "ok")}
        <g ${hotspot("first-step-stairs", 3, sel, "Die nächsten Stufen: Belege sortieren, eintragen, abschicken")}>
          <path d="M524 300V212H580V164H636V116H696V300Z" class="svg-card" stroke-linejoin="round"/>
          ${lines(610, 262, ["sortieren,", "eintragen,", "abschicken"], "svg-sub", "middle", 16)}
        </g>${badge(666, 96, 4, "c")}`,
      ),
  },
  "plan-anatomy": {
    id: "plan-anatomy",
    title: "Bauteile eines Plans und seine echte Wirkung",
    caption: "Oben der Plan, unten das Hindernis und die Wirkung aus den Studien.",
    ariaLabel: "Bauteile eines Wenn-Dann-Plans und Balken zur Wirkung",
    parts: [
      {
        id: "if",
        label: "1 · Wenn",
        subtitle: "Der Auslöser ist eindeutig",
        detail:
          "Zeit mit Ort, ein Abschnitt der Aufgabe oder ein Gefühl. Prüffrage: Würdest du sicher merken, dass der Moment da ist?",
      },
      {
        id: "then",
        label: "2 · Dann",
        subtitle: "Die Handlung ist ein Handgriff",
        detail: "Sichtbar und in wenigen Minuten erledigt. „Mich kümmern“ ist keine Handlung, „die Anzeige öffnen“ schon.",
      },
      {
        id: "obstacle",
        label: "3 · Hindernis",
        subtitle: "Ein zweites Wenn-Dann für den Störfall",
        detail: "Überlege, was dich am ehesten aufhält, und lege vorher fest, was du dann tust.",
      },
      {
        id: "effect",
        label: "4 · Wirkung",
        subtitle: "Belegt, aber klein",
        detail:
          "2006 nannte eine Auswertung d = 0,65. Die aktuelle Auswertung von 642 Vergleichen findet für Verhalten 0,27. Rechnet man die Publikationsverzerrung heraus, bleiben über alle Zielgrößen etwa 0,15.",
      },
    ],
    renderSvg: (sel) => {
      const x0 = 506;
      const scale = 200;
      const bars = [
        ["2006, alle Ziele", 0.65, "var(--muted)"],
        ["2025, Verhalten", 0.27, "var(--viz-b)"],
        ["2025, korrigiert", 0.15, "var(--viz-c)"],
      ] as const;
      return svg(
        { aria: "Wenn-Teil, Dann-Teil, Hindernis und drei Balken zur Wirkung", height: 350 },
        `${arrow(330, 76, 382, 76, "var(--accent)", 4)}
        <g ${hotspot("plan-anatomy", 0, sel, "Wenn: eindeutiger Auslöser")}>
          <rect x="24" y="24" width="304" height="104" rx="12" class="svg-card"/>${badge(48, 50, 1, "a")}
          ${lines(70, 55, ["Wenn"], "svg-label")}${lines(42, 86, ["ich die Kaffeetasse", "weggeräumt habe,"], "svg-tiny")}</g>
        <g ${hotspot("plan-anatomy", 1, sel, "Dann: konkrete Handlung")}>
          <rect x="386" y="24" width="310" height="104" rx="12" class="svg-card"/>${badge(410, 50, 2, "ok")}
          ${lines(432, 55, ["dann"], "svg-label")}${lines(404, 86, ["öffne ich die Stellenanzeige."], "svg-tiny")}</g>
        ${arrow(176, 130, 176, 168, "var(--viz-b)", 3, "5 5")}
        <g ${hotspot("plan-anatomy", 2, sel, "Hindernis: Plan für den Störfall")}>
          <rect x="24" y="170" width="304" height="156" rx="12" class="svg-card"/>${badge(48, 196, 3, "b")}
          ${lines(70, 201, ["Hindernis"], "svg-label")}${lines(42, 236, ["Wenn das Telefon klingelt,", "dann lasse ich es klingeln", "und rufe später zurück."], "svg-tiny", "start", 20)}</g>
        <g ${hotspot("plan-anatomy", 3, sel, "Wirkung: 0,65 in alter Auswertung, 0,27 für Verhalten, 0,15 korrigiert")}>
          <rect x="386" y="170" width="310" height="156" rx="12" class="svg-card"/>${badge(410, 196, 4, "c")}
          ${lines(432, 201, ["Wirkung (Effektgröße d)"], "svg-label")}
          ${[0, 0.2, 0.5, 0.8].map((t) => `<line x1="${x0 + t * scale}" y1="216" x2="${x0 + t * scale}" y2="298" class="svg-grid"/><text x="${x0 + t * scale}" y="313" text-anchor="middle" class="svg-sub-tiny">${String(t).replace(".", ",")}</text>`).join("")}
          ${bars
            .map(
              ([label, d, fill], i) =>
                `<text x="398" y="${234 + i * 27}" class="svg-sub-tiny">${label}</text><rect data-effect="${d}" x="${x0}" y="${222 + i * 27}" width="${(d * scale).toFixed(1)}" height="16" rx="3" fill="${fill}"/><text x="${x0 + d * scale + 6}" y="${234 + i * 27}" class="svg-small-strong">${String(d).replace(".", ",")}</text>`,
            )
            .join("")}</g>`,
      );
    },
  },
  "time-bars": {
    id: "time-bars",
    title: "Kims Belege: Gefühl, Erfahrung, Plan",
    caption: "Alle Balken haben denselben Maßstab in Minuten. Die Zahlen gehören zu Kims erfundenem Beispiel.",
    ariaLabel: "Zeitbalken: Bauchgefühl, letzte Male, Plan mit Puffer und Gestrichenes",
    parts: [
      {
        id: "gut",
        label: "1 · Bauchgefühl",
        subtitle: "45 Minuten",
        detail: "Kim stellt sich vor, dass alles glatt läuft. Fehlende Belege und Unterbrechungen kommen in der Vorstellung nicht vor.",
      },
      {
        id: "past",
        label: "2 · Die letzten Male",
        subtitle: "80, 90 und 95 Minuten",
        detail: "Dieselbe Aufgabe hat jedes Mal etwa doppelt so lange gedauert. Diese Zahlen sagen mehr über Samstag aus als das Gefühl.",
      },
      {
        id: "plan",
        label: "3 · Der Plan",
        subtitle: "90 Minuten und 30 Minuten Puffer",
        detail: "Der Puffer ist kein Zeichen von Langsamkeit. Er fängt auf, was dazwischenkommt. Wie groß er sein muss, zeigt dir deine eigene Erfahrung.",
      },
      {
        id: "cut",
        label: "4 · Gestrichen",
        subtitle: "Fenster putzen, 40 Minuten",
        detail: "Was diese Woche niemand vermisst, fällt weg. Dadurch wird überhaupt erst Platz für den Puffer.",
      },
    ],
    renderSvg: (sel) => {
      const bar = (min: number, y: number, h: number, fill: string, from = 0, extra = "") =>
        `<rect data-minutes="${min}" x="${T0 + from * PX}" y="${y}" width="${min * PX}" height="${h}" rx="4" fill="${fill}" ${extra}/>`;
      const row = (i: number, y: number, h: number, title: string, body: string, aria: string) =>
        `<g ${hotspot("time-bars", i, sel, aria)}><rect x="16" y="${y}" width="688" height="${h}" rx="10" class="svg-card"/>${badge(36, y + h / 2, i + 1, (["warn", "a", "ok", "b"] as const)[i]!)}${lines(56, y + h / 2 + 5, [title], "svg-card-title")}${body}</g>`;
      return svg(
        { aria: "Vier Zeilen mit Zeitbalken im selben Maßstab", height: 338 },
        `${row(0, 16, 50, "Bauchgefühl", `${bar(45, 31, 20, "var(--warn)")}${lines(T0 + 45 * PX + 8, 46, ["45 Min."], "svg-small-strong")}`, "Bauchgefühl: 45 Minuten")}
        ${row(1, 74, 84, "Letzte Male", [80, 90, 95].map((m, i) => `${bar(m, 84 + i * 23, 16, "var(--viz-a)")}${lines(T0 + m * PX + 8, 97 + i * 23, [`${m} Min.`], "svg-small-strong")}`).join(""), "Letzte Male: 80, 90 und 95 Minuten")}
        ${row(2, 166, 56, "Plan mit Puffer", `${bar(90, 184, 22, "var(--success)")}${bar(30, 184, 22, "var(--success)", 90, 'opacity="0.38"')}<text x="${T0 + 45 * PX}" y="200" text-anchor="middle" class="svg-on-fill">90 Min.</text><text x="${T0 + 105 * PX}" y="200" text-anchor="middle" class="svg-small-strong">+ 30 Puffer</text>`, "Plan: 90 Minuten und 30 Minuten Puffer")}
        ${row(3, 230, 50, "Gestrichen", `<rect data-minutes="40" x="${T0}" y="245" width="${40 * PX}" height="20" rx="4" fill="none" stroke="var(--viz-b)" stroke-width="2" stroke-dasharray="5 4"/><line x1="${T0 - 4}" y1="255" x2="${T0 + 40 * PX + 4}" y2="255" stroke="var(--viz-b)" stroke-width="2.5"/>${lines(T0 + 40 * PX + 14, 260, ["Fenster putzen (40 Min.)"], "svg-sub")}`, "Gestrichen: Fenster putzen, 40 Minuten")}
        ${[0, 30, 60, 90, 120, 150].map((m) => `<line x1="${T0 + m * PX}" y1="286" x2="${T0 + m * PX}" y2="296" stroke="var(--muted)" stroke-width="1.5"/><text x="${T0 + m * PX}" y="312" text-anchor="middle" class="svg-sub-tiny">${m}</text>`).join("")}
        <line x1="${T0}" y1="291" x2="${T0 + 150 * PX}" y2="291" stroke="var(--muted)" stroke-width="1.5"/>
        ${lines(56, 312, ["Minuten"], "svg-sub")}`,
      );
    },
  },
};

export function renderFigure(figureId: string, selectedIndex: number): string {
  const fig = FIGURES[figureId];
  if (!fig) return "";
  const idx = Math.max(0, Math.min(fig.parts.length - 1, selectedIndex));
  const part = fig.parts[idx]!;
  return `<section class="panel figure-panel" aria-labelledby="fig-${fig.id}">
    <div class="panel-heading"><span class="eyebrow">SCHAUBILD · ENTDECKEN</span></div>
    <h2 id="fig-${fig.id}">${esc(fig.title)}</h2>
    <p class="small">${esc(fig.caption)}</p>
    <div class="figure-frame">${fig.renderSvg(idx)}</div>
    <div class="figure-tabs" role="group" aria-label="${esc(fig.ariaLabel)}">${fig.parts
      .map(
        (p, i) =>
          `<button type="button" class="figure-tab${i === idx ? " active" : ""}" data-figure="${fig.id}" data-part="${i}" aria-pressed="${i === idx}">${esc(p.label)}</button>`,
      )
      .join("")}</div>
    <div class="figure-detail" role="status" aria-live="polite">
      <strong>${esc(part.label)}: ${esc(part.subtitle)}</strong>
      <p>${esc(part.detail)}</p>
    </div>
  </section>`;
}
