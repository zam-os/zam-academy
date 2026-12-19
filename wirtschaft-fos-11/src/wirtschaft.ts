/**
 * Reine Modellfunktionen für Wirtschaft 11 an der Fachoberschule (BWL und VWL).
 * Geldbeträge werden in Cent gerechnet und kaufmännisch gerundet; alle anderen
 * Größen (Kennzahlen, Elastizitäten, Preise, Mengen) auf zwei Dezimalstellen.
 * Keine Buchungssätze: der aktuelle BWL-Fachlehrplan (gültig ab 2026/27)
 * verlangt die Analyse von Bilanz und GuV, nicht das Verbuchen.
 */

/** Round decimal inputs with integer fractions; model balances stay in cents. */
function decimalRatio(value: number): [bigint, bigint] {
  if (!Number.isFinite(value)) throw new Error("Beträge müssen endliche Zahlen sein.");
  const [mantissa, exponent = "0"] = String(value).split("e");
  const [integer, fraction = ""] = mantissa.split(".");
  const units = BigInt(integer + fraction);
  const places = fraction.length - Number(exponent);
  return places >= 0 ? [units, 10n ** BigInt(places)] : [units * 10n ** BigInt(-places), 1n];
}
/** Commercial rounding: an exact half rounds away from zero. */
function roundQuotient(numerator: bigint, denominator: bigint): number {
  const sign = numerator < 0n ? -1n : 1n;
  return Number(sign * ((sign * numerator * 2n + denominator) / (denominator * 2n)));
}
function toCents(amount: number): number {
  const [units, scale] = decimalRatio(amount);
  return roundQuotient(units * 100n, scale);
}
function portionCents(cents: number, multiplier: number, divisor: number): number {
  const [units, scale] = decimalRatio(multiplier);
  return roundQuotient(BigInt(cents) * units, BigInt(divisor) * scale);
}
export const money = (amount: number) => toCents(amount) / 100;
/** German number format; the real minus sign U+2212, never the ASCII hyphen. */
export const fmt = (amount: number, places = 2) =>
  amount
    .toLocaleString("de-DE", { minimumFractionDigits: places, maximumFractionDigits: places })
    .replace(/-/g, "−");
/** Commercial rounding to a number of decimal places (for non-money sizes). */
export function roundTo(value: number, places = 2): number {
  if (!Number.isFinite(value)) throw new Error("Ungültige Zahl.");
  const factor = 10 ** places;
  const sign = value < 0 ? -1 : 1;
  return (sign * Math.round(Math.abs(value) * factor + Number.EPSILON)) / factor;
}
const positive = (n: number) => Number.isFinite(n) && n > 0 && n <= 100_000_000;
const nonNegative = (n: number) => Number.isFinite(n) && n >= 0 && n <= 100_000_000;
const percent = (n: number) => Number.isFinite(n) && n >= 0 && n <= 100;

/* ------------------------------------------------------------------ BWL 2 */

/** Einfache Bezugskalkulation: Liste − Rabatt = Ziel − Skonto = Bar + Bezugskosten = Einstand. */
export function einstandspreis(liste: number, rabatt: number, skonto: number, bezugskosten: number) {
  if (!positive(liste) || !percent(rabatt) || !percent(skonto) || !nonNegative(bezugskosten))
    throw new Error("Listenpreis, Rabatt, Skonto und Bezugskosten prüfen.");
  const listC = toCents(liste);
  const zielC = listC - portionCents(listC, rabatt, 100);
  const barC = zielC - portionCents(zielC, skonto, 100);
  const einstandC = barC + toCents(bezugskosten);
  return { zieleinkauf: zielC / 100, bareinkauf: barC / 100, einstand: einstandC / 100 };
}

