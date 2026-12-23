import { clockSignal, pressureCurve } from "../models/sleep-model-lab";
import { badge, type FigureDef, FILL, glyph, hotspot, lines, svg, type Tone } from "./kit";

/** Hours since midnight to pixels in the day picture, from 6 a.m. to 6 a.m. of the next day. */
const DAY_X0 = 40;
const DAY_PX = 26.6;
const dayX = (t: number): number => DAY_X0 + (t - 6) * DAY_PX;

const MOMENTS: readonly { readonly from: number; readonly to: number; readonly title: string; readonly tone: Tone }[] = [
  { from: 6.2, to: 9, title: "Morgenlicht", tone: "c" },
  { from: 12, to: 15, title: "Nachmittagstief", tone: "b" },
  { from: 18.5, to: 21.5, title: "Abendhoch", tone: "ok" },
  { from: 23, to: 30, title: "Schlafen", tone: "a" },
];

/** Mean sleep per night by age (iqwig-schlafdauer). */
const MEAN_HOURS = [
  { age: "mit etwa 40", hours: 7, text: "7 Stunden" },
  { age: "mit 55 bis 60", hours: 6.5, text: "6,5 Stunden" },
  { age: "mit 80, gesund", hours: 6, text: "6 Stunden" },
] as const;
const HOUR_PX = 21;

const SHELVES = [
  { title: "In Versuchen geprüft", tone: "ok", tips: ["Warm duschen, 1 bis 2 Stunden vorher", "Gedrucktes Buch statt E-Reader"] },
  { title: "Klingt gut, kaum geprüft", tone: "b", tips: ["Festes Abendritual", "Viele einzelne Schlafregeln"] },
  { title: "Stimmt so nicht", tone: "warn", tips: ["Acht Stunden sind Pflicht", "Man gewöhnt sich an zu wenig Schlaf"] },
] as const;

/** Weeks to pixels in the help picture. */
const WEEK_X0 = 210;
const WEEK_PX = 58;

const RING = { cx: 172, cy: 176, r: 112 } as const;
export const RING_PARTS: readonly { readonly from: number; readonly to: number; readonly title: string; readonly text: string; readonly tone: Tone }[] = [
  { from: 21.5, to: 30.5, title: "Nachtdienst", text: "21:30 bis 6:30 Uhr", tone: "b" },
  { from: 30.5, to: 31.5, title: "Heimweg", text: "am besten mit Bus oder Bahn", tone: "warn" },
  { from: 32, to: 36, title: "Schlaf, Teil 1", text: "8 bis 12 Uhr, dunkel und kühl", tone: "a" },
  { from: 37, to: 37.5, title: "Tageslicht", text: "eine halbe Stunde draußen", tone: "c" },
  { from: 40, to: 43, title: "Schlaf, Teil 2", text: "16 bis 19 Uhr, dann wach werden", tone: "a" },
];

/** Arc of the 24-hour ring, midnight at the top. */
function arc(from: number, to: number, r: number): string {
  const at = (t: number): string => {
    const a = (t / 24) * 2 * Math.PI - Math.PI / 2;
    return `${(RING.cx + r * Math.cos(a)).toFixed(1)} ${(RING.cy + r * Math.sin(a)).toFixed(1)}`;
  };
  return `M${at(from)}A${r} ${r} 0 ${to - from > 12 ? 1 : 0} 1 ${at(to)}`;
}

