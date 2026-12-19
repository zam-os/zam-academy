import {
  belastungLab,
  dimensionierungLab,
  maschinenfunktionLab,
  zugversuchLab,
} from "../lab/labs-3-maschinenbau";
import { fmt } from "../exercises/format";
import type { ExerciseGenerator, ExerciseTask, Stage } from "../model/types";
import { cases, cc, explain, lesson, numberField, task, textField, withSlips } from "./helpers";

const id = "maschinenbau";
const module = "3";

/** A number with a space as the thousands separator, as German texts write it. */
function zahl(value: number, digits = 0): string {
  return fmt(value, digits).replace(/\./g, " ");
}

// ─── Generators ───────────────────────────────────────────────────────────

interface Spannungsfall {
  kraft: number;
  flaeche: number;
  sigma: number;
}

/** Belastungsfälle mit glatten Ergebnissen in N/mm². */
const SPANNUNGSFAELLE: Spannungsfall[] = [
  { kraft: 12000, flaeche: 200, sigma: 60 },
  { kraft: 25000, flaeche: 500, sigma: 50 },
  { kraft: 30000, flaeche: 400, sigma: 75 },
  { kraft: 48000, flaeche: 600, sigma: 80 },
  { kraft: 52000, flaeche: 800, sigma: 65 },
  { kraft: 36000, flaeche: 900, sigma: 40 },
  { kraft: 45000, flaeche: 1500, sigma: 30 },
  { kraft: 18000, flaeche: 1200, sigma: 15 },
  { kraft: 24000, flaeche: 300, sigma: 80 },
  { kraft: 54000, flaeche: 1800, sigma: 30 },
  { kraft: 56000, flaeche: 700, sigma: 80 },
  { kraft: 64000, flaeche: 1600, sigma: 40 },
];

/** Level 1 rechnet nach der Formel, Level 2 rechnet im technischen Fall. */
const spannungBerechnen: ExerciseGenerator = {
  id: "maschinen-spannung-berechnen",
  make(rng, level): ExerciseTask {
    const fall = rng.pick(SPANNUNGSFAELLE);
    const sigma = fall.sigma;
    if (level === 1) {
      return task({
        prompt: `Berechne die Normalspannung. F = ${zahl(fall.kraft)} N und A = ${zahl(
          fall.flaeche,
        )} mm². Gib das Ergebnis in N/mm² an.`,
        given: [`F = ${zahl(fall.kraft)} N`, `A = ${zahl(fall.flaeche)} mm²`],
        hint: "σ = F / A: Die Kraft geteilt durch die Querschnittsfläche. 1 N/mm² ist dasselbe wie 1 MPa.",
        steps: [
          `σ = F / A = ${zahl(fall.kraft)} N / ${zahl(fall.flaeche)} mm²`,
          `σ = ${zahl(sigma)} N/mm²`,
        ],
        result: `σ = ${zahl(sigma)} N/mm²`,
        fields: [
          withSlips(
            numberField("Normalspannung σ", sigma, "N/mm²", 0),
            [
              sigma * 100,
              "Du hast die Fläche in cm² eingesetzt: 1 cm² sind 100 mm², das Ergebnis ist deshalb 100-mal zu groß.",
            ],
            [
              sigma / 2,
              "Deine Querschnittsfläche ist doppelt so groß wie die gegebene. Prüfe, ob du Breite mal Dicke oder eine andere Größe eingesetzt hast.",
            ],
            [
              sigma * 1.5,
              "Der Sicherheitsfaktor gehört erst in die Dimensionierung, nicht in die Spannung selbst.",
            ],
          ),
        ],
      });
    }
    return task({
      prompt: `Ein Bauteil wird in einer Vorrichtung in der Längsrichtung mit F = ${zahl(
        fall.kraft,
      )} N belastet. Sein Querschnitt beträgt A = ${zahl(fall.flaeche)} mm². Welche Normalspannung σ stellt sich im Bauteil ein? Gib das Ergebnis in N/mm² an.`,
      given: [`F = ${zahl(fall.kraft)} N`, `A = ${zahl(fall.flaeche)} mm²`],
      hint: "Auch im technischen Fall gilt: Spannung = Kraft geteilt durch Querschnittsfläche.",
      steps: [
        "Die Kraft wirkt senkrecht zum Querschnitt: es ist eine Zugbeanspruchung.",
        `σ = F / A = ${zahl(fall.kraft)} N / ${zahl(fall.flaeche)} mm²`,
        `σ = ${zahl(sigma)} N/mm²`,
      ],
      result: `σ = ${zahl(sigma)} N/mm²`,
      fields: [
        withSlips(
          numberField("Normalspannung σ", sigma, "N/mm²", 0),
          [
            sigma * 100,
            "Du hast die Fläche in cm² eingesetzt: 1 cm² sind 100 mm², das Ergebnis ist deshalb 100-mal zu groß.",
          ],
          [
            sigma / 2,
            "Deine Querschnittsfläche ist doppelt so groß wie die gegebene. Prüfe die Fläche noch einmal.",
          ],
          [
            sigma * 1.5,
            "Der Sicherheitsfaktor gehört erst in die Dimensionierung, nicht in die Spannung selbst.",
          ],
        ),
      ],
    });
  },
};

const belastungZuordnen = cases(
  "maschinen-belastung-zuordnen",
  [
    cc(
      "Eine Stange wird an beiden Enden auseinandergezogen. Welche Beanspruchung entsteht im Material?",
      "Zugbeanspruchung",
      ["Druckbeanspruchung", "Schubbeanspruchung"],
      "Die Kraft greift senkrecht zum Querschnitt an und zieht die Stange auseinander: das ist Zugbeanspruchung.",
      "Wie wirkt die Kraft auf den Querschnitt?",
    ),
    cc(
      "Der Kopf eines Bolzens drückt mit 8000 N auf ein Bauteil. Welche Größe beschreibt die Wirkung auf der Kontaktfläche?",
      "die Flächenpressung",
      ["die Zugfestigkeit", "der E-Modul"],
      "Die Kraft drückt auf eine Fläche: dafür ist die Flächenpressung p = F / A_K zuständig.",
      "Wirkt die Kraft auf eine Fläche oder auf einen Querschnitt?",
    ),
    cc(
      "In einem Rahmen wirken zwei Kräfte parallel zur Rahmenebene in entgegengesetzter Richtung. Welche Beanspruchung entsteht im Rahmen?",
      "Schubbeanspruchung",
      ["Zugbeanspruchung", "Biegebeanspruchung"],
      "Die Kräfte verschieben die Querschnittsflächen in ihrer Ebene gegeneinander: das ist Schubbeanspruchung.",
      "Liegen die Kräfte in der Querschnittsebene?",
    ),
  ],
  [
    cc(
      "Ein Kranseil wird senkrecht nach oben gezogen. Welche Beanspruchung entsteht im Seil?",
      "Zugbeanspruchung",
      ["Druckbeanspruchung", "Torsionsbeanspruchung"],
      "Das Seil wird in der Längsrichtung gezogen: im Inneren entsteht Zugbeanspruchung.",
      "In welcher Richtung wird das Seil belastet?",
    ),
    cc(
      "Ein Stempel drückt mit 5000 N auf die Oberseite eines Werkstücks. Welche Größe muss man dafür berechnen?",
      "die Flächenpressung",
      ["der E-Modul", "die Bruchdehnung"],
      "Die Kraft setzt auf einer Fläche auf: p = F / A_K ist die Flächenpressung.",
      "Rechnet man hier mit dem Querschnitt oder mit der Kontaktfläche?",
    ),
    cc(
      "Ein Druckstab in einem Brückenpfeiler wird von oben belastet. Welche Spannung wirkt in seinem Querschnitt?",
      "Druckspannung",
      ["Zugspannung", "Schubspannung"],
      "Der Stab wird verkürzt: im Querschnitt wirkt eine Druckspannung σ = F / A.",
      "Wird der Stab kürzer oder länger?",
    ),
  ],
);

