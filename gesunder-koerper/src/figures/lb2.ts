import { type FigureDef, FILL, glyph, hotspot, lines, svg, type Tone } from "./kit";

const STEPS: readonly { readonly pill: string; readonly text: readonly [string, string, string?]; readonly tone: Tone }[] = [
  { pill: "Sofort 112", text: ["Druck in der Brust, Lähmung, gestörte Sprache, Zusammenbruch,", "verwirrt bei Hitze. Taub im Genital- oder Gesäßbereich: sofort", "ins Krankenhaus. Kommst du nicht hin: 112"], tone: "warn" },
  { pill: "Heute abklären", text: ["Enge in der Brust nur bei Anstrengung.", "Luftnot oder Herzstolpern nach einem Infekt"], tone: "b" },
  { pill: "Pause", text: ["Fieber, Gliederschmerzen.", "Erst gesund werden, dann zwei bis drei Tage warten"], tone: "a" },
  { pill: "Weiter", text: ["Außer Atem, aber sprechen geht noch.", "Muskelkater: pausieren oder Leichtes tun"], tone: "ok" },
];

/** Relative mortality risk by amount of leisure-time activity, none = 1 (arem-2015). */
const DOSE = [
  { risk: 1, amount: ["keine", "Bewegung"], text: "1,00" },
  { risk: 0.8, amount: ["unter der", "Empfehlung"], text: "0,80" },
  { risk: 0.69, amount: ["ein- bis", "zweifach"], text: "0,69" },
  { risk: 0.63, amount: ["zwei- bis", "dreifach"], text: "0,63" },
  { risk: 0.61, amount: ["drei- bis", "fünffach"], text: "0,61" },
] as const;
const DOSE_BASE = 262;
const DOSE_PX = 200;

/** Median steps per day and relative mortality risk of the four quarters (paluch-2022). */
const STEP_QUARTERS = [
  { steps: 3553, risk: 1, text: "1,00" },
  { steps: 5801, risk: 0.6, text: "0,60" },
  { steps: 7842, risk: 0.55, text: "0,55" },
  { steps: 10901, risk: 0.47, text: "0,47" },
] as const;
const stepX = (steps: number): number => 64 + steps * 0.052;
const riskY = (risk: number): number => 262 - risk * 200;

/** Eight invented hours, in minutes; the bars are drawn to scale. */
const DAY_PX = 1.05;
const DAY_X0 = 184;
type Kind = "sit" | "break" | "brisk" | "stand" | "heavy" | "free";
const KIND_FILL: Record<Kind, string> = {
  sit: "var(--viz-a)",
  break: "var(--viz-b)",
  brisk: "var(--accent)",
  stand: "var(--viz-c)",
  heavy: "var(--warn)",
  free: "var(--line)",
};
const WORKDAYS: readonly { readonly title: string; readonly sub: string; readonly bars: readonly (readonly [Kind, number, string?])[] }[] = [
  { title: "Alex heute", sub: "im Büro", bars: [["sit", 420, "Sitzen, 420 Minuten"], ["stand", 60]] },
  {
    title: "Alex mit Plan",
    sub: "im Büro",
    bars: [
      ...Array.from({ length: 8 }, () => [["sit", 45], ["break", 5]] as const).flat(),
      ["brisk", 20],
      ["stand", 60],
    ],
  },
  { title: "Toni im Dienst", sub: "in der Pflege", bars: [["heavy", 150, "Heben, Lagern"], ["stand", 270, "Gehen und Stehen, 270 Minuten"], ["sit", 60]] },
  { title: "Toni am freien Tag", sub: "gleiche acht Stunden", bars: [["free", 300], ["brisk", 30], ["free", 150]] },
];