export const LB1_FIGURES: Readonly<Record<string, FigureDef>> = {
  "two-processes": {
    id: "two-processes",
    title: "Zwei Vorgänge steuern deinen Schlaf",
    caption: "Wähle eine Tageszeit. Die Kurven zeigen den Verlauf, sie sind keine Messwerte.",
    ariaLabel: "Tagesverlauf von Schlafdruck und innerer Uhr mit Morgenlicht, Nachmittagstief, Abendhoch und Schlaf",
    parts: [
      {
        id: "morning",
        label: "Morgenlicht",
        subtitle: "Die Uhr wird gestellt",
        detail:
          "Der Schlafdruck ist nach der Nacht niedrig. Licht am Morgen zieht die innere Uhr nach vorn und hält sie im Takt. Steh etwa zur gleichen Zeit auf und geh früh nach draußen.",
      },
      {
        id: "afternoon",
        label: "Nachmittagstief",
        subtitle: "Müde, obwohl nichts passiert ist",
        detail:
          "Schlafdruck ist schon da, und das Wachsignal der Uhr macht eine Pause. Das ist normal. Ein Nickerchen passt am besten jetzt, kurz und früh am Nachmittag.",
      },
      {
        id: "evening",
        label: "Abendhoch",
        subtitle: "Noch einmal hellwach",
        detail:
          "Einige Stunden vor deiner üblichen Schlafenszeit ist das Wachsignal am stärksten. Wer genau jetzt ins Bett geht, liegt leicht wach. Helles Licht schiebt das Hoch noch weiter nach hinten.",
      },
      {
        id: "night",
        label: "Schlafen",
        subtitle: "Beides passt zusammen",
        detail:
          "Der Schlafdruck ist hoch, und das Wachsignal fällt. Im Schlaf sinkt der Druck wieder. Jeder lange Schlaf am späten Nachmittag nimmt etwas davon vorweg.",
      },
    ],
    renderSvg: (sel) => {
      const pressure = pressureCurve(7, "none").filter((p, i) => p.t >= 6 && p.t <= 30 && i % 3 === 0);
      const path = (y: (t: number, v: number) => number): string =>
        pressure.map((p, i) => `${i ? "L" : "M"}${dayX(p.t).toFixed(1)} ${y(p.t, p.value).toFixed(1)}`).join("");
      return svg(
        { aria: "Schlafdruck und Wachsignal der inneren Uhr von 6 Uhr bis 6 Uhr am nächsten Tag", height: 316 },
        `${MOMENTS.map(
          (m, i) => `<g ${hotspot("two-processes", i, sel, m.title)}>
          <rect x="${dayX(m.from).toFixed(1)}" y="50" width="${((m.to - m.from) * DAY_PX).toFixed(1)}" height="206" rx="10" class="svg-card"/>
          ${i === sel ? `<rect x="${dayX(m.from).toFixed(1)}" y="50" width="${((m.to - m.from) * DAY_PX).toFixed(1)}" height="206" rx="10" fill="${FILL[m.tone]}" opacity="0.16"/>` : ""}
          ${lines(dayX((m.from + m.to) / 2), 40, [m.title], i === 1 ? "svg-small-strong" : "svg-small-strong", "middle")}
          ${badge(dayX((m.from + m.to) / 2), 16, i + 1, m.tone)}</g>`,
        ).join("")}
        <g pointer-events="none">
        <path data-curve="pressure" d="${path((_, v) => 252 - v * 210)}" fill="none" stroke="var(--accent)" stroke-width="3.4" stroke-linejoin="round"/>
        <path data-curve="clock" d="${path((t) => 158 - clockSignal(t, 0) * 52)}" fill="none" stroke="var(--viz-b)" stroke-width="3" stroke-dasharray="9 5" stroke-linejoin="round"/>
        </g>
        ${[6, 12, 18, 24, 30].map((t) => lines(dayX(t), 274, [`${t % 24} Uhr`], "svg-sub-tiny", "middle")).join("")}
        <line x1="40" y1="298" x2="72" y2="298" stroke="var(--accent)" stroke-width="3.4"/>${lines(80, 302, ["Schlafdruck"], "svg-tiny")}
        <line x1="180" y1="298" x2="212" y2="298" stroke="var(--viz-b)" stroke-width="3" stroke-dasharray="9 5"/>${lines(220, 302, ["Wachsignal der inneren Uhr"], "svg-tiny")}
        ${lines(680, 302, ["Modell, keine Messwerte"], "svg-sub-tiny", "end")}`,
      );
    },
  },
  "tip-evidence": {
    id: "tip-evidence",
    title: "Mittelwerte und Tipps, nach Belegen sortiert",
    caption: "Die Balken links sind maßstäblich. Rechts stehen Beispiele aus dieser Lektion.",
    ariaLabel: "Mittlere Schlafdauer nach Alter und drei Regale mit Schlaftipps",
    parts: [
      {
        id: "mean",
        label: "Mittelwerte",
        subtitle: "So lange schlafen Erwachsene im Schnitt",
        detail:
          "Mit etwa 40 Jahren sind es rund sieben Stunden, zwischen 55 und 60 rund sechseinhalb und bei gesunden 80-Jährigen rund sechs. Dein eigener Bedarf kann darüber oder darunter liegen.",
      },
      {
        id: "tested",
        label: "Geprüft",
        subtitle: "Mit und ohne verglichen",
        detail:
          "Warm duschen oder baden ein bis zwei Stunden vor dem Schlafen half in einer Übersicht beim Einschlafen, das IQWiG hält den Nutzen für unklar. Mit einem gedruckten Buch schliefen Menschen früher ein als mit einem leuchtenden E-Reader.",
      },
      {
        id: "plausible",
        label: "Plausibel",
        subtitle: "Vernünftig, aber kaum direkt geprüft",
        detail:
          "Viele Regeln passen zu dem, was man über Schlaf weiß. Ob jede einzelne Menschen ohne Schlafstörung hilft, ist kaum untersucht. Probiere aus, was dir guttut.",
      },
      {
        id: "wrong",
        label: "Stimmt so nicht",
        subtitle: "Hier widerspricht die Forschung",
        detail:
          "Acht Stunden sind keine Pflicht. Und wer dauerhaft zu kurz schläft, gewöhnt sich nicht daran: Die Leistung sinkt weiter, das Gefühl der Schläfrigkeit steigt kaum noch.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Links Balken für 7, 6,5 und 6 Stunden Schlaf, rechts drei Regale mit Tipps", height: 316 },
        `<g ${hotspot("tip-evidence", 0, sel, "Mittlere Schlafdauer nach Alter")}>
        <rect x="16" y="16" width="260" height="284" rx="12" class="svg-card"/>
        ${lines(32, 44, ["Schlaf pro Nacht im Mittel"], "svg-label")}
        ${MEAN_HOURS.map(
          (m, i) => `${lines(32, 78 + i * 74, [m.age], "svg-sub")}
          <rect x="32" y="${86 + i * 74}" width="${8 * HOUR_PX}" height="28" rx="5" class="svg-track"/>
          <rect data-hours="${m.hours}" x="32" y="${86 + i * 74}" width="${m.hours * HOUR_PX}" height="28" rx="5" fill="var(--accent)"/>
          <text x="42" y="${105 + i * 74}" class="svg-on-fill">${m.text}</text>`,
        ).join("")}
        <line x1="${32 + 8 * HOUR_PX}" y1="80" x2="${32 + 8 * HOUR_PX}" y2="266" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 4"/>
        ${lines(32 + 8 * HOUR_PX, 286, ["8 Stunden"], "svg-sub-tiny", "middle")}</g>
        ${SHELVES.map(
          (s, i) => `<g ${hotspot("tip-evidence", i + 1, sel, s.title)}>
          <rect x="296" y="${16 + i * 97}" width="408" height="90" rx="12" class="svg-card"/>
          <rect x="296" y="${16 + i * 97}" width="10" height="90" rx="5" fill="${FILL[s.tone]}"/>
          ${lines(324, 42 + i * 97, [s.title], "svg-label")}
          ${lines(324, 65 + i * 97, s.tips, "svg-tiny")}
          ${badge(682, 36 + i * 97, i + 2, s.tone)}</g>`,
        ).join("")}`,
      ),
  },
  "help-path": {
    id: "help-path",
    title: "Wie lange warten, wie lange behandeln?",
    caption: "Die Zeitachse zählt Wochen und ist maßstäblich.",
    ariaLabel: "Zeitachse in Wochen für schlechte Nächte, Verhaltenstherapie, Schlafmittel und Atempausen",
    parts: [
      {
        id: "wait",
        label: "Schlechte Nächte",
        subtitle: "Bis zu einem Monat beobachten",
        detail:
          "Ein paar schlechte Nächte sind normal. Dauert es länger als einen Monat, mit mindestens drei schlechten Nächten pro Woche und schweren Tagen, mach einen Termin in der Praxis.",
      },
      {
        id: "cbt",
        label: "KVT-I",
        subtitle: "Erste Wahl bei einer Schlafstörung",
        detail:
          "Die kognitive Verhaltenstherapie für Insomnie dauert oft vier bis sechs Wochen, mit etwa einer Sitzung pro Woche. Es gibt sie einzeln, in der Gruppe und digital.",
      },
      {
        id: "pills",
        label: "Schlafmittel",
        subtitle: "Benzodiazepine und Z-Substanzen: höchstens vier Wochen",
        detail:
          "Diese Mittel machen schnell abhängig, in den vier Wochen ist das Absetzen schon eingerechnet. Wer sie länger nimmt, setzt sie nicht plötzlich ab, sondern senkt die Dosis Schritt für Schritt mit der Praxis.",
      },
      {
        id: "apnoea",
        label: "Atempausen",
        subtitle: "Hier nicht vier Wochen warten",
        detail:
          "Lautes Schnarchen mit Atempausen und starker Müdigkeit am Tag gehört bald in die Praxis. Erzähl dort auch, was andere nachts hören. Schlafmittel können Atempausen verstärken.",
      },
    ],
    renderSvg: (sel) => {
      const x = (week: number): number => WEEK_X0 + week * WEEK_PX;
      const rows = [
        { title: "Schlechte Nächte", tone: "a" as Tone },
        { title: "KVT-I", tone: "ok" as Tone },
        { title: "Schlafmittel", tone: "warn" as Tone },
        { title: "Atempausen", tone: "b" as Tone },
      ];
      const bodies = [
        `<rect data-weeks="4" x="${x(0)}" y="38" width="${4 * WEEK_PX}" height="30" rx="6" fill="var(--viz-a)" opacity="0.4"/>${lines(x(0) + 10, 58, ["beobachten"], "svg-small-strong")}
        <rect data-weeks="4" x="${x(4)}" y="38" width="${4 * WEEK_PX}" height="30" rx="6" fill="var(--viz-a)"/><text x="${x(4) + 10}" y="58" class="svg-on-fill">Termin in der Praxis</text>`,
        `<rect data-weeks="4" x="${x(0)}" y="106" width="${4 * WEEK_PX}" height="30" rx="6" fill="var(--success)"/><text x="${x(0) + 10}" y="126" class="svg-on-fill">vier bis sechs Wochen</text>
        <rect data-weeks="2" x="${x(4)}" y="107" width="${2 * WEEK_PX}" height="28" rx="6" fill="none" stroke="var(--success)" stroke-width="2.2" stroke-dasharray="6 4"/>${lines(x(6) + 12, 126, ["auch digital"], "svg-sub")}`,
        `<rect data-weeks="4" x="${x(0)}" y="174" width="${4 * WEEK_PX}" height="30" rx="6" fill="var(--warn)"/><text x="${x(0) + 10}" y="194" class="svg-on-fill">höchstens, mit Absetzen</text>
        ${lines(x(4) + 12, 185, ["Benzodiazepine, Z-Substanzen:", "nie plötzlich absetzen"], "svg-sub")}`,
        `<circle cx="${x(0) + 14}" cy="257" r="12" fill="var(--viz-b)"/>${lines(x(0) + 36, 261, ["Termin bald, ohne vier Wochen Wartezeit"], "svg-small-strong")}`,
      ];
      return svg(
        { aria: "Vier Zeilen auf einer Achse von 0 bis 8 Wochen", height: 328 },
        `${rows
          .map(
            (r, i) => `<g ${hotspot("help-path", i, sel, r.title)}>
          <rect x="16" y="${24 + i * 68}" width="688" height="58" rx="12" class="svg-card"/>
          ${badge(42, 53 + i * 68, i + 1, r.tone)}${lines(64, 58 + i * 68, [r.title], "svg-label")}
          ${bodies[i]}</g>`,
          )
          .join("")}
        ${[0, 2, 4, 6, 8].map((w) => `<line x1="${x(w)}" y1="296" x2="${x(w)}" y2="302" stroke="var(--muted)" stroke-width="1.6"/>${lines(x(w), 316, [w === 0 ? "Beginn" : `${w} Wochen`], "svg-sub-tiny", w === 8 ? "end" : "middle")}`).join("")}
        <line x1="${x(0)}" y1="299" x2="${x(8)}" y2="299" stroke="var(--muted)" stroke-width="1.6"/>`,
      );
    },
  },
  "shift-ring": {
    id: "shift-ring",
    title: "Tonis 24 Stunden um eine Nachtschicht",
    caption: "Beispiel nach den Tipps der gesetzlichen Unfallversicherung. Die Bögen sind maßstäblich.",
    ariaLabel: "24-Stunden-Ring mit Nachtdienst, Heimweg, zwei Schlafzeiten und Tageslicht",
    parts: [
      {
        id: "shift",
        label: "Nachtdienst",
        subtitle: "Der Körper ist auf Schlaf eingestellt",
        detail:
          "Vor oder in der Schicht macht ein Kurzschlaf von 15 bis 20 Minuten wacher. Bei der Arbeit geht das nur, wenn der Betrieb es zulässt. Danach braucht Toni etwas Zeit zum Wachwerden.",
      },
      {
        id: "way",
        label: "Heimweg",
        subtitle: "Die gefährlichste Stelle",
        detail:
          "Nach der Nacht sind Aufmerksamkeit und Reaktion schlechter. Am sichersten sind Bus und Bahn. Eine getönte Brille kann bei großer Müdigkeit am Steuer gefährlich sein.",
      },
      {
        id: "sleep-1",
        label: "Schlaf, Teil 1",
        subtitle: "Der Schlafdruck ist jetzt am höchsten",
        detail:
          "Drei bis vier Stunden am Vormittag, in einem dunklen, eher kühlen und ruhigen Raum. Schlafmaske, Ohrstöpsel und eine abgestellte Klingel helfen.",
      },
      {
        id: "light",
        label: "Tageslicht",
        subtitle: "20 bis 30 Minuten draußen",
        detail: "Ein Spaziergang um die Mittagszeit stützt den Rhythmus. Kurz vor dem Schlafen ist helles Licht ungünstig.",
      },
      {
        id: "sleep-2",
        label: "Schlaf, Teil 2",
        subtitle: "Drei bis vier Stunden am späteren Nachmittag",
        detail:
          "Der zweite Teil bringt Toni ausgeruhter in die nächste Nacht. Wem ein langer Schlaf am Stück gelingt, der braucht die Teilung nicht.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Ring mit 24 Stunden, Mitternacht oben, und fünf beschrifteten Abschnitten", height: 352 },
        `<circle cx="${RING.cx}" cy="${RING.cy}" r="${RING.r}" fill="none" stroke="var(--line)" stroke-width="30"/>
        ${RING_PARTS.map(
          (p, i) => `<g ${hotspot("shift-ring", i, sel, `${p.title}, ${p.text}`)}>
          <path data-hours="${p.to - p.from}" d="${arc(p.from, p.to, RING.r)}" fill="none" stroke="${FILL[p.tone]}" stroke-width="${i === sel ? 38 : 28}"/></g>`,
        ).join("")}
        ${[0, 6, 12, 18]
          .map((h) => {
            const a = (h / 24) * 2 * Math.PI - Math.PI / 2;
            return lines(RING.cx + 150 * Math.cos(a), RING.cy + 150 * Math.sin(a) + 4, [`${h}`], "svg-small-strong", "middle");
          })
          .join("")}
        ${glyph("moon", RING.cx, RING.cy - 34, "var(--viz-b)")}${glyph("sun", RING.cx, RING.cy + 38, "var(--viz-c)")}
        ${lines(RING.cx, RING.cy + 6, ["24 Stunden"], "svg-label", "middle")}
        ${RING_PARTS.map(
          (p, i) => `<g ${hotspot("shift-ring", i, sel, `${p.title}, ${p.text}`)}>
          <rect x="362" y="${16 + i * 65}" width="342" height="56" rx="12" class="svg-card"/>
          ${badge(388, 44 + i * 65, i + 1, p.tone)}
          ${lines(412, 40 + i * 65, [p.title], "svg-label")}${lines(412, 59 + i * 65, [p.text], "svg-sub")}</g>`,
        ).join("")}`,
      ),
  },
};