interface Dehnungsfall {
  material: string;
  sigma: number;
  eModul: number;
  dehnung: number;
}

/** Dehnungsfälle mit glatten Ergebnissen in Promille. */
const DEHNUNGSFAELLE: Dehnungsfall[] = [
  { material: "Stahl S235JR", sigma: 210, eModul: 210000, dehnung: 1 },
  { material: "Stahl S235JR", sigma: 1050, eModul: 210000, dehnung: 5 },
  { material: "Aluminium EN AW-6082 T6", sigma: 105, eModul: 70000, dehnung: 1.5 },
  { material: "Aluminium EN AW-6082 T6", sigma: 700, eModul: 70000, dehnung: 10 },
  { material: "Aluminium EN AW-6082 T6", sigma: 87.5, eModul: 70000, dehnung: 1.25 },
  { material: "Kunststoff PA6", sigma: 29, eModul: 2900, dehnung: 10 },
  { material: "Kunststoff PA6", sigma: 14.5, eModul: 2900, dehnung: 5 },
  { material: "Kunststoff PA6", sigma: 58, eModul: 2900, dehnung: 20 },
];

/** Level 1 rechnet nach der Formel, Level 2 rechnet am Bauteil. */
const dehnungBerechnen: ExerciseGenerator = {
  id: "maschinen-dehnung-berechnen",
  make(rng, level): ExerciseTask {
    const fall = rng.pick(DEHNUNGSFAELLE);
    if (level === 1) {
      return task({
        prompt: `Berechne die Dehnung ε in Promille. σ = ${zahl(fall.sigma, 1)} N/mm² und E = ${zahl(
          fall.eModul,
        )} N/mm² (${fall.material}, Tabellenwert). Gib das Ergebnis in ‰ an.`,
        given: [`σ = ${zahl(fall.sigma, 1)} N/mm²`, `E = ${zahl(fall.eModul)} N/mm²`],
        hint: "ε = σ / E. Die Dehnung in Promille bekommst du, wenn du das Ergebnis mit 1000 multiplizierst.",
        steps: [
          `ε = σ / E = ${zahl(fall.sigma, 1)} N/mm² / ${zahl(fall.eModul)} N/mm²`,
          `ε = ${zahl(fall.dehnung / 1000, 5)} = ${zahl(fall.dehnung, 2)} ‰`,
        ],
        result: `ε = ${zahl(fall.dehnung, 2)} ‰`,
        fields: [
          withSlips(
            numberField("Dehnung ε", fall.dehnung, "‰", 2),
            [
              fall.dehnung / 10,
              "Du hast in Prozent gerechnet: 1 ‰ sind 0,1 %. Multipliziere dein Ergebnis mit 10.",
            ],
            [
              fall.sigma,
              "Der E-Modul fehlt in deiner Rechnung. Die Dehnung ist die Spannung geteilt durch den E-Modul.",
            ],
          ),
        ],
      });
    }
    return task({
      prompt: `Ein Bauteil aus ${fall.material} wird mit ${zahl(
        fall.sigma,
        1,
      )} N/mm² belastet; der E-Modul beträgt ${zahl(
        fall.eModul,
      )} N/mm² (Tabellenwert). Welche Dehnung ergibt sich? Gib das Ergebnis in Promille an.`,
      given: [`σ = ${zahl(fall.sigma, 1)} N/mm²`, `E = ${zahl(fall.eModul)} N/mm²`],
      hint: "Im elastischen Bereich gilt ε = σ / E; die Dehnung in Promille ist das 1000-fache davon.",
      steps: [
        `ε = σ / E = ${zahl(fall.sigma, 1)} N/mm² / ${zahl(fall.eModul)} N/mm²`,
        `ε = ${zahl(fall.dehnung / 1000, 5)} = ${zahl(fall.dehnung, 2)} ‰`,
      ],
      result: `ε = ${zahl(fall.dehnung, 2)} ‰`,
      fields: [
        withSlips(
          numberField("Dehnung ε", fall.dehnung, "‰", 2),
          [
            fall.dehnung / 10,
            "Du hast in Prozent gerechnet: 1 ‰ sind 0,1 %. Multipliziere dein Ergebnis mit 10.",
          ],
          [
            fall.sigma,
            "Der E-Modul fehlt in deiner Rechnung. Die Dehnung ist die Spannung geteilt durch den E-Modul.",
          ],
        ),
      ],
    });
  },
};

const kennwerteZuordnen = cases(
  "maschinen-kennwerte-zuordnen",
  [
    cc(
      "Welcher Werkstoff hat den größten E-Modul?",
      "Stahl (210 000 N/mm²)",
      ["Aluminium (70 000 N/mm²)", "Kunststoff PA6 (2 900 N/mm²)"],
      "Der E-Modul ist ein Maß für die Steifigkeit. Stahl ist mit 210 000 N/mm² rund dreimal so steif wie Aluminium.",
      "Vergleiche die Steifigkeit: je höher der E-Modul, desto weniger verformt sich das Bauteil.",
    ),
    cc(
      "Was beschreibt die Streckgrenze Rp0,2?",
      "Die Spannung, bei der der Werkstoff sich plastisch verformt",
      ["Die höchste Spannung im Zugversuch", "Die Längenänderung bis zum Bruch"],
      "An der Streckgrenze beginnt die plastische Verformung. Die höchste Spannung nennt man Zugfestigkeit.",
      "Wo endet der elastische Bereich?",
    ),
    cc(
      "Welches Prüfverfahren misst, wie stark ein Werkstoff gegen das Eindringen eines Körpers ist?",
      "die Härteprüfung",
      ["der Zugversuch", "der Kerbschlagbiegeversuch"],
      "Bei der Härteprüfung dringt ein Kugel-, Kegel- oder Pyramidenkörper ein; aus der Eindruckgröße folgt die Härte.",
      "Welches Verfahren arbeitet mit einem Eindruckkörper?",
    ),
  ],
  [
    cc(
      "Ein Bauteil soll möglichst wenig wiegen und gut gefräst werden können. Welcher Werkstoff passt?",
      "Aluminium EN AW-6082 T6",
      ["Beton C30/37", "Kunststoff PA6"],
      "Aluminium ist leicht, gut formbar und gut zerspanbar; Beton ist zu schwer, Kunststoff ist nur für leichte Teile geeignet.",
      "Was braucht ein bearbeitetes Leichtbauteil?",
    ),
    cc(
      "Ein Werkstoff dehnt sich nach dem elastischen Bereich stark, ohne dass die Spannung deutlich steigt. Was bedeutet das?",
      "Er verformt sich plastisch, die Form bleibt erhalten",
      ["Er ist härter als alle anderen Werkstoffe", "Die Dehnung ist ein Fehler im Messgerät"],
      "Nach der Streckgrenze verformt sich der Werkstoff plastisch: er nimmt bleibend eine neue Form an.",
      "Was passiert im plastischen Bereich des Diagramms?",
    ),
    cc(
      "Nach einer Wärmebehandlung soll geprüft werden, ob die Härte des Stahls erreicht ist. Welches Verfahren ist geeignet?",
      "die Härteprüfung (Brinell, Rockwell oder Vickers)",
      ["der Zugversuch", "der Kerbschlagbiegeversuch"],
      "Die Härte wird nach der Wärmebehandlung geprüft, um den Erfolg zu kontrollieren.",
      "Wonach misst man die Härte?",
    ),
  ],
);

