import { assContent } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { condensationDrawing, painkillerDrawing, retroDrawing } from "../lab/structures";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const SCHMERZMITTEL = reactionStage(
  "schmerzmittel",
  4,
  "Schmerzmittel",
  "Wirkstoffe, Kondensation, Retrosynthese, Synthese und Analyse, Wirkung und Darreichungsformen",
  "#6b3db2",
  "🧪",
  "C11 LB 3.2 (NTG): Schmerzmittel",
  3,
  "Pharmazeut",
);

reactionLesson(SCHMERZMITTEL, {
  id: "schmerzmittel-ueberblick",
  title: "Frei verkäufliche Schmerzmittel und ihre Wirkstoffe",
  why: "Acetylsalicylsäure, Ibuprofen und Paracetamol liegen in fast jeder Hausapotheke; ihre Molekülstruktur erklärt Wirkung und Risiken.",
  explanation: [
    "Acetylsalicylsäure (ASS) trägt am Benzolring eine Carboxygruppe und eine Estergruppe. Ibuprofen hat ebenfalls eine Carboxygruppe und ein Stereozentrum; wirksam ist vor allem das (S)-Enantiomer. Paracetamol besitzt eine phenolische Hydroxygruppe und eine Amidgruppe. ASS und Ibuprofen wirken schmerzstillend, fiebersenkend und entzündungshemmend; Paracetamol wirkt schmerzstillend und fiebersenkend, aber kaum entzündungshemmend.",
    "Eine Tablette enthält neben dem Wirkstoff Hilfsstoffe wie Stärke, Cellulose oder Überzugsmittel. Die Zusammensetzung steht in der Packungsbeilage; die qualitative Analyse zeigt, welche Stoffe enthalten sind, die quantitative, wie viel davon.",
    "Jeder Wirkstoff hat Nebenwirkungen: ASS und Ibuprofen können die Magenschleimhaut schädigen, ASS hemmt die Blutgerinnung. Paracetamol schädigt bei Überdosierung die Leber. Wer sehr häufig Schmerzmittel nimmt, riskiert Kopfschmerzen durch den Übergebrauch. Angaben zum Schmerzmittelkonsum recherchierst du bei amtlichen Stellen und bewertest die Anwendung mit dem Wissen über die Moleküle.",
  ],
  example: "Auf einer Packung steht: „500 mg Acetylsalicylsäure; sonstige Bestandteile: Maisstärke, Cellulosepulver“. Der Wirkstoff macht nur einen Teil der Tablettenmasse aus. Die Carboxygruppe macht ASS zu einer schwachen Säure; deshalb lässt sich ihr Gehalt mit Natronlauge titrieren.",
  rule: "ASS: Carboxy- und Estergruppe. Ibuprofen: Carboxygruppe, Stereozentrum. Paracetamol: Hydroxy- und Amidgruppe. Jeder Wirkstoff hat Nebenwirkungen; dosieren nach Packungsbeilage.",
  terms: [
    ["Acetylsalicylsäure", "Carboxygruppe + Estergruppe", "schmerzstillend, entzündungshemmend, gerinnungshemmend"],
    ["Ibuprofen", "Carboxygruppe, Stereozentrum", "schmerzstillend, entzündungshemmend"],
    ["Paracetamol", "Hydroxygruppe + Amidgruppe", "schmerzstillend, fiebersenkend; Leber bei Überdosis"],
  ],
  scenes: [
    ["ASS", "Benzolring", "–COOH und –O–CO–CH₃", "Säure und Ester", q("Welche funktionellen Gruppen trägt Acetylsalicylsäure?", "Eine Carboxygruppe und eine Estergruppe.", "Eine Amidgruppe und eine Hydroxygruppe.", "Zwei Aminogruppen.", "ASS ist der Ester aus Salicylsäure und Ethansäure.", "Woran erkennst du –COO–?")],
    ["Ibuprofen", "Benzolring", "C* mit –COOH", "Enantiomere", q("Warum gibt es Ibuprofen in zwei spiegelbildlichen Formen?", "Es besitzt ein Stereozentrum mit vier verschiedenen Substituenten.", "Es enthält eine Doppelbindung mit cis und trans.", "Es ist ein Disaccharid.", "Ein asymmetrisches C-Atom führt zu Enantiomeren.", "Suche das C-Atom mit vier verschiedenen Gruppen.")],
    ["Paracetamol", "Benzolring", "–OH und –NH–CO–CH₃", "Phenol und Amid", q("Über welche Gruppe ist die Acetylgruppe bei Paracetamol gebunden, über welche bei ASS?", "Bei Paracetamol über eine Amidgruppe (–NH–CO–), bei ASS über eine Estergruppe (–O–CO–).", "Bei beiden über eine Estergruppe.", "Bei Paracetamol über eine Carboxygruppe, bei ASS über eine Amidgruppe.", "Paracetamol ist ein acetyliertes Amin, ASS ein acetyliertes Phenol.", "Welches Atom bindet die Acetylgruppe?")],
  ],
  check: q("Welches Schmerzmittel wirkt kaum entzündungshemmend?", "Paracetamol.", "Ibuprofen.", "Acetylsalicylsäure.", "Paracetamol hemmt die Cyclooxygenasen im entzündeten Gewebe nur schwach.", "Vergleiche die Wirkungen der drei Wirkstoffe in der Tabelle."),
  transfer: [
    q("Warum soll man vor einer Zahnoperation kein ASS nehmen, ohne den Arzt zu fragen?", "ASS hemmt die Blutgerinnung; es kann stärker bluten.", "ASS betäubt den Zahn nicht.", "ASS ist ein Antazidum.", "Die gerinnungshemmende Wirkung hält mehrere Tage an.", "Welche Nebenwirkung betrifft das Blut?"),
    q("Warum ist es riskant, zwei verschiedene Grippemittel gleichzeitig zu nehmen?", "Beide können denselben Wirkstoff wie Paracetamol enthalten; die Gesamtdosis kann zu hoch werden.", "Verschiedene Packungen enthalten immer verschiedene Stoffe.", "Grippemittel enthalten keine Wirkstoffe.", "Die Zusammensetzung steht in der Packungsbeilage; Wirkstoffe addieren sich.", "Lies die Wirkstoffe auf beiden Packungen."),
  ],
  draw: painkillerDrawing,
});