/** Optimale Bestellmenge nach der Andler-Formel (Wurzel). */
export function andlerBestellmenge(
  jahresbedarf: number,
  bestellkosten: number,
  einstandspreis: number,
  lagerhaltungssatz: number,
) {
  if (
    !positive(jahresbedarf) ||
    !positive(bestellkosten) ||
    !positive(einstandspreis) ||
    !Number.isFinite(lagerhaltungssatz) ||
    lagerhaltungssatz <= 0 ||
    lagerhaltungssatz > 100
  )
    throw new Error("Jahresbedarf, Bestellkosten, Einstandspreis und Lagerhaltungssatz prüfen.");
  const optimal = Math.sqrt(
    (200 * jahresbedarf * bestellkosten) / (einstandspreis * lagerhaltungssatz),
  );
  return roundTo(optimal, 2);
}

/** Tabellarische Bestellmengenrechnung: Bestell-, Lagerhaltungs- und Gesamtkosten. */
export function bestellkostenTabelle(
  jahresbedarf: number,
  bestellkosten: number,
  einstandspreis: number,
  lagerhaltungssatz: number,
  mengen: number[],
) {
  if (!positive(jahresbedarf) || !positive(bestellkosten) || !positive(einstandspreis) ||
      !Number.isFinite(lagerhaltungssatz) || lagerhaltungssatz <= 0 || lagerhaltungssatz > 100)
    throw new Error("Jahresbedarf, Bestellkosten, Einstandspreis und Lagerhaltungssatz prüfen.");
  return mengen.map((menge) => {
    if (!positive(menge)) throw new Error("Bestellmengen müssen positiv sein.");
    const bestell = money((jahresbedarf / menge) * bestellkosten);
    const lager = money((menge / 2) * einstandspreis * (lagerhaltungssatz / 100));
    return { menge, bestellkosten: bestell, lagerkosten: lager, gesamt: money(bestell + lager) };
  });
}

/** Nutzwertanalyse (Scoring-Modell): gewichtete Punktesumme, Gewichte in Prozent. */
export function nutzwert(punkte: number[], gewichte: number[]) {
  if (punkte.length === 0 || punkte.length !== gewichte.length)
    throw new Error("Je Kriterium ein Punkt und ein Gewicht.");
  if (punkte.some((p) => !Number.isFinite(p) || p < 0 || p > 10))
    throw new Error("Punkte liegen zwischen 0 und 10.");
  const summe = gewichte.reduce((s, g) => s + g, 0);
  if (gewichte.some((g) => !nonNegative(g)) || Math.abs(summe - 100) > 0.01)
    throw new Error("Gewichte sind nichtnegativ und ergeben zusammen 100 Prozent.");
  return roundTo(punkte.reduce((s, p, i) => s + (p * gewichte[i]) / 100, 0), 2);
}

/** Lagerkennzahlen: durchschnittlicher Bestand, Umschlagshäufigkeit, Lagerdauer (360 Tage). */
export function lagerkennzahlen(anfangsbestand: number, endbestand: number, jahresverbrauch: number) {
  if (!nonNegative(anfangsbestand) || !nonNegative(endbestand) || !positive(jahresverbrauch))
    throw new Error("Anfangs- und Endbestand sowie Jahresverbrauch prüfen.");
  const durchschnitt = money((anfangsbestand + endbestand) / 2);
  if (durchschnitt <= 0) throw new Error("Der durchschnittliche Lagerbestand muss positiv sein.");
  const umschlag = roundTo(jahresverbrauch / durchschnitt, 2);
  const lagerdauer = roundTo((durchschnitt * 360) / jahresverbrauch, 2);
  return { durchschnitt, umschlag, lagerdauer };
}

/* ------------------------------------------------------------------ BWL 3 */

