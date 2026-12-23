import { arrow, badge, type FigureDef, FILL, glyph, hotspot, lines, svg, type Tone } from "./kit";

/** One invented month of runs, day and kilometres; the longest one sets the scale for the next. */
const MONTH: readonly (readonly [day: number, km: number])[] = [
  [2, 5], [4, 6], [7, 8], [10, 5], [12, 6], [15, 9], [18, 5], [20, 6], [23, 10], [26, 5], [28, 6],
];
const LONGEST = 10;
/** Rate of overuse injuries compared with runs up to a tenth longer than the longest (schuster-2025). */
const NEXT: readonly { readonly km: number; readonly more: string; readonly rate: string; readonly tone: Tone }[] = [
  { km: 11, more: "10 % mehr", rate: "Vergleich", tone: "ok" },
  { km: 13, more: "30 % mehr", rate: "1,64-mal", tone: "b" },
  { km: 15, more: "50 % mehr", rate: "1,52-mal", tone: "b" },
  { km: 21, more: "110 % mehr", rate: "2,28-mal", tone: "warn" },
];
const RUN_PX = 9;
const RUN_BASE = 254;
const runY = (km: number): number => RUN_BASE - km * RUN_PX;

/** Amount of training at each stage of the way back, as a share of the usual session. */
const STAGES: readonly { readonly name: string; readonly rows: readonly string[]; readonly from: number; readonly to: number; readonly tone: Tone }[] = [
  { name: "Krank", rows: ["Pause, auch bei", "leichten Zeichen"], from: 0, to: 0, tone: "a" },
  { name: "Beschwerdefrei", rows: ["zwei bis drei Tage", "warten"], from: 0, to: 0, tone: "a" },
  { name: "Neu anfangen", rows: ["halb so lang,", "locker"], from: 0.5, to: 0.5, tone: "c" },
  { name: "Steigern", rows: ["über ein bis zwei", "Wochen"], from: 0.5, to: 1, tone: "c" },
];
const FULL_PX = 74;

const DAY_FROM = 6;
const DAY_TO = 22;
const HOUR_PX = 38;
const heatX = (h: number): number => 62 + (h - DAY_FROM) * HOUR_PX;
/** Model curves of an invented heatwave day: coolest at 6, warmest at half past four, UV highest at about 13:30. */
export const temperatureAt = (h: number): number =>
  h <= 16.5 ? 25.5 - 8.5 * Math.cos(((h - 6) / 10.5) * Math.PI) : 29.5 + 4.5 * Math.cos(((h - 16.5) / 5.5) * Math.PI);
export const uvAt = (h: number): number => 8.2 * Math.exp(-(((h - 13.4) / 3) ** 2));
const TEMP_BASE = 262;
const tempY = (t: number): number => TEMP_BASE - (t - 10) * 7.6;
const uvY = (u: number): number => TEMP_BASE - u * 19;

export const WINDOWS: readonly { readonly name: string; readonly from: number; readonly to: number; readonly tone: Tone; readonly verdict: string }[] = [
  { name: "Früh", from: 6, to: 8, tone: "ok", verdict: "am besten" },
  { name: "Mittag", from: 11, to: 14.5, tone: "warn", verdict: "meiden" },
  { name: "Nachmittag", from: 14.5, to: 18, tone: "warn", verdict: "meiden" },
  { name: "Abend", from: 20, to: 22, tone: "b", verdict: "noch warm" },
];

const curve = (y: (h: number) => number): string =>
  Array.from({ length: (DAY_TO - DAY_FROM) * 4 + 1 }, (_, i) => DAY_FROM + i / 4)
    .map((h, i) => `${i ? "L" : "M"}${heatX(h).toFixed(1)} ${y(h).toFixed(1)}`)
    .join("");

