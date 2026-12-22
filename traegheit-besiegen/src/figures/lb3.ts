import { arrow, badge, type FigureDef, FILL, glyph, hotspot, lines, person, svg } from "./kit";

const QUESTIONS = [
  { x: 140, title: "Warum?", good: "Ich will ausruhen", bad: "Ich weiche aus", tone: "a" },
  { x: 306, title: "Danach?", good: "Es geht mir gut", bad: "Ich bin gereizt", tone: "b" },
  { x: 472, title: "Weggefallen?", good: "Nichts Wichtiges", bad: "Schlaf oder Anruf", tone: "c" },
] as const;

/** Evening clock: 20:00 to 24:00 to scale. */
const EVENING_X0 = 116;
const EVENING_PX = 2.4;
const at = (minutes: number): number => EVENING_X0 + minutes * EVENING_PX;
const EPISODE = 50;
const EXITS = [
  { min: 25, title: "Vor dem Start", sub: ["Ende festlegen,", "Automatik aus"], tone: "ok" },
  { min: 80, title: "Nach Folge 1", sub: ["Weiter nur, wenn", "du es startest"], tone: "a" },
  { min: 130, title: "Schlusspunkt", sub: ["22:10 Uhr: aus,", "ab ins Bad"], tone: "ok" },
  { min: 200, title: "Mittendrin", sub: ["23:20 Uhr: Folge 4", "läuft schon"], tone: "warn" },
] as const;

/** Dream sleep in the three nights: start and width in pixels. A drawing of the direction, not a measurement. */
const NIGHTS = [
  { label: ["Ohne Alkohol"], awake: 26, rem: [[96, 20], [200, 32], [312, 46], [424, 60]], tone: "ok" },
  { label: ["Niedrige Menge", "bis 0,50 g pro kg"], awake: 26, rem: [[118, 14], [214, 24], [326, 34], [436, 46]], tone: "b" },
  { label: ["Hohe Menge", "ab 0,85 g pro kg"], awake: 12, rem: [[226, 14], [336, 22], [444, 30]], tone: "warn" },
] as const;
const NIGHT_X = 182;
const NIGHT_W = 510;

