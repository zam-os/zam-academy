import { fmt } from "../exercises/format";
import { bars, table, tree, venn } from "../lab/bos-diagrams";
import { binomialProbability, cumulativeBinomial } from "./builders";
import { measure, type Scenario } from "./scenario";

export const EXPERIMENTS: Scenario[] = [
  {
    id: "u1-ergebnisraum", title: "Zufallsexperiment, Baum und Ergebnisraum", control: "Zahl k der farbigen Lose",
    application: "Eine Aktion verwendet zwei aufeinanderfolgende Ziehungen. Zähle die möglichen protokollierten Ergebnisse.",
    explanation: "Ein Zufallsexperiment hat eine feste Durchführung und klar unterscheidbare Ergebnisse; der einzelne Ausgang ist vorher ungewiss. Ein Ergebnis ist ein vollständiger Pfad im Baum. Der Ergebnisraum Ω enthält alle vollständigen Pfade. Er hängt davon ab, ob du zum Beispiel Farben oder die Nummer jedes Loses notierst.",
    example: "Bei zwei Münzwürfen ist Ω = {KK, KZ, ZK, ZZ}. Das Ereignis genau einmal Kopf enthält KZ und ZK. Die zwei Buchstaben geben auch die Reihenfolge an.",
    rule: "Bei zwei unabhängigen Auswahlstufen mit m und n Möglichkeiten ist |Ω| = m · n.",
    quiz: ["Welche Elemente gehören in Ω bei zwei Münzwürfen?", "KK, KZ, ZK, ZZ", "K, Z", "0, 1, 2", "nur KZ und ZK"],
    evaluate: k => ({
      given: `Die Urne enthält ${k === 1 ? "ein rotes Los" : `${k} rote Lose`} und 2 blaue Lose. Alle Lose sind nummeriert. Ziehe zweimal mit Zurücklegen. Notiere beide Nummern.`,
      primary: measure("Anzahl aller Ergebnisse", (k + 2) ** 2, "Jede Nummer der ersten Ziehung lässt sich mit jeder Nummer der zweiten kombinieren."),
      transfer: measure("Anzahl der rot-roten Ergebnisse", k * k, "Bei beiden Stufen stehen genau k rote Nummern zur Wahl."),
      drawing: tree(k / (k + 2), k / (k + 2), k / (k + 2)),
    }),
  },
  {
    id: "u2-urnenmodell",
    simulation: { label: "Zweites Teil passt in der Simulation", hit: (k, rng) => rng.int(1, k + 2) <= k },
    title: "Urnenmodell mit und ohne Zurücklegen", control: "Zahl k der passenden Teile",
    application: "Eine Stichprobe enthält zwei verschiedene Teile. Vergleiche das passende Urnenmodell mit dem Modell für zwei unabhängige Ziehungen.",
    explanation: "Ordne den möglichen Ergebnissen Kugeln oder Lose zu. Beim Ziehen mit Zurücklegen bleibt die Zusammensetzung gleich. Ohne Zurücklegen hängt die zweite Stufe von der ersten ab. Zur Simulation beschriftest du Karten passend und wiederholst das Ziehen unter derselben Regel.",
    example: "Bei 3 roten und 2 blauen Kugeln gilt ohne Zurücklegen P(zweite rot | erste rot) = 2/4. Mit Zurücklegen bleibt die Wahrscheinlichkeit 3/5.",
    rule: "Ohne Zurücklegen ziehst du vom Nenner eins ab; im Zähler verschwindet nur die tatsächlich gezogene Farbe.",
    quiz: ["Welches Modell passt zu zwei verschiedenen Bauteilen aus einer Kiste?", "Ziehen ohne Zurücklegen.", "Ziehen mit Zurücklegen.", "Zwei Würfe mit derselben Münze.", "Eine einzige Ziehung."],
    evaluate: k => {
      const n = k + 3;
      return {
        given: `Aus ${k + 1} passenden und 2 anderen Teilen werden zwei gezogen. Das erste passt.`,
        primary: measure("P(zweites passt | erstes passt), ohne Zurücklegen", k / (n - 1), "Nach dem ersten Zug sind k passende und 2 andere Teile übrig.", 4),
        transfer: measure("P(zweites passt), mit Zurücklegen", (k + 1) / n, "Mit Zurücklegen bleiben k + 1 passende Teile und 2 weitere Teilchen.", 4),
        drawing: tree((k + 1) / n, k / (n - 1), (k + 1) / (n - 1)),
      };
    },
  },
  {
    id: "u3-ereignisalgebra", title: "Ereignisse, Venn-Diagramm und de Morgan", control: "Anzahl k in beiden Mengen",
    application: "Eine Auswertung zählt, welche Personen mindestens eines von zwei Angeboten nutzen und welche keines nutzen.",
    explanation: "Ereignisse sind Teilmengen von Ω. A ∪ B bedeutet mindestens eines, A ∩ B beide. Sind zwei Ereignisse unvereinbar, ist ihr Schnitt leer. A zieht B nach sich, wenn A ⊆ B. Ein sicheres Ereignis ist Ω, ein unmögliches ist ∅. Das Gegenereignis zu A ∪ B ist Ā ∩ B̄.",
    example: "Bei zwei Merkmalen mit 6 nur A, 3 nur B, 2 beiden und 4 keinem enthält die Vereinigung 6 + 3 + 2 = 11 Elemente. Ihr Gegenereignis enthält 4.",
    rule: "De Morgan: Das Gegenereignis der Vereinigung ist der Schnitt der Gegenereignisse, und umgekehrt.",
    quiz: ["Was heißt „nicht beide“?", "Mindestens eines tritt nicht ein.", "Keines tritt ein.", "Genau eines tritt ein.", "Beide treten ein."],
    evaluate: k => ({
      given: `Insgesamt 20 Personen. Nur A: 4; nur B: 5; beide: ${k}.`,
      primary: measure("Anzahl in A ∪ B", k + 9, "Addiere die drei disjunkten Teilmengen der Vereinigung."),
      transfer: measure("Anzahl außerhalb von A ∪ B", 11 - k, "Zähle alle übrigen Personen; das ist der Schnitt beider Gegenereignisse."),
      drawing: venn(k, 4, 5, 11 - k),
    }),
  },
];

