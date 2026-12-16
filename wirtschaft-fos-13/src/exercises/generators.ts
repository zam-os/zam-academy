import type { Exercise, Level, NumericField, PracticeKind } from "../model/types";
import {
  abzinsungsfaktor,
  arbeitslosenquote,
  bilanzkennzahlen,
  emissionshandel,
  factoringWirkung,
  fmt,
  hdi,
  leasingVergleich,
  leverage,
  liquiditaetsgrade,
  lohmannRuchti,
  lohnstueckkosten,
  marktmacht,
  multiplikator,
  num,
  plankosten,
  quantitativeAnpassung,
  rentabilitaeten,
  roundTo,
  statisch,
  strukturbilanz,
  verbrauch,
  verfahrensvergleich,
  zeitlicheAnpassung,
  zielkosten,
} from "../wirtschaft";
import type { Rng } from "./rng";

const f = (label: string, value: number, unit: string, places = 2): NumericField => ({
  label,
  answer: roundTo(value, places),
  unit,
  ...(places === 2 ? {} : { places }),
});
const ex = (prompt: string, hint: string, fields: NumericField[], steps: string): Exercise => ({
  prompt,
  hint,
  fields,
  solution: `${hint} ${steps}`,
});
/** A signed number behind a plus sign, without "+ −". */
const signed = (x: number) => (x < 0 ? `− ${num(-x)}` : `+ ${num(x)}`);
type Make = (r: Rng, level: Level) => Exercise;

