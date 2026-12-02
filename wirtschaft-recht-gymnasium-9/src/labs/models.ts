import { esc, fmt } from "../format";
import { step, type LabDef, type LabState } from "./engine";

const amount = (n: number) => `${fmt(n)} €`;
const percent = (n: number) => `${fmt(n)} %`;

function bars(entries: Array<[string, number]>) {
  const scale = Math.max(1, ...entries.map(([, value]) => value));
  return `<div class="model-bars">${entries.map(([label, value]) => `<div class="model-bar"><span>${esc(label)}</span><strong>${amount(value)}</strong><span class="model-bar-track" aria-hidden="true"><i style="width:${(value / scale) * 100}%"></i></span></div>`).join("")}</div>`;
}

function choice(key: string, label: string, ...labels: string[]) {
  return { key, label, value: 0, options: labels.map((label, value) => ({ value, label })) };
}

function slider(
  key: string,
  label: string,
  min: number,
  max: number,
  step: number,
  value: number,
  unit = "€",
) {
  return { key, label, min, max, step, value, unit };
}

export const VERTRAG: LabDef = {
  kind: "vertrag",
  title: "Angebot und Annahme an der Kasse",
  intro: "Ändere die Antwort auf das Angebot. Beobachte, wann sich beide Seiten binden.",
  sliders: [],
  selects: [
    choice(
      "antwort",
      "Antwort auf das Angebot 18 €",
      "Noch keine Antwort",
      "Einverstanden für 18 €",
      "Ich biete 20 € an",
      "Ich lehne ab",
    ),
  ],
  goals: [
    { id: "annahme", text: "Lass einen Kaufvertrag zu 18 € entstehen.", test: (s) => s.antwort === 1 },
    {
      id: "gegenangebot",
      text: "Gib ein Gegenangebot statt einer Annahme ab.",
      test: (s) => s.antwort === 2,
    },
  ],
  witness: { annahme: { antwort: 1 }, gegenangebot: { antwort: 2 } },
  view: ({ antwort }) => ({
    figure:
      step("ok", "Angebot", "Schloss für 18 €") +
      step(
        antwort ? "ok" : "skip",
        "Antwort",
        ["Ausstehend", "Einverstanden für 18 €", "Gegenangebot 20 €", "Ablehnung"][antwort],
      ) +
      step(
        antwort === 1 ? "ok" : "skip",
        "Vertrag",
        antwort === 1 ? "Vertrag zu 18 €" : "Noch kein Vertrag",
      ),
    readouts: [["Kaufpreis geschuldet", antwort === 1 ? "18 €" : "Noch keiner"]],
    note: [
      "Ein Angebot allein begründet noch keine Kaufpflicht.",
      "Beide Erklärungen stimmen überein.",
      "Das neue Angebot zu 20 € braucht eine Annahme.",
      "Die Einigung ist gescheitert.",
    ][antwort],
  }),
};