export const PROBABILITY: Scenario[] = [
  {
    id: "q1-haeufigkeiten", title: "Häufigkeiten, Sylvester und Vierfeldertafel", control: "Anzahl k mit beiden Merkmalen",
    application: "Eine Befragung erfasst zwei Merkmale. Bestimme, wie häufig mindestens eines und wie oft genau eines vorkommt.",
    explanation: "Die absolute Häufigkeit zählt Fälle, die relative teilt durch die Gesamtzahl. In der Vierfeldertafel sind die Zellen beide, nur A, nur B, keines disjunkt. Nach Sylvester gilt h(A ∪ B) = h(A) + h(B) − h(A ∩ B). Für das Gegenereignis subtrahierst du die relative Häufigkeit von 1.",
    example: "Bei 20 Fällen mit h(A) = 8, h(B) = 10 und h(A ∩ B) = 3 haben 15 mindestens eines, 12 genau eines und 5 keines.",
    rule: "Addiere für genau eines die Zellen nur A und nur B. Bei der Vereinigung kommt die Schnittzelle einmal dazu.",
    quiz: ["Welche Zellen zählen für genau eines?", "Nur A und nur B.", "Beide und keines.", "Die beiden Randsummen.", "Nur die Schnittzelle."],
    evaluate: k => ({
      given: `N = 20, A: 8, B: 9, A ∩ B: ${k}.`,
      primary: measure("absolute Häufigkeit von A ∪ B", 17 - k, "Ziehe den Schnitt von der Summe der beiden Randhäufigkeiten ab."),
      transfer: measure("relativer Anteil mit genau einem Merkmal", (17 - 2 * k) / 20, "Ziehe den Schnitt nochmals ab und teile durch die Gesamtzahl.", 2),
      drawing: table("Vierfeldertafel der absoluten Häufigkeiten", ["", "B", "B̄", "Summe"], [["A", String(k), String(8 - k), "8"], ["Ā", String(9 - k), String(3 + k), "12"], ["Summe", "9", "11", "20"]]),
    }),
  },
  {
    id: "q2-grosse-zahlen",
    simulation: { label: "Simulierte Trefferquote bei p = 0,6", hit: (_k, rng) => rng.next() < 0.6 },
    title: "Relative Häufigkeit als Schätzwert", control: "Trefferzahl k in zweiter Stichprobe",
    application: "Zwei Probeläufe sollen die Trefferchance eines Spiels schätzen. Vergleiche die Schätzung des ersten Laufs mit der gemeinsamen Schätzung.",
    explanation: "Bei vielen unabhängigen Wiederholungen unter gleichen Bedingungen stabilisiert sich die relative Häufigkeit typischerweise in der Nähe der Wahrscheinlichkeit. Eine kurze Serie kann stark streuen. Vergleiche relative Werte und gewichte beim Zusammenfassen nach der Zahl der Versuche.",
    example: "2 aus 5 und 9 aus 15 ergeben zusammen 11 aus 20, also 0,55. Das ungewichtete Mittel aus 0,4 und 0,6 wäre 0,5 und passt hier nicht.",
    rule: "Für die gemeinsame relative Häufigkeit teilst du die Gesamtzahl der Treffer durch die Gesamtzahl der Versuche.",
    quiz: ["Was bewirken mehr Wiederholungen unter gleichen Bedingungen typischerweise?", "Die relative Häufigkeit stabilisiert sich in der Nähe von p.", "Die Trefferwahrscheinlichkeit selbst steigt.", "Die Schätzung ist nach 100 Würfen genau p.", "Die nächste Wiederholung gleicht jeden bisherigen Fehler aus."],
    evaluate: k => ({
      given: `Lauf 1: ${k} Treffer in 10 Versuchen. Lauf 2: 18 Treffer in 30 Versuchen.`,
      primary: measure("relative Häufigkeit in Lauf 1", k / 10, "Teile die Trefferzahl durch 10.", 2),
      transfer: measure("gemeinsame relative Häufigkeit", (18 + k) / 40, "Addiere beide Trefferzahlen und teile durch 40.", 3),
      drawing: bars("Vergleich der Trefferanteile", [["Lauf 1", k / 10], ["Lauf 2", 0.6], ["gemeinsam", (18 + k) / 40]], 3),
    }),
  },
  {
    id: "q3-laplace", title: "Laplace-Modell und Gegenereignis", control: "Zahl k gelber Lose",
    application: "Bei einem fairen Losverfahren sollst du die Gewinnchance und die Chance einer Niete berechnen.",
    explanation: "Ein Laplace-Experiment hat endlich viele gleichwahrscheinliche Elementarereignisse. Beim Ziehen einer Nummer aus gleichartigen Losen ist jede Nummer gleich wahrscheinlich. Haben die Farben ungleich viele Lose, dann sind die Farben selbst als Elementarereignisse nicht gleich wahrscheinlich.",
    example: "Von 5 gleichartigen Losen sind 2 Gewinne. P(Gewinn) = 2/5 und P(Niete) = 3/5.",
    rule: "P(A) = |A|/|Ω| bei gleichwahrscheinlichen Ergebnissen; P(Ā) = 1 − P(A).",
    quiz: ["Was muss für die Laplace-Regel gelten?", "Alle gezählten Elementarereignisse sind gleich wahrscheinlich.", "Alle Ereignisse enthalten gleich viele Ergebnisse.", "Nur die Farben müssen verschieden sein.", "Die Trefferzahl muss größer als 1 sein."],
    evaluate: k => ({
      given: `Eine Box enthält 10 Lose, davon ${k === 1 ? "ein gelbes" : `${k} gelbe`}. Jedes Los wird gleich wahrscheinlich gezogen.`,
      primary: measure("P(gelb)", k / 10, "Zähle die gelben Lose und teile durch alle Lose.", 2),
      transfer: measure("P(nicht gelb)", 1 - k / 10, "Bilde das Gegenereignis zur gelben Farbe.", 2),
      drawing: bars("Laplace-Modell nach Losfarben", [["gelb", k / 10], ["nicht gelb", 1 - k / 10]]),
    }),
  },
  {
    id: "q4-pfadregeln", title: "Baumdiagramm und Pfadregeln", control: "Zähler k von P(A)",
    application: "Ein Prüfsystem hat zwei Wege zu Alarm B. Bestimme die Wahrscheinlichkeit des Pfades über A und die Wahrscheinlichkeit für B insgesamt.",
    explanation: "Bei mehrstufigen Experimenten stehen an Ästen Wahrscheinlichkeiten unter der Bedingung, dass du den Knoten erreicht hast. Multipliziere entlang eines Pfads. Addiere die disjunkten Pfade, die das Ereignis bilden.",
    example: "P(A) = 0,4, P(B | A) = 0,5 und P(B | Ā) = 0,2. Der Pfad über A trägt 0,2 bei, der andere 0,12. Zusammen gilt P(B) = 0,32.",
    rule: "P(A ∩ B) = P(A) · P(B | A). Für P(B) addierst du auch den Pfad über Ā.",
    quiz: ["Wie erhältst du P(B) aus einem zweistufigen Baum?", "Addiere die Produkte aller Pfade mit B am Ende.", "Multipliziere die beiden zu B führenden Endäste.", "Addiere nur die letzten Äste.", "Ziehe beide mit B endenden Pfade voneinander ab."],
    evaluate: k => {
      const a = k / 10;
      return {
        given: `P(A) = ${fmt(a, 1)}; P(B | A) = 0,5; P(B | Ā) = 0,2.`,
        primary: measure("P(A ∩ B)", a / 2, "Multipliziere die beiden Wahrscheinlichkeiten entlang des A-B-Pfads.", 3),
        transfer: measure("P(B)", a / 2 + (1 - a) * 0.2, "Addiere den B-Pfad über Ā.", 3),
        drawing: tree(a, 0.5, 0.2),
      };
    },
  },
  {
    id: "q5-bedingt", title: "Bedingte Wahrscheinlichkeit und Umkehrung", control: "Zähler k von P(A)",
    application: "Ein Automat gibt das Signal B. Bestimme sowohl die gesamte Signalrate als auch den Anteil der Fälle mit A unter allen Signalen.",
    explanation: "Bei P(A | B) betrachtest du nur Fälle, in denen B eingetreten ist. Der Nenner ist P(B), wenn diese Wahrscheinlichkeit positiv ist. Die Schnittwahrscheinlichkeit ist für P(A | B) und P(B | A) gleich, der Nenner im Allgemeinen verschieden.",
    example: "Von 100 Fällen haben 20 B, darunter 5 auch A. Dann ist P(A | B) = 5/20 = 0,25. Haben insgesamt 10 Fälle A, gilt umgekehrt P(B | A) = 5/10 = 0,5.",
    rule: "P(A | B) = P(A ∩ B)/P(B) für P(B) > 0.",
    quiz: ["Welchen Nenner hat P(A | B)?", "P(B)", "P(A)", "P(A ∩ B)", "P(A ∪ B)"],
    evaluate: k => {
      const a = k / 10;
      const b = a * 0.6 + (1 - a) * 0.2;
      return {
        given: `P(A) = ${fmt(a, 1)}; P(B | A) = 0,6; P(B | Ā) = 0,2.`,
        primary: measure("P(B)", b, "Addiere die beiden B-Pfade.", 3),
        transfer: measure("P(A | B)", a * 0.6 / b, "Teile die Schnittwahrscheinlichkeit durch P(B), weil du jetzt nur Alarmfälle betrachtest.", 3),
        drawing: tree(a, 0.6, 0.2),
      };
    },
  },
  {
    id: "q6-unabhaengig", title: "Stochastische Unabhängigkeit prüfen", control: "Zahl k der gemeinsamen Treffer",
    application: "Eine Qualitätsprüfung untersucht, ob zwei Merkmale unabhängig sind. Vergleiche den beobachteten gemeinsamen Anteil mit dem bei Unabhängigkeit.",
    explanation: "Sind A und B unabhängig, dann gilt P(A ∩ B) = P(A)P(B). Für P(B) > 0 ist dies gleichwertig mit P(A | B) = P(A). Zwei unvereinbare Ereignisse mit positiven Wahrscheinlichkeiten sind abhängig, da ihr Schnitt leer ist, das Produkt aber positiv.",
    example: "Bei P(A) = 0,4 und P(B) = 0,5 wären bei Unabhängigkeit 0,2 gemeinsam. Ergibt die Vierfeldertafel 0,3, steigt der Anteil von A unter den B-Fällen auf 0,6.",
    rule: "Vergleiche Schnittwahrscheinlichkeit und Produkt der Randwahrscheinlichkeiten.",
    quiz: ["Wann sind zwei Ereignisse mit positiven Wahrscheinlichkeiten unabhängig?", "Genau wenn P(A ∩ B) = P(A)P(B).", "Sobald P(A ∩ B) = 0.", "Sobald P(A) = P(B).", "Genau wenn P(A ∪ B) = 1."],
    evaluate: k => ({
      given: `20 gleichwahrscheinliche Fälle. 8 erfüllen A, 10 erfüllen B, ${k} beide.`,
      primary: measure("beobachtete Schnittwahrscheinlichkeit", k / 20, "Teile die Anzahl der gemeinsamen Fälle durch 20.", 2),
      transfer: measure("P(A ∩ B) bei Unabhängigkeit", 0.2, "Multipliziere 8/20 und 10/20. Nur bei vier gemeinsamen Fällen stimmt der Beobachtungswert damit überein.", 2),
      drawing: bars("Beobachteter Schnitt und Modellwert", [["beobachtet", k / 20], ["unabhängig", 0.2]]),
    }),
  },
];

