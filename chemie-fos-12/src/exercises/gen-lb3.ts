import { CHEMIE_LB3 } from "../chemistry/model-lb3";
import { choiceField, numberField, withSlips } from "../curriculum/helpers";
import { fmt, round } from "../exercises/format";
import type { Rng } from "../exercises/rng";
import type { DifficultyLevel, ExerciseGenerator, ExerciseTask } from "../model/types";

const {
  phWert,
  oxoniumKonzentration,
  hydroxidKonzentration,
  saeurekonstante,
  basenkonstante,
  pufferPh,
  wissenschaftlich,
} = CHEMIE_LB3;

/**
 * Rechen- und Entscheidungsaufgaben von Lernbereich 3. Level 1 führt mit
 * Formel und Werten, Level 2 fordert den Transfer in der Art der
 * Abschlussprüfung: der Ansatz ändert sich, nicht nur die Formulierung.
 */
function generator(id: string, make: (rng: Rng, level: DifficultyLevel) => ExerciseTask): ExerciseGenerator {
  return { id, make: (rng, level) => make(rng, level) };
}

/** Der Logarithmus als Rechenwert: "− 0,22" oder "+ 0,22". */
const lgText = (wert: number): string => (wert < 0 ? `− ${fmt(-wert, 2)}` : `+ ${fmt(wert, 2)}`);

/** pH-Wert einer starken Säure: alle Teilchen zerfallen. */
const pHStark = (c: number) => round(phWert(c), 2);

/** pH-Wert einer schwachen Säure aus pK_S und Konzentration. */
const pHSchwach = (pks: number, c: number) => round(phWert(oxoniumKonzentration(c, saeurekonstante(pks))), 2);

/** pH-Wert einer schwachen Base aus pK_B und Konzentration. */
const pHSchwacheBase = (pkb: number, c: number) =>
  round(phWert(CHEMIE_LB3.ionenprodukt() / hydroxidKonzentration(c, basenkonstante(pkb))), 2);

// ─── 1. Mittlere Reaktionsgeschwindigkeit ────────────────────────────────

/** Geführte Messreihen: Konzentrationsabnahme in einem Zeitfenster in Sekunden. */
const MESSREIHEN = [
  { c0: 0.2, c1: 0.128, t: 40 },
  { c0: 0.15, c1: 0.09, t: 30 },
  { c0: 0.08, c1: 0.05, t: 60 },
  { c0: 0.12, c1: 0.084, t: 40 },
];

/** Transfer: Zeitachse in Minuten, Umrechnung in Sekunden nötig. */
const DIAGRAMME = [
  { c0: 0.2, c1: 0.11, min: 3 },
  { c0: 0.18, c1: 0.06, min: 2 },
  { c0: 0.15, c1: 0.09, min: 2 },
  { c0: 0.24, c1: 0.18, min: 1 },
];

