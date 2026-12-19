import { BALANCE_REACTIONS } from "../chemistry/model";
import { electronTransfer, ionsPerUnit } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import type { ExerciseGenerator } from "../model/types";
import { numberField, withSlips } from "./helpers";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const SALZE = reactionStage(
  "salze",
  3,
  "Salze und Ionenbindung",
  "Reaktionsgleichungen, Energie, Redoxreaktionen, Verhältnisformeln, Ionengitter und Elektrolyse",
  "#c2410c",
  "±",
  { T: 3, ABU: 3, GH: 3 },
  "Salzkenner",
);

const term = (c: number, formula: string) => `${c === 1 ? "" : `${c} `}${formula}`;

/** Missing coefficient (Level 1) and the sum of all coefficients from the word equation (Level 2). */
const coefficients: ExerciseGenerator = {
  id: "koeffizienten",
  make(rng, level) {
    const reaction = rng.pick(BALANCE_REACTIONS);
    const c = reaction.coefficients;
    const [a, b, p] = reaction.species.map((s) => s.formula);
    if (level === 1) {
      const hidden = rng.int(0, 2);
      const shown = c.map((value, i) => (i === hidden ? "□" : String(value)));
      const show = (i: number, formula: string) => (shown[i] === "1" ? formula : `${shown[i]} ${formula}`);
      return {
        prompt: `Ergänze den fehlenden Koeffizienten: ${show(0, a)} + ${show(1, b)} → ${show(2, p)}`,
        given: [reaction.words],
        formulaHint: "Zähle jede Atomsorte links und rechts; nur die Koeffizienten ändern sich, nie die Formeln.",
        fields: [withSlips(numberField("□ =", c[hidden], "", 0), [1, "Mit 1 stimmt die Atombilanz nicht. Zähle die Atome noch einmal."])],
        steps: [`Gleichung: ${term(c[0], a)} + ${term(c[1], b)} → ${term(c[2], p)}`, "Jede Atomsorte kommt links und rechts gleich oft vor.", `<strong>□ = ${c[hidden]}</strong>`],
      };
    }
    const sum = c[0] + c[1] + c[2];
    return {
      prompt: `Übertrage die Wortgleichung „${reaction.words}“ in Formeln, gleiche mit den kleinsten ganzen Zahlen aus und gib die Summe aller Koeffizienten an.`,
      given: [],
      formulaHint: "Elemente wie Sauerstoff, Chlor und Wasserstoff kommen als zweiatomige Moleküle vor (O₂, Cl₂, H₂).",
      fields: [withSlips(numberField("Summe der Koeffizienten:", sum, "", 0), [3, "Die Gleichung ist noch nicht ausgeglichen."], [2 * sum, "Kürze auf die kleinsten ganzen Zahlen."])],
      steps: [`Formeln: ${a} + ${b} → ${p}`, `Ausgeglichen: ${term(c[0], a)} + ${term(c[1], b)} → ${term(c[2], p)}`, `<strong>Summe: ${c.join(" + ")} = ${sum}</strong>`],
    };
  },
};

