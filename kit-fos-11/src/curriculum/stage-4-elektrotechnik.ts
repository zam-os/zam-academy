import { fmt, round } from "../exercises/format";
import {
  dimensionierungLab,
  elektroSystemLab,
  knotenLab,
  reihenParallelLab,
} from "../lab/labs-4-elektrotechnik";
import type { ExerciseGenerator, ExerciseTask, Stage } from "../model/types";
import {
  cases,
  cc,
  explain,
  lesson,
  numberField,
  task,
  textField,
  withSlips,
} from "./helpers";

const id = "elektrotechnik";
const module = "4";

/** Typed slip entries for withSlips: a wrong value and the hint to it. */
function slips(...entries: Array<[number, string]>): Array<[number, string]> {
  return entries;
}

/** A number as German school notation: decimal comma, space as thousands separator. */
function zahl(value: number, digits = 0): string {
  return fmt(value, digits).replace(/\./g, " ");
}

// ─── Generatoren: Reihen- und Parallelschaltung ───────────────────────────

/** Series cases: u in V, r1 and r2 in Ω; the current in mA follows exactly. */
const REIHEN_FAELLE = [
  { u: 12, r1: 120, r2: 120 },
  { u: 12, r1: 100, r2: 200 },
  { u: 12, r1: 200, r2: 400 },
  { u: 6, r1: 100, r2: 200 },
  { u: 9, r1: 100, r2: 260 },
  { u: 24, r1: 240, r2: 240 },
  { u: 24, r1: 400, r2: 800 },
  { u: 3, r1: 100, r2: 200 },
  { u: 12, r1: 150, r2: 450 },
  { u: 6, r1: 60, r2: 240 },
  { u: 12, r1: 300, r2: 300 },
];

/** Parallel cases: u in V, r1 and r2 in Ω; the currents in mA follow exactly. */
const PARALLEL_FAELLE = [
  { u: 12, r1: 120, r2: 120 },
  { u: 12, r1: 100, r2: 200 },
  { u: 6, r1: 100, r2: 100 },
  { u: 24, r1: 240, r2: 240 },
  { u: 12, r1: 150, r2: 300 },
  { u: 12, r1: 100, r2: 300 },
  { u: 6, r1: 50, r2: 150 },
  { u: 24, r1: 100, r2: 100 },
  { u: 3, r1: 100, r2: 100 },
  { u: 12, r1: 200, r2: 200 },
  { u: 6, r1: 120, r2: 240 },
  { u: 12, r1: 240, r2: 480 },
];

const reihenStrom: ExerciseGenerator = {
  id: "reihen-strom",
  make(rng, level): ExerciseTask {
    if (level === 1) {
      const fall = rng.pick(REIHEN_FAELLE);
      const rges = fall.r1 + fall.r2;
      const strom = round((fall.u / rges) * 1000, 1);
      const u1 = round((strom / 1000) * fall.r1, 2);
      const parallel = round((fall.u / ((fall.r1 * fall.r2) / rges)) * 1000, 1);
      return task({
        prompt: `Führe die Rechnung Schritt für Schritt aus: R1 = ${zahl(fall.r1)} Ω und R2 = ${zahl(
          fall.r2,
        )} Ω sind in Reihe an ${zahl(fall.u, 1)} V angeschlossen. Trage den Gesamtstrom in Milliampere und die Spannung an R1 in Volt ein.`,
        given: [
          `R1 = ${zahl(fall.r1)} Ω`,
          `R2 = ${zahl(fall.r2)} Ω`,
          `U = ${zahl(fall.u, 1)} V`,
          "Schaltung: Reihenschaltung",
        ],
        hint: "In der Reihenschaltung gilt R<sub>ges</sub> = R1 + R2. Der Strom ist durch alle Bauteile gleich: I = U / R<sub>ges</sub>.",
        steps: [
          `R<sub>ges</sub> = ${zahl(fall.r1)} Ω + ${zahl(fall.r2)} Ω = ${zahl(rges)} Ω`,
          `I = U / R<sub>ges</sub> = ${zahl(fall.u, 1)} V / ${zahl(rges)} Ω = ${zahl(strom, 1)} mA`,
          `U1 = R1 · I = ${zahl(fall.r1)} Ω · ${zahl(strom / 1000, 3)} A = ${zahl(u1, 2)} V`,
          `Kontrolle: U2 = ${zahl(fall.u, 1)} V − ${zahl(u1, 2)} V = ${zahl(round(fall.u - u1, 2), 2)} V`,
        ],
        result: `I = ${zahl(strom, 1)} mA und U1 = ${zahl(u1, 2)} V`,
        fields: [
          withSlips(numberField("Gesamtstrom", strom, "mA", 1), ...slips(
            [parallel, "Das ist der Strom bei Parallelschaltung. In der Reihe fließt der Strom durch alle Bauteile."],
            [strom / 1000, "Du hast den Strom in Ampere eingetragen. Die Aufgabe verlangt Milliampere: 1 A = 1000 mA."],
            [round((fall.u / fall.r1) * 1000, 1), "Das ist der Strom durch R1 allein, wenn R2 nicht angeschlossen wäre."],
          )),
          withSlips(numberField("Spannung an R1", u1, "V", 1), ...slips(
            [round(fall.u - u1, 2), "Das ist die Spannung an R2. U1 gehört zu R1."],
            [fall.u, "Das ist die ganze Quellenspannung. In der Reihenschaltung fällt an R1 nur ein Teil davon ab."],
            [strom, "Du hast den Strom mit dem Widerstand multipliziert. Für die Spannung brauchst du den Strom in Ampere."],
          )),
        ],
      });
    }
    const fall = rng.pick(PARALLEL_FAELLE);
    const i1 = round((fall.u / fall.r1) * 1000, 1);
    const i2 = round((fall.u / fall.r2) * 1000, 1);
    const iges = round(i1 + i2, 1);
    const reihe = round((fall.u / (fall.r1 + fall.r2)) * 1000, 1);
    return task({
      prompt: `Transfer: Zwei Widerstände sind jetzt parallel an eine Quelle angeschlossen. Bestimme den Gesamtstrom und den Strom im Zweig R1.`,
      given: [
        `R1 = ${zahl(fall.r1)} Ω`,
        `R2 = ${zahl(fall.r2)} Ω`,
        `U = ${zahl(fall.u, 1)} V`,
        "Schaltung: Parallelschaltung",
      ],
      hint: "In der Parallelschaltung liegt an jedem Zweig die ganze Spannung an. Die Zweigströme addieren sich zum Gesamtstrom.",
      steps: [
        `I1 = U / R1 = ${zahl(fall.u, 1)} V / ${zahl(fall.r1)} Ω = ${zahl(i1, 1)} mA`,
        `I2 = U / R2 = ${zahl(fall.u, 1)} V / ${zahl(fall.r2)} Ω = ${zahl(i2, 1)} mA`,
        `I ges = I1 + I2 = ${zahl(i1, 1)} mA + ${zahl(i2, 1)} mA = ${zahl(iges, 1)} mA`,
      ],
      result: `I ges = ${zahl(iges, 1)} mA und I1 = ${zahl(i1, 1)} mA`,
      fields: [
        withSlips(numberField("Gesamtstrom", iges, "mA", 1), ...slips(
          [reihe, "Das ist der Strom der Reihenschaltung. Bei parallelen Zweigen kommt der Strom in jedem Zweig dazu."],
          [i1, "Das ist nur der Strom im Zweig R1. Der Gesamtstrom ist die Summe beider Zweige."],
          [iges / 1000, "Du hast den Strom in Ampere eingetragen. Die Aufgabe verlangt Milliampere."],
        )),
        withSlips(numberField("Strom in R1", i1, "mA", 1), ...slips(
          [iges, "Das ist der Gesamtstrom. Im Zweig R1 fließt nur ein Teil davon."],
          [reihe, "Das ist der Strom der Reihenschaltung. Hier liegt die ganze Spannung an R1."],
          [i1 / 1000, "Du hast den Strom in Ampere eingetragen. Die Aufgabe verlangt Milliampere."],
        )),
      ],
    });
  },
};

