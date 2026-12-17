/**
 * Reine Modellfunktionen für Wirtschaft 13 an der Berufsoberschule (BWL und VWL).
 * Kennzahlen und Vorzeichen folgen der Merkhilfe BwR und IBV des ISB (Stand
 * Oktober 2021), dem zugelassenen Hilfsmittel der Abiturprüfung: Anfangsbestände bei
 * Rentabilitäten, Verschuldungsgrad in Prozent, Abweichung = verrechnete bzw.
 * Sollkosten minus Vergleichsgröße (negativ = ungünstig).
 */

/** Kaufmännisches Runden; die Hälfte wird vom Nullpunkt weg gerundet. */
export function roundTo(value: number, places = 2): number {
  if (!Number.isFinite(value)) throw new Error("Mit diesen Werten gibt es kein Ergebnis.");
  const factor = 10 ** places;
  const sign = value < 0 ? -1 : 1;
  const r = (sign * Math.round(Math.abs(value) * factor + 1e-7)) / factor;
  return Object.is(r, -0) ? 0 : r;
}
/** German number format; the real minus sign U+2212, never the ASCII hyphen. */
export const fmt = (amount: number, places = 2) => {
  const clean = roundTo(amount, places);
  return clean
    .toLocaleString("de-DE", { minimumFractionDigits: places, maximumFractionDigits: places })
    .replace(/-/g, "−");
};
/** Whole numbers without decimals, everything else with two. */
export const num = (amount: number) =>
  Math.abs(amount - Math.round(amount)) < 1e-9 ? fmt(amount, 0) : fmt(amount);
const pct = (part: number, whole: number) => (part / whole) * 100;

/* ------------------------------------------------ Jahresabschluss */

/** Bilanz in Werten nach Ergebnisverwendung → Strukturbilanz. */
export function strukturbilanz(b: {
  anlagen: number;
  vorraete: number;
  forderungen: number;
  fluessig: number;
  gezeichnet: number;
  ruecklagen: number;
  bilanzgewinn: number;
  ausschuettung: number;
  pension: number;
  langfristig: number;
}) {
  const umlauf = b.vorraete + b.forderungen + b.fluessig;
  const gesamt = b.anlagen + umlauf;
  const gewinnvortrag = b.bilanzgewinn - b.ausschuettung;
  const eigen = b.gezeichnet + b.ruecklagen + gewinnvortrag;
  const fkLang = b.pension + b.langfristig;
  const fkKurz = gesamt - eigen - fkLang;
  return { umlauf, gesamt, gewinnvortrag, eigen, fkLang, fkKurz };
}
export function bilanzkennzahlen(av: number, uv: number, ek: number, fkLang: number) {
  const gesamt = av + uv;
  const fkKurz = gesamt - ek - fkLang;
  const fk = fkLang + fkKurz;
  return {
    gesamt,
    fk,
    fkKurz,
    anlagequote: pct(av, gesamt),
    umlaufquote: pct(uv, gesamt),
    ekQuote: pct(ek, gesamt),
    fkQuote: pct(fk, gesamt),
    verschuldungsgrad: pct(fk, ek),
    deckung1: pct(ek, av),
    deckung2: pct(ek + fkLang, av),
    workingCapital: uv - fkKurz,
  };
}
export const liquiditaetsgrade = (fluessig: number, ford: number, vorr: number, fkKurz: number) => ({
  l1: pct(fluessig, fkKurz),
  l2: pct(fluessig + ford, fkKurz),
  l3: pct(fluessig + ford + vorr, fkKurz),
});
export function cashflowUndSchuldendauer(x: {
  jue: number;
  afa: number;
  rueck: number;
  fk: number;
  anzahlungen: number;
  fluessig: number;
}) {
  const cashflow = x.jue + x.afa + x.rueck;
  const netto = x.fk - x.anzahlungen - x.fluessig;
  return { cashflow, netto, dynamisch: netto / cashflow };
}
/** Rentabilitäten mit Anfangsbeständen von Eigen- und Gesamtkapital. */
export function rentabilitaeten(ek: number, fk: number, jue: number, zinsen: number, umsatz: number) {
  const gk = ek + fk;
  return {
    gk,
    ekr: pct(jue, ek),
    gkr: pct(jue + zinsen, gk),
    ur: pct(jue, umsatz),
    urKapital: pct(jue + zinsen, umsatz),
    umschlagGk: umsatz / gk,
    umschlagEk: umsatz / ek,
    /** ROI = Umsatzrentabilität (Kapitalertragsbezug) · Kapitalumschlag des Gesamtkapitals. */
    roi: (pct(jue + zinsen, umsatz) * umsatz) / gk,
  };
}
/** Leverage-Effekt: EKR = GKR + (GKR − FK-Zins) · FK / EK. */
export function leverage(gk: number, fkAnteil: number, gkr: number, zins: number) {
  const fk = (gk * fkAnteil) / 100;
  const ek = gk - fk;
  const zinsen = (fk * zins) / 100;
  const ergebnis = (gk * gkr) / 100;
  const gewinn = ergebnis - zinsen;
  return { fk, ek, zinsen, ergebnis, gewinn, ekr: pct(gewinn, ek), spanne: gkr - zins };
}

