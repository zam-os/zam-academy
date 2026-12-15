import { esc, fmt } from "../format";
import {
  breakEven,
  capitalValue,
  financingBalance,
  gdp,
  percentage,
  profit,
} from "../model/calculations";
import { type LabDef, mapRange, points, svg } from "./engine";

const slider = (
  key: string,
  label: string,
  unit: string,
  value: number,
  min: number,
  max: number,
  step: number,
) => ({ key, label, unit, value, min, max, step });
const euro = (value: number) => `${fmt(value)} €`;
const percent = (value: number) => `${fmt(value)} %`;

function bars(
  label: string,
  series: Array<[label: string, value: number]>,
  unit: string,
  maximum: number,
) {
  return svg(
    label,
    series
      .map(([name, value], i) => {
        const y = 16 + i * 54;
        const width = Math.min(290, (Math.abs(value) / maximum) * 290);
        return `<text x="12" y="${y + 13}">${esc(name)}</text>
      <rect x="12" y="${y + 22}" width="${width}" height="15" rx="3" class="chart-series-${i % 3}"/>
      <text x="318" y="${y + 35}">${fmt(value)} ${esc(unit)}</text>`;
      })
      .join(""),
    480,
    26 + series.length * 54,
  );
}

export const BREAK_EVEN: LabDef = {
  kind: "break-even",
  title: "Gewinnschwelle verschieben",
  intro:
    "Ändere Preis, Fixkosten und Stückkosten. Das Diagramm zeigt, ob die Gewinnschwelle auf dem dargestellten Absatzbereich liegt.",
  sliders: [
    slider("price", "Stückpreis", "€", 32, 15, 55, 1),
    slider("variable", "Variable Kosten je Stück", "€", 18, 8, 30, 1),
    slider("fixed", "Fixkosten", "€", 6000, 2000, 10000, 500),
    slider("quantity", "Erreichbarer Absatz", "Stück", 360, 100, 800, 20),
  ],
  selects: [],
  goals: [
    {
      id: "profit",
      text: "Erreiche bei höchstens 300 Stück einen positiven Gewinn.",
      test: ({ price, variable, fixed, quantity }) =>
        quantity <= 300 && profit(quantity, price, variable, fixed) > 0,
    },
    {
      id: "no-threshold",
      text: "Stelle einen Fall ohne erreichbare Gewinnschwelle bei beliebigem Absatz her.",
      test: ({ price, variable }) => price <= variable,
    },
  ],
  witness: { profit: { price: 45, quantity: 300 }, "no-threshold": { price: 18 } },
  view: ({ price, variable, fixed, quantity }) => {
    const threshold = breakEven(price, variable, fixed);
    const maxY = Math.max(price * 800, fixed + variable * 800);
    const x = (n: number) => mapRange(n, [0, 800], [65, 452]);
    const y = (n: number) => mapRange(n, [0, maxY], [225, 28]);
    const line = (values: Array<[number, number]>, cls: string) =>
      `<polyline class="${cls}" points="${points(values.map(([a, b]) => [x(a), y(b)]))}"/>`;
    return {
      figure: svg(
        "Erlös und Gesamtkosten über der Stückzahl",
        `
        <path class="chart-axis" d="M65 26 V225 H452"/>
        <text x="65" y="19">€</text><text x="258" y="250" text-anchor="middle">Absatz in Stück</text>
        <text x="58" y="244">0</text><text x="423" y="244">800</text>
        <text x="60" y="34" text-anchor="end">${fmt(maxY)}</text>
        ${line(
          [
            [0, 0],
            [800, price * 800],
          ],
          "chart-line chart-series-0",
        )}
        ${line(
          [
            [0, fixed],
            [800, fixed + variable * 800],
          ],
          "chart-line chart-series-1",
        )}
        <line x1="${x(quantity)}" x2="${x(quantity)}" y1="28" y2="225" class="chart-marker"/>
        ${threshold !== null && threshold <= 800 ? `<circle cx="${x(threshold)}" cy="${y(price * threshold)}" r="6" class="chart-series-2"/>` : ""}
        <text x="67" y="275" class="chart-series-0">Erlös</text>
        <text x="150" y="275" class="chart-series-1">Gesamtkosten</text>
        <text x="275" y="275">Gestrichelt: Absatzgrenze</text>`,
        480,
        287,
      ),
      readouts: [
        ["Deckungsbeitrag je Stück", euro(price - variable)],
        ["Gewinnschwelle", threshold === null ? "Keine" : `${fmt(threshold)} Stück`],
        ["Gewinn beim eingestellten Absatz", euro(profit(quantity, price, variable, fixed))],
      ],
      note:
        threshold === null
          ? "Der Stückbeitrag deckt keinen Teil der positiven Fixkosten."
          : "Der Schnittpunkt bedeutet Erlös = Gesamtkosten. Bei ganzen Stückzahlen ist für Kostendeckung gegebenenfalls aufzurunden.",
    };
  },
};

