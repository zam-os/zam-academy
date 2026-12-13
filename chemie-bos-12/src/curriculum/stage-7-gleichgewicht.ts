import {
  amount,
  concentrationExercise,
  gasVolumeTask,
  mwgExercise,
  phExercise,
  rateExercise,
  rgtExercise,
} from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const GLEICHGEWICHT = reactionStage(
  "gleichgewicht",
  7,
  "Reaktionsgeschwindigkeit und chemisches Gleichgewicht",
  "Stoffmenge, Reaktionsgeschwindigkeit, Stoßtheorie, dynamisches Gleichgewicht, MWG, K_S/K_B und pH-Berechnung (ABU)",
  "#0e7490",
  "⇌",
  { ABU: 7 },
  "Gleichgewichtsprofi",
);

reactionLesson(GLEICHGEWICHT, {
  id: "stoffmenge-konzentration",
  title: "Stoffmenge, Gasvolumen und Stoffmengenkonzentration",
  why: "Um eine Reaktionsgeschwindigkeit oder einen pH-Wert zu berechnen, reicht Gramm allein nicht: Du musst Massen und Volumina sicher in Stoffmengen und Konzentrationen umrechnen.",
  bindings: { ABU: 7 },
  explanation: [
    "In der Chemie zählt man Teilchen in Paketen zu je 1 mol = 6,022 · 10²³ Teilchen (Avogadro-Konstante Nₐ). Die Stoffmenge n verknüpft die messbare Stoffebene mit der Teilchenzahl: Über die molare Masse M (in g/mol, Zahlenwert aus dem Periodensystem) rechnest du Massen um: n = m / M. Über die Avogadro-Konstante gilt N = n · Nₐ.",
    "Für Gase nutzt du das molare Volumen Vₘ: Bei 0 °C und 1013 hPa nimmt 1 mol jedes idealen Gases 22,4 L ein, bei 20 °C und 1013 hPa rund 24,0 L. Damit rechnest du gemessene Gasvolumina direkt in Stoffmengen um: n = V / Vₘ.",
    "Für gelöste Stoffe gibst du die Stoffmengenkonzentration c (in mol/L) an: Sie sagt, welche Stoffmenge n in einem bestimmten Lösungsvolumen V enthalten ist: c = n / V. Achte beim Rechnen konsequent auf die Einheiten: 100 mL sind 0,100 L, und 1 mmol/mL entspricht 1 mol/L.",
  ],
  example: "Du löst 20,0 g Natriumhydroxid (M = 40,0 g/mol) zu 500 mL Lösung. Schritt 1: n = 20,0 g / 40,0 g/mol = 0,500 mol. Schritt 2: V = 500 mL = 0,500 L. Schritt 3: c = 0,500 mol / 0,500 L = 1,00 mol/L.",
  rule: "n = m / M · n = V / Vₘ · n = N / Nₐ · c = n / V. Molares Volumen bei 20 °C: Vₘ = 24,0 L/mol (bei 0 °C: 22,4 L/mol). Volumen für c stets in Liter umrechnen.",
  terms: [
    ["Stoffmenge aus Masse", "n = m / M", "m Masse in g, M molare Masse in g/mol"],
    ["Stoffmenge aus Gasvolumen", "n = V / Vₘ", "Vₘ = 24,0 L/mol (20 °C) bzw. 22,4 L/mol (0 °C)"],
    ["Stoffmengenkonzentration", "c = n / V", "n in mol, Lösungsvolumen V in L → c in mol/L"],
  ],
  scenes: [
    ["Masse → Mol", "40 g NaOH", "÷ 40 g/mol", "1,0 mol", q("Welche Stoffmenge entsprechen 20 g Natriumhydroxid (M = 40 g/mol)?", "0,50 mol.", "2,0 mol.", "800 mol.", "n = m / M = 20 g ÷ 40 g/mol = 0,50 mol.", "Teile Masse durch molare Masse.")],
    ["Gasvolumen", "12 L H₂ (20 °C)", "÷ 24 L/mol", "0,50 mol", q("Welche Stoffmenge Wasserstoff entspricht bei 20 °C (Vₘ = 24,0 L/mol) einem Volumen von 12,0 L?", "0,50 mol.", "2,0 mol.", "288 mol.", "n = V / Vₘ = 12,0 L ÷ 24,0 L/mol = 0,50 mol.", "Teile V durch Vₘ.")],
    ["Konzentration", "0,5 mol in 250 mL", "V = 0,25 L", "c = 2,0 mol/L", q("Welche Konzentration hat eine Lösung mit 0,50 mol gelöstem Stoff in 250 mL Lösung?", "2,0 mol/L.", "0,002 mol/L.", "0,125 mol/L.", "250 mL = 0,250 L; c = 0,50 mol ÷ 0,250 L = 2,0 mol/L.", "Rechne mL zuerst in L um.")],
  ],
  check: q("Du verdünnst 100 mL einer 1,0 mol/L Lösung mit Wasser auf 500 mL Gesamtvolumen. Wie ändert sich c?", "c sinkt auf ein Fünftel, also auf 0,20 mol/L.", "c verfünffacht sich auf 5,0 mol/L.", "c bleibt 1,0 mol/L.", "Die Stoffmenge n bleibt gleich, das Volumen verfünffacht sich → c = n / V sinkt auf 1/5.", "Was bleibt beim Verdünnen konstant?"),
  transfer: [
    q("Warum rechnet man bei 20 °C im Labor meist mit Vₘ = 24,0 L/mol statt 22,4 L/mol?", "22,4 L/mol gilt bei 0 °C (Normbedingungen); bei 20 °C dehnt sich ein Gas auf 24,0 L/mol aus.", "24,0 L/mol gilt nur für Wasserstoff.", "22,4 L/mol gilt nur für Flüssigkeiten.", "Das Gasvolumen wächst mit der Temperatur.", "Bei welcher Temperatur gelten 22,4 L/mol?"),
    q("Welche Einheit hat die Stoffmengenkonzentration c?", "mol/L (Mol pro Liter).", "g/L.", "L/mol.", "c = n / V hat die Einheit mol pro Liter.", "Welche Einheiten haben Zähler n und Nenner V?"),
  ],
  lab: makeLab("stoffmenge-konzentration"),
  practice: concentrationExercise,
  extra: [amount, gasVolumeTask],
});

