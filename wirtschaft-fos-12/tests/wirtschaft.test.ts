import { describe, expect, it } from "vitest";
import {
  annuitaetFaktor,
  anschaffungskosten,
  bewertungHgb,
  bipRealUndWachstum,
  bipVerwendung,
  breakevenAnalyse,
  devisenmarktGleichgewicht,
  durchschnittswertVerfahren,
  einkommensquoten,
  ergebnisverwendungAG,
  fmt,
  geldschoepfung,
  kapitalerhoehungAG,
  kostenaufloesung,
  kostenBeiMenge,
  kostenvorteileRicardo,
  kritischeAuslastung,
  lineareAbschreibung,
  lorenzUndGini,
  makeOrBuy,
  mehrstufigerDB,
  nutzwert,
  personalPortfolioFeld,
  preisniveauUndInflation,
  statischeInvestition,
  tilgungsplanAnnuitaet,
  umverteilungEffekt,
  verhaltensgitterStil,
  wechselkursWirkung,
  zusatzauftragPruefen,
} from "../src/wirtschaft";

describe("BWL 12 models", () => {
  it("computes Anschaffungskosten and zeitanteilige lineare AfA", () => {
    const ak = anschaffungskosten(100000, 10, 2, 14300);
    expect(ak.zielpreis).toBe(90000);
    expect(ak.barpreis).toBe(88200);
    expect(ak.ak).toBe(102500);
    const afa = lineareAbschreibung(120000, 8, 6);
    expect(afa.jahresAfa).toBe(15000);
    expect(afa.zeitanteiligeAfa).toBe(7500);
    expect(afa.buchwertEnde).toBe(112500);
  });

  it("applies HGB valuation rules for Sach-AV, Finanz-AV and RHB", () => {
    expect(bewertungHgb("abnutzbar-av", 100000, 80000, 70000, false).bilanzansatz).toBe(80000);
    expect(bewertungHgb("abnutzbar-av", 100000, 80000, 70000, true).bilanzansatz).toBe(70000);
    expect(bewertungHgb("finanz-av", 80000, 65000, 92000, true)).toMatchObject({
      bilanzansatz: 80000,
      erfolgswirkung: 15000,
    });
    const rhb = durchschnittswertVerfahren(
      [
        { menge: 100, preis: 20 },
        { menge: 300, preis: 24 },
      ],
      150,
      21,
    );
    expect(rhb.durchschnittspreis).toBe(23);
    expect(rhb.bilanzwert).toBe(3150);
  });

  it("computes AG Ergebnisverwendung and EK vor/teilweise/vollständig", () => {
    const r = ergebnisverwendungAG({
      jahresueberschuss: 400000,
      verlustvortrag: 0,
      gewinnvortragAlt: 0,
      grundkapital: 1000000,
      kapitalruecklage: 20000,
      gesetzlicheRuecklageAlt: 60000,
      andereRuecklagenAlt: 50000,
      vorstandQuoteProzent: 50,
      dividendeJeAktie: 1.5,
      aktienAnzahl: 100000,
    });
    expect(r.einstellungGesetzlich).toBe(20000);
    expect(r.einstellungAndere).toBe(190000);
    expect(r.bilanzgewinn).toBe(190000);
    expect(r.ausschuettung).toBe(150000);
    expect(r.gewinnvortragNeu).toBe(40000);
    expect(r.ekVorVerwendung).toBe(1530000);
    expect(r.ekNachTeilweiser).toBe(1530000);
    expect(r.ekNachVollstaendiger).toBe(1380000);
  });

  it("computes Teilkostenrechnung: Aufspaltung, Break-even, Zusatzauftrag, Make-or-Buy, mehrstufiger DB", () => {
    expect(kostenaufloesung(1000, 65000, 1600, 80000)).toEqual({ kv: 25, kf: 40000 });
    expect(kostenBeiMenge(40000, 25, 2000).stueckGesamt).toBe(45);
    const bep = breakevenAnalyse(60, 35, 50000, 2500);
    expect(bep).toMatchObject({ dbStueck: 25, bepMenge: 2000, bepUmsatz: 120000, ergebnis: 12500, sicherheitsabstand: 20 });
    const z = zusatzauftragPruefen(30, 45000, 1500, 2000, 400, 42, 0);
    expect(z).toMatchObject({ kurzfristigePug: 30, langfristigePug: 60, ergebnisAenderung: 4800, annehmen: true });
    const mob = makeOrBuy(36000, 24, 42, 2500);
    expect(mob).toMatchObject({ kritischeMenge: 2000, kostenEigen: 96000, kostenFremd: 105000, vorteilEigen: 9000 });
    expect(nutzwert([6, 8, 9], [40, 35, 25])).toBe(7.45);
    const mdb = mehrstufigerDB(
      [
        { name: "A", menge: 1000, preis: 80, kv: 50, erzFix: 12000 },
        { name: "B", menge: 800, preis: 60, kv: 45, erzFix: 15000 },
      ],
      8000,
      10000,
    );
    expect(mdb.zeilen[0].db2).toBe(18000);
    expect(mdb.zeilen[1].db2).toBe(-3000);
    expect(mdb.db3).toBe(7000);
    expect(mdb.betriebsergebnis).toBe(-3000);
  });

  it("computes Investition, kritische Auslastung, Annuität und Kapitalerhöhung", () => {
    const inv = statischeInvestition({
      anschaffung: 120000,
      restwert: 20000,
      nutzungsdauer: 5,
      zinssatz: 6,
      sonstigeFix: 8000,
      kvStueck: 15,
      menge: 2000,
      stueckpreis: 45,
    });
    expect(inv).toMatchObject({ afa: 20000, durchschnittKapital: 70000, zinsen: 4200, gesamtkosten: 62200, gewinn: 27800, rentabilitaet: 45.71, amortisation: 2.09 });
    expect(kritischeAuslastung(32000, 18, 56000, 12)).toBe(4000);
    expect(annuitaetFaktor(100000, 5, 5)).toBe(23097.48);
    const plan = tilgungsplanAnnuitaet(100000, 5, 24000, 2);
    expect(plan[0]).toMatchObject({ zinsen: 5000, tilgung: 19000, restschuldEnde: 81000 });
    expect(plan[1].zinsen).toBe(4050);
    expect(kapitalerhoehungAG(400000, 100000, 45, 35)).toEqual({
      bezugsverhaeltnis: 4,
      mischkurs: 43,
      bezugsrecht: 2,
      emissionserloes: 3500000,
    });
  });

  it("classifies Personalportfolio and Verhaltensgitter", () => {
    expect(personalPortfolioFeld(8, 8).normstrategie).toBe("Ausbauen");
    expect(personalPortfolioFeld(3, 8).normstrategie).toBe("Aufbauen");
    expect(personalPortfolioFeld(8, 3).normstrategie).toBe("Ernten");
    expect(personalPortfolioFeld(3, 3).normstrategie).toBe("Abbauen");
    expect(verhaltensgitterStil(9, 9).code).toBe("9/9");
    expect(verhaltensgitterStil(9, 1).code).toBe("9/1");
    expect(verhaltensgitterStil(1, 9).code).toBe("1/9");
    expect(verhaltensgitterStil(1, 1).code).toBe("1/1");
  });
});

