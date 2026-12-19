import { esterMechanism, fatStructure, tensideStructure } from "../lab/structure-views";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const ORGANIK = reactionStage("organik", 6, "Nukleophile und Elektrophile", "Ester, Fette, Tenside und Zucker", "#6b3db2", "↔", "C10 LB 4 (NTG) · C10 LB 6 (HG–SWG)");

reactionLesson(ORGANIK, {
  id: "ester-kondensation",
  draw: esterMechanism,
  title: "Esterbildung: Elektronenpaare verfolgen",
  why: "Eine Estergruppe verrät, wie viele Duftstoffe, Fette und andere Alltagsprodukte aufgebaut sind.",
  explanation: [
    "Bei der säurekatalysierten Veresterung reagieren eine Carbonsäure und ein Alkohol zu einem Ester und Wasser. Das C-Atom der Carbonylgruppe ist elektrophil; es kann ein Elektronenpaar aufnehmen. Das Alkohol-O ist nukleophil und stellt ein freies Elektronenpaar bereit.",
    "Im Mechanismus wird zunächst das Carbonyl-O protoniert. Das Alkohol-O greift das Carbonyl-C an. Es entsteht ein tetraedrisches Zwischenprodukt. Nach Protonenumlagerungen kann ein Wassermolekül abgehen, die Carbonylgruppe bildet sich zurück und die Abgabe eines Protons regeneriert den Katalysator.",
    "Ester sind polare Moleküle und können Wasserstoffbrücken von Wasser annehmen. Ohne weitere geeignete Gruppen bilden sie untereinander keine Wasserstoffbrücken als Donatoren. Kurzkettige Ester sind meist besser wasserlöslich als langkettige. Kondensation unter Wasserabspaltung tritt als formales Modell auch bei der Peptidbindung zwischen Aminosäuren auf.",
  ],
  example: "Ethansäure + Ethanol ⇌ Ethansäureethylester + Wasser. Der Ethylrest ist über ein O-Atom an den Säurerest gebunden: CH₃–C(=O)–O–CH₂CH₃.",
  rule: "Der Elektronenpaarpfeil startet an einem freien Paar oder einer Bindung. Seine Spitze zeigt, zu welchem Atom oder in welche Bindung das Paar verschoben wird.",
  terms: [["Estergruppe", "R–C(=O)–O–R′", "Carbonylgruppe mit benachbartem O zum Alkoholrest"], ["Nukleophil", "Elektronenpaardonator", "Zum Beispiel das Alkohol-O"], ["Elektrophil", "Elektronenpaarakzeptor", "Zum Beispiel das Carbonyl-C"]],
  scenes: [
    ["Aktivierung", "R–C(=O)–OH", "Protonierung", "R–C(=OH⁺)–OH", q("Welche Stelle wird dadurch leichter angegriffen?", "Das Carbonyl-C.", "Das äußerste H des Alkylrests.", "Das C-Gerüst an allen Atomen gleich.", "Protonierung erhöht die Elektrophilie des Carbonyl-C.", "Verfolge die polare C=O-Gruppe.")],
    ["Angriff", "R′OH + Carbonyl", "Elektronenpaar", "Tetraedrischer Zustand", q("Wo beginnt der Elektronenpaarpfeil beim Angriff?", "Am freien Elektronenpaar des Alkohol-O.", "Am Proton der Carbonylgruppe.", "Am C–C-Bindungselektronenpaar.", "Das Alkohol-O liefert das Bindungselektronenpaar.", "Suche das Nukleophil.")],
    ["Kondensation", "Zwischenprodukt", "Abgang von H₂O", "R–COO–R′", q("Was entsteht zusätzlich zum Ester?", "Wasser", "Sauerstoff", "Wasserstoff", "Aus der aktivierten Hydroxygruppe wird Wasser als Abgangsgruppe.", "Bei dieser Kondensation wird H₂O frei.")],
  ],
  check: q("Was geschieht mit dem Säurekatalysator am Ende des Mechanismus?", "Er wird regeneriert.", "Er wird dauerhaft im Ester gebunden.", "Er wird stöchiometrisch in Wasser umgewandelt.", "Bei der abschließenden Deprotonierung wird das Proton wieder abgegeben.", "Verfolge den Katalysator durch alle Schritte."),
  transfer: [
    q("Welches Molekül ist ein Ester?", "CH₃–C(=O)–O–CH₃", "CH₃–C(=O)–OH", "CH₃–O–CH₃", "Nur die erste Struktur enthält Carbonyl-C und benachbartes O mit organischem Rest.", "Suche beide O-Atome an derselben funktionellen Gruppe."),
    q("Warum siedet Ethansäureethylester bei ähnlicher Molekülmasse oft niedriger als eine entsprechende Carbonsäure?", "Zwischen Estermolekülen fehlen die für Carbonsäuren typischen Wasserstoffbrückenpaare.", "Estermoleküle haben überhaupt keine Wechselwirkungen.", "Estermoleküle zerfallen beim Sieden in Ionen.", "Carbonsäuren können O–H als Donator und ein O als Akzeptor verwenden.", "Vergleiche, ob im reinen Stoff ein O–H-Donator vorhanden ist."),
  ],
});