export const reaktionsgeschwindigkeitMittelwert = generator(
  "lb3-reaktionsgeschwindigkeit",
  (rng, level) => {
    if (level === 1) {
      const fall = rng.pick(MESSREIHEN);
      const dc = round(fall.c0 - fall.c1, 3);
      const v = round(dc / fall.t, 4);
      return {
        prompt:
          "Die Konzentration eines Edukts sinkt in einer Messlösung von " +
          `${fmt(fall.c0, 3)} mol/L auf ${fmt(fall.c1, 3)} mol/L. Berechne die mittlere Reaktionsgeschwindigkeit im Zeitfenster.`,
        given: [
          `c₁ = ${fmt(fall.c0, 3)} mol/L, c₂ = ${fmt(fall.c1, 3)} mol/L`,
          `Zeitfenster: ${fall.t} s`,
        ],
        formulaHint: "v̄ = (c₁ − c₂) ÷ (t₂ − t₁)",
        fields: [
          withSlips(
            numberField("v̄ =", v, "mol/(L·s)", 4),
            [dc, "Das ist die Konzentrationsabnahme Δc. Teile sie noch durch die Zeit."],
            [
              round(dc / (fall.t / 60), 4),
              "Du hast die Zeit in Minuten eingesetzt. Das Zeitfenster ist in Sekunden angegeben.",
            ],
          ),
        ],
        steps: [
          `Δc = ${fmt(fall.c0, 3)} mol/L − ${fmt(fall.c1, 3)} mol/L = ${fmt(dc, 3)} mol/L`,
          `Δt = ${fall.t} s`,
          `v̄ = ${fmt(dc, 3)} mol/L ÷ ${fall.t} s`,
          `<strong>v̄ = ${fmt(v, 4)} mol/(L·s)</strong>`,
        ],
      };
    }
    const fall = rng.pick(DIAGRAMME);
    const dc = round(fall.c0 - fall.c1, 3);
    const sekunden = fall.min * 60;
    const v = round(dc / sekunden, 4);
    return {
      prompt:
        "Ein Zeit-Konzentrations-Diagramm zeigt für eine Zersetzung: zu Beginn c = " +
        `${fmt(fall.c0, 3)} mol/L, nach ${fall.min} min c = ${fmt(fall.c1, 3)} mol/L. Bestimme die mittlere Reaktionsgeschwindigkeit im betrachteten Zeitraum in mol/(L·s).`,
      given: [
        `c₁ = ${fmt(fall.c0, 3)} mol/L, c₂ = ${fmt(fall.c1, 3)} mol/L`,
        `Δt = ${fall.min} min`,
      ],
      formulaHint: "v̄ = Δc ÷ Δt, die Zeit zuerst in Sekunden umrechnen",
      fields: [
        withSlips(
          numberField("v̄ =", v, "mol/(L·s)", 4),
          [
            round(dc / fall.min, 4),
            "Du hast Minuten eingesetzt, das Ergebnis muss aber auf Sekunden bezogen sein.",
          ],
        ),
        choiceField(
          rng,
          "Tangente oder Sekante?",
          "Die Tangente am Anfang des Zeitraums ist steiler als die Sekante: zu Beginn läuft die Reaktion schneller.",
          [
            "Die Sekante ist steiler als die Tangente: am Ende läuft die Reaktion am schnellsten.",
            "Beide Linien sind gleich steil, weil die Konzentration gleichmäßig abnimmt.",
          ],
        ),
      ],
      steps: [
        `Δc = ${fmt(fall.c0, 3)} mol/L − ${fmt(fall.c1, 3)} mol/L = ${fmt(dc, 3)} mol/L`,
        `Δt = ${fall.min} min = ${sekunden} s`,
        `v̄ = ${fmt(dc, 3)} mol/L ÷ ${sekunden} s`,
        "<strong>v̄ = " + fmt(v, 4) + " mol/(L·s)</strong>",
      ],
    };
  },
);

// ─── 2. Reaktionsbedingungen: Konzentration und Zeit ─────────────────────

/** Geführt: umgesetzte Stoffmenge in einer Reaktionsmischung. */
const UMSETZUNGEN = [
  { v: 0.2, n: 0.02, t: 40 },
  { v: 0.25, n: 0.025, t: 50 },
  { v: 0.1, n: 0.01, t: 20 },
  { v: 0.5, n: 0.03, t: 60 },
];

/** Transfer: Restkonzentration nach einer Reaktionszeit. */
const RESTKONZENTRATIONEN = [
  { v: 0.25, n0: 0.05, nRest: 0.014 },
  { v: 0.2, n0: 0.04, nRest: 0.012 },
  { v: 0.4, n0: 0.06, nRest: 0.02 },
  { v: 0.5, n0: 0.05, nRest: 0.03 },
];

export const reaktionsbedingungenKonzentration = generator(
  "lb3-reaktionsbedingungen",
  (rng, level) => {
    if (level === 1) {
      const fall = rng.pick(UMSETZUNGEN);
      const dc = round(fall.n / fall.v, 3);
      const v = round(dc / fall.t, 4);
      return {
        prompt:
          "In einer Reaktionsmischung werden in " +
          `${fall.t} s insgesamt ${fmt(fall.n, 3)} mol eines Edukts umgesetzt. Berechne die Konzentrationsabnahme des Edukts pro Sekunde.`,
        given: [
          `Volumen der Mischung: ${fmt(fall.v * 1000, 0)} mL`,
          `Volumen bleibt während der Reaktion konstant`,
        ],
        formulaHint: "Δc = n / V, danach Δc ÷ Δt",
        fields: [
          withSlips(
            numberField("Δc =", dc, "mol/L", 3),
            [fall.n, "Das ist die Stoffmenge. Teile sie durch das Volumen."],
          ),
          withSlips(
            numberField("Abnahme pro Sekunde =", v, "mol/(L·s)", 4),
            [dc, "Das ist die Konzentrationsabnahme. Teile sie noch durch die Zeit."],
          ),
        ],
        steps: [
          `V = ${fmt(fall.v * 1000, 0)} mL = ${fmt(fall.v, 3)} L`,
          `Δc = ${fmt(fall.n, 3)} mol ÷ ${fmt(fall.v, 3)} L = ${fmt(dc, 3)} mol/L`,
          `Δc ÷ Δt = ${fmt(dc, 3)} mol/L ÷ ${fall.t} s`,
          `<strong>Abnahme pro Sekunde = ${fmt(v, 4)} mol/(L·s)</strong>`,
        ],
      };
    }
    const fall = rng.pick(RESTKONZENTRATIONEN);
    const c = round(fall.nRest / fall.v, 3);
    return {
      prompt:
        "Eine Reaktionsmischung enthält anfangs " +
        `${fmt(fall.n0, 3)} mol eines Edukts. Nach 30 s sind noch ${fmt(fall.nRest, 3)} mol übrig. Berechne die Konzentration des Edukts nach 30 s und begründe, warum die Reaktion bei doppelter Eduktkonzentration schneller läuft.`,
      given: [`Volumen der Mischung: ${fmt(fall.v * 1000, 0)} mL`],
      formulaHint: "c = n / V",
      fields: [
        withSlips(
          numberField("c =", c, "mol/L", 3),
          [fall.nRest, "Das ist die Stoffmenge. Teile sie durch das Volumen."],
        ),
        choiceField(
          rng,
          "Begründung",
          "Bei doppelter Konzentration liegen mehr Eduktteilchen pro Volumen vor, es gibt mehr wirksame Zusammenstöße.",
          [
            "Die Teilchen bewegen sich bei doppelter Konzentration schneller, weil sie mehr Platz haben.",
            "Die Aktivierungsenergie sinkt, sobald mehr Eduktteilchen vorhanden sind.",
          ],
        ),
      ],
      steps: [
        `n = ${fmt(fall.nRest, 3)} mol, V = ${fmt(fall.v, 3)} L`,
        `c = ${fmt(fall.nRest, 3)} mol ÷ ${fmt(fall.v, 3)} L`,
        "Mehr Teilchen pro Volumen bedeutet mehr wirksame Zusammenstöße pro Sekunde.",
        `<strong>c = ${fmt(c, 3)} mol/L</strong>`,
      ],
    };
  },
);

