import {
  andlerBestellmenge,
  bestellkostenTabelle,
  einstandspreis,
  fmt,
  guvUkv,
  kalkulatorischeKosten,
  marktgleichgewicht,
  maschinenstundensatz,
  nutzwert,
  preisgrenze,
  renten,
  roundTo,
  vorwaertsKalkulation,
  zuschlagssatz,
} from "./wirtschaft";
import { barSvg, labInput, labTable, twoLineSvg, type LabEvaluation, type LabGoal, type LabValues } from "./labs-helpers";
import { esc } from "./workshop";

export type BaseLabKind =
  | "abc"
  | "bezug"
  | "bestellmenge"
  | "lieferantnutzwert"
  | "guv"
  | "bab"
  | "maschine"
  | "kalkulation"
  | "nachfrage"
  | "markt"
  | "polypol"
  | "preisgrenze";

export const BASE_LAB_DEFAULTS: Record<BaseLabKind, LabValues> = {
  abc: { wert1: 70000, wert2: 25000, wert3: 5000, menge1: 100, menge2: 300, menge3: 600 },
  bezug: { liste: 10000, rabatt: 10, skonto: 2, bezug: 200 },
  bestellmenge: { bedarf: 2000, bestellkosten: 50, einstand: 10, lagersatz: 20, menge: 600 },
  lieferantnutzwert: { g1: 40, g2: 35, g3: 25, a1: 8, a2: 6, a3: 7, b1: 6, b2: 9, b3: 8 },
  guv: {
    umsatz: 1000000,
    herstellung: 600000,
    vertrieb: 80000,
    verwaltung: 120000,
    sonster: 20000,
    sonstauf: 10000,
    finanz: -10000,
    steuern: 50000,
  },
  bab: { mgk: 20000, mek: 100000, fgk: 45000, fek: 90000, vwgk: 15000, vtgk: 10000, hk: 200000 },
  maschine: {
    wbw: 120000,
    nd: 8,
    zins: 6,
    raum: 2000,
    energie: 3000,
    instand: 4000,
    sonst: 1000,
    stunden: 1600,
  },
  kalkulation: {
    mek: 200,
    mgks: 20,
    fek: 150,
    fgks: 40,
    sekf: 20,
    vwgks: 10,
    vtgks: 5,
    sekv: 10,
    gewinns: 20,
    skontos: 2,
    rabatts: 10,
  },
  nachfrage: { a: 100, b: 2, preis: 20 },
  markt: { a: 100, b: 2, c: 20, d: 4, preis: 20 },
  polypol: { p0: 20, q0: 100, delta: 5, preis: 22 },
  preisgrenze: { a: 100, b: 2, c: 20, d: 4, preis: 20 },
};

export const BASE_LAB_GOALS: Record<BaseLabKind, [LabGoal, LabGoal, LabGoal]> = {
  abc: [
    { id: "gut2-a", label: "Mache Gut 2 zum wertstärksten Werkstoff (Klasse A)." },
    { id: "dominanz-85", label: "Steigere den Wertanteil des größten Gutes auf mindestens 85 Prozent." },
    { id: "zwei-a", label: "Verteile die Werte so, dass zwei Werkstoffe zusammen unter 80 Prozent liegen (zwei A-Güter)." },
  ],
  bezug: [
    { id: "einstand-unter-8500", label: "Senke den Einstandspreis unter 8.500 Euro." },
    { id: "hohe-bezug", label: "Erhöhe die Bezugskosten so, dass der Einstandspreis über dem Listenpreis liegt." },
    { id: "skonto-300", label: "Erziele mindestens 300 Euro Skontoabzug." },
  ],
  bestellmenge: [
    { id: "nahe-optimum", label: "Wähle eine Bestellmenge innerhalb von ±20 Stück um das Andler-Optimum." },
    { id: "bestell-hoch", label: "Wähle eine kleine Menge, bei der die Bestellkosten über 600 Euro steigen." },
    { id: "optimum-400", label: "Verändere die Parameter so, dass das Andler-Optimum über 400 Stück steigt." },
  ],
  lieferantnutzwert: [
    { id: "a-siegt", label: "Lasse Lieferant A durch höhere Preisgewichtung an B vorbeiziehen." },
    { id: "esg-40", label: "Gewichte Lieferzeit/ESG mit mindestens 40 Prozent (Summe 100 Prozent)." },
    { id: "abstand-1", label: "Erziele mindestens 1,00 Punkt Vorsprung für einen Lieferanten." },
  ],
  guv: [
    { id: "brutto-500k", label: "Steigere das Bruttoergebnis vom Umsatz auf mindestens 500.000 Euro." },
    { id: "fehlbetrag", label: "Erzeuge einen Jahresfehlbetrag (< 0 Euro)." },
    { id: "finanz-pos", label: "Stelle ein positives Finanzergebnis ein, sodass das Ergebnis vor Steuern über dem Betriebsergebnis liegt." },
  ],
  bab: [
    { id: "mgk-unter-15", label: "Senke den Materialgemeinkostenzuschlag unter 15 Prozent." },
    { id: "fgk-ueber-70", label: "Steigere den Fertigungsgemeinkostenzuschlag auf mindestens 70 Prozent." },
    { id: "vw-vt-gleich", label: "Stelle Verwaltungs- und Vertriebszuschlag auf exakt denselben Prozentsatz." },
  ],
  maschine: [
    { id: "satz-unter-15", label: "Senke den Maschinenstundensatz durch höhere Auslastung unter 15 Euro." },
    { id: "satz-ueber-30", label: "Steigere den Maschinenstundensatz über 30 Euro." },
    { id: "afa-ueber-20k", label: "Erhöhe die kalkulatorische Abschreibung auf mindestens 20.000 Euro pro Jahr." },
  ],
  kalkulation: [
    { id: "liste-unter-650", label: "Senke den Listenverkaufspreis unter 650 Euro." },
    { id: "liste-ueber-900", label: "Steigere den Listenverkaufspreis über 900 Euro." },
    { id: "gewinn-ueber-150", label: "Erhöhe den absoluten Gewinnaufschlag (Barpreis − Selbstkosten) auf mindestens 150 Euro." },
  ],
  nachfrage: [
    { id: "prohibitiv", label: "Erreiche den Prohibitivpreis (nachgefragte Menge = 0 Stück)." },
    { id: "menge-80", label: "Steigere die nachgefragte Menge auf mindestens 80 Stück." },
    { id: "umsatz-1200", label: "Erziele einen Markterlös (Preis · Menge) von mindestens 1.250 Euro." },
  ],
  markt: [
    { id: "mangel", label: "Setze den Preis so, dass ein Nachfrageüberhang (Mangel) von mindestens 20 Stück entsteht." },
    { id: "ueberschuss", label: "Setze den Preis so, dass ein Angebotsüberhang (Überschuss) von mindestens 20 Stück entsteht." },
    { id: "kr-1200", label: "Erhöhe die Konsumentenrente im Gleichgewicht auf mindestens 1.200 Euro." },
  ],
  polypol: [
    { id: "abwanderung", label: "Überschreite den Preisspielraum vollständig (verbleibende Menge = 0 Stück)." },
    { id: "unter-p0", label: "Senke den eigenen Preis auf oder unter den Marktpreis P0 (Menge ≥ Q0)." },
    { id: "spielraum-10", label: "Vergrößere den Preisspielraum Δ auf mindestens 10 Euro." },
  ],
  preisgrenze: [
    { id: "hoechstpreis", label: "Setze einen bindenden Höchstpreis mit mindestens 30 Stück Mangel." },
    { id: "mindestpreis", label: "Setze einen bindenden Mindestpreis mit mindestens 30 Stück Überschuss." },
    { id: "eq-25", label: "Verschiebe Nachfrage oder Angebot so, dass der Gleichgewichtspreis auf mindestens 25 Euro steigt." },
  ],
};

