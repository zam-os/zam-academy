import {
  ACID_NAMES,
  ALKYL_NAMES,
  CRUDE_OIL_FRACTIONS,
  FUNCTIONAL_GROUPS,
  STEMS,
  co2FromPetrol,
  esterInfo,
  sub,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabDefinition } from "../model/types";
import { choice, goal, range, read } from "./kit";
import { arrow, circle, infoBox, line, open, rect, text } from "./svg";

/**
 * Interaktive Modelle für Lernbereich 6 (Organische Chemie: funktionelle
 * Gruppen, IUPAC-Nomenklatur, Lösungsmittel, Erdöl, Esterkondensation,
 * Esterhydrolyse/Verseifung sowie Peptidbindung in GH).
 */

// ─── Funktionelle Gruppen und Stoffklassen ──────────────────────────────

const FG_ALKANE_BOILING = [-89, -89, -42, -89, 36, -89]; // Vergleichsalkan gleicher C-Zahl

export const funktionsgruppenLab: LabDefinition = {
  kind: "funktionsgruppen",
  title: "Funktionelle Gruppen und Stoffeigenschaften",
  intro: "Wähle eine funktionelle Gruppe und vergleiche Bau, Polarität, Wasserstoffbrücken und Siedetemperatur mit dem zugrunde liegenden Alkan.",
  params: [
    choice(
      "group",
      "Funktionelle Gruppe",
      FUNCTIONAL_GROUPS.map((g) => `${g.groupName} (${g.formula}) → ${g.className}`),
      0,
    ),
  ],
  readouts: [
    read("klasse", "Stoffklasse und Endung", (v) => {
      const g = FUNCTIONAL_GROUPS[v.group];
      return `${g.className} (${g.suffix})`;
    }),
    read("beispiel", "Beispiel und Siedepunkt", (v) => {
      const g = FUNCTIONAL_GROUPS[v.group];
      return `${g.exampleName} (${g.exampleFormula}): ${fmt(g.boilingC, 0)} °C`;
    }),
    read("ww", "Stärkste Wechselwirkung zwischen eigenen Molekülen", (v) =>
      FUNCTIONAL_GROUPS[v.group].hBondsSelf ? "Wasserstoffbrücken" : "Dipol-Dipol-Wechselwirkungen",
    ),
    read("nutzen", "Typische Verwendung", (v) => FUNCTIONAL_GROUPS[v.group].use),
  ],
  goals: [
    goal("g-carboxy", "Wähle die Gruppe mit dem höchsten Siedepunkt und zwei polaren Sauerstoff-Atomen", (v) => v.group === 3),
    goal("g-ester", "Finde die Stoffklasse ohne eigene Wasserstoffbrücken trotz zweier Sauerstoff-Atome", (v) => v.group === 4),
    goal("g-keton", "Wähle die innenständige Carbonylgruppe (Aceton)", (v) => v.group === 2),
  ],
  view: {
    render: (v) => {
      const g = FUNCTIONAL_GROUPS[v.group];
      const alkBp = FG_ALKANE_BOILING[v.group];
      const scaleBp = (bp: number) => Math.max(8, ((bp + 120) / 260) * 300);
      let out = open(`${g.groupName} in ${g.exampleName}`);
      out += rect(28, 22, 464, 122, "lab-box", 'rx="14"');
      out += text(48, 52, `${g.className} · ${g.groupName}`, "lab-text-big", "start");
      out += text(48, 84, `Struktur: ${g.exampleFormula}`, "lab-text", "start");
      out += text(48, 112, `Funktionelle Gruppe: ${g.formula} · Endung: ${g.suffix}`, "lab-text-small", "start");
      out += rect(366, 40, 110, 42, g.hBondsSelf ? "lab-fill-ok-strong" : "lab-fill-b-strong", 'rx="10"');
      out += text(421, 58, g.hBondsSelf ? "H-Brücken" : "Dipol-Dipol", "lab-text-small", "middle");
      out += text(421, 74, g.hBondsSelf ? "möglich" : "keine H-Br.", "lab-text-small", "middle");
      out += text(34, 178, "Siedetemperatur im Vergleich zum Alkan (Skala −120 °C bis +140 °C)", "lab-text-small", "start");
      out += text(34, 212, "Alkan", "lab-text-small", "start");
      out += rect(120, 196, scaleBp(alkBp), 22, "lab-bar-b", 'rx="5"');
      out += text(128 + scaleBp(alkBp), 212, `${fmt(alkBp, 0)} °C`, "lab-text-small", "start");
      out += text(34, 250, g.exampleName, "lab-text-small", "start");
      out += rect(120, 234, scaleBp(g.boilingC), 22, "lab-bar-a", 'rx="5"');
      out += text(128 + scaleBp(g.boilingC), 250, `${fmt(g.boilingC, 0)} °C`, "lab-text", "start");
      out += text(34, 296, `Siedepunktdifferenz: +${fmt(g.boilingC - alkBp, 0)} K gegenüber dem Vergleichsalkan`, "lab-text", "start");
      return out + "</svg>";
    },
  },
};

