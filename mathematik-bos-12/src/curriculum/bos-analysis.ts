import { fmt } from "../exercises/format";
import { graph } from "../lab/bos-diagrams";
import { measure, type Scenario } from "./scenario";

export const POLYNOMIALS: Scenario[] = [
  {
    id: "p1-gerade-parabel", title: "Geraden, Parabeln und Scharen", control: "Parameter k",
    application: "Eine Parabel beschreibt das Höhenprofil einer Rampe. Untersuche das Profil für die angegebene Einstellung.",
    explanation: "Bei g(x) = mx + b ist m die Steigung und b der y-Achsenabschnitt. Die Scheitelform f(x) = a(x − d)² + e zeigt den Scheitel (d | e) und die Öffnung über das Vorzeichen von a. Bei einer Schar setzt du den Parameter zuerst fest und behandelst ihn als Zahl.",
    example: "Für f₂(x) = (x − 2)² − 4 liegt der Scheitel bei (2 | −4). Die Nullstellen ergeben sich aus (x − 2)² = 4 und lauten 0 und 4. Die Sekante zwischen x = 2 und 4 hat die Steigung 2.",
    rule: "Bei a(x − d)² + e liest du die Scheitelkoordinaten als (d | e) ab.",
    quiz: ["Wo liegt der Scheitel von (x + 3)² − 5?", "(−3 | −5)", "(3 | −5)", "(−5 | −3)", "(−3 | 5)"],
    evaluate: k => {
      const f = (x: number) => (x - k) ** 2 - 4;
      const secant = (x: number) => 2 * (x - k) - 4;
      return {
        given: `f(x) = (x − ${k})² − 4. Betrachte die rechte Nullstelle und den Scheitel.`,
        primary: measure("rechte Nullstelle", k + 2, `Aus (x − ${k})² = 4 folgt rechts x − ${k} = 2.`),
        transfer: measure("Summe der Nullstellen", 2 * k, `Links liegt x = ${fmt(k - 2)}. Die beiden Nullstellen liegen symmetrisch zum Scheitel.`),
        drawing: graph("Parabel mit Scheitel und Sekante", [k - 3, k + 4], [{ name: "Parabel", f }, { name: "Sekante", f: secant }], [[k, -4], [k + 2, 0]]),
      };
    },
  },
  {
    id: "p2-wertebereich", title: "Definitions- und Wertemenge", control: "rechte Intervallgrenze k",
    application: "Ein quadratisches Modell gilt nur im angegebenen Messintervall. Bestimme seine erreichbaren Messwerte.",
    explanation: "Die Definitionsmenge 𝔻 enthält die zulässigen Eingaben. Die Wertemenge 𝕎 besteht aus ihren Funktionswerten. Auf einem geschlossenen Intervall liefert eine stetige Funktion jeden Wert zwischen Minimum und Maximum. Bei einer Parabel prüfst du den Scheitel, falls er im Intervall liegt, und beide Ränder.",
    example: "Für f(x) = x² + 1 auf [0; 3] ist 𝕎 = [1; 10]. Auf ℝ ist die Wertemenge [1; ∞), weil das Minimum bei x = 0 liegt und f nach oben unbeschränkt ist.",
    rule: "Für den Wertebereich auf einem geschlossenen Intervall vergleiche die Randwerte und die zulässigen Extremwerte.",
    quiz: ["Welche Wertemenge hat x² auf [−3; 1]?", "[0; 9]", "[1; 9]", "[−3; 1]", "[0; 1]"],
    evaluate: k => ({
      given: `f(x) = x² + 1 auf [0; ${k}].`,
      primary: measure("obere Grenze von 𝕎", k * k + 1, "Die Parabel steigt rechts vom Scheitel. Setze die rechte Intervallgrenze ein."),
      transfer: measure("Breite von 𝕎", k * k, "Bei x = 0 liegt der kleinste Wert 1. Ziehe ihn vom Maximum ab."),
      drawing: graph("Parabel auf beschränkter Definitionsmenge", [0, k], [{ name: "f", f: x => x * x + 1 }], [[0, 1], [k, k * k + 1]]),
    }),
  },
  {
    id: "p3-nullstellen", title: "Nullstellen und Vielfachheit", control: "Lage der doppelten Nullstelle k",
    application: "Ein Prüfwert berührt die Soll-Linie an einer Stelle und schneidet sie an einer anderen. Lies diese Stellen aus dem Term ab.",
    explanation: "Zum Faktorisieren kannst du ausklammern, binomische Formeln anwenden und nach einer durch Probieren gefundenen Nullstelle durch den zugehörigen Linearfaktor teilen. Bei gerader Vielfachheit bleibt das Vorzeichen am Faktor gleich, bei ungerader wechselt es. Bei x⁴ − 5x² + 4 hilft die Substitution u = x².",
    example: "x³ − 4x = x(x − 2)(x + 2) hat drei einfache Nullstellen. Bei (x − 2)²(x + 1) ist x = 2 doppelt: Der Graph berührt dort die Achse. Bei x = −1 schneidet er sie.",
    rule: "Ein Faktor (x − r)ᵐ hat bei x = r eine Nullstelle der Vielfachheit m.",
    quiz: ["Welcher Faktor beschreibt eine doppelte Nullstelle bei −3?", "(x + 3)²", "(x − 3)²", "(x + 3)³", "2(x + 3)"],
    evaluate: k => ({
      given: `f(x) = (x − ${k})²(x + ${k}) = x³ − ${k === 1 ? "" : k}x² − ${k === 1 ? "" : k * k}x + ${k ** 3}.`,
      primary: measure("Berührstelle", k, "Die Quadratzahl als Faktor kann das Vorzeichen beim Nulldurchgang nicht wechseln."),
      transfer: measure("Schnittstelle mit Vorzeichenwechsel", -k, "Der Linearfaktor x + k wechselt an seiner einfachen Nullstelle das Vorzeichen."),
      drawing: graph("Doppelte und einfache Nullstelle", [-k - 1, k + 1], [{ name: "f", f: x => (x - k) ** 2 * (x + k) }], [[-k, 0], [k, 0]]),
    }),
  },
  {
    id: "p4-division", title: "Polynomdivision und Substitution", control: "bekannte Nullstelle k",
    application: "Aus einer Messreihe ist eine Nullstelle eines kubischen Polynoms bekannt. Bestimme, welche weiteren Nullstellen das Modell besitzt.",
    explanation: "Ist f(r) = 0, dann geht die Division f(x) : (x − r) ohne Rest auf. Wiederhole die Division, wenn der Quotient bei r ebenfalls null ist. Treten nur gerade Potenzen bis x⁴ auf, löse mit u = x² zunächst eine quadratische Gleichung und nimm danach für u > 0 beide Wurzeln.",
    example: "Für x³ − x² − 4x + 4 ist x = 1 eine Nullstelle. Durch x − 1 geteilt bleibt x² − 4. Damit sind −2 und 2 die beiden weiteren Nullstellen. Bei x⁴ − 5x² + 4 ergibt u² − 5u + 4 = 0 die Werte 1 und 4, insgesamt also −2, −1, 1, 2.",
    rule: "Nach der Division löst du den Quotienten gleich null. Bei u = x² haben nur u ≥ 0 reelle Rücklösungen.",
    quiz: ["Was bleibt von x³ − x² − 4x + 4 nach Division durch x − 1?", "x² − 4", "x² − x − 4", "x² + 4", "x² − 4x"],
    evaluate: k => {
      const r = k + 1;
      return {
        given: `f(x) = x³ − ${k === 1 ? "" : k}x² − ${r * r}x + ${k * r * r}. Bekannt ist f(${k}) = 0.`,
        primary: measure("größte Nullstelle", r, `Die Polynomdivision durch x − ${k} ergibt x² − ${r * r}. Die positive Lösung ist ${r}.`),
        transfer: measure("kleinste Nullstelle", -r, "Auch die negative Wurzel erfüllt die quadratische Restgleichung."),
        drawing: graph("Drei Nullstellen nach Polynomdivision", [-r - 1, r + 1], [{ name: "f", f: x => (x - k) * (x * x - r * r) }], [[-r, 0], [r, 0]]),
      };
    },
  },
  {
    id: "p5-globalverlauf", title: "Globalverhalten und Symmetrie", control: "Leitkoeffizient k",
    application: "Ein skizzierter Graph soll zum Funktionsmodell passen. Prüfe die Achsensymmetrie und vergleiche die beiden Seiten.",
    explanation: "Für große |x| bestimmt der höchste nichtverschwindende Potenzterm das Grenzverhalten. Bei geradem Grad weisen beide Enden in dieselbe Richtung, bei ungeradem in entgegengesetzte. Nur gerade Potenzen ergeben f(−x) = f(x), nur ungerade f(−x) = −f(x).",
    example: "f(x) = −2x⁴ + 3x² ist y-achsensymmetrisch. Beide Enden fallen wegen −2x⁴ gegen −∞. Bei g(x) = x³ − 5x steigt das rechte Ende gegen ∞ und das linke fällt gegen −∞.",
    rule: "Der Leitkoeffizient bestimmt das rechte Ende. Der Grad bestimmt, ob das linke Ende dasselbe Vorzeichen hat.",
    quiz: ["Wie verläuft −x³ + 7x² links und rechts?", "Links steigt der Graph, rechts fällt er.", "Beide Enden steigen.", "Beide Enden fallen.", "Links fällt der Graph, rechts steigt er."],
    evaluate: k => ({
      given: `f(x) = ${k === 1 ? "" : k}x⁴ − 3x². Vergleiche x = 2 und x = −3.`,
      primary: measure("f(−2)", 16 * k - 12, "Gerade Potenzen liefern bei −2 dieselben Werte wie bei 2."),
      transfer: measure("f(−3)", 81 * k - 27, "Setze x = −3 ein. Der Term vierten Grades nimmt schneller zu."),
      drawing: graph("Achsensymmetrischer Graph mit dominierendem Leitglied", [-3, 3], [{ name: "f", f: x => k * x ** 4 - 3 * x * x }], [[-2, 16 * k - 12], [2, 16 * k - 12]]),
    }),
  },
  {
    id: "p6-schnitt-und-ungleichung", title: "Schnittpunkte und Ungleichungen", control: "Sollhöhe k",
    application: "Ein Behälterprofil wird mit einer konstanten Sollhöhe verglichen. Wo liegen die beiden Grenzen der Unterschreitung?",
    explanation: "An einem Schnittpunkt haben f und g denselben Wert. Löse f(x) − g(x) = 0 und berechne danach y. Für f(x) ≤ g(x) zerlegst du die x-Achse an den Schnittstellen und prüfst das Vorzeichen der Differenz in jedem Teilintervall.",
    example: "x² ≤ 9 genau dann, wenn −3 ≤ x ≤ 3. Die Parabel und die Gerade y = 9 schneiden sich bei (−3 | 9) und (3 | 9).",
    rule: "Die Nullstellen von f − g trennen die Vorzeichenintervalle; bei ≤ und ≥ zählen die Nullstellen mit.",
    quiz: ["Wo gilt x² ≥ 4?", "x ≤ −2 oder x ≥ 2", "−2 ≤ x ≤ 2", "nur bei x = 2", "für jedes x"],
    evaluate: k => ({
      given: `f(x) = x², g(x) = ${k * k}. Gesucht ist das Intervall mit f(x) ≤ g(x).`,
      primary: measure("rechte Grenze", k, "Setze x² gleich der Sollhöhe und wähle die positive Wurzel."),
      transfer: measure("Breite des Lösungsintervalls", 2 * k, "Von der negativen bis zur positiven Wurzel liegt die Parabel unter der Geraden."),
      drawing: graph("Parabel und Sollhöhe", [-k - 1, k + 1], [{ name: "Profil", f: x => x * x }, { name: "Sollhöhe", f: () => k * k }], [[-k, k * k], [k, k * k]]),
    }),
  },
  {
    id: "p7-modelle", title: "Funktionsmodelle aus Bedingungen", control: "Messwert k",
    application: "Ein Modell der Durchbiegung soll durch Messdaten bestimmt werden. Nutze das Modell für eine zweite Vorhersage.",
    explanation: "Ein gemessener Punkt liefert eine Gleichung für die Koeffizienten eines Polynoms. Setze bekannte Nullstellen als Faktoren ein und bestimme den verbleibenden Faktor durch einen weiteren Punkt. Im Sachkontext begrenzt das sinnvolle Eingabeintervall, wo Vorhersagen gültig sind.",
    example: "Ein Modell mit den Nullstellen 0 und 4 hat die Form f(x) = ax(4 − x). Bei f(2) = 8 folgt 4a = 8, also a = 2. Das ergibt f(1) = 6.",
    rule: "Zwei verschiedene Nullstellen und ein weiterer Punkt abseits der Nullstellen bestimmen eine Parabel eindeutig.",
    quiz: ["Welcher weitere Punkt bestimmt a bei f(x) = ax(x − 3)?", "(1 | −2)", "(3 | 0)", "(0 | 0)", "(3 | 4)"],
    evaluate: k => ({
      given: `f(x) = ax(4 − x) auf [0; 4], f(2) = ${4 * k}.`,
      primary: measure("Koeffizient a", k, "Setze x = 2 ein und teile den gemessenen Wert durch 4."),
      transfer: measure("f(3)", 3 * k, "Setze x = 3 und den gefundenen Koeffizienten in das Modell ein."),
      drawing: graph("Messpunkt und vorhergesagter Wert", [0, 4], [{ name: "Modell", f: x => k * x * (4 - x) }], [[2, 4 * k], [3, 3 * k]]),
    }),
  },
];