/* ------------------------------------------------ Finanzierung und Investition */

/** Abzahlungsdarlehen (gleiche Tilgung) gegen Leasing mit fester Jahresrate, ohne Steuern. */
export function leasingVergleich(preis: number, jahre: number, zins: number, rate: number, abschluss: number) {
  const tilgung = preis / jahre;
  const kredit = Array.from({ length: jahre }, (_, i) => {
    const rest = preis - i * tilgung;
    const z = (rest * zins) / 100;
    return { jahr: i + 1, rest, zinsen: z, tilgung, auszahlung: z + tilgung, aufwand: z + tilgung };
  });
  const leasing = Array.from({ length: jahre }, (_, i) => rate + (i === 0 ? abschluss : 0));
  const zinsenGesamt = kredit.reduce((s, r) => s + r.zinsen, 0);
  return {
    tilgung,
    kredit,
    leasing,
    zinsenGesamt,
    aufwandKredit: preis + zinsenGesamt,
    aufwandLeasing: rate * jahre + abschluss,
  };
}
/** Verkauf aller Forderungen; der Auszahlungsbetrag tilgt kurzfristige Verbindlichkeiten. */
export function factoringWirkung(x: {
  forderungen: number;
  sperr: number;
  fkKurz: number;
  bilanzsumme: number;
  ek: number;
  umsatz: number;
  gebuehr: number;
  ersparnis: number;
}) {
  const auszahlung = x.forderungen * (1 - x.sperr / 100);
  const tilgung = Math.min(auszahlung, x.fkKurz);
  const neu = x.bilanzsumme - tilgung;
  const kosten = (x.umsatz * x.gebuehr) / 100;
  return {
    auszahlung,
    sperrbetrag: x.forderungen - auszahlung,
    bilanzsummeNeu: neu,
    quoteAlt: pct(x.ek, x.bilanzsumme),
    quoteNeu: pct(x.ek, neu),
    kosten,
    erfolg: x.ersparnis - kosten,
  };
}
export const abzinsungsfaktor = (zins: number, jahr: number) => 1 / (1 + zins / 100) ** jahr;
export function kapitalwert(anschaffung: number, ueberschuesse: number[], zins: number, rest = 0) {
  const zeilen = ueberschuesse.map((u, i) => {
    const betrag = u + (i === ueberschuesse.length - 1 ? rest : 0);
    const faktor = abzinsungsfaktor(zins, i + 1);
    return { jahr: i + 1, betrag, faktor, barwert: betrag * faktor };
  });
  return { zeilen, wert: zeilen.reduce((s, z) => s + z.barwert, 0) - anschaffung };
}
/** Statische Größen nach Merkhilfe (ohne Restwert). */
export function statisch(anschaffung: number, jahre: number, ueberschuss: number, zins: number) {
  const afa = anschaffung / jahre;
  const zinsen = (anschaffung * zins) / 200;
  const gewinn = ueberschuss - afa - zinsen;
  return {
    afa,
    zinsen,
    gewinn,
    rentabilitaet: pct(gewinn + zinsen, anschaffung / 2),
    amortisation: anschaffung / (gewinn + afa),
  };
}
/** Lohmann-Ruchti: verdiente Abschreibungen kaufen sofort gleiche Maschinen. */
export function lohmannRuchti(start: number, preis: number, dauer: number, jahre: number) {
  let alter: number[] = [start];
  let kasse = 0;
  const verlauf = [];
  for (let jahr = 1; jahr <= jahre; jahr++) {
    const bestand = alter.reduce((s, n) => s + n, 0);
    const restnutzung = alter.reduce((s, n, i) => s + n * (dauer - i), 0);
    const afa = (bestand * preis) / dauer;
    kasse += afa;
    const kauf = Math.floor(kasse / preis + 1e-9);
    kasse -= kauf * preis;
    verlauf.push({ jahr, bestand, restnutzung, afa, kauf, kasse, abgang: alter[dauer - 1] ?? 0 });
    alter = [kauf, ...alter].slice(0, dauer);
  }
  return { faktor: (2 * dauer) / (dauer + 1), verlauf };
}

