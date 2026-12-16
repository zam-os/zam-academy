import { barSvg, columnSvg, gridSvg, plotSvg } from "./labs-svg";
import { control as c, goals, hit, sample, type Lab } from "./labs-model";
import {
  bilanzkennzahlen,
  cashflowUndSchuldendauer,
  factoringWirkung,
  fmt,
  kapitalwert,
  leasingVergleich,
  leverage,
  liquiditaetsgrade,
  lohmannRuchti,
  normstrategie,
  nutzenanteil,
  plankosten,
  quantitativeAnpassung,
  rentabilitaeten,
  scoring,
  strukturbilanz,
  verbrauch,
  verfahrensvergleich,
  zeitlicheAnpassung,
  zielkosten,
  zielkostenindex,
} from "./wirtschaft";

const T = (x: number) => `${fmt(x, 0)} T€`;
const E = (x: number, p = 2) => `${fmt(x, p)} €`;
const P = (x: number, p = 1) => `${fmt(x, p)} %`;

export const BWL_LABS = {
  struktur: {
    title: "Aus dem Jahresabschluss wird die Strukturbilanz",
    description:
      "Die Isarwerk AG hat 400 T€ Bilanzgewinn. Entscheide über die Ausschüttung und verschiebe die Posten. Die Dividende ist bald fällig und zählt zum kurzfristigen Fremdkapital; die Kredite gleichen die Bilanz aus.",
    controls: [
      c("aus", "Ausschüttung", 300, 0, 400, 20, "T€"),
      c("rueck", "Gewinnrücklagen", 900, 400, 1600, 50, "T€"),
      c("pension", "Pensionsrückstellungen", 500, 200, 900, 50, "T€"),
      c("lang", "Langfristige Kredite", 1200, 600, 1800, 50, "T€"),
    ],
    goals: goals(
      ["einbehalten", "Behalte den ganzen Bilanzgewinn im Unternehmen."],
      ["ek-halb", "Erreiche mindestens 50 % Eigenkapitalquote."],
      ["kurz-klein", "Drücke das kurzfristige Fremdkapital unter 600 T€."],
    ),
    evaluate: (n) => {
      // The dividend is short-term debt, so long-term loans end where it begins.
      const platz = 5000 - 1400 - n("rueck") - n("pension");
      const lang = Math.min(n("lang"), platz);
      const s = strukturbilanz({
        anlagen: 3200,
        vorraete: 900,
        forderungen: 700,
        fluessig: 200,
        gezeichnet: 1000,
        ruecklagen: n("rueck"),
        bilanzgewinn: 400,
        ausschuettung: n("aus"),
        pension: n("pension"),
        langfristig: lang,
      });
      const quote = (s.eigen / s.gesamt) * 100;
      return {
        svg: columnSvg("Strukturbilanz mit Aktiva und Passiva", [
          { title: "Aktiva (T€)", parts: [{ label: "Umlaufvermögen", value: s.umlauf }, { label: "Anlagevermögen", value: 3200, strong: true }] },
          { title: "Passiva (T€)", parts: [{ label: "FK kurzfristig", value: s.fkKurz }, { label: "FK langfristig", value: s.fkLang }, { label: "Eigenkapital", value: s.eigen, strong: true }] },
        ]),
        rows: [
          ["Eigenkapital", T(s.eigen)],
          ["Fremdkapital langfristig", T(s.fkLang)],
          ["Fremdkapital kurzfristig", T(s.fkKurz)],
          ["Eigenkapitalquote", P(quote)],
        ],
        note: `Gewinnvortrag nach der Ausschüttung: ${T(s.gewinnvortrag)}. Er bleibt im Eigenkapital.${lang < n("lang") ? ` Mehr als ${T(platz)} Kredite passen nicht in die Bilanzsumme von 5.000 T€; gerechnet wird mit diesem Betrag.` : ""}`,
        reached: hit({ einbehalten: n("aus") === 0, "ek-halb": quote >= 50, "kurz-klein": s.fkKurz < 600 }),
      };
    },
  },
  bilanz: {
    title: "Ist das Anlagevermögen langfristig finanziert?",
    description: "Verschiebe Vermögen und Kapital. Das kurzfristige Fremdkapital ergibt sich als Rest der Bilanzsumme.",
    controls: [
      c("av", "Anlagevermögen", 3600, 1500, 5000, 100, "T€"),
      c("uv", "Umlaufvermögen", 2400, 1000, 4000, 100, "T€"),
      c("ek", "Eigenkapital", 1500, 500, 2200, 100, "T€"),
      c("lang", "Langfristiges Fremdkapital", 1500, 0, 2500, 100, "T€"),
    ],
    goals: goals(
      ["regel", "Erfülle die goldene Bilanzregel: Deckungsgrad II mindestens 100 %."],
      ["quote", "Erreiche mindestens 35 % Eigenkapitalquote."],
      ["wc", "Baue ein Working Capital von mindestens 800 T€ auf."],
    ),
    evaluate: (n) => {
      const av = n("av");
      const uv = n("uv");
      const ek = Math.min(n("ek"), av + uv);
      const lang = Math.min(n("lang"), av + uv - ek);
      const b = bilanzkennzahlen(av, uv, ek, lang);
      return {
        svg: columnSvg("Bilanz mit Aktiva und Passiva", [
          { title: "Aktiva (T€)", parts: [{ label: "Umlaufvermögen", value: uv }, { label: "Anlagevermögen", value: av, strong: true }] },
          { title: "Passiva (T€)", parts: [{ label: "FK kurzfristig", value: b.fkKurz }, { label: "FK langfristig", value: lang }, { label: "Eigenkapital", value: ek, strong: true }] },
        ]),
        rows: [
          ["Anlagequote", P(b.anlagequote)],
          ["Eigenkapitalquote", P(b.ekQuote)],
          ["Statischer Verschuldungsgrad", P(b.verschuldungsgrad)],
          ["Anlagendeckungsgrad I", P(b.deckung1)],
          ["Anlagendeckungsgrad II", P(b.deckung2)],
          ["Working Capital", T(b.workingCapital)],
        ],
        note:
          (lang < n("lang") ? `Gerechnet wird mit ${T(lang)} langfristigem Fremdkapital; mehr passt nicht in die Bilanzsumme. ` : "") +
          (b.workingCapital >= 0
            ? "Das Working Capital ist nicht negativ: Ein Teil des Umlaufvermögens ist langfristig finanziert."
            : "Das Working Capital ist negativ: Kurzfristiges Kapital finanziert einen Teil des Anlagevermögens."),
        reached: hit({ regel: b.deckung2 >= 100, quote: b.ekQuote >= 35, wc: b.workingCapital >= 800 }),
      };
    },
  },
  liquiditaet: {
    title: "Reicht das Geld für die nächsten Rechnungen?",
    description: "Verändere die Umlaufposten, die kurzfristigen Schulden und den Cashflow.",
    controls: [
      c("fl", "Flüssige Mittel", 150, 0, 900, 10, "T€"),
      c("fo", "Forderungen", 600, 0, 1500, 50, "T€"),
      c("vo", "Vorräte", 800, 0, 2000, 50, "T€"),
      c("fk", "Kurzfristiges Fremdkapital", 1000, 300, 2000, 50, "T€"),
      c("cf", "Cashflow", 500, 100, 1500, 50, "T€/Jahr"),
    ],
    goals: goals(
      ["l1", "Bringe die Liquidität 1. Grades auf mindestens 20 %."],
      ["l2", "Bringe die Liquidität 2. Grades auf mindestens 100 %."],
      ["dyn", "Senke den dynamischen Verschuldungsgrad unter 3 Jahre."],
    ),
    evaluate: (n) => {
      const l = liquiditaetsgrade(n("fl"), n("fo"), n("vo"), n("fk"));
      const d = cashflowUndSchuldendauer({ jue: n("cf"), afa: 0, rueck: 0, fk: 1500 + n("fk"), anzahlungen: 0, fluessig: n("fl") });
      return {
        svg: barSvg("Liquiditätsgrade im Vergleich", [
          { label: "Liquidität 1. Grades", value: l.l1, display: P(l.l1), tone: l.l1 >= 20 ? "accent" : "danger" },
          { label: "Liquidität 2. Grades", value: l.l2, display: P(l.l2), tone: l.l2 >= 100 ? "accent" : "danger" },
          { label: "Liquidität 3. Grades", value: l.l3, display: P(l.l3), tone: l.l3 >= 200 ? "accent" : "danger" },
        ]),
        rows: [
          ["Fremdkapital gesamt (1.500 T€ langfristig)", T(1500 + n("fk"))],
          ["Nettoverbindlichkeiten", T(d.netto)],
          ["Dynamischer Verschuldungsgrad", `${fmt(d.dynamisch)} Jahre`],
        ],
        note: "Rot heißt: unter der Faustregel 20 % / 100 % / 200 %. Faustregeln ersetzen den Branchen- und Zeitvergleich nicht.",
        reached: hit({ l1: l.l1 >= 20, l2: l.l2 >= 100, dyn: d.dynamisch < 3 }),
      };
    },
  },
  rentabilitaet: {
    title: "ROI: Spanne mal Umschlag",
    description: "Finde heraus, ob mehr Gewinn je Euro Umsatz oder ein schnellerer Kapitalumschlag die Rendite hebt. Eigen- und Fremdkapital sind Anfangsbestände.",
    controls: [
      c("ek", "Eigenkapital", 2000, 1000, 4000, 100, "T€"),
      c("fk", "Fremdkapital", 3000, 1000, 5000, 100, "T€"),
      c("jue", "Jahresüberschuss", 160, 20, 600, 20, "T€"),
      c("zins", "Fremdkapitalzinsen", 120, 0, 300, 10, "T€"),
      c("um", "Umsatzerlöse", 6000, 3000, 15000, 250, "T€"),
    ],
    goals: goals(
      ["ekr", "Erreiche mindestens 12 % Eigenkapitalrentabilität."],
      ["umschlag", "Schlage das Gesamtkapital mindestens zweimal im Jahr um."],
      ["roi", "Erreiche mindestens 10 % ROI."],
    ),
    evaluate: (n) => {
      const r = rentabilitaeten(n("ek"), n("fk"), n("jue"), n("zins"), n("um"));
      return {
        svg: barSvg("Rentabilitäten in Prozent", [
          { label: "Eigenkapitalrentabilität", value: r.ekr, display: P(r.ekr), tone: "accent" },
          { label: "Gesamtkapitalrentabilität", value: r.gkr, display: P(r.gkr) },
          { label: "Umsatzrentabilität (JÜ)", value: r.ur, display: P(r.ur) },
          { label: "Umsatzrentabilität (JÜ + Zins)", value: r.urKapital, display: P(r.urKapital) },
        ]),
        rows: [
          ["Kapitalumschlag Gesamtkapital", fmt(r.umschlagGk)],
          ["ROI = Umsatzrentabilität · Umschlag", `${P(r.urKapital, 2)} · ${fmt(r.umschlagGk)} = ${P(r.roi, 2)}`],
        ],
        note: "Mit der Umsatzrentabilität im Kapitalertragsbezug stimmt der ROI mit der Gesamtkapitalrentabilität überein.",
        reached: hit({ ekr: r.ekr >= 12, umschlag: r.umschlagGk >= 2, roi: r.roi >= 10 }),
      };
    },
  },
  leverage: {
    title: "Hebel nach oben und nach unten",
    description: "Das Unternehmen braucht 5.000 T€ Kapital. Ändere den Fremdkapitalanteil, die Gesamtkapitalrentabilität und den Zinssatz.",
    controls: [
      c("fk", "Fremdkapitalanteil", 40, 0, 90, 5, "%"),
      c("gkr", "Gesamtkapitalrentabilität", 8, -2, 15, 0.5, "%"),
      c("zins", "Fremdkapitalzinssatz", 5, 1, 12, 0.5, "%"),
    ],
    goals: goals(
      ["hebel", "Hebe die Eigenkapitalrentabilität auf mindestens 15 %."],
      ["falle", "Löse einen negativen Leverage-Effekt aus."],
      ["verlust", "Bringe die Eigenkapitalrentabilität unter 0 %, obwohl die Gesamtkapitalrentabilität positiv ist."],
    ),
    evaluate: (n) => {
      const r = leverage(5000, n("fk"), n("gkr"), n("zins"));
      return {
        svg: plotSvg({
          aria: "Eigenkapitalrentabilität in Abhängigkeit vom Fremdkapitalanteil",
          xLabel: "Fremdkapitalanteil in %",
          yLabel: "Rentabilität in %",
          curves: [
            { label: "EK-Rentabilität", points: sample(0, 90, (x) => leverage(5000, x, n("gkr"), n("zins")).ekr) },
            { label: "GK-Rentabilität", points: [[0, n("gkr")], [90, n("gkr")]], tone: "plain", dashed: true },
          ],
          x: { at: n("fk"), label: `${fmt(n("fk"), 0)} %` },
          dot: { x: n("fk"), y: r.ekr, label: P(r.ekr) },
        }),
        rows: [
          ["Eigenkapital / Fremdkapital", `${T(r.ek)} / ${T(r.fk)}`],
          ["Fremdkapitalzinsen", E(r.zinsen * 1000, 0)],
          ["Gewinn nach Zinsen", E(r.gewinn * 1000, 0)],
          ["Eigenkapitalrentabilität", P(r.ekr, 2)],
        ],
        note:
          r.spanne > 0
            ? "Die Gesamtkapitalrentabilität liegt über dem Zinssatz: Mehr Fremdkapital hebt die Eigenkapitalrentabilität, aber auch das Risiko."
            : r.spanne < 0
              ? "Der Zinssatz liegt über der Gesamtkapitalrentabilität: Jeder zusätzliche Kredit drückt die Eigenkapitalrentabilität."
              : "Zinssatz und Gesamtkapitalrentabilität sind gleich: Der Verschuldungsgrad ändert die Eigenkapitalrentabilität nicht.",
        reached: hit({ hebel: r.ekr >= 15, falle: r.spanne < 0 && n("fk") > 0, verlust: r.ekr < 0 && n("gkr") > 0 }),
      };
    },
  },
  leasing: {
    title: "Leasingrate oder Kreditrate?",
    description: "Eine Anlage wird fünf Jahre genutzt. Vergleiche einen Kredit mit gleicher Tilgung mit einem Leasingvertrag. Steuern bleiben außen vor.",
    controls: [
      c("preis", "Anschaffungskosten", 200, 100, 400, 10, "T€"),
      c("zins", "Kreditzinssatz", 6, 1, 12, 0.5, "%"),
      c("rate", "Leasingrate je Jahr", 50, 20, 90, 1, "T€"),
      c("ab", "Abschlussgebühr", 10, 0, 30, 1, "T€"),
    ],
    goals: goals(
      ["jahr1", "Halte die Auszahlung für Leasing im 1. Jahr unter der für den Kredit."],
      ["gleich", "Finde Bedingungen, unter denen der Gesamtaufwand höchstens 2 T€ auseinanderliegt."],
      ["leasing", "Mache Leasing über die ganze Laufzeit günstiger als den Kredit."],
    ),
    evaluate: (n) => {
      const r = leasingVergleich(n("preis"), 5, n("zins"), n("rate"), n("ab"));
      const diff = r.aufwandLeasing - r.aufwandKredit;
      return {
        svg: plotSvg({
          aria: "Auszahlungen je Jahr für Kredit und Leasing",
          xLabel: "Jahr",
          yLabel: "Auszahlung in T€",
          curves: [
            { label: "Kredit", points: r.kredit.map((z) => [z.jahr, z.auszahlung]), tone: "plain" },
            { label: "Leasing", points: r.leasing.map((z, i) => [i + 1, z]) },
          ],
        }),
        rows: [
          ["Auszahlung 1. Jahr: Kredit / Leasing", `${fmt(r.kredit[0].auszahlung, 1)} / ${fmt(r.leasing[0], 1)} T€`],
          ["Auszahlung 5. Jahr: Kredit / Leasing", `${fmt(r.kredit[4].auszahlung, 1)} / ${fmt(r.leasing[4], 1)} T€`],
          ["Gesamtaufwand Kredit (Abschreibung + Zinsen)", `${fmt(r.aufwandKredit, 1)} T€`],
          ["Gesamtaufwand Leasing", `${fmt(r.aufwandLeasing, 1)} T€`],
        ],
        note: `${diff > 0 ? "Leasing ist teurer" : diff < 0 ? "Leasing ist günstiger" : "Beide sind gleich teuer"}${diff !== 0 ? `: ${fmt(Math.abs(diff), 1)} T€ Unterschied über fünf Jahre` : ""}. Beim Kredit gehört die Anlage danach dem Unternehmen.`,
        reached: hit({ jahr1: r.leasing[0] < r.kredit[0].auszahlung, gleich: Math.abs(diff) <= 2, leasing: diff < -2 }),
      };
    },
  },
  factoring: {
    title: "Forderungen verkaufen, Bilanz verkürzen",
    description: "Die Isarwerk AG verkauft alle Forderungen und tilgt mit dem Geld kurzfristige Schulden. Der Sperrbetrag bleibt zunächst als Forderung an den Factor stehen. Umsatz: 8.000 T€, Eigenkapital: 1.500 T€.",
    controls: [
      c("fo", "Forderungen", 800, 200, 1800, 50, "T€"),
      c("sp", "Sperrbetrag", 20, 0, 30, 5, "%"),
      c("ge", "Factoringgebühr vom Umsatz", 1.5, 0.5, 4, 0.1, "%"),
      c("er", "Eingesparte Kosten und Skonto", 80, 0, 300, 10, "T€"),
    ],
    goals: goals(
      ["quote", "Hebe die Eigenkapitalquote um mindestens 5 Prozentpunkte."],
      ["erfolg", "Sorge dafür, dass sich das Factoring auch im Ergebnis lohnt."],
      ["geld", "Beschaffe mindestens 1.000 T€ sofort."],
    ),
    evaluate: (n) => {
      const r = factoringWirkung({ forderungen: n("fo"), sperr: n("sp"), fkKurz: 2000, bilanzsumme: 6000, ek: 1500, umsatz: 8000, gebuehr: n("ge"), ersparnis: n("er") });
      return {
        svg: columnSvg("Passivseite vor und nach dem Factoring", [
          { title: "Passiva vorher (T€)", parts: [{ label: "FK kurzfristig", value: 2000 }, { label: "FK langfristig", value: 2500 }, { label: "Eigenkapital", value: 1500, strong: true }] },
          { title: "Passiva nachher (T€)", parts: [{ label: "FK kurzfristig", value: r.bilanzsummeNeu - 4000 }, { label: "FK langfristig", value: 2500 }, { label: "Eigenkapital", value: 1500, strong: true }] },
        ]),
        rows: [
          ["Sofortige Auszahlung", T(r.auszahlung)],
          ["Bilanzsumme neu", T(r.bilanzsummeNeu)],
          ["Eigenkapitalquote", `${P(r.quoteAlt)} → ${P(r.quoteNeu)}`],
          ["Factoringgebühr", T(r.kosten)],
          ["Wirkung auf das Ergebnis", T(r.erfolg)],
        ],
        note: "Die Grafik zeigt den Zeitpunkt direkt nach der Tilgung, bevor Gebühr und Einsparungen das Eigenkapital verändern.",
        reached: hit({ quote: r.quoteNeu - r.quoteAlt >= 5, erfolg: r.erfolg > 0, geld: r.auszahlung >= 1000 }),
      };
    },
  },
  kapitalwert: {
    title: "Was ist das Geld von morgen heute wert?",
    description: "Eine Maschine bringt vier Jahre lang Überschüsse. Verschiebe Beträge und Kalkulationszinssatz.",
    controls: [
      c("a", "Anschaffungskosten", 120, 60, 200, 5, "T€"),
      c("u1", "Überschuss Jahr 1", 30, 0, 80, 2, "T€"),
      c("u2", "Überschuss Jahr 2", 34, 0, 80, 2, "T€"),
      c("u3", "Überschuss Jahr 3", 36, 0, 80, 2, "T€"),
      c("u4", "Überschuss Jahr 4", 34, 0, 80, 2, "T€"),
      c("i", "Kalkulationszinssatz", 8, 0, 20, 0.5, "%"),
    ],
    goals: goals(
      ["positiv", "Erreiche einen Kapitalwert von mindestens 10 T€."],
      ["grenze", "Bringe den Kapitalwert auf weniger als 0,5 T€ Abstand von null."],
      ["hochzins", "Mache die Investition auch bei mindestens 12 % Zins vorteilhaft."],
    ),
    evaluate: (n) => {
      const r = kapitalwert(n("a"), [n("u1"), n("u2"), n("u3"), n("u4")], n("i"));
      return {
        svg: barSvg("Auszahlung, Barwerte und Kapitalwert", [
          { label: "Auszahlung heute", value: -n("a"), display: `−${fmt(n("a"), 0)} T€`, tone: "danger" },
          ...r.zeilen.map((z) => ({ label: `Barwert Jahr ${z.jahr}`, value: z.barwert, display: `${fmt(z.barwert)} T€` })),
          { label: "Kapitalwert", value: r.wert, display: `${fmt(r.wert)} T€`, tone: r.wert >= 0 ? ("accent" as const) : ("danger" as const) },
        ]),
        rows: r.zeilen.map((z): [string, string] => [`Jahr ${z.jahr}: Überschuss · AZF`, `${fmt(z.betrag, 0)} · ${fmt(z.faktor, 4)}`]),
        note:
          r.wert >= 0
            ? "Kapitalwert nicht negativ: Die Investition verzinst das eingesetzte Kapital mindestens zum Kalkulationszinssatz."
            : "Kapitalwert negativ: Die Alternative zum Kalkulationszinssatz wäre besser.",
        reached: hit({ positiv: r.wert >= 10, grenze: Math.abs(r.wert) < 0.5, hochzins: r.wert >= 0 && n("i") >= 12 }),
      };
    },
  },
  risiko: {
    title: "Kippt die Entscheidung?",
    description: "Anlage A bringt frühe, Anlage B späte Überschüsse. Beide kosten 100 T€. Teste Zinssatz und Schwankungen.",
    controls: [
      c("i", "Kalkulationszinssatz", 6, 0, 20, 0.5, "%"),
      c("sa", "Überschüsse von A", 0, -40, 20, 5, "% Abweichung"),
      c("sb", "Überschüsse von B", 0, -40, 20, 5, "% Abweichung"),
    ],
    goals: goals(
      ["wechsel", "Finde einen Zinssatz, bei dem A trotz unveränderter Überschüsse besser ist als B."],
      ["b-kippt", "Mache nur B durch Schwankungen unvorteilhaft, während A vorteilhaft bleibt."],
      ["beide", "Bringe beide Kapitalwerte unter null."],
    ),
    evaluate: (n) => {
      const ua = [50, 40, 25, 15].map((u) => u * (1 + n("sa") / 100));
      const ub = [15, 30, 45, 52].map((u) => u * (1 + n("sb") / 100));
      const A = (i: number) => kapitalwert(100, ua, i).wert;
      const B = (i: number) => kapitalwert(100, ub, i).wert;
      const a = A(n("i"));
      const b = B(n("i"));
      return {
        svg: plotSvg({
          aria: "Kapitalwerte von A und B in Abhängigkeit vom Zinssatz",
          xLabel: "Kalkulationszinssatz in %",
          yLabel: "Kapitalwert in T€",
          curves: [
            { label: "A: früh", points: sample(0, 20, A), tone: "plain" },
            { label: "B: spät", points: sample(0, 20, B) },
          ],
          x: { at: n("i"), label: `${fmt(n("i"), 1)} %` },
        }),
        rows: [
          ["Kapitalwert A", `${fmt(a)} T€`],
          ["Kapitalwert B", `${fmt(b)} T€`],
        ],
        note: "Späte Rückflüsse reagieren stärker auf den Zinssatz. Darum verläuft die Kurve von B steiler.",
        reached: hit({ wechsel: a > b && n("sa") === 0 && n("sb") === 0, "b-kippt": b < 0 && a >= 0 && n("sb") < 0, beide: a < 0 && b < 0 }),
      };
    },
  },
  kapazitaet: {
    title: "Maschinen aus Abschreibungen",
    description: "Verdiente Abschreibungen kaufen sofort neue, gleiche Maschinen zum selben Preis. Beobachte den Bestand über 20 Jahre.",
    controls: [
      c("start", "Startbestand", 20, 5, 60, 5, "Maschinen"),
      c("nd", "Nutzungsdauer", 4, 2, 10, 1, "Jahre"),
      c("jahr", "Betrachtetes Jahr", 1, 1, 20, 1, ""),
    ],
    goals: goals(
      ["faktor", "Finde eine Nutzungsdauer mit einem Kapazitätserweiterungsfaktor über 1,75."],
      ["hoehepunkt", "Finde ein Jahr, in dem mindestens 60 % mehr Maschinen laufen als am Anfang."],
      ["abgang", "Finde ein Jahr, vor dem die Maschinen aus dem Startbestand ausgeschieden sind."],
    ),
    evaluate: (n) => {
      const r = lohmannRuchti(n("start"), 10, n("nd"), 20);
      const z = r.verlauf[n("jahr") - 1];
      const ziel = n("start") * r.faktor;
      return {
        svg: plotSvg({
          aria: "Maschinenbestand über zwanzig Jahre",
          xLabel: "Jahr",
          yLabel: "Maschinen im Betrieb",
          curves: [
            { label: "Bestand", points: r.verlauf.map((v) => [v.jahr, v.bestand]) },
            { label: "Grenzwert", points: [[1, ziel], [20, ziel]], tone: "muted", dashed: true },
          ],
          x: { at: n("jahr"), label: `Jahr ${n("jahr")}` },
        }),
        rows: [
          ["Kapazitätserweiterungsfaktor", fmt(r.faktor)],
          ["Bestand (Periodenkapazität)", `${z.bestand} Maschinen`],
          ["Gesamtkapazität", `${z.restnutzung} Maschinenjahre`],
          ["Verdiente Abschreibungen im Jahr", `${fmt(z.afa, 1)} T€`],
          ["Kauf am Jahresende", `${z.kauf} Maschinen`],
        ],
        note: "Die Periodenkapazität wächst und pendelt sich ein. Die Gesamtkapazität, also der Vorrat an restlichen Maschinenjahren, steigt dagegen nicht: Neu sind nur die zugekauften Maschinen, die alten werden älter.",
        reached: hit({ faktor: r.faktor > 1.75, hoehepunkt: z.bestand >= 1.6 * n("start"), abgang: n("jahr") > n("nd") }),
      };
    },
  },
  portfolio: {
    title: "Vom Punktwert zum Portfolio",
    description: "Bewerte eine strategische Geschäftseinheit mit 0 bis 10 Punkten. Die Gewichte sind fest: Marktwachstum 40 %, Marktgröße 35 %, ESG-Regeln 25 % sowie relativer Marktanteil 50 %, Kosten 30 %, Qualifikation 20 %.",
    controls: [
      c("a1", "Marktwachstum", 5, 0, 10, 1, "Punkte"),
      c("a2", "Marktgröße", 5, 0, 10, 1, "Punkte"),
      c("a3", "Chancen durch ESG-Regeln", 5, 0, 10, 1, "Punkte"),
      c("v1", "Relativer Marktanteil", 5, 0, 10, 1, "Punkte"),
      c("v2", "Kostenvorteile", 5, 0, 10, 1, "Punkte"),
      c("v3", "Qualifikation der Beschäftigten", 5, 0, 10, 1, "Punkte"),
    ],
    goals: goals(
      ["wachsen", "Bringe die Geschäftseinheit in ein Wachstumsfeld."],
      ["ernten", "Bringe sie in ein Feld zum Abschöpfen oder Desinvestieren."],
      ["frage", "Erzeuge hohe Marktattraktivität bei niedrigem Wettbewerbsvorteil."],
    ),
    evaluate: (n) => {
      const x = scoring([50, 30, 20], [n("v1"), n("v2"), n("v3")]) * 10;
      const y = scoring([40, 35, 25], [n("a1"), n("a2"), n("a3")]) * 10;
      const s = normstrategie(y, x);
      return {
        svg: gridSvg("Marktattraktivität-/Wettbewerbsvorteil-Portfolio", x, y, "SGE"),
        rows: [
          ["Marktattraktivität", `${fmt(y / 10)} von 10`],
          ["Wettbewerbsvorteil", `${fmt(x / 10)} von 10`],
          ["Normstrategie", s.strategie],
        ],
        note: "Eine Normstrategie ist ein Vorschlag aus der Lage im Feld, keine fertige Entscheidung.",
        reached: hit({ wachsen: s.zeile + s.spalte >= 3, ernten: s.zeile + s.spalte <= 1, frage: s.zeile === 2 && s.spalte === 0 }),
      };
    },
  },
  produktivitaet: {
    title: "Menge, Wert und Termin",
    description: "Eine Schicht montiert E-Bikes. Beobachte, dass Produktivität und Wirtschaftlichkeit nicht dasselbe messen.",
    controls: [
      c("menge", "Fertige E-Bikes", 80, 40, 160, 5, "Stück"),
      c("std", "Arbeitsstunden", 200, 100, 320, 10, "Std."),
      c("lohn", "Kosten je Arbeitsstunde", 40, 25, 70, 1, "€"),
      c("wert", "Leistung je E-Bike", 110, 60, 200, 5, "€"),
      c("punkt", "Pünktlich ausgeliefert", 70, 0, 160, 1, "Stück"),
    ],
    goals: goals(
      ["prod", "Steigere die Arbeitsproduktivität auf mindestens 0,6 Stück je Stunde."],
      ["wirt", "Erreiche eine Wirtschaftlichkeit über 1,3."],
      ["falle", "Zeige: Produktivität über 0,5, aber Wirtschaftlichkeit unter 1."],
    ),
    evaluate: (n) => {
      const prod = n("menge") / n("std");
      const wirt = (n("menge") * n("wert")) / (n("std") * n("lohn"));
      const punkt = Math.min(n("punkt"), n("menge"));
      const treue = (punkt / n("menge")) * 100;
      return {
        svg: barSvg("Leistung und Kosten der Schicht", [
          { label: "Leistung in Euro", value: n("menge") * n("wert"), display: E(n("menge") * n("wert"), 0), tone: "accent" },
          { label: "Arbeitskosten in Euro", value: n("std") * n("lohn"), display: E(n("std") * n("lohn"), 0) },
        ]),
        rows: [
          ["Arbeitsproduktivität", `${fmt(prod)} Stück/Std.`],
          ["Wirtschaftlichkeit", fmt(wirt)],
          ["Liefertreue", P(treue)],
        ],
        note: "Produktivität vergleicht Mengen, Wirtschaftlichkeit vergleicht Werte. Höhere Löhne ändern nur die Wirtschaftlichkeit.",
        reached: hit({ prod: prod >= 0.6, wirt: wirt > 1.3, falle: prod > 0.5 && wirt < 1 }),
      };
    },
  },
  verbrauch: {
    title: "Die günstigste Geschwindigkeit",
    description: "Eine Fräse verbraucht Strom nach v(d) = 0,02·d² − b·d + c. Die Leistung d misst Stück je Stunde. Suche die verbrauchsoptimale Intensität.",
    controls: [
      c("d", "Intensität d", 20, 10, 60, 1, "Stück/Std."),
      c("b", "Technik b", 1.2, 0.8, 1.8, 0.1, ""),
      c("cc", "Grundverbrauch c", 42, 42, 60, 1, "kWh/Stück"),
      c("q", "Strompreis", 0.2, 0.1, 0.5, 0.01, "€/kWh"),
    ],
    goals: goals(
      ["opt", "Stelle die verbrauchsoptimale Intensität ein."],
      ["schnell", "Zeige den Nachteil zu hoher Intensität: mindestens 10 kWh je Stück über dem Minimum."],
      ["preis", "Verdopple die Stromkosten je Stück gegenüber dem Start, ohne die Intensität zu ändern."],
    ),
    evaluate: (n) => {
      const r = verbrauch(0.02, n("b"), n("cc"), n("d"));
      const start = verbrauch(0.02, 1.2, 42, 20).v * 0.2;
      return {
        svg: plotSvg({
          aria: "Verbrauchsfunktion in Abhängigkeit von der Intensität",
          xLabel: "Intensität d in Stück je Stunde",
          yLabel: "Verbrauch in kWh je Stück",
          curves: [{ label: "v(d)", points: sample(10, 60, (d) => verbrauch(0.02, n("b"), n("cc"), d).v) }],
          x: { at: n("d"), label: `d = ${n("d")}` },
          dot: { x: r.optimum, y: r.vMin, label: "Minimum" },
        }),
        rows: [
          ["Verbrauch je Stück", `${fmt(r.v)} kWh`],
          ["Stromkosten je Stück", E(r.v * n("q"))],
          ["Optimale Intensität", `${fmt(r.optimum, 1)} Stück/Std.`],
        ],
        note: "Die Faktorpreise verschieben die Kosten, nicht die verbrauchsoptimale Intensität eines einzelnen Faktors.",
        reached: hit({ opt: Math.abs(n("d") - r.optimum) <= 0.5, schnell: n("d") > r.optimum && r.v - r.vMin >= 10, preis: n("d") === 20 && r.v * n("q") >= 2 * start }),
      };
    },
  },
  einfluss: {
    title: "Welcher Einfluss bewegt welche Kosten?",
    description: "Ausgangslage: 24 € Material und 16 € Fertigungslohn je Stück, 60.000 € Fixkosten. Verändere die Einflussgrößen einzeln.",
    controls: [
      c("x", "Beschäftigung", 3000, 500, 6000, 100, "Stück"),
      c("pr", "Materialpreis", 0, -20, 40, 5, "% Änderung"),
      c("qu", "Ausschuss durch schlechtere Qualität", 0, 0, 20, 1, "%"),
      c("bg", "Fixkosten (Betriebsgröße)", 60, 40, 120, 5, "T€"),
    ],
    goals: goals(
      ["degression", "Senke die Stückkosten allein durch Beschäftigung unter 52 €."],
      ["preis", "Erhöhe die variablen Stückkosten um mindestens 6 €, ohne den Ausschuss zu verändern."],
      ["qualitaet", "Zeige, dass Ausschuss die Stückkosten trotz gleicher Faktorpreise auf über 64 € treibt."],
    ),
    evaluate: (n) => {
      const kv = (24 * (1 + n("pr") / 100) + 16) / (1 - n("qu") / 100);
      const k = (x: number) => kv + (n("bg") * 1000) / x;
      const nurX = n("pr") === 0 && n("qu") === 0 && n("bg") === 60;
      return {
        svg: plotSvg({
          aria: "Stückkosten in Abhängigkeit von der Menge",
          xLabel: "Gute Stück je Monat",
          yLabel: "€ je Stück",
          curves: [
            { label: "Stückkosten", points: sample(800, 6000, k) },
            { label: "variabel", points: [[800, kv], [6000, kv]], tone: "plain", dashed: true },
          ],
          x: { at: n("x"), label: `${fmt(n("x"), 0)} Stück` },
          dot: { x: n("x"), y: k(Math.max(800, n("x"))), label: E(k(n("x"))) },
        }),
        rows: [
          ["Variable Stückkosten", E(kv)],
          ["Fixe Stückkosten", E((n("bg") * 1000) / n("x"))],
          ["Stückkosten", E(k(n("x")))],
          ["Gesamtkosten", E(k(n("x")) * n("x"), 0)],
        ],
        note: "Faktorpreise und Faktorqualität ändern die variablen Stückkosten, die Beschäftigung verteilt die Fixkosten.",
        reached: hit({ degression: nurX && k(n("x")) < 52, preis: n("qu") === 0 && kv >= 46, qualitaet: n("pr") === 0 && n("qu") > 0 && k(n("x")) > 64 }),
      };
    },
  },
  zeitlich: {
    title: "Überstunden: der Knick in der Kostenfunktion",
    description: "Bis zur Normalkapazität von 2.000 Stück gilt der normale Lohn. Darüber kostet jedes weitere Stück einen Zuschlag. Verkaufspreis 80 €, Fixkosten 50.000 €.",
    controls: [
      c("x", "Menge", 1800, 800, 2600, 50, "Stück"),
      c("kv", "Variable Stückkosten normal", 50, 30, 65, 1, "€"),
      c("zu", "Zuschlag je Mehrstück", 12, 0, 40, 1, "€"),
    ],
    goals: goals(
      ["mehr", "Produziere mindestens 400 Stück mit Überstunden."],
      ["verlust", "Finde einen Zuschlag, bei dem ein Mehrstück keinen positiven Deckungsbeitrag mehr bringt."],
      ["gewinn", "Erziele mindestens 20.000 € Gewinn."],
    ),
    evaluate: (n) => {
      const K = (x: number) => zeitlicheAnpassung({ fix: 50000, kv: n("kv"), normal: 2000, zuschlag: n("zu"), menge: x });
      const r = K(n("x"));
      const gewinn = 80 * n("x") - r.kosten;
      return {
        svg: plotSvg({
          aria: "Abschnittsweise Kostenfunktion mit Erlösgerade",
          xLabel: "Menge in Stück",
          yLabel: "Euro",
          curves: [
            { label: "Kosten K(x)", points: [...sample(0, 2000, (x) => (x === 0 ? 50000 : K(x).kosten), 10), ...sample(2000, 2600, (x) => K(x).kosten, 6)] },
            { label: "Erlös E(x)", points: [[0, 0], [2600, 208000]], tone: "plain" },
          ],
          x: { at: n("x"), label: `${fmt(n("x"), 0)} Stück` },
          dot: { x: 2000, y: K(2000).kosten, label: "Normalkapazität" },
        }),
        rows: [
          ["K(x) für 0 ≤ x ≤ 2.000", `${fmt(n("kv"), 0)}·x + 50.000`],
          ["K(x) für 2.000 < x ≤ 2.600", `${fmt(r.kvMehr, 0)}·x ${r.abschnitt2 < 0 ? "−" : "+"} ${fmt(Math.abs(r.abschnitt2), 0)}`],
          ["Gesamtkosten", E(r.kosten, 0)],
          ["Deckungsbeitrag je Mehrstück", E(80 - r.kvMehr, 0)],
          ["Gewinn", E(gewinn, 0)],
        ],
        note: "Am Knick stimmen beide Terme überein: Die Kostenfunktion springt bei zeitlicher Anpassung nicht, sie wird steiler.",
        reached: hit({ mehr: r.mehr >= 400, verlust: r.kvMehr >= 80, gewinn: gewinn >= 20000 }),
      };
    },
  },
  quantitativ: {
    title: "Maschinen stilllegen: was bleibt stehen?",
    description: "Die Isarwerk AG hat 5 baugleiche Maschinen mit je 400 Stück Kapazität und 10.000 € Fixkosten im Monat. Nicht benötigte Maschinen werden stillgelegt, ein Teil ihrer Fixkosten lässt sich abbauen.",
    controls: [
      c("x", "Beschäftigung", 1800, 100, 2000, 50, "Stück"),
      c("ab", "Abbaubarer Fixkostenanteil", 50, 0, 100, 10, "%"),
    ],
    goals: goals(
      ["leer", "Erzeuge Leerkosten von mindestens 20.000 €."],
      ["voll", "Laste alle fünf Maschinen voll aus."],
      ["remanenz", "Lege mindestens zwei Maschinen still und baue ihre Fixkosten vollständig ab."],
    ),
    evaluate: (n) => {
      const r = quantitativeAnpassung(5, 400, 10000, n("x"), n("ab"));
      const stufen: Array<[number, number]> = [1, 2, 3, 4, 5].flatMap((m) => [
        [(m - 1) * 400 + (m > 1 ? 1 : 0), 50000 - (5 - m) * 10000 * (n("ab") / 100)] as [number, number],
        [m * 400, 50000 - (5 - m) * 10000 * (n("ab") / 100)] as [number, number],
      ]);
      return {
        svg: plotSvg({
          aria: "Sprungfixe Kosten und Nutzkosten",
          xLabel: "Beschäftigung in Stück",
          yLabel: "Fixkosten in €",
          curves: [
            { label: "Fixkosten", points: stufen },
            { label: "Nutzkosten", points: [[0, 0], [2000, 50000]], tone: "plain" },
          ],
          x: { at: n("x"), label: `${fmt(n("x"), 0)} Stück` },
        }),
        rows: [
          ["Benötigte / stillgelegte Maschinen", `${r.benoetigt} / ${r.still}`],
          ["Nutzkosten ohne Stilllegung", E(r.nutzkosten, 0)],
          ["Leerkosten ohne Stilllegung", E(r.leerkosten, 0)],
          ["Abgebaute Fixkosten", E(r.abgebaut, 0)],
          ["Remanente Fixkosten", E(r.remanenz, 0)],
        ],
        note: "Remanenz heißt: Die Kosten bleiben beim Rückgang der Beschäftigung höher, als sie beim Aufbau waren.",
        reached: hit({ leer: r.leerkosten >= 20000, voll: r.auslastung >= 100 - 1e-9, remanenz: r.still >= 2 && r.remanenz < 1e-6 }),
      };
    },
  },
  mutativ: {
    title: "Werkstatt oder Roboterstraße?",
    description: "Verfahren A arbeitet mit viel Handarbeit, Verfahren B mit teurer Automatisierung. Ab welcher Menge lohnt sich die Umstellung?",
    controls: [
      c("fa", "Fixkosten A", 40, 20, 90, 5, "T€"),
      c("ka", "Variable Stückkosten A", 45, 35, 70, 1, "€"),
      c("fb", "Fixkosten B", 120, 100, 250, 5, "T€"),
      c("kb", "Variable Stückkosten B", 20, 10, 30, 1, "€"),
      c("x", "Geplante Menge", 2500, 500, 8000, 100, "Stück"),
    ],
    goals: goals(
      ["b-lohnt", "Finde eine Lage, in der B mindestens 20.000 € günstiger ist."],
      ["krit", "Senke die kritische Menge unter 2.500 Stück."],
      ["krit-hoch", "Verschiebe die kritische Menge auf über 6.000 Stück."],
    ),
    evaluate: (n) => {
      const r = verfahrensvergleich(n("fa") * 1000, n("ka"), n("fb") * 1000, n("kb"), n("x"));
      return {
        svg: plotSvg({
          aria: "Gesamtkosten zweier Verfahren",
          xLabel: "Menge in Stück",
          yLabel: "Gesamtkosten in €",
          curves: [
            { label: "Verfahren A", points: [[0, n("fa") * 1000], [8000, n("fa") * 1000 + n("ka") * 8000]], tone: "plain" },
            { label: "Verfahren B", points: [[0, n("fb") * 1000], [8000, n("fb") * 1000 + n("kb") * 8000]] },
          ],
          x: { at: n("x"), label: `${fmt(n("x"), 0)} Stück` },
          ...(r.kritisch <= 8000 ? { dot: { x: r.kritisch, y: n("fa") * 1000 + n("ka") * r.kritisch, label: "kritische Menge" } } : {}),
        }),
        rows: [
          ["Kosten A", E(r.a, 0)],
          ["Kosten B", E(r.b, 0)],
          ["Kritische Menge", `${fmt(r.kritisch, 0)} Stück`],
        ],
        note: r.a < r.b ? "Bei der geplanten Menge ist Verfahren A günstiger." : r.a > r.b ? "Bei der geplanten Menge ist Verfahren B günstiger." : "Beide Verfahren kosten gleich viel.",
        reached: hit({ "b-lohnt": r.differenz >= 20000, krit: r.kritisch < 2500, "krit-hoch": r.kritisch > 6000 }),
      };
    },
  },
  anpassung: {
    title: "Drei Wege zum Großauftrag",
    description: "Normal sind 2.000 Stück möglich (kv = 50 €, 50.000 € fix). Für mehr kannst du Überstunden machen (bis 2.500 Stück), die Maschinen schneller laufen lassen (alle Stück teurer, bis 2.800 Stück) oder eine Zusatzmaschine mieten (bis 3.000 Stück). Preis 80 €.",
    controls: [
      c("x", "Gewünschte Menge", 2200, 2050, 3000, 50, "Stück"),
      c("zu", "Zuschlag für Überstunden", 15, 5, 40, 1, "€/Mehrstück"),
      c("dk", "Mehrkosten durch Tempo", 4, 1, 12, 0.5, "€/Stück"),
      c("mi", "Miete Zusatzmaschine", 9, 2, 25, 1, "T€"),
    ],
    goals: goals(
      ["miete", "Mache die Zusatzmaschine zum besten Weg."],
      ["tempo", "Mache die höhere Intensität zum besten Weg."],
      ["nichts", "Finde eine Lage, in der sich keine Erweiterung über 2.000 Stück lohnt."],
    ),
    evaluate: (n) => {
      const x = n("x");
      const basis = 80 * 2000 - 50 * 2000 - 50000;
      const wege = [
        { id: "zeit", name: "Überstunden", max: 2500, g: 80 * x - zeitlicheAnpassung({ fix: 50000, kv: 50, normal: 2000, zuschlag: n("zu"), menge: x }).kosten },
        { id: "tempo", name: "Höhere Intensität", max: 2800, g: (80 - 50 - n("dk")) * x - 50000 },
        { id: "miete", name: "Zusatzmaschine", max: 3000, g: 30 * x - 50000 - n("mi") * 1000 },
      ];
      const moeglich = wege.filter((w) => x <= w.max).sort((a, b) => b.g - a.g);
      const best = moeglich[0];
      return {
        svg: barSvg("Gewinn der Anpassungswege", [
          { label: "Ohne Anpassung (2.000)", value: basis, display: E(basis, 0) },
          ...wege.map((w) => ({
            label: w.name,
            value: x <= w.max ? w.g : 0,
            display: x <= w.max ? E(w.g, 0) : "nicht möglich",
            ...(w === best && best.g > basis ? { tone: "accent" as const } : {}),
          })),
        ]),
        rows: [
          ["Bester Weg bei dieser Menge", best.g > basis ? best.name : "bei 2.000 Stück bleiben"],
          ["Mehrgewinn gegenüber 2.000 Stück", E(best.g - basis, 0)],
        ],
        note: "Verglichen wird nur das Betriebsergebnis. Belastung der Beschäftigten, Lärm und Liefertreue kommen danach dazu.",
        reached: hit({ miete: best.id === "miete" && best.g > basis, tempo: best.id === "tempo" && best.g > basis, nichts: best.g < basis }),
      };
    },
  },
  bsc: {
    title: "Balanced Scorecard mit Ampel",
    description: "Vier Perspektiven, vier Kennzahlen. Zielwerte der Isarwerk AG: Eigenkapitalrentabilität 12 %, Wiederbestellungsquote 45 %, Fehlerquote höchstens 2 %, Weiterbildungsquote 60 %.",
    controls: [
      c("fin", "Eigenkapitalrentabilität", 8, 0, 20, 1, "%"),
      c("kun", "Wiederbestellungsquote", 32, 0, 80, 2, "%"),
      c("pro", "Fehlerquote", 5, 0, 10, 0.5, "%"),
      c("mit", "Weiterbildungsquote", 30, 0, 100, 5, "%"),
    ],
    goals: goals(
      ["prozess", "Erreiche den Zielwert der internen Prozesse."],
      ["treiber", "Erfülle Mitarbeiter- und Prozessziel, obwohl das Finanzziel noch verfehlt ist."],
      ["alle", "Erfülle alle vier Zielwerte."],
    ),
    evaluate: (n) => {
      const f = n("fin") >= 12;
      const k = n("kun") >= 45;
      const p = n("pro") <= 2;
      const m = n("mit") >= 60;
      const grad = (ist: number, ziel: number) => Math.min(150, (ist / ziel) * 100);
      const prozess = n("pro") <= 0 ? 150 : Math.min(150, (2 / n("pro")) * 100);
      const bar = (label: string, value: number, ok: boolean) => ({ label, value, display: `${fmt(value, 0)} %${value >= 150 ? "+" : ""}`, tone: ok ? ("accent" as const) : ("danger" as const) });
      return {
        svg: barSvg("Zielerreichung der vier Perspektiven", [
          bar("Finanzen", grad(n("fin"), 12), f),
          bar("Kunden", grad(n("kun"), 45), k),
          bar("Interne Prozesse", prozess, p),
          bar("Mitarbeitende", grad(n("mit"), 60), m),
        ]),
        rows: [
          ["Finanzen", f ? "Ziel erreicht" : "Maßnahme nötig"],
          ["Kunden", k ? "Ziel erreicht" : "Maßnahme nötig"],
          ["Interne Prozesse", p ? "Ziel erreicht" : "Maßnahme nötig"],
          ["Mitarbeitende", m ? "Ziel erreicht" : "Maßnahme nötig"],
        ],
        note: "Bei der Fehlerquote ist weniger besser. Die Kennzahlen sind hier unabhängig einstellbar; ihren Zusammenhang muss das Unternehmen begründen und prüfen.",
        reached: hit({ prozess: p, treiber: m && p && !f, alle: f && k && p && m }),
      };
    },
  },
  zielkosten: {
    title: "Vom Marktpreis rückwärts rechnen",
    description: "Die Marktforschung nennt einen Preis. Ziehe den Zielgewinn ab und vergleiche mit den Kosten, die nach heutiger Planung entstehen würden.",
    controls: [
      c("preis", "Zielpreis (netto)", 2400, 1500, 3500, 50, "€"),
      c("rendite", "Zielgewinn vom Preis", 15, 0, 30, 1, "%"),
      c("prog", "Prognosekosten", 2300, 1400, 3200, 20, "€"),
    ],
    goals: goals(
      ["geschlossen", "Schließe die Ziellücke vollständig, ohne den Zielgewinn unter 15 % zu senken."],
      ["gross", "Erzeuge eine Ziellücke von mindestens 25 % der Prognosekosten."],
      ["premium", "Erreiche mindestens 500 € Zielgewinn je Stück."],
    ),
    evaluate: (n) => {
      const r = zielkosten(n("preis"), n("rendite"), n("prog"));
      return {
        svg: barSvg("Zielpreis, erlaubte Kosten und Prognosekosten", [
          { label: "Zielpreis", value: n("preis"), display: E(n("preis"), 0) },
          { label: "Zielgewinn", value: r.gewinn, display: E(r.gewinn, 0) },
          { label: "Erlaubte Kosten", value: r.erlaubt, display: E(r.erlaubt, 0), tone: "accent" },
          { label: "Prognosekosten", value: n("prog"), display: E(n("prog"), 0), ...(r.luecke > 0 ? { tone: "danger" as const } : {}) },
        ]),
        rows: [
          ["Ziellücke", E(r.luecke, 0)],
          ["Kostensenkung nötig", r.luecke > 0 ? P(r.lueckeProzent) : "keine"],
        ],
        note: r.luecke > 0 ? "Die Prognosekosten liegen über den erlaubten Kosten: Konstruktion, Einkauf oder Fertigung müssen günstiger werden." : "Die Prognosekosten liegen innerhalb der erlaubten Kosten.",
        reached: hit({ geschlossen: r.luecke <= 0 && n("rendite") >= 15, gross: r.lueckeProzent >= 25, premium: r.gewinn >= 500 }),
      };
    },
  },
  zielkostenindex: {
    title: "Zahlen wir für das Richtige?",
    description: "Kundinnen und Kunden gewichten Reichweite, Komfort und Design; die Summe wird auf 100 % umgerechnet. Der Akku trägt zu diesen Funktionen 80 %, 20 % und 10 % bei.",
    controls: [
      c("g1", "Gewicht Reichweite", 40, 0, 100, 5, ""),
      c("g2", "Gewicht Komfort", 35, 0, 100, 5, ""),
      c("g3", "Gewicht Design", 25, 5, 100, 5, ""),
      c("k", "Kostenanteil des Akkus", 52, 10, 80, 1, "%"),
    ],
    goals: goals(
      ["passt", "Bringe den Zielkostenindex zwischen 0,95 und 1,05."],
      ["guenstig", "Erzeuge einen Index von mindestens 1,3."],
      ["teuer", "Erzeuge einen Index unter 0,6."],
    ),
    evaluate: (n) => {
      const s = n("g1") + n("g2") + n("g3");
      const w = [n("g1"), n("g2"), n("g3")].map((g) => (g / s) * 100);
      const nutzen = nutzenanteil(w, [80, 20, 10]);
      const index = zielkostenindex(nutzen, n("k"));
      return {
        svg: barSvg("Nutzenanteil und Kostenanteil des Akkus", [
          { label: "Nutzenanteil", value: nutzen, display: P(nutzen), tone: "accent" },
          { label: "Kostenanteil", value: n("k"), display: P(n("k")), ...(index < 1 ? { tone: "danger" as const } : {}) },
        ]),
        rows: [
          ["Gewichte in %", w.map((x) => fmt(x, 1)).join(" / ")],
          ["Zielkostenindex", fmt(index)],
        ],
        note:
          index > 1.05
            ? "Index über 1: Der Akku ist gemessen am Nutzen günstig. Eine Wertsteigerung kann sich lohnen."
            : index < 0.95
              ? "Index unter 1: Der Akku ist gemessen am Nutzen zu teuer. Kosten senken oder Nutzen erhöhen."
              : "Nutzen- und Kostenanteil passen fast genau zusammen.",
        reached: hit({ passt: index >= 0.95 && index <= 1.05, guenstig: index >= 1.3, teuer: index < 0.6 }),
      };
    },
  },
  plankosten: {
    title: "Woher kommt die Abweichung?",
    description: "Geplant sind 1.000 Fertigungsstunden mit 30.000 € Fixkosten und 20 € variablen Kosten je Stunde.",
    controls: [
      c("ist", "Istbeschäftigung", 900, 500, 1400, 20, "Std."),
      c("ik", "Istkosten", 50000, 35000, 70000, 500, "€"),
    ],
    goals: goals(
      ["nutzen", "Erzeuge eine günstige (positive) Beschäftigungsabweichung."],
      ["sparsam", "Erzeuge eine günstige (positive) Verbrauchsabweichung."],
      ["verdeckt", "Zeige: Die Gesamtabweichung ist nicht negativ, obwohl zu viel verbraucht wurde."],
    ),
    evaluate: (n) => {
      const K = (x: number) => plankosten(30000, 20, 1000, x, n("ik"));
      const r = K(n("ist"));
      return {
        svg: plotSvg({
          aria: "Sollkosten und verrechnete Plankosten",
          xLabel: "Beschäftigung in Stunden",
          yLabel: "Kosten in €",
          curves: [
            { label: "Sollkosten", points: [[0, 30000], [1400, 58000]] },
            { label: "verrechnet", points: [[0, 0], [1400, 70000]], tone: "plain" },
          ],
          x: { at: n("ist"), label: `Ist: ${fmt(n("ist"), 0)} Std.` },
          dot: { x: n("ist"), y: n("ik"), label: "Istkosten" },
        }),
        rows: [
          ["Plankostenverrechnungssatz", `${E(r.satz)}/Std.`],
          ["Verrechnete Plankosten", E(r.verrechnet, 0)],
          ["Sollkosten", E(r.soll, 0)],
          ["Beschäftigungsabweichung", E(r.beschaeftigung, 0)],
          ["Verbrauchsabweichung", E(r.verbrauch, 0)],
          ["Gesamtabweichung", E(r.gesamt, 0)],
        ],
        note: "Negatives Vorzeichen: ungünstig. Nur die Verbrauchsabweichung zeigt der Kostenstelle, ob sie wirtschaftlich gearbeitet hat.",
        reached: hit({ nutzen: r.beschaeftigung > 0, sparsam: r.verbrauch > 0, verdeckt: r.gesamt >= 0 && r.verbrauch < 0 }),
      };
    },
  },
  fuehrung: {
    title: "Verhaltensgitter nach Blake und Mouton",
    description: "Stelle ein, wie stark eine Führungskraft Aufgaben und Menschen betont. Der Stil wird dem nächstliegenden Grundtyp zugeordnet.",
    controls: [
      c("s", "Sachorientierung", 3, 1, 9, 1, "von 9"),
      c("m", "Menschenorientierung", 4, 1, 9, 1, "von 9"),
    ],
    goals: goals(
      ["team", "Stelle den Führungsstil 9.9 ein."],
      ["befehl", "Stelle den Führungsstil 9.1 ein."],
      ["glace", "Stelle den Führungsstil 1.9 ein."],
    ),
    evaluate: (n) => {
      const s = n("s");
      const m = n("m");
      const typen: Array<[number, number, string, string]> = [
        [1, 1, "1.1 Überlebensmanagement", "Wenig Einsatz für Aufgabe und Team."],
        [9, 1, "9.1 Befehl-Gehorsam-Management", "Leistung zählt, Bedürfnisse treten zurück."],
        [1, 9, "1.9 Glacéhandschuh-Management", "Gutes Klima, aber wenig Druck auf Ergebnisse."],
        [5, 5, "5.5 Organisationsmanagement", "Kompromiss mit genügender Leistung und Zufriedenheit."],
        [9, 9, "9.9 Teammanagement", "Hohe Leistung durch engagierte, einbezogene Beschäftigte."],
      ];
      const typ = [...typen].sort((a, b) => (a[0] - s) ** 2 + (a[1] - m) ** 2 - (b[0] - s) ** 2 - (b[1] - m) ** 2)[0];
      const px = (v: number) => 90 + ((v - 1) / 8) * 420;
      const py = (v: number) => 196 - ((v - 1) / 8) * 164;
      const grid = Array.from({ length: 9 }, (_, i) => `<line x1="${px(i + 1)}" y1="32" x2="${px(i + 1)}" y2="196" stroke="var(--line)"/><line x1="90" y1="${py(i + 1)}" x2="510" y2="${py(i + 1)}" stroke="var(--line)"/>`).join("");
      return {
        svg: `<svg class="lab-svg" viewBox="0 0 640 240" role="img" aria-label="Verhaltensgitter mit eingestelltem Führungsstil"><rect width="640" height="240" rx="9" fill="var(--surface)" stroke="var(--line)"/>${grid}${typen.map((t) => `<circle cx="${px(t[0])}" cy="${py(t[1])}" r="13" fill="var(--stage-accent)" fill-opacity="${t === typ ? 0.4 : 0.14}"/><text x="${px(t[0])}" y="${py(t[1]) + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">${t[0]}.${t[1]}</text>`).join("")}<circle cx="${px(s)}" cy="${py(m)}" r="7" fill="var(--focus)" stroke="var(--surface)" stroke-width="2"/><text x="300" y="226" text-anchor="middle" font-size="11" fill="var(--muted)">Sachorientierung →</text><text transform="translate(44 180) rotate(-90)" font-size="11" fill="var(--muted)">Menschenorientierung →</text></svg>`,
        rows: [
          ["Eingestellt", `${s}.${m}`],
          ["Nächster Grundtyp", typ[2]],
        ],
        note: typ[3],
        reached: hit({ team: s === 9 && m === 9, befehl: s === 9 && m === 1, glace: s === 1 && m === 9 }),
      };
    },
  },
} satisfies Record<string, Lab>;
