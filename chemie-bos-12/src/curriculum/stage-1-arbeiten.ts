import { decisionMatrix, measurementSeries } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const ARBEITEN = reactionStage(
  "arbeiten",
  1,
  "Wie Chemiker denken und arbeiten",
  "Gefahrstoffe, Erkenntnisweg, Stoff- und Teilchenebene, Formelsprache, Quellen und Bewertung",
  "#0f766e",
  "⚗",
  { T: 1, ABU: 1, GH: 1 },
  "Methodenprofi",
);

reactionLesson(ARBEITEN, {
  id: "gefahrstoffe-laborregeln",
  title: "Gefahrstoffe erkennen, sicher arbeiten, richtig entsorgen",
  why: "Abflussreiniger, Brennspiritus und Essigessenz stehen auch zu Hause im Regal. Wer ihre Kennzeichnung lesen kann, schützt sich im Labor und im Alltag.",
  explanation: [
    "Gefahrstoffe sind nach dem GHS gekennzeichnet. Ein rautenförmiges Piktogramm zeigt die Art der Gefahr, das Signalwort („Gefahr“ oder „Achtung“) ihre Schwere. H-Sätze beschreiben die Gefahren, P-Sätze die Sicherheitshinweise. Die Einstufung hängt von der Konzentration ab: Eine verdünnte Lösung ist oft schwächer oder gar nicht eingestuft.",
    "Vor einem Versuch recherchierst du jeden Stoff im Sicherheitsdatenblatt oder in einer Gefahrstoffdatenbank und leitest daraus Maßnahmen ab: Schutzbrille, Handschuhe, Arbeiten im Abzug, keine offene Flamme in der Nähe entzündbarer Stoffe. Im Fachraum gelten die Laborregeln: nichts essen, trinken oder probieren, lange Haare zusammenbinden, nur nach Anweisung arbeiten. Die Lehrkraft beurteilt die Gefährdung und unterweist dich (§ 14 Gefahrstoffverordnung).",
    "Reste gehören getrennt in gekennzeichnete Sammelbehälter: organische Lösemittel, schwermetallhaltige Lösungen und saure oder basische Lösungen, die vorher nach Anweisung neutralisiert werden. Was gewässergefährdend ist (GHS09), darf nie in den Ausguss. Haushaltschemikalien entsorgst du über den Wertstoffhof, nicht über die Toilette.",
  ],
  example: "Ein Abflussreiniger enthält Natriumhydroxid. Das Etikett zeigt GHS05 (Ätzwirkung) und das Signalwort „Gefahr“. Daraus folgt: Schutzbrille und Handschuhe tragen, das Granulat nie mit Säuren mischen und Reste nicht über den Hausmüll entsorgen.",
  rule: "Erst recherchieren (Piktogramm, Signalwort, H- und P-Sätze), dann Schutzmaßnahmen festlegen, am Ende getrennt und umweltgerecht entsorgen.",
  terms: [
    ["GHS-Piktogramme", "GHS02 Flamme · GHS05 Ätzwirkung · GHS07 Ausrufezeichen · GHS09 Umwelt", "Art der Gefahr auf einen Blick"],
    ["H- und P-Sätze", "Gefahrenhinweise · Sicherheitshinweise", "stehen auf dem Etikett und im Sicherheitsdatenblatt"],
    ["Entsorgung", "Lösemittel · Schwermetalle · Säuren und Laugen getrennt", "nie Gewässergefährdendes in den Ausguss"],
  ],
  scenes: [
    ["Entzündbar", "Brennspiritus (GHS02)", "Maßnahme", "keine Flamme", q("Welche Maßnahme folgt aus GHS02?", "Zündquellen fernhalten und das Gefäß geschlossen halten.", "Nur Handschuhe tragen.", "Reste in den Ausguss gießen.", "GHS02 warnt vor entzündbaren Flüssigkeiten und Dämpfen.", "Wovor warnt die Flamme?")],
    ["Ätzend", "Natronlauge (GHS05)", "Maßnahme", "Brille, Handschuhe", q("Warum ist die Schutzbrille bei Natronlauge unverzichtbar?", "Laugen können das Auge schwer und dauerhaft schädigen.", "Weil Natronlauge entzündbar ist.", "Weil Natronlauge radioaktiv ist.", "GHS05 kennzeichnet Stoffe, die Haut und Augen verätzen.", "Lauge und Augen vertragen sich nicht.")],
    ["Umweltgefährlich", "Kupfersulfat (GHS09)", "Entsorgung", "Sammelbehälter", q("Wohin gehören Reste einer Kupfersulfat-Lösung?", "In den Sammelbehälter für schwermetallhaltige Abfälle.", "Verdünnt in den Ausguss.", "In den Restmüll.", "Kupfer-Ionen schädigen Wasserorganismen.", "Was zeigt GHS09?")],
  ],
  check: q("Ein Etikett zeigt GHS05 und das Signalwort „Gefahr“. Was liest du daraus ab?", "Der Stoff kann schwere Verätzungen verursachen; du brauchst Brille und Handschuhe.", "Der Stoff ist harmlos, weil kein Totenkopf abgebildet ist.", "Der Stoff ist nur beim Erhitzen gefährlich.", "GHS05 steht für Ätzwirkung, „Gefahr“ für die schwerere Kategorie.", "Lies Piktogramm und Signalwort zusammen."),
  transfer: [
    q("Du findest im Internet eine Versuchsanleitung mit Salzsäure. Was tust du zuerst?", "Die Gefahrstoffdaten recherchieren und die Lehrkraft die Gefährdung beurteilen lassen.", "Den Versuch zu Hause nachmachen, weil er im Internet steht.", "Nur die Mengen halbieren, dann ist er sicher.", "Erst die Gefährdungsbeurteilung zeigt, ob und wie der Versuch erlaubt ist.", "Wer entscheidet über Versuche im Fachraum?"),
    q("Warum trägt verdünnte Essigsäure ein anderes Piktogramm als Essigessenz?", "Die Einstufung hängt von der Konzentration ab.", "Verdünnte Lösungen werden nie gekennzeichnet.", "Der Hersteller wählt das Piktogramm frei.", "Mit sinkender Konzentration sinkt die Gefahr; die Kennzeichnung passt sich an.", "Vergleiche viel und wenig gelösten Stoff."),
  ],
  lab: makeLab("gefahrstoffe-bos"),
});