/* ------------------------------------------------ Marketing */

/** Gewichteter Punktwert; Gewichte in Prozent. */
export const scoring = (gewichte: number[], punkte: number[]) => {
  const summe = gewichte.reduce((a, b) => a + b, 0);
  return gewichte.reduce((s, g, i) => s + g * punkte[i], 0) / summe;
};
/** 9-Felder-Portfolio auf einer Skala von 0 bis 100. */
export function normstrategie(attraktivitaet: number, vorteil: number) {
  const stufe = (v: number) => (v < 100 / 3 ? 0 : v < 200 / 3 ? 1 : 2);
  const summe = stufe(attraktivitaet) + stufe(vorteil);
  return {
    zeile: stufe(attraktivitaet),
    spalte: stufe(vorteil),
    strategie:
      summe >= 3
        ? "Investitions- und Wachstumsstrategie"
        : summe === 2
          ? "Selektive Strategie"
          : "Abschöpfungs- oder Desinvestitionsstrategie",
  };
}

/* ------------------------------------------------ Produktion */

/** Verbrauchsfunktion v(d) = a·d² − b·d + c (Einheiten je Stück). */
export function verbrauch(a: number, b: number, c: number, d: number) {
  return { v: a * d * d - b * d + c, optimum: b / (2 * a), vMin: c - (b * b) / (4 * a) };
}
/** Überstunden oder höhere Intensität jenseits der Normalkapazität. */
export function zeitlicheAnpassung(x: {
  fix: number;
  kv: number;
  normal: number;
  zuschlag: number;
  menge: number;
}) {
  const normalteil = Math.min(x.menge, x.normal);
  const mehr = Math.max(0, x.menge - x.normal);
  const kosten = x.fix + x.kv * normalteil + (x.kv + x.zuschlag) * mehr;
  return {
    mehr,
    kosten,
    stueck: kosten / x.menge,
    kvMehr: x.kv + x.zuschlag,
    /** Achsenabschnitt des zweiten Funktionsterms. */
    abschnitt2: x.fix - x.zuschlag * x.normal,
  };
}
/** Baugleiche Maschinen mit eigenen Fixkosten je Maschine. */
export function quantitativeAnpassung(maschinen: number, kap: number, fixJe: number, menge: number, abbaubar: number) {
  const benoetigt = Math.max(1, Math.ceil(menge / kap - 1e-9));
  const fixAlle = maschinen * fixJe;
  const nutz = (fixAlle * Math.min(menge, maschinen * kap)) / (maschinen * kap);
  const still = Math.max(0, maschinen - benoetigt);
  const abbau = (still * fixJe * abbaubar) / 100;
  return {
    benoetigt,
    still,
    fixAlle,
    nutzkosten: nutz,
    leerkosten: fixAlle - nutz,
    abgebaut: abbau,
    /** Fixkosten der stillgelegten Maschinen, die trotz Stilllegung bleiben. */
    remanenz: still * fixJe - abbau,
    auslastung: pct(menge, maschinen * kap),
  };
}
export function verfahrensvergleich(fixA: number, kvA: number, fixB: number, kvB: number, menge: number) {
  const a = fixA + kvA * menge;
  const b = fixB + kvB * menge;
  return { a, b, kritisch: (fixB - fixA) / (kvA - kvB), differenz: a - b };
}

/* ------------------------------------------------ Controlling */

export function zielkosten(preis: number, rendite: number, prognose: number) {
  const gewinn = (preis * rendite) / 100;
  const erlaubt = preis - gewinn;
  return { gewinn, erlaubt, luecke: prognose - erlaubt, lueckeProzent: pct(prognose - erlaubt, prognose) };
}
/** Zielkostenindex = Nutzenanteil / Kostenanteil je Komponente. */
export const zielkostenindex = (nutzen: number, kosten: number) => nutzen / kosten;
/** Nutzenanteil der Komponente: Zeile der Funktionsgewichte mal Spalte der Matrix (in Prozent). */
export const nutzenanteil = (gewichte: number[], beitraege: number[]) =>
  gewichte.reduce((s, g, i) => s + (g * beitraege[i]) / 100, 0);