reactionLesson(SCHMERZMITTEL, {
  id: "kondensation-ester-amid",
  title: "Kondensation: Carbonsäureester und Carbonsäureamide",
  why: "ASS ist ein Ester, Paracetamol ein Amid; beide entstehen nach demselben Mechanismus.",
  explanation: [
    "Bei einer Kondensation verbinden sich zwei Moleküle unter Abspaltung eines kleinen Moleküls, meist Wasser. Das C-Atom der Carboxygruppe trägt eine positive Partialladung, weil die beiden O-Atome elektronegativer sind. Ein Katalysator (Oxonium-Ionen) protoniert das Carbonyl-O-Atom und verstärkt diese positive Ladung.",
    "Das O-Atom eines Alkohols greift mit einem freien Elektronenpaar das positivierte C-Atom an (nukleophiler Angriff). Nach einer Protonenwanderung wird ein Wassermolekül abgespalten, zuletzt wird das Proton wieder abgegeben: Es entsteht ein Carbonsäureester, der Katalysator liegt wieder vor. Die Veresterung ist eine Gleichgewichtsreaktion; die Rückreaktion ist die Hydrolyse.",
    "Bei der Bildung eines Carbonsäureamids greift statt des O-Atoms das N-Atom einer Aminogruppe an, es entsteht die Gruppe –CO–NH–. Die Peptidbindung ist eine solche Amidbindung. Im Labor setzt man statt der Carbonsäure oft ihr Anhydrid ein, zum Beispiel Ethansäureanhydrid; dann wird Ethansäure statt Wasser abgespalten.",
  ],
  example: "Ethansäure und Ethanol reagieren mit Schwefelsäure als Katalysator zu Ethansäureethylester und Wasser: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O. Das O-Atom der Ethanol-Hydroxygruppe greift das Carbonyl-C-Atom der Ethansäure an.",
  rule: "Carbonsäure + Alkohol ⇌ Ester + Wasser; Carbonsäure + Amin → Amid + Wasser. Mechanismus: Protonierung, nukleophiler Angriff am Carbonyl-C, Protonenwanderung, Abspaltung von H₂O, Deprotonierung.",
  terms: [
    ["Veresterung", "R–COOH + R′–OH ⇌ R–COO–R′ + H₂O", "säurekatalysiert, Gleichgewicht"],
    ["Amidbildung", "R–COOH + R′–NH₂ → R–CO–NH–R′ + H₂O", "N-Atom greift an"],
    ["Nukleophiler Angriff", "freies Elektronenpaar → Carbonyl-C (δ+)", "Schlüsselschritt der Kondensation"],
  ],
  scenes: [
    ["Ester", "R–COOH + HO–R′", "Kondensation", "R–COO–R′ + H₂O", q("Welches Atom greift bei der Veresterung das Carbonyl-C-Atom an?", "Das O-Atom der Hydroxygruppe des Alkohols.", "Das H-Atom des Alkohols.", "Das C-Atom des Alkohols.", "Das O-Atom besitzt freie Elektronenpaare und greift das positiv polarisierte C an.", "Wer hat freie Elektronenpaare?")],
    ["Amid", "R–COOH + H₂N–R′", "Kondensation", "R–CO–NH–R′ + H₂O", q("Was unterscheidet die Amidbildung von der Veresterung im Mechanismus?", "Statt eines O-Atoms greift das N-Atom einer Aminogruppe an.", "Bei der Amidbildung wird kein Wasser abgespalten.", "Es greift ein Carbonyl-O-Atom an.", "Der Ablauf ist gleich, nur das angreifende Atom ist ein anderes.", "Welche Gruppe trägt das Amin?")],
    ["Peptid", "Gly + Ala", "Kondensation", "Peptidbindung", q("Warum ist die Peptidbindung eine Amidbindung?", "Sie entsteht aus der Carboxygruppe eines und der Aminogruppe eines anderen Bausteins: –CO–NH–.", "Sie enthält eine Estergruppe.", "Sie ist eine Wasserstoffbrücke.", "Dieselbe Gruppe –CO–NH– wie in Paracetamol.", "Welche Gruppen reagieren?")],
  ],
  check: q("Wozu dient die Schwefelsäure bei der Veresterung?", "Sie katalysiert: Protonen verstärken die positive Partialladung am Carbonyl-C.", "Sie liefert die Alkoholgruppe.", "Sie wird zum Ester umgesetzt.", "Der Katalysator liegt am Ende unverändert vor.", "Wo wird ein Proton angelagert?"),
  transfer: [
    q("Warum steigt die Ausbeute an Ester, wenn man das entstehende Wasser entfernt?", "Das Gleichgewicht verschiebt sich auf die Seite der Produkte.", "Wasser ist der Katalysator.", "Ohne Wasser entsteht ein Amid.", "Entfernen eines Produkts verschiebt das Gleichgewicht nach rechts.", "Denke an das Prinzip von Le Chatelier."),
    q("Warum zersetzt sich ASS in feuchter Luft langsam und riecht dann nach Essig?", "Die Estergruppe wird durch Wasser hydrolysiert; es entstehen Salicylsäure und Ethansäure.", "ASS oxidiert zu Ethanol.", "ASS bildet ein Amid.", "Die Hydrolyse ist die Rückreaktion der Veresterung.", "Was ist die Rückreaktion der Veresterung?"),
  ],
  draw: condensationDrawing,
});