interface Dimensionsfall {
  kraft: number;
  sicherheit: number;
  werkstoff: string;
  kennwert: number;
  kennwertName: string;
}

/** Dimensionierungsfälle; die Kennwerte sind Richtwerte aus den Tabellen. */
const DIMENSIONSFAELLE: Dimensionsfall[] = [
  { kraft: 120000, sicherheit: 1.5, werkstoff: "Stahl S235JR", kennwert: 235, kennwertName: "Rp0,2" },
  { kraft: 60000, sicherheit: 1.5, werkstoff: "Stahl S235JR", kennwert: 235, kennwertName: "Rp0,2" },
  { kraft: 80000, sicherheit: 1.8, werkstoff: "Stahl S235JR", kennwert: 235, kennwertName: "Rp0,2" },
  { kraft: 36000, sicherheit: 1.5, werkstoff: "Stahl S235JR", kennwert: 235, kennwertName: "Rp0,2" },
  { kraft: 72000, sicherheit: 1.6, werkstoff: "Stahl S235JR", kennwert: 235, kennwertName: "Rp0,2" },
  { kraft: 108000, sicherheit: 1.8, werkstoff: "Stahl S235JR", kennwert: 235, kennwertName: "Rp0,2" },
  { kraft: 78000, sicherheit: 1.5, werkstoff: "Aluminium EN AW-6082 T6", kennwert: 260, kennwertName: "Rp0,2" },
  { kraft: 45000, sicherheit: 1.5, werkstoff: "Aluminium EN AW-6082 T6", kennwert: 260, kennwertName: "Rp0,2" },
  { kraft: 60000, sicherheit: 1.5, werkstoff: "Beton C30/37", kennwert: 30, kennwertName: "fc,k" },
  { kraft: 30000, sicherheit: 1.5, werkstoff: "Beton C30/37", kennwert: 30, kennwertName: "fc,k" },
];

/** Level 1 berechnet den Querschnitt, Level 2 den Mindestdurchmesser. */
const dimensionierungBerechnen: ExerciseGenerator = {
  id: "maschinen-dimensionierung-berechnen",
  make(rng, level): ExerciseTask {
    const fall = rng.pick(DIMENSIONSFAELLE);
    const flaeche = (fall.kraft * fall.sicherheit) / fall.kennwert;
    if (level === 1) {
      return task({
        prompt: `Ein Bauteil aus ${fall.werkstoff} ist mit F = ${zahl(
          fall.kraft,
        )} N belastet. Berechne den erforderlichen Querschnitt A. Sicherheitsfaktor S = ${zahl(
          fall.sicherheit,
          1,
        )}, ${fall.kennwertName} = ${zahl(fall.kennwert)} N/mm² (Tabellenwert). Gib das Ergebnis in mm² an.`,
        given: [
          `F = ${zahl(fall.kraft)} N`,
          `S = ${zahl(fall.sicherheit, 1)}`,
          `${fall.kennwertName} = ${zahl(fall.kennwert)} N/mm²`,
        ],
        hint: "σzul = Rp0,2 / S und A = F / σzul. Der Sicherheitsfaktor verkleinert die zulässige Spannung.",
        steps: [
          `σzul = ${zahl(fall.kennwert)} N/mm² / ${zahl(fall.sicherheit, 1)} = ${zahl(
            fall.kennwert / fall.sicherheit,
            1,
          )} N/mm²`,
          `A = F / σzul = ${zahl(fall.kraft)} N / ${zahl(fall.kennwert / fall.sicherheit, 1)} N/mm²`,
          `A = ${zahl(flaeche, 0)} mm²`,
        ],
        result: `A = ${zahl(flaeche, 0)} mm²`,
        fields: [
          withSlips(
            numberField("Erforderlicher Querschnitt A", Number(flaeche.toFixed(0)), "mm²", 0),
            [
              flaeche / fall.sicherheit,
              "Du hast den Sicherheitsfaktor vergessen: die zulässige Spannung ist dann zu groß.",
            ],
            [
              flaeche / 100,
              "Du hast die Fläche in cm² angegeben: 1 cm² sind 100 mm².",
            ],
            [
              flaeche * fall.sicherheit,
              "Du hast den Sicherheitsfaktor doppelt gerechnet. Er wird nur einmal geteilt.",
            ],
          ),
        ],
      });
    }
    const durchmesser = Math.sqrt((4 * flaeche) / Math.PI);
    return task({
      prompt: `Ein runder Zugstab aus ${fall.werkstoff} muss F = ${zahl(
        fall.kraft,
      )} N tragen. Welcher Mindestdurchmesser d ist nötig? Sicherheitsfaktor S = ${zahl(
        fall.sicherheit,
        1,
      )}, ${fall.kennwertName} = ${zahl(fall.kennwert)} N/mm² (Tabellenwert). Gib das Ergebnis in mm an.`,
      given: [
        `F = ${zahl(fall.kraft)} N`,
        `S = ${zahl(fall.sicherheit, 1)}`,
        `${fall.kennwertName} = ${zahl(fall.kennwert)} N/mm²`,
      ],
      hint: "Erst den erforderlichen Querschnitt A = F · S / Rp0,2 bestimmen, dann daraus den Durchmesser: A = π · d² / 4.",
      steps: [
        `A = F · S / ${fall.kennwertName} = ${zahl(fall.kraft)} N · ${zahl(
          fall.sicherheit,
          1,
        )} / ${zahl(fall.kennwert)} N/mm² = ${zahl(flaeche, 0)} mm²`,
        `d = √(4 · A / π) = √(4 · ${zahl(flaeche, 0)} mm² / π)`,
        `d = ${zahl(durchmesser, 1)} mm`,
      ],
      result: `d = ${zahl(durchmesser, 1)} mm`,
      fields: [
        withSlips(
          numberField("Mindestdurchmesser d", Number(durchmesser.toFixed(1)), "mm", 1),
          [
            durchmesser / 2,
            "Du hast den Radius berechnet: A = π · r² gilt für den Radius, der Durchmesser ist doppelt so groß.",
          ],
          [
            Math.sqrt((4 * (fall.kraft / fall.kennwert)) / Math.PI),
            "Du hast den Sicherheitsfaktor vergessen: die zulässige Spannung ist dann zu groß.",
          ],
          [
            Math.sqrt(4 * flaeche),
            "In der Formel für die Kreisfläche fehlt π: A = π · d² / 4.",
          ],
        ),
      ],
    });
  },
};