reactionLesson(GLEICHGEWICHT, {
  id: "reaktionsgeschwindigkeit",
  title: "Reaktionsgeschwindigkeit aus Zeit-Konzentrations-Diagrammen",
  why: "Ein Streichholz brennt in Sekunden ab, ein Eisengeländer rostet über Jahre. Mit der Reaktionsgeschwindigkeit misst du, wie schnell sich Stoffe umwandeln.",
  bindings: { ABU: 7 },
  explanation: [
    "Die Reaktionsgeschwindigkeit beschreibt, wie schnell Edukte verbraucht oder Produkte gebildet werden. Quantitativ definiert man die mittlere Reaktionsgeschwindigkeit als Änderung der Stoffmenge (oder Stoffmengenkonzentration) pro Zeitspanne: v̄ = |Δn| / Δt bzw. v̄ = |Δc| / Δt (in mol/(L·s)). Weil die Eduktkonzentration abnimmt (Δc < 0), verwendet man den Betrag oder ein Minuszeichen, damit v̄ positiv bleibt.",
    "Experimentell misst man den zeitlichen Verlauf über gut beobachtbare Größen: Bei der Reaktion eines unedlen Metalls mit Salzsäure (Mg + 2 H₃O⁺ → Mg²⁺ + H₂ + 2 H₂O) fängt man das entstehende Wasserstoffvolumen V(t) im Kolbenprober auf oder misst die Massenabnahme auf einer Waage.",
    "Im Zeit-Konzentrations-Diagramm ist die mittlere Reaktionsgeschwindigkeit im Intervall [t₁; t₂] gleich dem Betrag der Sekantensteigung zwischen den beiden Kurvenpunkten. Zu Beginn ist die Kurve steil (hohe Eduktkonzentration → viele wirksame Stöße), danach flacht sie ab, bis die Reaktion zum Stillstand kommt (Steigung 0).",
  ],
  example: "Die Konzentration einer Salzsäure sinkt von t₁ = 0 s (c₁ = 1,00 mol/L) bis t₂ = 20 s auf c₂ = 0,50 mol/L. Mittlere Reaktionsgeschwindigkeit: v̄ = |0,50 − 1,00| mol/L ÷ 20 s = 0,025 mol/(L·s).",
  rule: "Mittlere Reaktionsgeschwindigkeit: v̄ = |Δc| / Δt = |c₂ − c₁| / (t₂ − t₁) (bzw. |Δn| / Δt oder ΔV / Δt). Im c(t)-Diagramm entspricht sie dem Betrag der Sekantensteigung.",
  terms: [
    ["Mittlere Geschwindigkeit", "v̄ = |Δc| / Δt · v̄ = |Δn| / Δt", "Änderung der Konzentration bzw. Stoffmenge je Zeit"],
    ["Sekantensteigung", "Steigung zwischen (t₁|c₁) und (t₂|c₂)", "am Anfang steil (schnell), später flacher (langsamer)"],
    ["Messmethoden", "Gasvolumen V(t) · Massenabnahme Δm(t) · Leitfähigkeit", "z. B. Magnesium + Salzsäure → H₂"],
  ],
  scenes: [
    ["Anfang", "t = 0 bis 10 s", "steile Kurve", "hohes v̄", q("Warum ist die Reaktionsgeschwindigkeit zu Beginn der Reaktion am größten?", "Zu Beginn ist die Eduktkonzentration am höchsten, sodass die meisten Teilchen zusammenstoßen.", "Weil zu Beginn noch kein Wasser da ist.", "Weil die Temperatur am Anfang immer 100 °C beträgt.", "Viele Eduktteilchen pro Volumen bedeuten eine hohe Stoßzahl pro Sekunde.", "Wie verändert sich c(Edukt) im Verlauf?")],
    ["Abflachen", "c(Edukt) sinkt", "weniger Stöße", "v̄ nimmt ab", q("Woran erkennst du im Zeit-Volumen-Diagramm von Mg + HCl, dass die Reaktion beendet ist?", "Die Kurve verläuft waagrecht (Steigung 0), es entsteht kein weiteres Gas.", "Die Kurve steigt immer steiler an.", "Die Kurve fällt auf null zurück.", "Ohne Änderung von V ist ΔV = 0 und damit v̄ = 0.", "Welche Steigung hat eine waagrechte Kurve?")],
    ["Berechnung", "Δc = 0,40 mol/L in 20 s", "÷ 20 s", "0,02 mol/(L·s)", q("Die Konzentration sinkt in 20 s um 0,40 mol/L. Wie groß ist v̄?", "0,020 mol/(L·s).", "8,0 mol/(L·s).", "50 mol/(L·s).", "v̄ = 0,40 mol/L ÷ 20 s = 0,020 mol/(L·s).", "Teile |Δc| durch Δt.")],
  ],
  check: q("Was bedeutet die Sekantensteigung im Zeit-Konzentrations-Diagramm?", "Sie entspricht dem Betrag der mittleren Reaktionsgeschwindigkeit im gewählten Zeitintervall.", "Sie gibt die Gesamtmasse des Edukts an.", "Sie ist gleich der Aktivierungsenergie.", "Δc / Δt ist geometrisch die Steigung der Verbindungsgeraden (Sekante).", "Welche beiden Größen stehen an den Achsen?"),
  transfer: [
    q("Warum genügt bei der Reaktion von Marmor mit Salzsäure eine elektronische Waage, um v̄ zu verfolgen?", "Das entstehende Gas CO₂ entweicht aus dem offenen Kolben; die Massenabnahme zeigt die gebildete Stoffmenge.", "Die Salzsäure wird schwerer.", "Die Waage misst direkt den pH-Wert.", "Über Δm(CO₂) / M(CO₂) erhältst du Δn(CO₂) pro Zeitspanne.", "Welcher Stoff verlässt das Gefäß?"),
    q("Im Intervall 0 bis 10 s entstehen 30 mL H₂, im Intervall 40 bis 50 s nur noch 5 mL H₂. Wie deutest du das?", "Die Reaktionsgeschwindigkeit nimmt ab, weil die Säure-Ionen zunehmend verbraucht werden.", "Der Katalysator wurde verbraucht.", "Wasserstoff löst sich plötzlich im Glas.", "Sinkende Eduktkonzentration senkt die Zahl erfolgreicher Stöße.", "Was nimmt während der Reaktion ab?"),
  ],
  lab: makeLab("reaktionsgeschwindigkeit"),
  practice: rateExercise,
});