const reihenParallelMerkmale = cases(
  "reihen-parallel-merkmale",
  [
    cc(
      "Was fließt in einer Reihenschaltung durch alle Bauteile?",
      "derselbe Strom",
      ["je ein eigener Strom", "gar kein Strom"],
      "Der Strom hat in der Reihenschaltung nur einen Weg, deshalb ist er überall gleich.",
      "Wie viele Wege hat der Strom in dieser Schaltung?",
    ),
    cc(
      "Wie werden zwei Widerstände in Reihe geschaltet?",
      "hintereinander in einer Leitung",
      ["nebeneinander an zwei Punkten", "über eine gemeinsame Klemmstelle"],
      "In der Reihenschaltung liegen die Bauteile hintereinander, der Strom muss an jedem Widerstand vorbei.",
      "Wo muss der Strom in der Reihenschaltung vorbei?",
    ),
    cc(
      "Was gilt für die Spannung in einer Reihenschaltung?",
      "Sie teilt sich auf die Widerstände auf",
      ["An allen Teilen liegt die ganze Spannung", "Die Spannung ist überall null"],
      "Die Spannungen an den Bauteilen addieren sich zur Quellenspannung, sie teilt sich also auf.",
      "Addieren sich die Spannungen oder liegen sie überall voll an?",
    ),
  ],
  [
    cc(
      "Mehrere Geräte sollen unabhängig voneinander an derselben Steckdose mit 230 V hängen. Welche Schaltung braucht man?",
      "Parallelschaltung",
      ["Reihenschaltung", "Eine Reihenschaltung mit Vorwiderstand"],
      "Jedes Gerät braucht die volle Netzspannung. Das gelingt nur, wenn die Geräte parallel geschaltet sind.",
      "Wie viel Spannung braucht jedes Gerät?",
    ),
    cc(
      "Ein Bauteil soll den Strom begrenzen, das zweite Bauteil dahinter soll vor zu viel Strom geschützt werden. Welche Anordnung passt?",
      "Reihenschaltung",
      ["Parallelschaltung", "Beide Bauteile nebeneinander"],
      "Nur in der Reihenschaltung fließt durch beide Bauteile derselbe Strom, nur so wirkt der Strombegrenzer auf das zweite Bauteil.",
      "Muss durch beide Bauteile derselbe Strom fließen?",
    ),
    cc(
      "Zwei Glühlampen mit je 60 W werden an 230 V angeschlossen und sollen beide gleich hell leuchten. Wie werden sie geschaltet?",
      "parallel",
      ["in Reihe", "mit einem Vorwiderstand in Reihe"],
      "Nur parallel bekommt jede Lampe die vollen 230 V. In Reihe läge an jeder Lampe nur die Hälfte der Spannung.",
      "Wie viel Spannung braucht jede Lampe, damit sie normal hell leuchtet?",
    ),
  ],
);

// ─── Generatoren: Knoten- und Maschenregel ───────────────────────────────

/** Mesh cases: u in V, r1 and r2 in Ω, the current in mA; r3 is unknown. */
const MASCHEN_FAELLE = [
  { u: 24, r1: 100, r2: 200, i: 40 },
  { u: 12, r1: 100, r2: 200, i: 20 },
  { u: 20, r1: 200, r2: 400, i: 20 },
  { u: 24, r1: 200, r2: 400, i: 30 },
  { u: 12, r1: 50, r2: 150, i: 40 },
  { u: 24, r1: 100, r2: 100, i: 60 },
  { u: 6, r1: 100, r2: 100, i: 20 },
  { u: 18, r1: 200, r2: 200, i: 30 },
  { u: 24, r1: 200, r2: 200, i: 40 },
  { u: 9, r1: 100, r2: 100, i: 30 },
];

/** Node cases: u in V, three resistances in Ω; the current in mA and the node voltage in V. */
const KNOTEN_FAELLE = [
  { u: 24, r1: 50, r2: 200, r3: 600 },
  { u: 12, r1: 50, r2: 200, r3: 600 },
  { u: 12, r1: 150, r2: 200, r3: 600 },
  { u: 6, r1: 50, r2: 200, r3: 600 },
  { u: 24, r1: 200, r2: 300, r3: 600 },
  { u: 12, r1: 100, r2: 300, r3: 600 },
  { u: 6, r1: 100, r2: 300, r3: 600 },
  { u: 24, r1: 400, r2: 300, r3: 600 },
  { u: 12, r1: 200, r2: 300, r3: 600 },
  { u: 6, r1: 200, r2: 300, r3: 600 },
];

