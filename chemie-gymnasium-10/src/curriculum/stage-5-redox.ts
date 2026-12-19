import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const REDOX = reactionStage("redox", 5, "Elektronenübergänge", "Oxidationszahlen, Redoxgleichungen, Alkohole und Brennstoffzellen", "#a6412b", "e⁻", "C10 LB 3 (NTG) · C10 LB 5 (HG–SWG)");

reactionLesson(REDOX, {
  id: "oxidationszahlen",
  title: "Oxidationszahlen und Elektronenübergänge",
  why: "Oxidationszahlen zeigen, welche Atome bei einer Reaktion formal Elektronen abgeben oder aufnehmen.",
  explanation: [
    "Bei einer Redoxreaktion werden Elektronen übertragen. Oxidation ist Elektronenabgabe, Reduktion Elektronenaufnahme. Bei kovalenten Bindungen ordnest du für die Oxidationszahl die bindenden Elektronen formal dem elektronegativeren Atom zu. Zwischen gleichen Atomen wird das Paar geteilt.",
    "Elemente haben die Oxidationszahl null. Bei einatomigen Ionen entspricht sie der Ionenladung. Sauerstoff hat meist −II, Wasserstoff meist +I. In Peroxiden hat O beispielsweise −I. Die Summe entspricht der Gesamtladung.",
    "Bei organischen Molekülen zählt jede Bindung eines C-Atoms zu O als +1 pro Bindungsordnung, jede C–H-Bindung als −1 und C–C-Bindungen als 0. Die Zahl gehört zum einzelnen Atom.",
  ],
  example: "Im Ethanol CH₃–CH₂OH hat das C-Atom am O die Oxidationszahl −I: zwei C–H-Bindungen geben je −1, eine C–O-Bindung +1. Im Ethanal CH₃–CHO steigt sie an diesem C auf +I, weil die C=O-Doppelbindung +2 beiträgt.",
  rule: "Oxidation erhöht die Oxidationszahl; Reduktion erniedrigt sie. Oxidationszahlen sind formale Zahlen.",
  terms: [["Oxidation", "Elektronenabgabe", "Oxidationszahl steigt"], ["Reduktion", "Elektronenaufnahme", "Oxidationszahl sinkt"]],
  scenes: [
    ["Element zu Ion", "Zn", "Abgabe von 2 e⁻", "Zn²⁺", q("Welche Oxidationszahl hat Zink am Ende?", "+II", "0", "−II", "Beim einatomigen Ion ist die Oxidationszahl gleich der Ladungszahl.", "Lies die Ionenladung.")],
    ["Metall und Sauerstoff", "O₂", "Aufnahme von e⁻", "O²⁻ im Oxid", q("Was geschieht mit Sauerstoff?", "Er wird reduziert.", "Er wird oxidiert.", "Er bleibt auf OZ 0.", "Sauerstoff nimmt formal Elektronen auf.", "Vergleiche die Oxidationszahlen 0 und −II.")],
    ["Organisches Beispiel", "CH₃–CH₂OH", "Oxidation am C–O", "CH₃–CHO", q("Wie ändert sich die OZ am reagierenden C?", "Von −I auf +I", "Von +I auf −I", "Sie bleibt auf null.", "Die Bindung zu O zählt nun doppelt, eine C–H-Bindung entfällt.", "Zähle die Bindungen des gleichen C-Atoms.")],
  ],
  check: q("Was passiert mit der Oxidationszahl bei Oxidation?", "Sie steigt.", "Sie sinkt.", "Sie ist danach immer null.", "Das Atom gibt formal Elektronen ab.", "Denke an Zn → Zn²⁺."),
  transfer: [
    q("Welche Oxidationszahl hat Schwefel in SO₄²⁻?", "+VI", "−II", "+IV", "x + 4 · (−2) = −2, also x = +6.", "Die Summe entspricht der Ionenladung."),
    q("Welches C-Atom in Propanon CH₃–CO–CH₃ hat die Oxidationszahl +II?", "Das mittlere.", "Ein endständiges.", "Alle drei.", "Nur das mittlere C hat eine C=O-Doppelbindung und keine C–H-Bindung.", "Werte jedes C getrennt aus."),
  ],
});

