import {
  ELEMENTS_1_TO_30,
  balmerWavelengthNm,
  bondOrder,
  calorimetryEnthalpyKjMol,
  complexValenceElectrons,
  edtaHardness,
  electricWorkJ,
  electronConfig,
  gibbsFreeEnthalpyKj,
  hessReactionEnthalpy,
  instantaneousRateMlS,
  lambertBeerConcentration,
  lambertBeerExtinction,
  manganometryConcentration,
  massActionQuotient,
  meanReactionRate,
  mesomerieEnergyKjMol,
  molarSolubility,
  nernstPotential,
  rgtRate,
  rfValue,
  standardCellVoltage,
  tippingTempK,
  REDOX_SERIES,
} from "../chemistry/model";
import { MINUS, fmt } from "./format";
import { numberField, signed, withSlips } from "../curriculum/helpers";
import type { ExerciseGenerator } from "../model/types";

function sciHtml(mantissa: number, exp: number, digits = 2): string {
  const expText = exp < 0 ? `${MINUS}${Math.abs(exp)}` : String(exp);
  return `${fmt(mantissa, digits)} · 10<sup>${expText}</sup>`;
}

// ─── LB 2 ───────────────────────────────────────────────────────────────────

export const quantenzahlenGen: ExerciseGenerator = {
  id: "c12-quantenzahlen",
  make(rng, level) {
    if (level === 1) {
      const n = rng.int(2, 4);
      const maxE = 2 * n * n;
      const wrongNoFactor = n * n;
      const wrongPrev = 2 * (n - 1) * (n - 1);
      return {
        prompt: `Berechne die maximale Elektronenzahl in der ${n}. Hauptschale (Hauptquantenzahl n = ${n}).`,
        given: [`Hauptquantenzahl n = ${n}`],
        formulaHint: "N<sub>max</sub>(n) = 2 · n<sup>2</sup>",
        fields: [
          withSlips(
            numberField("N<sub>max</sub> =", maxE, "", 0),
            [wrongNoFactor, "Vergiss den Spin-Faktor 2 nicht: Jedes Orbital fasst 2 Elektronen."],
            [wrongPrev, "Du hast mit n − 1 statt mit der gegebenen Hauptschale n gerechnet."],
          ),
        ],
        steps: [
          `Anzahl der Orbitale in der ${n}. Schale: n<sup>2</sup> = ${n}<sup>2</sup> = ${n * n}.`,
          `Mit maximal 2 Elektronen je Orbital (Pauli-Prinzip): 2 · ${n * n} = ${maxE}.`,
          `<strong>${maxE} Elektronen</strong>`,
        ],
      };
    }
    const nUpper = rng.pick([3, 4, 5, 6]);
    const wl = Math.round(balmerWavelengthNm(nUpper));
    const wrongAdd = Math.round(1 / (0.01097373 * (1 / 4 + 1 / (nUpper * nUpper))));
    return {
      prompt: `Im Wasserstoff-Emissionsspektrum springt ein Elektron vom Energieniveau n = ${nUpper} auf das Niveau n = 2 (Balmer-Serie). Bestimme die Wellenlänge der emittierten Linie.`,
      given: [
        `Ausgangsniveau n<sub>2</sub> = ${nUpper}, Zielniveau n<sub>1</sub> = 2`,
        `Rydberg-Konstante R<sub>∞</sub> = 0,010974 nm<sup>${MINUS}1</sup>`,
      ],
      fields: [
        withSlips(
          numberField("λ =", wl, "nm", 0),
          [wrongAdd, "Zwischen den reziproken Quadraten steht eine Differenz (1/n₁² − 1/n₂²), keine Summe."],
        ),
      ],
      steps: [
        `1/λ = R<sub>∞</sub> · (1/2<sup>2</sup> ${MINUS} 1/${nUpper}<sup>2</sup>) = 0,010974 · (0,25 ${MINUS} ${fmt(1 / (nUpper * nUpper), 4)}) nm<sup>${MINUS}1</sup>`,
        `Kehrwert bilden: λ = ${fmt(balmerWavelengthNm(nUpper), 1)} nm`,
        `<strong>${wl} nm</strong>`,
      ],
    };
  },
};

export const dElektronenGen: ExerciseGenerator = {
  id: "c12-d-elektronen",
  make(rng, level) {
    const ions = [
      { z: 26, symbol: "Fe", q: 2, label: "Fe²⁺" },
      { z: 26, symbol: "Fe", q: 3, label: "Fe³⁺" },
      { z: 29, symbol: "Cu", q: 1, label: "Cu⁺" },
      { z: 29, symbol: "Cu", q: 2, label: "Cu²⁺" },
      { z: 25, symbol: "Mn", q: 2, label: "Mn²⁺" },
      { z: 24, symbol: "Cr", q: 3, label: "Cr³⁺" },
      { z: 30, symbol: "Zn", q: 2, label: "Zn²⁺" },
    ];
    const pick = rng.pick(ions);
    const el = ELEMENTS_1_TO_30.find((e) => e.z === pick.z)!;
    const cfg = electronConfig(pick.z, pick.q);
    if (level === 1) {
      return {
        prompt: `Bestimme die Anzahl der Elektronen in den 3d-Orbitalen des Nebengruppen-Ions ${pick.label}.`,
        given: [`Ordnungszahl Z(${el.symbol}) = ${pick.z}`, `Ionenladung: ${pick.q}+`],
        formulaHint: "Zuerst die 4s-Elektronen abgeben, danach ggf. aus 3d entfernen.",
        fields: [
          withSlips(
            numberField("N(3d) =", cfg.dCount, "", 0),
            [Math.max(0, cfg.dCount - 2), "Bei 3d-Kationen werden die beiden 4s-Elektronen zuerst abgegeben."],
          ),
        ],
        steps: [
          `Gesamtelektronen des Ions: ${pick.z} ${MINUS} ${pick.q} = ${cfg.totalElectrons} (${cfg.shortNotation}).`,
          `Nach Abgabe der 4s-Elektronen verbleiben ${cfg.dCount} Elektronen im 3d-Unterniveau.`,
          `<strong>${cfg.dCount}</strong>`,
        ],
      };
    }
    return {
      prompt: `Wende die Hundsche Regel auf ${pick.label} (Z = ${pick.z}) an und ermittle die Anzahl der ungepaarten 3d-Elektronen.`,
      given: [`${pick.label}, Z = ${pick.z}, fünf energetisch gleichwertige 3d-Orbitale`],
      fields: [
        withSlips(
          numberField("Ungepaarte e⁻ =", cfg.unpairedD, "", 0),
          [cfg.dCount, "Mehr als 5 d-Elektronen beginnen die Spinpaarung in denselben fünf Kästchen."],
        ),
      ],
      steps: [
        `Konfiguration von ${pick.label}: ${cfg.shortNotation} (${cfg.dCount} Elektronen in fünf 3d-Orbitalen).`,
        `Einfachbesetzung vor Paarung ergibt ${cfg.unpairedD} ungepaarte Elektronen.`,
        `<strong>${cfg.unpairedD}</strong>`,
      ],
    };
  },
};