/** GuV im Umsatzkostenverfahren (Staffelform, § 275 HGB). */
export function guvUkv(p: {
  umsatzerloese: number;
  herstellungskosten: number;
  vertriebskosten: number;
  verwaltungskosten: number;
  sonstigeErtraege: number;
  sonstigeAufwendungen: number;
  finanzergebnis: number;
  steuern: number;
}) {
  for (const key of ["umsatzerloese", "herstellungskosten", "vertriebskosten", "verwaltungskosten",
    "sonstigeErtraege", "sonstigeAufwendungen", "steuern"] as const)
    if (!nonNegative(p[key])) throw new Error("Umsatzerlöse, Kosten und Steuern prüfen.");
  if (!Number.isFinite(p.finanzergebnis)) throw new Error("Finanzergebnis prüfen.");
  const brutto = money(p.umsatzerloese - p.herstellungskosten);
  const betrieb = money(
    brutto - p.vertriebskosten - p.verwaltungskosten + p.sonstigeErtraege - p.sonstigeAufwendungen,
  );
  const vorSteuern = money(betrieb + p.finanzergebnis);
  const jahresueberschuss = money(vorSteuern - p.steuern);
  return { brutto, betrieb, vorSteuern, jahresueberschuss };
}

/** Umsatzsteuer: Warenwert (netto), Steuer und Rechnungsbetrag (brutto). */
export function ustBetraege(netto: number, satz: number) {
  if (!nonNegative(netto) || ![0, 7, 19].includes(satz))
    throw new Error("Nettobetrag und Steuersatz (0, 7 oder 19) prüfen.");
  const nettoC = toCents(netto);
  const ustC = portionCents(nettoC, satz, 100);
  return { netto: nettoC / 100, ust: ustC / 100, brutto: (nettoC + ustC) / 100 };
}

/** Zahllast oder Vorsteuerüberhang aus Umsatzsteuer und abziehbarer Vorsteuer. */
export function zahllast(umsatzsteuer: number, vorsteuer: number) {
  if (!nonNegative(umsatzsteuer) || !nonNegative(vorsteuer))
    throw new Error("Umsatzsteuer und Vorsteuer prüfen.");
  return money(umsatzsteuer - vorsteuer);
}

/** Bilanzgleichung: Aktiva (Mittelverwendung) = Passiva (Mittelherkunft). */
export function bilanzgleichung(aktiva: number, passiva: number) {
  if (!nonNegative(aktiva) || !nonNegative(passiva)) throw new Error("Bilanzseiten prüfen.");
  return money(aktiva - passiva);
}

/** Die vier Bilanzveränderungsarten und ihre Wirkung auf die Bilanzsumme. */
export type Bilanzart = "aktivtausch" | "passivtausch" | "minderung" | "mehrung";
export function bilanzsummeNach(art: Bilanzart, betrag: number, summe: number) {
  if (!positive(betrag) || !positive(summe)) throw new Error("Betrag und Bilanzsumme prüfen.");
  if (art === "aktivtausch" || art === "passivtausch") return money(summe);
  if (art === "minderung") {
    if (betrag > summe) throw new Error("Die Minderung darf die Bilanzsumme nicht übersteigen.");
    return money(summe - betrag);
  }
  return money(summe + betrag);
}

/** Eigenkapitalentwicklung einer AG: Anfang + Jahresüberschuss − Ausschüttung = Ende. */
export function ekEntwicklung(anfang: number, jahresueberschuss: number, ausschuettung: number) {
  if (!nonNegative(anfang) || !Number.isFinite(jahresueberschuss) || !nonNegative(ausschuettung))
    throw new Error("Anfangskapital, Jahresüberschuss und Ausschüttung prüfen.");
  return money(anfang + jahresueberschuss - ausschuettung);
}

/* ------------------------------------------------------------------ BWL 4 */

/** Kalkulatorische Kosten: Abschreibung vom Wiederbeschaffungswert und Zinsen auf das Durchschnittskapital. */
export function kalkulatorischeKosten(wiederbeschaffungswert: number, nutzungsdauer: number, zinssatz: number) {
  if (!positive(wiederbeschaffungswert) || !Number.isInteger(nutzungsdauer) || nutzungsdauer < 1 ||
      nutzungsdauer > 50 || !percent(zinssatz))
    throw new Error("Wiederbeschaffungswert, Nutzungsdauer und Zinssatz prüfen.");
  const kalkAfa = money(wiederbeschaffungswert / nutzungsdauer);
  const kalkZinsen = money((wiederbeschaffungswert / 2) * (zinssatz / 100));
  return { kalkAfa, kalkZinsen };
}

