import { makeLab } from "../lab/definitions";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";
import {
  ionenproduktPhWert,
  massenwirkungsgesetzKonstante,
  pufferHendersonHasselbalch,
  reaktionsbedingungenKonzentration,
  reaktionsgeschwindigkeitMittelwert,
  saeurestaerkeVergleich,
  saeurekonstanteAusMwg,
} from "../exercises/gen-lb3";

export const GLEICHGEWICHT = reactionStage(
  "gleichgewicht",
  3,
  "Reaktionsgeschwindigkeit und chemisches Gleichgewicht",
  "Geschwindigkeit, Katalyse, Gleichgewicht, Massenwirkungsgesetz, Säure-Base-Gleichgewichte und pH",
  "#6b3db2",
  "⇌",
  { T: 3, ABU: 3 },
  "Gleichgewichtsdenker",
);

reactionLesson(GLEICHGEWICHT, {
  id: "reaktionsgeschwindigkeit",
  title: "Reaktionsgeschwindigkeit aus Diagrammen bestimmen",
  why: "Ob eine Charge im Werk oder im Labor zügig durchläuft, entscheidet über Kosten und Qualität. Du liest die Reaktionsgeschwindigkeit direkt aus dem Zeit-Konzentrations-Diagramm ab und berechnest sie.",
  explanation: [
    "Die Reaktionsgeschwindigkeit beschreibt, wie schnell eine Stoffmenge umgesetzt wird. Entscheidend ist die Abnahme der Konzentration pro Zeiteinheit: v = Δc / Δt. Rechnest du mit der Konzentrationsabnahme, bildest du c₁ − c₂ mit c₁ > c₂ und t₂ > t₁; so bleibt die Geschwindigkeit positiv. Die Einheit mol/(L·s) sagt dir, wie viele Mol Edukt pro Liter und pro Sekunde verschwinden. Man sagt auch: Die Reaktionsgeschwindigkeit ist der Stoffmengenverbrauch pro Zeit.",
    "Aus einem Zeit-Konzentrations-Diagramm liest du zwei Punkte ab und bildest den Quotienten Δc / Δt. Diese mittlere Geschwindigkeit gilt nur für das gewählte Zeitfenster. Je länger das Fenster, desto kleiner wird der Wert, weil die Eduktkonzentration abnimmt und die Reaktion dadurch langsamer wird. Die Tangente beschreibt dagegen die momentane Geschwindigkeit an einer Stelle des Diagramms; am Anfang eines Zeitraums ist sie steiler als die Sekante.",
    "Beim Aufbau des Diagramms achtest du auf die Achsen: unten die Zeit in Sekunden (t / s), links die Konzentration in mol/L (c / (mol/L)). Zu kleine Ausschnitte verfälschen das Ergebnis, zu große mitteln über Zeiten mit ganz unterschiedlichen Geschwindigkeiten. Der Verlauf einer Eduktkurve fällt, die Produktkurve steigt, die Kurve eines Katalysators bleibt waagerecht, weil er nicht verbraucht wird.",
  ],
  example:
    "In einer Messlösung sinkt die Konzentration von Wasserstoffperoxid in 40 s von 0,200 mol/L auf 0,128 mol/L. Mit c₁ = 0,200 mol/L und c₂ = 0,128 mol/L gilt Δc = c₁ − c₂ = 0,072 mol/L, Δt = t₂ − t₁ = 40 s. Daraus folgt v̄ = 0,072 mol/L ÷ 40 s = 0,0018 mol/(L·s). Im nächsten Fenster von 40 s bis 80 s sinkt die Konzentration nur noch von 0,128 mol/L auf 0,072 mol/L, also ist die mittlere Geschwindigkeit dort 0,0014 mol/(L·s). Die Reaktion wird langsamer, weil weniger Edukt vorhanden ist.",
  rule:
    "Reaktionsgeschwindigkeit v = Δc / Δt: die Konzentrationsabnahme pro Zeiteinheit. Aus dem Diagramm: zwei Punkte ablesen, Δc = c₁ − c₂ und Δt = t₂ − t₁ bilden und quotieren (t₂ > t₁, c₁ > c₂).",
  terms: [
    ["Reaktionsgeschwindigkeit", "v = Δc / Δt", "Abnahme der Konzentration pro Zeit, Einheit mol/(L·s)"],
    ["Mittlere Geschwindigkeit", "v̄ = (c₁ − c₂) / (t₂ − t₁)", "Sekante; Konzentrationsabnahme mit c₁ > c₂ und t₂ > t₁"],
    ["Momentane Geschwindigkeit", "v = Steigung der Tangente", "Geschwindigkeit an einer Stelle der Kurve"],
  ],
  scenes: [
    [
      "Ablesen",
      "c₁ = 0,200 mol/L bei t₁ = 0 s",
      "40 s vergehen",
      "c₂ = 0,128 mol/L",
      q(
        "Wie groß ist die mittlere Reaktionsgeschwindigkeit in diesem Fenster?",
        "0,0018 mol/(L·s)",
        "0,072 mol/L",
        "0,072 mol/(L·s)",
        "Δc = 0,072 mol/L wird durch Δt = 40 s geteilt.",
        "Teile die Konzentrationsabnahme durch die Zeit.",
      ),
    ],
    [
      "Vergleich",
      "0 s bis 40 s: 0,0018 mol/(L·s)",
      "40 s bis 80 s",
      "0,0014 mol/(L·s)",
      q(
        "Warum ist die mittlere Geschwindigkeit im zweiten Zeitraum kleiner?",
        "Weil die Eduktkonzentration abnimmt und die Reaktion dadurch langsamer wird.",
        "Weil im zweiten Zeitraum mehr Zeit vergangen ist.",
        "Weil sich die Temperatur geändert hat.",
        "Die Geschwindigkeit hängt von der vorhandenen Eduktmenge ab.",
        "Was ändert sich außer der Zeit?",
      ),
    ],
    [
      "Tangente",
      "Sekante über 40 s",
      "Tangentensteigung am Anfang",
      "steiler",
      q(
        "Was bedeutet es, dass die Tangente am Anfang steiler ist als die Sekante?",
        "Die momentane Geschwindigkeit ist dort größer als der Mittelwert über das ganze Fenster.",
        "Die Tangente ist falsch gezeichnet, denn beide müssen gleich sein.",
        "Im weiteren Verlauf läuft die Reaktion schneller.",
        "Zu Beginn ist die Reaktion schneller als im Mittel des Zeitraums.",
        "Vergleiche Anfang und Mittelwert.",
      ),
    ],
  ],
  check: q(
    "Wie bestimmst du die mittlere Reaktionsgeschwindigkeit aus einem Zeit-Konzentrations-Diagramm?",
    "Du liest zwei Punkte ab, bildest Δc und Δt und quotierst: v̄ = Δc / Δt.",
    "Du teilst die Endkonzentration durch die Anfangskonzentration.",
    "Du liest die Steigung der Tangente am Ende des Diagramms ab.",
    "Gesucht ist der Quotient aus Konzentrationsänderung und Zeit.",
    "Welche zwei Größen gehören in den Quotienten?",
  ),
  transfer: [
    q(
      "Ein Diagramm zeigt: nach 2 min ist c = 0,12 mol/L, nach 5 min ist c = 0,05 mol/L. Berechne die mittlere Reaktionsgeschwindigkeit dieses Zeitraums.",
      "0,07 mol/L Abnahme in 180 s, also 3,9 · 10⁻⁴ mol/(L·s).",
      "0,07 mol/L Abnahme in 3 min, also 0,023 mol/(L·min).",
      "0,17 mol/L Abnahme in 180 s, also 9,4 · 10⁻⁴ mol/(L·s).",
      "Erst die Konzentrationsdifferenz bilden, dann die Zeit in Sekunden umrechnen.",
      "Wie viel Sekunden sind 3 min?",
    ),
    q(
      "Die Tangente am Anfang eines Zeitraums hat die Steigung 0,0020 mol/(L·s), die Sekante über die ersten 40 s ergibt 0,0018 mol/(L·s). Was bedeutet die Differenz?",
      "Zu Beginn läuft die Reaktion schneller als im Mittel des Zeitraums, weil die Konzentration abnimmt.",
      "Die Messwerte sind fehlerhaft, denn beide Werte müssten übereinstimmen.",
      "Die Reaktion läuft am Ende des Zeitraums am schnellsten.",
      "Die Tangente beschreibt einen einzelnen Punkt, die Sekante den ganzen Zeitraum.",
      "Vergleiche Anfang und Mittelwert.",
    ),
  ],
  lab: makeLab("geschwindigkeit"),
  practice: reaktionsgeschwindigkeitMittelwert,
});