reactionLesson(GLEICHGEWICHT, {
  id: "stoss-temperatur-katalysator",
  title: "Stoßtheorie, Maxwell-Boltzmann, RGT-Regel und Katalysator",
  why: "Warum verdirbt Milch im Kühlschrank viel langsamer, warum brennt Mehlstaub explosionsartig und wozu braucht ein Auto einen Katalysator? Die Stoßtheorie erklärt alle fünf Einflussfaktoren.",
  bindings: { ABU: 7 },
  explanation: [
    "Nach der Stoßtheorie reagieren zwei Teilchen nur dann miteinander, wenn sie zusammenstoßen, dabei günstig zueinander orientiert sind und ihre kinetische Energie mindestens der Aktivierungsenergie Eₐ entspricht (wirksamer Zusammenstoß). Alles, was die Zahl wirksamer Stöße pro Zeit erhöht, beschleunigt die Reaktion.",
    "Fünf Faktoren steuern die Reaktionsgeschwindigkeit: Eine höhere Stoffmengenkonzentration (bei Gasen: höherer Druck) erhöht die Teilchendichte und damit die Stoßzahl. Ein größerer Zerteilungsgrad (Pulver statt Stück) vergrößert die Kontaktfläche bei heterogenen Reaktionen. Eine Temperaturerhöhung verschiebt die Maxwell-Boltzmann-Energieverteilung nach rechts und flacht sie ab: Der Anteil der Teilchen mit E ≥ Eₐ steigt überproportional stark. Als Faustregel gilt die RGT-Regel: +10 K steigern v um den Faktor 2 bis 4.",
    "Ein Katalysator ermöglicht einen alternativen Reaktionsweg mit deutlich geringerer Aktivierungsenergie Eₐ. In der Maxwell-Boltzmann-Verteilung wandert die Schwelle Eₐ nach links – sofort besitzen viel mehr Teilchen genug Energie. Der Katalysator geht unverändert aus der Reaktion hervor und ändert die Reaktionsenergie ΔE nicht.",
  ],
  example: "Steigt die Temperatur von 20 °C auf 50 °C (ΔT = 30 K = drei 10-K-Schritte) bei einem RGT-Faktor von 2, erhöht sich die Geschwindigkeit um 2³ = Faktor 8 – eine Reaktion, die 80 s dauerte, läuft in etwa 10 s ab.",
  rule: "Stoßtheorie: Wirksamer Stoß braucht Orientierung + Energie ≥ Eₐ. v steigt durch höhere Konzentration, Druck, Zerteilungsgrad, Temperatur (RGT-Regel, Maxwell-Boltzmann) und Katalysator (senkt Eₐ).",
  terms: [
    ["Stoßtheorie", "Anzahl · Orientierung · E ≥ Eₐ", "Bedingung für eine chemische Reaktion"],
    ["RGT-Regel", "ΔT = +10 K → v steigt um Faktor 2 bis 4", "Folge der verschobenen Maxwell-Boltzmann-Verteilung"],
    ["Katalysator", "senkt Eₐ über neuen Reaktionsweg", "wird nicht verbraucht, verändert ΔE nicht"],
  ],
  scenes: [
    ["Temperatur", "20 °C → 40 °C", "Maxwell-Boltzmann", "viel mehr E ≥ Eₐ", q("Warum beschleunigt eine Erwärmung um 20 K eine Reaktion so viel stärker als die bloße Zunahme der mittleren Geschwindigkeit?", "Der Anteil der Teilchen oberhalb der Aktivierungsenergie Eₐ vervielfacht sich in der Maxwell-Boltzmann-Verteilung.", "Die Aktivierungsenergie fällt auf null.", "Es entstehen neue Atome.", "Entscheidend ist die stark wachsende Fläche rechts von Eₐ.", "Welcher Teil der Verteilungskurve zählt?")],
    ["Zerteilungsgrad", "Zinkstück → Zinkpulver", "größere Oberfläche", "mehr Stöße", q("Warum reagiert Zinkpulver mit Salzsäure heftiger als ein gleich schweres Zinkstück?", "Die deutlich größere Oberfläche ermöglicht viel mehr Zusammenstöße pro Sekunde zwischen H₃O⁺ und Zn.", "Zinkpulver hat eine niedrigere Aktivierungsenergie.", "Zinkpulver hat eine andere chemische Formel.", "An der Grenzfläche fest/flüssig entscheidet die Kontaktfläche.", "Was vergrößert sich beim Zerkleinern?")],
    ["Katalysator", "Eₐ absenken", "neuer Weg", "mehr wirksame Stöße", q("Wie wirkt ein Katalysator im Maxwell-Boltzmann-Diagramm?", "Er verschiebt die Grenze Eₐ nach links, sodass bei gleicher Temperatur mehr Teilchen reagieren können.", "Er erhöht die Temperatur der Lösung.", "Er verschiebt die Verteilungskurve nach rechts.", "Bei unveränderter Temperaturkurve reicht nun eine geringere Mindestenergie.", "Ändert der Katalysator T oder Eₐ?")],
  ],
  check: q("Welche Aussage über einen Katalysator ist richtig?", "Er senkt die Aktivierungsenergie über einen anderen Reaktionsweg und geht unverändert aus der Reaktion hervor.", "Er erhöht die Gesamtenergieausbeute einer exothermen Reaktion.", "Er wird während der Reaktion vollständig verbraucht.", "Katalysatoren ändern die Kinetik (Eₐ), nicht die Thermodynamik (ΔE).", "Wird ein Katalysator verbraucht?"),
  transfer: [
    q("Warum warnt man in Getreidemühlen vor Mehlstaub und offenen Flammen?", "Der extrem hohe Zerteilungsgrad ergibt eine riesige Oberfläche mit Luftsauerstoff; ein Funke löst eine Staubexplosion aus.", "Mehlstaub ist ein Katalysator.", "Mehl hat keine Aktivierungsenergie.", "Große Oberfläche + feine Verteilung in Luft führen zu extrem hoher Reaktionsgeschwindigkeit.", "Welcher Einflussfaktor liegt bei Staub vor?"),
    q("Eine Reaktion läuft bei 20 °C in 64 s ab. Wie lange dauert sie etwa bei 40 °C (RGT-Faktor 2 pro 10 K)?", "Etwa 16 s (Geschwindigkeit vervierfacht sich).", "Etwa 256 s.", "Etwa 32 s.", "ΔT = 20 K → Faktor 2² = 4 → Zeit 64 s ÷ 4 = 16 s.", "Wie viele 10-K-Schritte sind 20 K?"),
  ],
  lab: makeLab("stosstheorie"),
  practice: rgtExercise,
});