export const MINDERJAEHRIG: LabDef = {
  kind: "minderjaehrig",
  title: "Kaufvertrag mit 15 prüfen",
  intro:
    "Die Klingel kostet 20 €. Stelle Zahlung und Zustimmung ein und verfolge die rechtliche Prüfung.",
  sliders: [slider("gezahlt", "Aus freigegebenem Geld bezahlt", 0, 20, 5, 0)],
  selects: [
    choice(
      "zustimmung",
      "Zustimmung der gesetzlichen Vertreter",
      "Noch keine",
      "Vorher eingewilligt",
      "Nachher genehmigt",
    ),
  ],
  goals: [
    {
      id: "teilzahlung",
      text: "Zeige eine Teilzahlung ohne Zustimmung.",
      test: (s) => s.zustimmung === 0 && s.gezahlt > 0 && s.gezahlt < 20,
    },
    {
      id: "taschengeld",
      text: "Mache den Kauf allein mit § 110 BGB wirksam.",
      test: (s) => s.zustimmung === 0 && s.gezahlt === 20,
    },
    {
      id: "genehmigung",
      text: "Mache den Kauf bei offener Zahlung durch Genehmigung wirksam.",
      test: (s) => s.zustimmung === 2 && s.gezahlt < 20,
    },
  ],
  witness: { teilzahlung: { gezahlt: 5 }, taschengeld: { gezahlt: 20 }, genehmigung: { zustimmung: 2 } },
  view: ({ gezahlt, zustimmung }) => {
    const wirksam = zustimmung > 0 || gezahlt === 20;
    return {
      figure:
        step("ok", "15 Jahre", "Beschränkt geschäftsfähig") +
        step(
          zustimmung ? "ok" : "skip",
          "Zustimmung",
          ["Noch keine", "Vorherige Einwilligung", "Nachträgliche Genehmigung"][zustimmung],
        ) +
        step(
          gezahlt === 20 ? "ok" : "no",
          "Vollständig bezahlt?",
          gezahlt === 20 ? "Ja, aus freigegebenen Mitteln" : `Noch ${amount(20 - gezahlt)} offen`,
        ),
      readouts: [["Vertrag", wirksam ? "Wirksam" : "Schwebend unwirksam"]],
      note: zustimmung
        ? "Die Zustimmung trägt die Wirksamkeit des Kaufs."
        : gezahlt === 20
          ? "Die vollständige Leistung mit freigegebenen Mitteln erfüllt im Modell § 110 BGB."
          : "Eine Genehmigung steht aus. Die Voraussetzungen des § 110 BGB sind noch nicht erfüllt.",
    };
  },
};

export const KAUFSCHUTZ: LabDef = {
  kind: "kaufschutz",
  title: "Den passenden Weg finden",
  intro:
    "Modellfall: Der Verkäufer ist ein Unternehmen, die Ware ist ein gewöhnlicher, nicht personalisierter Artikel und bei einem Onlinekauf wurde ordentlich über den Widerruf belehrt.",
  sliders: [],
  selects: [
    choice("kauf", "Wie wurde gekauft?", "Im Laden", "Online"),
    choice("mangel", "Was ist passiert?", "Ware gefällt nicht", "Mangel ist sichtbar geworden"),
    choice("zeit", "Zeit seit Erhalt", "5 Tage", "4 Monate", "15 Monate"),
  ],
  goals: [
    {
      id: "widerruf",
      text: "Finde einen Onlinekauf mit regulärem Widerruf wegen Nichtgefallens.",
      test: (s) => s.kauf === 1 && s.mangel === 0 && s.zeit === 0,
    },
    {
      id: "vermutung",
      text: "Zeige einen nach vier Monaten entdeckten Mangel mit gesetzlicher Vermutung.",
      test: (s) => s.mangel === 1 && s.zeit === 1,
    },
    {
      id: "spaeter",
      text: "Zeige einen Mangel nach dem Zeitraum der Vermutung.",
      test: (s) => s.mangel === 1 && s.zeit === 2,
    },
  ],
  witness: { widerruf: { kauf: 1 }, vermutung: { mangel: 1, zeit: 1 }, spaeter: { mangel: 1, zeit: 2 } },
  view: ({ kauf, mangel, zeit }) => {
    const weg = mangel
      ? "Mängelrechte prüfen"
      : kauf && zeit === 0
        ? "Widerruf prüfen"
        : "Kulanz erfragen";
    const vermutung = mangel
      ? zeit < 2
        ? "Im Regelfall anwendbar"
        : "Jahreszeitraum abgelaufen"
      : "Kein Mangel angegeben";
    return {
      figure:
        step("ok", "Kaufweg", kauf ? "Online" : "Im Laden") +
        step("ok", "Zustand", mangel ? "Sachmangel" : "Kein Defekt") +
        step("ok", "Erster Prüfweg", weg),
      readouts: [["Beweislastumkehr", vermutung]],
      note: mangel
        ? "Auch nach Ablauf der Vermutungsfrist können Mängelrechte bestehen."
        : "Der gewählte Fall betrachtet die Rückgabe wegen Nichtgefallens.",
    };
  },
};