const werkstoffauswahl = cases(
  "maschinen-werkstoffauswahl",
  [
    cc(
      "Welcher Werkstoff hat die höchste Zugfestigkeit?",
      "Stahl S235JR (470 N/mm²)",
      ["Aluminium EN AW-6082 T6 (310 N/mm²)", "Kunststoff PA6 (70 N/mm²)"],
      "Von den drei Werkstoffen hat Stahl S235JR mit 470 N/mm² die höchste Zugfestigkeit.",
      "Vergleiche die Zugfestigkeiten der Tabelle.",
    ),
    cc(
      "Welcher Werkstoff eignet sich für ein Bauteil, das leicht und gut bearbeitbar sein soll?",
      "Aluminium EN AW-6082 T6",
      ["Beton C30/37", "Kunststoff PA6"],
      "Aluminium ist leicht, gut zerspanbar und hat eine gute Festigkeit; Beton ist dafür zu schwer.",
      "Was verlangt ein Leichtbauteil?",
    ),
    cc(
      "Welcher Werkstoff ist für einen Druckstab geeignet, der preiswert und massiv sein soll?",
      "Beton C30/37",
      ["Stahl S235JR", "Aluminium EN AW-6082 T6"],
      "Beton ist ein Druckbaustoff mit hoher Druckfestigkeit und der geringsten Materialkosten.",
      "Welcher Werkstoff ist der klassische Druckbaustoff?",
    ),
  ],
  [
    cc(
      "Ein Bauteil muss bei gleicher Last die kleinste Verformung zeigen. Welcher Werkstoff ist richtig?",
      "Stahl S235JR",
      ["Aluminium EN AW-6082 T6", "Kunststoff PA6"],
      "Die Verformung hängt am E-Modul. Stahl ist mit 210 000 N/mm² am steifsten.",
      "Welcher Werkstoff hat den größten E-Modul?",
    ),
    cc(
      "Ein Gehäuse wird leicht gebaut und soll Stöße aushalten. Welcher Werkstoff passt besser als Beton?",
      "Kunststoff PA6",
      ["Beton C30/37", "Stahl S235JR"],
      "Kunststoff ist leicht, federt Stöße ab und lässt sich gut formen; Beton ist dafür zu schwer und zu spröde.",
      "Was braucht ein leichtes Gehäuse?",
    ),
    cc(
      "Ein Bauteil wird stark gefaltet und soll dabei nicht reißen. Welcher Werkstoff mit großer Bruchdehnung ist geeignet?",
      "Kunststoff PA6 (30 %)",
      ["Aluminium EN AW-6082 T6 (8 %)", "Stahl S235JR (26 %)"],
      "PA6 ist mit rund 30 % Bruchdehnung sehr dehnbar; Aluminium reißt beim Falten meist.",
      "Welche Bruchdehnung braucht man zum Falten?",
    ),
  ],
);

const bauteilFunktion = cases(
  "maschinen-bauteil-funktion",
  [
    cc(
      "Welche Funktion hat das Getriebe eines Windrads?",
      "Es reduziert die Drehzahl und erhöht das Drehmoment",
      ["Es wandelt die mechanische Leistung in Strom", "Es erzeugt den Wind, der das Rotorrad treibt"],
      "Das Getriebe ist die Übertragung: aus hoher Drehzahl wird eine niedrige Drehzahl mit hohem Drehmoment.",
      "Was macht eine Übertragung in der Energiekette?",
    ),
    cc(
      "Welche Baugruppe wandelt beim Verbrennungsmotor die chemische Energie des Kraftstoffs in Drehmoment um?",
      "der Zylinder mit dem Kolben",
      ["das Getriebe", "die Räder"],
      "Im Zylinder verbrennt der Kraftstoff, der Druck treibt den Kolben und damit die Kurbelwelle an.",
      "Wo entsteht aus Druck eine Drehung?",
    ),
    cc(
      "Wofür ist der Wechselrichter einer Windkraftanlage zuständig?",
      "Er macht den Strom des Generators netzfähig",
      ["Er bremst das Rotorblatt", "Er speist den Kraftstoff ein"],
      "Der Wechselrichter formt die elektrische Leistung so um, dass sie ins Netz gespeist werden kann.",
      "Welche Aufgabe hat die elektrische Seite nach dem Generator?",
    ),
  ],
  [
    cc(
      "Ein Hafenkran hebt eine Last. Welche Baugruppe überträgt das Drehmoment vom Motor auf den Haken?",
      "das Getriebe mit der Seilwinde",
      ["der Motor", "der Kranhaken"],
      "Getriebe und Seilwinden sind die Übertragung: sie bringen die Drehung des Motors zum Haken.",
      "Welche Stufe liegt zwischen Motor und Arbeitsmaschine?",
    ),
    cc(
      "In einer Windkraftanlage soll der Strom unabhängig von der Windrichtung ins Netz kommen. Welche Baugruppe richtet das Rotorrad aus?",
      "die Yaw-Regelung an der Nabe",
      ["das Getriebe", "der Wechselrichter"],
      "Die Yaw-Regelung dreht die Nabe gegen den Wind, damit die Rotorfläche voll angeströmt wird.",
      "Welche Regelung dreht das Rotorrad?",
    ),
    cc(
      "Welche Aufgabe hat der Turm einer Windkraftanlage?",
      "Er hebt das Rotorrad in den Wind und nimmt die Kräfte ab",
      ["Er wandelt Strom in Drehmoment", "Er kühlt den Generator"],
      "Der Turm bringt das Rotorrad in die Höhen mit starkem Wind und leitet die Kräfte in das Fundament ab.",
      "Was trägt die großen Kräfte aus dem Rotor ab?",
    ),
  ],
);

interface Stufenfall {
  prompt: string;
  answers: string[];
  placeholder: string;
  hint: string;
  why: string;
  result: string;
  slips: Array<[string, string]>;
}

const STUFEN_HINT =
  "Die vier Stufen der Energiekette heißen Energiequelle, Bewegungsumformer, Übertragung und Arbeitsmaschine.";

const GEFUEHRTE_STUFEN: Stufenfall[] = [
  {
    prompt:
      "Der Wind treibt die Rotorblätter eines Windrads an und liefert dabei die Energie für die ganze Anlage.",
    answers: ["Energiequelle", "die Energiequelle"],
    placeholder: "z. B. Energiequelle",
    hint: STUFEN_HINT,
    why: "Der Wind liefert die Energie, die in der Anlage in Strom umgesetzt wird: Er ist die Energiequelle.",
    result: "Energiequelle",
    slips: [
      [
        "Übertragung",
        "Die Übertragung liegt weiter hinten in der Kette: Sie bringt die Energie vom Getriebe zum Generator.",
      ],
      [
        "Bewegungsumformer",
        "Der Bewegungsumformer wandelt die Energie der Quelle in eine Drehung um, der Wind tut das nicht.",
      ],
    ],
  },
  {
    prompt:
      "Im Zylinder eines Verbrennungsmotors verbrennt der Kraftstoff, der Kolben wird hin und her bewegt und treibt die Kurbelwelle an.",
    answers: ["Bewegungsumformer", "der Bewegungsumformer", "Umformer"],
    placeholder: "z. B. Bewegungsumformer",
    hint: STUFEN_HINT,
    why: "Hier wird die chemische Energie des Kraftstoffs in eine Drehung umgesetzt: Das ist der Bewegungsumformer.",
    result: "Bewegungsumformer",
    slips: [
      [
        "Energiequelle",
        "Die Energiequelle liefert nur die Energie: Der Kraftstoff liefert sie, hier wird sie umgewandelt.",
      ],
      [
        "Übertragung",
        "Die Übertragung reicht das Drehmoment nur weiter, sie wandelt die Energieform nicht um.",
      ],
    ],
  },
];