const maschenKnotenRechnung: ExerciseGenerator = {
  id: "maschen-knoten-rechnung",
  make(rng, level): ExerciseTask {
    if (level === 1) {
      const fall = rng.pick(MASCHEN_FAELLE);
      const u1 = round((fall.i / 1000) * fall.r1, 2);
      const u2 = round((fall.i / 1000) * fall.r2, 2);
      const u3 = round(fall.u - u1 - u2, 2);
      const r3 = round(u3 / (fall.i / 1000), 0);
      const gesamt = round(fall.u / (fall.i / 1000), 0);
      return task({
        prompt: `Rechne mit der Maschenregel: Drei Widerstände liegen in Reihe an einer Quelle, der dritte ist unbekannt. Bestimme den Widerstand R3.`,
        given: [
          `U = ${zahl(fall.u, 1)} V`,
          `R1 = ${zahl(fall.r1)} Ω`,
          `R2 = ${zahl(fall.r2)} Ω`,
          `I = ${zahl(fall.i, 1)} mA`,
          "Schaltung: Reihenschaltung, gesucht ist R3",
        ],
        hint: "Maschenregel: U = U1 + U2 + U3. Bestimme zuerst die Spannungen an R1 und R2 mit U = R · I, dann die Restspannung an R3.",
        steps: [
          `U1 = R1 · I = ${zahl(fall.r1)} Ω · ${zahl(fall.i / 1000, 3)} A = ${zahl(u1, 2)} V`,
          `U2 = R2 · I = ${zahl(fall.r2)} Ω · ${zahl(fall.i / 1000, 3)} A = ${zahl(u2, 2)} V`,
          `U3 = U − U1 − U2 = ${zahl(fall.u, 1)} V − ${zahl(u1, 2)} V − ${zahl(u2, 2)} V = ${zahl(u3, 2)} V`,
          `R3 = U3 / I = ${zahl(u3, 2)} V / ${zahl(fall.i / 1000, 3)} A = ${zahl(r3)} Ω`,
        ],
        result: `R3 = ${zahl(r3)} Ω`,
        fields: [
          withSlips(numberField("Widerstand R3", r3, "Ω", 0), ...slips(
            [gesamt, "Das ist der Widerstand der ganzen Kette. Gesucht ist nur der dritte Widerstand."],
            [u3, "Das ist die Spannung an R3. Die Spannung musst du noch durch den Strom teilen."],
            [round(gesamt - fall.r1, 0), "Du hast R2 nicht abgezogen. Ziehe jeden Widerstand genau einmal ab."],
            [fall.i, "Das ist der Strom in der Schaltung, nicht der Widerstand."],
          )),
        ],
      });
    }
    const fall = rng.pick(KNOTEN_FAELLE);
    const r23 = round((fall.r2 * fall.r3) / (fall.r2 + fall.r3), 2);
    const strom = round((fall.u / (fall.r1 + r23)) * 1000, 1);
    const um = round((strom / 1000) * r23, 2);
    const i2 = round((um / fall.r2) * 1000, 1);
    const i3 = round((um / fall.r3) * 1000, 1);
    const reihe = round((fall.u / (fall.r1 + fall.r2 + fall.r3)) * 1000, 1);
    return task({
      prompt: `Transfer: Eine Quelle speist über einen Widerstand zwei parallele Zweige. Bestimme den Gesamtstrom und die Spannung am Knoten, an dem sich der Strom teilt.`,
      given: [
        `U = ${zahl(fall.u, 1)} V`,
        `R1 = ${zahl(fall.r1)} Ω`,
        `R2 = ${zahl(fall.r2)} Ω`,
        `R3 = ${zahl(fall.r3)} Ω`,
        "R1 speist die Zweige R2 und R3, gesucht sind I gesamt und die Spannung am Knoten",
      ],
      hint: "Fasse R2 und R3 zu einem Ersatzwiderstand zusammen. Dann gilt die Reihenschaltung für R1 und den Ersatzwiderstand; die Spannung am Knoten ist die am Ersatzwiderstand.",
      steps: [
        `R23 = R2 · R3 / (R2 + R3) = ${zahl(fall.r2)} Ω · ${zahl(fall.r3)} Ω / ${zahl(
          fall.r2 + fall.r3,
        )} Ω = ${zahl(r23, 2)} Ω`,
        `I ges = U / (R1 + R23) = ${zahl(fall.u, 1)} V / (${zahl(fall.r1)} Ω + ${zahl(r23, 2)} Ω) = ${zahl(
          strom,
          1,
        )} mA`,
        `U Knoten = R23 · I ges = ${zahl(r23, 2)} Ω · ${zahl(strom / 1000, 3)} A = ${zahl(um, 2)} V`,
        `Knotenregel zur Probe: I2 = ${zahl(i2, 1)} mA und I3 = ${zahl(i3, 1)} mA ergeben zusammen ${zahl(
          round(i2 + i3, 1),
          1,
        )} mA`,
      ],
      result: `I ges = ${zahl(strom, 1)} mA und U Knoten = ${zahl(um, 2)} V`,
      fields: [
        withSlips(numberField("Gesamtstrom", strom, "mA", 1), ...slips(
          [reihe, "Du hast alle Widerstände in Reihe gerechnet. R2 und R3 liegen parallel zueinander."],
          [i2, "Das ist der Strom im Zweig R2. Der Gesamtstrom ist die Summe beider Zweige."],
          [strom / 1000, "Du hast den Strom in Ampere eingetragen. Die Aufgabe verlangt Milliampere."],
        )),
        withSlips(numberField("Spannung am Knoten", um, "V", 2), ...slips(
          [fall.u, "Das ist die Quellenspannung. Am Knoten fällt nur der Teil ab, der hinter R1 liegt."],
          [round((strom / 1000) * fall.r1, 2), "Das ist die Spannung am Einspeiswiderstand R1, nicht die am Knoten."],
          [fall.u / 2, "Das ist die Hälfte der Quellenspannung. Der Abfall hinter R1 hängt vom Ersatzwiderstand ab."],
        )),
      ],
    });
  },
};

const knotenMascheZuordnung = cases(
  "knoten-masche-zuordnung",
  [
    cc(
      "An einem Knoten fließen zwei Ströme hinein und ein Strom heraus. Was gilt?",
      "Der herausfließende Strom ist so groß wie die Summe der hineinfließenden",
      ["Der herausfließende Strom ist der kleinste der drei", "Jeder Knoten verbraucht einen Teil des Stroms"],
      "Nach der Knotenregel wird an einem Knoten kein Strom gebildet oder vernichtet.",
      "Wie viele Ströme treffen sich am Knoten?",
    ),
    cc(
      "Welche Gleichung beschreibt die Maschenregel?",
      "U ges = U1 + U2 + U3",
      ["I ges = I1 + I2 + I3", "U1 = U2 + U3 + U ges"],
      "In jeder geschlossenen Masche ist die Summe der Spannungen null, mit Vorzeichen nach der Durchlaufrichtung.",
      "Läuft man eine Masche ab, was addiert man?",
    ),
    cc(
      "Wann brauchst du die Knotenregel?",
      "Wenn sich der Strom auf mehrere Wege aufteilt",
      ["Wenn nur ein Widerstand in der Schaltung ist", "Wenn nur die Spannung gesucht ist"],
      "Sobald sich der Strom teilt, entstehen Knoten, an denen die Ströme bilanziert werden müssen.",
      "Was passiert an einer Verzweigung mit dem Strom?",
    ),
  ],
  [
    cc(
      "Ein Bauteil liegt an 5 V, ein zweites an 7 V, die Quelle liefert 12 V. Welche Regel nutzt du?",
      "Maschenregel",
      ["Knotenregel", "Ohmsches Gesetz"],
      "Die Spannungen längs des Weges von der Quelle addieren sich: 5 V + 7 V = 12 V. Das ist die Maschenregel.",
      "Was wird hier addiert: Spannungen oder Ströme?",
    ),
    cc(
      "In einen Knoten fließen 0,4 A und 0,25 A hinein, heraus fließt ein Strom. Was gilt?",
      "Der herausfließende Strom beträgt 0,65 A",
      ["Der herausfließende Strom beträgt 0,15 A", "Der herausfließende Strom beträgt 0,4 A"],
      "Die Knotenregel verlangt die Summe: 0,4 A + 0,25 A = 0,65 A. Ein Knoten speichert keinen Strom.",
      "Addiere die hineinfließenden Ströme.",
    ),
    cc(
      "Ein Ladegerät speist zwei Verbraucher über getrennte Abzweige. Welches Gesetz prüfst du zuerst?",
      "Knotenregel",
      ["Maschenregel", "Wärmebilanz"],
      "An der Verzweigung muss der Gesamtstrom gleich der Summe der Zweigströme sein.",
      "Was muss an der Verzweigung gelten?",
    ),
  ],
);

// ─── Generatoren: Dimensionierung ─────────────────────────────────────────

/** Dimensioning cases for a small LED: u and uled in V, the current in mA. */
const LED_FAELLE = [
  { u: 12, uled: 2, i: 20 },
  { u: 9, uled: 2, i: 10 },
  { u: 24, uled: 2, i: 20 },
  { u: 12, uled: 2, i: 10 },
  { u: 6, uled: 1.8, i: 20 },
  { u: 12, uled: 3, i: 20 },
  { u: 12, uled: 2.2, i: 10 },
  { u: 24, uled: 3, i: 20 },
  { u: 6, uled: 2, i: 20 },
  { u: 15, uled: 3, i: 15 },
];