// ─── 3. Massenwirkungsgesetz und Gleichgewichtskonstante ─────────────────

/** Gleichgewichtslagen für A + B ⇌ C + D. */
const GLEICHGEWICHTE = [
  { a: 0.2, b: 0.3, c: 0.12, d: 0.24 },
  { a: 0.1, b: 0.1, c: 0.2, d: 0.1 },
  { a: 0.05, b: 0.2, c: 0.1, d: 0.04 },
  { a: 0.4, b: 0.1, c: 0.2, d: 0.2 },
];

export const massenwirkungsgesetzKonstante = generator(
  "lb3-massenwirkungsgesetz",
  (rng, level) => {
    if (level === 1) {
      const fall = rng.pick(GLEICHGEWICHTE);
      const k = round((fall.c * fall.d) / (fall.a * fall.b), 2);
      return {
        prompt:
          "Für die Reaktion A + B ⇌ C + D gelten im Gleichgewicht die Konzentrationen " +
          `c(A) = ${fmt(fall.a, 2)} mol/L, c(B) = ${fmt(fall.b, 2)} mol/L, c(C) = ${fmt(fall.c, 2)} mol/L und c(D) = ${fmt(fall.d, 2)} mol/L. Berechne die Gleichgewichtskonstante K<sub>c</sub>.`,
        given: ["Reaktion: A + B ⇌ C + D", "K<sub>c</sub> = (c(C) · c(D)) / (c(A) · c(B))"],
        formulaHint: "K<sub>c</sub> = (c(C) · c(D)) ÷ (c(A) · c(B))",
        fields: [
          withSlips(
            numberField("K<sub>c</sub> =", k, "", 2),
            [
              round((fall.c * fall.d) / (fall.a + fall.b), 2),
              "Du hast im Nenner addiert. Gesucht ist das Produkt aus c(A) und c(B).",
            ],
            [
              round((fall.c + fall.d) / (fall.a * fall.b), 2),
              "Du hast im Zähler addiert. Gesucht ist das Produkt aus c(C) und c(D).",
            ],
          ),
        ],
        steps: [
          `Zähler: c(C) · c(D) = ${fmt(fall.c, 2)} · ${fmt(fall.d, 2)} = ${fmt(fall.c * fall.d, 4)}`,
          `Nenner: c(A) · c(B) = ${fmt(fall.a, 2)} · ${fmt(fall.b, 2)} = ${fmt(fall.a * fall.b, 4)}`,
          `K<sub>c</sub> = ${fmt(fall.c * fall.d, 4)} ÷ ${fmt(fall.a * fall.b, 4)}`,
          `<strong>K<sub>c</sub> = ${fmt(k, 2)}</strong>`,
        ],
      };
    }
    const k = rng.pick([2, 4, 0.5, 8]);
    const cA = rng.pick([0.25, 0.5, 0.4]);
    return {
      prompt:
        "Für die Reaktion A ⇌ B gilt die Gleichgewichtskonstante K<sub>c</sub> = " +
        `${fmt(k, 1)}. Gemessen werden c(A) = ${fmt(cA, 2)} mol/L und c(B) = ${fmt(k * cA, 2)} mol/L. Das Gleichgewicht wird gestört: c(A) wird verdoppelt, c(B) bleibt zunächst unverändert. Bestimme den Quotienten c(B)/c(A) im neuen Gleichgewicht und erkläre, was mit K<sub>c</sub> geschieht.`,
      given: [`K<sub>c</sub> = ${fmt(k, 1)} vor der Störung`, "Temperatur bleibt konstant"],
      formulaHint: "Im neuen Gleichgewicht gilt wieder c(B)/c(A) = K<sub>c</sub>.",
      fields: [
        numberField("c(B)/c(A) =", round(k, 1), "", 1),
        choiceField(
          rng,
          "Was geschieht mit K<sub>c</sub>?",
          "K<sub>c</sub> bleibt gleich: nur die Zusammensetzung verschiebt sich, bis das Konzentrationsverhältnis wieder stimmt.",
          [
            "K<sub>c</sub> verdoppelt sich, weil die Eduktkonzentration gestiegen ist.",
            "K<sub>c</sub> sinkt, weil das Gleichgewicht nach rechts wandert.",
          ],
        ),
      ],
      steps: [
        "Die Gleichgewichtskonstante hängt nur von der Temperatur ab.",
        "Nach der Störung läuft die Hinreaktion, bis das Konzentrationsverhältnis wieder K<sub>c</sub> entspricht.",
        `<strong>c(B)/c(A) = ${fmt(k, 1)}, K<sub>c</sub> bleibt unverändert</strong>`,
      ],
    };
  },
);