const TRANSFER_STUFEN: Stufenfall[] = [
  {
    prompt:
      "Das Getriebe einer Windkraftanlage reduziert die Drehzahl der Rotoren und erhöht das Drehmoment, das der Generator braucht. Wie heißt diese Stufe der Energiekette?",
    answers: ["Übertragung", "die Übertragung"],
    placeholder: "z. B. Übertragung",
    hint: "Suche die Stufe, die die Energie lediglich weiterreicht und dabei Drehmoment und Drehzahl anpasst.",
    why: "Das Getriebe reicht die Energie weiter und verändert dabei Drehmoment und Drehzahl: Das ist die Übertragung.",
    result: "Übertragung",
    slips: [
      [
        "Bewegungsumformer",
        "Der Bewegungsumformer wandelt die Energieform um: Hier wird nur weitergereicht.",
      ],
      [
        "Energiequelle",
        "Die Energiequelle liefert die Energie für die Anlage, das Getriebe nutzt sie nur weiter.",
      ],
    ],
  },
  {
    prompt:
      "Bei einer Windkraftanlage wächst die Leistung im Wind mit der dritten Potenz der Windgeschwindigkeit. Aus welcher Stufe der Energiekette kommt diese Energie?",
    answers: ["Energiequelle", "die Energiequelle"],
    placeholder: "z. B. Energiequelle",
    hint: "Suche die Stufe, aus der die Energie kommt, bevor sie umgewandelt wird.",
    why: "Die Energie kommt vom Wind: Er ist die Energiequelle der Anlage, aus der auch die Leistung im Wind berechnet wird.",
    result: "Energiequelle",
    slips: [
      [
        "Arbeitsmaschine",
        "Die Arbeitsmaschine verrichtet am Ende die Arbeit, die Energie liefert die Quelle.",
      ],
      [
        "Bewegungsumformer",
        "Der Bewegungsumformer wandelt die Energie um, er liefert sie nicht.",
      ],
    ],
  },
  {
    prompt:
      "Beim Verbrennungsmotor treiben die Räder das Fahrzeug an und überwinden dabei die Reibung. Wie heißt die Stufe der Energiekette, in der die Räder arbeiten?",
    answers: ["Arbeitsmaschine", "die Arbeitsmaschine"],
    placeholder: "z. B. Arbeitsmaschine",
    hint: "Suche die letzte Stufe, in der die gewünschte Arbeit verrichtet wird.",
    why: "Die Arbeitsmaschine verrichtet die gewünschte Arbeit: Hier treiben die Räder das Fahrzeug an.",
    result: "Arbeitsmaschine",
    slips: [
      [
        "Übertragung",
        "Die Übertragung reicht das Drehmoment bis zu den Rädern weiter, sie treiben sie aber nicht an.",
      ],
      [
        "Energiequelle",
        "Die Energiequelle liefert die Energie über den Kraftstoff, die Räder nutzen sie.",
      ],
    ],
  },
];

/** Level 1 nennt die Stufe mit dem Gerüst, Level 2 lässt sie erraten. */
const energiekette: ExerciseGenerator = {
  id: "maschinen-energiekette",
  make(rng, level): ExerciseTask {
    const fall = rng.pick(level === 1 ? GEFUEHRTE_STUFEN : TRANSFER_STUFEN);
    return task({
      prompt: level === 1 ? `${fall.prompt} Notiere die Stufe der Energiekette.` : fall.prompt,
      hint: fall.hint,
      steps: [fall.why],
      result: fall.result,
      fields: [textField("Stufe der Energiekette", fall.answers, fall.placeholder, fall.slips)],
    });
  },
};

// ─── Lektionen ────────────────────────────────────────────────────────────

const belastungBeanspruchung = lesson(
  id,
  module,
  1,
  {
    id: "kit11-belastung-beanspruchung",
    title: "Belastung und Beanspruchung",
    subtitle: "Belastungsarten, Beanspruchungsarten, Flächenpressung und Spannung",
    why: "Jedes Bauteil hält nur, was seine Festigkeit zulässt. Erst wenn du Belastung und Beanspruchung trennst und die Spannung berechnen kannst, verstehst du, warum ein dünner Bolzen bricht und ein dicker hält.",
    html: explain(
      [
        "Von außen wirken Kräfte auf ein Bauteil ein. Wie eine Kraft angreift, nennt man die Belastungsart. Wirkt sie senkrecht zum Querschnitt und zieht das Bauteil auseinander, spricht man von Zug; wirkt sie in den Querschnitt hinein, von Druck; verschiebt sie die Querschnittsflächen gegeneinander, von Scherung. Biege- und Torsionsbelastung ergänzen diese drei Fälle.",
        "Die Beanspruchungsart beschreibt, was im Inneren des Bauteils passiert: Aus der Zugbelastung wird die Zugbeanspruchung, aus der Druckbelastung die Druckbeanspruchung, aus der Scherbelastung die Schubbeanspruchung. Eine einzelne äußere Kraft an einem Punkt oder auf einer kleinen Fläche heißt Einzelkraft. Drückt eine Kraft auf eine Fläche, entsteht dort eine Flächenpressung p, also der Quotient aus Kraft und Kontaktfläche.",
        "Im Inneren verteilt sich die Kraft über den Querschnitt. Den Quotienten aus der inneren Kraft und der Querschnittsfläche nennt man Spannung. Steht die Kraft senkrecht auf dem Querschnitt, ist es die Normalspannung σ = F / A; wirkt sie in der Querschnittsebene, ist es die Schubspannung τ = F / A. Die Flächenpressung p = F / A_K hat dagegen die Kontaktfläche A_K als Bezugsfläche, also die Fläche, auf der die Kraft tatsächlich aufsetzt.",
        "Die Spannung erlaubt den Vergleich: Zwei Bauteile, die dieselbe Kraft tragen, sind unterschiedlich beansprucht, wenn ihre Querschnitte verschieden sind. Deshalb rechnet man in der Maschinenbau-Fachsprache nicht mit Kräften, sondern mit Spannungen. Die Einheit ist N/mm², und das entspricht MPa, denn 1 N/mm² = 1 MPa. Ein Wert von 100 N/mm² ist eine hohe Beanspruchung: Bei einem Querschnitt von 200 mm² gehören dazu 20 000 N. Ob das Bauteil das aushält, entscheidet die Festigkeit des Werkstoffs.",
      ],
      "Ein Stahlbolzen mit dem Querschnitt A = 200 mm² wird in einer Zwinge mit F = 12 000 N belastet. Die Zwinge drückt auf den Bolzen: Es ist eine Druckbelastung, im Bolzen entsteht eine Druckbeanspruchung mit Normalspannung. Der Betrag der Spannung ist σ = F / A = 12 000 N / 200 mm² = 60 N/mm². Beim Anziehen drückt derselbe Bolzen mit seinem Kopf auf das Bauteil; bei einer Kontaktfläche von 800 mm² ergibt sich die Flächenpressung p = 12 000 N / 800 mm² = 15 N/mm².",
      "Belastung ist die äußere Wirkung einer Kraft, Beanspruchung die innere Wirkung im Bauteil. Aus Kraft und Fläche entsteht die Spannung: σ = F / A (Normalspannung), τ = F / A (Schubspannung), p = F / A_K (Flächenpressung).",
    ),
    rule: "Belastung ist die äußere Wirkung einer Kraft, Beanspruchung die innere Wirkung im Bauteil. Aus Kraft und Fläche entsteht die Spannung: σ = F / A (Normalspannung), τ = F / A (Schubspannung), p = F / A_K (Flächenpressung).",
    terms: [
      [
        "Belastungsart",
        "Wie eine äußere Kraft angreift: Zug, Druck, Scherung, Biegung oder Torsion.",
        "Beispiel: eine Zwinge drückt auf den Bolzen: Druckbelastung.",
      ],
      [
        "Beanspruchungsart",
        "Die innere Wirkung im Material: Zug-, Druck-, Schub-, Biege- oder Torsionsbeanspruchung.",
        "Zugbelastung führt zur Zugbeanspruchung.",
      ],
      [
        "Einzelkraft",
        "Eine einzelne Kraft, die an einem Punkt oder auf einer kleinen Fläche angreift.",
        "Wirkt sie auf eine Fläche, entsteht dort eine Flächenpressung.",
      ],
      [
        "Flächenpressung",
        "Der Druck einer Kraft auf eine Kontaktfläche: p = F / A<sub>K</sub>.",
        "F in N, A<sub>K</sub> Kontaktfläche in mm², p in N/mm².",
      ],
      [
        "Normalspannung",
        "Die Spannung senkrecht zum Querschnitt: σ = F / A.",
        "F in N, A Querschnittsfläche in mm², σ in N/mm².",
      ],
      [
        "Schubspannung",
        "Die Spannung in der Querschnittsebene: τ = F / A.",
        "F in N, A Scherfläche in mm², τ in N/mm².",
      ],
    ],
    quiz: [
      "Ein Seil wird in seiner Längsrichtung gezogen. Welche Beanspruchung entsteht im Inneren des Seils?",
      "Zugbeanspruchung",
      "Schubbeanspruchung",
      "Druckbeanspruchung",
      "Die Kraft greift senkrecht zum Querschnitt an und zieht das Seil auseinander. Im Inneren entsteht Zugbeanspruchung; die passende Größe ist die Normalspannung σ = F / A.",
    ],
    lab: belastungLab(),
    exercises: [spannungBerechnen, belastungZuordnen],
  },
);