export const KENNZAHLEN: LabDef = {
  kind: "kennzahlen",
  title: "Gleicher Gewinn, andere Renditen",
  intro: "Verschiebe Gewinn, Umsatz und Eigenkapital eines Modellbetriebs.",
  sliders: [
    slider("gain", "Gewinn", "Tsd. €", 25, 5, 80, 5),
    slider("sales", "Umsatz", "Tsd. €", 500, 300, 900, 50),
    slider("equity", "Eigenkapital", "Tsd. €", 125, 75, 400, 25),
  ],
  selects: [],
  goals: [
    {
      id: "margin",
      text: "Erreiche mindestens 10 % Umsatzrentabilität bei 500 000 € oder mehr Umsatz.",
      test: ({ gain, sales }) => sales >= 500 && percentage(gain, sales) >= 10,
    },
    {
      id: "equity",
      text: "Halte den Gewinn bei 25 000 € und senke die Eigenkapitalrendite unter 10 %.",
      test: ({ gain, equity }) => gain === 25 && percentage(gain, equity) < 10,
    },
  ],
  witness: { margin: { gain: 50 }, equity: { equity: 275 } },
  view: ({ gain, sales, equity }) => {
    const margin = percentage(gain, sales);
    const equityRate = percentage(gain, equity);
    return {
      figure: bars(
        "Vergleich der beiden Renditen",
        [
          ["Umsatzrentabilität", margin],
          ["Eigenkapitalrentabilität", equityRate],
        ],
        "%",
        110,
      ),
      readouts: [
        ["Umsatzrentabilität", percent(margin)],
        ["Eigenkapitalrentabilität", percent(equityRate)],
      ],
      note: "Der Gewinn ist bei beiden Quoten gleich. Die unterschiedlichen Nenner erklären die unterschiedlichen Renditen.",
    };
  },
};

export const INVESTITION: LabDef = {
  kind: "investition",
  title: "Amortisation und Nutzungsende",
  intro:
    "Im Modell gibt es keine Zinsen und keinen Restwert. Prüfe, wann die Summe der Rückflüsse die Anschaffung deckt.",
  sliders: [
    slider("purchase", "Anschaffung", "Tsd. €", 60, 30, 90, 5),
    slider("cash", "Jahresrückfluss", "Tsd. €", 20, 10, 35, 5),
    slider("years", "Nutzungsdauer", "Jahre", 5, 2, 8, 1),
  ],
  selects: [],
  goals: [
    {
      id: "fast",
      text: "Amortisiere mindestens 60 000 € in höchstens zwei Jahren.",
      test: ({ purchase, cash }) => purchase >= 60 && purchase / cash <= 2,
    },
    {
      id: "too-late",
      text: "Wähle eine Anlage, die sich innerhalb der Nutzungsdauer nicht amortisiert.",
      test: ({ purchase, cash, years }) => purchase > cash * years,
    },
  ],
  witness: { fast: { cash: 30 }, "too-late": { years: 2 } },
  view: ({ purchase, cash, years }) => ({
    figure: bars(
      "Anschaffung und Rückflüsse der gesamten Laufzeit",
      [
        ["Anschaffung", purchase],
        ["Rückflüsse gesamt", cash * years],
      ],
      "Tsd. €",
      280,
    ),
    readouts: [
      ["Einfache Amortisationsdauer", `${fmt(purchase / cash)} Jahre`],
      ["Zahlungssaldo zum Nutzungsende", euro((cash * years - purchase) * 1000)],
    ],
    note: "Die rechnerische Amortisationsdauer setzt den eingestellten konstanten Jahresrückfluss voraus.",
  }),
};

