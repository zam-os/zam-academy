import { oilFilm, standardSolution, titrationTask } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const PRAKTIKUM = reactionStage(
  "praktikum",
  8,
  "Chemisches Praktikum",
  "Laborgeräte, Ölfleckversuch, Ionennachweise, Chromatografie, Maßlösungen, Titration und Acidität",
  "#0e7490",
  "⚖",
  { T: 7, ABU: 7 },
  "Laborprofi",
);

reactionLesson(PRAKTIKUM, {
  id: "laborgeraete",
  title: "Laborgeräte und Versuchsapparaturen",
  why: "Ein Messkolben ist kein Becherglas, und eine Bürette keine Pipette. Wer das richtige Gerät wählt und eine Apparatur nach Plan sicher aufbaut, misst genau und arbeitet sicher.",
  explanation: [
    "Gefäße zum Mischen und Erhitzen sind Becherglas, Erlenmeyerkolben, Rundkolben und Reagenzglas; ihre Skalen sind nur grobe Anhaltspunkte. Zum genauen Abmessen gibt es Messgeräte: Der Messzylinder misst Volumina mittelgenau, die Vollpipette entnimmt ein festes Volumen sehr genau, die Bürette gibt tropfenweise ab und zeigt das verbrauchte Volumen, der Messkolben enthält bis zur Eichmarke ein genaues Volumen. Abgelesen wird immer auf Augenhöhe am tiefsten Punkt der gewölbten Flüssigkeitsoberfläche (Meniskus).",
    "Apparaturen baust du von unten nach oben auf: Stativ standfest, Brenner oder Heizplatte zuerst, dann Gefäße mit Muffe und Klemme sicher befestigen, Schlauchverbindungen prüfen. Bei einer Destillation gehört das Thermometer auf Höhe des seitlichen Abgangs; das Kühlwasser fließt im Liebigkühler von unten nach oben (Gegenstrom). Siedesteinchen verhindern Siedeverzug.",
    "Im Fachraum gelten die Sicherheitsbestimmungen: Schutzbrille, keine offenen Haare, keine Lebensmittel, nur nach Unterweisung arbeiten (§ 14 Gefahrstoffverordnung), Fluchtwege, Augendusche, Feuerlöscher und Not-Aus kennen. Vor dem Erhitzen prüfst du, dass die Apparatur nicht geschlossen ist, sonst baut sich Druck auf.",
  ],
  example: "Für eine Titration brauchst du: eine Vollpipette, um genau 10,00 mL der Probe in einen Erlenmeyerkolben zu geben, eine Bürette mit Natronlauge am Stativ, einen Trichter zum Befüllen der Bürette und einen Indikator. Die Bürette liest du vor und nach der Titration auf Augenhöhe ab.",
  rule: "Mischen und Erhitzen: Becherglas, Erlenmeyer-, Rundkolben. Genau messen: Vollpipette, Bürette, Messkolben. Auf Augenhöhe am Meniskus ablesen; Apparaturen von unten nach oben aufbauen, nie geschlossen erhitzen.",
  terms: [
    ["Messgeräte", "Vollpipette · Bürette · Messkolben · Messzylinder", "von sehr genau bis mittelgenau"],
    ["Destillationsapparatur", "Rundkolben · Thermometer · Liebigkühler (Gegenstrom) · Vorlage", "Siedesteinchen gegen Siedeverzug"],
  ],
  scenes: [
    ["Genau abmessen", "25,00 mL Probe", "Gerät", "Vollpipette", q("Mit welchem Gerät entnimmst du genau 25,00 mL?", "Mit einer Vollpipette.", "Mit einem Becherglas.", "Mit einem Erlenmeyerkolben.", "Becherglas-Skalen sind nur Anhaltspunkte.", "Welches Gerät hat eine einzige, genaue Marke?")],
    ["Kühler", "Liebigkühler", "Wasser von unten", "Gegenstrom", q("Warum fließt das Kühlwasser im Liebigkühler von unten nach oben?", "So ist der Kühler ganz gefüllt und kühlt im Gegenstrom am besten.", "Damit das Destillat schneller fließt.", "Weil Wasser nach oben fließen will.", "Von oben eingeleitet würde der Mantel nicht vollständig gefüllt.", "Wie füllt sich der Mantel?")],
    ["Ablesen", "Bürette", "Augenhöhe", "Meniskus", q("Wie liest du eine Bürette richtig ab?", "Auf Augenhöhe am tiefsten Punkt des Meniskus.", "Schräg von oben am Rand.", "Schräg von unten.", "Schräg ablesen führt zu einem systematischen Fehler.", "Wo liegt dein Auge?")],
  ],
  check: q("Warum darf eine Apparatur zum Erhitzen nicht vollständig geschlossen sein?", "Beim Erhitzen steigt der Druck; das Glas kann bersten.", "Weil sonst kein Licht hineinfällt.", "Weil geschlossene Gefäße nicht warm werden.", "Gase dehnen sich beim Erwärmen aus.", "Was machen Gase und Dämpfe beim Erhitzen?"),
  transfer: [
    q("Du sollst 250,0 mL einer Lösung genauer Konzentration herstellen. Welches Gefäß nimmst du?", "Einen 250-mL-Messkolben.", "Ein 250-mL-Becherglas.", "Einen Erlenmeyerkolben.", "Nur der Messkolben ist auf genau dieses Volumen geeicht.", "Welches Gefäß hat eine Eichmarke?"),
    q("Wohin gehört das Thermometer bei einer Destillation?", "An den seitlichen Abgang, wo der Dampf in den Kühler strömt.", "In die siedende Flüssigkeit am Kolbenboden.", "In die Vorlage.", "Gemessen wird die Temperatur des Dampfes, der übergeht.", "Welche Temperatur interessiert?"),
  ],
  lab: makeLab("laborgeraete"),
});

