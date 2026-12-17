import { barSvg, plotSvg } from "./labs-svg";
import { control as c, goals, hit, sample, type Lab } from "./labs-model";
import {
  arbeitslosenquote,
  arbeitsmarkt,
  emissionshandel,
  fmt,
  hdi,
  lohnstueckkosten,
  marktmacht,
  multiplikator,
  schuldenpfad,
  termsOfTrade,
} from "./wirtschaft";

const P = (x: number, p = 1) => `${fmt(x, p)} %`;
const M = (x: number, p = 1) => `${fmt(x, p)} Mrd. €`;

export const VWL_LABS = {
  fiskal: {
    title: "Ein Euro, der weiterwandert",
    description: "Der Staat gibt zusätzlich Geld aus. Ein Teil des neuen Einkommens wird wieder für heimische Güter ausgegeben, der Rest wird gespart, versteuert oder fließt in Importe.",
    controls: [
      c("g", "Zusätzliche Staatsausgaben", 10, 1, 50, 1, "Mrd. €"),
      c("k", "Anteil, der erneut im Inland ausgegeben wird", 40, 0, 80, 5, "%"),
      c("v", "Verdrängte private Investitionen", 0, 0, 100, 5, "% des Impulses"),
    ],
    goals: goals(
      ["doppelt", "Erreiche einen Multiplikator von mindestens 2."],
      ["verpufft", "Finde eine Lage, in der die Gesamtwirkung nicht größer ist als der Impuls selbst."],
      ["gross", "Erzeuge mindestens 60 Mrd. € zusätzliche Nachfrage."],
    ),
    evaluate: (n) => {
      const netto = n("g") * (1 - n("v") / 100);
      const r = multiplikator(netto, n("k"));
      return {
        svg: barSvg(
          "Nachfrageimpuls in sechs Runden",
          r.runden.map((x, i) => ({ label: `${i + 1}. Runde`, value: x, display: M(x, 2), ...(i === 0 ? { tone: "accent" as const } : {}) })),
        ),
        rows: [
          ["Multiplikator", fmt(r.m)],
          ["Impuls nach Verdrängung", M(netto)],
          ["Gesamtwirkung im Modell", M(r.gesamt)],
        ],
        note: "Das Modell unterstellt freie Kapazitäten. Sind Betriebe ausgelastet, steigen eher die Preise als die Produktion.",
        reached: hit({ doppelt: r.m >= 2, verpufft: r.gesamt <= n("g") + 1e-9, gross: r.gesamt >= 60 }),
      };
    },
  },
  schulden: {
    title: "Wächst der Staat aus seinen Schulden heraus?",
    description: "Verfolge die Schuldenquote über 20 Jahre. Der Primärsaldo ist der Haushaltssaldo ohne Zinsausgaben: positiv bedeutet Überschuss.",
    controls: [
      c("q", "Schuldenquote heute", 80, 20, 160, 5, "% des BIP"),
      c("i", "Durchschnittszins", 3, 0, 8, 0.5, "%"),
      c("w", "Nominales Wachstum", 2, -2, 6, 0.5, "%"),
      c("p", "Primärsaldo", -1, -5, 4, 0.5, "% des BIP"),
    ],
    goals: goals(
      ["sinkt", "Senke die Schuldenquote in 20 Jahren trotz eines Primärdefizits."],
      ["sechzig", "Komme in 20 Jahren auf höchstens 60 %."],
      ["explodiert", "Zeige eine Quote, die sich in 20 Jahren mindestens verdoppelt."],
    ),
    evaluate: (n) => {
      const pfad = schuldenpfad(n("q"), n("i"), n("w"), n("p"), 20);
      const ende = pfad[20];
      return {
        svg: plotSvg({
          aria: "Schuldenquote über zwanzig Jahre",
          xLabel: "Jahre",
          yLabel: "Schulden in % des BIP",
          curves: [
            { label: "Quote", points: pfad.map((v, i) => [i, v]) },
            { label: "60 %", points: [[0, 60], [20, 60]], tone: "muted", dashed: true },
          ],
        }),
        rows: [
          ["Zinslast im 1. Jahr", `${P((n("q") * n("i")) / 100, 2)} des BIP`],
          ["Schuldenquote nach 20 Jahren", P(ende)],
        ],
        note:
          n("w") > n("i")
            ? "Das Wachstum liegt über dem Zins: Das BIP wächst schneller als die Zinslast."
            : "Der Zins liegt nicht unter dem Wachstum: Ohne Primärüberschuss sinkt die Quote nicht. (Ein negativer Wert der Quote hieße Nettovermögen.)",
        reached: hit({ sinkt: ende < n("q") && n("p") < 0, sechzig: ende <= 60, explodiert: ende >= 2 * n("q") }),
      };
    },
  },
  quote: {
    title: "Warum die Quote nicht alles zeigt",
    description: "Verteile Menschen eines Modelllandes. Wer an einer Maßnahme teilnimmt, zählt nicht als arbeitslos, aber zur Unterbeschäftigung.",
    controls: [
      c("e", "Erwerbstätige", 920, 700, 980, 10, "Tsd."),
      c("a", "Registrierte Arbeitslose", 80, 10, 200, 5, "Tsd."),
      c("m", "In Maßnahmen der Arbeitsförderung", 20, 0, 80, 5, "Tsd."),
      c("s", "Stille Reserve", 10, 0, 80, 5, "Tsd."),
    ],
    goals: goals(
      ["niedrig", "Senke die Arbeitslosenquote auf höchstens 5 %."],
      ["versteckt", "Erzeuge eine Unterbeschäftigung, die mindestens doppelt so groß ist wie die Arbeitslosigkeit."],
      ["krise", "Stelle eine Krise mit mindestens 15 % Arbeitslosenquote dar."],
    ),
    evaluate: (n) => {
      const q = arbeitslosenquote(n("a"), n("e"));
      const unter = n("a") + n("m");
      return {
        svg: barSvg("Menschen ohne Arbeit in Tausend", [
          { label: "Arbeitslos (in der Quote)", value: n("a"), display: `${fmt(n("a"), 0)} Tsd.`, tone: "accent" },
          { label: "In Maßnahmen (fehlt)", value: n("m"), display: `${fmt(n("m"), 0)} Tsd.`, tone: "danger" },
          { label: "Stille Reserve (fehlt)", value: n("s"), display: `${fmt(n("s"), 0)} Tsd.`, tone: "danger" },
        ]),
        rows: [
          ["Erwerbspersonen", `${fmt(n("e") + n("a"), 0)} Tsd.`],
          ["Arbeitslosenquote", P(q, 2)],
          ["Unterbeschäftigung (Modell)", `${fmt(unter, 0)} Tsd.`],
          ["Zusätzlich Stille Reserve", `${fmt(n("s"), 0)} Tsd.`],
        ],
        note: "Im Modell sind die Erwerbspersonen gleich Erwerbstätige plus registrierte Arbeitslose.",
        reached: hit({ niedrig: q <= 5, versteckt: unter >= 2 * n("a"), krise: q >= 15 }),
      };
    },
  },
  arbeitsmarkt: {
    title: "Klassisch oder keynesianisch?",
    description: "Verschiebe den Reallohn und die Güternachfrage. Bei schwacher Güternachfrage stellen die Betriebe bei jedem Lohn weniger Menschen ein.",
    controls: [
      c("w", "Reallohn", 20, 10, 32, 1, "€/Std."),
      c("g", "Güternachfrage", 0, -40, 20, 5, "% gegenüber normal"),
    ],
    goals: goals(
      ["klassisch", "Erzeuge Arbeitslosigkeit allein durch einen zu hohen Reallohn."],
      ["keynes", "Erzeuge Arbeitslosigkeit bei einem Lohn von 20 €, also ohne Lohnerhöhung."],
      ["mangel", "Erzeuge einen Arbeitskräftemangel."],
    ),
    evaluate: (n) => {
      const a = 100 * (1 + n("g") / 100);
      const r = arbeitsmarkt(a, 2, 0, 3, n("w"));
      return {
        svg: plotSvg({
          aria: "Arbeitsangebot und Arbeitsnachfrage in Abhängigkeit vom Reallohn",
          xLabel: "Reallohn in € je Stunde",
          yLabel: "Arbeit in Mio. Std.",
          curves: [
            { label: "Arbeitsangebot", points: sample(8, 34, (w) => arbeitsmarkt(a, 2, 0, 3, w).angebot), tone: "plain" },
            { label: "Arbeitsnachfrage", points: sample(8, 34, (w) => arbeitsmarkt(a, 2, 0, 3, w).nachfrage) },
          ],
          x: { at: n("w"), label: `${fmt(n("w"), 0)} €` },
          dot: { x: r.lohnGg, y: 3 * r.lohnGg, label: "Gleichgewicht" },
        }),
        rows: [
          ["Arbeitsnachfrage der Betriebe", `${fmt(r.nachfrage, 1)} Mio. Std.`],
          ["Arbeitsangebot", `${fmt(r.angebot, 1)} Mio. Std.`],
          [r.ueberschuss >= 0 ? "Arbeitslosigkeit" : "Arbeitskräftemangel", `${fmt(Math.abs(r.ueberschuss), 1)} Mio. Std.`],
        ],
        note: "Derselbe Überschuss kann zwei Ursachen haben. Davon hängt ab, welche Maßnahme hilft.",
        reached: hit({ klassisch: r.ueberschuss > 0 && n("g") === 0, keynes: r.ueberschuss > 0 && n("w") === 20 && n("g") < 0, mangel: r.ueberschuss < 0 }),
      };
    },
  },
  lohnstueck: {
    title: "Wie viel Lohnerhöhung ist drin?",
    description: "Vergleiche Lohnabschluss, Produktivitätsfortschritt und Preissteigerung. Die Lohnstückkosten zeigen, was eine Produktionseinheit an Arbeit kostet.",
    controls: [
      c("l", "Lohnabschluss", 4, 0, 10, 0.5, "%"),
      c("p", "Produktivitätswachstum", 1, -2, 5, 0.5, "%"),
      c("i", "Preissteigerung", 2, 0, 8, 0.5, "%"),
    ],
    goals: goals(
      ["neutral", "Halte die Lohnstückkosten stabil (höchstens 0,1 % Veränderung) bei steigendem Lohn."],
      ["real", "Erreiche mindestens 3 % mehr Reallohn."],
      ["kaufkraft", "Zeige einen Reallohnverlust trotz Lohnerhöhung."],
    ),
    evaluate: (n) => {
      const ls = lohnstueckkosten(n("l"), n("p"));
      const real = lohnstueckkosten(n("l"), n("i"));
      return {
        svg: barSvg("Löhne, Produktivität und Lohnstückkosten", [
          { label: "Nominallohn", value: n("l"), display: P(n("l")) },
          { label: "Reallohn", value: real, display: P(real, 2), tone: real < 0 ? "danger" : "accent" },
          { label: "Produktivität", value: n("p"), display: P(n("p")) },
          { label: "Lohnstückkosten", value: ls, display: P(ls, 2), tone: "accent" },
        ]),
        rows: [
          ["Verteilungsneutraler Spielraum (Produktivität + Preise)", P(n("p") + n("i"))],
          ["Abschluss minus Spielraum", `${fmt(n("l") - n("p") - n("i"), 1)} Prozentpunkte`],
        ],
        note: "Gewerkschaften betonen Kaufkraft und Nachfrage, Arbeitgeberverbände betonen Lohnstückkosten und Wettbewerbsfähigkeit.",
        reached: hit({ neutral: Math.abs(ls) <= 0.1 && n("l") > 0, real: real >= 3, kaufkraft: real < 0 && n("l") > 0 }),
      };
    },
  },
  sektoren: {
    title: "Eine Region im Strukturwandel",
    description: "In einer Modellregion mit 100.000 Beschäftigten gehen Industriearbeitsplätze verloren. Ein Teil der Betroffenen findet nach einer Weiterbildung eine Stelle im Dienstleistungssektor.",
    controls: [
      c("r", "Abbau in der Industrie je Jahr", 5, 0, 15, 1, "%"),
      c("w", "Wechsel in neue Arbeitsplätze", 50, 0, 100, 5, "%"),
      c("j", "Betrachtetes Jahr", 10, 1, 20, 1, ""),
    ],
    goals: goals(
      ["gelungen", "Halbiere die Industriebeschäftigung und halte den Verlust unter 3.000 Arbeitsplätzen."],
      ["krise", "Zeige eine Krise mit mehr als 20.000 verlorenen Arbeitsplätzen."],
      ["dienst", "Bringe den Dienstleistungsanteil auf mindestens 75 %."],
    ),
    evaluate: (n) => {
      const ind = (j: number) => 40000 * (1 - n("r") / 100) ** j;
      const die = (j: number) => 58000 + ((40000 - ind(j)) * n("w")) / 100;
      const i = ind(n("j"));
      const d = die(n("j"));
      const verlust = 40000 - i - (d - 58000);
      const anteil = (d / (d + i + 2000)) * 100;
      return {
        svg: plotSvg({
          aria: "Beschäftigte in Industrie und Dienstleistung",
          xLabel: "Jahr",
          yLabel: "Beschäftigte",
          curves: [
            { label: "Dienstleistung", points: sample(0, 20, die, 20) },
            { label: "Industrie", points: sample(0, 20, ind, 20), tone: "plain" },
          ],
          x: { at: n("j"), label: `Jahr ${n("j")}` },
        }),
        rows: [
          ["Industrie", fmt(i, 0)],
          ["Dienstleistung", fmt(d, 0)],
          ["Landwirtschaft (konstant)", "2.000"],
          ["Verlorene Arbeitsplätze", fmt(verlust, 0)],
          ["Anteil Dienstleistung", P(anteil)],
        ],
        note: "Nicht der Abbau allein entscheidet, sondern ob Menschen, Flächen und Betriebe schnell genug in neue Tätigkeiten wechseln.",
        reached: hit({ gelungen: i <= 20000 && verlust < 3000, krise: verlust > 20000, dienst: anteil >= 75 }),
      };
    },
  },
  foerderung: {
    title: "Investitionszuschuss: Anreiz oder Mitnahme?",
    description: "Eine strukturschwache Region fördert Investitionen. Manche Betriebe hätten auch ohne Zuschuss investiert: Das ist der Mitnahmeeffekt.",
    controls: [
      c("i", "Geförderte Investitionen", 100, 20, 300, 10, "Mio. €"),
      c("s", "Fördersatz", 20, 5, 45, 1, "%"),
      c("m", "Mitnahmeeffekt", 40, 0, 100, 5, "%"),
      c("a", "Neue Arbeitsplätze je Mio. € Investition", 4, 1, 10, 1, ""),
    ],
    goals: goals(
      ["effizient", "Senke die Förderkosten je zusätzlichem Arbeitsplatz unter 50.000 €."],
      ["teuer", "Zeige eine Förderung, die über 200.000 € je zusätzlichem Arbeitsplatz kostet."],
      ["viel", "Schaffe mindestens 600 zusätzliche Arbeitsplätze."],
    ),
    evaluate: (n) => {
      const mittel = (n("i") * n("s")) / 100;
      const brutto = n("i") * n("a");
      const netto = brutto * (1 - n("m") / 100);
      const je = netto > 0 ? (mittel * 1_000_000) / netto : null;
      return {
        svg: barSvg("Geförderte und zusätzliche Arbeitsplätze", [
          { label: "Geförderte Arbeitsplätze", value: brutto, display: fmt(brutto, 0) },
          { label: "davon zusätzlich", value: netto, display: fmt(netto, 0), tone: "accent" },
          { label: "ohnehin entstanden", value: brutto - netto, display: fmt(brutto - netto, 0), tone: "danger" },
        ]),
        rows: [
          ["Fördermittel", `${fmt(mittel, 1)} Mio. €`],
          ["Kosten je zusätzlichem Arbeitsplatz", je === null ? "kein zusätzlicher Arbeitsplatz" : `${fmt(je, 0)} €`],
        ],
        note: "Gute Förderbedingungen prüfen vorab, ob der Betrieb ohne Zuschuss genauso investiert hätte.",
        reached: hit({ effizient: je !== null && je < 50000, teuer: je !== null && je > 200000, viel: netto >= 600 }),
      };
    },
  },
  marktmacht: {
    title: "Wann vermutet das Gesetz Marktbeherrschung?",
    description: "Stelle die Anteile der fünf größten Anbieter ein. Übersteigt ihre Summe 100 %, werden alle Werte anteilig gekürzt; der Rest verteilt sich auf kleine Anbieter.",
    controls: [
      c("a", "Anbieter A", 18, 0, 70, 1, "%"),
      c("b", "Anbieter B", 14, 0, 50, 1, "%"),
      c("d", "Anbieter C", 10, 0, 40, 1, "%"),
      c("e", "Anbieter D", 8, 0, 30, 1, "%"),
      c("f", "Anbieter E", 6, 0, 30, 1, "%"),
    ],
    goals: goals(
      ["einzeln", "Löse die Vermutung für ein einzelnes Unternehmen aus (§ 18 Abs. 4 GWB)."],
      ["oligopol", "Löse nur die Vermutung für drei Unternehmen aus, ohne dass eines allein 40 % hat."],
      ["fuenf", "Löse die Vermutung für fünf Unternehmen aus, ohne dass drei zusammen 50 % haben."],
    ),
    evaluate: (n) => {
      const roh = ["a", "b", "d", "e", "f"].map(n);
      const summe = roh.reduce((x, y) => x + y, 0);
      const s = roh.map((x) => (summe > 100 ? (x / summe) * 100 : x));
      const r = marktmacht(s);
      return {
        svg: barSvg(
          "Marktanteile der fünf größten Anbieter",
          s.map((x, i) => ({ label: `Anbieter ${"ABCDE"[i]}`, value: x, display: P(x), ...(x >= 40 ? { tone: "danger" as const } : {}) })),
        ),
        rows: [
          ["Größter Anbieter (Grenze 40 %)", `${P(r.cr1)} ${r.einzeln ? "· Vermutung" : ""}`.trim()],
          ["Drei größte (Grenze 50 %)", `${P(r.cr3)} ${r.drei ? "· Vermutung" : ""}`.trim()],
          ["Fünf größte (Grenze zwei Drittel)", `${P(r.cr5)} ${r.fuenf ? "· Vermutung" : ""}`.trim()],
        ],
        note: "Die Vermutung ist widerlegbar. Verboten ist nicht die Marktmacht selbst, sondern ihr Missbrauch.",
        reached: hit({ einzeln: r.einzeln, oligopol: r.drei && !r.einzeln, fuenf: r.fuenf && !r.drei }),
      };
    },
  },
  emission: {
    title: "Wer vermeidet am günstigsten?",
    description: "Zwei Betriebe müssen zusammen CO₂ einsparen. Bei der Auflage spart jeder die Hälfte. Beim Zertifikatehandel kauft der eine, was der andere billiger einspart.",
    controls: [
      c("z", "Einsparziel", 100, 20, 200, 10, "t"),
      c("k1", "Anstieg der Grenzkosten Betrieb 1", 1, 0.5, 5, 0.5, "€/t je t"),
      c("k2", "Anstieg der Grenzkosten Betrieb 2", 1.5, 0.5, 5, 0.5, "€/t je t"),
    ],
    goals: goals(
      ["gleich", "Finde eine Lage, in der der Handel keinen Kostenvorteil bringt."],
      ["vorteil", "Spare durch den Handel mindestens 25 % der Kosten."],
      ["preis", "Treibe den Zertifikatspreis über 120 €/t."],
    ),
    evaluate: (n) => {
      const r = emissionshandel(n("k1"), n("k2"), n("z"));
      const anteil = (r.ersparnis / r.auflage) * 100;
      return {
        svg: barSvg("Kosten bei Auflage und bei Emissionshandel", [
          { label: "Kosten mit Auflage", value: r.auflage, display: `${fmt(r.auflage, 0)} €`, tone: "danger" },
          { label: "Kosten mit Handel", value: r.handel, display: `${fmt(r.handel, 0)} €`, tone: "accent" },
        ]),
        rows: [
          ["Betrieb 1 / Betrieb 2 vermeidet", `${fmt(r.v1, 1)} t / ${fmt(r.v2, 1)} t`],
          ["Zertifikatspreis im Gleichgewicht", `${fmt(r.preis)} €/t`],
          ["Ersparnis durch Handel", P(anteil)],
        ],
        note: "Das Umweltziel ist in beiden Fällen gleich hoch. Der Unterschied liegt in den Kosten.",
        reached: hit({ gleich: anteil < 0.01, vorteil: anteil >= 25, preis: r.preis > 120 }),
      };
    },
  },
  hdi: {
    title: "Drei Dimensionen, ein Index",
    description: "Stelle Lebenserwartung, Bildung und Einkommen eines Modelllandes ein. Der HDI ist das geometrische Mittel der drei Teilindizes.",
    controls: [
      c("l", "Lebenserwartung", 62, 45, 85, 1, "Jahre"),
      c("s", "Bisherige Schuljahre (Durchschnitt)", 5, 0, 15, 0.5, "Jahre"),
      c("e", "Erwartete Schuljahre", 10, 0, 18, 0.5, "Jahre"),
      c("b", "Bruttonationaleinkommen je Kopf", 3000, 500, 75000, 500, "KKP-$"),
    ],
    goals: goals(
      ["hoch", "Erreiche die Gruppe „sehr hohe Entwicklung“ (mindestens 0,800)."],
      ["reich-arm", "Zeige ein Land mit über 30.000 KKP-$, das trotzdem unter 0,700 bleibt."],
      ["bildung", "Erreiche mindestens 0,700, ohne das Einkommen über 10.000 KKP-$ zu heben."],
    ),
    evaluate: (n) => {
      const r = hdi(n("l"), n("s"), n("e"), n("b"));
      return {
        svg: barSvg("Teilindizes und HDI", [
          { label: "Gesundheit", value: r.gesundheit, display: fmt(r.gesundheit, 3) },
          { label: "Bildung", value: r.bildung, display: fmt(r.bildung, 3) },
          { label: "Einkommen", value: r.einkommen, display: fmt(r.einkommen, 3) },
          { label: "HDI", value: r.wert, display: fmt(r.wert, 3), tone: "accent" },
        ]),
        rows: [
          ["HDI", fmt(r.wert, 3)],
          ["Gruppe nach UNDP", r.wert >= 0.8 ? "sehr hoch" : r.wert >= 0.7 ? "hoch" : r.wert >= 0.55 ? "mittel" : "niedrig"],
        ],
        note: "KKP-$ sind Dollar nach Kaufkraft. Beim Einkommen zählt der Logarithmus: Zusätzliches Geld wirkt in armen Ländern stärker.",
        reached: hit({ hoch: r.wert >= 0.8, "reich-arm": n("b") > 30000 && r.wert < 0.7, bildung: r.wert >= 0.7 && n("b") <= 10000 }),
      };
    },
  },
  handel: {
    title: "Kakao gegen Maschinen",
    description: "Ein Land exportiert fast nur Kakao und importiert Maschinen. Verändere Weltmarktpreise und Zölle der Abnehmerländer.",
    controls: [
      c("k", "Exportpreisindex Kakao", 100, 50, 180, 5, ""),
      c("m", "Importpreisindex Maschinen", 110, 80, 180, 5, ""),
      c("z", "Zoll auf verarbeitete Schokolade", 20, 0, 40, 5, "%"),
    ],
    goals: goals(
      ["besser", "Verbessere die Terms of Trade auf über 120."],
      ["falle", "Zeige eine Lage, in der das Land mindestens doppelt so viel Kakao für eine Maschine braucht wie im Basisjahr."],
      ["verarbeitung", "Mache den Export von Schokolade für das Land lohnender als den Export von Rohkakao."],
    ),
    evaluate: (n) => {
      const tot = termsOfTrade(n("k"), n("m"));
      // Je Einheit: Schokolade erzielt 260 vor Zoll, 120 kostet die Verarbeitung.
      const schoko = 260 / (1 + n("z") / 100) - 120;
      return {
        svg: barSvg("Terms of Trade und Erlöse", [
          { label: "Terms of Trade", value: tot, display: fmt(tot, 1), tone: tot < 100 ? "danger" : "accent" },
          { label: "Erlös Rohkakao", value: n("k"), display: fmt(n("k"), 0) },
          { label: "Erlös Schokolade netto", value: schoko, display: fmt(schoko, 1) },
        ]),
        rows: [
          ["Terms of Trade", fmt(tot, 1)],
          ["Kakao für eine Maschine (Basisjahr = 1,00)", fmt(100 / tot)],
          ["Vorteil der Verarbeitung je Einheit", fmt(schoko - n("k"), 1)],
        ],
        note: "Höhere Zölle auf Verarbeitetes als auf Rohstoffe heißen Zolleskalation. Sie halten die Wertschöpfung in den Industrieländern.",
        reached: hit({ besser: tot > 120, falle: tot <= 50, verarbeitung: schoko > n("k") }),
      };
    },
  },
} satisfies Record<string, Lab>;