/** Transfer cases: a device that needs its own voltage, current given in mA. */
const GERAET_FAELLE = [
  { u: 24, uled: 5, i: 500 },
  { u: 12, uled: 3, i: 500 },
  { u: 24, uled: 12, i: 250 },
  { u: 24, uled: 5, i: 250 },
  { u: 12, uled: 4, i: 1000 },
  { u: 12, uled: 2, i: 1000 },
  { u: 24, uled: 3, i: 1000 },
  { u: 6, uled: 1.5, i: 500 },
  { u: 24, uled: 12, i: 500 },
  { u: 12, uled: 5, i: 250 },
];

const vorwiderstandRechnung: ExerciseGenerator = {
  id: "vorwiderstand-rechnung",
  make(rng, level): ExerciseTask {
    if (level === 1) {
      const fall = rng.pick(LED_FAELLE);
      const uv = round(fall.u - fall.uled, 2);
      const r = round(uv / (fall.i / 1000), 0);
      const p = round(uv * fall.i, 0);
      return task({
        prompt: `Führe die Dimensionierung durch: Eine LED braucht ${zahl(fall.uled, 1)} V und ${zahl(
          fall.i,
        )} mA an einer Quelle mit ${zahl(fall.u, 1)} V. Bestimme den nötigen Vorwiderstand in Ohm und die Leistung, die er abgeben muss, in Milliwatt.`,
        given: [
          `Betriebsspannung U = ${zahl(fall.u, 1)} V`,
          `Spannung an der LED = ${zahl(fall.uled, 1)} V`,
          `Strom durch die LED = ${zahl(fall.i)} mA`,
        ],
        hint: "Am Vorwiderstand fällt die Restspannung ab: U R = U − U LED. Mit dem Ohmschen Gesetz folgt R = U R / I.",
        steps: [
          `U R = U − U LED = ${zahl(fall.u, 1)} V − ${zahl(fall.uled, 1)} V = ${zahl(uv, 2)} V`,
          `R = U R / I = ${zahl(uv, 2)} V / ${zahl(fall.i / 1000, 3)} A = ${zahl(r)} Ω`,
          `P = U R · I = ${zahl(uv, 2)} V · ${zahl(fall.i / 1000, 3)} A = ${zahl(p)} mW`,
        ],
        result: `R = ${zahl(r)} Ω und P = ${zahl(p)} mW`,
        fields: [
          withSlips(numberField("Vorwiderstand", r, "Ω", 0), ...slips(
            [round(fall.u / (fall.i / 1000), 0), "Du hast die ganze Quellenspannung verwendet. An der LED fällt Spannung ab."],
            [round((fall.u + fall.uled) / (fall.i / 1000), 0), "Du hast die Spannungen addiert statt subtrahiert. Am Vorwiderstand liegt nur die Restspannung an."],
            [fall.u, "Das ist die Spannung, kein Widerstand."],
          )),
          withSlips(numberField("Leistung am Widerstand", p, "mW", 0), ...slips(
            [round(fall.u * fall.i, 0), "Das ist die Leistung der ganzen Quelle. Am Vorwiderstand liegt nur die Restspannung an."],
            [round(fall.uled * fall.i, 0), "Das ist die Leistung an der LED, nicht am Vorwiderstand."],
            [round((fall.u * fall.u) / r, 0), "Du hast die ganze Quellenspannung gerechnet. Am Vorwiderstand liegt nur die Restspannung."],
          )),
        ],
      });
    }
    const fall = rng.pick(GERAET_FAELLE);
    const uv = round(fall.u - fall.uled, 2);
    const r = round(uv / (fall.i / 1000), 0);
    const p = round(uv * (fall.i / 1000), 2);
    return task({
      prompt: `Transfer: Ein Gerät wird an ${zahl(fall.u, 1)} V betrieben und nimmt ${zahl(
        fall.i,
      )} mA auf; an der Baugruppe selbst liegen dabei ${zahl(fall.uled, 1)} V an. Bestimme den nötigen Vorwiderstand in Ohm und die Verlustleistung in Watt.`,
      given: [
        `Betriebsspannung U = ${zahl(fall.u, 1)} V`,
        `Spannung an der Baugruppe = ${zahl(fall.uled, 1)} V`,
        `Strom durch die Baugruppe = ${zahl(fall.i)} mA`,
      ],
      hint: "Die Spannung am Vorwiderstand ist die Betriebsspannung abzüglich der Spannung an der Baugruppe. Danach Ohm und die Leistung P = U · I.",
      steps: [
        `U R = U − U Baugruppe = ${zahl(fall.u, 1)} V − ${zahl(fall.uled, 1)} V = ${zahl(uv, 2)} V`,
        `R = U R / I = ${zahl(uv, 2)} V / ${zahl(fall.i / 1000, 3)} A = ${zahl(r)} Ω`,
        `P = U R · I = ${zahl(uv, 2)} V · ${zahl(fall.i / 1000, 3)} A = ${zahl(p, 2)} W`,
      ],
      result: `R = ${zahl(r)} Ω und P = ${zahl(p, 2)} W`,
      fields: [
        withSlips(numberField("Vorwiderstand", r, "Ω", 0), ...slips(
          [round(fall.u / (fall.i / 1000), 0), "Du hast die ganze Betriebsspannung verwendet. An der Baugruppe fällt Spannung ab."],
          [round((fall.u + fall.uled) / (fall.i / 1000), 0), "Du hast die Spannungen addiert statt subtrahiert. Am Vorwiderstand liegt nur die Restspannung an."],
          [fall.u, "Das ist die Spannung, kein Widerstand."],
        )),
        withSlips(numberField("Verlustleistung", p, "W", 2), ...slips(
          [round(fall.u * (fall.i / 1000), 2), "Das ist die Leistung der ganzen Quelle. Am Vorwiderstand liegt nur die Restspannung an."],
          [round(fall.uled * (fall.i / 1000), 2), "Das ist die Leistung an der Baugruppe, nicht die Verlustleistung."],
          [round((fall.u * fall.u) / r, 2), "Du hast die ganze Betriebsspannung gerechnet. Am Vorwiderstand liegt nur die Restspannung."],
        )),
      ],
    });
  },
};