export const COMBINATORICS: Scenario[] = [
  {
    id: "c1-zaehlprinzip", title: "Zählprinzip und k-Tupel", control: "Zeichenvorrat k",
    application: "Ein Nummernschloss nutzt geordnete Codes. Vergleiche die Zahl der Codes mit und ohne wiederholte Zeichen.",
    explanation: "Ein k-Tupel hat k geordnete Plätze. Hat der erste Platz n₁ und für jede vorherige Wahl der nächste Platz n₂ Möglichkeiten, multiplizierst du die Anzahlen. Ohne Wiederholung steht pro belegtem Platz ein Zeichen weniger zur Verfügung.",
    example: "Ein dreistelliger Code aus fünf Zeichen hat mit Wiederholung 5³ = 125 Möglichkeiten, ohne Wiederholung 5 · 4 · 3 = 60.",
    rule: "Multipliziere die Anzahl der Wahlmöglichkeiten pro Platz. Beachte, ob Zeichen wiederholt werden dürfen.",
    quiz: ["Wie viele Codes der Länge 2 gibt es mit 4 Zeichen ohne Wiederholung?", "12", "16", "6", "8"],
    evaluate: k => {
      const n = k + 3;
      return {
        given: `Drei Stellen mit ${n} verschiedenen zulässigen Zeichen.`,
        primary: measure("Codes mit Wiederholung", n ** 3, "An jeder Stelle stehen alle n Zeichen zur Wahl."),
        transfer: measure("Codes ohne Wiederholung", n * (n - 1) * (n - 2), "Die Wahlzahlen sinken um eins pro verbrauchtem Zeichen."),
        drawing: table("Wahlmöglichkeiten je Codeplatz", ["Regel", "1. Stelle", "2. Stelle", "3. Stelle"], [["mit", String(n), String(n), String(n)], ["ohne", String(n), String(n - 1), String(n - 2)]]),
      };
    },
  },
  {
    id: "c2-auswahl-permutation", title: "Kombinationen und Permutationen", control: "Anzahl k der weiteren Elemente",
    application: "Für ein Team werden drei Personen ausgewählt. Vergleiche mit der Anzahl geordneter Besetzungen für drei unterschiedliche Aufgaben.",
    explanation: "Ohne Zurücklegen und ohne Reihenfolge gibt es für k aus n Kugeln den Binomialkoeffizienten: Kürze die Zahl der geordneten Auswahlen durch k!. Bei einem Wort mit wiederholten Buchstaben teilst du entsprechend n! durch die Fakultäten der Häufigkeiten gleicher Buchstaben.",
    example: "3 aus 5 ergeben 5 · 4 · 3/6 = 10 Gruppen. MAMA hat 4!/(2!·2!) = 6 unterscheidbare Anordnungen.",
    rule: "Ungeordnete Auswahl = geordnete Auswahl / k!. Gleichartige Buchstaben erzeugen keine neuen Anordnungen.",
    quiz: ["Warum teilst du bei der Wahl von 3 aus n durch 3!?", "Jede Gruppe hat sechs mögliche Reihenfolgen.", "Es werden drei Elemente zurückgelegt.", "Die Reihenfolge entscheidet über die Gruppe.", "Jede der drei Positionen halbiert die Auswahl."],
    evaluate: k => {
      const n = k + 3;
      const ordered = n * (n - 1) * (n - 2);
      return {
        given: `Wähle 3 aus ${n} verschiedenen Personen. Für die geordnete Wahl sind die Aufgaben verschieden.`,
        primary: measure("ungeordnete Gruppen", ordered / 6, "Teile die Zahl der geordneten Besetzungen durch 3! = 6."),
        transfer: measure("geordnete Besetzungen", ordered, "Wähle nacheinander aus n, n − 1 und n − 2 Personen."),
        drawing: bars("Gruppen und geordnete Besetzungen", [["Gruppen", ordered / 6], ["Besetzungen", ordered]], 0),
      };
    },
  },
];

