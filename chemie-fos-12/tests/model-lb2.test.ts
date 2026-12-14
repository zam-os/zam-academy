import { describe, expect, it } from "vitest";
import {
  LOESEMITTEL,
  LOESTOFFE,
  loeslichkeitsStufe,
  molekuel,
  wechselwirkung,
  zaehleAtome,
  type Funktionsgruppe,
} from "../src/chemistry/model-lb2";
import {
  loeslichkeitAufgabe,
  nomenklaturAufgabe,
  veresterungAufgabe,
} from "../src/exercises/gen-lb2";
import { createRng, seedFrom } from "../src/exercises/rng";

const GRUPPEN: Funktionsgruppe[] = [
  "alkohol",
  "aldehyd",
  "keton",
  "carbonsaeure",
  "ester",
  "halogen",
];

/** Wechselwirkung zwischen einem Lösungsmittel und einem gelösten Stoff des Modells. */
function paar(loesemittel: string, loestoff: string): string {
  const l = LOESEMITTEL.find((eintrag) => eintrag.name === loesemittel);
  const s = LOESTOFFE.find((eintrag) => eintrag.name === loestoff);
  if (!l || !s) throw new Error(`Unbekanntes Paar: ${loesemittel} / ${loestoff}`);
  return wechselwirkung(l, s).typ;
}

describe("Summenformeln des Lernbereichs 2", () => {
  it("liest mehrstellige Subskripte als Zahl", () => {
    expect(zaehleAtome("C₂H₆O")).toEqual({ C: 2, H: 6, O: 1 });
    expect(zaehleAtome("C₄H₁₀O")).toEqual({ C: 4, H: 10, O: 1 });
    expect(zaehleAtome("C₅H₁₀O₂")).toEqual({ C: 5, H: 10, O: 2 });
    expect(zaehleAtome("CH₃OH")).toEqual({ C: 1, H: 4, O: 1 });
    expect(zaehleAtome("C₆H₅COOH")).toEqual({ C: 7, H: 6, O: 2 });
    expect(zaehleAtome("C₂H₅Cl")).toEqual({ C: 2, H: 5, Cl: 1 });
  });

  it("gibt für eine nicht hinterlegte Kettenlänge kein falsches Keton aus", () => {
    expect(molekuel(4, "keton", 2).name).toBe("Butan-2-on");
    expect(molekuel(4, "keton", 3).name).toBe("Butan-2-on");
    expect(molekuel(5, "keton", 2).gueltig).toBe(false);
  });

  it("gibt für jedes Molekül des Modells die Atome seiner Summenformel an", () => {
    let geprueft = 0;
    for (const gruppe of GRUPPEN) {
      for (let kette = 2; kette <= 4; kette += 1) {
        for (let position = 1; position <= 4; position += 1) {
          const m = molekuel(kette, gruppe, position);
          if (!m.gueltig) continue;
          geprueft += 1;
          expect(m.atome, m.name).toEqual(zaehleAtome(m.formel));
          // Gesättigte Kette oder genau eine Doppelbindung: 2·C + 2 − H − Cl ist 0 oder 2.
          const c = m.atome.C ?? 0;
          const h = m.atome.H ?? 0;
          const cl = m.atome.Cl ?? 0;
          expect([0, 2], `${m.name} ${m.formel}`).toContain(2 * c + 2 - h - cl);
        }
      }
    }
    expect(geprueft).toBeGreaterThan(15);
  });
});