reactionLesson(SALZE, {
  id: "reaktionsgleichungen",
  title: "Reaktionsgleichungen aufstellen und ausgleichen",
  why: "In einer Wunderkerze verbrennt Magnesium. Mit einer ausgeglichenen Reaktionsgleichung weißt du, wie viel Sauerstoff dafür nötig ist; die Gleichung ist der Bauplan jeder chemischen Rechnung.",
  explanation: [
    "Eine Reaktion beschreibst du zuerst als Wortgleichung (Magnesium + Sauerstoff → Magnesiumoxid) und überträgst sie dann in die Formelschreibweise. Metalle und Edelgase schreibst du mit dem Elementsymbol (Mg), die Elemente Wasserstoff, Stickstoff, Sauerstoff und die Halogene als zweiatomige Moleküle (H₂, N₂, O₂, Cl₂). Für Salze nutzt du die Verhältnisformel (MgO).",
    "Bei einer chemischen Reaktion werden Atome nicht erzeugt und nicht vernichtet, sie werden nur neu verknüpft. Deshalb muss jede Atomsorte links und rechts gleich oft vorkommen. Du gleichst aus, indem du Koeffizienten vor die Formeln setzt. Die Formeln selbst änderst du nie, sonst beschreibst du einen anderen Stoff.",
    "Gehe schrittweise vor: Beginne mit der Atomsorte, die am unausgeglichensten ist, und prüfe nach jedem Schritt alle Sorten. Am Ende kürzt du auf die kleinsten ganzen Zahlen. Die Koeffizienten geben das Zahlenverhältnis der Teilchen an: 2 Mg + O₂ → 2 MgO heißt, zwei Magnesium-Atome reagieren mit einem Sauerstoff-Molekül.",
  ],
  example: "Aluminium + Sauerstoff → Aluminiumoxid: Al + O₂ → Al₂O₃. Sauerstoff: links 2, rechts 3; das kleinste gemeinsame Vielfache ist 6, also 3 O₂ und 2 Al₂O₃. Dann stehen rechts 4 Al, also 4 Al links: 4 Al + 3 O₂ → 2 Al₂O₃.",
  rule: "Formeln nie ändern, nur Koeffizienten davor setzen. Jede Atomsorte muss links und rechts gleich oft vorkommen; am Ende auf die kleinsten ganzen Zahlen kürzen.",
  terms: [
    ["Zweiatomige Elemente", "H₂ · N₂ · O₂ · F₂ · Cl₂ · Br₂ · I₂", "als Moleküle in Gleichungen"],
    ["Koeffizient", "2 MgO = zwei Formeleinheiten MgO", "gibt das Zahlenverhältnis der Teilchen an"],
  ],
  scenes: [
    ["Formel übertragen", "Wasserstoff + Sauerstoff", "Formeln", "H₂ + O₂ → H₂O", q("Warum schreibst du Sauerstoff als O₂?", "Elementarer Sauerstoff besteht aus zweiatomigen Molekülen.", "Weil Sauerstoff zweiwertig ist.", "Weil im Wasser zwei Sauerstoff-Atome sind.", "Gasförmige Nichtmetalle wie O₂, H₂, Cl₂ liegen als Moleküle vor.", "Wie liegt Sauerstoff in der Luft vor?")],
    ["Ausgleichen", "H₂ + O₂ → H₂O", "Koeffizienten", "2 H₂ + O₂ → 2 H₂O", q("Warum darfst du nicht H₂ + O₂ → H₂O₂ schreiben?", "H₂O₂ ist ein anderer Stoff (Wasserstoffperoxid), nicht Wasser.", "Weil Gleichungen kurz sein müssen.", "Weil O₂ nicht reagiert.", "Eine geänderte Formel beschreibt einen anderen Stoff.", "Was darfst du beim Ausgleichen ändern?")],
    ["Kürzen", "4 Na + 2 Cl₂ → 4 NaCl", "kleinste Zahlen", "2 Na + Cl₂ → 2 NaCl", q("Was ist an 4 Na + 2 Cl₂ → 4 NaCl noch zu verbessern?", "Alle Koeffizienten lassen sich durch 2 teilen.", "Die Gleichung ist nicht ausgeglichen.", "NaCl muss Na₂Cl₂ heißen.", "Ausgeglichen ist sie, aber nicht mit den kleinsten ganzen Zahlen.", "Gibt es einen gemeinsamen Teiler?")],
  ],
  check: q("Welche Gleichung ist richtig ausgeglichen?", "2 Fe + 3 Cl₂ → 2 FeCl₃", "Fe + Cl₂ → FeCl₃", "2 Fe + 3 Cl → 2 FeCl₃", "Links 2 Fe und 6 Cl, rechts 2 Fe und 6 Cl; Chlor steht als Cl₂.", "Zähle Fe und Cl auf beiden Seiten."),
  transfer: [
    q("Warum bleibt die Masse bei einer Reaktion im geschlossenen Gefäß gleich?", "Atome werden nur neu verknüpft, keines geht verloren oder entsteht.", "Weil Gase nichts wiegen.", "Weil die Energie gleich bleibt.", "Das ist der Kern der ausgeglichenen Gleichung.", "Was zählst du beim Ausgleichen?"),
    q("Was gibt der Koeffizient 3 in 3 O₂ an?", "Drei Sauerstoff-Moleküle mit zusammen sechs Atomen.", "Drei Sauerstoff-Atome.", "Die Ladung des Sauerstoffs.", "Der Koeffizient zählt ganze Teilchen, der Index die Atome im Teilchen.", "Unterscheide Koeffizient und Index."),
  ],
  lab: makeLab("ausgleichen"),
  practice: coefficients,
});