const MAKERS: Record<PracticeKind, Make> = {
  struktur: (r, level) => {
    const gezeichnet = r.int(8, 20) * 100;
    const ruecklagen = r.int(4, 15) * 100;
    const bilanzgewinn = r.int(4, 9) * 50;
    const ausschuettung = bilanzgewinn - r.int(1, 3) * 50;
    const vorraete = r.int(6, 12) * 100;
    const forderungen = r.int(4, 9) * 100;
    const fluessig = r.int(1, 4) * 100;
    const pension = r.int(2, 6) * 100;
    const langfristig = r.int(5, 12) * 100;
    const anlagen = gezeichnet + ruecklagen + bilanzgewinn + pension + langfristig + r.int(6, 14) * 100 - vorraete - forderungen - fluessig;
    const s = strukturbilanz({ anlagen, vorraete, forderungen, fluessig, gezeichnet, ruecklagen, bilanzgewinn, ausschuettung, pension, langfristig });
    if (level === 1)
      return ex(
        `Eine AG weist aus: gezeichnetes Kapital ${num(gezeichnet)} T€, Rücklagen ${num(ruecklagen)} T€, Bilanzgewinn ${num(bilanzgewinn)} T€. Davon werden ${num(ausschuettung)} T€ als Dividende ausgeschüttet. Berechne den Gewinnvortrag und das Eigenkapital der Strukturbilanz.`,
        "Gewinnvortrag = Bilanzgewinn − Dividende; Eigenkapital = gezeichnetes Kapital + Rücklagen + Gewinnvortrag.",
        [f("Gewinnvortrag", s.gewinnvortrag, "T€"), f("Eigenkapital", s.eigen, "T€")],
        `${num(bilanzgewinn)} − ${num(ausschuettung)} = ${num(s.gewinnvortrag)} T€; ${num(gezeichnet)} + ${num(ruecklagen)} + ${num(s.gewinnvortrag)} = ${num(s.eigen)} T€.`,
      );
    return ex(
      `Bilanzsumme ${num(s.gesamt)} T€, gezeichnetes Kapital ${num(gezeichnet)} T€, Rücklagen ${num(ruecklagen)} T€, Bilanzgewinn ${num(bilanzgewinn)} T€ (Dividende ${num(ausschuettung)} T€), Pensionsrückstellungen ${num(pension)} T€, langfristige Darlehen ${num(langfristig)} T€. Alle übrigen Passiva sind kurzfristig. Ermittle das langfristige und das kurzfristige Fremdkapital der Strukturbilanz nach vollständiger Ergebnisverwendung.`,
      "Langfristiges FK = Pensionsrückstellungen + langfristige Darlehen; kurzfristiges FK = Bilanzsumme − Eigenkapital − langfristiges FK. Die Dividende steckt dann im kurzfristigen FK.",
      [f("Langfristiges Fremdkapital", s.fkLang, "T€"), f("Kurzfristiges Fremdkapital", s.fkKurz, "T€")],
      `Eigenkapital = ${num(s.eigen)} T€; langfristig ${num(pension)} + ${num(langfristig)} = ${num(s.fkLang)} T€; kurzfristig ${num(s.gesamt)} − ${num(s.eigen)} − ${num(s.fkLang)} = ${num(s.fkKurz)} T€.`,
    );
  },
  bilanz: (r, level) => {
    const av = r.int(20, 45) * 100;
    const uv = r.int(15, 35) * 100;
    const ek = r.int(10, 18) * 100;
    const lang = r.int(8, 20) * 100;
    const b = bilanzkennzahlen(av, uv, ek, lang);
    const lage = `Anlagevermögen ${num(av)} T€, Umlaufvermögen ${num(uv)} T€, Eigenkapital ${num(ek)} T€`;
    if (level === 1)
      return ex(
        `${lage}. Berechne die Eigenkapitalquote und den Anlagendeckungsgrad I.`,
        "Eigenkapitalquote = Eigenkapital · 100 % / Gesamtkapital; Anlagendeckungsgrad I = Eigenkapital · 100 % / Anlagevermögen.",
        [f("Eigenkapitalquote", b.ekQuote, "%"), f("Anlagendeckungsgrad I", b.deckung1, "%")],
        `Gesamtkapital = ${num(b.gesamt)} T€; ${num(ek)} / ${num(b.gesamt)} = ${fmt(b.ekQuote)} %; ${num(ek)} / ${num(av)} = ${fmt(b.deckung1)} %.`,
      );
    return ex(
      `${lage}, langfristiges Fremdkapital ${num(lang)} T€. Prüfe die goldene Bilanzregel: Berechne den Anlagendeckungsgrad II, das Working Capital und den statischen Verschuldungsgrad.`,
      "Anlagendeckungsgrad II = (EK + langfristiges FK) · 100 % / AV; Working Capital = UV − kurzfristiges FK; statischer Verschuldungsgrad = FK · 100 % / EK.",
      [f("Anlagendeckungsgrad II", b.deckung2, "%"), f("Working Capital", b.workingCapital, "T€"), f("Statischer Verschuldungsgrad", b.verschuldungsgrad, "%")],
      `Kurzfristiges FK = ${num(b.gesamt)} − ${num(ek)} − ${num(lang)} = ${num(b.fkKurz)} T€; Deckungsgrad II = ${fmt(b.deckung2)} %; Working Capital = ${num(uv)} − ${num(b.fkKurz)} = ${num(b.workingCapital)} T€; Verschuldungsgrad = ${num(b.fk)} / ${num(ek)} = ${fmt(b.verschuldungsgrad)} %. Die goldene Bilanzregel ist ${b.deckung2 >= 100 ? "erfüllt" : "nicht erfüllt"}.`,
    );
  },
  liquiditaet: (r, level) => {
    const fl = r.int(8, 40) * 10;
    const fo = r.int(30, 90) * 10;
    const vo = r.int(40, 120) * 10;
    const fk = r.int(50, 120) * 10;
    const l = liquiditaetsgrade(fl, fo, vo, fk);
    if (level === 1)
      return ex(
        `Flüssige Mittel ${num(fl)} T€, Forderungen ${num(fo)} T€, kurzfristiges Fremdkapital ${num(fk)} T€. Berechne die Liquidität 1. und 2. Grades.`,
        "Liquidität 1. Grades = flüssige Mittel · 100 % / kurzfristiges FK; 2. Grades = (flüssige Mittel + Forderungen) · 100 % / kurzfristiges FK.",
        [f("Liquidität 1. Grades", l.l1, "%"), f("Liquidität 2. Grades", l.l2, "%")],
        `${num(fl)} / ${num(fk)} = ${fmt(l.l1)} %; ${num(fl + fo)} / ${num(fk)} = ${fmt(l.l2)} %.`,
      );
    const jue = r.int(10, 40) * 10;
    const afa = r.int(15, 45) * 10;
    const rueck = r.int(-4, 8) * 10 || 10;
    const gesamtFk = fk + r.int(80, 200) * 10;
    const cf = jue + afa + rueck;
    const netto = gesamtFk - fl;
    return ex(
      `Jahresüberschuss ${num(jue)} T€, Abschreibungen ${num(afa)} T€, ${rueck > 0 ? "Erhöhung" : "Verminderung"} der langfristigen Rückstellungen ${num(Math.abs(rueck))} T€. Fremdkapital ${num(gesamtFk)} T€, flüssige Mittel ${num(fl)} T€, keine Kundenanzahlungen. Berechne den Cashflow, die Nettoverbindlichkeiten und den dynamischen Verschuldungsgrad.`,
      "Cashflow = Jahresüberschuss + Abschreibungen ± Veränderung der langfristigen Rückstellungen; Nettoverbindlichkeiten = Fremdkapital − Kundenanzahlungen − flüssige Mittel; dynamischer Verschuldungsgrad = Nettoverbindlichkeiten / Cashflow.",
      [f("Cashflow", cf, "T€"), f("Nettoverbindlichkeiten", netto, "T€"), f("Dynamischer Verschuldungsgrad", netto / cf, "Jahre")],
      `${num(jue)} + ${num(afa)} ${signed(rueck)} = ${num(cf)} T€; ${num(gesamtFk)} − ${num(fl)} = ${num(netto)} T€; ${num(netto)} / ${num(cf)} = ${fmt(netto / cf)} Jahre.`,
    );
  },
  rentabilitaet: (r, level) => {
    const ek = r.int(12, 40) * 100;
    const fk = r.int(15, 50) * 100;
    const jue = r.int(8, 45) * 10;
    const zins = r.int(4, 20) * 10;
    const um = r.int(40, 120) * 100;
    const x = rentabilitaeten(ek, fk, jue, zins, um);
    if (level === 1)
      return ex(
        `Eigenkapital am Jahresanfang ${num(ek)} T€, Fremdkapital am Jahresanfang ${num(fk)} T€, Jahresüberschuss ${num(jue)} T€, Fremdkapitalzinsen ${num(zins)} T€. Berechne die Eigen- und die Gesamtkapitalrentabilität.`,
        "Eigenkapitalrentabilität = Jahresüberschuss · 100 % / Eigenkapital (AB); Gesamtkapitalrentabilität = (Jahresüberschuss + FK-Zinsen) · 100 % / Gesamtkapital (AB).",
        [f("Eigenkapitalrentabilität", x.ekr, "%"), f("Gesamtkapitalrentabilität", x.gkr, "%")],
        `${num(jue)} / ${num(ek)} = ${fmt(x.ekr)} %; ${num(jue + zins)} / ${num(x.gk)} = ${fmt(x.gkr)} %.`,
      );
    return ex(
      `Jahresüberschuss ${num(jue)} T€, Fremdkapitalzinsen ${num(zins)} T€, Umsatzerlöse ${num(um)} T€, Gesamtkapital am Jahresanfang ${num(x.gk)} T€. Zerlege den Return on Investment (Kapitalertragsbezug): Berechne Umsatzrentabilität, Kapitalumschlag und ROI. Rechne den ROI mit ungerundeten Werten.`,
      "Umsatzrentabilität (Kapitalertragsbezug) = (Jahresüberschuss + FK-Zinsen) · 100 % / Umsatzerlöse; Kapitalumschlag = Umsatzerlöse / Gesamtkapital (AB); ROI = Umsatzrentabilität · Kapitalumschlag.",
      [f("Umsatzrentabilität", x.urKapital, "%"), f("Kapitalumschlag", x.umschlagGk, "mal"), f("ROI", x.roi, "%")],
      `${num(jue + zins)} / ${num(um)} = ${fmt(x.urKapital)} %; ${num(um)} / ${num(x.gk)} = ${fmt(x.umschlagGk)}; ROI = ${num(jue + zins)} / ${num(x.gk)} = ${fmt(x.roi)} %.`,
    );
  },
  leverage: (r, level) => {
    const gk = r.int(4, 12) * 500;
    const anteil = r.int(2, 4) * 20;
    const gkr = r.int(5, 12);
    const zins = level === 1 ? r.int(2, gkr - 1) : gkr + r.int(1, 4);
    const x = leverage(gk, anteil, gkr, zins);
    const hint = "Gewinn = Gesamtkapital · GK-Rentabilität − Fremdkapital · Zinssatz; Eigenkapitalrentabilität = Gewinn · 100 % / Eigenkapital.";
    const steps = `Ergebnis vor Zinsen ${num(x.ergebnis)} T€, Zinsen ${num(x.zinsen)} T€, Gewinn ${num(x.gewinn)} T€; Eigenkapital ${num(x.ek)} T€; Eigenkapitalrentabilität ${fmt(x.ekr)} %.`;
    if (level === 1)
      return ex(
        `Ein Unternehmen arbeitet mit ${num(gk)} T€ Gesamtkapital, davon ${anteil} % Fremdkapital zu ${zins} % Zinsen. Die Gesamtkapitalrentabilität beträgt ${gkr} %. Berechne den Gewinn nach Zinsen und die Eigenkapitalrentabilität.`,
        hint,
        [f("Gewinn nach Zinsen", x.gewinn, "T€"), f("Eigenkapitalrentabilität", x.ekr, "%")],
        steps,
      );
    return ex(
      `Die Gesamtkapitalrentabilität eines Unternehmens ist auf ${gkr} % gefallen, sein Fremdkapital kostet ${zins} %. Gesamtkapital: ${num(gk)} T€, Fremdkapitalanteil: ${anteil} %. Berechne die Eigenkapitalrentabilität und um wie viele Prozentpunkte sie von der Gesamtkapitalrentabilität abweicht (mit Vorzeichen).`,
      hint,
      [f("Eigenkapitalrentabilität", x.ekr, "%"), f("Abweichung von der GK-Rentabilität", x.ekr - gkr, "Prozentpunkte")],
      `${steps} Abweichung: ${fmt(x.ekr)} − ${gkr} = ${fmt(x.ekr - gkr)} Prozentpunkte. Der Hebel wirkt negativ, weil der Zinssatz über der Gesamtkapitalrentabilität liegt.`,
    );
  },
  leasing: (r, level) => {
    const jahre = r.int(4, 5);
    const preis = jahre * r.int(20, 60) * 1000;
    const zins = r.int(3, 8);
    const rate = (preis / jahre) * 1.2;
    const gebuehr = r.int(2, 8) * 1000;
    const x = leasingVergleich(preis, jahre, zins, rate, gebuehr);
    if (level === 1)
      return ex(
        `Eine Maschine für ${num(preis)} € wird mit einem Abzahlungsdarlehen finanziert: ${jahre} gleiche Tilgungsraten am Jahresende, ${zins} % Zinsen auf die Restschuld zu Jahresbeginn. Berechne die Auszahlung (Zins + Tilgung) im 1. und im 2. Jahr.`,
        "Tilgung = Darlehen / Laufzeit; Zinsen = Restschuld zu Jahresbeginn · Zinssatz; Auszahlung = Tilgung + Zinsen.",
        [f("Auszahlung 1. Jahr", x.kredit[0].auszahlung, "Euro"), f("Auszahlung 2. Jahr", x.kredit[1].auszahlung, "Euro")],
        `Tilgung ${num(x.tilgung)} €; 1. Jahr: ${num(x.tilgung)} + ${num(x.kredit[0].zinsen)} = ${num(x.kredit[0].auszahlung)} €; 2. Jahr: Restschuld ${num(x.kredit[1].rest)} €, also ${num(x.tilgung)} + ${num(x.kredit[1].zinsen)} = ${num(x.kredit[1].auszahlung)} €.`,
      );
    return ex(
      `Vergleiche über ${jahre} Jahre (ohne Steuern): Kauf für ${num(preis)} € mit Abzahlungsdarlehen (gleiche Tilgung, ${zins} % Zinsen) oder Leasing mit ${num(rate)} € Jahresrate und ${num(gebuehr)} € Abschlussgebühr. Die Maschine ist nach ${jahre} Jahren wertlos und wird linear abgeschrieben. Berechne den Gesamtaufwand beider Wege.`,
      "Gesamtaufwand Kredit = Abschreibungen + Summe der Zinsen; Gesamtaufwand Leasing = Raten + Abschlussgebühr. Die Tilgung ist Auszahlung, aber kein Aufwand.",
      [f("Gesamtaufwand Kredit", x.aufwandKredit, "Euro"), f("Gesamtaufwand Leasing", x.aufwandLeasing, "Euro")],
      `Zinsen insgesamt ${num(x.zinsenGesamt)} €, also ${num(preis)} + ${num(x.zinsenGesamt)} = ${num(x.aufwandKredit)} €; Leasing: ${jahre} · ${num(rate)} + ${num(gebuehr)} = ${num(x.aufwandLeasing)} €.`,
    );
  },
  factoring: (r, level) => {
    const fo = r.int(10, 40) * 50;
    const sp = r.int(2, 4) * 5;
    const umsatz = fo * r.int(8, 12);
    const ge = r.int(5, 15) / 5;
    const er = roundTo((umsatz * ge) / 100, 0) + r.int(-20, 60);
    const fkKurz = fo + r.int(4, 16) * 50;
    const ek = r.int(10, 24) * 100;
    const summe = ek + fkKurz + r.int(10, 30) * 100;
    const x = factoringWirkung({ forderungen: fo, sperr: sp, fkKurz, bilanzsumme: summe, ek, umsatz, gebuehr: ge, ersparnis: er });
    if (level === 1)
      return ex(
        `Ein Unternehmen verkauft Forderungen über ${num(fo)} T€. Der Factor behält ${sp} % als Sperrbetrag ein. Die Factoringgebühr beträgt ${num(ge)} % vom Jahresumsatz von ${num(umsatz)} T€. Berechne die sofortige Auszahlung und die Jahresgebühr.`,
        "Auszahlung = Forderungen · (100 % − Sperrbetrag in %); Gebühr = Umsatz · Gebührensatz.",
        [f("Auszahlung", x.auszahlung, "T€"), f("Jahresgebühr", x.kosten, "T€")],
        `${num(fo)} · ${num((100 - sp) / 100)} = ${num(x.auszahlung)} T€; ${num(umsatz)} · ${num(ge)} % = ${num(x.kosten)} T€.`,
      );
    return ex(
      `Bilanzsumme ${num(summe)} T€, Eigenkapital ${num(ek)} T€, kurzfristiges Fremdkapital ${num(fkKurz)} T€. Das Unternehmen verkauft Forderungen über ${num(fo)} T€ (Sperrbetrag ${sp} %) und tilgt mit der ganzen Auszahlung kurzfristige Schulden. Berechne die neue Bilanzsumme und die neue Eigenkapitalquote. Gebühren bleiben hier außer Acht.`,
      "Neue Bilanzsumme = alte Bilanzsumme − Tilgung; Eigenkapitalquote = Eigenkapital · 100 % / neue Bilanzsumme.",
      [f("Neue Bilanzsumme", x.bilanzsummeNeu, "T€"), f("Neue Eigenkapitalquote", x.quoteNeu, "%")],
      `Auszahlung = Tilgung = ${num(x.auszahlung)} T€; ${num(summe)} − ${num(x.auszahlung)} = ${num(x.bilanzsummeNeu)} T€; ${num(ek)} / ${num(x.bilanzsummeNeu)} = ${fmt(x.quoteNeu)} % (vorher ${fmt(x.quoteAlt)} %).`,
    );
  },
  kapitalwert: (r, level) => {
    const zins = r.int(4, 10);
    const a = r.int(6, 15) * 10000;
    const u = [1, 2, 3].map(() => roundTo((a / 3) * (1 + r.int(0, 35) / 100) / 1000, 0) * 1000);
    const azf = [1, 2, 3].map((j) => roundTo(abzinsungsfaktor(zins, j), 4));
    const bw = u.map((x, i) => x * azf[i]);
    const kw = bw[0] + bw[1] + bw[2] - a;
    const runden = "Runde die Abzinsungsfaktoren auf vier Dezimalstellen und rechne damit weiter.";
    if (level === 1)
      return ex(
        `Ein Überschuss von ${num(u[1])} € fällt in zwei Jahren an, einer von ${num(u[2])} € in drei Jahren. Der Kalkulationszinssatz beträgt ${zins} %. Berechne beide Barwerte. ${runden}`,
        "Abzinsungsfaktor für das Jahr n = 1 / (1 + Zinssatz)ⁿ; Barwert = Überschuss · Abzinsungsfaktor.",
        [f("Barwert nach 2 Jahren", bw[1], "Euro"), f("Barwert nach 3 Jahren", bw[2], "Euro")],
        `AZF₂ = ${fmt(azf[1], 4)}, Barwert ${fmt(bw[1])} €; AZF₃ = ${fmt(azf[2], 4)}, Barwert ${fmt(bw[2])} €.`,
      );
    return ex(
      `Eine Anlage kostet ${num(a)} € und bringt am Ende der drei Nutzungsjahre Überschüsse von ${num(u[0])} €, ${num(u[1])} € und ${num(u[2])} €. Restwert: 0 €. Der Kalkulationszinssatz beträgt ${zins} %. Berechne den Kapitalwert und entscheide. ${runden}`,
      "Kapitalwert = −Anschaffungskosten + Summe aus Überschuss · Abzinsungsfaktor aller Jahre.",
      [f("Summe der Barwerte", kw + a, "Euro"), f("Kapitalwert", kw, "Euro")],
      `AZF: ${azf.map((x) => fmt(x, 4)).join("; ")}. Barwerte: ${bw.map((x) => fmt(x)).join(" €; ")} €. Summe ${fmt(kw + a)} € − ${num(a)} € = ${fmt(kw)} €. Die Investition ist ${kw >= 0 ? "vorteilhaft" : "nicht vorteilhaft"}.`,
    );
  },
  risiko: (r, level) => {
    const jahre = r.int(4, 5);
    const a = jahre * r.int(10, 30) * 1000;
    const zins = r.int(4, 10);
    const ue = a / jahre + r.int(4, 12) * 1000;
    const s = statisch(a, jahre, ue, zins);
    if (level === 1)
      return ex(
        `Eine Anlage kostet ${num(a)} €, wird ${jahre} Jahre genutzt und bringt jährlich ${num(ue)} € Überschuss der Einzahlungen über die Auszahlungen. Kalkulationszinssatz ${zins} %. Berechne statisch den jährlichen Gewinn und die Amortisationsdauer. (Der Wiederbeschaffungswert entspricht den Anschaffungskosten.)`,
        "Gewinn = Überschuss − kalkulatorische Abschreibung − kalkulatorische Zinsen (Anschaffungskosten · Zinssatz / 2); Amortisationsdauer = Anschaffungskosten / (Gewinn + kalkulatorische Abschreibung).",
        [f("Gewinn je Jahr", s.gewinn, "Euro"), f("Amortisationsdauer", s.amortisation, "Jahre")],
        `Abschreibung ${num(s.afa)} €, Zinsen ${num(s.zinsen)} €; Gewinn ${num(ue)} − ${num(s.afa)} − ${num(s.zinsen)} = ${num(s.gewinn)} €; ${num(a)} / ${num(s.gewinn + s.afa)} = ${fmt(s.amortisation)} Jahre.`,
      );
    const azf = Array.from({ length: 3 }, (_, i) => roundTo(abzinsungsfaktor(zins, i + 1), 4));
    const summe = roundTo(azf[0] + azf[1] + azf[2], 4);
    const inv = r.int(5, 12) * 10000;
    const plan = roundTo(inv / summe / 1000, 0) * 1000 + r.int(2, 6) * 1000;
    const sink = r.int(2, 4) * 5;
    const neu = plan * (1 - sink / 100);
    return ex(
      `Eine Anlage für ${num(inv)} € soll drei Jahre lang je ${num(plan)} € Überschuss bringen (Kalkulationszinssatz ${zins} %). Prüfe das Risiko: Wie hoch sind der geplante Kapitalwert und der Kapitalwert, wenn alle Überschüsse ${sink} % niedriger ausfallen? Nutze die auf vier Stellen gerundeten Abzinsungsfaktoren ${azf.map((x) => fmt(x, 4)).join(", ")}.`,
      "Bei gleichen Überschüssen gilt: Kapitalwert = Überschuss · Summe der Abzinsungsfaktoren − Anschaffungskosten.",
      [f("Geplanter Kapitalwert", plan * summe - inv, "Euro"), f("Kapitalwert im schlechten Fall", neu * summe - inv, "Euro")],
      `Summe der Faktoren ${fmt(summe, 4)}; ${num(plan)} · ${fmt(summe, 4)} − ${num(inv)} = ${fmt(plan * summe - inv)} €; ${num(neu)} · ${fmt(summe, 4)} − ${num(inv)} = ${fmt(neu * summe - inv)} €.`,
    );
  },
  kapazitaet: (r, level) => {
    const nd = r.int(3, 9);
    const preis = r.int(2, 9) * 10;
    if (level === 1) {
      const start = (nd + 1) * r.int(1, 4);
      const faktor = lohmannRuchti(start, preis, nd, 1).faktor;
      return ex(
        `Ein Betrieb beginnt mit ${start} gleichen Maschinen (Nutzungsdauer ${nd} Jahre, lineare Abschreibung) und kauft aus den verdienten Abschreibungen laufend gleiche Maschinen. Berechne den Kapazitätserweiterungsfaktor und die langfristige Maschinenzahl im Modell (mit dem ungerundeten Faktor).`,
        "Kapazitätserweiterungsfaktor = 2 · Nutzungsdauer / (Nutzungsdauer + 1); langfristiger Bestand = Anfangsbestand · Faktor.",
        [f("Kapazitätserweiterungsfaktor", faktor, "Faktor"), f("Langfristiger Bestand", start * faktor, "Maschinen")],
        `2 · ${nd} / ${nd + 1} = ${fmt(faktor)}; ${start} · ${2 * nd} / ${nd + 1} = ${num(start * faktor)} Maschinen.`,
      );
    }
    const start = nd * r.int(2, 6);
    const v = lohmannRuchti(start, preis, nd, 3).verlauf;
    return ex(
      `${start} Maschinen zu je ${preis} T€ werden linear über ${nd} Jahre abgeschrieben. Am Jahresende kauft der Betrieb aus den verdienten Abschreibungen ganze Maschinen zum selben Preis; ein Rest bleibt in der Kasse. Ermittle die Käufe am Ende des 1. Jahres, die Abschreibungen des 2. Jahres und die Käufe am Ende des 2. Jahres.`,
      "Abschreibung = Maschinenzahl · Preis / Nutzungsdauer; Käufe = ganze Maschinen aus Abschreibung + Kassenrest.",
      [f("Käufe Ende Jahr 1", v[0].kauf, "Maschinen"), f("Abschreibungen Jahr 2", v[1].afa, "T€"), f("Käufe Ende Jahr 2", v[1].kauf, "Maschinen")],
      `Jahr 1: ${start} · ${preis} / ${nd} = ${num(v[0].afa)} T€, also ${v[0].kauf} Maschinen; Jahr 2: ${v[1].bestand} · ${preis} / ${nd} = ${fmt(v[1].afa)} T€, mit Kassenrest reicht das für ${v[1].kauf} Maschinen.`,
    );
  },
  portfolio: (r, level) => {
    const g = [r.int(7, 10) * 5, r.int(4, 6) * 5];
    const gew = [g[0], g[1], 100 - g[0] - g[1]];
    const a = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
    const b = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
    const wert = (p: number[]) => gew.reduce((s, x, i) => s + x * p[i], 0) / 100;
    const hint = "Punktwert = Summe aus Gewicht · Punkte; die Gewichte ergeben zusammen 100 %.";
    const rechnung = (p: number[]) => gew.map((x, i) => `${num(x / 100)} · ${p[i]}`).join(" + ");
    if (level === 1)
      return ex(
        `Bewerte die Marktattraktivität einer Geschäftseinheit: Marktwachstum (Gewicht ${gew[0]} %) ${a[0]} Punkte, Marktgröße (${gew[1]} %) ${a[1]} Punkte, Preisspielraum (${gew[2]} %) ${a[2]} Punkte. Berechne den gewichteten Punktwert.`,
        hint,
        [f("Marktattraktivität", wert(a), "Punkte")],
        `${rechnung(a)} = ${fmt(wert(a))} Punkte.`,
      );
    const ms = r.int(8, 30);
    const konk = r.int(10, 32);
    return ex(
      `SGE „E-Lastenrad“: Relativer Marktanteil (Gewicht ${gew[0]} %) ${b[0]} Punkte, Kostenvorteile (${gew[1]} %) ${b[1]} Punkte, Qualifikation (${gew[2]} %) ${b[2]} Punkte. Der eigene Marktanteil beträgt ${ms} %, der des stärksten Konkurrenten ${konk} %. Berechne den Punktwert des Wettbewerbsvorteils und den relativen Marktanteil.`,
      `${hint} Relativer Marktanteil = eigener Marktanteil / Marktanteil des stärksten Konkurrenten.`,
      [f("Wettbewerbsvorteil", wert(b), "Punkte"), f("Relativer Marktanteil", ms / konk, "Faktor")],
      `${rechnung(b)} = ${fmt(wert(b))} Punkte; ${ms} / ${konk} = ${fmt(ms / konk)}. ${ms > konk ? "Ein Wert über 1 heißt: Das Unternehmen ist Marktführer." : ms === konk ? "Ein Wert von 1 heißt: Beide liegen gleichauf." : "Ein Wert unter 1 heißt: Ein Konkurrent ist Marktführer."}`,
    );
  },
  produktivitaet: (r, level) => {
    const std = r.int(10, 40) * 10;
    const menge = r.int(20, 90) * 10;
    const kosten = r.int(30, 55);
    const wert = r.int(30, 80);
    const prod = menge / std;
    const wirt = (menge * wert) / (std * kosten);
    if (level === 1)
      return ex(
        `In ${num(std)} Arbeitsstunden entstehen ${num(menge)} Rahmen. Eine Stunde kostet ${kosten} €, ein Rahmen bringt eine Leistung von ${wert} €. Berechne die Arbeitsproduktivität und die Wirtschaftlichkeit (nur mit den Arbeitskosten).`,
        "Arbeitsproduktivität = Ausbringungsmenge / Arbeitsstunden; Wirtschaftlichkeit = Leistung / Kosten.",
        [f("Arbeitsproduktivität", prod, "Stück/Std."), f("Wirtschaftlichkeit", wirt, "Faktor")],
        `${num(menge)} / ${num(std)} = ${fmt(prod)} Stück/Std.; (${num(menge)} · ${wert}) / (${num(std)} · ${kosten}) = ${fmt(wirt)}.`,
      );
    const auftraege = r.int(20, 60) * 10;
    const spaet = r.int(2, 12) * 5;
    const mehr = r.int(1, 5) * 5;
    const neu = (menge * (1 + mehr / 100)) / std;
    return ex(
      `Ein Werk fertigt ${num(menge)} Stück in ${num(std)} Stunden. Nach einer Umstellung steigt die Menge bei gleichen Stunden um ${mehr} %. Von ${num(auftraege)} Aufträgen kamen ${spaet} zu spät. Berechne die neue Arbeitsproduktivität und die Liefertreue.`,
      "Arbeitsproduktivität = Ausbringungsmenge / Arbeitsstunden; Liefertreue = pünktliche Aufträge · 100 % / alle Aufträge.",
      [f("Neue Arbeitsproduktivität", neu, "Stück/Std."), f("Liefertreue", ((auftraege - spaet) / auftraege) * 100, "%")],
      `${num(menge * (1 + mehr / 100))} / ${num(std)} = ${fmt(neu)} Stück/Std.; ${num(auftraege - spaet)} / ${num(auftraege)} = ${fmt(((auftraege - spaet) / auftraege) * 100)} %.`,
    );
  },
  verbrauch: (r, level) => {
    const a = r.int(1, 4) / 100;
    const d0 = r.int(4, 10) * 5;
    const b = roundTo(2 * a * d0, 2);
    const c = roundTo(a * d0 * d0 + r.int(8, 30), 2);
    const q = r.int(10, 40) / 100;
    const terme = `v(d) = ${num(a)}·d² − ${num(b)}·d + ${num(c)}`;
    if (level === 1) {
      const d = d0 - 10;
      const x = verbrauch(a, b, c, d);
      return ex(
        `Der Stromverbrauch einer Maschine je Stück folgt der Verbrauchsfunktion ${terme} (kWh je Stück; d in Stück je Stunde). Eine kWh kostet ${num(q)} €. Berechne bei d = ${d} den Verbrauch je Stück und die Stromkosten je Stück.`,
        "Intensität in die Verbrauchsfunktion einsetzen; Kosten je Stück = Verbrauch je Stück · Faktorpreis.",
        [f("Verbrauch", x.v, "kWh"), f("Stromkosten je Stück", x.v * q, "Euro")],
        `v(${d}) = ${num(x.v)} kWh; ${num(x.v)} · ${num(q)} = ${fmt(x.v * q)} €.`,
      );
    }
    const x = verbrauch(a, b, c, d0);
    const m = r.int(4, 20);
    return ex(
      `Verbrauchsfunktion Strom: ${terme} (kWh je Stück; d in Stück je Stunde), Strompreis ${num(q)} € je kWh. Dazu kommen je Stück ${m} € Material, unabhängig von der Intensität. Ermittle die verbrauchsoptimale Intensität und die variablen Stückkosten bei dieser Intensität.`,
      "Der Scheitel der Parabel liegt bei d = b / (2a), mit v(d) = a·d² − b·d + c (oder v'(d) = 0); variable Stückkosten = Verbrauch · Faktorpreis + Material.",
      [f("Optimale Intensität", x.optimum, "Stück/Std."), f("Variable Stückkosten", x.v * q + m, "Euro/Stück")],
      `d = ${num(b)} / ${num(2 * a)} = ${num(x.optimum)} Stück/Std.; v = ${num(x.v)} kWh; kv = ${num(x.v)} · ${num(q)} + ${m} = ${fmt(x.v * q + m)} €.`,
    );
  },
  einfluss: (r, level) => {
    const mat = r.int(10, 40);
    const lohn = r.int(8, 25);
    const fix = r.int(20, 90) * 1000;
    const x = r.int(10, 50) * 100;
    if (level === 1) {
      const p = r.int(1, 5) * 5;
      const kv = mat * (1 + p / 100) + lohn;
      return ex(
        `Je Stück fallen ${mat} € Material und ${lohn} € Lohn an, dazu ${num(fix)} € Fixkosten im Monat. Der Materialpreis steigt um ${p} %. Berechne die neuen variablen Stückkosten und die Gesamtkosten bei ${num(x)} Stück.`,
        "kv neu = Materialkosten · (1 + Preissteigerung) + Lohn; K = kv · x + Kf.",
        [f("Variable Stückkosten", kv, "Euro"), f("Gesamtkosten", kv * x + fix, "Euro")],
        `kv = ${mat} · ${num(1 + p / 100)} + ${lohn} = ${fmt(kv)} €; K = ${fmt(kv)} · ${num(x)} + ${num(fix)} = ${num(kv * x + fix)} €.`,
      );
    }
    const kv = mat + lohn;
    const x2 = x + r.int(2, 10) * 100;
    const k1 = kv + fix / x;
    const k2 = kv + fix / x2;
    return ex(
      `Ein Betrieb hat ${num(fix)} € Fixkosten im Monat und ${kv} € variable Stückkosten. Die Beschäftigung steigt innerhalb der Kapazität von ${num(x)} auf ${num(x2)} Stück. Berechne die Stückkosten vorher und nachher.`,
      "Stückkosten k = kv + Kf / x. Nur die fixen Stückkosten sinken mit der Menge (Fixkostendegression).",
      [f("Stückkosten vorher", k1, "Euro"), f("Stückkosten nachher", k2, "Euro")],
      `${kv} + ${num(fix)} / ${num(x)} = ${fmt(k1)} €; ${kv} + ${num(fix)} / ${num(x2)} = ${fmt(k2)} €.`,
    );
  },
  zeitlich: (r, level) => {
    const kv = r.int(20, 60);
    const fix = r.int(20, 80) * 1000;
    const normal = r.int(10, 30) * 100;
    const zu = r.int(4, 18);
    const menge = normal + r.int(2, 6) * 100;
    const x = zeitlicheAnpassung({ fix, kv, normal, zuschlag: zu, menge });
    const lage = `Fixkosten ${num(fix)} €, variable Stückkosten ${kv} € bis zur Normalkapazität von ${num(normal)} Stück. Für jedes weitere Stück fallen wegen der Überstunden ${zu} € mehr an.`;
    if (level === 1)
      return ex(
        `${lage} Berechne die Gesamtkosten und die Stückkosten für ${num(menge)} Stück.`,
        "K = Kf + kv · Normalmenge + (kv + Zuschlag) · Mehrmenge; k = K / x.",
        [f("Gesamtkosten", x.kosten, "Euro"), f("Stückkosten", x.stueck, "Euro")],
        `${num(fix)} + ${kv} · ${num(normal)} + ${x.kvMehr} · ${num(x.mehr)} = ${num(x.kosten)} €; geteilt durch ${num(menge)} ergibt ${fmt(x.stueck)} €.`,
      );
    const preis = kv + zu + r.int(3, 20);
    return ex(
      `${lage} Der Verkaufspreis beträgt ${preis} €. Für x > ${num(normal)} lautet die Kostenfunktion K(x) = m · x + t. Ermittle m und t sowie den zusätzlichen Gewinn, wenn statt ${num(normal)} nun ${num(menge)} Stück verkauft werden.`,
      "Steigung m = kv + Zuschlag; t aus K(Normalmenge) = Kf + kv · Normalmenge bestimmen: t = Kf − Zuschlag · Normalmenge; Mehrgewinn = (p − m) · Mehrmenge.",
      [f("Steigung m", x.kvMehr, "Euro/Stück"), f("Achsenabschnitt t", x.abschnitt2, "Euro"), f("Zusätzlicher Gewinn", (preis - x.kvMehr) * x.mehr, "Euro")],
      `m = ${kv} + ${zu} = ${x.kvMehr}; t = ${num(fix)} − ${zu} · ${num(normal)} = ${num(x.abschnitt2)}; (${preis} − ${x.kvMehr}) · ${num(x.mehr)} = ${num((preis - x.kvMehr) * x.mehr)} €.`,
    );
  },
  quantitativ: (r, level) => {
    const m = r.int(4, 6);
    const kap = r.int(3, 8) * 100;
    const fixJe = r.int(6, 15) * 1000;
    const menge = kap * (m - 2) - r.int(0, 2) * 50;
    const ab = r.int(3, 8) * 10;
    const x = quantitativeAnpassung(m, kap, fixJe, menge, ab);
    const lage = `Ein Betrieb hat ${m} baugleiche Maschinen mit je ${num(kap)} Stück Kapazität und ${num(fixJe)} € Fixkosten im Monat. Die Beschäftigung fällt auf ${num(menge)} Stück.`;
    if (level === 1)
      return ex(
        `${lage} Alle Maschinen bleiben in Bereitschaft. Berechne die Nutzkosten und die Leerkosten.`,
        "Nutzkosten = Fixkosten · Istmenge / Gesamtkapazität; Leerkosten = Fixkosten − Nutzkosten.",
        [f("Nutzkosten", x.nutzkosten, "Euro"), f("Leerkosten", x.leerkosten, "Euro")],
        `${num(x.fixAlle)} · ${num(menge)} / ${num(m * kap)} = ${fmt(x.nutzkosten)} €; ${num(x.fixAlle)} − ${fmt(x.nutzkosten)} = ${fmt(x.leerkosten)} €.`,
      );
    return ex(
      `${lage} Nicht benötigte Maschinen werden stillgelegt; von ihren Fixkosten lassen sich kurzfristig nur ${ab} % abbauen. Ermittle die Zahl der stillgelegten Maschinen, die remanenten Fixkosten und die verbleibenden Fixkosten insgesamt.`,
      "Benötigte Maschinen = Menge / Kapazität, aufgerundet; Remanenz = Fixkosten der stillgelegten Maschinen − abbaubarer Teil.",
      [f("Stillgelegte Maschinen", x.still, "Maschinen"), f("Remanente Fixkosten", x.remanenz, "Euro"), f("Fixkosten insgesamt", x.fixAlle - x.abgebaut, "Euro")],
      `Benötigt: ${x.benoetigt}, still: ${x.still}; abbaubar ${num(x.abgebaut)} €, remanent ${num(x.remanenz)} €; ${num(x.fixAlle)} − ${num(x.abgebaut)} = ${num(x.fixAlle - x.abgebaut)} €.`,
    );
  },
  mutativ: (r, level) => {
    const kvB = r.int(10, 25);
    const d = r.int(2, 5) * 5;
    const kvA = kvB + d;
    const krit = r.int(10, 40) * 100;
    const fixA = r.int(20, 60) * 1000;
    const fixB = fixA + krit * d;
    const menge = krit + r.int(3, 9) * 100;
    const x = verfahrensvergleich(fixA, kvA, fixB, kvB, menge);
    const lage = `Verfahren A: ${num(fixA)} € Fixkosten, ${kvA} € variable Stückkosten. Verfahren B (automatisiert): ${num(fixB)} € Fixkosten, ${kvB} € variable Stückkosten.`;
    if (level === 1)
      return ex(
        `${lage} Berechne die kritische Menge und die Gesamtkosten beider Verfahren bei dieser Menge.`,
        "Kritische Menge = (Kf B − Kf A) / (kv A − kv B); bei dieser Menge sind die Gesamtkosten gleich.",
        [f("Kritische Menge", x.kritisch, "Stück"), f("Gesamtkosten", fixA + kvA * krit, "Euro")],
        `(${num(fixB)} − ${num(fixA)}) / (${kvA} − ${kvB}) = ${num(krit)} Stück; ${num(fixA)} + ${kvA} · ${num(krit)} = ${num(fixA + kvA * krit)} €.`,
      );
    const preis = kvA + r.int(8, 25);
    return ex(
      `${lage} Geplant sind ${num(menge)} Stück zum Preis von ${preis} €. Berechne den Gewinn mit jedem der beiden Verfahren.`,
      "Gewinn G(x) = (p − kv) · x − Kf für jedes Verfahren.",
      [f("Gewinn mit A", (preis - kvA) * menge - fixA, "Euro"), f("Gewinn mit B", (preis - kvB) * menge - fixB, "Euro")],
      `A: ${preis - kvA} · ${num(menge)} − ${num(fixA)} = ${num((preis - kvA) * menge - fixA)} €; B: ${preis - kvB} · ${num(menge)} − ${num(fixB)} = ${num((preis - kvB) * menge - fixB)} €. B ist um ${num(x.differenz)} € besser.`,
    );
  },
  anpassung: (r, level) => {
    const kv = r.int(30, 50);
    const db = r.int(16, 30);
    const p = kv + db;
    const normal = r.int(10, 25) * 100;
    const mehr = r.int(3, 8) * 100;
    const zu = r.int(5, db - 4);
    const miete = r.int(2, 9) * 1000;
    const zeit = (db - zu) * mehr;
    if (level === 1)
      return ex(
        `Die Normalkapazität von ${num(normal)} Stück ist ausgelastet (p = ${p} €, kv = ${kv} €). Ein Auftrag verlangt ${num(mehr)} Stück zusätzlich. Weg 1: Überstunden mit ${zu} € Zuschlag je Mehrstück. Weg 2: Zusatzmaschine für ${num(miete)} € Miete bei gleichem kv. Berechne für beide Wege den zusätzlichen Gewinn.`,
        "Überstunden: (p − kv − Zuschlag) · Mehrmenge; Zusatzmaschine: (p − kv) · Mehrmenge − Miete.",
        [f("Mehrgewinn Überstunden", zeit, "Euro"), f("Mehrgewinn Zusatzmaschine", db * mehr - miete, "Euro")],
        `(${p} − ${kv} − ${zu}) · ${num(mehr)} = ${num(zeit)} €; ${db} · ${num(mehr)} − ${num(miete)} = ${num(db * mehr - miete)} €.`,
      );
    const tempo = r.int(1, 4);
    const x = normal + mehr;
    const gTempo = (db - tempo) * x - db * normal;
    return ex(
      `Die Normalkapazität von ${num(normal)} Stück ist ausgelastet (p = ${p} €, kv = ${kv} €). Für ${num(mehr)} Stück mehr könnten die Maschinen schneller laufen: Dann steigen die variablen Kosten aller Stücke um ${tempo} €. Oder der Betrieb mietet eine Zusatzmaschine. Berechne den Mehrgewinn bei höherer Intensität und die Miete, bei der beide Wege gleich gut wären.`,
      "Höhere Intensität: neuer Deckungsbeitrag aller Stücke − alter Deckungsbeitrag. Gleich gute Miete = (p − kv) · Mehrmenge − Mehrgewinn der Intensität.",
      [f("Mehrgewinn Intensität", gTempo, "Euro"), f("Gleich gute Miete", db * mehr - gTempo, "Euro")],
      `${db - tempo} · ${num(x)} − ${db} · ${num(normal)} = ${num(gTempo)} €; ${num(db * mehr)} − ${num(gTempo)} = ${num(db * mehr - gTempo)} €, das entspricht ${tempo} € für jedes der ${num(x)} Stücke.`.replace("− −", "+ "),
    );
  },
  bsc: (r, level) => {
    const kunden = r.int(20, 80) * 10;
    const stamm = roundTo((kunden * r.int(25, 60)) / 100, 0);
    const auftraege = r.int(40, 120) * 10;
    const rekl = r.int(8, 50);
    if (level === 1)
      return ex(
        `Von ${num(kunden)} Kundinnen und Kunden sind ${num(stamm)} Stammkunden. Auf ${num(auftraege)} Aufträge kommen ${rekl} Reklamationen. Berechne die Wiederbestellungsquote und die Reklamationsquote.`,
        "Wiederbestellungsquote = Stammkunden · 100 % / gesamte Kundenzahl; Reklamationsquote = Reklamationen · 100 % / Aufträge.",
        [f("Wiederbestellungsquote", (stamm / kunden) * 100, "%"), f("Reklamationsquote", (rekl / auftraege) * 100, "%")],
        `${num(stamm)} / ${num(kunden)} = ${fmt((stamm / kunden) * 100)} %; ${rekl} / ${num(auftraege)} = ${fmt((rekl / auftraege) * 100)} %.`,
      );
    const anfang = r.int(15, 60) * 10;
    const zu = r.int(1, 6) * 5;
    const ab = r.int(5, 40);
    const menge = r.int(20, 90) * 100;
    const aus = r.int(20, 180);
    return ex(
      `Personalbestand am Jahresanfang ${num(anfang)}, Zugänge ${zu}, Abgänge ${ab}. Die Fertigung liefert ${num(menge)} Stück, davon ${aus} Ausschuss. Berechne die Fluktuationsrate und die Fehlerquote.`,
      "Fluktuationsrate = Abgänge · 100 % / (Personalbestand am Anfang + Zugänge); Fehlerquote = Ausschuss · 100 % / Produktionsmenge.",
      [f("Fluktuationsrate", (ab / (anfang + zu)) * 100, "%"), f("Fehlerquote", (aus / menge) * 100, "%")],
      `${ab} / ${num(anfang + zu)} = ${fmt((ab / (anfang + zu)) * 100)} %; ${aus} / ${num(menge)} = ${fmt((aus / menge) * 100)} %.`,
    );
  },
  zielkosten: (r, level) => {
    const preis = r.int(20, 80) * 50;
    const rendite = r.int(2, 5) * 5;
    const z0 = zielkosten(preis, rendite, 0);
    const prognose = roundTo(z0.erlaubt * (1 + r.int(5, 25) / 100), 0);
    const z = zielkosten(preis, rendite, prognose);
    if (level === 1)
      return ex(
        `Die Marktforschung ermittelt ${num(preis)} € als durchsetzbaren Nettopreis. Das Unternehmen will ${rendite} % vom Preis als Gewinn. Berechne den Zielgewinn und die vom Markt erlaubten Kosten.`,
        "Zielgewinn = Zielpreis · Umsatzrendite; erlaubte Kosten = Zielpreis − Zielgewinn (market-into-company).",
        [f("Zielgewinn", z.gewinn, "Euro"), f("Erlaubte Kosten", z.erlaubt, "Euro")],
        `${num(preis)} · ${rendite} % = ${num(z.gewinn)} €; ${num(preis)} − ${num(z.gewinn)} = ${num(z.erlaubt)} €.`,
      );
    return ex(
      `Zielpreis ${num(preis)} €, Zielgewinn ${rendite} % vom Preis. Nach heutigem Stand würde das Produkt ${num(prognose)} € kosten. Berechne die Ziellücke und um wie viel Prozent die Prognosekosten sinken müssen.`,
      "Ziellücke = Prognosekosten − erlaubte Kosten; nötige Senkung = Ziellücke · 100 % / Prognosekosten.",
      [f("Ziellücke", z.luecke, "Euro"), f("Nötige Kostensenkung", z.lueckeProzent, "%")],
      `Erlaubt sind ${num(z.erlaubt)} €; ${num(prognose)} − ${num(z.erlaubt)} = ${num(z.luecke)} €; ${num(z.luecke)} / ${num(prognose)} = ${fmt(z.lueckeProzent)} %.`,
    );
  },
  zielkostenindex: (r, level) => {
    const nutzen = r.int(15, 60);
    const kosten = r.int(15, 60);
    if (level === 1)
      return ex(
        `Ein Bauteil trägt ${nutzen} % zum Nutzen des Produkts bei und verursacht ${kosten} % der Kosten. Berechne den Zielkostenindex.`,
        "Zielkostenindex = Nutzenanteil in % / Kostenanteil in %. Unter 1: zu teuer gemessen am Nutzen; über 1: günstig.",
        [f("Zielkostenindex", nutzen / kosten, "Index")],
        `${nutzen} / ${kosten} = ${fmt(nutzen / kosten)}. ${nutzen / kosten < 0.95 ? "Das Bauteil ist gemessen am Nutzen zu teuer." : nutzen / kosten > 1.05 ? "Das Bauteil ist gemessen am Nutzen günstig." : "Nutzen und Kosten passen fast genau zusammen."}`,
      );
    const g = [r.int(8, 10) * 5, r.int(5, 7) * 5];
    const w = [g[0], g[1], 100 - g[0] - g[1]];
    const b = [r.int(3, 9) * 10, r.int(1, 6) * 10, r.int(0, 4) * 10];
    const n = w.reduce((s, x, i) => s + (x * b[i]) / 100, 0);
    return ex(
      `Kundinnen und Kunden gewichten die Funktionen eines E-Bikes so: Fahrleistung ${w[0]} %, Sicherheit ${w[1]} %, Aussehen ${w[2]} %. Der Antrieb erfüllt diese Funktionen zu ${b[0]} %, ${b[1]} % und ${b[2]} %. Er verursacht ${kosten} % der Kosten. Berechne seinen Nutzenanteil und den Zielkostenindex (mit dem ungerundeten Nutzenanteil).`,
      "Nutzenanteil = Summe aus Funktionsgewicht · Beitrag des Bauteils; Zielkostenindex = Nutzenanteil / Kostenanteil.",
      [f("Nutzenanteil", n, "%"), f("Zielkostenindex", n / kosten, "Index")],
      `${w.map((x, i) => `${num(x / 100)} · ${b[i]}`).join(" + ")} = ${num(n)} %; ${num(n)} / ${kosten} = ${fmt(n / kosten)}.`,
    );
  },
  plankosten: (r, level) => {
    const plan = r.int(4, 12) * 250;
    const fix = plan * r.int(8, 30);
    const kv = r.int(10, 40);
    const ist = plan + (r.int(0, 2) === 0 ? 1 : -1) * r.int(1, 4) * 50;
    const soll = fix + kv * ist;
    const ik = soll + r.int(-8, 20) * 250;
    const x = plankosten(fix, kv, plan, ist, ik);
    const lage = `Planbeschäftigung ${num(plan)} Stunden, Fixkosten ${num(fix)} €, variable Plankosten ${kv} € je Stunde, Istbeschäftigung ${num(ist)} Stunden`;
    if (level === 1)
      return ex(
        `${lage}. Berechne den Plankostenverrechnungssatz, die Sollkosten und die verrechneten Plankosten.`,
        "Verrechnungssatz = Plankosten / Planbeschäftigung; Sollkosten = Fixkosten + variable Kosten · Istbeschäftigung; verrechnete Plankosten = Verrechnungssatz · Istbeschäftigung.",
        [f("Plankostenverrechnungssatz", x.satz, "Euro/Std."), f("Sollkosten", x.soll, "Euro"), f("Verrechnete Plankosten", x.verrechnet, "Euro")],
        `${num(x.planK)} / ${num(plan)} = ${num(x.satz)} €/Std.; ${num(fix)} + ${kv} · ${num(ist)} = ${num(x.soll)} €; ${num(x.satz)} · ${num(ist)} = ${num(x.verrechnet)} €.`,
      );
    return ex(
      `${lage}, Istkosten ${num(ik)} €. Berechne Beschäftigungs-, Verbrauchs- und Gesamtabweichung mit Vorzeichen (negativ = ungünstig).`,
      "Beschäftigungsabweichung = verrechnete Plankosten − Sollkosten; Verbrauchsabweichung = Sollkosten − Istkosten; Gesamtabweichung = Summe beider.",
      [f("Beschäftigungsabweichung", x.beschaeftigung, "Euro"), f("Verbrauchsabweichung", x.verbrauch, "Euro"), f("Gesamtabweichung", x.gesamt, "Euro")],
      `Verrechnet ${num(x.verrechnet)} €, Soll ${num(x.soll)} €; ${num(x.verrechnet)} − ${num(x.soll)} = ${num(x.beschaeftigung)} €; ${num(x.soll)} − ${num(ik)} = ${num(x.verbrauch)} €; zusammen ${num(x.gesamt)} €.`,
    );
  },
  fiskal: (r, level) => {
    const g = r.int(2, 20);
    const c = [50, 60, 75, 80][r.int(0, 3)];
    if (level === 1) {
      const x = multiplikator(g, c);
      return ex(
        `Der Staat erhöht seine Ausgaben um ${g} Mrd. €. Von jedem zusätzlichen Euro Einkommen geben die Haushalte ${c} % wieder für heimische Güter aus. Berechne im einfachen Modell den Multiplikator und die Gesamtwirkung auf die Nachfrage.`,
        "Multiplikator = 1 / (1 − c); Gesamtwirkung = Multiplikator · Impuls.",
        [f("Multiplikator", x.m, "Faktor"), f("Gesamtwirkung", x.gesamt, "Mrd. €")],
        `1 / (1 − ${num(c / 100)}) = ${fmt(x.m)}; ${fmt(x.m)} · ${g} = ${num(x.gesamt)} Mrd. €.`,
      );
    }
    const c2 = r.int(4, 8) * 5;
    const x = multiplikator(g, c2);
    const ziel = r.int(10, 40);
    return ex(
      `Nur ${c2} % des zusätzlichen Einkommens fließen wieder in heimische Güter, weil ein Teil gespart, versteuert und für Importe ausgegeben wird. Berechne die Gesamtwirkung eines Impulses von ${g} Mrd. € und den Impuls, der für eine Gesamtwirkung von ${ziel} Mrd. € nötig wäre. Rechne mit dem ungerundeten Multiplikator.`,
      "Gesamtwirkung = Impuls / (1 − c); nötiger Impuls = gewünschte Wirkung · (1 − c).",
      [f("Gesamtwirkung", x.gesamt, "Mrd. €"), f("Nötiger Impuls", ziel * (1 - c2 / 100), "Mrd. €")],
      `${g} / ${num(1 - c2 / 100)} = ${fmt(x.gesamt)} Mrd. €; ${ziel} · ${num(1 - c2 / 100)} = ${num(ziel * (1 - c2 / 100))} Mrd. €.`,
    );
  },
  schulden: (r, level) => {
    const bip = r.int(10, 40) * 100;
    const schuld = roundTo((bip * r.int(45, 110)) / 100, 0);
    const defizit = roundTo((bip * r.int(10, 60)) / 1000, 0);
    if (level === 1)
      return ex(
        `Ein Staat hat ${num(schuld)} Mrd. € Schulden, ein Haushaltsdefizit von ${num(defizit)} Mrd. € und ein BIP von ${num(bip)} Mrd. €. Berechne die Schuldenstandsquote und die Defizitquote.`,
        "Schuldenstandsquote = Schulden · 100 % / BIP; Defizitquote = Defizit · 100 % / BIP. Die Referenzwerte der EU sind 60 % und 3 %.",
        [f("Schuldenstandsquote", (schuld / bip) * 100, "%"), f("Defizitquote", (defizit / bip) * 100, "%")],
        `${num(schuld)} / ${num(bip)} = ${fmt((schuld / bip) * 100)} %; ${num(defizit)} / ${num(bip)} = ${fmt((defizit / bip) * 100)} %.`,
      );
    const w = r.int(1, 5);
    const neu = ((schuld + defizit) / (bip * (1 + w / 100))) * 100;
    return ex(
      `Schulden ${num(schuld)} Mrd. €, BIP ${num(bip)} Mrd. €. Im nächsten Jahr macht der Staat ${num(defizit)} Mrd. € neue Schulden, das nominale BIP wächst um ${w} %. Berechne die Schuldenstandsquote vorher und nachher.`,
      "Quote nachher = (alte Schulden + Neuverschuldung) · 100 % / (BIP · (1 + Wachstum)).",
      [f("Quote vorher", (schuld / bip) * 100, "%"), f("Quote nachher", neu, "%")],
      `${num(schuld)} / ${num(bip)} = ${fmt((schuld / bip) * 100)} %; ${num(schuld + defizit)} / ${num(bip * (1 + w / 100))} = ${fmt(neu)} %. Die Quote ${Math.abs(neu - (schuld / bip) * 100) < 0.005 ? "bleibt praktisch gleich" : neu > (schuld / bip) * 100 ? "steigt" : "sinkt, obwohl die Schulden in Euro wachsen"}.`,
    );
  },
  quote: (r, level) => {
    const a = r.int(8, 60) * 5;
    const e = r.int(35, 90) * 50;
    if (level === 1)
      return ex(
        `In einer Region sind ${num(a)} Tsd. Menschen arbeitslos gemeldet und ${num(e)} Tsd. erwerbstätig. Berechne die Zahl der Erwerbspersonen und die Arbeitslosenquote.`,
        "Erwerbspersonen = Erwerbstätige + Arbeitslose; Arbeitslosenquote = Arbeitslose · 100 % / Erwerbspersonen.",
        [f("Erwerbspersonen", a + e, "Tsd."), f("Arbeitslosenquote", arbeitslosenquote(a, e), "%")],
        `${num(e)} + ${num(a)} = ${num(a + e)} Tsd.; ${num(a)} / ${num(a + e)} = ${fmt(arbeitslosenquote(a, e))} %.`,
      );
    const m = r.int(1, 7) * 5;
    const offen = r.int(5, 40) * 5;
    return ex(
      `${num(e)} Tsd. Erwerbstätige, ${num(a)} Tsd. registrierte Arbeitslose. ${m} Tsd. Arbeitslose beginnen eine Weiterbildung und zählen nicht mehr als arbeitslos; als erwerbstätig gelten sie auch nicht. Gemeldet sind ${num(offen)} Tsd. offene Stellen. Berechne die neue Arbeitslosenquote (Erwerbspersonen = Erwerbstätige + registrierte Arbeitslose) und die Zahl der Arbeitslosen je offener Stelle.`,
      "Neue Quote = verbleibende Arbeitslose · 100 % / (Erwerbstätige + verbleibende Arbeitslose); Arbeitslose je Stelle = Arbeitslose / offene Stellen.",
      [f("Neue Arbeitslosenquote", arbeitslosenquote(a - m, e), "%"), f("Arbeitslose je offener Stelle", (a - m) / offen, "Personen")],
      `${num(a - m)} / ${num(e + a - m)} = ${fmt(arbeitslosenquote(a - m, e))} % (vorher ${fmt(arbeitslosenquote(a, e))} %); ${num(a - m)} / ${num(offen)} = ${fmt((a - m) / offen)}. Die Quote sinkt, ohne dass ein Arbeitsplatz entstanden ist.`,
    );
  },
  lohnstueck: (r, level) => {
    const lohn = r.int(20, 45);
    const menge = r.int(4, 20);
    if (level === 1) {
      const l2 = r.int(2, 6);
      const neu = lohn * (1 + l2 / 100);
      return ex(
        `Eine Arbeitsstunde kostet ${lohn} €, in einer Stunde entstehen ${menge} Stück. Der Lohn steigt um ${l2} %, die Produktivität bleibt gleich. Berechne die Lohnstückkosten vorher und nachher.`,
        "Lohnstückkosten = Arbeitskosten je Stunde / Arbeitsproduktivität (Stück je Stunde).",
        [f("Vorher", lohn / menge, "Euro"), f("Nachher", neu / menge, "Euro")],
        `${lohn} / ${menge} = ${fmt(lohn / menge)} €; ${fmt(neu)} / ${menge} = ${fmt(neu / menge)} €.`,
      );
    }
    const l = r.int(4, 14) / 2;
    const p = r.int(0, 6) / 2;
    const i = r.int(2, 8) / 2;
    const ls = lohnstueckkosten(l, p);
    return ex(
      `Tarifrunde: Die Löhne steigen um ${num(l)} %, die Arbeitsproduktivität um ${num(p)} %, die Preise um ${num(i)} %. Berechne die genaue Veränderung der Lohnstückkosten und des Reallohns in Prozent.`,
      "Wachstumsfaktoren teilen: Lohnstückkosten = (1 + Lohn) / (1 + Produktivität) − 1; Reallohn = (1 + Lohn) / (1 + Preise) − 1.",
      [f("Lohnstückkosten", ls, "%"), f("Reallohn", lohnstueckkosten(l, i), "%")],
      `${fmt(1 + l / 100, 3)} / ${fmt(1 + p / 100, 3)} − 1 = ${fmt(ls)} %; ${fmt(1 + l / 100, 3)} / ${fmt(1 + i / 100, 3)} − 1 = ${fmt(lohnstueckkosten(l, i))} %.`,
    );
  },
  sektoren: (r, level) => {
    const land = r.int(2, 8);
    const ind = r.int(30, 60);
    const die = r.int(60, 130);
    const s = land + ind + die;
    if (level === 1)
      return ex(
        `In einer Region arbeiten ${land} Tsd. Menschen in der Landwirtschaft, ${ind} Tsd. in der Industrie und ${die} Tsd. im Dienstleistungssektor. Berechne den Anteil der Industrie und der Dienstleistungen.`,
        "Anteil eines Sektors = Beschäftigte des Sektors · 100 % / alle Beschäftigten.",
        [f("Anteil Industrie", (ind / s) * 100, "%"), f("Anteil Dienstleistung", (die / s) * 100, "%")],
        `Zusammen ${s} Tsd.; ${ind} / ${s} = ${fmt((ind / s) * 100)} %; ${die} / ${s} = ${fmt((die / s) * 100)} %.`,
      );
    const weg = r.int(5, 20);
    const neu = r.int(3, 24);
    const s2 = s - weg + neu;
    return ex(
      `Beschäftigte einer Region: Landwirtschaft ${land} Tsd., Industrie ${ind} Tsd., Dienstleistung ${die} Tsd. In zehn Jahren verliert die Industrie ${weg} Tsd. Stellen, der Dienstleistungssektor gewinnt ${neu} Tsd. Berechne den neuen Industrieanteil und die Veränderung der gesamten Beschäftigung in Prozent.`,
      "Neuer Anteil = neue Industriebeschäftigung · 100 % / neue Gesamtzahl; Veränderung = (neu − alt) · 100 % / alt.",
      [f("Neuer Industrieanteil", ((ind - weg) / s2) * 100, "%"), f("Veränderung der Beschäftigung", ((s2 - s) / s) * 100, "%")],
      `${ind - weg} / ${s2} = ${fmt(((ind - weg) / s2) * 100)} %; (${s2} − ${s}) / ${s} = ${fmt(((s2 - s) / s) * 100)} %.`,
    );
  },
  foerderung: (r, level) => {
    const inv = r.int(4, 30) * 500;
    const satz = r.int(2, 8) * 5;
    const ap = r.int(10, 60);
    const mittel = (inv * satz) / 100;
    if (level === 1)
      return ex(
        `Ein Betrieb investiert ${num(inv)} T€ in einer strukturschwachen Region und schafft ${ap} Arbeitsplätze. Der Zuschuss beträgt ${satz} % der Investition. Berechne den Zuschuss und den Zuschuss je Arbeitsplatz.`,
        "Zuschuss = Investition · Fördersatz; Zuschuss je Arbeitsplatz = Zuschuss / Zahl der Arbeitsplätze.",
        [f("Zuschuss", mittel, "T€"), f("Zuschuss je Arbeitsplatz", mittel / ap, "T€")],
        `${num(inv)} · ${satz} % = ${num(mittel)} T€; ${num(mittel)} / ${ap} = ${fmt(mittel / ap)} T€.`,
      );
    const gef = r.int(4, 12) * 50;
    const mit = r.int(2, 7) * 10;
    const topf = r.int(8, 40);
    const netto = gef * (1 - mit / 100);
    return ex(
      `Ein Programm zahlt ${topf} Mio. € Zuschüsse, gefördert werden ${num(gef)} Arbeitsplätze. Eine Untersuchung zeigt: ${mit} % davon wären auch ohne Förderung entstanden. Berechne die Zahl der zusätzlichen Arbeitsplätze und die Förderkosten je zusätzlichem Arbeitsplatz in T€.`,
      "Zusätzliche Arbeitsplätze = geförderte · (1 − Mitnahmeeffekt); Kosten je zusätzlichem Arbeitsplatz = Zuschüsse / zusätzliche Arbeitsplätze.",
      [f("Zusätzliche Arbeitsplätze", netto, "Stellen"), f("Kosten je zusätzlichem Arbeitsplatz", (topf * 1000) / netto, "T€")],
      `${num(gef)} · ${num(1 - mit / 100)} = ${num(netto)}; ${num(topf * 1000)} T€ / ${num(netto)} = ${fmt((topf * 1000) / netto)} T€.`,
    );
  },
  marktmacht: (r, level) => {
    const a = r.int(15, 30);
    const b = r.int(10, 14);
    const c = r.int(6, 9);
    const umsatz = r.int(4, 20) * 50;
    if (level === 1)
      return ex(
        `Auf einem Markt werden ${num(umsatz)} Mio. € umgesetzt. Anbieter A erzielt ${num((umsatz * a) / 100)} Mio. €, B ${num((umsatz * b) / 100)} Mio. €, C ${num((umsatz * c) / 100)} Mio. €. Berechne den Marktanteil von A und den gemeinsamen Anteil der drei.`,
        "Marktanteil = Umsatz des Anbieters · 100 % / Marktumsatz.",
        [f("Marktanteil A", a, "%"), f("Anteil von A, B und C", a + b + c, "%")],
        `A: ${a} %; zusammen ${a} + ${b} + ${c} = ${a + b + c} %. Nach § 18 Abs. 6 GWB wird bei drei Unternehmen ab 50 % Marktbeherrschung vermutet.`,
      );
    const d = r.int(4, 5);
    const x = marktmacht([a, b, c, d]);
    return ex(
      `Marktanteile: A ${a} %, B ${b} %, C ${c} %, D ${d} %, der Rest verteilt sich auf viele kleine Anbieter. A will B übernehmen. Berechne den Marktanteil des neuen Unternehmens und den Anteil der drei größten Anbieter nach der Fusion.`,
      "Nach der Fusion addieren sich die Anteile von A und B. Grenzen der Vermutung: 40 % für ein, 50 % für drei, zwei Drittel für fünf Unternehmen.",
      [f("Anteil nach der Fusion", a + b, "%"), f("Anteil der drei größten", a + b + c + d, "%")],
      `${a} + ${b} = ${a + b} %: Die Grenze von 40 % ist ${a + b >= 40 ? "erreicht" : "nicht erreicht"}. Drei größte danach: ${a + b} + ${c} + ${d} = ${a + b + c + d} %, die Grenze von 50 % ist ${a + b + c + d >= 50 ? "erreicht" : "nicht erreicht"} (vorher ${fmt(x.cr3, 0)} %).`,
    );
  },
  emission: (r, level) => {
    const k1 = r.int(1, 3);
    const k2 = k1 * [2, 3, 4][r.int(0, 2)];
    const ziel = (k1 + k2) * r.int(6, 20);
    const x = emissionshandel(k1, k2, ziel);
    if (level === 1) {
      const preis = r.int(5, 16) * 10;
      const kosten1 = preis - r.int(1, 4) * 10;
      const kosten2 = preis + r.int(1, 6) * 10;
      const t = r.int(4, 20) * 10;
      return ex(
        `Ein CO₂-Zertifikat kostet ${preis} € je Tonne. Betrieb 1 kann ${t} t für ${kosten1} € je Tonne einsparen, Betrieb 2 müsste ${kosten2} € je Tonne zahlen. Betrieb 1 spart die Menge ein und verkauft die Zertifikate an Betrieb 2. Berechne den Vorteil jedes Betriebs.`,
        "Verkäufer: (Preis − Vermeidungskosten) · Menge; Käufer: (Vermeidungskosten − Preis) · Menge.",
        [f("Vorteil Betrieb 1", (preis - kosten1) * t, "Euro"), f("Vorteil Betrieb 2", (kosten2 - preis) * t, "Euro")],
        `(${preis} − ${kosten1}) · ${t} = ${num((preis - kosten1) * t)} €; (${kosten2} − ${preis}) · ${t} = ${num((kosten2 - preis) * t)} €.`,
      );
    }
    return ex(
      `Die Grenzvermeidungskosten (in € je Tonne) betragen ${k1 === 1 ? "" : `${k1} · `}x₁ im Betrieb 1 und ${k2} · x₂ im Betrieb 2. Zusammen müssen ${ziel} t eingespart werden. Berechne die kostengünstigste Aufteilung und den Zertifikatspreis.`,
      "Günstigste Aufteilung: Die Grenzvermeidungskosten beider Betriebe sind gleich, und x₁ + x₂ ergibt das Ziel. Der Zertifikatspreis entspricht diesen Grenzkosten.",
      [f("Einsparung Betrieb 1", x.v1, "t"), f("Einsparung Betrieb 2", x.v2, "t"), f("Zertifikatspreis", x.preis, "Euro/t")],
      `${k1 === 1 ? "" : `${k1} · `}x₁ = ${k2} · (${ziel} − x₁) führt zu x₁ = ${num(x.v1)} t und x₂ = ${num(x.v2)} t; Preis ${k2} · ${num(x.v2)} = ${num(x.preis)} €/t.`,
    );
  },
  hdi: (r, level) => {
    const l = r.int(50, 84);
    const s = r.int(4, 26) / 2;
    const e = r.int(8, 18);
    const gesund = (l - 20) / 65;
    const bildung = (s / 15 + e / 18) / 2;
    if (level === 1)
      return ex(
        `In einem Modellland beträgt die Lebenserwartung ${l} Jahre. Die Menschen haben im Schnitt ${num(s)} Schuljahre hinter sich, erwartet werden ${e} Schuljahre. Berechne den Gesundheits- und den Bildungsindex auf drei Dezimalstellen.`,
        "Gesundheitsindex = (Lebenserwartung − 20) / (85 − 20); Bildungsindex = Mittelwert aus (bisherige Schuljahre / 15) und (erwartete Schuljahre / 18).",
        [f("Gesundheitsindex", gesund, "3 Dezimalstellen", 3), f("Bildungsindex", bildung, "3 Dezimalstellen", 3)],
        `(${l} − 20) / 65 = ${fmt(gesund, 3)}; (${num(s)} / 15 + ${e} / 18) / 2 = ${fmt(bildung, 3)}.`,
      );
    const a = [r.int(60, 95), r.int(35, 90), r.int(45, 95)].map((x) => x / 100);
    const b = [r.int(60, 95), r.int(35, 90), r.int(45, 95)].map((x) => x / 100);
    const w = (x: number[]) => Math.cbrt(x[0] * x[1] * x[2]);
    const max = hdi(85, 15, 18, 75000).wert;
    return ex(
      `Teilindizes (Gesundheit, Bildung, Einkommen): Land A ${a.map((x) => fmt(x)).join("; ")}, Land B ${b.map((x) => fmt(x)).join("; ")}. Berechne den HDI beider Länder auf drei Dezimalstellen.`,
      "HDI = dritte Wurzel aus (Gesundheitsindex · Bildungsindex · Einkommensindex).",
      [f("HDI Land A", w(a), "3 Dezimalstellen", 3), f("HDI Land B", w(b), "3 Dezimalstellen", 3)],
      `A: ${fmt(w(a), 3)}; B: ${fmt(w(b), 3)}. Höchstwert ist ${fmt(max, 0)}. Weil multipliziert wird, lässt sich ein sehr schwacher Bereich nicht einfach ausgleichen.`,
    );
  },
  handel: (r, level) => {
    const x = r.int(14, 28) * 5;
    const m = r.int(20, 32) * 5;
    const tot = (x / m) * 100;
    if (level === 1)
      return ex(
        `Seit dem Basisjahr ist der Exportpreisindex eines Landes auf ${x} und der Importpreisindex auf ${m} gegangen. Berechne die Terms of Trade.`,
        "Terms of Trade = Exportpreisindex · 100 / Importpreisindex. Unter 100: Ein Export kauft weniger Importe als im Basisjahr.",
        [f("Terms of Trade", tot, "Index")],
        `${x} · 100 / ${m} = ${fmt(tot)}. Die Austauschverhältnisse haben sich ${tot < 100 ? "verschlechtert" : tot > 100 ? "verbessert" : "nicht verändert"}.`,
      );
    const kakao = r.int(15, 30) * 100;
    const masch = r.int(4, 12) * 10000;
    const v1 = masch / kakao;
    const v2 = (masch * (m / 100)) / (kakao * (x / 100));
    return ex(
      `Eine Tonne Kakao brachte im Basisjahr ${num(kakao)} $, eine Maschine kostete ${num(masch)} $. Heute liegt der Kakaopreis bei ${x} % und der Maschinenpreis bei ${m} % des Basisjahrs. Wie viele Tonnen Kakao kostete eine Maschine damals, wie viele heute?`,
      "Tonnen je Maschine = Maschinenpreis / Kakaopreis je Tonne; beide Preise vorher auf heute umrechnen.",
      [f("Tonnen im Basisjahr", v1, "t"), f("Tonnen heute", v2, "t")],
      `${num(masch)} / ${num(kakao)} = ${fmt(v1)} t; ${num((masch * m) / 100)} / ${num((kakao * x) / 100)} = ${fmt(v2)} t.`,
    );
  },
};

export const PRACTICE_KINDS = Object.keys(MAKERS) as PracticeKind[];
export const makeExercise = (kind: PracticeKind, rng: Rng, level: Level): Exercise => MAKERS[kind](rng, level);
