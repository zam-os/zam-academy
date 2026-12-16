import { describe, expect, it } from "vitest";
import * as w from "../src/wirtschaft";

const close = (actual: number, expected: number, digits = 2) => expect(actual).toBeCloseTo(expected, digits);

describe("rounding and number format", () => {
  it("rounds commercially, away from zero, and rejects impossible results", () => {
    expect([w.roundTo(2.675), w.roundTo(-2.675), w.roundTo(0.0005, 3), w.roundTo(-0.001)]).toEqual([2.68, -2.68, 0.001, 0]);
    expect(() => w.roundTo(1 / 0)).toThrow();
    expect([w.fmt(1234.5), w.fmt(-0.001), w.num(1500), w.num(-2.5)]).toEqual(["1.234,50", "0,00", "1.500", "−2,50"]);
  });
});

describe("Jahresabschluss (Merkhilfe BwR)", () => {
  it("moves the dividend into short-term debt", () => {
    const s = w.strukturbilanz({ anlagen: 3200, vorraete: 900, forderungen: 700, fluessig: 200, gezeichnet: 1000, ruecklagen: 900, bilanzgewinn: 400, ausschuettung: 300, pension: 500, langfristig: 1200 });
    expect(s).toEqual({ umlauf: 1800, gesamt: 5000, gewinnvortrag: 100, eigen: 2000, fkLang: 1700, fkKurz: 1300 });
  });
  it("links coverage ratio II and working capital", () => {
    const b = w.bilanzkennzahlen(3200, 1800, 2000, 1700);
    close(b.ekQuote, 40);
    close(b.deckung1, 62.5);
    close(b.deckung2, 115.625, 3);
    close(b.verschuldungsgrad, 150);
    expect(b.workingCapital).toBe(500);
    for (const lang of [0, 700, 1200, 2500]) {
      const x = w.bilanzkennzahlen(3200, 1800, 2000, lang);
      expect(x.deckung2 >= 100).toBe(x.workingCapital >= 0);
    }
  });
  it("computes liquidity, cash flow and the years to repay", () => {
    const l = w.liquiditaetsgrade(150, 600, 800, 1000);
    expect([l.l1, l.l2, l.l3]).toEqual([15, 75, 155]);
    expect(w.cashflowUndSchuldendauer({ jue: 240, afa: 310, rueck: 50, fk: 3000, anzahlungen: 100, fluessig: 200 })).toEqual({ cashflow: 600, netto: 2700, dynamisch: 4.5 });
  });
  it("makes the ROI equal to the return on total capital", () => {
    const r = w.rentabilitaeten(2000, 3000, 160, 120, 6000);
    close(r.ekr, 8);
    close(r.gkr, 5.6);
    close(r.roi, r.gkr, 9);
    close(r.umschlagGk, 1.2);
  });
  it("agrees with the leverage formula above, at and below the interest rate", () => {
    for (const [fk, gkr, zins] of [[40, 8, 5], [80, 8, 5], [80, 3, 5], [60, 5, 5]]) {
      const x = w.leverage(5000, fk, gkr, zins);
      close(x.ekr, gkr + ((gkr - zins) * x.fk) / x.ek, 9);
    }
    close(w.leverage(5000, 80, 3, 5).ekr, -5);
  });
});

describe("Finanzierung und Investition", () => {
  it("compares loan and leasing", () => {
    const x = w.leasingVergleich(200, 5, 6, 50, 10);
    expect([x.kredit[0].auszahlung, x.zinsenGesamt, x.aufwandKredit, x.aufwandLeasing, x.leasing[0]]).toEqual([52, 36, 236, 260, 60]);
    close(x.kredit[4].auszahlung, 42.4);
  });
  it("shortens the balance sheet by the factoring payout", () => {
    const x = w.factoringWirkung({ forderungen: 800, sperr: 20, fkKurz: 2000, bilanzsumme: 6000, ek: 1500, umsatz: 8000, gebuehr: 1.5, ersparnis: 80 });
    expect([x.auszahlung, x.sperrbetrag, x.bilanzsummeNeu, x.kosten, x.erfolg]).toEqual([640, 160, 5360, 120, -40]);
    close(x.quoteNeu, 27.99);
  });
  it("discounts later surpluses and treats the salvage value as the last one", () => {
    close(w.kapitalwert(100000, [40000, 45000, 35000], 6).wert, 7172.6, 0);
    expect(w.kapitalwert(100, [60, 60], 0).wert).toBe(20);
    close(w.kapitalwert(100, [50, 50], 5, 10).wert, w.kapitalwert(100, [50, 60], 5).wert, 9);
    expect(w.kapitalwert(100, [60, 60], 8).wert).toBeLessThan(w.kapitalwert(100, [60, 60], 4).wert);
  });
  it("follows the static formulas of the Merkhilfe", () => {
    const s = w.statisch(105000, 5, 30000, 8);
    expect([s.afa, s.zinsen, s.gewinn]).toEqual([21000, 4200, 4800]);
    close(s.rentabilitaet, 17.14);
    close(s.amortisation, 4.07);
  });
  it("raises the period capacity but not the total capacity (Lohmann-Ruchti)", () => {
    const { faktor, verlauf } = w.lohmannRuchti(20, 10, 4, 20);
    expect(faktor).toBe(1.6);
    expect(verlauf.slice(0, 3).map((v) => [v.bestand, v.kauf, v.kasse])).toEqual([[20, 5, 0], [25, 6, 2.5], [31, 8, 0]]);
    for (const v of verlauf) expect(v.restnutzung).toBeLessThanOrEqual(80);
    close(verlauf[19].bestand, 32, 0);
  });
});