reactionLesson(SALZE, {
  id: "kennzeichen-energie",
  title: "Kennzeichen chemischer Reaktionen: Stoffe und Energie",
  why: "Ein Wärmepflaster wird warm, ein Kühlpack kalt, und schmelzendes Eis kühlt das Getränk. Nicht alles davon ist eine chemische Reaktion; die Kennzeichen helfen dir zu unterscheiden.",
  explanation: [
    "Eine chemische Reaktion hat zwei Kennzeichen: Es entstehen neue Stoffe mit neuen Eigenschaften (Stoffumwandlung), und es wird Energie umgesetzt. Bei einem physikalischen Vorgang wie Schmelzen, Verdampfen oder Lösen ändert sich nur der Zustand oder die Verteilung; der Stoff bleibt derselbe.",
    "Gibt eine Reaktion Energie an die Umgebung ab, ist sie exotherm (die Verbrennung von Magnesium). Nimmt sie dauerhaft Energie auf, ist sie endotherm (die Zersetzung von Kupfercarbonat, die stoppt, wenn der Brenner ausgeht). Viele Reaktionen brauchen einen Anstoß, die Aktivierungsenergie, auch wenn sie danach von selbst weiterlaufen.",
    "Ein Energiediagramm zeigt die Energie der Ausgangsstoffe links und der Produkte rechts, dazwischen den Berg der Aktivierungsenergie. Liegen die Produkte tiefer, wurde Energie frei (exotherm); liegen sie höher, wurde Energie aufgenommen (endotherm). Die Salzbildung aus den Elementen ist stark exotherm.",
  ],
  example: "Eisen und Schwefel werden gemischt und an einer Stelle erhitzt. Das Gemisch glüht von selbst weiter und es entsteht ein grauschwarzer, nicht magnetischer Feststoff: Eisen(II)-sulfid. Neuer Stoff und Energieabgabe zeigen eine exotherme chemische Reaktion; das Zünden lieferte die Aktivierungsenergie.",
  rule: "Chemische Reaktion = Stoffumwandlung + Energieumsatz. Exotherm: Energie wird frei. Endotherm: Energie wird aufgenommen. Ohne neuen Stoff ist es ein physikalischer Vorgang.",
  terms: [
    ["Exotherm / endotherm", "Energie wird abgegeben / aufgenommen", "Produkte tiefer bzw. höher im Energiediagramm"],
    ["Aktivierungsenergie", "Energieberg zwischen Ausgangsstoffen und Produkten", "Anstoß, den eine Reaktion braucht"],
  ],
  scenes: [
    ["Verbrennung", "Magnesium", "Licht, Wärme", "Magnesiumoxid", q("Woran erkennst du, dass Magnesium chemisch reagiert?", "Ein weißes Pulver mit neuen Eigenschaften entsteht, und Energie wird frei.", "Das Band wird kürzer.", "Es leuchtet hell.", "Erst der neue Stoff zusammen mit dem Energieumsatz zeigt die Reaktion.", "Welche zwei Kennzeichen gehören zusammen?")],
    ["Schmelzen", "Eis", "Energie aufnehmen", "Wasser", q("Warum ist Schmelzen keine chemische Reaktion, obwohl Energie aufgenommen wird?", "Es entsteht kein neuer Stoff; Eis und Wasser sind beides Wasser.", "Weil Eis kalt ist.", "Weil keine Flamme beteiligt ist.", "Energieumsatz allein reicht nicht; es fehlt die Stoffumwandlung.", "Ist Wasser ein neuer Stoff?")],
    ["Zersetzung", "Kupfercarbonat", "Brenner nötig", "Kupferoxid + CO₂", q("Was zeigt, dass die Zersetzung von Kupfercarbonat endotherm ist?", "Sie läuft nur, solange Wärme zugeführt wird.", "Es entsteht ein Gas.", "Die Farbe wechselt von grün nach schwarz.", "Hört die Energiezufuhr auf, stoppt die Reaktion.", "Was passiert ohne Brenner?")],
  ],
  check: q("Im Energiediagramm liegen die Produkte deutlich tiefer als die Ausgangsstoffe. Was bedeutet das?", "Die Reaktion ist exotherm; Energie wird frei.", "Die Reaktion ist endotherm.", "Es findet keine Reaktion statt.", "Die Energiedifferenz wird an die Umgebung abgegeben.", "Wohin geht die Energie, die fehlt?"),
  transfer: [
    q("Ein Streichholz entzündet sich erst durch Reiben. Wozu dient das Reiben?", "Es liefert die Aktivierungsenergie.", "Es macht die Reaktion endotherm.", "Es erzeugt den Sauerstoff.", "Danach läuft die exotherme Verbrennung von selbst weiter.", "Warum brennt ein Streichholz nicht von allein?"),
    q("Ein Kühlpack wird kalt, wenn ein Salz sich im Wasser löst. Was ist das?", "Ein endothermer Vorgang; ob eine Reaktion vorliegt, hängt davon ab, ob ein neuer Stoff entsteht.", "Eine exotherme Reaktion.", "Ein Beweis, dass jede Kälte chemisch ist.", "Lösen nimmt hier Energie aus der Umgebung auf; es entsteht eine Lösung, kein neuer Stoff.", "Prüfe beide Kennzeichen getrennt."),
  ],
  lab: makeLab("energie-reaktion"),
});