export const komplex18eGen: ExerciseGenerator = {
  id: "c12-komplex-18e",
  make(rng, level) {
    const cases = [
      { formula: "[Fe(CN)₆]⁴⁻", metal: "Fe²⁺", group: 8, ox: 2, donors: 6, kz: 6 },
      { formula: "[Co(NH₃)₆]³⁺", metal: "Co³⁺", group: 9, ox: 3, donors: 6, kz: 6 },
      { formula: "[Ni(CO)₄]", metal: "Ni⁰", group: 10, ox: 0, donors: 4, kz: 4 },
      { formula: "[Cu(NH₃)₄]²⁺", metal: "Cu²⁺", group: 11, ox: 2, donors: 4, kz: 4 },
      { formula: "[Ag(NH₃)₂]⁺", metal: "Ag⁺", group: 11, ox: 1, donors: 2, kz: 2 },
    ];
    const item = rng.pick(cases);
    const dElec = item.group - item.ox;
    const totalVe = complexValenceElectrons(item.group, item.ox, item.donors);
    if (level === 1) {
      return {
        prompt: `Berechne die Gesamtzahl der Valenzelektronen am Zentralteilchen des Komplexes ${item.formula}.`,
        given: [
          `Zentralteilchen ${item.metal} (Gruppe ${item.group}, d<sup>${dElec}</sup>)`,
          `${item.donors} einzähnige Liganden (je ein freies Elektronenpaar = 2 e⁻)`,
        ],
        formulaHint: "VE = d-Elektronen + 2 · Koordinationszahl",
        fields: [
          withSlips(
            numberField("VE =", totalVe, "", 0),
            [dElec + item.donors, "Jeder Ligand steuert ein ganzes Elektronenpaar (2 Elektronen) bei, nicht nur 1."],
            [item.group + 2 * item.donors, "Die Oxidationszahl des Zentral-Ions verringert dessen d-Elektronenzahl."],
          ),
        ],
        steps: [
          `d-Elektronen von ${item.metal}: ${item.group} ${MINUS} ${item.ox} = ${dElec}.`,
          `Elektronen der ${item.donors} Liganden: ${item.donors} · 2 = ${2 * item.donors}.`,
          `Summe: ${dElec} + ${2 * item.donors} = <strong>${totalVe}</strong>`,
        ],
      };
    }
    const missingDonors = (18 - dElec) / 2;
    const evenValid = missingDonors >= 2 && Number.isInteger(missingDonors) ? missingDonors : item.kz;
    const targetKz = dElec === 6 || dElec === 8 || dElec === 10 ? evenValid : item.kz;
    const askVe = dElec === 6 || dElec === 8 || dElec === 10;
    if (askVe) {
      return {
        prompt: `Ein einkerniger Carbonyl- oder Cyanidokomplex mit ${item.metal} (d<sup>${dElec}</sup>) soll genau der 18-Elektronen-Regel genügen. Wie viele zweielektronige Liganden benötigt das Zentralteilchen?`,
        given: [`Zentralteilchen ${item.metal} besitzt ${dElec} Valenzelektronen.`],
        fields: [
          withSlips(
            numberField("KZ =", targetKz, "", 0),
            [18 - dElec, "Teile die fehlenden Elektronen durch 2, da jeder Ligand 2 Elektronen liefert."],
          ),
        ],
        steps: [
          `Bis zur Edelgasschale (18 Elektronen) fehlen 18 ${MINUS} ${dElec} = ${18 - dElec} Elektronen.`,
          `Da jeder Ligand 2 Elektronen beisteuert: (${18 - dElec}) ÷ 2 = ${targetKz}.`,
          `<strong>${targetKz}</strong>`,
        ],
      };
    }
    return {
      prompt: `Bestimme die Koordinationszahl und zähle damit alle Bindungselektronen am Komplex ${item.formula} (ohne 18-Elektronen-Zwang).`,
      given: [`Komplex ${item.formula} mit ${item.metal}`],
      fields: [numberField("VE =", totalVe, "", 0)],
      steps: [
        `Koordinationszahl ist ${item.kz} (${2 * item.donors} Ligandenelektronen).`,
        `Dazu kommen ${dElec} d-Elektronen von ${item.metal}.`,
        `<strong>${totalVe}</strong>`,
      ],
    };
  },
};

// ─── LB 3 ───────────────────────────────────────────────────────────────────

export const rfWertGen: ExerciseGenerator = {
  id: "c12-rf-wert",
  make(rng, level) {
    const front = rng.stepped(6.0, 12.0, 0.5);
    const rfTarget = rng.stepped(0.2, 0.85, 0.05);
    const spot = Number((front * rfTarget).toFixed(2));
    const rf = rfValue(spot, front);
    if (level === 1) {
      return {
        prompt: `Berechne den R<sub>f</sub>-Wert einer Substanzbande auf einer DC-Platte.`,
        given: [
          `Laufstrecke der Substanz s<sub>S</sub> = ${fmt(spot, 2)} cm`,
          `Laufstrecke der Fließmittelfront s<sub>F</sub> = ${fmt(front, 1)} cm`,
        ],
        formulaHint: "R<sub>f</sub> = s<sub>S</sub> ÷ s<sub>F</sub>",
        fields: [
          withSlips(
            numberField("R<sub>f</sub> =", rf, "", 2),
            [front / spot, "Der R<sub>f</sub>-Wert ist immer kleiner gleich 1: Substanzstrecke durch Frontstrecke teilen."],
          ),
        ],
        steps: [
          `R<sub>f</sub> = ${fmt(spot, 2)} cm ÷ ${fmt(front, 1)} cm`,
          `Quotient berechnen: ${fmt(rf, 3)}`,
          `<strong>${fmt(rf, 2)}</strong>`,
        ],
      };
    }
    return {
      prompt: `Eine Referenzsubstanz besitzt im gewählten Laufmittel den Wert R<sub>f</sub> = ${fmt(rf, 2)}. Bei welchem Abstand von der Startlinie erwartest du ihren Fleck nach Abbruch des Laufs?`,
      given: [`Laufstrecke der Front s<sub>F</sub> = ${fmt(front, 1)} cm`, `R<sub>f</sub> = ${fmt(rf, 2)}`],
      fields: [
        withSlips(
          numberField("s<sub>S</sub> =", spot, "cm", 2),
          [front / rf, "Multipliziere R<sub>f</sub> mit s<sub>F</sub>, statt zu dividieren."],
        ),
      ],
      steps: [
        `Umgestellt aus R<sub>f</sub> = s<sub>S</sub> ÷ s<sub>F</sub> folgt s<sub>S</sub> = R<sub>f</sub> · s<sub>F</sub>.`,
        `s<sub>S</sub> = ${fmt(rf, 2)} · ${fmt(front, 1)} cm = ${fmt(spot, 2)} cm`,
        `<strong>${fmt(spot, 2)} cm</strong>`,
      ],
    };
  },
};

export const manganometrieGen: ExerciseGenerator = {
  id: "c12-manganometrie",
  make(rng, level) {
    const cMn = rng.pick([0.02, 0.01, 0.025]);
    const vMn = rng.stepped(8.0, 22.0, 0.5);
    const vProbe = rng.pick([20, 25, 50]);
    const cFe = manganometryConcentration(cMn, vMn, vProbe, 5);
    if (level === 1) {
      return {
        prompt: `Bei einer manganometrischen Titration von schwefelsaurer Eisen(II)-sulfat-Lösung werden bis zur bleibenden Rosafärbung ${fmt(vMn, 1)} mL Kaliumpermanganat-Lösung verbraucht. Berechne c(Fe²⁺).`,
        given: [
          `c(MnO₄⁻) = ${fmt(cMn, 3)} mol/L, V(MnO₄⁻) = ${fmt(vMn, 1)} mL`,
          `V(Probe) = ${vProbe} mL; Reaktionsgleichung: 5 Fe²⁺ + MnO₄⁻ + 8 H₃O⁺ → 5 Fe³⁺ + Mn²⁺ + 12 H₂O`,
        ],
        formulaHint: "c(Fe²⁺) = (5 · c(MnO₄⁻) · V(MnO₄⁻)) ÷ V(Probe)",
        fields: [
          withSlips(
            numberField("c(Fe²⁺) =", cFe, "mol/L", 4),
            [cFe / 5, "Beachte das Stoffmengenverhältnis n(Fe²⁺) : n(MnO₄⁻) = 5 : 1."],
            [cFe * 5, "Multipliziere genau einmal mit 5, nicht mit 25."],
          ),
        ],
        steps: [
          `n(MnO₄⁻) = ${fmt(cMn, 3)} mol/L · ${fmt(vMn, 1)} mL = ${fmt(cMn * vMn, 3)} mmol.`,
          `n(Fe²⁺) = 5 · n(MnO₄⁻) = ${fmt(5 * cMn * vMn, 3)} mmol.`,
          `c(Fe²⁺) = ${fmt(5 * cMn * vMn, 3)} mmol ÷ ${vProbe} mL = <strong>${fmt(cFe, 4)} mol/L</strong>`,
        ],
      };
    }
    const nFeMmol = 5 * cMn * vMn;
    const mFeMg = nFeMmol * 55.845;
    return {
      prompt: `Eine Wasserprobe (${vProbe} mL) mit gelösten Eisen(II)-Ionen verbraucht genau ${fmt(vMn, 1)} mL Maßlösung (c(MnO₄⁻) = ${fmt(cMn, 3)} mol/L). Berechne die in der Probe enthaltene Eisen-Masse.`,
      given: [
        `M(Fe) = 55,845 g/mol, Stöchiometrie 5 Fe²⁺ : 1 MnO₄⁻`,
        `c(MnO₄⁻) = ${fmt(cMn, 3)} mol/L, V(MnO₄⁻) = ${fmt(vMn, 1)} mL`,
      ],
      fields: [
        withSlips(
          numberField("m(Fe²⁺) =", mFeMg, "mg", 1),
          [mFeMg / 5, "Ein Permanganat-Ion oxidiert fünf Fe²⁺-Ionen."],
        ),
      ],
      steps: [
        `n(MnO₄⁻) = ${fmt(cMn * vMn, 3)} mmol ⇒ n(Fe²⁺) = 5 · ${fmt(cMn * vMn, 3)} = ${fmt(nFeMmol, 3)} mmol.`,
        `m(Fe²⁺) = n · M = ${fmt(nFeMmol, 3)} mmol · 55,845 mg/mmol = ${fmt(mFeMg, 2)} mg.`,
        `<strong>${fmt(mFeMg, 1)} mg</strong>`,
      ],
    };
  },
};