const belastbarkeitZuordnung = cases(
  "belastbarkeit-zuordnung",
  [
    cc(
      "Wie heißt die maximale Leistung, die ein Widerstand dauerhaft abgeben darf?",
      "Belastbarkeit",
      ["Widerstandswert", "Nennstrom"],
      "Die Belastbarkeit steht im Datenblatt und wird in Watt angegeben.",
      "In welcher Einheit steht sie im Datenblatt?",
    ),
    cc(
      "Ein Widerstand gibt 0,3 W ab und ist mit 0,25 W belastbar. Was gilt?",
      "Der Widerstand ist überlastet",
      ["Der Widerstand ist im Rahmen", "Der Widerstand ist zu leicht belastet"],
      "0,3 W liegt über der Belastbarkeit von 0,25 W. Der Widerstand wird zu heiß und kann zerstört werden.",
      "Vergleiche die Leistung mit der Belastbarkeit.",
    ),
    cc(
      "Wie berechnest du die Leistung, die in einem Widerstand in Wärme übergeht?",
      "P = U · I",
      ["P = U / I", "P = R · I"],
      "Spannung mal Strom ergibt die elektrische Leistung.",
      "Welche beiden Größen werden multipliziert?",
    ),
  ],
  [
    cc(
      "Ein Bauteil wird mit 12 V und 2 A betrieben. Wie groß ist die aufgenommene Leistung?",
      "24 W",
      ["12 W", "6 W"],
      "P = U · I = 12 V · 2 A = 24 W.",
      "Multipliziere Spannung und Strom.",
    ),
    cc(
      "Ein Widerstand gibt 0,4 W ab und ist mit 0,5 W belastbar. Welche Reserve bleibt?",
      "0,1 W",
      ["0,9 W", "Keine Reserve, er ist überlastet"],
      "Die Reserve ist die Belastbarkeit abzüglich der abgegebenen Leistung: 0,5 W − 0,4 W = 0,1 W.",
      "Ziehe die abgegebene Leistung von der Belastbarkeit ab.",
    ),
    cc(
      "Ein Vorwiderstand in einer Schaltung wird heiß. Welche Ursache passt am ehesten?",
      "Er ist überlastet",
      ["Er hat zu wenig Widerstand", "Die Spannung ist zu niedrig"],
      "Ein heißer Widerstand gibt mehr Leistung ab, als seine Belastbarkeit erlaubt.",
      "Was passiert, wenn die Leistung über der Belastbarkeit liegt?",
    ),
  ],
);

// ─── Generatoren: Entwicklungsstufen und Komponenten ──────────────────────

const entwicklungsstufeZuordnung = cases(
  "entwicklungsstufe-zuordnung",
  [
    cc(
      "Welche Entwicklungsstufe beschreibt eine Anlage, die die Raumtemperatur selbst hält?",
      "Regelung",
      ["Automatisierung", "Handbetrieb"],
      "Die Anlage misst die Temperatur und regelt sie nach. Genau das ist Regelung.",
      "Misst das System selbst oder arbeitet es nur nach Programm?",
    ),
    cc(
      "Was unterscheidet die Regelung von der Automatisierung?",
      "Die Regelung misst den Istwert und führt nach",
      ["Die Regelung läuft schneller", "Die Automatisierung braucht keinen Strom"],
      "Die Automatisierung folgt einem festen Programm, die Regelung hält einen gemessenen Wert auf dem Sollwert.",
      "Woher kennt die Stufe ihren Zielwert?",
    ),
    cc(
      "Welches Beispiel ist ein energieübertragendes System?",
      "Eine Solarstromanlage mit Wechselrichter",
      ["Ein Computer mit Textverarbeitung", "Ein Waschmaschinen-Trockner"],
      "Die Anlage gewinnt Energie, wandelt sie um und überträgt sie ins Netz.",
      "Welches System erzeugt und überträgt Energie?",
    ),
  ],
  [
    cc(
      "Ein Gerät meldet über WLAN seinen Wartungsbedarf an eine App. Welche Stufe ist erreicht?",
      "Vernetzung",
      ["Automatisierung", "Elektrischer Handbetrieb"],
      "Die Geräte tauschen Daten aus und arbeiten im Verbund. Das ist die letzte Stufe.",
      "Werden Daten zwischen Geräten ausgetauscht?",
    ),
    cc(
      "Eine Waschmaschine wählt Waschgang, Temperatur und Schleuderdrehzahl selbst nach einem festen Ablauf. Welche Stufe ist das?",
      "Automatisierung",
      ["Regelung", "Handbetrieb"],
      "Ein festes Programm steuert den Ablauf; gemessen und nachgeführt wird nichts.",
      "Wird nur ein Programm abgearbeitet oder wird nachgeführt?",
    ),
    cc(
      "Ein Heizkessel wird von Hand befeuert und von Hand geregelt. Welche Stufe beschreibt das?",
      "Handbetrieb",
      ["Regelung", "Vernetzung"],
      "Der Mensch führt jeden Schritt selbst aus: das ist der Handbetrieb.",
      "Wer steuert den Ablauf?",
    ),
  ],
);

interface TextFall {
  prompt: string;
  answers: string[];
  placeholder: string;
  hint: string;
  why: string;
  result: string;
  slips: Array<[string, string]>;
}

/** A task that asks for a component: Level 1 guides, Level 2 transfers. */
function textCases(id: string, guided: TextFall[], transfer: TextFall[]): ExerciseGenerator {
  return {
    id,
    make(rng, level): ExerciseTask {
      const item = rng.pick(level === 1 ? guided : transfer);
      return task({
        prompt: level === 1 ? `${item.prompt} Notiere den Fachbegriff.` : item.prompt,
        hint: item.hint,
        steps: [item.why],
        result: item.result,
        fields: [textField("Fachbegriff", item.answers, item.placeholder, item.slips)],
      });
    },
  };
}

const bauteilBenennen = textCases(
  "bauteil-benennen",
  [
    {
      prompt: "Welche Baugruppe einer Waschmaschine misst die Wassertemperatur?",
      answers: ["Temperaturfühler", "Temperaturfuehler", "Temperaturfuhler"],
      placeholder: "z. B. Temperaturfühler",
      hint: "Es geht um die Messung, nicht um die Heizung.",
      why: "Der Temperaturfühler misst die Wassertemperatur und gibt den Istwert an den Mikrocontroller weiter.",
      result: "Temperaturfühler",
      slips: [
        ["Heizelement", "Das Heizelement erzeugt die Wärme. Gemessen wird mit einem Sensor."],
        ["Temperaturregler", "Der Regler vergleicht Ist- und Sollwert. Gemessen wird mit einem Sensor."],
      ],
    },
    {
      prompt: "Welche Baugruppe eines Computers nimmt die Eingaben des Menschen auf?",
      answers: ["Eingabegerät", "Eingabegeräte", "Tastatur"],
      placeholder: "z. B. Eingabegerät",
      hint: "Ohne diese Baugruppe kämen keine Daten in den Rechner.",
      why: "Eingabegeräte wie Tastatur, Maus oder Touchscreen nehmen die Eingaben auf und geben sie an die Steuereinheit weiter.",
      result: "Eingabegerät",
      slips: [
        ["Monitor", "Der Monitor ist die Ausgabe, also ein Aktor."],
        ["Netzteil", "Das Netzteil ist die Energieversorgung."],
      ],
    },
    {
      prompt: "Welche Baugruppe einer Heizungsregelung öffnet und schließt das Heizventil?",
      answers: ["Heizventil", "Stellantrieb", "Heizventil mit Stellantrieb"],
      placeholder: "z. B. Heizventil",
      hint: "Sie setzt den Stellbefehl des Reglers technisch um.",
      why: "Das Heizventil mit Stellantrieb ist der Aktor: Er öffnet und schließt den Weg des Heizwassers nach dem Befehl des Reglers.",
      result: "Heizventil",
      slips: [
        ["Temperaturfühler", "Der Temperaturfühler misst die Temperatur, er stellt sie nicht ein."],
        ["Regelungseinheit", "Die Regelungseinheit gibt den Befehl, sie führt ihn nicht aus."],
      ],
    },
  ],
  [
    {
      prompt: "In einer Waschmaschine: Welches Bauteil bringt das Wasser in Bewegung?",
      answers: ["Pumpe", "Wasserpumpe", "Laundrypumpe"],
      placeholder: "z. B. Pumpe",
      hint: "Es bewegt Flüssigkeit, nicht die Trommel.",
      why: "Die Pumpe befördert das Wasser in die Trommel und wieder heraus. Sie gehört zu den Aktuatoren der Maschine.",
      result: "Pumpe",
      slips: [
        ["Heizelement", "Das Heizelement erwärmt das Wasser, es bewegt es nicht."],
        ["Temperaturfühler", "Der Temperaturfühler misst, er bewegt nichts."],
      ],
    },
    {
      prompt: "In einer Heizungsregelung: Welches Bauteil erzeugt die Wärme für den Heizkreislauf?",
      answers: ["Heizkessel", "Kessel", "Brenner"],
      placeholder: "z. B. Heizkessel",
      hint: "Es gehört zur Energieversorgung des Systems.",
      why: "Der Heizkessel mit Brenner erzeugt die Wärme und gibt sie an den Heizkreislauf weiter.",
      result: "Heizkessel",
      slips: [
        ["Heizventil", "Das Heizventil gibt die Wärme weiter, es erzeugt sie nicht."],
        ["Temperaturfühler", "Der Temperaturfühler misst die Temperatur."],
      ],
    },
    {
      prompt: "In einem Computer: Welches Bauteil führt die Befehle der Software aus?",
      answers: ["Prozessor", "CPU"],
      placeholder: "z. B. Prozessor",
      hint: "Es ist die Steuereinheit des Systems.",
      why: "Der Prozessor (CPU) rechnet die Befehle der Software ab und steuert damit den Ablauf im Rechner.",
      result: "Prozessor",
      slips: [
        ["Arbeitsspeicher", "Der Arbeitsspeicher hält Daten bereit, er rechnet nicht."],
        ["Festplatte", "Die Festplatte speichert Daten, sie rechnet nicht."],
      ],
    },
  ],
);