// ─── 4. Säure- und Basenkonstanten aus dem Massenwirkungsgesetz ──────────

/** Gemessene Oxoniumkonzentrationen einer Säure in Lösung. */
const SAEUREMESSUNGEN = [
  { cOx: 0.001, cHA: 0.1 },
  { cOx: 0.01, cHA: 0.1 },
  { cOx: 0.00131, cHA: 0.1 },
  { cOx: 0.002, cHA: 0.2 },
  { cOx: 0.001, cHA: 0.5 },
];

export const saeurekonstanteAusMwg = generator(
  "lb3-saeure-base-gleichgewichte",
  (rng, level) => {
    if (level === 1) {
      const fall = rng.pick(SAEUREMESSUNGEN);
      // c(HA) ist die Gleichgewichtskonzentration: c₀ minus dissoziierter Anteil.
      const ks = round((fall.cOx * fall.cOx) / (fall.cHA - fall.cOx), 8);
      const pks = round(phWert(ks), 2);
      const pkb = round(14 - pks, 2);
      return {
        prompt:
          "In einer " +
          `${fmt(fall.cHA, 2)} mol/L Lösung einer schwachen Säure HA misst du c(H₃O⁺) = ${fmt(fall.cOx, 5)} mol/L. Berechne die Säuredissoziationskonstante K<sub>S</sub> und die zugehörigen pK<sub>S</sub>- und pK<sub>B</sub>-Werte.`,
        given: [
          "Reaktion: HA + H₂O ⇌ H₃O⁺ + A⁻",
          "im Gleichgewicht gilt c(A⁻) = c(H₃O⁺) und c(HA) = c₀ − c(H₃O⁺)",
          "pK<sub>S</sub> + pK<sub>B</sub> = 14",
        ],
        formulaHint: "K<sub>S</sub> = (c(H₃O⁺) · c(A⁻)) ÷ c(HA), pK<sub>S</sub> = −lg(K<sub>S</sub>)",
        fields: [
          numberField("K<sub>S</sub> =", ks, "mol/L", 6),
          numberField("pK<sub>S</sub> =", pks, "", 2),
          numberField("pK<sub>B</sub> =", pkb, "", 2),
        ],
        steps: [
          `K<sub>S</sub> = (${fmt(fall.cOx, 5)} mol/L)² ÷ (${fmt(fall.cHA, 2)} − ${fmt(fall.cOx, 5)}) mol/L = ${wissenschaftlich(ks, 2)} mol/L = ${fmt(ks, 8)} mol/L`,
          `pK<sub>S</sub> = −lg(K<sub>S</sub>) = ${fmt(pks, 2)}`,
          `pK<sub>B</sub> = 14 − pK<sub>S</sub> = 14 − ${fmt(pks, 2)} = ${fmt(pkb, 2)}`,
          `<strong>pK<sub>S</sub> = ${fmt(pks, 2)} und pK<sub>B</sub> = ${fmt(pkb, 2)}</strong>`,
        ],
      };
    }
    const c = rng.pick([0.001, 0.01, 0.1]);
    const pkb = 9.24;
    const oh = hydroxidKonzentration(c, basenkonstante(pkb));
    const poh = round(-Math.log10(oh), 2);
    const ph = round(14 - poh, 2);
    return {
      prompt:
        "Essigsäure hat den pK<sub>S</sub>-Wert 4,76, das Acetat-Ion ist ihre korrespondierende Base. " +
        `Berechne den pK<sub>B</sub>-Wert des Acetat-Ions und den pH-Wert einer ${fmt(c, 3)} mol/L Natriumacetat-Lösung.`,
      given: [
        "pK<sub>S</sub>(Essigsäure) = 4,76",
        "pK<sub>S</sub> + pK<sub>B</sub> = 14",
        `c(Natriumacetat) = ${fmt(c, 3)} mol/L`,
      ],
      formulaHint: "K<sub>B</sub> = 10⁻ᵖᴷᴮ; c(OH⁻) aus K<sub>B</sub> = c(OH⁻)² / c(Base)",
      fields: [
        numberField("pK<sub>B</sub> =", pkb, "", 2),
        numberField("pH =", ph, "", 2),
      ],
      steps: [
        `pK<sub>B</sub> = 14 − 4,76 = ${fmt(pkb, 2)}`,
        `K<sub>B</sub> = 5,75 · 10⁻¹⁰ mol/L`,
        `c(OH⁻) aus dem Massenwirkungsgesetz: ≈ ${wissenschaftlich(oh, 2)} mol/L`,
        `pOH = −lg(c(OH⁻)) = ${fmt(poh, 2)}, also pH = 14 − ${fmt(poh, 2)} = ${fmt(ph, 2)}`,
        `<strong>pK<sub>B</sub> = ${fmt(pkb, 2)} und pH = ${fmt(ph, 2)}</strong>`,
      ],
    };
  },
);