reactionLesson(ARBEITEN, {
  id: "erkenntnisweg-fehler",
  title: "Fragen stellen, Hypothesen prüfen, Fehler erkennen",
  why: "Löst sich Zucker in warmem Tee schneller? Erst ein geplantes Experiment mit sauber ausgewerteten Daten beantwortet so eine Frage, und es zeigt auch, wo die Antwort an Grenzen stößt.",
  explanation: [
    "Der naturwissenschaftliche Erkenntnisweg beginnt mit einer Fragestellung aus einem Phänomen. Daraus formulierst du eine begründete Hypothese („Wenn …, dann …, weil …“), planst ein Experiment, führst es durch, stellst die Daten in Tabellen und Diagrammen dar und wertest sie aus. Am Ende stützen die Daten die Hypothese oder widerlegen sie.",
    "Ein Experiment verändert nur eine Größe (unabhängige Variable) und misst ihre Wirkung (abhängige Variable); alle anderen Bedingungen bleiben gleich. Fehlerquellen liegen schon in der Planung (eine unklare Fragestellung, ein falsches Untersuchungsdesign) oder in der Messung. Zufällige Fehler streuen in beide Richtungen; Wiederholen und Mitteln verkleinern ihren Einfluss. Systematische Fehler verschieben alle Werte in dieselbe Richtung; dagegen hilft nur, die Ursache zu beseitigen.",
    "Ergebnisse gelten nur für die untersuchten Bedingungen. Wer an drei Zuckersorten misst, weiß noch nichts über alle Stoffe. Naturwissenschaftliches Wissen ist deshalb vorläufig: Neue Daten können eine Theorie bestätigen, verfeinern oder widerlegen.",
  ],
  example: "Frage: Hängt die Lösegeschwindigkeit von Zucker von der Temperatur ab? Hypothese: Wenn das Wasser wärmer ist, löst sich der Würfel schneller, weil sich die Teilchen schneller bewegen. Plan: gleiche Würfel, gleiche Wassermenge, nicht rühren; nur die Temperatur ändern (20 °C, 40 °C, 60 °C), je drei Messungen. Ergebnis: 210 s, 120 s, 70 s im Mittel. Die Daten stützen die Hypothese.",
  rule: "Nur eine Variable verändern, alle anderen konstant halten. Zufällige Fehler durch Wiederholen und Mitteln verkleinern, systematische Fehler an der Ursache beseitigen.",
  terms: [
    ["Hypothese", "Wenn …, dann …, weil …", "prüfbare, begründete Vermutung"],
    ["Variablen", "unabhängig · abhängig · konstant gehalten", "nur eine Größe gezielt verändern"],
    ["Fehlerarten", "zufällig (streut) · systematisch (verschiebt)", "Mittelwert hilft nur gegen zufällige Fehler"],
  ],
  scenes: [
    ["Hypothese", "Frage zum Zucker", "begründete Vermutung", "Wenn …, dann …, weil …", q("Welche Aussage ist eine prüfbare Hypothese?", "Wenn das Wasser wärmer ist, löst sich der Zucker schneller, weil sich die Teilchen schneller bewegen.", "Zucker ist süß.", "Tee schmeckt warm besser.", "Eine Hypothese sagt einen messbaren Zusammenhang voraus und begründet ihn.", "Suche einen messbaren Wenn-dann-Zusammenhang.")],
    ["Versuchsplan", "Temperatur und Rühren ändern", "eine Variable", "nur Temperatur ändern", q("Was ist an dem Plan falsch, Temperatur und Rühren gleichzeitig zu ändern?", "Man kann die Wirkung nicht mehr einer Ursache zuordnen.", "Es werden zu wenige Würfel gebraucht.", "Rühren ist im Labor verboten.", "Werden zwei Größen gleichzeitig verändert, vermischen sich ihre Wirkungen.", "Wie viele Größen verändert ein sauberes Experiment?")],
    ["Systematischer Fehler", "Ablesen von oben", "Ursache beheben", "auf Augenhöhe", q("Alle Gruppen lesen an der Bürette zu große Volumina ab. Was hilft?", "Auf Augenhöhe ablesen, also die Ursache beheben.", "Mehr Messungen mitteln.", "Den größten Wert streichen.", "Ein systematischer Fehler verschiebt jeden Wert gleich; Mitteln ändert daran nichts.", "Verschiebt der Fehler alle Werte in dieselbe Richtung?")],
  ],
  check: q("Eine Messreihe widerspricht deiner Hypothese, obwohl sauber gemessen wurde. Was folgt?", "Die Hypothese ist widerlegt und muss verworfen oder verändert werden.", "Die Messwerte sind falsch, weil sie nicht passen.", "Man misst so lange, bis die Hypothese passt.", "Gültige Daten, die einer Hypothese widersprechen, widerlegen sie.", "Wozu dient eine Messung beim Prüfen einer Hypothese?"),
  transfer: [
    q("Ein Versuch zeigt: Drei Salze lösen sich in warmem Wasser besser. Was darfst du daraus schließen?", "Für diese drei Salze gilt der Zusammenhang; für alle Stoffe ist er damit nicht bewiesen.", "Alle Stoffe lösen sich in warmem Wasser besser.", "Die Temperatur hat keinen Einfluss.", "Ergebnisse gelten zunächst nur für die untersuchten Bedingungen.", "Wie weit reichen drei Beispiele?"),
    q("Ein digitaler Thermometerfühler zeigt in Eiswasser 2 °C statt 0 °C. Was folgt?", "Er misst systematisch zu hoch und muss kalibriert werden.", "Das Eiswasser ist verdorben.", "Der Fehler verschwindet, wenn man oft genug misst.", "Eine Abweichung bei einem bekannten Wert deutet auf einen Gerätefehler hin.", "Wozu dient ein Bezugspunkt mit bekanntem Wert?"),
  ],
  lab: makeLab("messreihe"),
  practice: measurementSeries,
});

