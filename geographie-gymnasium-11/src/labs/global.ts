import { fmtDe } from "../figures/draw";
import { worldGeo11LayerMap } from "../figures/maps";
import { supplyChainBarsSvg, ternaryDiagramSvg } from "../figures/models";
import { esc } from "../workshop";
import { choice, num, range, readout, str, type LabDef } from "./core";

export const kartogrammLabor: LabDef = {
  id: "kartogramm-labor",
  title: "Weltkarte, Handelsströme, Kartogramm & Satellit schalten",
  intro: "Schalte zwischen den vier Darstellungsebenen um und löse die Auswertungsaufgaben.",
  note: "Die Weltkarte nutzt vereinfachte Natural-Earth-Umrisse; Kartogramm-Kreise zeigen Modellgrößenordnungen des Warenhandels.",
  initial: () => ({ layer: "umrisse" }),
  goals: [
    { text: "Ordne auf der Handelsrouten-Karte den zentralen Seeweg-Engpass nach Europa zu.", reached: (s) => str(s, "q-handel") === "0" },
    { text: "Deute im Kartogramm den Kontrast zwischen realer Fläche und Welthandelsanteil.", reached: (s) => str(s, "q-karto") === "0" },
    { text: "Erkenne einen räumlichen Prozess in der Satelliten-Ebene.", reached: (s) => str(s, "q-sat") === "0" },
  ],
  witnesses: [
    { layer: "handel", "q-handel": "0" },
    { layer: "kartogramm", "q-karto": "0" },
    { layer: "satellit", "q-sat": "0" },
  ],
  render: (s) => {
    const layer = str(s, "layer") as "umrisse" | "handel" | "kartogramm" | "satellit";
    const controls = choice("layer", "Darstellungsebene wählen", layer, [
      ["umrisse", "Umrisse & Gradnetz"],
      ["handel", "Seehandelsrouten"],
      ["kartogramm", "Kartogramm (Handel)"],
      ["satellit", "Satellit (Prozesse)"],
    ]);
    const mapSvg = worldGeo11LayerMap(layer);
    if (layer === "umrisse") {
      return controls + mapSvg + readout("Schalte oben auf „Seehandelsrouten“, „Kartogramm (Handel)“ oder „Satellit“, um Raumstrukturen auszuwerten.");
    }
    const spec = {
      handel: {
        qKey: "q-handel",
        q: "Welcher Engpass verbindet die Seehandelsroute von Singapur nach Rotterdam direkt mit dem Mittelmeer?",
        opts: [
          ["0", "Der Suezkanal zwischen Rotem Meer und Mittelmeer"],
          ["1", "Der Ural zwischen Europa und Westsibirien"],
          ["2", "Das Hochland von Tibet nördlich des Himalaya"],
        ] as Array<[string, string]>,
        ok: "Richtig: Der Suezkanal verkürzt den Seeweg zwischen Ostasien und Westeuropa um tausende Kilometer – Blockaden treffen sofort Lieferketten.",
        hint: "Verfolge die gestrichelte Route zwischen Singapur und Rotterdam auf der Karte.",
      },
      kartogramm: {
        qKey: "q-karto",
        q: "Was zeigt der Vergleich des Kreis-Kartogramms mit der physischen Fläche Russlands und Australiens?",
        opts: [
          ["0", "Ostasien und Europa dominieren den Warenhandel viel stärker, als ihre Landesfläche vermuten lässt"],
          ["1", "Flächenstarke Staaten haben automatisch immer den größten Anteil am Welthandel"],
          ["2", "Kartogramme stellen grundsätzlich nur Gebirgshöhen über 4000 m dar"],
        ] as Array<[string, string]>,
        ok: "Genau: Ein Kartogramm ersetzt maßstabstreue Landesfläche durch statistische Größe und entlarvt wirtschaftliche Ballungsräume.",
        hint: "Vergleiche die Größe der Kreise über Ostasien und Europa mit den Umrissen von Russland und Australien.",
      },
      satellit: {
        qKey: "q-sat",
        q: "Welchen räumlichen Wandel erfassen Satellitenzeitreihen am ehesten am Drei-Schluchten-Stausee oder in Jakutien?",
        opts: [
          ["0", "Veränderungen von Wasserflächen, Brandnarben und Permafrost-Thermokarst über Jahre"],
          ["1", "Verborgene gesetzliche Steuersätze eines Unternehmens"],
          ["2", "Die genaue Muttersprache aller befragten Haushalte"],
        ] as Array<[string, string]>,
        ok: "Treffer: Optische und thermische Satelliten erfassen sichtbare Oberflächenprozesse in großen, teils unzugänglichen Regionen.",
        hint: "Achte auf die markierten Ringe auf der Satelliten-Ebene.",
      },
    }[layer];
    const ans = s[spec.qKey];
    const fb = ans === "0" ? readout(esc(spec.ok), "good") : ans ? readout(esc(spec.hint), "warn") : "";
    return controls + mapSvg + choice(spec.qKey, spec.q, ans ?? "", spec.opts) + fb;
  },
};