reactionLesson(GLEICHGEWICHT, {
  id: "reaktionsbedingungen",
  title: "Reaktionsbedingungen und Teilchenmodell",
  why: "Zink löst sich in Salzsäure, im Reagenzglas schneller als im Werk. Du lernst, welche Reaktionsbedingungen die Geschwindigkeit bestimmen und wie das Teilchenmodell das erklärt.",
  explanation: [
    "Wie schnell eine Reaktion abläuft, hängt von den Reaktionsbedingungen ab. Vier Größen sind wichtig: die Konzentration der Edukte, die Temperatur, bei Gasen der Druck und die Oberfläche eines festen Edukts. Jede dieser Größen verändert die Zahl der wirksamen Zusammenstöße pro Sekunde und damit die Reaktionsgeschwindigkeit.",
    "Das Teilchenmodell erklärt das: Eine Reaktion kann nur stattfinden, wenn zwei Teilchen richtig zusammentreffen und dabei genug Energie aufbringen, um die Aktivierungsenergie zu überwinden. Mehr Konzentration bedeutet mehr Teilchen pro Volumen und damit mehr Begegnungen. Höhere Temperatur bedeutet mehr Bewegung und mehr Teilchen mit ausreichender Energie. Größere Oberfläche bedeutet mehr Teilchen des Feststoffes, die reagieren können.",
    "Der Druck wirkt bei Gasen: Höherer Druck bedeutet mehr Moleküle pro Volumen und damit mehr Zusammenstöße. In der Praxis prüfst du diese Zusammenhänge mit Schülerexperimenten, etwa mit Magnesium in Salzsäure, mit Magnesium in verdünnter Essigsäure oder mit Zink in Salzsäure. Du misst die Zeit bis zur Reaktion und vergleichst die Werte. Wer die Versuche plant, arbeitet sicher.",
  ],
  example:
    "Ein Zinkstück mit 20 cm² Oberfläche braucht 45 s, bis es sich in 50 mL Salzsäure mit c = 0,5 mol/L aufgelöst hat. Feineres Zink mit 80 cm² Oberfläche ist nach 12 s verschwunden, das grobe Zinkstück bei doppelter Konzentration (1,0 mol/L) nach 23 s. Das Teilchenmodell erklärt alle drei Beobachtungen: mehr Fläche am Feststoff und mehr Teilchen pro Volumen bedeuten mehr wirksame Zusammenstöße pro Sekunde.",
  rule:
    "Die Reaktionsgeschwindigkeit hängt ab von Konzentration, Temperatur, Druck (bei Gasen) und Oberfläche. Das Teilchenmodell erklärt: mehr wirksame Zusammenstöße pro Sekunde bedeutet höhere Geschwindigkeit.",
  terms: [
    ["Reaktionsbedingungen", "Konzentration · Temperatur · Druck · Oberfläche", "bestimmen die Zahl der wirksamen Zusammenstöße"],
    ["Aktivierungsenergie", "E<sub>A</sub>", "Energie, die ein Zusammenstoß aufbringen muss"],
    ["Wirksamer Zusammenstoß", "Teilchen treffen richtig und überwinden E<sub>A</sub>", "Voraussetzung jeder Reaktion"],
  ],
  scenes: [
    [
      "Konzentration",
      "Zink + 0,5 mol/L Salzsäure",
      "Konzentration verdoppeln",
      "Reaktion läuft schneller",
      q(
        "Warum läuft die Reaktion mit der doppelten Konzentration schneller?",
        "Es liegen mehr Eduktteilchen pro Volumen vor, also gibt es mehr wirksame Zusammenstöße.",
        "Die Teilchen bewegen sich bei höherer Konzentration schneller.",
        "Die Aktivierungsenergie sinkt mit steigender Konzentration.",
        "Das Teilchenmodell zählt Begegnungen, nicht Geschwindigkeiten.",
        "Was ändert sich am Teilchenmodell?",
      ),
    ],
    [
      "Temperatur",
      "Zink + Salzsäure bei 20 °C",
      "auf 40 °C erwärmen",
      "Reaktion läuft schneller",
      q(
        "Was bewirkt die höhere Temperatur im Teilchenmodell?",
        "Die Teilchen bewegen sich schneller, mehr Zusammenstöße überwinden die Aktivierungsenergie.",
        "Die Teilchen werden größer und treffen häufiger.",
        "Die Eduktkonzentration steigt durch das Erwärmen.",
        "Energie ist nötig, damit die Barriere überwunden wird.",
        "Wofür brauchen die Teilchen die Energie?",
      ),
    ],
    [
      "Oberfläche",
      "großes Zinkstück",
      "zu Pulver zerkleinern",
      "Reaktion läuft schneller",
      q(
        "Warum wirkt feines Pulver schneller als ein großes Stück?",
        "Es bietet eine größere Oberfläche, an der mehr Teilchen gleichzeitig reagieren können.",
        "Die Teilchen des Pulvers sind leichter.",
        "Im Pulver ist die Eduktkonzentration höher.",
        "Entscheidend ist die Fläche, an der Edukt und Säure zusammentreffen.",
        "Wo treffen die Teilchen aufeinander?",
      ),
    ],
  ],
  check: q(
    "Welche Reaktionsbedingung ändert sich, wenn du ein festes Edukt zerkleinernst?",
    "Die Oberfläche: sie wird größer, dadurch steigt die Zahl der wirksamen Zusammenstöße.",
    "Die Temperatur, weil beim Zerkleinern Wärme frei wird.",
    "Der Druck, weil feinere Teilchen leichter sind.",
    "Die Konzentration des gelösten Edukts bleibt gleich, die Oberfläche wächst.",
    "Welche Größe ist beim Feststoff entscheidend?",
  ),
  transfer: [
    q(
      "Eine Schülerexperiment-Gruppe vergleicht die Reaktion von Zink in Salzsäure bei 20 °C und bei 50 °C. Welche Beobachtung stützt die Erklärung aus dem Teilchenmodell?",
      "Bei 50 °C entsteht in der Minute mehr Wasserstoff.",
      "Bei 50 °C entsteht in der Minute weniger Wasserstoff, weil die Teilchen seltener zusammenstoßen.",
      "Bei 50 °C setzt die Wasserstoffentwicklung deutlich später ein.",
      "Höhere Temperatur liefert mehr wirksame Zusammenstöße pro Sekunde, deshalb entsteht in der Minute mehr Wasserstoff.",
      "Woran misst du, ob die Reaktion schneller läuft?",
      ),
    q(
      "Ein Schüler behauptet: Die Reaktion läuft schneller, weil die Teilchen bei höherer Temperatur schneller fliegen. Triffst du seine Aussage?",
      "Nur teilweise: schneller bewegen sich die Teilchen, entscheidend ist aber, dass mehr Stöße genug Energie haben.",
      "Ja, die schnelleren Teilchen treffen häufiger zusammen, das erklärt alles.",
      "Nein, die Teilchen bewegen sich gar nicht schneller.",
      "Die Temperatur ändert die Bewegung, entscheidend ist aber die Aktivierungsenergie.",
      "Was entscheidet über den Erfolg eines Zusammenstoßes?",
    ),
  ],
  lab: makeLab("kollisionen"),
  practice: reaktionsbedingungenKonzentration,
});