export const KAPITALWERT: LabDef = {
  kind: "kapitalwert",
  title: "Frühe und späte Rückflüsse vergleichen",
  intro: "Die Anlage kostet 100 000 € und bringt über zwei Jahre verteilt insgesamt 121 000 € zurück.",
  sliders: [
    slider("first", "Rückfluss nach Jahr 1", "Tsd. €", 50, 0, 120, 10),
    slider("rate", "Kalkulationszins", "%", 10, 0, 20, 1),
  ],
  selects: [],
  goals: [
    {
      id: "negative",
      text: "Erzeuge einen negativen Kapitalwert, ohne die gesamten Rückflüsse zu verändern.",
      test: ({ first, rate }) => capitalValue(100, rate, [first, 121 - first]) < -0.01,
    },
    {
      id: "high",
      text: "Erreiche bei einem Zinssatz von genau 10 % mehr als 8 000 € Kapitalwert.",
      test: ({ first, rate }) => rate === 10 && capitalValue(100, rate, [first, 121 - first]) > 8,
    },
  ],
  witness: { negative: { rate: 20 }, high: { first: 110 } },
  view: ({ first, rate }) => ({
    figure: bars(
      "Rückflüsse je Jahr vor Abzinsung",
      [
        ["Jahr 1", first],
        ["Jahr 2", 121 - first],
      ],
      "Tsd. €",
      121,
    ),
    readouts: [
      ["Barwert nach Jahr 1", euro((first * 1000) / (1 + rate / 100))],
      ["Barwert nach Jahr 2", euro(((121 - first) * 1000) / (1 + rate / 100) ** 2)],
      ["Kapitalwert", euro(capitalValue(100000, rate, [first * 1000, (121 - first) * 1000]))],
    ],
    note: "Bei positivem Zins verliert eine spätere Zahlung mehr Barwert als eine frühere.",
  }),
};