export const LB2_FIGURES: Readonly<Record<string, FigureDef>> = {
  "stop-ladder": {
    id: "stop-ladder",
    title: "Vier Stufen: weiter, Pause, abklären, 112",
    caption: "Lies von oben. Passt eine Zeile zu dem, was du siehst, gilt sie. Im Zweifel nimmst du die höhere Stufe.",
    ariaLabel: "Vier Stufen der Dringlichkeit mit Beispielen",
    parts: [
      {
        id: "now",
        label: "Sofort 112",
        subtitle: "Hier zählen Minuten",
        detail:
          "Druck, Schmerz oder Enge in der Brust länger als fünf Minuten oder in Ruhe, plötzliche Lähmung oder Taubheit einer Körperseite, gestörte Sprache oder gestörtes Sehen, Zusammenbruch, Verwirrtheit bei Hitze. Bei Taubheit im Genital- oder Gesäßbereich oder neuer Lähmung im Bein geht es sofort ins Krankenhaus. Kommst du nicht sofort hin, ruf die 112.",
      },
      {
        id: "today",
        label: "Heute abklären",
        subtitle: "Training beenden und noch heute anrufen",
        detail:
          "Enge in der Brust, die nur bei Anstrengung kommt und in der Pause vergeht. Luftnot oder Herzstolpern nach einem Infekt. Kommt etwas davon in Ruhe, gilt die 112.",
      },
      {
        id: "pause",
        label: "Pause",
        subtitle: "Heute kein Sport",
        detail:
          "Mit Fieber oder Gliederschmerzen trainierst du nicht. Warte, bis alle Beschwerden weg sind, und gib zwei bis drei Tage dazu. Nach Fieber fragst du in der Praxis.",
      },
      {
        id: "go",
        label: "Weiter",
        subtitle: "Das gehört dazu",
        detail:
          "Du bist außer Atem und kannst noch sprechen, dir ist warm, das Herz schlägt schneller. Muskelkater nach ein bis zwei Tagen ist harmlos. Bis er nachlässt, machst du Pause oder etwas Leichtes.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Vier Stufen von Sofort 112 oben bis Weiter unten", height: 332 },
        STEPS.map(
          (s, i) => `<g ${hotspot("stop-ladder", i, sel, `${s.pill}: ${s.text.join(" ")}`)}>
          <rect x="16" y="${14 + i * 78}" width="${688 - i * 40}" height="70" rx="12" class="svg-card"/>
          <rect x="30" y="${32 + i * 78}" width="142" height="34" rx="9" fill="${FILL[s.tone]}"/>
          <text x="101" y="${53 + i * 78}" text-anchor="middle" class="svg-on-fill">${s.pill}</text>
          ${lines(190, (s.text[2] ? 34 : 43) + i * 78, s.text.filter((t) => t !== undefined), "svg-tiny", "start", s.text[2] ? 18 : 19)}</g>`,
        ).join(""),
      ),
  },
  "dose-curve": {
    id: "dose-curve",
    title: "Der größte Unterschied liegt am Anfang",
    caption: "Sterberisiko im Vergleich zu Menschen ohne Bewegung in der Freizeit. Beobachteter Zusammenhang, Balken maßstäblich.",
    ariaLabel: "Fünf Balken für das relative Sterberisiko nach Bewegungsmenge",
    parts: [
      { id: "none", label: "Keine", subtitle: "Der Vergleichswert: 1,00", detail: "Mit dieser Gruppe werden alle anderen verglichen. Ausgewertet wurden rund 661 000 Erwachsene, die im Mittel 14 Jahre beobachtet wurden." },
      { id: "below", label: "Unter der Empfehlung", subtitle: "20 % niedrigeres Risiko", detail: "Schon wer weniger als 150 mäßig anstrengende Minuten schaffte, hatte ein deutlich niedrigeres Risiko. Zwischen diesen beiden Balken liegt der größte Schritt." },
      { id: "once", label: "1- bis 2-fach", subtitle: "31 % niedrigeres Risiko", detail: "Das entspricht der Empfehlung der WHO: 150 bis 300 mäßig anstrengende Minuten pro Woche oder die Hälfte sehr anstrengend." },
      { id: "twice", label: "2- bis 3-fach", subtitle: "37 % niedrigeres Risiko", detail: "Mehr Bewegung ging mit noch etwas weniger Risiko einher. Der zusätzliche Gewinn ist aber kleiner als bei den ersten Minuten." },
      { id: "more", label: "3- bis 5-fach", subtitle: "39 % niedrigeres Risiko", detail: "Danach wird der Balken kaum noch kürzer. Eine Beobachtungsstudie beweist keine Ursache: Gesündere Menschen bewegen sich auch mehr." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Balken: 1,00 ohne Bewegung, 0,80 unter der Empfehlung, 0,69, 0,63 und 0,61 darüber", height: 330 },
        `${lines(40, 30, ["Relatives Sterberisiko"], "svg-label")}
        ${lines(680, 30, ["Vielfaches der Mindestempfehlung (150 Minuten pro Woche)"], "svg-sub-tiny", "end")}
        ${DOSE.map((d, i) => {
          const x = 46 + i * 128;
          const top = DOSE_BASE - d.risk * DOSE_PX;
          return `<g ${hotspot("dose-curve", i, sel, `${d.amount.join(" ")}: ${d.text}`)}>
          <rect x="${x}" y="50" width="116" height="264" rx="10" class="svg-card"/>
          <rect data-risk="${d.risk}" x="${x + 28}" y="${top.toFixed(1)}" width="60" height="${(d.risk * DOSE_PX).toFixed(1)}" rx="5" fill="${i === 0 ? "var(--muted)" : "var(--accent)"}"/>
          <text x="${x + 58}" y="${(top + 20).toFixed(1)}" text-anchor="middle" class="svg-on-fill">${d.text}</text>
          ${lines(x + 58, 282, d.amount, "svg-tiny", "middle", 16)}</g>`;
        }).join("")}
        <line x1="141" y1="${DOSE_BASE - DOSE_PX}" x2="674" y2="${DOSE_BASE - DOSE_PX}" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="4 5"/>
        <line x1="40" y1="${DOSE_BASE}" x2="680" y2="${DOSE_BASE}" stroke="var(--ink)" stroke-width="1.6"/>`,
      ),
  },
  "step-curve": {
    id: "step-curve",
    title: "Die Schrittkurve fällt am Anfang am steilsten",
    caption: "Sterberisiko im Vergleich zum Viertel mit den wenigsten Schritten. Beobachteter Zusammenhang, Achsen maßstäblich.",
    ariaLabel: "Kurve aus vier Punkten: mehr Schritte, niedrigeres Risiko, mit zwei Bereichen, in denen sie flacher wird",
    parts: [
      { id: "q1", label: "3 553 Schritte", subtitle: "Der Vergleichswert: 1,00", detail: "So viele Schritte ging das Viertel mit den wenigsten Schritten im Mittel. Hier fällt die Kurve am steilsten." },
      { id: "q2", label: "5 801 Schritte", subtitle: "40 % niedrigeres Risiko", detail: "Rund 2 200 Schritte mehr, das sind etwa 20 Minuten Gehen. Nirgends sonst in der Kurve ist der Unterschied so groß." },
      { id: "q3", label: "7 842 Schritte", subtitle: "45 % niedrigeres Risiko", detail: "Ab 60 Jahren flacht die Kurve im Bereich von 6 000 bis 8 000 Schritten ab. Darüber bleibt das Risiko niedrig, es sinkt nur kaum noch weiter." },
      { id: "q4", label: "10 901 Schritte", subtitle: "53 % niedrigeres Risiko", detail: "Unter 60 flacht die Kurve bei 8 000 bis 10 000 Schritten ab. Eine Schwelle bei 10 000 zeigt sie nicht. Diese Zahl stammt aus der Werbung." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Vier Messpunkte: 3 553 Schritte und Risiko 1,00; 5 801 und 0,60; 7 842 und 0,55; 10 901 und 0,47", height: 336 },
        `${lines(64, 28, ["Relatives Sterberisiko"], "svg-label")}
        <rect data-band="60plus" x="${stepX(6000)}" y="42" width="${2000 * 0.052}" height="220" fill="var(--viz-c)" opacity="0.2"/>
        <rect data-band="under60" x="${stepX(8000)}" y="42" width="${2000 * 0.052}" height="220" fill="var(--viz-b)" opacity="0.2"/>
        ${lines(stepX(7000), 60, ["ab 60", "flacher"], "svg-tiny", "middle", 15)}${lines(stepX(9000), 60, ["unter 60", "flacher"], "svg-tiny", "middle", 15)}
        ${[0, 0.5, 1].map((r) => `<line x1="64" y1="${riskY(r)}" x2="688" y2="${riskY(r)}" class="svg-grid"/>${lines(56, riskY(r) + 4, [["0", "0,5", "1"][r * 2]!], "svg-sub-tiny", "end")}`).join("")}
        <path d="${STEP_QUARTERS.map((q, i) => `${i ? "L" : "M"}${stepX(q.steps).toFixed(1)} ${riskY(q.risk).toFixed(1)}`).join("")}" fill="none" stroke="var(--accent)" stroke-width="3"/>
        ${STEP_QUARTERS.map((q, i) => {
          const x = stepX(q.steps);
          const y = riskY(q.risk);
          return `<g ${hotspot("step-curve", i, sel, `${q.steps} Schritte: ${q.text}`)}>
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="24" fill="var(--accent)" opacity="${i === sel ? 0.25 : 0}"/>
          <circle data-steps="${q.steps}" data-risk="${q.risk}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === sel ? 10 : 7}" fill="var(--accent)" stroke="var(--surface)" stroke-width="2.4"/>
          ${lines(x, y + 38, [q.text], "svg-label", "middle")}</g>`;
        }).join("")}
        ${[0, 2, 4, 6, 8, 10, 12].map((k) => lines(stepX(k * 1000), 282, [k ? `${k} 000` : "0"], "svg-sub-tiny", "middle")).join("")}
        ${lines(376, 304, ["Schritte pro Tag"], "svg-tiny", "middle")}
        ${lines(376, 324, ["Punkte: mittlere Schrittzahl der vier Viertel in 15 Studien"], "svg-sub-tiny", "middle")}`,
      ),
  },
  "workday-bars": {
    id: "workday-bars",
    title: "Vier mal acht Stunden",
    caption: "Erfundene Beispiele. Die Balken sind maßstäblich.",
    ariaLabel: "Vier Balken zu je acht Stunden für Alex und Toni",
    parts: [
      { id: "alex-now", label: "Alex heute", subtitle: "Sieben Stunden Sitzen am Stück", detail: "Nur eine Stunde vergeht im Stehen oder Gehen. Wer so arbeitet, gewinnt schon mit kleinen Unterbrechungen." },
      { id: "alex-plan", label: "Alex mit Plan", subtitle: "Acht Gehpausen und ein zügiger Weg", detail: "Achtmal fünf Minuten gehen und 20 Minuten zügig um den Block. Alex sitzt eine Stunde weniger, ohne einen einzigen Extratermin." },
      { id: "toni-shift", label: "Toni im Dienst", subtitle: "Viel Bewegung, wenig Erholung", detail: "Heben, Lagern und langes Stehen belasten einseitig und lassen kaum Pausen. Danach braucht Toni zuerst Erholung und keinen Rat, sich mehr zu bewegen." },
      { id: "toni-free", label: "Toni am freien Tag", subtitle: "30 Minuten Bewegung nach eigener Wahl", detail: "Bei einer Radtour bestimmt Toni Tempo und Pausen selbst. Der Rest des Tages bleibt frei für Erholung." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Balken über je 480 Minuten: Sitzen, Gehpausen, zügige Bewegung, Stehen und Gehen, schwere Arbeit, freie Zeit", height: 344 },
        `${WORKDAYS.map((d, i) => {
          const y = 14 + i * 66;
          let x = DAY_X0;
          const bars = d.bars
            .map(([kind, minutes, text]) => {
              const w = minutes * DAY_PX;
              const g = `<rect data-kind="${kind}" data-minutes="${minutes}" x="${x.toFixed(2)}" y="${y + 14}" width="${w.toFixed(2)}" height="30" fill="${KIND_FILL[kind]}"/>${text ? `<text x="${(x + 10).toFixed(1)}" y="${y + 34}" class="svg-on-fill">${text}</text>` : ""}`;
              x += w;
              return g;
            })
            .join("");
          return `<g ${hotspot("workday-bars", i, sel, `${d.title}, ${d.sub}`)}>
          <rect x="16" y="${y}" width="688" height="58" rx="12" class="svg-card"/>
          ${glyph(i < 2 ? "work" : i === 2 ? "heart" : "sun", 38, y + 29, i === 2 ? "var(--warn)" : "var(--accent)")}
          ${lines(62, y + 27, [d.title], "svg-small-strong")}${lines(62, y + 44, [d.sub], "svg-sub-tiny")}
          ${bars}</g>`;
        }).join("")}
        ${[0, 2, 4, 6, 8].map((h) => lines(DAY_X0 + h * 60 * DAY_PX, 292, [h ? `${h} h` : "0"], "svg-sub-tiny", "middle")).join("")}
        ${(
          [
            ["sit", "Sitzen", 20],
            ["break", "Gehpausen", 102],
            ["brisk", "Zügig, selbst gewählt", 206],
            ["stand", "Stehen und Gehen", 366],
            ["heavy", "Schwere Arbeit", 506],
            ["free", "Frei", 632],
          ] as const
        )
          .map(([k, t, x]) => `<rect x="${x}" y="312" width="14" height="14" rx="3" fill="${KIND_FILL[k]}" stroke="var(--muted)" stroke-width="0.8"/>${lines(x + 20, 323, [t], "svg-tiny")}`)
          .join("")}`,
      ),
  },
};