reactionLesson(PRAKTIKUM, {
  id: "oelfleckversuch",
  title: "Ölfleckversuch: Moleküle messen, Stoffmenge verstehen",
  why: "Mit einem Tropfen Ölsäure, einer Wanne Wasser und einem Lineal kannst du die Größe eines Moleküls abschätzen und damit, wie unvorstellbar viele Teilchen in einem Mol stecken.",
  explanation: [
    "Ölsäure-Moleküle haben eine hydrophile Carboxygruppe und eine lange lipophile Kette. Ein Tropfen auf einer Wasseroberfläche breitet sich deshalb zu einer Schicht aus, die nur ein Molekül dick ist (monomolekulare Schicht): Die Köpfe tauchen ins Wasser, die Ketten ragen nach oben. Damit der Fleck nicht riesig wird, verwendet man eine stark verdünnte Lösung, etwa 1 Teil Ölsäure auf 1000 Teile Lösungsmittel; das Lösungsmittel verdunstet.",
    "Bestäubt man das Wasser vorher mit feinem Pulver, wird der Fleck sichtbar. Aus dem Volumen der Ölsäure V und der Fläche des kreisförmigen Flecks A = π · r² folgt die Schichtdicke d = V / A. Sie liegt bei etwa einem Nanometer, also einem Millionstel Millimeter.",
    "Stellt man sich jedes Molekül grob als Würfel mit der Kantenlänge d vor, nimmt ein Molekül das Volumen d³ ein. Das molare Volumen der Ölsäure Vₘ = M / ρ (etwa 316 cm³/mol) geteilt durch d³ ergibt eine Schätzung der Avogadro-Konstante. Das Würfelmodell ist sehr grob, liefert aber die richtige Größenordnung von 10²³ Teilchen pro Mol.",
  ],
  example: "Ein Tropfen von 0,02 mL Lösung (1 : 1000) enthält 0,02 mm³ Ölsäure. Der Fleck hat 15 cm Durchmesser, r = 75 mm, A = π · (75 mm)² ≈ 17 700 mm². d = 0,02 mm³ ÷ 17 700 mm² ≈ 1,1 · 10⁻⁶ mm = 1,1 nm. Im Würfelmodell: Nₐ ≈ 316 cm³ ÷ (1,1 · 10⁻⁷ cm)³ ≈ 2 · 10²³ /mol.",
  rule: "d = V / A mit A = π · r². Würfelmodell: Nₐ ≈ Vₘ / d³. Der Versuch zeigt: Moleküle sind etwa 1 nm groß, ein Mol enthält Teilchen in der Größenordnung 10²³.",
  terms: [
    ["Schichtdicke", "d = V(Ölsäure) / A", "A = π · r²; 1 mm = 10⁶ nm"],
    ["Würfelmodell", "Nₐ ≈ Vₘ / d³", "Vₘ = M / ρ ≈ 316 cm³/mol für Ölsäure"],
  ],
  scenes: [
    ["Verdünnen", "Ölsäure 1 : 1000", "Tropfen", "0,02 mm³ Ölsäure", q("Warum wird die Ölsäure vor dem Versuch stark verdünnt?", "Sonst würde der Fleck so groß, dass er nicht auf die Wanne passt.", "Weil reine Ölsäure nicht schwimmt.", "Damit sie schneller reagiert.", "Ein unverdünnter Tropfen ergäbe einen Fleck von mehreren Metern.", "Wie groß wäre ein reiner Tropfen als Monoschicht?")],
    ["Schicht", "Fleck 15 cm", "d = V / A", "etwa 1 nm", q("Warum entspricht die Schichtdicke der Größe eines Moleküls?", "Die Ölsäure bildet eine Schicht, die nur ein Molekül dick ist.", "Weil Wasser Moleküle zusammendrückt.", "Weil der Fleck rund ist.", "Hydrophile Köpfe im Wasser, Ketten nach oben: eine einzige Lage.", "Wie ordnen sich die Moleküle an?")],
    ["Messfehler", "Fleck nicht vollständig gespreitet", "A zu klein", "d zu groß", q("Was folgt, wenn der Fleck noch nicht vollständig auseinandergelaufen ist?", "A ist zu klein, d zu groß und Nₐ zu klein geschätzt.", "Nₐ wird zu groß geschätzt.", "Das Ergebnis ändert sich nicht.", "Nₐ ∝ 1 / d³ reagiert empfindlich auf d.", "Wie hängt d von A ab?")],
  ],
  check: q("Ein Fleck ist doppelt so breit wie ein anderer bei gleichem Ölvolumen. Wie verhält sich die Schichtdicke?", "Sie ist viermal kleiner.", "Sie ist halb so groß.", "Sie ist gleich.", "Die Fläche wächst mit dem Quadrat des Radius.", "A = π · r²"),
  transfer: [
    q("Was veranschaulicht der Ölfleckversuch zur Stoffmenge?", "Dass Teilchen winzig sind und ein Mol eine riesige Zahl von Teilchen enthält.", "Dass Ölsäure ein Gas ist.", "Dass ein Mol immer 1 g wiegt.", "Die Schätzung führt auf etwa 10²³ Teilchen pro Mol.", "Welche Größenordnung ergibt sich?"),
    q("Warum ist das Würfelmodell nur eine grobe Näherung?", "Ölsäure-Moleküle sind lang gestreckt und keine Würfel.", "Weil Würfel zu klein sind.", "Weil Wasser keine Oberfläche hat.", "Die Moleküle sind länger als breit; das Volumen d³ beschreibt ihren Platzbedarf nur ungefähr.", "Welche Form hat ein Ölsäure-Molekül?"),
  ],
  lab: makeLab("oelfleck"),
  practice: oilFilm,
});