reactionLesson(ARBEITEN, {
  id: "stoff-teilchen-modelle",
  title: "Stoffebene, Teilchenebene und Modelle",
  why: "„Das Salz verschwindet im Wasser“ sagt der Alltag. Die Chemie unterscheidet, was du siehst, von dem, was die Teilchen tun, und sie weiß, wo ihre Modelle aufhören zu stimmen.",
  explanation: [
    "Auf der Stoffebene beschreibst du, was du beobachten und messen kannst: Farbe, Geruch, Schmelztemperatur, Löslichkeit. Auf der Teilchenebene erklärst du diese Eigenschaften mit Atomen, Molekülen und Ionen. Ein einzelnes Wasser-Molekül ist weder nass noch flüssig, und ein Kupfer-Atom ist nicht rotbraun; diese Eigenschaften hat nur der Stoff.",
    "Modelle machen Unsichtbares vorstellbar. Materielle Modelle sind Gegenstände wie Kugeln aus dem Molekülbaukasten, ideelle Modelle sind Vorstellungen und Zeichnungen wie das Energiestufenmodell. Jedes Modell erklärt einen Ausschnitt und hat Grenzen: Kugeln zeigen die Anordnung der Atome, aber nicht die Elektronendichteverteilung; ein erweitertes Modell zeigt, wo sich Elektronen bevorzugt aufhalten.",
    "Die Alltagssprache ist oft ungenau. „Zucker schmilzt im Tee“ meint, dass er sich löst; „Salz besteht aus Salzmolekülen“ ist falsch, denn Salze sind aus Ionen aufgebaut. In der Fachsprache sagst du genau, auf welcher Ebene du sprichst.",
  ],
  example: "Beobachtung (Stoffebene): Ein Zuckerwürfel löst sich in Wasser, die Lösung ist klar und süß. Erklärung (Teilchenebene): Wasser-Moleküle lösen Zucker-Moleküle aus dem Kristall und umhüllen sie; die Moleküle verteilen sich gleichmäßig. Die Moleküle selbst schmecken nicht süß, erst der Stoff wirkt auf die Zunge.",
  rule: "Stoffe haben Eigenschaften, Teilchen erklären sie. Jedes Modell zeigt einen Ausschnitt der Wirklichkeit und hat Grenzen.",
  terms: [
    ["Stoffebene", "beobachtbar, messbar", "Farbe, Schmelztemperatur, Löslichkeit"],
    ["Teilchenebene", "Atome · Moleküle · Ionen", "erklärt die Eigenschaften des Stoffes"],
    ["Modelle", "materiell (Baukasten) · ideell (Zeichnung, Vorstellung)", "Aussagekraft und Grenzen prüfen"],
  ],
  scenes: [
    ["Ebene erkennen", "„Eisen ist magnetisch.“", "Stoff oder Teilchen?", "Stoffebene", q("Auf welcher Ebene liegt die Aussage „Eisen ist magnetisch“?", "Stoffebene: Sie beschreibt eine beobachtbare Eigenschaft.", "Teilchenebene: Sie beschreibt ein Atom.", "Keine Ebene: Sie ist eine Meinung.", "Magnetismus wird am Stoff beobachtet.", "Kannst du es sehen oder messen?")],
    ["Alltagssprache", "„Zucker schmilzt im Tee.“", "Fachsprache", "Zucker löst sich", q("Was ist an „Zucker schmilzt im Tee“ ungenau?", "Zucker löst sich; schmelzen hieße, er wird durch Wärme flüssig.", "Nichts, beide Wörter meinen dasselbe.", "Zucker verdampft im Tee.", "Schmelzen ist ein Übergang fest → flüssig desselben Stoffes; beim Lösen entsteht eine Lösung.", "Was bleibt beim Schmelzen übrig?")],
    ["Modellgrenze", "Kugelmodell von Wasser", "zeigt nicht", "Elektronendichte", q("Was zeigt das Kugelmodell eines Wasser-Moleküls nicht?", "Wie die Elektronen im Molekül verteilt sind.", "Wie viele Atome das Molekül hat.", "Welche Atome verbunden sind.", "Kugeln zeigen Anordnung und Verknüpfung, aber nicht die Elektronendichteverteilung.", "Was ist in einer massiven Kugel nicht zu sehen?")],
  ],
  check: q("Welche Aussage vermischt Stoff- und Teilchenebene falsch?", "„Ein Kupfer-Atom ist rotbraun.“", "„Kupfer ist rotbraun.“", "„Kupfer besteht aus Kupfer-Atomen.“", "Farbe ist eine Stoffeigenschaft; ein einzelnes Atom hat keine Farbe.", "Hat ein einzelnes Teilchen eine Farbe?"),
  transfer: [
    q("„Kochsalz besteht aus Natriumchlorid-Molekülen.“ Wie korrigierst du den Satz?", "Kochsalz ist aus Natrium-Ionen und Chlorid-Ionen aufgebaut.", "Kochsalz besteht aus Natrium-Atomen und Chlor-Molekülen.", "Der Satz ist richtig.", "Salze bilden Ionengitter, keine Moleküle.", "Welche Teilchen bilden ein Salz?"),
    q("Warum ist ein Modell nicht „falsch“, nur weil es etwas nicht zeigt?", "Ein Modell soll einen Ausschnitt erklären; für andere Fragen braucht man ein anderes Modell.", "Modelle müssen alles zeigen, sonst sind sie wertlos.", "Modelle sind nur Bilder ohne Erklärungskraft.", "Die Eignung eines Modells hängt von der Frage ab.", "Wofür wurde das Modell gemacht?"),
  ],
});