export function baseLabControls(kind: BaseLabKind, d: LabValues): { controls: string; description: string } {
  const n = (k: string) => Number(d[k]);
  switch (kind) {
    case "abc":
      return {
        controls:
          labInput("wert1", "Wert Gut 1 (Euro)", n("wert1"), 0, 1000000) +
          labInput("wert2", "Wert Gut 2 (Euro)", n("wert2"), 0, 1000000) +
          labInput("wert3", "Wert Gut 3 (Euro)", n("wert3"), 0, 1000000) +
          labInput("menge1", "Menge Gut 1 (Stück)", n("menge1"), 0, 100000) +
          labInput("menge2", "Menge Gut 2 (Stück)", n("menge2"), 0, 100000) +
          labInput("menge3", "Menge Gut 3 (Stück)", n("menge3"), 0, 100000),
        description:
          "Drei Werkstoffe mit Jahresverbrauchswert und Menge. Beobachte live, wie sich Wertanteile, ABC-Klassen (A ≤ 80 %, B ≤ 95 %, C > 95 %) und Beschaffungsprinzip verschieben.",
      };
    case "bezug":
      return {
        controls:
          labInput("liste", "Listeneinkaufspreis (Euro)", n("liste"), 1, 1000000) +
          labInput("rabatt", "Rabatt (%)", n("rabatt"), 0, 90) +
          labInput("skonto", "Skonto (%)", n("skonto"), 0, 90) +
          labInput("bezug", "Bezugskosten (Euro)", n("bezug"), 0, 100000),
        description:
          "Einfache Bezugskalkulation: Liste − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = Einstandspreis.",
      };
    case "bestellmenge":
      return {
        controls:
          labInput("bedarf", "Jahresbedarf (Stück)", n("bedarf"), 1, 1000000) +
          labInput("bestellkosten", "Bestellkosten je Bestellung (Euro)", n("bestellkosten"), 1, 10000) +
          labInput("einstand", "Einstandspreis je Stück (Euro)", n("einstand"), 0.01, 10000) +
          labInput("lagersatz", "Lagerhaltungssatz (%)", n("lagersatz"), 1, 100) +
          labInput("menge", "Gewählte Bestellmenge (Stück)", n("menge"), 1, 100000),
        description:
          "Bestellkosten sinken mit größerer Bestellmenge, Lagerhaltungskosten steigen. Im Schnittpunkt liegt das Andler-Optimum mit den geringsten Gesamtkosten.",
      };
    case "lieferantnutzwert":
      return {
        controls:
          labInput("g1", "Gewicht Preis (%)", n("g1"), 0, 100) +
          labInput("g2", "Gewicht Qualität (%)", n("g2"), 0, 100) +
          labInput("g3", "Gewicht Lieferzeit/ESG (%)", n("g3"), 0, 100) +
          labInput("a1", "Lieferant A: Preis (0–10)", n("a1"), 0, 10) +
          labInput("a2", "Lieferant A: Qualität (0–10)", n("a2"), 0, 10) +
          labInput("a3", "Lieferant A: Lieferzeit/ESG (0–10)", n("a3"), 0, 10) +
          labInput("b1", "Lieferant B: Preis (0–10)", n("b1"), 0, 10) +
          labInput("b2", "Lieferant B: Qualität (0–10)", n("b2"), 0, 10) +
          labInput("b3", "Lieferant B: Lieferzeit/ESG (0–10)", n("b3"), 0, 10),
        description:
          "Lieferanten-Scoring-Modell mit ESG-Kriterien: Die drei Gewichte müssen genau 100 Prozent ergeben. Beobachte live den Gesamtnutzwert beider Angebote.",
      };
    case "guv":
      return {
        controls:
          labInput("umsatz", "Umsatzerlöse (Euro)", n("umsatz"), 0, 100000000) +
          labInput("herstellung", "Herstellungskosten (Euro)", n("herstellung"), 0, 100000000) +
          labInput("vertrieb", "Vertriebskosten (Euro)", n("vertrieb"), 0, 10000000) +
          labInput("verwaltung", "Verwaltungskosten (Euro)", n("verwaltung"), 0, 10000000) +
          labInput("sonster", "Sonstige Erträge (Euro)", n("sonster"), 0, 10000000) +
          labInput("sonstauf", "Sonstige Aufwendungen (Euro)", n("sonstauf"), 0, 10000000) +
          labInput("finanz", "Finanzergebnis (Euro)", n("finanz"), -10000000, 10000000) +
          labInput("steuern", "Steuern (Euro)", n("steuern"), 0, 10000000),
        description:
          "GuV im Umsatzkostenverfahren (Staffelform nach § 275 Abs. 3 HGB): Verfolge live Bruttoergebnis, Betriebsergebnis, Ergebnis vor Steuern und Jahresüberschuss.",
      };
    case "bab":
      return {
        controls:
          labInput("mgk", "Materialgemeinkosten (Euro)", n("mgk"), 0, 10000000) +
          labInput("mek", "Materialeinzelkosten (Euro)", n("mek"), 1, 10000000) +
          labInput("fgk", "Fertigungsgemeinkosten (Euro)", n("fgk"), 0, 10000000) +
          labInput("fek", "Fertigungseinzelkosten (Euro)", n("fek"), 1, 10000000) +
          labInput("vwgk", "Verwaltungsgemeinkosten (Euro)", n("vwgk"), 0, 10000000) +
          labInput("vtgk", "Vertriebsgemeinkosten (Euro)", n("vtgk"), 0, 10000000) +
          labInput("hk", "Herstellkosten (Euro)", n("hk"), 1, 10000000),
        description:
          "Betriebsabrechnungsbogen: Vergleiche die vier Hauptkostenstellen und prüfe live, wie Gemeinkosten und Bezugsgrößen die Zuschlagssätze bestimmen.",
      };
    case "maschine":
      return {
        controls:
          labInput("wbw", "Wiederbeschaffungswert (Euro)", n("wbw"), 1, 10000000) +
          labInput("nd", "Nutzungsdauer (Jahre)", n("nd"), 1, 50) +
          labInput("zins", "Kalk. Zinssatz (%)", n("zins"), 0, 30) +
          labInput("raum", "Raumkosten (Euro)", n("raum"), 0, 1000000) +
          labInput("energie", "Energiekosten (Euro)", n("energie"), 0, 1000000) +
          labInput("instand", "Instandhaltung (Euro)", n("instand"), 0, 1000000) +
          labInput("sonst", "Sonstige fixe Kosten (Euro)", n("sonst"), 0, 1000000) +
          labInput("stunden", "Maschinenlaufstunden", n("stunden"), 1, 100000),
        description:
          "Maschinenstundensatzrechnung: Beobachte die Kostenbausteine (kalk. AfA, kalk. Zinsen, laufende Maschinenkosten) und die Degression bei höherer Laufzeit.",
      };
    case "kalkulation":
      return {
        controls:
          labInput("mek", "MEK (Euro)", n("mek"), 0, 100000) +
          labInput("mgks", "MGK-Zuschlag (%)", n("mgks"), 0, 100) +
          labInput("fek", "FEK (Euro)", n("fek"), 0, 100000) +
          labInput("fgks", "FGK-Zuschlag (%)", n("fgks"), 0, 100) +
          labInput("sekf", "SEKF (Euro)", n("sekf"), 0, 100000) +
          labInput("vwgks", "VwGK-Zuschlag (%)", n("vwgks"), 0, 100) +
          labInput("vtgks", "VtGK-Zuschlag (%)", n("vtgks"), 0, 100) +
          labInput("sekv", "SEKV (Euro)", n("sekv"), 0, 100000) +
          labInput("gewinns", "Gewinnzuschlag (%)", n("gewinns"), 0, 100) +
          labInput("skontos", "Kundenskonto (%)", n("skontos"), 0, 90) +
          labInput("rabatts", "Kundenrabatt (%)", n("rabatts"), 0, 90),
        description:
          "Vollständige Angebotskalkulation (Vorwärtskalkulation): Verfolge den Preisaufbau von Material- und Herstellkosten über Selbstkosten bis zum Listenverkaufspreis.",
      };
    case "nachfrage":
      return {
        controls:
          labInput("a", "Sättigungsmenge a (Qd = a − b·P)", n("a"), 1, 1000) +
          labInput("b", "Steigung b", n("b"), 0.1, 50) +
          labInput("preis", "Preis P (Euro)", n("preis"), 0, 500),
        description:
          "Gesetz der Nachfrage: Beobachte live auf der Nachfragekurve, wie sich nachgefragte Menge und Markterlös (P · Q) bei Preisänderungen verhalten.",
      };
    case "markt":
      return {
        controls:
          labInput("a", "Nachfrage a (Qd = a − b·P)", n("a"), 1, 1000) +
          labInput("b", "Nachfrage b", n("b"), 0.1, 50) +
          labInput("c", "Angebot c (Qs = −c + d·P)", n("c"), 1, 1000) +
          labInput("d", "Angebot d", n("d"), 0.1, 50) +
          labInput("preis", "Testpreis P (Euro)", n("preis"), 0, 500),
        description:
          "Vollkommener Markt: Vergleiche Gleichgewichtspreis, Konsumenten- und Produzentenrente sowie Mangel oder Überschuss beim eingestellten Testpreis.",
      };
    case "polypol":
      return {
        controls:
          labInput("p0", "Marktpreis P0 (Euro)", n("p0"), 0.01, 500) +
          labInput("q0", "Menge bei P0 (Stück)", n("q0"), 1, 10000) +
          labInput("delta", "Preisspielraum Δ (Euro)", n("delta"), 0.1, 100) +
          labInput("preis", "Eigener Preis P (Euro)", n("preis"), 0, 500),
        description:
          "Unvollkommenes Polypol: Kundenpräferenzen schaffen einen monopolistischen Preisspielraum von P0 bis P0 + Δ. Prüfe live die verbleibende Absatzmenge.",
      };
    case "preisgrenze":
      return {
        controls:
          labInput("a", "Nachfrage a", n("a"), 1, 1000) +
          labInput("b", "Nachfrage b", n("b"), 0.1, 50) +
          labInput("c", "Angebot c", n("c"), 1, 1000) +
          labInput("d", "Angebot d", n("d"), 0.1, 50) +
          labInput("preis", "Staatlicher Preis (Euro)", n("preis"), 0, 500),
        description:
          "Staatliche Preisgrenze: Unter dem Gleichgewichtspreis entsteht ein Mangel (Höchstpreis), darüber ein Überschuss (Mindestpreis).",
      };
  }
}