export const edtaHaerteGen: ExerciseGenerator = {
  id: "c12-edta-haerte",
  make(rng, level) {
    const cEdta = rng.pick([0.01, 0.02]);
    const vEdta = rng.stepped(6.0, 24.0, 0.5);
    const vSample = rng.pick([50, 100]);
    const res = edtaHardness(cEdta, vEdta, vSample);
    if (level === 1) {
      return {
        prompt: `Für eine komplexometrische Wasserhärtebestimmung werden ${vSample} mL Leitungswasser mit EDTA-Lösung bis zum Farbumschlag von Eriochromschwarz T von Weinrot nach Blau titriert. Berechne die Gesamtkonzentration der Erdalkalimetall-Ionen.`,
        given: [
          `c(EDTA) = ${fmt(cEdta, 2)} mol/L`,
          `V(EDTA) = ${fmt(vEdta, 1)} mL, V(Probe) = ${vSample} mL (Verhältnis 1 : 1)`,
        ],
        formulaHint: "c(Ca²⁺ + Mg²⁺) in mmol/L = (c(EDTA) · V(EDTA) · 1000) ÷ V(Probe)",
        fields: [
          withSlips(
            numberField("c(M²⁺) =", res.cMmolL, "mmol/L", 2),
            [res.cMmolL / 1000, "Das Ergebnis ist in mmol/L gefragt, nicht in mol/L."],
          ),
        ],
        steps: [
          `n(EDTA) = ${fmt(cEdta, 2)} mol/L · ${fmt(vEdta, 1)} mL = ${fmt(cEdta * vEdta, 3)} mmol.`,
          `Wegen der 1 : 1-Stöchiometrie in ${vSample} mL Probe: c = ${fmt(cEdta * vEdta, 3)} mmol ÷ ${fmt(vSample / 1000, 3)} L.`,
          `<strong>${fmt(res.cMmolL, 2)} mmol/L</strong>`,
        ],
      };
    }
    return {
      prompt: `Berechne die Gesamthärte des untersuchten Trinkwassers in Grad deutscher Härte (°dH) aus dem EDTA-Verbrauch.`,
      given: [
        `c(EDTA) = ${fmt(cEdta, 2)} mol/L, V(EDTA) = ${fmt(vEdta, 1)} mL, V(Probe) = ${vSample} mL`,
        `Umrechnung: 1 °dH entspricht 0,1783 mmol/L Erdalkalimetall-Ionen`,
      ],
      fields: [
        withSlips(
          numberField("Härte =", res.dH, "°dH", 1),
          [res.cMmolL * 0.1783, "Teile die Stoffmengenkonzentration durch 0,1783 mmol/L je °dH, statt zu multiplizieren."],
        ),
      ],
      steps: [
        `c(Ca²⁺ + Mg²⁺) = (${fmt(cEdta, 2)} · ${fmt(vEdta, 1)} · 1000) ÷ ${vSample} = ${fmt(res.cMmolL, 2)} mmol/L.`,
        `Härte = ${fmt(res.cMmolL, 2)} ÷ 0,1783 = ${fmt(res.dH, 2)} °dH (${res.band}).`,
        `<strong>${fmt(res.dH, 1)} °dH</strong>`,
      ],
    };
  },
};

export const lambertBeerGen: ExerciseGenerator = {
  id: "c12-lambert-beer",
  make(rng, level) {
    const eps = rng.pick([1200, 1800, 2400, 3200]);
    const d = rng.pick([1.0, 2.0]);
    const cMmol = rng.stepped(0.1, 0.5, 0.05);
    const cMol = cMmol / 1000;
    const ext = lambertBeerExtinction(eps, cMol, d);
    if (level === 1) {
      return {
        prompt: `Berechne die am Fotometer zu erwartende Extinktion E nach dem Lambert-Beerschen Gesetz.`,
        given: [
          `Molarer dekadischer Extinktionskoeffizient ε = ${eps} L/(mol · cm)`,
          `Konzentration c = ${fmt(cMmol, 2)} mmol/L, Schichtdicke d = ${fmt(d, 1)} cm`,
        ],
        formulaHint: "E = ε · c · d (Konzentration in mol/L einsetzen!)",
        fields: [
          withSlips(
            numberField("E =", ext, "", 3),
            [ext * 1000, "Rechne mmol/L erst in mol/L um (÷ 1000)."],
          ),
        ],
        steps: [
          `c = ${fmt(cMmol, 2)} mmol/L = ${fmt(cMol, 5)} mol/L`,
          `E = ${eps} · ${fmt(cMol, 5)} · ${fmt(d, 1)} = ${fmt(ext, 3)}`,
          `<strong>${fmt(ext, 3)}</strong>`,
        ],
      };
    }
    const cFound = lambertBeerConcentration(ext, eps, d) * 1000;
    return {
      prompt: `Eine Kalibriergerade einer Komplexlösung hat die Steigung ε · d = ${fmt(eps * d, 0)} L/mol (Küvettendicke d = ${fmt(d, 1)} cm, ε = ${eps} L/(mol · cm)). Das Fotometer misst E = ${fmt(ext, 3)}. Bestimme die Stoffmengenkonzentration in mmol/L.`,
      given: [`E = ${fmt(ext, 3)}`, `ε = ${eps} L/(mol · cm), d = ${fmt(d, 1)} cm`],
      fields: [
        withSlips(
          numberField("c =", cFound, "mmol/L", 2),
          [cFound / 1000, "Gib die Konzentration wie gefordert in mmol/L (Faktor 1000) an."],
        ),
      ],
      steps: [
        `c = E ÷ (ε · d) = ${fmt(ext, 3)} ÷ (${eps} · ${fmt(d, 1)}) = ${fmt(ext / (eps * d), 5)} mol/L`,
        `Umrechnen in mmol/L: ${fmt(ext / (eps * d), 5)} · 1000 = ${fmt(cFound, 2)} mmol/L`,
        `<strong>${fmt(cFound, 2)} mmol/L</strong>`,
      ],
    };
  },
};

// ─── LB 4 ───────────────────────────────────────────────────────────────────

export const bindungsordnungGen: ExerciseGenerator = {
  id: "c12-bindungsordnung",
  make(rng, level) {
    if (level === 1) {
      const nb = rng.pick([2, 4, 6, 8]);
      const na = rng.pick([0, 2, 4]);
      const validNa = Math.min(na, nb);
      const bo = bondOrder(nb, validNa);
      return {
        prompt: `Im MO-Energieniveauschema eines zweiatomigen Moleküls sind ${nb} Elektronen in bindenden und ${validNa} Elektronen in antibindenden Molekülorbitalen untergebracht. Berechne die Bindungsordnung.`,
        given: [`N<sub>b</sub> = ${nb}`, `N<sub>a</sub> = ${validNa}`],
        formulaHint: "BO = (N<sub>b</sub> − N<sub>a</sub>) ÷ 2",
        fields: [
          withSlips(
            numberField("BO =", bo, "", 1),
            [nb - validNa, "Ein bindendes Elektronenpaar bildet eine Bindung: Differenz noch durch 2 teilen."],
          ),
        ],
        steps: [
          `Überschuss bindender Elektronen: ${nb} ${MINUS} ${validNa} = ${nb - validNa}.`,
          `BO = (${nb} ${MINUS} ${validNa}) ÷ 2 = ${fmt(bo, 1)}.`,
          `<strong>${fmt(bo, 1)}</strong>`,
        ],
      };
    }
    const items = [
      { species: "N₂", nb: 8, na: 2, bo: 3 },
      { species: "O₂", nb: 8, na: 4, bo: 2 },
      { species: "O₂⁺", nb: 8, na: 3, bo: 2.5 },
      { species: "O₂⁻", nb: 8, na: 5, bo: 1.5 },
      { species: "F₂", nb: 8, na: 6, bo: 1 },
      { species: "B₂", nb: 4, na: 2, bo: 1 },
      { species: "C₂", nb: 6, na: 2, bo: 2 },
    ];
    const chosen = rng.pick(items);
    return {
      prompt: `Bestimme anhand des Molekülorbitalschemas der 2. Periode die Bindungsordnung von ${chosen.species}.`,
      given: [`Spezies: ${chosen.species}`, `Valenzelektronen: ${chosen.nb + chosen.na}`],
      fields: [
        withSlips(
          numberField("BO =", chosen.bo, "", 1),
          [chosen.nb - chosen.na, "Teile die Differenz N_b − N_a durch 2."],
        ),
      ],
      steps: [
        `Im MO-Schema von ${chosen.species} besetzen ${chosen.nb} Elektronen bindende und ${chosen.na} Elektronen antibindende MOs.`,
        `BO = (${chosen.nb} ${MINUS} ${chosen.na}) ÷ 2 = ${fmt(chosen.bo, 1)}.`,
        `<strong>${fmt(chosen.bo, 1)}</strong>`,
      ],
    };
  },
};