export const LEVERAGE: LabDef = {
  kind: "leverage",
  title: "Mit Fremdkapital am Hebel",
  intro:
    "Ändere Rendite, Fremdkapitalzins und Verschuldungsgrad. Steuern und Zinsaufschläge bleiben im Modell ausgeblendet.",
  sliders: [
    slider("return", "Gesamtkapitalrentabilität", "%", 8, 0, 16, 1),
    slider("rate", "Fremdkapitalzins", "%", 5, 0, 12, 1),
    slider("ratio", "Fremdkapital je Euro Eigenkapital", "€", 1, 0, 3, 0.25),
  ],
  selects: [],
  goals: [
    {
      id: "neutral",
      text: "Erzeuge bei vorhandenem Fremdkapital einen neutralen Hebel.",
      test: (s) => s.return === s.rate && s.ratio > 0,
    },
    {
      id: "negative",
      text: "Erzeuge trotz positiver Gesamtkapitalrendite eine negative Eigenkapitalrendite.",
      test: (s) => s.return > 0 && s.return + (s.return - s.rate) * s.ratio < 0,
    },
  ],
  witness: { neutral: { return: 5 }, negative: { return: 2 } },
  view: (s) => {
    const effect = (s.return - s.rate) * s.ratio;
    const curves: Array<[number, number]> = [0, 1, 2, 3].map((r) => [
      65 + 120 * r,
      mapRange(s.return + (s.return - s.rate) * r, [-36, 64], [208, 22]),
    ]);
    return {
      figure: svg(
        "Eigenkapitalrentabilität in Abhängigkeit von der Verschuldung",
        `
        <path class="chart-axis" d="M65 22 V208 H425"/>
        <line x1="65" x2="425" y1="141" y2="141" class="chart-marker"/>
        <text x="52" y="145">0</text><text x="65" y="18">Eigenkapitalrentabilität in %</text>
        <polyline points="${points(curves)}" class="chart-line chart-series-0"/>
        <circle cx="${65 + 120 * s.ratio}" cy="${mapRange(s.return + effect, [-36, 64], [208, 22])}" r="6" class="chart-series-2"/>
        <text x="65" y="235">0</text><text x="421" y="235">3</text><text x="161" y="250">Fremdkapital je Euro Eigenkapital</text>`,
        480,
        260,
      ),
      readouts: [
        ["Hebelbeitrag", `${fmt(effect)} Prozentpunkte`],
        ["Eigenkapitalrentabilität", percent(s.return + effect)],
      ],
      note: "Ein höherer Verschuldungsgrad verstärkt die Renditedifferenz in beide Richtungen.",
    };
  },
};

const CYCLE = [
  ["Aufschwung", 2, 102, 7.5],
  ["Hochkonjunktur", 5, 108, 6],
  ["Abschwung", -3, 104, 6.4],
  ["Tiefphase", -1, 97, 8],
  ["Frühe Erholung", 3, 98, 8.2],
] as const;

export const KONJUNKTUR: LabDef = {
  kind: "konjunktur",
  title: "Konjunktursignale im Zeitverlauf",
  intro: "Durchlaufe eine idealisierte Abfolge. Die Werte sind Modellannahmen und keine Prognose.",
  sliders: [],
  selects: [
    {
      key: "period",
      label: "Phase im Modell",
      value: 0,
      options: CYCLE.map(([label], value) => ({ value, label })),
    },
  ],
  goals: [
    {
      id: "slowdown",
      text: "Finde fallende Aufträge bei einem Produktionsindex über 100.",
      test: ({ period }) => CYCLE[period][1] < 0 && CYCLE[period][2] > 100,
    },
    {
      id: "early",
      text: "Finde steigende Aufträge bei einer Arbeitslosenquote über 8 %.",
      test: ({ period }) => CYCLE[period][1] > 0 && CYCLE[period][3] > 8,
    },
  ],
  witness: { slowdown: { period: 2 }, early: { period: 4 } },
  view: ({ period }) => {
    const [label, orders, output, unemployed] = CYCLE[period];
    const px = (i: number) => 65 + i * 85;
    const py = (value: number) => mapRange(value, [95, 110], [191, 24]);
    return {
      figure: svg(
        "Modellverlauf des Produktionsindex über fünf Phasen",
        `
        <path class="chart-axis" d="M65 24 V191 H437"/>
        <line x1="65" x2="437" y1="${py(100)}" y2="${py(100)}" class="chart-marker"/>
        <text x="28" y="${py(100) + 4}">100</text><text x="65" y="18">Produktionsindex</text>
        <polyline class="chart-line chart-series-0" points="${points(CYCLE.map(([, , v], i) => [px(i), py(v)]))}"/>
        ${CYCLE.map(([, , v], i) => `<circle cx="${px(i)}" cy="${py(v)}" r="${i === period ? 7 : 3}" class="chart-series-${i === period ? 2 : 0}"/><text x="${px(i)}" y="215" text-anchor="middle">${i + 1}</text>`).join("")}
        <text x="265" y="238" text-anchor="middle">Phasen 1 bis 5 · ausgewählt: ${label}</text>`,
        480,
        248,
      ),
      readouts: [
        ["Aufträge, Veränderung", percent(orders)],
        ["Produktionsindex", fmt(output)],
        ["Arbeitslosenquote", percent(unemployed)],
      ],
      note: "Aufträge können sich früher drehen als die Produktion. Beschäftigung reagiert im Modell verzögert.",
    };
  },
};