const werkstoffe = lesson(
  id,
  module,
  2,
  {
    id: "kit11-werkstoffe",
    title: "Werkstoffe und ihre Prüfung",
    subtitle: "Werkstoffgruppen, Zugversuch, Härteprüfung und Kennwerte",
    why: "Jeder Werkstoff hat eigene Eigenschaften, und die stehen in Tabellen. Wer den Zugversuch kennt und die Kennwerte lesen kann, wählt für jede Aufgabe den passenden Werkstoff und begründet die Wahl.",
    html: explain(
      [
        "Werkstoffe ordnet man nach ihrer Herkunft in zwei große Gruppen: Metalle wie Stahl, Aluminium und Kupfer sowie Nichtmetalle wie Kunststoffe, Holz, Keramik, Glas und Beton. Metalle sind meist gut schmiedbar, zäh und leiten Wärme und Strom gut; Nichtmetalle sind oft leichter, preiswerter und gegen Korrosion unempfindlicher. Welche Gruppe man einsetzt, hängt also nicht nur von der Festigkeit ab, sondern auch vom Einsatz.",
        "Um Werkstoffe zu vergleichen, misst man ihre Eigenschaften im Versuch. Der Zugversuch ist das wichtigste Verfahren: Eine Probe, meist ein runder Zugstahl, wird in einer Prüfmaschine in der Längsrichtung gedehnt. Aus der Kraft und dem Querschnitt gewinnt man die Spannung, aus der Längenänderung und der Ausgangslänge die Dehnung.",
        "Aus dem Zugversuch stammen die Kennwerte: Der E-Modul ist die Steigung der Geraden im elastischen Bereich und damit ein Maß für die Steifigkeit. An der Streckgrenze beginnt die plastische Verformung. Die Zugfestigkeit ist die höchste Spannung, die im Versuch auftritt, die Bruchdehnung die Längenänderung bis zum Bruch. Das Spannungs-Dehnungs-Diagramm zeigt den ganzen Verlauf: elastischer Bereich, Streckgrenze, plastischer Bereich und Bruchpunkt.",
        "Ein weiteres Prüfverfahren ist die Härteprüfung: Ein Eindruckkörper dringt in die Oberfläche ein, eine Kugel beim Brinellverfahren, ein Kegel beim Rockwellverfahren, eine Pyramide beim Vickersverfahren. Aus der Eindruckgröße folgt die Härte. Sie ist schnell und preiswert und dient vor allem dazu, Werkstoffe auszuwählen und Wärmebehandlungen zu kontrollieren. Der Kerbschlagbiegeversuch prüft dagegen die Zähigkeit: Bricht der gekerbte Probenkörper unter dem Hammer, ist der Werkstoff spröde.",
        "Aus den Kennwerten folgern die Einsatzbereiche: Wer hohe Kräfte aushalten muss, braucht hohe Festigkeit; wer leicht bauen will, braucht eine geringe Dichte bei ausreichender Steifigkeit; wer Formänderung aushalten muss, braucht eine große Bruchdehnung. Jeder Werkstoff verlangt also Mindestanforderungen an Festigkeit und Dehnung, und erst diese Anforderungen entscheiden über den Einsatz.",
      ],
      "Zugversuch an einer Stahlprobe: Der Querschnitt beträgt A = 100 mm², bei F = 25 000 N ergibt sich σ = 250 N/mm². Der E-Modul von Stahl beträgt 210 000 N/mm², die Dehnung ist ε = 250 / 210 000 = 0,12 %. Bei Aluminium mit E = 70 000 N/mm² wäre dieselbe Spannung mit ε = 250 / 70 000 = 0,36 % verbunden: Bei gleicher Spannung dehnt sich Aluminium also dreimal so stark wie Stahl, weil sein E-Modul nur ein Drittel beträgt. Das ist eine elastische Dehnung und keine Aussage über die Bruchdehnung.",
      "Werkstoffkennwerte stammen aus dem Versuch: Der Zugversuch liefert E-Modul, Streckgrenze, Zugfestigkeit und Bruchdehnung, die Härteprüfung den Widerstand gegen Eindringen. Erst die Kennwerte zusammen mit den Einsatzbedingungen ergeben die Werkstoffauswahl.",
    ),
    rule: "Werkstoffkennwerte stammen aus dem Versuch: Der Zugversuch liefert E-Modul, Streckgrenze, Zugfestigkeit und Bruchdehnung, die Härteprüfung den Widerstand gegen Eindringen. Erst die Kennwerte zusammen mit den Einsatzbedingungen ergeben die Werkstoffauswahl.",
    terms: [
      [
        "Zugversuch",
        "Die Probe wird in der Längsrichtung gedehnt; aus Kraft und Querschnitt entsteht die Spannung, aus Längenänderung und Ausgangslänge die Dehnung.",
        "F in N, A in mm², σ in N/mm², ε in %.",
      ],
      [
        "Spannungs-Dehnungs-Diagramm",
        "Der Verlauf von Spannung und Dehnung: elastischer Bereich, Streckgrenze, plastischer Bereich, Bruch.",
        "x-Achse: Dehnung ε, y-Achse: Spannung σ.",
      ],
      [
        "E-Modul",
        "Die Steigung der Geraden im elastischen Bereich: E = σ / ε. Er ist ein Maß für die Steifigkeit.",
        "Stahl 210 000 N/mm², Aluminium 70 000 N/mm² (Tabellenwerte).",
      ],
      [
        "Streckgrenze und Zugfestigkeit",
        "Streckgrenze: Beginn der plastischen Verformung. Zugfestigkeit: höchste Spannung im Zugversuch.",
        "Rp0,2 und Rm in N/mm².",
      ],
      [
        "Härteprüfung",
        "Ein Eindruckkörper (Kugel, Kegel oder Pyramide) dringt in die Oberfläche; aus der Eindruckgröße folgt die Härte.",
        "Verfahren: Brinell (HB), Rockwell (HRC), Vickers (HV).",
      ],
    ],
    quiz: [
      "Welche Aussage zum Spannungs-Dehnungs-Diagramm beim Zugversuch ist richtig?",
      "Die Steigung der Geraden im elastischen Bereich ist der E-Modul",
      "Die Bruchdehnung ist die Steigung des Diagramms",
      "Der E-Modul ist für alle Werkstoffe gleich",
      "Im elastischen Bereich verhält sich der Werkstoff nach dem Hookeschen Gesetz σ = E · ε. Die Steigung dieser Geraden ist der E-Modul; die Bruchdehnung steht an der x-Achse.",
    ],
    lab: zugversuchLab(),
    exercises: [kennwerteZuordnen, dehnungBerechnen],
  },
);