// ─── Lektionen ────────────────────────────────────────────────────────────

const reihenParallel = lesson(
  id,
  module,
  1,
  {
    id: "kit11-reihen-parallel",
    title: "Reihen- und Parallelschaltung",
    subtitle: "Gesamtwiderstand, Strom- und Spannungsverlauf mit dem Ohmschen Gesetz",
    why: "Jede Schaltung ist aus Reihen- und Parallelschaltungen aufgebaut. Wer den Gesamtwiderstand und die Verteilung von Strom und Spannung rechnen kann, versteht auch, warum eine LED leuchtet und warum eine Sicherung auslöst.",
    html: explain(
      [
        "Ein Gleichstromkreis besteht aus einer Quelle, die eine Spannung U treibt, und aus Verbrauchern. Für jeden Widerstand gilt das Ohmsche Gesetz U = R · I: Der Strom I ist so groß, dass der Widerstand R die Spannung U abfallen lässt. Je größer der Widerstand, desto kleiner der Strom. Der Strom fließt von der Plusseite der Quelle zur Minusseite.",
        "In der Reihenschaltung liegen die Bauteile hintereinander, sodass der Strom nur einen Weg hat. Durch alle Bauteile fließt derselbe Strom. Die Spannungen an den einzelnen Bauteilen addieren sich zur Quellenspannung, und die Widerstände addieren sich zu einem Gesamtwiderstand. Die Spannung teilt sich dabei im Verhältnis der Widerstände: An einem doppelt so großen Widerstand fällt die doppelte Spannung ab.",
        "In der Parallelschaltung liegen die Bauteile an denselben zwei Punkten, sodass sich der Strom aufteilt. An allen Zweigen steht dieselbe Spannung U. Dafür addieren sich die Ströme der Zweige zum Gesamtstrom, und die Kehrwerte der Widerstände addieren sich zu einem Kehrwert des Gesamtwiderstands. Bei zwei gleichen Widerständen halbiert sich der Gesamtwiderstand.",
        "Die Wahl der Schaltung folgt dem Zweck. Wer den Strom begrenzen will, schaltet in Reihe: Das Bauteil im Strompfad begrenzt alle nachfolgenden Bauteile mit. Wer mehrere Geräte unabhängig voneinander betreiben will, schaltet parallel: Jedes Gerät bekommt die volle Spannung. In der Praxis sind die meisten Schaltungen Mischschaltungen aus beiden.",
      ],
      "Zwei Widerstände von 120 Ω und 180 Ω sind in Reihe an 6 V angeschlossen. Der Gesamtwiderstand ist R<sub>ges</sub> = 120 Ω + 180 Ω = 300 Ω. Der Strom ist überall gleich: I = U / R<sub>ges</sub> = 6 V / 300 Ω = 0,02 A = 20 mA. An R1 fallen 120 Ω · 0,02 A = 2,4 V ab, an R2 fallen 180 Ω · 0,02 A = 3,6 V ab. Beide Werte zusammen ergeben wieder 6 V.",
      "In der Reihenschaltung fließt durch alle Bauteile derselbe Strom, die Widerstände und die Spannungen addieren sich. In der Parallelschaltung liegt an allen Zweigen dieselbe Spannung an, die Ströme und die Kehrwerte der Widerstände addieren sich.",
    ),
    rule: "In der Reihenschaltung fließt durch alle Bauteile derselbe Strom, die Widerstände und die Spannungen addieren sich. In der Parallelschaltung liegt an allen Zweigen dieselbe Spannung an, die Ströme und die Kehrwerte der Widerstände addieren sich.",
    terms: [
      [
        "Ohmsches Gesetz",
        "U = R · I",
        "U Spannung in V, R Widerstand in Ω, I Strom in A.",
      ],
      [
        "Reihenschaltung",
        "R<sub>ges</sub> = R<sub>1</sub> + R<sub>2</sub>",
        "Widerstände hintereinander: gleicher Strom, Spannungen addieren sich.",
      ],
      [
        "Parallelschaltung",
        "1 / R<sub>ges</sub> = 1 / R<sub>1</sub> + 1 / R<sub>2</sub>",
        "Widerstände an denselben zwei Punkten: gleiche Spannung, Ströme addieren sich.",
      ],
      [
        "Spannungsteilung",
        "U<sub>1</sub> = U · R<sub>1</sub> / (R<sub>1</sub> + R<sub>2</sub>)",
        "Anteil der Quellenspannung, der am Widerstand R1 abfällt.",
      ],
    ],
    quiz: [
      "Zwei Widerstände von 100 Ω und 400 Ω sind in Reihe an 10 V angeschlossen. Welche Aussage stimmt?",
      "Durch beide fließt derselbe Strom von 20 mA",
      "An beiden Widerständen liegt die volle Spannung von 10 V",
      "Die Spannungen an beiden Widerständen sind gleich",
      "In der Reihenschaltung ist der Widerstand 500 Ω, der Strom ist also 10 V / 500 Ω = 20 mA und fließt durch beide Widerstände. Die Spannungen 2 V und 8 V verteilen sich im Verhältnis der Widerstände.",
    ],
    lab: reihenParallelLab(),
    exercises: [reihenStrom, reihenParallelMerkmale],
  },
);