// ─── IUPAC-Nomenklatur organischer Stoffklassen ─────────────────────────

const ORG_CLASSES = ["Aldehyd (−al)", "Keton (−on)", "Carbonsäure (−säure)", "Amin (−amin)"] as const;

function organicName(cls: number, c: number): { name: string; formula: string; valid: boolean } {
  const stem = STEMS[c - 1];
  if (cls === 0) return { name: `${stem}anal`, formula: `C${sub(c)}H${sub(2 * c)}O`, valid: true };
  if (cls === 1) {
    if (c < 3) return { name: "erst ab 3 C-Atomen möglich (innenständige Carbonylgruppe)", formula: "–", valid: false };
    return { name: c <= 4 ? `${stem}anon` : `${stem}an-2-on`, formula: `C${sub(c)}H${sub(2 * c)}O`, valid: true };
  }
  if (cls === 2) return { name: `${stem}ansäure`, formula: `C${sub(c)}H${sub(2 * c)}O₂`, valid: true };
  return { name: c <= 2 ? `${stem}anamin` : `${stem}an-1-amin`, formula: `C${sub(c)}H${sub(2 * c + 3)}N`, valid: true };
}

export const organikNomenklaturLab: LabDefinition = {
  kind: "organik-nomenklatur",
  title: "IUPAC-Baukasten: Aldehyde, Ketone, Carbonsäuren und Amine",
  intro: "Wähle eine Stoffklasse und die Kettenlänge. Das Modell zeichnet die Kohlenstoffkette mit der funktionellen Gruppe und bildet den systematischen IUPAC-Namen.",
  params: [
    choice("cls", "Stoffklasse", ORG_CLASSES, 0),
    range("carbons", "Anzahl der C-Atome (einschließlich funktioneller Gruppe)", 1, 5, 2, 1),
  ],
  readouts: [
    read("name", "IUPAC-Name", (v) => organicName(v.cls, v.carbons).name),
    read("formula", "Summenformel", (v) => organicName(v.cls, v.carbons).formula),
    read("rule", "Benennungsregel", (v) =>
      v.cls === 0
        ? "Stammname des Alkans + Endung -al; das Aldehyd-C trägt immer Nummer 1."
        : v.cls === 1
          ? "Stammname des Alkans + Lokant + Endung -on; C=O steht innenständig (ab C₃)."
          : v.cls === 2
            ? "Stammname des Alkans + Endung -säure; das Carboxy-C zählt zur Hauptkette."
            : "Stammname des Alkans + Lokant + Endung -amin (ABU).",
    ),
  ],
  goals: [
    goal("g-butanal", "Baue Butanal (Aldehyd mit 4 C-Atomen)", (v) => v.cls === 0 && v.carbons === 4),
    goal("g-propanon", "Baue das kleinste Keton (Propanon)", (v) => v.cls === 1 && v.carbons === 3),
    goal("g-ethansaeure", "Baue Ethansäure (Carbonsäure mit 2 C-Atomen)", (v) => v.cls === 2 && v.carbons === 2),
  ],
  view: {
    render: (v) => {
      const info = organicName(v.cls, v.carbons);
      let out = open(info.name);
      if (!info.valid) {
        out += rect(40, 100, 440, 120, "lab-box", 'rx="14"');
        out += text(260, 152, "Kein Keton mit weniger als 3 C-Atomen!", "lab-text-bad", "middle");
        out += text(260, 184, "Die Carbonylgruppe muss zwischen zwei C-Atomen liegen.", "lab-text-small", "middle");
        return out + "</svg>";
      }
      const n = v.carbons;
      const gap = 74;
      const x0 = 260 - ((n - 1) * gap) / 2;
      const y = 165;
      for (let i = 0; i < n - 1; i++) {
        out += line(x0 + i * gap, y, x0 + (i + 1) * gap, y, "lab-side-a");
      }
      for (let i = 0; i < n; i++) {
        const cx = x0 + i * gap;
        out += circle(cx, y, 16, "lab-box") + text(cx, y + 5, "C", "lab-text", "middle");
        out += text(cx, y + 36, `C${i + 1}`, "lab-text-small", "middle");
      }
      // Funktionelle Gruppe zeichnen
      const fx = v.cls === 1 ? x0 + gap : x0 + (n - 1) * gap;
      if (v.cls === 0) {
        out += line(fx - 4, y - 16, fx - 4, y - 54, "lab-side-b") + line(fx + 4, y - 16, fx + 4, y - 54, "lab-side-b");
        out += circle(fx, y - 68, 15, "lab-fill-b-strong") + text(fx, y - 63, "O", "lab-text", "middle");
        out += line(fx + 16, y, fx + 44, y, "lab-side-a") + text(fx + 54, y + 5, "H", "lab-text", "start");
      } else if (v.cls === 1) {
        out += line(fx - 4, y - 16, fx - 4, y - 54, "lab-side-b") + line(fx + 4, y - 16, fx + 4, y - 54, "lab-side-b");
        out += circle(fx, y - 68, 15, "lab-fill-b-strong") + text(fx, y - 63, "O", "lab-text", "middle");
      } else if (v.cls === 2) {
        out += line(fx - 4, y - 16, fx - 4, y - 54, "lab-side-b") + line(fx + 4, y - 16, fx + 4, y - 54, "lab-side-b");
        out += circle(fx, y - 68, 15, "lab-fill-b-strong") + text(fx, y - 63, "O", "lab-text", "middle");
        out += line(fx + 16, y, fx + 46, y, "lab-side-b");
        out += circle(fx + 60, y, 16, "lab-fill-b-strong") + text(fx + 60, y + 5, "OH", "lab-text-small", "middle");
      } else {
        out += line(fx + 16, y, fx + 48, y, "lab-side-ok");
        out += circle(fx + 64, y, 18, "lab-fill-ok-strong") + text(fx + 64, y + 5, "NH₂", "lab-text-small", "middle");
      }
      out += infoBox(40, 258, [
        [`IUPAC-Name: ${info.name}`, "lab-text-big"],
        [`Summenformel: ${info.formula}`, "lab-text-small"],
      ]);
      return out + "</svg>";
    },
  },
};