// ─── 5. Säurestärke und ätzende Wirkung ───────────────────────────────────

/** Säurepaare zum Vergleich bei gleicher Konzentration. */
const SAEUREPAARE = [
  { pksA: 4.76, pksB: 3.75, c: 0.1 },
  { pksA: 6.35, pksB: 4.76, c: 0.1 },
  { pksA: 3.75, pksB: 2.15, c: 0.1 },
  { pksA: 4.76, pksB: 3.75, c: 0.01 },
];

export const saeurestaerkeVergleich = generator(
  "lb3-saeurestaerke",
  (rng, level) => {
    if (level === 1) {
      const fall = rng.pick([
        { pks: 4.76, c: 0.1 },
        { pks: 3.75, c: 0.1 },
        { pks: 6.35, c: 0.1 },
        { pks: 4.76, c: 0.01 },
      ]);
      const phSchwach = pHSchwach(fall.pks, fall.c);
      const phStark = pHStark(fall.c);
      return {
        prompt:
          "Zwei Lösungen haben je " +
          `${fmt(fall.c, 2)} mol/L: eine starke Säure und eine schwache Säure mit pK<sub>S</sub> = ${fmt(fall.pks, 2)}. Berechne die pH-Werte beider Lösungen und entscheide, welche Lösung stärker ätzend wirkt.`,
        given: [
          "starke Säure: alle Teilchen zerfallen in Ionen",
          `schwache Säure: pK<sub>S</sub> = ${fmt(fall.pks, 2)}`,
        ],
        formulaHint: "starke Säure: pH = −lg(c); schwache Säure: c(H₃O⁺) aus dem Massenwirkungsgesetz",
        fields: [
          numberField("pH der schwachen Säure =", phSchwach, "", 2),
          numberField("pH der starken Säure =", phStark, "", 2),
          choiceField(
            rng,
            "Welche Lösung ist stärker ätzend?",
            "Die Lösung der starken Säure: sie enthält mehr Oxonium-Ionen und hat den niedrigeren pH-Wert.",
            [
              "Die Lösung der schwachen Säure, weil sie mehr undissoziierte Säuremoleküle enthält.",
              "Beide wirken gleich stark, weil die Konzentration gleich ist.",
            ],
          ),
        ],
        steps: [
          `starke Säure: c(H₃O⁺) = ${fmt(fall.c, 3)} mol/L, pH = −lg(${fmt(fall.c, 3)}) = ${fmt(phStark, 2)}`,
          `schwache Säure: c(H₃O⁺) ≈ ${fmt(oxoniumKonzentration(fall.c, saeurekonstante(fall.pks)), 6)} mol/L, pH = ${fmt(phSchwach, 2)}`,
          "Mehr Oxonium-Ionen bedeuten stärkere Schädigung von Haut und Gewebe.",
          `<strong>pH schwach = ${fmt(phSchwach, 2)}, pH stark = ${fmt(phStark, 2)}</strong>`,
        ],
      };
    }
    const fall = rng.pick(SAEUREPAARE);
    const phA = pHSchwach(fall.pksA, fall.c);
    const phB = pHSchwach(fall.pksB, fall.c);
    const differenz = round(Math.abs(phA - phB), 2);
    return {
      prompt:
        "Zwei Alltagsprodukte enthalten je " +
        `${fmt(fall.c, 2)} mol/L Säure: Produkt A mit pK<sub>S</sub> = ${fmt(fall.pksA, 2)}, Produkt B mit pK<sub>S</sub> = ${fmt(fall.pksB, 2)}. Berechne die pH-Werte und ihre Differenz und entscheide, welches Produkt stärker ätzend ist.`,
      given: [`beide Lösungen: c = ${fmt(fall.c, 2)} mol/L`],
      formulaHint: "c(H₃O⁺) aus dem Massenwirkungsgesetz, dann pH = −lg(c(H₃O⁺))",
      fields: [
        numberField("pH Produkt A =", phA, "", 2),
        numberField("pH Produkt B =", phB, "", 2),
        numberField("Differenz =", differenz, "", 2),
        choiceField(
          rng,
          "Welches Produkt ist stärker ätzend?",
          "Das Produkt mit dem kleineren pK<sub>S</sub>-Wert, also mit dem niedrigeren pH-Wert.",
          [
            "Das Produkt mit dem größeren pK<sub>S</sub>-Wert, weil es mehr Säuremoleküle enthält.",
            "Beide sind gleich stark ätzend, weil die Konzentration gleich ist.",
          ],
        ),
      ],
      steps: [
        `Produkt A: c(H₃O⁺) ≈ ${fmt(oxoniumKonzentration(fall.c, saeurekonstante(fall.pksA)), 6)} mol/L, pH = ${fmt(phA, 2)}`,
        `Produkt B: c(H₃O⁺) ≈ ${fmt(oxoniumKonzentration(fall.c, saeurekonstante(fall.pksB)), 6)} mol/L, pH = ${fmt(phB, 2)}`,
        `Differenz: ${fmt(phA, 2)} − ${fmt(phB, 2)} = ${fmt(differenz, 2)}`,
        "<strong>Das Produkt mit dem niedrigeren pH-Wert wirkt stärker ätzend</strong>",
      ],
    };
  },
);