/** Gemeinkostenzuschlagssatz in Prozent. */
export function zuschlagssatz(gemeinkosten: number, bezugsgroesse: number) {
  if (!nonNegative(gemeinkosten) || !positive(bezugsgroesse))
    throw new Error("Gemeinkosten und Bezugsgröße prüfen.");
  return roundTo((gemeinkosten / bezugsgroesse) * 100, 2);
}

/** Maschinenstundensatz: Summe der Maschinenkosten je Maschinenlaufstunde. */
export function maschinenstundensatz(kosten: number[], laufstunden: number) {
  if (kosten.length === 0 || kosten.some((k) => !nonNegative(k)) || !positive(laufstunden))
    throw new Error("Maschinenkosten und Laufstunden prüfen.");
  const summe = kosten.reduce((s, k) => s + k, 0);
  return money(summe / laufstunden);
}

/** Abweichung zwischen Ist- und Sollgemeinkosten (Betrag und Prozent). */
export function kostenabweichung(ist: number, soll: number) {
  if (!nonNegative(ist) || !positive(soll)) throw new Error("Ist- und Sollkosten prüfen.");
  return { abweichung: money(ist - soll), prozent: roundTo(((ist - soll) / soll) * 100, 2) };
}

/** Kurzfristige Erfolgsrechnung: Gesamtleistung und Betriebsergebnis. */
export function kurzfristigeErfolgsrechnung(p: {
  umsatzerloese: number;
  bestandsveraenderung: number;
  gesamtkosten: number;
}) {
  if (!nonNegative(p.umsatzerloese) || !Number.isFinite(p.bestandsveraenderung) || !nonNegative(p.gesamtkosten))
    throw new Error("Umsatzerlöse, Bestandsveränderung und Gesamtkosten prüfen.");
  const gesamtleistung = money(p.umsatzerloese + p.bestandsveraenderung);
  return { gesamtleistung, betriebsergebnis: money(gesamtleistung - p.gesamtkosten) };
}