reactionLesson(PRAKTIKUM, {
  id: "ionennachweise",
  title: "Ionen nachweisen: Fällungsreaktionen und Flammenfärbung",
  why: "Wie viel Chlorid steckt im Brunnenwasser, ist der Boden kalkhaltig, enthält eine Salzprobe Natrium? Mit einfachen Nachweisreaktionen bestimmst du Ionen in Wasser und Boden selbst.",
  explanation: [
    "Bei einer Fällungsreaktion bilden zwei gelöste Ionen ein schwer lösliches Salz, das als Niederschlag ausfällt. Chlorid-Ionen weist man mit Silbernitrat-Lösung in salpetersaurer Lösung nach: Ag⁺ + Cl⁻ → AgCl, ein weißer, käsiger Niederschlag. Sulfat-Ionen weist man mit Bariumchlorid-Lösung nach: Ba²⁺ + SO₄²⁻ → BaSO₄, ein weißer Niederschlag, der sich auch in Salzsäure nicht löst.",
    "Carbonat-Ionen setzen mit Salzsäure Kohlenstoffdioxid frei (CO₃²⁻ + 2 H₃O⁺ → CO₂ + 3 H₂O); das Gas trübt Kalkwasser. Ammonium-Ionen setzen mit Natronlauge Ammoniak frei, das feuchtes Indikatorpapier blau färbt. Für Nitrat in Wasser und Boden nutzt man in der Praxis Teststäbchen.",
    "Manche Metall-Ionen färben die Brennerflamme: Natrium gelb, Kalium violett (durch ein Cobaltglas betrachtet, das das Natrium-Gelb ausblendet), Lithium karminrot, Calcium ziegelrot, Barium fahlgrün, Kupfer grün. Wichtig sind Blindproben (ohne Probe) und Vergleichsproben mit bekannten Salzen, sonst verwechselt man Spuren oder Verunreinigungen mit dem Nachweis.",
  ],
  example: "Eine Bodenprobe wird mit destilliertem Wasser aufgeschlämmt und filtriert. Mit Salzsäure schäumt der Rückstand und das Gas trübt Kalkwasser: Der Boden enthält Carbonat (Kalk). Im Filtrat gibt Silbernitrat einen weißen Niederschlag: Chlorid, etwa aus Streusalz.",
  rule: "Chlorid: Silbernitrat → weißes AgCl. Sulfat: Bariumchlorid → weißes BaSO₄. Carbonat: Säure → CO₂ trübt Kalkwasser. Flammenfärbung: Na gelb, K violett, Li karminrot, Ca ziegelrot, Cu grün. Immer mit Blind- und Vergleichsprobe.",
  terms: [
    ["Fällungsreaktion", "Ag⁺ + Cl⁻ → AgCl ↓ · Ba²⁺ + SO₄²⁻ → BaSO₄ ↓", "schwer lösliches Salz fällt aus"],
    ["Flammenfärbung", "Na gelb · K violett · Li karminrot · Ca ziegelrot · Cu grün", "Blindprobe nicht vergessen"],
  ],
  scenes: [
    ["Chlorid", "Probe + AgNO₃", "weißer Niederschlag", "AgCl", q("Welches Ion weist ein weißer, käsiger Niederschlag mit Silbernitrat nach?", "Chlorid-Ionen.", "Natrium-Ionen.", "Nitrat-Ionen.", "Silberchlorid ist schwer löslich.", "Welches Anion bildet mit Ag⁺ einen Niederschlag?")],
    ["Carbonat", "Boden + Salzsäure", "Gas trübt Kalkwasser", "CO₂", q("Welches Gas trübt beim Carbonatnachweis das Kalkwasser?", "Kohlenstoffdioxid.", "Wasserstoff.", "Sauerstoff.", "Carbonat-Ionen setzen mit Säure CO₂ frei.", "Was entsteht aus CO₃²⁻ und Säure?")],
    ["Flamme", "Salzprobe", "violett durch Cobaltglas", "Kalium", q("Warum betrachtet man die Kalium-Flamme durch ein Cobaltglas?", "Es blendet das kräftige Gelb von Natrium-Spuren aus.", "Es macht die Flamme heißer.", "Es färbt jede Flamme violett.", "Natrium ist fast überall als Spur vorhanden und überdeckt Violett.", "Welche Farbe stört?")],
  ],
  check: q("Wozu dient eine Blindprobe beim Ionennachweis?", "Sie zeigt, was ohne die gesuchte Probe passiert, und deckt Verunreinigungen auf.", "Sie beschleunigt die Reaktion.", "Sie ersetzt die Vergleichsprobe mit bekanntem Salz.", "Nur im Vergleich lässt sich ein Nachweis sicher deuten.", "Was zeigt ein Versuch ohne Probe?"),
  transfer: [
    q("Eine Wasserprobe gibt mit Bariumchlorid einen weißen Niederschlag, der sich in Salzsäure löst und dabei schäumt. Was liegt vor?", "Carbonat, kein Sulfat: Bariumcarbonat löst sich in Säure unter CO₂-Bildung.", "Sulfat.", "Chlorid.", "Bariumsulfat würde sich in Salzsäure nicht lösen.", "Prüfe die Säure-Probe."),
    q("Warum ist Bariumchlorid-Lösung nur mit Handschuhen und nach Anweisung zu verwenden?", "Lösliche Bariumverbindungen sind giftig.", "Weil sie entzündbar ist.", "Weil sie radioaktiv ist.", "Ba²⁺-Ionen sind giftig; Reste kommen in den Schwermetallbehälter.", "Welche Gefahr hat Ba²⁺?"),
  ],
  lab: makeLab("ionennachweis"),
});