// ─── 6. Ionenprodukt, pH- und pOH-Wert ────────────────────────────────────

/** Starke Säuren und Basen: die Konzentration bestimmt den pH-Wert. */
const STARKE_SAEUREN = [0.001, 0.01, 0.1];

/** Schwache Säure und schwache Base im Vergleich. */
const SCHWACHE_PAARE = [
  { c: 0.1, pks: 4.76, pkb: 4.75 },
  { c: 0.01, pks: 4.76, pkb: 4.75 },
  { c: 0.1, pks: 6.35, pkb: 4.75 },
  { c: 0.1, pks: 4.76, pkb: 3.67 },
];

/** Die Lösung der schwachen Säure zu ihrem pK_S-Wert. */
const SAEURE_LOESUNG = new Map<number, string>([
  [4.76, "Essigsäurelösung"],
  [6.35, "Kohlensäurelösung"],
]);

/** Die Lösung der schwachen Base zu ihrem pK_B-Wert. */
const BASE_LOESUNG = new Map<number, string>([
  [4.75, "Ammoniaklösung"],
  [3.67, "Natriumcarbonat-Lösung"],
]);

export const ionenproduktPhWert = generator(
  "lb3-ionenprodukt-ph",
  (rng, level) => {
    if (level === 1) {
      const c = rng.pick(STARKE_SAEUREN);
      const ph = pHStark(c);
      const poh = round(14 - ph, 2);
      return {
        prompt:
          "Wie groß sind pH-Wert und pOH-Wert einer " +
          `${fmt(c, 4)} mol/L Salzsäure bei 25 °C?`,
        given: ["starke Säure: c(H₃O⁺) = c(Säure)", "K<sub>W</sub> = 10⁻¹⁴ mol²/L²", "pH + pOH = 14"],
        formulaHint: "pH = −lg(c(H₃O⁺)), pOH = 14 − pH",
        fields: [
          numberField("pH =", ph, "", 2),
          numberField("pOH =", poh, "", 2),
        ],
        steps: [
          `c(H₃O⁺) = ${fmt(c, 4)} mol/L`,
          `pH = −lg(${fmt(c, 4)}) = ${fmt(ph, 2)}`,
          `pOH = 14 − ${fmt(ph, 2)} = ${fmt(poh, 2)}`,
          `<strong>pH = ${fmt(ph, 2)} und pOH = ${fmt(poh, 2)}</strong>`,
        ],
      };
    }
    const fall = rng.pick(SCHWACHE_PAARE);
    const phSaeure = pHSchwach(fall.pks, fall.c);
    const phBase = pHSchwacheBase(fall.pkb, fall.c);
    // Der Name der Lösung folgt aus dem pK-Wert, sonst passt die Säure nicht zum Text.
    const saeureName =
      SAEURE_LOESUNG.get(fall.pks) ?? `Säure mit pK<sub>S</sub> = ${fmt(fall.pks, 2)}`;
    const baseName =
      BASE_LOESUNG.get(fall.pkb) ?? `Base mit pK<sub>B</sub> = ${fmt(fall.pkb, 2)}`;
    return {
      prompt:
        "Berechne den pH-Wert einer " +
        `${fmt(fall.c, 2)} mol/L ${saeureName} (pK<sub>S</sub> = ${fmt(fall.pks, 2)}) und den pH-Wert einer ${fmt(fall.c, 2)} mol/L ${baseName} (pK<sub>B</sub> = ${fmt(fall.pkb, 2)}). Ergänze die Beziehung zwischen Säuren- und Basenkonstante.`,
      given: [
        "schwache Säure: c(H₃O⁺) aus dem Massenwirkungsgesetz",
        "schwache Base: c(OH⁻) aus dem Massenwirkungsgesetz",
        "K<sub>W</sub> = 10⁻¹⁴ mol²/L²",
      ],
      formulaHint: "pH = −lg(c(H₃O⁺)), pOH = 14 − pH",
      fields: [
        numberField(`pH der ${saeureName} =`, phSaeure, "", 2),
        numberField(`pH der ${baseName} =`, phBase, "", 2),
        choiceField(
          rng,
          "Welche Beziehung gilt für ein korrespondierendes Paar?",
          "K<sub>S</sub> · K<sub>B</sub> = K<sub>W</sub> = 10⁻¹⁴ mol²/L².",
          [
            "K<sub>S</sub> · K<sub>B</sub> = 14 mol²/L².",
            "K<sub>S</sub> und K<sub>B</sub> sind bei jeder Temperatur gleich groß.",
          ],
        ),
      ],
      steps: [
        `${saeureName}: c(H₃O⁺) ≈ ${wissenschaftlich(oxoniumKonzentration(fall.c, saeurekonstante(fall.pks)), 2)} mol/L, pH = ${fmt(phSaeure, 2)}`,
        `${baseName}: c(OH⁻) ≈ ${wissenschaftlich(hydroxidKonzentration(fall.c, basenkonstante(fall.pkb)), 2)} mol/L, pH = ${fmt(phBase, 2)}`,
        "Für ein korrespondierendes Paar gilt K<sub>S</sub> · K<sub>B</sub> = K<sub>W</sub>.",
        `<strong>pH ${saeureName} = ${fmt(phSaeure, 2)}, pH ${baseName} = ${fmt(phBase, 2)}</strong>`,
      ],
    };
  },
);