const priceCosts = ({ menge, fix, material }: LabState) => fix + menge * material;
const priceResult = (s: LabState) => s.preis * s.menge - priceCosts(s);

export const PREIS: LabDef = {
  kind: "preis",
  title: "Reparaturpreis und Auftragszahl verändern",
  intro: "Beobachte, wie Auftragszahl, Material und Preis das Wochenergebnis verändern.",
  sliders: [
    slider("menge", "Reparaturen pro Woche", 5, 40, 5, 20, "Aufträge"),
    slider("fix", "Fixkosten je Woche", 40, 160, 20, 80),
    slider("material", "Material je Auftrag", 6, 14, 1, 10),
    slider("preis", "Preis je Auftrag", 12, 24, 1, 18),
  ],
  selects: [],
  goals: [
    { id: "deckung", text: "Decke die Kosten genau.", test: (s) => priceResult(s) === 0 },
    { id: "verlust", text: "Erzeuge einen Verlust.", test: (s) => priceResult(s) < 0 },
    {
      id: "ziel",
      text: "Erreiche mindestens 120 € Gewinn bei 18 € je Auftrag.",
      test: (s) => s.preis === 18 && priceResult(s) >= 120,
    },
  ],
  witness: { deckung: { menge: 10 }, verlust: { menge: 5 }, ziel: { menge: 25 } },
  view: (s) => ({
    figure: bars([
      ["Umsatz", s.preis * s.menge],
      ["Gesamtkosten", priceCosts(s)],
    ]),
    readouts: [
      ["Stückkosten", amount(priceCosts(s) / s.menge)],
      ["Ergebnis", amount(priceResult(s))],
    ],
    note: "Der Fixkostenanteil je Auftrag sinkt, wenn mehr Aufträge zustande kommen.",
  }),
};

const need = (s: LabState) => s.werkzeug + 160 + 160;
const funds = (s: LabState) => s.eigen + s.kredit;

export const KAPITAL: LabDef = {
  kind: "kapital",
  title: "Die Finanzierung schließen",
  intro: "Plane Werkzeug, 160 € Vorrat und 160 € Reserve. Vergleiche den Bedarf mit zugesagten Mitteln.",
  sliders: [
    slider("werkzeug", "Werkzeug", 280, 680, 20, 480),
    slider("eigen", "Eigene Mittel", 400, 900, 20, 500),
    slider("kredit", "Kredit", 0, 400, 20, 0),
  ],
  selects: [],
  goals: [
    {
      id: "kredit",
      text: "Decke den anfänglichen Bedarf mit 500 € Eigenmitteln plus genau passendem Kredit.",
      test: (s) => need(s) === 800 && s.eigen === 500 && funds(s) === 800,
    },
    {
      id: "eigen",
      text: "Decke den Geldbedarf ohne Kredit; Werkzeug darfst du günstiger kaufen.",
      test: (s) => s.kredit === 0 && funds(s) >= need(s),
    },
  ],
  witness: { kredit: { kredit: 300 }, eigen: { werkzeug: 280, eigen: 600 } },
  view: (s) => ({
    figure: bars([
      ["Kapitalbedarf", need(s)],
      ["Eigenmittel", s.eigen],
      ["Kredit", s.kredit],
      ["Finanzierung gesamt", funds(s)],
    ]),
    readouts: [
      ["Offene Lücke", amount(Math.max(0, need(s) - funds(s)))],
      ["Übrige Mittel", amount(Math.max(0, funds(s) - need(s)))],
    ],
    note: "Ein Kredit verändert das Angebot an Mitteln, die Anschaffung bestimmt den Bedarf.",
  }),
};

const movements = [
  { title: "Ausgangsbilanz", delta: [0, 0, 0, 0] },
  { title: "Aktivtausch", delta: [1, -1, 0, 0] },
  { title: "Passivtausch", delta: [0, 0, 1, -1] },
  { title: "Bilanzverlängerung", delta: [0, 1, 1, 0] },
  { title: "Bilanzverkürzung", delta: [0, -1, -1, 0] },
];

