import {
  REDOX_SERIES,
  SOLUBILITY_PRODUCTS,
  boltzmannFractionPct,
  calorimetryEnthalpyKjMol,
  electricWorkJ,
  gasEvolutionVolumeMl,
  gibbsFreeEnthalpyKj,
  haberBoschYieldPercent,
  instantaneousRateMlS,
  massActionQuotient,
  meanReactionRate,
  mesomerieEnergyKjMol,
  nernstPotential,
  standardCellVoltage,
  tippingTempK,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabDefinition, LabKind } from "../model/types";
import {
  Plot,
  arrow,
  circle,
  clipped,
  handle,
  infoBox,
  line,
  open,
  path,
  polygon,
  rect,
  text,
} from "./svg";

const KIN_PLOT = new Plot(0, 42, 0, 110, { x: 48, y: 20, w: 446, h: 266 });
const MB_PLOT = new Plot(0, 90, 0, 0.045, { x: 48, y: 22, w: 446, h: 248 });
const PROF_PLOT = new Plot(0, 100, -40, 140, { x: 48, y: 22, w: 446, h: 248 });
const EQ_PLOT = new Plot(0, 100, 0, 1.1, { x: 48, y: 22, w: 446, h: 170 });
const HB_PLOT = new Plot(200, 600, 0, 100, { x: 48, y: 22, w: 446, h: 248 });
const NERNST_PLOT = new Plot(-4, 0, 0, 0.9, { x: 256, y: 26, w: 238, h: 238 });
const GIBBS_PLOT = new Plot(250, 1350, -200, 260, { x: 56, y: 22, w: 438, h: 248 });