export function evaluateBaseLab(kind: BaseLabKind, v: LabValues): LabEvaluation {
  const n = (k: string) => Number(v[k]);
  const reached: string[] = [];

  switch (kind) {
    case "abc": {
      const werte = [n("wert1"), n("wert2"), n("wert3")];
      const mengen = [n("menge1"), n("menge2"), n("menge3")];
      if (werte.some((w) => w < 0) || mengen.some((m) => m < 0) || werte.reduce((s, w) => s + w, 0) <= 0)
        throw new Error("Werte und Mengen prüfen.");
      const gesamt = werte.reduce((s, w) => s + w, 0);
      const gesamtMenge = mengen.reduce((s, m) => s + m, 0) || 1;
      const idx = [0, 1, 2].sort((x, y) => werte[y] - werte[x]);
      let kum = 0;
      const entries = idx.map((i) => {
        const anteil = (werte[i] / gesamt) * 100;
        kum += anteil;
        const klasse = kum <= 80 ? "A" : kum <= 95 ? "B" : "C";
        const prinzip = klasse === "A" ? "eher fertigungssynchron" : "eher auf Vorrat";
        return { gut: i + 1, wert: werte[i], anteil: roundTo(anteil, 1), mengePct: roundTo((mengen[i] / gesamtMenge) * 100, 1), klasse, prinzip };
      });
      if (entries[0].gut === 2 && entries[0].klasse === "A") reached.push("gut2-a");
      if (entries[0].anteil >= 85) reached.push("dominanz-85");
      if (entries.filter((e) => e.klasse === "A").length >= 2) reached.push("zwei-a");
      const svg = barSvg(
        "ABC-Wertanteile der Werkstoffe",
        entries.map((e) => ({
          label: `Gut ${e.gut} (Klasse ${e.klasse})`,
          value: e.anteil,
          display: `${fmt(e.anteil, 1)} % (${fmt(e.wert, 0)} €)`,
          accent: e.klasse === "A",
        })),
      );
      const html =
        labTable(
          ["Werkstoff", "Wert (€)", "Wertanteil (%)", "Mengenanteil (%)", "Klasse", "Prinzip"],
          entries.map((e) => [`Gut ${e.gut}`, e.wert, e.anteil, e.mengePct, e.klasse, e.prinzip]),
        ) +
        `<p>A-Güter binden viel Kapital und werden eher fertigungssynchron (Just-in-Time) beschafft, C-Güter eher auf Vorrat.</p>`;
      return { svg, html, reachedGoals: reached };
    }
    case "bezug": {
      const liste = n("liste"), rabatt = n("rabatt"), skonto = n("skonto"), bezug = n("bezug");
      const r = einstandspreis(liste, rabatt, skonto, bezug);
      const skontoBetrag = roundTo(r.zieleinkauf - r.bareinkauf, 2);
      if (r.einstand < 8500) reached.push("einstand-unter-8500");
      if (r.einstand > liste) reached.push("hohe-bezug");
      if (skontoBetrag >= 300) reached.push("skonto-300");
      const svg = barSvg("Stufen der einfachen Bezugskalkulation", [
        { label: "Listeneinkaufspreis", value: liste, display: `${fmt(liste)} €` },
        { label: "Zieleinkaufspreis", value: r.zieleinkauf, display: `${fmt(r.zieleinkauf)} €` },
        { label: "Bareinkaufspreis", value: r.bareinkauf, display: `${fmt(r.bareinkauf)} €` },
        { label: "Einstandspreis", value: r.einstand, display: `${fmt(r.einstand)} €`, accent: true },
      ]);
      const html = labTable(
        ["Stufe", "Betrag (€)"],
        [
          ["Listeneinkaufspreis", liste],
          ["− Rabatt = Zieleinkaufspreis", r.zieleinkauf],
          ["− Skonto = Bareinkaufspreis", r.bareinkauf],
          ["+ Bezugskosten = Einstandspreis", r.einstand],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "bestellmenge": {
      const bedarf = n("bedarf"), bk = n("bestellkosten"), ep = n("einstand"), ls = n("lagersatz"), menge = n("menge");
      const optimal = andlerBestellmenge(bedarf, bk, ep, ls);
      const [row] = bestellkostenTabelle(bedarf, bk, ep, ls, [menge]);
      const [optRow] = bestellkostenTabelle(bedarf, bk, ep, ls, [optimal]);
      if (Math.abs(menge - optimal) <= 20) reached.push("nahe-optimum");
      if (row.bestellkosten > 600) reached.push("bestell-hoch");
      if (optimal > 400) reached.push("optimum-400");
      // Build live SVG curve for Bestellkosten, Lagerkosten, Gesamtkosten
      const xMax = Math.max(optimal * 2.4, menge * 1.25, 200);
      const sampleCount = 28;
      const ptsTotal: Array<[number, number]> = [];
      const ptsBestell: Array<[number, number]> = [];
      const ptsLager: Array<[number, number]> = [];
      let yMax = Math.max(optRow.gesamt * 2.2, row.gesamt * 1.15, 100);
      for (let i = 1; i <= sampleCount; i++) {
        const q = (xMax * i) / sampleCount;
        const bCost = (bedarf / q) * bk;
        const lCost = (q / 2) * ep * (ls / 100);
        ptsBestell.push([q, bCost]);
        ptsLager.push([q, lCost]);
        ptsTotal.push([q, bCost + lCost]);
      }
      yMax = Math.min(yMax, optRow.gesamt * 3.5);
      const x0 = 64, x1 = 590, y0 = 186, y1 = 26;
      const px = (x: number) => x0 + (Math.max(0, Math.min(xMax, x)) / xMax) * (x1 - x0);
      const py = (y: number) => y0 - (Math.max(0, Math.min(yMax, y)) / yMax) * (y0 - y1);
      const poly = (pts: Array<[number, number]>) =>
        pts.filter(([, y]) => y <= yMax * 1.15).map(([x, y]) => `${px(x).toFixed(1)},${py(y).toFixed(1)}`).join(" ");
      const svg = `<svg class="lab-svg" viewBox="0 0 640 226" role="img" aria-label="Bestell-, Lager- und Gesamtkosten nach Bestellmenge">
        <rect x="0" y="0" width="640" height="226" rx="9" fill="var(--surface)" stroke="var(--line)"/>
        <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="var(--muted)" stroke-width="1.4"/>
        <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="var(--muted)" stroke-width="1.4"/>
        <text x="${x1}" y="206" text-anchor="end" font-size="10.5" fill="var(--muted)">Bestellmenge (Stück)</text>
        <text x="${x0 + 4}" y="19" font-size="10.5" fill="var(--muted)">Kosten (€/Jahr)</text>
        <polyline points="${poly(ptsLager)}" fill="none" stroke="var(--accent)" stroke-width="2.1"/>
        <polyline points="${poly(ptsBestell)}" fill="none" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="2"/>
        <polyline points="${poly(ptsTotal)}" fill="none" stroke="var(--stage-accent)" stroke-width="2.6"/>
        <line x1="${px(menge)}" y1="${y1}" x2="${px(menge)}" y2="${y0}" stroke="var(--focus)" stroke-dasharray="4 3" stroke-width="1.6"/>
        <text x="${Math.min(x1 - 110, Math.max(x0 + 6, px(menge) + 6))}" y="${y1 + 14}" font-size="10" font-weight="700" fill="var(--focus)" paint-order="stroke" stroke="var(--surface)" stroke-width="4">Menge ${fmt(menge, 0)}</text>
        <circle cx="${px(optimal)}" cy="${py(optRow.gesamt)}" r="5" fill="var(--stage-accent)" stroke="var(--surface)" stroke-width="1.5"/>
        <text x="${Math.min(x1 - 125, Math.max(x0 + 8, px(optimal) + 8))}" y="${Math.max(40, py(optRow.gesamt) - 10)}" font-size="10.5" font-weight="700" fill="var(--green)" paint-order="stroke" stroke="var(--surface)" stroke-width="4">Optimum ${fmt(optimal, 1)} St.</text>
      </svg>`;
      const html =
        `<p>Andler-Optimum: <strong>${fmt(optimal)} Stück</strong> (Gesamtkosten ${fmt(optRow.gesamt)} €). Bei ${fmt(menge, 0)} Stück: Gesamtkosten <strong>${fmt(row.gesamt)} €</strong>.</p>` +
        labTable(
          ["Bestellmenge", "Bestellkosten (€)", "Lagerkosten (€)", "Gesamtkosten (€)"],
          [[row.menge, row.bestellkosten, row.lagerkosten, row.gesamt]],
        );
      return { svg, html, reachedGoals: reached };
    }
    case "lieferantnutzwert": {
      const g = [n("g1"), n("g2"), n("g3")];
      const a = nutzwert([n("a1"), n("a2"), n("a3")], g);
      const b = nutzwert([n("b1"), n("b2"), n("b3")], g);
      if (a > b) reached.push("a-siegt");
      if (g[2] >= 40) reached.push("esg-40");
      if (Math.abs(a - b) >= 1) reached.push("abstand-1");
      const rang = a === b ? "Gleichstand" : a > b ? "Lieferant A führt" : "Lieferant B führt";
      const svg = barSvg("Nutzwertvergleich der Lieferanten", [
        { label: "Lieferant A", value: a, display: `${fmt(a)} Pkt.`, accent: a >= b },
        { label: "Lieferant B", value: b, display: `${fmt(b)} Pkt.`, accent: b > a },
      ]);
      const html =
        `<p><strong>${esc(rang)}</strong> (Abstand ${fmt(Math.abs(a - b))} Punkte).</p>` +
        labTable(["Lieferant", "Nutzwert (Punkte)"], [["Lieferant A", a], ["Lieferant B", b]]);
      return { svg, html, reachedGoals: reached };
    }
    case "guv": {
      const r = guvUkv({
        umsatzerloese: n("umsatz"),
        herstellungskosten: n("herstellung"),
        vertriebskosten: n("vertrieb"),
        verwaltungskosten: n("verwaltung"),
        sonstigeErtraege: n("sonster"),
        sonstigeAufwendungen: n("sonstauf"),
        finanzergebnis: n("finanz"),
        steuern: n("steuern"),
      });
      if (r.brutto >= 500000) reached.push("brutto-500k");
      if (r.jahresueberschuss < 0) reached.push("fehlbetrag");
      if (n("finanz") > 0 && r.vorSteuern > r.betrieb) reached.push("finanz-pos");
      const svg = barSvg("Ergebnisstaffel im Umsatzkostenverfahren", [
        { label: "Bruttoergebnis", value: r.brutto, display: `${fmt(r.brutto)} €`, negative: r.brutto < 0 },
        { label: "Betriebsergebnis", value: r.betrieb, display: `${fmt(r.betrieb)} €`, negative: r.betrieb < 0 },
        { label: "Ergebnis vor Steuern", value: r.vorSteuern, display: `${fmt(r.vorSteuern)} €`, negative: r.vorSteuern < 0 },
        { label: "Jahresergebnis", value: r.jahresueberschuss, display: `${fmt(r.jahresueberschuss)} €`, accent: r.jahresueberschuss >= 0, negative: r.jahresueberschuss < 0 },
      ]);
      const html = labTable(
        ["Stufe (UKV § 275 HGB)", "Betrag (€)"],
        [
          ["Bruttoergebnis vom Umsatz", r.brutto],
          ["Betriebsergebnis", r.betrieb],
          ["Ergebnis vor Steuern", r.vorSteuern],
          ["Jahresüberschuss / Jahresfehlbetrag", r.jahresueberschuss],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "bab": {
      const m = zuschlagssatz(n("mgk"), n("mek"));
      const f = zuschlagssatz(n("fgk"), n("fek"));
      const vw = zuschlagssatz(n("vwgk"), n("hk"));
      const vt = zuschlagssatz(n("vtgk"), n("hk"));
      if (m < 15) reached.push("mgk-unter-15");
      if (f >= 70) reached.push("fgk-ueber-70");
      if (Math.abs(vw - vt) < 0.01) reached.push("vw-vt-gleich");
      const svg = barSvg("Gemeinkostenzuschlagssätze im BAB", [
        { label: "Material (MGK / MEK)", value: m, display: `${fmt(m)} %` },
        { label: "Fertigung (FGK / FEK)", value: f, display: `${fmt(f)} %`, accent: true },
        { label: "Verwaltung (VwGK / HK)", value: vw, display: `${fmt(vw)} %` },
        { label: "Vertrieb (VtGK / HK)", value: vt, display: `${fmt(vt)} %` },
      ]);
      const html = labTable(
        ["Kostenstelle", "Zuschlagssatz (%)"],
        [
          ["Material (MGK / MEK)", m],
          ["Fertigung (FGK / FEK)", f],
          ["Verwaltung (VwGK / HK)", vw],
          ["Vertrieb (VtGK / HK)", vt],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "maschine": {
      const kalk = kalkulatorischeKosten(n("wbw"), Math.round(n("nd")), n("zins"));
      const laufend = roundTo(n("raum") + n("energie") + n("instand") + n("sonst"), 2);
      const kosten = [kalk.kalkAfa, kalk.kalkZinsen, n("raum"), n("energie"), n("instand"), n("sonst")];
      const summe = roundTo(kosten.reduce((s, k) => s + k, 0), 2);
      const satz = maschinenstundensatz(kosten, n("stunden"));
      if (satz < 15) reached.push("satz-unter-15");
      if (satz > 30) reached.push("satz-ueber-30");
      if (kalk.kalkAfa >= 20000) reached.push("afa-ueber-20k");
      const svg = barSvg("Zusammensetzung der Maschinenkosten", [
        { label: "Kalk. Abschreibung", value: kalk.kalkAfa, display: `${fmt(kalk.kalkAfa)} €` },
        { label: "Kalk. Zinsen", value: kalk.kalkZinsen, display: `${fmt(kalk.kalkZinsen)} €` },
        { label: "Raum/Energie/Wartung", value: laufend, display: `${fmt(laufend)} €` },
        { label: "Maschinenkosten ges.", value: summe, display: `${fmt(summe)} €`, accent: true },
      ]);
      const html =
        `<p>Maschinenkosten gesamt: <strong>${fmt(summe)} €</strong> · Maschinenstundensatz bei ${fmt(n("stunden"), 0)} Std.: <strong>${fmt(satz)} €/Std.</strong></p>` +
        labTable(
          ["Baustein", "Betrag (€)"],
          [
            ["Kalkulatorische Abschreibung (WBW / ND)", kalk.kalkAfa],
            ["Kalkulatorische Zinsen (Ø Kapital · i)", kalk.kalkZinsen],
            ["Übrige Maschinenkosten", laufend],
            ["Maschinenstundensatz je Laufstunde", satz],
          ],
        );
      return { svg, html, reachedGoals: reached };
    }
    case "kalkulation": {
      const r = vorwaertsKalkulation({
        mek: n("mek"),
        mgkSatz: n("mgks"),
        fek: n("fek"),
        fgkSatz: n("fgks"),
        sekf: n("sekf"),
        vwGkSatz: n("vwgks"),
        vtGkSatz: n("vtgks"),
        sekv: n("sekv"),
        gewinnSatz: n("gewinns"),
        skontoSatz: n("skontos"),
        rabattSatz: n("rabatts"),
      });
      const gewinnBetrag = roundTo(r.barverkaufspreis - r.selbstkosten, 2);
      if (r.listenverkaufspreis < 650) reached.push("liste-unter-650");
      if (r.listenverkaufspreis > 900) reached.push("liste-ueber-900");
      if (gewinnBetrag >= 150) reached.push("gewinn-ueber-150");
      const svg = barSvg("Preisaufbau der Angebotskalkulation", [
        { label: "Herstellkosten", value: r.herstellkosten, display: `${fmt(r.herstellkosten)} €` },
        { label: "Selbstkosten", value: r.selbstkosten, display: `${fmt(r.selbstkosten)} €` },
        { label: "Barverkaufspreis", value: r.barverkaufspreis, display: `${fmt(r.barverkaufspreis)} €` },
        { label: "Listenverkaufspreis", value: r.listenverkaufspreis, display: `${fmt(r.listenverkaufspreis)} €`, accent: true },
      ]);
      const html = labTable(
        ["Kalkulationsstufe", "Betrag (€)"],
        [
          ["Materialkosten", r.materialkosten],
          ["Fertigungskosten", r.fertigungskosten],
          ["Herstellkosten", r.herstellkosten],
          ["Selbstkosten", r.selbstkosten],
          ["Barverkaufspreis (Gewinn: " + fmt(gewinnBetrag) + " €)", r.barverkaufspreis],
          ["Zielverkaufspreis", r.zielverkaufspreis],
          ["Listenverkaufspreis (Angebotspreis)", r.listenverkaufspreis],
        ],
      );
      return { svg, html, reachedGoals: reached };
    }
    case "nachfrage": {
      const a = n("a"), b = n("b"), p = n("preis");
      if (a <= 0 || b <= 0 || p < 0) throw new Error("Parameter a, b und Preis prüfen.");
      const menge = roundTo(Math.max(0, a - b * p), 2);
      const erloes = roundTo(p * menge, 2);
      const pMax = a / b;
      if (menge === 0) reached.push("prohibitiv");
      if (menge >= 80) reached.push("menge-80");
      if (erloes >= 1250) reached.push("umsatz-1200");
      const svg = twoLineSvg({
        aria: "Lineare Nachfragekurve",
        xMax: Math.max(a * 1.1, 10),
        yMax: Math.max(pMax * 1.15, p * 1.1, 10),
        xLabel: "Nachgefragte Menge Q (Stück)",
        yLabel: "Preis P (€)",
        line1: { label: "Nachfrage Qd", y0: pMax, yEnd: 0, color: "var(--accent)" },
        markerX: menge,
        markerY: p,
        markerLabel: `P = ${fmt(p, 1)} € · Q = ${fmt(menge, 0)}`,
      });
      const rows = [0.5, 0.75, 1, 1.25, 1.5].map((f) => {
        const pp = roundTo(p * f, 2);
        const qq = roundTo(Math.max(0, a - b * pp), 2);
        return [pp, qq, roundTo(pp * qq, 2)];
      });
      const html =
        `<p>Bei <strong>${fmt(p)} €</strong> werden <strong>${fmt(menge)} Stück</strong> nachgefragt (Markterlös ${fmt(erloes)} €, Prohibitivpreis ${fmt(pMax)} €).</p>` +
        labTable(["Preis (€)", "Menge (Stück)", "Erlös (€)"], rows);
      return { svg, html, reachedGoals: reached };
    }
    case "markt": {
      const a = n("a"), b = n("b"), c = n("c"), d = n("d"), p = n("preis");
      const eq = marktgleichgewicht(a, b, c, d);
      const r = renten(a, b, c, d);
      const g = preisgrenze(a, b, c, d, p);
      if (g.art === "mangel" && g.differenz >= 20) reached.push("mangel");
      if (g.art === "ueberschuss" && g.differenz >= 20) reached.push("ueberschuss");
      if (r.konsumentenrente >= 1200) reached.push("kr-1200");
      const pMax = a / b;
      const pMin = c / d;
      const xMax = Math.max(a, eq.menge * 1.6, g.angebot * 1.15, 10);
      const yMax = Math.max(pMax * 1.1, p * 1.15, (xMax + c) / d, 10);
      const svg = twoLineSvg({
        aria: "Marktmodell mit Angebot, Nachfrage und Testpreis",
        xMax,
        yMax,
        xLabel: "Menge Q (Stück)",
        yLabel: "Preis P (€)",
        line1: { label: "Nachfrage", y0: pMax, yEnd: Math.max(0, (a - xMax) / b), color: "var(--accent)" },
        line2: { label: "Angebot", y0: pMin, yEnd: (xMax + c) / d, color: "var(--stage-accent)" },
        markerX: eq.menge,
        markerY: eq.preis,
        markerLabel: `P* = ${fmt(eq.preis, 1)} € · Q* = ${fmt(eq.menge, 0)}`,
        horizontalY: p,
        horizontalLabel: `Testpreis ${fmt(p, 1)} €`,
      });
      const lage =
        g.art === "mangel"
          ? "Mangel (Nachfrage übersteigt Angebot)"
          : g.art === "ueberschuss"
            ? "Überschuss (Angebot übersteigt Nachfrage)"
            : "Marktgleichgewicht";
      const html =
        `<p>Gleichgewicht: <strong>${fmt(eq.preis)} €</strong> bei <strong>${fmt(eq.menge)} Stück</strong>. Bei ${fmt(p)} €: ${esc(lage)} (Differenz ${fmt(g.differenz)} Stück).</p>` +
        labTable(
          ["Kennzahl", "Wert"],
          [
            ["Konsumentenrente (€)", r.konsumentenrente],
            ["Produzentenrente (€)", r.produzentenrente],
            ["Nachfrage beim Testpreis (Stück)", g.nachfrage],
            ["Angebot beim Testpreis (Stück)", g.angebot],
          ],
        );
      return { svg, html, reachedGoals: reached };
    }
    case "polypol": {
      const p0 = n("p0"), q0 = n("q0"), delta = n("delta"), p = n("preis");
      if (p0 <= 0 || q0 <= 0 || delta <= 0 || p < 0) throw new Error("Parameter für das Polypol prüfen.");
      const menge = p <= p0 ? q0 : roundTo(Math.max(0, q0 * (1 - (p - p0) / delta)), 2);
      const erloes = roundTo(p * menge, 2);
      if (menge === 0) reached.push("abwanderung");
      if (p <= p0) reached.push("unter-p0");
      if (delta >= 10) reached.push("spielraum-10");
      const svg = twoLineSvg({
        aria: "Individuelle Nachfrage im monopolistischen Preisspielraum",
        xMax: q0 * 1.25,
        yMax: Math.max((p0 + delta) * 1.2, p * 1.1, 10),
        xLabel: "Verbleibende Menge Q (Stück)",
        yLabel: "Eigener Preis P (€)",
        line1: { label: "Spielraum P0 bis P0+Δ", y0: p0 + delta, yEnd: Math.max(0, p0 + delta - (delta / q0) * (q0 * 1.25)), color: "var(--stage-accent)" },
        markerX: menge,
        markerY: p,
        markerLabel: `P = ${fmt(p, 1)} € · Q = ${fmt(menge, 0)}`,
        horizontalY: p0,
        horizontalLabel: `Marktpreis P0 = ${fmt(p0, 1)} €`,
      });
      const spielraum = p <= p0 + delta;
      const html =
        `<p>Beim eigenen Preis <strong>${fmt(p)} €</strong> verbleiben <strong>${fmt(menge)} Stück</strong> (Erlös ${fmt(erloes)} €). ${
          spielraum
            ? "Der Preis liegt innerhalb des monopolistischen Preisspielraums."
            : "Der Preis liegt über dem Spielraum – die Kunden wandern ab."
        }</p>` +
        labTable(
          ["Größe", "Wert"],
          [
            ["Marktpreis P0 (€)", p0],
            ["Obergrenze P0 + Δ (€)", roundTo(p0 + delta, 2)],
            ["Verbleibende Menge (Stück)", menge],
            ["Umsatz beim eigenen Preis (€)", erloes],
          ],
        );
      return { svg, html, reachedGoals: reached };
    }
    case "preisgrenze": {
      const a = n("a"), b = n("b"), c = n("c"), d = n("d"), p = n("preis");
      const eq = marktgleichgewicht(a, b, c, d);
      const g = preisgrenze(a, b, c, d, p);
      if (p < eq.preis && g.differenz >= 30) reached.push("hoechstpreis");
      if (p > eq.preis && g.differenz >= 30) reached.push("mindestpreis");
      if (eq.preis >= 25) reached.push("eq-25");
      const pMax = a / b;
      const pMin = c / d;
      const xMax = Math.max(a, eq.menge * 1.6, g.angebot * 1.15, 10);
      const yMax = Math.max(pMax * 1.1, p * 1.15, (xMax + c) / d, 10);
      const art =
        p < eq.preis
          ? "Höchstpreis (unter Gleichgewicht): Mangel"
          : p > eq.preis
            ? "Mindestpreis (über Gleichgewicht): Überschuss"
            : "Gleichgewichtspreis (kein Eingriffseffekt)";
      const svg = twoLineSvg({
        aria: "Staatliche Preisgrenze im Marktmodell",
        xMax,
        yMax,
        xLabel: "Menge Q (Stück)",
        yLabel: "Preis P (€)",
        line1: { label: "Nachfrage", y0: pMax, yEnd: Math.max(0, (a - xMax) / b), color: "var(--accent)" },
        line2: { label: "Angebot", y0: pMin, yEnd: (xMax + c) / d, color: "var(--stage-accent)" },
        markerX: eq.menge,
        markerY: eq.preis,
        markerLabel: `P* = ${fmt(eq.preis, 1)} €`,
        horizontalY: p,
        horizontalLabel: `Staatl. Preis ${fmt(p, 1)} € (${g.art === "gleichgewicht" ? "kein Effekt" : `${fmt(g.differenz, 0)} St.`})`,
      });
      const html =
        `<p>Gleichgewichtspreis <strong>${fmt(eq.preis)} €</strong>. ${esc(art)}.</p>` +
        labTable(
          ["Kennzahl", "Wert (Stück)"],
          [
            ["Nachgefragte Menge", g.nachfrage],
            ["Angebotene Menge", g.angebot],
            ["Mangel / Überschuss", g.differenz],
          ],
        );
      return { svg, html, reachedGoals: reached };
    }
  }
}