reactionLesson(GLEICHGEWICHT, {
  id: "chemisches-gleichgewicht",
  title: "Reversible Reaktionen und dynamisches chemisches Gleichgewicht",
  why: "Warum werden bei einer Veresterung nie 100 % der Säure umgesetzt, obwohl man stundenlang erhitzt? Weil die Reaktion nicht stoppt, sondern sich ein dynamisches Gleichgewicht einstellt.",
  bindings: { ABU: 7 },
  explanation: [
    "Viele chemische Reaktionen sind umkehrbar (reversibel): Edukte reagieren zu Produkten (Hinreaktion), und gleichzeitig reagieren Produkte wieder zu Edukten zurück (Rückreaktion), etwa bei der Esterkondensation und Esterhydrolyse: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O. Voraussetzung für ein chemisches Gleichgewicht ist ein geschlossenes System – kein Stoff darf entweichen.",
    "Zu Beginn ist nur die Eduktkonzentration hoch: v_hin ist groß, v_rück ist null. Mit fortschreitender Reaktion sinkt c(Edukt) → v_hin nimmt ab; zugleich steigt c(Produkt) → v_rück nimmt zu. Sobald v_hin = v_rück > 0 gilt, ist das chemische Gleichgewicht erreicht.",
    "Entscheidend ist der Unterschied der Ebenen: Auf der Stoffebene (makroskopisch) beobachtest du einen statischen Zustand – Konzentrationen, Farbe und Druck bleiben konstant, die Netto-Reaktionsgeschwindigkeit ist v = 0. Auf der Teilchenebene (submikroskopisch) herrscht jedoch ein dynamischer Zustand: In jeder Sekunde werden genauso viele Produktteilchen gebildet wie zurückgespalten.",
  ],
  example: "In einem geschlossenen Kolben liegen bei 1 mol Ethansäure und 1 mol Ethanol im Gleichgewicht dauerhaft 0,33 mol Säure, 0,33 mol Alkohol, 0,67 mol Ester und 0,67 mol Wasser vor. Würde man das Wasser laufend abdestillieren (offenes System), stellte sich kein Gleichgewicht ein.",
  rule: "Im chemischen Gleichgewicht (geschlossenes System) gilt: Stoffebene statisch (Konzentrationen konstant, v_netto = 0), Teilchenebene dynamisch (v_hin = v_rück > 0).",
  terms: [
    ["Dynamisches Gleichgewicht", "v_hin = v_rück > 0", "Hin- und Rückreaktion laufen gleich schnell weiter"],
    ["Statische Stoffebene", "c(Edukte) = konst., c(Produkte) = konst.", "meist nicht gleich groß, sondern konstant!"],
    ["Voraussetzung", "reversibel + geschlossenes System", "im offenen System entweichen Produkte"],
  ],
  scenes: [
    ["Start", "t = 0", "nur Edukte", "v_hin groß, v_rück = 0", q("Wie groß ist die Rückreaktionsgeschwindigkeit v_rück ganz zu Beginn, wenn nur Edukte vorliegen?", "Null, weil noch keine Produktteilchen vorhanden sind.", "Genauso groß wie v_hin.", "Unendlich groß.", "Ohne Produktteilchen kann noch keine Rückreaktion stattfinden.", "Welche Teilchen fehlen bei t = 0?")],
    ["Gleichgewicht", "v_hin = v_rück > 0", "dynamisch", "c konstant", q("Was gilt im chemischen Gleichgewicht für die Konzentrationen der Edukte und Produkte?", "Sie bleiben zeitlich konstant (sind aber meist nicht gleich groß).", "Sie müssen immer genau gleich groß sein.", "Die Eduktkonzentration ist immer null.", "Konstant heißt nicht 50 : 50 – die Lage hängt von der Reaktion ab.", "Bedeutet „konstant“ dasselbe wie „gleich groß“?")],
    ["Offenes System", "Gas entweicht", "keine Rückreaktion", "kein Gleichgewicht", q("Warum stellt sich beim Brennen von Kalk im offenen Ofen (CaCO₃ → CaO + CO₂↑) kein Gleichgewicht ein?", "Das Produkt CO₂ entweicht laufend, sodass die Rückreaktion nicht stattfinden kann.", "Die Reaktion ist zu schnell.", "CaCO₃ ist kein Feststoff.", "Ein chemisches Gleichgewicht erfordert ein geschlossenes System.", "Was passiert mit dem gebildeten Gas?")],
  ],
  check: q("Warum nennt man das chemische Gleichgewicht „dynamisch“?", "Weil auf der Teilchenebene Hin- und Rückreaktion mit gleicher Geschwindigkeit weiterlaufen, obwohl sich makroskopisch nichts mehr ändert.", "Weil sich die Konzentrationen ständig verändern.", "Weil ständig neue Stoffe hinzugefügt werden.", "Dynamisch auf Teilchenebene, statisch auf Stoffebene.", "Was tun die Teilchen, wenn die Konzentration konstant bleibt?"),
  transfer: [
    q("Wie wirkt ein Katalysator auf die Einstellung und die Lage eines chemischen Gleichgewichts?", "Er beschleunigt Hin- und Rückreaktion gleichermaßen, sodass das Gleichgewicht schneller erreicht wird; die Gleichgewichtslage ändert sich nicht.", "Er verschiebt das Gleichgewicht vollständig zu den Produkten.", "Er verhindert die Rückreaktion.", "Ein Katalysator senkt Eₐ für Hin- und Rückweg um denselben Betrag.", "Gilt der niedrigere Übergangszustand für beide Richtungen?"),
    q("Ein Schüler behauptet: „Im Gleichgewicht sind alle Reaktionen zum Stillstand gekommen.“ Wie korrigierst du das?", "Nur die Nettoänderung ist null; auf Teilchenebene laufen Hin- und Rückreaktion gleich schnell weiter (v_hin = v_rück > 0).", "Der Schüler hat recht.", "Im Gleichgewicht läuft nur noch die Rückreaktion.", "Stoffebene (statisch) und Teilchenebene (dynamisch) sauber trennen.", "Stoppen die Teilchenstöße?"),
  ],
  lab: makeLab("gleichgewicht"),
});