export function plankosten(fix: number, kv: number, plan: number, ist: number, istkosten: number) {
  const planK = fix + kv * plan;
  const soll = fix + kv * ist;
  const satz = planK / plan;
  const verrechnet = satz * ist;
  return {
    planK,
    soll,
    satz,
    verrechnet,
    beschaeftigung: verrechnet - soll,
    verbrauch: soll - istkosten,
    gesamt: verrechnet - istkosten,
  };
}

/* ------------------------------------------------ VWL */

/** Einfacher Staatsausgabenmultiplikator bei gegebener Konsumquote c (in Prozent). */
export function multiplikator(impuls: number, konsumquote: number) {
  const c = konsumquote / 100;
  const runden = Array.from({ length: 6 }, (_, i) => impuls * c ** i);
  return { m: 1 / (1 - c), gesamt: impuls / (1 - c), runden };
}
/** Schuldenquote in Prozent des BIP nach n Jahren; Primärsaldo in Prozent des BIP. */
export function schuldenpfad(quote: number, zins: number, wachstum: number, primaer: number, jahre: number) {
  const pfad = [quote];
  for (let i = 0; i < jahre; i++) pfad.push((pfad[i] * (1 + zins / 100)) / (1 + wachstum / 100) - primaer);
  return pfad;
}
export const arbeitslosenquote = (arbeitslose: number, erwerbstaetige: number) =>
  pct(arbeitslose, arbeitslose + erwerbstaetige);
/** Arbeitsmarktmodell: Nachfrage L = a − b·w, Angebot L = −c + d·w. */
export function arbeitsmarkt(a: number, b: number, c: number, d: number, lohn: number) {
  const nachfrage = Math.max(0, a - b * lohn);
  const angebot = Math.max(0, -c + d * lohn);
  return { nachfrage, angebot, lohnGg: (a + c) / (b + d), ueberschuss: angebot - nachfrage };
}
/** Veränderung der Lohnstückkosten in Prozent aus Lohn- und Produktivitätswachstum. */
export const lohnstueckkosten = (lohn: number, produktivitaet: number) =>
  ((1 + lohn / 100) / (1 + produktivitaet / 100) - 1) * 100;
/** Marktbeherrschung nach § 18 Abs. 4 und 6 GWB: gesetzliche Vermutung, widerlegbar. */
export function marktmacht(anteile: number[]) {
  const s = [...anteile].sort((x, y) => y - x);
  const top = (n: number) => s.slice(0, n).reduce((x, y) => x + y, 0);
  return {
    einzeln: s[0] >= 40,
    drei: top(3) >= 50,
    fuenf: top(5) >= 200 / 3 - 1e-9,
    cr1: s[0],
    cr3: top(3),
    cr5: top(5),
  };
}
/** Zwei Betriebe müssen zusammen `ziel` Tonnen vermeiden; Grenzvermeidungskosten = k·Menge. */
export function emissionshandel(k1: number, k2: number, ziel: number) {
  const v1 = (ziel * k2) / (k1 + k2);
  const v2 = ziel - v1;
  const preis = k1 * v1;
  const kosten = (k: number, v: number) => (k * v * v) / 2;
  const auflage = kosten(k1, ziel / 2) + kosten(k2, ziel / 2);
  const handel = kosten(k1, v1) + kosten(k2, v2);
  return { v1, v2, preis, auflage, handel, ersparnis: auflage - handel };
}
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** Human Development Index nach der Methode des UNDP (Dimensionsindizes, geometrisches Mittel). */
export function hdi(leben: number, schule: number, erwartet: number, bne: number) {
  const gesundheit = clamp01((leben - 20) / 65);
  const bildung = (clamp01(schule / 15) + clamp01(erwartet / 18)) / 2;
  const einkommen = clamp01(Math.log(bne / 100) / Math.log(750));
  return { gesundheit, bildung, einkommen, wert: Math.cbrt(gesundheit * bildung * einkommen) };
}
/** Terms of Trade und wie viele Importgüter ein Exportgut kauft. */
export const termsOfTrade = (exportIndex: number, importIndex: number) => pct(exportIndex, importIndex);