describe("VWL 12 models", () => {
  it("computes BIP, reales BIP, Lohnquote, Lorenz/Gini and Umverteilung", () => {
    expect(bipVerwendung(1900, 800, 750, 1600, 1550)).toEqual({
      aussenbeitrag: 50,
      bip: 3500,
      exportquote: 45.71,
    });
    expect(bipRealUndWachstum(3570, 106, 3400)).toMatchObject({
      bipReal: 3367.92,
      wachstumsrate: -0.94,
    });
    expect(einkommensquoten(2100, 900)).toEqual({
      volkseinkommen: 3000,
      lohnquote: 70,
      gewinnquote: 30,
    });
    expect(lorenzUndGini([20, 20, 20, 20, 20]).gini).toBe(0);
    expect(lorenzUndGini([10, 15, 20, 25, 30]).gini).toBe(0.2);
    expect(umverteilungEffekt(4000, 20, 20, 250)).toMatchObject({
      steuer: 800,
      sozial: 800,
      netto: 2650,
      abgabenquote: 40,
    });
  });

  it("computes Geldschöpfung, VPI/Inflation, Ricardo and Devisenmarkt", () => {
    const gs = geldschoepfung(1000, 10, 3);
    expect(gs).toMatchObject({
      multiplikator: 10,
      ersteMindestreserve: 100,
      ersteUeberschuss: 900,
      maxZusaetzlichesBuchgeld: 9000,
      maxGesamtGiralgeld: 10000,
    });
    expect(preisniveauUndInflation(1000, 1040, 1081.6, 2)).toMatchObject({
      vpiVorjahr: 104,
      vpiAktuell: 108.16,
      inflationsrate: 4,
      realzinsNaeherung: -2,
    });
    expect(kostenvorteileRicardo(3, 6, 6, 8)).toMatchObject({
      oppAGut1: 0.5,
      oppBGut1: 0.75,
      komparativGut1: "Land A",
      komparativGut2: "Land B",
    });
    expect(devisenmarktGleichgewicht(220, 100, 10, 100)).toEqual({ kurs: 1.15, menge: 105 });
    expect(wechselkursWirkung(1.08, 1.18, 2000, 11800)).toMatchObject({
      exportUsdAlt: 2160,
      exportUsdNeu: 2360,
      importEuroNeu: 10000,
      richtung: "Aufwertung des Euro",
    });
    expect(fmt(-42.5)).toBe("−42,50");
  });
});