reactionLesson(GLEICHGEWICHT, {
  id: "massenwirkungsgesetz",
  title: "Massenwirkungsgesetz und Gleichgewichtskonstante K_c",
  why: "Liegen im Gleichgewicht fast nur Produkte oder fast nur Edukte vor? Eine einzige Kennzahl – die Gleichgewichtskonstante K_c – sagt es dir voraus.",
  bindings: { ABU: 7 },
  explanation: [
    "Für jede reversible Reaktion a A + b B ⇌ c C + d D gilt im Gleichgewicht bei konstanter Temperatur das Massenwirkungsgesetz (MWG): K_c = (c(C)^c · c(D)^d) / (c(A)^a · c(B)^b). Die Produkte stehen immer im Zähler, die Edukte im Nenner; die stöchiometrischen Koeffizienten werden zu Exponenten.",
    "Die Gleichgewichtskonstante K_c hängt nur von der Temperatur ab, nicht von den Anfangskonzentrationen. Ihr Wert zeigt die Gleichgewichtslage: Ist K_c ≫ 1, liegen im Gleichgewicht überwiegend Produkte vor (Gleichgewicht auf Produktseite). Ist K_c ≪ 1, liegen überwiegend Edukte vor (Eduktseite). Bei K_c ≈ 1 liegen Edukte und Produkte in vergleichbarer Menge vor.",
    "Beim klassischen Estergleichgewicht (CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O) beträgt K_c ≈ 4 (dimensionslos, da sich die Einheiten im Zähler und Nenner kürzen). Setzt du 1 mol Säure mit 1 mol Alkohol um, entstehen 0,67 mol Ester (67 % Ausbeute). Gibst du Ethanol im Überschuss hinzu, muss das System neuen Ester bilden, damit der Bruch wieder gleich 4 bleibt – die Ausbeute bezogen auf die Säure steigt auf über 84 %.",
  ],
  example: "Für 1 mol Ethansäure + 1 mol Ethanol in 1 L gilt im Gleichgewicht c(Säure) = c(Alkohol) = 0,333 mol/L und c(Ester) = c(H₂O) = 0,667 mol/L. Probe: K_c = (0,667 · 0,667) / (0,333 · 0,333) = 4,0.",
  rule: "Massenwirkungsgesetz: K_c = (c(Produkte)^ν) / (c(Edukte)^ν) = konstant bei fester Temperatur. K_c ≫ 1 → Produktseite, K_c ≪ 1 → Eduktseite.",
  terms: [
    ["Massenwirkungsgesetz", "K_c = (c(C)^c · c(D)^d) / (c(A)^a · c(B)^b)", "Produkte im Zähler, Edukte im Nenner"],
    ["Gleichgewichtslage", "K_c ≫ 1 Produktseite · K_c ≪ 1 Eduktseite", "K_c hängt nur von der Temperatur ab"],
    ["Estergleichgewicht", "K_c = (c(Ester) · c(H₂O)) / (c(Säure) · c(Alkohol)) ≈ 4", "Eduktüberschuss erhöht die Ausbeute bei konstantem K_c"],
  ],
  scenes: [
    ["Aufstellen", "N₂ + 3 H₂ ⇌ 2 NH₃", "Koeffizienten → Potenzen", "c(NH₃)² / (c(N₂)·c(H₂)³)", q("Wie lautet das MWG für N₂ + 3 H₂ ⇌ 2 NH₃?", "K_c = c(NH₃)² / (c(N₂) · c(H₂)³).", "K_c = (2 · c(NH₃)) / (c(N₂) + 3 · c(H₂)).", "K_c = (c(N₂) · c(H₂)³) / c(NH₃)².", "Produkte oben, Edukte unten, Koeffizienten als Exponenten.", "Wohin kommen Koeffizienten im MWG?")],
    ["Deuten", "K_c = 10⁻⁵", "K_c ≪ 1", "Eduktseite", q("Eine Reaktion hat K_c = 10⁻⁵. Wo liegt das Gleichgewicht?", "Stark auf der Seite der Edukte.", "Stark auf der Seite der Produkte.", "Genau in der Mitte.", "Ein sehr kleiner Zähler gegenüber dem Nenner bedeutet wenig Produkt und viel Edukt.", "Was ist größer bei einem Bruch ≪ 1: Zähler oder Nenner?")],
    ["Ausbeute", "Ethanol im Überschuss", "K_c bleibt 4", "mehr Ester", q("Ändert sich die Konstante K_c, wenn du beim Estergleichgewicht mehr Ethanol zugibst?", "Nein, K_c bleibt bei gleicher Temperatur konstant; die Ausbeute an Ester steigt aber.", "Ja, K_c verdoppelt sich.", "Nein, die Estermenge bleibt gleich.", "K_c ist temperaturabhängig, nicht konzentrationsabhängig.", "Wovon allein hängt K_c ab?")],
  ],
  check: q("Was steht im Massenwirkungsgesetz immer im Zähler?", "Das Produkt der Gleichgewichtskonzentrationen der Produkte (mit ihren Koeffizienten als Exponenten).", "Die Konzentrationen der Edukte.", "Die Reaktionszeit.", "Merkhilfe: Produkte über Edukte (P/E).", "Oben Produkte oder Edukte?"),
  transfer: [
    q("Für A + B ⇌ C + D misst du aktuell den Quotienten Q_c = 1, obwohl K_c = 4 gilt. Was passiert?", "Der Zähler ist noch zu klein: Die Hinreaktion überwiegt, bis Q_c auf 4 gestiegen ist.", "Die Rückreaktion überwiegt.", "Das System ist schon im Gleichgewicht.", "Solange Q_c < K_c, werden netto weitere Produkte gebildet.", "Muss der Zähler wachsen oder schrumpfen?"),
    q("Warum ändert ein Katalysator den Wert von K_c nicht?", "Er verändert die Gleichgewichtskonzentrationen nicht, sondern nur die Zeit bis zu ihrer Einstellung.", "Er steht im Zähler und im Nenner des MWG.", "Er senkt die Temperatur.", "K_c hängt nur von der Lage des Gleichgewichts ab.", "Verändert ein Katalysator die Gleichgewichtslage?"),
  ],
  lab: makeLab("mwg-ester"),
  practice: mwgExercise,
});