const spannungDimensionierung = lesson(
  id,
  module,
  3,
  {
    id: "kit11-spannung-dimensionierung",
    title: "Spannung und Dimensionierung",
    subtitle: "Zug- und Druckspannung, Flächenpressung und die Wahl des Querschnitts",
    why: "Am Schreibtisch entscheidest du, wie dick ein Bauteil sein muss. Dafür brauchst du die Spannung im Bauteil, die Kennwerte des Werkstoffs aus der Tabelle und einen Sicherheitsfaktor.",
    html: explain(
      [
        "Die Querschnittsfläche bestimmt die Spannung: Für Zug gilt σ = F / A, und für Druck ist der Betrag genauso groß. Wird die Fläche größer, sinkt die Spannung bei gleicher Last. Genau darauf beruht die Dimensionierung: Man wählt den Querschnitt so, dass die auftretende Spannung einen zulässigen Wert nicht überschreitet.",
        "Der zulässige Wert folgt aus dem Werkstoff. Maßgeblich ist die Streckgrenze Rp0,2, also die Spannung, bei der der Werkstoff sich plastisch verformt. Hinzu kommt ein Sicherheitsfaktor S, mit dem man Reserven einplant: σ<sub>zul</sub> = Rp0,2 / S. Üblich sind S = 1,2 bis 2,5; im Beispiel wird mit S = 1,5 gerechnet.",
        "Die Auslastung vergleicht die auftretende mit der zulässigen Spannung: η = σ / σ<sub>zul</sub>. Über 1 bedeutet: Das Bauteil ist zu schwach dimensioniert. Deutlich unter 1 bedeutet: Es ist überdimensioniert, also teuer und schwer. Genau dazwischen liegt die gute Dimensionierung.",
        "Die Zahlen stehen in Tabellen: Kennwerte der Werkstoffe und die Querschnittsflächen der Normprofile, etwa von Rund- oder Quadratstäben. Man berechnet den erforderlichen Querschnitt A<sub>erf</sub> = F · S / Rp0,2 und wählt aus der Tabelle das nächstgrößere Profil. Ebenso wichtig ist die Flächenpressung: Wo eine Kraft auf eine Kontaktfläche drückt, etwa der Schraubenkopf auf dem Blech, darf p = F / A<sub>K</sub> die Festigkeit des Werkstoffs nicht überschreiten.",
      ],
      "Ein Zugstab aus Stahl S235JR trägt 120 000 N. Tabellenwert: Rp0,2 = 235 N/mm². Mit S = 1,5 gilt σ<sub>zul</sub> = 235 / 1,5 ≈ 157 N/mm². Der erforderliche Querschnitt ist A<sub>erf</sub> = 120 000 · 1,5 / 235 ≈ 766 mm². Das kleinste Profil aus der Profiltabelle mit mindestens 766 mm² ist ein Quadrat 28 × 28 mm mit 784 mm² oder ein Rundstab mit d = 32 mm und 804 mm².",
      "Dimensionieren heißt: erforderlichen Querschnitt aus Kraft, Werkstoffkennwert und Sicherheitsfaktor berechnen (A<sub>erf</sub> = F · S / Rp0,2) und dann das nächstgrößere Profil aus der Tabelle wählen. Zulässig ist außerdem die Flächenpressung p = F / A<sub>K</sub>.",
    ),
    rule: "Dimensionieren heißt: erforderlichen Querschnitt aus Kraft, Werkstoffkennwert und Sicherheitsfaktor berechnen (A<sub>erf</sub> = F · S / Rp0,2) und dann das nächstgrößere Profil aus der Tabelle wählen. Zulässig ist außerdem die Flächenpressung p = F / A<sub>K</sub>.",
    terms: [
      [
        "Zug- und Druckspannung",
        "σ = F / A; Zug und Druck unterscheiden sich im Vorzeichen, der Betrag ist gleich.",
        "F in N, A in mm², σ in N/mm².",
      ],
      [
        "Zulässige Spannung",
        "σ<sub>zul</sub> = Rp0,2 / S: die Streckgrenze geteilt durch den Sicherheitsfaktor.",
        "S = 1,2 bis 2,5, je nach Sicherheitsanforderung.",
      ],
      [
        "Auslastung",
        "η = σ / σ<sub>zul</sub>; Werte über 1 zeigen eine zu schwache Dimensionierung.",
        "η = 1 bedeutet: genau ausgelastet.",
      ],
      [
        "Erforderlicher Querschnitt",
        "A<sub>erf</sub> = F · S / Rp0,2: so groß muss der Querschnitt mindestens sein.",
        "A<sub>erf</sub> in mm².",
      ],
      [
        "Flächenpressung",
        "p = F / A<sub>K</sub> an der Kontaktfläche, auf der eine Kraft aufsetzt.",
        "A<sub>K</sub> Kontaktfläche in mm², p in N/mm².",
      ],
    ],
    quiz: [
      "Ein Bauteil aus Stahl S235JR ist mit 120 000 N belastet. Welcher Querschnitt ist bei S = 1,5 und Rp0,2 = 235 N/mm² mindestens nötig?",
      "766 mm²",
      "511 mm²",
      "157 mm²",
      "Zuerst die zulässige Spannung: σzul = 235 / 1,5 ≈ 156,7 N/mm². Dann der Querschnitt: A = 120 000 / 156,7 ≈ 766 mm². 511 mm² entstünde ohne Sicherheitsfaktor.",
    ],
    lab: dimensionierungLab(),
    exercises: [dimensionierungBerechnen, werkstoffauswahl],
  },
);

