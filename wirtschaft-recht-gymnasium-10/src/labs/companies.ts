import { esc, euro, fmt } from "../format";
import { type LabDef, type LabState, mapRange, points, svg } from "./engine";

const options = (labels: string[]) => labels.map((label, value) => ({ value, label }));

/* ------------------------------------------------------------------ */
/* Persönlichkeitsprofil: your self-assessment against two profiles.   */

export const TRAITS = ["Risikobereitschaft", "Eigeninitiative", "Teamfähigkeit", "Zuverlässigkeit", "Kreativität"];
const TRAIT_KEYS = ["risiko", "initiative", "team", "zuverlaessig", "kreativ"];
/** Model profiles: what a founder and what a team position ask for most, on a scale of 1 to 5. */
export const PROFILES = [
  { name: "Gründerin oder Gründer", values: [5, 5, 3, 4, 5] },
  { name: "Fachkraft im Team", values: [2, 4, 5, 5, 3] },
];
const own = (s: LabState) => TRAIT_KEYS.map((key) => s[key]);
export const meets = (s: LabState, profile: number) => own(s).every((v, i) => v >= PROFILES[profile].values[i]);

export const PROFIL: LabDef = {
  kind: "profil",
  title: "Profilabgleich: Unternehmerin, Teamplayer oder beides?",
  intro:
    "Schätze dich auf fünf Eigenschaften von 1 bis 5 ein und vergleiche dich mit zwei Modellprofilen. Kein Profil ist besser; es kommt darauf an, was zu dir und zur Aufgabe passt.",
  sliders: TRAIT_KEYS.map((key, i) => ({ key, label: TRAITS[i], min: 1, max: 5, step: 1, unit: "", value: 3 })),
  selects: [{ key: "profil", label: "Vergleichsprofil", options: options(PROFILES.map((p) => p.name)), value: 0 }],
  goals: [
    {
      id: "team",
      text: "Erfülle mit dem Vergleichsprofil „Fachkraft im Team“ alle Anforderungen, ohne das Gründerprofil zu erreichen.",
      test: (s) => s.profil === 1 && meets(s, 1) && !meets(s, 0),
    },
    {
      id: "gruender",
      text: "Erfülle mit dem Vergleichsprofil „Gründerin oder Gründer“ alle Anforderungen.",
      test: (s) => s.profil === 0 && meets(s, 0),
    },
  ],
  witness: {
    team: { risiko: 2, initiative: 4, team: 5, zuverlaessig: 5, kreativ: 3, profil: 1 },
    gruender: { risiko: 5, initiative: 5, team: 3, zuverlaessig: 4, kreativ: 5, profil: 0 },
  },
  view(s) {
    const ref = PROFILES[s.profil];
    const mine = own(s);
    const cx = 230;
    const cy = 150;
    const r = 105;
    const at = (i: number, v: number): [number, number] => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      return [cx + Math.cos(a) * r * (v / 5), cy + Math.sin(a) * r * (v / 5)];
    };
    const rings = [1, 2, 3, 4, 5]
      .map((k) => `<polygon class="lab-gridline" points="${points(TRAITS.map((_, i) => at(i, k)))}" fill="none"/>`)
      .join("");
    const names = TRAITS.map((name, i) => {
      const [x, y] = at(i, 6.3);
      return `<text class="lab-text${mine[i] >= ref.values[i] ? "" : " lab-text-leak"}" x="${x}" y="${y + 4}" text-anchor="middle">${esc(name)}</text>`;
    }).join("");
    const gaps = TRAITS.filter((_, i) => mine[i] < ref.values[i]);
    const body = `${rings}
      <polygon class="lab-area-outline" points="${points(ref.values.map((v, i) => at(i, v)))}"/>
      <polygon class="lab-area-1" points="${points(mine.map((v, i) => at(i, v)))}"/>${names}`;
    return {
      figure: svg("Netzdiagramm: eigenes Profil und Vergleichsprofil", body, 460, 300),
      readouts: [
        ["Vergleich", ref.name],
        ["Erfüllt", `${TRAITS.length - gaps.length} von ${TRAITS.length}`],
        ["Lücken", gaps.length ? gaps.join(", ") : "keine"],
      ],
      note: gaps.length
        ? "Rot markierte Eigenschaften liegen unter dem Modellprofil. Überlege, wie du sie trainieren kannst, etwa durch ein Praktikum, ein Ehrenamt oder ein Schülerfirmenprojekt."
        : "Dein Profil erfüllt das Modellprofil. Selbsteinschätzungen sind aber oft zu optimistisch; frage auch Lehrkräfte, Freunde oder Betriebe nach ihrer Sicht.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Unternehmenslandschaft einer Modellregion: three data series.       */

export const SIZE_CLASSES = ["Kleinst", "Klein", "Mittel", "Groß"];
/** Shares in percent of a model region, not official statistics. */
export const SERIES = [
  { name: "Unternehmen", values: [82, 14, 3, 1] },
  { name: "Beschäftigte", values: [18, 22, 20, 40] },
  { name: "Umsatz", values: [6, 12, 17, 65] },
];
const CHARTS = ["eine Datenreihe", "gruppierte Säulen", "gestapelte 100-%-Säulen"];

export const LANDSCHAFT: LabDef = {
  kind: "landschaft",
  title: "Unternehmenslandschaft als Diagramm",
  intro:
    "Eine Modellregion hat Unternehmen in vier Größenklassen. Die Tabelle nennt ihre Anteile an Unternehmen, Beschäftigten und Umsatz in Prozent. Wähle Diagrammtyp und Datenreihe wie in einer Tabellenkalkulation.",
  sliders: [],
  selects: [
    { key: "chart", label: "Diagrammtyp", options: options(CHARTS), value: 0 },
    { key: "reihe", label: "Datenreihe (bei einer Reihe)", options: options(SERIES.map((s) => s.name)), value: 0 },
  ],
  goals: [
    { id: "drei-reihen", text: "Vergleiche alle drei Datenreihen nebeneinander je Größenklasse.", test: (s) => s.chart === 1 },
    { id: "gestapelt", text: "Zeige für jedes Kriterium, wie sich 100 % auf die Größenklassen verteilen.", test: (s) => s.chart === 2 },
    {
      id: "umsatz-gross",
      text: "Zeige mit einer einzigen Datenreihe, welche Größenklasse den größten Teil des Umsatzes erzielt.",
      test: (s) => s.chart === 0 && s.reihe === 2,
    },
  ],
  witness: {
    "drei-reihen": { chart: 1, reihe: 0 },
    gestapelt: { chart: 2, reihe: 0 },
    "umsatz-gross": { chart: 0, reihe: 2 },
  },
  view(s) {
    const base = 240;
    const h = (v: number) => (v / 100) * 200;
    let bars = "";
    let labels = "";
    if (s.chart === 2) {
      SERIES.forEach((series, col) => {
        let top = base;
        series.values.forEach((v, k) => {
          top -= h(v);
          bars += `<rect class="lab-slice lab-slice-${k}" x="${80 + col * 130}" y="${top}" width="80" height="${h(v)}"/>`;
          if (v >= 8) bars += `<text class="lab-text" x="${120 + col * 130}" y="${top + h(v) / 2 + 4}" text-anchor="middle">${v} %</text>`;
        });
        labels += `<text class="lab-text lab-text-strong" x="${120 + col * 130}" y="258" text-anchor="middle">${series.name}</text>`;
      });
    } else {
      const shown = s.chart === 1 ? SERIES : [SERIES[s.reihe]];
      SIZE_CLASSES.forEach((name, k) => {
        shown.forEach((series, j) => {
          const width = 84 / shown.length;
          const x = 60 + k * 100 + j * width;
          const v = series.values[k];
          const cls = s.chart === 1 ? j : s.reihe;
          bars += `<rect class="lab-bar-${cls}" x="${x}" y="${base - h(v)}" width="${width - 3}" height="${h(v)}" rx="2"/><text class="lab-text" x="${x + width / 2 - 1}" y="${base - h(v) - 4}" text-anchor="middle" style="font-size:10px">${v}</text>`;
        });
        labels += `<text class="lab-text lab-text-strong" x="${102 + k * 100}" y="258" text-anchor="middle">${name}</text>`;
      });
    }
    const legend =
      s.chart === 2
        ? SIZE_CLASSES.map((name, k) => `<rect class="lab-slice-${k}" x="${60 + k * 95}" y="270" width="12" height="12"/><text class="lab-text" x="${76 + k * 95}" y="281">${name}</text>`).join("")
        : (s.chart === 1 ? SERIES : [SERIES[s.reihe]])
            .map((series, j) => `<rect class="lab-bar-${s.chart === 1 ? j : s.reihe}" x="${60 + j * 130}" y="270" width="12" height="12"/><text class="lab-text" x="${76 + j * 130}" y="281">${series.name} in %</text>`)
            .join("");
    const body = `<text class="lab-text lab-text-strong" x="20" y="22">Modellregion: Anteile nach Größenklasse</text>
      <line class="lab-axis" x1="50" y1="${base}" x2="450" y2="${base}"/>${bars}${labels}${legend}`;
    const table = `<div class="sheet-wrap"><table class="sheet"><thead><tr><th></th>${SIZE_CLASSES.map((n) => `<th>${n}</th>`).join("")}</tr></thead><tbody>${SERIES.map((series) => `<tr><td>${series.name}</td>${series.values.map((v) => `<td>${v} %</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    return {
      figure: table + svg("Diagramm der Unternehmenslandschaft einer Modellregion", body, 470, 292),
      readouts: [
        ["Diagrammtyp", CHARTS[s.chart]],
        ["Datenreihen", s.chart === 0 ? "1" : "3"],
      ],
      note:
        s.chart === 0
          ? "Eine Datenreihe zeigt nur ein Kriterium. Ob kleine Unternehmen wichtig sind, siehst du erst im Vergleich mit Beschäftigten und Umsatz."
          : s.chart === 1
            ? "Gruppierte Säulen vergleichen die Kriterien je Größenklasse: Kleinstunternehmen sind am zahlreichsten, große Unternehmen erzielen den größten Teil des Umsatzes."
            : "Gestapelte 100-%-Säulen zeigen Anteile: Jede Säule ist ein Kriterium, die Farben teilen 100 % auf die Größenklassen auf.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Staatliche Rahmenbedingungen: a workshop's profit in thousand euro. */

/** Profit before tax in thousand euro: 300 surplus, minus employer contributions on a 300 000 € payroll, minus the filter, plus a subsidy. */
export const profitBeforeTax = (s: LabState) => 300 - 3 * s.sozial - s.auflage * 40 + s.subvention;
export const profitAfterTax = (s: LabState) => {
  const before = profitBeforeTax(s);
  return before > 0 ? before * (1 - s.steuer / 100) : before;
};

export const RAHMEN: LabDef = {
  kind: "rahmen",
  title: "Rahmenbedingungen: Was bleibt der Werkstatt?",
  intro:
    "Eine Werkstatt hat vor Sozialabgaben, Auflagen und Steuern einen Überschuss von 300 000 €. Ihre Lohnsumme beträgt 300 000 €. Stelle die staatlichen Rahmenbedingungen ein; alle Sätze sind Modellwerte.",
  sliders: [
    { key: "steuer", label: "Steuersatz auf den Gewinn", min: 15, max: 45, step: 5, unit: "%", value: 30 },
    { key: "sozial", label: "Arbeitgeberanteil Sozialabgaben", min: 10, max: 30, step: 2, unit: "% der Lohnsumme", value: 20 },
    { key: "subvention", label: "Subvention", min: 0, max: 40, step: 10, unit: "Tsd. €", value: 0 },
  ],
  selects: [{ key: "auflage", label: "Umweltauflage", options: options(["keine", "Filterpflicht, 40 000 € im Jahr"]), value: 0 }],
  goals: [
    {
      id: "verlust-standort",
      text: "Drücke den Gewinn nach Steuern unter 100 000 €, sodass die Werkstatt über einen Umzug nachdenkt.",
      test: (s) => profitAfterTax(s) < 100,
    },
    {
      id: "auflage",
      text: "Führe die Filterpflicht ein und gleiche ihre Kosten vollständig mit einer Subvention aus.",
      test: (s) => s.auflage === 1 && s.subvention >= 40,
    },
    {
      id: "steuer",
      text: "Gestalte die Rahmenbedingungen so, dass mindestens 200 000 € nach Steuern bleiben.",
      test: (s) => profitAfterTax(s) >= 200,
    },
  ],
  witness: {
    "verlust-standort": { steuer: 45, sozial: 30, subvention: 0, auflage: 1 },
    auflage: { steuer: 30, sozial: 20, subvention: 40, auflage: 1 },
    steuer: { steuer: 15, sozial: 10, subvention: 0, auflage: 0 },
  },
  view(s) {
    const social = 3 * s.sozial;
    const filter = s.auflage * 40;
    const before = profitBeforeTax(s);
    const tax = before > 0 ? before - profitAfterTax(s) : 0;
    const after = profitAfterTax(s);
    const scale = 1.1;
    const steps: Array<[string, number, string]> = [
      ["Überschuss", 300, "lab-bar-0"],
      ["− Sozialabgaben", -social, "lab-bar-2"],
      ["− Filterpflicht", -filter, "lab-bar-2"],
      ["+ Subvention", s.subvention, "lab-bar-1"],
      ["− Steuern", -tax, "lab-bar-2"],
    ];
    let level = 0;
    const rows = steps
      .map(([label, value, cls], i) => {
        const from = i === 0 ? 0 : level;
        level = i === 0 ? value : level + value;
        const x0 = 150 + Math.min(from, level) * scale;
        const width = Math.abs(value) * scale;
        return `<text class="lab-text" x="10" y="${32 + i * 36}">${label}</text><rect class="${cls}" x="${x0}" y="${16 + i * 36}" width="${width}" height="24" rx="4"/><text class="lab-text lab-text-muted" x="${x0 + width + 6}" y="${32 + i * 36}">${fmt(Math.round(Math.abs(value) * 10) / 10)}</text>`;
      })
      .join("");
    const body = `${rows}<line class="lab-axis" x1="150" y1="200" x2="${150 + after * scale}" y2="200" style="stroke-width:6"/>
      <text class="lab-text lab-text-strong" x="10" y="206">Gewinn nach Steuern</text><text class="lab-text lab-text-strong" x="${156 + Math.max(0, after) * scale}" y="206">${fmt(Math.round(after * 10) / 10)} Tsd. €</text>`;
    return {
      figure: svg("Wasserfall vom Überschuss zum Gewinn nach Steuern, in Tausend Euro", body, 520, 220),
      readouts: [
        ["Gewinn vor Steuern", `${euro(before * 1000)} €`],
        ["Steuern", `${euro(tax * 1000)} €`],
        ["Gewinn nach Steuern", `${euro(after * 1000)} €`],
      ],
      note:
        after < 100
          ? "So bleibt wenig übrig. Unternehmen vergleichen Standorte; hohe Steuern und Abgaben können Investitionen verhindern oder eine Verlagerung anstoßen."
          : s.auflage === 1 && s.subvention >= 40
            ? "Die Auflage schützt Luft und Anwohner, die Subvention verteilt ihre Kosten auf die Allgemeinheit. Das Ziel bleibt, die Last wird geteilt."
            : "Jede Rahmenbedingung verschiebt den Gewinn. Der Staat finanziert mit den Einnahmen aber auch Straßen, Schulen und Gerichte, die Unternehmen brauchen.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Achsenwahl: how a cut axis changes the message of a bar chart.       */

const YEARS = [2022, 2023, 2024, 2025];
/** Turnover of a model company in million euro. */
export const TURNOVER = [96, 98, 101, 104];
export const apparentGrowth = (start: number) => (TURNOVER[3] - start) / (TURNOVER[0] - start) - 1;

export const ACHSE: LabDef = {
  kind: "achse",
  title: "Achsenwerkstatt: dieselben Zahlen, andere Botschaft",
  intro:
    "Ein Modellunternehmen steigert seinen Umsatz von 96 auf 104 Mio. €. Stelle ein, wo die Größenachse beginnt, und ob ein Achsenbruch gekennzeichnet ist.",
  sliders: [{ key: "start", label: "Achse beginnt bei", min: 0, max: 95, step: 5, unit: "Mio. €", value: 50 }],
  selects: [{ key: "bruch", label: "Kennzeichnung", options: options(["kein Hinweis", "Achsenbruch deutlich markiert"]), value: 0 }],
  goals: [
    {
      id: "dramatisch",
      text: "Lass den Umsatz ohne Hinweis so aussehen, als hätte er sich mindestens verdoppelt.",
      test: (s) => s.bruch === 0 && apparentGrowth(s.start) >= 1,
    },
    { id: "ehrlich", text: "Stelle die Größenverhältnisse unverzerrt dar.", test: (s) => s.start === 0 },
    {
      id: "offen",
      text: "Vergrößere die Unterschiede mit einer abgeschnittenen Achse, aber fair gekennzeichnet.",
      test: (s) => s.bruch === 1 && s.start >= 90,
    },
  ],
  witness: {
    dramatisch: { start: 90, bruch: 0 },
    ehrlich: { start: 0, bruch: 0 },
    offen: { start: 90, bruch: 1 },
  },
  view(s) {
    const top = 108;
    const y = (v: number) => mapRange(v, [s.start, top], [250, 30]);
    const bars = TURNOVER.map(
      (v, i) =>
        `<rect class="lab-bar-1" x="${90 + i * 90}" y="${y(v)}" width="56" height="${250 - y(v)}" rx="3"/><text class="lab-text lab-text-strong" x="${118 + i * 90}" y="${y(v) - 6}" text-anchor="middle">${v}</text><text class="lab-text lab-text-muted" x="${118 + i * 90}" y="268" text-anchor="middle">${YEARS[i]}</text>`,
    ).join("");
    const ticks = [s.start, (s.start + top) / 2, top]
      .map((v) => `<text class="lab-text lab-text-muted" x="62" y="${y(v) + 4}" text-anchor="end">${fmt(Math.round(v))}</text>`)
      .join("");
    const mark =
      s.bruch === 1 && s.start > 0
        ? `<polyline class="lab-cut" points="58,238 74,232 58,226 74,220"/><text class="lab-text lab-text-leak" x="80" y="292">Achse beginnt bei ${s.start} Mio. €</text>`
        : "";
    const body = `<text class="lab-text lab-text-strong" x="10" y="16">Umsatz in Mio. €</text>${ticks}
      <line class="lab-axis" x1="66" y1="250" x2="450" y2="250"/><line class="lab-axis" x1="66" y1="250" x2="66" y2="26"/>${bars}${mark}`;
    const seeming = apparentGrowth(s.start);
    return {
      figure: svg("Balkendiagramm des Umsatzes mit einstellbarer Achse", body, 470, 300),
      readouts: [
        ["Echter Anstieg", `${fmt(Math.round(((104 - 96) / 96) * 1000) / 10)} %`],
        ["Scheinbarer Anstieg", `${fmt(Math.round(seeming * 1000) / 10)} %`],
        ["Achsenbeginn", `${s.start} Mio. €`],
      ],
      note:
        s.start === 0
          ? "Bei einer Achse ab null entsprechen die Balkenhöhen den Werten: Der Anstieg wirkt so groß, wie er ist."
          : s.bruch === 1
            ? "Der Achsenbruch warnt die Leser: Die Unterschiede sind vergrößert dargestellt. So bleibt die Grafik fair."
            : "Ohne Hinweis erzeugt die abgeschnittene Achse einen falschen Eindruck: Die Balken wachsen viel stärker als der Umsatz.",
    };
  },
};