// ─── LB 5 ───────────────────────────────────────────────────────────────────

export const kalorimetrieGen: ExerciseGenerator = {
  id: "c12-kalorimetrie",
  make(rng, level) {
    const massWater = rng.pick([150, 200, 250]);
    const deltaT = rng.stepped(4.0, 14.0, 0.5);
    const nMol = rng.pick([0.01, 0.015, 0.02, 0.025]);
    const dH = calorimetryEnthalpyKjMol(massWater, deltaT, nMol);
    if (level === 1) {
      return {
        prompt: `In einem Kalorimeter werden ${fmt(nMol, 3)} mol eines Brennstoffs verbrannt. Die Temperatur von ${massWater} g Wasser steigt um ΔT = ${fmt(deltaT, 1)} K. Berechne die molare Verbrennungsenthalpie Δ<sub>r</sub>H (mit Vorzeichen).`,
        given: [
          `m(H₂O) = ${massWater} g, c(H₂O) = 4,18 J/(g · K)`,
          `ΔT = ${fmt(deltaT, 1)} K, Stoffmenge n = ${fmt(nMol, 3)} mol`,
        ],
        formulaHint: "Δ<sub>r</sub>H = −(m · c · ΔT) ÷ (1000 · n)",
        fields: [
          withSlips(
            numberField("Δ<sub>r</sub>H =", dH, "kJ/mol", 1),
            [-dH, "Bei exothermen Reaktionen erwärmt sich die Umgebung, das System verliert Enthalpie (Vorzeichen −)."],
            [dH * 1000, "Teile durch 1000, um von Joule auf Kilojoule umzurechnen."],
          ),
        ],
        steps: [
          `Aufgenommene Wärme des Wassers: Q = ${massWater} · 4,18 · ${fmt(deltaT, 1)} = ${fmt(massWater * 4.18 * deltaT, 0)} J = ${fmt((massWater * 4.18 * deltaT) / 1000, 2)} kJ.`,
          `Bezug auf ${fmt(nMol, 3)} mol und Systemvorzeichen: Δ<sub>r</sub>H = ${MINUS}${fmt((massWater * 4.18 * deltaT) / 1000, 2)} ÷ ${fmt(nMol, 3)}.`,
          `<strong>${fmt(dH, 1)} kJ/mol</strong>`,
        ],
      };
    }
    return {
      prompt: `Bei einem bekannten Brennstoff mit Δ<sub>c</sub>H = ${fmt(dH, 1)} kJ/mol werden ${fmt(nMol, 3)} mol vollständig in einem Kalorimeter mit ${massWater} g Wasser (c = 4,18 J/(g · K)) umgesetzt. Um welche Temperaturdifferenz ΔT erwärmt sich das Wasser?`,
      given: [`Δ<sub>c</sub>H = ${fmt(dH, 1)} kJ/mol`, `n = ${fmt(nMol, 3)} mol, m(H₂O) = ${massWater} g`],
      fields: [
        withSlips(
          numberField("ΔT =", deltaT, "K", 1),
          [deltaT / 1000, "Vergiss bei Δ<sub>c</sub>H die Umrechnung von kJ in J (Faktor 1000) nicht."],
        ),
      ],
      steps: [
        `Freigesetzte Wärmemenge Q = |Δ<sub>c</sub>H| · n = ${fmt(Math.abs(dH), 1)} · ${fmt(nMol, 3)} · 1000 J = ${fmt(Math.abs(dH) * nMol * 1000, 0)} J.`,
        `ΔT = Q ÷ (m · c) = ${fmt(Math.abs(dH) * nMol * 1000, 0)} ÷ (${massWater} · 4,18) = ${fmt(deltaT, 2)} K.`,
        `<strong>${fmt(deltaT, 1)} K</strong>`,
      ],
    };
  },
};

export const hessEnthalpieGen: ExerciseGenerator = {
  id: "c12-hess-enthalpie",
  make(rng, level) {
    const reactions = [
      {
        eq: "CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)",
        targetName: "CH₄(g)",
        targetCoeff: 1,
        targetDfH: -74.8,
        products: [
          { name: "CO₂(g)", coeff: 1, dHf: -393.5 },
          { name: "H₂O(l)", coeff: 2, dHf: -285.8 },
        ],
        reactants: [
          { name: "CH₄(g)", coeff: 1, dHf: -74.8 },
          { name: "O₂(g)", coeff: 2, dHf: 0 },
        ],
      },
      {
        eq: "C₂H₆(g) + 3,5 O₂(g) → 2 CO₂(g) + 3 H₂O(l)",
        targetName: "C₂H₆(g)",
        targetCoeff: 1,
        targetDfH: -84.7,
        products: [
          { name: "CO₂(g)", coeff: 2, dHf: -393.5 },
          { name: "H₂O(l)", coeff: 3, dHf: -285.8 },
        ],
        reactants: [
          { name: "C₂H₆(g)", coeff: 1, dHf: -84.7 },
          { name: "O₂(g)", coeff: 3.5, dHf: 0 },
        ],
      },
      {
        eq: "C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(l)",
        targetName: "C₃H₈(g)",
        targetCoeff: 1,
        targetDfH: -103.8,
        products: [
          { name: "CO₂(g)", coeff: 3, dHf: -393.5 },
          { name: "H₂O(l)", coeff: 4, dHf: -285.8 },
        ],
        reactants: [
          { name: "C₃H₈(g)", coeff: 1, dHf: -103.8 },
          { name: "O₂(g)", coeff: 5, dHf: 0 },
        ],
      },
      {
        eq: "N₂(g) + 3 H₂(g) → 2 NH₃(g)",
        targetName: "NH₃(g)",
        targetCoeff: 2,
        targetDfH: -46.1,
        products: [{ name: "NH₃(g)", coeff: 2, dHf: -46.1 }],
        reactants: [
          { name: "N₂(g)", coeff: 1, dHf: 0 },
          { name: "H₂(g)", coeff: 3, dHf: 0 },
        ],
      },
    ];
    const rxn = rng.pick(reactions);
    const drH = hessReactionEnthalpy(rxn.products, rxn.reactants);
    if (level === 1) {
      return {
        prompt: `Berechne mithilfe des Satzes von Hess die Standard-Reaktionsenthalpie Δ<sub>r</sub>H° für:<br>${rxn.eq}`,
        given: [
          ...rxn.products.map((p) => `Δ<sub>f</sub>H°(${p.name}) = ${fmt(p.dHf, 1)} kJ/mol`),
          ...rxn.reactants.map((r) => `Δ<sub>f</sub>H°(${r.name}) = ${fmt(r.dHf, 1)} kJ/mol`),
        ],
        formulaHint: "Δ<sub>r</sub>H° = ∑ ν<sub>P</sub> · Δ<sub>f</sub>H°(Produkte) − ∑ ν<sub>E</sub> · Δ<sub>f</sub>H°(Edukte)",
        fields: [
          withSlips(
            numberField("Δ<sub>r</sub>H° =", drH, "kJ/mol", 1),
            [-drH, "Produkte minus Edukte rechnen, nicht Edukte minus Produkte!"],
          ),
        ],
        steps: [
          `Produktsumme: ${rxn.products.map((p) => `${fmt(p.coeff, 1)} · (${fmt(p.dHf, 1)})`).join(" + ")} = ${fmt(rxn.products.reduce((s, p) => s + p.coeff * p.dHf, 0), 1)} kJ/mol.`,
          `Eduktsumme: ${rxn.reactants.map((r) => `${fmt(r.coeff, 1)} · (${fmt(r.dHf, 1)})`).join(" + ")} = ${fmt(rxn.reactants.reduce((s, r) => s + r.coeff * r.dHf, 0), 1)} kJ/mol.`,
          `Differenz (Produkte ${MINUS} Edukte): <strong>${fmt(drH, 1)} kJ/mol</strong>`,
        ],
      };
    }
    return {
      prompt: `Für die Reaktion ${rxn.eq} wird Δ<sub>r</sub>H° = ${fmt(drH, 1)} kJ/mol gemessen. Ermittle die molare Standard-Bildungsenthalpie Δ<sub>f</sub>H°(${rxn.targetName}).`,
      given: [
        `Δ<sub>r</sub>H° = ${fmt(drH, 1)} kJ/mol`,
        ...(rxn.targetName === "NH₃(g)"
          ? ["Elemente im Standardzustand (N₂, H₂) besitzen Δ<sub>f</sub>H° = 0 kJ/mol."]
          : rxn.products.map((p) => `Δ<sub>f</sub>H°(${p.name}) = ${fmt(p.dHf, 1)} kJ/mol`)),
      ],
      fields: [
        withSlips(
          numberField(`Δ<sub>f</sub>H°(${rxn.targetName}) =`, rxn.targetDfH, "kJ/mol", 1),
          [-rxn.targetDfH, "Achte beim Auflösen der Gleichung auf das Minuszeichen vor der Eduktsumme."],
        ),
      ],
      steps: [
        `Ansatz: Δ<sub>r</sub>H° = ∑ Δ<sub>f</sub>H°(Produkte) ${MINUS} ∑ Δ<sub>f</sub>H°(Edukte).`,
        `Auflösen nach Δ<sub>f</sub>H°(${rxn.targetName}) (Stöchiometriefaktor ${rxn.targetCoeff} beachten).`,
        `<strong>${fmt(rxn.targetDfH, 1)} kJ/mol</strong>`,
      ],
    };
  },
};