export const BIP: LabDef = {
  kind: "bip",
  title: "BIP und Außenbeitrag verändern",
  intro:
    "Der private Konsum beträgt im Modell 200 Mrd. €, Investitionen 55 Mrd. €. Ändere Staatskonsum und Handel.",
  sliders: [
    slider("government", "Staatskonsum", "Mrd. €", 65, 40, 100, 5),
    slider("exports", "Exporte", "Mrd. €", 80, 40, 130, 5),
    slider("imports", "Importe", "Mrd. €", 70, 40, 130, 5),
  ],
  selects: [],
  goals: [
    {
      id: "balance",
      text: "Erreiche einen Außenbeitrag von null und ein BIP von mindestens 340 Mrd. €.",
      test: (s) => s.exports === s.imports && gdp(200, 55, s.government, s.exports, s.imports) >= 340,
    },
    {
      id: "deficit",
      text: "Erreiche bei unverändertem Staatskonsum einen negativen Außenbeitrag.",
      test: (s) => s.government === 65 && s.imports > s.exports,
    },
  ],
  witness: { balance: { exports: 70, government: 85 }, deficit: { imports: 95 } },
  view: (s) => ({
    figure: bars(
      "Exporte und Importe",
      [
        ["Exporte", s.exports],
        ["Importe", s.imports],
      ],
      "Mrd. €",
      130,
    ),
    readouts: [
      ["Außenbeitrag", `${fmt(s.exports - s.imports)} Mrd. €`],
      ["BIP", `${fmt(gdp(200, 55, s.government, s.exports, s.imports))} Mrd. €`],
    ],
    note: "Das Modell hält alle anderen Verwendungsposten konstant. In der Realität können sich mehrere Posten zugleich ändern.",
  }),
};

export const ARBEITSMARKT: LabDef = {
  kind: "arbeitsmarkt",
  title: "Wenn sich Zähler und Nenner ändern",
  intro: "Starte bei 600 Arbeitslosen und 10 000 zivilen Erwerbspersonen. Verändere die Modellzahlen.",
  sliders: [
    slider("unemployed", "Registrierte Arbeitslose", "Personen", 600, 300, 1000, 50),
    slider("workers", "Zivile Erwerbspersonen", "Personen", 10000, 8000, 12000, 500),
  ],
  selects: [],
  goals: [
    {
      id: "denominator",
      text: "Lass die Quote bei weiterhin 600 Arbeitslosen unter 6 % fallen.",
      test: ({ unemployed, workers }) => unemployed === 600 && percentage(unemployed, workers) < 6,
    },
    {
      id: "rise",
      text: "Erreiche durch einen kleineren Nenner bei unverändertem Zähler mindestens 7 %.",
      test: ({ unemployed, workers }) => unemployed === 600 && percentage(unemployed, workers) >= 7,
    },
  ],
  witness: { denominator: { workers: 11000 }, rise: { workers: 8500 } },
  view: ({ unemployed, workers }) => ({
    figure: bars(
      "Erwerbspersonen und registrierte Arbeitslose",
      [
        ["Zivile Erwerbspersonen", workers],
        ["Registrierte Arbeitslose", unemployed],
      ],
      "",
      12000,
    ),
    readouts: [["Arbeitslosenquote", percent(percentage(unemployed, workers))]],
    note: "Dieselbe Personenzahl kann bei einer anderen Grundgesamtheit einen anderen Anteil bedeuten.",
  }),
};