export const DERIVATIVE_START: Scenario[] = [
  {
    id: "a1-sekante-tangente", title: "Sekante, Tangente und Änderungsrate", control: "Abstand h",
    application: "Ein Weg wächst quadratisch mit der Zeit. Vergleiche mittlere und momentane Geschwindigkeit.",
    explanation: "Der Differenzenquotient ist die Steigung der Sekante durch zwei Graphenpunkte. Lässt du den zweiten Punkt zum ersten wandern, kann sich die Sekantensteigung einem Grenzwert nähern. Der Differenzialquotient ist dann die Tangentensteigung und gibt die momentane Änderungsrate an.",
    example: "Für s(t) = t² ist die mittlere Rate zwischen t = 2 und t = 2 + h gleich (4h + h²)/h = 4 + h. Für h → 0 ergibt sich die momentane Rate 4.",
    rule: "Die mittlere Rate ist (f(x₀ + h) − f(x₀))/h. Ihr Grenzwert für h → 0 ist f′(x₀), wenn er existiert.",
    quiz: ["Was beschreibt s′(3) bei einem Weg-Zeit-Graphen?", "Die Momentangeschwindigkeit bei t = 3.", "Die in 3 Sekunden zurückgelegte Strecke.", "Die mittlere Geschwindigkeit von t = 0 bis 3.", "Die Beschleunigung bei t = 3."],
    evaluate: h => ({
      given: `s(t) = t²; Zeitintervall [2; ${2 + h}].`,
      primary: measure("mittlere Änderungsrate", 4 + h, "Bilde die Wegdifferenz und teile durch die Zeitdifferenz."),
      transfer: measure("Abweichung von s′(2)", h, "Die momentane Rate ist 4. Die mittlere Rate auf dem Intervall liegt darüber."),
      drawing: graph("Sekante und Tangente bei t = 2", [1, 2 + h], [{ name: "Weg", f: x => x * x }, { name: "Sekante", f: x => 4 + (4 + h) * (x - 2) }, { name: "Tangente", f: x => 4 * x - 4 }], [[2, 4], [2 + h, (2 + h) ** 2]]),
    }),
  },
  {
    id: "a2-grenzwert-knick", title: "Grenzwert und Differenzierbarkeit", control: "Steilheit k",
    application: "An einer geknickten Rampe sollen die Steigungen auf beiden Seiten der Naht dokumentiert werden.",
    explanation: "Ein Grenzwert beschreibt die Annäherung an einen Wert. Das kann bei x → x₀ oder für x → ±∞ passieren. Lokale Differenzierbarkeit verlangt einen gemeinsamen Grenzwert der linken und rechten Differenzenquotienten. Der Betrag ist am Ursprung stetig, aber sein Knick verhindert diese gemeinsame Steigung.",
    example: "Für f(x) = 3|x| sind die Sekantensteigungen ab dem Ursprung −3 links und 3 rechts, egal wie nah der zweite Punkt kommt. Der Funktionswert nähert sich von beiden Seiten 0.",
    rule: "Sind die einseitigen Steigungsgrenzwerte verschieden, ist die Funktion dort nicht differenzierbar.",
    quiz: ["Warum ist |x| bei x = 0 nicht differenzierbar?", "Die einseitigen Steigungsgrenzwerte sind verschieden.", "Der Funktionswert ist unendlich.", "Der Graph ist bei 0 unstetig.", "Die rechte Steigung ist 0."],
    evaluate: k => ({
      given: `f(x) = ${k === 1 ? "" : k}|x|, Übergang bei x = 0.`,
      primary: measure("rechtsseitiger Steigungsgrenzwert", k, "Rechts von 0 gilt f(x) = kx."),
      transfer: measure("linksseitiger Steigungsgrenzwert", -k, "Links von 0 gilt f(x) = −kx."),
      drawing: graph("Einseitige Steigungen am Knick", [-2, 2], [{ name: "f", f: x => k * Math.abs(x) }], [[0, 0], [-1, k], [1, k]]),
    }),
  },
  {
    id: "a3-wendepunkt", title: "Monotonie, Krümmung und Wendepunkt", control: "Krümmungsparameter k",
    application: "Eine Modellkurve wechselt ihre Krümmungsrichtung. Bestimme die Wendestelle und ihre Höhe.",
    explanation: "Auf Intervallen mit f′ > 0 steigt f, bei f′ < 0 fällt f. Bei f″ > 0 ist der Graph linksgekrümmt, bei f″ < 0 rechtsgekrümmt. Eine Wendestelle verlangt einen Wechsel der Krümmung. Die y-Koordinate erhältst du aus f(x), nicht aus einer Ableitung.",
    example: "Für f(x) = x³ − 6x² ist f″(x) = 6x − 12. Der Vorzeichenwechsel liegt bei 2. f(2) = −16 liefert W(2 | −16).",
    rule: "Ein Vorzeichenwechsel von f″ bestimmt die Wendestelle; der Punkt liegt auf dem Graphen von f.",
    quiz: ["Welche Beobachtung belegt eine Wendestelle?", "f″ wechselt dort das Vorzeichen.", "f′ ist dort null.", "f″ ist dort null, ohne weitere Prüfung.", "f hat dort einen Nullwert."],
    evaluate: k => ({
      given: `f(x) = x³ − ${3 * k}x².`,
      primary: measure("Wendestelle", k, `f″(x) = 6x − ${6 * k} wechselt bei x = ${k} von negativ zu positiv.`),
      transfer: measure("Höhe des Wendepunkts", -2 * k ** 3, "Setze die Wendestelle in f ein."),
      drawing: graph("Wendepunkt der kubischen Funktion", [-1, 2 * k + 1], [{ name: "f", f: x => x ** 3 - 3 * k * x * x }], [[k, -2 * k ** 3]]),
    }),
  },
  {
    id: "a4-stammgraph", title: "Funktionsgraph und Stammfunktion", control: "Nullstelle k der Änderungsrate",
    application: "Ein Zufluss fällt zeitweise negativ aus. Bestimme, wann der Bestand am kleinsten ist, und wie weit er bis dahin sinkt.",
    explanation: "Für F′ = f liest du das Steigen und Fallen von F am Vorzeichen von f ab. Hat f an einer Nullstelle einen Wechsel von − nach +, besitzt F dort einen Tiefpunkt. Der Abstand zweier Stammfunktionen ist konstant.",
    example: "Für f(x) = 2x − 4 ist F(x) = x² − 4x + C. F fällt bis x = 2 und steigt danach. Die Bedingung F(0) = 0 liefert C = 0.",
    rule: "2x − 2k hat die Stammfunktionen x² − 2kx + C; der Vorzeichenwechsel liegt bei x = k.",
    quiz: ["Wie verhält sich F bei f < 0?", "F fällt.", "F ist negativ.", "F ist rechtsgekrümmt.", "F wird null."],
    evaluate: k => ({
      given: `F′(x) = 2x − ${2 * k}; F(0) = 0.`,
      primary: measure("Stelle des Tiefpunkts", k, "Setze die Änderungsrate null und prüfe den Wechsel von negativ zu positiv."),
      transfer: measure("Bestandsänderung am Tiefpunkt", -k * k, "Aus F(x) = x² − 2kx und F(0) = 0 folgt F(k) − F(0) = −k²."),
      drawing: graph("Änderungsrate und Stammfunktion", [0, 2 * k + 1], [{ name: "Bestand", f: x => x * x - 2 * k * x }, { name: "Rate", f: x => 2 * (x - k) }], [[k, -k * k]]),
    }),
  },
];