export const mesomerieEnergieGen: ExerciseGenerator = {
  id: "c12-mesomerie-energie",
  make(rng, level) {
    const systems = [
      { name: "Benzol", doubleBonds: 3, monoKj: -120, measuredKj: -208 },
      { name: "Naphthalin (5 konjugierte C=C)", doubleBonds: 5, monoKj: -120, measuredKj: -345 },
      { name: "1,3-Butadien (konjugiertes Dien)", doubleBonds: 2, monoKj: -127, measuredKj: -239 },
    ];
    const sys = rng.pick(systems);
    const hyp = sys.doubleBonds * sys.monoKj;
    const mes = mesomerieEnergyKjMol(hyp, sys.measuredKj);
    if (level === 1) {
      return {
        prompt: `Für eine isolierte Doppelbindung eines Vergleichs-Alkens beträgt die Hydrierungsenthalpie ${fmt(sys.monoKj, 0)} kJ/mol. Bei ${sys.name} mit formal ${sys.doubleBonds} Doppelbindungen misst man ${fmt(sys.measuredKj, 0)} kJ/mol. Berechne die Mesomerieenergie (als positiven Stabilisierungsbetrag).`,
        given: [
          `Vergleichswert je C=C-Bindung: ${fmt(sys.monoKj, 0)} kJ/mol`,
          `Gemessene Hydrierungsenthalpie von ${sys.name}: ${fmt(sys.measuredKj, 0)} kJ/mol`,
        ],
        formulaHint: "E<sub>Mesomerie</sub> = |Δ<sub>hyd</sub>H<sub>hypothetisch</sub> − Δ<sub>hyd</sub>H<sub>gemessen</sub>|",
        fields: [
          withSlips(
            numberField("E<sub>Mesomerie</sub> =", mes, "kJ/mol", 0),
            [Math.abs(sys.monoKj - sys.measuredKj), `Multipliziere zunächst mit ${sys.doubleBonds} formalen Doppelbindungen.`],
          ),
        ],
        steps: [
          `Hypothetisches System mit ${sys.doubleBonds} isolierten C=C-Bindungen: ${sys.doubleBonds} · (${fmt(sys.monoKj, 0)}) = ${fmt(hyp, 0)} kJ/mol.`,
          `Differenz zum Messwert: |${fmt(hyp, 0)} ${MINUS} (${fmt(sys.measuredKj, 0)})| = ${fmt(mes, 0)} kJ/mol.`,
          `<strong>${fmt(mes, 0)} kJ/mol</strong>`,
        ],
      };
    }
    return {
      prompt: `Ein konjugiertes System (${sys.name}) hat eine Mesomeriestabilisierung von ${fmt(mes, 0)} kJ/mol. Welcher Betrag der Hydrierungsenthalpie |Δ<sub>hyd</sub>H| wird tatsächlich gemessen, wenn das hypothetische System mit ${sys.doubleBonds} lokalisierten C=C-Bindungen ${fmt(Math.abs(hyp), 0)} kJ/mol freisetzen würde?`,
      given: [
        `|Δ<sub>hyd</sub>H<sub>hypothetisch</sub>| = ${fmt(Math.abs(hyp), 0)} kJ/mol`,
        `Mesomerieenergie = ${fmt(mes, 0)} kJ/mol`,
      ],
      fields: [
        withSlips(
          numberField("|Δ<sub>hyd</sub>H<sub>gemessen</sub>| =", Math.abs(sys.measuredKj), "kJ/mol", 0),
          [Math.abs(hyp) + mes, "Durch Delokalisierung ist das reale Molekül energieärmer, daher wird weniger Wärme frei."],
        ),
      ],
      steps: [
        `Das reale delokalisierte System liegt um ${fmt(mes, 0)} kJ/mol energieärmer als das lokalisierte Modell.`,
        `Bei der Hydrierung zum selben Produkt wird entsprechend weniger Energie frei: ${fmt(Math.abs(hyp), 0)} ${MINUS} ${fmt(mes, 0)} = ${fmt(Math.abs(sys.measuredKj), 0)} kJ/mol.`,
        `<strong>${fmt(Math.abs(sys.measuredKj), 0)} kJ/mol</strong>`,
      ],
    };
  },
};

// ─── LB 6 ───────────────────────────────────────────────────────────────────

export const reaktionsgeschwindigkeitGen: ExerciseGenerator = {
  id: "c12-kinetik-diagramm",
  make(rng, level) {
    const vMax = rng.pick([80, 100, 120]);
    const k = rng.pick([0.04, 0.05, 0.06]);
    const t1 = rng.pick([0, 5, 10]);
    const t2 = t1 + rng.pick([10, 15, 20]);
    if (level === 1) {
      const v1 = t1 === 0 ? 0 : Math.round(vMax * (1 - Math.exp(-k * t1)) * 10) / 10;
      const v2 = Math.round(vMax * (1 - Math.exp(-k * t2)) * 10) / 10;
      const rate = meanReactionRate(v2 - v1, t2 - t1);
      return {
        prompt: `Bei der Reaktion von Magnesium mit Salzsäure entstehen zwischen t₁ = ${t1} s und t₂ = ${t2} s insgesamt ΔV = ${fmt(v2 - v1, 1)} mL Wasserstoff. Berechne die mittlere Reaktionsgeschwindigkeit v̄ in diesem Intervall.`,
        given: [`V(${t1} s) = ${fmt(v1, 1)} mL`, `V(${t2} s) = ${fmt(v2, 1)} mL`],
        formulaHint: "v̄ = (V(t₂) − V(t₁)) ÷ (t₂ − t₁)",
        fields: [
          withSlips(
            numberField("v̄ =", rate, "mL/s", 2),
            [(v2 - v1) / t2, "Teile durch die Intervalldauer Δt = t₂ − t₁, nicht durch t₂."],
          ),
        ],
        steps: [
          `ΔV = ${fmt(v2, 1)} ${MINUS} ${fmt(v1, 1)} = ${fmt(v2 - v1, 1)} mL; Δt = ${t2} ${MINUS} ${t1} = ${t2 - t1} s.`,
          `v̄ = ${fmt(v2 - v1, 1)} mL ÷ ${t2 - t1} s = ${fmt(rate, 3)} mL/s.`,
          `<strong>${fmt(rate, 2)} mL/s</strong>`,
        ],
      };
    }
    const tEval = rng.pick([10, 15, 20, 25]);
    const inst = instantaneousRateMlS(vMax, k, tEval);
    const vAtT = Math.round(vMax * (1 - Math.exp(-k * tEval)) * 10) / 10;
    const meanFromZero = vAtT / tEval;
    return {
      prompt: `Ein Gasvolumen-Zeit-Diagramm folgt V(t) = ${vMax} mL · (1 − e<sup>−${fmt(k, 2)} · t/s</sup>). Die Tangente bei t = ${tEval} s zeigt eine momentane Steigung von v(t) = k · V<sub>max</sub> · e<sup>−k·t</sup>. Berechne diese momentane Reaktionsgeschwindigkeit.`,
      given: [`V<sub>max</sub> = ${vMax} mL`, `k = ${fmt(k, 2)} s<sup>${MINUS}1</sup>`, `Zeitpunkt t = ${tEval} s`],
      fields: [
        withSlips(
          numberField("v(t) =", inst, "mL/s", 2),
          [meanFromZero, "Das wäre die mittlere Geschwindigkeit seit t = 0 s, nicht die Tangentensteigung bei t."],
        ),
      ],
      steps: [
        `Exponent: ${MINUS}${fmt(k, 2)} · ${tEval} = ${fmt(-k * tEval, 2)}; e<sup>${fmt(-k * tEval, 2)}</sup> ≈ ${fmt(Math.exp(-k * tEval), 3)}.`,
        `v(${tEval} s) = ${fmt(k, 2)} · ${vMax} · ${fmt(Math.exp(-k * tEval), 3)} = ${fmt(inst, 2)} mL/s.`,
        `<strong>${fmt(inst, 2)} mL/s</strong>`,
      ],
    };
  },
};