reactionLesson(SALZE, {
  id: "salzbildung-redox",
  title: "Salzbildung als Redoxreaktion",
  why: "Natrium ist ein weiches, heftig reagierendes Metall, Chlor ein giftiges Gas. Zusammen bilden sie Kochsalz. Dahinter steckt ein Elektronenübergang, die Redoxreaktion.",
  explanation: [
    "Bei der Salzbildung aus den Elementen gibt das Metallatom Elektronen ab und das Nichtmetallatom nimmt sie auf. Beide erreichen so Edelgaskonfiguration, es entstehen Kationen und Anionen. Die Elektronenabgabe heißt Oxidation, die Elektronenaufnahme Reduktion. Beides geschieht immer gleichzeitig: eine Redoxreaktion.",
    "Nach dem Donator-Akzeptor-Prinzip ist das Metall der Elektronendonator; es heißt Reduktionsmittel, weil es den Partner reduziert, und wird selbst oxidiert. Das Nichtmetall ist der Elektronenakzeptor oder das Oxidationsmittel; es wird reduziert. Beim Bilden der Ionen werden Elektronen übertragen, beim Entladen von Ionen (etwa bei der Elektrolyse) laufen die Übergänge umgekehrt.",
    "Du formulierst Teilgleichungen für Oxidation und Reduktion und gleichst sie so aus, dass gleich viele Elektronen abgegeben und aufgenommen werden. Addiert ergeben sie die Gesamtgleichung, in der keine Elektronen mehr stehen. Im Versuch beobachtest du helles Aufleuchten und Wärme: Die Salzbildung ist stark exotherm.",
  ],
  example: "Magnesium verbrennt mit Sauerstoff. Oxidation: 2 Mg → 2 Mg²⁺ + 4 e⁻. Reduktion: O₂ + 4 e⁻ → 2 O²⁻. Gesamtgleichung: 2 Mg + O₂ → 2 MgO. Magnesium ist das Reduktionsmittel, Sauerstoff das Oxidationsmittel; vier Elektronen werden übertragen.",
  rule: "Oxidation = Elektronenabgabe, Reduktion = Elektronenaufnahme. Reduktionsmittel = Elektronendonator, Oxidationsmittel = Elektronenakzeptor. Abgegebene und aufgenommene Elektronen sind gleich viele.",
  terms: [
    ["Oxidation", "Na → Na⁺ + e⁻", "Elektronenabgabe am Donator"],
    ["Reduktion", "Cl₂ + 2 e⁻ → 2 Cl⁻", "Elektronenaufnahme am Akzeptor"],
    ["Redoxreaktion", "2 Na + Cl₂ → 2 NaCl", "Teilgleichungen addieren, Elektronen kürzen sich"],
  ],
  scenes: [
    ["Oxidation", "Na", "gibt e⁻ ab", "Na⁺", q("Was geschieht mit dem Natrium-Atom bei der Bildung von Natriumchlorid?", "Es gibt ein Elektron ab und wird oxidiert.", "Es nimmt ein Elektron auf und wird reduziert.", "Es teilt ein Elektronenpaar mit Chlor.", "Natrium ist der Elektronendonator.", "Welche Ladung hat das Natrium-Ion?")],
    ["Reduktion", "Cl₂", "nimmt 2 e⁻ auf", "2 Cl⁻", q("Welche Rolle spielt Chlor in der Reaktion?", "Oxidationsmittel: Es nimmt Elektronen auf und wird reduziert.", "Reduktionsmittel: Es gibt Elektronen ab.", "Katalysator: Es bleibt unverändert.", "Chlor ist der Elektronenakzeptor.", "Wer nimmt die Elektronen auf?")],
    ["Bilanz", "Al und Cl₂", "6 e⁻", "2 AlCl₃", q("Warum braucht die Bildung von Aluminiumchlorid drei Chlor-Moleküle auf zwei Aluminium-Atome?", "Zwei Al geben sechs Elektronen ab; drei Cl₂ nehmen sechs auf.", "Weil Aluminium dreiwertig und Chlor zweiwertig ist.", "Weil Chlor im Überschuss vorliegen muss.", "Die Elektronenbilanz der Teilgleichungen bestimmt die Koeffizienten.", "Wie viele Elektronen gibt ein Al-Atom ab?")],
  ],
  check: q("Welche Aussage über das Reduktionsmittel ist richtig?", "Es gibt Elektronen ab und wird dabei selbst oxidiert.", "Es nimmt Elektronen auf und wird reduziert.", "Es kommt in der Gesamtgleichung nicht vor.", "Wer reduziert, gibt Elektronen; dabei wird er selbst oxidiert.", "Donator oder Akzeptor?"),
  transfer: [
    q("Eisen reagiert mit Schwefel zu Eisen(II)-sulfid. Wie lautet die Oxidation?", "Fe → Fe²⁺ + 2 e⁻", "S + 2 e⁻ → S²⁻", "Fe + 2 e⁻ → Fe²⁺", "Die römische II zeigt die Ladung 2+; das Eisen gibt zwei Elektronen ab.", "Elektronen stehen bei der Oxidation rechts."),
    q("Warum stehen in der Gesamtgleichung 2 Na + Cl₂ → 2 NaCl keine Elektronen?", "Abgegebene und aufgenommene Elektronen heben sich beim Addieren auf.", "Bei der Salzbildung wandern keine Elektronen.", "Elektronen werden nie in Gleichungen geschrieben.", "In den Teilgleichungen stehen sie links und rechts gleich oft.", "Addiere die Teilgleichungen."),
  ],
  lab: makeLab("elektronenuebergang"),
  practice: electronTransfer,
});