export const COMPOSITE: Scenario[] = [{
  id: "x1-verkettung", title: "Verkettung mit eˣ", control: "Koeffizient k",
  application: "Ein Modell reagiert quadratisch auf ein exponentiell wachsendes Eingangssignal. Vergleiche den Ausgangswert mit seiner Änderungsrate.",
  explanation: "Setze u = eˣ in das äußere Polynom h ein. Für Ableitungen gilt die Kettenregel. Da u > 0 ist, sind Nullstellen oder Extrembedingungen in u erst nach der Prüfung u > 0 auf x zurückzurechnen.",
  example: "h(u) = 2u² − 2u hat bei u = 1 eine zulässige Nullstelle, also bei x = 0. Die Ableitung von 2e²ˣ − 2eˣ lautet 4e²ˣ − 2eˣ.",
  rule: "(h(eˣ))′ = h′(eˣ) · eˣ. Multipliziere die äußere Ableitung mit der Ableitung des inneren Terms.",
  quiz: ["Welche Ableitung hat (eˣ − 1)²?", "2(eˣ − 1)eˣ", "2(eˣ − 1)", "2eˣ", "(eˣ − 1)²eˣ"],
  evaluate: k => ({
    given: `f(x) = ${k === 1 ? "" : k}e²ˣ + eˣ. Betrachte x = 0.`,
    primary: measure("f(0)", k + 1, "Setze e⁰ = 1 in beide Summanden ein."),
    transfer: measure("f′(0)", 2 * k + 1, "Die innere Ableitung von 2x verdoppelt den Koeffizienten des ersten Summanden."),
    drawing: graph("Verkettete Funktion und Ableitung", [-2, 1], [{ name: "f", f: x => k * Math.exp(2 * x) + Math.exp(x) }, { name: "f′", f: x => 2 * k * Math.exp(2 * x) + Math.exp(x) }], [[0, k + 1]]),
  }),
}];