describe("Marketing und Produktion", () => {
  it("weights points and maps the nine fields to three strategies", () => {
    close(w.scoring([40, 35, 25], [9, 6, 8]), 7.7);
    expect(w.normstrategie(90, 90).strategie).toContain("Wachstum");
    for (const [a, v] of [[90, 10], [50, 50], [10, 90]]) expect(w.normstrategie(a, v).strategie).toBe("Selektive Strategie");
    expect(w.normstrategie(10, 50).strategie).toContain("Desinvestition");
  });
  it("finds the vertex of the consumption function", () => {
    const x = w.verbrauch(0.02, 1.2, 42, 30);
    close(x.optimum, 30);
    close(x.v, 24);
    close(x.vMin, 24);
  });
  it("joins both cost terms at normal capacity", () => {
    const at = (menge: number) => w.zeitlicheAnpassung({ fix: 50000, kv: 50, normal: 2000, zuschlag: 12, menge });
    expect([at(2000).kosten, at(2400).kosten, at(2400).abschnitt2]).toEqual([150000, 174800, 26000]);
    expect(62 * 2000 + at(2400).abschnitt2).toBe(at(2000).kosten);
  });
  it("splits fixed costs into used, idle and remanent parts", () => {
    const x = w.quantitativeAnpassung(5, 400, 10000, 1200, 50);
    expect([x.benoetigt, x.still, x.nutzkosten, x.leerkosten, x.abgebaut, x.remanenz]).toEqual([3, 2, 30000, 20000, 10000, 10000]);
  });
  it("finds the critical quantity of two processes", () => {
    const x = w.verfahrensvergleich(40000, 45, 120000, 20, 3200);
    expect([x.kritisch, x.a, x.differenz]).toEqual([3200, 184000, 0]);
  });
});

describe("Controlling", () => {
  it("computes target costs and the target cost index", () => {
    const z = w.zielkosten(2400, 15, 2300);
    expect([z.gewinn, z.erlaubt, z.luecke]).toEqual([360, 2040, 260]);
    close(w.nutzenanteil([40, 35, 25], [80, 20, 10]), 41.5);
    close(w.zielkostenindex(41.5, 52), 0.798, 3);
  });
  it("uses the signs of the Merkhilfe for variances", () => {
    const x = w.plankosten(30000, 20, 1000, 900, 50000);
    expect([x.satz, x.verrechnet, x.soll, x.beschaeftigung, x.verbrauch, x.gesamt]).toEqual([50, 45000, 48000, -3000, -2000, -5000]);
    expect(w.plankosten(30000, 20, 1000, 1000, 50000).beschaeftigung).toBe(0);
    expect(w.plankosten(30000, 20, 1000, 1100, 50000).beschaeftigung).toBeGreaterThan(0);
  });
});

describe("VWL", () => {
  it("sums the multiplier rounds", () => {
    const x = w.multiplikator(10, 40);
    close(x.m, 1.67);
    close(x.gesamt, 16.67);
    expect(x.runden.slice(0, 2)).toEqual([10, 4]);
    close(x.runden[2], 1.6);
  });
  it("moves the debt ratio with interest, growth and primary balance", () => {
    close(w.schuldenpfad(65, 0, 5, -2.5 / 1.05, 1)[1], 64.29);
    expect(w.schuldenpfad(80, 3, 3, 0, 20)[20]).toBeCloseTo(80, 6);
    expect(w.schuldenpfad(80, 3, 4, 0, 20)[20]).toBeLessThan(80);
  });
  it("separates classical and Keynesian unemployment", () => {
    expect(w.arbeitsmarkt(100, 2, 0, 3, 20)).toEqual({ nachfrage: 60, angebot: 60, lohnGg: 20, ueberschuss: 0 });
    expect(w.arbeitsmarkt(100, 2, 0, 3, 24).ueberschuss).toBe(20);
    expect(w.arbeitsmarkt(80, 2, 0, 3, 20).ueberschuss).toBe(20);
    close(w.arbeitslosenquote(80, 920), 8);
  });
  it("divides growth factors for unit labour costs", () => {
    close(w.lohnstueckkosten(4, 1), 2.97);
    expect(w.lohnstueckkosten(3, 3)).toBe(0);
  });
  it("applies the thresholds of § 18 GWB inclusively", () => {
    expect(w.marktmacht([40, 5, 4])).toMatchObject({ einzeln: true, drei: false });
    expect(w.marktmacht([39, 6, 5])).toMatchObject({ einzeln: false, drei: true });
    expect(w.marktmacht([14, 14, 14, 13, 12])).toMatchObject({ drei: false, fuenf: true });
    expect(w.marktmacht([14, 13, 13, 13, 13]).fuenf).toBe(false);
  });
  it("equalises marginal abatement costs", () => {
    const x = w.emissionshandel(1, 4, 100);
    expect([x.v1, x.v2, x.preis, x.auflage, x.handel]).toEqual([80, 20, 80, 6250, 4000]);
    expect(w.emissionshandel(2, 2, 100).ersparnis).toBe(0);
  });
  it("uses the goalposts of the UNDP and the geometric mean", () => {
    close(w.hdi(85, 15, 18, 75000).wert, 1, 9);
    expect(w.hdi(20, 0, 0, 100).wert).toBe(0);
    expect(w.hdi(90, 20, 20, 200000).wert).toBeLessThanOrEqual(1);
    close(w.termsOfTrade(80, 110), 72.73);
  });
});