reactionLesson(SCHMERZMITTEL, {
  id: "retrosynthese",
  title: "Retrosynthese von Wirkstoffen",
  why: "Wer eine Strukturformel rückwärts liest, findet die Ausgangsstoffe und den Reaktionstyp für die Synthese.",
  explanation: [
    "Bei der Retrosynthese zerlegst du das Zielmolekül gedanklich in einfachere Bausteine. Du suchst eine Bindung, die durch eine bekannte Reaktion entsteht, und spaltest sie in Gedanken. Der Pfeil ⇒ zeigt diesen Rückwärtsschritt. Danach prüfst du, ob die Bausteine verfügbar sind.",
    "Eine Estergruppe –COO– spaltest du in eine Carbonsäure und einen Alkohol, eine Amidgruppe –CO–NH– in eine Carbonsäure und ein Amin. Der Reaktionstyp der Hinreaktion ist in beiden Fällen eine Kondensation. Statt der Carbonsäure kann das reaktivere Säureanhydrid eingesetzt werden.",
    "So findest du für ASS: Salicylsäure und Ethansäure (bzw. Ethansäureanhydrid), verknüpft über die phenolische OH-Gruppe. Für Paracetamol: 4-Aminophenol und Ethansäureanhydrid, verknüpft über die Aminogruppe. Für das Lokalanästhetikum Benzocain: 4-Aminobenzoesäure und Ethanol.",
  ],
  example: "Zielmolekül Benzocain (4-Aminobenzoesäureethylester). Die Estergruppe wird gedanklich gespalten: Benzocain ⇒ 4-Aminobenzoesäure + Ethanol. Hinreaktion: säurekatalysierte Veresterung unter Abspaltung von Wasser.",
  rule: "Retrosynthese: Zielmolekül ⇒ Edukte. Ester ⇒ Carbonsäure + Alkohol; Amid ⇒ Carbonsäure + Amin. Hinreaktion: Kondensation.",
  terms: [
    ["Retrosynthese", "Zielmolekül ⇒ Bausteine", "gedankliche Zerlegung"],
    ["Ester-Schnitt", "–COO– ⇒ –COOH + HO–", "Hinreaktion: Veresterung"],
    ["Amid-Schnitt", "–CO–NH– ⇒ –COOH + H₂N–", "Hinreaktion: Amidbildung"],
  ],
  scenes: [
    ["ASS", "Estergruppe", "⇒", "Salicylsäure + Ethansäure", q("Welche Edukte liefert die Retrosynthese von ASS?", "Salicylsäure und Ethansäure (bzw. Ethansäureanhydrid).", "Benzol und Ethanol.", "4-Aminophenol und Ethansäure.", "Die Estergruppe wird in Säure und phenolische OH-Gruppe zerlegt.", "Welche Gruppe schneidest du?")],
    ["Paracetamol", "Amidgruppe", "⇒", "4-Aminophenol + Ethansäure", q("Welcher Reaktionstyp verknüpft 4-Aminophenol und Ethansäureanhydrid zu Paracetamol?", "Eine Kondensation zum Amid.", "Eine Veresterung.", "Eine Neutralisation.", "Die Aminogruppe wird acetyliert; es entsteht –NH–CO–CH₃.", "Welche Gruppe enthält Paracetamol?")],
    ["Benzocain", "Estergruppe", "⇒", "4-Aminobenzoesäure + Ethanol", q("Welcher Alkohol steckt im Benzocain?", "Ethanol.", "Methanol.", "Glycerin.", "Benzocain ist der Ethylester der 4-Aminobenzoesäure.", "Wie viele C-Atome hat der Alkoholrest?")],
  ],
  check: q("Was zeigt der Pfeil ⇒ in einer Retrosynthese?", "Einen gedanklichen Rückwärtsschritt vom Zielmolekül zu den Edukten.", "Eine Gleichgewichtsreaktion.", "Eine Hydrolyse im Magen.", "Retrosynthese plant rückwärts; die Synthese läuft vorwärts.", "In welche Richtung wird geplant?"),
  transfer: [
    q("Ein Molekül enthält eine Estergruppe zwischen Ethansäure und einem Alkohol R–OH. Welche Edukte wählst du?", "Ethansäure (oder Ethansäureanhydrid) und den Alkohol R–OH.", "Ethanol und die Säure R–COOH.", "Zwei Amine.", "Beim Ester-Schnitt bleibt die Säure am Carbonyl-C.", "Auf welcher Seite liegt die C=O-Gruppe?"),
    q("Warum verwendet man für die Synthese von ASS Ethansäureanhydrid statt Ethansäure?", "Es ist reaktiver, die Reaktion läuft schneller und vollständiger.", "Ethansäure ist nicht sauer.", "Ethansäureanhydrid ist ein Amin.", "Anhydride sind stärkere Acylierungsmittel; als Nebenprodukt entsteht Ethansäure.", "Welches Molekül wird abgespalten?"),
  ],
  draw: retroDrawing,
});

