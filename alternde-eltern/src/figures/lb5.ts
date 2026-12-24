import { R } from "../data/rechtsstand";
import { badge, type FigureDef, FILL, glyph, hotspot, lines, svg, type Tone } from "./kit";
import { floorPlan, type PathId, pathLine, PATHS, type RoomId } from "./plan";

const WALKS: readonly { readonly path: PathId | null; readonly name: string; readonly rows: readonly [string, string]; readonly tone: Tone }[] = [
  { path: "nacht", name: "Nachts zur Toilette", rows: ["im Dunkeln, oft auf Socken,", "zweimal in der Nacht"], tone: "a" },
  { path: "morgen", name: "Morgens in die Küche", rows: ["durch den ganzen Flur,", "Teller stehen ganz oben"], tone: "b" },
  { path: "nachmittag", name: "Nachmittags zum Sessel", rows: ["mit der Tasse in der Hand,", "ohne freie Hand zum Halten"], tone: "c" },
  { path: "tuer", name: "Wenn es klingelt", rows: ["schnell aufstehen,", "schnell zur Haustür"], tone: "warn" },
  { path: null, name: "Selten oder nie", rows: ["Gästezimmer und Keller", "können warten"], tone: "ok" },
];
export const UNUSED_ROOMS: readonly RoomId[] = ["gast", "keller"];

/** An example of a hot day: outdoor temperature by hour. Drawn as an example, no measured values. */
export const HEAT_CURVE: readonly (readonly [number, number])[] = [
  [5, 20],
  [8, 23],
  [11, 29],
  [14, 34],
  [16, 35],
  [19, 32],
  [22, 26],
];
export const heatX = (hour: number): number => 52 + (hour - 5) * 37.4;
export const heatY = (degrees: number): number => 262 - (degrees - 18) * 5;
const HEAT_STEPS: readonly { readonly from: number; readonly to: number; readonly name: string; readonly rows: readonly [string, string]; readonly tone: Tone; readonly jug: number }[] = [
  { from: 5, to: 9.1, name: "Früh", rows: ["lüften, dann", "alles schließen"], tone: "a", jug: 1 },
  { from: 9.3, to: 13.4, name: "Vormittag", rows: ["abdunkeln, kühlstes", "Zimmer wählen"], tone: "b", jug: 0.7 },
  { from: 13.6, to: 17.7, name: "Nachmittag", rows: ["Nachbarin klingelt,", "Getränke nachfüllen"], tone: "warn", jug: 0.4 },
  { from: 17.9, to: 22, name: "Abend", rows: ["Kim ruft an:", "„Ist die Kanne leer?“"], tone: "c", jug: 0.08 },
];
export const PACKS = { box: 11, plan: 7 } as const;

/** Hours of a day in which somebody is there to help. Examples for the picture, not an average. */
export const HOUSING: readonly {
  readonly name: readonly [string, string];
  readonly spans: readonly { readonly from: number; readonly to: number; readonly tone: Tone }[];
  readonly center: readonly [string, string];
  readonly night: readonly [string, string];
  readonly nursing: readonly [string, string];
}[] = [
  {
    name: ["Zu Hause", "mit Hilfen"],
    spans: [{ from: 7, to: 8, tone: "a" }, { from: 9, to: 16, tone: "b" }],
    center: ["8", "Stunden"],
    night: ["Familie oder", "Hausnotruf"],
    nursing: ["Pflegedienst", "kommt ins Haus"],
  },
  {
    name: ["Betreuungskraft", "im Haushalt"],
    spans: [{ from: 7, to: 11, tone: "c" }, { from: 16, to: 20, tone: "c" }],
    center: ["8", "Stunden"],
    night: ["Bereitschaft ist", "Arbeitszeit"],
    nursing: ["Pflegedienst", "kommt dazu"],
  },
  {
    name: ["Betreutes", "Wohnen"],
    spans: [{ from: 9, to: 12, tone: "a" }],
    center: ["3", "Stunden"],
    night: ["meist nur", "ein Notruf"],
    nursing: ["Pflegedienst,", "eigener Vertrag"],
  },
  {
    name: ["Pflegeheim", ""],
    spans: [{ from: 0, to: 24, tone: "ok" }],
    center: ["24", "Stunden"],
    night: ["Personal", "ist im Haus"],
    nursing: ["Fachkräfte", "sind im Haus"],
  },
];