reactionLesson(GLEICHGEWICHT, {
  id: "katalysator",
  title: "Katalysatoren: Wirkungsweise und Einsatz",
  why: "Im Abgas deines Autos stecken giftige Stoffe, im Katalysator werden sie umgewandelt. Du erklärst, wie ein Katalysator wirkt, und beurteilst seinen Einsatz in Kraftfahrzeugen.",
  explanation: [
    "Ein Katalysator beschleunigt eine Reaktion, ohne selbst verbraucht zu werden. Er öffnet einen anderen Reaktionsweg, auf dem die Teilchen weniger Energie aufbringen müssen: Die Aktivierungsenergie sinkt. Im Energiediagramm liegt die Barriere mit Katalysator niedriger als ohne Katalysator, die Niveaus von Edukten und Produkten bleiben aber gleich.",
    "Auf der Teilchenebene geht der Katalysator mit den Edukten eine kurze Zwischenreaktion ein und liefert sie danach verändert zurück. Er ist also Reaktionspartner, liegt am Ende aber unverändert vor. Weil die Barriere niedriger ist, gelingt mehr Zusammenstößen die Umsetzung, und die Reaktion läuft schneller. Eine Reaktion, die ohne Katalysator praktisch nicht abläuft, kann dadurch erst möglich werden.",
    "Im Alltag arbeiten Katalysatoren in vielen Geräten: Der Abgaskatalysator eines Kraftfahrzeugs wandelt Schadstoffe in weniger schädliche Stoffe um, in der Brennstoffzelle wird Wasserstoff an Edelmetallen zu Wasser umgesetzt und dabei Strom erzeugt, statt direkt verbrannt zu werden. Ob ein Einsatz sinnvoll ist, hängt von Kosten, Haltbarkeit und Umweltbilanz ab. Für eine belastbare Bewertung brauchst du aktuelle Zahlen aus dem Unterricht oder aus amtlichen Quellen; ohne diese Daten bleibt die Abwägung eine qualitative.",
  ],
  example:
    "Ohne Katalysator liegt die Aktivierungsenergie einer Reaktion bei 60 kJ/mol, mit Katalysator bei 30 kJ/mol. Bei 80 °C ist die Reaktion mit Katalysator rund 2,7 · 10⁴-mal so schnell. Das Energiediagramm zeigt die abgesenkte Barriere; die Produkte liegen trotzdem auf demselben Energieniveau wie ohne Katalysator, denn ein Katalysator verändert die Reaktion nicht, er beschleunigt sie nur.",
  rule:
    "Ein Katalysator senkt die Aktivierungsenergie, beschleunigt die Reaktion und liegt danach unverändert vor. Er verändert weder die Produkte noch die Enthalpie der Reaktion.",
  terms: [
    ["Katalysator", "senkt E<sub>A</sub>", "anderer Reaktionsweg, wird nicht verbraucht"],
    ["Aktivierungsenergie", "E<sub>A</sub>", "Energiebarriere des Reaktionswegs"],
    ["Abgaskatalysator", "Platin · Palladium · Rhodium", "wandelt Schadstoffe im Abgas um"],
  ],
  scenes: [
    [
      "Teilchenebene",
      "Edukte + Katalysator",
      "Zwischenreaktion",
      "Produkte + Katalysator",
      q(
        "Was gilt für den Katalysator am Ende der Reaktion?",
        "Er liegt unverändert vor, weil er nur den Reaktionsweg bereitstellt.",
        "Er wird zu einem Produkt und verschwindet.",
        "Er wird verbraucht und muss nachgefüllt werden.",
        "Der Katalysator kehrt nach der Zwischenreaktion in seiner Ausgangsform zurück.",
        "Vergleiche Edukte und Produkte der Gesamtbilanz.",
      ),
    ],
    [
      "Energiediagramm",
      "Barriere 60 kJ/mol",
      "Katalysator",
      "Barriere 30 kJ/mol",
      q(
        "Was bedeutet die abgesenkte Barriere für die Geschwindigkeit?",
        "Mehr Zusammenstöße überwinden die Barriere, die Reaktion läuft schneller.",
        "Die Reaktion läuft schneller, weil mehr Produkte entstehen.",
        "Nichts, die Barriere ist für die Geschwindigkeit ohne Bedeutung.",
        "Die Aktivierungsenergie bestimmt, wie viele Zusammenstöße erfolgreich sind.",
        "Worüber entscheidet die Aktivierungsenergie?",
      ),
    ],
    [
      "Kraftfahrzeug",
      "Abgaskatalysator im Fahrzeug",
      "Schadstoffe im Abgas",
      "weniger schädliche Stoffe",
      q(
        "Welchen Nutzen bringt der Abgaskatalysator im Kraftfahrzeug?",
        "Er wandelt Schadstoffe in weniger schädliche Stoffe um und senkt damit die Schadstoffbelastung.",
        "Er erhöht die Leistung des Motors, weil er mehr Sauerstoff liefert.",
        "Er verkleinert den Auspuff, weil dort weniger Stoffe entstehen.",
        "Der Katalysator sitzt im Abgasstrang und wandelt dort Schadstoffe in weniger schädliche Stoffe um; in der Brennkammer wirkt er nicht.",
        "Was ist die Aufgabe dieses Katalysators im Auspuff?",
      ),
    ],
  ],
  check: q(
    "Was unterscheidet einen Katalysator von einem Edukt?",
    "Der Katalysator liegt nach der Reaktion unverändert vor, das Edukt wird umgesetzt.",
    "Der Katalysator wird verbraucht, das Edukt bleibt übrig.",
    "Beide werden vollständig zu Produkten umgesetzt.",
    "Der Katalysator senkt nur die Temperatur, das Edukt reagiert gar nicht.",
    "Vergleiche die Stoffbilanz von Katalysator und Edukt.",
  ),
  transfer: [
    q(
      "Eine Reaktion hat ohne Katalysator eine Aktivierungsenergie von 80 kJ/mol, mit Katalysator 20 kJ/mol. Wie beurteilst du den Einsatz?",
      "Der Katalysator senkt die Barriere deutlich; ob der Einsatz ökologisch sinnvoll ist, hängt zusätzlich von Kosten, Haltbarkeit und Umweltbilanz ab.",
      "Der Katalysator ist damit ökologisch eindeutig empfehlenswert.",
      "Der Katalysator bringt nichts, weil er nur die Temperatur erhöht.",
      "Ein Katalysator senkt die Barriere, mehr lässt sich aus dem Energiediagramm nicht ablesen.",
      "Welche Größen brauchst du zusätzlich für eine ökologische Bewertung?",
    ),
    q(
      "Ein Hersteller wirbt mit einem Katalysator für die Abgasreinigung. Welche Angabe wäre für eine fachliche Beurteilung nötig?",
      "Aktuelle Messdaten zu den Schadstoffen im Abgas vor und nach der Reinigung.",
      "Die Farbe des Katalysators.",
      "Der Preis des Katalysators allein.",
      "Die Anzahl der Zylinder des Motors.",
      "Was musst du an einer Behauptung prüfen, bevor du sie übernimmst?",
    ),
  ],
  lab: makeLab("katalysator"),
});