reactionLesson(SCHMERZMITTEL, {
  id: "ass-synthese-analyse",
  title: "ASS herstellen, extrahieren und prüfen",
  why: "Ist selbst hergestellte ASS genauso rein wie die aus der Tablette? Extraktion, Chromatographie, Schmelztemperatur und Titration geben die Antwort.",
  explanation: [
    "Synthese: Salicylsäure reagiert mit Ethansäureanhydrid und wenig Säure als Katalysator zu ASS und Ethansäure. Das Produkt kristallisiert in kaltem Wasser aus und wird abgesaugt. Extraktion: Eine zerriebene Tablette wird mit Ethanol versetzt; ASS löst sich, Stärke und Cellulose nicht. Nach dem Filtrieren und Verdunsten des Lösemittels bleibt der Wirkstoff zurück.",
    "Reinheitsprüfung: Auf einer DC-Platte trägst du selbst hergestellte ASS, extrahierte ASS, reine ASS und Salicylsäure als Vergleich auf (Co-Chromatographie). Unter UV-Licht werden die Flecken sichtbar; gleiche Rf-Werte sprechen für denselben Stoff. Eisen(III)-chlorid-Lösung färbt phenolische OH-Gruppen violett und zeigt so Reste von Salicylsäure. Reine ASS schmilzt bei etwa 135 °C; Verunreinigungen senken und verbreitern den Schmelzbereich.",
    "Gehaltsbestimmung: Die Probe wird in kaltem Ethanol gelöst und mit Natronlauge gegen Phenolphthalein titriert. Die Carboxygruppe reagiert im Verhältnis 1 : 1, also n(ASS) = c(NaOH) · V(NaOH). Kalt arbeiten ist wichtig, damit die Estergruppe nicht zusätzlich hydrolysiert wird und Lauge verbraucht.",
  ],
  example: "Eine Tablette verbraucht 27,8 mL Natronlauge (c = 0,100 mol/L). n(ASS) = 0,100 mol/L · 27,8 mL = 2,78 mmol; m = 2,78 mmol · 180,16 g/mol ≈ 501 mg. Das passt zur Angabe „500 mg“.",
  rule: "Synthese: Salicylsäure + Ethansäureanhydrid → ASS + Ethansäure. Prüfen: DC mit Vergleichssubstanzen, FeCl₃-Probe, Schmelztemperatur. Gehalt: n(ASS) = c(NaOH) · V(NaOH), kalt titrieren.",
  terms: [
    ["ASS-Synthese", "Salicylsäure + Ethansäureanhydrid → ASS + Ethansäure", "Veresterung der phenolischen OH-Gruppe"],
    ["Co-Chromatographie", "Probe neben Vergleichssubstanz", "gleicher Rf-Wert → gleicher Stoff"],
    ["Titration der ASS", "n(ASS) = c(NaOH) · V(NaOH)", "kalt, damit der Ester nicht hydrolysiert"],
  ],
  scenes: [
    ["Extraktion", "Tablette + Ethanol", "Filtrieren", "ASS gelöst, Stärke bleibt", q("Warum trennt Ethanol die ASS von der Stärke der Tablette?", "ASS löst sich in Ethanol, Stärke und Cellulose nicht.", "Ethanol zersetzt die Stärke zu ASS.", "Stärke verdampft mit dem Ethanol.", "Unterschiedliche Löslichkeit ist das Prinzip der Extraktion.", "Was löst sich, was bleibt im Filter?")],
    ["DC-Vergleich", "Probe neben Salicylsäure", "UV-Licht", "zweiter Fleck?", q("Deine selbst hergestellte ASS zeigt einen zweiten Fleck auf Höhe der Salicylsäure. Was folgt?", "Das Produkt enthält noch Salicylsäure; es ist nicht rein.", "Der Fleck beweist reine ASS.", "Salicylsäure und ASS haben immer denselben Rf-Wert.", "Co-Chromatographie identifiziert Verunreinigungen über den Rf-Wert.", "Wem entspricht der zweite Fleck?")],
    ["Schmelzen", "Probe im Schmelzpunktgerät", "Erhitzen", "125 bis 131 °C", q("Die Probe schmilzt zwischen 125 und 131 °C. Was schließt du?", "Sie ist verunreinigt: Der Schmelzbereich liegt tiefer und ist breit.", "Sie ist besonders rein.", "Es ist Paracetamol.", "Reine Stoffe schmelzen scharf; Verunreinigungen senken die Schmelztemperatur.", "Wo liegt die Schmelztemperatur reiner ASS?")],
  ],
  check: q("Warum titriert man ASS in kaltem Ethanol und nicht in heißer Lauge?", "Heiß würde auch die Estergruppe hydrolysiert und zusätzlich Lauge verbrauchen.", "Kaltes Ethanol färbt Phenolphthalein.", "In heißer Lauge löst sich ASS nicht.", "Nur die Carboxygruppe soll reagieren: Verhältnis 1 : 1.", "Welche zweite Gruppe könnte mit Lauge reagieren?"),
  transfer: [
    q("Warum zeigt reine ASS mit Eisen(III)-chlorid keine Violettfärbung, Salicylsäure aber schon?", "Die phenolische OH-Gruppe ist in der ASS verestert, in Salicylsäure frei.", "ASS enthält kein Kohlenstoff.", "Eisen(III)-chlorid reagiert nur mit Estern.", "Die Probe weist freie phenolische OH-Gruppen nach.", "Welche Gruppe ist in der ASS verestert?"),
    q("Eine Tablette mit der Angabe 500 mg liefert bei der Titration nur 430 mg. Nenne eine fachliche Erklärung.", "Ein Teil der ASS wurde zu Salicylsäure und Ethansäure hydrolysiert, etwa durch Feuchtigkeit bei der Lagerung.", "Die Tablette enthält mehr Stärke als ASS.", "Natronlauge reagiert nicht mit ASS.", "Zersetzung verringert den Wirkstoffgehalt.", "Was passiert mit der Estergruppe in feuchter Luft?"),
  ],
  lab: makeLab("ass-titration"),
  practice: assContent,
});