reactionLesson(GLEICHGEWICHT, {
  id: "saeure-basen-konstanten",
  title: "Säurekonstante K_S, Basenkonstante K_B und Alltagsprodukte",
  why: "0,1 mol/L Salzsäure verätzt die Haut schwer, 0,1 mol/L Kohlensäure trinkst du als Sprudelwasser. Die Säurekonstante K_S erklärt diesen gewaltigen Unterschied.",
  bindings: { ABU: 7 },
  explanation: [
    "Säure-Base-Reaktionen mit Wasser sind Protolyse-Gleichgewichte: HA + H₂O ⇌ A⁻ + H₃O⁺. Wendest du das Massenwirkungsgesetz an, erhältst du K_c = (c(H₃O⁺) · c(A⁻)) / (c(HA) · c(H₂O)). Da Wasser als Lösungsmittel in riesigem Überschuss vorliegt (c(H₂O) ≈ 55,5 mol/L ≈ konstant), fasst man K_c · c(H₂O) zur Säurekonstante K_S zusammen: K_S = (c(H₃O⁺) · c(A⁻)) / c(HA).",
    "Analog folgt für Basen (B + H₂O ⇌ BH⁺ + OH⁻) die Basenkonstante K_B = (c(BH⁺) · c(OH⁻)) / c(B). Weil die Zahlen oft sehr klein sind, nutzt man häufig den negativen dekadischen Logarithmus: pK_S = −lg(K_S / (mol/L)) bzw. pK_B = −lg(K_B / (mol/L)).",
    "Je größer K_S (also je kleiner pK_S), desto stärker liegt das Gleichgewicht auf der Seite der Oxonium-Ionen und desto stärker ist die Säure – und damit bei gleicher Konzentration c₀ auch ihre ätzende Wirkung! Deshalb sind Entkalker mit Ameisensäure (pK_S = 3,75) oder Citronensäure (pK_S = 3,1) wirksamer gegen Kalk als Essig (pK_S = 4,75), während Salzsäure (vollständige Protolyse) stark ätzend wirkt. Analog zeigt ein großes K_B (kleines pK_B) eine hohe OH⁻-Konzentration und starke Ätzwirkung von Laugen (z. B. Rohrreiniger mit NaOH).",
  ],
  example: "Vergleich bei c₀ = 0,10 mol/L: Salzsäure (stark) liefert c(H₃O⁺) = 0,10 mol/L. Essigsäure (K_S = 1,8 · 10⁻⁵ mol/L, pK_S = 4,75) liefert nur c(H₃O⁺) ≈ 0,0013 mol/L – rund 75-mal weniger Oxonium-Ionen!",
  rule: "K_S = (c(H₃O⁺) · c(A⁻)) / c(HA) = K_c · c(H₂O); K_B = (c(BH⁺) · c(OH⁻)) / c(B). Größeres K_S (kleineres pK_S) → mehr H₃O⁺ → stärkere Säure und stärkere Ätzwirkung.",
  terms: [
    ["Säurekonstante K_S", "K_S = (c(H₃O⁺) · c(A⁻)) / c(HA)", "hergeleitet aus MWG mit konstantem c(H₂O)"],
    ["Basenkonstante K_B", "K_B = (c(BH⁺) · c(OH⁻)) / c(B)", "Maß für die Basenstärke"],
    ["pK_S und pK_B", "pK_S = −lg(K_S) · pK_B = −lg(K_B)", "kleinerer pK-Wert = stärkere Säure bzw. Base"],
  ],
  scenes: [
    ["Herleitung", "MWG mit c(H₂O)", "c(H₂O) ≈ konst.", "K_S = K_c · c(H₂O)", q("Warum taucht c(H₂O) nicht mehr im Ausdruck für K_S auf?", "Wasser ist das Lösungsmittel im großen Überschuss; seine Konzentration bleibt praktisch konstant und steckt in K_S.", "Wasser reagiert nicht mit.", "c(H₂O) ist gleich null.", "K_S entsteht durch Multiplikation von K_c mit dem konstanten c(H₂O).", "Wie stark ändert sich die Wassermenge in verdünnter Lösung?")],
    ["Vergleich", "HCOOH vs. CH₃COOH", "kleinerer pK_S", "stärkere Säure", q("Welche Säure ist stärker: Ameisensäure (pK_S = 3,75) oder Essigsäure (pK_S = 4,75)?", "Ameisensäure, weil ihr pK_S-Wert kleiner (ihr K_S-Wert 10-mal größer) ist.", "Essigsäure, weil 4,75 größer ist.", "Beide sind gleich stark.", "Wegen des Minuszeichens in pK_S = −lg(K_S) bedeutet kleinerer pK_S größere Säurestärke.", "Beachte das Minuszeichen beim Logarithmus.")],
    ["Alltag", "HCl vs. Essigsäure", "Protolysegrad", "HCl viel ätzender", q("Warum verätzt 0,1 mol/L Salzsäure viel stärker als 0,1 mol/L Essigsäure?", "Salzsäure protolysiert vollständig und liefert viel mehr H₃O⁺-Ionen als die schwache Essigsäure.", "Salzsäure enthält mehr Wasser.", "Essigsäure enthält keine H-Atome.", "Für die ätzende Wirkung entscheidet die tatsächliche Konzentration an H₃O⁺-Ionen.", "Wie viel Prozent der Moleküle geben ein Proton ab?")],
  ],
  check: q("Eine Säure hat K_S = 10⁻⁴ mol/L. Welcher pK_S-Wert gehört dazu?", "pK_S = 4.", "pK_S = −4.", "pK_S = 10.", "pK_S = −lg(10⁻⁴) = 4.", "Wende pK_S = −lg(K_S) an."),
  transfer: [
    q("Warum ist ein Entkalker auf Basis von Citronensäure (pK_S = 3,1) vorsichtiger zu handhaben als Sprudelwasser (Kohlensäure, pK_S = 6,5)?", "Citronensäure hat einen viel kleineren pK_S-Wert, bildet deutlich mehr H₃O⁺-Ionen und wirkt daher stärker reizend/ätzend.", "Kohlensäure ist eine Base.", "Citronensäure ist unlöslich in Wasser.", "Kleinerer pK_S bedeutet bei vergleichbarer Konzentration eine viel höhere H₃O⁺-Konzentration.", "Vergleiche die pK_S-Werte."),
    q("Warum muss man beim Abflussreiniger (NaOH) unbedingt Schutzbrille und Handschuhe tragen, während verdünnte Ammoniak-Lösung weniger stark ätzt?", "NaOH dissoziiert vollständig zu sehr hohen OH⁻-Konzentrationen; NH₃ ist eine schwache Base (pK_B = 4,75).", "Ammoniak bildet gar keine OH⁻-Ionen.", "NaOH ist eine starke Säure.", "Die hohe OH⁻-Konzentration der starken Base zerstört Proteine und Fette in Haut und Augen rasch.", "Welche Ionen verursachen die Ätzwirkung von Laugen?"),
  ],
  lab: makeLab("saeure-basen-konstanten"),
});

