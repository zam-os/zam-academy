import { describe, expect, it } from "vitest";
import {
  andlerBestellmenge,
  bestellkostenTabelle,
  bilanzsummeNach,
  differenzKalkulation,
  ekEntwicklung,
  einstandspreis,
  elastizitaet,
  guvUkv,
  kalkulatorischeKosten,
  kostenabweichung,
  kurzfristigeErfolgsrechnung,
  lagerkennzahlen,
  marktgleichgewicht,
  maschinenstundensatz,
  money,
  nutzwert,
  opportunitaetskosten,
  preisgrenze,
  renten,
  roundTo,
  rueckwaertsKalkulation,
  ustBetraege,
  vorwaertsKalkulation,
  zahllast,
  zuschlagssatz,
} from "../src/wirtschaft";

describe("money and rounding", () => {
  it("rounds half cents commercially for both signs", () => {
    for (const [amount, rounded] of [
      [8.575, 8.58],
      [1.005, 1.01],
      [2.675, 2.68],
      [-8.575, -8.58],
      [-1.005, -1.01],
      [0.001, 0],
    ])
      expect(money(amount)).toBe(rounded);
  });
  it("rounds non-money sizes to the requested places", () => {
    expect(roundTo(316.2277, 2)).toBe(316.23);
    expect(roundTo(-2.0, 3)).toBe(-2);
    expect(roundTo(17.875, 2)).toBe(17.88);
  });
});

describe("BWL 2 – Beschaffung", () => {
  it("computes the Einstandspreis step by step", () => {
    expect(einstandspreis(10000, 10, 2, 200)).toEqual({
      zieleinkauf: 9000,
      bareinkauf: 8820,
      einstand: 9020,
    });
    expect(() => einstandspreis(-1, 10, 2, 0)).toThrow();
  });
  it("finds the Andler optimum and the tabular costs", () => {
    expect(andlerBestellmenge(2000, 50, 10, 20)).toBe(316.23);
    const [row] = bestellkostenTabelle(2000, 50, 10, 20, [300]);
    expect(row.bestellkosten).toBe(333.33);
    expect(row.lagerkosten).toBe(300);
    expect(row.gesamt).toBe(633.33);
  });
  it("keeps total costs minimal near the Andler optimum across a grid", () => {
    for (const bedarf of [1000, 2000, 5000])
      for (const bestell of [25, 50, 100])
        for (const einstand of [5, 10, 25])
          for (const satz of [10, 20, 30]) {
            const opt = andlerBestellmenge(bedarf, bestell, einstand, satz);
            const mengen = [opt * 0.5, opt, opt * 2].map((m) => Math.max(1, Math.round(m)));
            const rows = bestellkostenTabelle(bedarf, bestell, einstand, satz, mengen);
            const beiOpt = rows[1].gesamt;
            expect(beiOpt).toBeLessThanOrEqual(rows[0].gesamt + 1);
            expect(beiOpt).toBeLessThanOrEqual(rows[2].gesamt + 1);
          }
  });
  it("weights the Nutzwert and rejects bad weights", () => {
    expect(nutzwert([8, 6, 7], [40, 35, 25])).toBe(7.05);
    expect(() => nutzwert([8, 6], [50, 40])).toThrow();
    expect(() => nutzwert([8, 6, 7], [40, 35, 30])).toThrow();
  });
  it("computes the three Lagerkennzahlen", () => {
    expect(lagerkennzahlen(20000, 10000, 60000)).toEqual({
      durchschnitt: 15000,
      umschlag: 4,
      lagerdauer: 90,
    });
  });
});

describe("BWL 3 – Bilanz und GuV", () => {
  it("builds the GuV staffel correctly", () => {
    expect(
      guvUkv({
        umsatzerloese: 1000000,
        herstellungskosten: 600000,
        vertriebskosten: 80000,
        verwaltungskosten: 120000,
        sonstigeErtraege: 20000,
        sonstigeAufwendungen: 10000,
        finanzergebnis: -10000,
        steuern: 50000,
      }),
    ).toEqual({ brutto: 400000, betrieb: 210000, vorSteuern: 200000, jahresueberschuss: 150000 });
  });
  it("keeps the staffel identities across a grid", () => {
    for (const umsatz of [500000, 1000000, 2000000])
      for (const herstellung of [200000, 600000])
        for (const finanz of [-20000, 0, 10000]) {
          const r = guvUkv({
            umsatzerloese: umsatz,
            herstellungskosten: herstellung,
            vertriebskosten: 50000,
            verwaltungskosten: 80000,
            sonstigeErtraege: 10000,
            sonstigeAufwendungen: 5000,
            finanzergebnis: finanz,
            steuern: 30000,
          });
          expect(r.brutto).toBe(money(umsatz - herstellung));
          expect(r.vorSteuern).toBe(money(r.betrieb + finanz));
          expect(r.jahresueberschuss).toBe(money(r.vorSteuern - 30000));
        }
  });
  it("computes Umsatzsteuer, Zahllast and Bilanz changes", () => {
    expect(ustBetraege(1000, 19)).toEqual({ netto: 1000, ust: 190, brutto: 1190 });
    expect(ustBetraege(1000, 7).ust).toBe(70);
    expect(zahllast(30000, 22000)).toBe(8000);
    expect(zahllast(20000, 25000)).toBe(-5000);
    expect(bilanzsummeNach("mehrung", 30000, 600000)).toBe(630000);
    expect(bilanzsummeNach("minderung", 30000, 600000)).toBe(570000);
    expect(bilanzsummeNach("aktivtausch", 30000, 600000)).toBe(600000);
    expect(bilanzsummeNach("passivtausch", 30000, 600000)).toBe(600000);
    expect(ekEntwicklung(200000, 150000, 50000)).toBe(300000);
  });
});