reactionLesson(SCHMERZMITTEL, {
  id: "cox-hemmung",
  title: "Wie Schmerzmittel an der Cyclooxygenase wirken",
  why: "Schmerz ist ein Warnsignal; Schmerzmittel greifen an einem Enzym an, das Botenstoffe für Schmerz, Fieber und Entzündung bildet.",
  explanation: [
    "Stark vereinfacht: Wird Gewebe verletzt, setzen Zellen Arachidonsäure aus ihren Membranen frei. Das Enzym Cyclooxygenase (COX) wandelt sie in Prostaglandine um. Diese Botenstoffe machen die Schmerzrezeptoren empfindlicher, fördern Entzündung und Fieber. Nervenzellen leiten das Signal zum Gehirn, wo der Schmerz bewusst wird.",
    "Ibuprofen bindet reversibel im aktiven Zentrum der COX und blockiert es, solange genug Wirkstoff vorhanden ist; wird er abgebaut, arbeitet das Enzym wieder. ASS überträgt ihre Acetylgruppe auf eine Aminocarbonsäure im aktiven Zentrum und hemmt das Enzym irreversibel. Paracetamol hemmt die COX vor allem im Zentralnervensystem und kaum im entzündeten Gewebe.",
    "Die COX bildet auch Prostaglandine, die die Magenschleimhaut schützen, und in den Blutplättchen einen Stoff, der die Gerinnung fördert. Daher kommen die Nebenwirkungen auf den Magen und die gerinnungshemmende Wirkung der ASS. Blutplättchen können kein neues Enzym bilden; die Hemmung durch ASS hält deshalb mehrere Tage an.",
  ],
  example: "Nach einer Sportverletzung schwillt das Knie an und schmerzt. Ibuprofen hemmt die COX im entzündeten Gewebe, es entstehen weniger Prostaglandine: Schmerz und Schwellung nehmen ab. Nach einigen Stunden ist der Wirkstoff abgebaut, die COX arbeitet wieder, die nächste Dosis kann nötig werden.",
  rule: "COX: Arachidonsäure → Prostaglandine (Schmerz, Entzündung, Fieber). Ibuprofen: reversible Hemmung. ASS: irreversible Hemmung durch Acetylierung. Paracetamol: vor allem zentral, kaum entzündungshemmend.",
  terms: [
    ["Cyclooxygenase (COX)", "Arachidonsäure → Prostaglandine", "Enzym der Schmerz- und Entzündungsreaktion"],
    ["Reversible Hemmung", "Ibuprofen", "endet, wenn der Wirkstoff abgebaut ist"],
    ["Irreversible Hemmung", "ASS acetyliert das aktive Zentrum", "Enzym bleibt dauerhaft gehemmt"],
  ],
  scenes: [
    ["Verletzung", "Arachidonsäure", "COX", "Prostaglandine", q("Welche Aufgabe haben Prostaglandine bei einer Verletzung?", "Sie machen Schmerzrezeptoren empfindlicher und fördern die Entzündung.", "Sie bauen das verletzte Gewebe direkt wieder auf.", "Sie hemmen die Cyclooxygenase.", "Prostaglandine sind Botenstoffe der Schmerz- und Entzündungsreaktion.", "Was bildet die COX?")],
    ["Ibuprofen", "aktives Zentrum", "reversibel blockiert", "COX wieder aktiv nach Abbau", q("Warum muss man Ibuprofen bei anhaltenden Schmerzen mehrmals täglich nehmen?", "Die Hemmung ist reversibel; ist der Wirkstoff abgebaut, arbeitet die COX wieder.", "Ibuprofen zerstört die COX dauerhaft.", "Ibuprofen wirkt erst nach Tagen.", "Reversibel gebundene Hemmstoffe lösen sich wieder.", "Wie lange bleibt der Wirkstoff gebunden?")],
    ["ASS", "aktives Zentrum", "acetyliert", "dauerhaft gehemmt", q("Warum hält die gerinnungshemmende Wirkung der ASS länger an als der Wirkstoff im Blut?", "ASS hemmt die COX der Blutplättchen irreversibel, und diese können kein neues Enzym bilden.", "ASS bleibt wochenlang im Blut.", "ASS bildet neue Blutplättchen.", "Erst neue Blutplättchen haben wieder aktive COX.", "Ist die Hemmung reversibel?")],
  ],
  check: q("Wodurch unterscheidet sich die Hemmung der COX durch ASS von der durch Ibuprofen?", "ASS hemmt irreversibel durch Übertragung einer Acetylgruppe, Ibuprofen reversibel.", "Beide hemmen irreversibel.", "Ibuprofen acetyliert das Enzym.", "ASS bildet eine kovalente Bindung zum Enzym.", "Welcher Wirkstoff hat eine Acetylgruppe?"),
  transfer: [
    q("Warum können ASS und Ibuprofen den Magen schädigen?", "Sie hemmen auch die Bildung schützender Prostaglandine der Magenschleimhaut.", "Sie enthalten Salzsäure.", "Sie neutralisieren die Magensäure.", "Die COX bildet auch Schutzstoffe.", "Welche Prostaglandine braucht der Magen?"),
    q("Warum eignet sich Paracetamol weniger bei einer entzündeten Sehne?", "Es hemmt die COX im entzündeten Gewebe kaum und wirkt daher kaum entzündungshemmend.", "Es wirkt nur gegen Sodbrennen.", "Es ist zu stark entzündungshemmend.", "Paracetamol wirkt vor allem zentral.", "Wo wirkt Paracetamol vor allem?"),
    q("Vor manchen Operationen wird ASS mehrere Tage vorher abgesetzt, bei Ibuprofen genügt oft ein Tag. Erkläre den Unterschied.", "ASS hemmt die COX der Blutplättchen irreversibel; erst neu gebildete Blutplättchen fördern die Gerinnung wieder. Ibuprofen hemmt reversibel und ist schnell abgebaut.", "Ibuprofen hemmt die Blutgerinnung stärker als ASS.", "ASS wird langsamer resorbiert als Ibuprofen.", "Eine irreversible Hemmung endet erst, wenn neues Enzym oder neue Zellen gebildet werden.", "Welche der beiden Hemmungen ist irreversibel?"),
  ],
  lab: makeLab("cox-hemmung"),
});

