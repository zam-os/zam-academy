import {
  binaryMoleculeFormula,
  binaryNonmetalName,
  GAS_REACTIONS,
  greekNumeral,
  NONMETAL_PAIRS,
  WEIGH_GASES,
  weighedGasMass,
  weighedRatio,
} from "../chemistry/model";
import { fmt, round } from "../exercises/format";
import { makeLab } from "../lab/definitions";
import type { Lesson } from "../model/types";
import { cases, cc, choiceField, lesson, numberField, withSlips } from "./helpers";

const id = "reaktion";

export const REAKTION_LESSONS_B: Lesson[] = [
  lesson(id, 9, {
    id: "volumengesetz-avogadro",
    title: "Volumengesetz und Satz von Avogadro",
    subtitle: "Volumenverhältnisse bei Gasreaktionen, Element- und Verbindungsmoleküle, Molekülformeln aus Versuchsergebnissen",
    bindings: { NTG: 3 },
    profil: true,
    why: "Aus 1 Liter Wasserstoff und 1 Liter Chlor entstehen 2 Liter Chlorwasserstoff – dieses einfache Ergebnis verrät, dass Wasserstoff aus zweiatomigen Molekülen besteht.",
    html: "<p>Misst man die Volumen der Gase bei einer Gasreaktion (bei gleicher Temperatur und gleichem Druck), stehen sie immer in einem <strong>Verhältnis kleiner ganzer Zahlen</strong> (<strong>Volumengesetz</strong> nach Gay-Lussac): 1 Volumen Wasserstoff + 1 Volumen Chlor → 2 Volumen Chlorwasserstoff; 2 Volumen Wasserstoff + 1 Volumen Sauerstoff → 2 Volumen Wasserdampf.</p><p>Avogadro erklärte das mit seiner Hypothese, dem <strong>Satz von Avogadro</strong>: Gleiche Volumen verschiedener Gase enthalten bei gleicher Temperatur und gleichem Druck <strong>gleich viele Teilchen</strong>. Dann gilt: Aus 1 Teilchen Wasserstoff und 1 Teilchen Chlor entstehen 2 Teilchen Chlorwasserstoff. Jedes Chlorwasserstoff-Teilchen braucht mindestens ein H-Atom – also muss ein Wasserstoffteilchen aus <strong>zwei Atomen</strong> bestehen: H<sub>2</sub>. Ebenso sind Cl<sub>2</sub>, O<sub>2</sub> und N<sub>2</sub> zweiatomige <strong>Elementmoleküle</strong>; HCl, H<sub>2</sub>O und NH<sub>3</sub> sind <strong>Verbindungsmoleküle</strong>. So bestimmt man Molekülformeln aus Volumenverhältnissen.</p><div class=\"example\"><strong>Beispiel:</strong> 20 ml Stickstoff reagieren vollständig mit 60 ml Wasserstoff zu 40 ml Ammoniak. Verhältnis 1 : 3 : 2. Nach Avogadro: 1 N<sub>2</sub> + 3 H<sub>2</sub> → 2 Ammoniakmoleküle. Jedes enthält 1 N-Atom und 3 H-Atome: NH<sub>3</sub>.</div>",
    rule: "Volumengesetz: Gasvolumen reagieren im Verhältnis kleiner ganzer Zahlen · Satz von Avogadro: gleiche Volumen – gleich viele Teilchen (gleiche Temperatur und gleicher Druck) · H<sub>2</sub>, N<sub>2</sub>, O<sub>2</sub>, Cl<sub>2</sub> sind zweiatomig",
    terms: [
      ["Satz von Avogadro", "V<sub>1</sub> = V<sub>2</sub> ⇒ N<sub>1</sub> = N<sub>2</sub>", "bei gleicher Temperatur und gleichem Druck"],
      ["Elementmoleküle", "H<sub>2</sub> · N<sub>2</sub> · O<sub>2</sub> · Cl<sub>2</sub>", "zweiatomig"],
      ["Volumenverhältnisse", "H<sub>2</sub> : Cl<sub>2</sub> : HCl = 1 : 1 : 2 · H<sub>2</sub> : O<sub>2</sub> : H<sub>2</sub>O = 2 : 1 : 2", "Volumenverhältnis = Teilchenverhältnis"],
    ],
    quiz: [
      "Warum folgt aus 1 Volumen H₂ + 1 Volumen Cl₂ → 2 Volumen HCl, dass Wasserstoff zweiatomig ist?",
      "Nach Avogadro entstehen aus einem Wasserstoffteilchen zwei HCl-Teilchen mit je einem H-Atom; das Wasserstoffteilchen muss also zwei H-Atome enthalten.",
      "Weil Wasserstoff das leichteste Gas ist.",
      "Gleiche Volumen enthalten gleich viele Teilchen; aus 1 Teilchen H werden 2 Teilchen HCl – also H₂.",
    ],
    lab: makeLab("volumengesetz"),
    exercises: [
      {
        id: "gasvolumen",
        make(rng, level) {
          const rx = rng.pick(GAS_REACTIONS);
          const unit = rng.pick([10, 15, 20, 25, 30]);
          const [ra, rb, rp] = rx.ratio;
          if (level === 1) {
            const va = ra * unit;
            const vb = rb * unit;
            return {
              prompt: `${va} ml ${rx.a} reagieren vollständig mit ${rx.b} (${rx.title.split(" →")[0]}). Das Volumenverhältnis ist ${rx.a} : ${rx.b} : ${rx.product} = ${ra} : ${rb} : ${rp}. Welches Volumen ${rx.b} wird gebraucht?`,
              given: [`V(${rx.a}) = ${va} ml`, `Verhältnis ${ra} : ${rb} : ${rp}`],
              formulaHint: `V(${rx.b}) = V(${rx.a}) · ${rb} / ${ra}`,
              fields: [withSlips(numberField(`V(${rx.b}) =`, vb, "ml", 0), [rp * unit, "Das ist das Volumen des Produkts; gesucht ist das zweite Edukt."], [round((va * ra) / rb, 1), `Rechne V(${rx.b}) = V(${rx.a}) · ${rb} / ${ra}.`])],
              steps: [
                `1 Teil entspricht ${va} ml / ${ra} = ${unit} ml.`,
                `${rx.b}: ${rb} Teile · ${unit} ml.`,
                `<strong>V(${rx.b}) = ${vb} ml</strong>`,
              ],
            };
          }
          const product = rp * unit;
          return {
            prompt: `Bei der Reaktion ${rx.title} entstehen ${product} ml ${rx.product} (gleiche Temperatur und gleicher Druck). Welches Volumen ${rx.a} hat mindestens reagiert? Nutze das Volumenverhältnis ${ra} : ${rb} : ${rp}.`,
            given: [],
            formulaHint: "Volumenverhältnis = Teilchenverhältnis (Avogadro)",
            fields: [withSlips(numberField(`V(${rx.a}) =`, ra * unit, "ml", 0), [product, "Das Produktvolumen ist nicht gleich dem Volumen des Edukts – beachte das Verhältnis."], [round((product * rp) / ra, 1), `Rechne V(${rx.a}) = V(${rx.product}) · ${ra} / ${rp}.`])],
            steps: [
              `1 Teil = ${product} ml / ${rp} = ${unit} ml.`,
              `${rx.a}: ${ra} Teile · ${unit} ml.`,
              `<strong>V(${rx.a}) = ${ra * unit} ml</strong>`,
            ],
          };
        },
      },
      cases(
        "avogadro",
        [
          cc("Was besagt der Satz von Avogadro?", "Gleiche Volumen verschiedener Gase enthalten bei gleicher Temperatur und gleichem Druck gleich viele Teilchen.", ["Gleiche Volumen verschiedener Gase haben die gleiche Masse.", "Alle Gase bestehen aus einzelnen Atomen."], "Die Teilchenzahl hängt nur vom Volumen ab, nicht von der Gasart.", "Was ist in gleichen Volumen gleich?"),
          cc("Welches Gas besteht aus zweiatomigen Molekülen?", "Sauerstoff (O₂)", ["Helium (He)", "Argon (Ar)"], "Edelgase sind einatomig, Sauerstoff zweiatomig.", "Welches Gas schreibt man mit tiefgestellter 2?"),
        ],
        [
          cc("2 Volumen Wasserstoff und 1 Volumen Sauerstoff ergeben 2 Volumen Wasserdampf. Warum ist das mit einatomigem Sauerstoff unmöglich?", "Aus einem O-Atom könnten keine zwei Wasserteilchen mit je einem O-Atom entstehen; Sauerstoff muss O₂ sein.", ["Weil Wasserdampf leichter ist als Sauerstoff.", "Es ist möglich, wenn das Wasser einatomig ist."], "Jedes der zwei Wasserteilchen braucht mindestens ein O-Atom.", "Wie viele O-Atome brauchen zwei Wassermoleküle?"),
          cc("Warum müssen bei einem Vergleich von Gasvolumen Temperatur und Druck gleich sein?", "Gasvolumen ändern sich mit Temperatur und Druck; sonst stimmt das Teilchenverhältnis nicht.", ["Weil sonst die Gase reagieren.", "Weil sich die Masse der Teilchen ändert."], "Nur unter gleichen Bedingungen entsprechen gleiche Volumen gleichen Teilchenzahlen.", "Was passiert mit einem Ballon in der Wärme?"),
        ],
      ),
    ],
  }),
  lesson(id, 10, {
    id: "gaswaegung-atommasse",
    title: "Relative Atommassen durch Gaswägung",
    subtitle: "Gleiche Volumen wiegen, Massenverhältnisse deuten, Atommasse in u",
    bindings: { NTG: 3 },
    why: "Atome sind viel zu klein, um sie einzeln zu wiegen. Trotzdem konnte man schon im 19. Jahrhundert sagen, dass ein Sauerstoffatom 16-mal so schwer ist wie ein Wasserstoffatom.",
    html: "<p>Nach dem Satz von Avogadro enthält eine Gaskugel mit Sauerstoff genauso viele Moleküle wie die gleich große Gaskugel mit Wasserstoff. Das <strong>Massenverhältnis der Füllungen</strong> ist deshalb gleich dem <strong>Massenverhältnis der einzelnen Moleküle</strong>. Bei der <strong>Gaswägung</strong> wiegt man eine Gaskugel leer und gefüllt: 1 Liter Sauerstoff ist bei gleichen Bedingungen 16-mal so schwer wie 1 Liter Wasserstoff.</p><p>Da beide Gase aus zweiatomigen Molekülen bestehen, ist auch ein O-Atom 16-mal so schwer wie ein H-Atom. Setzt man die Masse des leichtesten Atoms, des H-Atoms, gleich 1, erhält man <strong>relative Atommassen</strong>: H = 1, O = 16. Heute gibt man Atommassen in der <strong>atomaren Masseneinheit u</strong> an (1 u ≈ 1,66 · 10<sup>−24</sup> g); ein H-Atom hat etwa 1 u, ein O-Atom 16 u. Die Masse eines Moleküls ist die Summe seiner Atommassen: m(CO<sub>2</sub>) = 12 u + 2 · 16 u = 44 u.</p><div class=\"example\"><strong>Beispiel:</strong> 500 ml Chlor wiegen bei Normbedingungen 1,585 g, 500 ml Wasserstoff 0,04464 g. Verhältnis 1,585 : 0,04464 ≈ 35,5 : 1. Ein Cl<sub>2</sub>-Molekül ist 35,5-mal so schwer wie ein H<sub>2</sub>-Molekül, also ist ein Cl-Atom 35,5-mal so schwer wie ein H-Atom: m(Cl) = 35,5 u.</div>",
    rule: "Gleiche Gasvolumen → gleich viele Moleküle → Massenverhältnis der Füllungen = Massenverhältnis der Moleküle · Atommasse in u (H ≈ 1 u, C = 12 u, O = 16 u)",
    terms: [
      ["Gaswägung", "m(Gas X) / m(H<sub>2</sub>) = m(Molekül X) / m(H<sub>2</sub>-Molekül)", "bei gleichem Volumen, gleicher Temperatur und gleichem Druck"],
      ["Atomare Masseneinheit", "1 u ≈ 1,66 · 10<sup>−24</sup> g", "Einheit der Atom- und Molekülmasse"],
      ["Molekülmasse", "Summe der Atommassen", "m(H₂O) = 2 · 1 u + 16 u = 18 u"],
    ],
    quiz: [
      "1 l Sauerstoff wiegt 16-mal so viel wie 1 l Wasserstoff (gleiche Bedingungen). Was folgt für die Atome?",
      "Ein Sauerstoffatom ist 16-mal so schwer wie ein Wasserstoffatom.",
      "Ein Sauerstoffatom ist 32-mal so schwer wie ein Wasserstoffatom.",
      "Beide Gase bestehen aus zweiatomigen Molekülen; das Massenverhältnis der Moleküle ist auch das der Atome.",
    ],
    lab: makeLab("gaswaegung"),
    exercises: [
      {
        id: "gaswaegung-rechnen",
        make(rng, level) {
          const gas = rng.pick(WEIGH_GASES.filter((g) => g.element && g.atoms === 2 && g.formula !== "H₂"));
          const vol = rng.pick([250, 500, 1000]);
          // Masses as the balance shows them; the ratio is computed from exactly these numbers.
          const mH = weighedGasMass(vol, 2);
          const mX = weighedGasMass(vol, gas.M);
          const ratio = weighedRatio(vol, gas.M);
          const atom = ratio;
          if (level === 1) {
            return {
              prompt: `Eine Gaskugel enthält ${vol} ml ${gas.name} mit der Masse ${fmt(mX, 5)} g; dieselbe Kugel mit Wasserstoff enthält ${fmt(mH, 5)} g. Wievielmal so schwer ist ein ${gas.name}molekül wie ein Wasserstoffmolekül? (eine Nachkommastelle)`,
              given: [`m(${gas.formula}) = ${fmt(mX, 5)} g`, `m(H₂) = ${fmt(mH, 5)} g`, "gleiches Volumen → gleich viele Moleküle"],
              formulaHint: "Verhältnis = m(Gas) / m(Wasserstoff)",
              fields: [withSlips(numberField("Verhältnis =", ratio, "", 1), [round(mH / mX, 3), "Teile die Masse des schweren Gases durch die des Wasserstoffs."])],
              steps: [
                "Gleich viele Moleküle in beiden Füllungen (Avogadro).",
                `${fmt(mX, 5)} g / ${fmt(mH, 5)} g ≈ ${fmt(ratio, 1)}.`,
                `<strong>${fmt(ratio, 1)}-mal so schwer</strong>`,
              ],
            };
          }
          return {
            prompt: `Bei der Gaswägung ist ${gas.name} (${gas.formula}) ${fmt(ratio, 1)}-mal so schwer wie Wasserstoff (H₂) bei gleichem Volumen. Beide Gase bestehen aus zweiatomigen Molekülen. Welche Atommasse in u hat ein ${gas.element}-Atom, wenn ein H-Atom 1 u hat?`,
            given: [],
            formulaHint: "m(Molekül X) = Verhältnis · m(H₂-Molekül) = Verhältnis · 2 u; Atommasse = Molekülmasse / 2",
            fields: [withSlips(numberField(`m(${gas.element}) =`, atom, "u", 1), [round(ratio * 2, 1), "Das ist die Masse des zweiatomigen Moleküls; teile durch 2."], [round(ratio / 2, 2), "Ein H₂-Molekül hat 2 u; die Molekülmasse ist Verhältnis · 2 u."])],
            steps: [
              `m(${gas.formula}) = ${fmt(ratio, 1)} · 2 u = ${fmt(2 * ratio, 1)} u.`,
              `Ein Molekül enthält 2 Atome: ${fmt(2 * ratio, 1)} u / 2.`,
              `<strong>m(${gas.element}) = ${fmt(atom, 1)} u</strong>`,
            ],
          };
        },
      },
      cases(
        "atommasse",
        [
          cc("Welche Masse hat ein Wassermolekül H₂O (H = 1 u, O = 16 u)?", "18 u", ["17 u", "33 u"], "2 · 1 u + 16 u = 18 u.", "Wie viele H-Atome enthält H₂O?"),
          cc("Warum vergleicht man bei der Gaswägung gleiche Volumen?", "Gleiche Volumen enthalten gleich viele Moleküle; dann vergleicht man die Masse der Moleküle.", ["Weil gleiche Volumen gleich schwer sind.", "Weil man sonst keine Waage braucht."], "Avogadro macht die Teilchenzahl gleich.", "Was ist in gleichen Volumen gleich?"),
        ],
        [
          cc("Warum wurde früher die Masse des Wasserstoffatoms als Bezugsgröße 1 gewählt?", "Es ist das leichteste Atom; alle anderen Massen sind dann Vielfache davon.", ["Weil Wasserstoff am häufigsten im Labor vorkommt.", "Weil Wasserstoff einatomig ist."], "Relative Atommassen geben an, wievielmal so schwer ein Atom ist wie das H-Atom.", "Welches Atom ist am leichtesten?"),
          cc("Helium ist bei gleichem Volumen nur doppelt so schwer wie Wasserstoff, hat aber die Atommasse 4 u. Wie passt das zusammen?", "Helium ist einatomig, Wasserstoff zweiatomig: 1 He-Atom (4 u) gegenüber 1 H₂-Molekül (2 u).", ["Helium-Atome sind leichter als H-Atome.", "Die Gaswägung funktioniert bei Helium nicht."], "Man vergleicht Teilchen; bei Helium ist das Teilchen ein Atom.", "Aus wie vielen Atomen besteht ein Heliumteilchen?"),
        ],
      ),
    ],
  }),
  lesson(id, 11, {
    id: "massenspektrometrie",
    title: "Atommassen messen: einfaches Modell des Massenspektrometers",
    subtitle: "Ionisieren, beschleunigen, im Magnetfeld ablenken, Masse bestimmen",
    bindings: { NTG: 3 },
    why: "Dopingproben, Umweltanalysen, Raumsonden: Ein Massenspektrometer findet heraus, welche Teilchen in einer Probe stecken – über ihre Masse.",
    html: "<p>Heute bestimmt man die Masse einzelner Atome und Moleküle mit dem <strong>Massenspektrometer</strong>. Im einfachen Modell läuft es in vier Schritten ab:</p><ol><li><strong>Ionisieren:</strong> Die Teilchen der Probe werden elektrisch geladen.</li><li><strong>Beschleunigen:</strong> Ein elektrisches Feld beschleunigt die geladenen Teilchen zu einem Strahl.</li><li><strong>Ablenken:</strong> Ein Magnetfeld lenkt den Strahl auf eine Kreisbahn. <strong>Leichte Teilchen werden stärker abgelenkt als schwere.</strong></li><li><strong>Nachweisen:</strong> Nur Teilchen einer bestimmten Masse treffen den Detektor. Verändert man die Feldstärke, treffen nacheinander Teilchen verschiedener Masse; es entsteht ein <strong>Massenspektrum</strong> mit einer Linie für jede Teilchenart.</li></ol><div class=\"example\"><strong>Beispiel:</strong> Das Massenspektrum getrockneter Luft zeigt Linien bei 28 u (N<sub>2</sub>), 32 u (O<sub>2</sub>) und 40 u (Argon). In Ausatemluft kommen Linien bei 18 u (Wasser) und 44 u (Kohlenstoffdioxid) hinzu.</div>",
    rule: "Massenspektrometer: ionisieren → beschleunigen → im Magnetfeld ablenken (leicht = stark, schwer = schwach) → Detektor · jede Linie im Spektrum gehört zu einer Teilchenmasse in u",
    terms: [
      ["Ablenkung", "kleine Masse → starke Ablenkung", "große Masse → schwache Ablenkung"],
      ["Massenspektrum", "Linie bei der Masse jeder Teilchenart", "z. B. Luft: 28 u, 32 u, 40 u"],
      ["Ablauf", "ionisieren · beschleunigen · ablenken · nachweisen", "einfaches Modell"],
    ],
    quiz: [
      "Welche Teilchen werden im Magnetfeld eines Massenspektrometers am stärksten abgelenkt?",
      "Die leichtesten",
      "Die schwersten",
      "Bei gleicher Ladung und Beschleunigung ändern leichte Teilchen ihre Flugrichtung leichter.",
    ],
    lab: makeLab("massenspektrometer"),
    exercises: [
      {
        id: "molekuelmasse",
        make(rng, level) {
          const molecules = [
            { name: "Wasser", formula: "H₂O", parts: [["H", 2, 1], ["O", 1, 16]] },
            { name: "Kohlenstoffdioxid", formula: "CO₂", parts: [["C", 1, 12], ["O", 2, 16]] },
            { name: "Methan", formula: "CH₄", parts: [["C", 1, 12], ["H", 4, 1]] },
            { name: "Ammoniak", formula: "NH₃", parts: [["N", 1, 14], ["H", 3, 1]] },
            { name: "Ethan", formula: "C₂H₆", parts: [["C", 2, 12], ["H", 6, 1]] },
            { name: "Stickstoffmonooxid", formula: "NO", parts: [["N", 1, 14], ["O", 1, 16]] },
          ] as const;
          const m = rng.pick(molecules);
          const total = m.parts.reduce((s, [, n, a]) => s + n * a, 0);
          const sum = m.parts.map(([sym, n, a]) => `${n} · ${a} u (${sym})`).join(" + ");
          if (level === 1) {
            return {
              prompt: `Berechne die Masse eines ${m.name}moleküls (${m.formula}) in u. Atommassen: H = 1 u, C = 12 u, N = 14 u, O = 16 u.`,
              given: m.parts.map(([sym, n]) => `${n} ${sym}-Atom${n > 1 ? "e" : ""}`),
              formulaHint: "Molekülmasse = Summe der Atommassen",
              fields: [withSlips(numberField(`m(${m.formula}) =`, total, "u", 0), [m.parts.reduce((s, [, , a]) => s + a, 0), "Beachte die tiefgestellten Zahlen: Jedes Atom zählt so oft, wie es im Molekül vorkommt."])],
              steps: ["Zähle die Atome jeder Art.", `${sum}.`, `<strong>m(${m.formula}) = ${total} u</strong>`],
            };
          }
          const options = molecules.filter((x) => x.parts.reduce((s, [, n, a]) => s + n * a, 0) !== total).slice(0, 2);
          return {
            prompt: `Ein Massenspektrometer zeigt in einer Gasprobe eine Linie bei ${total} u. Welches Molekül passt dazu? (H = 1 u, C = 12 u, N = 14 u, O = 16 u)`,
            given: [],
            formulaHint: "Berechne die Molekülmassen der Kandidaten.",
            fields: [choiceField(rng, "Molekül", `${m.name} (${m.formula})`, options.map((o) => `${o.name} (${o.formula})`))],
            steps: ["Molekülmasse = Summe der Atommassen.", `${m.formula}: ${sum} = ${total} u.`, `<strong>${m.name} (${m.formula})</strong>`],
          };
        },
      },
      cases(
        "spektrometer",
        [
          cc("Was geschieht im ersten Schritt eines Massenspektrometers?", "Die Teilchen werden elektrisch geladen (ionisiert).", ["Die Teilchen werden gewogen.", "Die Teilchen werden verbrannt."], "Nur geladene Teilchen lassen sich durch Felder beschleunigen und ablenken.", "Warum reagiert ein Teilchen auf ein Magnetfeld?"),
          cc("Was zeigt eine Linie bei 44 u im Spektrum von Ausatemluft?", "Kohlenstoffdioxid (CO₂)", ["Stickstoff (N₂)", "Wasser (H₂O)"], "12 u + 2 · 16 u = 44 u.", "Welches Molekül hat die Masse 44 u?"),
        ],
        [
          cc("Die Linie von Stickstoff (28 u) trifft den Detektor. Wie musst du das Magnetfeld ändern, damit Sauerstoff (32 u) ihn trifft?", "Stärker machen, weil schwerere Teilchen weniger abgelenkt werden.", ["Schwächer machen, weil Sauerstoff leichter ist.", "Gar nicht, alle Teilchen treffen gleichzeitig."], "Schwerere Teilchen brauchen ein stärkeres Feld für dieselbe Bahn.", "Werden schwere Teilchen stärker oder schwächer abgelenkt?"),
          cc("Warum misst das Massenspektrometer genauere Atommassen als die Gaswägung?", "Es misst einzelne Teilchen direkt und braucht keine Gasbedingungen.", ["Weil es größere Mengen wiegt.", "Weil es die Teilchen zählt und nicht wiegt."], "Die Gaswägung hängt von Temperatur, Druck und Waage ab.", "Was wird beim Massenspektrometer direkt gemessen?"),
        ],
      ),
    ],
  }),
  lesson(id, 12, {
    id: "molekuelformeln-namen",
    title: "Molekülformeln und Namen binärer Moleküle",
    subtitle: "Formelsprache und systematische Benennung mit griechischen Zahlwörtern",
    bindings: { NTG: 3 },
    why: "CO und CO₂ unterscheiden sich nur um ein Sauerstoffatom – das eine ist ein tödliches Atemgift, das andere sprudelt in deinem Mineralwasser.",
    html: "<p>Eine <strong>Molekülformel</strong> gibt an, aus welchen und wie vielen Atomen ein Molekül besteht: Die Atomsymbole werden nebeneinander geschrieben, die Anzahl steht <strong>tiefgestellt</strong> hinter dem Symbol (eine 1 schreibt man nicht). N<sub>2</sub>O<sub>4</sub> bedeutet: zwei Stickstoffatome und vier Sauerstoffatome in einem Molekül. Eine Zahl <strong>vor</strong> der Formel gibt die Anzahl der Moleküle an: 3 CO<sub>2</sub> sind drei Moleküle.</p><p><strong>Binäre Moleküle</strong> bestehen aus zwei Atomarten. Ihr <strong>systematischer Name</strong> nennt beide Elemente; das zweite erhält die Endung <strong>-id</strong> (Sauerstoff → oxid, Chlor → chlorid, Fluor → fluorid, Schwefel → sulfid). Die Anzahl der Atome geben <strong>griechische Zahlwörter</strong> an: <em>mono</em> (1), <em>di</em> (2), <em>tri</em> (3), <em>tetra</em> (4), <em>penta</em> (5), <em>hexa</em> (6). „mono“ entfällt beim ersten Element.</p><div class=\"example\"><strong>Beispiel:</strong> CO heißt Kohlenstoffmonooxid, CO<sub>2</sub> Kohlenstoffdioxid, N<sub>2</sub>O<sub>5</sub> Distickstoffpentaoxid, SF<sub>6</sub> Schwefelhexafluorid.</div>",
    rule: "Molekülformel: Symbole mit tiefgestellter Atomanzahl · Name: Zahlwort + erstes Element, Zahlwort + Stamm des zweiten Elements + -id (mono, di, tri, tetra, penta, hexa)",
    terms: [
      ["Griechische Zahlwörter", "mono 1 · di 2 · tri 3 · tetra 4 · penta 5 · hexa 6", "„mono“ entfällt beim ersten Element"],
      ["Endungen", "-oxid · -chlorid · -fluorid · -sulfid", "für das zweite Element"],
      ["Beispiele", "CO Kohlenstoffmonooxid · N<sub>2</sub>O<sub>4</sub> Distickstofftetraoxid", "Formel ↔ Name"],
    ],
    quiz: [
      "Wie heißt das Molekül SO₃?",
      "Schwefeltrioxid",
      "Monoschwefeltrioxid",
      "„mono“ entfällt beim ersten Element; drei O-Atome ergeben „trioxid“.",
    ],
    lab: makeLab("nomenklatur"),
    exercises: [
      {
        id: "formel-name",
        make(rng, level) {
          const pair = rng.pick(NONMETAL_PAIRS);
          const na = rng.int(1, 2);
          const nb = rng.int(1, 6);
          const formula = binaryMoleculeFormula(pair.a.symbol, na, pair.b.symbol, nb);
          const name = binaryNonmetalName(pair.a.name, na, pair.b.stem, nb);
          const wrong1 = binaryNonmetalName(pair.a.name, na, pair.b.stem, nb === 6 ? 5 : nb + 1);
          const wrong2 = binaryNonmetalName(pair.a.name, na === 1 ? 2 : 1, pair.b.stem, nb);
          if (level === 1) {
            return {
              prompt: `Wie heißt das Molekül <strong>${formula}</strong> systematisch?`,
              given: [`${pair.a.symbol}: ${na} Atom${na > 1 ? "e" : ""} → ${na > 1 ? greekNumeral(na) : "(kein Zahlwort)"}`, `${pair.b.symbol}: ${nb} Atom${nb > 1 ? "e" : ""} → ${greekNumeral(nb)}${pair.b.stem}`],
              formulaHint: "Zahlwort + erstes Element, Zahlwort + Stamm des zweiten Elements + -id",
              fields: [choiceField(rng, "Name", name, [wrong1, wrong2])],
              steps: ["Zähle die Atome jeder Art.", `${pair.a.symbol}: ${na}, ${pair.b.symbol}: ${nb}.`, `<strong>${name}</strong>`],
            };
          }
          return {
            prompt: `Gib die Molekülformel von <strong>${name}</strong> an.`,
            given: [],
            formulaHint: "Zahlwörter in Anzahlen übersetzen und tiefgestellt hinter die Symbole schreiben",
            fields: [
              choiceField(rng, "Formel", formula, [
                binaryMoleculeFormula(pair.a.symbol, na, pair.b.symbol, nb === 6 ? 5 : nb + 1),
                binaryMoleculeFormula(pair.b.symbol, nb, pair.a.symbol, na),
              ]),
            ],
            steps: ["Übersetze die Zahlwörter in Anzahlen.", `${name}: ${na} × ${pair.a.symbol}, ${nb} × ${pair.b.symbol}.`, `<strong>${formula}</strong>`],
          };
        },
      },
      cases(
        "formelsprache",
        [
          cc("Was bedeutet 3 CO₂?", "Drei Kohlenstoffdioxidmoleküle mit zusammen 3 C- und 6 O-Atomen", ["Ein Molekül mit drei C-Atomen und zwei O-Atomen", "Drei Gramm Kohlenstoffdioxid"], "Die Zahl vor der Formel zählt die Moleküle.", "Wofür steht die große Zahl vorne?"),
          cc("Welche Formel hat Kohlenstoffmonooxid?", "CO", ["CO₂", "C₂O"], "mono = 1 Sauerstoffatom, ein Kohlenstoffatom.", "Wie viele O-Atome bedeutet „mono“?"),
        ],
        [
          cc("Warum ist die Verwechslung von CO und CO₂ gefährlich?", "CO ist ein starkes Atemgift, CO₂ nicht; ein Atom Unterschied ergibt einen anderen Stoff.", ["Weil beide denselben Stoff bezeichnen.", "Weil CO₂ explosiv ist und CO nicht."], "Verschiedene Molekülformeln stehen für verschiedene Stoffe mit verschiedenen Eigenschaften.", "Ist ein Atom Unterschied wichtig?"),
          cc("Woher kennt man die Molekülformel eines Gases wie Ammoniak?", "Aus Experimenten, z. B. aus den Volumenverhältnissen bei der Bildung aus den Elementen", ["Man rät sie nach dem Namen.", "Sie steht immer im Periodensystem."], "1 Volumen N₂ + 3 Volumen H₂ → 2 Volumen Ammoniak führt zu NH₃.", "Welches Gesetz liefert Molekülformeln?"),
        ],
      ),
    ],
  }),
  lesson(id, 13, {
    id: "reaktionsgleichungen",
    title: "Reaktionsgleichungen aufstellen",
    subtitle: "Vom Reaktionsschema zur ausgeglichenen Gleichung mit Koeffizienten",
    bindings: { NTG: 3 },
    why: "Eine Reaktionsgleichung ist die Kurzschrift der Chemie: Sie zeigt in einer Zeile, welche Teilchen reagieren und wie viele.",
    html: "<p>Eine <strong>Reaktionsgleichung</strong> beschreibt eine Reaktion auf der Teilchenebene mit Formeln. So stellst du sie auf:</p><ol><li><strong>Reaktionsschema</strong> mit Namen: Wasserstoff + Sauerstoff → Wasser.</li><li><strong>Formeln</strong> einsetzen (Elementmoleküle wie H<sub>2</sub>, O<sub>2</sub> beachten): H<sub>2</sub> + O<sub>2</sub> → H<sub>2</sub>O.</li><li><strong>Ausgleichen</strong>: Links und rechts muss jede Atomart gleich oft vorkommen (Massenerhaltung). Dazu änderst du nur die <strong>Koeffizienten</strong> vor den Formeln, nie die tiefgestellten Zahlen: 2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O.</li><li><strong>Kontrolle</strong>: links 4 H und 2 O, rechts 4 H und 2 O.</li></ol><p>Die Koeffizienten geben das <strong>Teilchenverhältnis</strong> an: Zwei Wasserstoffmoleküle reagieren mit einem Sauerstoffmolekül zu zwei Wassermolekülen. Man wählt die kleinsten ganzen Zahlen.</p><div class=\"example\"><strong>Beispiel:</strong> Stickstoff + Wasserstoff → Ammoniak: N<sub>2</sub> + H<sub>2</sub> → NH<sub>3</sub>. Rechts stehen 2 N, also 2 NH<sub>3</sub>; das sind 6 H, also 3 H<sub>2</sub>: N<sub>2</sub> + 3 H<sub>2</sub> → 2 NH<sub>3</sub>.</div>",
    rule: "Schema → Formeln → mit Koeffizienten ausgleichen (tiefgestellte Zahlen nie ändern) → jede Atomart links und rechts gleich oft",
    terms: [
      ["Koeffizient", "Zahl vor der Formel", "Anzahl der Teilchen; nur diese Zahl darf beim Ausgleichen geändert werden"],
      ["Index", "tiefgestellte Zahl in der Formel", "gehört zum Stoff und bleibt unverändert"],
      ["Beispiel", "2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O", "links und rechts 4 H, 2 O"],
    ],
    quiz: [
      "Warum darf man H₂O beim Ausgleichen nicht zu H₂O₂ ändern?",
      "H₂O₂ ist ein anderer Stoff; man darf nur die Koeffizienten vor den Formeln ändern.",
      "Man darf es, wenn die Gleichung dadurch stimmt.",
      "Tiefgestellte Zahlen legen den Stoff fest; Wasserstoffperoxid ist nicht Wasser.",
    ],
    lab: makeLab("gleichungswaage"),
    exercises: [
      cases(
        "ausgleichen",
        [
          cc("Welcher Koeffizient fehlt? 2 H₂ + O₂ → __ H₂O", "2", ["1", "4"], "Links 4 H und 2 O, rechts 2 · H₂O = 4 H und 2 O.", "Wie viele H-Atome stehen links?"),
          cc("Welche Gleichung für die Bildung von Chlorwasserstoff ist ausgeglichen?", "H₂ + Cl₂ → 2 HCl", ["H₂ + Cl₂ → HCl", "H + Cl → HCl₂"], "Links je 2 H und 2 Cl, rechts 2 · HCl = 2 H und 2 Cl.", "Zähle H und Cl auf beiden Seiten."),
          cc("Was gibt der Koeffizient in 2 H₂O an?", "Die Anzahl der Wassermoleküle", ["Die Anzahl der H-Atome in einem Molekül", "Die Masse in Gramm"], "Der Koeffizient zählt ganze Teilchen.", "Steht die Zahl vor oder in der Formel?"),
        ],
        [
          cc("Gleiche aus: CH₄ + O₂ → CO₂ + H₂O. Welche Gleichung stimmt?", "CH₄ + 2 O₂ → CO₂ + 2 H₂O", ["CH₄ + O₂ → CO₂ + H₂O", "CH₄ + 3 O₂ → CO₂ + 2 H₂O"], "Links 1 C, 4 H, 4 O; rechts 1 C, 4 H, 2 + 2 = 4 O.", "Gleiche zuerst H, dann O aus."),
          cc("Gleiche aus: N₂O₅ → NO₂ + O₂. Welche Gleichung stimmt?", "2 N₂O₅ → 4 NO₂ + O₂", ["N₂O₅ → 2 NO₂ + O₂", "N₂O₅ → NO₂ + 2 O₂"], "Links 4 N und 10 O; rechts 4 N und 8 + 2 = 10 O.", "Stimmt bei 1 N₂O₅ der Sauerstoff?"),
        ],
      ),
      cases(
        "gleichung-lesen",
        [
          cc("Wie viele Sauerstoffatome stehen links in 2 H₂ + O₂?", "2", ["1", "4"], "Ein O₂-Molekül enthält zwei O-Atome.", "Was bedeutet die tiefgestellte 2 bei O₂?"),
          cc("Warum muss eine Reaktionsgleichung ausgeglichen sein?", "Atome gehen bei Reaktionen weder verloren noch entstehen sie (Massenerhaltung).", ["Damit sie schöner aussieht.", "Weil sonst die Reaktion nicht stattfindet."], "Jedes Atom links taucht rechts wieder auf.", "Was sagt Dalton über Atome bei Reaktionen?"),
        ],
        [
          cc("Was sagt die Gleichung N₂ + 3 H₂ → 2 NH₃ über die Gasvolumen aus (gleiche Bedingungen)?", "1 Volumen N₂ reagiert mit 3 Volumen H₂ zu 2 Volumen NH₃.", ["1 g N₂ reagiert mit 3 g H₂ zu 2 g NH₃.", "Gar nichts, Gleichungen gelten nicht für Gase."], "Nach Avogadro entspricht das Teilchenverhältnis dem Volumenverhältnis.", "Welcher Satz verbindet Teilchen und Volumen?"),
          cc("Ein Mitschüler gleicht 2 Na + Cl₂ → NaCl₂ aus. Was ist falsch?", "Die Formel von Natriumchlorid wurde verändert; richtig ist 2 Na + Cl₂ → 2 NaCl.", ["Nichts, die Atomzahlen stimmen.", "Es müsste Na₂ heißen."], "Zum Ausgleichen ändert man Koeffizienten, nicht die Formeln.", "Wurde eine tiefgestellte Zahl verändert?"),
        ],
      ),
    ],
  }),
];