reactionLesson(ORGANIK, {
  id: "ester-hydrolyse",
  title: "Esterhydrolyse und Reversibilität",
  why: "Dass dieselbe Bindung aufgebaut und gespalten werden kann, erklärt Veränderungen von Estern in unterschiedlichen Umgebungen.",
  explanation: [
    "Eine säurekatalysierte Hydrolyse ist die Umkehr der Veresterung: Wasser reagiert mit dem Ester zu Carbonsäure und Alkohol. In einem geschlossenen System können Hin- und Rückreaktion gleichzeitig stattfinden.",
    "Bei der baseninduzierten Hydrolyse greift OH⁻ nukleophil am Carbonyl-C an. Das tetraedrische Zwischenprodukt klappt zurück: C=O entsteht erneut und ein Alkoholat geht ab. Danach wird durch Protonenübertragung ein Alkohol und ein Carboxylat gebildet.",
    "Carboxylat ist unter basischen Bedingungen als Produkt begünstigt. Deshalb läuft die basische Hydrolyse praktisch weit zur Produktseite. Bei der Verseifung eines Fettes entstehen Glycerin und Salze der Fettsäuren.",
  ],
  example: "CH₃COOCH₂CH₃ + OH⁻ → CH₃COO⁻ + CH₃CH₂OH. Rechts steht Acetat, also das Anion, und Ethanol.",
  rule: "Bei saurer Hydrolyse entstehen Carbonsäure und Alkohol; bei basischer Hydrolyse Carboxylat und Alkohol.",
  terms: [["Hydrolyse", "Ester + H₂O ⇌ Carbonsäure + Alkohol", "Säurekatalysierte Rückreaktion"], ["Basische Spaltung", "Ester + OH⁻ → Carboxylat + Alkohol", "Netto-Gleichung"]],
  scenes: [
    ["Saure Hydrolyse", "Ester + H₂O", "Rückreaktion", "Säure + Alkohol", q("Was wird gegenüber der Veresterung verbraucht?", "Wasser.", "Ein Esterbildungs-Katalysator dauerhaft.", "Kohlenstoffdioxid.", "Die Hydrolyse addiert netto Wasser.", "Kehre die Summengleichung um.")],
    ["Basische Spaltung", "Ester + OH⁻", "Nukleophiler Angriff", "Carboxylat + Alkohol", q("Welches Teilchen liefert das Elektronenpaar?", "OH⁻", "Na⁺", "Das Carbonyl-C", "Hydroxid greift als Nukleophil an.", "Suche das Elektronenpaar im Reaktionspartner.")],
    ["Verseifung", "Fett + Hydroxid", "Drei Esterspaltungen", "Glycerin + Fettsalze", q("Warum können drei Fettsäuresalze entstehen?", "Ein Fettmolekül besitzt drei Esterbindungen.", "Ein Fettmolekül besitzt drei Carbonat-Ionen.", "Ein Fettmolekül enthält drei Glycerinmoleküle.", "Drei Fettsäurereste sind mit einem Glyceringerüst verbunden.", "Zähle die spaltbaren Bindungen.")],
  ],
  check: q("Welches Produkt unterscheidet die basische von der sauren Esterhydrolyse?", "Ein Carboxylat statt der protonierten Carbonsäure.", "Wasserstoff statt des Alkohols.", "Ein Aldehyd statt der Carbonsäure.", "Im basischen Milieu liegt die Säure weitgehend deprotoniert vor.", "Denke an die Protonenabgabe einer Carbonsäure."),
  transfer: [
    q("Was begünstigt qualitativ die saure Rückreaktion einer Veresterung?", "Überschüssiges Wasser.", "Entzug aller Wassermoleküle.", "Entzug des Esters allein ganz am Anfang.", "Wasser ist ein Edukt der Rückreaktion.", "Schreibe die Hydrolyse von links nach rechts."),
    q("Welche Produkte entstehen bei der basischen Spaltung von Methansäureethylester?", "Methanoat und Ethanol", "Ethanoat und Methanol", "Methanal und Ethan", "Methansäure liefert den Acylrest; Ethyl benennt den Alkoholrest.", "Trenne die beiden Seiten der Estergruppe."),
  ],
});