reactionLesson(GLEICHGEWICHT, {
  id: "chemisches-gleichgewicht",
  title: "Chemisches Gleichgewicht: statisch oder dynamisch?",
  why: "Bei der Ammoniakbildung entsteht nie das ganze Stickstoffgas, und trotzdem hört die Reaktion nicht auf. Du deutest das Gleichgewicht auf Stoff- und auf Teilchenebene.",
  explanation: [
    "Nicht jede Reaktion läuft vollständig ab. Bei einer umkehrbaren Reaktion, etwa der Ammoniakbildung aus Stickstoff und Wasserstoff, stellt sich ein Zustand ein, in dem Hin- und Rückreaktion gleich schnell laufen: das chemische Gleichgewicht. Auf der Stoffebene sieht dieser Zustand statisch aus, denn die Konzentrationen der Edukte und Produkte ändern sich nicht mehr.",
    "Auf der Teilchenebene ist derselbe Zustand dynamisch: Die Teilchen reagieren weiter, nur eben gleich viele in beide Richtungen. Es werden laufend Moleküle umgesetzt, ohne dass sich die Zusammensetzung ändert. Merke dir: statisch auf der Stoffebene, dynamisch auf der Teilchenebene.",
    "Störst du das Gleichgewicht, reagiert das System: Du gibst ein Edukt zu, entfernst ein Produkt oder änderst die Temperatur. Das System stellt sich neu ein und erreicht ein neues Gleichgewicht, in dem wiederum Hin- und Rückreaktion gleich schnell laufen. Welche Seite dabei stärker wird, verrät das Massenwirkungsgesetz in der nächsten Lektion.",
  ],
  example:
    "In einem Modell reagieren A und B zu C und D. Zu Beginn sind je 20 Teilchen A und B vorhanden und keine Produkte. Nach 120 s stehen rund 7 Teilchen A und rund 13 Teilchen C im Gefäß, und die Zahlen ändern sich nicht mehr. Auf der Stoffebene siehst du einen Endzustand, auf der Teilchenebene laufen weiterhin A + B → C + D und C + D → A + B nebeneinander ab.",
  rule:
    "Im Gleichgewicht laufen Hin- und Rückreaktion gleich schnell: statisch auf der Stoffebene, dynamisch auf der Teilchenebene. Nach einer Störung stellt sich ein neues Gleichgewicht ein.",
  terms: [
    ["Chemisches Gleichgewicht", "Hinreaktion = Rückreaktion", "auf der Teilchenebene dynamisch"],
    ["Umkehrbare Reaktion", "A + B ⇌ C + D", "Doppelpfeil: beide Richtungen laufen"],
    ["Gleichgewichtszustand", "Konzentrationen konstant", "Zusammensetzung bleibt gleich"],
  ],
  scenes: [
    [
      "Stoffebene",
      "c(A) = 0,50 mol/L",
      "Reaktion läuft weiter",
      "c(A) = 0,50 mol/L",
      q(
        "Was beobachtest du auf der Stoffebene im Gleichgewicht?",
        "Die Konzentrationen bleiben konstant, obwohl die Reaktion weiterläuft.",
        "Die Konzentrationen nehmen stetig ab, die Reaktion läuft also unbegrenzt weiter.",
        "Die Konzentrationen schwanken dauernd um einen festen Wert.",
        "Auf der Stoffebene erscheint der Zustand statisch.",
        "Was bedeutet die konstante Konzentration?",
      ),
    ],
    [
      "Teilchenebene",
      "A + B → C + D",
      "gleichzeitig",
      "C + D → A + B",
      q(
        "Warum nennt man das Gleichgewicht dynamisch?",
        "Weil beide Reaktionen weiterlaufen und laufend Teilchen umgesetzt werden.",
        "Weil sich die Teilchenzahlen ständig stark ändern.",
        "Weil die Teilchen sich schnell bewegen.",
        "Dynamisch heißt: Die Teilchen bewegen sich, die Zusammensetzung bleibt gleich.",
        "Woran siehst du im Teilchenbild, dass etwas weiterläuft?",
      ),
    ],
    [
      "Störung",
      "Gleichgewicht eingestellt",
      "Produkt C wird zugegeben",
      "neues Gleichgewicht",
      q(
        "Was passiert nach der Zugabe von Produkt C?",
        "Die Rückreaktion läuft stärker, bis wieder ein Gleichgewicht erreicht ist.",
        "Die Reaktion bleibt stehen, weil das Gleichgewicht unveränderlich ist.",
        "Es entsteht noch mehr Produkt C, bis nichts mehr reagiert.",
        "Nach der Störung läuft die Hinreaktion allein weiter.",
        "Welche Richtung wird nach der Zugabe von Produkt begünstigt?",
      ),
    ],
  ],
  check: q(
    "Wie unterscheidest du den statischen Zustand auf der Stoffebene vom dynamischen auf der Teilchenebene?",
    "Auf der Stoffebene bleiben die Konzentrationen gleich, auf der Teilchenebene laufen beide Reaktionen weiter.",
    "Auf der Stoffebene laufen die Reaktionen weiter, auf der Teilchenebene sind die Konzentrationen gleich.",
    "Beide Ebenen sind statisch, es ändert sich nichts.",
    "Auf der Teilchenebene verschwinden die Teilchen, auf der Stoffebene bleiben sie.",
    "Was ist jeweils gleich, was ist jeweils in Bewegung?",
  ),
  transfer: [
    q(
      "In einem Modell stehen nach 120 s rund 7 A-Teilchen und rund 13 C-Teilchen im Gefäß. Der Lernende sagt: Die Reaktion ist zu Ende. Triffst du diese Aussage?",
      "Nein: Im Gleichgewicht laufen Hin- und Rückreaktion weiter, nur die Zusammensetzung bleibt gleich.",
      "Ja, weil keine Eduktteilchen mehr vorhanden sind.",
      "Ja, weil die Teilchenzahlen sich nicht mehr ändern.",
      "Die Zahlen bleiben gleich, die Reaktionen laufen aber weiter.",
      "Woran erkennst du das Gleichgewicht im Modell?",
    ),
    q(
      "Du entfernst einen Teil des Produkts aus dem Reaktionsgefäß. Was erwartest du?",
      "Die Hinreaktion läuft stärker, es entsteht wieder mehr Produkt, bis das Gleichgewicht eingestellt ist.",
      "Die Reaktion bleibt stehen, weil sich die Zusammensetzung nicht mehr ändern darf.",
      "Es entsteht weniger Produkt, weil das Gleichgewicht erhalten bleiben soll.",
      "Nach dem Entziehen eines Produkts entsteht kein neues Gleichgewicht.",
      "In welche Richtung wirkt die Störung auf das Gleichgewicht?",
    ),
  ],
  lab: makeLab("gleichgewicht"),
});

reactionLesson(GLEICHGEWICHT, {
  id: "massenwirkungsgesetz",
  title: "Massenwirkungsgesetz und Gleichgewichtskonstante",
  why: "Damit du im Labor die richtige Menge Edukt einsetzt, musst du wissen, wo das Gleichgewicht liegt. Das Massenwirkungsgesetz gibt dir genau diese Information.",
  explanation: [
    "Für jede umkehrbare Reaktion gibt es eine Gleichgewichtskonstante K<sub>c</sub>, die nur von der Temperatur abhängt. Ihr Wert ist der Quotient aus den Konzentrationen der Produkte und der Edukte im Gleichgewicht. Für A + B ⇌ C + D gilt K<sub>c</sub> = (c(C) · c(D)) / (c(A) · c(B)); die Exponenten entsprechen den stöchiometrischen Koeffizienten in der Reaktionsgleichung.",
    "Der Wert von K<sub>c</sub> verrät, wo das Gleichgewicht liegt. Ein großes K<sub>c</sub> bedeutet, dass die Produkte bevorzugt werden und das Gleichgewicht rechts liegt. Ein kleines K<sub>c</sub> bedeutet, dass die Edukte bevorzugt werden. Bei K<sub>c</sub> = 1 sind beide Seiten gleich stark beteiligt. Wichtig: K<sub>c</sub> selbst ändert sich bei einer Störung nicht, verschoben wird die Zusammensetzung.",
    "Veränderst du die Konzentration eines Edukts oder Produkts, verschiebt sich das Gleichgewicht: Das System wandert so, dass die Störung verringert wird, das Prinzip von Le Châtelier. Wird ein Edukt zugegeben, läuft die Hinreaktion schneller, bis K<sub>c</sub> wieder gilt. Die Temperatur wirkt anders: Sie verändert K<sub>c</sub> selbst, weil die Gleichgewichtskonstante temperaturabhängig ist.",
  ],
  example:
    "Im Gleichgewicht gelten c(A) = 0,20 mol/L, c(B) = 0,30 mol/L, c(C) = 0,12 mol/L und c(D) = 0,24 mol/L. K<sub>c</sub> = (0,12 mol/L · 0,24 mol/L) / (0,20 mol/L · 0,30 mol/L) = 0,0288 / 0,060 = 0,48. Da K<sub>c</sub> kleiner als 1 ist, liegen die Edukte im Gleichgewicht bevorzugt vor. Bei einer Verdopplung von c(A) wandert das Gleichgewicht nach rechts, K<sub>c</sub> bleibt aber 0,48.",
  rule:
    "K<sub>c</sub> = (c(Produkte)ⁿ) / (c(Edukte)ᵐ) im Gleichgewicht; K<sub>c</sub> hängt nur von der Temperatur ab. Änderst du Konzentrationen, verschiebt sich das Gleichgewicht, K<sub>c</sub> bleibt gleich.",
  terms: [
    ["Massenwirkungsgesetz", "K<sub>c</sub> = ∏ c(Produkte)ⁿ / ∏ c(Edukte)ᵐ", "gilt im Gleichgewicht"],
    ["Gleichgewichtskonstante", "K<sub>c</sub> > 1: rechts · K<sub>c</sub> < 1: links", "nur temperaturabhängig"],
    ["Prinzip von Le Châtelier", "Störung wirkt gegen die Störung", "das System verringert sie"],
  ],
  scenes: [
    [
      "Berechnung",
      "c(A), c(B), c(C), c(D)",
      "MWG anwenden",
      "K<sub>c</sub> = 0,48",
      q(
        "Wie berechnest du die Gleichgewichtskonstante für A + B ⇌ C + D?",
        "Du bildest den Quotienten (c(C) · c(D)) / (c(A) · c(B)).",
        "Du teilst c(A) durch c(C) und c(B) durch c(D).",
        "Du addierst alle vier Konzentrationen.",
        "Produktkonzentrationen im Zähler, Eduktkonzentrationen im Nenner.",
        "Welche Konzentrationen gehören in den Zähler?",
      ),
    ],
    [
      "Störung",
      "Edukt A wird zugegeben",
      "Hinreaktion läuft stärker",
      "neue Gleichgewichtslage",
      q(
        "Was ändert sich beim Zugeben von Edukt A?",
        "Die Gleichgewichtslage verschiebt sich zum Produkt, K<sub>c</sub> bleibt unverändert.",
        "K<sub>c</sub> wird größer, weil mehr Edukt vorhanden ist.",
        "Weder die Zusammensetzung noch K<sub>c</sub> ändern sich.",
        "Die Zugabe von Edukt A wird durch eine stärkere Hinreaktion ausgeglichen, K<sub>c</sub> bleibt gleich.",
        "Was bleibt bei einer Störung der Konzentration gleich?",
      ),
    ],
    [
      "Temperatur",
      "Temperatur wird erhöht",
      "K<sub>c</sub> ändert sich",
      "neue Gleichgewichtslage",
      q(
        "Warum ist die Temperatur bei der Störung etwas Besonderes?",
        "Weil sie als einzige Größe K<sub>c</sub> selbst verändert und damit die Gleichgewichtslage verschiebt.",
        "Weil sie nur die Rührgeschwindigkeit erhöht.",
        "Weil sie die Konzentrationen ohne Wirkung auf K<sub>c</sub> verändert.",
        "Die Temperatur wirkt auf K<sub>c</sub>, alle anderen Größen nicht.",
        "Welche Größe steckt in K<sub>c</sub> selbst?",
      ),
    ],
  ],
  check: q(
    "Du verdoppelst die Konzentration eines Edukts im Gleichgewicht. Was passiert mit K<sub>c</sub>?",
    "K<sub>c</sub> bleibt gleich, nur die Gleichgewichtslage verschiebt sich.",
    "K<sub>c</sub> verdoppelt sich, weil sich der Quotient im Zähler nicht ändert.",
    "K<sub>c</sub> wird halb so groß.",
    "K<sub>c</sub> ist eine reine Temperaturgröße und bleibt unverändert.",
    "Wovon hängt K<sub>c</sub> ausschließlich ab?",
  ),
  transfer: [
    q(
      "Für eine Reaktion A + B ⇌ C + D gelten im Gleichgewicht c(A) = 0,20 mol/L, c(B) = 0,30 mol/L, c(C) = 0,12 mol/L und c(D) = 0,24 mol/L. Berechne K<sub>c</sub> und begründe, auf welcher Seite das Gleichgewicht liegt.",
      "K<sub>c</sub> = 0,48; da K<sub>c</sub> kleiner als 1 ist, liegen die Edukte bevorzugt vor.",
      "K<sub>c</sub> = 0,48; da K<sub>c</sub> kleiner als 1 ist, liegen die Produkte bevorzugt vor.",
      "K<sub>c</sub> = 2,08; da K<sub>c</sub> größer als 1 ist, liegen die Produkte bevorzugt vor.",
      "Produkte in den Zähler, Edukte in den Nenner, dann die Lage aus dem Vergleich mit 1.",
      "Wie deutest du einen K<sub>c</sub>-Wert unter 1?",
    ),
    q(
      "In einem Modell wird einem Gleichgewicht Produkt entzogen. Welche Aussage beschreibt den Verlauf richtig?",
      "Es entsteht wieder mehr Produkt, bis K<sub>c</sub> wieder gilt; die Gleichgewichtslage verschiebt sich.",
      "Es entsteht kein weiteres Produkt, weil K<sub>c</sub> unverändert bleibt.",
      "Der Wert von K<sub>c</sub> sinkt, damit das Gleichgewicht erhalten bleibt.",
      "Die Rückreaktion läuft stärker an, bis die Edukte verbraucht sind.",
      "Wogegen richtet sich das System nach dem Eingriff?",
    ),
  ],
  practice: massenwirkungsgesetzKonstante,
});