describe("Löslichkeit und Wechselwirkungen", () => {
  it("gibt Ethanol und Ethansäure in Hexan als beliebig mischbar an", () => {
    expect(loeslichkeitsStufe("Ethanol", "Hexan")).toBe(4);
    expect(loeslichkeitsStufe("Ethansäure", "Hexan")).toBe(4);
  });

  it("hält die übrigen Stufen des Modells fest", () => {
    expect(loeslichkeitsStufe("Öl (Triglycerid)", "Wasser")).toBe(0);
    expect(loeslichkeitsStufe("Öl (Triglycerid)", "Hexan")).toBe(4);
    expect(loeslichkeitsStufe("Öl (Triglycerid)", "Ethanol")).toBe(1);
    expect(loeslichkeitsStufe("Iod", "Wasser")).toBe(0);
    expect(loeslichkeitsStufe("Iod", "Hexan")).toBe(3);
    expect(loeslichkeitsStufe("Benzoesäure", "Wasser")).toBe(1);
    expect(loeslichkeitsStufe("Benzoesäure", "Hexan")).toBe(1);
    expect(loeslichkeitsStufe("Benzoesäure", "Ethanol")).toBe(3);
    expect(loeslichkeitsStufe("Benzoesäure", "Propanon")).toBe(3);
  });

  it("nennt die Wechselwirkung, die zum Bau der beiden Moleküle passt", () => {
    expect(paar("Hexan", "Öl (Triglycerid)")).toBe("London-Kräfte");
    expect(paar("Wasser", "Ethanol")).toBe("Wasserstoffbrücken");
    expect(paar("Ethanol", "Benzoesäure")).toBe("Wasserstoffbrücken");
    // Propanon bietet kein H-Atom an O, N oder F an, nimmt aber mit dem
    // Carbonyl-Sauerstoff eine Wasserstoffbrücke des gelösten Stoffes an.
    expect(paar("Propanon", "Benzoesäure")).toBe("Wasserstoffbrücken");
    expect(paar("Propanon", "Ethanol")).toBe("Wasserstoffbrücken");
    // Dichlormethan hat weder ein H-Atom noch ein freies Elektronenpaar an O, N oder F.
    expect(paar("Dichlormethan", "Ethanol")).toBe("Dipol-Dipol-Kräfte");
    expect(paar("Wasser", "Öl (Triglycerid)")).toBe("Dipol-induzierter Dipol");
    expect(paar("Hexan", "Ethanol")).toBe("Dipol-induzierter Dipol");
  });
});

describe("Aufgaben des Lernbereichs 2", () => {
  it("bestimmt den Namen im Transfer für Ester und Halogenkohlenwasserstoff", () => {
    for (let seed = 0; seed < 200; seed += 1) {
      const task = nomenklaturAufgabe.make(createRng(seedFrom(`nomenklatur:${seed}`)), 2);
      if (task.prompt.includes("Gruppe Ester")) {
        expect(task.prompt).toMatch(/Der Ester entsteht aus Methanol und einer Carbonsäure mit [2-4] C-Atomen\./);
      }
      if (task.prompt.includes("Gruppe Halogenkohlenwasserstoff")) {
        expect(task.prompt).toContain("Das Halogen ist Chlor.");
      }
    }
  });

  it("erwartet in der Nomenklaturaufgabe die H-Zahl der Summenformel", () => {
    let butanole = 0;
    for (let seed = 0; seed < 200; seed += 1) {
      for (const level of [1, 2] as const) {
        const task = nomenklaturAufgabe.make(createRng(seedFrom(`nomenklatur:${seed}:${level}`)), level);
        const name = task.fields[0];
        const hAtome = task.fields[1];
        if (name.kind !== "choice" || hAtome.kind !== "number") throw new Error("unerwartete Felder");
        const richtig = name.options[name.correctIndex];
        if (richtig === "Butan-1-ol" || richtig === "Butan-2-ol") {
          butanole += 1;
          expect(hAtome.answer, task.prompt).toBe(10);
        }
      }
    }
    expect(butanole).toBeGreaterThan(0);
  });

  it("verrät im Transfer die Wechselwirkung nicht und im Level 1 die Stoffmenge nicht", () => {
    for (let seed = 0; seed < 120; seed += 1) {
      const transfer = loeslichkeitAufgabe.make(createRng(seedFrom(`loeslichkeit:${seed}`)), 2);
      for (const text of [transfer.prompt, ...transfer.given]) {
        expect(text, `seed ${seed}`).not.toMatch(/London|Wasserstoffbrücken|Dipol/);
      }
      const gefuehrt = veresterungAufgabe.make(createRng(seedFrom(`veresterung:${seed}`)), 1);
      expect(gefuehrt.prompt, `seed ${seed}`).not.toContain("1,00 mol");
    }
  });
});