export const ADVANCED_CHANCE: Scenario[] = [{
  id: "z6-sigma-intervalle", title: "Binomialbereiche um den Erwartungswert", control: "Stichprobengröße n",
  application: "Ein Schwankungsbereich markiert typische Trefferzahlen. Übersetze seine untere und obere Grenze in ganze Trefferzahlen und bestimme die enthaltene Wahrscheinlichkeit.",
  explanation: "X ist eine ganzzahlige Trefferzahl. Für ein Intervall [μ − σ; μ + σ] rundest du die untere Grenze nach oben und die obere Grenze nach unten. Addiere nur die Wahrscheinlichkeiten der enthaltenen ganzzahligen Trefferzahlen.",
  example: "Bei n = 10, p = 0,5 sind μ = 5 und σ ≈ 1,58. Das Intervall enthält 4, 5, 6 und die Wahrscheinlichkeit beträgt 672/1024 ≈ 0,656.",
  rule: "Summiere P(X = k) von ⌈μ − σ⌉ bis ⌊μ + σ⌋.",
  quiz: ["Welche Trefferzahlen zählen für 3,2 ≤ X ≤ 7,9?", "4, 5, 6, 7", "3, 4, 5, 6, 7", "4, 5, 6, 7, 8", "3,2 und 7,9"],
  evaluate: k => {
    const n = k + 5;
    const mu = n / 2;
    const sigma = Math.sqrt(n) / 2;
    const from = Math.ceil(mu - sigma);
    const to = Math.floor(mu + sigma);
    return {
      given: `X binomialverteilt mit n = ${n}, p = 0,5. Betrachte [μ − σ; μ + σ].`,
      primary: measure("kleinste enthaltene Trefferzahl", from, "Ziehe σ von μ ab und runde nach oben."),
      transfer: measure("Wahrscheinlichkeit des Intervalls", cumulativeBinomial(n, 0.5, from, to), `Addiere die Einzelwahrscheinlichkeiten für k = ${from} bis k = ${to}.`, 4),
      drawing: bars("Enthaltene Trefferzahlen im Intervall", Array.from({ length: to - from + 1 }, (_, i) => [String(from + i), binomialProbability(n, from + i, 0.5)]), 3),
    };
  },
}];