// ─── 7. Puffersysteme mit Henderson-Hasselbalch ───────────────────────────

/** Pufferansätze für den geführten Teil. */
const PUFFER = [
  { vS: 30, cS: 0.1, vB: 50, cB: 0.1 },
  { vS: 40, cS: 0.1, vB: 40, cB: 0.1 },
  { vS: 20, cS: 0.1, vB: 60, cB: 0.1 },
  { vS: 50, cS: 0.1, vB: 25, cB: 0.1 },
];

/**
 * Puffer, die mit Säure oder Base versetzt werden. Die Zugabe bleibt immer
 * kleiner als die kleinere Pufferseite, sonst wäre eine Seite verbraucht und
 * es gäbe keinen Puffer mehr.
 */
const PUFFERSTOERUNG = [
  { vS: 30, cS: 0.1, vB: 50, cB: 0.1, stoerung: "säure", vZug: 2, cZug: 1 },
  { vS: 20, cS: 0.1, vB: 60, cB: 0.1, stoerung: "säure", vZug: 1, cZug: 1 },
  { vS: 40, cS: 0.1, vB: 40, cB: 0.1, stoerung: "säure", vZug: 2, cZug: 1 },
  { vS: 30, cS: 0.1, vB: 50, cB: 0.1, stoerung: "base", vZug: 1, cZug: 1 },
];

