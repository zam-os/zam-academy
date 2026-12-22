import { arrow, badge, type FigureDef, FILL, glyph, hotspot, lines, svg } from "./kit";

const EXPERIENCES = [
  { cx: 150, cy: 88, title: "Abschalten", need: ["Die Arbeit läuft", "im Kopf weiter?"], glyph: "moon", tone: "a" },
  { cx: 570, cy: 88, title: "Entspannung", need: ["Angespannt und", "unter Strom?"], glyph: "cup", tone: "ok" },
  { cx: 150, cy: 252, title: "Könnenserlebnis", need: ["Nichts gefordert,", "nichts geschafft?"], glyph: "star", tone: "b" },
  { cx: 570, cy: 252, title: "Selbstbestimmung", need: ["Den ganzen Tag", "fremdbestimmt?"], glyph: "choice", tone: "c" },
] as const;

/** Working day 8:00 to 16:30 to scale. */
const DAY_X0 = 24;
const DAY_PX = 1.31;
const dayAt = (minutes: number): number => DAY_X0 + minutes * DAY_PX;
const BREAKS = [
  { from: 120, len: 5, time: "10:00 Uhr", title: "5 Minuten", sub: "Fenster, Blick ins Grüne", tone: "ok" },
  { from: 255, len: 30, time: "12:15 Uhr", title: "30 Minuten", sub: "Ruhepause nach Gesetz", tone: "a" },
  { from: 420, len: 10, time: "15:00 Uhr", title: "10 Minuten", sub: "Tee mit einem Kollegen", tone: "ok" },
] as const;
/** Solved word puzzles after the break (Kang & Kurtzberg 2019). */
const PUZZLES = [
  ["Papier oder Computer", 8.1, "var(--success)"],
  ["Handy", 6.4, "var(--viz-b)"],
  ["Keine Pause", 5.3, "var(--muted)"],
] as const;
const PUZZLE_PX = 46;

/** Effect sizes of the movement picture: 150 pixels are 1,0. */
const EFFECT_PX = 150;
const EFFECTS = [
  { title: "Eine Einheit", energy: 0.47, tired: 0.03, tone: "ok" },
  { title: "Mehrere Wochen", energy: 0.42, tired: -0.37, tone: "a" },
] as const;

/** Building blocks by minutes (to scale) and effort (drawn, not measured). */
const BLOCK_X0 = 86;
const BLOCK_PX = 4.6;
const BLOCKS = [
  { min: 5, y: 244, left: false, title: "Sprachnachricht", gives: "Verbundenheit", glyph: "people", tone: "a" },
  { min: 20, y: 190, left: false, title: "Ein paar Puzzleteile", gives: "Können", glyph: "star", tone: "b" },
  { min: 60, y: 140, left: false, title: "Tee mit Toni", gives: "Verbundenheit", glyph: "people", tone: "a" },
  { min: 90, y: 88, left: false, title: "Chorprobe", gives: "Können", glyph: "star", tone: "b" },
  { min: 120, y: 38, left: true, title: "Reparaturcafé", gives: "Sinn", glyph: "heart", tone: "c" },
] as const;

const de = (n: number): string => String(n).replace(".", ",").replace("-", "−");