export const LEFT_TEST: Scenario[] = [{
  id: "h6-linksseitig", title: "Linksseitiger Signifikanztest", control: "Stichprobenumfang n",
  application: "Du prüfst, ob eine Trefferwahrscheinlichkeit unter den Referenzwert gesunken ist. Bestimme die Entscheidungsgrenze und das tatsächliche Risiko erster Art.",
  explanation: "Bei H₁: p < p₀ sprechen kleine Trefferzahlen gegen H₀. Der maximale linksseitige Ablehnungsbereich enthält die Zahlen 0 bis c, wobei c die größte ganze Zahl mit Pₚ₀(X ≤ c) ≤ α ist. Unter p₁ < p₀ ist β = Pₚ₁(X > c).",
  example: "Für n = 8, p₀ = 0,5 und α = 0,05 gilt P(X ≤ 1) = 9/256 ≈ 0,0352, aber P(X ≤ 2) = 37/256 ≈ 0,1445. Also verwirfst du bei 0 oder 1 Treffer.",
  rule: "Wähle links das größte c, dessen kumulierte Wahrscheinlichkeit bei p₀ höchstens α ist.",
  quiz: ["Welche Beobachtung spricht bei H₁: p < p₀ gegen H₀?", "Eine ungewöhnlich kleine Trefferzahl.", "Eine ungewöhnlich große Trefferzahl.", "Eine Trefferzahl am Erwartungswert unter H₀.", "Alle geraden Trefferzahlen."],
  evaluate: k => {
    const n = 6 + 3 * k;
    let cutoff = -1;
    while (cumulativeBinomial(n, 0.5, 0, cutoff + 1) <= 0.05) cutoff++;
    const alpha = cumulativeBinomial(n, 0.5, 0, cutoff);
    return {
      given: `n = ${n}, p₀ = 0,5, H₁: p < 0,5, α = 0,05.`,
      primary: measure("größte Trefferzahl im Ablehnungsbereich", cutoff, `Pₚ₀(X ≤ ${cutoff}) ≤ 0,05, der nächstgrößere Wert würde die Grenze überschreiten.`),
      transfer: measure("tatsächliches Risiko erster Art", alpha, "Addiere unter p₀ die Wahrscheinlichkeiten von 0 bis zur gefundenen Grenze.", 4),
      drawing: bars("Wahrscheinlichkeitsmasse unter der Nullhypothese", [["Ablehnung", alpha], ["Annahme", 1 - alpha]], 3),
    };
  },
}];