// ─── Organische Lösungsmittel: hydrophil, hydrophob, amphiphil ──────────

const SOLVENTS = [
  { name: "Wasser (polar, hydrophil)", kind: "polar" },
  { name: "Ethanol (amphiphil)", kind: "amphiphil" },
  { name: "Benzin / Heptan (unpolar, hydrophob)", kind: "unpolar" },
] as const;

const SOLUTES = [
  { name: "Speiseöl / Fett (unpolar)", dissolvesIn: [false, false, true], reason: "Unpolare Kohlenwasserstoffketten bilden nur London-Kräfte und lösen sich in Benzin." },
  { name: "Kochsalz NaCl (Ionen)", dissolvesIn: [true, false, false], reason: "Stark polare Wasser-Dipole hydratisieren die Ionen und lösen das Ionengitter." },
  { name: "Ethansäure / Essigsäure (polar, H-Brücken)", dissolvesIn: [true, true, false], reason: "Die polare Carboxygruppe bildet Wasserstoffbrücken mit Wasser und Ethanol." },
  { name: "Iod I₂ (unpolar)", dissolvesIn: [false, true, true], reason: "Unpolare I₂-Moleküle lösen sich gut in Benzin und über die unpolare Ethylgruppe auch in Ethanol." },
] as const;

export const loesungsmittelOrganikLab: LabDefinition = {
  kind: "loesungsmittel-organik",
  title: "Lösungsmittel testen: Wasser, Ethanol und Benzin",
  intro: "Wähle ein Lösungsmittel und eine Probe. Vergleiche die Polarität und prüfe, ob eine klare Lösung oder zwei getrennte Phasen entstehen.",
  params: [
    choice("solvent", "Lösungsmittel", SOLVENTS.map((s) => s.name), 0),
    choice("solute", "Probe (zu lösender Stoff)", SOLUTES.map((s) => s.name), 0),
  ],
  readouts: [
    read("result", "Beobachtung", (v) =>
      SOLUTES[v.solute].dissolvesIn[v.solvent] ? "löst sich gut (eine homogene Phase)" : "löst sich kaum (zwei Phasen / Bodensatz)",
    ),
    read("rule", "Teilchenerklärung", (v) => SOLUTES[v.solute].reason),
  ],
  goals: [
    goal("g-oil-benzin", "Löse Speiseöl im passenden unpolaren Lösungsmittel", (v) => v.solute === 0 && v.solvent === 2),
    goal("g-iod-ethanol", "Zeige den amphiphilen Charakter von Ethanol mit Iod", (v) => v.solute === 3 && v.solvent === 1),
    goal("g-salt-water", "Löse Kochsalz im passenden polaren Lösungsmittel", (v) => v.solute === 1 && v.solvent === 0),
  ],
  view: {
    render: (v) => {
      const ok = SOLUTES[v.solute].dissolvesIn[v.solvent];
      let out = open(`${SOLUTES[v.solute].name} in ${SOLVENTS[v.solvent].name}`);
      // Reagenzglas / Becherglas
      out += rect(74, 56, 132, 224, "lab-glass", 'rx="18"');
      if (ok) {
        out += rect(78, 126, 124, 150, "lab-fill-ok-strong", 'rx="12"');
        out += text(140, 204, "1 Phase", "lab-text", "middle");
        out += text(140, 226, "homogene Lösung", "lab-text-small", "middle");
      } else {
        out += rect(78, 186, 124, 90, "lab-fill-a-strong", 'rx="10"');
        out += rect(78, 122, 124, 60, "lab-fill-b-strong", 'rx="6"');
        out += line(78, 184, 202, 184, "lab-axis");
        out += text(140, 156, "2 Phasen", "lab-text", "middle");
        out += text(140, 236, "nicht mischbar", "lab-text-small", "middle");
      }
      out += infoBox(236, 92, [
        [`Lösungsmittel: ${SOLVENTS[v.solvent].kind}`, "lab-text"],
        [ok ? "Ähnliche Kräfte → löslich" : "Ungleiche Polarität → unlöslich", ok ? "lab-text-ok" : "lab-text-bad"],
        ["Merksatz: Gleiches löst sich in Gleichem.", "lab-text-small"],
        ["Ethanol ist amphiphil (–OH + –C₂H₅).", "lab-text-small"],
      ]);
      return out + "</svg>";
    },
  },
};