export const dreiecksdiagramm: LabDef = {
  id: "dreiecksdiagramm",
  title: "Dreiecksdiagramm der Wirtschaftssektoren erkunden",
  intro: "Verändere Primär- und Sekundäranteil und lies ab, wie sich der Tertiärsektor auf 100 % ergänzt und der Punkt im Dreieck wandert.",
  note: "Die Summe der drei Erwerbstätigenanteile beträgt immer exakt 100 %.",
  initial: () => ({ primary: 20, secondary: 30 }),
  goals: [
    { text: "Stelle ein klassisches Agrarland ein (Primärsektor ≥ 45 %).", reached: (s) => num(s, "primary") >= 45 },
    { text: "Bilde ein stark industrialisiertes Schwellenland ab (Sekundärsektor ≥ 45 %).", reached: (s) => num(s, "secondary") >= 45 },
    { text: "Stelle eine moderne Dienstleistungsgesellschaft ein (Tertiärsektor ≥ 75 %).", reached: (s) => 100 - num(s, "primary") - num(s, "secondary") >= 75 },
  ],
  witnesses: [
    { primary: 45, secondary: 25 },
    { primary: 10, secondary: 45 },
    { primary: 5, secondary: 20 },
  ],
  render: (s) => {
    const p = num(s, "primary");
    const sec = num(s, "secondary");
    const t = 100 - p - sec;
    const type =
      t >= 75
        ? "Dienstleistungsgesellschaft (wie USA/Deutschland)"
        : sec >= 45
          ? "Industriell geprägtes Schwellenland"
          : p >= 45
            ? "Agrarisch geprägter Raum"
            : "Übergangsstruktur";
    return (
      range("primary", "Primärsektor (Landwirtschaft)", p, 0, 50, 5, `${fmtDe(p, 0)} %`) +
      range("secondary", "Sekundärsektor (Industrie & Bau)", sec, 5, 50, 5, `${fmtDe(sec, 0)} %`) +
      ternaryDiagramSvg(p, sec, t, type) +
      readout(`<strong>Tertiärsektor (Rest zu 100 %): ${fmtDe(t, 0)} %</strong> · Einordnung: ${esc(type)}`)
    );
  },
};

export const lieferketteBilanz: LabDef = {
  id: "lieferkette-bilanz",
  title: "Nachhaltigkeitsbilanz eines Smartphones steuern",
  intro: "Teste, wie Nutzungsdauer, Modulbauweise und Metallrecycling den jährlichen CO₂-Fußabdruck der Lieferkette senken.",
  note: "Didaktisches Modell: Vor der ersten Nutzung fallen rund 52–60 kg CO₂e für Rohstoffe und Halbleiterfertigung an.",
  initial: () => ({ years: 2, recycling: 20, repair: "wegwerf" }),
  goals: [
    {
      text: "Drücke die jährliche Klimabelastung durch längere Nutzung auf unter 16 kg CO₂e/Jahr.",
      reached: (s) => {
        const y = num(s, "years");
        const rec = num(s, "recycling");
        const base = str(s, "repair") === "modular" ? 52 : 60;
        return (base - rec * 0.2 + y * 4) / y < 16;
      },
    },
    { text: "Erhöhe das Metallrecycling auf mindestens 70 %.", reached: (s) => num(s, "recycling") >= 70 },
    { text: "Kombiniere modulare Bauweise mit mindestens 4 Jahren Nutzung.", reached: (s) => str(s, "repair") === "modular" && num(s, "years") >= 4 },
  ],
  witnesses: [
    { years: 5, recycling: 50, repair: "wegwerf" },
    { years: 2, recycling: 80, repair: "wegwerf" },
    { years: 4, recycling: 20, repair: "modular" },
  ],
  render: (s) => {
    const years = num(s, "years");
    const recycling = num(s, "recycling");
    const repair = str(s, "repair") as "wegwerf" | "modular";
    const baseProd = repair === "modular" ? 52 : 60;
    const recSave = recycling * 0.2;
    const total = baseProd - recSave + years * 4;
    const perYear = total / years;
    return (
      choice("repair", "Bauweise & Reparierbarkeit", repair, [
        ["wegwerf", "Verklebt (schwer reparierbar)"],
        ["modular", "Modular (Akku/Display tauschbar)"],
      ]) +
      range("years", "Nutzungsdauer", years, 1, 6, 0.5, `${fmtDe(years, 1)} Jahre`) +
      range("recycling", "Metall-Recyclingquote", recycling, 0, 90, 10, `${fmtDe(recycling, 0)} %`) +
      supplyChainBarsSvg(repair === "modular" ? "Modular" : "Verklebt", total, perYear, recycling) +
      readout(
        `Herstellung + Nutzung gesamt: <strong>${fmtDe(total, 1)} kg CO₂e</strong> · Pro Nutzungsjahr: <strong>${fmtDe(perYear, 1)} kg CO₂e/Jahr</strong> · Recycling: <strong>${fmtDe(recycling, 0)} %</strong>`,
        perYear < 16 && recycling >= 70 ? "good" : "",
      )
    );
  },
};