reactionLesson(PRAKTIKUM, {
  id: "blattfarbstoffe",
  title: "Blattfarbstoffe extrahieren und chromatografisch trennen",
  why: "Ein grünes Blatt enthält nicht nur Grün. Mit Lösungsmittel und einer Dünnschichtplatte trennst du Orange, Gelb und zwei Grüntöne voneinander, und die Polarität der Moleküle erklärt die Reihenfolge.",
  bindings: { T: 7 },
  explanation: [
    "Zum Extrahieren zerreibt man Blätter (etwa Spinat) mit Sand und einem organischen Lösungsmittel wie Aceton oder Ethanol. Die Blattfarbstoffe sind lipophil und lösen sich im Lösungsmittel, nicht in Wasser. Der grüne Extrakt wird filtriert und auf die Startlinie einer Dünnschichtplatte getupft.",
    "Bei der Dünnschichtchromatografie (DC) ist die stationäre Phase eine dünne Schicht Kieselgel, die polar ist. Das Fließmittel (mobile Phase) steigt durch Kapillarkräfte nach oben und nimmt die Farbstoffe mit. Unpolare Farbstoffe haften kaum am Kieselgel und wandern weit (Carotine, orange). Polarere Farbstoffe haften stärker und bleiben weiter unten: Chlorophyll a (blaugrün), Chlorophyll b (gelbgrün) und die Xanthophylle (gelb).",
    "Der Rf-Wert (Laufstrecke des Flecks geteilt durch Laufstrecke der Front) kennzeichnet einen Stoff unter festen Bedingungen. Ein zu unpolares Fließmittel lässt fast alle Farbstoffe am Start, ein zu polares nimmt alle mit zur Front; ein Gemisch aus Petroleumbenzin und etwas Aceton trennt gut. Lösungsmittel sind entzündbar: Arbeiten im Abzug, ohne offene Flamme.",
  ],
  example: "Nach 8 Minuten ist die Front 6,4 cm gelaufen. Der orange Fleck liegt bei 6,0 cm: Rf = 6,0 ÷ 6,4 ≈ 0,94 (Carotine). Ein gelber Fleck bei 1,6 cm hat Rf = 0,25 (Xanthophylle). Die Carotine sind am wenigsten polar.",
  rule: "Extraktion mit organischem Lösungsmittel, Trennung auf polarem Kieselgel: Unpolare Farbstoffe wandern weit, polare bleiben zurück. Rf = Laufstrecke Fleck ÷ Laufstrecke Front.",
  terms: [
    ["Rf-Wert", "Rf = Fleckstrecke ÷ Frontstrecke", "zwischen 0 und 1"],
    ["Blattfarbstoffe (von oben)", "Carotine · Chlorophyll a · Chlorophyll b · Xanthophylle", "von unpolar nach polarer"],
  ],
  scenes: [
    ["Extraktion", "Spinat + Aceton", "Farbstoffe lösen sich", "grüner Extrakt", q("Warum extrahiert man Blattfarbstoffe mit Aceton und nicht mit Wasser?", "Die Farbstoffe sind lipophil und lösen sich in organischen Lösungsmitteln.", "Weil Wasser die Farbstoffe zerstört.", "Weil Aceton billiger ist.", "Gleiches löst sich in Gleichem.", "Polar oder unpolar?")],
    ["Trennung", "Kieselgel (polar)", "Fließmittel steigt", "Carotine oben", q("Warum wandern die Carotine am weitesten?", "Sie sind unpolar und haften am wenigsten am polaren Kieselgel.", "Sie sind die schwersten Moleküle.", "Sie sind am stärksten polar.", "Je schwächer die Haftung an der stationären Phase, desto weiter wandert ein Stoff.", "Wechselwirkung mit Kieselgel?")],
    ["Fließmittel", "reines Ethanol", "zu polar", "alles an der Front", q("Was passiert, wenn das Fließmittel sehr polar ist?", "Es verdrängt alle Farbstoffe vom Kieselgel; sie laufen mit der Front und trennen sich nicht.", "Alle Farbstoffe bleiben am Start.", "Die Farbstoffe werden zerstört.", "Ein sehr polares Fließmittel konkurriert erfolgreich um die Plätze am Kieselgel.", "Was zieht stärker am Farbstoff?")],
  ],
  check: q("Ein Fleck liegt 3 cm über der Startlinie, die Front 6 cm. Wie groß ist der Rf-Wert?", "0,5", "2", "3", "Rf = 3 cm ÷ 6 cm.", "Teile Fleck durch Front."),
  transfer: [
    q("Warum wird beim Chromatografieren im Abzug ohne offene Flamme gearbeitet?", "Die organischen Lösungsmittel sind leicht entzündbar und ihre Dämpfe gesundheitsschädlich.", "Weil Licht die Farbstoffe zerstört.", "Weil die Platte sonst nass wird.", "Aceton und Petroleumbenzin tragen GHS02.", "Welche Piktogramme tragen die Lösungsmittel?"),
    q("Zwei Flecken haben in verschiedenen Fließmitteln verschiedene Rf-Werte. Darf man sie vergleichen?", "Nur unter gleichen Bedingungen; der Rf-Wert hängt vom Fließmittel ab.", "Ja, Rf-Werte sind immer gleich.", "Nein, Rf-Werte bedeuten nichts.", "Rf kennzeichnet einen Stoff nur bei festgelegter stationärer und mobiler Phase.", "Wovon hängt Rf ab?"),
  ],
  lab: makeLab("blattfarbstoffe"),
});