reactionLesson(GLEICHGEWICHT, {
  id: "saeure-base-gleichgewichte",
  title: "Säure-Base-Gleichgewichte und Säurekonstante",
  why: "Warum ist Essig schwächer als Salzsäure, obwohl beide Säuren sind? Du leitest aus dem Massenwirkungsgesetz die Säurekonstante her und verstehst damit die Stärke einer Säure.",
  explanation: [
    "Säure-Base-Reaktionen sind umkehrbare Protonenübergänge, also Gleichgewichtsreaktionen. Für die Säure HA in Wasser gilt HA + H₂O ⇌ H₃O⁺ + A⁻. Nach dem Massenwirkungsgesetz ist die Säuredissoziationskonstante K<sub>S</sub> = (c(H₃O⁺) · c(A⁻)) / c(HA). Das Donator-Akzeptor-Konzept steckt darin: HA ist der Protonendonator, H₂O der Protonenakzeptor.",
    "Wie stark eine Säure ist, zeigt ihr pK<sub>S</sub>-Wert: pK<sub>S</sub> = −lg(K<sub>S</sub>). Je kleiner der pK<sub>S</sub>-Wert, desto stärker ist die Säure. Bei starken Säuren wie der Salzsäure ist K<sub>S</sub> sehr groß und der pK<sub>S</sub>-Wert sehr klein; bei der Essigsäure mit pK<sub>S</sub> = 4,76 ist K<sub>S</sub> klein. Für die korrespondierende Base gilt pK<sub>S</sub> + pK<sub>B</sub> = 14, also K<sub>S</sub> · K<sub>B</sub> = K<sub>W</sub> = 10⁻¹⁴ mol²/L².",
    "Dieselbe Rechnung funktioniert für Basen: Für NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ ist K<sub>B</sub> = (c(NH₄⁺) · c(OH⁻)) / c(NH₃). Säure und Base sind dabei nicht starr getrennt: Wasser ist gegenüber NH₃ eine Säure und gegenüber HCl eine Base. Man spricht deshalb von korrespondierenden Säure-Base-Paaren, die sich um genau ein Proton unterscheiden.",
  ],
  example:
    "In einer 0,10 mol/L Essigsäurelösung misst du c(H₃O⁺) = 1,31 · 10⁻³ mol/L. Im Gleichgewicht gilt c(A⁻) = c(H₃O⁺), und von der Essigsäure bleiben 0,10 − 0,0013 = 0,0987 mol/L undissoziiert. Daraus folgt K<sub>S</sub> = (1,31 · 10⁻³ mol/L)² / 0,0987 mol/L = 1,74 · 10⁻⁵ mol/L. Der pK<sub>S</sub>-Wert ist 4,76, der pK<sub>B</sub>-Wert des Acetat-Ions ist 14 − 4,76 = 9,24.",
  rule:
    "K<sub>S</sub> = (c(H₃O⁺) · c(A⁻)) / c(HA) und pK<sub>S</sub> = −lg(K<sub>S</sub>). Für ein korrespondierendes Paar gilt pK<sub>S</sub> + pK<sub>B</sub> = 14 und K<sub>S</sub> · K<sub>B</sub> = K<sub>W</sub>.",
  terms: [
    ["Säuredissoziationskonstante", "K<sub>S</sub> = c(H₃O⁺) · c(A⁻) / c(HA)", "Maß für die Stärke der Säure"],
    ["pK<sub>S</sub>-Wert", "pK<sub>S</sub> = −lg(K<sub>S</sub>)", "kleiner Wert bedeutet starke Säure"],
    ["Basenkonstante", "K<sub>B</sub> = c(NH₄⁺) · c(OH⁻) / c(NH₃)", "Maß für die Stärke der Base"],
  ],
  scenes: [
    [
      "Donator-Akzeptor",
      "HA + H₂O",
      "Protonenübergang",
      "H₃O⁺ + A⁻",
      q(
        "Welche Rolle spielt Wasser in dieser Reaktion?",
        "Es nimmt ein Proton auf und wirkt als Protonenakzeptor, also als Base.",
        "Es gibt ein Proton ab und wirkt als Säure.",
        "Es reagiert nicht, weil es im Überschuss vorliegt.",
        "Gegenüber HA ist Wasser der Akzeptor des Protons.",
        "Wer nimmt hier das Proton auf?",
      ),
    ],
    [
      "Herleitung",
      "MWG für HA + H₂O ⇌ H₃O⁺ + A⁻",
      "Wasser kürzt sich heraus",
      "K<sub>S</sub> = c(H₃O⁺) · c(A⁻) / c(HA)",
      q(
        "Warum steht das Wasser nicht im Ausdruck für K<sub>S</sub>?",
        "Weil es als Lösungsmittel in nahezu unveränderter Konzentration vorliegt und damit aus dem Quotienten gekürzt wird.",
        "Weil Wasser keine chemische Verbindung ist.",
        "Weil die Konstante des Wassers in K<sub>S</sub> steckt.",
        "Das Lösungsmittel kürzt sich im Massenwirkungsgesetz heraus.",
        "Was gilt für die Konzentration des Lösungsmittels?",
      ),
    ],
    [
      "K<sub>S</sub> und K<sub>B</sub>",
      "pK<sub>S</sub> = 4,76",
      "pK<sub>S</sub> + pK<sub>B</sub> = 14",
      "pK<sub>B</sub> = 9,24",
      q(
        "Wie erhältst du den pK<sub>B</sub>-Wert des Acetat-Ions?",
        "Du bildest 14 − pK<sub>S</sub> = 14 − 4,76 = 9,24.",
        "Du bildest pK<sub>S</sub> + 14 = 18,76.",
        "Du bildest das Produkt aus K<sub>S</sub> und K<sub>B</sub>.",
        "Für ein korrespondierendes Paar ergänzen sich die pK-Werte zu 14.",
        "Welche Beziehung gilt für korrespondierende Paare?",
      ),
    ],
  ],
  check: q(
    "Wie kannst du die Stärke zweier Säuren vergleichen, ohne die Konzentration zu messen?",
    "Du vergleichst die pK<sub>S</sub>-Werte: Je kleiner der pK<sub>S</sub>-Wert, desto stärker ist die Säure.",
        "Du vergleichst die molaren Massen der Säuren.",
    "Du vergleichst die Farben der Lösungen.",
    "Der pK<sub>S</sub>-Wert ist das logarithmische Maß der Säurestärke.",
    "Welche Zahl steht für die Stärke?",
  ),
  transfer: [
    q(
      "In einer 0,20 mol/L Lösung einer Säure HA misst du c(H₃O⁺) = 1,0 · 10⁻³ mol/L. Berechne pK<sub>S</sub> und den pK<sub>B</sub>-Wert der korrespondierenden Base.",
      "K<sub>S</sub> = 5,0 · 10⁻⁶ mol/L, pK<sub>S</sub> = 5,30, pK<sub>B</sub> = 8,70.",
      "K<sub>S</sub> = 1,0 · 10⁻⁵ mol/L, pK<sub>S</sub> = 5,00, pK<sub>B</sub> = 9,00.",
      "K<sub>S</sub> = 5,0 · 10⁻⁶ mol/L, pK<sub>S</sub> = 5,30, pK<sub>B</sub> = 19,30.",
      "Aus den Konzentrationen K<sub>S</sub> bilden: c(HA) = 0,20 − 0,0010 = 0,199 mol/L, K<sub>S</sub> = 5,0 · 10⁻⁶ mol/L; dann pK<sub>S</sub> = −lg(K<sub>S</sub>) = 5,30 und pK<sub>B</sub> = 14 − pK<sub>S</sub> = 8,70.",
      "Wie hängen K<sub>S</sub> und die Konzentrationen zusammen?",
    ),
    q(
      "Welche Aussage trifft auf ein korrespondierendes Säure-Base-Paar zu?",
      "Es unterscheidet sich um genau ein Proton, und für das Paar gilt K<sub>S</sub> · K<sub>B</sub> = K<sub>W</sub>.",
      "Es unterscheidet sich um genau ein Elektron, und beide Konstanten sind gleich groß.",
      "Es besteht aus zwei neutralen Teilchen ohne Protonenübergang.",
      "Korrespondierende Paare unterscheiden sich um ein Proton; ihr Konstantenprodukt ist K<sub>W</sub>.",
      "Worin unterscheiden sich die beiden Partner?",
    ),
  ],
  practice: saeurekonstanteAusMwg,
});