export const RENTE: LabDef = {
  kind: "rente",
  title: "Renten im Umlagemodell finanzieren",
  intro:
    "Ein vereinfachtes Modell mit 120 Renten und jeweils 1 000 € Monatsleistung. Zuschüsse und Verwaltungskosten bleiben ausgeblendet.",
  sliders: [
    slider("workers", "Beitragszahlende", "Personen", 400, 300, 500, 20),
    slider("contribution", "Monatsbeitrag je Person", "€", 300, 200, 450, 10),
  ],
  selects: [],
  goals: [
    {
      id: "gap",
      text: "Erzeuge bei 300 € Beitrag eine Finanzierungslücke von mindestens 12 000 €.",
      test: (s) =>
        s.contribution === 300 && financingBalance(s.workers, s.contribution, 120, 1000) <= -12000,
    },
    {
      id: "covered",
      text: "Decke die Ausgaben mit höchstens 360 Beitragszahlenden.",
      test: (s) => s.workers <= 360 && financingBalance(s.workers, s.contribution, 120, 1000) >= 0,
    },
  ],
  witness: { gap: { workers: 360 }, covered: { workers: 360, contribution: 340 } },
  view: ({ workers, contribution }) => ({
    figure: bars(
      "Monatliche Beitragseinnahmen und Leistungen",
      [
        ["Beiträge", workers * contribution],
        ["Renten", 120000],
      ],
      "€",
      225000,
    ),
    readouts: [["Monatlicher Saldo", euro(financingBalance(workers, contribution, 120, 1000))]],
    note: "Das Modell zeigt die laufende Finanzierung. Es enthält keine individuellen Zusagen und keine aktuellen Beitragssätze.",
  }),
};

export const EIGENTUM: LabDef = {
  kind: "eigentum",
  title: "Wann wechselt das Eigentum?",
  intro:
    "Eine nicht berechtigte Person einigt sich mit der Käuferin und übergibt ihr ein normales Fahrrad gegen Zahlung. Variiere zwei rechtlich entscheidende Tatsachen.",
  sliders: [],
  selects: [
    {
      key: "origin",
      label: "Wie gelangte das Rad zum Verkäufer?",
      value: 0,
      options: [
        { label: "Freiwillig ausgeliehen", value: 0 },
        { label: "Gestohlen", value: 1 },
      ],
    },
    {
      key: "faith",
      label: "Was weiß die Käuferin?",
      value: 0,
      options: [
        { label: "Sie weiß vom fremden Eigentum", value: 0 },
        { label: "Sie ist gutgläubig", value: 1 },
      ],
    },
  ],
  goals: [
    {
      id: "acquire",
      text: "Ermögliche gutgläubigen Erwerb und eine Forderung nach dem Erlös.",
      test: ({ origin, faith }) => origin === 0 && faith === 1,
    },
    {
      id: "blocked",
      text: "Lasse den Erwerb trotz Gutgläubigkeit scheitern.",
      test: ({ origin, faith }) => origin === 1 && faith === 1,
    },
  ],
  witness: { acquire: { faith: 1 }, blocked: { origin: 1, faith: 1 } },
  view: ({ origin, faith }) => {
    const acquire = origin === 0 && faith === 1;
    return {
      figure: `<ol class="ownership-flow"><li>Einigung und Übergabe liegen vor.</li><li>§ 932 BGB: Gutgläubigkeit ${faith ? "liegt vor" : "fehlt"}.</li><li>§ 935 BGB: Das Fahrrad ist ${origin ? "abhandengekommen" : "freiwillig überlassen worden"}.</li><li>${acquire ? "Die Käuferin erwirbt Eigentum." : "Die bisherige Eigentümerin behält das Eigentum."}</li></ol>`,
      readouts: [
        [
          "Mögliche Forderung",
          acquire
            ? "Erlös vom Verkäufer (§ 816 Abs. 1 Satz 1 BGB)"
            : "Herausgabe des Rads von der Besitzerin (§ 985 BGB)",
        ],
      ],
      note: "Das Modell setzt die übrigen Voraussetzungen voraus und behandelt einen normalen privaten Fahrradverkauf.",
    };
  },
};