reactionLesson(SALZE, {
  id: "verhaeltnisformeln",
  title: "Verhältnisformeln von Salzen mit Molekül-Ionen",
  why: "Auf einem Düngersack steht Ammoniumnitrat, auf einer Mineralwasserflasche Hydrogencarbonat und Sulfat. Mit den Ionenladungen kannst du jede Formel selbst aufstellen.",
  explanation: [
    "Ein Salz ist elektrisch neutral: Die positiven Ladungen der Kationen und die negativen der Anionen gleichen sich aus. Die Verhältnisformel gibt das kleinste ganzzahlige Zahlenverhältnis der Ionen an, nicht ein Molekül. Bei Hauptgruppenelementen liest du die Ladung aus dem gekürzten Periodensystem ab; bei Nebengruppenelementen nennt der Name die Ladung als römische Zahl: Eisen(II) ist Fe²⁺, Eisen(III) ist Fe³⁺.",
    "Molekül-Ionen sind geladene Teilchen aus mehreren Atomen. Diese sechs musst du kennen: Ammonium NH₄⁺, Hydroxid OH⁻, Nitrat NO₃⁻, Carbonat CO₃²⁻, Sulfat SO₄²⁻ und Phosphat PO₄³⁻. Kommen sie mehrfach vor, setzt du sie in Klammern: Ca(OH)₂, (NH₄)₂SO₄.",
    "So gehst du vor: Ladungen notieren, kleinstes gemeinsames Vielfaches der Ladungsbeträge bilden, Anzahlen bestimmen, Ladungssumme prüfen. Umgekehrt liest du aus einer Verhältnisformel ab, wie viele Ionen welcher Ladung eine Formeleinheit enthält.",
  ],
  example: "Calciumphosphat: Ca²⁺ und PO₄³⁻. Das kleinste gemeinsame Vielfache von 2 und 3 ist 6: drei Ca²⁺ (+6) und zwei PO₄³⁻ (−6). Verhältnisformel: Ca₃(PO₄)₂. Eine Formeleinheit enthält fünf Ionen.",
  rule: "Summe der Ladungen = 0. Molekül-Ionen bleiben als Einheit erhalten und kommen bei Mehrfachauftreten in Klammern.",
  terms: [
    ["Molekül-Ionen", "NH₄⁺ · OH⁻ · NO₃⁻ · CO₃²⁻ · SO₄²⁻ · PO₄³⁻", "Ammonium, Hydroxid, Nitrat, Carbonat, Sulfat, Phosphat"],
    ["Nebengruppen", "Eisen(II) Fe²⁺ · Eisen(III) Fe³⁺ · Kupfer(II) Cu²⁺", "römische Zahl = Ionenladung"],
    ["Ladungsausgleich", "Al₂O₃: 2 · (+3) + 3 · (−2) = 0", "kleinstes gemeinsames Vielfaches"],
  ],
  scenes: [
    ["Hauptgruppe", "Al³⁺ und O²⁻", "kgV 6", "Al₂O₃", q("Warum ist die Formel von Aluminiumoxid Al₂O₃?", "Zwei Al³⁺ (+6) und drei O²⁻ (−6) gleichen sich aus.", "Aluminium ist zweiwertig, Sauerstoff dreiwertig.", "Weil ein Molekül aus fünf Atomen besteht.", "Die Indizes folgen aus dem Ladungsausgleich.", "Bilde das kgV von 3 und 2.")],
    ["Molekül-Ion", "NH₄⁺ und SO₄²⁻", "Klammer", "(NH₄)₂SO₄", q("Warum steht NH₄ in Ammoniumsulfat in Klammern?", "Zwei ganze Ammonium-Ionen werden gebraucht; die Klammer zeigt, dass der Index für das ganze Ion gilt.", "Weil Ammonium ein Metall ist.", "Klammern sind nur Schmuck.", "Ohne Klammer bedeutete NH₄₂ 42 H-Atome.", "Worauf bezieht sich der Index 2?")],
    ["Nebengruppe", "Eisen(III)-chlorid", "Fe³⁺", "FeCl₃", q("Woher kennst du die Ladung des Eisens in Eisen(III)-chlorid?", "Aus der römischen Zahl III im Namen.", "Aus der Hauptgruppe des Eisens.", "Eisen ist immer dreifach positiv.", "Nebengruppenelemente bilden verschiedene Ionen; der Name sagt welches.", "Was bedeutet die Zahl in Klammern?")],
  ],
  check: q("Welche Verhältnisformel hat Magnesiumnitrat?", "Mg(NO₃)₂", "MgNO₃", "Mg₂NO₃", "Mg²⁺ braucht zwei NO₃⁻; das Nitrat-Ion steht in Klammern.", "Ladungen: 2+ und 1−."),
  transfer: [
    q("Wie viele Ionen enthält eine Formeleinheit Fe₂(SO₄)₃ und welche Ladung hat das Eisen?", "Fünf Ionen; Fe³⁺.", "Sieben Ionen; Fe²⁺.", "Fünf Ionen; Fe²⁺.", "Zwei Fe und drei SO₄²⁻ (−6): Jedes Fe trägt +3.", "Rechne aus der Sulfat-Ladung zurück."),
    q("Ammoniumphosphat ist ein Dünger. Welche Formel hat es?", "(NH₄)₃PO₄", "NH₄PO₄", "(NH₄)₂PO₄", "Drei NH₄⁺ gleichen ein PO₄³⁻ aus.", "Phosphat ist dreifach negativ."),
  ],
  lab: makeLab("salzformel"),
  practice: ionsPerUnit,
});

