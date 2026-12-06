import { co2FromPetrol, massShare } from "../chemistry/model";
import { amount, gasVolumeTask, stoichTask } from "../exercises/generators";
import { fmt } from "../exercises/format";
import { makeLab } from "../lab/definitions";
import type { ExerciseGenerator } from "../model/types";
import { numberField, withSlips } from "./helpers";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const STOECHIOMETRIE = reactionStage(
  "stoechiometrie",
  5,
  "Stöchiometrie",
  "Stoffmenge, molare Masse, molares Volumen und Rechnen mit Reaktionsgleichungen",
  "#047857",
  "n",
  { T: 5, ABU: 5 },
  "Mengenrechner",
);

const FERTILISERS: Array<[string, string, Record<string, number>]> = [
  ["Ammoniumnitrat", "NH₄NO₃", { N: 2, H: 4, O: 3 }],
  ["Harnstoff", "CO(NH₂)₂", { C: 1, O: 1, N: 2, H: 4 }],
  ["Ammoniumsulfat", "(NH₄)₂SO₄", { N: 2, H: 8, S: 1, O: 4 }],
  ["Kaliumnitrat", "KNO₃", { K: 1, N: 1, O: 3 }],
];

/**
 * Quantitative evaluation in the context of the Ausbildungsrichtung: CO₂ from
 * fuel for Technik, nitrogen in fertilisers for ABU; without a track both occur.
 */
const sustainability: ExerciseGenerator = {
  id: "nachhaltig-rechnen",
  make(rng, level, track) {
    const fuel = track === "T" || ((track === undefined || track === "alle") && rng.next() < 0.5);
    if (fuel) {
      const per100 = rng.stepped(4, 9, 0.5);
      const km = rng.pick([100, 250, 500, 1000]);
      const litres = (per100 * km) / 100;
      const co2 = co2FromPetrol(litres);
      if (level === 1) {
        return {
          prompt: `Ein Auto verbraucht ${fmt(per100, 1)} L Benzin auf 100 km. Wie viel Kohlenstoffdioxid entsteht auf ${km} km? Rechne mit Octan.`,
          given: [`Verbrauch: ${fmt(litres, 1)} L`, "Dichte Benzin: 0,74 kg/L", "2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O", "M(C₈H₁₈) = 114,22 g/mol · M(CO₂) = 44,01 g/mol"],
          formulaHint: "m(Octan) = V · ρ; n(CO₂) = 8 · n(Octan); m(CO₂) = n · M",
          fields: [withSlips(numberField("m(CO₂) =", co2, "kg", 1), [litres * 0.74 * (44.01 / 114.22), "Ein Octan-Molekül liefert acht CO₂-Moleküle."], [litres * 0.74, "Das ist die Masse des Benzins, nicht des Kohlenstoffdioxids."])],
          steps: [`m(Octan) = ${fmt(litres, 1)} L · 0,74 kg/L = ${fmt(litres * 0.74, 2)} kg`, `n(CO₂) = 8 · ${fmt((litres * 0.74) / 114.22, 4)} kmol = ${fmt((8 * litres * 0.74) / 114.22, 4)} kmol`, `<strong>m(CO₂) = ${fmt(co2, 1)} kg, also etwa 2,3 kg je Liter</strong>`],
        };
      }
      const target = rng.pick([50, 80, 100, 120]);
      const limit = target / co2FromPetrol(1);
      return {
        prompt: `Ein Lieferdienst will auf einer Tour höchstens ${target} kg CO₂ ausstoßen. Wie viele Liter Benzin (Octan-Modell, 0,74 kg/L) darf er höchstens verbrauchen?`,
        given: [],
        formulaHint: "Berechne zuerst, wie viel CO₂ ein Liter liefert.",
        fields: [withSlips(numberField("V =", limit, "L", 1), [target / 0.74, "Ein Liter Benzin liefert mehr als ein Kilogramm CO₂; rechne über die Reaktionsgleichung."])],
        steps: [`1 L Octan = 0,74 kg → ${fmt(co2FromPetrol(1), 2)} kg CO₂`, `V = ${target} kg ÷ ${fmt(co2FromPetrol(1), 2)} kg/L`, `<strong>V = ${fmt(limit, 1)} L</strong>`],
      };
    }
    const [name, formula, atoms] = rng.pick(FERTILISERS);
    const share = massShare(atoms, "N");
    if (level === 1) {
      return {
        prompt: `Berechne den Massenanteil von Stickstoff im Dünger ${name} (${formula}).`,
        given: [`Atome: ${Object.entries(atoms).map(([s, k]) => `${k} ${s}`).join(", ")}`, "M: N 14,01 · H 1,008 · C 12,01 · O 16,00 · S 32,06 · K 39,10 (g/mol)"],
        formulaHint: "w(N) = Anzahl N · M(N) ÷ M(Verbindung) · 100 %",
        fields: [withSlips(numberField("w(N) =", share, "%", 1), [share / (atoms.N ?? 1), "Zähle alle Stickstoff-Atome der Formeleinheit."])],
        steps: [`m(N) je mol: ${atoms.N} · 14,01 g = ${fmt(atoms.N * 14.01, 2)} g`, `M(${formula}) = ${fmt((atoms.N * 14.01 * 100) / share, 2)} g/mol`, `<strong>w(N) = ${fmt(share, 1)} %</strong>`],
      };
    }
    const needN = rng.pick([20, 40, 60, 100]);
    const mass = needN / (share / 100);
    return {
      prompt: `Ein Feld soll ${needN} kg Stickstoff bekommen. Wie viel kg ${name} (${formula}) müssen ausgebracht werden?`,
      given: [],
      formulaHint: "Berechne zuerst den Massenanteil des Stickstoffs.",
      fields: [withSlips(numberField("m =", mass, "kg", 0), [needN * (share / 100), "Teile durch den Massenanteil, statt mit ihm zu multiplizieren."])],
      steps: [`w(N) = ${fmt(share, 1)} %`, `m = ${needN} kg ÷ ${fmt(share / 100, 3)}`, `<strong>m = ${fmt(mass, 0)} kg ${name}; jedes Kilogramm darüber belastet Grundwasser und Kosten</strong>`],
    };
  },
};