describe("BWL 4 – Vollkostenrechnung", () => {
  it("computes kalkulatorische Kosten and Zuschlagssätze", () => {
    expect(kalkulatorischeKosten(100000, 10, 5)).toEqual({ kalkAfa: 10000, kalkZinsen: 2500 });
    expect(zuschlagssatz(20000, 100000)).toBe(20);
    expect(maschinenstundensatz([15000, 3600, 2000, 3000, 4000, 1000], 1600)).toBe(17.88);
    expect(kostenabweichung(22000, 20000)).toEqual({ abweichung: 2000, prozent: 10 });
    expect(
      kurzfristigeErfolgsrechnung({ umsatzerloese: 500000, bestandsveraenderung: 20000, gesamtkosten: 450000 }),
    ).toEqual({ gesamtleistung: 520000, betriebsergebnis: 70000 });
  });
  const k = {
    mek: 200, mgkSatz: 20, fek: 150, fgkSatz: 40, sekf: 20,
    vwGkSatz: 10, vtGkSatz: 5, sekv: 10, gewinnSatz: 20, skontoSatz: 2, rabattSatz: 10,
  };
  it("runs the Vorwärtskalkulation to the Listenpreis", () => {
    const r = vorwaertsKalkulation(k);
    expect(r.materialkosten).toBe(240);
    expect(r.fertigungskosten).toBe(210);
    expect(r.herstellkosten).toBe(470);
    expect(r.selbstkosten).toBe(550.5);
    expect(r.barverkaufspreis).toBe(660.6);
    expect(r.listenverkaufspreis).toBeGreaterThan(r.zielverkaufspreis);
    expect(r.zielverkaufspreis).toBeGreaterThan(r.barverkaufspreis);
  });
  it("round-trips Vorwärts- und Rückwärtskalkulation within rounding tolerance", () => {
    for (const mek of [100, 200, 350, 500]) {
      const eingabe = { ...k, mek };
      const vor = vorwaertsKalkulation(eingabe);
      const { mek: _ignored, ...ohne } = eingabe;
      void _ignored;
      const zurueck = rueckwaertsKalkulation(vor.listenverkaufspreis, ohne);
      expect(Math.abs(zurueck.materialeinzelkosten - mek)).toBeLessThan(1);
    }
  });
  it("computes the Differenzkalkulation Gewinn", () => {
    const vor = vorwaertsKalkulation(k);
    const r = differenzKalkulation(vor.listenverkaufspreis, vor.selbstkosten, 2, 10);
    expect(r.barverkaufspreis).toBe(660.6);
    expect(r.gewinn).toBe(110.1);
  });
});

describe("VWL – Märkte", () => {
  it("computes Opportunitätskosten und Elastizitäten", () => {
    expect(opportunitaetskosten([40, 60, 50], 0)).toBe(60);
    expect(opportunitaetskosten([40, 60, 50], 1)).toBe(50);
    expect(elastizitaet(-20, 10)).toBe(-2);
    expect(elastizitaet(-5, 10)).toBe(-0.5);
    expect(() => elastizitaet(5, 0)).toThrow();
  });
  it("finds equilibrium, rents and price-gap effects", () => {
    expect(marktgleichgewicht(100, 2, 20, 4)).toEqual({ preis: 20, menge: 60 });
    expect(renten(100, 2, 20, 4)).toEqual({ konsumentenrente: 900, produzentenrente: 450 });
    expect(preisgrenze(100, 2, 20, 4, 14)).toEqual({
      nachfrage: 72, angebot: 36, differenz: 36, art: "mangel",
    });
    expect(preisgrenze(100, 2, 20, 4, 26).art).toBe("ueberschuss");
    expect(preisgrenze(100, 2, 20, 4, 20).art).toBe("gleichgewicht");
  });
  it("computes rents from the unrounded equilibrium (non-integer case)", () => {
    // P* = 130/3, Q* = 230/3: rounding only the final result, not the inputs.
    expect(renten(120, 1, 10, 2)).toEqual({ konsumentenrente: 2938.89, produzentenrente: 1469.44 });
  });
  it("keeps Qd = Qs at equilibrium and rents positive across a grid", () => {
    for (const a of [80, 100, 150])
      for (const b of [1, 2, 4])
        for (const c of [10, 20, 40])
          for (const d of [1, 2, 4]) {
            if (a * d <= b * c) continue; // nur Märkte mit positiver Gleichgewichtsmenge
            const eq = marktgleichgewicht(a, b, c, d);
            const qd = a - b * eq.preis;
            const qs = -c + d * eq.preis;
            expect(Math.abs(qd - qs)).toBeLessThan(0.05);
            const r = renten(a, b, c, d);
            expect(r.konsumentenrente).toBeGreaterThan(0);
            expect(r.produzentenrente).toBeGreaterThan(0);
            const g = preisgrenze(a, b, c, d, eq.preis * 0.8);
            expect(g.art).toBe("mangel");
          }
  });
});