export const EXPONENTIAL_INTEGRAL: Scenario[] = [{
  id: "j1-exponential-stammfunktion", title: "Stammfunktionen von e-Termen", control: "Anfangsrate k",
  application: "Ein Vorrat ändert sich mit der angegebenen Rate. Bestimme den Integrationsfaktor und die gesamte Änderung im ersten Zeitintervall.",
  explanation: "Die Stammfunktion von a · e^(c(x − d)) + y₀ ist (a/c) · e^(c(x − d)) + y₀x + C, sofern c ≠ 0. Bei c = 0 integrierst du die Konstante a + y₀.",
  example: "Für f(x) = 6e²ˣ + 3 hat F(x) = 3e²ˣ + 3x + C die richtige Ableitung.",
  rule: "Beim Integrieren von e^(cx) mit c ≠ 0 teilst du durch c. Konstante Summanden werden zu linearen Termen.",
  quiz: ["Was ist eine Stammfunktion von 4e²ˣ − 1?", "2e²ˣ − x", "4e²ˣ − x", "8e²ˣ − 1", "2e²ˣ − 1"],
  evaluate: k => ({
    given: `f(x) = ${2 * k}e²ˣ + 1 auf [0; 1].`,
    primary: measure("Koeffizient vor e²ˣ in F", k, "Teile den Koeffizienten durch die innere Ableitung 2."),
    transfer: measure("bestimmtes Integral", k * (Math.exp(2) - 1) + 1, "Die Stammfunktion ist k · e²ˣ + x. Bilde F(1) − F(0).", 3),
    drawing: graph("Rate und eine Stammfunktion", [0, 1], [{ name: "Rate f", f: x => 2 * k * Math.exp(2 * x) + 1 }, { name: "Stammfunktion F", f: x => k * Math.exp(2 * x) + x }]),
  }),
}];