reactionLesson(STOECHIOMETRIE, {
  id: "stoffmenge-molare-masse",
  title: "Stoffmenge, molare Masse und Avogadro-Konstante",
  why: "Ein Rezept nennt Gramm, eine Reaktionsgleichung nennt Teilchen. Die Stoffmenge verbindet beides; ohne sie kann kein Betrieb ausrechnen, wie viel Rohstoff er braucht.",
  explanation: [
    "Teilchen sind so klein, dass man sie nicht einzeln zählen kann. Die Chemie zählt sie deshalb in Paketen: Ein Mol enthält 6,022 · 10²³ Teilchen. Diese Zahl ist die Avogadro-Konstante Nₐ = 6,022 · 10²³ /mol. Die Stoffmenge n gibt an, wie viele solcher Pakete vorliegen; ihre Einheit ist mol.",
    "Die molare Masse M ist die Masse von einem Mol eines Stoffes in g/mol. Sie ist zahlengleich mit der Atom- oder Molekülmasse in u: Ein Kohlenstoff-Atom hat 12,01 u, ein Mol Kohlenstoff 12,01 g. Für Moleküle und Formeleinheiten addierst du die Atommassen: M(H₂O) = 2 · 1,008 + 16,00 = 18,02 g/mol.",
    "Damit hängen die Größen einfach zusammen: n = m / M und N = n · Nₐ. So rechnest du von der Masse, die du wiegst, auf die Zahl der Teilchen, die reagieren, und zurück.",
  ],
  example: "Ein Glas Wasser enthält 180 g Wasser. n = 180 g ÷ 18,02 g/mol = 9,99 mol, also rund 10 mol. N = 10 mol · 6,022 · 10²³ /mol ≈ 6,0 · 10²⁴ Wasser-Moleküle.",
  rule: "n = m / M, N = n · Nₐ mit Nₐ = 6,022 · 10²³ /mol. M in g/mol ist zahlengleich mit der Teilchenmasse in u.",
  terms: [
    ["Stoffmenge", "n = m / M", "n in mol, m in g, M in g/mol"],
    ["Teilchenzahl", "N = n · Nₐ", "Nₐ = 6,022 · 10²³ /mol"],
    ["Molare Masse", "M(H₂O) = 2 · 1,008 + 16,00 = 18,02 g/mol", "Summe der Atommassen"],
  ],
  scenes: [
    ["Molare Masse", "CO₂", "12,01 + 2 · 16,00", "44,01 g/mol", q("Welche molare Masse hat Kohlenstoffdioxid?", "44,01 g/mol", "28,01 g/mol", "12,01 g/mol", "Ein C-Atom und zwei O-Atome: 12,01 + 32,00.", "Addiere alle Atome der Formel.")],
    ["Stoffmenge", "36 g Wasser", "÷ 18,02 g/mol", "2,0 mol", q("Wie viel mol sind 36 g Wasser?", "Etwa 2 mol.", "Etwa 648 mol.", "Etwa 0,5 mol.", "n = 36 g ÷ 18,02 g/mol ≈ 2,0 mol.", "Teile Masse durch molare Masse.")],
    ["Teilchenzahl", "1 mol Eisen", "· Nₐ", "6,022 · 10²³ Atome", q("Wie viele Atome enthalten 55,85 g Eisen?", "6,022 · 10²³", "55,85", "55,85 · 6,022 · 10²³", "55,85 g sind genau ein Mol Eisen.", "Wie viel mol sind das?")],
  ],
  check: q("Was haben 1 mol Wasser und 1 mol Natriumchlorid gemeinsam?", "Die gleiche Zahl an Teilchen (Moleküle bzw. Formeleinheiten).", "Die gleiche Masse.", "Das gleiche Volumen.", "Ein Mol ist immer dieselbe Anzahl, 6,022 · 10²³.", "Was zählt das Mol?"),
  transfer: [
    q("Warum ist 1 mol Aluminium schwerer als 1 mol Kohlenstoff?", "Ein Aluminium-Atom ist schwerer als ein Kohlenstoff-Atom; die Anzahl ist gleich.", "1 mol Aluminium enthält mehr Atome.", "Aluminium ist ein Metall und zählt doppelt.", "Gleiche Teilchenzahl, verschiedene Teilchenmasse.", "Vergleiche 26,98 u und 12,01 u."),
    q("Ein Gramm Wasserstoff (H₂) enthält etwa wie viele Moleküle?", "3 · 10²³", "6 · 10²³", "1 · 10²³", "n = 1 g ÷ 2,02 g/mol ≈ 0,5 mol; N ≈ 0,5 · 6,0 · 10²³.", "Wasserstoff liegt als H₂ vor."),
  ],
  lab: makeLab("stoffmenge"),
  practice: amount,
});

