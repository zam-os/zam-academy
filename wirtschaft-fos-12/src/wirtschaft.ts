/**
 * Reine Modellfunktionen für Wirtschaft 12 an der Fachoberschule (BWL und VWL).
 * Geldbeträge werden in Cent gerechnet und kaufmännisch gerundet; Kennzahlen
 * auf zwei, Gini-Koeffizienten und Wechselkurse auf drei Dezimalstellen.
 * Keine Buchungssätze: der aktuelle BWL-Fachlehrplan (gültig ab 2027/28)
 * prüft Bewertung, Planung, Investition, Finanzierung und Personal.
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
export const fmt = (amount: number, places = 2) => {
  const clean = Object.is(amount, -0) || Math.abs(amount) < 10 ** -(places + 3) ? 0 : amount;
  return clean
    .toLocaleString("de-DE", { minimumFractionDigits: places, maximumFractionDigits: places })
    .replace(/-/g, "−");
};
/** Commercial rounding to a number of decimal places (for non-money sizes). */
export function roundTo(value: number, places = 2): number {
  if (!Number.isFinite(value)) throw new Error("Ungültige Zahl.");
  const factor = 10 ** places;
  const sign = value < 0 ? -1 : 1;
  const r = (sign * Math.round(Math.abs(value) * factor + Number.EPSILON)) / factor;
  return Object.is(r, -0) ? 0 : r;
}
const positive = (n: number) => Number.isFinite(n) && n > 0 && n <= 1_000_000_000;
const nonNegative = (n: number) => Number.isFinite(n) && n >= 0 && n <= 1_000_000_000;
const percent = (n: number) => Number.isFinite(n) && n >= 0 && n <= 100;

/* ------------------------------------------------------------------ BWL 1 */

/** Anschaffungskosten nach § 255 Abs. 1 HGB (ohne nachträgliche AK). */
export function anschaffungskosten(
  kaufpreisNetto: number,
  rabattProzent: number,
  skontoProzent: number,
  nebenkostenNetto: number,
) {
  if (
    !positive(kaufpreisNetto) ||
    !percent(rabattProzent) ||
    !percent(skontoProzent) ||
    !nonNegative(nebenkostenNetto)
  )
    throw new Error("Kaufpreis, Rabatt, Skonto und Nebenkosten prüfen.");
  const kaufC = toCents(kaufpreisNetto);
  const rabattC = portionCents(kaufC, rabattProzent, 100);
  const zielC = kaufC - rabattC;
  const skontoC = portionCents(zielC, skontoProzent, 100);
  const barC = zielC - skontoC;
  const akC = barC + toCents(nebenkostenNetto);
  return {
    rabatt: rabattC / 100,
    zielpreis: zielC / 100,
    skonto: skontoC / 100,
    barpreis: barC / 100,
    nebenkosten: money(nebenkostenNetto),
    ak: akC / 100,
  };
}

/** Lineare Abschreibung (zeitanteilig nach Monaten) und Buchwert nach HGB. */
export function lineareAbschreibung(ak: number, nutzungsdauer: number, monate = 12) {
  if (!positive(ak) || !positive(nutzungsdauer) || !Number.isFinite(monate) || monate < 1 || monate > 12)
    throw new Error("Anschaffungskosten, Nutzungsdauer und Monate (1 bis 12) prüfen.");
  const jahresAfa = money(ak / nutzungsdauer);
  const zeitanteiligeAfa = money((ak / nutzungsdauer) * (monate / 12));
  const buchwertEnde = money(ak - zeitanteiligeAfa);
  return { jahresAfa, zeitanteiligeAfa, buchwertEnde };
}

/**
 * Bewertung nach HGB:
 * - abnutzbares AV: planmäßige AfA + außerplanmäßige AfA bei dauerhafter Wertminderung (keine Wertaufholung laut LP)
 * - finanz-av: gemildertes Niederstwertprinzip inkl. Wertaufholung bis maximal AK
 * - umlaufvermoegen (RHB): strenges Niederstwertprinzip
 */