const kirchhoff = lesson(
  id,
  module,
  2,
  {
    id: "kit11-kirchhoff",
    title: "Knotenregel und Maschenregel",
    subtitle: "Strom und Spannung in komplexeren Schaltungen quantitativ bestimmen",
    why: "Sobald eine Schaltung verzweigt ist, reicht das Ohmsche Gesetz allein nicht mehr. Mit den beiden Kirchhoff'schen Gesetzen lässt sich jeder unbekannte Strom und jede unbekannte Spannung berechnen.",
    html: explain(
      [
        "In komplexeren Schaltungen gibt es mehrere Wege für den Strom und mehrere Schleifen. Ein einzelnes Ohmsches Gesetz reicht dann nicht mehr. Der Physiker Gustav Kirchhoff hat zwei Regeln aufgestellt, die in jeder Schaltung gelten.",
        "Die Knotenregel, das erste Kirchhoff'sche Gesetz, gilt an jedem Knoten: Die Summe der zufließenden Ströme ist gleich der Summe der abfließenden Ströme. Man trägt die Ströme positiv ein, wenn sie in den Knoten hineinfließen, und negativ, wenn sie ihn verlassen. An einem Knoten entsteht kein Strom aus dem Nichts, und keiner verschwindet.",
        "Die Maschenregel, das zweite Kirchhoff'sche Gesetz, gilt für jede geschlossene Schleife: Die Summe der Spannungen in der Masche ist null. Man läuft die Masche im Uhrzeigersinn ab und notiert jede Spannung in Durchlaufrichtung positiv, jede gegen die Durchlaufrichtung negativ. Bei einer Batterie addiert man die Spannung, bei einem Widerstand den Spannungsabfall U = R · I.",
        "Der Weg zum Ergebnis ist immer derselbe: Du stellst so viele Gleichungen auf, wie unbekannte Größen vorhanden sind, und löst das Gleichungssystem. Häufig reicht es, mit der Maschenregel die Spannung an einem Knoten zu finden und dann mit der Knotenregel die Ströme zu bestimmen. Am Ende prüfst du das Ergebnis mit dem Ohmschen Gesetz.",
      ],
      "Eine Quelle mit 12 V speist über R1 = 100 Ω zwei parallele Zweige mit R2 = 200 Ω und R3 = 600 Ω. Der Ersatzwiderstand der Zweige ist R23 = R2 · R3 / (R2 + R3) = 200 Ω · 600 Ω / 800 Ω = 150 Ω. Damit ist der Gesamtstrom I1 = 12 V / (100 Ω + 150 Ω) = 48 mA. Die Spannung am Knoten beträgt U2 = 48 mA · 150 Ω = 7,2 V. Nach der Knotenregel fließt durch R2 der Strom I2 = 7,2 V / 200 Ω = 36 mA und durch R3 der Strom I3 = 7,2 V / 600 Ω = 12 mA. Die Probe stimmt: 48 mA = 36 mA + 12 mA.",
      "An jedem Knoten gilt: Summe der zufließenden Ströme gleich Summe der abfließenden Ströme. In jeder Masche gilt: Summe der Spannungen gleich null.",
    ),
    rule: "An jedem Knoten gilt: Summe der zufließenden Ströme gleich Summe der abfließenden Ströme. In jeder Masche gilt: Summe der Spannungen gleich null.",
    terms: [
      [
        "Knotenregel",
        "I<sub>1</sub> + I<sub>2</sub> + ... = 0",
        "Zufließende Ströme positiv, abfließende negativ eintragen.",
      ],
      [
        "Maschenregel",
        "U<sub>1</sub> + U<sub>2</sub> + ... = 0",
        "Spannungen in Durchlaufrichtung positiv, gegen die Richtung negativ.",
      ],
      [
        "Ersatzwiderstand",
        "R<sub>23</sub> = R<sub>2</sub> · R<sub>3</sub> / (R<sub>2</sub> + R<sub>3</sub>)",
        "Widerstand zweier paralleler Zweige, als wären sie einer.",
      ],
    ],
    quiz: [
      "An einem Knoten fließen 0,4 A und 0,25 A hinein, heraus fließt ein Strom. Wie groß ist er?",
      "0,65 A",
      "0,15 A",
      "0,4 A",
      "Nach der Knotenregel ist die Summe der zufließenden Ströme gleich der Summe der abfließenden: 0,4 A + 0,25 A = 0,65 A. Ein Knoten speichert keinen Strom, deshalb müssen beide Seiten gleich sein.",
    ],
    lab: knotenLab(),
    exercises: [maschenKnotenRechnung, knotenMascheZuordnung],
  },
);

const dimensionierung = lesson(
  id,
  module,
  3,
  {
    id: "kit11-schaltkreis-dimensionierung",
    title: "Schaltkreise untersuchen und Bauteile dimensionieren",
    subtitle: "Vorwiderstand, Leistung und Belastbarkeit richtig auslegen",
    why: "Ein Schaltkreis, der nicht ausgelegt ist, wird heiß oder geht kaputt. Mit Ohm'schem Gesetz und Leistungsrechnung wählst du Bauteile aus, die zuverlässig arbeiten.",
    html: explain(
      [
        "Beim Dimensionieren geht es darum, Bauteile so zu wählen, dass sie im Betrieb nicht überlastet werden. Man beginnt bei der Aufgabe: Welcher Strom soll fließen, welche Spannung steht zur Verfügung, welche Spannung fällt im Bauteil selbst ab? Daraus folgt der nötige Vorwiderstand.",
        "Eine LED ist ein gutes Beispiel. Sie braucht eine bestimmte Flussspannung U LED und verträgt nur einen kleinen Strom I. Die restliche Spannung muss am Vorwiderstand abfallen. Mit der Maschenregel gilt U = U LED + U R, also U R = U − U LED. Aus dem Ohmschen Gesetz folgt der Widerstand: R = U R / I. Da LED und Vorwiderstand in Reihe liegen, fließt durch beide denselben Strom.",
        "Der zweite Teil der Auslegung ist die Leistung. Jeder Widerstand wandelt elektrische Energie in Wärme um. Die Leistung berechnest du mit P = U · I oder mit P = I² · R. Wird die Leistung zu groß, wird der Widerstand heiß und kann zerstört werden. Die Belastbarkeit steht im Datenblatt: Sie gibt an, welche Leistung der Widerstand dauerhaft abgeben darf, ohne dass er zu warm wird.",
        "Nach der Rechnung prüfst du das Ergebnis im Messgerät: Der Strom muss stimmen, die Spannung am Bauteil muss passen, und der Widerstand darf nicht glühen. Stimmt etwas nicht, liegt es oft an einem verwechselten Anschluss oder an einer falsch angenommenen Spannung. Dimensionieren heißt also rechnen, prüfen und korrigieren.",
      ],
      "Eine LED mit 2 V Flussspannung soll mit 10 mA an 9 V betrieben werden. Am Vorwiderstand fällt 9 V − 2 V = 7 V ab. Der nötige Widerstand ist R = 7 V / 0,01 A = 700 Ω. Die Leistung im Widerstand beträgt P = 7 V · 0,01 A = 0,07 W. Ein Widerstand mit 700 Ω und 0,25 W Belastbarkeit passt also: Er gibt nur 70 mW ab und liegt weit unter seiner Grenze.",
      "Vorwiderstand: R = (U − U LED) / I. Leistung: P = U · I. Der Widerstand darf nur so viel Leistung abgeben, wie seine Belastbarkeit erlaubt.",
    ),
    rule: "Vorwiderstand: R = (U − U LED) / I. Leistung: P = U · I. Der Widerstand darf nur so viel Leistung abgeben, wie seine Belastbarkeit erlaubt.",
    terms: [
      [
        "Vorwiderstand",
        "R = (U − U<sub>LED</sub>) / I",
        "Fängt die überschüssige Spannung ab und begrenzt den Strom.",
      ],
      [
        "Leistung",
        "P = U · I",
        "P Leistung in W, U Spannung in V, I Strom in A.",
      ],
      [
        "Belastbarkeit",
        "P<sub>max</sub> ≥ P",
        "Maximale Leistung, die der Widerstand dauerhaft abgeben darf.",
      ],
      [
        "Flussspannung",
        "U<sub>LED</sub>",
        "Spannung, die an der LED im Betrieb anliegt.",
      ],
    ],
    quiz: [
      "Ein Vorwiderstand gibt 0,4 W ab und ist mit 0,25 W belastbar. Was gilt?",
      "Der Widerstand ist überlastet und wird zu heiß",
      "Der Widerstand ist im Rahmen, weil die Belastbarkeit größer ist",
      "Der Widerstand muss nur die Hälfte der Spannung aushalten",
      "Die abgegebene Leistung von 0,4 W liegt über der Belastbarkeit von 0,25 W. Der Widerstand wird zu warm und kann zerstört werden. Man wählt dann einen Widerstand mit größerer Belastbarkeit oder mit anderem Widerstandswert.",
    ],
    lab: dimensionierungLab(),
    exercises: [vorwiderstandRechnung, belastbarkeitZuordnung],
  },
);

