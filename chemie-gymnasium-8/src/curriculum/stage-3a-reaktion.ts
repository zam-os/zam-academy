import { fmtSigned, PSE } from "../chemistry/model";
import { MINUS } from "../exercises/format";
import { makeLab } from "../lab/definitions";
import type { Lesson } from "../model/types";
import { cases, cc, choiceField, lesson, numberField, withSlips } from "./helpers";

const id = "reaktion";

export const REAKTION_LESSONS_A: Lesson[] = [
  lesson(id, 1, {
    id: "stoff-energie-umsatz",
    title: "Chemische Reaktion: Stoff- und Energieumsatz",
    subtitle: "Stoffe verschwinden, neue entstehen, Energie wird umgesetzt – Abgrenzung vom physikalischen Vorgang",
    bindings: { NTG: 3 },
    why: "Eine Kerze, die schmilzt, und eine Kerze, die brennt: Nur eines davon ist eine chemische Reaktion. Woran erkennst du den Unterschied?",
    html: "<p>Bei einer <strong>chemischen Reaktion</strong> verschwinden die Ausgangsstoffe (<strong>Edukte</strong>), und es entstehen neue Stoffe (<strong>Produkte</strong>) mit anderen Eigenschaften. Das ist der <strong>Stoffumsatz</strong>. Gleichzeitig wird immer Energie umgesetzt, zum Beispiel als Wärme, Licht (Strahlung) oder elektrische Arbeit: der <strong>Energieumsatz</strong>. Stoff- und Energieumsatz zusammen kennzeichnen eine chemische Reaktion auf der Stoffebene. Man schreibt sie als <strong>Reaktionsschema</strong>: Edukte → Produkte.</p><p>Bei einem <strong>physikalischen Vorgang</strong> wie Schmelzen, Verdampfen oder Lösen ändern sich nur Zustand oder Form; die Stoffe selbst bleiben erhalten. Schmilzt Kerzenwachs, erhältst du beim Abkühlen wieder Wachs. Verbrennt Kerzenwachs, entstehen Kohlenstoffdioxid und Wasser, und es wird Wärme und Licht abgegeben.</p><div class=\"example\"><strong>Beispiel:</strong> Kupfer (rötlich, glänzend) + Schwefel (gelb) → Kupfersulfid (schwarz, spröde). Das Gemisch glüht nach dem Zünden von selbst weiter: Es wird Energie abgegeben. Beides zeigt eine chemische Reaktion.</div>",
    rule: "Chemische Reaktion = Stoffumsatz (Edukte verschwinden, Produkte mit neuen Eigenschaften entstehen) + Energieumsatz · physikalischer Vorgang: Stoffe bleiben erhalten",
    terms: [
      ["Reaktionsschema", "Edukte → Produkte", "z. B. Kupfer + Schwefel → Kupfersulfid"],
      ["Stoffumsatz", "neue Stoffe mit neuen Eigenschaften", "Kennzeichen auf der Stoffebene"],
      ["Energieumsatz", "Wärme · Licht (Strahlung) · elektrische Arbeit", "begleitet jede chemische Reaktion"],
    ],
    quiz: [
      "Welcher Vorgang ist eine chemische Reaktion?",
      "Ein Magnesiumband verbrennt zu weißem Pulver.",
      "Ein Eiswürfel schmilzt zu Wasser.",
      "Aus Magnesium und Sauerstoff entsteht der neue Stoff Magnesiumoxid; dabei werden Licht und Wärme frei.",
    ],
    lab: makeLab("reaktionsmerkmale"),
    exercises: [
      cases(
        "reaktion-oder-nicht",
        [
          cc("Zucker löst sich in Tee. Was liegt vor?", "Ein physikalischer Vorgang", ["Eine chemische Reaktion", "Eine Verbrennung"], "Der Zucker bleibt erhalten; der Tee schmeckt süß.", "Ist danach noch Zucker vorhanden?"),
          cc("Ein Eisennagel rostet. Was liegt vor?", "Eine chemische Reaktion", ["Ein physikalischer Vorgang", "Ein Lösevorgang"], "Rost ist ein neuer Stoff mit anderen Eigenschaften als Eisen.", "Hat Rost dieselben Eigenschaften wie Eisen?"),
          cc("Wie nennt man die Ausgangsstoffe einer chemischen Reaktion?", "Edukte", ["Produkte", "Indikatoren"], "Edukte → Produkte.", "Was steht links vom Pfeil?"),
        ],
        [
          cc("Woran erkennst du beim Verbrennen von Holz, dass eine chemische Reaktion abläuft?", "Holz verschwindet, Asche, Kohlenstoffdioxid und Wasser entstehen, und es werden Wärme und Licht frei.", ["Das Holz wird nur kleiner.", "Das Holz schmilzt wie Wachs."], "Stoffumsatz und Energieumsatz kennzeichnen die Reaktion.", "Welche neuen Stoffe entstehen?"),
          cc("Wasser wird erhitzt und verdampft; der Dampf kondensiert an einer kalten Platte. Was folgt daraus?", "Ein physikalischer Vorgang, denn aus dem Dampf entsteht wieder Wasser.", ["Eine chemische Reaktion, weil Energie zugeführt wird.", "Eine chemische Reaktion, weil sich der Zustand ändert."], "Energiezufuhr allein reicht nicht; entscheidend ist, ob neue Stoffe entstehen.", "Entsteht ein neuer Stoff?"),
        ],
      ),
      cases(
        "stoffebene",
        [
          cc("Was ist bei jeder chemischen Reaktion zu beobachten?", "Neue Stoffe entstehen, und Energie wird umgesetzt.", ["Es entsteht immer eine Flamme.", "Es wird immer ein Gas frei."], "Flammen und Gase treten oft auf, sind aber kein Muss.", "Welche zwei Umsätze gibt es immer?"),
          cc("Welche Form des Energieumsatzes tritt bei einer Batterie auf?", "Elektrische Arbeit", ["Nur Licht", "Gar keine"], "In einer Batterie liefert eine chemische Reaktion elektrische Energie.", "Was liefert eine Batterie?"),
        ],
        [
          cc("Ein Sportler knickt einen Kühlbeutel; der Beutel wird kalt. Warum ist das eine chemische Reaktion, obwohl nichts brennt?", "Im Beutel reagieren Stoffe zu neuen Stoffen und nehmen dabei Wärme aus der Umgebung auf.", ["Weil Kälte immer eine Reaktion anzeigt.", "Es ist keine Reaktion, weil nichts verbrennt."], "Auch die Aufnahme von Energie ist ein Energieumsatz.", "Wird Energie abgegeben oder aufgenommen?"),
          cc("Woran erkennst du, dass beim Mischen von Eisen- und Schwefelpulver noch keine Reaktion stattgefunden hat?", "Der Magnet zieht das Eisen noch heraus; die Stoffe haben ihre Eigenschaften behalten.", ["Weil das Gemisch grau-gelb ist.", "Weil keine Atome vorhanden sind."], "Erst nach dem Erhitzen entsteht das nicht magnetische Eisensulfid.", "Lässt sich das Eisen noch abtrennen?"),
        ],
      ),
    ],
  }),
  lesson(id, 2, {
    id: "exo-endotherm",
    title: "Exotherme und endotherme Reaktionen",
    subtitle: "Innere Energie, Energieänderung ΔEᵢ und Energiediagramm",
    bindings: { NTG: 3 },
    why: "Taschenwärmer und Kühlpack funktionieren beide chemisch – der eine gibt Energie ab, der andere nimmt sie auf.",
    html: "<p>Jeder Stoff besitzt eine <strong>innere Energie E<sub>i</sub></strong>. Bei einer Reaktion unterscheiden sich die innere Energie der Edukte und die der Produkte. Ist die innere Energie der Produkte <strong>kleiner</strong>, wird die Differenz an die Umgebung abgegeben: Die Reaktion ist <strong>exotherm</strong>, ΔE<sub>i</sub> = E<sub>i</sub>(Produkte) − E<sub>i</sub>(Edukte) &lt; 0. Ist sie <strong>größer</strong>, muss Energie aus der Umgebung aufgenommen werden: Die Reaktion ist <strong>endotherm</strong>, ΔE<sub>i</sub> &gt; 0. Die Energie tritt als Wärme, Licht (Strahlung) oder Arbeit auf.</p><p>Im <strong>Energiediagramm</strong> trägst du die innere Energie gegen den Reaktionsverlauf auf: Edukte links, Produkte rechts, dazwischen ein Berg für die Aktivierung. Der Höhenunterschied zwischen Edukten und Produkten ist ΔE<sub>i</sub>.</p><div class=\"example\"><strong>Beispiel:</strong> Bei einer Reaktion haben die Edukte E<sub>i</sub> = 80 kJ, die Produkte E<sub>i</sub> = 20 kJ (Modellwerte). ΔE<sub>i</sub> = 20 kJ − 80 kJ = −60 kJ: Die Reaktion ist exotherm und gibt 60 kJ an die Umgebung ab.</div>",
    rule: "ΔEᵢ = Eᵢ(Produkte) − Eᵢ(Edukte) · exotherm: ΔEᵢ < 0, Energie wird abgegeben · endotherm: ΔEᵢ > 0, Energie wird aufgenommen",
    terms: [
      ["Energieänderung", "ΔE<sub>i</sub> = E<sub>i</sub>(Produkte) − E<sub>i</sub>(Edukte)", "Eᵢ innere Energie in kJ"],
      ["exotherm", "ΔE<sub>i</sub> &lt; 0", "Energie wird an die Umgebung abgegeben"],
      ["endotherm", "ΔE<sub>i</sub> &gt; 0", "Energie wird aus der Umgebung aufgenommen"],
    ],
    quiz: [
      "Im Energiediagramm liegen die Produkte tiefer als die Edukte. Was gilt?",
      "Die Reaktion ist exotherm; Energie wird an die Umgebung abgegeben.",
      "Die Reaktion ist endotherm; Energie wird aufgenommen.",
      "Tiefer liegende Produkte bedeuten ΔEᵢ < 0: Die Differenz wird frei.",
    ],
    lab: makeLab("energiediagramm"),
    exercises: [
      {
        id: "delta-ei",
        make(rng, level) {
          const ee = rng.pick([40, 60, 80, 100, 120]);
          let ep = rng.pick([20, 40, 60, 80, 100, 140, 160]);
          if (ep === ee) ep += 20;
          const d = ep - ee;
          const exo = d < 0;
          if (level === 1) {
            return {
              prompt: `Die Edukte einer Reaktion haben die innere Energie ${ee} kJ, die Produkte ${ep} kJ (Modellwerte). Berechne ΔEᵢ und entscheide, ob die Reaktion exotherm oder endotherm ist.`,
              given: [`Eᵢ(Edukte) = ${ee} kJ`, `Eᵢ(Produkte) = ${ep} kJ`],
              formulaHint: "ΔEᵢ = Eᵢ(Produkte) − Eᵢ(Edukte); negatives Vorzeichen bedeutet exotherm",
              fields: [
                withSlips(numberField("ΔEᵢ =", d, "kJ", 0), [-d, "Rechne Produkte minus Edukte, nicht umgekehrt."]),
                choiceField(rng, "Die Reaktion ist", exo ? "exotherm" : "endotherm", [exo ? "endotherm" : "exotherm"]),
              ],
              steps: [
                "ΔEᵢ = Eᵢ(Produkte) − Eᵢ(Edukte).",
                `ΔEᵢ = ${ep} kJ − ${ee} kJ = ${fmtSigned(d, 0, "kJ")}.`,
                `<strong>ΔEᵢ = ${fmtSigned(d, 0, "kJ")}: ${exo ? "exotherm" : "endotherm"}</strong>`,
              ],
            };
          }
          const released = rng.pick([30, 45, 60, 90, 120]);
          const start = rng.pick([150, 180, 200, 250]);
          const endotherm = rng.int(0, 1) === 1;
          const prod = endotherm ? start + released : start - released;
          return {
            prompt: endotherm
              ? `Eine Reaktion nimmt ${released} kJ aus der Umgebung auf. Die Edukte haben die innere Energie ${start} kJ (Modellwert). Welche innere Energie haben die Produkte?`
              : `Eine Reaktion gibt ${released} kJ Wärme an die Umgebung ab. Die Edukte haben die innere Energie ${start} kJ (Modellwert). Welche innere Energie haben die Produkte?`,
            given: [],
            formulaHint: "Eᵢ(Produkte) = Eᵢ(Edukte) + ΔEᵢ; abgegebene Energie: ΔEᵢ negativ",
            fields: [
              withSlips(
                numberField("Eᵢ(Produkte) =", prod, "kJ", 0),
                [endotherm ? start - released : start + released, endotherm ? "Aufgenommene Energie erhöht die innere Energie der Produkte." : "Abgegebene Energie fehlt den Produkten: Ihre innere Energie ist kleiner."],
              ),
            ],
            steps: [
              `ΔEᵢ = ${endotherm ? "+" : MINUS}${released} kJ (${endotherm ? "endotherm" : "exotherm"}).`,
              `Eᵢ(Produkte) = ${start} kJ ${endotherm ? "+" : MINUS} ${released} kJ = ${prod} kJ.`,
              `<strong>Eᵢ(Produkte) = ${prod} kJ</strong>`,
            ],
          };
        },
      },
      cases(
        "exo-endo-alltag",
        [
          cc("Ein Taschenwärmer wird warm. Welche Reaktion läuft ab?", "exotherm", ["endotherm", "keine Reaktion"], "Energie wird als Wärme an die Umgebung abgegeben.", "Wird Wärme frei oder aufgenommen?"),
          cc("Was bedeutet ΔEᵢ > 0?", "Die Reaktion ist endotherm und nimmt Energie auf.", ["Die Reaktion ist exotherm.", "Es wird keine Energie umgesetzt."], "Die Produkte haben mehr innere Energie als die Edukte.", "Liegen die Produkte höher oder tiefer?"),
        ],
        [
          cc("Zum Zerlegen von Wasser in Wasserstoff und Sauerstoff muss ständig Strom zugeführt werden. Was folgt?", "Die Zerlegung ist endotherm; die umgekehrte Bildung von Wasser ist exotherm.", ["Die Zerlegung ist exotherm.", "Beide Richtungen sind endotherm."], "Hin- und Rückreaktion haben entgegengesetzte Energieänderungen.", "Was passiert, wenn man den Strom abschaltet?"),
          cc("Warum muss man bei einer exothermen Reaktion wie dem Verbrennen von Holz trotzdem erst anzünden?", "Die Reaktion muss zuerst aktiviert werden; danach liefert sie selbst genug Energie.", ["Weil exotherme Reaktionen Energie aufnehmen.", "Weil Holz sonst nicht exotherm reagiert."], "Exotherm beschreibt die Gesamtbilanz, nicht den Start.", "Was zeigt der Berg im Energiediagramm?"),
        ],
      ),
    ],
  }),
  lesson(id, 3, {
    id: "aktivierung-katalyse",
    title: "Aktivierung und Katalyse",
    subtitle: "Aktivierungsenergie, Katalysator und katalysierte Reaktion im Energiediagramm",
    bindings: { NTG: 3 },
    why: "Ein Zuckerwürfel brennt nicht mit dem Feuerzeug, aber mit etwas Asche darauf. Warum hilft ein Stoff, der selbst nicht verbraucht wird?",
    html: "<p>Auch exotherme Reaktionen laufen meist nicht von selbst an: Sie müssen <strong>aktiviert</strong> werden, etwa durch Erhitzen oder einen Funken. Die dafür mindestens nötige Energie heißt <strong>Aktivierungsenergie E<sub>A</sub></strong>; im Energiediagramm ist sie der Berg zwischen Edukten und Gipfel.</p><p>Ein <strong>Katalysator</strong> ist ein Stoff, der die Aktivierungsenergie <strong>herabsetzt</strong>, sodass die Reaktion leichter oder schneller abläuft. Er liegt nach der Reaktion <strong>unverändert</strong> vor und wird nicht verbraucht. An der <strong>Energieänderung ΔE<sub>i</sub></strong> ändert er nichts: Edukte und Produkte liegen im Diagramm gleich hoch, nur der Berg ist niedriger.</p><div class=\"example\"><strong>Beispiel:</strong> Wasserstoffperoxid zerfällt bei Raumtemperatur kaum. Gibt man etwas Braunstein (Mangan(IV)-oxid) hinzu, schäumt die Lösung auf, und ein glimmender Span flammt im entstehenden Gas auf (Sauerstoff). Der Braunstein lässt sich danach abfiltrieren und hat dieselbe Masse wie vorher.</div>",
    rule: "Aktivierungsenergie E<sub>A</sub>: Mindestenergie zum Start · Katalysator: senkt E<sub>A</sub>, wird nicht verbraucht, ändert ΔEᵢ nicht",
    terms: [
      ["Aktivierungsenergie", "E<sub>A</sub>", "Mindestenergie, damit die Reaktion startet"],
      ["Katalysator", "senkt E<sub>A</sub>, liegt nach der Reaktion unverändert vor", "z. B. Braunstein, Platin, Enzyme"],
      ["Diagramm mit Katalysator", "niedrigerer Berg, gleiches ΔE<sub>i</sub>", "Edukte und Produkte bleiben gleich hoch"],
    ],
    quiz: [
      "Was ändert ein Katalysator im Energiediagramm?",
      "Er senkt die Aktivierungsenergie; die Energieänderung ΔEᵢ bleibt gleich.",
      "Er macht aus einer endothermen eine exotherme Reaktion.",
      "Ein Katalysator senkt nur den Berg; Anfangs- und Endniveau bleiben gleich.",
    ],
    lab: makeLab("katalyse"),
    exercises: [
      cases(
        "katalysator",
        [
          cc("Was geschieht mit einem Katalysator während der Reaktion?", "Er wird nicht verbraucht und liegt danach unverändert vor.", ["Er wird vollständig verbraucht.", "Er wird zum Produkt der Reaktion."], "Deshalb genügen oft kleine Mengen eines Katalysators.", "Wie viel Braunstein ist nach dem Versuch übrig?"),
          cc("Was ist die Aktivierungsenergie?", "Die Mindestenergie, die zum Start einer Reaktion nötig ist", ["Die Energie, die eine Reaktion insgesamt abgibt", "Die Energie der Produkte"], "Sie entspricht dem Berg im Energiediagramm.", "Wofür braucht man das Streichholz?"),
          cc("Wie weist du nach, dass beim Zerfall von Wasserstoffperoxid mit Braunstein Sauerstoff entsteht?", "Mit der Glimmspanprobe", ["Mit der Kalkwasserprobe", "Mit Rotkohlsaft"], "Ein glimmender Span flammt im Sauerstoff auf.", "Welcher Gasnachweis passt zu Sauerstoff?"),
        ],
        [
          cc("Warum läuft eine Reaktion mit Katalysator schneller ab, obwohl gleich viel Energie frei wird?", "Mehr Teilchen erreichen die niedrigere Aktivierungsenergie; ΔEᵢ ist unverändert.", ["Der Katalysator liefert zusätzliche Energie.", "Der Katalysator erhöht die Energie der Produkte."], "Der Katalysator senkt die Schwelle, nicht die Gesamtbilanz.", "Ändert sich die Höhe des Berges oder die der Produkte?"),
          cc("Wie zeigst du, dass Braunstein beim Zerfall von Wasserstoffperoxid nicht verbraucht wird?", "Braunstein vorher wiegen, nach dem Versuch abfiltrieren, trocknen und erneut wiegen.", ["Den Braunstein nach dem Versuch wegwerfen.", "Die Farbe des Wasserstoffperoxids vergleichen."], "Gleiche Masse vor und nach dem Versuch zeigt: Der Katalysator wurde nicht verbraucht.", "Welche Messung vergleicht vorher und nachher?"),
        ],
      ),
      cases(
        "aktivierung",
        [
          cc("Warum entzündet sich ein Streichholz nicht von selbst, obwohl die Verbrennung exotherm ist?", "Die Aktivierungsenergie muss erst durch Reiben zugeführt werden.", ["Weil die Verbrennung endotherm ist.", "Weil Streichhölzer keine Energie enthalten."], "Erst die Reibungswärme überwindet den Berg.", "Was liefert das Reiben?"),
          cc("Wozu dient der Katalysator im Auto?", "Er beschleunigt die Umwandlung giftiger Abgase in weniger schädliche Stoffe.", ["Er erhöht die Motorleistung.", "Er erzeugt zusätzlichen Kraftstoff."], "Edelmetalle wie Platin senken die Aktivierungsenergie der Abgasreaktionen.", "Was macht ein Katalysator mit Reaktionen?"),
        ],
        [
          cc("Ein Zuckerwürfel brennt erst, wenn man etwas Holzasche darauf streut. Wie deutest du das?", "Bestandteile der Asche wirken als Katalysator und senken die Aktivierungsenergie.", ["Die Asche ist der eigentliche Brennstoff.", "Die Asche macht die Verbrennung endotherm."], "Mit Katalysator reicht die Energie der Flamme zur Aktivierung.", "Wird die Asche verbraucht?"),
          cc("Zeichne gedanklich ein Energiediagramm einer exothermen Reaktion mit und ohne Katalysator. Was ist gleich?", "Die Höhe von Edukten und Produkten und damit ΔEᵢ", ["Die Höhe des Berges", "Nichts, beide Kurven sind völlig verschieden"], "Nur der Gipfel ist mit Katalysator niedriger.", "Welche Niveaus ändert ein Katalysator nicht?"),
        ],
      ),
    ],
  }),
  lesson(id, 4, {
    id: "dalton-atommodell",
    title: "Das Atommodell nach Dalton",
    subtitle: "Atomarten, Atomsymbole und Reaktion als Umgruppierung von Atomen",
    bindings: { NTG: 3 },
    why: "Warum entstehen bei einer Reaktion neue Stoffe, ohne dass etwas verloren geht? John Dalton fand um 1808 ein Modell, das beides erklärt.",
    html: "<p>Das einfache Teilchenmodell kennt nur gleiche Teilchen eines Stoffes; es erklärt nicht, wie aus Stoffen neue entstehen. <strong>John Dalton</strong> entwickelte deshalb ein <strong>Atommodell</strong>:</p><ul><li>Alle Stoffe bestehen aus kleinsten, unteilbaren Teilchen, den <strong>Atomen</strong>.</li><li>Atome eines Elements sind untereinander gleich (gleiche Masse und Größe); Atome verschiedener Elemente unterscheiden sich. Es gibt so viele <strong>Atomarten</strong> wie Elemente.</li><li>Atome werden bei chemischen Reaktionen weder vernichtet noch neu geschaffen. Sie werden nur <strong>umgruppiert</strong> und verbinden sich in bestimmten Anzahlverhältnissen.</li></ul><p>Jede Atomart hat ein <strong>Atomsymbol</strong> aus dem Periodensystem, z. B. H für Wasserstoff, O für Sauerstoff, Fe für Eisen (lateinisch ferrum). Damit erklärst du die Stoffänderung: Es entstehen neue Verbände von Atomen und damit neue Stoffe. Und weil keine Atome verloren gehen, bleibt die Masse erhalten.</p><div class=\"example\"><strong>Beispiel:</strong> Wasserstoff + Sauerstoff → Wasser. Vorher: zwei H<sub>2</sub>-Moleküle und ein O<sub>2</sub>-Molekül (4 H-Atome, 2 O-Atome). Nachher: zwei H<sub>2</sub>O-Moleküle (4 H-Atome, 2 O-Atome). Die Atome sind neu verbunden, ihre Anzahl ist gleich.</div>",
    rule: "Dalton: Atome sind unteilbar · Atome eines Elements sind gleich, verschiedener Elemente verschieden · Reaktion = Umgruppierung von Atomen, keine Atome gehen verloren",
    terms: [
      ["Atomart", "alle Atome eines Elements", "gleiche Masse und Größe nach Dalton"],
      ["Atomsymbol", "H · C · N · O · Na · Fe · Cu", "aus dem Periodensystem, oft aus dem Lateinischen"],
      ["Umgruppierung", "Atome trennen sich und verbinden sich neu", "erklärt neue Stoffe und Massenerhaltung"],
    ],
    quiz: [
      "Wie erklärt Daltons Modell, dass bei einer Reaktion neue Stoffe entstehen?",
      "Die Atome werden umgruppiert und bilden neue Verbände.",
      "Atome werden vernichtet und neue Atome entstehen.",
      "Die Atome bleiben erhalten; nur ihre Anordnung und Verbindung ändern sich.",
    ],
    lab: makeLab("umgruppierung"),
    exercises: [
      cases(
        "dalton-postulate",
        [
          cc("Was sagt Dalton über die Atome eines Elements?", "Sie sind untereinander gleich.", ["Sie sind alle verschieden groß.", "Sie bestehen aus verschiedenen Atomarten."], "Gleiche Atome kennzeichnen ein Element.", "Unterscheiden sich zwei Eisenatome nach Dalton?"),
          cc("Welches Atomsymbol hat Eisen?", "Fe", ["Ei", "E"], "Es kommt vom lateinischen „ferrum“.", "Schau ins Periodensystem."),
          cc("Was passiert nach Dalton mit den Atomen bei einer Reaktion?", "Sie werden umgruppiert, keines geht verloren.", ["Sie lösen sich auf.", "Sie verwandeln sich in Atome eines anderen Elements."], "Atome bleiben erhalten und verbinden sich neu.", "Ändert sich die Zahl der Atome?"),
        ],
        [
          cc("Warum reicht das einfache Teilchenmodell nicht aus, um chemische Reaktionen zu erklären?", "Es kennt keine verschiedenen Atomarten, die sich neu verbinden können.", ["Weil es keine Teilchenbewegung kennt.", "Weil es nur für Gase gilt."], "Erst verschiedene Atomarten machen Umgruppierung möglich.", "Was fehlt dem Teilchenmodell?"),
          cc("Eisen und Schwefel reagieren zu Eisensulfid. Wie beschreibst du das im Dalton-Modell?", "Eisen- und Schwefelatome verbinden sich in einem festen Anzahlverhältnis zu einem neuen Verband.", ["Eisenatome verwandeln sich in Schwefelatome.", "Die Atome verschwinden und werden zu Energie."], "Die Atome bleiben erhalten, ihre Verbindung ist neu.", "Wie viele Fe- und S-Atome sind nachher da?"),
        ],
      ),
      cases(
        "atomsymbole",
        [
          cc("Wofür steht das Symbol Na?", "Natrium", ["Stickstoff", "Neon"], "Na kommt vom lateinischen „natrium“; Stickstoff ist N, Neon Ne.", "Welches Metall reagiert heftig mit Wasser?"),
          cc("Welches Element hat das Symbol C?", "Kohlenstoff", ["Calcium", "Chlor"], "Calcium ist Ca, Chlor Cl.", "Wie viele Buchstaben hat das Symbol?"),
        ],
        [
          cc("Wie zählst du die Atome in 2 H₂O?", "4 Wasserstoffatome und 2 Sauerstoffatome", ["2 Wasserstoffatome und 1 Sauerstoffatom", "2 Wasserstoffatome und 2 Sauerstoffatome"], "Die 2 vor der Formel verdoppelt alle Atome eines Moleküls.", "Wie viele Moleküle sind es?"),
          cc("Welche Grenze hat Daltons Modell, wie man heute weiß?", "Atome sind nicht unteilbar; sie bestehen aus Kern und Hülle.", ["Atome gibt es gar nicht.", "Atome eines Elements sind alle verschieden."], "Spätere Versuche wie der Streuversuch zeigten einen inneren Aufbau.", "Was zeigte der Streuversuch?"),
        ],
      ),
    ],
  }),
  lesson(id, 5, {
    id: "massenerhaltung",
    title: "Erhaltung der Masse: offenes und geschlossenes System",
    subtitle: "Gesetz von der Erhaltung der Masse, Experimente und Deutung mit Daltons Atomen",
    bindings: { NTG: 3 },
    profil: true,
    why: "Verbrannte Stahlwolle wird schwerer, eine Brausetablette im Wasser leichter. Verschwindet Masse oder entsteht neue?",
    html: "<p>Das <strong>Gesetz von der Erhaltung der Masse</strong> (Lavoisier) besagt: Bei einer chemischen Reaktion ist die Masse der Produkte gleich der Masse der Edukte. Prüfen kannst du das nur in einem <strong>geschlossenen System</strong>, in dem keine Stoffe hinzukommen oder entweichen, zum Beispiel in einem Kolben mit Luftballon.</p><p>In einem <strong>offenen System</strong> scheint sich die Masse zu ändern: Verbrennt Stahlwolle an der Luft, wird sie schwerer, weil Sauerstoff aus der Luft gebunden wird. Löst sich eine Brausetablette in Wasser, wird das Glas leichter, weil Kohlenstoffdioxid entweicht. Im geschlossenen System bleibt die Anzeige der Waage in beiden Fällen gleich. Daltons Modell erklärt das: Atome gehen weder verloren noch kommen sie hinzu, sie werden nur umgruppiert.</p><div class=\"example\"><strong>Beispiel:</strong> Ein Kolben mit Stahlwolle und Luftballon wiegt 105,0 g. Nach dem Zünden der Stahlwolle (mit einem Brennglas) zeigt die Waage weiterhin 105,0 g. Im offenen Versuch zeigt die Waage dagegen 105,6 g (Modellwerte).</div>",
    rule: "m(Edukte) = m(Produkte) im geschlossenen System · im offenen System kommen Stoffe hinzu (z. B. Sauerstoff) oder entweichen (z. B. Gase) · Deutung: Atome bleiben erhalten",
    terms: [
      ["Massenerhaltung", "m(Edukte) = m(Produkte)", "gilt für jede chemische Reaktion"],
      ["Geschlossenes System", "kein Stoffaustausch mit der Umgebung", "z. B. Kolben mit Luftballon"],
      ["Offenes System", "Stoffe können hinzukommen oder entweichen", "Masse scheint sich zu ändern"],
    ],
    quiz: [
      "Verbrannte Stahlwolle ist im offenen Versuch schwerer als vorher. Wie erklärst du das?",
      "Eisen hat sich mit Sauerstoff aus der Luft verbunden; dessen Masse kommt hinzu.",
      "Bei der Verbrennung entsteht neue Masse aus Energie.",
      "Im offenen System wurde Sauerstoff aus der Luft aufgenommen; insgesamt bleibt die Masse erhalten.",
    ],
    lab: makeLab("massenerhaltung"),
    exercises: [
      {
        id: "massenbilanz",
        make(rng, level) {
          const metals = [
            { name: "Magnesium", product: "Magnesiumoxid", ratio: 40.3 / 24.3 },
            { name: "Kupfer", product: "Kupferoxid", ratio: 79.5 / 63.5 },
            { name: "Eisen", product: "Eisenoxid", ratio: 159.6 / 111.6 },
          ];
          const m = rng.pick(metals);
          const mMetal = rng.pick([2.4, 3.6, 4.8, 6.0, 7.2]);
          const mProduct = Math.round(mMetal * m.ratio * 10) / 10;
          const mOxygen = Math.round((mProduct - mMetal) * 10) / 10;
          if (level === 1) {
            return {
              prompt: `${mMetal.toString().replace(".", ",")} g ${m.name} reagieren vollständig mit Sauerstoff. Es entstehen ${mProduct.toString().replace(".", ",")} g ${m.product}. Wie viel Gramm Sauerstoff wurden gebunden?`,
              given: [`m(${m.name}) = ${mMetal.toString().replace(".", ",")} g`, `m(${m.product}) = ${mProduct.toString().replace(".", ",")} g`],
              formulaHint: "m(Edukte) = m(Produkte): m(Metall) + m(Sauerstoff) = m(Oxid)",
              fields: [withSlips(numberField("m(Sauerstoff) =", mOxygen, "g", 1), [Math.round((mProduct + mMetal) * 10) / 10, "Die Masse des Oxids ist schon die Summe; ziehe die Masse des Metalls ab."])],
              steps: [
                "Massenerhaltung: m(Metall) + m(Sauerstoff) = m(Oxid).",
                `m(Sauerstoff) = ${mProduct.toString().replace(".", ",")} g − ${mMetal.toString().replace(".", ",")} g.`,
                `<strong>m(Sauerstoff) = ${mOxygen.toString().replace(".", ",")} g</strong>`,
              ],
            };
          }
          const tablet = rng.pick([3.0, 3.5, 4.0, 4.5]);
          const glass = rng.pick([180.0, 200.0, 220.0]);
          const lost = rng.pick([0.6, 0.8, 1.0, 1.2]);
          const after = Math.round((glass + tablet - lost) * 10) / 10;
          return {
            prompt: `Ein Glas Wasser (${glass.toString().replace(".", ",")} g) und eine Brausetablette (${tablet.toString().replace(".", ",")} g) stehen gemeinsam auf der Waage. Nach dem Auflösen im offenen Glas zeigt die Waage ${after.toString().replace(".", ",")} g. Welche Masse an Kohlenstoffdioxid ist entwichen?`,
            given: [],
            formulaHint: "Im offenen System fehlt die Masse des entwichenen Gases.",
            fields: [withSlips(numberField("m(Kohlenstoffdioxid) =", lost, "g", 1), [Math.round((glass + tablet + lost) * 10) / 10, "Gesucht ist nur die Differenz zwischen vorher und nachher."])],
            steps: [
              `vorher: ${glass.toString().replace(".", ",")} g + ${tablet.toString().replace(".", ",")} g = ${(glass + tablet).toFixed(1).replace(".", ",")} g.`,
              `Differenz: ${(glass + tablet).toFixed(1).replace(".", ",")} g − ${after.toString().replace(".", ",")} g.`,
              `<strong>m(Kohlenstoffdioxid) = ${lost.toString().replace(".", ",")} g</strong>`,
            ],
          };
        },
      },
      cases(
        "offen-geschlossen",
        [
          cc("Wann zeigt die Waage bei einer Reaktion keine Massenänderung an?", "Wenn das System geschlossen ist.", ["Wenn das System offen ist.", "Nur bei Reaktionen ohne Wärme."], "Im geschlossenen System können keine Stoffe entweichen oder hinzukommen.", "Was darf das Gefäß nicht verlassen?"),
          cc("Warum wird Holzkohle beim Verbrennen im offenen System leichter?", "Das entstehende Kohlenstoffdioxid entweicht in die Luft.", ["Weil Masse in Energie verschwindet.", "Weil die Holzkohle schmilzt."], "Die Masse geht nicht verloren, sie verlässt nur die Waage.", "Wohin geht das Kohlenstoffdioxid?"),
        ],
        [
          cc("Wie deutest du die Massenerhaltung mit dem Daltonschen Atommodell?", "Atome werden nur umgruppiert; ihre Anzahl und damit die Masse bleiben gleich.", ["Atome werden bei der Reaktion leichter.", "Neue Atome entstehen und alte verschwinden gleich schnell."], "Gleiche Atome in gleicher Anzahl haben dieselbe Gesamtmasse.", "Ändert sich die Zahl der Atome?"),
          cc("Warum benutzt man im geschlossenen Versuch einen Luftballon auf dem Kolben?", "Er fängt entstehendes Gas auf und verhindert, dass der Druck den Kolben sprengt.", ["Damit der Kolben leichter wird.", "Damit Luft hineinströmen kann."], "So bleiben alle Stoffe im System, und der Versuch bleibt sicher.", "Was passiert mit dem Gas?"),
        ],
      ),
    ],
  }),
  lesson(id, 6, {
    id: "element-verbindung-gemisch",
    title: "Element, Verbindung und Gemisch",
    subtitle: "Stoffe auf der Stoff- und Teilchenebene unterscheiden",
    bindings: { NTG: 3 },
    why: "Eisenpulver und Schwefel gemischt – oder als Eisensulfid verbunden? Auf den ersten Blick sehen beide grau aus, chemisch sind es ganz verschiedene Dinge.",
    html: "<p>Mit Daltons Modell ordnest du Stoffe auf der Teilchenebene:</p><ul><li>Ein <strong>Element</strong> ist ein Reinstoff aus nur <strong>einer Atomart</strong>, z. B. Eisen (Fe), Sauerstoff (O<sub>2</sub>). Elemente lassen sich nicht weiter zerlegen.</li><li>Eine <strong>Verbindung</strong> ist ein Reinstoff aus <strong>mindestens zwei Atomarten</strong>, die in einem <strong>festen Anzahlverhältnis</strong> verbunden sind, z. B. Wasser (H<sub>2</sub>O) oder Eisensulfid (Fe : S = 1 : 1). Sie hat neue Eigenschaften und lässt sich nur durch eine Reaktion in Elemente zerlegen.</li><li>Ein <strong>Gemisch</strong> enthält verschiedene Stoffe <strong>unverbunden</strong> nebeneinander in beliebigem Verhältnis; es lässt sich mit physikalischen Verfahren trennen.</li></ul><div class=\"example\"><strong>Beispiel:</strong> Im Gemenge aus Eisen und Schwefel zieht ein Magnet die Eisenkörner heraus. Nach der Reaktion zu Eisensulfid gelingt das nicht mehr: Der neue Stoff ist nicht magnetisch. Eisen und Schwefel sind darin im Verhältnis 1 : 1 verbunden.</div>",
    rule: "Element: eine Atomart · Verbindung: mehrere Atomarten in festem Anzahlverhältnis verbunden, neue Eigenschaften · Gemisch: Stoffe unverbunden, physikalisch trennbar",
    terms: [
      ["Element", "Reinstoff aus einer Atomart", "z. B. Fe, O₂, Cu"],
      ["Verbindung", "Reinstoff aus mehreren Atomarten in festem Verhältnis", "z. B. H₂O, FeS, CO₂"],
      ["Gemisch", "Stoffe unverbunden nebeneinander", "physikalisch trennbar"],
    ],
    quiz: [
      "Wasser lässt sich durch elektrischen Strom in Wasserstoff und Sauerstoff zerlegen. Was ist Wasser deshalb?",
      "Eine Verbindung",
      "Ein Element",
      "Ein Reinstoff aus zwei Atomarten, der nur durch eine Reaktion zerlegt werden kann, ist eine Verbindung.",
    ],
    lab: makeLab("stoffsystematik"),
    exercises: [
      cases(
        "element-verbindung",
        [
          cc("Ist Sauerstoff (O₂) ein Element oder eine Verbindung?", "Ein Element", ["Eine Verbindung", "Ein Gemisch"], "O₂ besteht nur aus Sauerstoffatomen.", "Wie viele Atomarten enthält O₂?"),
          cc("Ist Kohlenstoffdioxid (CO₂) ein Element oder eine Verbindung?", "Eine Verbindung", ["Ein Element", "Ein Gemisch"], "CO₂ enthält Kohlenstoff- und Sauerstoffatome in festem Verhältnis.", "Wie viele Atomarten enthält CO₂?"),
          cc("Was kennzeichnet ein Gemisch auf der Teilchenebene?", "Verschiedene Teilchen liegen unverbunden nebeneinander.", ["Alle Atome sind fest im Verhältnis 1 : 1 verbunden.", "Es gibt nur eine Atomart."], "Im Gemisch behalten die Bestandteile ihre Teilchen und Eigenschaften.", "Sind die Teilchen miteinander verbunden?"),
        ],
        [
          cc("Ein unbekannter Reinstoff lässt sich weder durch Erhitzen noch durch Strom zerlegen. Was vermutest du?", "Es könnte ein Element sein.", ["Es ist sicher ein Gemisch.", "Es ist sicher eine Verbindung."], "Verbindungen lassen sich durch Reaktionen in Elemente zerlegen, Elemente nicht.", "Was lässt sich chemisch nicht weiter zerlegen?"),
          cc("Warum ist Luft ein Gemisch, Wasser aber eine Verbindung?", "Luft enthält Stickstoff und Sauerstoff unverbunden in wechselndem Verhältnis, Wasser H und O fest im Verhältnis 2 : 1.", ["Weil Luft gasförmig ist und Wasser flüssig.", "Weil Wasser aus nur einer Atomart besteht."], "Entscheidend sind Verbindung und festes Anzahlverhältnis.", "Ist das Mischungsverhältnis fest?"),
        ],
      ),
      cases(
        "trennen-zerlegen",
        [
          cc("Mit welchem Verfahren trennst du ein Eisen-Schwefel-Gemenge?", "Mit einem Magneten", ["Nur durch eine chemische Reaktion", "Gar nicht"], "Im Gemenge behält Eisen seine magnetische Eigenschaft.", "Welche Eigenschaft hat nur Eisen?"),
          cc("Wie lässt sich eine Verbindung in Elemente zerlegen?", "Nur durch eine chemische Reaktion, z. B. durch Strom oder Erhitzen", ["Durch Filtrieren", "Durch Sieben"], "Die Atome sind fest verbunden und müssen erst getrennt werden.", "Reicht ein physikalisches Verfahren?"),
        ],
        [
          cc("Ein Schüler erhitzt 7 g Eisen mit 6 g Schwefel. Danach findet er etwa 2 g Schwefel, der nicht reagiert hat. Was zeigt das?", "Eisen und Schwefel verbinden sich in einem festen Massenverhältnis; der Rest reagiert nicht.", ["Schwefel wurde neu gebildet.", "Eisensulfid ist ein Gemisch."], "Verbindungen haben ein festes Anzahl- und damit Massenverhältnis.", "Reagiert jede beliebige Menge?"),
          cc("Warum hat Eisensulfid andere Eigenschaften als Eisen und Schwefel?", "Es ist ein neuer Stoff, in dem die Atome neu verbunden sind.", ["Weil es nur aus Eisenatomen besteht.", "Weil es ein Gemisch ist."], "Neue Atomverbände bedeuten einen neuen Stoff mit neuen Eigenschaften.", "Was ändert sich auf der Teilchenebene?"),
        ],
      ),
    ],
  }),
  lesson(id, 7, {
    id: "periodensystem",
    title: "Das Periodensystem als Informationsquelle",
    subtitle: "Atomarten, Atomsymbole, Atommassen und die Einteilung in Metalle, Halbmetalle und Nichtmetalle",
    bindings: { NTG: 3 },
    why: "Im Periodensystem steckt auf einer Seite, was du über jede Atomart wissen musst – wenn du es lesen kannst.",
    html: "<p>Das <strong>Periodensystem der Elemente</strong> ordnet alle Atomarten in einer Tabelle. Zu jedem Element findest du das <strong>Atomsymbol</strong>, den <strong>Namen</strong> und die <strong>Atommasse</strong> in der Einheit u (z. B. Kohlenstoff C mit 12,0 u, Sauerstoff O mit 16,0 u).</p><p>Eine Treppenlinie teilt die Elemente in drei <strong>Stoffklassen</strong>: Links stehen die <strong>Metalle</strong> (glänzend, verformbar, leiten Wärme und Strom gut), rechts oben die <strong>Nichtmetalle</strong> (oft gasförmig oder spröde, leiten meist nicht), an der Treppenlinie die <strong>Halbmetalle</strong> wie Bor, Silicium und Germanium, die Eigenschaften beider Klassen zeigen: Sie glänzen, sind aber spröde und leiten Strom nur schwach. Die meisten Elemente sind Metalle.</p><div class=\"example\"><strong>Beispiel:</strong> Silicium (Si) steht an der Treppenlinie: Es glänzt grau, ist aber spröde und leitet Strom nur schwach – deshalb ist es ein Halbmetall und der Grundstoff für Computerchips. Seine Atommasse liest du mit 28,1 u ab.</div>",
    rule: "Periodensystem: Symbol, Name und Atommasse jeder Atomart · links Metalle, rechts Nichtmetalle, an der Treppenlinie Halbmetalle",
    terms: [
      ["Metalle", "glänzend · verformbar · gute Leiter", "links der Treppenlinie, z. B. Na, Mg, Fe, Cu"],
      ["Halbmetalle", "glänzend, aber spröde · schwache Leiter", "an der Treppenlinie: B, Si, Ge"],
      ["Nichtmetalle", "oft gasförmig oder spröde · meist Nichtleiter", "rechts oben, z. B. H, C, N, O, S, Cl"],
    ],
    quiz: [
      "Wo findest du im Periodensystem die Halbmetalle?",
      "An der Treppenlinie zwischen Metallen und Nichtmetallen",
      "Ganz links in der ersten Spalte",
      "Halbmetalle wie Bor, Silicium und Germanium stehen an der Grenze der beiden Stoffklassen.",
    ],
    lab: makeLab("elementklassen"),
    exercises: [
      {
        id: "pse-lesen",
        make(rng, level) {
          const el = rng.pick(PSE.filter((e) => e.symbol !== "He"));
          if (level === 1) {
            const others = (["Metall", "Halbmetall", "Nichtmetall"] as const).filter((k) => k !== el.kind);
            return {
              prompt: `Suche ${el.name} im Periodensystem. Zu welcher Stoffklasse gehört das Element mit dem Symbol ${el.symbol}?`,
              given: [`Hinweis: ${el.look}`],
              formulaHint: "links der Treppenlinie: Metall · an der Treppenlinie: Halbmetall · rechts oben: Nichtmetall",
              fields: [choiceField(rng, "Stoffklasse", el.kind, [...others])],
              steps: [
                "Suche das Symbol und prüfe seine Lage zur Treppenlinie.",
                `${el.name} (${el.symbol}): ${el.look}.`,
                `<strong>${el.kind}</strong>`,
              ],
            };
          }
          const mass = el.mass;
          return {
            prompt: `Lies im Periodensystem die Atommasse von ${el.name} (${el.symbol}) ab und gib sie in u mit einer Nachkommastelle an.`,
            given: [],
            formulaHint: "Die Atommasse steht bei jedem Element in der Einheit u.",
            fields: [numberField(`m(${el.symbol}) =`, mass, "u", 1)],
            steps: [
              `Suche das Feld von ${el.name}.`,
              "Lies die Zahl mit Komma ab: Das ist die Atommasse in u.",
              `<strong>m(${el.symbol}) = ${mass.toFixed(1).replace(".", ",")} u</strong>`,
            ],
          };
        },
      },
      cases(
        "stoffklassen",
        [
          cc("Welche Eigenschaft ist typisch für Metalle?", "Sie leiten Strom gut und sind verformbar.", ["Sie sind spröde und leiten nie.", "Sie sind bei 20 °C immer gasförmig."], "Glanz, Verformbarkeit und Leitfähigkeit kennzeichnen Metalle.", "Woraus bestehen Kabel?"),
          cc("Zu welcher Stoffklasse gehört Schwefel?", "Nichtmetall", ["Metall", "Halbmetall"], "Schwefel ist gelb, spröde und leitet nicht.", "Glänzt Schwefel?"),
        ],
        [
          cc("Ein Element glänzt grau, ist spröde und leitet Strom schwach. Wie ordnest du es ein?", "Halbmetall", ["Metall", "Nichtmetall"], "Halbmetalle zeigen Eigenschaften von Metallen und Nichtmetallen.", "Passt es ganz zu einer der beiden Klassen?"),
          cc("Kohlenstoff in Form von Graphit leitet Strom. Ist er deshalb ein Metall?", "Nein, er ist ein Nichtmetall; Graphit ist eine Ausnahme bei der Leitfähigkeit.", ["Ja, jeder Leiter ist ein Metall.", "Ja, weil Graphit schwarz ist."], "Kohlenstoff steht rechts der Treppenlinie; Graphit ist nicht verformbar.", "Wo steht Kohlenstoff im Periodensystem?"),
        ],
      ),
    ],
  }),
  lesson(id, 8, {
    id: "bindungsenergie",
    title: "Energieänderung durch Spalten und Bilden von Bindungen",
    subtitle: "Begründung exothermer und endothermer Reaktionen auf der Teilchenebene",
    bindings: { NTG: 3 },
    why: "Woher kommt die Energie, die beim Verbrennen frei wird? Sie steckt in den Bindungen zwischen den Atomen.",
    html: "<p>Bei einer chemischen Reaktion werden Atome umgruppiert. Dazu müssen zuerst <strong>Bindungen</strong> zwischen den Atomen der Edukte <strong>gespalten</strong> werden – dafür muss <strong>Energie aufgenommen</strong> werden. Anschließend werden neue Bindungen zu den Produkten <strong>gebildet</strong> – dabei wird <strong>Energie abgegeben</strong>.</p><p>Die Energiebilanz entscheidet: Wird beim Bilden der neuen Bindungen <strong>mehr</strong> Energie frei, als zum Spalten nötig war, ist die Reaktion <strong>exotherm</strong>. Wird <strong>weniger</strong> frei, ist sie <strong>endotherm</strong>; die fehlende Energie muss aus der Umgebung kommen. Das Spalten der ersten Bindungen erklärt auch, warum viele Reaktionen aktiviert werden müssen.</p><div class=\"example\"><strong>Beispiel:</strong> Wasserstoff + Chlor → Chlorwasserstoff (H<sub>2</sub> + Cl<sub>2</sub> → 2 HCl). Gespalten werden eine H–H- und eine Cl–Cl-Bindung, gebildet zwei H–Cl-Bindungen. Beim Bilden wird mehr Energie frei, als das Spalten braucht: Die Reaktion ist exotherm.</div>",
    rule: "Bindungen spalten: Energie wird aufgenommen · Bindungen bilden: Energie wird abgegeben · mehr frei als aufgenommen → exotherm, weniger → endotherm",
    terms: [
      ["Bindung spalten", "Energie wird aufgenommen", "erster Schritt jeder Umgruppierung"],
      ["Bindung bilden", "Energie wird abgegeben", "zweiter Schritt"],
      ["Bilanz", "E(frei beim Bilden) &gt; E(nötig zum Spalten) → exotherm", "sonst endotherm"],
    ],
    quiz: [
      "Bei einer Reaktion wird beim Bilden der neuen Bindungen weniger Energie frei, als zum Spalten nötig war. Was folgt?",
      "Die Reaktion ist endotherm.",
      "Die Reaktion ist exotherm.",
      "Die fehlende Energie muss aus der Umgebung aufgenommen werden.",
    ],
    lab: makeLab("bindungsbilanz"),
    exercises: [
      {
        id: "bindungsbilanz-rechnen",
        make(rng, level) {
          const split = rng.pick([400, 500, 600, 700, 800, 900]);
          let form = rng.pick([300, 450, 550, 750, 850, 1000, 1100]);
          if (form === split) form += 50;
          const d = split - form;
          const exo = d < 0;
          if (level === 1) {
            return {
              prompt: `Zum Spalten der Bindungen in den Edukten werden ${split} kJ benötigt; beim Bilden der Bindungen in den Produkten werden ${form} kJ frei (Modellwerte). Berechne die Energieänderung ΔEᵢ und entscheide: exotherm oder endotherm?`,
              given: [`E(Spalten) = ${split} kJ (aufgenommen)`, `E(Bilden) = ${form} kJ (abgegeben)`],
              formulaHint: "ΔEᵢ = E(Spalten) − E(Bilden)",
              fields: [
                withSlips(numberField("ΔEᵢ =", d, "kJ", 0), [-d, "Aufgenommene Energie zählt positiv, abgegebene negativ: ΔEᵢ = E(Spalten) − E(Bilden)."]),
                choiceField(rng, "Die Reaktion ist", exo ? "exotherm" : "endotherm", [exo ? "endotherm" : "exotherm"]),
              ],
              steps: [
                "Aufgenommen (Spalten) zählt positiv, abgegeben (Bilden) negativ.",
                `ΔEᵢ = ${split} kJ − ${form} kJ = ${fmtSigned(d, 0, "kJ")}.`,
                `<strong>ΔEᵢ = ${fmtSigned(d, 0, "kJ")}: ${exo ? "exotherm" : "endotherm"}</strong>`,
              ],
            };
          }
          const total = rng.pick([-90, -120, -180, 60, 90, 150]);
          const sp = rng.pick([500, 600, 700, 900]);
          const fo = sp - total;
          return {
            prompt: `Eine Reaktion hat insgesamt ΔEᵢ = ${fmtSigned(total, 0, "kJ")} (Modellwert). Zum Spalten der Bindungen werden ${sp} kJ benötigt. Wie viel Energie wird beim Bilden der neuen Bindungen frei?`,
            given: [],
            formulaHint: "ΔEᵢ = E(Spalten) − E(Bilden) ⇒ E(Bilden) = E(Spalten) − ΔEᵢ",
            fields: [withSlips(numberField("E(Bilden) =", fo, "kJ", 0), [sp + total, "Stelle ΔEᵢ = E(Spalten) − E(Bilden) richtig um: E(Bilden) = E(Spalten) − ΔEᵢ."])],
            steps: [
              "E(Bilden) = E(Spalten) − ΔEᵢ.",
              `E(Bilden) = ${sp} kJ − (${fmtSigned(total, 0, "kJ")}).`,
              `<strong>E(Bilden) = ${fo} kJ</strong> – ${fo > sp ? "mehr als zum Spalten nötig: exotherm" : "weniger als zum Spalten nötig: endotherm"}.`,
            ],
          };
        },
      },
      cases(
        "spalten-bilden",
        [
          cc("Was muss geschehen, damit Wasserstoff- und Chlormoleküle zu Chlorwasserstoff reagieren?", "Die Bindungen in H₂ und Cl₂ müssen gespalten und H–Cl-Bindungen gebildet werden.", ["Die Atome müssen zerstört werden.", "Es müssen neue Atome entstehen."], "Reaktion heißt: Bindungen spalten und neu bilden.", "Was hält die Atome im Molekül zusammen?"),
          cc("Beim Spalten einer Bindung wird Energie …", "aufgenommen.", ["abgegeben.", "weder aufgenommen noch abgegeben."], "Um Atome zu trennen, muss man Energie aufwenden.", "Muss man zum Trennen Arbeit leisten?"),
        ],
        [
          cc("Warum sind Verbrennungen von Brennstoffen exotherm?", "Beim Bilden der Bindungen in Kohlenstoffdioxid und Wasser wird mehr Energie frei, als das Spalten der Bindungen in Brennstoff und Sauerstoff braucht.", ["Weil beim Verbrennen keine Bindungen gespalten werden.", "Weil die Flamme die Energie liefert."], "Die Bilanz aus Spalten und Bilden ist negativ.", "Welcher Schritt überwiegt?"),
          cc("Wie hängt die Aktivierungsenergie mit dem Spalten von Bindungen zusammen?", "Zu Beginn müssen Bindungen gelockert oder gespalten werden; dafür ist Energie nötig.", ["Gar nicht, sie hängt nur vom Katalysator ab.", "Sie entsteht beim Bilden der Produkte."], "Deshalb müssen auch exotherme Reaktionen erst aktiviert werden.", "Was passiert ganz am Anfang der Reaktion?"),
        ],
      ),
    ],
  }),
];