export const rgtRegelGen: ExerciseGenerator = {
  id: "c12-rgt-regel",
  make(rng, level) {
    const f = rng.pick([2, 2.5, 3]);
    const steps10 = rng.int(1, 3);
    const dT = steps10 * 10;
    const v0 = rng.stepped(0.2, 1.2, 0.2);
    const vNew = rgtRate(v0, dT, f);
    if (level === 1) {
      return {
        prompt: `Eine Reaktion läuft bei 20 °C mit v₀ = ${fmt(v0, 1)} mL/s ab. Schätze nach der RGT-Regel (Faktor ${fmt(f, 1)} pro 10 K) die Reaktionsgeschwindigkeit bei ${20 + dT} °C.`,
        given: [`ΔT = +${dT} K`, `RGT-Faktor = ${fmt(f, 1)}`, `v₀ = ${fmt(v0, 1)} mL/s`],
        formulaHint: "v = v₀ · Faktor<sup>(ΔT / 10 K)</sup>",
        fields: [
          withSlips(
            numberField("v =", vNew, "mL/s", 2),
            [v0 * f * steps10, "Die RGT-Regel wirkt multiplikativ (Potenz), nicht linear mit der Temperatur."],
          ),
        ],
        steps: [
          `Anzahl der 10-K-Schritte: ${dT} K ÷ 10 K = ${steps10}.`,
          `v = ${fmt(v0, 1)} · ${fmt(f, 1)}<sup>${steps10}</sup> = ${fmt(vNew, 2)} mL/s.`,
          `<strong>${fmt(vNew, 2)} mL/s</strong>`,
        ],
      };
    }
    const tWarm = rng.pick([12, 18, 24, 30]);
    const tCold = tWarm * Math.pow(2, steps10);
    return {
      prompt: `Bei 50 °C dauert das vollständige Auflösen einer Brausetablette ${tWarm} s. Wie lange dauert der Vorgang nach der RGT-Regel (Verdopplung pro 10 K) nach Abkühlung auf ${50 - dT} °C?`,
      given: [`t(50 °C) = ${tWarm} s`, `Temperaturabsenkung ΔT = ${MINUS}${dT} K`, `RGT-Faktor = 2`],
      fields: [
        withSlips(
          numberField("t =", tCold, "s", 0),
          [tWarm / Math.pow(2, steps10), "Bei niedrigerer Temperatur sinkt die Geschwindigkeit, die Reaktionsdauer verlängert sich daher."],
        ),
      ],
      steps: [
        `Bei ${dT} K Abkühlung sinkt die Geschwindigkeit um den Faktor 2<sup>${steps10}</sup> = ${Math.pow(2, steps10)}.`,
        `Die benötigte Zeit steigt um denselben Faktor: ${tWarm} s · ${Math.pow(2, steps10)} = ${tCold} s.`,
        `<strong>${tCold} s</strong>`,
      ],
    };
  },
};

// ─── LB 7 ───────────────────────────────────────────────────────────────────

export const mwgRechnenGen: ExerciseGenerator = {
  id: "c12-mwg-rechnen",
  make(rng, level) {
    // Esterification or homogeneous gas equilibrium A + B ⇌ 2 C or A + B ⇌ C + D
    const cA = rng.stepped(0.2, 0.8, 0.1);
    const cB = rng.stepped(0.2, 0.8, 0.1);
    const cC = rng.stepped(0.4, 1.4, 0.2);
    const kc = massActionQuotient([{ c: cC, nu: 2 }], [{ c: cA, nu: 1 }, { c: cB, nu: 1 }]);
    if (level === 1) {
      return {
        prompt: `Für das homogene Gleichgewicht H₂(g) + I₂(g) ⇌ 2 HI(g) liegen die Gleichgewichtskonzentrationen vor. Berechne die Gleichgewichtskonstante K<sub>c</sub>.`,
        given: [
          `[H₂] = ${fmt(cA, 2)} mol/L`,
          `[I₂] = ${fmt(cB, 2)} mol/L`,
          `[HI] = ${fmt(cC, 2)} mol/L`,
        ],
        formulaHint: "K<sub>c</sub> = [HI]<sup>2</sup> ÷ ([H₂] · [I₂])",
        fields: [
          withSlips(
            numberField("K<sub>c</sub> =", kc, "", 2),
            [cC / (cA * cB), "Vergiss den stöchiometrischen Exponenten 2 bei [HI]² nicht!"],
            [(cA * cB) / (cC * cC), "Im Zähler stehen die Produkte, im Nenner die Edukte."],
          ),
        ],
        steps: [
          `Zähler: [HI]<sup>2</sup> = (${fmt(cC, 2)})<sup>2</sup> = ${fmt(cC * cC, 3)}.`,
          `Nenner: [H₂] · [I₂] = ${fmt(cA, 2)} · ${fmt(cB, 2)} = ${fmt(cA * cB, 3)}.`,
          `K<sub>c</sub> = ${fmt(cC * cC, 3)} ÷ ${fmt(cA * cB, 3)} = <strong>${fmt(kc, 2)}</strong>`,
        ],
      };
    }
    const kcRound = rng.pick([4, 9, 16, 25]);
    const cEqA = rng.stepped(0.2, 0.6, 0.1);
    const cEqB = cEqA;
    const cEqC = Math.sqrt(kcRound * cEqA * cEqB);
    return {
      prompt: `Für H₂(g) + I₂(g) ⇌ 2 HI(g) gilt bei der gewählten Temperatur K<sub>c</sub> = ${kcRound}. In einem Gleichgewichtsgemisch misst man [H₂] = [I₂] = ${fmt(cEqA, 2)} mol/L. Berechne die Gleichgewichtskonzentration [HI].`,
      given: [`K<sub>c</sub> = ${kcRound}`, `[H₂] = [I₂] = ${fmt(cEqA, 2)} mol/L`],
      fields: [
        withSlips(
          numberField("[HI] =", cEqC, "mol/L", 2),
          [kcRound * cEqA * cEqB, "Ziehe am Schluss die Quadratwurzel aus [HI]²."],
        ),
      ],
      steps: [
        `[HI]<sup>2</sup> = K<sub>c</sub> · [H₂] · [I₂] = ${kcRound} · (${fmt(cEqA, 2)})<sup>2</sup> = ${fmt(kcRound * cEqA * cEqB, 3)} (mol/L)<sup>2</sup>.`,
        `Wurzel ziehen: [HI] = √(${fmt(kcRound * cEqA * cEqB, 3)}) = ${fmt(cEqC, 2)} mol/L.`,
        `<strong>${fmt(cEqC, 2)} mol/L</strong>`,
      ],
    };
  },
};