const elektrosysteme = lesson(
  id,
  module,
  4,
  {
    id: "kit11-elektrosysteme",
    title: "Entwicklungsstufen und Funktionsweise elektrotechnischer Systeme",
    subtitle: "Ein reales System untersuchen: Stufen, Komponenten und Einsatzgebiete",
    why: "Ein elektrotechnisches Gerät versteht man erst, wenn man seine Baugruppen und seine Entwicklung kennt. Wer die Entwicklungsstufen und die Funktion der Komponenten kennt, kann Neuerungen beurteilen und Fehler eingrenzen.",
    html: explain(
      [
        "Elektrotechnische Systeme durchlaufen typische Entwicklungsstufen. Am Anfang steht der Handbetrieb: Der Mensch führt jeden Schritt selbst aus. Mit dem elektrischen Antrieb wird aus der Handarbeit Maschinenarbeit, gesteuert wird aber noch von Hand. In der Automatisierung übernimmt ein festes Programm den Ablauf. In der Regelung misst das System den Istwert und hält ihn selbst auf dem Sollwert. In der Vernetzung tauschen Geräte Daten aus und arbeiten im Verbund.",
        "Solche Systeme findet man überall: datenverarbeitende Systeme wie Computer, steuerungs- und regeltechnische Systeme wie Heizungsregelungen, automatisierungstechnische Systeme wie Waschmaschinen und energieübertragende Systeme wie Solarstromanlagen mit Wechselrichter.",
        "Der Aufbau folgt einem Muster: Die Energieversorgung stellt Spannung und Strom bereit. Die Steuereinheit verarbeitet die Signale und gibt Befehle. Sensoren nehmen Istwerte auf, Aktoren wirken auf die Umgebung. Diese Kette aus Energieversorgung, Steuerung, Sensor und Aktor findet sich in fast jedem Gerät wieder, vom Netzteil bis zum Heizventil.",
        "Bei der Untersuchung eines Systems stellst du Fragen: Welche Aufgabe hat das Gerät? Welche Komponenten sind verbaut, und welche Funktion hat jede? Auf welcher Entwicklungsstufe arbeitet das Gerät, und woran erkennst du das? Daraus ergeben sich die Einsatzgebiete, aber auch Anforderungen an Produktgestaltung und Produktqualität: Ein Gerät, das ohne Netz arbeitet, braucht eine eigene Energieversorgung, und ein Gerät mit Messwerten braucht zuverlässige Sensoren.",
      ],
      "Eine moderne Waschmaschine arbeitet auf Stufe 4: Sie misst die Wassertemperatur mit einem Temperaturfühler und hält sie nach, und sie erkennt eine unruhige Trommel über einen Unwuchtsensor. Die Energieversorgung bringt die Netzspannung auf die Spannung der Elektronik, der Mikrocontroller steuert Motor, Heizelement und Pumpe und legt damit Waschgang und Schleuderdrehzahl fest. Fällt die Temperatur dauerhaft zu niedrig aus, liegt der Fehler wahrscheinlich am Temperaturfühler und nicht am Motor.",
      "Elektrotechnische Systeme durchlaufen die Stufen Handbetrieb, elektrischer Handbetrieb, Automatisierung, Regelung und Vernetzung. Jedes System besteht aus Energieversorgung, Steuereinheit, Sensor und Aktor.",
    ),
    rule: "Elektrotechnische Systeme durchlaufen die Stufen Handbetrieb, elektrischer Handbetrieb, Automatisierung, Regelung und Vernetzung. Jedes System besteht aus Energieversorgung, Steuereinheit, Sensor und Aktor.",
    terms: [
      [
        "Entwicklungsstufen",
        "Handbetrieb → elektrischer Handbetrieb → Automatisierung → Regelung → Vernetzung",
        "Die Stufen zeigen, wie viel der Ablauf dem Menschen überlassen bleibt.",
      ],
      [
        "Energieversorgung",
        "U und I bereitstellen",
        "Netzteil, Heizkessel oder Akku versorgen das System mit Energie.",
      ],
      [
        "Sensor",
        "Istwert messen",
        "Eingabegröße des Systems, zum Beispiel Temperaturfühler oder Drucksensor.",
      ],
      [
        "Aktor",
        "Sollwert umsetzen",
        "Ausgabegröße, zum Beispiel Motor, Heizventil oder Monitor.",
      ],
    ],
    quiz: [
      "Ein Heizkessel misst die Raumtemperatur und hält sie konstant. Welche Entwicklungsstufe und welche Baugruppe beschreiben das?",
      "Stufe 4 (Regelung), Baugruppe Sensor",
      "Stufe 2 (elektrischer Handbetrieb), Baugruppe Aktor",
      "Stufe 5 (Vernetzung), Baugruppe Energieversorgung",
      "Weil die Temperatur gemessen und nachgeführt wird, liegt eine Regelung vor. Der Temperaturfühler ist der Sensor, der den Istwert liefert; der Regler gibt den Befehl an das Heizventil, also an den Aktor.",
    ],
    lab: elektroSystemLab(),
    exercises: [entwicklungsstufeZuordnung, bauteilBenennen],
  },
);

export const STAGE_ELEKTROTECHNIK: Stage = {
  id,
  stageNumber: 4,
  title: "Elektrotechnik – Gleichstromtechnik",
  subtitle: "Reihen- und Parallelschaltung, Kirchhoff'sche Gesetze, Dimensionierung und Systeme",
  icon: "⚡",
  accent: "violet",
  badgeTitle: "Gleichstromkreise berechnen und Systeme verstehen",
  lehrplanLabel: "KIT11 LB 4 (optional) · ca. 12 Std.",
  module,
  lessons: [reihenParallel, kirchhoff, dimensionierung, elektrosysteme],
};