export const pufferHendersonHasselbalch = generator(
  "lb3-puffer",
  (rng, level) => {
    if (level === 1) {
      const fall = rng.pick(PUFFER);
      const nS = round((fall.vS / 1000) * fall.cS * 1000, 1);
      const nB = round((fall.vB / 1000) * fall.cB * 1000, 1);
      const ph = round(pufferPh(4.76, nS, nB), 2);
      return {
        prompt:
          "Ein Puffer besteht aus " +
          `${fall.vS} mL ${fmt(fall.cS, 2)} mol/L Essigsäure und ${fall.vB} mL ${fmt(fall.cB, 2)} mol/L Natriumacetat. Berechne den pH-Wert dieses Puffers.`,
        given: ["pK<sub>S</sub>(Essigsäure) = 4,76", "Henderson-Hasselbalch: pH = pK<sub>S</sub> + lg(n(Base) / n(Säure))"],
        formulaHint: "pH = pK<sub>S</sub> + lg (n(A⁻) ÷ n(HA))",
        fields: [
          numberField("pH =", ph, "", 2),
          choiceField(
            rng,
            "Was zeichnet einen Puffer aus?",
            "Der pH-Wert bleibt auch bei kleinen Zugaben von Säure oder Base nahezu unverändert.",
            [
              "Der pH-Wert ist unabhängig von der Menge der zugesetzten Säure oder Base.",
              "Ein Puffer hält den pH-Wert nur bei 25 °C konstant.",
            ],
          ),
        ],
        steps: [
          `n(HA) = ${fmt(nS, 1)} mmol, n(A⁻) = ${fmt(nB, 1)} mmol`,
          `pH = 4,76 + lg(${fmt(nB, 1)} ÷ ${fmt(nS, 1)}) = 4,76 ${lgText(round(Math.log10(nB / nS), 2))} = ${fmt(ph, 2)}`,
          `<strong>pH = ${fmt(ph, 2)}</strong>`,
        ],
      };
    }
    const fall = rng.pick(PUFFERSTOERUNG);
    const nS = round((fall.vS / 1000) * fall.cS * 1000, 1);
    const nB = round((fall.vB / 1000) * fall.cB * 1000, 1);
    const nZug = round((fall.vZug / 1000) * fall.cZug * 1000, 1);
    const nachS = fall.stoerung === "säure" ? nS + nZug : nS - nZug;
    const nachB = fall.stoerung === "säure" ? nB - nZug : nB + nZug;
    const ph = round(pufferPh(4.76, nachS, nachB), 2);
    const zugText =
      fall.stoerung === "säure"
        ? `${fall.vZug} mL ${fmt(fall.cZug, 1)} mol/L Salzsäure`
        : `${fall.vZug} mL ${fmt(fall.cZug, 1)} mol/L Natronlauge`;
    return {
      prompt:
        "Ein Puffer aus " +
        `${fall.vS} mL ${fmt(fall.cS, 2)} mol/L Essigsäure und ${fall.vB} mL ${fmt(fall.cB, 2)} mol/L Natriumacetat wird mit ${zugText} versetzt. Berechne den pH-Wert nach der Zugabe.`,
      given: [
        "pK<sub>S</sub>(Essigsäure) = 4,76",
        `n(HA) = ${fmt(nS, 1)} mmol, n(A⁻) = ${fmt(nB, 1)} mmol`,
        `Zugabe: ${fmt(nZug, 1)} mmol ${fall.stoerung === "säure" ? "HCl" : "NaOH"}`,
      ],
      formulaHint:
        "Die zugegebene Säure bindet A⁻ zu HA, die zugegebene Base bindet HA zu A⁻; danach Henderson-Hasselbalch.",
      fields: [
        numberField("pH nach der Zugabe =", ph, "", 2),
        choiceField(
          rng,
          "Warum bleibt der pH-Wert fast gleich?",
          "Der Puffer enthält beide Seiten des Gleichgewichts, die die zugesetzten Teilchen abfangen.",
          [
            "Die Zugabe verdünnt den Puffer so stark, dass sich der pH-Wert nicht ändert.",
            "Der pH-Wert ist bei Puffern von der Temperatur unabhängig.",
          ],
        ),
      ],
      steps: [
        `n(HA) = ${fmt(nS, 1)} mmol, n(A⁻) = ${fmt(nB, 1)} mmol`,
        fall.stoerung === "säure"
          ? `HCl bindet A⁻: n(A⁻) = ${fmt(nB, 1)} − ${fmt(nZug, 1)} = ${fmt(nachB, 1)} mmol, n(HA) = ${fmt(nS, 1)} + ${fmt(nZug, 1)} = ${fmt(nachS, 1)} mmol`
          : `NaOH bindet HA: n(HA) = ${fmt(nS, 1)} − ${fmt(nZug, 1)} = ${fmt(nachS, 1)} mmol, n(A⁻) = ${fmt(nB, 1)} + ${fmt(nZug, 1)} = ${fmt(nachB, 1)} mmol`,
        `pH = 4,76 + lg(${fmt(nachB, 1)} ÷ ${fmt(nachS, 1)}) = 4,76 ${lgText(round(Math.log10(nachB / nachS), 2))} = ${fmt(ph, 2)}`,
        `<strong>pH = ${fmt(ph, 2)}</strong>`,
      ],
    };
  },
);