export const LB3_FIGURES: Readonly<Record<string, FigureDef>> = {
  "three-questions": {
    id: "three-questions",
    title: "Die Drei-Fragen-Weiche",
    caption: "Jede Antwort lenkt den Medienabend nach oben oder nach unten. Zähle nicht, sondern schau auf das Gesamtbild.",
    ariaLabel: "Weiche mit drei Fragen und einer durchgestrichenen Stoppuhr",
    parts: [
      {
        id: "why",
        label: "1 · Warum?",
        subtitle: "Der Grund für das Einschalten",
        detail:
          "Sam will nach einem vollen Tag ausruhen: nach oben. Sam will die Bewerbung nicht sehen: nach unten. Von außen sehen beide Abende gleich aus.",
      },
      {
        id: "after",
        label: "2 · Danach?",
        subtitle: "Das Gefühl nach dem Ausschalten",
        detail: "Zufrieden, ruhiger, noch ein Lächeln im Gesicht: Das spricht für Erholung. Gereizt oder leer spricht dagegen.",
      },
      {
        id: "displaced",
        label: "3 · Weggefallen?",
        subtitle: "Was in dieser Zeit nicht stattfand",
        detail:
          "War sonst nichts dran, ist alles gut. Fehlen am Morgen Schlaf, ein Anruf oder ein Treffen, auf das du dich gefreut hast, war der Preis hoch.",
      },
      {
        id: "clock",
        label: "4 · Keine Stoppuhr",
        subtitle: "Minuten allein verraten es nicht",
        detail:
          "Drei Stunden mit Freunden am freien Tag können erholen, zwanzig Minuten Ausweichen nicht. Auch „aktiv oder passiv“ ist keine verlässliche Regel.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Drei Fragen in einer Reihe. Nach oben führt ein Gleis zu Erholung, nach unten eines zu Flucht", height: 340 },
        `<path d="M84 170Q100 52 160 52H600" fill="none" stroke="var(--success)" stroke-width="5" stroke-linecap="round"/>
        <path d="M84 170Q100 288 160 288H600" fill="none" stroke="var(--warn)" stroke-width="5" stroke-linecap="round"/>
        <rect x="580" y="28" width="126" height="46" rx="10" fill="var(--success)"/>${lines(643, 56, ["Eher Erholung"], "svg-on-fill", "middle")}
        <rect x="580" y="266" width="126" height="46" rx="10" fill="var(--warn)"/>${lines(643, 294, ["Eher Flucht"], "svg-on-fill", "middle")}
        <g ${hotspot("three-questions", 3, sel, "Keine Stoppuhr: Minuten allein verraten es nicht")}>
          <circle cx="76" cy="170" r="56" class="svg-card"/>
          <circle cx="76" cy="160" r="22" fill="none" stroke="var(--muted)" stroke-width="2.4"/><path d="M76 138V130M70 128H82M76 160V147M76 160L85 165" fill="none" stroke="var(--muted)" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M52 184L100 136" stroke="var(--warn)" stroke-width="4" stroke-linecap="round"/>
          ${lines(76, 206, ["Minuten"], "svg-sub", "middle")}
        </g>${badge(118, 122, 4, "warn")}
        ${QUESTIONS.map(
          (q, i) => `${arrow(q.x + 78, 122, q.x + 78, 60, "var(--success)", 2.6)}${arrow(q.x + 78, 218, q.x + 78, 280, "var(--warn)", 2.6)}
          <g ${hotspot("three-questions", i, sel, `${q.title} Nach oben: ${q.good}. Nach unten: ${q.bad}`)}>
          <rect x="${q.x}" y="92" width="156" height="156" rx="12" class="svg-card"/>
          ${lines(q.x + 78, 118, [q.good], "svg-small-strong", "middle")}
          <rect x="${q.x + 10}" y="132" width="136" height="76" rx="10" fill="var(--accent-soft)"/>
          ${lines(q.x + 78, 192, [q.title], "svg-label", "middle")}
          ${lines(q.x + 78, 232, [q.bad], "svg-small-strong", "middle")}
          ${badge(q.x + 78, 154, i + 1, q.tone)}</g>`,
        ).join("")}`,
      ),
  },
  "evening-exits": {
    id: "evening-exits",
    title: "Vier Ausstiege an einem Serienabend",
    caption: "Alle Folgen dauern 50 Minuten und sind im selben Maßstab gezeichnet. Alex’ Abend ist erfunden.",
    ariaLabel: "Zeitleiste von 20 bis 24 Uhr mit vier Ausstiegspunkten",
    parts: [
      {
        id: "before",
        label: "1 · Vor dem Start",
        subtitle: "Hier fällt die Entscheidung am leichtesten",
        detail:
          "Noch läuft nichts, der Drang ist klein. Alex legt zwei Folgen fest, schaltet die automatische Wiedergabe aus und weiß, was danach kommt.",
      },
      {
        id: "first-end",
        label: "2 · Nach Folge 1",
        subtitle: "Ohne Automatik entsteht eine Lücke",
        detail: "Das Bild bleibt stehen. Alex entscheidet selbst, ob es weitergeht. Mit Automatik läuft hier schon die nächste Folge.",
      },
      {
        id: "planned-end",
        label: "3 · Schlusspunkt",
        subtitle: "Der Abspann der zweiten Folge",
        detail: "„Wenn der Abspann läuft, dann gehe ich ins Bad.“ Der Moment ist nicht zu übersehen, und die Handlung steht schon fest.",
      },
      {
        id: "midway",
        label: "4 · Mittendrin",
        subtitle: "Der schwerste Moment zum Aufhören",
        detail:
          "Die Geschichte ist gerade spannend, und müde bist du auch. Aufhören geht hier trotzdem. Einfacher wird es, wenn du morgen wieder bei Punkt 1 ansetzt.",
      },
    ],
    renderSvg: (sel) => {
      const episodes = (n: number, y: number, fill: string) =>
        Array.from({ length: n }, (_, i) => {
          const x = at(30 + i * EPISODE);
          return `<rect data-episode="${EPISODE}" x="${x}" y="${y}" width="${EPISODE * EVENING_PX}" height="34" rx="5" fill="${fill}" stroke="var(--surface)" stroke-width="2"/><text x="${x + (EPISODE * EVENING_PX) / 2}" y="${y + 22}" text-anchor="middle" class="svg-on-fill">Folge ${i + 1}</text>`;
        }).join("");
      return svg(
        { aria: "Zwei Zeitleisten: oben vier Folgen mit Automatik, unten zwei Folgen mit Schlusspunkt", height: 336 },
        `${[0, 60, 120, 180, 240].map((m) => `<line x1="${at(m)}" y1="36" x2="${at(m)}" y2="180" class="svg-grid"/><text x="${at(m)}" y="28" text-anchor="middle" class="svg-sub-tiny">${20 + m / 60} Uhr</text>`).join("")}
        ${lines(16, 66, ["Automatik", "läuft"], "svg-small-strong", "start", 16)}${episodes(4, 54, "var(--viz-b)")}
        ${lines(16, 132, ["Mit", "Schlusspunkt"], "svg-small-strong", "start", 16)}${episodes(2, 120, "var(--viz-a)")}
        <rect x="${at(130)}" y="120" width="${110 * EVENING_PX}" height="34" rx="5" fill="none" stroke="var(--success)" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="${at(165)}" y="142" text-anchor="middle" class="svg-small-strong">Bad, Bett, Schlaf</text>
        ${EXITS.map((e, i) => {
          const cx = 98 + i * 175;
          const laneY = i === 3 ? 88 : 154;
          return `<path d="M${at(e.min)} ${laneY}V196L${cx} 214V226" fill="none" stroke="${FILL[e.tone]}" stroke-width="2.4"/><circle cx="${at(e.min)}" cy="${laneY}" r="5" fill="${FILL[e.tone]}"/>
          <g ${hotspot("evening-exits", i, sel, `Ausstieg ${i + 1}: ${e.title}. ${e.sub.join(" ")}`)}>
          <rect x="${cx - 82}" y="226" width="164" height="94" rx="12" class="svg-card"/>
          ${badge(cx - 62, 246, i + 1, e.tone)}${lines(cx - 44, 251, [e.title], "svg-card-title")}
          ${lines(cx - 68, 282, e.sub)}</g>`;
        }).join("")}`,
      );
    },
  },
  "two-ways": {
    id: "two-ways",
    title: "Langer Weg zum Handy, kurzer Weg zum Buch",
    caption: "Sams Abend von oben betrachtet. Bremse und Erleichterung gehören zusammen.",
    ariaLabel: "Plan mit Handy im Flur, Bremse in der App, Buch auf dem Sofa und Ausnahmen",
    parts: [
      {
        id: "place",
        label: "1 · Ort",
        subtitle: "Das Handy lädt im Flur",
        detail: "Der Griff neben den Teller fällt weg. Wer etwas nachsehen will, muss aufstehen und merkt dabei, was er gerade tut.",
      },
      {
        id: "brake",
        label: "2 · Bremse in der App",
        subtitle: "Kurz warten, dann „Doch nicht“",
        detail:
          "Im Versuch mit Videoclips wirkte das Angebot abzubrechen am stärksten, das Warten etwas schwächer. Ein bloßer Satz zum Nachdenken änderte nichts.",
      },
      {
        id: "alternative",
        label: "3 · Alternative",
        subtitle: "Das Buch liegt aufgeschlagen da",
        detail: "Ein praktischer Rat: Leg am Nachmittag bereit, was am Abend dran sein soll. Dann musst du nicht erst suchen, wenn du müde bist.",
      },
      {
        id: "exceptions",
        label: "4 · Ausnahmen",
        subtitle: "Wichtiges klingelt durch",
        detail:
          "Pflegedienst, Kind oder Warn-App dürfen auch bei „Nicht stören“ stören. Mach einen Testanruf. Im Flugmodus käme nichts davon an.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Sam auf dem Sofa, links ein langer Weg mit Hürde zum Handy, rechts ein kurzer Weg zum Buch, oben die Ausnahmen", height: 336 },
        `<path d="M400 222H208" stroke="var(--viz-b)" stroke-width="3" stroke-dasharray="7 6"/>${arrow(200, 222, 172, 222, "var(--viz-b)", 3)}
        ${arrow(504, 222, 536, 222, "var(--success)", 6)}
        <path d="M96 146V56H184" fill="none" stroke="var(--viz-a)" stroke-width="2.6"/>${arrow(452, 90, 452, 150, "var(--viz-a)", 2.6)}
        <g ${hotspot("two-ways", 3, sel, "Ausnahmen: Pflegedienst, Familie und Warn-App klingeln durch")}>
          <rect x="184" y="20" width="392" height="70" rx="12" class="svg-card"/>${badge(208, 42, 4, "a")}
          ${lines(230, 47, ["Klingelt trotzdem durch"], "svg-label")}
          ${lines(230, 72, ["✓ Pflegedienst   ✓ Familie   ✓ Warn-App"], "svg-tiny")}</g>
        <g ${hotspot("two-ways", 0, sel, "Ort: Das Handy lädt im Flur")}>
          <rect x="20" y="146" width="152" height="152" rx="12" class="svg-card"/>${badge(44, 170, 1, "b")}
          ${glyph("phone", 96, 204, "var(--viz-b)")}${lines(96, 252, ["Handy im Flur"], "svg-card-title", "middle")}${lines(96, 274, ["aufstehen nötig"], "svg-sub", "middle")}</g>
        <g ${hotspot("two-ways", 1, sel, "Bremse in der App: zehn Sekunden warten, dann Doch nicht")}>
          <rect x="214" y="146" width="150" height="152" rx="12" class="svg-card"/>${badge(238, 170, 2, "b")}
          ${lines(289, 200, ["10 Sekunden"], "svg-card-title", "middle")}${lines(289, 219, ["warten"], "svg-sub", "middle")}
          <rect x="232" y="240" width="114" height="34" rx="9" fill="var(--accent)"/>${lines(289, 262, ["Doch nicht"], "svg-on-fill", "middle")}</g>
        ${person(452, 206, 50, "var(--viz-a)")}
        <path d="M408 206V190a8 8 0 0 1 16 0V214H480V190a8 8 0 0 1 16 0V206M408 206V236H496V206" fill="var(--surface)" stroke="var(--muted)" stroke-width="2.4" stroke-linejoin="round"/>
        ${lines(452, 262, ["Sam"], "svg-small-strong", "middle")}
        <g ${hotspot("two-ways", 2, sel, "Alternative: Das Buch liegt aufgeschlagen in Griffweite")}>
          <rect x="540" y="146" width="160" height="152" rx="12" class="svg-card"/>${badge(564, 170, 3, "ok")}
          ${glyph("book", 620, 204, "var(--success)")}${lines(620, 252, ["Buch liegt offen"], "svg-card-title", "middle")}${lines(620, 274, ["in Griffweite"], "svg-sub", "middle")}</g>`,
      ),
  },
  "alcohol-night": {
    id: "alcohol-night",
    title: "Was Alkohol mit dem Traumschlaf macht",
    caption: "Farbige Blöcke zeigen den Traumschlaf (REM). Das Bild ist ein Schema: Es zeigt die Richtung, keine gemessenen Minuten.",
    ariaLabel: "Drei Nächte im Vergleich: ohne Alkohol, niedrige Menge, hohe Menge, dazu die unsicheren Punkte",
    parts: [
      {
        id: "none",
        label: "1 · Ohne Alkohol",
        subtitle: "Der Traumschlaf wächst zum Morgen hin",
        detail: "Im Lauf der Nacht wechseln sich die Schlafphasen ab. Die Traumphasen werden gegen Morgen meist länger.",
      },
      {
        id: "low",
        label: "2 · Niedrige Menge",
        subtitle: "Traumschlaf später und kürzer",
        detail:
          "Bis 0,50 g pro Kilogramm Körpergewicht, ungefähr zwei Standardgetränke. Das Fragezeichen steht für das Einschlafen: Ob es bei dieser Menge schneller geht, ist strittig.",
      },
      {
        id: "high",
        label: "3 · Hohe Menge",
        subtitle: "Schneller weg, Traumschlaf stark gestört",
        detail: "Ab 0,85 g pro Kilogramm, ungefähr fünf Standardgetränke. Das Einschlafen ging schneller, der Traumschlaf litt am meisten.",
      },
      {
        id: "uncertain",
        label: "4 · Noch unsicher",
        subtitle: "Einschlafen nach wenig Alkohol, Aufwachen, Schlafdauer",
        detail:
          "Eine Übersicht von 2013 fand schnelleres Einschlafen bei jeder Menge, die von 2025 erst bei hohen. Zu Wachzeiten und Schlafdauer waren die Ergebnisse 2025 zu ungenau für ein Urteil.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Drei Nächte als Streifen. Mit mehr Alkohol beginnen die Traumphasen später und werden kürzer", height: 340 },
        `${lines(NIGHT_X, 26, ["Zubettgehen"], "svg-sub-tiny")}${lines(NIGHT_X + NIGHT_W, 26, ["Morgen"], "svg-sub-tiny", "end")}
        ${NIGHTS.map((n, i) => {
          const y = 36 + i * 80;
          return `<g ${hotspot("alcohol-night", i, sel, `${n.label.join(", ")}: ${["Traumphasen werden zum Morgen länger", "Traumphasen beginnen später und sind kürzer", "schneller eingeschlafen, Traumphasen stark verkürzt"][i]}`)}>
          <rect x="16" y="${y}" width="688" height="70" rx="12" class="svg-card"/>
          ${badge(38, y + 35, i + 1, n.tone)}${lines(58, y + (n.label.length > 1 ? 31 : 40), [n.label[0]!], "svg-card-title")}${n.label[1] ? lines(58, y + 49, [n.label[1]], "svg-sub-tiny") : ""}
          <rect x="${NIGHT_X}" y="${y + 22}" width="${NIGHT_W}" height="26" rx="5" class="svg-track"/>
          <rect data-awake="${i}" x="${NIGHT_X}" y="${y + 22}" width="${n.awake}" height="26" rx="5" fill="var(--viz-b)"/>${i === 1 ? `<text x="${NIGHT_X + n.awake / 2}" y="${y + 40}" text-anchor="middle" class="svg-on-fill">?</text>` : ""}
          ${n.rem.map(([x, w]) => `<rect data-rem="${i}" x="${NIGHT_X + x}" y="${y + 14}" width="${w}" height="42" rx="6" fill="var(--viz-a)"/>`).join("")}</g>`;
        }).join("")}
        <g ${hotspot("alcohol-night", 3, sel, "Noch unsicher: Einschlafen nach wenig Alkohol, Wachzeiten in der Nacht und gesamte Schlafdauer")}>
          <rect x="352" y="280" width="352" height="46" rx="12" class="svg-card" style="stroke-dasharray:6 5"/>${badge(376, 303, 4, "b")}
          ${lines(398, 299, ["? Noch unsicher"], "svg-card-title")}${lines(398, 316, ["Einschlafen nach wenig Alkohol, Aufwachen, Schlafdauer"], "svg-sub-tiny")}</g>
        <rect x="24" y="288" width="16" height="16" rx="4" fill="var(--viz-a)"/>${lines(48, 301, ["Traumschlaf (REM)"], "svg-sub")}
        <rect x="24" y="310" width="16" height="16" rx="4" fill="var(--viz-b)"/>${lines(48, 323, ["Zeit bis zum Einschlafen"], "svg-sub")}`,
      ),
  },
};