export const LB5_FIGURES: Readonly<Record<string, FigureDef>> = {
  "longest-run": {
    id: "longest-run",
    title: "Der nächste lange Lauf und der längste der letzten 30 Tage",
    caption: "Links ein erfundener Monat, rechts vier mögliche nächste Läufe im selben Maßstab. Die Zahlen darunter zeigen, wie häufig Verletzungen in einer großen Studie waren.",
    ariaLabel: "Der bisherige Monat und vier mögliche nächste Läufe",
    parts: [
      {
        id: "month",
        label: "Letzte 30 Tage",
        subtitle: "Der längste Lauf zählt",
        detail: "Elf Läufe, der längste mit 10 km. Er ist der Maßstab für den nächsten langen Lauf. Nicht der Durchschnitt zählt und auch nicht, was vor einem Jahr einmal ging.",
      },
      {
        id: "km11",
        label: "11 km",
        subtitle: "Die Vergleichsgruppe",
        detail: "Höchstens 10 % mehr als der längste Lauf. Mit solchen Läufen wurden in der Studie alle anderen verglichen. Verletzungen gab es auch hier, nur seltener.",
      },
      {
        id: "km13",
        label: "13 km",
        subtitle: "1,64-mal so viele Verletzungen",
        detail: "Schon Läufe, die mehr als 10 bis 30 % länger waren, gingen mit deutlich mehr Verletzungen einher. Der wahre Wert liegt wahrscheinlich zwischen 1,31 und 2,05.",
      },
      {
        id: "km15",
        label: "15 km",
        subtitle: "1,52-mal so viele Verletzungen",
        detail: "Das gilt für Läufe, die um mehr als 30 % länger, aber höchstens doppelt so lang waren. Der Wert liegt etwas unter dem der 13 km. Der Unterschied zwischen den beiden ist aber kleiner als die Unsicherheit der Schätzung.",
      },
      {
        id: "km21",
        label: "21 km",
        subtitle: "Mehr als doppelt so viele Verletzungen",
        detail: "Wer mehr als doppelt so weit lief wie in den 30 Tagen davor, verletzte sich 2,28-mal so häufig. Ein Halbmarathon nach höchstens 10 km ist so ein Sprung.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        {
          aria: `Balken: längster Lauf der letzten 30 Tage 10 Kilometer. Mögliche nächste Läufe: ${NEXT.map((n) => `${n.km} Kilometer, ${n.more}, Verletzungen ${n.rate}`).join("; ")}`,
          height: 318,
        },
        `<g ${hotspot("longest-run", 0, sel, "Die letzten 30 Tage, längster Lauf 10 Kilometer")}><rect x="18" y="14" width="322" height="290" rx="12" class="svg-card"/>
        <text x="34" y="38" class="svg-small-strong">Die letzten 30 Tage</text>
        ${MONTH.map(
          ([day, km]) =>
            `<rect data-km="${km}" x="${(34 + (day - 1) * 9.8).toFixed(1)}" y="${runY(km)}" width="8.4" height="${km * RUN_PX}" rx="2" fill="${km === LONGEST ? "var(--accent)" : "var(--viz-a)"}" ${km === LONGEST ? "" : 'opacity="0.6"'}/>`,
        ).join("")}
        <text x="${34 + 22 * 9.8 + 4}" y="${runY(LONGEST) - 8}" text-anchor="middle" class="svg-small-strong">10 km</text>
        <line x1="34" y1="${RUN_BASE}" x2="326" y2="${RUN_BASE}" stroke="var(--muted)" stroke-width="1.5"/>
        <text x="34" y="272" class="svg-sub-tiny">vor 30 Tagen</text><text x="326" y="272" text-anchor="end" class="svg-sub-tiny">heute</text></g>
        ${NEXT.map((n, i) => {
          const x = 352 + i * 90;
          const mid = x + 41;
          return `<g ${hotspot("longest-run", i + 1, sel, `Nächster Lauf ${n.km} Kilometer, ${n.more}, Verletzungen: ${n.rate}`)}><rect x="${x}" y="14" width="82" height="290" rx="12" class="svg-card"/>
          <text x="${mid}" y="${runY(n.km) - 8}" text-anchor="middle" class="svg-small-strong">${n.km} km</text>
          <rect data-km="${n.km}" x="${mid - 15}" y="${runY(n.km)}" width="30" height="${n.km * RUN_PX}" rx="4" fill="${FILL[n.tone]}"/>
          <line x1="${x + 10}" y1="${RUN_BASE}" x2="${x + 72}" y2="${RUN_BASE}" stroke="var(--muted)" stroke-width="1.5"/>
          <text x="${mid}" y="272" text-anchor="middle" class="svg-sub-tiny">${n.more}</text>
          <text x="${mid}" y="291" text-anchor="middle" class="svg-small-strong">${n.rate}</text></g>`;
        }).join("")}
        <line x1="34" y1="${runY(LONGEST)}" x2="700" y2="${runY(LONGEST)}" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="6 5" pointer-events="none"/>`,
      ),
  },
  "return-path": {
    id: "return-path",
    title: "Vom Infekt zurück ins Training",
    caption: "Die Balken zeigen, wie viel Training zu jeder Station passt. Der rote Weg gilt von jeder Station aus.",
    ariaLabel: "Vier Stationen vom Infekt bis zum gewohnten Training und der Weg bei Warnzeichen",
    parts: [
      {
        id: "ill",
        label: "Krank",
        subtitle: "Kein Training",
        detail: "Schon bei Halsschmerzen, Schnupfen oder Husten pausierst du. Mit Fieber oder Gliederschmerzen ist Sport tabu. Fühlst du dich etwas besser, ist ein Spaziergang in Ordnung.",
      },
      {
        id: "free",
        label: "Beschwerdefrei",
        subtitle: "Erst warten, dann starten",
        detail: "Zwei bis drei Tage sollten ganz ohne Beschwerden sein, und die Treppe soll leicht gehen. Nach einer Grippe dauert die Pause mindestens 14 Tage. Hattest du Fieber, frag in der Praxis nach.",
      },
      {
        id: "restart",
        label: "Neu anfangen",
        subtitle: "Halb so lang und locker",
        detail: "Du kannst dich dabei unterhalten. Bist du danach ungewöhnlich matt, war es zu früh oder zu viel. Dann wartest du noch ein paar Tage.",
      },
      {
        id: "increase",
        label: "Steigern",
        subtitle: "Ein bis zwei Wochen bis zur gewohnten Strecke",
        detail: "Du gehst nach deinem Befinden vor. Geht eine Einheit schwer, bleibst du auf der Stufe.",
      },
      {
        id: "stop",
        label: "Warnzeichen",
        subtitle: "Luftnot, Brustschmerz oder Herzstolpern",
        detail: "Kein Sport und noch heute ärztlich abklären. In Ruhe oder wenn du unsicher bist, rufst du die 112. Das gilt an jeder Station, auch Wochen nach dem Infekt. Abwarten ersetzt die Untersuchung nicht.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: `Vier Stationen: ${STAGES.map((s) => `${s.name}, ${s.rows.join(" ")}`).join("; ")}. Darunter der Weg bei Warnzeichen: noch heute in die Praxis, in Ruhe 112`, height: 330 },
        `${STAGES.map((s, i) => {
          const x = 18 + i * 173;
          const y = (share: number): string => (190 - share * FULL_PX).toFixed(1);
          return `<g ${hotspot("return-path", i, sel, `${s.name}: ${s.rows.join(" ")}`)}><rect x="${x}" y="14" width="165" height="226" rx="12" class="svg-card"/>
          ${badge(x + 24, 38, i + 1, s.tone)}<text x="${x + 44}" y="43" class="svg-small-strong">${s.name}</text>
          ${lines(x + 16, 68, s.rows, "svg-sub")}
          <line x1="${x + 16}" y1="${y(1)}" x2="${x + 149}" y2="${y(1)}" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4"/>
          ${s.to ? `<path data-share="${s.from}-${s.to}" d="M${x + 28} 190V${y(s.from)}L${x + 137} ${y(s.to)}V190Z" fill="${FILL[s.tone]}" opacity="0.85"/>` : `<text x="${x + 82}" y="166" text-anchor="middle" class="svg-tiny">${i ? "Spaziergang" : "Ruhe"}</text>`}
          <line x1="${x + 16}" y1="190" x2="${x + 149}" y2="190" stroke="var(--muted)" stroke-width="1.6"/>
          <text x="${x + 82}" y="209" text-anchor="middle" class="svg-sub-tiny">${s.to ? "Training" : "kein Training"}</text></g>
          ${arrow(x + 82, 244, x + 82, 262, "var(--warn)", 2.4)}`;
        }).join("")}
        <g pointer-events="none">${[0, 1, 2].map((i) => arrow(170 + i * 173, 226, 204 + i * 173, 226, "var(--ink)", 2.6)).join("")}</g>
        <g ${hotspot("return-path", 4, sel, "Warnzeichen: Luftnot, Brustschmerz oder Herzstolpern. Kein Sport, noch heute in die Praxis, in Ruhe 112")}><rect x="18" y="264" width="684" height="54" rx="12" class="svg-card"/>
        ${glyph("heart", 46, 291, "var(--warn)")}
        <text x="76" y="286" class="svg-small-strong">Luftnot, Brustschmerz oder Herzstolpern: kein Sport</text>
        <text x="76" y="304" class="svg-sub">noch heute ärztlich abklären, in Ruhe oder im Zweifel die 112 rufen</text></g>`,
      ),
  },
  "heat-day": {
    id: "heat-day",
    title: "Ein Hitzetag von 6 bis 22 Uhr",
    caption: "Die UV-Strahlung ist mittags am stärksten, am heißesten wird es erst am Nachmittag. Beide Kurven sind ein Modell für einen erfundenen Tag mit Hitzewarnung.",
    ariaLabel: "Vier Tageszeiten an einem Hitzetag",
    parts: [
      {
        id: "early",
        label: "Früh",
        subtitle: "Die beste Zeit für Bewegung",
        detail: "Zwischen 6 und 8 Uhr sind es hier 17 bis 19 °C, und der UV-Index liegt unter 1. Der Wetterdienst rät bei Hitzewarnung genau zu diesen Stunden. Blieb es nachts warm, fällt die Einheit besser aus.",
      },
      {
        id: "noon",
        label: "Mittag",
        subtitle: "Die Sonne brennt am stärksten",
        detail: "Der UV-Index erreicht hier 8. Ab 3 brauchst du mittags Schatten, Kleidung, Hut und Sonnencreme. Ab 8 hältst du dich mittags möglichst nicht draußen auf.",
      },
      {
        id: "afternoon",
        label: "Nachmittag",
        subtitle: "Am heißesten",
        detail: "Gegen 16:30 Uhr sind es hier 34 °C, obwohl die Sonne schon tiefer steht. Wer nur auf die UV-Strahlung achtet, übersieht die Hitze.",
      },
      {
        id: "evening",
        label: "Abend",
        subtitle: "Wenig Sonne, aber noch warm",
        detail: "Die UV-Strahlung ist weg, die Wärme bleibt: Um 20 Uhr sind es hier noch 28 °C. Eine ruhige Runde kann gehen, anstrengendes Training passt früh am Morgen besser.",
      },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: "Zwei Kurven über den Tag: Temperatur von 17 Grad um 6 Uhr bis 34 Grad um 16:30 Uhr, UV-Index mit dem Höchstwert 8 gegen 13:30 Uhr. Markiert sind früh, mittags, nachmittags und abends", height: 330 },
        `<line x1="24" y1="26" x2="50" y2="26" stroke="var(--warn)" stroke-width="3.4"/><text x="58" y="30" class="svg-tiny">Temperatur in °C, links</text>
        <line x1="232" y1="26" x2="258" y2="26" stroke="var(--viz-a)" stroke-width="3.4" stroke-dasharray="8 4"/><text x="266" y="30" class="svg-tiny">UV-Index, rechts</text>
        ${WINDOWS.map((w, i) => {
          const x = heatX(w.from);
          const width = (w.to - w.from) * HOUR_PX;
          return `<g ${hotspot("heat-day", i, sel, `${w.name}, ${w.verdict}`)}><rect x="${x + 2}" y="44" width="${width - 4}" height="${TEMP_BASE - 44}" rx="10" class="svg-card"/>
          <rect x="${x + 2}" y="44" width="${width - 4}" height="${TEMP_BASE - 44}" rx="10" fill="${FILL[w.tone]}" opacity="0.13"/><rect x="${x + 2}" y="${TEMP_BASE + 22}" width="${width - 4}" height="34" fill="transparent"/>
          <text x="${x + width / 2}" y="296" text-anchor="middle" class="svg-small-strong">${w.name}</text>
          <text x="${x + width / 2}" y="311" text-anchor="middle" class="svg-sub-tiny">${w.verdict}</text></g>`;
        }).join("")}
        <g pointer-events="none">
        ${[10, 20, 30].map((t) => `<line x1="${heatX(DAY_FROM)}" y1="${tempY(t).toFixed(1)}" x2="${heatX(DAY_TO)}" y2="${tempY(t).toFixed(1)}" class="svg-grid"/><text x="${heatX(DAY_FROM) - 8}" y="${(tempY(t) + 4).toFixed(1)}" text-anchor="end" class="svg-sub-tiny">${t}</text>`).join("")}
        ${[0, 3, 8].map((u) => `<text x="${heatX(DAY_TO) + 8}" y="${(uvY(u) + 4).toFixed(1)}" class="svg-sub-tiny">${u}</text>`).join("")}
        <line x1="${heatX(DAY_FROM)}" y1="${uvY(3).toFixed(1)}" x2="${heatX(DAY_TO)}" y2="${uvY(3).toFixed(1)}" stroke="var(--viz-a)" stroke-width="1.4" stroke-dasharray="3 5"/>
        <path data-curve="uv" d="${curve((h) => uvY(uvAt(h)))}" fill="none" stroke="var(--viz-a)" stroke-width="3.4" stroke-dasharray="8 4"/>
        <path data-curve="temperature" d="${curve((h) => tempY(temperatureAt(h)))}" fill="none" stroke="var(--warn)" stroke-width="3.4"/>
        ${[6, 8, 10, 12, 14, 16, 18, 20, 22].map((h) => `<text x="${heatX(h)}" y="278" text-anchor="middle" class="svg-sub-tiny">${h} Uhr</text>`).join("")}</g>`,
      ),
  },
};