reactionLesson(GLEICHGEWICHT, {
  id: "ionenprodukt-ph-berechnung",
  title: "Ionenprodukt des Wassers, pH- und pOH-Berechnung",
  why: "Warum hat reines Wasser ausgerechnet pH 7, und welchen pH-Wert hat eine 0,1 mol/L Essigsäure? Mit K_W berechnest du starke Lösungen exakt und schwach protolysierte Lösungen zuverlässig mit der Näherungsformel (solange c(H₃O⁺) ≪ c₀).",
  bindings: { ABU: 7 },
  explanation: [
    "Auch in reinem Wasser übertragen einzelne Wasser-Moleküle Protonen aufeinander (Autoprotolyse): 2 H₂O ⇌ H₃O⁺ + OH⁻. Wendet man das Massenwirkungsgesetz an und fasst das konstante c(H₂O)² mit K_c zusammen, erhält man das Ionenprodukt des Wassers: K_W = c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ mol²/L² (bei 25 °C). In reinem, neutralem Wasser gilt c(H₃O⁺) = c(OH⁻) = 10⁻⁷ mol/L.",
    "Daraus folgen die logarithmischen Skalen pH = −lg(c(H₃O⁺) / (mol/L)) und pOH = −lg(c(OH⁻) / (mol/L)). Für neutrales Wasser gilt daher pH = 7 und pOH = 7. Für jede wässrige Lösung bei 25 °C gilt die feste Verknüpfung pH + pOH = 14.",
    "Zum Berechnen unterscheidest du starke und schwache Elektrolyte: Starke einprotonige Säuren (z. B. HCl) protolysieren vollständig: c(H₃O⁺) = c₀ → pH = −lg(c₀). Bei schwachen Säuren (z. B. Essigsäure) gilt die Näherungsformel c(H₃O⁺) ≈ √(K_S · c₀), also pH = ½ · (pK_S − lg(c₀)), solange der Protolysegrad klein bleibt (c(H₃O⁺) ≪ c₀, unter ca. 5 % – z. B. Essigsäure ab 0,01 mol/L). Für starke Basen (NaOH) gilt pOH = −lg(c₀) und pH = 14 − pOH; für schwache Basen (NH₃) analog pOH = ½ · (pK_B − lg(c₀)) und pH = 14 − pOH.",
  ],
  example: "1) Salzsäure c₀ = 0,01 mol/L = 10⁻² mol/L: pH = −lg(10⁻²) = 2,0; pOH = 14 − 2 = 12,0. 2) Essigsäure (pK_S = 4,75) mit c₀ = 0,1 mol/L: pH = ½ · (4,75 − lg(0,1)) = ½ · (4,75 + 1) = 2,88.",
  rule: "K_W = c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ mol²/L² → pH + pOH = 14 (neutral: pH = pOH = 7). Starke Säure: pH = −lg(c₀). Schwache Säure: pH = ½ · (pK_S − lg(c₀)). Basen über pOH und pH = 14 − pOH.",
  terms: [
    ["Ionenprodukt des Wassers", "K_W = c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ mol²/L²", "gilt bei 25 °C in jeder wässrigen Lösung"],
    ["pH und pOH", "pH = −lg(c(H₃O⁺)) · pH + pOH = 14", "neutral: c(H₃O⁺) = c(OH⁻) = 10⁻⁷ mol/L → pH = 7"],
    ["Näherungsformeln (schwach)", "pH = ½·(pK_S − lg c₀) · pOH = ½·(pK_B − lg c₀)", "für schwache einprotonige Säuren und Basen"],
  ],
  scenes: [
    ["Reines Wasser", "c(H₃O⁺) = c(OH⁻)", "√(10⁻¹⁴)", "10⁻⁷ mol/L → pH 7", q("Warum hat neutrales Wasser bei 25 °C genau pH = 7?", "Weil c(H₃O⁺) = c(OH⁻) = √K_W = 10⁻⁷ mol/L gilt und −lg(10⁻⁷) = 7 ergibt.", "Weil Wasser 7 Protonen enthält.", "Weil die pH-Skala willkürlich bei 7 geteilt wurde.", "Das Ionenprodukt K_W = 10⁻¹⁴ mol²/L² legt pH = pOH = 7 fest.", "Ziehe die Wurzel aus 10⁻¹⁴.")],
    ["Starke Säure", "HCl, c₀ = 0,001 mol/L", "−lg(10⁻³)", "pH = 3,0", q("Welchen pH-Wert hat Salzsäure mit c₀ = 0,001 mol/L?", "pH = 3,0.", "pH = 11,0.", "pH = 0,001.", "0,001 = 10⁻³ → pH = −lg(10⁻³) = 3,0.", "Schreibe 0,001 als Zehnerpotenz.")],
    ["Starke Base", "NaOH, c₀ = 0,01 mol/L", "pOH = 2", "pH = 12,0", q("Welchen pH-Wert hat Natronlauge mit c₀ = 0,01 mol/L?", "pH = 12,0.", "pH = 2,0.", "pH = 7,0.", "c(OH⁻) = 10⁻² mol/L → pOH = 2 → pH = 14 − 2 = 12.", "Berechne erst pOH, dann 14 − pOH.")],
  ],
  check: q("Verdünnt man eine starke Salzsäure um den Faktor 10 (auf ein Zehntel ihrer Konzentration), wie ändert sich der pH-Wert?", "Der pH-Wert steigt um genau 1 Einheit.", "Der pH-Wert sinkt um 1 Einheit.", "Der pH-Wert verzehnfacht sich.", "Da die pH-Skala dekadisch logarithmisch ist, entspricht Faktor 10 bei c(H₃O⁺) genau ΔpH = 1.", "Was bedeutet eine Zehnerpotenz auf der pH-Skala?"),
  transfer: [
    q("In einer wässrigen Lösung bei 25 °C beträgt c(H₃O⁺) = 10⁻⁴ mol/L. Wie groß ist c(OH⁻)?", "10⁻¹⁰ mol/L.", "10⁻⁴ mol/L.", "10⁻¹⁴ mol/L.", "c(OH⁻) = K_W / c(H₃O⁺) = 10⁻¹⁴ / 10⁻⁴ = 10⁻¹⁰ mol/L.", "Das Produkt beider Konzentrationen ist 10⁻¹⁴."),
    q("Warum darf man für 0,1 mol/L Essigsäure (pK_S = 4,75) nicht einfach pH = −lg(0,1) = 1 rechnen?", "Essigsäure ist eine schwache Säure und liegt überwiegend unprotolysiert vor; c(H₃O⁺) ist viel kleiner als c₀.", "Essigsäure ist eine Base.", "Der Logarithmus gilt nur für Salzsäure.", "Für schwache Säuren brauchst du die Näherungsformel mit pK_S: pH = ½ · (4,75 + 1) = 2,88.", "Protolysiert Essigsäure vollständig?"),
  ],
  lab: makeLab("ph-rechnung"),
  practice: phExercise,
});