const maschinenFunktion = lesson(
  id,
  module,
  4,
  {
    id: "kit11-maschinen-funktion",
    title: "Aufbau und Funktion einer Maschine",
    subtitle: "Energiekette, Baugruppen und technische Realisierung am Windrad",
    why: "Eine Maschine versteht man nicht über ihre Bauteilliste, sondern über ihre Energiekette. Wer sie kennt, erkennt die Funktion jedes Bauteils und kann ausrechnen, wie viel Leistung am Ende nutzbar ist.",
    html: explain(
      [
        "Eine technische Maschine ist eine Zusammenstellung von Baugruppen, die eine Energieform in eine andere umwandelt und damit Arbeit verrichtet. Wer eine Maschine verstehen will, trennt ihre Energiekette: Energiequelle, Bewegungsumformer, Übertragung und Arbeitsmaschine. Jede Baugruppe in dieser Kette hat genau eine Aufgabe, und an ihr kann man den Aufbau und die technische Realisierung erklären.",
        "Am Beispiel eines Windrads: Der Wind ist die Energiequelle. Die Rotorblätter nehmen die Windenergie auf, die Nabe bündelt sie und die Hauptwelle leitet das Drehmoment weiter. Das Getriebe ist die Übertragung: Es reduziert die hohe Drehzahl der Rotoren und erhöht das Drehmoment auf den Wert, den der Generator braucht. Der Generator ist die Arbeitsmaschine und wandelt die mechanische Leistung in elektrische Leistung um; der Wechselrichter formt daraus netzfähigen Wechselstrom, der Transformator speist ihn ins Netz ein. Getragen wird alles vom Turm auf dem Fundament.",
        "Kern jeder Windkraftanlage ist die Leistung: Die Leistung im Wind ist P = 0,5 · ρ · A · v³. Sie wächst mit der dritten Potenz der Windgeschwindigkeit: Doppelte Windgeschwindigkeit bedeutet achtfache Leistung. Deshalb sind Rotordurchmesser und Standort so entscheidend. Mit der Yaw-Regelung wird die Nabe gegen den Wind gedreht, mit der Pitch-Regelung werden die Blätter in den kräftigsten Bereich gestellt.",
        "Andere Maschinen folgen demselben Muster: Beim Hafenkran liefert der Diesel- oder Elektromotor die Energie, das Getriebe reduziert die Drehzahl und erhöht das Drehmoment, die Seilwinde hebt die Last, und der Haken ist die Arbeitsmaschine. Beim Verbrennungsmotor liefert der Kraftstoff die Energie, im Zylinder wird sie in Druckenergie und über den Kolben in Bewegung umgesetzt, die Kurbelwelle überträgt das Drehmoment, und das Getriebe bringt es auf die Räder.",
        "Nicht jedes Bauteil trägt gleich: Festigkeit, Steifigkeit, Verschleiß und Gewicht bestimmen die Auslegung. Bei einem Turm zählt die Stabilität, beim Getriebe der Zahndruck, beim Rotorblatt die Ermüdung. Für die technische Realisierung heißt das: Bauwerkstoff, Bauform und Fertigungsverfahren folgen immer der Aufgabe, die eine Baugruppe zu erfüllen hat.",
      ],
      "Ein Windrad mit 120 m Rotordurchmesser hat eine Rotorfläche A = π · (60 m)² = 11 310 m². Bei 8 m/s Wind beträgt die Windleistung P = 0,5 · 1,25 kg/m³ · 11 310 m² · (8 m/s)³ = 3 619 200 W, also rund 3,6 MW. Bei einem Wirkungsgrad von 45 % bleiben etwa 1,6 MW elektrische Leistung übrig.",
      "Jede Maschine folgt derselben Energiekette: Energiequelle, Bewegungsumformer, Übertragung, Arbeitsmaschine. Wer die Kette kennt, erkennt die Funktion jedes Bauteils und rechnet die nutzbare Leistung aus.",
    ),
    rule: "Jede Maschine folgt derselben Energiekette: Energiequelle, Bewegungsumformer, Übertragung, Arbeitsmaschine. Wer die Kette kennt, erkennt die Funktion jedes Bauteils und rechnet die nutzbare Leistung aus.",
    terms: [
      [
        "Windleistung",
        "P = 0,5 · ρ · A · v³: die Leistung im Wind hängt von der Rotormfläche A, der Dichte ρ und der dritten Potenz der Windgeschwindigkeit v ab.",
        "ρ = 1,25 kg/m³, v in m/s, A in m².",
      ],
      [
        "Getriebe",
        "Die Übertragung: Es wandelt Drehmoment und Drehzahl so um, dass die Arbeitsmaschine das nötige Drehmoment bekommt.",
        "Im Windrad etwa 1 : 100 (Richtwert).",
      ],
      [
        "Generator",
        "Der elektrische Umformer: Er wandelt die mechanische Leistung der Hauptwelle in elektrische Leistung um.",
        "Anschluss an den Wechselrichter.",
      ],
      [
        "Yaw- und Pitch-Regelung",
        "Yaw richtet die Nabe gegen den Wind, Pitch verstellt die Rotorblätter.",
        "Beide Regeln halten die Leistung nahe dem Maximum.",
      ],
      [
        "Energiekette",
        "Die vier Stufen einer Maschine: Energiequelle, Bewegungsumformer, Übertragung, Arbeitsmaschine.",
        "Am Windrad: Wind, Nabe und Hauptwelle, Getriebe, Generator.",
      ],
    ],
    quiz: [
      "Welche Baugruppe eines Windrads wandelt die mechanische Leistung der Hauptwelle in elektrische Leistung um?",
      "Der Generator",
      "Das Getriebe",
      "Der Wechselrichter",
      "Der Generator ist der elektrische Umformer: Er wandelt die mechanische Leistung in elektrische Leistung um. Das Getriebe überträgt und verändert Drehmoment und Drehzahl, der Wechselrichter formt die elektrische Leistung für das Netz.",
    ],
    lab: maschinenfunktionLab(),
    exercises: [bauteilFunktion, energiekette],
  },
);

export const STAGE_MASCHINENBAU: Stage = {
  id: "maschinenbau",
  stageNumber: 3,
  title: "Maschinenbau",
  subtitle: "Belastung, Werkstoffe, Spannungen und die Funktion technischer Maschinen",
  icon: "⚙️",
  accent: "amber",
  badgeTitle: "Bauteile belasten, Werkstoffe wählen, Maschinen verstehen",
  lehrplanLabel: "KIT11 LB 3 (optional) · ca. 12 Std.",
  module: "3",
  lessons: [belastungBeanspruchung, werkstoffe, spannungDimensionierung, maschinenFunktion],
};