/** Arc of a 24-hour ring, midnight at the top. */
export function dayArc(cx: number, cy: number, r: number, from: number, to: number): string {
  const at = (h: number): string => {
    const a = (h / 24) * 2 * Math.PI;
    return `${(cx + r * Math.sin(a)).toFixed(2)} ${(cy - r * Math.cos(a)).toFixed(2)}`;
  };
  if (to - from >= 24) return `M${at(0)}A${r} ${r} 0 1 1 ${at(12)}A${r} ${r} 0 1 1 ${at(24)}`;
  return `M${at(from)}A${r} ${r} 0 ${to - from > 12 ? 1 : 0} 1 ${at(to)}`;
}

const jug = (x: number, y: number, level: number): string =>
  `<g data-jug="${level}"><path d="M${x - 11} ${y}H${x + 11}V${y + 30}a5 5 0 0 1 -5 5H${x - 6}a5 5 0 0 1 -5 -5Z" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.8"/><rect x="${x - 9}" y="${(y + 33 - 30 * level).toFixed(1)}" width="18" height="${(30 * level).toFixed(1)}" rx="3" fill="var(--viz-a)" opacity="0.65"/><path d="M${x + 11} ${y + 7}h4a5 5 0 0 1 5 5v5a5 5 0 0 1 -5 5h-4" fill="none" stroke="var(--muted)" stroke-width="1.8"/></g>`;