export const AREA_BETWEEN: Scenario[] = [{
  id: "j2-zwischen-kurven", title: "Fläche zwischen zwei Graphen", control: "Schnittstelle k",
  application: "Zwei Profile begrenzen eine Fläche. Vergleiche die orientierte Bilanz mit dem tatsächlichen Flächeninhalt.",
  explanation: "Integriere zwischen je zwei Grenzen die Differenz oberer minus unterer Funktionswert. Falls die Graphen ihre Reihenfolge wechseln, teile an den Schnittstellen. Das Integral von f − g über das gesamte Intervall ist die Bilanz und kann sich durch negative Teilflächen verkleinern.",
  example: "Bei f(x) = x und g(x) = 0 auf [−2; 2] ergibt die Bilanz 0. Links und rechts liegen Dreiecke mit je 2 Flächeneinheiten. Der Flächeninhalt ist 4.",
  rule: "Flächenstück = Integral von oberem minus unterem Graphen. Zerlege an jedem Wechsel der Reihenfolge.",
  quiz: ["Wann musst du das Intervall für den Flächeninhalt teilen?", "Wenn f − g im Inneren das Vorzeichen wechselt.", "Immer in der Mitte.", "Nur wenn beide Graphen eine positive Steigung haben.", "Nur an einer gemeinsamen y-Achsenstelle."],
  evaluate: k => ({
    given: `f(x) = x, g(x) = ${k} auf [0; ${3 * k}].`,
    primary: measure("Bilanz des Integrals von f − g", 1.5 * k * k, "Die Stammfunktion der Differenz x − k ist x²/2 − kx. Setze die Grenzen ein.", 1),
    transfer: measure("Flächeninhalt zwischen den Graphen", 2.5 * k * k, "Links der Schnittstelle liegt ein Dreieck mit Inhalt k²/2 und rechts eines mit 2k². Addiere die beiden Inhalte.", 1),
    drawing: graph("Flächen auf beiden Seiten der Schnittstelle", [0, 3 * k], [{ name: "f", f: x => x }, { name: "g", f: () => k }], [[k, k]]),
  }),
}];