reactionLesson(SCHMERZMITTEL, {
  id: "darreichungsformen",
  title: "Darreichungsformen: Wirkungseintritt und Wirkungsdauer",
  why: "Derselbe Wirkstoff wirkt als Brausetablette schneller und als Retardtablette länger; die Darreichungsform steuert den Verlauf.",
  explanation: [
    "Ein Wirkstoff muss sich lösen, resorbiert werden und ins Blut gelangen, bevor er wirkt. Eine Brausetablette ist beim Trinken schon gelöst; der Wirkstoff wird schnell aufgenommen. Eine Filmtablette muss im Magen erst zerfallen. Eine magensaftresistente Tablette hat einen Überzug, der sich erst im Dünndarm bei höherem pH-Wert löst; sie schützt den Magen oder einen säureempfindlichen Wirkstoff.",
    "Eine Retardtablette gibt den Wirkstoff über eine Matrix langsam frei. Der Wirkstoffspiegel steigt langsamer, bleibt aber länger über der Wirkschwelle; man nimmt sie seltener ein. Weitere Darreichungsformen sind Zäpfchen, Säfte, Injektionen und Pflaster.",
    "Zum Vergleich trägst du den Wirkstoffspiegel im Blut gegen die Zeit auf. Wirkungseintritt ist der Zeitpunkt, ab dem der Spiegel die Wirkschwelle überschreitet, Wirkungsdauer die Zeit über der Schwelle. Gleichzeitig baut der Körper den Wirkstoff ab, bei Ibuprofen mit einer Halbwertszeit von etwa zwei Stunden.",
  ],
  example: "Im Modell liegt der Spiegel einer Brausetablette schon nach einer halben Stunde über der Wirkschwelle, fällt aber nach einigen Stunden wieder darunter. Die Retardtablette erreicht die Schwelle später, wirkt aber nach 8 Stunden noch. Die magensaftresistente Tablette zeigt in der ersten Stunde noch keinen Wirkstoff im Blut.",
  rule: "Wirkungseintritt: gelöst (Brause) schnell, Film langsamer, magensaftresistent verzögert. Wirkungsdauer: Retard am längsten. Wirkung, solange der Spiegel über der Wirkschwelle liegt.",
  terms: [
    ["Brausetablette", "Wirkstoff schon gelöst", "schneller Wirkungseintritt"],
    ["Magensaftresistent", "Überzug löst sich erst im Dünndarm", "verzögert, schont den Magen"],
    ["Retardtablette", "langsame Freisetzung aus einer Matrix", "lange Wirkungsdauer"],
  ],
  scenes: [
    ["Brausetablette", "gelöster Wirkstoff", "schnelle Resorption", "schneller Eintritt", q("Warum wirkt eine Brausetablette schneller als eine Filmtablette mit gleichem Wirkstoff?", "Der Wirkstoff ist schon gelöst und kann sofort resorbiert werden.", "Sie enthält mehr Wirkstoff.", "Brausetabletten werden nicht abgebaut.", "Der Zerfall und das Lösen im Magen entfallen.", "Was muss mit einer Tablette zuerst passieren?")],
    ["Magensaftresistent", "Überzug", "löst sich bei höherem pH", "Wirkung im Dünndarm", q("Warum löst sich ein magensaftresistenter Überzug erst im Dünndarm?", "Er ist im sauren Magen beständig und löst sich erst bei höherem pH-Wert.", "Im Dünndarm ist es heißer.", "Er wird von Amylase gespalten.", "Der Überzug ist pH-abhängig löslich.", "Wie unterscheidet sich der pH-Wert von Magen und Dünndarm?")],
    ["Retardtablette", "Matrix", "langsame Freisetzung", "lange Wirkung", q("Warum darf man eine Retardtablette meist nicht zerkleinern?", "Die Matrix wird zerstört, der ganze Wirkstoff würde auf einmal frei.", "Sie würde dann gar nicht mehr wirken.", "Zerkleinern macht sie magensaftresistent.", "Die langsame Freisetzung hängt an der intakten Matrix.", "Was steuert die Freisetzung?")],
  ],
  check: q("Welche Darreichungsform eignet sich, wenn ein Schmerzmittel die ganze Nacht wirken soll?", "Eine Retardtablette.", "Eine Brausetablette.", "Eine Filmtablette.", "Die langsame Freisetzung hält den Spiegel lange über der Wirkschwelle.", "Welche Form hat die längste Wirkungsdauer?"),
  transfer: [
    q("Warum wird ASS zur Vorbeugung von Herzinfarkten oft magensaftresistent angeboten?", "Der Überzug schont bei täglicher Einnahme die Magenschleimhaut.", "Damit sie im Magen schneller wirkt.", "Weil ASS im Dünndarm nicht resorbiert wird.", "Bei Dauereinnahme zählt der Schutz des Magens mehr als ein schneller Wirkungseintritt.", "Wo löst sich der Überzug?"),
    q("Bei starken Kopfschmerzen soll das Mittel schnell wirken. Welche Form ist sinnvoll?", "Eine Brausetablette oder ein gelöstes Präparat.", "Eine Retardtablette.", "Eine magensaftresistente Tablette.", "Gelöste Wirkstoffe erreichen die Wirkschwelle am schnellsten.", "Welche Form hat den schnellsten Wirkungseintritt?"),
  ],
  lab: makeLab("darreichung"),
});