reactionLesson(REDOX, {
  id: "redoxgleichungen",
  title: "Redoxgleichungen in wässriger Lösung",
  why: "Zwei Teilgleichungen machen sichtbar, wo Elektronen bleiben und wie du Atome und Ladungen ausgleichst.",
  explanation: [
    "Ordne zuerst Donator und Akzeptor zu. Bilanziere in jeder Teilgleichung die beteiligten Atome. In saurer wässriger Lösung kannst du Sauerstoff mit H₂O und Wasserstoff mit H⁺ ausgleichen. H⁺ ist hier Kurzschreibweise für solvatisierte Protonen. Ergänze Elektronen auf der Seite mit der höheren Gesamtladung.",
    "Für eine basische Bilanz ergänzt du auf beiden Seiten gleich viele OH⁻, wie H⁺ im sauren Zwischenschritt vorkommen, fasst H⁺ und OH⁻ zu Wasser zusammen und kürzt gemeinsames Wasser. Prüfe am Ende Atome und Gesamtladung.",
    "Multipliziere die Teilgleichungen so, dass die abgegebene und aufgenommene Elektronenzahl übereinstimmen. Addiere und kürze gemeinsame Teilchen. Elektronen erscheinen in der Gesamtgleichung nicht mehr.",
  ],
  example: "Zn → Zn²⁺ + 2 e⁻ und 2 H⁺ + 2 e⁻ → H₂ ergeben Zn + 2 H⁺ → Zn²⁺ + H₂. Bei Calciumcarbonat mit Säure entsteht dagegen CO₂: CaCO₃ + 2 H⁺ → Ca²⁺ + CO₂ + H₂O. Die Oxidationszahlen bleiben bei dieser Reaktion gleich.",
  rule: "In der Gesamtgleichung müssen Anzahl jedes Atoms und Gesamtladung erhalten sein.",
  terms: [["Oxidation von Zink", "Zn → Zn²⁺ + 2 e⁻", "Elektronen stehen rechts."], ["Reduktion in saurer Lösung", "2 H⁺ + 2 e⁻ → H₂", "Elektronen stehen links."]],
  scenes: [
    ["Oxidation", "Zn", "Ladung ausgleichen", "Zn²⁺ + 2 e⁻", q("Warum stehen rechts zwei e⁻?", "Damit die Gesamtladung rechts null ist.", "Damit dort zwei Zinkatome stehen.", "Weil Zink links zwei positive Ladungen hat.", "Die Ladung des Zinkions wird durch zwei Elektronen ausgeglichen.", "Addiere +2 und zweimal −1.")],
    ["Reduktion", "2 H⁺ + 2 e⁻", "Elektronenaufnahme", "H₂", q("Ist die Teilgleichung ladungsbilanziert?", "Ja, beide Seiten haben Ladung null.", "Nein, H₂ hat Ladung +2.", "Nein, links fehlen zwei Elektronen.", "Die Ladungen der Protonen und Elektronen heben sich auf.", "Rechne +2 − 2.")],
    ["Carbonat mit Säure", "CaCO₃ + 2 H⁺", "Protonenübergang", "Ca²⁺ + CO₂ + H₂O", q("Warum liegt keine Redoxreaktion vor?", "Die Oxidationszahlen ändern sich nicht.", "Calcium wird zu einem Metall.", "Kohlenstoff nimmt vier Elektronen auf.", "Kohlenstoff bleibt in Carbonat und CO₂ bei +IV.", "Ein Gas allein verrät den Reaktionstyp nicht.")],
  ],
  check: q("Was muss vor der Addition der Teilgleichungen übereinstimmen?", "Die Zahl der abgegebenen und aufgenommenen Elektronen.", "Die Anzahl aller Moleküle.", "Die Koeffizienten von Wasser in beiden Teilgleichungen.", "Erst bei gleicher Elektronenzahl lassen sie sich kürzen.", "Bilanziere den Elektronenübergang."),
  transfer: [
    q("Wie viele Al-Atome liefern die Elektronen für die Reduktion von drei Cu²⁺-Ionen zu Cu?", "Zwei.", "Drei.", "Sechs.", "Drei Cu²⁺ brauchen sechs e⁻; zwei Al liefern je drei e⁻.", "Suche das kleinste gemeinsame Vielfache von zwei und drei."),
    q("Welche Gesamtgleichung passt für Magnesium und Säure?", "Mg + 2 H⁺ → Mg²⁺ + H₂", "Mg + H⁺ → Mg²⁺ + H₂", "Mg + 2 H⁺ → Mg²⁺ + CO₂", "Atome und Gesamtladung sind nur in der ersten Gleichung bilanziert.", "Zähle H-Atome und Ladungen."),
  ],
});