export const BILANZ: LabDef = {
  kind: "bilanz",
  title: "Die beiden Bilanzseiten bewegen",
  intro: "Wähle einen einzelnen Geschäftsvorfall. Jeder startet wieder mit derselben Ausgangsbilanz.",
  sliders: [slider("betrag", "Betrag des Geschäftsvorfalls", 20, 140, 20, 100)],
  selects: [
    choice(
      "vorgang",
      "Geschäftsvorfall",
      "Keiner",
      "Werkzeug per Bank kaufen",
      "Lieferantenschuld in Darlehen umwandeln",
      "Darlehen auf Bankkonto erhalten",
      "Darlehen per Bank tilgen",
    ),
  ],
  goals: [
    {
      id: "aktivtausch",
      text: "Verändere zwei Posten auf der Aktivseite bei gleicher Summe.",
      test: (s) => s.vorgang === 1,
    },
    {
      id: "passivtausch",
      text: "Verändere zwei Posten auf der Passivseite bei gleicher Summe.",
      test: (s) => s.vorgang === 2,
    },
    {
      id: "verlaengerung",
      text: "Lass beide Bilanzseiten um 100 € steigen.",
      test: (s) => s.vorgang === 3 && s.betrag === 100,
    },
    { id: "verkuerzung", text: "Lass beide Bilanzseiten sinken.", test: (s) => s.vorgang === 4 },
  ],
  witness: {
    aktivtausch: { vorgang: 1 },
    passivtausch: { vorgang: 2 },
    verlaengerung: { vorgang: 3 },
    verkuerzung: { vorgang: 4 },
  },
  view: ({ vorgang, betrag }) => {
    const { title, delta } = movements[vorgang];
    const changes = delta.map((direction) => betrag * direction);
    const [werkzeug, bank, darlehen, verbindlichkeit] = [600, 400, 200, 200].map(
      (n, i) => n + changes[i],
    );
    const total = werkzeug + bank;
    const totalChange = changes[0] + changes[1];
    const changeExplanation =
      totalChange === 0
        ? "Die Bilanzsumme bleibt unverändert."
        : `Gegenüber der Ausgangsbilanz ${totalChange > 0 ? "steigt" : "sinkt"} die Bilanzsumme um ${amount(Math.abs(totalChange))} auf ${amount(total)}.`;
    const cells = (entries: Array<[string, number, number]>) =>
      entries
        .map(
          ([label, value, diff]) =>
            `<li><span>${label}</span><strong>${amount(value)}</strong>${diff ? ` <small>(${diff > 0 ? "+" : ""}${amount(diff)})</small>` : ""}</li>`,
        )
        .join("");
    return {
      figure: `<div class="balance-model"><div><h3>Aktiva</h3><ul>${cells([
        ["Werkzeuge", werkzeug, changes[0]],
        ["Bank", bank, changes[1]],
      ])}</ul><strong>${amount(total)}</strong></div><div><h3>Passiva</h3><ul>${cells([
        ["Eigenkapital", 600, 0],
        ["Darlehen", darlehen, changes[2]],
        ["Verbindlichkeiten", verbindlichkeit, changes[3]],
      ])}</ul><strong>${amount(600 + darlehen + verbindlichkeit)}</strong></div></div>`,
      readouts: [
        ["Bilanzveränderung", title],
        ["Bilanzsumme", amount(total)],
      ],
      note:
        vorgang === 0
          ? "Aktiva und Passiva haben dieselbe Summe. Wähle einen Geschäftsvorfall, um die Änderungen zu sehen."
          : `Aktiva und Passiva haben dieselbe Summe. ${changeExplanation} Die Klammern zeigen die Änderungen der einzelnen Posten.`,
    };
  },
};

const expense = (s: LabState) => s.material + s.personal + s.abschreibung;
const result = (s: LabState) => s.erloes - expense(s);