export const LB5_FIGURES: Readonly<Record<string, FigureDef>> = {
  "daily-paths": {
    id: "daily-paths",
    title: "Die Wege, die Hilde jeden Tag geht",
    caption: "Hildes Wohnung von oben. Schaut zuerst dort nach Gefahren, wo Hilde wirklich geht.",
    ariaLabel: "Vier tägliche Wege und zwei Räume, die Hilde nicht mehr benutzt",
    parts: [
      { id: "night", label: "Nachts", subtitle: "Vom Bett zur Toilette", detail: "Hier kommt vieles zusammen: Dunkelheit, Schlaf in den Beinen, Eile. Fragt nach Licht, Hausschuhen, Kabeln und der Schwelle am Bad." },
      { id: "morning", label: "Morgens", subtitle: "Vom Schlafzimmer in die Küche", detail: "Hilde geht durch den ganzen Flur, auch über den Läufer. In der Küche lohnt die Frage, was Hilde täglich braucht. Das gehört in Griffhöhe, damit niemand auf einen Hocker steigt." },
      { id: "afternoon", label: "Nachmittags", subtitle: "Mit der Tasse zum Sessel", detail: "Wer etwas trägt, sieht den Boden schlecht und kann sich nicht festhalten. Eine hochstehende Teppichkante vor dem Sessel ist dann besonders tückisch." },
      { id: "door", label: "Es klingelt", subtitle: "Schnell zur Haustür", detail: "Eile ist selbst eine Gefahr. Vielleicht hilft eine Absprache: Die Nachbarin klingelt zweimal und wartet, bis Hilde da ist." },
      { id: "unused", label: "Selten benutzt", subtitle: "Gästezimmer und Keller", detail: "Auch dort gibt es Stolperstellen. Hilde geht aber seit Jahren nicht hinein. Fangt bei den täglichen Wegen an, der Rest kann warten." },
    ],
    renderSvg: (sel) => {
      const current = WALKS[sel]!;
      return svg(
        { aria: `Grundriss. ${WALKS.map((w) => `${w.name}: ${w.rows.join(" ")}`).join(". ")}`, height: 294 },
        `<g transform="translate(16 16)">${floorPlan(current.path ? [] : UNUSED_ROOMS)}
          ${PATHS.filter((p) => p.id !== current.path).map((p) => pathLine(p.id, 'stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="3 6" opacity="0.7"')).join("")}
          ${current.path ? pathLine(current.path, `data-active-path="${current.path}" stroke="${FILL[current.tone]}" stroke-width="5.5"`) : ""}</g>
        ${WALKS.map((w, i) => {
          const y = 16 + i * 53;
          return `<g ${hotspot("daily-paths", i, sel, `${w.name}: ${w.rows.join(" ")}`)}><rect x="452" y="${y}" width="252" height="50" rx="10" class="svg-card"/>
            ${badge(474, y + 25, i + 1, w.tone)}<text x="496" y="${y + 17}" class="svg-small-strong">${w.name}</text>${lines(496, y + 31, w.rows, "svg-sub-tiny", "start", 13)}</g>`;
        }).join("")}`,
      );
    },
  },
  "plan-and-heat": {
    id: "plan-and-heat",
    title: "Erst der Abgleich, dann der Hitzetag",
    caption: "Oben Walters Schachtel neben dem Plan. Unten ein erfundener Tag mit 35 Grad: Die Linie zeigt die Temperatur draußen, die Kanne wird über den Tag leer.",
    ariaLabel: "Abgleich der Medikamente und vier Abschnitte eines heißen Tages",
    parts: [
      { id: "packs", label: "Schachtel und Plan", subtitle: `${PACKS.box} Packungen, ${PACKS.plan} auf dem Plan`, detail: "Vier Packungen stehen nicht auf dem Plan. Das heißt noch nicht, dass sie wegkönnen. Schreibt zu jeder eine Frage auf und klärt sie in der Praxis oder Apotheke." },
      { id: "early", label: "Früh am Morgen", subtitle: "Kühle Luft hereinlassen", detail: "Nachts und früh ist es draußen am kühlsten. Danach Fenster schließen und Läden herunterlassen, bevor die Sonne auf die Scheiben scheint." },
      { id: "late-morning", label: "Vormittag", subtitle: "Schatten und Getränke", detail: "Walter bleibt im kühlsten Zimmer. Die Kanne steht in Reichweite. Wie viel es sein darf, hat Walter vorher in der Praxis erfragt." },
      { id: "afternoon", label: "Nachmittag", subtitle: "Die heißesten Stunden", detail: `Jetzt sollte jemand vorbeischauen. Ist Walter überhitzt und verwirrt oder benommen, ruft die Nachbarin sofort die ${R.notruf}.` },
      { id: "evening", label: "Abend", subtitle: "Nach dem Tag fragen", detail: "„Wie voll ist die Kanne noch?“ lässt sich leichter beantworten als „Hast du genug getrunken?“. Eine leere Kanne beweist aber nicht, dass es gereicht hat. Klagt Walter über Schwäche, Schwindel oder Übelkeit, ruft in der Praxis oder beim Bereitschaftsdienst an." },
    ],
    renderSvg: (sel) => {
      const pack = (i: number): string => {
        const x = 150 + i * 49;
        const known = i < PACKS.plan;
        return `<g data-pack="${known ? "plan" : "open"}"><rect x="${x}" y="28" width="40" height="26" rx="4" fill="${known ? "var(--viz-a)" : "var(--gold-soft)"}" ${known ? 'opacity="0.85"' : 'stroke="var(--gold)" stroke-width="1.8" stroke-dasharray="4 3"'}/>
          <text x="${x + 20}" y="46" text-anchor="middle" class="${known ? "svg-badge-num" : "svg-small-strong"}">${known ? "✓" : "?"}</text></g>`;
      };
      const curve = HEAT_CURVE.map(([h, t], i) => `${i ? "L" : "M"}${heatX(h).toFixed(1)} ${heatY(t)}`).join("");
      return svg(
        { aria: `${PACKS.box} Packungen, davon ${PACKS.plan} auf dem Plan. Hitzetag: ${HEAT_STEPS.map((s) => `${s.name}: ${s.rows.join(" ")}`).join(". ")}`, height: 400 },
        `<g ${hotspot("plan-and-heat", 0, sel, `${PACKS.box} Packungen in der Schachtel, ${PACKS.plan} auf dem Plan`)}><rect x="16" y="14" width="688" height="82" rx="12" class="svg-card"/>
          <text x="32" y="40" class="svg-small-strong">In der Schachtel</text><text x="32" y="57" class="svg-sub">${PACKS.box} Packungen</text>
          ${Array.from({ length: PACKS.box }, (_, i) => pack(i)).join("")}
          <path d="M150 62V68H484V62M493 62V68H680V62" fill="none" stroke="var(--muted)" stroke-width="1.6"/>
          <text x="317" y="86" text-anchor="middle" class="svg-sub">${PACKS.plan} stehen auf dem Plan</text><text x="586" y="86" text-anchor="middle" class="svg-sub">${PACKS.box - PACKS.plan} offene Fragen</text></g>
        ${HEAT_STEPS.map((s, i) => {
          const x = heatX(s.from);
          const w = heatX(s.to) - x;
          const mid = x + w / 2;
          return `<g ${hotspot("plan-and-heat", i + 1, sel, `${s.name}: ${s.rows.join(" ")}`)}><rect x="${x.toFixed(1)}" y="108" width="${w.toFixed(1)}" height="278" rx="12" class="svg-card"/>
            ${badge(x + 20, 128, i + 1, s.tone)}<text x="${(x + 38).toFixed(1)}" y="132.5" class="svg-label">${s.name}</text>
            ${lines(mid, 314, s.rows, "svg-tiny", "middle", 16)}${jug(mid, 342, s.jug)}</g>`;
        }).join("")}
        <g pointer-events="none">${[20, 25, 30, 35].map((t) => `<line x1="${heatX(5).toFixed(1)}" y1="${heatY(t)}" x2="${heatX(22).toFixed(1)}" y2="${heatY(t)}" class="svg-grid"/><text x="46" y="${heatY(t) + 4}" text-anchor="end" class="svg-sub">${t}°</text>`).join("")}
          <path data-heat-curve d="${curve}" fill="none" stroke="var(--warn)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
          ${[7, 11, 16, 20].map((h) => `<text x="${heatX(h).toFixed(1)}" y="284" text-anchor="middle" class="svg-sub">${h} Uhr</text>`).join("")}</g>`,
      );
    },
  },
  "living-options": {
    id: "living-options",
    title: "Vier Wege, ein Tag",
    caption: "Jeder Ring ist ein Tag mit 24 Stunden, oben ist Mitternacht. Farbig ist die Zeit, in der jemand zum Helfen im Dienst ist. Die ersten drei Ringe sind Beispiele. Die Reihenfolge ist keine Rangliste.",
    ariaLabel: "Vier Wohnformen im Vergleich",
    parts: [
      { id: "home", label: "Zu Hause mit Hilfen", subtitle: "Bausteine für einzelne Stunden", detail: "Im Beispiel kommt morgens der Pflegedienst, danach ist Tagespflege. Abende, Nächte und Wochenenden liegen bei der Familie, nachts hilft ein Hausnotruf. Reicht das nicht mehr, wird es Zeit für einen anderen Weg." },
      { id: "livein", label: "Betreuungskraft", subtitle: "Wohnt mit im Haushalt", detail: `Im Durchschnitt höchstens ${R.betreuungskraftZeit} Arbeit am Tag, dazu freie Tage und Urlaub. Auch Bereitschaft in der Nacht ist Arbeitszeit. Für Fachpflege kommt ein Pflegedienst dazu. Ihr braucht ein eigenes Zimmer für sie, einen sauberen Vertrag und eine Vertretung.` },
      { id: "assisted", label: "Betreutes Wohnen", subtitle: "Eigene Wohnung mit Ansprechperson", detail: "Der Name ist nicht geschützt, deshalb zählt der Vertrag. Für den Pflegedienst schließt ihr einen eigenen. Fragt, was in der Pauschale steckt, was extra kostet und wer nachts auf den Notruf reagiert." },
      { id: "home-care", label: "Pflegeheim", subtitle: "Tag und Nacht Personal", detail: "Passt, wenn Hilfe zu jeder Stunde nötig ist. Auch nachts ist Personal da, Fachkräfte pflegen im Haus. Fragt nach den gesamten Kosten im Monat, nach den Nächten und danach, wie Mehmets Gewohnheiten Platz haben." },
    ],
    renderSvg: (sel) =>
      svg(
        { aria: HOUSING.map((h) => `${h.name.join(" ").trim()}: jemand ist ${h.center[0]} Stunden da, nachts ${h.night.join(" ")}, Fachpflege: ${h.nursing.join(" ")}`).join(". "), height: 344 },
        HOUSING.map((h, i) => {
          const x = 16 + i * 174;
          const mid = x + 83;
          return `<g ${hotspot("living-options", i, sel, h.name.join(" ").trim())}><rect x="${x}" y="16" width="166" height="312" rx="12" class="svg-card"/>
            ${lines(mid, h.name[1] ? 40 : 48, h.name.filter(Boolean), "svg-label", "middle", 18)}
            <circle cx="${mid}" cy="128" r="46" fill="none" stroke="var(--line)" stroke-width="13"/>
            ${h.spans.map((s) => `<path data-span="${s.from}-${s.to}" d="${dayArc(mid, 128, 46, s.from, s.to)}" fill="none" stroke="${FILL[s.tone]}" stroke-width="13"/>`).join("")}
            <line x1="${mid}" y1="70" x2="${mid}" y2="90" stroke="var(--ink)" stroke-width="1.8"/>
            <text x="${mid}" y="128" text-anchor="middle" class="svg-label">${h.center[0]}</text><text x="${mid}" y="145" text-anchor="middle" class="svg-sub">${h.center[1]}</text>
            <line x1="${x + 14}" y1="196" x2="${x + 152}" y2="196" class="svg-grid"/>
            ${glyph("moon", x + 27, 226, "var(--muted)")}${lines(x + 48, 222, h.night, "svg-tiny", "start", 16)}
            <line x1="${x + 14}" y1="258" x2="${x + 152}" y2="258" class="svg-grid"/>
            ${glyph("heart", x + 27, 290, "var(--muted)")}${lines(x + 48, 286, h.nursing, "svg-tiny", "start", 16)}</g>`;
        }).join(""),
      ),
  },
};