reactionLesson(ORGANIK, {
  id: "zucker-struktur",
  title: "Zucker: Ketten, Ringe und Ernährung",
  why: "Glucose, Fructose und Saccharose zeigen, wie Molekülbau, Nachweise und Lebensmittel zusammenhängen.",
  explanation: [
    "Glucose und Fructose sind Monosaccharide mit der Summenformel C₆H₁₂O₆. Die offenkettige Glucose enthält eine Aldehydgruppe, die offenkettige Fructose eine Ketogruppe. In Wasser liegen beide überwiegend in Ringformen vor.",
    "Beim Ringschluss greift ein Hydroxy-O das Carbonyl-C desselben Moleküls nukleophil an. Es entsteht bei Glucose ein Halbacetal, bei Fructose ein Halbketal. Die Bindung kann sich wieder öffnen. Im alkalischen Nachweis kann Fructose über eine Zwischenstufe mit C=C-Doppelbindung und OH-Gruppen in Aldosen übergehen (Keto-Enol-Tautomerie über ein Enediol).",
    "Saccharose ist ein Disaccharid aus Glucose und Fructose. Beide anomeren Zentren sind glykosidisch verbunden. Sie bilden damit ein Vollacetal beziehungsweise Vollketal und öffnen sich unter üblichen Nachweisbedingungen nicht zur freien Carbonylform. Unter Hydrolyse entstehen die beiden Monosaccharide.",
    "Zucker liefert Energie und beeinflusst den Geschmack. Für den Vergleich von Lebensmitteln helfen Zutatenliste, Nährwertangabe und Portionsgröße. Der Stoffnachweis im Labor beantwortet eine andere Frage als eine Ernährungsbewertung.",
  ],
  example: "Glucose reagiert positiv mit Fehling-Reagenz. Fructose kann unter denselben basischen Bedingungen ebenfalls positiv reagieren. Reine Saccharose bleibt vor einer Hydrolyse in diesem Schulmodell negativ.",
  rule: "Ein positiver Nachweis unter basischen Bedingungen zeigt reduzierendes Verhalten und identifiziert nicht automatisch die Ausgangsstruktur.",
  terms: [["Glucose", "Aldose", "Aldehydgruppe in der offenen Form"], ["Fructose", "Ketose", "Ketogruppe in der offenen Form"], ["Saccharose", "Glucose–O–Fructose", "Beide anomeren Zentren sind verknüpft."]],
  scenes: [
    ["Glucose", "Offenkettige Aldose", "Intramolekularer Angriff", "Halbacetal", q("Welche Gruppe wird angegriffen?", "Die Carbonylgruppe.", "Eine beliebige C–C-Bindung.", "Ausschließlich eine endständige Methylgruppe.", "Das Hydroxy-O greift das elektrophile Carbonyl-C an.", "Suche ein Carbonyl-C.")],
    ["Fructose", "Ketose", "Basische Umlagerung", "Auch Aldosen", q("Warum ist die Fehling-Probe möglich?", "Unter den basischen Bedingungen entstehen reduzierende Aldosen.", "Fructose besitzt permanent eine freie Aldehydgruppe.", "Fructose enthält schon Kupferoxid.", "Die Umlagerung erlaubt reduzierendes Verhalten.", "Beziehe das Reaktionsmilieu ein.")],
    ["Saccharose", "Glucose + Fructose", "Glykosidische Bindung", "Beide Zentren blockiert", q("Warum bleibt Saccharose zunächst negativ?", "Beide anomeren Zentren sind gebunden.", "Saccharose besitzt keine O-Atome.", "Saccharose besteht nur aus Wasser.", "Die Bindung verhindert eine direkte Ringöffnung zur Carbonylform.", "Prüfe die Verknüpfungsstelle.")],
  ],
  check: q("Was unterscheidet Glucose- und Fructosemoleküle in der offenen Form?", "Glucose enthält eine Aldehydgruppe, Fructose eine Ketogruppe.", "Glucose enthält sechs C-Atome mehr.", "Fructose hat keine Carbonylgruppe.", "Gleiche Summenformeln schließen unterschiedliche Strukturen nicht aus.", "Achte auf die Position der Carbonylgruppe."),
  transfer: [
    q("Warum kann hydrolysierte Saccharose eine positive Fehling-Probe ergeben?", "Die Spaltung setzt Glucose und Fructose frei.", "Sie schaltet die Carbonylgruppen der Zucker dauerhaft ab.", "Die Probe erzeugt neue C-Atome.", "Nach Bindungsspaltung können sich die Monosaccharid-Ringe öffnen.", "Verfolge die beiden anomeren Zentren nach der Hydrolyse."),
    q("Zwei Getränke enthalten 8 g Zucker je 100 mL. Die Portionen sind 200 und 400 mL. Was gilt?", "Die zweite Portion liefert doppelt so viel Zucker.", "Beide Portionen liefern 8 g Zucker.", "Die erste Portion liefert doppelt so viel Zucker.", "Zuckermassen sind 16 g beziehungsweise 32 g.", "Multipliziere die Angabe mit der Zahl der 100-mL-Portionen."),
  ],
});