export const GUV: LabDef = {
  kind: "guv",
  title: "Was verändert den Gewinn?",
  intro:
    "Vergleiche Umsatzerlöse und Aufwendungen. Der Kredit ist im Modell zinsfrei und verändert nur Bank und Schulden.",
  sliders: [
    slider("erloes", "Umsatzerlöse", 400, 1200, 20, 900),
    slider("material", "Materialaufwand", 100, 600, 20, 300),
    slider("personal", "Personalaufwand", 100, 500, 20, 300),
    slider("abschreibung", "Abschreibungen", 0, 200, 20, 100),
    slider("kredit", "Ausgezahlter Kredit", 0, 500, 20, 0),
  ],
  selects: [],
  goals: [
    { id: "verlust", text: "Erzeuge einen Verlust in der GuV.", test: (s) => result(s) < 0 },
    {
      id: "neutral",
      text: "Buche mindestens 100 € Kredit bei unverändert 200 € Gewinn.",
      test: (s) => s.kredit >= 100 && result(s) === 200,
    },
  ],
  witness: { verlust: { erloes: 400 }, neutral: { kredit: 100 } },
  view: (s) => ({
    figure: bars([
      ["Umsatzerlöse", s.erloes],
      ["Material", s.material],
      ["Personal", s.personal],
      ["Abschreibung", s.abschreibung],
      ["Aufwand gesamt", expense(s)],
    ]),
    readouts: [
      ["Jahresergebnis", amount(result(s))],
      ["Durch Kredit zusätzlich auf Bank", amount(s.kredit)],
    ],
    note: "Kreditaufnahme ändert die Finanzierung. Aufwendungen und Erträge ändern den Erfolg.",
  }),
};

const equityRatio = (s: LabState) => (s.eigen / (s.eigen + s.fremd)) * 100;
const equityReturn = (s: LabState) => (s.gewinn / ((s.eigen + s.anfang) / 2)) * 100;
const salesReturn = (s: LabState) => (s.gewinn / s.umsatz) * 100;

export const KENNZAHLEN: LabDef = {
  kind: "kennzahlen",
  title: "Welcher Nenner ändert welche Kennzahl?",
  intro:
    "Stelle vereinfachte Abschlussdaten ein. Die Anfangs- und Endbestände des Eigenkapitals können sich neben dem Gewinn auch durch Einlagen oder Entnahmen unterscheiden.",
  sliders: [
    slider("anfang", "Eigenkapital am Anfang", 400, 1600, 100, 800),
    slider("eigen", "Eigenkapital am Ende", 400, 1600, 100, 1000),
    slider("fremd", "Fremdkapital am Ende", 0, 1600, 100, 500),
    slider("umsatz", "Umsatzerlöse", 500, 3000, 100, 2000),
    slider("gewinn", "Gewinn", 0, 400, 20, 200),
  ],
  selects: [],
  goals: [
    { id: "quote", text: "Erreiche genau 50 % Eigenkapitalquote.", test: (s) => equityRatio(s) === 50 },
    {
      id: "umsatz",
      text: "Erreiche 20 % Umsatzrentabilität bei 200 € Gewinn.",
      test: (s) => s.gewinn === 200 && salesReturn(s) === 20,
    },
    {
      id: "eigen",
      text: "Erreiche 25 % Eigenkapitalrentabilität bei 200 € Gewinn.",
      test: (s) => s.gewinn === 200 && equityReturn(s) === 25,
    },
  ],
  witness: { quote: { fremd: 1000 }, umsatz: { umsatz: 1000 }, eigen: { eigen: 800 } },
  view: (s) => ({
    figure: bars([
      ["Gesamtkapital am Ende", s.eigen + s.fremd],
      ["Eigenkapital am Ende", s.eigen],
      ["Durchschnittliches Eigenkapital", (s.anfang + s.eigen) / 2],
      ["Umsatz", s.umsatz],
      ["Gewinn", s.gewinn],
    ]),
    readouts: [
      ["Eigenkapitalquote", percent(equityRatio(s))],
      ["Eigenkapitalrentabilität", percent(equityReturn(s))],
      ["Umsatzrentabilität", percent(salesReturn(s))],
    ],
    note: "Die Prozentwerte verwenden unterschiedliche Bezugsgrößen.",
  }),
};