reactionLesson(PRAKTIKUM, {
  id: "massloesungen",
  title: "Stoffmengenkonzentration und Maßlösungen",
  why: "Für eine Titration brauchst du Natronlauge, deren Konzentration du genau kennst. Eine solche Maßlösung stellst du selbst her, und dafür musst du vorher rechnen.",
  explanation: [
    "Die Stoffmengenkonzentration c gibt an, welche Stoffmenge eines gelösten Stoffes in einem Liter Lösung enthalten ist: c = n / V, Einheit mol/L. Bezugsgröße ist das Volumen der fertigen Lösung, nicht das des zugegebenen Wassers. Eine Lösung mit c(NaOH) = 0,1 mol/L enthält 0,1 mol Natriumhydroxid in 1 L Lösung.",
    "Eine Maßlösung stellst du so her: Masse berechnen (n = c · V, m = n · M), genau abwiegen, im Becherglas in wenig destilliertem Wasser lösen, verlustfrei in den Messkolben überführen (nachspülen), bis zur Eichmarke auffüllen und gut mischen. Bei Natriumhydroxid ist eine Schutzbrille Pflicht; das Lösen erwärmt die Lösung.",
    "Beim Verdünnen bleibt die Stoffmenge gleich, nur das Volumen wächst: c₁ · V₁ = c₂ · V₂. Aus 10 mL einer Lösung mit 1 mol/L werden nach Auffüllen auf 100 mL 0,1 mol/L.",
  ],
  example: "Gesucht sind 250 mL Natronlauge mit c = 0,10 mol/L. n = 0,10 mol/L · 0,250 L = 0,025 mol. m = 0,025 mol · 40,00 g/mol = 1,00 g Natriumhydroxid. Abwiegen, lösen, in den 250-mL-Messkolben überführen und bis zur Eichmarke auffüllen.",
  rule: "c = n / V (V der fertigen Lösung). Maßlösung: m = c · V · M berechnen, abwiegen, lösen, im Messkolben bis zur Eichmarke auffüllen. Verdünnen: c₁ · V₁ = c₂ · V₂.",
  terms: [
    ["Stoffmengenkonzentration", "c = n / V", "in mol/L"],
    ["Einwaage", "m = c · V · M", "V in Liter"],
    ["Verdünnen", "c₁ · V₁ = c₂ · V₂", "Stoffmenge bleibt gleich"],
  ],
  scenes: [
    ["Berechnen", "0,5 mol/L NaCl, 100 mL", "m = c · V · M", "2,92 g", q("Wie viel Natriumchlorid brauchst du für 100 mL Lösung mit 0,5 mol/L?", "Etwa 2,92 g.", "Etwa 29,2 g.", "Etwa 5,84 g.", "n = 0,05 mol; m = 0,05 mol · 58,44 g/mol.", "Rechne V in Liter um.")],
    ["Auffüllen", "Messkolben", "bis zur Eichmarke", "genaues Volumen", q("Warum füllst du bis zur Eichmarke auf, statt genau 100 mL Wasser zuzugeben?", "Die Konzentration bezieht sich auf das Volumen der fertigen Lösung.", "Weil Wasser beim Lösen verdunstet.", "Weil Salz kein Volumen hat.", "Gelöster Stoff und Wasser ergeben nicht einfach die Summe der Volumina.", "Welches Volumen steht im Nenner von c?")],
    ["Verdünnen", "10 mL, 1 mol/L", "auf 100 mL", "0,1 mol/L", q("Wie ändert sich die Konzentration, wenn du 10 mL Lösung auf 100 mL auffüllst?", "Sie sinkt auf ein Zehntel.", "Sie steigt auf das Zehnfache.", "Sie bleibt gleich.", "Gleiche Stoffmenge in zehnfachem Volumen.", "c₁ · V₁ = c₂ · V₂")],
  ],
  check: q("In 500 mL Lösung sind 0,2 mol gelöst. Wie groß ist c?", "0,4 mol/L", "0,1 mol/L", "100 mol/L", "c = 0,2 mol ÷ 0,5 L.", "Volumen in Liter umrechnen."),
  transfer: [
    q("Warum spülst du das Becherglas nach dem Überführen in den Messkolben nach?", "Damit kein gelöster Stoff zurückbleibt und die Stoffmenge stimmt.", "Damit das Becherglas sauber ist.", "Damit die Lösung kälter wird.", "Jeder Rest im Becherglas fehlt in der Maßlösung.", "Was würde sonst fehlen?"),
    q("Eine Maßlösung wurde bis über die Eichmarke aufgefüllt. Was folgt?", "Die Konzentration ist kleiner als berechnet; die Lösung muss neu angesetzt werden.", "Die Konzentration ist größer.", "Das macht nichts.", "Zu großes Volumen bei gleicher Stoffmenge senkt c.", "Wie wirkt ein zu großes V?"),
  ],
  lab: makeLab("massloesung"),
  practice: standardSolution,
});