reactionLesson(ARBEITEN, {
  id: "formelsprache-darstellung",
  title: "Formelsprache und Darstellungsformen",
  why: "Ethanol im Desinfektionsmittel kann man als C₂H₆O, als Valenzstrichformel oder als Zickzack-Linie schreiben. Wer die Formen lesen kann, versteht Etiketten, Sicherheitsdatenblätter und Fachtexte.",
  explanation: [
    "Die Summenformel gibt Art und Anzahl der Atome an (Ethanol: C₂H₆O). Die Halbstrukturformel fasst Gruppen zusammen (CH₃–CH₂–OH), die Valenzstrichformel zeigt jede Bindung als Strich und alle nichtbindenden Elektronenpaare (bei Bedarf auch mesomere Grenzformeln). Die Keilstrichformel zeigt den räumlichen Bau: Ein Keil zeigt zum Betrachter, ein gestrichelter Keil vom Betrachter weg. In der Skelettformel steht jede Ecke und jedes Ende für ein C-Atom; H-Atome an C werden weggelassen, andere Atome wie O schreibst du aus.",
    "Ladungen schreibst du je nach Bedeutung unterschiedlich: Ionenladungen hochgestellt am Ion (Na⁺, SO₄²⁻), Partialladungen δ+ und δ− an polaren Bindungen und Formalladungen in einem Kreis am Atom einer Valenzstrichformel. Reaktionen beschreibst du mit Reaktionsschema und Reaktionsgleichung; bei Redoxreaktionen auch mit Teilgleichungen.",
    "Messwerte stellst du in Tabellen, Diagrammen oder Mindmaps dar. Zu jeder Größe gehören Name, Größensymbol und Einheit, etwa „Temperatur ϑ in °C“ oder „Konzentration c in mol/L“. Eine Tabelle zeigt genaue Werte, ein Diagramm macht Trends sichtbar, und mathematische Gesetzmäßigkeiten (in ABU etwa Maxwell-Boltzmann-Verteilung und Massenwirkungsgesetz) erlauben quantitative Vorhersagen. Welche Form du wählst, hängt von Sache, Adressat und Situation ab.",
  ],
  example: "Propan-1-ol: Summenformel C₃H₈O. In der Skelettformel ist es eine Zickzack-Linie mit drei Ecken und Enden für die C-Atome und „OH“ am Ende. Die Valenzstrichformel zeigt zusätzlich die zwei freien Elektronenpaare am Sauerstoff-Atom.",
  rule: "Summenformel: welche Atome. Valenzstrichformel: welche Bindungen und Elektronenpaare. Keilstrichformel: räumlicher Bau. Skelettformel: das Kohlenstoffgerüst auf einen Blick.",
  terms: [
    ["Formeldarstellungen", "Summen- · Valenzstrich- · Keilstrich- · Skelettformel", "vom Atombestand zum räumlichen Bau"],
    ["Ladungen", "Ionenladung Na⁺ · Partialladung δ+/δ− · Formalladung", "drei verschiedene Bedeutungen"],
    ["Größenangabe", "Name, Symbol, Einheit: Masse m in g", "in Tabellenköpfen und an Achsen"],
  ],
  scenes: [
    ["Summenformel", "C₂H₆O", "zeigt", "nur Atombestand", q("Was zeigt die Summenformel C₂H₆O nicht?", "Wie die Atome miteinander verbunden sind.", "Wie viele C-Atome das Molekül hat.", "Welche Elemente vorkommen.", "Ethanol und Dimethylether haben beide C₂H₆O, sind aber verschieden verknüpft.", "Gibt es mehrere Moleküle mit derselben Summenformel?")],
    ["Skelettformel", "Zickzack mit OH", "zählen", "Ecken sind C", q("Wie viele C-Atome hat eine Skelettformel mit zwei Ecken, zwei Enden und „OH“ an einem Ende?", "Drei: eine Ecke und ein Ende sind C, das OH-Ende ist kein C.", "Vier: Jede Ecke und jedes Ende ist ein C-Atom.", "Zwei: Nur die Ecken sind C-Atome.", "Ein Ende, an dem ein Heteroatom steht, ist dieses Atom, kein C.", "Zähle nur unbeschriftete Ecken und Enden.")],
    ["Ladungsart", "δ+ am H in H–Cl", "Bedeutung", "Partialladung", q("Was bedeutet δ+ am H-Atom in H–Cl?", "Eine Teilladung durch die ungleiche Verteilung des Elektronenpaars.", "Das H-Atom ist ein Ion H⁺.", "Das H-Atom hat ein Elektron zu viel.", "δ steht für eine teilweise, nicht ganze Ladung.", "Ist das Elektronenpaar ganz abgegeben?")],
  ],
  check: q("Welche Darstellung brauchst du, um zu zeigen, dass die Bindungen am C-Atom von Methanol in den Raum zeigen?", "Die Keilstrichformel.", "Die Summenformel.", "Die Skelettformel.", "Keile und gestrichelte Keile zeigen die räumliche Anordnung.", "Welche Form kennt vorn und hinten?"),
  transfer: [
    q("Eine Messreihe enthält den Tabellenkopf „Masse“ ohne Symbol und Einheit. Was fehlt?", "Größensymbol und Einheit, etwa „Masse m in g“.", "Nichts, „Masse“ reicht.", "Nur das Datum der Messung.", "Ohne Einheit ist ein Messwert nicht eindeutig.", "Was bedeutet die Zahl 5 ohne Einheit?"),
    q("Du willst Mitschülern zeigen, wie die Siedetemperatur mit der Kettenlänge steigt. Was eignet sich am besten?", "Ein Diagramm, weil es den Trend sichtbar macht.", "Ein Fließtext mit allen Zahlen.", "Eine Summenformel.", "Diagramme zeigen Trends auf einen Blick; Tabellen zeigen genaue Werte.", "Was soll der Leser auf einen Blick sehen?"),
  ],
  lab: makeLab("darstellung"),
});