reactionLesson(ORGANIK, {
  id: "fette-oele",
  draw: fatStructure,
  title: "Fette und Öle: Struktur und Nutzung",
  bindings: { NTG: 4 },
  why: "Warum bleibt Rapsöl bei Raumtemperatur flüssig, während viele Fette fest sind?",
  explanation: [
    "Fettmoleküle sind Triester aus Propan-1,2,3-triol (Glycerin) und drei Fettsäuren. Drei Sauerstoffatome verknüpfen die C₃-Einheit mit den Carbonylgruppen der Fettsäurereste. Die Reste können gleich oder verschieden sein.",
    "Gesättigte Fettsäurereste haben keine C=C-Doppelbindung. Ungesättigte Reste mit Z-Konfiguration weisen häufig einen Knick auf. Gerade Ketten packen dichter, sodass London-Wechselwirkungen zwischen ihnen stärker wirksam sein können. Ähnliche Gemische mit mehr Z-ungesättigten Resten sind häufig leichter schmelzbar.",
    "Pflanzenöle sind nachwachsende Rohstoffe für Lebensmittel, technische Schmierstoffe und Kraftstoffe. Bei der Bewertung zählen die verfügbare Fläche, Biodiversität, Transporte und die Nutzung als Nahrungsmittel. Speisefette bestehen aus vielen Triestern und haben meist einen Schmelzbereich.",
  ],
  example: "Zwei Modellfette haben gleich lange Fettsäurereste. Die Probe mit vielen Z-Doppelbindungen besitzt weniger dicht gepackte Ketten und erweicht bei niedrigerer Temperatur.",
  rule: "Fette sind Triester. Die Geometrie und Packung der Fettsäurereste beeinflussen ihren Schmelzbereich.",
  terms: [["Glycerin", "HO–CH₂–CH(OH)–CH₂–OH", "Drei Hydroxygruppen"], ["Triester", "Drei Gruppen –O–C(=O)–R", "Je eine Gruppe pro Fettsäurerest"]],
  scenes: [
    ["Bau", "Glycerin + Fettsäuren", "Drei Esterbindungen", "Fettmolekül", q("Wie viele Fettsäurereste sind gebunden?", "Drei.", "Zwei.", "Einer.", "Alle drei Hydroxygruppen des Glycerins sind verestert.", "Zähle die OH-Gruppen in Glycerin.")],
    ["Gesättigte Ketten", "Gerade Ketten", "Engere Packung", "Höherer Schmelzbereich", q("Was begünstigt die engere Packung?", "London-Wechselwirkungen zwischen Ketten.", "Kovalente Verknüpfung aller Moleküle.", "Ionenbildung bei Raumtemperatur.", "Dichter Kontakt vieler Atome verstärkt die Summe der London-Wechselwirkungen.", "Unterscheide Kräfte zwischen Molekülen von Bindungen.")],
    ["Z-Doppelbindung", "Knick im Rest", "Lockere Packung", "Niedrigerer Schmelzbereich", q("Warum erleichtert der Knick das Schmelzen?", "Die Ketten können weniger dicht aneinanderliegen.", "Ein Knick trennt den Rest sofort vom Glycerin.", "Z-Doppelbindungen sind Ionen.", "Die Anziehung im Packungsverband wirkt meist weniger stark.", "Vergleiche gleich lange Ketten.")],
  ],
  check: q("Was ist ein Strukturmerkmal eines Fettmoleküls?", "Drei Estergruppen am Glyceringerüst.", "Drei freie Hydroxygruppen am Glycerin.", "Drei getrennte Carboxylat-Ionen.", "Jede Hydroxygruppe des Glycerins ist verestert.", "Ein Fett ist ein Triester."),
  transfer: [
    q("Warum schmilzt Speisefett meist innerhalb eines Bereichs?", "Es enthält unterschiedliche Triester.", "Jedes einzelne Fettmolekül muss einzeln verdampfen.", "Es ist ein reines Element.", "Die Komponenten des Gemischs haben verschiedene Schmelzeigenschaften.", "Unterscheide Reinstoff und Gemisch."),
    q("Was ist beim Vergleich Pflanzenöl aus Anbau und Öl aus einem Abfallstrom relevant?", "Zusätzlicher Flächenbedarf und konkurrierende Nahrungsmittelnutzung.", "Nur die Farbe im Tank.", "Nur die Anzahl an O-Atomen im Ester.", "Rohstoffherkunft beeinflusst Flächen- und Ressourcennutzung.", "Wähle ein Kriterium für die gesamte Lieferkette."),
  ],
});