reactionLesson(GLEICHGEWICHT, {
  id: "saeurestaerke-alltagsprodukte",
  title: "Säurestärke und ätzende Wirkung im Alltag",
  why: "Zwischen Essig und Salzsäure liegen Welten, obwohl beide sauer schmecken. Du vergleichst Säurestärken und beurteilst, wie ätzend ein Alltagsprodukt wirkt.",
  explanation: [
    "Ob ein Produkt ätzend ist, hängt an der Säurestärke und an der Konzentration. Die Säurestärke verrät der pK<sub>S</sub>-Wert, die Konzentration die Stoffmenge pro Liter. Aus beidem folgt die Oxoniumkonzentration und damit der pH-Wert. Je höher die Oxoniumkonzentration, desto stärker greift die Lösung Gewebe an.",
    "Zwei Lösungen mit derselben Konzentration können ganz unterschiedlich wirken: 0,10 mol/L Salzsäure hat den pH-Wert 1, 0,10 mol/L Essigsäure dagegen pH 2,88. Die Essigsäure dissoziiert nur teilweise, die Salzsäure vollständig. Bei 0,10 mol/L Kohlensäure liegt der pH-Wert bei 3,68, bei 0,10 mol/L Natronlauge bei 13.",
    "Für die Beurteilung eines Produkts arbeitest du mit dem Produkt selbst: Du schätzt den pH-Wert mit Universalindikator oder misst ihn mit pH-Papier bzw. pH-Messgerät und vergleichst ihn mit einer gleich konzentrierten Referenzlösung. Zwei Regeln sind wichtig: Nie unverdünnt an Materialien testen und Augenschutz tragen. Starke Säuren und starke Basen greifen auch kurzfristig Gewebe an; die ätzende Wirkung ist eine Eigenschaft der Lösung, nicht nur des Stoffes.",
  ],
  example:
    "Zwei Entkalker enthalten je 0,10 mol/L Säure. Entkalker A hat pK<sub>S</sub> = 4,76, Entkalker B hat pK<sub>S</sub> = 3,75. Aus dem Massenwirkungsgesetz folgen c(H₃O⁺) = 1,31 · 10⁻³ mol/L (pH 2,88) und 4,13 · 10⁻³ mol/L (pH 2,38). Entkalker B ist damit stärker ätzend, obwohl beide gleich konzentriert sind.",
  rule:
    "Die ätzende Wirkung beurteilst du über pH-Wert und Oxoniumkonzentration: starke Säuren (kleiner pK<sub>S</sub>) und hohe Konzentrationen erzeugen mehr H₃O⁺-Ionen.",
  terms: [
    ["Säurestärke", "pK<sub>S</sub> = −lg(K<sub>S</sub>)", "kleiner pK<sub>S</sub>-Wert bedeutet starke Säure"],
    ["Ätzende Wirkung", "pH-Wert", "niedriger pH-Wert bedeutet stärkere Wirkung"],
    ["Vergleichsprobe", "gleiche Konzentration", "nur die Stärke der Säure unterscheidet sich"],
  ],
  scenes: [
    [
      "Essig und Salzsäure",
      "0,10 mol/L Essigsäure: pH 2,88",
      "0,10 mol/L Salzsäure",
      "pH 1, stärker ätzend",
      q(
        "Welche der beiden Lösungen ist stärker ätzend und warum?",
        "Die Salzsäure, weil sie mehr Oxonium-Ionen enthält und deshalb den niedrigeren pH-Wert hat.",
        "Die Essigsäure, weil sie mehr undissoziierte Säuremoleküle enthält.",
        "Beide wirken gleich, weil die Konzentrationen gleich sind.",
        "Entscheidend ist die Oxoniumkonzentration, also der pH-Wert.",
        "Welche Größe bestimmt die Schädigung von Gewebe?",
      ),
    ],
    [
      "Stärke vergleichen",
      "Säure mit pK<sub>S</sub> = 6,35",
      "Säure mit pK<sub>S</sub> = 4,76",
      "die Säure mit pK<sub>S</sub> 4,76 ist stärker",
      q(
        "Welche der beiden Säuren ist stärker?",
        "Die Säure mit pK<sub>S</sub> = 4,76, weil ihr pK<sub>S</sub>-Wert kleiner ist.",
        "Die Säure mit pK<sub>S</sub> = 6,35, weil der Wert größer ist.",
        "Beide sind gleich stark, die pK<sub>S</sub>-Werte sind unerheblich.",
        "Kleiner pK<sub>S</sub>-Wert bedeutet große Säurestärke.",
        "Wie hängt der pK<sub>S</sub>-Wert zur Stärke?",
      ),
    ],
    [
      "Basisches Produkt",
      "0,10 mol/L Natronlauge",
      "pH 13",
      "stark basisch, sehr ätzend",
      q(
        "Wie beurteilst du ein stark basisches Produkt?",
        "Über den pOH-Wert beziehungsweise die Hydroxidkonzentration; pH 13 bedeutet sehr hohe OH⁻-Konzentration.",
        "Über den Geruch: basische Lösungen riechen immer nach Lauge.",
        "Gar nicht, basische Lösungen seien nie ätzend.",
        "Auch basische Lösungen greifen Gewebe an, und zwar über die Hydroxid-Ionen.",
        "Welche Ionen sind hier schädlich?",
      ),
    ],
  ],
  check: q(
    "Zwei saure Lösungen haben dieselbe Konzentration, einen pH-Wert von 1 und einen von 3. Welche ist stärker ätzend?",
    "Die Lösung mit pH 1, weil sie die höhere Oxoniumkonzentration enthält.",
    "Beide sind gleich ätzend, weil die Konzentration gleich ist.",
    "Die Lösung mit pH 3, weil das Säuremolekül dort vollständig dissoziiert ist.",
    "Maßgeblich ist die Oxoniumkonzentration, also der pH-Wert.",
    "Woran misst du die Schädigung?",
  ),
  transfer: [
    q(
      "Ein Reinigungsmittel enthält 0,25 mol/L Natronlauge. Berechne den pH-Wert und bewerte, wie stark das Produkt bei Hautkontakt angreift.",
      "pH 13,4; die hohe Hydroxidkonzentration greift Eiweiße an, deshalb ist Schutzkleidung nötig.",
      "pH 1; eine starke Säure liegt vor.",
      "pH 7; die Lösung ist neutral und damit unkritisch.",
      "Starke Basen zerstören Eiweiß, deshalb sind sie auch für die Augen gefährlich.",
      "Welche Ionen zerstören hier Gewebe?",
    ),
    q(
      "Ein Schüler vergleicht zwei Entkalker auf Basis von Essigsäure und Salzsäure. Die Konzentrationen sind unterschiedlich, aber nicht bekannt. Er schließt aus der höheren Säurestärke auf die stärkere Wirkung. Worin liegt sein Denkfehler?",
        "Er vergleicht nur die Säurestärke und lässt die Konzentration außer Betracht; entscheidend ist die Oxoniumkonzentration.",
      "Sein Schluss ist richtig, die Säurestärke bestimmt allein die Wirkung.",
      "Er hat die Temperatur außer Betracht gelassen.",
      "Die Wirkung hängt nur an der Säurestärke, nicht an der Konzentration.",
      "Welche zweite Größe muss in den Vergleich einfließen?",
    ),
  ],
  practice: saeurestaerkeVergleich,
});

