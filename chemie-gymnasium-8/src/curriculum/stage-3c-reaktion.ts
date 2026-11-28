import {
  ALKANE_NAMES,
  alkaneFormula,
  alkaneMolarMass,
  C_WATER,
  co2PerKg,
  FUELS,
  molarMassFromParticleMassE24,
  PARTICLE_SPECIES,
  STOICH_REACTIONS,
  VM_NORM,
} from "../chemistry/model";
import { fmt, round } from "../exercises/format";
import { makeLab } from "../lab/definitions";
import type { Lesson } from "../model/types";
import { cases, cc, lesson, numberField, withSlips } from "./helpers";

const id = "reaktion";

export const REAKTION_LESSONS_C: Lesson[] = [
  lesson(id, 14, {
    id: "stoffmenge-molare-masse",
    title: "Teilchenmasse, Stoffmenge und molare Masse",
    subtitle: "Avogadro-Konstante, Stoffmenge n, molare Masse M und Teilchenzahl N",
    bindings: { NTG: 3 },
    why: "Atome einzeln zu zählen ist unmöglich – mit der Stoffmenge zählt man sie über die Waage, so wie man Reis nicht Korn für Korn, sondern nach Gewicht kauft.",
    html: "<p>Ein einzelnes Teilchen hat eine winzige Masse, ein Wassermolekül etwa 29,9 · 10<sup>−24</sup> g. Chemiker fassen deshalb sehr viele Teilchen zu einer Zähleinheit zusammen: <strong>1 mol</strong> enthält <strong>6,022 · 10<sup>23</sup> Teilchen</strong>. Diese Zahl je Mol heißt <strong>Avogadro-Konstante N<sub>A</sub> = 6,022 · 10<sup>23</sup> mol<sup>−1</sup></strong>. Die <strong>Stoffmenge n</strong> (Einheit mol) ist damit ein Maß für die <strong>Teilchenzahl N</strong>: N = n · N<sub>A</sub>.</p><p>Die Masse von 1 mol eines Stoffes ist seine <strong>molare Masse M</strong> (Einheit g/mol): M = m / n. Ihr Zahlenwert ist gleich der Teilchenmasse in u: Ein H<sub>2</sub>O-Molekül hat 18 u, also ist M(H<sub>2</sub>O) = 18 g/mol. Außerdem gilt M = m(Teilchen) · N<sub>A</sub>. Mit diesen <strong>Größengleichungen</strong> rechnest du zwischen Masse, Stoffmenge und Teilchenzahl um.</p><div class=\"example\"><strong>Beispiel:</strong> Wie viele Teilchen enthalten 9,0 g Wasser? n = m / M = 9,0 g / 18 g/mol = 0,50 mol. N = n · N<sub>A</sub> = 0,50 mol · 6,022 · 10<sup>23</sup> mol<sup>−1</sup> = 3,0 · 10<sup>23</sup> Moleküle.</div>",
    rule: "n = m / M · N = n · N<sub>A</sub> · M = m(Teilchen) · N<sub>A</sub> · N<sub>A</sub> = 6,022 · 10<sup>23</sup> mol<sup>−1</sup> · Zahlenwert von M in g/mol = Teilchenmasse in u",
    terms: [
      ["Avogadro-Konstante", "N<sub>A</sub> = 6,022 · 10<sup>23</sup> mol<sup>−1</sup>", "Teilchen je Mol"],
      ["Molare Masse", "M = m / n", "M in g/mol, m in g, n in mol"],
      ["Teilchenzahl", "N = n · N<sub>A</sub>", "N ohne Einheit"],
    ],
    quiz: [
      "18 g Wasser (M = 18 g/mol) und 44 g Kohlenstoffdioxid (M = 44 g/mol): Was enthalten beide Portionen gleich?",
      "Die Teilchenzahl: jeweils 1 mol, also 6,022 · 10²³ Moleküle.",
      "Die Masse jedes einzelnen Moleküls.",
      "n = m / M ergibt für beide 1,0 mol – gleiche Stoffmenge bedeutet gleiche Teilchenzahl.",
    ],
    lab: makeLab("molmasse"),
    exercises: [
      {
        id: "molmasse-aus-teilchenmasse",
        make(rng, level) {
          const sp = rng.pick(PARTICLE_SPECIES);
          const M = molarMassFromParticleMassE24(sp.massE24g);
          if (level === 1) {
            return {
              prompt: `Ein einzelnes <strong>${sp.name} (${sp.formula})</strong> besitzt die absolute Masse m(Teilchen) = ${fmt(sp.massE24g, 2)} · 10<sup>−24</sup> g. Berechne mithilfe der Avogadro-Konstante N<sub>A</sub> = 6,022 · 10<sup>23</sup> mol<sup>−1</sup> die <strong>molare Masse M(${sp.formula})</strong> in g/mol (auf eine Nachkommastelle).`,
              given: [
                `m(${sp.formula}) = ${fmt(sp.massE24g, 2)} · 10<sup>−24</sup> g`,
                "N<sub>A</sub> = 6,022 · 10<sup>23</sup> mol<sup>−1</sup>",
                "Zehnerpotenzen: 10<sup>−24</sup> · 10<sup>23</sup> = 10<sup>−1</sup> = 0,1",
              ],
              formulaHint: "M = m(Teilchen) · N_A = (Zahlenwert in 10⁻²⁴ g) · 0,6022 g/mol",
              fields: [
                withSlips(
                  numberField("M =", M, "g/mol", 1),
                  [round(M * 10, 1), "Zehnerpotenz-Check: 10⁻²⁴ · 10²³ = 10⁻¹ = 0,1 (Komma um eine Stelle nach links!)."],
                  [round(sp.massE24g / 0.6022, 1), "Multipliziere m(Teilchen) mit N_A, statt zu dividieren!"],
                ),
              ],
              steps: [
                "Ansatz: M = m(Teilchen) · N_A.",
                `Einsetzen: M = ${fmt(sp.massE24g, 2)} · 10⁻²⁴ g · 6,022 · 10²³ mol⁻¹ = ${fmt(sp.massE24g, 2)} · 0,6022 g/mol = ${fmt(M, 1)} g/mol.`,
                `<strong>M(${sp.formula}) = ${fmt(M, 1)} g/mol</strong>`,
              ],
            };
          }
          // Level 2: Rückrechnung aus molarer Masse M auf die absolute Teilchenmasse in 10^-24 g
          const molecules = rng.pick([
            { name: "Ethan (C₂H₆)", M: 30.0 },
            { name: "Propan (C₃H₈)", M: 44.0 },
            { name: "Stickstoffmonooxid (NO)", M: 30.0 },
            { name: "Schwefelwasserstoff (H₂S)", M: 34.1 },
            { name: "Wasserstoffperoxid (H₂O₂)", M: 34.0 },
          ]);
          const mE24 = round(molecules.M / 0.6022, 1);
          return {
            prompt: `Die Verbindung <strong>${molecules.name}</strong> hat die molare Masse M = ${fmt(molecules.M, 1)} g/mol. Berechne mit N<sub>A</sub> = 6,022 · 10<sup>23</sup> mol<sup>−1</sup> die absolute Masse eines einzelnen Moleküls in der Einheit <strong>10<sup>−24</sup> g</strong> (auf eine Nachkommastelle).`,
            given: [],
            formulaHint: "m(Teilchen) = M / N_A  ⇒  in 10⁻²⁴ g gilt: Zahlenwert = M / 0,6022",
            fields: [
              withSlips(
                numberField("m(Teilchen) =", mE24, "· 10⁻²⁴ g", 1),
                [round(molecules.M * 0.6022, 1), "Stelle M = m(Teilchen) · N_A nach m(Teilchen) um: m(Teilchen) = M / N_A!"],
                [round(mE24 / 10, 1), "Achte auf die Zehnerpotenz 10⁻²⁴ g: 1 / (6,022 · 10²³) = (1 / 0,6022) · 10⁻²⁴."],
              ),
            ],
            steps: [
              "Aus M = m(Teilchen) · N_A folgt m(Teilchen) = M / N_A.",
              `m(Teilchen) = ${fmt(molecules.M, 1)} g/mol / (6,022 · 10²³ mol⁻¹) = (${fmt(molecules.M, 1)} / 0,6022) · 10⁻²⁴ g ≈ ${fmt(mE24, 1)} · 10⁻²⁴ g.`,
              `<strong>m(Teilchen) = ${fmt(mE24, 1)} · 10⁻²⁴ g</strong>`,
            ],
          };
        },
      },
      cases(
        "stoffmenge-begriff",
        [
          cc("Wie viele Teilchen enthält 1 mol eines Stoffes?", "6,022 · 10²³", ["6,022 · 10⁻²³", "1000"], "Das ist die Avogadro-Konstante.", "Welche Zahl steht hinter N_A?"),
          cc("Welche molare Masse hat Methan (CH₄; C = 12 u, H = 1 u)?", "16 g/mol", ["13 g/mol", "16 u/mol"], "12 + 4 · 1 = 16; M hat die Einheit g/mol.", "Wie viele H-Atome hat CH₄?"),
          cc("Wie groß ist die Stoffmenge von 32 g Sauerstoff (O₂, M = 32 g/mol)?", "1,0 mol", ["32 mol", "0,5 mol"], "n = 32 g / 32 g/mol = 1,0 mol.", "Teile die Masse durch die molare Masse."),
        ],
        [
          cc("In 1,0 mol Ammoniak (NH₃) stecken 6,0 · 10²³ Moleküle. Wie viele Atome sind es insgesamt?", "Etwa 2,4 · 10²⁴ Atome (vier je Molekül)", ["6,0 · 10²³ Atome", "1,5 · 10²³ Atome"], "Jedes NH₃-Molekül hat 1 + 3 = 4 Atome.", "Wie viele Atome hat ein NH₃-Molekül?"),
          cc("Warum ist ein Mol Blei viel schwerer als ein Mol Aluminium?", "Beide enthalten gleich viele Atome, aber ein Bleiatom ist viel schwerer als ein Aluminiumatom.", ["Weil ein Mol Blei mehr Atome enthält.", "Weil Blei eine höhere Stoffmenge hat."], "Gleiche Stoffmenge = gleiche Teilchenzahl; die Masse hängt von der Teilchenmasse ab.", "Was ist in einem Mol immer gleich?"),
        ],
      ),
    ],
  }),
  lesson(id, 15, {
    id: "molares-volumen",
    title: "Molares Volumen, Dichte und Quantitätsgrößen",
    subtitle: "Stoffmenge, Masse, Volumen und Teilchenzahl mit Umrechnungsgrößen verbinden",
    bindings: { NTG: 3 },
    why: "Ein Liter Wasserstoff und ein Liter Kohlenstoffdioxid enthalten gleich viele Teilchen – das macht das Rechnen mit Gasen besonders einfach.",
    html: "<p>Eine Stoffportion beschreiben vier <strong>Quantitätsgrößen</strong>: <strong>Stoffmenge n</strong>, <strong>Masse m</strong>, <strong>Volumen V</strong> und <strong>Teilchenzahl N</strong>. Verbunden werden sie durch <strong>Umrechnungsgrößen</strong>: molare Masse M = m / n, Avogadro-Konstante N<sub>A</sub> = N / n, Dichte ρ = m / V, Teilchenmasse m(Teilchen) = m / N und das <strong>molare Volumen V<sub>m</sub> = V / n</strong>.</p><p>Nach dem Satz von Avogadro nimmt 1 mol jedes Gases bei gleicher Temperatur und gleichem Druck dasselbe Volumen ein. Bei <strong>Normbedingungen</strong> (0 °C, 1013 hPa) beträgt das molare Volumen <strong>V<sub>m</sub> = 22,4 l/mol</strong>, bei 20 °C etwa 24 l/mol. Für Gase gilt daher auch ρ = M / V<sub>m</sub>.</p><div class=\"example\"><strong>Beispiel:</strong> 1,5 mol Sauerstoff (M = 32 g/mol) haben die Masse m = 1,5 mol · 32 g/mol = 48 g und bei Normbedingungen das Volumen V = 1,5 mol · 22,4 l/mol = 33,6 l. Dichte: ρ = 32 g/mol / 22,4 l/mol ≈ 1,43 g/l.</div>",
    rule: "n = m / M = V / V<sub>m</sub> = N / N<sub>A</sub> · V<sub>m</sub> = 22,4 l/mol für jedes Gas bei 0 °C und 1013 hPa · ρ(Gas) = M / V<sub>m</sub>",
    terms: [
      ["Molares Volumen", "V<sub>m</sub> = V / n = 22,4 l/mol", "für alle Gase bei 0 °C und 1013 hPa"],
      ["Gasdichte", "ρ = M / V<sub>m</sub>", "z. B. ρ(O₂) ≈ 1,43 g/l"],
      ["Quantitätsgrößen", "n · m · V · N", "verbunden durch M, N_A, Vₘ, ρ, m(Teilchen)"],
    ],
    quiz: [
      "Zwei Ballons enthalten bei Normbedingungen je 1,0 mol Wasserstoff und 1,0 mol Kohlenstoffdioxid. Was gilt?",
      "Beide haben das Volumen 22,4 l, aber verschiedene Massen (2 g und 44 g).",
      "Der Kohlenstoffdioxid-Ballon ist 22-mal so groß.",
      "Das Volumen eines Gases hängt nur von der Stoffmenge ab, die Masse auch von der molaren Masse.",
    ],
    lab: makeLab("quantitaetsgroessen"),
    exercises: [
      {
        id: "stoffmenge-volumen-masse",
        make(rng, level) {
          const gas = rng.pick([
            { name: "Sauerstoff", formula: "O₂", M: 32 },
            { name: "Stickstoff", formula: "N₂", M: 28 },
            { name: "Kohlenstoffdioxid", formula: "CO₂", M: 44 },
            { name: "Methan", formula: "CH₄", M: 16 },
            { name: "Wasserstoff", formula: "H₂", M: 2 },
          ]);
          const n = rng.pick([0.25, 0.5, 1.5, 2.0, 2.5, 3.0]);
          const mass = round(n * gas.M, 1);
          const vol = round(n * VM_NORM, 1);
          if (level === 1) {
            return {
              prompt: `Eine Gasflasche liefert n = ${fmt(n, 2)} mol <strong>${gas.name} (${gas.formula}, M = ${gas.M} g/mol)</strong> im Normzustand (V<sub>m</sub> = 22,4 l/mol). Berechne die <strong>Masse m</strong> in Gramm und das <strong>Gasvolumen V</strong> in Litern.`,
              given: [`n = ${fmt(n, 2)} mol`, `M(${gas.formula}) = ${gas.M} g/mol`, "V<sub>m</sub> = 22,4 l/mol"],
              formulaHint: "m = n · M  und  V = n · Vₘ",
              fields: [
                withSlips(
                  numberField("m =", mass, "g", 1),
                  [round(gas.M / n, 1), "Multipliziere n · M, statt M durch n zu teilen."],
                ),
                withSlips(
                  numberField("V =", vol, "l", 1),
                  [round(VM_NORM / n, 1), "Multipliziere n · Vₘ, statt Vₘ durch n zu teilen."],
                ),
              ],
              steps: [
                `Masse berechnen: m = n · M = ${fmt(n, 2)} mol · ${gas.M} g/mol = ${fmt(mass, 1)} g.`,
                `Gasvolumen berechnen: V = n · Vₘ = ${fmt(n, 2)} mol · 22,4 l/mol = ${fmt(vol, 1)} l.`,
                `<strong>m = ${fmt(mass, 1)} g, V = ${fmt(vol, 1)} l</strong>`,
              ],
            };
          }
          // Level 2: Von gegebenem Normvolumen V über n zur Masse m!
          return {
            prompt: `Ein Gassammelrohr enthält im Normzustand (0 °C, 1013 hPa; V<sub>m</sub> = 22,4 l/mol) genau V = ${fmt(vol, 1)} l <strong>${gas.name} (${gas.formula}, M = ${gas.M} g/mol)</strong>. Welche <strong>Masse m</strong> in Gramm besitzt diese Gasportion? Runde auf eine Nachkommastelle.`,
            given: [],
            formulaHint: "1. n = V / Vₘ  →  2. m = n · M",
            fields: [
              withSlips(
                numberField("m =", mass, "g", 1),
                [n, `Das ist die Stoffmenge n = ${fmt(n, 2)} mol – multipliziere sie noch mit M = ${gas.M} g/mol!`],
                [round((vol * VM_NORM) / gas.M, 1), "Rechne zuerst n = V / 22,4 l/mol und dann m = n · M."],
              ),
            ],
            steps: [
              `Stoffmenge berechnen: n = V / Vₘ = ${fmt(vol, 1)} l / 22,4 l/mol = ${fmt(n, 2)} mol.`,
              `Masse berechnen: m = n · M = ${fmt(n, 2)} mol · ${gas.M} g/mol = ${fmt(mass, 1)} g.`,
              `<strong>m = ${fmt(mass, 1)} g</strong>`,
            ],
          };
        },
      },
      cases(
        "vm-dichte",
        [
          cc("Welches Volumen haben 2,0 mol Stickstoff bei Normbedingungen?", "44,8 l", ["22,4 l", "11,2 l"], "V = 2,0 mol · 22,4 l/mol = 44,8 l.", "V = n · Vₘ"),
          cc("Welche Umrechnungsgröße verbindet Masse und Volumen?", "Die Dichte ρ", ["Die Avogadro-Konstante", "Die molare Masse"], "ρ = m / V.", "Welche Größe kennst du schon aus NT 7?"),
        ],
        [
          cc("Warum steigt ein mit Helium gefüllter Ballon, ein mit Kohlenstoffdioxid gefüllter sinkt?", "Bei gleichem Volumen ist Helium (M = 4 g/mol) leichter, Kohlenstoffdioxid (M = 44 g/mol) schwerer als Luft.", ["Helium enthält weniger Teilchen als Kohlenstoffdioxid.", "Kohlenstoffdioxid ist flüssig."], "Gleiches Volumen, gleich viele Teilchen – die Dichte folgt aus M / Vₘ.", "Welches Gas hat die größere molare Masse?"),
          cc("Warum gilt Vₘ = 22,4 l/mol für Gase, aber nicht für Wasser?", "Bei Gasen ist der Teilchenabstand viel größer als die Teilchen; bei Flüssigkeiten bestimmt die Teilchengröße das Volumen.", ["Weil Wasser keine Teilchen hat.", "Weil Wasser leichter ist als jedes Gas."], "1 mol flüssiges Wasser hat nur etwa 18 ml.", "Wie groß ist der Abstand zwischen Gasteilchen?"),
        ],
      ),
    ],
  }),
  lesson(id, 16, {
    id: "stoffumsatz",
    title: "Stoffumsätze berechnen",
    subtitle: "Massen und Gasvolumen bei einfachen Molekülreaktionen aus der Reaktionsgleichung ableiten",
    bindings: { NTG: 3 },
    why: "Wie viel Kohlenstoffdioxid entsteht, wenn ein Gasherd 1 kg Methan verbrennt? Die Reaktionsgleichung und drei Größengleichungen beantworten jede solche Frage.",
    html: "<p>Die Koeffizienten der ausgeglichenen Reaktionsgleichung geben das <strong>Stoffmengenverhältnis</strong> an – nicht das Massenverhältnis. Für N<sub>2</sub> + 3 H<sub>2</sub> → 2 NH<sub>3</sub> gilt n(NH<sub>3</sub>) : n(N<sub>2</sub>) = 2 : 1. Einen <strong>Stoffumsatz</strong> berechnest du deshalb in drei Schritten:</p><ol><li><strong>Stoffmenge des gegebenen Stoffes:</strong> n<sub>1</sub> = m<sub>1</sub> / M<sub>1</sub> (bei Gasen auch n<sub>1</sub> = V<sub>1</sub> / V<sub>m</sub>).</li><li><strong>Stoffmengenverhältnis</strong> aus den Koeffizienten: n<sub>2</sub> = n<sub>1</sub> · (Koeffizient des gesuchten Stoffes / Koeffizient des gegebenen Stoffes).</li><li><strong>Gesuchte Größe:</strong> m<sub>2</sub> = n<sub>2</sub> · M<sub>2</sub> oder V<sub>2</sub> = n<sub>2</sub> · V<sub>m</sub>.</li></ol><p>Die molare Masse M bezieht sich immer auf die Formel ohne Koeffizient: M(H<sub>2</sub>O) = 18 g/mol, auch wenn in der Gleichung 2 H<sub>2</sub>O steht. Im Folgenden steht ν für den Koeffizienten eines Stoffes.</p><div class=\"example\"><strong>Beispiel:</strong> Welche Masse Ammoniak entsteht aus 14 g Stickstoff? 1. n(N<sub>2</sub>) = 14 g / 28 g/mol = 0,50 mol. 2. n(NH<sub>3</sub>) = 0,50 mol · 2 / 1 = 1,0 mol. 3. m(NH<sub>3</sub>) = 1,0 mol · 17 g/mol = 17 g.</div>",
    rule: "1. n₁ = m₁ / M₁ → 2. n₂ = n₁ · ν₂ / ν₁ (Koeffizienten) → 3. m₂ = n₂ · M₂ bzw. V₂ = n₂ · V<sub>m</sub>",
    terms: [
      ["Stoffmengenverhältnis", "n<sub>2</sub> / n<sub>1</sub> = ν<sub>2</sub> / ν<sub>1</sub>", "ν = Koeffizient in der Reaktionsgleichung"],
      ["Gesuchte Masse", "m<sub>2</sub> = n<sub>2</sub> · M<sub>2</sub>", "M ohne Koeffizient berechnen"],
      ["Gesuchtes Gasvolumen", "V<sub>2</sub> = n<sub>2</sub> · V<sub>m</sub>", "Vₘ = 22,4 l/mol bei Normbedingungen"],
    ],
    quiz: [
      "Bei N₂ + 3 H₂ → 2 NH₃ reagieren 2,0 mol Stickstoff vollständig. Welche Stoffmenge Ammoniak entsteht?",
      "4,0 mol, weil das Stoffmengenverhältnis NH₃ : N₂ = 2 : 1 ist.",
      "2,0 mol, weil die Stoffmenge gleich bleibt.",
      "Aus jedem N₂-Molekül entstehen zwei NH₃-Moleküle: n(NH₃) = 2 · 2,0 mol = 4,0 mol.",
    ],
    lab: makeLab("stoffumsatz"),
    exercises: [
      {
        id: "stoffumsatz-molekuele",
        make(rng, level) {
          const rx = rng.pick(STOICH_REACTIONS);
          const factor = rng.pick([0.25, 0.5, 1.0, 1.5, 2.0]);
          const n1 = round(rx.eduktNu * factor, 2);
          const m1 = round(n1 * rx.eduktM, 1);
          const n2 = round(rx.produktNu * factor, 2);
          const m2 = round(n2 * rx.produktM, 1);
          if (level === 1) {
            return {
              prompt: `Nach der Reaktionsgleichung <strong>${rx.equation}</strong> reagieren m(${rx.eduktFormula}) = ${fmt(m1, 1)} g ${rx.eduktName} vollständig. Berechne die Masse <strong>m(${rx.produktFormula})</strong> an entstehendem ${rx.produktName} in Gramm.`,
              given: [
                `m(${rx.eduktFormula}) = ${fmt(m1, 1)} g, M(${rx.eduktFormula}) = ${rx.eduktM} g/mol`,
                `M(${rx.produktFormula}) = ${rx.produktM} g/mol`,
                `Stoffmengenverhältnis n(${rx.produktFormula}) : n(${rx.eduktFormula}) = ${rx.produktNu} : ${rx.eduktNu}`,
              ],
              formulaHint: "1. n₁ = m₁ / M₁  →  2. n₂ = (ν₂ / ν₁) · n₁  →  3. m₂ = n₂ · M₂",
              fields: [
                withSlips(
                  numberField(`m(${rx.produktFormula}) =`, m2, "g", 1),
                  [round(m2 * rx.produktNu, 1), `Die Koeffizienten stecken bereits im Stoffmengenverhältnis – multipliziere M(${rx.produktFormula}) = ${rx.produktM} g/mol nicht noch einmal mit ${rx.produktNu}!`],
                  [round(n1 * rx.produktM, 1), `Beachte das Koeffizientenverhältnis ν₂ / ν₁ = ${rx.produktNu} / ${rx.eduktNu}!`],
                ),
              ],
              steps: [
                `1. Stoffmenge Edukt: n(${rx.eduktFormula}) = ${fmt(m1, 1)} g / ${rx.eduktM} g/mol = ${fmt(n1, 2)} mol.`,
                `2. Stoffmengenverhältnis: n(${rx.produktFormula}) = (${rx.produktNu} / ${rx.eduktNu}) · ${fmt(n1, 2)} mol = ${fmt(n2, 2)} mol.`,
                `3. Produktmasse: m(${rx.produktFormula}) = ${fmt(n2, 2)} mol · ${rx.produktM} g/mol = <strong>${fmt(m2, 1)} g</strong>.`,
              ],
            };
          }
          // Level 2: Gesucht ist das Gasvolumen im Normzustand bei einer Gasprodukt-Reaktion!
          const gasRx = rng.pick(STOICH_REACTIONS.filter((r) => r.produktIsGas));
          const f2 = rng.pick([0.5, 1.0, 1.5, 2.0]);
          const nEd = round(gasRx.eduktNu * f2, 2);
          const mEd = round(nEd * gasRx.eduktM, 1);
          const nPr = round(gasRx.produktNu * f2, 2);
          const vPr = round(nPr * VM_NORM, 1);
          return {
            prompt: `Bei der Reaktion <strong>${gasRx.equation}</strong> werden m(${gasRx.eduktFormula}) = ${fmt(mEd, 1)} g ${gasRx.eduktName} (M = ${gasRx.eduktM} g/mol) vollständig umgesetzt. Welches Gasvolumen <strong>V(${gasRx.produktFormula})</strong> an ${gasRx.produktName} entsteht dabei im Normzustand (V<sub>m</sub> = 22,4 l/mol)? Runde auf eine Nachkommastelle.`,
            given: [],
            formulaHint: "1. n(Edukt) = m / M  →  2. n(Produkt) über Koeffizientenverhältnis  →  3. V = n(Produkt) · 22,4 l/mol",
            fields: [
              withSlips(
                numberField(`V(${gasRx.produktFormula}) =`, vPr, "l", 1),
                [round(nPr * gasRx.produktM, 1), "Gefragt ist das Gasvolumen V in Litern (mit Vₘ = 22,4 l/mol), nicht die Masse in Gramm!"],
                [round(nEd * VM_NORM, 1), `Vergiss Schritt 2 nicht: Koeffizientenverhältnis ν(${gasRx.produktFormula}) / ν(${gasRx.eduktFormula}) = ${gasRx.produktNu} / ${gasRx.eduktNu}.`],
              ),
            ],
            steps: [
              `1. n(${gasRx.eduktFormula}) = ${fmt(mEd, 1)} g / ${gasRx.eduktM} g/mol = ${fmt(nEd, 2)} mol.`,
              `2. n(${gasRx.produktFormula}) = (${gasRx.produktNu} / ${gasRx.eduktNu}) · ${fmt(nEd, 2)} mol = ${fmt(nPr, 2)} mol.`,
              `3. V(${gasRx.produktFormula}) = ${fmt(nPr, 2)} mol · 22,4 l/mol = <strong>${fmt(vPr, 1)} l</strong>.`,
            ],
          };
        },
      },
      cases(
        "umsatz-dreischritt",
        [
          cc("In 2 H₂ + O₂ → 2 H₂O: Welche molare Masse setzt du für Wasser ein?", "M(H₂O) = 18 g/mol", ["M(2 H₂O) = 36 g/mol", "M(H₂O) = 2 g/mol"], "Der Koeffizient steckt schon im Stoffmengenverhältnis.", "Gehört die 2 zur Formel oder zum Verhältnis?"),
          cc("Warum reagieren nicht 2 g Wasserstoff mit 1 g Sauerstoff zu Wasser, obwohl die Gleichung 2 H₂ + O₂ lautet?", "Die Koeffizienten geben Stoffmengen an: 2 mol H₂ (4 g) reagieren mit 1 mol O₂ (32 g).", ["Weil Masse verloren geht.", "Weil Wasserstoff nicht reagiert."], "Stoffmengen musst du mit M in Massen umrechnen.", "Wie schwer sind 2 mol H₂ und 1 mol O₂?"),
        ],
        [
          cc("2,0 mol Wasserstoff und 2,0 mol Sauerstoff reagieren (2 H₂ + O₂ → 2 H₂O). Was bleibt übrig?", "1,0 mol Sauerstoff; es entstehen 2,0 mol Wasser.", ["Nichts, es entstehen 4,0 mol Wasser.", "2,0 mol Wasserstoff bleiben übrig."], "2 mol H₂ verbrauchen nur 1 mol O₂.", "Welcher Stoff ist zuerst aufgebraucht?"),
          cc("Methan verbrennt: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Wie verhalten sich die Volumen von Sauerstoff und Methan (gleiche Bedingungen)?", "V(O₂) = 2 · V(CH₄)", ["V(O₂) = V(CH₄)", "V(O₂) = 0,5 · V(CH₄)"], "Bei Gasen ist das Volumenverhältnis gleich dem Stoffmengenverhältnis.", "Was sagt der Satz von Avogadro?"),
        ],
      ),
    ],
  }),
  lesson(id, 17, {
    id: "alkane-verbrennung",
    title: "Alkane und ihre Verbrennung",
    subtitle: "Homologe Reihe von Methan bis Decan, Molekülformeln, vollständige und unvollständige Verbrennung",
    bindings: { NTG: 3 },
    why: "Erdgas, Campinggas, Benzin und Kerzenwachs bestehen aus derselben Stoffgruppe – den Alkanen. Ihre Verbrennung liefert Energie, aber auch Kohlenstoffdioxid.",
    html: "<p><strong>Alkane</strong> sind <strong>Kohlenwasserstoffe</strong>: Ihre Moleküle bestehen nur aus Kohlenstoff- und Wasserstoffatomen. Sie bilden eine <strong>homologe Reihe</strong> mit der allgemeinen Molekülformel <strong>C<sub>n</sub>H<sub>2n+2</sub></strong>; jedes Glied hat ein C-Atom und zwei H-Atome mehr als das vorherige. Die Namen enden auf <strong>-an</strong>: Methan CH<sub>4</sub>, Ethan C<sub>2</sub>H<sub>6</sub>, Propan C<sub>3</sub>H<sub>8</sub>, Butan C<sub>4</sub>H<sub>10</sub>, Pentan C<sub>5</sub>H<sub>12</sub>, Hexan C<sub>6</sub>H<sub>14</sub>, Heptan C<sub>7</sub>H<sub>16</sub>, Octan C<sub>8</sub>H<sub>18</sub>, Nonan C<sub>9</sub>H<sub>20</sub>, Decan C<sub>10</sub>H<sub>22</sub>. Die ersten vier sind bei 20 °C gasförmig.</p><p>Bei <strong>vollständiger Verbrennung</strong> mit genug Sauerstoff entstehen <strong>Kohlenstoffdioxid und Wasser</strong>: CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O. Bei <strong>Sauerstoffmangel</strong> verbrennen Alkane <strong>unvollständig</strong>: Es entstehen das giftige <strong>Kohlenstoffmonooxid</strong> (CO) oder <strong>Ruß</strong> (Kohlenstoff); die Flamme leuchtet gelb.</p><div class=\"example\"><strong>Beispiel:</strong> Propan im Campingkocher: C<sub>3</sub>H<sub>8</sub> + 5 O<sub>2</sub> → 3 CO<sub>2</sub> + 4 H<sub>2</sub>O. Kontrolle: links 3 C, 8 H, 10 O; rechts 3 C, 8 H, 6 + 4 = 10 O.</div>",
    rule: "Alkane: CₙH₂ₙ₊₂, Endung -an · vollständige Verbrennung → CO₂ + H₂O · Sauerstoffmangel → giftiges CO oder Ruß",
    terms: [
      ["Homologe Reihe", "C<sub>n</sub>H<sub>2n+2</sub>", "Methan, Ethan, Propan, Butan, Pentan, Hexan, Heptan, Octan, Nonan, Decan"],
      ["Vollständige Verbrennung", "Alkan + O<sub>2</sub> → CO<sub>2</sub> + H<sub>2</sub>O", "blaue, nicht rußende Flamme"],
      ["Unvollständige Verbrennung", "Sauerstoffmangel → CO oder C (Ruß)", "Kohlenstoffmonooxid ist ein Atemgift"],
    ],
    quiz: [
      "Welche Molekülformel hat Hexan?",
      "C₆H₁₄",
      "C₆H₁₂",
      "Nach CₙH₂ₙ₊₂ gilt für n = 6: 2 · 6 + 2 = 14 H-Atome.",
    ],
    lab: makeLab("alkanverbrennung"),
    exercises: [
      {
        id: "alkan-formel",
        make(rng, level) {
          const n = rng.int(1, 10);
          const h = 2 * n + 2;
          if (level === 1) {
            return {
              prompt: `Wie viele Wasserstoffatome hat ein Molekül ${ALKANE_NAMES[n]} mit ${n} Kohlenstoffatom${n > 1 ? "en" : ""}?`,
              given: [`n = ${n}`],
              formulaHint: "CₙH₂ₙ₊₂: Zahl der H-Atome = 2 · n + 2",
              fields: [withSlips(numberField("H-Atome:", h, "", 0), [2 * n, "Vergiss die +2 nicht: Die Endatome tragen je ein H-Atom mehr."], [2 * n + 1, "Die Formel lautet 2 · n + 2."])],
              steps: ["Allgemeine Formel CₙH₂ₙ₊₂.", `2 · ${n} + 2 = ${h}.`, `<strong>${alkaneFormula(n)} hat ${h} H-Atome</strong>`],
            };
          }
          const M = alkaneMolarMass(n);
          return {
            prompt: `Berechne die molare Masse von ${ALKANE_NAMES[n]} (C = 12 g/mol, H = 1 g/mol).`,
            given: [],
            formulaHint: "Molekülformel CₙH₂ₙ₊₂ aufstellen, dann M = n · 12 g/mol + (2n + 2) · 1 g/mol",
            fields: [withSlips(numberField(`M(${alkaneFormula(n)}) =`, M, "g/mol", 0), [12 * n + 2 * n, "Die Formel hat 2n + 2 H-Atome, nicht 2n."], [12 * n, "Die Wasserstoffatome zählen mit."])],
            steps: [`Molekülformel: ${alkaneFormula(n)}.`, `M = ${n} · 12 g/mol + ${2 * n + 2} · 1 g/mol.`, `<strong>M = ${M} g/mol</strong>`],
          };
        },
      },
      cases(
        "verbrennung",
        [
          cc("Welche Produkte entstehen bei der vollständigen Verbrennung von Butan?", "Kohlenstoffdioxid und Wasser", ["Kohlenstoffmonooxid und Wasserstoff", "Ruß und Sauerstoff"], "Bei genug Sauerstoff werden alle C-Atome zu CO₂, alle H-Atome zu H₂O.", "Was entsteht aus C und H mit viel Sauerstoff?"),
          cc("Woran erkennst du an der Brennerflamme Sauerstoffmangel?", "Die Flamme leuchtet gelb und rußt.", ["Die Flamme rauscht blau.", "Die Flamme ist unsichtbar."], "Glühende Rußteilchen färben die Flamme gelb.", "Welche Farbe hat eine rußende Flamme?"),
          cc("Welche Gleichung beschreibt die vollständige Verbrennung von Methan?", "CH₄ + 2 O₂ → CO₂ + 2 H₂O", ["CH₄ + O₂ → CO₂ + H₂O", "CH₄ + 2 O₂ → C + 2 H₂O"], "Links 4 O, rechts 2 + 2 = 4 O.", "Zähle die O-Atome."),
        ],
        [
          cc("Warum dürfen Gasthermen nur in gut belüfteten Räumen betrieben werden?", "Bei Sauerstoffmangel entsteht giftiges, geruchloses Kohlenstoffmonooxid.", ["Weil sonst zu viel Wasser entsteht.", "Weil Erdgas ohne Luft explodiert."], "Kohlenstoffmonooxid blockiert den Sauerstofftransport im Blut.", "Was entsteht bei unvollständiger Verbrennung?"),
          cc("Welche Gleichung beschreibt die vollständige Verbrennung von Ethan?", "2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O", ["C₂H₆ + 3 O₂ → 2 CO₂ + 3 H₂O", "C₂H₆ + 7 O₂ → 2 CO₂ + 3 H₂O"], "Links 4 C, 12 H, 14 O; rechts 4 C, 12 H, 8 + 6 = 14 O.", "Bei ungerader Zahl von O-Atomen alles verdoppeln."),
        ],
      ),
    ],
  }),
  lesson(id, 18, {
    id: "energietraeger",
    title: "Energieträger: Reaktionswärme, CO₂-Bilanz und Kohlenstoffatom-Kreislauf",
    subtitle: "Fossile und nachwachsende Energieträger vergleichen und bewerten",
    bindings: { NTG: 3 },
    why: "Heizen, Autofahren, Strom: Welcher Brennstoff liefert viel Energie bei wenig Kohlenstoffdioxid – und warum steigt der CO₂-Gehalt der Luft?",
    html: "<p>Brennstoffe unterscheiden sich in der <strong>Reaktionswärme</strong>, die beim Verbrennen von 1 kg frei wird (<strong>Heizwert</strong>, gerundete Tabellenwerte: Kohle ≈ 33 MJ/kg, Erdgas ≈ 50 MJ/kg, Benzin ≈ 44 MJ/kg, Bioethanol ≈ 27 MJ/kg, Wasserstoff ≈ 120 MJ/kg), und in der <strong>Kohlenstoffdioxidbilanz</strong>. Aus der Reaktionsgleichung berechnest du, wie viel CO<sub>2</sub> je Kilogramm entsteht: Bei Methan (CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O) liefern 16 g Methan 44 g CO<sub>2</sub>, also 2,75 kg CO<sub>2</sub> je kg. Bezogen auf die gleiche Energie setzt Erdgas deutlich weniger CO<sub>2</sub> frei als Kohle.</p><p>Im <strong>Kohlenstoffatom-Kreislauf</strong> nehmen Pflanzen bei der Fotosynthese Kohlenstoffdioxid aus der Luft auf und bauen die C-Atome in ihre Stoffe ein. Beim Verbrennen <strong>nachwachsender Energieträger</strong> (Holz, Bioethanol) kehrt dieser Kohlenstoff in die Luft zurück. <strong>Fossile Energieträger</strong> (Kohle, Erdöl, Erdgas) enthalten Kohlenstoff, der vor Millionen Jahren gebunden wurde; ihre Verbrennung bringt <strong>zusätzlichen</strong> Kohlenstoff in die Atmosphäre. Das begründet den Anstieg der Kohlenstoffdioxid-Konzentration. Für eine <strong>Bewertung</strong> zählen außerdem Umweltbelastung beim Anbau oder Abbau, Nachhaltigkeit und Energieeffizienz.</p><div class=\"example\"><strong>Beispiel:</strong> Für 100 MJ braucht man 100 MJ / 33 MJ/kg ≈ 3,03 kg Kohle (als Kohlenstoff gerechnet), die 3,03 kg · 44 / 12 ≈ 11,1 kg CO<sub>2</sub> freisetzen, aber nur 2,0 kg Methan mit 5,5 kg CO<sub>2</sub>.</div>",
    rule: "CO₂ je kg Brennstoff aus der Reaktionsgleichung · gleiche Energie: Erdgas < Benzin < Kohle an CO₂ · fossil: zusätzlicher Kohlenstoff in der Atmosphäre · nachwachsend: Kohlenstoff wurde vorher aus der Luft gebunden",
    terms: [
      ["Heizwert", "Energie je kg Brennstoff in MJ/kg", "gerundet: Kohle 33, Benzin 44, Erdgas 50, Bioethanol 27, Wasserstoff 120"],
      ["CO₂ je kg Brennstoff", "m(CO<sub>2</sub>) / m(Brennstoff) = Zahl der C-Atome · 44 / M", "Methan: 44 / 16 = 2,75"],
      ["Kohlenstoffatom-Kreislauf", "Fotosynthese bindet CO<sub>2</sub> · Verbrennung und Atmung setzen es frei", "fossile Brennstoffe fügen zusätzlichen Kohlenstoff hinzu"],
    ],
    quiz: [
      "Warum erhöht die Verbrennung von Erdgas den CO₂-Gehalt der Luft dauerhaft, die von Holz aus nachhaltiger Forstwirtschaft kaum?",
      "Der Kohlenstoff im Erdgas war seit Millionen Jahren gebunden; der im Holz wurde erst kürzlich aus der Luft aufgenommen.",
      "Holz enthält keinen Kohlenstoff.",
      "Fossile Brennstoffe bringen zusätzlichen Kohlenstoff in den Kreislauf, nachwachsende geben zurück, was sie aufgenommen haben.",
    ],
    lab: makeLab("energietraeger"),
    exercises: [
      {
        id: "co2-bilanz",
        make(rng, level) {
          const fuel = rng.pick(FUELS.filter((f) => f.carbon > 0));
          const kg = rng.pick([1, 2, 4, 5, 10]);
          const co2 = round(kg * co2PerKg(fuel), 2);
          if (level === 1) {
            return {
              prompt: `${kg} kg ${fuel.name} (${fuel.formula}, M = ${fuel.M} g/mol, ${fuel.carbon} C-Atom${fuel.carbon > 1 ? "e" : ""} je Formeleinheit) verbrennen vollständig. Wie viel Kilogramm Kohlenstoffdioxid (M = 44 g/mol) entstehen? (zwei Nachkommastellen)`,
              given: [`m = ${kg} kg`, `aus 1 Formeleinheit entstehen ${fuel.carbon} CO₂-Moleküle`],
              formulaHint: "m(CO₂) = m(Brennstoff) · (Zahl der C-Atome · 44) / M",
              fields: [withSlips(numberField("m(CO₂) =", co2, "kg", 2), [round(kg * (44 / fuel.M), 2), "Beachte die Zahl der C-Atome je Formeleinheit."], [round((kg * fuel.M) / (fuel.carbon * 44), 2), "Rechne m(Brennstoff) · Zahl der C-Atome · 44 / M."])],
              steps: [
                `Je ${fuel.M} g ${fuel.formula} entstehen ${fuel.carbon} · 44 g = ${fuel.carbon * 44} g CO₂.`,
                `Faktor ${fuel.carbon * 44} / ${fuel.M} = ${fmt(co2PerKg(fuel), 2)}; ${kg} kg · ${fmt(co2PerKg(fuel), 2)}.`,
                `<strong>m(CO₂) = ${fmt(co2, 2)} kg</strong>`,
              ],
            };
          }
          const energy = rng.pick([100, 200, 500]);
          const need = round(energy / fuel.heat, 2);
          const co2e = round(need * co2PerKg(fuel), 1);
          return {
            prompt: `Ein Haushalt braucht ${energy} MJ Wärme. Wie viel Kilogramm CO₂ entstehen, wenn sie vollständig aus ${fuel.name} (Heizwert ${fuel.heat} MJ/kg, ${fmt(co2PerKg(fuel), 2)} kg CO₂ je kg) gewonnen wird? (eine Nachkommastelle)`,
            given: [],
            formulaHint: "1. m(Brennstoff) = E / Heizwert  →  2. m(CO₂) = m(Brennstoff) · CO₂ je kg",
            fields: [withSlips(numberField("m(CO₂) =", co2e, "kg", 1), [round(energy * co2PerKg(fuel), 1), "Rechne zuerst die Brennstoffmasse aus: E / Heizwert."], [round(need, 1), "Das ist die Brennstoffmasse; multipliziere noch mit dem CO₂ je kg."])],
            steps: [
              `m(Brennstoff) = ${energy} MJ / ${fuel.heat} MJ/kg = ${fmt(need, 2)} kg.`,
              `m(CO₂) = ${fmt(need, 2)} kg · ${fmt(co2PerKg(fuel), 2)}.`,
              `<strong>m(CO₂) ≈ ${fmt(co2e, 1)} kg</strong>`,
            ],
          };
        },
      },
      cases(
        "kreislauf-bewerten",
        [
          cc("Wie gelangt Kohlenstoff aus der Luft in Pflanzen?", "Durch Fotosynthese: Pflanzen nehmen Kohlenstoffdioxid auf.", ["Durch die Wurzeln aus dem Grundwasser.", "Gar nicht, Pflanzen enthalten keinen Kohlenstoff."], "Die C-Atome aus CO₂ werden in Zucker und Holz eingebaut.", "Welcher Vorgang braucht Licht und CO₂?"),
          cc("Welcher Energieträger ist fossil?", "Erdgas", ["Holz", "Bioethanol"], "Erdgas entstand vor Millionen Jahren aus abgestorbenen Lebewesen.", "Welcher Brennstoff kommt aus der Lagerstätte?"),
        ],
        [
          cc("Bioethanol gilt als nachwachsend. Warum ist seine Bilanz trotzdem nicht ganz CO₂-neutral?", "Anbau, Dünger, Ernte, Herstellung und Transport verbrauchen meist fossile Energie.", ["Weil Bioethanol mehr Kohlenstoff enthält als Benzin.", "Weil Pflanzen bei der Fotosynthese CO₂ abgeben."], "Eine Bewertung betrachtet den ganzen Weg vom Feld bis zum Tank.", "Woher kommt die Energie für Traktor und Fabrik?"),
          cc("Wasserstoff verbrennt ohne CO₂. Wovon hängt seine Klimabilanz ab?", "Davon, mit welchem Strom oder Verfahren der Wasserstoff hergestellt wurde.", ["Von der Farbe der Flamme.", "Von nichts, Wasserstoff ist immer klimaneutral."], "Wird er mit Strom aus Kohle hergestellt, entsteht das CO₂ im Kraftwerk.", "Wie wird Wasserstoff gewonnen?"),
        ],
      ),
    ],
  }),
  lesson(id, 19, {
    id: "kalorimetrie",
    title: "Reaktionswärme messen: Kalorimetrie",
    subtitle: "Einfache kalorimetrische Messungen, offenes, geschlossenes und isoliertes System, Messungenauigkeiten",
    bindings: { NTG: 3 },
    profil: true,
    why: "Den Brennwert auf der Lebensmittelpackung hat jemand gemessen – mit einem Gefäß voll Wasser und einem Thermometer.",
    html: "<p>Die bei einer Verbrennung frei werdende Wärme misst man mit einem <strong>Kalorimeter</strong>: Der Brennstoff erwärmt eine bekannte Masse Wasser, und man misst die Temperaturerhöhung ΔT. Die vom Wasser aufgenommene Wärme ist <strong>Q = c · m · ΔT</strong> mit der spezifischen Wärmekapazität von Wasser <strong>c = 4,19 J/(g · K)</strong>: Um 1 g Wasser um 1 K zu erwärmen, braucht man 4,19 J. Temperaturdifferenzen gibt man in Kelvin an; 1 K entspricht 1 °C Unterschied.</p><p>Beim <strong>offenen System</strong> (Becherglas über der Flamme) entweichen Wärme und Abgase in die Umgebung; man misst viel zu wenig. Ein <strong>geschlossenes System</strong> tauscht keine Stoffe, aber noch Wärme aus. Ein <strong>isoliertes System</strong> tauscht weder Stoffe noch Energie aus – ein gut gedämmtes Kalorimeter kommt dem nahe. <strong>Messungenauigkeiten</strong> entstehen durch Wärmeverluste, die Erwärmung des Gefäßes, unvollständige Verbrennung und Ablesefehler. Mit digitaler Messwerterfassung wird ΔT genauer bestimmt.</p><div class=\"example\"><strong>Beispiel:</strong> 200 g Wasser werden um 27,4 K erwärmt. Q = 4,19 J/(g · K) · 200 g · 27,4 K = 22 961 J ≈ 23,0 kJ. Verbrannt wurde 1,0 g Ethanol, dessen Tabellenwert 27 kJ beträgt: Rund 85 % der Wärme kamen im Wasser an.</div>",
    rule: "Q = c · m · ΔT mit c(Wasser) = 4,19 J/(g · K) · offenes System: große Verluste · isoliertes System: kein Stoff- und Energieaustausch · Messwert immer kleiner als der Tabellenwert",
    terms: [
      ["Wärme", "Q = c · m · ΔT", "Q in J, c in J/(g · K), m in g, ΔT in K"],
      ["Systeme", "offen · geschlossen · isoliert", "Stoff- und Energieaustausch mit der Umgebung"],
      ["Messungenauigkeiten", "Wärmeverlust · Gefäß wird mit erwärmt · unvollständige Verbrennung", "Ergebnis zu klein"],
    ],
    quiz: [
      "Warum ist die im offenen Becherglas gemessene Verbrennungswärme kleiner als der Tabellenwert?",
      "Ein großer Teil der Wärme erwärmt die Luft, das Gefäß und die Umgebung, nicht das Wasser.",
      "Weil Wasser im offenen Gefäß keine Wärme aufnimmt.",
      "Nur die vom Wasser aufgenommene Wärme wird gemessen; Verluste fehlen im Ergebnis.",
    ],
    lab: makeLab("kalorimeter"),
    exercises: [
      {
        id: "waerme-rechnen",
        make(rng, level) {
          const m = rng.pick([100, 150, 200, 250, 300]);
          const dT = rng.pick([8.0, 12.5, 15.0, 20.0, 24.5, 30.0]);
          const q = round((C_WATER * m * dT) / 1000, 2);
          if (level === 1) {
            return {
              prompt: `${m} g Wasser werden in einem Kalorimeter um ΔT = ${fmt(dT, 1)} K erwärmt. Berechne die aufgenommene Wärme Q in kJ (zwei Nachkommastellen).`,
              given: [`m = ${m} g`, `ΔT = ${fmt(dT, 1)} K`, "c = 4,19 J/(g · K)"],
              formulaHint: "Q = c · m · ΔT, dann J in kJ umrechnen (: 1000)",
              fields: [withSlips(numberField("Q =", q, "kJ", 2), [round(C_WATER * m * dT, 0), "Rechne J in kJ um: durch 1000 teilen."], [round((m * dT) / 1000, 2), "Multipliziere auch mit c = 4,19 J/(g · K)."])],
              steps: ["Q = c · m · ΔT.", `Q = 4,19 J/(g · K) · ${m} g · ${fmt(dT, 1)} K = ${fmt(C_WATER * m * dT, 1)} J.`, `<strong>Q = ${fmt(q, 2)} kJ</strong>`],
            };
          }
          const fuel = rng.pick([0.5, 1.0, 1.5]);
          const eff = rng.pick([0.4, 0.5, 0.6, 0.75]);
          const qTab = 27 * fuel;
          const qMeas = round(eff * qTab, 2);
          const temp = round((qMeas * 1000) / (C_WATER * m), 1);
          const qCalc = round((C_WATER * m * temp) / 1000, 2);
          const pct = round((qCalc / qTab) * 100, 0);
          return {
            prompt: `Beim Verbrennen von ${fmt(fuel, 1)} g Ethanol (Tabellenwert 27 kJ/g) unter einer Dose mit ${m} g Wasser steigt die Temperatur um ${fmt(temp, 1)} K. Welcher Anteil der Verbrennungswärme kam im Wasser an? Gib ihn in Prozent ohne Nachkommastelle an.`,
            given: [],
            formulaHint: "Q(Wasser) = c · m · ΔT; Anteil = Q(Wasser) / Q(Tabelle) · 100 %",
            fields: [{ ...numberField("Anteil =", pct, "%", 0), absTolerance: 1 }],
            steps: [
              `Q(Wasser) = 4,19 J/(g · K) · ${m} g · ${fmt(temp, 1)} K ≈ ${fmt(qCalc, 2)} kJ.`,
              `Q(Tabelle) = ${fmt(fuel, 1)} g · 27 kJ/g = ${fmt(qTab, 1)} kJ.`,
              `<strong>Anteil ≈ ${pct} %</strong> – der Rest ging an Dose, Luft und Umgebung verloren.`,
            ],
          };
        },
      },
      cases(
        "systeme",
        [
          cc("Welches System tauscht weder Stoffe noch Energie mit der Umgebung aus?", "Ein isoliertes System", ["Ein offenes System", "Ein geschlossenes System"], "Ein gedämmtes Kalorimeter kommt einem isolierten System nahe.", "Was verhindert die Dämmung?"),
          cc("Was bedeutet c = 4,19 J/(g · K) für Wasser?", "Für 1 g Wasser und 1 K Erwärmung braucht man 4,19 J.", ["1 g Wasser enthält 4,19 J.", "Wasser siedet bei 4,19 °C."], "Die spezifische Wärmekapazität gibt die Wärme je Gramm und Kelvin an.", "Worauf beziehen sich g und K?"),
        ],
        [
          cc("Wie kannst du eine Kalorimetermessung genauer machen?", "Gefäß dämmen, Windschutz verwenden, Wasser umrühren und mehrfach messen.", ["Weniger Wasser nehmen und nur einmal messen.", "Das Thermometer an den Boden über die Flamme halten."], "Weniger Verluste und gleichmäßige Temperatur verbessern den Messwert.", "Wo geht Wärme verloren?"),
          cc("Warum ist ein geschlossenes System für die Kalorimetrie noch nicht ideal?", "Es tauscht zwar keine Stoffe, aber noch Wärme mit der Umgebung aus.", ["Weil darin keine Verbrennung möglich ist.", "Weil es zu viel Wärme erzeugt."], "Erst ein isoliertes System verhindert auch den Wärmeaustausch.", "Was kann durch die Gefäßwand gelangen?"),
        ],
      ),
    ],
  }),
];