reactionLesson(SALZE, {
  id: "ionengitter-eigenschaften",
  title: "Ionengitter und Eigenschaften der Salze",
  why: "Salz schmilzt erst bei 801 °C, zerspringt unter dem Hammer und leitet als Lösung den Strom. Ofenauskleidungen aus Magnesiumoxid halten noch viel höhere Temperaturen aus. Das Ionengitter erklärt, wofür Salze als Werkstoffe taugen.",
  explanation: [
    "In einem festen Salz ziehen sich entgegengesetzt geladene Ionen in alle Richtungen an. Jedes Ion ist von möglichst vielen Gegenionen umgeben; so entsteht ein regelmäßiges Ionengitter, beim Natriumchlorid ist jedes Ion von sechs Gegenionen umgeben. Diese ungerichtete, elektrostatische Anziehung heißt Ionenbindung. Ein Salzkristall ist im Prinzip ein einziges riesiges Gitter.",
    "Aus dem Gitter folgen die Eigenschaften. Hohe Schmelztemperaturen: Viele starke Anziehungen müssen überwunden werden; höhere Ionenladungen (Mg²⁺, O²⁻) machen die Anziehung stärker. Sprödigkeit: Verschiebt ein Schlag eine Ionenschicht um eine Lage, stehen sich gleich geladene Ionen gegenüber und stoßen sich ab, der Kristall bricht. Elektrische Leitfähigkeit: Feste Salze leiten nicht, Schmelzen und Lösungen schon, weil die Ionen dort beweglich sind.",
    "Viele, aber nicht alle Salze lösen sich in Wasser; Calciumcarbonat und Magnesiumoxid sind praktisch unlöslich. Aus gesättigten Lösungen kristallisieren Salze beim Verdunsten des Wassers wieder aus. Diese Eigenschaften entscheiden über die Verwendung: Magnesiumoxid als feuerfester Werkstoff, Gips (Calciumsulfat) als Baustoff, Natriumchlorid als Streusalz.",
  ],
  example: "Kochsalz im Versuch: Der Kristall leitet nicht. Nach dem Lösen in Wasser leuchtet die Lampe des Leitfähigkeitsprüfers. Die Wasser-Moleküle haben die Ionen aus dem Gitter gelöst, die Ionen wandern jetzt zu den Elektroden.",
  rule: "Ionengitter: allseitige Anziehung entgegengesetzter Ladungen. Daraus folgen hohe Schmelztemperatur, Sprödigkeit und Leitfähigkeit nur in Schmelze und Lösung.",
  terms: [
    ["Ionenbindung", "elektrostatische Anziehung zwischen Kationen und Anionen", "ungerichtet, in alle Raumrichtungen"],
    ["Eigenschaften der Salze", "hohe Schmelztemperatur · spröde · Schmelze und Lösung leiten", "aus dem Gitteraufbau erklärt"],
  ],
  scenes: [
    ["Leitfähigkeit", "Salzkristall", "Strom?", "leitet nicht", q("Warum leitet ein fester Kochsalzkristall keinen Strom?", "Die Ionen sitzen fest im Gitter und können nicht wandern.", "Er enthält keine geladenen Teilchen.", "Kochsalz ist ein Metall.", "Leitfähigkeit braucht bewegliche Ladungsträger.", "Was muss sich bewegen, damit Strom fließt?")],
    ["Sprödigkeit", "Hammerschlag", "Schicht verschoben", "Bruch", q("Warum zerspringt ein Salzkristall beim Schlag?", "Gleich geladene Ionen geraten nebeneinander und stoßen sich ab.", "Die Ionen verdampfen.", "Die Elektronen wandern aus.", "Schon eine Verschiebung um eine Ionenlage kehrt Anziehung in Abstoßung um.", "Was liegt nach dem Verschieben nebeneinander?")],
    ["Schmelztemperatur", "NaCl 801 °C", "Vergleich", "MgO 2852 °C", q("Warum schmilzt Magnesiumoxid viel höher als Natriumchlorid?", "Die doppelt geladenen Ionen Mg²⁺ und O²⁻ ziehen sich stärker an.", "Magnesiumoxid ist ein Molekül.", "Natriumchlorid ist kein Salz.", "Höhere Ionenladungen bedeuten stärkere Anziehung im Gitter.", "Vergleiche die Ionenladungen.")],
  ],
  check: q("In welchem Zustand leitet Natriumchlorid den elektrischen Strom?", "Als Schmelze und als wässrige Lösung.", "Nur als fester Kristall.", "Gar nicht, Salze sind Isolatoren.", "In Schmelze und Lösung sind die Ionen beweglich.", "Wo können die Ionen wandern?"),
  transfer: [
    q("Ein Werkstoff soll einen Schmelzofen bei 1800 °C auskleiden. Welches Salz eignet sich?", "Magnesiumoxid, Schmelztemperatur 2852 °C.", "Natriumchlorid, Schmelztemperatur 801 °C.", "Kaliumnitrat, Schmelztemperatur 334 °C.", "Nur ein Salz mit sehr starkem Ionengitter bleibt fest.", "Welches Salz schmilzt erst über 1800 °C?"),
    q("Warum ist Calciumcarbonat als Baustoff (Kalkstein) besser geeignet als Natriumchlorid?", "Es ist in Wasser praktisch unlöslich und wird vom Regen kaum gelöst.", "Es leitet den Strom besser.", "Es ist weicher als Kochsalz.", "Ein Baustoff im Freien muss wasserbeständig sein.", "Was macht Regen mit Kochsalz?"),
  ],
  lab: makeLab("ionengitter"),
});