reactionLesson(GLEICHGEWICHT, {
  id: "ionenprodukt-ph-wert",
  title: "Ionenprodukt des Wassers, pH- und pOH-Wert",
  why: "Jede wässrige Lösung, ob sauer, neutral oder basisch, gehorcht demselben Gesetz: dem Ionenprodukt des Wassers. Damit kannst du pH-Werte berechnen.",
  explanation: [
    "Auch in reinem Wasser gibt es Oxonium- und Hydroxid-Ionen: Das Wasser dissoziiert minimal, das nennt man Autoprotolyse. Bei 25 °C gilt c(H₃O⁺) · c(OH⁻) = K<sub>W</sub> = 10⁻¹⁴ mol²/L². Weil in reinem Wasser beide Ionen in gleicher Menge entstehen, ist c(H₃O⁺) = c(OH⁻) = 1,0 · 10⁻⁷ mol/L: Die neutrale Lösung hat den pH-Wert 7 und den pOH-Wert 7.",
    "Der pH-Wert ist der negative dekadische Logarithmus der Oxoniumkonzentration: pH = −lg(c(H₃O⁺)). Der pOH-Wert gilt entsprechend für die Hydroxidkonzentration. Bei 25 °C ergänzen sich beide Werte zu 14: pH + pOH = 14. Das ist ein logarithmisches Maß: Zwei pH-Einheiten entsprechen dem Faktor 100, und die kleinere pH-Zahl gehört zur saureren Lösung: pH 1 ist rund 100-mal so sauer wie pH 3.",
    "Starke Säuren und Basen zerfallen vollständig: Bei 0,010 mol/L Salzsäure ist c(H₃O⁺) = 0,010 mol/L, also pH 2. Schwache Säuren und Basen zerfallen nur teilweise, ihre Rechnung führt über das Massenwirkungsgesetz: 0,010 mol/L Essigsäure hat den pH-Wert 3,39, 0,10 mol/L Essigsäure den pH-Wert 2,88. Bei basischen Lösungen gehst du über die Hydroxidkonzentration und bildest den pOH-Wert.",
  ],
  example:
    "Eine Lösung enthält 0,0010 mol/L Salzsäure. Damit ist c(H₃O⁺) = 0,0010 mol/L und pH = −lg(0,0010) = 3,0. Der pOH-Wert ist 14 − 3,0 = 11,0. Für eine 0,10 mol/L Lösung starker Natronlauge gilt entsprechend pOH = 1,0 und pH = 13,0. In neutralem Wasser stehen beide Werte bei 7.",
  rule:
    "K<sub>W</sub> = c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ mol²/L² bei 25 °C, pH + pOH = 14, pH = −lg(c(H₃O⁺)); neutral ist pH 7.",
  terms: [
    ["Ionenprodukt des Wassers", "K<sub>W</sub> = 10⁻¹⁴ mol²/L²", "gilt bei 25 °C"],
    ["pH-Wert", "pH = −lg(c(H₃O⁺))", "logarithmisches Maß der Säurewirkung"],
    ["pOH-Wert", "pOH = −lg(c(OH⁻))", "pH + pOH = 14"],
  ],
  scenes: [
    [
      "Neutral",
      "reines Wasser",
      "c(H₃O⁺) = c(OH⁻) = 10⁻⁷ mol/L",
      "pH 7 und pOH 7",
      q(
        "Warum hat reines Wasser den pH-Wert 7?",
        "Weil Autoprotolyse gleich viele Oxonium- und Hydroxid-Ionen bildet und K<sub>W</sub> = 10⁻¹⁴ mol²/L² gilt.",
        "Weil Wasser immer neutral ist und keine Ionen bildet.",
        "Weil die Konzentration 10⁻⁷ mol/L beträgt.",
        "Aus dem Ionenprodukt folgt c(H₃O⁺) = c(OH⁻) = 10⁻⁷ mol/L.",
        "Welche Gleichung liefert den Wert 7?",
      ),
    ],
    [
      "Starke Säure",
      "0,010 mol/L Salzsäure",
      "vollständige Dissoziation",
      "pH 2",
      q(
        "Wie kommst du bei 0,010 mol/L Salzsäure auf pH 2?",
        "Die Säure zerfällt vollständig, also ist c(H₃O⁺) = 0,010 mol/L und pH = −lg(0,010) = 2.",
        "Weil 0,010 mol/L zehnmal so viel sind wie 0,1 mol/L.",
        "Weil Salzsäure eine starke Säure mit pK<sub>S</sub> = 2 ist.",
        "Bei starken Säuren gilt c(H₃O⁺) = c(Säure), danach der Logarithmus.",
        "Was gilt für starke Säuren?",
      ),
    ],
    [
      "Schwache Säure",
      "0,10 mol/L Essigsäure",
      "teilweise Dissoziation",
      "pH 2,88",
      q(
        "Warum liegt der pH-Wert von 0,10 mol/L Essigsäure über 2?",
        "Weil die Essigsäure nur teilweise dissoziiert, also ist c(H₃O⁺) kleiner als die Ausgangskonzentration.",
        "Weil der pH-Wert immer ganzzahlig ist.",
        "Weil 0,10 mol/L verdünnt sind.",
        "Nur ein Teil der Säuremoleküle gibt sein Proton ab.",
        "Wie viel von der Säure reagiert?",
      ),
    ],
  ],
  check: q(
    "Wie berechnest du den pOH-Wert einer sauren Lösung bei 25 °C?",
    "Du bildest den pH-Wert und ziehst ihn von 14 ab, weil pH + pOH = 14 gilt.",
    "Du bildest 14 plus den pH-Wert.",
    "Du bildest den Kehrwert des pH-Werts.",
    "Aus dem Ionenprodukt folgt die Summe 14.",
    "Welche Beziehung gilt zwischen pH und pOH?",
  ),
  transfer: [
    q(
      "Eine Lösung hat den pH-Wert 4,0. Welche Aussage ist richtig?",
      "c(H₃O⁺) = 10⁻⁴ mol/L, c(OH⁻) = 10⁻¹⁰ mol/L und pOH = 10,0.",
      "c(H₃O⁺) = 4,0 mol/L und pOH = 4,0.",
      "c(H₃O⁺) = 10⁻¹⁰ mol/L und pOH = 4,0.",
      "Der pH-Wert ist ein Logarithmus, die Konzentration folgt daraus mit 10⁻ᵖᴴ.",
      "Wie kommt man vom pH-Wert zur Konzentration?",
    ),
    q(
      "Berechne den pH-Wert einer 0,010 mol/L Salzsäure und einer 0,010 mol/L Essigsäure mit pK<sub>S</sub> = 4,76. Welcher Unterschied wird deutlich?",
      "2,0 gegenüber 3,39: Die schwache Säure dissoziiert nur teilweise und ist deshalb milder.",
      "Beide haben pH 2, weil die Konzentration gleich ist.",
      "3,39 gegenüber 2,0: Die starke Säure ist milder.",
      "Bei starker Säure ist die Oxoniumkonzentration gleich der Ausgangskonzentration.",
      "Wie wirkt sich die unvollständige Dissoziation aus?",
    ),
  ],
  lab: makeLab("ph-rechner"),
  practice: ionenproduktPhWert,
});

