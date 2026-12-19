import { euro, fmt } from "../format";
import { type LabDef, type LabState, mapRange, points, svg } from "./engine";

const shift = [0, 14, -14];
const shiftLabels = ["unverändert", "steigt um 14 Stück je Preis", "sinkt um 14 Stück je Preis"];
const options = (labels: string[]) => labels.map((label, value) => ({ value, label }));

/* ------------------------------------------------------------------ */
/* Flohmarkt: demand Qd = 140 − 4p, supply Qs = 3p − 14, both shiftable. */

export const demand = (p: number, nachfrage = 0) => 140 - 4 * p + shift[nachfrage];
export const supply = (p: number, angebot = 0) => 3 * p - 14 + shift[angebot];
/** The price where both lines meet: 7p = 154 + shift(D) − shift(S). */
export const equilibrium = (nachfrage = 0, angebot = 0) => {
  const p = (154 + shift[nachfrage] - shift[angebot]) / 7;
  return { p, q: demand(p, nachfrage) };
};

export const MARKT: LabDef = {
  kind: "markt",
  title: "Jackenmarkt: Preis, Angebot und Nachfrage",
  intro:
    "Auf einem Flohmarkt werden gebrauchte Jacken gehandelt. Die blaue Linie zeigt, wie viele Jacken die Käufer zu jedem Preis wollen, die orange, wie viele die Verkäufer anbieten. Stelle den Preis ein und verschiebe die Kurven.",
  sliders: [{ key: "p", label: "Preis je Jacke", min: 10, max: 34, step: 1, unit: "€", value: 18 }],
  selects: [
    { key: "nachfrage", label: "Nachfrage", options: options(shiftLabels), value: 0 },
    { key: "angebot", label: "Angebot", options: options(shiftLabels), value: 0 },
  ],
  goals: [
    {
      id: "gleichgewicht",
      text: "Finde bei unveränderten Kurven den Preis, bei dem der Markt geräumt ist.",
      test: (s) => s.nachfrage === 0 && s.angebot === 0 && s.p === 22,
    },
    {
      id: "angebotsueberhang",
      text: "Erzeuge einen Angebotsüberhang von mindestens 14 Jacken.",
      test: (s) => supply(s.p, s.angebot) - demand(s.p, s.nachfrage) >= 14,
    },
    {
      id: "nachfrage-steigt",
      text: "Lass nur die Nachfrage steigen und finde den neuen Gleichgewichtspreis.",
      test: (s) => s.nachfrage === 1 && s.angebot === 0 && s.p === 24,
    },
    {
      id: "angebot-sinkt",
      text: "Lass nur das Angebot sinken und finde den neuen Gleichgewichtspreis.",
      test: (s) => s.nachfrage === 0 && s.angebot === 2 && s.p === 24,
    },
  ],
  witness: {
    gleichgewicht: { p: 22, nachfrage: 0, angebot: 0 },
    angebotsueberhang: { p: 24, nachfrage: 0, angebot: 0 },
    "nachfrage-steigt": { p: 24, nachfrage: 1, angebot: 0 },
    "angebot-sinkt": { p: 24, nachfrage: 0, angebot: 2 },
  },
  view(s) {
    const qd = Math.max(0, demand(s.p, s.nachfrage));
    const qs = Math.max(0, supply(s.p, s.angebot));
    const eq = equilibrium(s.nachfrage, s.angebot);
    const x = (q: number) => mapRange(q, [0, 120], [56, 456]);
    const y = (p: number) => mapRange(p, [8, 36], [262, 22]);
    const line = (f: (p: number) => number) => {
      const list: Array<[number, number]> = [];
      for (let p = 8; p <= 36; p += 0.5) {
        const q = f(p);
        if (q >= 0 && q <= 120) list.push([x(q), y(p)]);
      }
      return points(list);
    };
    const ticksP = [10, 15, 20, 25, 30, 35]
      .map((p) => `<line class="lab-gridline" x1="56" y1="${y(p)}" x2="456" y2="${y(p)}"/><text class="lab-text lab-text-muted" x="48" y="${y(p) + 4}" text-anchor="end">${p}</text>`)
      .join("");
    const ticksQ = [0, 20, 40, 60, 80, 100, 120]
      .map((q) => `<text class="lab-text lab-text-muted" x="${x(q)}" y="280" text-anchor="middle">${q}</text>`)
      .join("");
    const gap = Math.abs(qs - qd);
    const body = `${ticksP}${ticksQ}
      <line class="lab-axis" x1="56" y1="262" x2="460" y2="262"/><line class="lab-axis" x1="56" y1="262" x2="56" y2="16"/>
      <text class="lab-text lab-text-muted" x="12" y="14">Preis in €</text>
      <text class="lab-text lab-text-muted" x="456" y="298" text-anchor="end">Menge in Stück</text>
      <polyline class="lab-line lab-line-demand" points="${line((p) => demand(p, s.nachfrage))}"/>
      <polyline class="lab-line lab-line-supply" points="${line((p) => supply(p, s.angebot))}"/>
      <line class="lab-marker" x1="56" y1="${y(s.p)}" x2="456" y2="${y(s.p)}"/>
      <line class="lab-guide" x1="${x(qd)}" y1="${y(s.p)}" x2="${x(qs)}" y2="${y(s.p)}" style="stroke-width:6"/>
      <circle class="lab-dot-demand" cx="${x(qd)}" cy="${y(s.p)}" r="6"/><circle class="lab-dot-supply" cx="${x(qs)}" cy="${y(s.p)}" r="6"/>
      <circle class="lab-eq" cx="${x(eq.q)}" cy="${y(eq.p)}" r="9"/>
      <text class="lab-text lab-text-strong" x="${x(demand(10, s.nachfrage)) - 6}" y="${y(10) - 8}" text-anchor="end">Nachfrage</text>
      <text class="lab-text lab-text-strong" x="${x(supply(34, s.angebot)) + 8}" y="${y(34) + 4}">Angebot</text>`;
    const state =
      qd > qs
        ? `Nachfrageüberhang von ${fmt(gap)} Jacken`
        : qs > qd
          ? `Angebotsüberhang von ${fmt(gap)} Jacken`
          : "Markt geräumt";
    return {
      figure: svg("Angebots- und Nachfragekurve mit dem eingestellten Preis", body, 470, 304),
      readouts: [
        ["Preis", `${euro(s.p)} €`],
        ["Nachgefragt", `${fmt(qd)} Jacken`],
        ["Angeboten", `${fmt(qs)} Jacken`],
        ["Verkauft", `${fmt(Math.min(qd, qs))} Jacken`],
        ["Lage", state],
      ],
      note:
        qd > qs
          ? "Bei diesem Preis wollen mehr Käufer eine Jacke, als angeboten werden. Käufer überbieten sich, der Preis steigt, bis Angebot und Nachfrage übereinstimmen."
          : qs > qd
            ? "Bei diesem Preis bleiben Jacken liegen. Verkäufer senken den Preis, um sie loszuwerden, bis der Markt geräumt ist."
            : "Im Gleichgewicht kommt jeder zum Zug, der zu diesem Preis kaufen oder verkaufen will. Der Preis koordiniert die Pläne aller Marktteilnehmer.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Preiselastizität: how revenue reacts to a price change.             */

const GOODS = [
  { name: "Kinokarten", unit: "Karten", price: 10, quantity: 400, e: -1.5 },
  { name: "Brot vom Bäcker", unit: "Brote", price: 3, quantity: 500, e: -0.3 },
];
export const elasticOutcome = (good: number, change: number) => {
  const g = GOODS[good];
  const price = g.price * (1 + change / 100);
  const quantity = g.quantity * (1 + (g.e * change) / 100);
  return { price, quantity, revenue: price * quantity, before: g.price * g.quantity };
};

export const ELASTIZITAET: LabDef = {
  kind: "elastizitaet",
  title: "Umsatzfläche: Lohnt sich eine Preiserhöhung?",
  intro:
    "Der Umsatz ist Preis mal Menge, also die Fläche des Rechtecks. Wähle ein Gut und verändere den Preis. Die gestrichelte Fläche zeigt den Umsatz vorher.",
  sliders: [{ key: "change", label: "Preisänderung", min: -20, max: 20, step: 5, unit: "%", value: 0 }],
  selects: [
    {
      key: "good",
      label: "Gut",
      options: [
        { value: 0, label: "Kinokarten (Elastizität −1,5)" },
        { value: 1, label: "Brot vom Bäcker (Elastizität −0,3)" },
      ],
      value: 0,
    },
  ],
  goals: [
    {
      id: "unelastisch-erhoehen",
      text: "Zeige, dass eine Preiserhöhung um mindestens 10 % bei unelastischer Nachfrage den Umsatz steigert.",
      test: (s) => s.good === 1 && s.change >= 10,
    },
    {
      id: "elastisch-erhoehen",
      text: "Zeige, dass dieselbe Preiserhöhung bei elastischer Nachfrage den Umsatz senkt.",
      test: (s) => s.good === 0 && s.change >= 10,
    },
    {
      id: "elastisch-senken",
      text: "Steigere den Umsatz der Kinokarten mit einer Preissenkung um mindestens 10 %.",
      test: (s) => s.good === 0 && s.change <= -10,
    },
  ],
  witness: {
    "unelastisch-erhoehen": { good: 1, change: 10 },
    "elastisch-erhoehen": { good: 0, change: 10 },
    "elastisch-senken": { good: 0, change: -10 },
  },
  view(s) {
    const g = GOODS[s.good];
    const out = elasticOutcome(s.good, s.change);
    const x = (q: number) => 60 + (q / 600) * 380;
    const y = (p: number) => 250 - (p / (g.price * 1.3)) * 220;
    const diff = out.revenue - out.before;
    const body = `<line class="lab-axis" x1="60" y1="250" x2="450" y2="250"/><line class="lab-axis" x1="60" y1="250" x2="60" y2="16"/>
      <rect class="lab-area-${diff >= 0 ? "1" : "2"}" x="60" y="${y(out.price)}" width="${x(out.quantity) - 60}" height="${250 - y(out.price)}"/>
      <rect class="lab-area-outline" x="60" y="${y(g.price)}" width="${x(g.quantity) - 60}" height="${250 - y(g.price)}"/>
      <text class="lab-text lab-text-muted" x="52" y="${y(g.price) + 4}" text-anchor="end">${euro(g.price)}</text>
      <text class="lab-text lab-text-strong" x="${x(out.quantity) + 6}" y="${y(out.price) + 14}">${euro(out.price)} €</text>
      <text class="lab-text lab-text-muted" x="${x(g.quantity)}" y="268" text-anchor="middle">${fmt(g.quantity)}</text>
      <text class="lab-text lab-text-muted" x="12" y="12">Preis</text>
      <text class="lab-text lab-text-muted" x="450" y="284" text-anchor="end">Menge in ${g.unit}</text>`;
    return {
      figure: svg("Umsatz vor und nach der Preisänderung als Rechteckfläche", body, 470, 290),
      readouts: [
        ["Preis", `${euro(out.price)} €`],
        ["Menge", `${fmt(Math.round(out.quantity))} ${g.unit}`],
        ["Umsatz vorher", `${euro(out.before)} €`],
        ["Umsatz jetzt", `${euro(out.revenue)} €`],
        ["Änderung", `${diff > 0 ? "+" : ""}${euro(diff)} €`],
      ],
      note:
        s.change === 0
          ? "Verändere den Preis und beobachte, ob die Fläche größer oder kleiner wird."
          : s.good === 0
            ? "Bei Kinokarten ist die Nachfrage elastisch: Die Menge reagiert stärker als der Preis. Eine Preiserhöhung verkleinert die Umsatzfläche, eine Preissenkung vergrößert sie."
            : "Brot braucht man fast täglich, Ersatz gibt es kaum: Die Menge reagiert schwach. Eine Preiserhöhung vergrößert die Umsatzfläche, eine Senkung verkleinert sie.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Magisches Dreieck: 1000 € split between three investments.          */

/** Model points from 1 (low) to 5 (high) per investment: Tagesgeld, Festgeld, Aktienfonds. */
const SCORES = {
  rendite: [1, 2, 4],
  sicherheit: [5, 5, 2],
  liquiditaet: [5, 1, 3],
};
export const triangle = (s: LabState) => {
  const amounts = [s.tagesgeld, s.festgeld, s.aktien];
  const total = amounts.reduce((a, b) => a + b, 0);
  const score = (key: keyof typeof SCORES) =>
    total === 0 ? 0 : amounts.reduce((sum, amount, i) => sum + amount * SCORES[key][i], 0) / total;
  return { total, rendite: score("rendite"), sicherheit: score("sicherheit"), liquiditaet: score("liquiditaet") };
};

const euroSlider = (key: string, label: string, value: number) => ({
  key,
  label,
  min: 0,
  max: 1000,
  step: 100,
  unit: "€",
  value,
});

export const DREIECK: LabDef = {
  kind: "dreieck",
  title: "Magisches Dreieck: Geld verteilen",
  intro:
    "Verteile Geld auf Tagesgeld, Festgeld und einen breit gestreuten Aktienfonds. Das Modell vergibt je Anlageform Punkte von 1 bis 5 für Rendite, Sicherheit und Liquidität und mittelt sie nach deinen Beträgen. Es ist ein Lernmodell, keine Anlageberatung.",
  sliders: [
    euroSlider("tagesgeld", "Tagesgeld", 0),
    euroSlider("festgeld", "Festgeld (3 Jahre fest)", 500),
    euroSlider("aktien", "Aktienfonds", 500),
  ],
  selects: [],
  goals: [
    { id: "sicher", text: "Erreiche mindestens 4,5 Punkte bei der Sicherheit.", test: (s) => triangle(s).sicherheit >= 4.5 },
    { id: "rendite", text: "Erreiche mindestens 3,5 Punkte bei der Rendite.", test: (s) => triangle(s).rendite >= 3.5 },
    {
      id: "notgroschen",
      text: "Halte mindestens 300 € als Notgroschen auf dem Tagesgeld und erreiche trotzdem mindestens 2,5 Punkte Rendite.",
      test: (s) => s.tagesgeld >= 300 && triangle(s).rendite >= 2.5,
    },
  ],
  witness: {
    sicher: { tagesgeld: 500, festgeld: 500, aktien: 0 },
    rendite: { tagesgeld: 0, festgeld: 0, aktien: 1000 },
    notgroschen: { tagesgeld: 300, festgeld: 0, aktien: 500 },
  },
  view(s) {
    const t = triangle(s);
    const cx = 230;
    const cy = 160;
    const r = 120;
    const corner = (i: number, k: number): [number, number] => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3;
      return [cx + Math.cos(a) * r * (k / 5), cy + Math.sin(a) * r * (k / 5)];
    };
    const values = [t.rendite, t.sicherheit, t.liquiditaet];
    const labels = ["Rendite", "Sicherheit", "Liquidität"];
    const rings = [1, 2, 3, 4, 5]
      .map((k) => `<polygon class="lab-gridline" points="${points([0, 1, 2].map((i) => corner(i, k)))}" fill="none"/>`)
      .join("");
    const names = labels
      .map((label, i) => {
        const [lx, ly] = corner(i, 5.9);
        return `<text class="lab-text lab-text-strong" x="${lx}" y="${ly + 4}" text-anchor="middle">${label} ${fmt(Math.round(values[i] * 10) / 10)}</text>`;
      })
      .join("");
    const body = `${rings}<polygon class="lab-area-1" points="${points(values.map((v, i) => corner(i, v)))}"/>${names}`;
    return {
      figure: svg("Dreieck aus Rendite, Sicherheit und Liquidität", body, 460, 300),
      readouts: [
        ["Angelegt", `${euro(t.total)} €`],
        ["Rendite", `${fmt(Math.round(t.rendite * 10) / 10)} Punkte`],
        ["Sicherheit", `${fmt(Math.round(t.sicherheit * 10) / 10)} Punkte`],
        ["Liquidität", `${fmt(Math.round(t.liquiditaet * 10) / 10)} Punkte`],
      ],
      note:
        t.total === 0
          ? "Lege zuerst Geld an."
          : "Keine Verteilung erreicht überall 5 Punkte: Mehr Rendite kostet Sicherheit, Festgeld bringt etwas mehr Zins, bindet das Geld aber. Das ist das magische Dreieck der Geldanlage.",
    };
  },
};