reactionLesson(PRAKTIKUM, {
  id: "titration-entsorgung",
  title: "Neutralisationstitration und umweltgerechte Entsorgung",
  why: "Wie konzentriert ist der saure Abfall im Kanister? Mit einer Titration findest du es heraus und weißt danach genau, wie viel Lauge du zum Neutralisieren brauchst.",
  explanation: [
    "Bei einer Titration gibt man zu einer abgemessenen Probe (Vorlage) aus der Bürette tropfenweise eine Maßlösung bekannter Konzentration, bis der Äquivalenzpunkt erreicht ist. Bei einer Neutralisationstitration einer sauren Probe mit Natronlauge haben dort gleich viele Hydroxid-Ionen reagiert, wie die Säure Protonen abgeben kann. Ein Indikator wie Phenolphthalein (farblos → rosa) zeigt den Endpunkt durch einen bleibenden Farbumschlag an.",
    "Aus dem Verbrauch berechnest du die Konzentration der Säure: n(OH⁻) = c(NaOH) · V(NaOH); n(Säure) = n(OH⁻) / z, wobei z die Zahl der abgebbaren Protonen ist (Salzsäure 1, Schwefelsäure 2); c(Säure) = n(Säure) / V(Probe). Mehrere Titrationen und ihr Mittelwert verringern den Einfluss zufälliger Fehler.",
    "Die Titration ist die Grundlage einer umweltgerechten Entsorgung: Aus der Konzentration folgt, wie viel Lauge (oder Säure) man braucht, um einen Rest zu neutralisieren. Neutralisierte Lösungen ohne Schwermetalle dürfen nach Anweisung mit viel Wasser entsorgt werden; ätzende saure oder basische Reste nie.",
  ],
  example: "10,0 mL Schwefelsäure werden mit Natronlauge (c = 0,10 mol/L) titriert; Verbrauch 9,6 mL. n(OH⁻) = 0,10 mol/L · 9,6 mL = 0,96 mmol. n(H₂SO₄) = 0,96 mmol ÷ 2 = 0,48 mmol. c(H₂SO₄) = 0,48 mmol ÷ 10,0 mL = 0,048 mol/L.",
  rule: "Am Äquivalenzpunkt: n(OH⁻) = z · n(Säure). c(Säure) = c(Lauge) · V(Lauge) / (z · V(Säure)). Neutralisieren, dann entsorgen.",
  terms: [
    ["Titration", "c(S) = c(B) · V(B) / (z · V(S))", "z: abgebbare Protonen je Säuremolekül"],
    ["Äquivalenzpunkt", "n(OH⁻) = n(H₃O⁺ abgebbar)", "Indikator zeigt den Endpunkt"],
  ],
  scenes: [
    ["Ablauf", "Probe + Indikator", "Lauge tropfenweise", "Farbumschlag", q("Wann stoppst du die Zugabe der Natronlauge?", "Beim ersten bleibenden Farbumschlag des Indikators.", "Wenn die Bürette leer ist.", "Nach genau 10 mL.", "Der bleibende Umschlag zeigt den Endpunkt.", "Was zeigt der Indikator an?")],
    ["Salzsäure", "10 mL HCl, 12,4 mL NaOH (0,1 mol/L)", "z = 1", "0,124 mol/L", q("Wie groß ist c(HCl), wenn 10,0 mL Salzsäure 12,4 mL Natronlauge (0,10 mol/L) verbrauchen?", "0,124 mol/L", "0,081 mol/L", "1,24 mol/L", "n = 1,24 mmol in 10,0 mL.", "c · V der Lauge, geteilt durch V der Probe.")],
    ["Schwefelsäure", "H₂SO₄", "z = 2", "halbe Stoffmenge", q("Warum teilst du bei Schwefelsäure durch 2?", "Jedes H₂SO₄-Molekül gibt zwei Protonen ab und verbraucht zwei OH⁻.", "Weil Schwefelsäure schwach ist.", "Weil die Bürette halb voll ist.", "n(H₂SO₄) = n(OH⁻) / 2.", "Wie viele Protonen hat H₂SO₄?")],
  ],
  check: q("Warum titriert man eine Probe mehrmals und bildet den Mittelwert?", "Um den Einfluss zufälliger Messfehler zu verringern.", "Um systematische Fehler zu beseitigen.", "Weil eine Titration nie ein Ergebnis liefert.", "Mitteln hilft gegen zufällige Streuung, nicht gegen systematische Fehler.", "Welche Fehlerart gleicht sich aus?"),
  transfer: [
    q("1 L saurer Abfall enthält 0,2 mol/L Salzsäure. Wie viel Natronlauge (1 mol/L) neutralisiert ihn?", "0,2 L", "2 L", "0,02 L", "n(HCl) = 0,2 mol, also 0,2 mol NaOH, das sind 0,2 L.", "n(OH⁻) = n(HCl)"),
    q("Warum darfst du eine neutralisierte Kupfersulfat-Lösung trotzdem nicht in den Ausguss geben?", "Kupfer-Ionen bleiben auch nach der Neutralisation umweltgefährlich.", "Weil sie noch sauer ist.", "Weil Kupfer brennbar ist.", "Neutralisieren entfernt Säure, nicht Schwermetalle.", "Was entfernt die Neutralisation nicht?"),
  ],
  lab: makeLab("titration-fos"),
  practice: titrationTask,
});