reactionLesson(REDOX, {
  id: "alkohole-oxidieren",
  title: "Alkohole oxidieren und Aldehyde nachweisen",
  why: "Die Bindungen am C-Atom der Hydroxygruppe entscheiden, welche Produkte entstehen können.",
  explanation: [
    "Ein primärer Alkohol trägt am C–OH-Kohlenstoff höchstens einen weiteren C-Nachbarn. Er kann zum Aldehyd und weiter zur Carbonsäure oxidiert werden. Ein sekundärer Alkohol hat zwei C-Nachbarn und ergibt bei Oxidation ein Keton.",
    "Beim tertiären Alkohol fehlt ein H am C–OH-Kohlenstoff. Unter milden Bedingungen entsteht daraus daher keine Carbonylverbindung mit unverändertem C-Gerüst. Die Reaktion eines geeigneten Oxidationsmittels wie Permanganat hängt auch vom Milieu ab.",
    "In Schulbeispielen reduzieren viele Aldehyde Kupfer(II)-Ionen zur Bildung eines roten Kupfer(I)-oxid-Niederschlags (Fehling-Probe) oder Silber(I)-Ionen zu metallischem Silber (Silberspiegel-Probe). Die Schiffsche Probe zeigt bei Aldehyden eine rosa bis violette Färbung. Einfache Ketone zeigen diese typischen Aldehyd-Nachweise unter den üblichen Bedingungen nicht.",
  ],
  example: "Propan-1-ol ergibt zunächst Propanal. Propan-2-ol ergibt Propanon. Mit Fehling-Reagenz zeigt Propanal den typischen roten Niederschlag; Propanon zeigt ihn unter den üblichen Bedingungen nicht.",
  rule: "Primär → Aldehyd → Carbonsäure. Sekundär → Keton. Tertiär → unter milden Bedingungen keine entsprechende Carbonylverbindung.",
  terms: [["Primär", "R–CH₂OH", "Ein C-Nachbar, bei Methanol keiner"], ["Sekundär", "R–CH(OH)–R′", "Zwei C-Nachbarn"], ["Carbonylgruppe", ">C=O", "Im Aldehyd endständig, im Keton zwischen C-Resten"]],
  scenes: [
    ["Primär", "CH₃–CH₂OH", "Oxidation", "CH₃–CHO", q("Zu welcher Stoffklasse gehört das Produkt?", "Aldehyde", "Ketone", "Ester", "Die Carbonylgruppe trägt ein H am Carbonyl-C.", "Suche die endständige Gruppe –CHO.")],
    ["Sekundär", "CH₃–CH(OH)–CH₃", "Oxidation", "CH₃–CO–CH₃", q("Wodurch erkennst du das Keton?", "Das C=O-Kohlenstoffatom hat zwei C-Nachbarn.", "Die OH-Gruppe sitzt am Ende.", "Es enthält eine Esterbindung.", "Der Carbonyl-Kohlenstoff sitzt zwischen zwei Kohlenstoffresten.", "Betrachte beide Nachbarn am Carbonyl-C.")],
    ["Fehling-Probe", "Aldehyd + Cu²⁺", "Redoxnachweis", "Rotes Cu₂O", q("Was wird im Modell reduziert?", "Kupfer(II) zu Kupfer(I).", "Der Aldehyd zum Alkohol.", "Wasser zu Sauerstoff.", "Die Kupfer-Ionen nehmen Elektronen auf.", "Vergleiche +II mit +I.")],
  ],
  check: q("Weshalb reagiert ein tertiärer Alkohol anders?", "Am C–OH-Kohlenstoff sitzt kein H-Atom.", "Ein tertiärer Alkohol hat keine OH-Gruppe.", "Er enthält immer eine Doppelbindung.", "Zur üblichen Oxidation zur Carbonylgruppe müsste dort ein H entfernt werden.", "Zähle die vier Bindungen am C–OH-Kohlenstoff."),
  transfer: [
    q("Eine Probe mit Carbonylgruppe erzeugt einen Silberspiegel, die zweite enthält einfaches Propanon. Was passt zur ersten?", "Ein Aldehyd wie Propanal.", "Ein Alkan wie Propan.", "Ein tertiärer Alkohol.", "Propanal kann Silber(I) zu Silber reduzieren.", "Verbinde Strukturmerkmal und Beobachtung."),
    q("Bei Oxidation entsteht Butanon. Welcher Alkohol passt?", "Butan-2-ol", "Butan-1-ol", "2-Methylpropan-2-ol", "Butanon hat die Carbonylgruppe an Position 2; ein sekundärer Alkohol ist die passende Vorstufe.", "Die Position im C-Gerüst bleibt erhalten."),
  ],
});