/** Vollständige Angebotskalkulation (Vorwärtskalkulation) bis zum Listenverkaufspreis. */
export interface KalkulationEingabe {
  mek: number; // Materialeinzelkosten
  mgkSatz: number; // Materialgemeinkostenzuschlag in %
  fek: number; // Fertigungseinzelkosten
  fgkSatz: number; // Fertigungsgemeinkostenzuschlag in %
  sekf: number; // Sondereinzelkosten der Fertigung
  vwGkSatz: number; // Verwaltungsgemeinkostenzuschlag in %
  vtGkSatz: number; // Vertriebsgemeinkostenzuschlag in %
  sekv: number; // Sondereinzelkosten des Vertriebs
  gewinnSatz: number; // Gewinnzuschlag in %
  skontoSatz: number; // Kundenskonto in % (im Hundert)
  rabattSatz: number; // Kundenrabatt in % (im Hundert)
}
function kalkInputsOk(k: KalkulationEingabe, ohneMek = false) {
  if (!ohneMek && !nonNegative(k.mek)) throw new Error("Materialeinzelkosten prüfen.");
  if (!nonNegative(k.fek) || !nonNegative(k.sekf) || !nonNegative(k.sekv))
    throw new Error("Fertigungseinzelkosten und Sondereinzelkosten prüfen.");
  for (const satz of [k.mgkSatz, k.fgkSatz, k.vwGkSatz, k.vtGkSatz, k.gewinnSatz])
    if (!percent(satz)) throw new Error("Zuschlagssätze liegen zwischen 0 und 100 Prozent.");
  for (const satz of [k.skontoSatz, k.rabattSatz])
    if (!Number.isFinite(satz) || satz < 0 || satz >= 100)
      throw new Error("Skonto und Rabatt liegen zwischen 0 und unter 100 Prozent.");
}
export function vorwaertsKalkulation(k: KalkulationEingabe) {
  kalkInputsOk(k);
  const mekC = toCents(k.mek);
  const mgkC = portionCents(mekC, k.mgkSatz, 100);
  const materialC = mekC + mgkC;
  const fekC = toCents(k.fek);
  const fgkC = portionCents(fekC, k.fgkSatz, 100);
  const fertigungC = fekC + fgkC;
  const herstellC = materialC + fertigungC + toCents(k.sekf);
  const vwGkC = portionCents(herstellC, k.vwGkSatz, 100);
  const vtGkC = portionCents(herstellC, k.vtGkSatz, 100);
  const selbstC = herstellC + vwGkC + vtGkC + toCents(k.sekv);
  const gewinnC = portionCents(selbstC, k.gewinnSatz, 100);
  const barC = selbstC + gewinnC;
  // Skonto und Rabatt sind im Hundert: ziel = bar · 100 / (100 − Skonto).
  const [su, ss] = decimalRatio(100 - k.skontoSatz);
  const zielC = roundQuotient(BigInt(barC) * 100n * ss, su);
  const [ru, rs] = decimalRatio(100 - k.rabattSatz);
  const listenC = roundQuotient(BigInt(zielC) * 100n * rs, ru);
  return {
    materialkosten: materialC / 100,
    fertigungskosten: fertigungC / 100,
    herstellkosten: herstellC / 100,
    selbstkosten: selbstC / 100,
    barverkaufspreis: barC / 100,
    zielverkaufspreis: zielC / 100,
    listenverkaufspreis: listenC / 100,
  };
}
/** Rückwärtskalkulation: vom Listenverkaufspreis zurück zu den Materialeinzelkosten. */
export function rueckwaertsKalkulation(listenpreis: number, k: Omit<KalkulationEingabe, "mek">) {
  if (!positive(listenpreis)) throw new Error("Listenverkaufspreis prüfen.");
  kalkInputsOk({ ...k, mek: 0 }, true);
  const listenC = toCents(listenpreis);
  const zielC = portionCents(listenC, 100 - k.rabattSatz, 100);
  const barC = portionCents(zielC, 100 - k.skontoSatz, 100);
  const [gu, gs] = decimalRatio(100 + k.gewinnSatz);
  const selbstC = roundQuotient(BigInt(barC) * 100n * gs, gu);
  const [hu, hs] = decimalRatio(100 + k.vwGkSatz + k.vtGkSatz);
  const herstellC = roundQuotient(BigInt(selbstC - toCents(k.sekv)) * 100n * hs, hu);
  const fertigungC = toCents(k.fek) + portionCents(toCents(k.fek), k.fgkSatz, 100);
  const materialC = herstellC - toCents(k.sekf) - fertigungC;
  const [mu, ms] = decimalRatio(100 + k.mgkSatz);
  const mekC = roundQuotient(BigInt(materialC) * 100n * ms, mu);
  return {
    zielverkaufspreis: zielC / 100,
    barverkaufspreis: barC / 100,
    selbstkosten: selbstC / 100,
    herstellkosten: herstellC / 100,
    materialeinzelkosten: mekC / 100,
  };
}
/** Differenzkalkulation: gegebener Listenpreis und Selbstkosten, gesucht der Gewinn. */
export function differenzKalkulation(listenpreis: number, selbstkosten: number, skontoSatz: number, rabattSatz: number) {
  if (!positive(listenpreis) || !nonNegative(selbstkosten) ||
      !Number.isFinite(skontoSatz) || skontoSatz < 0 || skontoSatz >= 100 ||
      !Number.isFinite(rabattSatz) || rabattSatz < 0 || rabattSatz >= 100)
    throw new Error("Listenpreis, Selbstkosten, Skonto und Rabatt prüfen.");
  const listenC = toCents(listenpreis);
  const zielC = portionCents(listenC, 100 - rabattSatz, 100);
  const barC = portionCents(zielC, 100 - skontoSatz, 100);
  const gewinnC = barC - toCents(selbstkosten);
  return { barverkaufspreis: barC / 100, gewinn: gewinnC / 100 };
}