export function bewertungHgb(
  art: "abnutzbar-av" | "finanz-av" | "umlauf",
  ak: number,
  buchwertVorStichtag: number,
  stichtagswert: number,
  dauerhaft: boolean,
) {
  if (!positive(ak) || !positive(buchwertVorStichtag) || !nonNegative(stichtagswert))
    throw new Error("Anschaffungskosten, Buchwert und Stichtagswert prüfen.");
  let bilanzansatz = buchwertVorStichtag;
  let regel = "";
  if (art === "abnutzbar-av") {
    if (stichtagswert < buchwertVorStichtag && dauerhaft) {
      bilanzansatz = stichtagswert;
      regel = "Gemildertes Niederstwertprinzip: außerplanmäßige Abschreibung wegen dauerhafter Wertminderung (§ 253 Abs. 3 Satz 5 HGB).";
    } else if (stichtagswert < buchwertVorStichtag) {
      bilanzansatz = buchwertVorStichtag;
      regel = "Gemildertes Niederstwertprinzip: bei nur vorübergehender Wertminderung im Sachanlagevermögen gilt ein Abschreibungsverbot.";
    } else {
      bilanzansatz = buchwertVorStichtag;
      regel = "Anschaffungskostenprinzip: fortgeführte Anschaffungskosten bleiben Obergrenze (keine Zuschreibung über den Buchwert).";
    }
  } else if (art === "finanz-av") {
    if (stichtagswert < buchwertVorStichtag && dauerhaft) {
      bilanzansatz = stichtagswert;
      regel = "Gemildertes Niederstwertprinzip: Abschreibungspflicht bei dauerhafter Wertminderung (§ 253 Abs. 3 Satz 5 HGB).";
    } else if (stichtagswert < buchwertVorStichtag) {
      bilanzansatz = buchwertVorStichtag;
      regel = "Gemildertes Niederstwertprinzip: bei vorübergehender Wertminderung von Finanzanlagen besteht ein Abschreibungswahlrecht (hier Beibehaltung).";
    } else if (stichtagswert > buchwertVorStichtag) {
      bilanzansatz = Math.min(ak, stichtagswert);
      regel =
        stichtagswert >= ak
          ? "Wertaufholungsgebot (§ 253 Abs. 5 HGB) mit Anschaffungskosten als Obergrenze."
          : "Wertaufholungsgebot (§ 253 Abs. 5 HGB): Zuschreibung auf den gestiegenen Stichtagswert.";
    } else {
      bilanzansatz = buchwertVorStichtag;
      regel = "Buchwert entspricht dem Stichtagswert; keine Änderung.";
    }
  } else {
    if (stichtagswert < buchwertVorStichtag) {
      bilanzansatz = stichtagswert;
      regel = "Strenges Niederstwertprinzip (§ 253 Abs. 4 HGB): im Umlaufvermögen zwingend auf den niedrigeren Marktpreis abwerten.";
    } else {
      bilanzansatz = Math.min(ak, buchwertVorStichtag);
      regel = "Anschaffungskostenprinzip: im Umlaufvermögen gelten die Anschaffungskosten als Obergrenze.";
    }
  }
  const erfolgswirkung = money(bilanzansatz - buchwertVorStichtag);
  return { bilanzansatz: money(bilanzansatz), erfolgswirkung, regel };
}

/** Gewogenes Durchschnittswertverfahren für RHB und Fremdbauteile + strenges Niederstwertprinzip. */
export function durchschnittswertVerfahren(
  posten: Array<{ menge: number; preis: number }>,
  endbestandMenge: number,
  marktpreisStichtag: number,
) {
  if (!posten.length || !nonNegative(endbestandMenge) || !nonNegative(marktpreisStichtag))
    throw new Error("Zugänge, Endbestand und Marktpreis prüfen.");
  let gesamtMenge = 0;
  let gesamtWert = 0;
  for (const p of posten) {
    if (!positive(p.menge) || !nonNegative(p.preis)) throw new Error("Posten prüfen.");
    gesamtMenge += p.menge;
    gesamtWert += p.menge * p.preis;
  }
  if (endbestandMenge > gesamtMenge)
    throw new Error("Der Endbestand kann die Gesamtmenge nicht überschreiten.");
  const durchschnittspreis = roundTo(gesamtWert / gesamtMenge, 2);
  const ansatzPreis = Math.min(durchschnittspreis, marktpreisStichtag);
  const wertDurchschnitt = money(endbestandMenge * durchschnittspreis);
  const bilanzwert = money(endbestandMenge * ansatzPreis);
  const abwertung = money(wertDurchschnitt - bilanzwert);
  return { gesamtMenge, gesamtWert: money(gesamtWert), durchschnittspreis, ansatzPreis, wertDurchschnitt, bilanzwert, abwertung };
}