export const LB4_FIGURES: Readonly<Record<string, FigureDef>> = {
  "four-experiences": {
    id: "four-experiences",
    title: "Was hat mir heute gefehlt?",
    caption: "Von der Frage in der Mitte führt ein Weg zu jeder der vier Erfahrungen. Alle vier an einem Abend sind nicht nötig.",
    ariaLabel: "Vier Erholungserfahrungen rund um die Frage, was heute gefehlt hat",
    parts: [
      {
        id: "detachment",
        label: "Abschalten",
        subtitle: "Die Arbeit ist aus dem Kopf",
        detail: "Hilft, wenn Gedanken kreisen. Geeignet ist, was dich ganz beansprucht: ein Rezept, ein Ballspiel, ein Gespräch über etwas anderes.",
      },
      {
        id: "relaxation",
        label: "Entspannung",
        subtitle: "Körper und Gedanken werden ruhig",
        detail: "Hilft bei Anspannung. Geeignet ist, was dich wenig fordert: Tee am Fenster, leise Musik, eine warme Dusche, eine Folge der Lieblingsserie.",
      },
      {
        id: "mastery",
        label: "Könnenserlebnis",
        subtitle: "Etwas Kniffliges gelingt",
        detail: "Hilft nach öden Tagen. Es darf anstrengen: ein neuer Griff auf der Gitarre, das erste Sauerteigbrot, ein schwerer Kletterweg.",
      },
      {
        id: "control",
        label: "Selbstbestimmung",
        subtitle: "Du entscheidest, was passiert",
        detail: "Hilft, wenn andere den Tag bestimmt haben. Dazu gehört freie Zeit ohne Programm, auch wenn am Ende gar nichts Besonderes geschieht.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "In der Mitte die Frage, was heute gefehlt hat, darum vier Erfahrungen", height: 340 },
        `${EXPERIENCES.map((e) => {
          const [side, up] = [Math.sign(e.cx - 360), Math.sign(e.cy - 170)];
          return arrow(360 + side * 60, 170 + up * 23, 360 + side * 100, 170 + up * 38, FILL[e.tone], 5);
        }).join("")}
        <circle cx="360" cy="170" r="58" class="svg-card"/>${lines(360, 156, ["Was hat mir", "heute", "gefehlt?"], "svg-card-title", "middle", 19)}
        ${EXPERIENCES.map(
          (e, i) => `<g ${hotspot("four-experiences", i, sel, `${e.title}. Passt bei: ${e.need.join(" ")}`)}>
          <ellipse cx="${e.cx}" cy="${e.cy}" rx="134" ry="70" class="svg-card"/>
          <circle cx="${e.cx - 92}" cy="${e.cy}" r="29" fill="${FILL[e.tone]}" opacity="0.16"/>${glyph(e.glyph, e.cx - 92, e.cy, FILL[e.tone])}
          ${lines(e.cx - 54, e.cy - 18, [e.title], "svg-label")}${lines(e.cx - 54, e.cy + 8, e.need, "svg-sub")}</g>`,
        ).join("")}`,
      ),
  },
  "workday-breaks": {
    id: "workday-breaks",
    title: "Ein Bürotag mit drei Pausen",
    caption: "Die Leiste von 8 bis 16:30 Uhr ist maßstäblich. Darunter steht, was ein Versuch zur Handypause ergab.",
    ariaLabel: "Arbeitstag mit drei Pausen und Balken aus einem Versuch",
    parts: [
      {
        id: "morning",
        label: "1 · Vormittags",
        subtitle: "Fünf Minuten, bevor es zäh wird",
        detail: "Alex hängt die Pause an einen festen Moment: gleich nach der Besprechung ans offene Fenster. So muss niemand daran denken.",
      },
      {
        id: "lunch",
        label: "2 · Ruhepause",
        subtitle: "30 Minuten schreibt das Gesetz vor",
        detail:
          "Bei mehr als sechs bis zu neun Stunden Arbeit sind es mindestens 30 Minuten, darüber 45. Teilen darf man in Abschnitte ab 15 Minuten.",
      },
      {
        id: "afternoon",
        label: "3 · Nachmittags",
        subtitle: "Zehn Minuten in Gesellschaft",
        detail: "Reden und Ausruhen taten in einer Tagebuchstudie gut. Wer in der Pause weiterarbeitet, hat wenig davon.",
      },
      {
        id: "phone",
        label: "4 · Handy oder nicht?",
        subtitle: "Gelöste Worträtsel nach der Pause",
        detail:
          "Nach einer Pause auf Papier oder am Computer lösten die Studierenden im Schnitt 8,1 Rätsel, nach der Handypause 6,4 und ganz ohne Pause 5,3.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Arbeitstag von 8 bis 16:30 Uhr mit drei Pausen, darunter drei Balken mit gelösten Rätseln", height: 350 },
        `<rect x="${DAY_X0}" y="34" width="${510 * DAY_PX}" height="36" rx="7" class="svg-track"/>
        ${[0, 120, 240, 360, 480].map((m) => `<line x1="${dayAt(m)}" y1="28" x2="${dayAt(m)}" y2="34" stroke="var(--muted)" stroke-width="1.5"/><text x="${dayAt(m)}" y="22" text-anchor="${m === 0 ? "start" : "middle"}" class="svg-sub-tiny">${8 + m / 60} Uhr</text>`).join("")}
        ${BREAKS.map((b, i) => {
          const x = 24 + i * 228;
          const mid = dayAt(b.from + b.len / 2);
          return `<rect data-break="${b.len}" x="${dayAt(b.from)}" y="30" width="${(b.len * DAY_PX).toFixed(2)}" height="44" rx="2" fill="${FILL[b.tone]}"/>
          <path d="M${mid.toFixed(1)} 76V88L${x + 107} 100V108" fill="none" stroke="${FILL[b.tone]}" stroke-width="2.2"/>
          <g ${hotspot("workday-breaks", i, sel, `Pause ${i + 1}, ${b.time}: ${b.title}, ${b.sub}`)}>
          <rect x="${x}" y="108" width="214" height="80" rx="12" class="svg-card"/>${badge(x + 24, 132, i + 1, b.tone)}
          ${lines(x + 44, 137, [`${b.time} · ${b.title}`], "svg-small-strong")}${lines(x + 16, 170, [b.sub], "svg-sub")}</g>`;
        }).join("")}
        <g ${hotspot("workday-breaks", 3, sel, "Versuch: 8,1 Rätsel nach anderen Pausen, 6,4 nach der Handypause, 5,3 ohne Pause")}>
          <rect x="24" y="202" width="670" height="132" rx="12" class="svg-card"/>${badge(48, 226, 4, "b")}
          ${lines(68, 231, ["Gelöste Rätsel nach der Pause"], "svg-label")}
          ${PUZZLES.map(([label, n, fill], i) => {
            const y = 246 + i * 28;
            return `${lines(44, y + 15, [label], "svg-tiny")}<rect data-puzzles="${n}" x="214" y="${y}" width="${(n * PUZZLE_PX).toFixed(1)}" height="20" rx="4" fill="${fill}"/>${lines(214 + n * PUZZLE_PX + 8, y + 15, [de(n)], "svg-small-strong")}`;
          }).join("")}</g>`,
      ),
  },
  "movement-effects": {
    id: "movement-effects",
    title: "Heute mehr Energie, mit der Zeit weniger Müdigkeit",
    caption: "Die Balken zeigen Effektgrößen. Nach oben heißt mehr, nach unten weniger.",
    ariaLabel: "Wirkung einer Einheit, Wirkung mehrerer Wochen, Natur als Zusammenhang und die Grenze",
    parts: [
      {
        id: "one-session",
        label: "1 · Eine Einheit",
        subtitle: "Energie steigt, Müdigkeit bleibt",
        detail: "In 16 Studien stieg das Energiegefühl nach einer Einheit um 0,47. Bei der Müdigkeit lag der Unterschied bei 0,03, also praktisch bei null.",
      },
      {
        id: "weeks",
        label: "2 · Mehrere Wochen",
        subtitle: "Jetzt sinkt auch die Müdigkeit",
        detail:
          "Mit regelmäßigem Training stieg die Energie um 0,42, und die Müdigkeit sank um 0,37. Die beiden Auswertungen rechnen etwas verschieden, vergleiche also nur grob.",
      },
      {
        id: "nature",
        label: "3 · Natur",
        subtitle: "Ein Zusammenhang, keine bewiesene Wirkung",
        detail:
          "Ab etwa 120 Minuten pro Woche im Grünen berichteten mehr Menschen gute Gesundheit. Vielleicht gehen Gesunde auch einfach öfter hinaus.",
      },
      {
        id: "limit",
        label: "4 · Stopp",
        subtitle: "Wird es nach Anstrengung schlechter?",
        detail:
          "Dann nicht durchbeißen, sondern schonen und in die Hausarztpraxis gehen. Schmerz oder Druck in der Brust, auch leichter, oder Atemnot: sofort 112.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Balken für Energie und Müdigkeit nach einer Einheit und nach mehreren Wochen, daneben Natur und Stopp", height: 316 },
        `${EFFECTS.map((e, i) => {
          const x = 16 + i * 232;
          const zero = 162;
          const bar = (cx: number, value: number, fill: string, key: string, label: string) => {
            const h = Math.abs(value) * EFFECT_PX;
            const y = value >= 0 ? zero - h : zero;
            return `<rect data-effect-${key}="${value}" x="${cx - 27}" y="${y.toFixed(1)}" width="54" height="${h.toFixed(1)}" rx="3" fill="${fill}"/>
              ${lines(cx, value >= 0 ? y - 8 : y + h + 18, [value > 0 && key === "energy" ? `+${de(value)}` : de(value)], "svg-small-strong", "middle")}${lines(cx, 262, [label], "svg-tiny", "middle")}`;
          };
          return `<g ${hotspot("movement-effects", i, sel, `${e.title}: Energie plus ${de(e.energy)}, Müdigkeit ${de(e.tired)}`)}>
          <rect x="${x}" y="16" width="220" height="284" rx="12" class="svg-card"/>${badge(x + 24, 40, i + 1, e.tone)}${lines(x + 44, 45, [e.title], "svg-label")}
          <line x1="${x + 18}" y1="${zero}" x2="${x + 202}" y2="${zero}" stroke="var(--muted)" stroke-width="2"/>${lines(x + 18, zero - 6, ["0"], "svg-sub-tiny")}
          ${bar(x + 70, e.energy, "var(--success)", "energy", "Energie")}${bar(x + 154, e.tired, "var(--viz-b)", "tired", "Müdigkeit")}
          ${lines(x + 110, 286, [i === 0 ? "direkt danach" : "mit Training"], "svg-sub", "middle")}</g>`;
        }).join("")}
        <g ${hotspot("movement-effects", 2, sel, "Natur: Zusammenhang mit guter Gesundheit, Ursache offen")}>
          <rect x="480" y="16" width="224" height="136" rx="12" class="svg-card"/>${badge(504, 40, 3, "c")}${lines(524, 45, ["120 Min. Natur"], "svg-label")}
          ${glyph("tree", 520, 92, "var(--success)")}<path d="M546 92H638" stroke="var(--muted)" stroke-width="2.6" stroke-dasharray="5 5"/>${glyph("heart", 662, 92, "var(--viz-b)")}
          <circle cx="592" cy="92" r="13" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.6"/>${lines(592, 97, ["?"], "svg-small-strong", "middle")}
          ${lines(592, 138, ["Ursache offen"], "svg-sub", "middle")}</g>
        <g ${hotspot("movement-effects", 3, sel, "Stopp: Wird es nach Anstrengung schlechter, erst ärztlich klären")}>
          <rect x="480" y="164" width="224" height="136" rx="12" class="svg-card"/>
          <path d="M521 178H541L555 192V212L541 226H521L507 212V192Z" fill="var(--warn)"/>${lines(531, 207, ["4"], "svg-on-fill", "middle")}
          ${lines(570, 196, ["Danach tage-", "lang schlechter?"], "svg-card-title", "start", 18)}
          ${lines(500, 256, ["Schonen und einen Termin", "in der Praxis machen"], "svg-sub", "start", 18)}</g>`,
      ),
  },
  "recovery-blocks": {
    id: "recovery-blocks",
    title: "Bausteine nach Zeit und Kraft",
    caption: "Die Zeit ist maßstäblich, die Kraft nur geschätzt. Das grüne Feld zeigt, was auch an müden Abenden geht.",
    ariaLabel: "Fünf Bausteine, geordnet nach Zeit und Kraft",
    parts: [
      {
        id: "voice-note",
        label: "1 · 5 Minuten",
        subtitle: "Sprachnachricht an eine Freundin",
        detail: "Verbundenheit ohne Verabredung. Eine lustige Kleinigkeit vom Tag genügt, eine Antwort muss nicht sofort kommen.",
      },
      {
        id: "puzzle",
        label: "2 · 20 Minuten",
        subtitle: "Ein paar Puzzleteile",
        detail: "Das Puzzle bleibt auf dem Tisch liegen. Jedes Teil, das passt, ist ein kleiner Erfolg, und aufhören geht jederzeit.",
      },
      {
        id: "tea",
        label: "3 · 1 Stunde",
        subtitle: "Tee mit Toni in der Küche",
        detail: "Das geht zu Hause, während Kims Kind nebenan schläft. Ein Gespräch kostet trotzdem etwas Kraft, darum liegt der Baustein knapp über dem grünen Feld.",
      },
      {
        id: "choir",
        label: "4 · 90 Minuten",
        subtitle: "Chorprobe",
        detail: "Kostet mehr Kraft und einen festen Termin. Dafür gibt es Können und Gemeinschaft zusammen. Gut für Tage mit etwas Reserve.",
      },
      {
        id: "repair",
        label: "5 · 2 Stunden",
        subtitle: "Mithelfen im Reparaturcafé",
        detail: "Hier kommt Sinn dazu: Ein Toaster läuft wieder, jemand freut sich. Einmal im Monat reicht völlig.",
      },
    ],
    renderSvg: (sel) => {
      const x = (min: number): number => BLOCK_X0 + min * BLOCK_PX;
      return svg(
        { aria: "Diagramm: waagerecht die Zeit bis zwei Stunden, senkrecht die Kraft, darin fünf Bausteine", height: 336 },
        `<rect x="${BLOCK_X0}" y="158" width="${64 * BLOCK_PX}" height="122" rx="10" fill="var(--success)" opacity="0.14"/>${lines(BLOCK_X0 + 8, 176, ["müder Abend"], "svg-sub")}
        ${arrow(BLOCK_X0, 280, 706, 280, "var(--muted)", 2)}${arrow(BLOCK_X0, 280, BLOCK_X0, 18, "var(--muted)", 2)}
        ${[5, 20, 60, 90, 120].map((m) => `<line x1="${x(m)}" y1="280" x2="${x(m)}" y2="287" stroke="var(--muted)" stroke-width="1.6"/><text x="${x(m)}" y="303" text-anchor="middle" class="svg-sub-tiny">${m}</text>`).join("")}
        ${lines(700, 326, ["Minuten"], "svg-sub", "end")}${lines(20, 34, ["mehr", "Kraft"], "svg-sub", "start", 15)}${lines(20, 262, ["wenig", "Kraft"], "svg-sub", "start", 15)}
        ${BLOCKS.map((b, i) => {
          const cx = x(b.min);
          const cardX = b.left ? cx - 194 : cx + 16;
          return `<g ${hotspot("recovery-blocks", i, sel, `${b.title}: ${b.min} Minuten, gibt ${b.gives}`)}>
          <rect x="${cardX}" y="${b.y - 23}" width="178" height="46" rx="10" class="svg-card"/>
          ${glyph(b.glyph, cardX + 22, b.y, FILL[b.tone])}${lines(cardX + 44, b.y - 3, [b.title], "svg-small-strong")}${lines(cardX + 44, b.y + 14, [b.gives], "svg-sub-tiny")}
          <circle data-minutes-at="${b.min}" cx="${cx}" cy="${b.y}" r="12" fill="${FILL[b.tone]}"/><text x="${cx}" y="${b.y + 4.5}" text-anchor="middle" class="svg-badge-num">${i + 1}</text></g>`;
        }).join("")}`,
      );
    },
  },
};