export const COMPOSED_INTEGRAL: Scenario[] = [{
  id: "x2-verkettung-integrieren", title: "Stammfunktionen von h(eˣ)", control: "Koeffizient k im äußeren Term",
  application: "Eine quadratische Auswertung eines exponentiellen Signals liefert eine Rate. Bestimme den Koeffizienten ihrer Stammfunktion und bilanziere ein Zeitintervall.",
  explanation: "Bei h(u) = au² + bu + c setzt du u = eˣ ein und schreibst h(eˣ) als ae²ˣ + beˣ + c. Integriere danach jeden Summanden einzeln. Falls h bereits als Produkt oder Quadrat vorliegt, multipliziere es vorher aus.",
  example: "Für h(u) = (u + 2)² hat h(eˣ) die Form e²ˣ + 4eˣ + 4. Eine Stammfunktion ist ½e²ˣ + 4eˣ + 4x. Leite sie zur Kontrolle ab.",
  rule: "Ersetze u durch eˣ, schreibe (eˣ)² als e²ˣ und integriere den quadratischen Summanden mit dem Faktor ½.",
  quiz: ["Wie lautet der lineare Summand in x beim Integrieren von (eˣ + 3)²?", "9x", "3x", "6x", "x"],
  evaluate: k => ({
    given: `h(u) = ${2 * k}u² + 3u − 2. Integriere h(eˣ) auf [0; 1].`,
    primary: measure("Koeffizient von e²ˣ in F", k, "Die Kettenregel liefert beim Ableiten den Faktor 2. Halbiere deshalb den gegebenen Koeffizienten."),
    transfer: measure("Integral über das Intervall", k * (Math.exp(2) - 1) + 3 * (Math.E - 1) - 2, "Bilde F(1) − F(0) mit F(x) = k · e²ˣ + 3eˣ − 2x.", 3),
    drawing: graph("Verkettete Rate und ihre Stammfunktion", [0, 1], [{ name: "Rate", f: x => 2 * k * Math.exp(2 * x) + 3 * Math.exp(x) - 2 }, { name: "Stammfunktion", f: x => k * Math.exp(2 * x) + 3 * Math.exp(x) - 2 * x }]),
  }),
}];