reactionLesson(ARBEITEN, {
  id: "reaktionen-bewerten",
  title: "Reaktionsbedingungen, Quellen und nachhaltige Entscheidungen",
  why: "Wie steuert man eine Reaktion im Labor oder in einer technischen Anlage? Und wie bewertest du Streusalz, Energieträger oder Rohstoffeffizienz sachlich statt nach Werbung?",
  explanation: [
    "In Laborversuchen sowie technischen und agrar-, bio- oder umwelttechnischen Anlagen beeinflusst man chemische Reaktionen durch gezielte Variation von Reaktionsbedingungen: Temperatur (z. B. RGT-Regel), Konzentration, Zerteilungsgrad, Katalysator oder die Wahl zwischen offenem und geschlossenem System. Dabei gelten Grenzen: Energieaufwand, Sicherheit, Nebenreaktionen und Gleichgewichtslagen begrenzen den Umsatz.",
    "Für begründete Bewertungen beschaffst du dir verlässliche Quellen und unterscheidest Werbung von Fachtexten. Prüfe Autor, Interesse, Messdaten und Fachbegriffe (ein „chemiefreies“ Mittel gibt es nicht; Prozentangaben ohne Bezugsgröße sind nicht prüfbar) und bereite Informationen sach-, adressaten- und situationsgerecht auf.",
    "Entscheidungsfindung ist ein systematischer Prozess: Du sammelst Pro- und Kontra-Argumente, ordnest sie Kriterien zu (Sicherheit, Ökologie, Ressourcenschonung, Wirtschaftlichkeit, Ethik – z. B. bei erneuerbaren Energien und Rohstoffeffizienz) und gewichtest sie in einer Bewertungsmatrix. Wer anders gewichtet, kann sachlich begründet zu einem anderen Urteil kommen.",
  ],
  example: "Streusalz (Natriumchlorid) senkt die Gefriertemperatur und macht Straßen schnell sicher (pro). Gelöste Ionen schädigen aber Straßenbäume und Böden, und Salz greift Beton und Stahl an (kontra). Splitt wirkt nur mechanisch, muss aber im Frühjahr aufgekehrt werden. Gewichtest du Sicherheit hoch, gewinnt Salz; gewichtest du Umwelt hoch, gewinnt Splitt.",
  rule: "Quelle prüfen (Autor, Interesse, Daten), Fachbegriffe sauber verwenden, Argumente sammeln, nach Kriterien gewichten und das Urteil begründen.",
  terms: [
    ["Quellenprüfung", "Wer? Wozu? Welche Daten? Passt es zum Fachwissen?", "Werbung und Fachtext unterscheiden"],
    ["Bewertungsmatrix", "Summe = Σ (Punkte · Gewicht)", "macht die eigene Gewichtung sichtbar"],
  ],
  scenes: [
    ["Werbung", "„chemiefrei“", "prüfen", "unmöglich", q("Warum ist „chemiefreies Putzmittel“ fachlich falsch?", "Jeder Stoff ist aus chemischen Teilchen aufgebaut, auch Wasser.", "Weil Putzmittel nur aus Wasser bestehen.", "Weil chemiefrei verboten ist.", "„Chemiefrei“ meint meist „ohne bestimmte Zusatzstoffe“.", "Ist Wasser eine Chemikalie?")],
    ["Prozentangabe", "„50 % weniger Phosphat“", "fehlt", "Bezugsgröße", q("Was fehlt der Angabe „50 % weniger Phosphat“?", "Wovon die 50 % gemessen werden.", "Nichts, die Zahl ist eindeutig.", "Die chemische Formel von Wasser.", "Ohne Vergleichsprodukt lässt sich die Angabe nicht prüfen.", "Weniger als was?")],
    ["Gewichtung", "Sicherheit hoch", "Streumittel", "Salz vorne", q("Warum kommen zwei Gemeinden zu unterschiedlichen Urteilen über Streusalz?", "Sie gewichten die Kriterien verschieden.", "Eine der beiden rechnet falsch.", "Chemische Fakten sind Meinungssache.", "Die Fakten sind gleich, die Gewichtung ist eine begründete Wertentscheidung.", "Welche Zahl in der Matrix ist frei wählbar?")],
  ],
  check: q("Welche Quelle ist für die Frage nach der Wirkung von Streusalz auf Böden am verlässlichsten?", "Ein Bericht einer Umweltbehörde mit Messdaten.", "Die Werbeseite eines Streusalzherstellers.", "Ein Kommentar in einem Forum ohne Quellenangabe.", "Behördliche Berichte nennen Daten und Methoden und verfolgen kein Verkaufsinteresse.", "Wer hat welches Interesse?"),
  transfer: [
    q("Ein Video behauptet, Natron „entgiftet den Körper“. Wie gehst du vor?", "Nach Belegen fragen und mit Fachwissen prüfen, was Natron chemisch bewirkt.", "Der Behauptung glauben, weil das Video viele Aufrufe hat.", "Natron selbst in großen Mengen testen.", "Behauptungen ohne Belege und Mechanismus sind nicht geprüft.", "Welche Reaktion soll Natron im Körper eingehen?"),
    q("In einer Matrix liegen zwei Optionen gleichauf. Was ist ein sinnvoller nächster Schritt?", "Die Gewichtung offenlegen und begründen, welches Kriterium den Ausschlag gibt.", "Das Ergebnis würfeln.", "Die Matrix löschen, weil sie nichts taugt.", "Ein Gleichstand zeigt, dass die Entscheidung an der Gewichtung hängt.", "Was ändert sich, wenn ein Gewicht steigt?"),
  ],
  lab: makeLab("bewertungsmatrix"),
  practice: decisionMatrix,
});