reactionLesson(REDOX, {
  id: "ethanol-gaerung-gesundheit",
  title: "Ethanol, Gärung und Gesundheit",
  why: "Die gleiche Stoffklasse kann in Technik und Alltag sehr unterschiedliche Folgen haben.",
  explanation: [
    "Hefen können Glucose bei alkoholischer Gärung zu Ethanol und Kohlenstoffdioxid umsetzen. Die Gleichung fasst mehrere enzymatische Schritte zusammen. Ethanol dient beispielsweise als Lösemittel, in geeigneten Desinfektionsmitteln und als Kraftstoffbestandteil.",
    "Nach Alkoholkonsum beeinflusst Ethanol das Nervensystem. Wahrnehmung, Koordination und Reaktion können sich verschlechtern. Wiederholter Konsum kann Organe schädigen und zu Gewöhnung sowie Abhängigkeit beitragen; psychische, soziale und körperliche Faktoren wirken zusammen.",
    "In der Leber entsteht beim Ethanolabbau zunächst Ethanal und danach Acetat. Methanol ist ein anderer Alkohol. Seine Abbauprodukte können schwere Vergiftungen verursachen. Die ähnliche Bezeichnung oder klare Farbe erlaubt keine Identifikation.",
  ],
  example: "Ein Gas in einem schulischen Gärungsmodell ist mit CO₂-Bildung vereinbar. Für den Nachweis der Stoffe braucht man jeweils geeignete Untersuchungsergebnisse. Gasblasen allein zeigen keine Ethanolmenge an.",
  rule: "Aus einer Beobachtung folgt nur das, was das Messverfahren tatsächlich erfasst.",
  terms: [["Alkoholische Gärung", "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂", "Summengleichung mehrerer enzymatischer Schritte"], ["Ethanolabbau", "Ethanol → Ethanal → Acetat", "Vereinfachte Abfolge im Körper"]],
  scenes: [
    ["Gärung", "Glucose", "Hefe", "Ethanol + CO₂", q("Warum sieht man Blasen?", "Es entsteht gasförmiges CO₂.", "Ethanol bildet feste Körner.", "Es entsteht immer reiner Sauerstoff.", "Bei der Gärung wird CO₂ freigesetzt.", "Lies die gasförmige Komponente der Gleichung.")],
    ["Abbau", "Ethanol", "Oxidation in der Leber", "Ethanal", q("Welcher Stoff entsteht zuerst?", "Ethanal", "Methanol", "Propanon", "Die primäre Alkoholgruppe wird zunächst zur Aldehydgruppe oxidiert.", "Das C-Gerüst bleibt bei diesem Schritt gleich.")],
    ["Reaktionsfähigkeit", "Ethanol im Körper", "Nervensystem", "Koordination beeinflusst", q("Was ist im Straßenverkehr gefährdet?", "Reaktion und angemessene Einschätzung.", "Nur der Geruchssinn.", "Nur die Sehschärfe bei Tageslicht.", "Ethanol beeinflusst Verarbeitung und Koordination.", "Betrachte mehrere Leistungen des Nervensystems.")],
  ],
  check: q("Welche Produkte nennt die vereinfachte Gärungsgleichung?", "Ethanol und CO₂", "Methanol und O₂", "Essigsäure und H₂", "C, H und O bleiben im Verhältnis der Summengleichung erhalten.", "Verfolge den Zucker bis zu den Produkten."),
  transfer: [
    q("Welche Aussage über Alkoholabhängigkeit ist begründet?", "Körperliche, psychische und soziale Faktoren können zusammenwirken.", "Nur die Geschmacksrichtung entscheidet.", "Wer keine akuten Symptome sieht, hat kein Risiko.", "Abhängigkeit ist ein multifaktorieller Prozess.", "Trenne akute Wirkung und langfristige Entwicklung."),
    q("Die Blasen in einem Gärmodell verschwinden. Was kannst du allein daraus ableiten?", "Die beobachtete Gasfreisetzung ist gering oder endet.", "Der Ethanolgehalt ist sicher null.", "Glucose wurde vollständig umgesetzt.", "Ohne weitere Messung bleiben Ethanolgehalt und Umsatz offen.", "Unterscheide Beobachtung von Stoffbestimmung."),
  ],
});