// ─── Erdölverarbeitung und Umweltfolgen ─────────────────────────────────

export const erdoelLab: LabDefinition = {
  kind: "erdoel-destillation",
  title: "Fraktionierte Destillation von Erdöl und CO₂-Bilanz",
  intro: "Wähle eine Temperaturstufe im Fraktionierturm und vergleiche Kettenlänge, Siedebereich, Verwendung und CO₂-Ausstoß bei der Kraftstoffverbrennung.",
  params: [
    choice("fraction", "Fraktion im Destillationsturm", CRUDE_OIL_FRACTIONS.map((f) => `${f.name} (${f.boilingRange})`), 2),
    range("litres", "Benzinverbrauch (Octan-Modell)", 0, 12, 0, 1, "L"),
  ],
  readouts: [
    read("chain", "Kettenlänge", (v) => CRUDE_OIL_FRACTIONS[v.fraction].chainRange),
    read("use", "Verwendung", (v) => CRUDE_OIL_FRACTIONS[v.fraction].use),
    read("co2", "CO₂-Ausstoß (bei 2,28 kg CO₂ pro L Benzin)", (v) => co2FromPetrol(v.litres), "kg", 2),
  ],
  goals: [
    goal("g-naphtha", "Wähle die Rohbenzin-Fraktion (20 bis 180 °C)", (v) => v.fraction === 1),
    goal("g-schmier", "Finde die Fraktion mit den längsten Ketten für Schmieröle", (v) => v.fraction === 4),
    goal("g-co2", "Berechne den CO₂-Ausstoß für 10 L Benzin (über 22 kg CO₂)", (v) => v.litres === 10),
  ],
  view: {
    render: (v) => {
      let out = open("Fraktionierturm für Erdöl");
      // Turm von oben (kalt, kurz) nach unten (heiß, lang)
      CRUDE_OIL_FRACTIONS.forEach((f, i) => {
        const y = 34 + i * 54;
        const active = v.fraction === i;
        out += rect(46, y, 178, 46, active ? "lab-fill-a-strong" : "lab-box", 'rx="8"');
        out += text(135, y + 20, f.name.split(" (")[0], active ? "lab-text" : "lab-text-small", "middle");
        out += text(135, y + 38, `${f.chainRange} · ${f.boilingRange}`, "lab-text-small", "middle");
      });
      const sel = CRUDE_OIL_FRACTIONS[v.fraction];
      const co2 = co2FromPetrol(v.litres);
      out += infoBox(254, 72, [
        [sel.name, "lab-text"],
        [`Kettenlänge: ${sel.chainRange}`, "lab-text-small"],
        [`Siedebereich: ${sel.boilingRange}`, "lab-text-small"],
        ["Längere Kette → stärkere London-Kräfte", "lab-text-small"],
      ]);
      out += text(254, 218, `CO₂ aus ${fmt(v.litres, 0)} L Benzin: ${fmt(co2, 2)} kg`, "lab-text", "start");
      out += rect(254, 234, 224, 22, "lab-box", 'rx="8"');
      out += rect(254, 234, Math.min(224, (co2 / 30) * 224), 22, "lab-bar-b", 'rx="8"');
      out += text(260, 324, "Cracken: lange Ketten spalten · Reformieren: verzweigen", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Esterkondensation ──────────────────────────────────────────────────

export const esterkondensationLab: LabDefinition = {
  kind: "esterkondensation",
  title: "Säurekatalysierte Esterkondensation",
  intro: "Kombiniere eine Carbonsäure mit einem Alkohol und prüfe, welchen Einfluss ein Säurekatalysator (konz. H₂SO₄) hat.",
  params: [
    choice("acid", "Carbonsäure", ACID_NAMES.map((n, i) => `${n} (C${sub(i + 1)})`), 1),
    choice("alcohol", "Alkohol", ALKYL_NAMES.map((a, i) => `${STEMS[i]}an${i >= 2 ? "-1-" : ""}ol (–${a})`), 0),
    choice("catalyst", "Katalysator", ["ohne Katalysator (sehr langsam)", "mit konz. Schwefelsäure (H⁺-Katalyse)"], 0),
  ],
  readouts: [
    read("ester", "Entstehender Ester", (v) => esterInfo(v.acid + 1, v.alcohol + 1).name),
    read("formula", "Summenformel + Nebenprodukt", (v) => `${esterInfo(v.acid + 1, v.alcohol + 1).formula} + H₂O`),
    read("aroma", "Geruch / Eigenschaft", (v) => esterInfo(v.acid + 1, v.alcohol + 1).aroma),
    read("speed", "Reaktionsverlauf", (v) =>
      v.catalyst === 1 ? "durch H⁺ stark beschleunigt (säurekatalysierte Kondensation)" : "bei Raumtemperatur ohne Katalysator extrem langsam",
    ),
  ],
  goals: [
    goal("g-ethylacetat", "Stelle Ethansäureethylester mit Katalysator her", (v) => v.acid === 1 && v.alcohol === 1 && v.catalyst === 1),
    goal("g-ananas", "Stelle den Ananas-Ester (Butansäureethylester) mit Katalysator her", (v) => v.acid === 3 && v.alcohol === 1 && v.catalyst === 1),
    goal("g-rum", "Stelle Methansäureethylester (Rum-Aroma) her", (v) => v.acid === 0 && v.alcohol === 1),
  ],
  view: {
    render: (v) => {
      const info = esterInfo(v.acid + 1, v.alcohol + 1);
      const acidName = ACID_NAMES[v.acid];
      const alcName = `${STEMS[v.alcohol]}an${v.alcohol >= 2 ? "-1-" : ""}ol`;
      let out = open(info.name);
      out += rect(22, 46, 178, 72, "lab-fill-b-strong", 'rx="12"');
      out += text(111, 76, acidName, "lab-text", "middle");
      out += text(111, 100, "R–COOH", "lab-text-small", "middle");
      out += text(214, 88, "+", "lab-text-big", "middle");
      out += rect(228, 46, 178, 72, "lab-fill-a-strong", 'rx="12"');
      out += text(317, 76, alcName, "lab-text", "middle");
      out += text(317, 100, "HO–R′", "lab-text-small", "middle");
      out += arrow(214, 130, 214, 174, v.catalyst === 1 ? "lab-side-ok" : "lab-side-a");
      out += text(232, 156, v.catalyst === 1 ? "H⁺-Katalysator · − H₂O" : "ohne Katalysator (träge)", "lab-text-small", "start");
      out += rect(22, 188, 304, 82, "lab-fill-ok-strong", 'rx="12"');
      out += text(174, 218, info.name, "lab-text", "middle");
      out += text(174, 242, `${info.formula} · ${info.aroma}`, "lab-text-small", "middle");
      out += text(344, 234, "+", "lab-text-big", "middle");
      out += rect(364, 198, 126, 62, "lab-box", 'rx="12"');
      out += text(427, 226, "H₂O", "lab-text", "middle");
      out += text(427, 246, "Kondensation", "lab-text-small", "middle");
      out += text(260, 306, "Ester bilden keine eigenen H-Brücken → niedrigerer Siedepunkt als die Säure.", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Esterhydrolyse und Verseifung (ABU) ────────────────────────────────

export const esterhydrolyseLab: LabDefinition = {
  kind: "esterhydrolyse",
  title: "Reversibilität bei Estern: Säurehydrolyse vs. Verseifung",
  intro: "Vergleiche die Spaltung von Ethansäureethylester mit Wasser/Säure (reversibles Gleichgewicht) und mit Natronlauge (baseninduzierte Esterhydrolyse / Verseifung).",
  params: [
    choice("mode", "Reaktionsbedingungen", [
      "Ester + Wasser + H⁺ (säurekatalysierte Hydrolyse)",
      "Ester + Überschuss Wasser + H⁺",
      "Ester + Natronlauge NaOH (Verseifung)",
    ], 0),
    range("temp", "Temperatur", 20, 80, 20, 10, "°C"),
  ],
  readouts: [
    read("products", "Produkte", (v) =>
      v.mode === 2 ? "Ethanol + Natriumethanoat (Carboxylat-Anion)" : "Ethansäure + Ethanol (im Gleichgewicht mit Ester)",
    ),
    read("yield", "Ester-Spaltung (Umsatz)", (v) => {
      if (v.mode === 2) return v.temp >= 60 ? "nahezu vollständig (irreversibel, ca. 100 %)" : "irreversibel, bei Erwärmen deutlich schneller";
      return v.mode === 1 ? "erhöht durch Wasserüberschuss (ca. 70 %, reversibel)" : "Gleichgewicht bei ca. 33 % Spaltung (reversibel)";
    }),
    read("why", "Begründung", (v) =>
      v.mode === 2
        ? "OH⁻ deprotoniert die gebildete Carbonsäure zum Carboxylat-Ion: Rückreaktion blockiert."
        : "Hin- und Rückreaktion laufen nebeneinander ab; nur ein Eduktüberschuss verschiebt die Ausbeute.",
    ),
  ],
  goals: [
    goal("g-water", "Verschiebe die säurekatalysierte Hydrolyse durch Wasserüberschuss", (v) => v.mode === 1),
    goal("g-soap", "Erziele eine nahezu vollständige Verseifung (NaOH bei mindestens 60 °C)", (v) => v.mode === 2 && v.temp >= 60),
    goal("g-warm-eq", "Beschleunige die säurekatalysierte Hydrolyse bei 80 °C ohne Natronlauge", (v) => v.mode === 0 && v.temp === 80),
  ],
  view: {
    render: (v) => {
      const splitPct = v.mode === 2 ? (v.temp >= 60 ? 98 : 75) : v.mode === 1 ? 70 : 33;
      const esterPct = 100 - splitPct;
      let out = open("Esterhydrolyse und Verseifung");
      out += text(260, 42, v.mode === 2 ? "Ester + OH⁻ → Carboxylat⁻ + Alkohol (irreversibel)" : "Ester + H₂O ⇌ Carbonsäure + Alkohol (reversibel)", "lab-text", "middle");
      out += text(40, 104, `Verbleibender Ester: ${esterPct} %`, "lab-text-small", "start");
      out += rect(40, 114, 440, 26, "lab-box", 'rx="6"');
      out += rect(40, 114, 4.4 * esterPct, 26, "lab-bar-b", 'rx="6"');
      out += text(40, 174, `Spaltprodukte (${v.mode === 2 ? "Carboxylat + Alkohol" : "Säure + Alkohol"}): ${splitPct} %`, "lab-text-small", "start");
      out += rect(40, 184, 440, 26, "lab-box", 'rx="6"');
      out += rect(40, 184, 4.4 * splitPct, 26, "lab-bar-a", 'rx="6"');
      out += infoBox(40, 250, [
        [`Temperatur: ${fmt(v.temp, 0)} °C`, "lab-text"],
        [v.mode === 2 ? "Baseninduziert: keine Rückreaktion (wie beim Seifensieden)" : "Säurekatalysiert: dynamisches Gleichgewicht", "lab-text-small"],
      ]);
      return out + "</svg>";
    },
  },
};

// ─── Peptidbindung und Kondensation von Aminosäuren (GH) ────────────────

export const peptidbindungLab: LabDefinition = {
  kind: "peptidbindung",
  title: "Kondensation von Aminosäuren zur Peptidbindung",
  intro: "Verknüpfe Aminosäuren Schritt für Schritt zu einer Peptidkette. Beobachte, wie viele Peptidbindungen und Wasser-Moleküle entstehen.",
  params: [
    range("count", "Anzahl der Aminosäuren", 2, 6, 2, 1),
    choice("stress", "Einfluss auf das fertige Protein", ["keiner (nativer Zustand)", "Hitze (über 60 °C)", "starke Säure / Schwermetall-Ionen"], 0),
  ],
  readouts: [
    read("bonds", "Anzahl der Peptidbindungen (–CO–NH–)", (v) => v.count - 1, "", 0),
    read("water", "Abgespaltene Wasser-Moleküle", (v) => v.count - 1, "", 0),
    read("state", "Strukturzustand", (v) =>
      v.stress === 0
        ? "Nativ: Raumstruktur und biologische Funktion erhalten."
        : "Denaturiert: Raumstruktur zerstört, Peptidbindungen bleiben aber intakt.",
    ),
  ],
  goals: [
    goal("g-tri", "Baue ein Tripeptid (2 Peptidbindungen, 2 H₂O) im nativen Zustand", (v) => v.count === 3 && v.stress === 0),
    goal("g-penta", "Verknüpfe 5 Aminosäuren (4 H₂O abgespalten)", (v) => v.count === 5),
    goal("g-denat", "Zeige eine Denaturierung durch Hitze bei mindestens 4 Aminosäuren", (v) => v.count >= 4 && v.stress === 1),
  ],
  view: {
    render: (v) => {
      const n = v.count;
      let out = open(`Peptidkette aus ${n} Aminosäuren`);
      const w = 62;
      const gap = 16;
      const totalW = n * w + (n - 1) * gap;
      const x0 = (520 - totalW) / 2;
      for (let i = 0; i < n; i++) {
        const x = x0 + i * (w + gap);
        const y = v.stress === 0 ? 112 : 112 + (i % 2 === 0 ? -24 : 28);
        out += rect(x, y, w, 44, v.stress === 0 ? "lab-fill-a-strong" : "lab-fill-b-strong", 'rx="10"');
        out += text(x + w / 2, y + 26, `AS ${i + 1}`, "lab-text", "middle");
        if (i < n - 1) {
          const yNext = v.stress === 0 ? 112 : 112 + ((i + 1) % 2 === 0 ? -24 : 28);
          out += line(x + w, y + 22, x + w + gap, yNext + 22, "lab-side-ok");
        }
      }
      out += infoBox(44, 232, [
        [`${n} Aminosäuren → ${n - 1} Peptidbindung${n - 1 === 1 ? "" : "en"} (–CO–NH–) + ${n - 1} H₂O`, "lab-text"],
        [v.stress === 0 ? "Kondensation: –COOH + H₂N– → –CO–NH– + H₂O" : "Denaturierung zerstört die Faltung, nicht die Peptidbindungen.", "lab-text-small"],
      ]);
      return out + "</svg>";
    },
  },
};
