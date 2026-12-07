import { esc, euro, fmt } from "../format";
import { type LabDef, type LabState, mapRange, points, svg } from "./engine";

const options = (labels: string[]) => labels.map((label, value) => ({ value, label }));

/* ------------------------------------------------------------------ */
/* Gebrauchtwagen: buyers cannot tell good cars from "lemons".         */

export const LEMON = { good: 10000, bad: 4000, keepGood: 8000 };
/** What buyers pay without a report, and whether owners of good cars still sell. */
export function lemons(s: LabState) {
  const expected = LEMON.bad + ((LEMON.good - LEMON.bad) * s.q) / 100;
  if (s.gutachten === 1) return { price: expected, goodSold: true, offer: "Gute Wagen 10 000 €, schlechte 4 000 €" };
  const goodSold = expected >= LEMON.keepGood;
  return { price: goodSold ? expected : LEMON.bad, goodSold, offer: goodSold ? "Einheitspreis für alle" : "Nur noch schlechte Wagen" };
}

export const LEMONS: LabDef = {
  kind: "lemons",
  title: "Gebrauchtwagenmarkt mit verborgenen Mängeln",
  intro:
    "Ein guter Gebrauchtwagen ist Käufern 10 000 € wert, einer mit verborgenen Mängeln nur 4 000 €. Wer einen guten Wagen hat, verkauft ihn nicht unter 8 000 €. Ohne Gutachten wissen nur die Verkäufer, welcher Wagen gut ist: Käufer zahlen höchstens den Durchschnittswert.",
  sliders: [{ key: "q", label: "Anteil guter Wagen", min: 0, max: 100, step: 10, unit: "%", value: 80 }],
  selects: [{ key: "gutachten", label: "Information", options: options(["Käufer erkennen die Qualität nicht", "Unabhängiges Gutachten für jeden Wagen"]), value: 1 }],
  goals: [
    {
      id: "zusammenbruch",
      text: "Zeige ohne Gutachten, wie die guten Wagen vom Markt verschwinden.",
      test: (s) => s.gutachten === 0 && !lemons(s).goodSold,
    },
    {
      id: "haelt",
      text: "Finde ohne Gutachten den kleinsten Anteil guter Wagen, bei dem sie noch verkauft werden.",
      test: (s) => s.gutachten === 0 && s.q === 70,
    },
    {
      id: "gutachten",
      text: "Zeige, dass ein Gutachten den Markt auch dann rettet, wenn höchstens 40 % der Wagen gut sind.",
      test: (s) => s.gutachten === 1 && s.q <= 40,
    },
  ],
  witness: { zusammenbruch: { gutachten: 0, q: 50 }, haelt: { gutachten: 0, q: 70 }, gutachten: { gutachten: 1, q: 40 } },
  view(s) {
    const r = lemons(s);
    const cars = Array.from({ length: 10 }, (_, i) => {
      const good = i < s.q / 10;
      const gone = good && !r.goodSold;
      const x = 30 + (i % 5) * 86;
      const y = 40 + Math.floor(i / 5) * 92;
      return `<g ${gone ? 'opacity="0.3"' : ""}><rect class="${good ? "lab-zone-yes" : "lab-zone-no"}" x="${x}" y="${y + 18}" width="70" height="26" rx="8"/><rect class="${good ? "lab-zone-yes" : "lab-zone-no"}" x="${x + 14}" y="${y + 4}" width="40" height="18" rx="6"/><circle class="lab-ampel" cx="${x + 16}" cy="${y + 46}" r="7"/><circle class="lab-ampel" cx="${x + 54}" cy="${y + 46}" r="7"/><text class="lab-text lab-text-strong" x="${x + 35}" y="${y + 70}" text-anchor="middle">${good ? "gut" : "Mängel"}</text></g>${gone ? `<line class="lab-cut" x1="${x}" y1="${y + 2}" x2="${x + 70}" y2="${y + 56}"/>` : ""}`;
    }).join("");
    const body = `<text class="lab-text lab-text-strong" x="16" y="22">Angebot auf dem Markt</text>${cars}
      <text class="lab-text" x="16" y="250">${esc(r.offer)}</text>`;
    return {
      figure: svg("Zehn Gebrauchtwagen, gute und mangelhafte, und welche verkauft werden", body, 470, 264),
      readouts: [
        ["Zahlungsbereitschaft ohne Gutachten", `${fmt(LEMON.bad + ((LEMON.good - LEMON.bad) * s.q) / 100)} €`],
        ["Marktpreis", s.gutachten === 1 ? "je nach Qualität" : `${fmt(r.price)} €`],
        ["Gute Wagen verkauft?", r.goodSold ? "ja" : "nein"],
      ],
      note:
        s.gutachten === 1
          ? "Das Gutachten beseitigt die Informationsasymmetrie. Gute Wagen erzielen ihren Wert, schlechte werden günstig verkauft: Der Markt funktioniert, egal wie hoch der Anteil schlechter Wagen ist."
          : r.goodSold
            ? "Der Durchschnittspreis liegt noch über 8 000 €: Auch Besitzer guter Wagen verkaufen. Sinkt der Anteil guter Wagen, kippt das."
            : "Der Durchschnittspreis liegt unter 8 000 €: Besitzer guter Wagen ziehen sich zurück. Käufer erwarten nun nur noch Wagen mit Mängeln und zahlen 4 000 €. Das ist adverse Selektion: Schlechte Qualität verdrängt gute.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Spieltheorie: three 2 × 2 games, payoffs (A, B), strategy 0 or 1.   */

export const GAMES = [
  {
    name: "Gefangenendilemma",
    story: "Zwei Tankstellen am selben Ort: Preis halten oder unterbieten?",
    moves: ["Preis halten", "unterbieten"],
    pay: [
      [[3, 3], [0, 5]],
      [[5, 0], [1, 1]],
    ],
  },
  {
    name: "Koordinationsspiel",
    story: "Zwei Firmen wählen ein Ladekabel: Erst mit demselben Stecker lohnt es sich für beide.",
    moves: ["Stecker X", "Stecker Y"],
    pay: [
      [[3, 3], [0, 0]],
      [[0, 0], [2, 2]],
    ],
  },
  {
    name: "Taube-Falke-Spiel",
    story: "Zwei Lieferdienste streiten um einen Stadtteil: nachgeben oder Preiskampf?",
    moves: ["Taube (nachgeben)", "Falke (kämpfen)"],
    pay: [
      [[2, 2], [0, 4]],
      [[4, 0], [-1, -1]],
    ],
  },
] as const;

export const payoff = (game: number, a: number, b: number) => GAMES[game].pay[a][b];
/** Neither player gains by changing only their own strategy. */
export const isNash = (game: number, a: number, b: number) =>
  payoff(game, a, b)[0] >= payoff(game, 1 - a, b)[0] && payoff(game, a, b)[1] >= payoff(game, a, 1 - b)[1];
/** The strategy of A that is strictly better against both moves of B, if there is one. */
export const dominantA = (game: number): number | null => {
  for (const a of [0, 1]) {
    if ([0, 1].every((b) => payoff(game, a, b)[0] > payoff(game, 1 - a, b)[0])) return a;
  }
  return null;
};
/** No other outcome makes one player better off without making the other worse off. */
export const isPareto = (game: number, a: number, b: number) => {
  const [pa, pb] = payoff(game, a, b);
  return ![0, 1].some((x) =>
    [0, 1].some((y) => {
      const [qa, qb] = payoff(game, x, y);
      return qa >= pa && qb >= pb && (qa > pa || qb > pb);
    }),
  );
};

export const SPIEL: LabDef = {
  kind: "spiel",
  title: "Spielmatrix: Strategien und Gleichgewichte",
  intro:
    "Zwei Spieler entscheiden gleichzeitig, ohne sich absprechen zu können. In jedem Feld steht links die Auszahlung von A, rechts die von B. Wähle ein Spiel und die Strategien beider Spieler.",
  sliders: [],
  selects: [
    { key: "game", label: "Spiel", options: options(GAMES.map((g) => g.name)), value: 0 },
    { key: "a", label: "Strategie von A (Zeile)", options: options(["erste Strategie", "zweite Strategie"]), value: 0 },
    { key: "b", label: "Strategie von B (Spalte)", options: options(["erste Strategie", "zweite Strategie"]), value: 1 },
  ],
  goals: [
    { id: "pd-nash", text: "Gefangenendilemma: Finde das Nash-Gleichgewicht.", test: (s) => s.game === 0 && isNash(0, s.a, s.b) },
    {
      id: "pd-pareto",
      text: "Gefangenendilemma: Finde das Ergebnis, das beide besser stellt als das Gleichgewicht.",
      test: (s) => s.game === 0 && s.a === 0 && s.b === 0,
    },
    {
      id: "koordination",
      text: "Koordinationsspiel: Finde das Nash-Gleichgewicht, das für beide am besten ist.",
      test: (s) => s.game === 1 && isNash(1, s.a, s.b) && isPareto(1, s.a, s.b),
    },
    {
      id: "falke",
      text: "Taube-Falke-Spiel: Finde ein Nash-Gleichgewicht.",
      test: (s) => s.game === 2 && isNash(2, s.a, s.b),
    },
  ],
  witness: {
    "pd-nash": { game: 0, a: 1, b: 1 },
    "pd-pareto": { game: 0, a: 0, b: 0 },
    koordination: { game: 1, a: 0, b: 0 },
    falke: { game: 2, a: 1, b: 0 },
  },
  view(s) {
    const g = GAMES[s.game];
    const cell = (a: number, b: number) => {
      const [pa, pb] = payoff(s.game, a, b);
      const x = 170 + b * 140;
      const y = 74 + a * 84;
      const chosen = a === s.a && b === s.b;
      const nash = isNash(s.game, a, b);
      return `<rect class="lab-quad lab-quad-${a * 2 + b}${chosen ? " lab-quad-on" : ""}" x="${x}" y="${y}" width="134" height="78" rx="8"/>
        <text class="lab-text lab-text-strong" x="${x + 40}" y="${y + 46}" text-anchor="middle" style="font-size:20px;fill:var(--demand)">${fmt(pa)}</text>
        <text class="lab-text lab-text-strong" x="${x + 94}" y="${y + 46}" text-anchor="middle" style="font-size:20px;fill:var(--supply)">${fmt(pb)}</text>
        ${nash ? `<text class="lab-text lab-text-strong" x="${x + 124}" y="${y + 18}" text-anchor="end">★ Nash</text>` : ""}`;
    };
    const body = `<text class="lab-text lab-text-strong" x="16" y="20">${esc(g.story)}</text>
      <text class="lab-text lab-text-strong" x="310" y="62" text-anchor="middle" style="fill:var(--supply)">Spieler B</text>
      <text class="lab-text" x="237" y="44" text-anchor="middle">${esc(g.moves[0])}</text><text class="lab-text" x="377" y="44" text-anchor="middle">${esc(g.moves[1])}</text>
      <text class="lab-text lab-text-strong" x="16" y="62" style="fill:var(--demand)">Spieler A</text>
      <text class="lab-text" x="160" y="118" text-anchor="end">${esc(g.moves[0])}</text><text class="lab-text" x="160" y="202" text-anchor="end">${esc(g.moves[1])}</text>
      ${cell(0, 0)}${cell(0, 1)}${cell(1, 0)}${cell(1, 1)}
      <text class="lab-text lab-text-muted" x="16" y="262">★ markiert Nash-Gleichgewichte; der dicke Rahmen zeigt eure Wahl.</text>`;
    const [pa, pb] = payoff(s.game, s.a, s.b);
    const dom = dominantA(s.game);
    return {
      figure: svg(`Auszahlungsmatrix: ${g.name}`, body, 470, 272),
      readouts: [
        ["Auszahlung A", fmt(pa)],
        ["Auszahlung B", fmt(pb)],
        ["Nash-Gleichgewicht?", isNash(s.game, s.a, s.b) ? "ja" : "nein"],
        ["Pareto-optimal?", isPareto(s.game, s.a, s.b) ? "ja" : "nein"],
        ["Dominante Strategie", dom === null ? "keine" : g.moves[dom]],
      ],
      note:
        s.game === 0
          ? "Egal, was B tut: Für A ist Unterbieten besser (5 statt 3, 1 statt 0). Für B gilt dasselbe. Beide unterbieten und erhalten je 1, obwohl beide mit 3 besser dastünden. Das Gleichgewicht ist nicht pareto-optimal: Das ist das Dilemma."
          : s.game === 1
            ? "Es gibt zwei Gleichgewichte: Wer vom gemeinsamen Stecker abweicht, verliert. Welches Gleichgewicht entsteht, hängt von Erwartungen ab. Eine Norm oder ein Standard hilft, sich auf das bessere zu einigen."
            : "Keiner hat eine dominante Strategie. Gleichgewichte entstehen, wenn einer kämpft und der andere nachgibt. Kämpfen beide, verlieren beide. Wer glaubhaft droht, kann das Spiel für sich entscheiden.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Portfolio: a stock fund (7 %, risk 18 %) and a bond fund (3 %, risk 6 %). */

export const CORRELATIONS = [-0.5, 0, 0.5, 1];
export function portfolio(weight: number, corr: number) {
  const w = weight / 100;
  const rho = CORRELATIONS[corr];
  const ret = w * 7 + (1 - w) * 3;
  const risk = Math.sqrt(w * w * 18 * 18 + (1 - w) * (1 - w) * 6 * 6 + 2 * w * (1 - w) * rho * 18 * 6);
  return { ret, risk };
}

export const PORTFOLIO: LabDef = {
  kind: "portfolio",
  title: "Streuen: Rendite und Schwankung eines Depots",
  intro:
    "Ein Depot mischt einen Aktienfonds (erwartete Rendite 7 % im Jahr, Schwankung 18 %) mit einem Anleihefonds (3 %, Schwankung 6 %). Die Schwankung misst das Risiko. Wie stark beide gemeinsam schwanken, gibt die Korrelation an. Es ist ein Lernmodell, keine Anlageberatung.",
  sliders: [{ key: "w", label: "Anteil Aktienfonds", min: 0, max: 100, step: 10, unit: "%", value: 50 }],
  selects: [
    {
      key: "corr",
      label: "Gleichlauf der Kurse (Korrelation)",
      options: [
        { value: 0, label: "gegenläufig (−0,5)" },
        { value: 1, label: "unabhängig (0)" },
        { value: 2, label: "eher gleichläufig (0,5)" },
        { value: 3, label: "völlig gleichläufig (1)" },
      ],
      value: 1,
    },
  ],
  goals: [
    {
      id: "streuung",
      text: "Halte Aktien und drücke die Schwankung des Depots trotzdem unter die des Anleihefonds allein.",
      test: (s) => s.w >= 10 && portfolio(s.w, s.corr).risk < 6,
    },
    {
      id: "gleichlauf",
      text: "Zeige, dass Mischen bei völlig gleichläufigen Kursen das Risiko nicht unter den Durchschnitt drückt.",
      test: (s) => s.corr === 3 && s.w === 50,
    },
    {
      id: "rendite",
      text: "Erreiche mindestens 6 % erwartete Rendite bei höchstens 14 % Schwankung.",
      test: (s) => portfolio(s.w, s.corr).ret >= 6 && portfolio(s.w, s.corr).risk <= 14,
    },
  ],
  witness: { streuung: { w: 10, corr: 1 }, gleichlauf: { w: 50, corr: 3 }, rendite: { w: 80, corr: 0 } },
  view(s) {
    const now = portfolio(s.w, s.corr);
    const x = (risk: number) => mapRange(risk, [0, 20], [60, 450]);
    const y = (ret: number) => mapRange(ret, [2, 8], [250, 30]);
    const curve: Array<[number, number]> = [];
    for (let w = 0; w <= 100; w += 5) {
      const p = portfolio(w, s.corr);
      curve.push([x(p.risk), y(p.ret)]);
    }
    const ticks = [0, 5, 10, 15, 20].map((r) => `<text class="lab-text lab-text-muted" x="${x(r)}" y="268" text-anchor="middle">${r} %</text>`).join("") +
      [3, 5, 7].map((r) => `<line class="lab-gridline" x1="60" y1="${y(r)}" x2="450" y2="${y(r)}"/><text class="lab-text lab-text-muted" x="52" y="${y(r) + 4}" text-anchor="end">${r} %</text>`).join("");
    const body = `${ticks}<line class="lab-axis" x1="60" y1="250" x2="456" y2="250"/><line class="lab-axis" x1="60" y1="250" x2="60" y2="24"/>
      <text class="lab-text lab-text-muted" x="12" y="16">erwartete Rendite</text><text class="lab-text lab-text-muted" x="450" y="288" text-anchor="end">Schwankung (Risiko)</text>
      <polyline class="lab-line lab-line-demand" points="${points(curve)}"/>
      <circle class="lab-dot-supply" cx="${x(6)}" cy="${y(3)}" r="6"/><text class="lab-text" x="${x(6) + 10}" y="${y(3) + 4}">Anleihefonds</text>
      <circle class="lab-dot-supply" cx="${x(18)}" cy="${y(7)}" r="6"/><text class="lab-text" x="${x(18) - 10}" y="${y(7) - 10}" text-anchor="end">Aktienfonds</text>
      <circle class="lab-eq" cx="${x(now.risk)}" cy="${y(now.ret)}" r="9"/>`;
    return {
      figure: svg("Rendite und Risiko aller Mischungen der beiden Fonds", body, 470, 296),
      readouts: [
        ["Erwartete Rendite", `${euro(now.ret)} %`],
        ["Schwankung", `${euro(now.risk)} %`],
        ["Durchschnitt der Schwankungen", `${euro((s.w / 100) * 18 + (1 - s.w / 100) * 6)} %`],
      ],
      note:
        s.corr === 3
          ? "Bei völlig gleichläufigen Kursen liegt die Schwankung genau auf der Verbindungslinie: Streuen bringt keinen Vorteil."
          : "Weil die Kurse nicht völlig gleichläufig sind, gleichen sich Verluste und Gewinne zum Teil aus. Die Schwankung des Depots ist kleiner als der Durchschnitt der Einzelschwankungen: Das ist der Diversifikationseffekt.",
    };
  },
};