reactionLesson(ORGANIK, {
  id: "tenside-waschmittel",
  draw: tensideStructure,
  title: "Tenside, Seifen und Waschmittel",
  bindings: { NTG: 4 },
  why: "Tenside helfen Wasser beim Benetzen, lösen Fettverschmutzungen aus Textilien und stabilisieren manche Emulsionen.",
  explanation: [
    "Tenside besitzen einen hydrophilen Kopf und einen hydrophoben Rest. An der Grenzfläche liegen die Köpfe im Wasser, während die Reste Kontakt zur Luft oder zum Öl suchen. Das senkt die Oberflächenspannung. Bei passender Konzentration können sich Mizellen bilden, in denen hydrophobe Reste nach innen weisen.",
    "Seifen sind Salze von Fettsäuren. Calcium- und Magnesium-Ionen im harten Wasser können schwer lösliche Kalkseifen bilden. In saurem Milieu werden Carboxylat-Ionen zu schwerer wasserlöslichen Fettsäuren protoniert. Seifenlösungen reagieren durch die Protolyse des Carboxylats basisch.",
    "Moderne Waschmittel können neben synthetischen Tensiden Wasserenthärter, Enzyme und Bleichmittel enthalten. Die Zusammensetzung hängt vom Produkt ab. Für Funktion und Umwelt vergleichst du Dosierung bei Wasserhärte, Waschtemperatur, Verbrauch und Stoffeinträge ins Abwasser. Emulgatoren stabilisieren fein verteilte Öl- oder Wassertröpfchen über die Grenzfläche.",
  ],
  example: "In hartem Wasser fallen aus einer passenden Seifenlösung schwer lösliche Calciumsalze der Fettsäuren aus. Ein geeignetes synthetisches Tensid bleibt unter diesen Bedingungen eher wirksam.",
  rule: "Amphiphil bedeutet wasserliebender Kopf und wassermeidender Rest. Das erklärt den Einbau an einer Grenzfläche.",
  terms: [["Seife", "R–COO⁻", "Carboxylat mit langem Kohlenwasserstoffrest"], ["Mizelle", "Köpfe außen, Reste innen", "Typische Orientierung in Wasser"], ["Wasserenthärter", "Bindet oder entfernt Härte-Ionen", "Unterstützt das Waschen in hartem Wasser."]],
  scenes: [
    ["Grenzfläche", "Öl + Wasser", "Tensid richtet sich aus", "Kopf im Wasser", q("Wohin weist der hydrophobe Rest?", "Zum Öl.", "Tief ins Wasser.", "Er wird zu einem Calcium-Ion.", "Der unpolare Rest wechselwirkt bevorzugt mit der Ölphase.", "Vergleiche Kopf und Rest.")],
    ["Hartes Wasser", "Seife + Ca²⁺", "Schwer lösliches Salz", "Kalkseife", q("Was verringert die Wirkung?", "Carboxylat wird in einem Niederschlag gebunden.", "Wasser verschwindet.", "Calcium spaltet alle Ölketten kovalent.", "Weniger gelöstes Tensid steht zur Verfügung.", "Verfolge die Carboxylat-Ionen.")],
    ["Waschmittel", "Tenside + Zusätze", "Aufgaben verteilen", "Benetzen und lösen", q("Welche Aufgabe kann ein Enzym übernehmen?", "Bestimmte Fleckenbestandteile abbauen.", "Alle Härte-Ionen zu Metall reduzieren.", "Waschwasser in Öl umwandeln.", "Enzyme spalten passende organische Bestandteile.", "Unterscheide Enzym und Wasserenthärter.")],
  ],
  check: q("Wie sind die Teilchen in einer typischen Mizelle in Wasser orientiert?", "Hydrophile Köpfe außen, hydrophobe Reste innen.", "Hydrophobe Reste außen, hydrophile Köpfe innen.", "Alle Ketten sind kovalent miteinander verknüpft.", "Die Köpfe bleiben in Kontakt mit Wasser.", "Ordne den wasserliebenden Teil zu."),
  transfer: [
    q("Warum fällt saure Seife schlechter löslich aus?", "Carboxylat-Ionen werden zu Fettsäuren protoniert.", "Die Lösung wird zu destilliertem Wasser.", "Alle Fettsäurereste bekommen zusätzliche negative Ladung.", "Das ungeladene Molekül mit langer Kette ist schlechter wasserlöslich.", "Wende das Brønsted-Konzept auf R–COO⁻ an."),
    q("Welche Informationen helfen beim Vergleich zweier Waschmittel für dieselbe Wäsche?", "Dosierung, Wasserhärte, Waschtemperatur und Angaben zu Inhaltsstoffen.", "Ausschließlich die Verpackungsfarbe.", "Nur die Anzahl an Duftstoffen.", "Die Angaben betreffen die wirksame Anwendung und mögliche Umweltbelastung.", "Vergleiche dieselbe Waschaufgabe unter denselben Bedingungen."),
  ],
});