reactionLesson(PRAKTIKUM, {
  id: "aciditaet-alkohole-carbonsaeuren",
  title: "Acidität von Alkoholen und Carbonsäuren",
  why: "Ethanol und Ethansäure (Essigsäure) haben beide eine O–H-Gruppe. Trotzdem ist Essig sauer und Schnaps nicht. Experimente zeigen den Unterschied, die Struktur erklärt ihn.",
  bindings: { T: 7 },
  explanation: [
    "Im Experiment zeigt eine Ethanol-Lösung mit Universalindikator Grün (neutral), leitet den Strom praktisch nicht und reagiert nicht mit Magnesium. Eine Ethansäure-Lösung färbt den Indikator orange bis rot, leitet den Strom und bildet mit Magnesium langsam Wasserstoff. Ethansäure gibt also Protonen an Wasser ab, Ethanol praktisch nicht.",
    "Die Erklärung liegt in der Carboxygruppe –COOH. Das doppelt gebundene O-Atom zieht zusätzlich Elektronendichte ab; die O–H-Bindung wird stärker polarisiert, das H-Atom wird leichter als Proton abgegeben. Vor allem ist das entstehende Acetat-Ion stabil: Seine negative Ladung verteilt sich über beide O-Atome (zwei mesomere Grenzformeln). Beim Ethanolat-Ion sitzt die Ladung an einem einzigen O-Atom.",
    "Alkohole sind daher in Wasser praktisch neutral, Carbonsäuren schwache Säuren. Wichtig ist der Unterschied zum Hydroxid: Die OH-Gruppe eines Alkohols ist kovalent gebunden und spaltet keine Hydroxid-Ionen ab; Alkohole sind keine Basen.",
  ],
  example: "Zwei gleich konzentrierte Lösungen werden mit Universalindikator geprüft: Ethanol bleibt grün, Ethansäure färbt sich orangerot. Ethansäure: CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺. Ethanol: keine messbare Reaktion mit Wasser.",
  rule: "Carbonsäuren geben das Proton der Carboxygruppe an Wasser ab (schwach sauer), Alkohole praktisch nicht (neutral). Grund: polarere O–H-Bindung und Ladungsverteilung im Carboxylat-Ion über zwei O-Atome.",
  terms: [
    ["Carbonsäure in Wasser", "R–COOH + H₂O ⇌ R–COO⁻ + H₃O⁺", "schwach sauer"],
    ["Alkohol in Wasser", "R–OH: praktisch keine Protolyse", "neutral, kein Hydroxid"],
  ],
  scenes: [
    ["Indikator", "Ethansäure-Lösung", "Universalindikator", "orangerot", q("Was zeigt die orangerote Färbung der Ethansäure-Lösung?", "Ethansäure hat Protonen an Wasser abgegeben; es sind Oxonium-Ionen entstanden.", "Ethansäure ist eine Base.", "Ethansäure ist neutral.", "Die Farbe zeigt eine saure Lösung.", "Welche Ionen färben den Indikator rot?")],
    ["Alkohol", "Ethanol-Lösung", "Universalindikator", "grün", q("Warum ist eine Ethanol-Lösung neutral?", "Die O–H-Gruppe des Ethanols gibt in Wasser praktisch kein Proton ab.", "Ethanol enthält keinen Sauerstoff.", "Ethanol gibt Hydroxid-Ionen ab.", "Die alkoholische OH-Gruppe ist zu wenig acide.", "Gibt Ethanol Protonen ab?")],
    ["Erklärung", "Acetat-Ion", "zwei Grenzformeln", "Ladung verteilt", q("Warum gibt Ethansäure ihr Proton leichter ab als Ethanol?", "Im Acetat-Ion verteilt sich die negative Ladung über zwei O-Atome; das Anion ist stabiler.", "Weil Ethansäure mehr H-Atome hat.", "Weil Ethanol ein Gas ist.", "Ein stabiles Anion begünstigt die Protonenabgabe.", "Vergleiche die Anionen.")],
  ],
  check: q("Welche Beobachtung zeigt, dass eine Ethanol-Lösung keine basische Lösung ist?", "Universalindikator bleibt grün.", "Die Lösung riecht nach Alkohol.", "Die Lösung ist farblos.", "Ohne Hydroxid-Ionen bleibt der Indikator neutral.", "Was zeigt der Indikator?"),
  transfer: [
    q("Warum leitet Ethansäure-Lösung den Strom besser als Ethanol-Lösung?", "Sie enthält durch die Protolyse Ionen (H₃O⁺, CH₃COO⁻).", "Ethansäure ist ein Metall.", "Ethanol isoliert alle Lösungen.", "Ionen sind die Ladungsträger in Lösungen.", "Welche Teilchen leiten?"),
    q("Ein Schüler sagt: „Ethanol hat eine OH-Gruppe, also ist es eine Lauge.“ Was ist falsch?", "Die OH-Gruppe ist kovalent gebunden und kein Hydroxid-Ion.", "Ethanol hat keine OH-Gruppe.", "Nichts, Ethanol ist eine Lauge.", "Laugen enthalten OH⁻-Ionen, Alkohole eine kovalente Hydroxygruppe.", "Ion oder Atomgruppe?"),
  ],
  lab: makeLab("aciditaet"),
});