export const loeslichkeitsproduktGen: ExerciseGenerator = {
  id: "c12-kl-rechnen",
  make(rng, level) {
    const salts = [
      { name: "Silberchlorid (AgCl)", kL: 1.8e-10, m1: 1.8, e1: -10, unitScale: 1e6, unit: "µmol/L" },
      { name: "Calciumcarbonat (CaCO₃)", kL: 4.5e-9, m1: 4.5, e1: -9, unitScale: 1e6, unit: "µmol/L" },
      { name: "Bariumsulfat (BaSO₄)", kL: 1.1e-10, m1: 1.1, e1: -10, unitScale: 1e6, unit: "µmol/L" },
    ];
    const salt = rng.pick(salts);
    const sMol = molarSolubility(salt.kL, "AB");
    const sScaled = sMol * salt.unitScale;
    if (level === 1) {
      return {
        prompt: `Berechne die molare Löslichkeit c<sub>L</sub> von ${salt.name} in reinem Wasser (Angabe in µmol/L = 10<sup>${MINUS}6</sup> mol/L).`,
        given: [`Löslichkeitsprodukt K<sub>L</sub>(${salt.name.split(" ")[0]}) = ${sciHtml(salt.m1, salt.e1, 1)} (mol/L)<sup>2</sup>`],
        formulaHint: "K<sub>L</sub> = c<sub>L</sub><sup>2</sup> ⇒ c<sub>L</sub> = √K<sub>L</sub>",
        fields: [
          withSlips(
            numberField("c<sub>L</sub> =", sScaled, "µmol/L", 2),
            [salt.kL * salt.unitScale, "Vergiss das Wurzelziehen (√K_L) nicht."],
          ),
        ],
        steps: [
          `In reinem Wasser sind Kationen- und Anionenkonzentration gleich: c<sub>L</sub> = √K<sub>L</sub>.`,
          `c<sub>L</sub> = √(${sciHtml(salt.m1, salt.e1, 1)}) = ${fmt(sMol * 1e5, 2)} · 10<sup>${MINUS}5</sup> mol/L.`,
          `Umrechnen in µmol/L (· 10<sup>6</sup>): <strong>${fmt(sScaled, 2)} µmol/L</strong>`,
        ],
      };
    }
    const cNaCl = rng.pick([0.05, 0.1, 0.2]);
    // Return remaining cation concentration in nmol/L (10^-9 mol/L) so values are readable numbers!
    const cRemainNmol = (salt.kL / cNaCl) * 1e9;
    return {
      prompt: `Durch einen gleichionigen Zusatz beträgt die Anionenkonzentration im Überstand über dem Bodenkörper ${salt.name} c(Anion) = ${fmt(cNaCl, 2)} mol/L. Wie groß ist dann die verbleibende Kationenkonzentration in nmol/L (10<sup>${MINUS}9</sup> mol/L)?`,
      given: [`K<sub>L</sub> = ${sciHtml(salt.m1, salt.e1, 1)} (mol/L)<sup>2</sup>`, `c(Anion) = ${fmt(cNaCl, 2)} mol/L`],
      fields: [
        withSlips(
          numberField("c(Kation) =", cRemainNmol, "nmol/L", 2),
          [sScaled * 1000, "Der gleichionige Zusatz drängt die Löslichkeit stark zurück (c = K_L ÷ c_Zusatz)."],
        ),
      ],
      steps: [
        `Aus K<sub>L</sub> = c(Kation) · c(Anion) folgt c(Kation) = K<sub>L</sub> ÷ c(Anion).`,
        `c(Kation) = (${sciHtml(salt.m1, salt.e1, 1)}) ÷ ${fmt(cNaCl, 2)} = ${fmt(cRemainNmol, 2)} · 10<sup>${MINUS}9</sup> mol/L.`,
        `<strong>${fmt(cRemainNmol, 2)} nmol/L</strong>`,
      ],
    };
  },
};

// ─── LB 8 ───────────────────────────────────────────────────────────────────

export const elektrischeArbeitGen: ExerciseGenerator = {
  id: "c12-elektrische-arbeit",
  make(rng, level) {
    const u = rng.stepped(0.8, 1.5, 0.1);
    const iMa = rng.pick([150, 200, 250, 400]);
    const tMin = rng.pick([5, 10, 15, 20]);
    const wJ = electricWorkJ(u, iMa / 1000, tMin * 60);
    if (level === 1) {
      return {
        prompt: `Eine galvanische Zelle liefert bei U = ${fmt(u, 1)} V über ${tMin} min eine mittlere Stromstärke von ${iMa} mA. Berechne die geleistete elektrische Arbeit W<sub>el</sub> in Joule.`,
        given: [`U = ${fmt(u, 1)} V`, `I = ${iMa} mA = ${fmt(iMa / 1000, 2)} A`, `t = ${tMin} min = ${tMin * 60} s`],
        formulaHint: "W<sub>el</sub> = U · I · t",
        fields: [
          withSlips(
            numberField("W<sub>el</sub> =", wJ, "J", 0),
            [wJ / 60, "Rechne die Zeit von Minuten in Sekunden um (· 60)."],
            [wJ * 1000, "Rechne mA erst in A um (÷ 1000)."],
          ),
        ],
        steps: [
          `Einheiten umrechnen: I = ${fmt(iMa / 1000, 2)} A, t = ${tMin * 60} s.`,
          `W<sub>el</sub> = ${fmt(u, 1)} V · ${fmt(iMa / 1000, 2)} A · ${tMin * 60} s = ${fmt(wJ, 1)} J.`,
          `<strong>${fmt(wJ, 0)} J</strong>`,
        ],
      };
    }
    return {
      prompt: `Ein Kleinverbraucher benötigt bei konstanter Zellspannung U = ${fmt(u, 1)} V und I = ${iMa} mA eine elektrische Arbeit von W<sub>el</sub> = ${fmt(wJ, 0)} J. Wie viele Minuten kann die galvanische Zelle diese Leistung im Modell aufrechterhalten?`,
      given: [`W<sub>el</sub> = ${fmt(wJ, 0)} J`, `U = ${fmt(u, 1)} V`, `I = ${iMa} mA`],
      fields: [
        withSlips(
          numberField("t =", tMin, "min", 1),
          [tMin * 60, "Teile die Sekunden durch 60, um Minuten zu erhalten."],
        ),
      ],
      steps: [
        `t = W<sub>el</sub> ÷ (U · I) = ${fmt(wJ, 0)} ÷ (${fmt(u, 1)} · ${fmt(iMa / 1000, 2)}) = ${tMin * 60} s.`,
        `In Minuten: ${tMin * 60} s ÷ 60 = ${tMin} min.`,
        `<strong>${tMin} min</strong>`,
      ],
    };
  },
};

export const zellspannungGen: ExerciseGenerator = {
  id: "c12-zellspannung",
  make(rng, level) {
    const pairs = REDOX_SERIES.filter((c) => ["mg", "zn", "fe", "cu", "ag"].includes(c.id));
    const idxA = rng.int(0, pairs.length - 2);
    const idxK = rng.int(idxA + 1, pairs.length - 1);
    const anode = pairs[idxA];
    const cathode = pairs[idxK];
    const u0 = standardCellVoltage(cathode.e0, anode.e0);
    if (level === 1) {
      return {
        prompt: `Kombiniere die Halbzellen ${anode.couple} und ${cathode.couple} unter Standardbedingungen zu einer galvanischen Zelle. Berechne die Standardzellspannung U°.`,
        given: [
          `E°(${anode.couple}) = ${fmt(anode.e0, 2)} V`,
          `E°(${cathode.couple}) = ${fmt(cathode.e0, 2)} V`,
        ],
        formulaHint: "U° = E°(Kathode / Akzeptor) − E°(Anode / Donator)",
        fields: [
          withSlips(
            numberField("U° =", u0, "V", 2),
            [cathode.e0 + anode.e0, "Beachte das doppelte Minuszeichen bei negativem Anodenpotential (E°_Kat − E°_An)."],
          ),
        ],
        steps: [
          `Das edlere Paar (${cathode.couple}) ist die Kathode (Pluspol), das unedlere (${anode.couple}) die Anode (Minuspol).`,
          `U° = (${fmt(cathode.e0, 2)} V) ${MINUS} (${fmt(anode.e0, 2)} V) = ${fmt(u0, 2)} V.`,
          `<strong>${fmt(u0, 2)} V</strong>`,
        ],
      };
    }
    return {
      prompt: `Eine galvanische Zelle kombiniert die Kathode ${cathode.couple} (Pluspol, E° = ${fmt(cathode.e0, 2)} V) mit einer unedleren Metall-Halbzelle X als Anode (Minuspol) und liefert unter Standardbedingungen U° = ${fmt(u0, 2)} V. Bestimme das Standardpotential E° der Anode (mit Vorzeichen).`,
      given: [`Kathode (Pluspol): ${cathode.couple} mit E° = ${fmt(cathode.e0, 2)} V`, `Gemessene Zellspannung U° = ${fmt(u0, 2)} V`],
      fields: [
        withSlips(
          numberField("E°(Anode) =", anode.e0, "V", 2),
          [-anode.e0, "Achte auf das Vorzeichen beim Umstellen von U° = E°(Kathode) − E°(Anode)."],
        ),
      ],
      steps: [
        `U° = E°(Kathode) ${MINUS} E°(Anode) ⇒ E°(Anode) = E°(Kathode) ${MINUS} U°.`,
        `E°(Anode) = ${fmt(cathode.e0, 2)} V ${MINUS} ${fmt(u0, 2)} V = ${fmt(anode.e0, 2)} V.`,
        `<strong>${fmt(anode.e0, 2)} V</strong>`,
      ],
    };
  },
};