reactionLesson(STOECHIOMETRIE, {
  id: "molares-volumen",
  title: "Molares Volumen und der Satz von Avogadro",
  why: "Gase wiegt man ungern, man misst ihr Volumen. Zum Glück nimmt jedes Gas pro Mol fast dasselbe Volumen ein. Damit rechnest du Liter Erdgas, Wasserstoff oder Kohlenstoffdioxid direkt in Stoffmengen um.",
  explanation: [
    "Satz von Avogadro: Gleiche Volumina verschiedener Gase enthalten bei gleicher Temperatur und gleichem Druck gleich viele Teilchen. Der Grund: In einem Gas sind die Abstände zwischen den Teilchen viel größer als die Teilchen selbst; deren Größe spielt für das Volumen kaum eine Rolle.",
    "Das Volumen von einem Mol Gas ist das molare Volumen Vₘ. Bei 0 °C und 1013 hPa beträgt es 22,4 L/mol, bei 20 °C und 1013 hPa etwa 24,0 L/mol. Für Gase gilt deshalb V = n · Vₘ. Für Flüssigkeiten und Feststoffe gilt das nicht; dort sind die Teilchen dicht gepackt und ihre Größe zählt.",
    "Zusammen mit n = m / M kannst du jetzt Masse, Stoffmenge, Teilchenzahl und Gasvolumen ineinander umrechnen. Ein Mol Wasserstoff (2,02 g) und ein Mol Kohlenstoffdioxid (44,01 g) nehmen unter gleichen Bedingungen dasselbe Volumen ein, obwohl CO₂ mehr als zwanzigmal so schwer ist.",
  ],
  example: "Eine Gasflasche enthält 48 L Methan bei 20 °C und Normaldruck. n = 48 L ÷ 24,0 L/mol = 2,0 mol. m = 2,0 mol · 16,04 g/mol = 32 g Methan.",
  rule: "V = n · Vₘ mit Vₘ = 22,4 L/mol (0 °C, 1013 hPa) oder 24,0 L/mol (20 °C, 1013 hPa). Gleiches Gasvolumen bei gleichen Bedingungen bedeutet gleich viele Teilchen.",
  terms: [
    ["Molares Volumen", "V = n · Vₘ", "gilt für Gase; Bedingungen angeben"],
    ["Satz von Avogadro", "gleiches V, gleiches p und ϑ → gleiches N", "unabhängig von der Gasart"],
  ],
  scenes: [
    ["Avogadro", "1 L H₂ und 1 L O₂", "gleiche Bedingungen", "gleich viele Moleküle", q("Was gilt für 1 L Wasserstoff und 1 L Sauerstoff bei gleicher Temperatur und gleichem Druck?", "Sie enthalten gleich viele Moleküle.", "Sie haben die gleiche Masse.", "Sauerstoff enthält 16-mal so viele Moleküle.", "Das ist der Satz von Avogadro.", "Was hängt bei Gasen nicht von der Teilchenart ab?")],
    ["Volumen", "0,5 mol CO₂ bei 20 °C", "· 24,0 L/mol", "12 L", q("Welches Volumen nehmen 0,5 mol CO₂ bei 20 °C und 1013 hPa ein?", "12 L", "22 L", "0,02 L", "V = 0,5 mol · 24,0 L/mol.", "Multipliziere mit Vₘ.")],
    ["Grenze", "1 mol Wasser (flüssig)", "kein Gas", "18 mL", q("Warum nehmen 18 g flüssiges Wasser nicht 24 L ein?", "Das molare Volumen gilt nur für Gase.", "Weil Wasser leichter als Luft ist.", "Weil 18 g weniger als ein Mol sind.", "In Flüssigkeiten sind die Teilchen dicht gepackt.", "Gilt V = n · Vₘ für Flüssigkeiten?")],
  ],
  check: q("Wie viel mol Gas enthalten 67,2 L bei 0 °C und 1013 hPa?", "3,0 mol", "1,5 mol", "2,8 mol", "n = 67,2 L ÷ 22,4 L/mol.", "Welches Vₘ gilt bei 0 °C?"),
  transfer: [
    q("Warum braucht man bei einer Volumenangabe für Gase immer Temperatur und Druck?", "Das molare Volumen hängt von Temperatur und Druck ab.", "Weil Gase sonst keine Masse haben.", "Weil die Teilchenzahl sich mit der Temperatur ändert.", "Wärmere Gase dehnen sich aus; Vₘ wird größer.", "Vergleiche 22,4 und 24,0 L/mol."),
    q("Ein Ballon mit Helium und einer mit Kohlenstoffdioxid haben gleiches Volumen bei gleichen Bedingungen. Welcher ist schwerer?", "Der Kohlenstoffdioxid-Ballon; gleiche Teilchenzahl, schwerere Teilchen.", "Beide sind gleich schwer.", "Der Helium-Ballon.", "M(CO₂) = 44 g/mol, M(He) = 4 g/mol.", "Gleiche Stoffmenge, verschiedene molare Masse."),
  ],
  lab: makeLab("gasvolumen"),
  practice: gasVolumeTask,
});