reactionLesson(REDOX, {
  id: "brennstoffzellen",
  title: "Brennstoffzellen und Energiewege",
  why: "Verfolge Elektronen und Ionen auf getrennten Wegen und vergleiche die Herkunft des Brennstoffs.",
  explanation: [
    "In einer Wasserstoff-Brennstoffzelle mit Protonenaustauschmembran wird Wasserstoff an der Anode oxidiert. Elektronen fließen außen durch den Verbraucher, Protonen durch die Membran. An der Kathode reagieren Sauerstoff, Protonen und Elektronen zu Wasser.",
    "Bei einer Direktmethanol-Brennstoffzelle wird Methanol an der Anode zu CO₂ oxidiert. In saurer Schreibweise gilt CH₃OH + H₂O → CO₂ + 6 H⁺ + 6 e⁻. An der Kathode wird O₂ zu Wasser reduziert. Die Reaktion liefert elektrische Energie und Wärme.",
    "Wasserstoff kann mit erneuerbarem Strom per Elektrolyse hergestellt werden. Bei der Umweltbewertung zählen Herstellung, Speicherung, Transport und Nutzung. Der Stoffumsatz in der Brennstoffzelle allein beschreibt nur den letzten Schritt.",
  ],
  example: "2 H₂ → 4 H⁺ + 4 e⁻ und O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O. Nach Kürzen ergibt sich 2 H₂ + O₂ → 2 H₂O.",
  rule: "Anode bedeutet Oxidation, Kathode bedeutet Reduktion. Der äußere Stromkreis führt Elektronen.",
  terms: [["PEM", "Protonenaustauschmembran", "Trennt die Elektrodenräume und leitet Protonen."], ["Gesamtreaktion", "2 H₂ + O₂ → 2 H₂O", "Wasserstoff-Brennstoffzelle"]],
  scenes: [
    ["Anode", "2 H₂", "Oxidation", "4 H⁺ + 4 e⁻", q("Wohin gehen die Elektronen?", "Durch den äußeren Stromkreis.", "Durch die PEM zusammen mit H⁺.", "Sie werden in Wasserstoff umgewandelt.", "Der Elektronenfluss außen treibt den Verbraucher.", "Trenne Ionenleitung und Elektronenleitung.")],
    ["Kathode", "O₂ + 4 H⁺ + 4 e⁻", "Reduktion", "2 H₂O", q("Welches Teilchen wird reduziert?", "O₂", "H₂", "CO₂", "Sauerstoff nimmt Elektronen auf und landet im Wasser.", "Verfolge das O-Atom.")],
    ["Methanol", "CH₃OH + H₂O", "Anode", "CO₂ + 6 H⁺ + 6 e⁻", q("Welches C-haltige Produkt entsteht direkt?", "CO₂", "CO", "Glucose", "Der Kohlenstoff des Methanols wird bis zu CO₂ oxidiert.", "Suche den Stoff mit einem C-Atom auf der Produktseite.")],
  ],
  check: q("Wie wird der Stromkreis in einer PEM-Brennstoffzelle geschlossen?", "Elektronen fließen außen, Protonen wandern durch die Membran.", "Protonen fließen im Kabel, Elektronen durch das Wasser.", "Beide Ladungsträger bleiben an der Anode.", "Beide Wege verbinden die Teilreaktionen.", "Trenne die Membran vom metallischen Leiter."),
  transfer: [
    q("Welches Kriterium unterscheidet zwei Wasserstoff-Lieferketten besonders?", "Die Energiequelle bei Herstellung und Transport.", "Die Farbe des Wasserstoffs im Tank.", "Die Anzahl der H-Atome pro Molekül.", "Die Herstellung bestimmt einen Teil der Umweltwirkung.", "Ziehe die Systemgrenze vor die Nutzung."),
    q("Was geschieht, wenn der äußere Stromkreis unterbrochen wird?", "Der dauerhafte Elektronenfluss kommt zum Erliegen.", "Die Elektronen wechseln in den Protonenkanal.", "Die Kathode gibt nun kontinuierlich Elektronen ab.", "Die Reduktion benötigt einen kontinuierlichen Elektronennachschub.", "Verfolge den einzigen vorgesehenen Weg der Elektronen."),
  ],
});