export const nernstRechnenGen: ExerciseGenerator = {
  id: "c12-nernst-rechnen",
  make(rng, level) {
    const metal = rng.pick([
      { couple: "Cu²⁺ / Cu", e0: 0.34, z: 2 },
      { couple: "Zn²⁺ / Zn", e0: -0.76, z: 2 },
      { couple: "Ag⁺ / Ag", e0: 0.8, z: 1 },
    ]);
    const expOx = rng.pick([-1, -2, -3, -4]);
    const cOx = Math.pow(10, expOx);
    const eNernst = nernstPotential(metal.e0, metal.z, cOx, 1);
    if (level === 1) {
      return {
        prompt: `Berechne das Elektrodenpotential E der Halbzelle ${metal.couple} bei 25 °C für die Konzentration c = ${sciHtml(1, expOx, 0)} mol/L.`,
        given: [
          `E°(${metal.couple}) = ${fmt(metal.e0, 2)} V`,
          `Elektronenübergangszahl z = ${metal.z}, c(Ox) = ${sciHtml(1, expOx, 0)} mol/L`,
        ],
        formulaHint: "E = E° + (0,059 V ÷ z) · lg(c(Ox))",
        fields: [
          withSlips(
            numberField("E =", eNernst, "V", 3),
            [metal.e0 + 0.059 * expOx, "Teile die Konstante 0,059 V durch die Elektronenzahl z!"],
            [metal.e0 - (0.059 / metal.z) * expOx, "Der dekadische Logarithmus von 10⁻ⁿ ist negativ."],
          ),
        ],
        steps: [
          `lg(${sciHtml(1, expOx, 0)}) = ${signed(expOx)}.`,
          `E = ${fmt(metal.e0, 2)} V + (0,059 V ÷ ${metal.z}) · (${signed(expOx)}) = ${fmt(eNernst, 3)} V.`,
          `<strong>${fmt(eNernst, 3)} V</strong>`,
        ],
      };
    }
    const expLow = rng.pick([-2, -3, -4]);
    const expHigh = rng.pick([0, -1]);
    const diff = expHigh - expLow;
    const uConc = (0.059 / metal.z) * diff;
    return {
      prompt: `Zwei ${metal.couple}-Halbzellen bilden bei 25 °C eine Konzentrationszelle mit c₁ = ${sciHtml(1, expLow, 0)} mol/L und c₂ = ${sciHtml(1, expHigh, 0)} mol/L. Berechne die erwartete Zellspannung U.`,
      given: [`Elektronenübergangszahl z = ${metal.z}`, `c(Donatorhalbzelle) = ${sciHtml(1, expLow, 0)} mol/L`, `c(Akzeptorhalbzelle) = ${sciHtml(1, expHigh, 0)} mol/L`],
      fields: [
        withSlips(
          numberField("U =", uConc, "V", 3),
          [0.059 * diff, "Vergiss bei der Nernst-Gleichung die Division durch z nicht!"],
        ),
      ],
      steps: [
        `In einer Konzentrationszelle kürzt sich E° heraus: U = (0,059 V ÷ z) · lg(c₂ ÷ c₁).`,
        `lg(c₂ ÷ c₁) = ${diff}; U = (0,059 V ÷ ${metal.z}) · ${diff} = ${fmt(uConc, 3)} V.`,
        `<strong>${fmt(uConc, 3)} V</strong>`,
      ],
    };
  },
};

export const gibbsRechnenGen: ExerciseGenerator = {
  id: "c12-gibbs-rechnen",
  make(rng, level) {
    const reactions = [
      { label: "Kalkbrennen: CaCO₃(s) → CaO(s) + CO₂(g)", dH: 178.3, dS: 160.5 },
      { label: "Ammoniaksynthese: N₂(g) + 3 H₂(g) → 2 NH₃(g)", dH: -92.2, dS: -198.7 },
      { label: "Boudouard-Reaktion: C(s) + CO₂(g) → 2 CO(g)", dH: 172.5, dS: 175.9 },
    ];
    const rxn = rng.pick(reactions);
    const tempK = rng.pick([298, 600, 900, 1200]);
    const dG = gibbsFreeEnthalpyKj(rxn.dH, rxn.dS, tempK);
    if (level === 1) {
      return {
        prompt: `Berechne mithilfe der Gibbs-Helmholtz-Gleichung Δ<sub>r</sub>G für:<br>${rxn.label} bei T = ${tempK} K.`,
        given: [
          `Δ<sub>r</sub>H° = ${fmt(rxn.dH, 1)} kJ/mol`,
          `Δ<sub>r</sub>S° = ${fmt(rxn.dS, 1)} J/(mol · K)`,
          `T = ${tempK} K`,
        ],
        formulaHint: "Δ<sub>r</sub>G = Δ<sub>r</sub>H − T · (Δ<sub>r</sub>S ÷ 1000)",
        fields: [
          withSlips(
            numberField("Δ<sub>r</sub>G =", dG, "kJ/mol", 1),
            [rxn.dH - tempK * rxn.dS, "Rechne Δ<sub>r</sub>S erst von J/(mol·K) in kJ/(mol·K) um (÷ 1000)!"],
            [rxn.dH + tempK * (rxn.dS / 1000), "In der Gibbs-Helmholtz-Gleichung wird T · ΔS subtrahiert, nicht addiert."],
          ),
        ],
        steps: [
          `Entropieterm in kJ/mol: T · Δ<sub>r</sub>S = ${tempK} K · (${fmt(rxn.dS / 1000, 4)} kJ/(mol·K)) = ${fmt((tempK * rxn.dS) / 1000, 1)} kJ/mol.`,
          `Δ<sub>r</sub>G = ${fmt(rxn.dH, 1)} ${MINUS} (${fmt((tempK * rxn.dS) / 1000, 1)}) = ${fmt(dG, 1)} kJ/mol.`,
          `<strong>${fmt(dG, 1)} kJ/mol</strong>`,
        ],
      };
    }
    const tKipp = tippingTempK(rxn.dH, rxn.dS);
    return {
      prompt: `Bei welcher absoluten Kipptemperatur T<sub>kipp</sub> wechselt die Reaktion „${rxn.label}“ zwischen endergon und exergon (Δ<sub>r</sub>G = 0)?`,
      given: [`Δ<sub>r</sub>H° = ${fmt(rxn.dH, 1)} kJ/mol`, `Δ<sub>r</sub>S° = ${fmt(rxn.dS, 1)} J/(mol · K)`],
      fields: [
        withSlips(
          numberField("T<sub>kipp</sub> =", tKipp, "K", 0),
          [tKipp / 1000, "Multipliziere Δ<sub>r</sub>H° vor dem Teilen durch Δ<sub>r</sub>S° mit 1000 (kJ → J)."],
        ),
      ],
      steps: [
        `Aus Δ<sub>r</sub>G = Δ<sub>r</sub>H ${MINUS} T · Δ<sub>r</sub>S = 0 folgt T<sub>kipp</sub> = Δ<sub>r</sub>H ÷ Δ<sub>r</sub>S.`,
        `T<sub>kipp</sub> = (${fmt(rxn.dH * 1000, 0)} J/mol) ÷ (${fmt(rxn.dS, 1)} J/(mol·K)) = ${fmt(tKipp, 1)} K.`,
        `<strong>${fmt(tKipp, 0)} K</strong>`,
      ],
    };
  },
};