/** Ergebnisverwendungsrechnung einer AG nach §§ 58, 150 AktG (ohne zeitanteilige Dividende). */
export function ergebnisverwendungAG(params: {
  jahresueberschuss: number;
  verlustvortrag: number;
  gewinnvortragAlt: number;
  grundkapital: number;
  kapitalruecklage: number;
  gesetzlicheRuecklageAlt: number;
  andereRuecklagenAlt: number;
  vorstandQuoteProzent: number;
  dividendeJeAktie: number;
  aktienAnzahl: number;
}) {
  const {
    jahresueberschuss,
    verlustvortrag,
    gewinnvortragAlt,
    grundkapital,
    kapitalruecklage,
    gesetzlicheRuecklageAlt,
    andereRuecklagenAlt,
    vorstandQuoteProzent,
    dividendeJeAktie,
    aktienAnzahl,
  } = params;
  if (
    !nonNegative(jahresueberschuss) ||
    !nonNegative(verlustvortrag) ||
    !nonNegative(gewinnvortragAlt) ||
    !positive(grundkapital) ||
    !nonNegative(kapitalruecklage) ||
    !nonNegative(gesetzlicheRuecklageAlt) ||
    !nonNegative(andereRuecklagenAlt) ||
    !Number.isFinite(vorstandQuoteProzent) ||
    vorstandQuoteProzent < 0 ||
    vorstandQuoteProzent > 50 ||
    !nonNegative(dividendeJeAktie) ||
    !positive(aktienAnzahl)
  )
    throw new Error("Eingaben zur Ergebnisverwendung prüfen (Vorstandsquote 0 bis 50 Prozent).");

  const bereinigterJue = Math.max(0, money(jahresueberschuss - verlustvortrag));
  const zielGesetzlich = money(grundkapital * 0.1);
  const lueckeGesetzlich = Math.max(0, money(zielGesetzlich - (gesetzlicheRuecklageAlt + kapitalruecklage)));
  const einstellungGesetzlich = money(Math.min(lueckeGesetzlich, money(bereinigterJue * 0.05)));
  const restNachGesetzlich = Math.max(0, money(bereinigterJue - einstellungGesetzlich));
  const einstellungAndere = money(restNachGesetzlich * (vorstandQuoteProzent / 100));
  const bilanzgewinn = money(
    jahresueberschuss - verlustvortrag + gewinnvortragAlt - einstellungGesetzlich - einstellungAndere,
  );
  const maxDividende = Math.max(0, bilanzgewinn);
  const ausschuettung = money(Math.min(maxDividende, money(dividendeJeAktie * aktienAnzahl)));
  const gewinnvortragNeu = money(bilanzgewinn - ausschuettung);

  const ekVorVerwendung = money(
    grundkapital +
      kapitalruecklage +
      gesetzlicheRuecklageAlt +
      andereRuecklagenAlt +
      gewinnvortragAlt -
      verlustvortrag +
      jahresueberschuss,
  );
  const ekNachTeilweiser = ekVorVerwendung;
  const ekNachVollstaendiger = money(ekVorVerwendung - ausschuettung);
  return {
    einstellungGesetzlich,
    einstellungAndere,
    bilanzgewinn,
    ausschuettung,
    gewinnvortragNeu,
    gesetzlicheRuecklageNeu: money(gesetzlicheRuecklageAlt + einstellungGesetzlich),
    andereRuecklagenNeu: money(andereRuecklagenAlt + einstellungAndere),
    ekVorVerwendung,
    ekNachTeilweiser,
    ekNachVollstaendiger,
  };
}

/* ------------------------------------------------------------------ BWL 2 */

/** Rechnerische Kostenaufspaltung (Differenzenquotientenverfahren). */
export function kostenaufloesung(x1: number, k1: number, x2: number, k2: number) {
  if (!positive(x1) || !positive(x2) || x1 === x2 || !positive(k1) || !positive(k2))
    throw new Error("Zwei verschiedene positive Beschäftigungsmengen und Gesamtkosten angeben.");
  const kv = roundTo((k2 - k1) / (x2 - x1), 2);
  if (kv < 0) throw new Error("Die variablen Stückkosten können nicht negativ sein.");
  const kf = money(k1 - kv * x1);
  if (kf < 0) throw new Error("Die Fixkosten können nicht negativ sein.");
  return { kv, kf };
}

/** Gesamtkosten und Stückkosten bei Beschäftigungsmenge x. */
export function kostenBeiMenge(kf: number, kv: number, x: number) {
  if (!nonNegative(kf) || !nonNegative(kv) || !positive(x))
    throw new Error("Fixkosten, variable Stückkosten und Menge prüfen.");
  const variableGesamt = money(kv * x);
  const gesamt = money(kf + variableGesamt);
  const stueckFix = roundTo(kf / x, 2);
  const stueckGesamt = roundTo(gesamt / x, 2);
  return { variableGesamt, gesamt, stueckFix, stueckGesamt };
}

/** Deckungsbeitrag und Break-even-Analyse im Einproduktunternehmen. */
export function breakevenAnalyse(preis: number, kv: number, kf: number, menge: number) {
  if (!positive(preis) || !nonNegative(kv) || !nonNegative(kf) || !nonNegative(menge))
    throw new Error("Preis, variable Stückkosten, Fixkosten und Menge prüfen.");
  const dbStueck = roundTo(preis - kv, 2);
  if (dbStueck <= 0) throw new Error("Der Stückdeckungsbeitrag muss positiv sein (Preis > kv).");
  const bepMengeExakt = kf / dbStueck;
  const bepMenge = roundTo(bepMengeExakt, 2);
  const bepUmsatz = money(bepMengeExakt * preis);
  const gesamtDb = money(dbStueck * menge);
  const ergebnis = money(gesamtDb - kf);
  const sicherheitsabstand = menge > 0 ? roundTo(((menge - bepMengeExakt) / menge) * 100, 2) : 0;
  return { dbStueck, bepMenge, bepUmsatz, gesamtDb, ergebnis, sicherheitsabstand };
}