/* ------------------------------------------------------------------ VWL */

/** Opportunitätskosten: der entgangene beste Vorteil der nicht gewählten Alternativen. */
export function opportunitaetskosten(vorteile: number[], gewaehlt: number) {
  if (vorteile.length < 2 || vorteile.some((v) => !Number.isFinite(v)) ||
      !Number.isInteger(gewaehlt) || gewaehlt < 0 || gewaehlt >= vorteile.length)
    throw new Error("Mindestens zwei Alternativen und eine gültige Wahl.");
  const andere = vorteile.filter((_, i) => i !== gewaehlt);
  return roundTo(Math.max(...andere), 2);
}

/** Elastizität aus zwei Prozentänderungen (Menge / Preis bzw. Menge / Einkommen). */
export function elastizitaet(mengePct: number, bezugPct: number) {
  if (!Number.isFinite(mengePct) || !Number.isFinite(bezugPct) || bezugPct === 0)
    throw new Error("Prozentänderungen prüfen; die Bezugsgröße darf nicht 0 sein.");
  return roundTo(mengePct / bezugPct, 3);
}

/**
 * Marktmodell mit linearer Nachfrage Qd = a − b·P und Angebot Qs = −c + d·P.
 * Gleichgewichtspreis P* = (a + c) / (b + d), Gleichgewichtsmenge Q* = a − b·P*.
 */
export function marktgleichgewicht(a: number, b: number, c: number, d: number) {
  if (![a, b, c, d].every(positive)) throw new Error("Die Parameter a, b, c, d müssen positiv sein.");
  const preis = (a + c) / (b + d);
  const menge = a - b * preis;
  if (menge <= 0) throw new Error("Im Gleichgewicht muss eine positive Menge gehandelt werden.");
  return { preis: roundTo(preis, 2), menge: roundTo(menge, 2) };
}

/** Konsumenten- und Produzentenrente im Gleichgewicht (Dreiecksflächen).
 *  Aus dem ungerundeten Gleichgewicht rechnen; nur das Endergebnis runden. */
export function renten(a: number, b: number, c: number, d: number) {
  if (![a, b, c, d].every(positive)) throw new Error("Die Parameter a, b, c, d müssen positiv sein.");
  const preis = (a + c) / (b + d);
  const menge = a - b * preis;
  const hoechstpreis = a / b; // Nachfrage wird null
  const mindestpreis = c / d; // Angebot wird null
  if (menge <= 0 || hoechstpreis <= preis || preis <= mindestpreis)
    throw new Error("Die Renten setzen eine positive Menge und einen inneren Gleichgewichtspreis voraus.");
  return {
    konsumentenrente: roundTo(0.5 * menge * (hoechstpreis - preis), 2),
    produzentenrente: roundTo(0.5 * menge * (preis - mindestpreis), 2),
  };
}

/** Nachfrage, Angebot und Mangel/Überschuss bei einem vorgegebenen Preis (Preisgrenze). */
export function preisgrenze(a: number, b: number, c: number, d: number, preis: number) {
  if (![a, b, c, d].every(positive) || !nonNegative(preis))
    throw new Error("Parameter und Preis prüfen.");
  const nachfrage = roundTo(Math.max(0, a - b * preis), 2);
  const angebot = roundTo(Math.max(0, -c + d * preis), 2);
  const differenz = roundTo(nachfrage - angebot, 2);
  const art = differenz > 0 ? "mangel" : differenz < 0 ? "ueberschuss" : "gleichgewicht";
  return { nachfrage, angebot, differenz: Math.abs(differenz), art };
}
