import { euro, fmt } from "../format";
import { type LabDef, type LabState, mapRange, points, svg } from "./engine";

const ratio = (value: number) => fmt(Math.round(value * 100) / 100);

/* ------------------------------------------------------------------ */
/* Komparative Kostenvorteile: Nordland needs 2 h per Brot and 4 h per Stoff. */

export const NORD = { brot: 2, stoff: 4 };
/** Opportunity costs of one unit of Stoff, counted in Brot, and who should make what. */
export function ricardo(s: LabState) {
  const nord = NORD.stoff / NORD.brot;
  const sued = s.stoff / s.brot;
  const absolute =
    (s.brot < NORD.brot && s.stoff > NORD.stoff) || (s.brot > NORD.brot && s.stoff < NORD.stoff)
      ? "je eines"
      : (s.brot < NORD.brot && s.stoff < NORD.stoff) || (s.brot > NORD.brot && s.stoff > NORD.stoff)
        ? "eines bei beiden"
        : "Gleichstand bei einem Gut";
  return { nord, sued, absolute, gain: Math.abs(nord - sued), stoffBySued: sued < nord };
}

export const RICARDO: LabDef = {
  kind: "ricardo",
  title: "Zwei Länder, zwei Güter: Lohnt sich Handel?",
  intro:
    "Nordland braucht für ein Brot 2 Arbeitsstunden und für einen Ballen Stoff 4 Stunden. Stelle ein, wie viele Stunden Südland für beide Güter braucht. Opportunitätskosten zeigen, auf wie viel Brot ein Land für einen Ballen Stoff verzichtet.",
  sliders: [
    { key: "brot", label: "Südland: Stunden je Brot", min: 1, max: 8, step: 1, unit: "h", value: 2 },
    { key: "stoff", label: "Südland: Stunden je Ballen Stoff", min: 1, max: 12, step: 1, unit: "h", value: 6 },
  ],
  selects: [],
  goals: [
    {
      id: "absolut",
      text: "Gib jedem Land einen absoluten Kostenvorteil bei einem der beiden Güter.",
      test: (s) => ricardo(s).absolute === "je eines",
    },
    {
      id: "komparativ",
      text: "Mache Südland bei beiden Gütern langsamer und zeige, dass sich Spezialisierung trotzdem lohnt.",
      test: (s) => s.brot > NORD.brot && s.stoff > NORD.stoff && ricardo(s).gain > 0,
    },
    {
      id: "kein-gewinn",
      text: "Finde eine Einstellung, bei der Spezialisierung keinen Vorteil bringt.",
      test: (s) => ricardo(s).gain === 0,
    },
  ],
  witness: { absolut: { brot: 3, stoff: 3 }, komparativ: { brot: 4, stoff: 12 }, "kein-gewinn": { brot: 3, stoff: 6 } },
  view(s) {
    const r = ricardo(s);
    const x = (h: number) => mapRange(h, [0, 12], [150, 450]);
    const row = (yy: number, land: string, brot: number, stoff: number) =>
      `<text class="lab-text lab-text-strong" x="16" y="${yy + 16}">${land}</text>
       <rect class="lab-bar-2" x="150" y="${yy}" width="${x(brot) - 150}" height="20" rx="3"/><text class="lab-text" x="${x(brot) + 6}" y="${yy + 15}">${brot} h je Brot</text>
       <rect class="lab-bar-1" x="150" y="${yy + 26}" width="${x(stoff) - 150}" height="20" rx="3"/><text class="lab-text" x="${x(stoff) + 6}" y="${yy + 41}">${stoff} h je Stoff</text>`;
    const special =
      r.gain === 0
        ? "Gleiche Opportunitätskosten: Tausch bringt keinen Mehrertrag."
        : r.stoffBySued
          ? "Südland macht Stoff, Nordland macht Brot."
          : "Nordland macht Stoff, Südland macht Brot.";
    const body = `${row(20, "Nordland", NORD.brot, NORD.stoff)}${row(100, "Südland", s.brot, s.stoff)}
      <line class="lab-gridline" x1="16" y1="176" x2="456" y2="176"/>
      <text class="lab-text" x="16" y="202">1 Ballen Stoff kostet Nordland ${ratio(r.nord)} Brot,</text>
      <text class="lab-text" x="16" y="222">Südland ${ratio(r.sued)} Brot.</text>
      <text class="lab-text lab-text-strong" x="16" y="252">${special}</text>
      ${r.gain > 0 ? `<text class="lab-text lab-text-strong" x="16" y="276" style="fill:var(--ok)">Je verlagertem Ballen Stoff gibt es weltweit ${ratio(r.gain)} Brot mehr.</text>` : ""}`;
    return {
      figure: svg("Arbeitsstunden je Gut in beiden Ländern und die sinnvolle Spezialisierung", body, 470, 292),
      readouts: [
        ["Absolute Vorteile", r.absolute],
        ["Opportunitätskosten Nordland", `1 Stoff = ${ratio(r.nord)} Brot`],
        ["Opportunitätskosten Südland", `1 Stoff = ${ratio(r.sued)} Brot`],
        ["Mehrertrag je verlagertem Stoff", `${ratio(r.gain)} Brot`],
      ],
      note:
        r.gain === 0
          ? "Beide Länder verzichten für einen Ballen Stoff auf gleich viel Brot. Spezialisierung verschiebt nur Arbeit, ohne dass insgesamt mehr entsteht."
          : r.absolute === "eines bei beiden"
            ? "Ein Land ist bei beiden Gütern schneller. Trotzdem lohnt sich Handel: Entscheidend sind die Opportunitätskosten. Jedes Land stellt das Gut her, bei dem es relativ am wenigsten verzichten muss. Das ist der komparative Kostenvorteil nach David Ricardo."
            : r.absolute === "je eines"
              ? "Jedes Land ist bei einem Gut schneller: ein absoluter Kostenvorteil nach Adam Smith. Spezialisieren sich beide darauf, entsteht insgesamt mehr."
              : "Bei einem Gut sind beide gleich schnell. Entscheidend sind die Opportunitätskosten: Sie unterscheiden sich, also lohnt sich Spezialisierung.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Zoll: home demand Qd = 100 − 2p, home supply Qs = 2p − 20, world price 15 €. */

export const WORLD_PRICE = 15;
export function tariff(t: number) {
  const price = Math.min(WORLD_PRICE + t, 30);
  const demand = 100 - 2 * price;
  const supply = Math.max(0, 2 * price - 20);
  const imports = Math.max(0, demand - supply);
  return { price, demand, supply, imports, revenue: t * imports };
}

export const ZOLL: LabDef = {
  kind: "zoll",
  title: "Ein Zoll auf Fahrradreifen",
  intro:
    "Auf dem Weltmarkt kostet ein Reifen 15 €. Inländische Hersteller können erst ab 10 € anbieten und sind teurer als die ausländische Konkurrenz. Lege einen Zoll je Reifen fest und beobachte Importe, inländische Produktion und Zolleinnahmen.",
  sliders: [{ key: "t", label: "Zoll je Reifen", min: 0, max: 16, step: 1, unit: "€", value: 0 }],
  selects: [],
  goals: [
    { id: "halbiert", text: "Halbiere die Importe mindestens.", test: (s) => tariff(s.t).imports <= 30 },
    { id: "einnahmen", text: "Finde einen Zoll, der dem Staat die höchsten Zolleinnahmen bringt.", test: (s) => tariff(s.t).revenue >= 224 },
    { id: "prohibitiv", text: "Wähle einen Zoll, der jeden Import verhindert.", test: (s) => tariff(s.t).imports === 0 },
  ],
  witness: { halbiert: { t: 8 }, einnahmen: { t: 7 }, prohibitiv: { t: 15 } },
  view(s) {
    const r = tariff(s.t);
    const x = (q: number) => mapRange(q, [0, 80], [56, 456]);
    const y = (p: number) => mapRange(p, [0, 50], [262, 18]);
    const dLine = points([[x(0), y(50)], [x(80), y(10)]]);
    const sLine = points([[x(0), y(10)], [x(70), y(45)]]);
    const ticks = [0, 15, 30, 45]
      .map((p) => `<line class="lab-gridline" x1="56" y1="${y(p)}" x2="456" y2="${y(p)}"/><text class="lab-text lab-text-muted" x="48" y="${y(p) + 4}" text-anchor="end">${p}</text>`)
      .join("") + [0, 20, 40, 60, 80].map((q) => `<text class="lab-text lab-text-muted" x="${x(q)}" y="280" text-anchor="middle">${q}</text>`).join("");
    const body = `${ticks}<line class="lab-axis" x1="56" y1="262" x2="460" y2="262"/><line class="lab-axis" x1="56" y1="262" x2="56" y2="14"/>
      <text class="lab-text lab-text-muted" x="12" y="12">Preis in €</text><text class="lab-text lab-text-muted" x="456" y="298" text-anchor="end">Menge in Tausend Reifen</text>
      <polyline class="lab-line lab-line-demand" points="${dLine}"/><polyline class="lab-line lab-line-supply" points="${sLine}"/>
      <line class="lab-guide" x1="56" y1="${y(WORLD_PRICE)}" x2="456" y2="${y(WORLD_PRICE)}"/>
      <text class="lab-text lab-text-muted" x="452" y="${y(WORLD_PRICE) + 16}" text-anchor="end">Weltmarktpreis 15 €</text>
      ${s.t > 0 ? `<line class="lab-marker" x1="56" y1="${y(r.price)}" x2="456" y2="${y(r.price)}"/>` : ""}
      ${r.imports > 0 ? `<line class="lab-gap" x1="${x(r.supply)}" y1="${y(r.price)}" x2="${x(r.demand)}" y2="${y(r.price)}"/><text class="lab-text lab-text-leak lab-text-strong" x="${(x(r.supply) + x(r.demand)) / 2}" y="${y(r.price) - 10}" text-anchor="middle">Importe ${fmt(r.imports)}</text>` : ""}
      <circle class="lab-dot-supply" cx="${x(r.supply)}" cy="${y(r.price)}" r="6"/><circle class="lab-dot-demand" cx="${x(r.demand)}" cy="${y(r.price)}" r="6"/>
      <text class="lab-text lab-text-demand lab-text-strong" x="${x(74)}" y="${y(13) - 8}" text-anchor="end">Nachfrage</text>
      <text class="lab-text lab-text-supply lab-text-strong" x="${x(62)}" y="${y(41) - 8}" text-anchor="end">Inländisches Angebot</text>`;
    return {
      figure: svg("Inländisches Angebot und Nachfrage mit Weltmarktpreis und Zoll", body, 470, 304),
      readouts: [
        ["Preis im Inland", `${euro(r.price)} €`],
        ["Inländische Produktion", `${fmt(r.supply)} Tsd. Reifen`],
        ["Nachfrage", `${fmt(r.demand)} Tsd. Reifen`],
        ["Importe", `${fmt(r.imports)} Tsd. Reifen`],
        ["Zolleinnahmen", `${fmt(r.revenue)} Tsd. €`],
      ],
      note:
        s.t === 0
          ? "Bei Freihandel zahlen die Käufer den Weltmarktpreis. Inländische Hersteller verkaufen nur 10 000 Reifen, der Rest wird importiert."
          : r.imports === 0
            ? "Der Zoll ist so hoch, dass sich kein Import mehr lohnt: ein prohibitiver Zoll. Der Staat nimmt nichts mehr ein, und die Käufer zahlen den höheren Inlandspreis."
            : "Der Zoll verteuert die Reifen für alle Käufer. Inländische Hersteller verkaufen mehr und sichern Arbeitsplätze, die Käufer kaufen weniger, und der Staat nimmt Zoll ein. Andere Länder können mit Gegenzöllen antworten.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Wechselkurs in Mengennotierung: 1 € = k US-Dollar.                   */

export const exchange = (k: number) => ({
  jeans: 60 / k,
  hotel: 220 / k,
  machine: 50000 * k,
});

export const WECHSELKURS: LabDef = {
  kind: "wechselkurs",
  title: "Wechselkurs: Wer gewinnt, wer verliert?",
  intro:
    "Der Kurs gibt an, wie viele US-Dollar man für einen Euro bekommt. Eine Jeans kostet in den USA 60 $, eine Hotelnacht in New York 220 $. Ein bayerischer Maschinenbauer verlangt für eine Maschine 50 000 €. Verschiebe den Kurs.",
  sliders: [
    {
      key: "k",
      label: "1 € kostet",
      min: 0.8,
      max: 1.4,
      step: 0.05,
      unit: "US-$",
      value: 1.1,
      show: (v) => euro(v),
    },
  ],
  selects: [],
  goals: [
    { id: "aufwertung", text: "Werte den Euro so weit auf, dass die Jeans höchstens 50 € kostet.", test: (s) => exchange(s.k).jeans <= 50 + 1e-9 },
    {
      id: "abwertung",
      text: "Werte den Euro so weit ab, dass die Maschine in den USA höchstens 45 000 $ kostet.",
      test: (s) => exchange(s.k).machine <= 45000 + 1e-6,
    },
    { id: "paritaet", text: "Stelle die Parität ein: Ein Euro ist genau einen Dollar wert.", test: (s) => Math.abs(s.k - 1) < 1e-9 },
  ],
  witness: { aufwertung: { k: 1.2 }, abwertung: { k: 0.9 }, paritaet: { k: 1 } },
  view(s) {
    const r = exchange(s.k);
    const x = (k: number) => mapRange(k, [0.8, 1.4], [60, 430]);
    const scale = Array.from({ length: 13 }, (_, i) => 0.8 + i * 0.05)
      .map((k, i) => `<line class="lab-gridline" x1="${x(k)}" y1="40" x2="${x(k)}" y2="${i % 2 ? 50 : 56}"/>${i % 2 ? "" : `<text class="lab-text lab-text-muted" x="${x(k)}" y="72" text-anchor="middle">${euro(k)}</text>`}`)
      .join("");
    const card = (yy: number, title: string, value: string, good: boolean, who: string) =>
      `<rect class="${good ? "lab-zone-yes" : "lab-zone-no"}" x="20" y="${yy}" width="430" height="50" rx="8"/><text class="lab-text lab-text-strong" x="34" y="${yy + 21}">${title}</text><text class="lab-text" x="34" y="${yy + 40}">${who}</text><text class="lab-text lab-text-strong" x="436" y="${yy + 31}" text-anchor="end" style="font-size:16px">${value}</text>`;
    const strong = s.k > 1.1 + 1e-9;
    const weak = s.k < 1.1 - 1e-9;
    const body = `<text class="lab-text lab-text-muted" x="60" y="26">Euro schwach</text><text class="lab-text lab-text-muted" x="430" y="26" text-anchor="end">Euro stark</text>
      <line class="lab-axis" x1="60" y1="48" x2="430" y2="48"/>${scale}<circle class="lab-eq" cx="${x(s.k)}" cy="48" r="9"/>
      ${card(90, "Jeans aus den USA", `${euro(r.jeans)} €`, !weak, "Für Käufer in Deutschland")}
      ${card(152, "Hotelnacht in New York", `${euro(r.hotel)} €`, !weak, "Für eine Urlauberin aus Bayern")}
      ${card(214, "Maschine aus Bayern", `${fmt(Math.round(r.machine))} $`, !strong, "Für einen Kunden in den USA")}`;
    return {
      figure: svg("Wechselkursskala und Preise in der jeweils anderen Währung", body, 470, 276),
      readouts: [
        ["1 US-$ kostet", `${euro(1 / s.k)} €`],
        ["Jeans", `${euro(r.jeans)} €`],
        ["Hotelnacht", `${euro(r.hotel)} €`],
        ["Maschine", `${fmt(Math.round(r.machine))} US-$`],
      ],
      note: strong
        ? "Der Euro ist aufgewertet: Importe und Urlaub in den USA werden billiger, die Maschine wird für amerikanische Kunden teurer. Exportunternehmen verlieren an Wettbewerbsfähigkeit."
        : weak
          ? "Der Euro ist abgewertet: Die Maschine wird in Dollar billiger und verkauft sich leichter. Dafür werden Importe, Rohstoffe in Dollar und Reisen in die USA teurer."
          : "Ausgangskurs: Verschiebe den Regler und vergleiche, wer von einem starken und wer von einem schwachen Euro profitiert.",
    };
  },
};