function makeLabsLb5To8(): Record<LabKind, LabDefinition> {
  return {
    // ── LB 5 ────────────────────────────────────────────────────────────────
    "rohstoffe-energietraeger": {
      kind: "rohstoffe-energietraeger",
      title: "Fossil, Biogas & Power-to-Gas",
      intro: "Vergleiche Energiedichte, stoffliche Nutzung und Netto-CO₂-Bilanz je nach Anteil erneuerbaren Stroms.",
      params: [
        {
          type: "choice",
          key: "carrier",
          label: "Energieträger",
          value: 0,
          options: [
            { value: 0, label: "Steinkohle (fossil)" },
            { value: 1, label: "Erdgas / Methan (fossil)" },
            { value: 2, label: "Bioethanol (nachwachsend)" },
            { value: 3, label: "Power-to-Gas (Methan aus CO₂ + H₂)" },
          ],
        },
        { type: "range", key: "renew", label: "Ökostrom-Anteil (für H₂)", unit: "%", min: 0, max: 100, step: 25, value: 0 },
      ],
      readouts: [
        {
          key: "co2",
          label: "Spezifische Netto-CO₂-Emission",
          unit: "g/MJ",
          digits: 0,
          emphasis: true,
          compute: (v) => {
            if (v.carrier === 0) return 94;
            if (v.carrier === 1) return 56;
            if (v.carrier === 2) return 26;
            return Math.round(98 * (1 - v.renew / 100) + 6);
          },
        },
        {
          key: "note",
          label: "Stoffliche / energetische Einordnung",
          compute: (v) =>
            v.carrier <= 1
              ? "Endliche fossile Vorräte, Netto-Freisetzung aus geologischen Speichern"
              : v.carrier === 2
                ? "Geschlossener Kurzfrist-Kreislauf, aber Anbaufläche & Prozessenergie nötig"
                : v.renew >= 75
                  ? "Nahezu klimaneutraler Speicher für Überschuss-Ökostrom"
                  : "Mit Graustrom schlechtere Bilanz als Erdgas!",
        },
      ],
      goals: [
        { id: "bio", text: "Nachwachsenden Energieträger Bioethanol vergleichen", check: (v) => v.carrier === 2 },
        { id: "ptg-green", text: "Power-to-Gas mit ≥ 75 % Ökostrom prüfen", check: (v) => v.carrier === 3 && v.renew >= 75 },
        { id: "low-co2", text: "Netto-Emission auf ≤ 30 g CO₂/MJ senken", check: (_v, r) => Number(r.co2) <= 30 },
      ],
      view: {
        render(v, r) {
          const co2 = Number(r.co2);
          const names = ["Steinkohle", "Erdgas", "Bioethanol", "Power-to-Gas (CH₄)"];
          const bars = [
            { lbl: "Steinkohle", val: 94, active: v.carrier === 0 },
            { lbl: "Erdgas", val: 56, active: v.carrier === 1 },
            { lbl: "Bioethanol", val: 26, active: v.carrier === 2 },
            { lbl: "Power-to-Gas", val: Math.round(98 * (1 - v.renew / 100) + 6), active: v.carrier === 3 },
          ]
            .map((b, idx) => {
              const y = 76 + idx * 46;
              const w = (b.val / 110) * 260;
              return (
                text(146, y + 18, b.lbl, b.active ? "lab-text-ok" : "lab-text-small", "end") +
                rect(158, y, w, 24, b.active ? (b.val <= 30 ? "lab-bar-ok" : "lab-bar-b") : "lab-bar-a", 'rx="5"') +
                text(166 + w, y + 17, `${b.val} g/MJ`, "lab-text-small", "start")
              );
            })
            .join("");
          return (
            open("Rohstoffe & Power-to-Gas") +
            text(260, 28, `Netto-CO₂-Bilanz: ${names[v.carrier]} (${co2} g/MJ)`, "lab-text", "middle") +
            bars +
            rect(32, 266, 456, 34, "lab-panel", 'rx="8"') +
            text(260, 288, String(r.note), "lab-text-small", "middle") +
            text(260, 322, "Power-to-Gas speichert Ökostrom in H₂ und CH₄.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "systeme-energie-enthalpie": {
      kind: "systeme-energie-enthalpie",
      title: "Offene, geschlossene, isolierte Systeme & ΔH",
      intro: "Beobachte Stoff- und Energieaustausch sowie den Unterschied zwischen ΔrU (konstantes V) und ΔrH (konstantes p).",
      params: [
        { type: "choice", key: "sys", label: "Thermodynamisches System", value: 0, options: [{ value: 0, label: "Offenes System (Becherglas)" }, { value: 1, label: "Geschlossenes System (beweglicher Kolben)" }, { value: 2, label: "Isoliertes System (Kalorimeter)" }] },
        { type: "range", key: "nFuel", label: "Verbrannte Stoffmenge n", unit: "mol", min: 0.01, max: 0.04, step: 0.01, value: 0.01, digits: 2 },
        { type: "choice", key: "fuel", label: "Molekülbau", value: 0, options: [{ value: 0, label: "Methan (CH₄, unpolar)" }, { value: 1, label: "Methanol (CH₃OH, teiloxidiert)" }] },
      ],
      readouts: [
        {
          key: "deltaT",
          label: "Temperaturanstieg ΔT (im 250-g-Kalorimeter)",
          unit: "K",
          digits: 1,
          emphasis: true,
          compute: (v) => {
            const dH = v.fuel === 0 ? -890.3 : -726;
            return (-dH * v.nFuel * 1000) / (250 * 4.18);
          },
        },
        {
          key: "exchange",
          label: "Austausch mit Umgebung",
          compute: (v) =>
            v.sys === 0 ? "Stoff UND Energie (Wärme, Arbeit)" : v.sys === 1 ? "Nur Energie (Q und Volumenarbeit w), kein Stoff" : "Weder Stoff noch Energie (ΔU = 0 gesamt)",
        },
      ],
      goals: [
        { id: "closed", text: "Geschlossenes System mit beweglichem Kolben (ΔH = q_p) untersuchen", check: (v) => v.sys === 1 },
        { id: "iso", text: "Isoliertes Kalorimeter mit n ≥ 0,03 mol testen", check: (v) => v.sys === 2 && v.nFuel >= 0.03 },
        { id: "bond", text: "Teiloxidierten Alkohol im Je-desto-Vergleich prüfen", check: (v) => v.fuel === 1 },
      ],
      view: {
        render(v, r) {
          const dT = Number(r.deltaT);
          const tempH = Math.min(110, 20 + dT * 2.2);
          const lid =
            v.sys === 0
              ? text(155, 76, "offen: Stoff + Energie", "lab-text-b", "middle")
              : v.sys === 1
                ? rect(88, 92, 134, 16, "lab-chip", 'rx="3"') + arrow(155, 92, 155, 62, "lab-side-a", 2.5) + text(155, 54, "Volumenarbeit w = −p·ΔV", "lab-text-a", "middle")
                : rect(70, 74, 170, 200, "lab-insulation", 'rx="12"');
          return (
            open("Thermodynamische Systeme") +
            text(260, 26, String(r.exchange), "lab-text", "middle") +
            lid +
            rect(88, 94, 134, 162, "lab-glass", 'rx="10"') +
            rect(92, 162, 126, 90, "lab-water", 'rx="6"') +
            rect(290, 92, 22, 164, "lab-glass", 'rx="10"') +
            rect(295, 250 - tempH, 12, tempH, "lab-thermo", 'rx="5"') +
            text(324, 146, `ΔT = +${fmt(dT, 1)} K`, "lab-text-big", "start") +
            text(324, 176, `n = ${fmt(v.nFuel, 2)} mol`, "lab-text-small", "start") +
            text(324, 200, v.fuel === 0 ? "Methan (−890,3): unpolare C–H" : "Methanol (−726): polare C–O/O–H", "lab-text-small", "start") +
            text(324, 224, `ΔH = ${fmt(calorimetryEnthalpyKjMol(250, dT, v.nFuel), 0)} kJ/mol`, "lab-text-ok", "start") +
            text(260, 318, "Höherer H-Anteil ergibt größere Verbrennungswärme.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "satz-von-hess": {
      kind: "satz-von-hess",
      title: "Satz von Hess & Bildungsenthalpien",
      intro: "Vergleiche den direkten Reaktionsweg mit dem Umweg über die Elemente (Standard-Bildungsenthalpien).",
      params: [
        {
          type: "choice",
          key: "rxn",
          label: "Reaktion",
          value: 0,
          options: [
            { value: 0, label: "CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)" },
            { value: 1, label: "N₂(g) + 3 H₂(g) → 2 NH₃(g)" },
            { value: 2, label: "CaCO₃(s) → CaO(s) + CO₂(g)" },
          ],
        },
        { type: "choice", key: "route", label: "Weg", value: 0, options: [{ value: 0, label: "Direkte Reaktion" }, { value: 1, label: "Hess-Kreisprozess über Elemente" }] },
      ],
      readouts: [
        { key: "drH", label: "Δ_r H°", unit: "kJ/mol", digits: 1, emphasis: true, compute: (v) => [-890.3, -92.2, 178.3][v.rxn] },
        { key: "exoEndo", label: "Charakter", compute: (v) => (v.rxn === 2 ? "endotherm (ΔH > 0)" : "exotherm (ΔH < 0)") },
      ],
      goals: [
        { id: "hess-ch4", text: "Hess-Umweg bei der Methanverbrennung (−890,3 kJ/mol) einblenden", check: (v) => v.rxn === 0 && v.route === 1 },
        { id: "nh3", text: "Standard-Reaktionsenthalpie der Ammoniaksynthese ablesen", check: (v) => v.rxn === 1 && v.route === 1 },
        { id: "endo", text: "Endothermes Kalkbrennen (+178,3 kJ/mol) untersuchen", check: (v) => v.rxn === 2 },
      ],
      view: {
        render(v, r) {
          const exo = v.rxn !== 2;
          const eductY = exo ? 98 : 220;
          const prodY = exo ? 228 : 96;
          const elemY = 58;
          const hessPaths = v.route
            ? line(140, eductY, 260, elemY, "lab-dashed") +
              line(260, elemY, 380, prodY, "lab-dashed") +
              circle(260, elemY, 5, "lab-point-b") +
              text(260, elemY - 12, "Elemente (Δ_f H° = 0)", "lab-text-b", "middle")
            : "";
          return (
            open("Satz von Hess") +
            text(260, 26, `Enthalpie ist eine Zustandsgröße: Δ_r H° = ${fmt(Number(r.drH), 1)} kJ/mol`, "lab-text", "middle") +
            line(74, eductY, 198, eductY, "lab-side-a") +
            text(136, eductY - 10, "Edukte", "lab-text-a", "middle") +
            line(322, prodY, 446, prodY, "lab-side-ok") +
            text(384, prodY - 10, "Produkte", "lab-text-ok", "middle") +
            arrow(260, eductY, 260, prodY, exo ? "lab-side-b" : "lab-side-a", 3) +
            text(274, (eductY + prodY) / 2, `Δ_r H° = ${fmt(Number(r.drH), 1)} kJ/mol`, "lab-text", "start") +
            hessPaths +
            text(260, 320, "Δ_r H° = ∑ Δ_f H°(Prod) − ∑ Δ_f H°(Ed) (wegunabhängig).", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "alkane-alkene-mechanismen": {
      kind: "alkane-alkene-mechanismen",
      title: "Radikalische Substitution vs. Elektrophile Addition",
      intro: "Verfolge Homolyse (S_R am Alkan) und Heterolyse (A_E am Alken) Schritt für Schritt.",
      params: [
        { type: "choice", key: "mech", label: "Reaktionstyp", value: 0, options: [{ value: 0, label: "S_R: Alkan + Br₂ (Licht, Homolyse)" }, { value: 1, label: "A_E: Alken + Br₂ (Dunkelheit, Heterolyse)" }] },
        { type: "range", key: "step", label: "Mechanismus-Schritt", unit: "", min: 0, max: 3, step: 1, value: 0 },
      ],
      readouts: [
        {
          key: "stageName",
          label: "Schritt",
          emphasis: true,
          compute: (v) =>
            v.mech === 0
              ? ["0. Ausgangsstoffe", "1. Start: Homolyse Br–Br → 2 Br•", "2. Kettenfortpflanzung: Alkylradikal + HBr", "3. Abbruch: Rekombination zweier Radikale"][v.step]
              : ["0. Ethen + Br₂ (polarisiert)", "1. Elektrophiler Angriff → π-Komplex", "2. Bromonium-Ion + Br⁻ (Heterolyse)", "3. trans-1,2-Dibromethan (A_E abgeschlossen)"][v.step],
        },
        { key: "cleavage", label: "Bindungsspaltung", compute: (v) => (v.mech === 0 ? "Homolyse (je 1 e⁻ an jeden Partner)" : "Heterolyse (Elektronenpaar bleibt bei einem Partner)") },
      ],
      goals: [
        { id: "sr-chain", text: "Kettenreaktion der S_R (Schritt 2) durchlaufen", check: (v) => v.mech === 0 && v.step === 2 },
        { id: "ae-ion", text: "Bromonium-Zwischenstufe bei der A_E (Schritt 2) untersuchen", check: (v) => v.mech === 1 && v.step === 2 },
        { id: "ae-end", text: "Vollständige Entfärbung beim Produkt der A_E (Schritt 3) erreichen", check: (v) => v.mech === 1 && v.step === 3 },
      ],
      view: {
        render(v, r) {
          const eqs =
            v.mech === 0
              ? ["CH₃–CH₃ + Br–Br", "Br–Br —(h·ν)→ Br• + •Br", "R–H + Br• → R• + HBr;  R• + Br₂ → R–Br + Br•", "R• + •Br → R–Br (oder R• + •R → R–R)"]
              : ["H₂C=CH₂ + Brδ⁺–Brδ⁻", "H₂C=CH₂ ··· Br⁺–Br⁻ (π-Komplex)", "cyclisches Bromonium-Ion [C₂H₄Br]⁺ + |Br|⁻", "Br–CH₂–CH₂–Br (trans-Addition)"];
          return (
            open("Reaktionsmechanismen") +
            text(260, 28, String(r.stageName), "lab-text", "middle") +
            rect(36, 62, 448, 128, "lab-box", 'rx="12"') +
            text(260, 120, eqs[v.step], "lab-text-big", "middle") +
            text(260, 158, v.mech === 0 ? "Ungepaarte Elektronen (Radikale): sehr reaktiv, Licht nötig" : "Elektronenpaare verschieben sich: Nucleophil (π) + Elektrophil (Brδ⁺)", "lab-text-small", "middle") +
            rect(36, 212, 448, 66, "lab-panel", 'rx="10"') +
            text(260, 240, String(r.cleavage), "lab-text-a", "middle") +
            text(260, 262, v.mech === 0 ? "Alkan + Br₂ reagiert erst im Licht unter HBr-Entwicklung." : "Alken entfärbt Bromwasser sofort ohne Licht und ohne HBr.", "lab-text-small", "middle") +
            text(260, 322, "Homolyse → Radikale (S_R) · Heterolyse → Ionen (A_E).", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "halogenkohlenwasserstoffe": {
      kind: "halogenkohlenwasserstoffe",
      title: "Halogenkohlenwasserstoffe & Ozonabbau",
      intro: "Untersuche Persistenz, Ozonabbaupotential (ODP) und Treibhauspotential (GWP) von FCKW, FKW und modernen HFOs.",
      params: [
        { type: "choice", key: "sub", label: "Stoffklasse", value: 0, options: [{ value: 0, label: "FCKW: CCl₂F₂ (früher Treib-/Kältemittel)" }, { value: 1, label: "FKW: CF₄ (sehr persistent)" }, { value: 2, label: "HFO: CF₃–CF=CH₂ (mit C=C-Bindung)" }] },
        { type: "range", key: "alt", label: "Höhe in der Atmosphäre", unit: "km", min: 5, max: 30, step: 5, value: 5 },
      ],
      readouts: [
        { key: "odp", label: "Ozonabbaupotential (ODP)", emphasis: true, compute: (v) => (v.sub === 0 ? "Hoch (1,0): Cl• baut O₃ katalytisch ab" : "0 (kein Chlor/Brom im Molekül)") },
        { key: "gwp", label: "Treibhauspotential (GWP₁₀₀) & Lebensdauer", compute: (v) => ["GWP ~ 10 900 · ~100 Jahre", "GWP ~ 6 630 · > 10 000 Jahre", "GWP < 1 · wenige Tage (Abbau durch OH•)"][v.sub] },
      ],
      goals: [
        { id: "strat", text: "FCKW in der Stratosphäre (≥ 25 km, UV-C) aktivieren", check: (v) => v.sub === 0 && v.alt >= 25 },
        { id: "fkw", text: "Chlorfreien FKW prüfen (ODP = 0, aber extrem hohes GWP)", check: (v) => v.sub === 1 },
        { id: "hfo", text: "HFO mit C=C-Doppelbindung und geringer Verweilzeit vergleichen", check: (v) => v.sub === 2 },
      ],
      view: {
        render(v, r) {
          const inStrat = v.alt >= 20;
          const clActive = v.sub === 0 && inStrat;
          const layerY = 250 - ((v.alt - 5) / 25) * 180;
          return (
            open("Halogenkohlenwasserstoffe") +
            rect(34, 48, 200, 110, "lab-fill-c", 'rx="8"') +
            rect(34, 158, 200, 110, "lab-fill-a", 'rx="8"') +
            text(134, 72, "Stratosphäre (UV-C, O₃)", "lab-text-small", "middle") +
            text(134, 180, "Troposphäre (Wetter)", "lab-text-small", "middle") +
            circle(134, layerY, 12, "lab-atom-cl") +
            text(134, layerY + 4, `${v.alt}`, "lab-atom-label", "middle") +
            rect(256, 48, 232, 220, clActive ? "lab-fill-bad" : "lab-panel", 'rx="10"') +
            text(372, 82, clActive ? "Katalytischer Ozonabbau!" : "Stabilität in dieser Schicht", clActive ? "lab-text-bad" : "lab-text", "middle") +
            text(372, 118, clActive ? "Cl• + O₃ → ClO• + O₂" : "Keine C–Cl-Spaltung hier", "lab-text-small", "middle") +
            text(372, 142, clActive ? "ClO• + O → Cl• + O₂" : String(r.odp), "lab-text-small", "middle") +
            text(372, 188, String(r.gwp), "lab-text-a", "middle") +
            text(260, 318, "C–F-Bindung sehr stabil; C=C erlaubt raschen Abbau.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "aromaten-benzol-mesomerie": {
      kind: "aromaten-benzol-mesomerie",
      title: "Benzol: Mesomerieenergie & Orbitalmodell",
      intro: "Vergleiche hypothetisches Cyclohexatrien mit dem realen delokalisierten Benzol-Ring anhand der Hydrierungsenthalpie.",
      params: [
        { type: "choice", key: "mode", label: "Darstellung", value: 0, options: [{ value: 0, label: "Kekulé-Grenzstrukturen" }, { value: 1, label: "Hydrierungsenthalpie-Leiter" }] },
        { type: "range", key: "deloc", label: "Delokalisierungsgrad", unit: "%", min: 0, max: 100, step: 25, value: 0 },
      ],
      readouts: [
        { key: "meso", label: "Mesomerieenergie (Stabilisierung)", unit: "kJ/mol", digits: 0, emphasis: true, compute: (v) => Math.round((mesomerieEnergyKjMol(-360, -208) * v.deloc) / 100) },
        { key: "lengths", label: "C–C-Bindungslängen", compute: (v) => (v.deloc === 100 ? "Alle sechs C–C-Bindungen gleich lang (139 pm)" : "Alternierend 154 pm (Einfach) / 134 pm (Doppel)") },
      ],
      goals: [
        { id: "full-deloc", text: "Vollständige Delokalisierung (100 %, 152 kJ/mol) einstellen", check: (v) => v.deloc === 100 },
        { id: "ladder", text: "Zur Hydrierungsenthalpie-Leiter wechseln", check: (v) => v.mode === 1 },
        { id: "both", text: "Auf der Energieleiter die volle Mesomeriestabilisierung vergleichen", check: (v) => v.mode === 1 && v.deloc === 100 },
      ],
      view: {
        render(v, r) {
          if (v.mode === 1) {
            return (
              open("Benzol Hydrierungsenthalpie") +
              text(260, 26, "Hydrierung zu Cyclohexan: Hypothese vs. Messung", "lab-text", "middle") +
              line(80, 74, 210, 74, "lab-side-b") +
              text(145, 64, "3 C=C isoliert (−360)", "lab-text-b", "middle") +
              line(80, 148, 210, 148, "lab-side-ok") +
              text(145, 138, "Benzol real (−208)", "lab-text-ok", "middle") +
              line(320, 248, 450, 248, "lab-side-a") +
              text(385, 238, "Cyclohexan (0)", "lab-text-a", "middle") +
              arrow(145, 78, 145, 144, "lab-side-c", 3) +
              text(160, 114, `Mesomerie: ${r.meso} kJ/mol`, "lab-text-c", "start") +
              arrow(280, 152, 280, 246, "lab-side-ok", 2.5) +
              text(290, 204, "−208 kJ/mol", "lab-text-ok", "start") +
              text(260, 318, "Benzol liegt 152 kJ/mol tiefer als Cyclohexatrien.", "lab-text-small", "middle") +
              "</svg>"
            );
          }
          const hex = (cx: number, cy: number, rad: number) =>
            polygon(
              [0, 1, 2, 3, 4, 5].map((k) => ({
                x: cx + rad * Math.cos(((60 * k - 30) * Math.PI) / 180),
                y: cy + rad * Math.sin(((60 * k - 30) * Math.PI) / 180),
              })),
              "lab-fill-a",
            );
          return (
            open("Mesomerie des Benzols") +
            text(260, 28, `Delokalisierung: ${v.deloc} % · ${r.lengths}`, "lab-text-small", "middle") +
            hex(134, 152, 54) +
            text(134, 230, "Grenzstruktur 1", "lab-text-small", "middle") +
            arrow(204, 152, 250, 152, "lab-ink", 2) +
            arrow(250, 152, 204, 152, "lab-ink", 2) +
            hex(320, 152, 54) +
            text(320, 230, "Grenzstruktur 2", "lab-text-small", "middle") +
            (v.deloc >= 50 ? hex(442, 152, 40) + circle(442, 152, 22, "lab-orbit") + text(442, 214, "π-Sextett", "lab-text-ok", "middle") : "") +
            text(260, 318, `Delokalisiertes π-Sextett: Stabilisierung ${r.meso} kJ/mol`, "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "induktive-mesomere-effekte": {
      kind: "induktive-mesomere-effekte",
      title: "Induktive & mesomere Effekte (Acidität/Basizität)",
      intro: "Vergleiche die Stabilität von Anionen und Kationen durch −I/−M- vs. +I/+M-Effekte.",
      params: [
        { type: "choice", key: "pair", label: "Stoffgruppe", value: 0, options: [{ value: 0, label: "Säuren: Ethanol · Phenol · Essigsäure" }, { value: 1, label: "Basen: Ethylamin · Ammoniak · Anilin" }] },
        { type: "choice", key: "focus", label: "Vergleichsstoff", value: 0, options: [{ value: 0, label: "Aliphatisch (Ethanol / Ethylamin)" }, { value: 1, label: "Aromatisch (Phenol / Anilin)" }, { value: 2, label: "Carbonsäure / Vergleichsbase" }] },
      ],
      readouts: [
        {
          key: "pka",
          label: "pK_s / pK_b (25 °C)",
          emphasis: true,
          compute: (v) =>
            v.pair === 0
              ? ["pK_s = 16,0 (Ethanol)", "pK_s = 10,0 (Phenol, Phenolat-Mesomerie)", "pK_s = 4,8 (Essigsäure, Carboxylat-Mesomerie)"][v.focus]
              : ["pK_b = 3,3 (Ethylamin, +I)", "pK_b = 9,4 (Anilin, +M-Delokalisierung)", "pK_b = 4,8 (Ammoniak, Referenz)"][v.focus],
        },
        {
          key: "reason",
          label: "Elektronischer Effekt",
          compute: (v) =>
            v.pair === 0
              ? ["+I-Effekt destabilisiert Ethanolat-Ion", "Mesomere Ladungsdelokalisierung im Phenolat-Ion", "Zwei äquivalente C=O/C–O⁻-Grenzstrukturen"][v.focus]
              : ["+I-Effekt stabilisiert Ammonium-Kation", "Freies e⁻-Paar am N in Benzolring delokalisiert", "Kein Ring- oder Alkyl-Effekt"][v.focus],
        },
      ],
      goals: [
        { id: "phenol", text: "Phenol (pK_s = 10,0) durch mesomere Stabilisierung des Phenolats prüfen", check: (v) => v.pair === 0 && v.focus === 1 },
        { id: "acetate", text: "Stärkere Acidität der Essigsäure (pK_s = 4,8) vergleichen", check: (v) => v.pair === 0 && v.focus === 2 },
        { id: "anilin", text: "Schwache Basizität von Anilin (pK_b = 9,4) über Delokalisierung erklären", check: (v) => v.pair === 1 && v.focus === 1 },
      ],
      view: {
        render(v, r) {
          const vals = v.pair === 0 ? [16, 10, 4.8] : [3.3, 9.4, 4.8];
          const labels = v.pair === 0 ? ["Ethanol", "Phenol", "Essigsäure"] : ["Ethylamin", "Anilin", "Ammoniak"];
          const bars = vals.map((p, idx) => {
            const y = 78 + idx * 54;
            const w = (p / 18) * 260;
            const active = idx === v.focus;
            return (
              text(136, y + 18, labels[idx], active ? "lab-text-ok" : "lab-text-small", "end") +
              rect(148, y, w, 24, active ? "lab-bar-ok" : "lab-bar-a", 'rx="5"') +
              text(156 + w, y + 17, fmt(p, 1), "lab-text-small", "start")
            );
          }).join("");
          return (
            open("I- und M-Effekte") +
            text(260, 28, `${r.pka}`, "lab-text", "middle") +
            bars +
            rect(36, 250, 448, 42, "lab-panel", 'rx="8"') +
            text(260, 276, String(r.reason), "lab-text-small", "middle") +
            text(260, 322, "Kleiner pK_s = starke Säure; kleiner pK_b = starke Base.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "elektrophile-aromatische-substitution": {
      kind: "elektrophile-aromatische-substitution",
      title: "Elektrophile aromatische Substitution & SSS/KKK",
      intro: "Steuere den Reaktionsweg von Benzol/Toluol + Brom durch den Energieverlauf (S_EAr) und die Bedingungen (Kälte+Kat vs. Licht+Hitze).",
      params: [
        { type: "choice", key: "cond", label: "Bedingungen bei Toluol + Br₂", value: 0, options: [{ value: 0, label: "KKK: Kälte, Katalysator (FeBr₃), Kern" }, { value: 1, label: "SSS: Siedehitze, Sonnenlicht, Seitenkette" }] },
        { type: "range", key: "coord", label: "Reaktionsfortschritt", unit: "%", min: 0, max: 100, step: 25, value: 0 },
      ],
      readouts: [
        {
          key: "phase",
          label: "Zustand im Profil",
          emphasis: true,
          compute: (v) =>
            v.cond === 1
              ? ["Edukte (Toluol + Br₂)", "Radikalstart", "Benzylradikal (S_R)", "S_R an der Methylgruppe (Seitenkette)", "Benzylbromid + HBr"][Math.round(v.coord / 25)]
              : ["Edukte (Aromat + Br₂/FeBr₃)", "π-Komplex", "σ-Komplex (Wheland-Zwischenstufe)", "Rückbildung der Aromatizität (−H⁺)", "Brombenzol/-toluol + HBr (Kern)"][Math.round(v.coord / 25)],
        },
      ],
      goals: [
        { id: "sigma", text: "Energieminimum des σ-Komplexes bei S_EAr (50 %) untersuchen", check: (v) => v.cond === 0 && v.coord === 50 },
        { id: "kkk", text: "Kernsubstitution (KKK) vollständig bis 100 % durchlaufen", check: (v) => v.cond === 0 && v.coord === 100 },
        { id: "sss", text: "Auf SSS-Bedingungen (Seitenkette, 100 %) umschalten", check: (v) => v.cond === 1 && v.coord === 100 },
      ],
      view: {
        render(v, r) {
          const sear = (x: number) => {
            if (x < 25) return 20 + (x / 25) * 65;
            if (x < 50) return 85 - ((x - 25) / 25) * 35;
            if (x < 75) return 50 + ((x - 50) / 25) * 25;
            return 75 - ((x - 75) / 25) * 95;
          };
          const sr = (x: number) => 20 + 60 * Math.sin((x / 100) * Math.PI) - (x / 100) * 38;
          const fn = v.cond === 0 ? sear : sr;
          const content =
            PROF_PLOT.clip("ar-c") +
            PROF_PLOT.grid(25, 25, "Reaktionskoordinate", "E", 40, 40) +
            clipped("ar-c", PROF_PLOT.graph(fn, v.cond === 0 ? "lab-curve" : "lab-curve-2")) +
            circle(PROF_PLOT.X(v.coord), PROF_PLOT.Y(fn(v.coord)), 6, "lab-point-ok") +
            infoBox(486, 40, [[v.cond === 0 ? "KKK → Kernsubstitution (S_EAr)" : "SSS → Seitenkette (S_R)", "lab-text-a"], [String(r.phase), "lab-text-small"]], "end");
          return open("S_EAr & SSS/KKK") + content + text(260, 318, "σ-Komplex → −H⁺ stellt das π-Sextett wieder her.", "lab-text-small", "middle") + "</svg>";
        },
      },
    },

    "nukleophile-substitution-aromaten": {
      kind: "nukleophile-substitution-aromaten",
      title: "Nukleophile Substitution (S_N2 / S_N1) & Aromaten",
      intro: "Vergleiche einstufige S_N2 und zweistufige S_N1 am Halogenalkan sowie Gesundheit/Anwendung wichtiger Aromaten.",
      params: [
        { type: "choice", key: "mech", label: "Mechanismus", value: 0, options: [{ value: 0, label: "S_N2 (einstufig, Rückseitenangriff, primär)" }, { value: 1, label: "S_N1 (zweistufig, Carbenium-Ion, tertiär)" }] },
        { type: "range", key: "coord", label: "Reaktionskoordinate", unit: "%", min: 0, max: 100, step: 25, value: 0 },
        { type: "choice", key: "aro", label: "Aromaten-Profil", value: 0, options: [{ value: 0, label: "Benzol (Lösungsmittel / krebserregend)" }, { value: 1, label: "Benzoesäure (Konservierungsmittel E 210)" }, { value: 2, label: "Styrol (Monomer für Polystyrol)" }] },
      ],
      readouts: [
        { key: "snInfo", label: "Aktueller Zustand", emphasis: true, compute: (v) => (v.mech === 0 ? "Übergangszustand bei 50 %: pentakoordiniertes C-Atom" : "Zwischenstufe bei 50 %: planares Carbenium-Ion") },
        { key: "aroInfo", label: "Bewertung Aromat", compute: (v) => ["Krebserregend (Blutbildung), stark eingeschränkt", "Ungiftig in üblicher Dosis, hemmt Mikroben im Sauren", "Polymerbaustein; Monomer reizend / verdächtig"][v.aro] },
      ],
      goals: [
        { id: "sn2", text: "Übergangszustand der einstufigen S_N2-Reaktion (50 %) anfahren", check: (v) => v.mech === 0 && v.coord === 50 },
        { id: "sn1", text: "Carbenium-Zwischenstufe der S_N1-Reaktion (50 %) vergleichen", check: (v) => v.mech === 1 && v.coord === 50 },
        { id: "benzoate", text: "Benzoesäure im Vergleich zu Benzol bewerten", check: (v) => v.aro === 1 },
      ],
      view: {
        render(v, r) {
          const sn2 = (x: number) => 20 + 82 * Math.sin((x / 100) * Math.PI) - 24 * (x / 100);
          const sn1 = (x: number) => {
            if (x < 30) return 20 + (x / 30) * 75;
            if (x < 50) return 95 - ((x - 30) / 20) * 45;
            if (x < 70) return 50 + ((x - 50) / 20) * 28;
            return 78 - ((x - 70) / 30) * 82;
          };
          const fn = v.mech === 0 ? sn2 : sn1;
          return (
            open("S_N2 vs S_N1") +
            PROF_PLOT.clip("sn-c") +
            PROF_PLOT.grid(25, 25, "Reaktionskoordinate", "E", 40, 40) +
            clipped("sn-c", PROF_PLOT.graph(fn, v.mech === 0 ? "lab-curve" : "lab-curve-2")) +
            circle(PROF_PLOT.X(v.coord), PROF_PLOT.Y(fn(v.coord)), 6, "lab-point-ok") +
            infoBox(486, 40, [[String(r.snInfo), "lab-text-a"], [String(r.aroInfo), "lab-text-small"]], "end") +
            text(260, 318, "Nukleophil (Donator) greift an Cδ⁺ (Akzeptor) an.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    // ── LB 6 ────────────────────────────────────────────────────────────────
    "reaktionsgeschwindigkeit-diagramme": {
      kind: "reaktionsgeschwindigkeit-diagramme",
      title: "Mittlere & momentane Reaktionsgeschwindigkeit",
      intro: "Vergleiche Sekantensteigung (mittlere Geschwindigkeit) und Tangentensteigung (momentane Geschwindigkeit) in V(t).",
      params: [
        { type: "range", key: "t1", label: "Intervallstart t₁", unit: "s", min: 0, max: 20, step: 5, value: 0 },
        { type: "range", key: "t2", label: "Intervallende t₂", unit: "s", min: 15, max: 40, step: 5, value: 20 },
        { type: "range", key: "tTan", label: "Tangentenpunkt t", unit: "s", min: 0, max: 40, step: 5, value: 10 },
      ],
      readouts: [
        {
          key: "vMean",
          label: "Mittlere Geschwindigkeit v̄",
          unit: "mL/s",
          digits: 2,
          emphasis: true,
          compute: (v) => {
            const safeT2 = Math.max(v.t1 + 5, v.t2);
            return meanReactionRate(gasEvolutionVolumeMl(100, 0.06, safeT2) - gasEvolutionVolumeMl(100, 0.06, v.t1), safeT2 - v.t1);
          },
        },
        { key: "vInst", label: "Momentane Geschwindigkeit v(t)", unit: "mL/s", digits: 2, compute: (v) => instantaneousRateMlS(100, 0.06, v.tTan) },
      ],
      goals: [
        { id: "tan0", text: "Höchste Momentangeschwindigkeit bei t = 0 s messen", check: (v) => v.tTan === 0 },
        { id: "tan-late", text: "Abnahme der Momentangeschwindigkeit bei t ≥ 35 s prüfen", check: (v) => v.tTan >= 35 },
        { id: "late-sec", text: "Spätes Intervall t₁ ≥ 15 s, t₂ ≥ 30 s wählen", check: (v) => v.t1 >= 15 && v.t2 >= 30 },
      ],
      view: {
        handles: { tTan: { x: "tTan", drag: (p) => ({ tTan: KIN_PLOT.invX(p.x) }) } },
        render(v, r) {
          const f = (t: number) => gasEvolutionVolumeMl(100, 0.06, t);
          const safeT2 = Math.max(v.t1 + 5, v.t2);
          const v1 = f(v.t1);
          const v2 = f(safeT2);
          const vTan = f(v.tTan);
          const mTan = instantaneousRateMlS(100, 0.06, v.tTan);
          return (
            open("V(t)-Diagramm") +
            KIN_PLOT.clip("kin-c") +
            KIN_PLOT.grid(10, 10, "t (s)", "V (mL)", 20, 20) +
            clipped("kin-c", KIN_PLOT.graph(f, "lab-curve")) +
            clipped("kin-c", line(KIN_PLOT.X(v.t1), KIN_PLOT.Y(v1), KIN_PLOT.X(safeT2), KIN_PLOT.Y(v2), "lab-side-a")) +
            clipped("kin-c", line(KIN_PLOT.X(v.tTan - 12), KIN_PLOT.Y(vTan - 12 * mTan), KIN_PLOT.X(v.tTan + 12), KIN_PLOT.Y(vTan + 12 * mTan), "lab-side-b")) +
            circle(KIN_PLOT.X(v.t1), KIN_PLOT.Y(v1), 4.5, "lab-point-a") +
            circle(KIN_PLOT.X(safeT2), KIN_PLOT.Y(v2), 4.5, "lab-point-a") +
            handle("tTan", KIN_PLOT.X(v.tTan), KIN_PLOT.Y(vTan), "Tangentenpunkt ziehen") +
            infoBox(484, 38, [[`v̄ = ${fmt(Number(r.vMean), 2)} mL/s`, "lab-text-a"], [`v(${v.tTan} s) = ${fmt(Number(r.vInst), 2)} mL/s`, "lab-text-b"]], "end") +
            text(260, 322, "Tangentensteigung sinkt mit dem Eduktverbrauch.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "stosstheorie-reaktionsbedingungen": {
      kind: "stosstheorie-reaktionsbedingungen",
      title: "Stoßtheorie & Maxwell-Boltzmann-Verteilung",
      intro: "Erhöhe die Temperatur, senke die Aktivierungsenergie oder ändere die Konzentration und beobachte den wirksamen Teilchenanteil.",
      params: [
        { type: "range", key: "tempC", label: "Temperatur T", unit: "°C", min: 20, max: 80, step: 20, value: 20 },
        { type: "range", key: "ea", label: "Mindestenergie E_A", unit: "kJ/mol", min: 35, max: 65, step: 10, value: 55 },
        { type: "range", key: "conc", label: "Konzentrationsfaktor", unit: "×", min: 1, max: 3, step: 1, value: 1 },
      ],
      readouts: [
        { key: "active", label: "Anteil E ≥ E_A (rel.)", unit: "%", digits: 2, emphasis: true, compute: (v) => boltzmannFractionPct(v.tempC + 273.15, v.ea * 0.22) },
        { key: "relRate", label: "Rel. Geschwindigkeit (mit RGT)", unit: "×", digits: 1, compute: (v) => v.conc * Math.pow(2, (v.tempC - 20) / 10) * Math.exp((55 - v.ea) * 0.06) },
      ],
      goals: [
        { id: "hot", text: "Temperatur auf 80 °C erhöhen (Verschiebung nach rechts & flacher)", check: (v) => v.tempC === 80 },
        { id: "low-ea", text: "Mindestenergie auf 35 kJ/mol senken", check: (v) => v.ea === 35 },
        { id: "all-up", text: "Kombination T ≥ 60 °C, E_A = 35 kJ/mol und Konzentration ≥ 2× wählen", check: (v) => v.tempC >= 60 && v.ea === 35 && v.conc >= 2 },
      ],
      view: {
        handles: { ea: { x: "ea", drag: (p) => ({ ea: MB_PLOT.invX(p.x) }) } },
        render(v, r) {
          const mb = (e: number, tK: number) => {
            const scale = tK / 300;
            const norm = e / (18 * scale);
            return (norm * Math.exp(-norm)) * 0.11 / scale;
          };
          const fRef = (e: number) => mb(e, 293.15);
          const fNow = (e: number) => mb(e, v.tempC + 273.15);
          return (
            open("Maxwell-Boltzmann-Verteilung") +
            MB_PLOT.clip("mb-c") +
            MB_PLOT.grid(20, 20, "E (kJ/mol)", "f(E)", 0.02, 0.02, true) +
            clipped("mb-c", MB_PLOT.graph(fRef, "lab-ghost")) +
            clipped("mb-c", MB_PLOT.graph(fNow, "lab-curve")) +
            line(MB_PLOT.X(v.ea), MB_PLOT.box.y, MB_PLOT.X(v.ea), MB_PLOT.box.y + MB_PLOT.box.h, "lab-side-b") +
            handle("ea", MB_PLOT.X(v.ea), MB_PLOT.Y(0.022), "Aktivierungsenergie ziehen") +
            infoBox(486, 42, [[`T = ${v.tempC} °C · E_A = ${v.ea} kJ/mol`, "lab-text-a"], [`Rel. Rate: ${fmt(Number(r.relRate), 1)}×`, "lab-text-ok"]], "end") +
            text(260, 318, "Höhere T vergrößert den Teilchenanteil E ≥ E_A.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "katalyse-abgaskatalysator": {
      kind: "katalyse-abgaskatalysator",
      title: "Katalyse & Autoabgaskatalysator",
      intro: "Vergleiche den Reaktionsweg mit und ohne Katalysator und prüfe die Schadstoffumwandlung im Dreiwege-Katalysator.",
      params: [
        { type: "choice", key: "cat", label: "Katalysator", value: 0, options: [{ value: 0, label: "ohne Katalysator (hohe E_A)" }, { value: 1, label: "mit Pt/Rh/Pd-Katalysator (niedrige E_A)" }] },
        { type: "range", key: "temp", label: "Katalysatortemperatur", unit: "°C", min: 100, max: 500, step: 100, value: 200 },
      ],
      readouts: [
        { key: "eaVal", label: "Aktivierungsenergie E_A", unit: "kJ/mol", digits: 0, emphasis: true, compute: (v) => (v.cat === 0 ? 110 : 52) },
        { key: "conv", label: "Schadstoff-Umsatz (CO / NOₓ / CₓHᵧ)", unit: "%", digits: 0, compute: (v) => (v.cat === 0 ? Math.min(20, Math.round(v.temp / 25)) : v.temp >= 300 ? 96 : Math.round(v.temp / 4)) },
      ],
      goals: [
        { id: "cat-on", text: "Katalysator einschalten und Absenkung von E_A beobachten", check: (v) => v.cat === 1 },
        { id: "dh-same", text: "Bestätigen, dass Δ_r H unverändert bleibt", check: (v) => v.cat === 1 && v.temp >= 300 },
        { id: "hot-conv", text: "Betriebstemperatur ≥ 400 °C für 96 % Umsatz erreichen", check: (v) => v.cat === 1 && v.temp >= 400 },
      ],
      view: {
        render(v, r) {
          const uncat = (x: number) => 20 + 110 * Math.sin((x / 100) * Math.PI) - 45 * (x / 100);
          const catFn = (x: number) => 20 + 52 * Math.sin((x / 100) * Math.PI) * (0.85 + 0.15 * Math.cos((x / 50) * Math.PI)) - 45 * (x / 100);
          return (
            open("Katalyse") +
            PROF_PLOT.clip("kat-c") +
            PROF_PLOT.grid(25, 25, "Reaktionsweg", "E", 40, 40) +
            clipped("kat-c", PROF_PLOT.graph(uncat, v.cat === 0 ? "lab-curve-2" : "lab-ghost")) +
            (v.cat === 1 ? clipped("kat-c", PROF_PLOT.graph(catFn, "lab-curve")) : "") +
            infoBox(486, 40, [[`E_A = ${r.eaVal} kJ/mol · Δ_r H = −45 kJ/mol`, "lab-text-a"], [`Abgas-Umsatz: ${r.conv} %`, Number(r.conv) >= 90 ? "lab-text-ok" : "lab-text-b"]], "end") +
            text(260, 318, "Katalysator senkt E_A, lässt Δ_r H aber unverändert.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    // ── LB 7 ────────────────────────────────────────────────────────────────
    "dynamisches-gleichgewicht": {
      kind: "dynamisches-gleichgewicht",
      title: "Dynamisches Gleichgewicht auf Stoff- & Teilchenebene",
      intro: "Starte von Edukten oder Produkten und verfolge Konzentrationen c(t) sowie Raten v_hin und v_rück bis v_hin = v_rück.",
      params: [
        { type: "choice", key: "startSide", label: "Startzustand (t = 0)", value: 0, options: [{ value: 0, label: "100 % Edukte (A + B)" }, { value: 1, label: "100 % Produkte (C)" }] },
        { type: "range", key: "time", label: "Zeitfortschritt", unit: "%", min: 0, max: 100, step: 20, value: 0 },
      ],
      readouts: [
        { key: "cEd", label: "c(Edukt)", unit: "mol/L", digits: 2, compute: (v) => (v.startSide === 0 ? 0.35 + 0.65 * Math.exp(-0.045 * v.time) : 0.35 * (1 - Math.exp(-0.045 * v.time))) },
        { key: "cPr", label: "c(Produkt)", unit: "mol/L", digits: 2, emphasis: true, compute: (v) => (v.startSide === 0 ? 0.65 * (1 - Math.exp(-0.045 * v.time)) : 0.65 + 0.35 * Math.exp(-0.045 * v.time)) },
        {
          key: "rates",
          label: "Geschwindigkeiten",
          compute: (v) => {
            const vHin = 0.35 + (v.startSide === 0 ? 0.65 : -0.35) * Math.exp(-0.045 * v.time);
            const vRueck = 0.35 + (v.startSide === 0 ? -0.35 : 0.65) * Math.exp(-0.045 * v.time);
            return `v_hin = ${fmt(vHin, 2)} · v_rück = ${fmt(vRueck, 2)}`;
          },
        },
      ],
      goals: [
        { id: "eq-ed", text: "Von der Eduktseite ins dynamische Gleichgewicht (Zeit ≥ 80 %) laufen", check: (v) => v.startSide === 0 && v.time >= 80 },
        { id: "start-pr", text: "Reaktion von der Produktseite aus starten (Zeit ≤ 20 %)", check: (v) => v.startSide === 1 && v.time <= 20 },
        { id: "eq-pr", text: "Von der Produktseite dasselbe Gleichgewicht (Zeit ≥ 80 %) erreichen", check: (v) => v.startSide === 1 && v.time >= 80 },
      ],
      view: {
        handles: { time: { x: "time", drag: (p) => ({ time: EQ_PLOT.invX(p.x) }) } },
        render(v, r) {
          const edFn = (t: number) => (v.startSide === 0 ? 0.35 + 0.65 * Math.exp(-0.045 * t) : 0.35 * (1 - Math.exp(-0.045 * t)));
          const prFn = (t: number) => (v.startSide === 0 ? 0.65 * (1 - Math.exp(-0.045 * t)) : 0.65 + 0.35 * Math.exp(-0.045 * t));
          const vHin = 0.35 + (v.startSide === 0 ? 0.65 : -0.35) * Math.exp(-0.045 * v.time);
          const vRueck = 0.35 + (v.startSide === 0 ? -0.35 : 0.65) * Math.exp(-0.045 * v.time);
          return (
            open("Dynamisches Gleichgewicht") +
            EQ_PLOT.clip("eq-c") +
            EQ_PLOT.grid(20, 20, "Zeit (%)", "c (mol/L)", 0.5, 0.5) +
            clipped("eq-c", EQ_PLOT.graph(edFn, "lab-curve")) +
            clipped("eq-c", EQ_PLOT.graph(prFn, "lab-curve-2")) +
            handle("time", EQ_PLOT.X(v.time), EQ_PLOT.Y(prFn(v.time)), "Zeit ziehen") +
            rect(48, 208, 446, 84, "lab-panel", 'rx="8"') +
            text(271, 232, String(r.rates), Math.abs(vHin - vRueck) < 0.04 ? "lab-text-ok" : "lab-text", "middle") +
            arrow(110, 260, 110 + vHin * 130, 260, "lab-side-a", 3) +
            arrow(430, 260, 430 - vRueck * 130, 260, "lab-side-b", 3) +
            text(271, 264, "v_hin  ⇄  v_rück", "lab-text-small", "middle") +
            text(260, 318, "Blau: Edukt · Orange: Produkt (v_hin = v_rück).", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "prinzip-le-chatelier": {
      kind: "prinzip-le-chatelier",
      title: "Prinzip von Le Chatelier",
      intro: "Übe gezielte Zwänge auf das exotherme Gasgleichgewicht N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) (ΔH < 0) aus.",
      params: [
        {
          type: "choice",
          key: "dist",
          label: "Äußerer Zwang",
          value: 0,
          options: [
            { value: 0, label: "0. Ungestörtes Gleichgewicht" },
            { value: 1, label: "1. Zugabe von Edukt (N₂)" },
            { value: 2, label: "2. Druckerhöhung (4 mol Gas → 2 mol Gas)" },
            { value: 3, label: "3. Temperaturerhöhung (exotherme Hinreaktion)" },
            { value: 4, label: "4. Katalysator-Zusatz" },
          ],
        },
      ],
      readouts: [
        {
          key: "shift",
          label: "Ausweichreaktion",
          emphasis: true,
          compute: (v) =>
            [
              "Keine Störung (v_hin = v_rück)",
              "Nach rechts → mehr NH₃ gebildet",
              "Nach rechts → zur Seite mit weniger Gasteilchen (NH₃ steigt)",
              "Nach links → endotherme Rückreaktion verbraucht Wärme (NH₃ sinkt)",
              "Keine Verschiebung! Nur schnellere Gleichgewichtseinstellung",
            ][v.dist],
        },
      ],
      goals: [
        { id: "ed", text: "Zugabe eines Edukts (Verschiebung zu Produkten) testen", check: (v) => v.dist === 1 },
        { id: "press", text: "Druckerhöhung bei abnehmender Gasstoffmenge testen", check: (v) => v.dist === 2 },
        { id: "temp", text: "Temperaturerhöhung bei exothermer Reaktion beobachten", check: (v) => v.dist === 3 },
      ],
      view: {
        render(v, r) {
          const tilt = [0, 12, 14, -14, 0][v.dist];
          const nh3Share = [35, 52, 58, 18, 35][v.dist];
          return (
            open("Le Chatelier") +
            text(260, 28, "N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)   (Δ_r H° = −92,2 kJ/mol)", "lab-text-small", "middle") +
            `<g transform="rotate(${tilt} 260 154)">` +
            line(90, 154, 430, 154, "lab-axis-thick") +
            rect(82, 114, 110, 36, "lab-fill-a", 'rx="6"') +
            text(137, 137, "Edukte (4 mol)", "lab-text-small", "middle") +
            rect(328, 114, 110, 36, "lab-fill-ok", 'rx="6"') +
            text(383, 137, "Produkte (2 mol)", "lab-text-small", "middle") +
            "</g>" +
            polygon([{ x: 260, y: 158 }, { x: 242, y: 194 }, { x: 278, y: 194 }], "lab-fulcrum") +
            text(120, 238, "NH₃-Anteil:", "lab-text-small", "start") +
            rect(200, 222, 230, 24, "lab-chip", 'rx="6"') +
            rect(200, 222, (230 * nh3Share) / 100, 24, nh3Share > 40 ? "lab-bar-ok" : nh3Share < 25 ? "lab-bar-bad" : "lab-bar-a", 'rx="6"') +
            text(440, 239, `${nh3Share} %`, "lab-text-small", "start") +
            rect(36, 264, 448, 38, "lab-panel", 'rx="8"') +
            text(260, 288, String(r.shift), "lab-text-small", "middle") +
            text(260, 322, "System weicht äußerem Zwang durch Verschiebung aus.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "massenwirkungsgesetz-kc": {
      kind: "massenwirkungsgesetz-kc",
      title: "Massenwirkungsgesetz: Q vs. K_c",
      intro: "Vergleiche den aktuellen Massenwirkungsquotienten Q mit der Gleichgewichtskonstante K_c für A + B ⇌ 2 C.",
      params: [
        { type: "range", key: "cA", label: "c(A)", unit: "mol/L", min: 0.2, max: 1.0, step: 0.2, value: 0.6, digits: 1 },
        { type: "range", key: "cB", label: "c(B)", unit: "mol/L", min: 0.2, max: 1.0, step: 0.2, value: 0.6, digits: 1 },
        { type: "range", key: "cC", label: "c(C)", unit: "mol/L", min: 0.2, max: 1.8, step: 0.2, value: 0.6, digits: 1 },
        { type: "choice", key: "kcIdx", label: "K_c", value: 2, options: [{ value: 0, label: "K_c = 0,25" }, { value: 1, label: "K_c = 1,0" }, { value: 2, label: "K_c = 4,0" }, { value: 3, label: "K_c = 16" }] },
      ],
      readouts: [
        { key: "q", label: "Massenwirkungsquotient Q", digits: 2, emphasis: true, compute: (v) => massActionQuotient([{ c: v.cC, nu: 2 }], [{ c: v.cA, nu: 1 }, { c: v.cB, nu: 1 }]) },
        {
          key: "dir",
          label: "Reaktionsrichtung",
          compute: (v) => {
            const kc = [0.25, 1, 4, 16][v.kcIdx];
            const q = massActionQuotient([{ c: v.cC, nu: 2 }], [{ c: v.cA, nu: 1 }, { c: v.cB, nu: 1 }]);
            if (Math.abs(q - kc) <= 0.15 * kc) return "Gleichgewicht (Q ≈ K_c)";
            return q < kc ? "Hinreaktion überwiegt (Q < K_c → Produkte)" : "Rückreaktion überwiegt (Q > K_c → Edukte)";
          },
        },
      ],
      goals: [
        { id: "match-kc", text: "Konzentrationen exakt ins Gleichgewicht (Q ≈ K_c) bringen", check: (v, r) => Math.abs(Number(r.q) - [0.25, 1, 4, 16][v.kcIdx]) <= 0.15 * [0.25, 1, 4, 16][v.kcIdx] },
        { id: "q-over", text: "Produktüberschuss (Q > 1,5 · K_c) herstellen", check: (v, r) => Number(r.q) > 1.5 * [0.25, 1, 4, 16][v.kcIdx] },
        { id: "kc-small", text: "Kleines K_c = 0,25 (Eduktseite bevorzugt) einstellen", check: (v) => v.kcIdx === 0 },
      ],
      view: {
        render(v, r) {
          const kc = [0.25, 1, 4, 16][v.kcIdx];
          const q = Number(r.q);
          const mapLog = (val: number) => 60 + ((Math.log10(Math.max(0.04, Math.min(40, val))) - Math.log10(0.04)) / (Math.log10(40) - Math.log10(0.04))) * 400;
          const xQ = mapLog(q);
          const xK = mapLog(kc);
          return (
            open("Q vs Kc") +
            text(260, 28, `A + B ⇌ 2 C  ·  Q = [C]² ÷ ([A]·[B]) = ${fmt(q, 2)}`, "lab-text", "middle") +
            rect(50, 96, 420, 26, "lab-chip", 'rx="13"') +
            line(xK, 76, xK, 142, "lab-side-ok") +
            text(xK, 68, `K_c = ${fmt(kc, 2)}`, "lab-text-ok", "middle") +
            circle(xQ, 109, 9, Math.abs(q - kc) <= 0.15 * kc ? "lab-point-ok" : "lab-point-b") +
            text(xQ, 158, `Q = ${fmt(q, 2)}`, "lab-text-b", "middle") +
            (Math.abs(xQ - xK) > 16 ? arrow(xQ, 109, xK, 109, "lab-side-a", 2.5) : "") +
            rect(46, 192, 428, 84, "lab-panel", 'rx="10"') +
            text(260, 224, String(r.dir), Math.abs(q - kc) <= 0.15 * kc ? "lab-text-ok" : "lab-text", "middle") +
            text(260, 252, `[A] = ${fmt(v.cA, 1)} · [B] = ${fmt(v.cB, 1)} · [C] = ${fmt(v.cC, 1)} mol/L`, "lab-text-small", "middle") +
            text(260, 318, "Q < K_c → Hinreaktion · Q > K_c → Rückreaktion.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "haber-bosch-ozeane": {
      kind: "haber-bosch-ozeane",
      title: "Haber-Bosch-Verfahren & Ozean-CO₂",
      intro: "Finde den industriellen Kompromiss zwischen Ausbeute (Thermodynamik) und Geschwindigkeit (Kinetik) oder prüfe die CO₂-Aufnahme der Meere.",
      params: [
        { type: "choice", key: "sys", label: "System", value: 0, options: [{ value: 0, label: "Haber-Bosch: N₂ + 3 H₂ ⇌ 2 NH₃" }, { value: 1, label: "Ozeane: CO₂(g) + 2 H₂O ⇌ HCO₃⁻ + H₃O⁺" }] },
        { type: "range", key: "tempC", label: "Temperatur", unit: "°C", min: 200, max: 600, step: 100, value: 500 },
        { type: "range", key: "pBar", label: "Druck (Haber-Bosch)", unit: "bar", min: 50, max: 300, step: 50, value: 100 },
      ],
      readouts: [
        {
          key: "yield",
          label: "Gleichgewichtsausbeute NH₃ / CO₂-Löslichkeit",
          unit: "%",
          digits: 1,
          emphasis: true,
          compute: (v) => (v.sys === 0 ? haberBoschYieldPercent(v.tempC, v.pBar) : Math.max(20, 95 - (v.tempC - 200) * 0.15)),
        },
        {
          key: "kinetics",
          label: "Bewertung",
          compute: (v) =>
            v.sys === 0
              ? v.tempC < 400
                ? "Hohe Gleichgewichtsausbeute, aber Reaktion zu langsam (trotz Kat.)"
                : v.tempC <= 500 && v.pBar >= 200
                  ? "Technischer Kompromiss (400–500 °C, ≥ 200 bar, Fe-Katalysator)"
                  : "Ausbeute sinkt bei noch höherer Temperatur"
              : "Mehr CO₂ → Ozean saurer; Erwärmung gast CO₂ wieder aus.",
        },
      ],
      goals: [
        { id: "hb-ideal", text: "Hohe Gleichgewichtsausbeute (T ≤ 300 °C, p ≥ 250 bar) ansehen", check: (v) => v.sys === 0 && v.tempC <= 300 && v.pBar >= 250 },
        { id: "hb-real", text: "Technischen Kompromiss (T = 400 °C, p = 200 bar) einstellen", check: (v) => v.sys === 0 && v.tempC === 400 && v.pBar === 200 },
        { id: "ocean", text: "Auf das globale Ozean-CO₂-Gleichgewicht umschalten", check: (v) => v.sys === 1 },
      ],
      view: {
        render(v, r) {
          if (v.sys === 1) {
            return (
              open("Ozean-CO₂-Gleichgewicht") +
              text(260, 28, "CO₂(atm) ⇌ CO₂(aq); CO₂(aq) + 2 H₂O ⇌ HCO₃⁻ + H₃O⁺", "lab-text-small", "middle") +
              rect(46, 62, 428, 96, "lab-mix-gas", 'rx="10"') +
              text(260, 102, "Atmosphäre: CO₂-Anstieg treibt Lösung ins Meer", "lab-text", "middle") +
              rect(46, 162, 428, 122, "lab-water", 'rx="10"') +
              text(260, 206, "Ozean: Bildung von H₃O⁺ → pH sinkt (Ozeanversauerung)", "lab-text", "middle") +
              text(260, 236, "Kalkschalen lösen sich in saurerem Wasser leichter.", "lab-text-small", "middle") +
              text(260, 318, String(r.kinetics), "lab-text-small", "middle") +
              "</svg>"
            );
          }
          const yNow = Number(r.yield);
          const content =
            HB_PLOT.clip("hb-c") +
            HB_PLOT.grid(100, 100, "T (°C)", "NH₃ (%)", 20, 20) +
            clipped("hb-c", HB_PLOT.graph((t) => haberBoschYieldPercent(t, 200), "lab-ghost")) +
            clipped("hb-c", HB_PLOT.graph((t) => haberBoschYieldPercent(t, v.pBar), "lab-curve")) +
            circle(HB_PLOT.X(v.tempC), HB_PLOT.Y(yNow), 6, "lab-point-ok") +
            infoBox(486, 42, [[`T = ${v.tempC} °C · p = ${v.pBar} bar`, "lab-text-a"], [`Ausbeute: ${fmt(yNow, 1)} %`, "lab-text-ok"]], "end");
          return open("Haber-Bosch-Verfahren") + content + text(260, 318, "Gestrichelt: 200 bar · Kompromiss ~450 °C / 200 bar.", "lab-text-small", "middle") + "</svg>";
        },
      },
    },

    "loeslichkeitsprodukt-kl": {
      kind: "loeslichkeitsprodukt-kl",
      title: "Löslichkeitsprodukt K_L & gleichioniger Zusatz",
      intro: "Prüfe, ab welchen Ionenkonzentrationen ein schwerlösliches Salz ausfällt (Q_L > K_L) und wie ein gleichioniger Zusatz wirkt.",
      params: [
        { type: "choice", key: "salt", label: "Salz", value: 0, options: SOLUBILITY_PRODUCTS.slice(0, 4).map((s, i) => ({ value: i, label: `${s.formula} (${s.name})` })) },
        { type: "range", key: "expK", label: "lg c(Kation)", unit: "", min: -7, max: -3, step: 1, value: -6 },
        { type: "range", key: "expA", label: "lg c(Anion)", unit: "", min: -7, max: -1, step: 1, value: -6 },
      ],
      readouts: [
        { key: "logQL", label: "lg Q_L (aktuell) vs. lg K_L", emphasis: true, compute: (v) => { const s = SOLUBILITY_PRODUCTS[v.salt]; return `lg Q_L = ${fmt(v.expK + v.expA, 0)} (Grenze lg K_L = ${fmt(Math.log10(s.kL), 1)})`; } },
        { key: "ppt", label: "Bodenkörper", compute: (v) => (Math.pow(10, v.expK + v.expA) > SOLUBILITY_PRODUCTS[v.salt].kL ? "Übersättigt: Niederschlag fällt aus!" : "Ungesättigt: Alles bleibt gelöst") },
      ],
      goals: [
        { id: "precip", text: "Übersättigung und Fällung (Q_L > K_L) bei AgCl erzeugen", check: (v) => v.salt === 0 && Math.pow(10, v.expK + v.expA) > SOLUBILITY_PRODUCTS[0].kL },
        { id: "common", text: "Gleichionigen Zusatz (lg c(Anion) ≥ −2) zur Fällung geringer Kationenmenge (lg c ≤ −6) nutzen", check: (v) => v.expA >= -2 && v.expK <= -6 && Math.pow(10, v.expK + v.expA) > SOLUBILITY_PRODUCTS[v.salt].kL },
        { id: "agi", text: "Extrem schwerlösliches AgI testen", check: (v) => v.salt === 2 && Math.pow(10, v.expK + v.expA) > SOLUBILITY_PRODUCTS[2].kL },
      ],
      view: {
        render(v, r) {
          const s = SOLUBILITY_PRODUCTS[v.salt];
          const logKL = Math.log10(s.kL);
          const logQL = v.expK + v.expA;
          const precipitates = logQL > logKL;
          return (
            open("Löslichkeitsprodukt") +
            text(260, 28, `${s.formula}: ${r.logQL}`, "lab-text", "middle") +
            rect(88, 66, 134, 186, "lab-glass", 'rx="10"') +
            rect(92, 128, 126, 120, "lab-sol-clear", 'rx="6"') +
            (precipitates ? rect(96, 224, 118, 22, s.colorClass, 'rx="6"') : "") +
            text(155, 274, precipitates ? "Niederschlag ✓" : "Klare Lösung", precipitates ? "lab-text-bad" : "lab-text-ok", "middle") +
            rect(256, 72, 228, 180, "lab-panel", 'rx="10"') +
            text(370, 108, `c(Kation) = 10^(${fmt(v.expK, 0)}) mol/L`, "lab-text-small", "middle") +
            text(370, 136, `c(Anion) = 10^(${fmt(v.expA, 0)}) mol/L`, "lab-text-small", "middle") +
            text(370, 180, String(r.ppt), precipitates ? "lab-text-bad" : "lab-text-ok", "middle") +
            text(370, 214, "Anwendung: Phosphatfällung (FePO₄)", "lab-text-small", "middle") +
            text(370, 232, "in der 3. Reinigungsstufe (Kläranlage)", "lab-text-small", "middle") +
            text(260, 320, "Trennung über K_L-Stufen (AgI < AgBr < AgCl).", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    // ── LB 8 ────────────────────────────────────────────────────────────────
    "galvanische-zelle-arbeit": {
      kind: "galvanische-zelle-arbeit",
      title: "Daniell-Zelle & elektrische Arbeit",
      intro: "Schließe den äußeren Stromkreis der Zn/Cu-Zelle, um Redoxenthalpie als elektrische Arbeit W_el = U · I · t zu nutzen.",
      params: [
        { type: "choice", key: "closed", label: "Stromkreis", value: 0, options: [{ value: 0, label: "Offen (Leerlaufspannung U° = 1,10 V)" }, { value: 1, label: "Geschlossen (Verbraucher aktiv)" }] },
        { type: "range", key: "iMa", label: "Stromstärke I", unit: "mA", min: 50, max: 300, step: 50, value: 100 },
        { type: "range", key: "tMin", label: "Betriebsdauer t", unit: "min", min: 2, max: 10, step: 2, value: 2 },
      ],
      readouts: [
        { key: "work", label: "Elektrische Arbeit W_el", unit: "J", digits: 0, emphasis: true, compute: (v) => (v.closed ? electricWorkJ(1.1, v.iMa / 1000, v.tMin * 60) : 0) },
        { key: "poles", label: "Elektrodenreaktionen", compute: (v) => (v.closed ? "Anode (−): Zn → Zn²⁺ + 2 e⁻ | Kathode (+): Cu²⁺ + 2 e⁻ → Cu" : "Kein Stromfluss, aber volle Potentialdifferenz (U° = 1,10 V)") },
      ],
      goals: [
        { id: "close", text: "Stromkreis schließen und Elektronenfluss von Zn nach Cu beobachten", check: (v) => v.closed === 1 },
        { id: "work-high", text: "Elektrische Arbeit W_el ≥ 150 J erreichen", check: (v, r) => v.closed === 1 && Number(r.work) >= 150 },
        { id: "max-i", text: "Höchste Stromstärke (≥ 250 mA) testen", check: (v) => v.closed === 1 && v.iMa >= 250 },
      ],
      view: {
        render(v, r) {
          return (
            open("Daniell-Zelle") +
            rect(58, 124, 134, 144, "lab-glass", 'rx="8"') +
            rect(62, 166, 126, 98, "lab-sol-clear", 'rx="4"') +
            rect(328, 124, 134, 144, "lab-glass", 'rx="8"') +
            rect(332, 166, 126, 98, "lab-sol-blue", 'rx="4"') +
            rect(86, 102, 24, 138, "lab-atom-zn", 'rx="3"') +
            rect(410, 102, 24, 138, "lab-atom-cu", 'rx="3"') +
            path("M 164 186 L 164 136 L 356 136 L 356 186", "lab-dashed") +
            text(260, 128, "Salzbrücke (Ionenwanderung)", "lab-text-small", "middle") +
            path("M 98 102 L 98 48 L 422 48 L 422 102", "lab-wire") +
            circle(260, 48, 22, v.closed ? "lab-lamp-on" : "lab-panel") +
            text(260, 53, v.closed ? "1,1 V" : "U°", "lab-atom-label", "middle") +
            (v.closed ? arrow(150, 34, 210, 34, "lab-side-b", 2.5) + text(180, 24, "e⁻", "lab-text-b", "middle") : "") +
            text(98, 286, "Zn (−) Anode", "lab-text-b", "middle") +
            text(422, 286, "Cu (+) Kathode", "lab-text-a", "middle") +
            text(260, 318, `W_el = ${fmt(Number(r.work), 0)} J · ${r.poles}`, "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "spannungsreihe-standardpotential": {
      kind: "spannungsreihe-standardpotential",
      title: "Elektrochemische Spannungsreihe",
      intro: "Kombiniere zwei Redoxpaare zu einer Zelle und bestimme Spontaneität, Polung und Leerlaufspannung U°.",
      params: [
        { type: "choice", key: "anode", label: "Anode (Oxidation / Minuspol)", value: 3, options: REDOX_SERIES.slice(0, 6).map((c, i) => ({ value: i, label: `${c.couple} (${fmt(c.e0, 2)} V)` })) },
        { type: "choice", key: "cathode", label: "Kathode (Reduktion / Pluspol)", value: 3, options: REDOX_SERIES.map((c, i) => ({ value: i, label: `${c.couple} (${fmt(c.e0, 2)} V)` })) },
      ],
      readouts: [
        { key: "u0", label: "Standardzellspannung U°", unit: "V", digits: 2, emphasis: true, compute: (v) => standardCellVoltage(REDOX_SERIES[v.cathode].e0, REDOX_SERIES[v.anode].e0) },
        {
          key: "spont",
          label: "Verlauf",
          compute: (v) => {
            const u = standardCellVoltage(REDOX_SERIES[v.cathode].e0, REDOX_SERIES[v.anode].e0);
            return u > 0 ? "Freiwillig in gewählter Richtung (U° > 0)" : u === 0 ? "Gleiches Potential (U° = 0)" : "Nicht freiwillig! Pole müssten getauscht werden.";
          },
        },
      ],
      goals: [
        { id: "daniell", text: "Daniell-Zelle (Zn als Anode, Cu als Kathode: U° = 1,10 V) einstellen", check: (v) => v.anode === 2 && v.cathode === 5 },
        { id: "mg-ag", text: "Zelle mit sehr hoher Spannung (Mg / Ag, U° = 3,17 V) bilden", check: (v) => v.anode === 0 && v.cathode === 7 },
        { id: "rev", text: "Eine ungünstige Polung (U° < −0,5 V) prüfen", check: (_v, r) => Number(r.u0) < -0.5 },
      ],
      view: {
        render(v, r) {
          const an = REDOX_SERIES[v.anode];
          const ka = REDOX_SERIES[v.cathode];
          const u0 = Number(r.u0);
          const mapY = (e: number) => 220 - ((e + 2.5) / 4.0) * 165;
          const ladder = REDOX_SERIES.map((c, idx) => {
            const y = mapY(c.e0);
            const isA = idx === v.anode;
            const isK = idx === v.cathode;
            return (
              line(120, y, 160, y, isA ? "lab-side-b" : isK ? "lab-side-ok" : "lab-thin") +
              text(170, y + 4, `${c.couple} (${fmt(c.e0, 2)} V)`, isA ? "lab-text-b" : isK ? "lab-text-ok" : "lab-text-small", "start")
            );
          }).join("");
          return (
            open("Spannungsreihe") +
            text(260, 26, `Anode: ${an.couple}  |  Kathode: ${ka.couple}`, "lab-text", "middle") +
            line(140, 44, 140, 260, "lab-axis") +
            ladder +
            rect(322, 76, 168, 128, u0 > 0 ? "lab-fill-ok" : "lab-fill-bad", 'rx="10"') +
            text(406, 118, `U° = ${fmt(u0, 2)} V`, "lab-text-big", "middle") +
            text(406, 152, u0 > 0 ? "Spontan ✓" : u0 === 0 ? "U° = 0 V" : "Umkehren !", u0 > 0 ? "lab-text-ok" : "lab-text-bad", "middle") +
            text(260, 318, String(r.spont), "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "nernst-konzentrationszelle": {
      kind: "nernst-konzentrationszelle",
      title: "Nernst-Gleichung & Konzentrationszelle",
      intro: "Verdünne die linke Halbzelle bis auf 10⁻⁴ mol/L und beobachte das Auftreten einer Zellspannung bei gleichem Elektrodenmaterial.",
      params: [
        { type: "choice", key: "zMode", label: "Redoxpaar", value: 1, options: [{ value: 0, label: "Ag⁺ / Ag (z = 1, E° = +0,80 V)" }, { value: 1, label: "Cu²⁺ / Cu (z = 2, E° = +0,34 V)" }] },
        { type: "range", key: "expL", label: "lg c(links)", unit: "", min: -4, max: 0, step: 1, value: 0 },
        { type: "range", key: "expR", label: "lg c(rechts)", unit: "", min: -4, max: 0, step: 1, value: 0 },
      ],
      readouts: [
        { key: "eL", label: "E(links)", unit: "V", digits: 3, compute: (v) => nernstPotential(v.zMode === 0 ? 0.8 : 0.34, v.zMode === 0 ? 1 : 2, Math.pow(10, v.expL)) },
        { key: "eR", label: "E(rechts)", unit: "V", digits: 3, compute: (v) => nernstPotential(v.zMode === 0 ? 0.8 : 0.34, v.zMode === 0 ? 1 : 2, Math.pow(10, v.expR)) },
        { key: "uCell", label: "Zellspannung U = |E_R − E_L|", unit: "V", digits: 3, emphasis: true, compute: (v) => Math.abs((0.059 / (v.zMode === 0 ? 1 : 2)) * (v.expR - v.expL)) },
      ],
      goals: [
        { id: "dilute", text: "Linke Halbzelle auf 10⁻⁴ mol/L verdünnen (rechts 1 mol/L)", check: (v) => v.expL === -4 && v.expR === 0 },
        { id: "z1-check", text: "Ag⁺/Ag-Konzentrationszelle (z = 1) mit mindestens 3 Zehnerpotenzen Unterschied testen", check: (v) => v.zMode === 0 && Math.abs(v.expL - v.expR) >= 3 },
        { id: "sym", text: "Maximal mögliche Spannung dieser Konzentrationszelle (Δ lg c = 4) erzeugen", check: (v) => Math.abs(v.expL - v.expR) === 4 },
      ],
      view: {
        render(v, r) {
          const e0 = v.zMode === 0 ? 0.8 : 0.34;
          const z = v.zMode === 0 ? 1 : 2;
          const fn = (lgC: number) => e0 + (0.059 / z) * lgC;
          return (
            open("Nernst & Konzentrationszelle") +
            NERNST_PLOT.clip("ner-c") +
            NERNST_PLOT.grid(1, 1, "lg c", "E (V)", 0.2, 0.2) +
            clipped("ner-c", NERNST_PLOT.graph(fn, "lab-curve")) +
            circle(NERNST_PLOT.X(v.expL), NERNST_PLOT.Y(Number(r.eL)), 6, "lab-point-b") +
            circle(NERNST_PLOT.X(v.expR), NERNST_PLOT.Y(Number(r.eR)), 6, "lab-point-a") +
            rect(24, 48, 206, 206, "lab-panel", 'rx="10"') +
            text(127, 80, v.zMode === 0 ? "Ag⁺/Ag (z = 1)" : "Cu²⁺/Cu (z = 2)", "lab-text", "middle") +
            text(127, 118, `E(L) = ${fmt(Number(r.eL), 3)} V`, "lab-text-b", "middle") +
            text(127, 146, `E(R) = ${fmt(Number(r.eR), 3)} V`, "lab-text-a", "middle") +
            text(127, 190, `U = ${fmt(Number(r.uCell), 3)} V`, "lab-text-big", "middle") +
            text(127, 224, v.expL < v.expR ? "Links = Anode (verdünnter)" : v.expL > v.expR ? "Rechts = Anode (verdünnter)" : "Gleichgewicht (U = 0)", "lab-text-small", "middle") +
            text(260, 320, "Verdünnung senkt E (Nernst: E = E° + (0,059/z)·lg c).", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "primaerzellen-brennstoffzelle": {
      kind: "primaerzellen-brennstoffzelle",
      title: "Primärzellen, Brennstoffzelle & 2. Hauptsatz",
      intro: "Vergleiche maßstäblich, wie viel chemische Enthalpie als nutzbare Arbeit gewonnen wird und welcher Anteil als Wärme verloren geht.",
      params: [
        {
          type: "choice",
          key: "conv",
          label: "Energiewandler",
          value: 0,
          options: [
            { value: 0, label: "Verbrennungskraftwerk / Motor (Carnot-begrenzt)" },
            { value: 1, label: "PEM-Wasserstoff-Brennstoffzelle" },
            { value: 2, label: "Zink-Luft-Knopfzelle (Hörgeräte)" },
            { value: 3, label: "Alkali-Mangan-Batterie (Zn / MnO₂)" },
          ],
        },
      ],
      readouts: [
        { key: "eff", label: "Typischer elektrischer/mechanischer Wirkungsgrad", unit: "%", digits: 0, emphasis: true, compute: (v) => [38, 60, 72, 70][v.conv] },
        { key: "chem", label: "Technisches Prinzip", compute: (v) => ["Wärme → Arbeit (Carnot-Grenze, Entropieerzeugung)", "Direkte H₂/O₂-Redoxreaktion (ohne Umweg über Wärme)", "Zn + ½ O₂ → ZnO (Luft als Oxidationsmittel)", "Zn + 2 MnO₂ + H₂O → ZnO + 2 MnO(OH)"][v.conv] },
      ],
      goals: [
        { id: "fc", text: "Brennstoffzelle direkt mit dem Verbrennungskraftwerk vergleichen", check: (v) => v.conv === 1 },
        { id: "zn-air", text: "Zink-Luft-Primärzelle untersuchen", check: (v) => v.conv === 2 },
        { id: "alkali", text: "Alkali-Mangan-Batterie als Alltags-Primärzelle prüfen", check: (v) => v.conv === 3 },
      ],
      view: {
        render(v, r) {
          const items = [
            { lbl: "Kraftwerk/Motor", work: 38 },
            { lbl: "Brennstoffzelle", work: 60 },
            { lbl: "Zink-Luft-Zelle", work: 72 },
            { lbl: "Alkali-Mangan", work: 70 },
          ];
          // Scaled stacked bars: total width 320 = 100%
          const bars = items
            .map((it, idx) => {
              const y = 66 + idx * 48;
              const wWork = (it.work / 100) * 300;
              const wHeat = 300 - wWork;
              const active = idx === v.conv;
              return (
                text(140, y + 18, it.lbl, active ? "lab-text-ok" : "lab-text-small", "end") +
                rect(152, y, wWork, 24, active ? "lab-bar-ok" : "lab-bar-a") +
                rect(152 + wWork, y, wHeat, 24, "lab-bar-b") +
                text(152 + wWork / 2, y + 16, `${it.work} %`, "lab-atom-label", "middle") +
                text(152 + wWork + wHeat / 2, y + 16, `${100 - it.work} %`, "lab-atom-label", "middle")
              );
            })
            .join("");
          return (
            open("Primärzellen & Brennstoffzelle") +
            text(260, 26, "Energiebilanz: Nutzarbeit vs. Abwärme / T·ΔS", "lab-text-small", "middle") +
            bars +
            rect(34, 264, 452, 34, "lab-panel", 'rx="8"') +
            text(260, 286, String(r.chem), "lab-text-small", "middle") +
            text(260, 322, "2. Hauptsatz: Wärme nie zu 100 % in Arbeit wandelbar.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "entropie-gibbs-qualitativ": {
      kind: "entropie-gibbs-qualitativ",
      title: "Entropie & Gibbs-Helmholtz (qualitativ)",
      intro: "Schätze rein anhand der Vorzeichen von Δ_r H, Δ_r S und der Temperatur T ab, ob eine Reaktion exergon oder endergon ist.",
      params: [
        { type: "choice", key: "dh", label: "Reaktionsenthalpie Δ_r H", value: 1, options: [{ value: 0, label: "exotherm (Δ_r H < 0)" }, { value: 1, label: "endotherm (Δ_r H > 0)" }] },
        { type: "choice", key: "ds", label: "Entropieänderung Δ_r S", value: 0, options: [{ value: 0, label: "Abnahme der Verteilung (Δ_r S < 0)" }, { value: 1, label: "Zunahme der Verteilung (Δ_r S > 0)" }] },
        { type: "choice", key: "tLevel", label: "Temperatur T", value: 0, options: [{ value: 0, label: "tief (|T·ΔS| klein)" }, { value: 1, label: "hoch (|T·ΔS| groß)" }] },
      ],
      readouts: [
        {
          key: "verdict",
          label: "Vorhersage zu Δ_r G = Δ_r H − T·Δ_r S",
          emphasis: true,
          compute: (v) => {
            if (v.dh === 0 && v.ds === 1) return "Bei jeder Temperatur exergon (Δ_r G < 0)";
            if (v.dh === 1 && v.ds === 0) return "Bei keiner Temperatur freiwillig (immer endergon, Δ_r G > 0)";
            if (v.dh === 0 && v.ds === 0) return v.tLevel === 0 ? "Bei tiefer T exergon (Enthalpie dominiert)" : "Bei hoher T endergon (−T·ΔS > 0 überwiegt)";
            return v.tLevel === 1 ? "Bei hoher T exergon (Entropiegewinn treibt an)" : "Bei tiefer T endergon (ΔH > 0 dominiert)";
          },
        },
      ],
      goals: [
        { id: "always-exo", text: "Immer exergonen Fall (ΔH < 0, ΔS > 0) einstellen", check: (v) => v.dh === 0 && v.ds === 1 },
        { id: "t-drive-high", text: "Endotherme, entropiegetriebene Reaktion bei hoher T exergon schalten", check: (v) => v.dh === 1 && v.ds === 1 && v.tLevel === 1 },
        { id: "t-drive-low", text: "Exotherme Reaktion mit Entropieabnahme bei tiefer T prüfen", check: (v) => v.dh === 0 && v.ds === 0 && v.tLevel === 0 },
      ],
      view: {
        render(v, r) {
          const cells = [
            { x: 64, y: 66, dh: 0, ds: 1, title: "ΔH < 0, ΔS > 0", sub: "immer exergon", cls: "lab-exergon" },
            { x: 266, y: 66, dh: 1, ds: 1, title: "ΔH > 0, ΔS > 0", sub: "exergon bei hoher T", cls: "lab-box" },
            { x: 64, y: 158, dh: 0, ds: 0, title: "ΔH < 0, ΔS < 0", sub: "exergon bei tiefer T", cls: "lab-box" },
            { x: 266, y: 158, dh: 1, ds: 0, title: "ΔH > 0, ΔS < 0", sub: "immer endergon", cls: "lab-endergon" },
          ]
            .map((c) => {
              const sel = c.dh === v.dh && c.ds === v.ds;
              return (
                rect(c.x, c.y, 190, 78, sel ? "lab-fill-ok" : c.cls, 'rx="10"') +
                text(c.x + 95, c.y + 32, c.title, "lab-text", "middle") +
                text(c.x + 95, c.y + 54, c.sub, "lab-text-small", "middle")
              );
            })
            .join("");
          return (
            open("Gibbs-Helmholtz qualitativ") +
            text(260, 32, "Vier Vorzeichen-Quadranten nach Gibbs-Helmholtz", "lab-text", "middle") +
            cells +
            rect(44, 256, 432, 42, "lab-panel", 'rx="8"') +
            text(260, 282, String(r.verdict), "lab-text-small", "middle") +
            text(260, 322, "Gasbildung oder Teilchenzunahme vergrößert Δ_r S.", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "gibbs-helmholtz-quantitativ": {
      kind: "gibbs-helmholtz-quantitativ",
      title: "Gibbs-Helmholtz-Gleichung & Kipptemperatur",
      intro: "Berechne Δ_r G(T) exakt und suche den Nulldurchgang (Δ_r G = 0), an dem die Reaktionsrichtung kippt.",
      params: [
        {
          type: "choice",
          key: "rxn",
          label: "Reaktion",
          value: 0,
          options: [
            { value: 0, label: "Kalkbrennen: ΔH = +178,3 kJ/mol, ΔS = +160,5 J/(mol·K)" },
            { value: 1, label: "Ammoniaksynthese: ΔH = −92,2 kJ/mol, ΔS = −198,7 J/(mol·K)" },
            { value: 2, label: "Boudouard: ΔH = +172,5 kJ/mol, ΔS = +175,9 J/(mol·K)" },
          ],
        },
        { type: "range", key: "tempK", label: "Temperatur T", unit: "K", min: 300, max: 1300, step: 100, value: 400 },
      ],
      readouts: [
        {
          key: "dG",
          label: "Freie Reaktionsenthalpie Δ_r G",
          unit: "kJ/mol",
          digits: 1,
          emphasis: true,
          compute: (v) => {
            const p = [
              { dH: 178.3, dS: 160.5 },
              { dH: -92.2, dS: -198.7 },
              { dH: 172.5, dS: 175.9 },
            ][v.rxn];
            return gibbsFreeEnthalpyKj(p.dH, p.dS, v.tempK);
          },
        },
        {
          key: "tk",
          label: "Kipptemperatur T_kipp (Δ_r G = 0)",
          unit: "K",
          digits: 0,
          compute: (v) => {
            const p = [
              { dH: 178.3, dS: 160.5 },
              { dH: -92.2, dS: -198.7 },
              { dH: 172.5, dS: 175.9 },
            ][v.rxn];
            return tippingTempK(p.dH, p.dS);
          },
        },
      ],
      goals: [
        { id: "lime-hot", text: "Kalkbrennen oberhalb der Kipptemperatur (T ≥ 1200 K, ΔG < 0) betreiben", check: (v) => v.rxn === 0 && v.tempK >= 1200 },
        { id: "nh3-low", text: "Ammoniaksynthese exergon (T ≤ 400 K, ΔG < 0) prüfen", check: (v) => v.rxn === 1 && v.tempK <= 400 },
        { id: "nh3-high", text: "Ammoniaksynthese bei T ≥ 600 K (ΔG > 0, Rückreaktion) prüfen", check: (v) => v.rxn === 1 && v.tempK >= 600 },
      ],
      view: {
        handles: { tempK: { x: "tempK", drag: (p) => ({ tempK: GIBBS_PLOT.invX(p.x) }) } },
        render(v, r) {
          const p = [
            { dH: 178.3, dS: 160.5 },
            { dH: -92.2, dS: -198.7 },
            { dH: 172.5, dS: 175.9 },
          ][v.rxn];
          const fn = (t: number) => gibbsFreeEnthalpyKj(p.dH, p.dS, t);
          const dg = Number(r.dG);
          const tk = Number(r.tk);
          return (
            open("Gibbs-Helmholtz quantitativ") +
            GIBBS_PLOT.clip("g-c") +
            GIBBS_PLOT.grid(200, 200, "T (K)", "ΔG (kJ/mol)", 100, 100) +
            clipped("g-c", GIBBS_PLOT.graph(fn, "lab-curve")) +
            line(GIBBS_PLOT.X(tk), GIBBS_PLOT.box.y, GIBBS_PLOT.X(tk), GIBBS_PLOT.box.y + GIBBS_PLOT.box.h, "lab-dashed") +
            circle(GIBBS_PLOT.X(tk), GIBBS_PLOT.Y(0), 5, "lab-point-b") +
            handle("tempK", GIBBS_PLOT.X(v.tempK), GIBBS_PLOT.Y(dg), "Temperatur ziehen") +
            infoBox(486, 40, [[`Δ_r G(${v.tempK} K) = ${fmt(dg, 1)} kJ/mol`, dg < 0 ? "lab-text-ok" : "lab-text-bad"], [`T_kipp = ${fmt(tk, 0)} K`, "lab-text-small"]], "end") +
            text(260, 318, "Bei Δ_r G = 0 herrscht GG; darunter exergon (< 0).", "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },

    "kopplung-elektrolyse-akkus": {
      kind: "kopplung-elektrolyse-akkus",
      title: "Sekundärzellen, Kopplung & E-Mobilität",
      intro: "Schalte zwischen Entladen (galvanisch, exergon) und Laden/Elektrolyse (erzwungen, endergon + Entropieverlust) bei Akkus um.",
      params: [
        { type: "choice", key: "mode", label: "Betriebszustand", value: 0, options: [{ value: 0, label: "Entladen (exergone Reaktion treibt Verbraucher)" }, { value: 1, label: "Laden / Elektrolyse (energetische Kopplung)" }] },
        { type: "choice", key: "bat", label: "Sekundärzelle", value: 0, options: [{ value: 0, label: "Lithium-Ionen-Akku (~3,7 V)" }, { value: 1, label: "Blei-Akkumulator (~2,0 V je Zelle)" }] },
        { type: "range", key: "soc", label: "Ladezustand (SoC)", unit: "%", min: 10, max: 90, step: 20, value: 50 },
      ],
      readouts: [
        { key: "poles", label: "Polung & Elektroden", emphasis: true, compute: (v) => (v.mode === 0 ? "Entladen: Anode (−) | Kathode (+) · ΔG < 0" : "Laden: Anode (+) | Kathode (−) · ΔG > 0 erzwungen") },
        { key: "loss", label: "Energiebilanz", compute: (v) => (v.mode === 0 ? "Chemische Energie → elektr. Arbeit + wenig T·ΔS-Verlust" : "Externe Arbeit > |ΔG| nötig wegen Entropieerzeugung") },
      ],
      goals: [
        { id: "charge-high", text: "Akku im Ladebetrieb (endergone Kopplung) auf ≥ 70 % aufladen", check: (v) => v.mode === 1 && v.soc >= 70 },
        { id: "lead-acid", text: "Blei-Akkumulator als zweites Beispiel untersuchen", check: (v) => v.bat === 1 },
        { id: "low-soc", text: "Entladebetrieb bis zum niedrigen Ladezustand (10 %) prüfen", check: (v) => v.mode === 0 && v.soc === 10 },
      ],
      view: {
        render(v, r) {
          const charging = v.mode === 1;
          const liCount = Math.round(v.soc / 25);
          const leftDots = Array.from({ length: 4 - liCount }, (_, i) => circle(112, 118 + i * 30, 7, "lab-atom-li")).join("");
          const rightDots = Array.from({ length: liCount }, (_, i) => circle(408, 118 + i * 30, 7, "lab-atom-li")).join("");
          return (
            open("Sekundärzellen & Elektrolyse") +
            text(260, 26, v.bat === 0 ? "Lithium-Ionen-Akku (Interkalation in Graphit / Metalloxid)" : "Blei-Akku (Pb / PbO₂ in Schwefelsäure)", "lab-text-small", "middle") +
            rect(68, 86, 88, 158, "lab-box", 'rx="8"') +
            rect(364, 86, 88, 158, "lab-box", 'rx="8"') +
            leftDots +
            rightDots +
            (charging
              ? arrow(340, 158, 180, 158, "lab-side-b", 3) + text(260, 146, "Laden: Li⁺ ←", "lab-text-b", "middle")
              : arrow(180, 158, 340, 158, "lab-side-ok", 3) + text(260, 146, "Entladen: Li⁺ →", "lab-text-ok", "middle")) +
            rect(180, 200, 160, 18, "lab-chip", 'rx="6"') +
            rect(180, 200, (160 * v.soc) / 100, 18, "lab-bar-ok", 'rx="6"') +
            text(260, 238, `Ladezustand (SoC): ${v.soc} %`, "lab-text-small", "middle") +
            text(260, 276, String(r.poles), "lab-text", "middle") +
            text(260, 320, String(r.loss), "lab-text-small", "middle") +
            "</svg>"
          );
        },
      },
    },
  };
}

export const LABS_LB5_8 = makeLabsLb5To8();