reactionLesson(STOECHIOMETRIE, {
  id: "stoffmengenverhaeltnis",
  title: "Stoffmengenverhältnisse und stöchiometrisches Rechnen",
  why: "Wie viel Aluminium entsteht aus einer Tonne Aluminiumoxid? Wie viel Ammoniak liefert eine Anlage? Mit einem festen Rechenschema beantwortest du solche Fragen für jede Reaktion.",
  explanation: [
    "Die Koeffizienten einer ausgeglichenen Reaktionsgleichung geben das Verhältnis der Teilchen an und damit auch das Verhältnis der Stoffmengen. Aus 2 Al₂O₃ → 4 Al + 3 O₂ folgt: n(Al) : n(Al₂O₃) = 4 : 2, aus jedem Mol Aluminiumoxid entstehen also zwei Mol Aluminium. Massen stehen nicht in diesem Verhältnis, weil die Teilchen verschieden schwer sind.",
    "Das einheitliche Rechenschema hat vier Schritte: 1. Reaktionsgleichung aufstellen und das Stoffmengenverhältnis ablesen. 2. Gegebene Masse in Stoffmenge umrechnen: n(A) = m(A) / M(A). 3. Mit dem Verhältnis die gesuchte Stoffmenge bestimmen: n(B) = n(A) · ν(B) / ν(A). 4. In die gesuchte Masse umrechnen: m(B) = n(B) · M(B).",
    "Im technischen Maßstab rechnest du mit kg und kmol: Die Zahlen bleiben gleich, nur die Vorsilbe ändert sich. Für Gase kannst du im letzten Schritt statt der Masse auch das Volumen V = n · Vₘ berechnen.",
  ],
  example: "Aus 102 kg Aluminiumoxid (M = 101,96 g/mol): n(Al₂O₃) = 1,00 kmol. Verhältnis 4 : 2, also n(Al) = 2,00 kmol. m(Al) = 2,00 kmol · 26,98 kg/kmol = 54,0 kg Aluminium.",
  rule: "m(A) → n(A) = m/M → n(B) = n(A) · ν(B)/ν(A) → m(B) = n(B) · M(B). Die Koeffizienten gelten für Stoffmengen, nicht für Massen.",
  terms: [
    ["Stoffmengenverhältnis", "n(B) : n(A) = ν(B) : ν(A)", "ν: Koeffizienten der Reaktionsgleichung"],
    ["Rechenschema", "m(A) → n(A) → n(B) → m(B)", "für jede ausgeglichene Gleichung"],
  ],
  scenes: [
    ["Verhältnis", "N₂ + 3 H₂ → 2 NH₃", "ablesen", "n(NH₃) = 2 n(N₂)", q("Wie viel mol Ammoniak entstehen aus 5 mol Stickstoff?", "10 mol", "5 mol", "15 mol", "Verhältnis 2 : 1.", "Lies die Koeffizienten von N₂ und NH₃.")],
    ["Masse", "2 H₂ + O₂ → 2 H₂O", "Massen?", "4 g + 32 g → 36 g", q("Warum ist das Massenverhältnis von Wasserstoff und Sauerstoff nicht 2 : 1?", "Die Koeffizienten gelten für Teilchen; O₂-Moleküle sind 16-mal so schwer wie H₂-Moleküle.", "Weil die Gleichung falsch ist.", "Weil Wasserstoff keine Masse hat.", "Masse = Stoffmenge · molare Masse.", "Was zählen die Koeffizienten?")],
    ["Technik", "kg statt g", "Faktor 1000", "kmol", q("Warum darfst du mit kg und kmol rechnen, ohne das Schema zu ändern?", "Masse und Stoffmenge werden beide mit dem Faktor 1000 skaliert.", "Weil im Großen andere Gesetze gelten.", "Weil kmol keine Stoffmenge ist.", "Die molare Masse in g/mol ist zahlengleich mit kg/kmol.", "Was passiert, wenn alle Massen tausendmal größer sind?")],
  ],
  check: q("Welche Masse Wasser entsteht bei vollständiger Reaktion von 4,0 g Wasserstoff mit Sauerstoff?", "36 g", "4,0 g", "72 g", "n(H₂) = 2,0 mol; n(H₂O) = 2,0 mol; m = 2,0 mol · 18,02 g/mol.", "2 H₂ + O₂ → 2 H₂O"),
  transfer: [
    q("Bei 2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O: Wie viel mol CO₂ liefert 1 mol Octan?", "8 mol", "16 mol", "2 mol", "Verhältnis 16 : 2 = 8 : 1.", "Kürze das Verhältnis."),
    q("Eine Rechnung ergibt, dass aus 10 kg Ausgangsstoff 50 kg Produkt aus nur diesem Stoff entstehen. Was ist sicher falsch?", "Die Masse des Produkts kann nicht größer sein als die Masse aller Ausgangsstoffe, die in ihm stecken.", "Nichts, Massen können wachsen.", "Die Rechnung muss in mol statt kg erfolgen.", "Atome entstehen nicht neu; Massen bleiben erhalten.", "Woher sollen die zusätzlichen Atome kommen?"),
  ],
  lab: makeLab("stoechiometrie"),
  practice: stoichTask,
});