reactionLesson(SALZE, {
  id: "elektrolyse-akku",
  title: "Freiwillige und erzwungene Redoxreaktionen: Elektrolyse und Akku",
  why: "Ein Handy-Akku wird geladen und wieder entladen, hunderte Male. Dahinter steckt eine Redoxreaktion, die in beide Richtungen laufen kann: freiwillig beim Entladen, erzwungen beim Laden.",
  explanation: [
    "Zink reagiert mit Iod freiwillig zu Zinkiodid: Zink gibt Elektronen ab, Iod nimmt sie auf. Dabei wird Energie frei. Legt man an eine Zinkiodid-Lösung eine ausreichend hohe Gleichspannung, läuft die Reaktion umgekehrt: Am Minuspol (Kathode) nehmen Zink-Ionen Elektronen auf und scheiden sich als Zink ab; am Pluspol (Anode) geben Iodid-Ionen Elektronen ab und bilden Iod. Eine durch elektrische Energie erzwungene Redoxreaktion heißt Elektrolyse.",
    "Eine Elektrolyse braucht eine Mindestspannung, die Zersetzungsspannung; darunter läuft praktisch nichts ab. Bei der Elektrolyse wird elektrische Energie in chemische Energie umgewandelt. Beim freiwilligen Rückweg wird die gespeicherte chemische Energie wieder als elektrische Energie frei.",
    "Der Vergleich zeigt: Redoxreaktionen sind umkehrbar. Genau das nutzt ein Akku. Laden ist eine Elektrolyse, Entladen die freiwillige Redoxreaktion in Gegenrichtung. In der Zink-Iod-Zelle wird beim Entladen das abgeschiedene Zink wieder zu Zink-Ionen oxidiert und das Iod zu Iodid-Ionen reduziert.",
  ],
  example: "Elektrolyse von Zinkiodid-Lösung bei etwa 3 V: Minuspol Zn²⁺ + 2 e⁻ → Zn (graue Zinkkristalle), Pluspol 2 I⁻ → I₂ + 2 e⁻ (braune Schlieren). Ersetzt man danach die Spannungsquelle durch eine Leuchtdiode, leuchtet sie kurz: Zn → Zn²⁺ + 2 e⁻ und I₂ + 2 e⁻ → 2 I⁻ laufen freiwillig ab.",
  rule: "Elektrolyse = erzwungene Redoxreaktion (elektrische → chemische Energie). Die Gegenrichtung läuft freiwillig (chemische → elektrische Energie). Laden und Entladen eines Akkus sind diese beiden Richtungen.",
  terms: [
    ["Elektrolyse", "ZnI₂ → Zn + I₂ (mit Gleichspannung)", "Kathode (−): Reduktion · Anode (+): Oxidation"],
    ["Entladen", "Zn + I₂ → ZnI₂", "freiwillig, liefert elektrische Energie"],
    ["Zersetzungsspannung", "Mindestspannung für die Elektrolyse", "darunter keine sichtbare Abscheidung"],
  ],
  scenes: [
    ["Minuspol", "Zn²⁺ am Minuspol", "nimmt 2 e⁻ auf", "Zn", q("Welcher Vorgang läuft bei der Elektrolyse am Minuspol ab?", "Reduktion: Zink-Ionen nehmen Elektronen auf.", "Oxidation: Zink gibt Elektronen ab.", "Iod entsteht aus Iodid.", "Der Minuspol liefert Elektronen; Kationen werden dort reduziert.", "Wo kommen die Elektronen aus der Quelle an?")],
    ["Pluspol", "I⁻ am Pluspol", "gibt e⁻ ab", "I₂", q("Warum bildet sich am Pluspol Iod?", "Iodid-Ionen geben dort Elektronen ab und werden oxidiert.", "Iod-Atome werden vom Pluspol angezogen und bleiben ungeladen.", "Zink wird dort reduziert.", "Anionen wandern zum Pluspol und werden entladen.", "Welche Ionen sind negativ?")],
    ["Akku", "Laden ↔ Entladen", "umkehrbar", "Speicher", q("Warum lässt sich ein Akku wieder aufladen?", "Die Redoxreaktion des Entladens kann durch Elektrolyse umgekehrt werden.", "Weil er beim Entladen keine Stoffe umsetzt.", "Weil Strom im Akku als Elektronen gelagert wird.", "Laden erzwingt die Rückreaktion und speichert Energie chemisch.", "Welche Richtung läuft freiwillig?")],
  ],
  check: q("Was unterscheidet die Elektrolyse von der freiwilligen Reaktion Zink + Iod?", "Sie läuft nur mit äußerer Spannung ab und wandelt elektrische in chemische Energie um.", "Bei ihr werden keine Elektronen übertragen.", "Sie ist immer schneller.", "Die Elektrolyse ist eine erzwungene Redoxreaktion.", "Wer liefert die Energie?"),
  transfer: [
    q("Eine Zinkiodid-Lösung wird mit 1 V elektrolysiert, nichts passiert. Warum?", "Die Spannung liegt unter der Zersetzungsspannung.", "Zinkiodid ist kein Elektrolyt.", "Bei 1 V wird die Reaktion exotherm.", "Erst ab einer Mindestspannung wird die Reaktion erzwungen.", "Reicht jede Spannung?"),
    q("Beim Entladen eines Akkus treibt ein Elektronenfluss eine Lampe an. Welche Energieumwandlung findet statt?", "Chemische Energie wird in elektrische Energie umgewandelt.", "Elektrische Energie wird in chemische Energie umgewandelt.", "Es wird keine Energie umgewandelt.", "Entladen ist die freiwillige Richtung der Redoxreaktion.", "Was liefert die Lampenenergie?"),
  ],
  lab: makeLab("elektrolyse-zinkiodid"),
});
