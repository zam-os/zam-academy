import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-1-differenzial";
const L = (tracks: Stage["lessons"][number]["tracks"], id: string) =>
  `${tracks.map((track) => `M12 LB 1 (${track})`).join(" · ")}: ${id}`;

const LESSONS = [
  {
    id: "d1-relative-extrempunkte",
    title: "Relative Extrempunkte",
    subtitle: "Hoch- und Tiefpunkte begründet bestimmen",
    tracks: ["T", "NT"] as const,
    lehrplan: L(["T", "NT"], "relative Extrempunkte"),
    whyItMatters:
      "Wo eine Größe umkehrt, entscheidet oft über Qualität, Kosten oder Sicherheit: Die lokale Höchst- oder Tiefstleistung musst du zuverlässig erkennen.",
    explanation:
      "Ein relativer Extrempunkt liegt im Inneren des betrachteten Bereichs. Notwendig ist f′(x₀) = 0; hinreichend ist ein Vorzeichenwechsel von f′: von + nach − entsteht ein Hochpunkt, von − nach + ein Tiefpunkt. Alternativ zeigt f″(x₀) < 0 beziehungsweise f″(x₀) > 0 die Art, sofern f″ dort nicht null ist.",
    example:
      "Für f(x) = x³ − 3x gilt f′(x) = 3x² − 3. Die Nullstellen von f′ sind −1 und 1. Wegen f″(x) = 6x ist f″(−1) < 0 und f″(1) > 0. Also ist H(−1 | 2) ein Hochpunkt und T(1 | −2) ein Tiefpunkt.",
    rule:
      "Ermittle zuerst f′ = 0, entscheide dann mit Vorzeichenwechsel oder f″ über die Art und berechne zuletzt die y-Koordinate mit f(x₀).",
    formulas: [
      { name: "Notwendige Bedingung", html: "f′(x₀) = 0", quantities: "x₀ ist Kandidat für einen Extrempunkt" },
      { name: "Art über f″", html: "f″(x₀) &lt; 0: H; f″(x₀) &gt; 0: T", quantities: "Art eines Extrempunkts" },
    ],
    quiz: {
      question: "Was folgt sicher aus f′(x₀) = 0?",
      options: [
        "x₀ ist nur ein Kandidat für einen Extrempunkt.",
        "Bei x₀ liegt sicher ein Hochpunkt.",
        "Bei x₀ liegt sicher ein Tiefpunkt.",
        "f ist an der Stelle nicht definiert.",
      ] as [string, string, string, string],
      explanation:
        "f′(x₀) = 0 ist notwendig, aber nicht hinreichend. Erst Vorzeichenwechsel oder eine weitere Bedingung entscheidet.",
    },
    lab: {
      kind: "polynomial-graph" as const,
      intro:
        "Verändere die Koeffizienten und die Stelle x₀. Beobachte, wie f′ den Extremwert-Kandidaten und f″ die Art des Extrempunkts erkennen lässt.",
    },
    exerciseFocus: 1,
  },
  {
    id: "d2-rand-absolut",
    title: "Rand- und absolute Extrempunkte",
    subtitle: "Inneres und Rand eines Intervalls vergleichen",
    tracks: ["T", "NT"] as const,
    lehrplan: L(["T", "NT"], "Rand- und absolute Extrempunkte"),
    whyItMatters:
      "Ein Modell gilt meist nur in einem eingeschränkten Bereich. Dann genügt ein lokaler Extremwert nicht: auch die Grenzen können den absoluten Bestwert liefern.",
    explanation:
      "Bei einer beschränkten Definitionsmenge untersuchst du neben den relativen Extrempunkten stets beide Randpunkte. Der größte aller Funktionswerte ist der absolute Höchstwert, der kleinste der absolute Tiefstwert. Die zugehörigen Punkte können innere oder Randextrempunkte sein.",
    example:
      "Für f(x) = x² − 2x auf [−2; 3] liegt bei x = 1 der relative Tiefpunkt T(1 | −1). An den Rändern gilt f(−2) = 8 und f(3) = 3. Damit ist −1 der absolute Tiefstwert und 8 der absolute Höchstwert.",
    rule:
      "Bei beschränkter Definitionsmenge vergleichst du Funktionswerte an allen kritischen Stellen und an beiden Rändern.",
    formulas: [
      { name: "Kandidaten", html: "x = a, x₀ mit f′(x₀) = 0, x = b", quantities: "für das abgeschlossene Intervall [a; b]" },
      { name: "Absoluter Höchstwert", html: "max{f(a), f(x₀), f(b)}", quantities: "größter Wert aller Kandidaten" },
    ],
    quiz: {
      question: "Welche Stellen musst du auf [a; b] für absolute Extrema prüfen?",
      options: [
        "Die Randstellen und alle kritischen Stellen im Intervall.",
        "Nur die Nullstellen von f.",
        "Nur die Randstellen.",
        "Nur die Stellen mit f″(x) = 0.",
      ] as [string, string, string, string],
      explanation:
        "Nur der Vergleich aller Kandidaten garantiert den absoluten Bestwert; ein Randpunkt kann stärker als jeder lokale Extremwert sein.",
    },
    lab: {
      kind: "polynomial-graph" as const,
      intro:
        "Erzeuge steigende und fallende Bereiche. Die angezeigten Werte von f, f′ und f″ helfen dir, innere Kandidaten und Randwerte getrennt zu beurteilen.",
    },
    exerciseFocus: 2,
  },
  {
    id: "d3-wertemenge",
    title: "Wertemenge aus Extrem- und Randwerten",
    subtitle: "Welcher Wertebereich ist tatsächlich möglich?",
    tracks: ["T", "NT"] as const,
    lehrplan: L(["T", "NT"], "Wertemenge aus absoluten Extrema"),
    whyItMatters:
      "In einem realen Modell sind nicht alle Rechenwerte sinnvoll. Die Wertemenge zeigt, welche Ergebnisse die Funktion im erlaubten Bereich überhaupt liefert.",
    explanation:
      "Die Wertemenge enthält alle y-Werte, die f auf der Definitionsmenge annimmt. Bei einer stetigen ganzrationalen Funktion auf einem abgeschlossenen Intervall reichen kleinster und größter Funktionswert: Alle Zwischenwerte werden angenommen.",
    example:
      "Für f(x) = −(x − 1)² + 4 auf [−1; 3] ist der größte Wert 4 an x = 1. An beiden Rändern ist f = 0. Daher ist 𝕎 = [0; 4].",
    rule:
      "Bestimme Minimum und Maximum auf 𝔻. Bei stetigen Funktionen ist die Wertemenge des abgeschlossenen Intervalls das gesamte Intervall zwischen beiden.",
    formulas: [
      { name: "Wertemenge", html: "𝕎 = [min f; max f]", quantities: "für eine stetige Funktion auf einem abgeschlossenen Intervall" },
      { name: "Zwischenwert", html: "min f ≤ f(x) ≤ max f", quantities: "für jedes x ∈ 𝔻" },
    ],
    quiz: {
      question: "Warum ist 𝕎 für f(x) = −(x − 1)² + 4 auf [−1; 3] das Intervall [0; 4]?",
      options: [
        "Die stetige Funktion nimmt jeden Wert zwischen ihrem Minimum 0 und Maximum 4 an.",
        "Jede quadratische Funktion hat [0; 4] als Wertemenge.",
        "Nur Nullstellen zählen zur Wertemenge.",
        "Ein Intervallende ist immer 0.",
      ] as [string, string, string, string],
      explanation:
        "Die Randwerte liefern 0, der Scheitelwert 4. Wegen Stetigkeit gibt es dazwischen keine Lücken.",
    },
    lab: {
      kind: "polynomial-graph" as const,
      intro:
        "Bewege die Parameter der Funktion und stelle verschiedene Bereiche ein. Lies aus Extremwerten und Randwerten ab, welcher Wertebereich entsteht.",
    },
    exerciseFocus: 0,
  },
  {
    id: "d4-modell-extremwert",
    title: "Extremwertfragen in Sachkontexten",
    subtitle: "Modelle bilden, Gültigkeitsbereich prüfen, Ergebnis deuten",
    tracks: ["T", "NT"] as const,
    lehrplan: L(["T", "NT"], "mathematisches Modell und sachbezogene Extremwertfrage"),
    whyItMatters:
      "Eine optimale Zahl ist erst dann eine Antwort, wenn sie im Modell gilt und zur Situation passt. Materialeinsatz, Zeit oder Menge liefern häufig natürliche Grenzen.",
    explanation:
      "Übersetze die Situation in eine Zielfunktion. Lege anschließend 𝔻 aus Sachgründen fest, suche lokale und absolute Extrema und überprüfe am Ende Einheiten, Plausibilität und Randfälle.",
    example:
      "Aus 10 m Zaun entsteht ein vollständig rechteckiges Gehege mit Breite x und Länge 5 − x. Die Fläche ist A(x) = x(5 − x) auf 0 ≤ x ≤ 5. A′(x) = 5 − 2x wird bei x = 2,5 null. Dort liegt mit A(2,5) = 6,25 m² das Maximum.",
    rule:
      "Eine Extremwertaufgabe endet erst mit Sachbezug: Definitionsmenge nennen, absoluten Bestwert vergleichen, Einheit angeben und Plausibilität prüfen.",
    formulas: [
      { name: "Zielfunktion", html: "Z(x) = …", quantities: "x ist die entscheidende Größe, Z die zu optimierende Größe" },
      { name: "Sachgrenzen", html: "x ∈ 𝔻", quantities: "Definitionsmenge aus der realen Situation" },
    ],
    quiz: {
      question: "Was darf bei einer Optimierungsaufgabe nicht fehlen?",
      options: [
        "Definitionsmenge, Vergleich der Kandidaten und Deutung im Sachkontext.",
        "Nur die Ableitung.",
        "Nur die Nullstellen der Zielfunktion.",
        "Nur das Ergebnis ohne Einheit.",
      ] as [string, string, string, string],
      explanation:
        "Der rechnerisch gefundene Wert muss im Modell liegen, absolut bestmöglich sein und zur Situation passen.",
    },
    lab: {
      kind: "polynomial-graph" as const,
      intro:
        "Verwende den Graphen als Zielfunktion. Suche Stellen mit gewünschter Änderungsrate und kontrolliere, ob die Werte im Modellbereich liegen.",
    },
    exerciseFocus: 3,
  },
  {
    id: "d5-kruemmung-aenderungsrate",
    title: "Krümmung und extremale Änderungsrate",
    subtitle: "Wendestellen als Extremstellen der ersten Ableitung",
    tracks: ["T", "NT"] as const,
    lehrplan: L(["T", "NT"], "Krümmung und extremale Änderungsrate"),
    whyItMatters:
      "Die wichtige Frage lautet oft nicht, wie groß eine Menge ist, sondern wie schnell sie sich ändert und wo diese Änderungsrate den Extremwert erreicht.",
    explanation:
      "f″ ist die Steigung von f′. Ist f″ > 0, steigt f′ und f ist linksgekrümmt; ist f″ < 0, fällt f′ und f ist rechtsgekrümmt. Ein Wendepunkt mit Wechsel der Krümmung kennzeichnet häufig eine extremale Änderungsrate.",
    example:
      "Für f(x) = x³ − 3x ist f′(x) = 3x² − 3 und f″(x) = 6x. Bei x = 0 wechselt f″ das Vorzeichen von − nach +. Dort liegt W(0 | 0); die Änderungsrate f′ hat an dieser Stelle den Wert −3 als Minimum.",
    rule:
      "f″ > 0 bedeutet Linkskrümmung, f″ < 0 Rechtskrümmung. Ein Vorzeichenwechsel von f″ führt zu einem Wendepunkt und zu einem Extremum von f′.",
    formulas: [
      { name: "Linkskrümmung", html: "f″(x) &gt; 0", quantities: "f′ steigt" },
      { name: "Rechtskrümmung", html: "f″(x) &lt; 0", quantities: "f′ fällt" },
      { name: "Wendestellen-Kandidat", html: "f″(x₀) = 0", quantities: "Vorzeichenwechsel zusätzlich nötig" },
    ],
    quiz: {
      question: "Welche Bedeutung hat f″(x₀) < 0?",
      options: [
        "Der Graph ist bei x₀ rechtsgekrümmt; f′ fällt dort.",
        "Der Graph ist linksgekrümmt.",
        "f besitzt dort sicher einen Tiefpunkt.",
        "f′ besitzt dort sicher eine Nullstelle.",
      ] as [string, string, string, string],
      explanation:
        "f″ ist die Steigung von f′. Ein negatives f″ bedeutet fallende Steigung und damit Rechtskrümmung von f.",
    },
    lab: {
      kind: "polynomial-graph" as const,
      intro:
        "Verfolge f′ und f″ an derselben Stelle. Finde Punkte mit steigender und fallender Änderungsrate und damit unterschiedliche Krümmung.",
    },
    exerciseFocus: 4,
  },
  {
    id: "d6-parameter-extrema",
    title: "Parameter bei Rand- und Extrempunkten",
    subtitle: "Bedingungen an einen linearen Parameter",
    tracks: ["T"] as const,
    lehrplan: L(["T"], "absolute Extrempunkte bei linear abhängigem Parameter"),
    whyItMatters:
      "In der Technik steht ein Parameter für eine einstellbare Größe. Du musst bestimmen, für welche Einstellungen das Modell den gewünschten Bestpunkt besitzt.",
    explanation:
      "Enthält eine Funktion einen linearen Parameter, löst du Extrembedingungen zunächst symbolisch. Dabei musst du prüfen, ob der Kandidat in der Definitionsmenge liegt; sonst bestimmt ein Randpunkt das absolute Extremum.",
    example:
      "Für gₜ(x) = x² − 2tx auf [0; 4] liegt der Scheitel bei x = t mit Wert −t². Für 0 ≤ t ≤ 4 ist er der absolute Tiefpunkt. Für t < 0 liegt der minimale Wert am linken Rand, für t > 4 am rechten.",
    rule:
      "Löse die Bedingung für den Parameter und prüfe danach getrennt, in welchem Parameterbereich der Kandidat im Intervall liegt.",
    formulas: [
      { name: "Innerer Kandidat", html: "fₜ′(x₀) = 0", quantities: "x₀ liegt nur für passende t in der Definitionsmenge" },
      { name: "Randfälle", html: "x = a oder x = b", quantities: "außerhalb des zulässigen Parameterbereichs" },
    ],
    quiz: {
      question: "Was muss nach dem symbolischen Lösen von fₜ′(x) = 0 geprüft werden?",
      options: [
        "Für welche Parameter der Kandidat in 𝔻 liegt.",
        "Ob der Parameter immer positiv ist.",
        "Ob die Funktion keine Nullstellen hat.",
        "Nur das Vorzeichen von f″ ist relevant.",
      ] as [string, string, string, string],
      explanation:
        "Der Extremwert der Funktion kann nur bei x₀ liegen, wenn x₀ zur Definitionsmenge gehört; andernfalls entscheiden die Ränder.",
    },
    lab: {
      kind: "polynomial-graph" as const,
      intro:
        "Ein Koeffizient übernimmt die Rolle des Parameters. Beobachte, wie sich Lage und Vorzeichen der Änderungsrate verschieben und wann ein Randwert gewinnt.",
    },
    exerciseFocus: 2,
  },
  {
    id: "d7-term-aus-bedingungen",
    title: "Funktionsterm aus Bedingungen",
    subtitle: "Grapheninformationen in ein lineares Gleichungssystem übersetzen",
    tracks: ["T", "NT"] as const,
    lehrplan: L(["T", "NT"], "Bedingungsgleichungen und linearer Funktionsterm"),
    whyItMatters:
      "Aus Messpunkten, Steigungen und Extremwerten entsteht ein mathematisches Modell. Jede Information liefert eine Gleichung für die unbekannten Koeffizienten.",
    explanation:
      "Schreibe zuerst den allgemeinen Funktionsterm mit seinen Koeffizienten. Übersetze jeden Punkt zu f(x) = y und jede Steigungs- oder Extremwertbedingung zu f′ oder f″. Löse das entstehende lineare Gleichungssystem und kontrolliere anschließend alle Bedingungen.",
    example:
      "Gesucht sei f(x) = ax² + bx + c mit f(0) = 1, f(1) = 2 und f′(2) = 5. Dann gelten c = 1, a + b = 1 und 4a + b = 5. Subtraktion liefert 3a = 4, also a = 4/3, b = −1/3 und f(x) = 4/3 x² − 1/3 x + 1.",
    rule:
      "Jede Punkt- oder Ableitungsinformation wird sofort zur Gleichung. Nach dem Lösen werden alle Bedingungen am gefundenen Term nachgerechnet.",
    formulas: [
      { name: "Punktbedingung", html: "P(x₀ | y₀): f(x₀) = y₀", quantities: "liefert eine Gleichung" },
      { name: "Steigungsbedingung", html: "f′(x₀) = m", quantities: "m ist die bekannte Steigung" },
    ],
    quiz: {
      question: "Welche Gleichung folgt aus „Der Graph hat an x = 2 die Steigung 5“?",
      options: [
        "f′(2) = 5.",
        "f(2) = 5.",
        "f″(2) = 5.",
        "f(5) = 2.",
      ] as [string, string, string, string],
      explanation:
        "Eine Steigung ist ein Wert der ersten Ableitung an der genannten Stelle.",
    },
    lab: {
      kind: "polynomial-graph" as const,
      intro:
        "Setze Koeffizienten und lies Funktionswert, Steigung und Krümmung ab. So kannst du jede Bedingung am Term unmittelbar prüfen.",
    },
    exerciseFocus: 4,
  },
  {
    id: "d8-ableitungsgraphen",
    title: "Graphen von f, f′ und f″",
    subtitle: "Eigenschaften zwischen Funktion und Ableitungsgraphen übertragen",
    tracks: ["T", "NT"] as const,
    lehrplan: L(["T", "NT"], "Skizze aus Graph und Ableitungsgraphen"),
    whyItMatters:
      "Graphische Zusammenhänge erlauben schnelle Plausibilitätsprüfungen, noch bevor eine Rechnung abgeschlossen ist.",
    explanation:
      "Wo f steigt, liegt f′ über der x-Achse; wo f fällt, liegt f′ darunter. Nullstellen von f′ mit Vorzeichenwechsel sind Extremstellen von f. Entsprechend zeigt f″ das Monotonieverhalten von f′ und die Krümmung von f.",
    example:
      "Aus f(x) = x³ − 3x erhältst du f′(x) = 3x² − 3. Wo |x| < 1, ist f′ negativ und f fällt. Außerhalb ist f′ positiv und f steigt. Die Nullstellen x = −1 und x = 1 passen genau zu den Extremstellen von f.",
    rule:
      "Nullstellen und Vorzeichen von f′ bestimmen Extrema und Monotonie von f; Nullstellen und Vorzeichen von f″ bestimmen Wendeverhalten und Krümmung.",
    formulas: [
      { name: "Monotonie", html: "f′ &gt; 0 ⇔ f steigt; f′ &lt; 0 ⇔ f fällt", quantities: "auf zusammenhängenden Intervallen" },
      { name: "Krümmung", html: "f″ &gt; 0 ⇔ linksgekrümmt; f″ &lt; 0 ⇔ rechtsgekrümmt", quantities: "Vorzeichen regelt die Krümmungsrichtung" },
    ],
    quiz: {
      question: "Was sagt eine Nullstelle von f′ mit Wechsel von + nach −?",
      options: [
        "Dort liegt ein relativer Hochpunkt von f.",
        "Dort liegt sicher ein Wendepunkt.",
        "Dort liegt sicher eine Nullstelle von f.",
        "Dort ist f immer konstant.",
      ] as [string, string, string, string],
      explanation:
        "f steigt vor dem Zeichenwechsel und fällt danach; daraus folgt ein relativer Hochpunkt.",
    },
    lab: {
      kind: "polynomial-graph" as const,
      intro:
        "Vergleiche f(x₀), f′(x₀) und f″(x₀). Ziehe aus Vorzeichen und Nullstellen Schlüsse und prüfe die passende Graphskizze.",
    },
    exerciseFocus: 1,
  },
].map((spec, index) =>
  defineLesson(
    { stageId: STAGE_ID, stepNumber: index + 1 },
    { ...spec, tracks: [...spec.tracks] },
  ),
);

export const STAGE_DIFFERENTIAL: Stage = {
  id: STAGE_ID,
  stageNumber: 1,
  title: "Vertiefte Differenzialrechnung",
  subtitle: "Extrema, Modelle, Krümmung und Ableitungsgraphen",
  icon: "↗",
  accent: "#dd6b46",
  badgeTitle: "Extrema im Griff",
  lehrplanLabel: "M12 LB 1 (T und NT)",
  lessons: LESSONS,
};