reactionLesson(STOECHIOMETRIE, {
  id: "stoechiometrie-nachhaltig",
  title: "Quantitative Aspekte in Technik und Umwelt beurteilen",
  why: "Ein Liter Benzin wiegt 0,74 kg, liefert aber rund 2,3 kg Kohlenstoffdioxid. Wer solche Zahlen selbst ausrechnen kann, beurteilt Kraftstoffverbrauch, Düngung oder Rohstoffeinsatz sachlich statt nach Gefühl.",
  explanation: [
    "Stöchiometrie macht Stoffströme sichtbar. Bei der Verbrennung von Benzin (Modell: Octan) entstehen aus jedem Octan-Molekül acht CO₂-Moleküle. Weil der Sauerstoff aus der Luft hinzukommt, ist die Masse des Kohlenstoffdioxids rund dreimal so groß wie die des Benzins. Weniger Verbrauch bedeutet also direkt proportional weniger CO₂.",
    "In der Technik zeigt die Rechnung den Rohstoffbedarf: Für 1 t Aluminium braucht die Schmelzflusselektrolyse rund 1,9 t Aluminiumoxid und sehr viel elektrische Energie. Recycling spart diesen Schritt, weil das Metall schon vorliegt. In der Landwirtschaft zeigt der Massenanteil, wie viel Stickstoff ein Dünger liefert: Ammoniumnitrat enthält 35 % Stickstoff, Harnstoff fast 47 %. Wer genau berechnet, düngt nicht zu viel und schützt das Grundwasser vor Nitrat.",
    "Auch die Umwelttechnik rechnet stöchiometrisch: In Kläranlagen fällt man Phosphat-Ionen mit Eisen(III)-Ionen als schwer lösliches Eisenphosphat aus (Fe³⁺ + PO₄³⁻ → FePO₄), damit Gewässer nicht überdüngt werden. Die Menge des Fällmittels folgt aus dem Stoffmengenverhältnis 1 : 1. Aktuelle Zahlen zu Emissionen und Nitratwerten liefern Umweltbundesamt und Landesämter; die Rechnung zeigt dir, wie sie zustande kommen.",
  ],
  example: "Ein Auto verbraucht 6,0 L Benzin auf 100 km. m(Octan) = 6,0 L · 0,74 kg/L = 4,44 kg; n = 4,44 kg ÷ 114,22 kg/kmol = 0,0389 kmol; n(CO₂) = 8 · 0,0389 kmol = 0,311 kmol; m(CO₂) = 0,311 kmol · 44,01 kg/kmol ≈ 13,7 kg auf 100 km.",
  rule: "Mengenangaben aus der Reaktionsgleichung machen Stoffströme vergleichbar: Massenanteile und Stoffmengenverhältnisse zeigen, wo Rohstoffe, Energie und Emissionen eingespart werden können.",
  terms: [
    ["Massenanteil", "w(N) = Anzahl N · M(N) ÷ M(Verbindung)", "z. B. Stickstoff im Dünger"],
    ["CO₂ aus Benzin", "1 L Octan (0,74 kg) → etwa 2,3 kg CO₂", "Sauerstoff aus der Luft kommt hinzu"],
  ],
  scenes: [
    ["Kraftstoff", "1 L Benzin, 0,74 kg", "+ O₂ aus der Luft", "≈ 2,3 kg CO₂", q("Warum wiegt das entstehende CO₂ mehr als das verbrannte Benzin?", "Sauerstoff aus der Luft wird in das CO₂ eingebaut.", "Weil CO₂ ein schweres Gas ist und Masse entsteht.", "Weil die Rechnung falsch ist.", "Die Masse aller Ausgangsstoffe, einschließlich Sauerstoff, bleibt erhalten.", "Welcher Ausgangsstoff wird nicht getankt?")],
    ["Dünger", "NH₄NO₃", "w(N)", "35 %", q("Wie viel Stickstoff liefern 100 kg Ammoniumnitrat?", "Etwa 35 kg.", "100 kg.", "Etwa 17 kg.", "w(N) = 2 · 14,01 ÷ 80,04 ≈ 35 %.", "Zähle beide N-Atome.")],
    ["Abwasser", "PO₄³⁻ im Abwasser", "+ Fe³⁺", "FePO₄ fällt aus", q("Wie viel mol Eisen(III)-Ionen braucht man, um 2 mol Phosphat-Ionen zu fällen?", "2 mol, Verhältnis 1 : 1.", "6 mol, wegen der Ladung 3.", "0,5 mol.", "Fe³⁺ + PO₄³⁻ → FePO₄", "Lies die Koeffizienten.")],
  ],
  check: q("Ein Betrieb senkt seinen Benzinverbrauch um 20 %. Wie ändert sich der CO₂-Ausstoß?", "Er sinkt ebenfalls um 20 %.", "Er bleibt gleich.", "Er sinkt um 80 %.", "m(CO₂) ist proportional zur verbrannten Menge.", "Wie hängt m(CO₂) von m(Octan) ab?"),
  transfer: [
    q("Warum ist Harnstoff pro Kilogramm ein stickstoffreicherer Dünger als Ammoniumnitrat?", "Sein Massenanteil an Stickstoff ist höher (fast 47 % gegenüber 35 %).", "Harnstoff ist schwerer.", "Harnstoff enthält mehr Sauerstoff.", "Der Massenanteil entscheidet, wie viel N ein Kilogramm liefert.", "Vergleiche w(N)."),
    q("Was zeigt eine Rechnung, nach der 1 t Aluminium aus 1,9 t Aluminiumoxid entsteht?", "Wie viel Rohstoff verbraucht wird; Recycling spart diesen Rohstoff und die Elektrolyse.", "Dass Aluminium schwerer ist als Aluminiumoxid.", "Dass Sauerstoff zu Aluminium wird.", "Der Sauerstoff entweicht; nur etwa die Hälfte der Masse wird Metall.", "Wohin geht der Rest der Masse?"),
  ],
  practice: sustainability,
});