reactionLesson(GLEICHGEWICHT, {
  id: "puffer-biologische-systeme",
  title: "Puffersysteme in biologischen Systemen",
  why: "Blut, Boden und Zellsaft halten ihren pH-Wert in engen Grenzen, obwohl ständig Säuren und Basen dazukommen. Du lernst, wie Puffersysteme das schaffen und rechnest mit Henderson-Hasselbalch.",
  bindings: { ABU: 3 },
  explanation: [
    "In der Natur hält sich der pH-Wert in engen Grenzen: Blut bleibt bei etwa pH 7,4, Bodenlösungen schwanken kaum. Das gelingt mit Puffern, also Mischungen einer schwachen Säure und ihrer korrespondierenden Base. Nach Henderson-Hasselbalch gilt pH = pK<sub>S</sub> + lg(n(Base) / n(Säure)). Der pH-Wert hängt also vom Stoffmengenverhältnis ab, nicht von der absoluten Menge.",
    "Der Puffer fängt Störungen ab: Gibst du Säure zu, reagiert sie mit der Base des Puffers zu undissoziierter Säure; gibst du Base zu, reagiert sie mit der Säure zu undissoziierter Base. Weil beide Seiten im Gleichgewicht vorhanden sind, ändert sich der pH-Wert nur wenig. Je größer die Stoffmengen beider Seiten, desto kleiner ist diese Änderung.",
    "Für Landwirtschaft und Umwelttechnik ist das wichtig: Ein gut gepufferter Boden verliert seine Fähigkeit, Nährstoffe zu binden, nicht so schnell, und die Pflanzenwurzeln bleiben in einem verträglichen pH-Bereich. Beim praktischen Einsatz musst du den Puffer aber dosieren: Passt die Menge nicht zur Störung, ist eine Seite verbraucht und der pH-Wert schlägt stark um.",
  ],
  example:
    "Ein Puffer aus 30 mL 0,10 mol/L Essigsäure und 50 mL 0,10 mol/L Natriumacetat enthält n(HA) = 3,0 mmol und n(A⁻) = 5,0 mmol. Daraus folgt pH = 4,76 + lg(5,0 / 3,0) = 4,98. Gibst du 1,0 mL 1,0 mol/L Salzsäure zu (1,0 mmol H⁺), bindet das Acetat-Ion die Protonen: n(A⁻) = 4,0 mmol und n(HA) = 4,0 mmol, der pH-Wert liegt jetzt bei 4,76, also nur 0,22 tiefer.",
  rule:
    "Ein Puffer besteht aus schwacher Säure und korrespondierender Base. Es gilt pH = pK<sub>S</sub> + lg(n(Base) / n(Säure)); Zugaben von Säure oder Base werden abgefangen, der pH-Wert ändert sich nur wenig.",
  terms: [
    ["Puffersystem", "HA + A⁻", "schwache Säure und ihre korrespondierende Base"],
    ["Henderson-Hasselbalch", "pH = pK<sub>S</sub> + lg(n(A⁻) / n(HA))", "Rechenvorschrift für den pH-Wert"],
    ["Pufferkapazität", "Stoffmengen beider Seiten", "bestimmt, wie viel Störung abgefangen wird"],
  ],
  scenes: [
    [
      "Blut",
      "Hämoglobin und Hydrogencarbonat",
      "Protonenaufnahme und -abgabe",
      "pH bleibt etwa 7,4",
      q(
        "Wie hält das Blut seinen pH-Wert trotz ständiger Protonenaufnahme konstant?",
        "Durch Puffersysteme: Die aufgenommenen Protonen werden gebunden, der pH-Wert bleibt dadurch nahezu gleich.",
        "Durch die hohe Konzentration des Blutes allein.",
        "Weil das Blut die Protonen einfach in die Lunge transportiert und dort vernichtet.",
        "Bufferung wandelt die Störung in eine Stoffmengenänderung um.",
        "Was passiert mit den aufgenommenen Protonen?",
      ),
    ],
    [
      "Boden",
      "Carbonat im Boden",
      "Säure aus den Wurzeln",
      "pH bleibt weitgehend stabil",
      q(
        "Warum ist die Bodenart für die Landwirtschaft so wichtig?",
        "Der Carbonatpuffer des Bodens hält den pH-Wert im Wurzelbereich stabil und bindet Nährstoffe.",
        "Weil Böden ohne Pufferung niemals sauer werden.",
        "Weil die Bodenart die Konzentration der Wurzeln festlegt.",
        "Ohne Pufferung schwankt der pH-Wert so stark, dass Pflanzen verwelken.",
        "Welche Aufgabe hat der Carbonatpuffer?",
      ),
    ],
    [
      "Zugabe",
      "Puffer mit HA und A⁻",
      "etwas Säure zugeben",
      "pH sinkt nur wenig",
      q(
        "Warum sinkt der pH-Wert bei einer kleinen Säurezugabe nur wenig?",
        "Die Base des Puffers bindet die zugegebenen Protonen, das Verhältnis von A⁻ zu HA ändert sich nur wenig.",
        "Weil die Säure im Puffer sofort vollständig verschwindet.",
        "Weil der pH-Wert bei Puffern von der zugegebenen Menge unabhängig ist.",
        "Die Pufferung verbraucht einen Teil der Base, aber das Verhältnis bleibt ähnlich.",
        "Welche Größe bleibt dabei fast gleich?",
      ),
    ],
  ],
  check: q(
    "Wovon hängt der pH-Wert eines Puffers nach Henderson-Hasselbalch ab?",
    "Vom Verhältnis der Stoffmengen von Base und Säure, nicht von ihrer absoluten Menge.",
    "Von der Gesamtmenge der Säure und der Base im Puffer.",
    "Vom Volumen des Puffers allein.",
    "In die Rechnung geht der Quotient n(Base) / n(Säure) ein.",
    "Welche Größe steht im Logarithmus?",
  ),
  transfer: [
    q(
      "Ein Puffer besteht aus 20 mL 0,10 mol/L Essigsäure und 60 mL 0,10 mol/L Natriumacetat. Berechne den pH-Wert.",
      "pH = 4,76 + lg(6,0 / 2,0) = 5,24.",
      "pH = 4,76 + lg(2,0 / 6,0) = 4,28.",
      "pH = 4,76, weil beide Stoffmengen bekannt sind.",
      "In den Logarithmus kommt das Verhältnis n(A⁻) / n(HA).",
      "Welches Verhältnis gehört in den Logarithmus?",
    ),
    q(
      "Ein Boden ist mit Carbonat gepuffert. Ein Landwirt düngt mit einer stickstoffhaltigen Substanz, die im Boden Ammonium-Ionen bildet. Erkläre die Wirkung auf den pH-Wert.",
      "Die Ammonium-Ionen wirken als Säure und werden von der Carbonatbase gebunden; der pH-Wert sinkt nur wenig, solange genug Puffer vorhanden ist.",
      "Die Ammonium-Ionen erhöhen den pH-Wert, weil sie Basen sind.",
      "Der pH-Wert bleibt unabhängig von der Düngung, weil Carbonat stark puffert.",
      "Ammonium-Ionen sind Säuren, die Pufferbase bindet.",
      "Welche Rolle spielen Ammonium-Ionen?",
    ),
  ],
  lab: makeLab("puffer"),
  practice: pufferHendersonHasselbalch,
});