/** Prüfung eines Zusatzauftrags: Kapazität, kurz-/langfristige Preisuntergrenze, Erfolgsbeitrag. */
export function zusatzauftragPruefen(
  kv: number,
  kf: number,
  normalMenge: number,
  kapazitaet: number,
  zusatzMenge: number,
  zusatzPreis: number,
  zusatzFix = 0,
) {
  if (
    !nonNegative(kv) ||
    !nonNegative(kf) ||
    !positive(normalMenge) ||
    !positive(kapazitaet) ||
    !positive(zusatzMenge) ||
    !nonNegative(zusatzPreis) ||
    !nonNegative(zusatzFix)
  )
    throw new Error("Eingaben zum Zusatzauftrag prüfen.");
  const freieKapazitaet = kapazitaet - normalMenge;
  const kapazitaetReicht = zusatzMenge <= freieKapazitaet;
  const kurzfristigePug = roundTo(kv + zusatzFix / zusatzMenge, 2);
  const langfristigePug = roundTo(kv + kf / normalMenge, 2);
  const ergebnisAenderung = money((zusatzPreis - kv) * zusatzMenge - zusatzFix);
  const annehmen = kapazitaetReicht && ergebnisAenderung > 0;
  return {
    freieKapazitaet,
    kapazitaetReicht,
    kurzfristigePug,
    langfristigePug,
    ergebnisAenderung,
    annehmen,
  };
}