export const chartData = [
  { year: 1, revenue: 1000, expenses: 880 },
  { year: 2, revenue: 1400, expenses: 1200 },
  { year: 3, revenue: 1800, expenses: 1440 },
];
const csv = [
  "Modelljahr;Umsatzerloese;Aufwand;Ergebnis",
  ...chartData.map(({ year, revenue, expenses }) =>
    [year, revenue, expenses, revenue - expenses].join(";"),
  ),
].join("\r\n");

function profitLine() {
  const points = chartData.map(({ revenue, expenses }, i) => ({
    x: 10 + i * 40,
    y: 100 - ((revenue - expenses) / 400) * 100,
  }));
  const edges = points
    .slice(1)
    .map((b, i) => {
      const a = points[i];
      return `<i class="model-line" style="clip-path:polygon(${a.x}% ${a.y - 1}% ,${b.x}% ${b.y - 1}%,${b.x}% ${b.y + 1}%,${a.x}% ${a.y + 1}%)"></i>`;
    })
    .join("");
  return `<div class="profit-chart"><span>Ergebnis in €</span><div class="profit-plot" role="img" aria-label="Gewinn steigt von 120 über 200 auf 360 Euro">${edges}${points.map(({ x, y }, i) => `<strong style="left:${x}%;top:${y}%">${chartData[i].revenue - chartData[i].expenses}</strong>`).join("")}</div><div class="profit-axis"><span>Jahr 1</span><span>Jahr 2</span><span>Jahr 3</span></div></div>`;
}

function annualColumns(year: number) {
  const { revenue, expenses } = chartData[year - 1];
  return `<div class="profit-chart"><span>Betrag in € · Skala von 0 bis 2 000</span><div class="profit-columns" role="img" aria-label="Jahr ${year}: Erlöse ${amount(revenue)}, Aufwand ${amount(expenses)}"><div style="height:${revenue / 20}%"><strong>${amount(revenue)}</strong></div><div style="height:${expenses / 20}%"><strong>${amount(expenses)}</strong></div></div><div class="profit-axis"><span>Umsatzerlöse</span><span>Aufwand</span></div></div>`;
}

export const DIAGRAMM: LabDef = {
  kind: "diagramm",
  title: "Diagrammwerkstatt",
  intro:
    "Wähle den Vergleich im einzelnen Jahr oder den Verlauf über mehrere Jahre. Lade dann die Daten für deine Tabellenkalkulation herunter.",
  sliders: [],
  selects: [
    choice("ansicht", "Darstellung", "Säulenvergleich", "Gewinnverlauf"),
    {
      key: "jahr",
      label: "Jahr für den Säulenvergleich",
      value: 1,
      options: chartData.map(({ year }) => ({ value: year, label: `Jahr ${year}` })),
    },
  ],
  goals: [
    {
      id: "vergleich",
      text: "Zeige Erlöse und Aufwand im dritten Jahr.",
      test: (s) => s.ansicht === 0 && s.jahr === 3,
    },
    { id: "verlauf", text: "Zeige den Gewinnverlauf über drei Jahre.", test: (s) => s.ansicht === 1 },
  ],
  witness: { vergleich: { jahr: 3 }, verlauf: { ansicht: 1 } },
  view: ({ ansicht, jahr }) => {
    const selected = chartData[jahr - 1];
    return {
      figure:
        (ansicht ? profitLine() : annualColumns(jahr)) +
        `<p><a download="radklar-jahresabschluss.csv" href="data:text/csv;charset=utf-8,${encodeURIComponent(csv)}">Beispieldaten als CSV herunterladen</a></p>`,
      readouts: ansicht
        ? chartData.map(({ year, revenue, expenses }) => [`Jahr ${year}`, amount(revenue - expenses)])
        : [["Ergebnis des Jahres", amount(selected.revenue - selected.expenses)]],
      note: "Importiere die CSV mit Semikolon als Trennzeichen. In der Tabellenkalkulation legst du selbst Titel, Achsen und Datenreihe fest.",
    };
  },
};