/** Eigenfertigung vs. Fremdbezug (Make-or-Buy): kritische Menge und Kostenvergleich. */
export function makeOrBuy(kfEigen: number, kvEigen: number, preisFremd: number, bedarf: number) {
  if (!positive(kfEigen) || !nonNegative(kvEigen) || !positive(preisFremd) || !positive(bedarf))
    throw new Error("Fixkosten, variable Kosten, Fremdbezugspreis und Bedarf prüfen.");
  if (preisFremd <= kvEigen)
    throw new Error("Für eine kritische Menge muss der Fremdbezugspreis über kv liegen.");
  const kritischeMenge = roundTo(kfEigen / (preisFremd - kvEigen), 2);
  const kostenEigen = money(kfEigen + kvEigen * bedarf);
  const kostenFremd = money(preisFremd * bedarf);
  const vorteilEigen = money(kostenFremd - kostenEigen);
  const empfehlung =
    Math.abs(vorteilEigen) < 0.01 ? "Gleichstand" : vorteilEigen > 0 ? "Eigenfertigung" : "Fremdbezug";
  return { kritischeMenge, kostenEigen, kostenFremd, vorteilEigen, empfehlung };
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

/** Mehrstufige Deckungsbeitragsrechnung (DB I, DB II, DB III, Betriebsergebnis). */
export function mehrstufigerDB(
  produkte: Array<{ name: string; menge: number; preis: number; kv: number; erzFix: number }>,
  bereichsFix: number,
  unternehmensFix: number,
) {
  if (!produkte.length || !nonNegative(bereichsFix) || !nonNegative(unternehmensFix))
    throw new Error("Produktdaten und Fixkostenstufen prüfen.");
  const zeilen = produkte.map((p) => {
    if (!nonNegative(p.menge) || !nonNegative(p.preis) || !nonNegative(p.kv) || !nonNegative(p.erzFix))
      throw new Error("Produktwerte müssen nichtnegativ sein.");
    const umsatz = money(p.menge * p.preis);
    const variable = money(p.menge * p.kv);
    const db1 = money(umsatz - variable);
    const db2 = money(db1 - p.erzFix);
    return { name: p.name, umsatz, variable, db1, erzFix: money(p.erzFix), db2 };
  });
  const summeDb1 = money(zeilen.reduce((s, z) => s + z.db1, 0));
  const summeDb2 = money(zeilen.reduce((s, z) => s + z.db2, 0));
  const db3 = money(summeDb2 - bereichsFix);
  const betriebsergebnis = money(db3 - unternehmensFix);
  return { zeilen, summeDb1, summeDb2, db3, betriebsergebnis };
}

/* ------------------------------------------------------------------ BWL 3 */

/** Statische Investitionsrechnung: Kosten, Gewinn, Rentabilität (vor Zinsen), Amortisation. */
export function statischeInvestition(params: {
  anschaffung: number;
  restwert: number;
  nutzungsdauer: number;
  zinssatz: number;
  sonstigeFix: number;
  kvStueck: number;
  menge: number;
  stueckpreis: number;
}) {
  const { anschaffung, restwert, nutzungsdauer, zinssatz, sonstigeFix, kvStueck, menge, stueckpreis } =
    params;
  if (
    !positive(anschaffung) ||
    !nonNegative(restwert) ||
    restwert > anschaffung ||
    !positive(nutzungsdauer) ||
    !percent(zinssatz) ||
    !nonNegative(sonstigeFix) ||
    !nonNegative(kvStueck) ||
    !positive(menge) ||
    !positive(stueckpreis)
  )
    throw new Error("Investitionsdaten prüfen (Restwert ≤ Anschaffungskosten).");
  const afa = money((anschaffung - restwert) / nutzungsdauer);
  const durchschnittKapital = money((anschaffung + restwert) / 2);
  const zinsen = money(durchschnittKapital * (zinssatz / 100));
  const fixGesamt = money(afa + zinsen + sonstigeFix);
  const varGesamt = money(kvStueck * menge);
  const gesamtkosten = money(fixGesamt + varGesamt);
  const stueckkosten = roundTo(gesamtkosten / menge, 2);
  const erloese = money(stueckpreis * menge);
  const gewinn = money(erloese - gesamtkosten);
  // Schulstandard Bayern FOS: Rentabilität = (Gewinn + kalk. Zinsen) / Ø gebundenes Kapital × 100
  const rentabilitaet = roundTo(((gewinn + zinsen) / durchschnittKapital) * 100, 2);
  const rueckfluss = money(gewinn + afa);
  const amortisation = rueckfluss > 0 ? roundTo((anschaffung - restwert) / rueckfluss, 2) : Number.POSITIVE_INFINITY;
  return {
    afa,
    durchschnittKapital,
    zinsen,
    fixGesamt,
    varGesamt,
    gesamtkosten,
    stueckkosten,
    erloese,
    gewinn,
    rentabilitaet,
    rueckfluss,
    amortisation,
  };
}

/** Kritische Auslastungsmenge beim Kostenvergleich zweier Investitionsanlagen. */
export function kritischeAuslastung(fixA: number, kvA: number, fixB: number, kvB: number) {
  if (!nonNegative(fixA) || !nonNegative(kvA) || !nonNegative(fixB) || !nonNegative(kvB))
    throw new Error("Fixkosten und variable Stückkosten prüfen.");
  if (Math.abs(kvA - kvB) < 1e-9) throw new Error("Die variablen Stückkosten müssen sich unterscheiden.");
  const xKrit = (fixB - fixA) / (kvA - kvB);
  if (xKrit <= 0) throw new Error("Keine positive kritische Auslastungsmenge (eine Anlage dominiert stets).");
  return roundTo(xKrit, 2);
}

/** Annuitätendarlehen: Zins-, Tilgungs- und Restschuldtabelle über n Jahre. */
export function annuitaetFaktor(kredit: number, zinsProzent: number, laufzeitJahre: number) {
  if (!positive(kredit) || !Number.isFinite(zinsProzent) || zinsProzent <= 0 || zinsProzent > 40 || !positive(laufzeitJahre))
    throw new Error("Kreditbetrag, Zinssatz (> 0 %) und Laufzeit prüfen.");
  const i = zinsProzent / 100;
  const qn = (1 + i) ** laufzeitJahre;
  return money((kredit * qn * i) / (qn - 1));
}

export function tilgungsplanAnnuitaet(kredit: number, zinsProzent: number, annuitaet: number, maxJahre = 5) {
  if (!positive(kredit) || !percent(zinsProzent) || !positive(annuitaet) || !positive(maxJahre))
    throw new Error("Kredit, Zinssatz und Annuität prüfen.");
  const ersteZinsen = money(kredit * (zinsProzent / 100));
  if (annuitaet <= ersteZinsen)
    throw new Error("Die Annuität muss höher als die Zinsen des ersten Jahres sein.");
  const zeilen: Array<{
    jahr: number;
    restschuldAnfang: number;
    zinsen: number;
    tilgung: number;
    rate: number;
    restschuldEnde: number;
  }> = [];
  let rest = money(kredit);
  for (let jahr = 1; jahr <= maxJahre && rest > 0.005; jahr++) {
    const zinsen = money(rest * (zinsProzent / 100));
    const tilgung = money(Math.min(rest, annuitaet - zinsen));
    const rate = money(zinsen + tilgung);
    const ende = money(rest - tilgung);
    zeilen.push({ jahr, restschuldAnfang: rest, zinsen, tilgung, rate, restschuldEnde: ende });
    rest = ende;
  }
  return zeilen;
}

/** Ordentliche Kapitalerhöhung einer AG: Bezugsverhältnis, Mischkurs, Bezugsrecht, Emissionserlös. */
export function kapitalerhoehungAG(
  alteAktien: number,
  neueAktien: number,
  kursAlt: number,
  ausgabekurs: number,
) {
  if (!positive(alteAktien) || !positive(neueAktien) || !positive(kursAlt) || !positive(ausgabekurs))
    throw new Error("Aktienanzahlen und Kurse prüfen.");
  if (ausgabekurs >= kursAlt)
    throw new Error("Der Ausgabekurs der jungen Aktien muss unter dem alten Börsenkurs liegen.");
  const bezugsverhaeltnis = roundTo(alteAktien / neueAktien, 2);
  const mischkurs = money((alteAktien * kursAlt + neueAktien * ausgabekurs) / (alteAktien + neueAktien));
  const bezugsrecht = money((kursAlt - ausgabekurs) / (alteAktien / neueAktien + 1));
  const emissionserloes = money(neueAktien * ausgabekurs);
  return { bezugsverhaeltnis, mischkurs, bezugsrecht, emissionserloes };
}

/* ------------------------------------------------------------------ BWL 4 */

export function personalPortfolioFeld(leistung: number, potenzial: number) {
  if (!Number.isFinite(leistung) || !Number.isFinite(potenzial) || leistung < 1 || leistung > 10 || potenzial < 1 || potenzial > 10)
    throw new Error("Leistung und Potenzial liegen zwischen 1 und 10.");
  const hoheLeistung = leistung >= 5.5;
  const hohesPotenzial = potenzial >= 5.5;
  if (hoheLeistung && hohesPotenzial)
    return {
      gruppe: "Stars (Leistungsträger)",
      normstrategie: "Ausbauen",
      massnahme: "Fordern, binden, auf Schlüssel- oder Führungsaufgaben vorbereiten.",
    };
  if (!hoheLeistung && hohesPotenzial)
    return {
      gruppe: "Fragezeichen (Nachwuchskräfte)",
      normstrategie: "Aufbauen",
      massnahme: "Gezielt qualifizieren, einarbeiten und Entwicklungspotenzial heben.",
    };
  if (hoheLeistung && !hohesPotenzial)
    return {
      gruppe: "Arbeitspferde (Leistungssicherer)",
      normstrategie: "Ernten",
      massnahme: "Stabile Leistung anerkennen, Wissen sichern und fachlich aktuell halten.",
    };
  return {
    gruppe: "Problemfälle (Defizitkräfte)",
    normstrategie: "Abbauen",
    massnahme: "Ursachen klären, Aufgaben anpassen, umschulen oder sozialverträglich trennen.",
  };
}

export function verhaltensgitterStil(sach: number, mensch: number) {
  if (!Number.isFinite(sach) || !Number.isFinite(mensch) || sach < 1 || sach > 9 || mensch < 1 || mensch > 9)
    throw new Error("Beide Achsen des Verhaltensgitters liegen zwischen 1 und 9.");
  if (sach <= 3 && mensch <= 3)
    return { code: "1/1", stil: "Überlebensmanagement (Laissez-faire)", bewertung: "Geringe Sach- und Mitarbeiterorientierung: kaum Steuerung, hohes Konflikt- und Leistungsrisiko." };
  if (sach >= 7 && mensch <= 3)
    return { code: "9/1", stil: "Befehl-Gehorsam-Management (autoritär)", bewertung: "Hohe Leistungsvorgabe bei geringer Menschenorientierung: kurzfristig straff, langfristig sinkende Motivation." };
  if (sach <= 3 && mensch >= 7)
    return { code: "1/9", stil: "Glacéhandschuh-Management (Wohlfühlstil)", bewertung: "Hohe Harmonieorientierung bei geringer Zielkonsequenz: angenehmes Klima, aber schwache Produktivität." };
  if (sach >= 7 && mensch >= 7)
    return { code: "9/9", stil: "Teammanagement (kooperativ-integrierend)", bewertung: "Hohe Leistungs- und Mitarbeiterorientierung: gemeinsame Ziele, Vertrauen und hohe Innovationskraft." };
  return { code: "5/5", stil: "Organisationsmanagement (Kompromissstil)", bewertung: "Mittlere Orientierung an beiden Zielen: verlässlicher Standard, aber selten Spitzenleistung." };
}

/* ------------------------------------------------------------------ VWL 1 */

/** BIP nach Verwendungsrechnung: Y = C + G + I + (X − M). */
export function bipVerwendung(
  konsumPrivat: number,
  konsumStaat: number,
  investitionen: number,
  exporte: number,
  importe: number,
) {
  if (
    !nonNegative(konsumPrivat) ||
    !nonNegative(konsumStaat) ||
    !nonNegative(investitionen) ||
    !nonNegative(exporte) ||
    !nonNegative(importe)
  )
    throw new Error("Verwendungskomponenten des BIP prüfen.");
  const aussenbeitrag = money(exporte - importe);
  const bip = money(konsumPrivat + konsumStaat + investitionen + aussenbeitrag);
  const exportquote = bip > 0 ? roundTo((exporte / bip) * 100, 2) : 0;
  return { aussenbeitrag, bip, exportquote };
}

/** Reales BIP aus nominalem BIP und Preisindex (Basis = 100) sowie reale Wachstumsrate. */
export function bipRealUndWachstum(
  bipNominal: number,
  preisindex: number,
  bipRealVorjahr: number,
  bevoelkerungMio = 80,
) {
  if (!positive(bipNominal) || !positive(preisindex) || !positive(bipRealVorjahr) || !positive(bevoelkerungMio))
    throw new Error("BIP, Preisindex, Vorjahreswert und Bevölkerung prüfen.");
  const bipRealExakt = (bipNominal / preisindex) * 100;
  const bipReal = money(bipRealExakt);
  const wachstumsrate = roundTo(((bipRealExakt - bipRealVorjahr) / bipRealVorjahr) * 100, 2);
  // bipReal in Mrd. Euro, bevoelkerungMio in Mio. → * 1000 ergibt Euro je Einwohner
  const bipProKopf = money((bipRealExakt * 1000) / bevoelkerungMio);
  return { bipReal, wachstumsrate, bipProKopf };
}

/* ------------------------------------------------------------------ VWL 2 */

/** Lohnquote, Gewinnquote und Volkseinkommen. */
export function einkommensquoten(arbeitnehmerentgelt: number, unternehmensVermoegens: number) {
  if (!nonNegative(arbeitnehmerentgelt) || !nonNegative(unternehmensVermoegens))
    throw new Error("Einkommenskomponenten prüfen.");
  const volkseinkommen = money(arbeitnehmerentgelt + unternehmensVermoegens);
  if (volkseinkommen <= 0) throw new Error("Das Volkseinkommen muss positiv sein.");
  const lohnquote = roundTo((arbeitnehmerentgelt / volkseinkommen) * 100, 2);
  const gewinnquote = roundTo(100 - lohnquote, 2);
  return { volkseinkommen, lohnquote, gewinnquote };
}

/** Lorenz-Kurve und Gini-Koeffizient für n gleich große Haushaltsgruppen (z. B. Quintile). */
export function lorenzUndGini(gruppenEinkommen: number[]) {
  if (gruppenEinkommen.length < 2 || gruppenEinkommen.some((x) => !nonNegative(x)))
    throw new Error("Mindestens zwei nichtnegative Einkommensgruppen angeben.");
  const sortiert = [...gruppenEinkommen].sort((a, b) => a - b);
  const summe = sortiert.reduce((s, x) => s + x, 0);
  if (summe <= 0) throw new Error("Die Summe der Einkommen muss positiv sein.");
  const n = sortiert.length;
  const punkte: Array<{ popAnteil: number; einkAnteil: number }> = [{ popAnteil: 0, einkAnteil: 0 }];
  let kum = 0;
  let flaecheUnterLorenz = 0;
  for (let i = 0; i < n; i++) {
    const prevY = kum / summe;
    kum += sortiert[i];
    const currY = kum / summe;
    punkte.push({ popAnteil: roundTo(((i + 1) / n) * 100, 2), einkAnteil: roundTo(currY * 100, 2) });
    flaecheUnterLorenz += ((prevY + currY) / 2) * (1 / n);
  }
  const gini = roundTo(Math.max(0, 1 - 2 * flaecheUnterLorenz), 3);
  return { sortiert, punkte, gini };
}

/** Staatliche Umverteilung: vom Primär- zum Sekundäreinkommen. */
export function umverteilungEffekt(
  brutto: number,
  steuerProzent: number,
  sozialProzent: number,
  transfer: number,
) {
  if (!nonNegative(brutto) || !percent(steuerProzent) || !percent(sozialProzent) || !nonNegative(transfer))
    throw new Error("Brutto, Abgabenquoten und Transfer prüfen.");
  const steuer = money(brutto * (steuerProzent / 100));
  const sozial = money(brutto * (sozialProzent / 100));
  const netto = money(brutto - steuer - sozial + transfer);
  const saldo = money(netto - brutto);
  const abgabenquote = brutto > 0 ? roundTo(((steuer + sozial) / brutto) * 100, 2) : 0;
  return { steuer, sozial, netto, saldo, abgabenquote };
}

/* ------------------------------------------------------------------ VWL 3 */

/** Buchgeldschöpfung der Geschäftsbanken aus einer Bareinzahlung bei Mindestreservesatz r (%). */
export function geldschoepfung(einzahlung: number, mindestreserveProzent: number, runden = 4) {
  if (
    !positive(einzahlung) ||
    !Number.isFinite(mindestreserveProzent) ||
    mindestreserveProzent <= 0 ||
    mindestreserveProzent > 100 ||
    !positive(runden)
  )
    throw new Error("Einzahlung, Mindestreservesatz (> 0 bis 100 %) und Rundenzahl prüfen.");
  const r = mindestreserveProzent / 100;
  const multiplikator = roundTo(1 / r, 2);
  const ersteMindestreserve = money(einzahlung * r);
  const ersteUeberschuss = money(einzahlung - ersteMindestreserve);
  const maxZusaetzlichesBuchgeld = money(ersteUeberschuss / r);
  const maxGesamtGiralgeld = money(einzahlung / r);
  const schritte: Array<{ runde: number; einlage: number; mindestreserve: number; neuerKredit: number }> = [];
  let aktuelleEinlage = einzahlung;
  for (let i = 1; i <= runden; i++) {
    const mr = money(aktuelleEinlage * r);
    const kredit = money(aktuelleEinlage - mr);
    schritte.push({ runde: i, einlage: money(aktuelleEinlage), mindestreserve: mr, neuerKredit: kredit });
    aktuelleEinlage = kredit;
  }
  return {
    multiplikator,
    ersteMindestreserve,
    ersteUeberschuss,
    maxZusaetzlichesBuchgeld,
    maxGesamtGiralgeld,
    schritte,
  };
}

/** Verbraucherpreisindex, Inflationsrate, Kaufkraftverlust und Realzins. */
export function preisniveauUndInflation(
  warenkorbBasis: number,
  warenkorbVorjahr: number,
  warenkorbAktuell: number,
  nominalzinsProzent = 2,
) {
  if (
    !positive(warenkorbBasis) ||
    !positive(warenkorbVorjahr) ||
    !positive(warenkorbAktuell) ||
    !Number.isFinite(nominalzinsProzent) ||
    nominalzinsProzent < -10 ||
    nominalzinsProzent > 50
  )
    throw new Error("Warenkorbwerte und Nominalzins prüfen.");
  const vpiVorjahrExakt = (warenkorbVorjahr / warenkorbBasis) * 100;
  const vpiAktuellExakt = (warenkorbAktuell / warenkorbBasis) * 100;
  const vpiVorjahr = roundTo(vpiVorjahrExakt, 2);
  const vpiAktuell = roundTo(vpiAktuellExakt, 2);
  const inflationsrate = roundTo(((vpiAktuellExakt - vpiVorjahrExakt) / vpiVorjahrExakt) * 100, 2);
  // Realzins-Näherung (FOS-Standard: i_real ≈ i_nom − π)
  const realzinsNaeherung = roundTo(nominalzinsProzent - inflationsrate, 2);
  const kaufkraft1000 = money(1000 / (1 + inflationsrate / 100));
  return { vpiVorjahr, vpiAktuell, inflationsrate, realzinsNaeherung, kaufkraft1000 };
}

/* ------------------------------------------------------------------ VWL 4 */

/** Komparative Kostenvorteile nach Ricardo (Arbeitsstunden je Stück für Gut 1 und Gut 2). */
export function kostenvorteileRicardo(aGut1: number, aGut2: number, bGut1: number, bGut2: number) {
  if (!positive(aGut1) || !positive(aGut2) || !positive(bGut1) || !positive(bGut2))
    throw new Error("Arbeitsstunden je Stück müssen positiv sein.");
  const oppAGut1 = roundTo(aGut1 / aGut2, 2);
  const oppBGut1 = roundTo(bGut1 / bGut2, 2);
  const oppAGut2 = roundTo(aGut2 / aGut1, 2);
  const oppBGut2 = roundTo(bGut2 / bGut1, 2);
  const komparativGut1 = oppAGut1 < oppBGut1 ? "Land A" : oppBGut1 < oppAGut1 ? "Land B" : "Kein Vorteil";
  const komparativGut2 = oppAGut2 < oppBGut2 ? "Land A" : oppBGut2 < oppAGut2 ? "Land B" : "Kein Vorteil";
  return { oppAGut1, oppBGut1, oppAGut2, oppBGut2, komparativGut1, komparativGut2 };
}

/** Vollkommener Devisenmarkt (Mengennotierung USD je Euro): Qd = a − b·e, Qs = −c + d·e. */
export function devisenmarktGleichgewicht(a: number, b: number, c: number, d: number) {
  if (!positive(a) || !positive(b) || !nonNegative(c) || !positive(d))
    throw new Error("Marktparameter a, b, c, d prüfen.");
  const kursExakt = (a + c) / (b + d);
  const mengeExakt = a - b * kursExakt;
  if (kursExakt <= 0 || mengeExakt <= 0)
    throw new Error("Die gewählten Kurven schneiden sich nicht im positiven Bereich.");
  return { kurs: roundTo(kursExakt, 3), menge: roundTo(mengeExakt, 2) };
}

/** Wirkung einer Wechselkursänderung (Mengennotierung USD/Euro) auf Export- und Importpreise. */
export function wechselkursWirkung(
  kursAlt: number,
  kursNeu: number,
  exportPreisEuro: number,
  importPreisUsd: number,
) {
  if (!positive(kursAlt) || !positive(kursNeu) || !positive(exportPreisEuro) || !positive(importPreisUsd))
    throw new Error("Wechselkurse und Preise müssen positiv sein.");
  const aenderungProzent = roundTo(((kursNeu - kursAlt) / kursAlt) * 100, 2);
  const exportUsdAlt = money(exportPreisEuro * kursAlt);
  const exportUsdNeu = money(exportPreisEuro * kursNeu);
  const importEuroAlt = money(importPreisUsd / kursAlt);
  const importEuroNeu = money(importPreisUsd / kursNeu);
  const richtung =
    Math.abs(kursNeu - kursAlt) < 0.0005
      ? "Unverändert"
      : kursNeu > kursAlt
        ? "Aufwertung des Euro"
        : "Abwertung des Euro";
  return {
    aenderungProzent,
    exportUsdAlt,
    exportUsdNeu,
    importEuroAlt,
    importEuroNeu,
    richtung,
  };
}
