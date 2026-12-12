import {
  aciditaetAufgabe,
  destillationAufgabe,
  loeslichkeitAufgabe,
  nomenklaturAufgabe,
  veresterungAufgabe,
} from "../exercises/gen-lb2";
import { makeLab } from "../lab/definitions";
import { arrow, circle, line, open, path, rect, text } from "../lab/svg";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const ORGANIK = reactionStage(
  "organik",
  2,
  "Funktionelle Gruppen und Reaktionsmechanismen der organischen Chemie",
  "Nomenklatur, Elementnachweis, Lösemittel, Halogenierung, Acidität und Ester",
  "#c2410c",
  "⌬",
  { T: 2, ABU: 2 },
  "Organiker",
);

reactionLesson(ORGANIK, {
  id: "funktionelle-gruppen-nomenklatur",
  title: "Funktionelle Gruppen benennen und vergleichen",
  why: "Auf Etiketten von Reinigern, Kosmetik und Kunststoffen stehen Namen wie Propan-2-ol oder Ethylethanoat. Wer sie lesen kann, weiß, welche Gruppe im Molekül steckt und welche Eigenschaften der Stoff hat.",
  explanation: [
    "Ein organisches Molekül besteht aus einem Kohlenwasserstoffgerüst und meist aus einer funktionellen Gruppe: dem Teil des Moleküls, der die charakteristischen Eigenschaften bestimmt. Alkohole tragen die Gruppe −OH, Aldehyde die Gruppe −CHO, Ketone eine C=O-Gruppe in der Kette, Carbonsäuren die Gruppe −COOH und Ester die Gruppe −CO−O−. Halogenkohlenwasserstoffe tragen stattdessen ein Halogenatom wie Chlor oder Brom am C-Atom.",
    "Der Name entsteht aus drei Angaben: der Zahl der C-Atome in der längsten Kette, der funktionellen Gruppe und ihrer Position. Ethanol hat zwei C-Atome in der Kette und die Hydroxygruppe sitzt an C-Atom 1. Die Positionsangabe steht im Namen, sobald mehrere Möglichkeiten bestehen: Propan-1-ol und Propan-2-ol, Butan-1-ol und Butan-2-on. Die kleinste mögliche Nummer wird vergeben, bei Ketonen nie die 1, bei Aldehyden und Carbonsäuren immer die 1.",
    "Der Vergleich mit dem zugrunde liegenden Alkan zeigt die Wirkung der Gruppe: Ethanol siedet bei 78,4 °C, Ethan bei −88,6 °C. Die polare Gruppe sorgt für stärkere zwischenmolekulare Wechselwirkungen, deshalb sind Alkohole, Carbonsäuren und Ketone besser in Wasser löslich als die entsprechenden Alkane und haben höhere Siedepunkte. Genau diese Unterschiede entscheiden, wofür ein Stoff im Alltag und in der Technik eingesetzt wird.",
  ],
  example: "Du sollst Butan-2-on benennen: Die längste Kette hat vier C-Atome, die C=O-Gruppe sitzt an C-Atom 2, also lautet der Name Butan-2-on. Die Summenformel ist C₄H₈O, der Siedepunkt beträgt 79,6 °C. Zum Vergleich: Butan, der Kohlenwasserstoff ohne Gruppe, siedet bei −0,5 °C und ist in Wasser unlöslich, Butan-2-on ist löslich.",
  rule: "Name = C-Zahl der längsten Kette + funktionelle Gruppe + kleinste Positionsangabe. Die Gruppe entscheidet die Eigenschaften: polar heißt besser löslich in Wasser.",
  terms: [
    ["Funktionelle Gruppen", "Alkohol −OH · Aldehyd −CHO · Keton >C=O · Carbonsäure −COOH · Ester −CO−O−", "bestimmen die charakteristischen Eigenschaften"],
    ["Nomenklatur", "Kette: C-Zahl · Gruppe: Endung · Position: kleinste Zahl", "so wird der Name gebildet"],
    ["Vergleich mit dem Alkan", "C₃H₈ Propan −42,1 °C · C₃H₈O Propan-1-ol 97,2 °C", "die Gruppe hebt den Siedepunkt"],
  ],
  scenes: [
    ["Alkohol", "Ethanol", "Funktionelle Gruppe", "−OH am C-Atom", q("Woran erkennst du Ethanol als Alkohol?", "An der Hydroxygruppe −OH, die an das C-Atom gebunden ist.", "An einer Doppelbindung zwischen zwei C-Atomen.", "An der Gruppe −COOH am Kettenende.", "Die Hydroxygruppe −OH am C-Atom kennzeichnet den Alkohol.", "Welches Atom trägt den Wasserstoff?")],
    ["Aldehyd oder Keton", "Ethanal mit der Gruppe −CHO am Kettenende", "Vergleich", "Propanon mit der Gruppe >C=O in der Kette", q("Worin unterscheiden sich Ethanal und Propanon?", "Ethanal trägt die CHO-Gruppe am Kettenende, Propanon die C=O-Gruppe in der Kette.", "Ethanal ist ein Alkohol, Propanon ein Keton.", "Beide Moleküle tragen dieselbe funktionelle Gruppe.", "Die Aldehydgruppe sitzt am Kettenende, die Ketogruppe in der Kette.", "Wo sitzt die Doppelbindung zum Sauerstoff?")],
    ["Ester", "Ethanol und Ethansäure", "Veresterung", "Ethylethanoat und Wasser", q("Welche Aussage zum Ethylethanoat stimmt?", "Es entsteht aus Ethanol und Ethansäure, dabei wird Wasser abgespalten.", "Es entsteht aus Ethan und Ethansäure, ohne dass Wasser abgespalten wird.", "Es ist ein Kohlenwasserstoff ohne Sauerstoffatom.", "Bei der Veresterung wird Wasser abgespalten, und der Ester besitzt die Gruppe −CO−O−.", "Was passiert bei der Veresterung mit den Atomen?")],
  ],
  check: q("Wie heißt die Verbindung mit drei C-Atomen, einer C=O-Gruppe an C-Atom 2 und der Summenformel C₃H₆O?", "Propan-2-on.", "Propanal.", "Propan-1-on.", "Die Ketogruppe sitzt an C-Atom 2, deshalb lautet der systematische Name Propan-2-on; verkürzt sagt man Propanon.", "Welche Stellung ist bei drei C-Atomen möglich?"),
  transfer: [
    q("Ein Lösungsmittel trägt die Aufschrift Propan-2-ol. Was weißt du über das Molekül?", "Es ist ein polarer Alkohol mit der Hydroxygruppe −OH am mittleren C-Atom.", "Es ist ein Kohlenwasserstoff ohne funktionelle Gruppe.", "Es ist eine Carbonsäure mit der Gruppe −COOH.", "Propan-2-ol trägt die Hydroxygruppe an C-Atom 2 und ist damit ein Alkohol.", "Welche Gruppe und welche Position nennt der Name?"),
    q("Warum ist Ethanol im Kühlschrank flüssig, Ethan aber gasförmig?", "Die Hydroxygruppe des Ethanols sorgt für stärkere Wechselwirkungen zwischen den Molekülen und damit für einen höheren Siedepunkt.", "Beide Stoffe haben dieselbe Siedetemperatur.", "Ethan hat mehr C-Atome als Ethanol.", "Zwischenmolekulare Wechselwirkungen bestimmen den Siedepunkt, und die Gruppe entscheidet mit.", "Was unterscheidet die beiden Moleküle?"),
  ],
  lab: makeLab("nomenklatur-organik"),
  practice: nomenklaturAufgabe,
});

reactionLesson(ORGANIK, {
  id: "elementnachweis-organik",
  title: "Elemente in organischen Molekülen nachweisen",
  why: "Bevor du die Formel eines organischen Stoffes angeben kannst, brauchst du Klarheit darüber, welche Elemente darin stecken. Einfache Nachweise zeigen dir Kohlenstoff und Wasserstoff direkt, den Sauerstoff indirekt.",
  explanation: [
    "Organische Verbindungen enthalten vor allem Kohlenstoff und Wasserstoff, oft auch Sauerstoff. Den Nachweis führst du über charakteristische Reaktionen: Bei der vollständigen Verbrennung entstehen aus Kohlenstoff Kohlenstoffdioxid und aus Wasserstoff Wasser. Kohlenstoffdioxid lässt sich mit Kalkwasser nachweisen, das milchig wird, weil Calciumcarbonat ausfällt. Wasser erkennst du mit Kobaltchlorid-Papier, das von blau nach rosa wechselt.",
    "Sauerstoff lässt sich nicht direkt nachweisen, sondern indirekt: Du erhitzt die Probe mit Kupfer(II)-oxid, das den Sauerstoff für die Verbrennung liefert, und bestimmst die Massen von Kohlenstoffdioxid und Wasser. Die Differenz zur Einwaage ist der Sauerstoffanteil der Probe (Differenzmethode). Das schwarze Oxid wird dabei zu rotem Kupfer reduziert, weil die Verbindung selbst oxidiert wird und Elektronen abgibt, etwa Ethanol zu Ethanal. Diese Redoxreaktion zeigt, dass die Verbindung als Reduktionsmittel wirkt; sie belegt nicht den Sauerstoff der Probe. Fällt bei der Verbrennung fester Ruß an, ist das ein sichtbarer Hinweis auf Kohlenstoff. Trockenes Gerät und ein Vergleich der Beobachtungen vor und nach dem Versuch machen die Nachweise eindeutig.",
    "Für jeden Versuch planst du vorher, welchen Befund du erwartest und welche Beobachtung welches Element belegt. Beim Erhitzen mit Kupfer(II)-oxid stammt der Sauerstoff für die Verbrennung aus dem Oxid und nicht aus der Luft; der Sauerstoffanteil der Probe ergibt sich erst aus der Differenz. Bleibt ein Befund aus, prüfst du zuerst das Gerät auf Fehler und wiederholst den Versuch, bevor du eine Aussage über die Probe triffst.",
  ],
  example: "Du verbrennst eine Probe Ethanol in einer Schale und hältst ein Glasschälchen mit Kalkwasser darüber. Nach kurzer Zeit wird das Kalkwasser milchig, weil Calciumcarbonat ausfällt; unten am Schälchen bildet sich Wasser: Kohlenstoff und Wasserstoff sind nachgewiesen. Kobaltchlorid-Papier neben der Probe wechselt von blau nach rosa und bestätigt das Wasser. Beim Erhitzen von Ethanol mit Kupfer(II)-oxid wird das schwarze Oxid zu rotem Kupfer reduziert und das Ethanol zu Ethanal oxidiert. Wie viel Sauerstoff die Probe enthält, zeigt erst die Differenz aus der Einwaage und den Massen von Kohlenstoffdioxid und Wasser.",
  rule: "Erst planen: Welcher Befund belegt welches Element? Dann durchführen und die Beobachtung dem Element zuordnen. Kalkwasser belegt den Kohlenstoff, Kobaltchlorid den Wasserstoff, die Differenz aus Einwaage und den Massen von Kohlenstoffdioxid und Wasser den Sauerstoff.",
  terms: [
    ["Nachweis von Kohlenstoff", "Ca(OH)₂ + CO₂ → CaCO₃ + H₂O", "Kalkwasser wird milchig"],
    ["Nachweis von Wasserstoff", "Kobaltchlorid-Papier: blau → rosa", "das Papier zeigt Wasser an"],
    ["Sauerstoffanteil", "Einwaage − m(C) − m(H) = m(O)", "Differenzmethode: CuO liefert den Sauerstoff für die Verbrennung"],
    ["Oxidation durch Kupfer(II)-oxid", "CH₃CH₂OH + CuO → CH₃CHO + Cu + H₂O", "die Verbindung wird oxidiert, das Oxid wird zu Kupfer reduziert"],
  ],
  scenes: [
    ["Verbrennung", "Ethanol in der Schale", "Beobachtung", "Ruß und Kondenswasser", q("Was belegt der Ruß beim Verbrennen einer organischen Verbindung?", "Der feste Ruß ist ein Hinweis auf Kohlenstoff in der Verbindung.", "Der Ruß belegt Sauerstoff in der Verbindung.", "Der Ruß zeigt, dass die Verbindung Wasserstoff enthält.", "Kohlenstoff verbrennt unter Rußbildung, der Ruß ist fester Kohlenstoff.", "Was bleibt beim Verbrennen von Kohlenstoff übrig?")],
    ["Kalkwasser", "Kohlenstoffdioxid aus der Verbrennung", "Beobachtung", "Kalkwasser wird milchig", q("Warum wird das Kalkwasser milchig?", "Weil Calciumcarbonat ausfällt: Calciumhydroxid und Kohlenstoffdioxid reagieren miteinander.", "Weil das Wasser verdampft.", "Weil Kohlenstoffdioxid die Trübung direkt verursacht.", "Gelöstes Kohlenstoffdioxid reagiert mit Kalkwasser zu einem Niederschlag.", "Was entsteht aus Calciumhydroxid und Kohlenstoffdioxid?")],
    ["Kobaltchlorid-Papier", "trockenes blaues Papier", "Beobachtung", "Papier wird rosa", q("Welche Aussage zum Kobaltchlorid-Papier stimmt?", "Es färbt sich durch Wasser von blau nach rosa und weist damit den Wasserstoff nach.", "Es weist den Sauerstoff nach.", "Es muss vorher befeuchtet werden, sonst ist der Versuch ungültig.", "Blaues Kobaltchlorid-Papier wird durch Wasser rosa, und das Wasser stammt aus dem Wasserstoff der Probe.", "Wie reagiert das Papier mit Wasser?")],
  ],
  check: q("Eine organische Verbindung wird mit Kupfer(II)-oxid erhitzt, das schwarze Oxid wird zu rotem Kupfer reduziert. Was zeigt diese Beobachtung?", "Die Verbindung wird oxidiert und wirkt als Reduktionsmittel.", "Die Probe enthält Sauerstoff.", "Die Probe enthält keinen Wasserstoff.", "Kupfer(II)-oxid gibt Sauerstoff ab und wird reduziert, die Verbindung gibt dabei Elektronen ab und wird oxidiert.", "Was passiert mit der Verbindung, wenn das Oxid reduziert wird?"),
  transfer: [
    q("Dein Versuch mit Kalkwasser bleibt klar. Welche Überlegung ist sinnvoll?", "Kontrollieren, ob das Kalkwasser überhaupt noch reagiert, und den Versuch mit sauberem Gerät wiederholen.", "Daraus schließen, dass die Probe keinen Kohlenstoff enthält.", "Den Versuch ohne die Flamme wiederholen.", "Ein negatives Ergebnis kann am Gerät liegen, erst die Kontrolle macht es aussagekräftig.", "Woran kann ein negatives Ergebnis liegen?"),
    q("Warum lässt sich der Sauerstoff einer organischen Verbindung nicht direkt nachweisen?", "Weil der Sauerstoff in den Verbrennungsprodukten aus dem Oxid oder aus der Luft stammt; der Anteil der Probe ergibt sich erst aus der Differenz.", "Weil organische Verbindungen nie Sauerstoff enthalten.", "Weil Kupfer(II)-oxid keinen Sauerstoff abgeben kann.", "Die Produkte Kohlenstoffdioxid und Wasser enthalten Sauerstoff aus dem Oxid, der Anteil der Probe ist nur rechnerisch zugänglich.", "Woher kommt der Sauerstoff in den Verbrennungsprodukten?"),
  ],
  lab: makeLab("elementnachweis"),
  bindings: { ABU: 2 },
});

reactionLesson(ORGANIK, {
  id: "erdoel-kohlenwasserstoffe",
  title: "Erdöl und Erdölprodukte: Bedeutung und Folgen",
  why: "Benzin, Diesel, Heizöl und viele Kunststoffe kommen aus dem Erdöl. Wenn du weißt, wie aus dem Rohöl Fraktionen werden und was Cracken bewirkt, kannst du die Folgen für Umwelt und Technik einschätzen.",
  explanation: [
    "Erdöl ist ein Gemisch aus vielen Kohlenwasserstoffen, das in porösen Gesteinsschichten vorkommt und bei der Förderung als Rohöl an die Oberfläche kommt. In der Destillation wird das Rohöl erhitzt; die unterschiedlichen Kohlenwasserstoffe haben verschiedene Siedebereiche und lassen sich deshalb nach Temperaturen trennen. Es entstehen Fraktionen wie Benzin, Kerosin, Diesel und Heizöl, jeweils mit einem Siedebereich und einer typischen Verwendung.",
    "Die Fraktionen decken den Bedarf an Treibstoffen und Grundstoffen nur teilweise. Durch Cracken werden bei hoher Temperatur und mit einem Katalysator lange Ketten in kürzere Ketten und Alkene gespalten. So gewinnt man mehr kurze Kohlenwasserstoffe für den Kraftstoff und zugleich die Ausgangsstoffe für die petrochemische Industrie, etwa für Kunststoffe. Beim Raffinieren entfernt man außerdem die unerwünschten Anteile wie Schwefelverbindungen.",
    "Die Nutzung hat Folgen für die Umwelt: Bei der Verbrennung entstehen Kohlenstoffdioxid und Wasser, zusätzlich können unverbrannte Kohlenwasserstoffe, Schwefeloxide und Stickstoffoxide entstehen. Kohlenstoffdioxid treibt die Erwärmung des Klimas, die Schadstoffe belasten die Luft. Erdöl ist außerdem ein endlicher Rohstoff, dessen Förderung Energie kostet und die Landschaft verändert. Für eine Bewertung brauchst du deshalb aktuelle Zahlen aus einer offiziellen Quelle und einen Vergleich mit Alternativen.",
  ],
  example: "Du erhitzt 100 kg Rohöl in der Destillationskolonne. Von 40 °C bis 100 °C läuft die Benzinfraktion ab, von 150 °C bis 200 °C das Kerosin, ab 200 °C der Diesel. Der Massenanteil der Benzinfraktion beträgt 0,25, das heißt: 100 kg · 0,25 = 25 kg Benzin. Cracken dieser Fraktion liefert bei 800 °C kürzere Ketten und verbessert so die Eignung als Kraftstoff.",
  rule: "Destillation trennt nach Siedepunkten, Cracken verkürzt Ketten. Nutzen und Folgen für Mensch und Umwelt trennst du und begründest sie mit belegten Zahlen.",
  terms: [
    ["Fraktionen der Destillation", "Gase unter 40 °C · Benzin 40 bis 100 °C · Kerosin 150 bis 200 °C · Diesel 200 bis 250 °C", "jede Fraktion hat einen Siedebereich"],
    ["Cracken", "lange Kette → kurze Ketten + Alkene", "bei hoher Temperatur mit Katalysator"],
    ["Massenanteil", "w = m(Fraktion) ÷ m(Rohöl)", "rechnet den Anteil einer Fraktion"],
  ],
  scenes: [
    ["Destillation", "Rohöl mit vielen Kohlenwasserstoffen", "Erhitzen", "Fraktionen nach Siedebereich", q("Warum trennt die Destillation das Rohöl in Fraktionen?", "Weil die Kohlenwasserstoffe verschiedene Siedepunkte haben und beim Erhitzen nacheinander übergehen.", "Weil die Fraktionen verschiedene Farben haben.", "Weil die Kohlenwasserstoffe verschiedene Massen haben und sich deshalb sortieren.", "Die Trennung beruht auf unterschiedlichen Siedepunkten.", "Welche Stoffeigenschaft wird beim Erhitzen ausgenutzt?")],
    ["Fraktion", "Benzin von 40 °C bis 100 °C", "Verwendung", "Kraftstoff für Ottomotoren", q("Wofür wird die Benzinfraktion verwendet?", "Als Kraftstoff für Ottomotoren.", "Als Flugzeugtreibstoff.", "Als Schmierstoff.", "Jede Fraktion wird entsprechend ihrem Siedebereich eingesetzt, Benzin ist der Kraftstoff für Ottomotoren.", "Welche Fraktion hat den niedrigsten Siedebereich?")],
    ["Cracken", "lange Kohlenwasserstoffketten", "Spaltung", "kurze Ketten und Alkene", q("Was bewirkt das Cracken?", "Lange Ketten werden in kürzere Ketten und Alkene gespalten.", "Die Ketten werden dabei nur länger.", "Die Fraktionen werden nach Farben getrennt.", "Beim Cracken werden Ketten gespalten, dabei entstehen auch ungesättigte Verbindungen.", "Was passiert mit den Ketten?")],
  ],
  check: q("Du brauchst mehr kurzkettige Kohlenwasserstoffe für den Kraftstoff. Welches Verfahren passt?", "Cracken.", "Destillation.", "Filtration.", "Beim Cracken werden lange Ketten gespalten, die Destillation trennt nur nach Siedepunkten.", "Welches Verfahren spaltet Ketten?"),
  transfer: [
    q("Eine Aufgabe verlangt, die Folgen des Erdöleinsatzes für die Umwelt zu bewerten. Wie gehst du vor?", "Du sammelst belegte Zahlen aus einer offiziellen Quelle und vergleichst sie mit einer Alternative.", "Du nimmst Zahlen aus dem Gedächtnis, wenn sie ungefähr passen.", "Du beurteilst nur die Preisentwicklung.", "Eine Bewertung braucht überprüfbare Angaben und einen Vergleich mit Alternativen.", "Was braucht eine belastbare Bewertung?"),
    q("Warum kann aus Erdöl nicht beliebig viel Benzin gewonnen werden?", "Weil die Zusammensetzung des Rohöls den Anteil an kurzen Ketten begrenzt; das Cracken verkürzt die Ketten, liefert aber neben kurzkettigen Kohlenwasserstoffen auch Alkene.", "Weil Benzin nur aus Erdöl entsteht.", "Weil die Destillation bei jeder Temperatur wieder neue Fraktionen bildet.", "Die Menge an Benzin ist durch den Anteil kurzer Ketten im Rohöl begrenzt; Cracken verkürzt die Ketten, erzeugt dabei aber auch Alkene und andere Produkte.", "Welche Grenze setzt die Zusammensetzung des Rohöls?"),
  ],
  lab: makeLab("destillation"),
  practice: destillationAufgabe,
  bindings: { ABU: 2 },
});

reactionLesson(ORGANIK, {
  id: "loesemittel-wechselwirkungen",
  title: "Lösemittel auswählen: Struktur und Wechselwirkungen",
  why: "Ob Farbe, Fett oder Pflanzensaft sich in einem Lösemittel löst, entscheidet darüber, ob ein Reiniger wirkt. Mit der Molekülstruktur und den Wechselwirkungen kannst du das vorhersagen.",
  explanation: [
    "Lösen heißt, dass die Teilchen des gelösten Stoffes sich zwischen den Teilchen des Lösungsmittels verteilen. Das gelingt, wenn zwischen beiden Arten von Molekülen passende Wechselwirkungen wirken. Es gibt vier wichtige: London-Kräfte zwischen unpolaren Molekülen, Dipol-Dipol-Kräfte zwischen polaren Molekülen, Wasserstoffbrücken, wenn ein stark polarisiertes H-Atom an ein kleines elektronegatives Atom wie O, N oder F gebunden ist und auf ein freies Elektronenpaar eines Nachbarmoleküls trifft, und induzierte Dipole, wenn ein polares Molekül in einem unpolaren Molekül einen Dipol erzeugt. Induzierte Dipole sind schwach.",
    "Aus der Struktur folgt die Polarität: Wasser ist stark polar und bildet Wasserstoffbrücken, es löst daher Salze und viele polare Stoffe. Hexan ist ein unpolares Molekül und wirkt nur über London-Kräfte, es löst Fette, Öle und Wachs. Ethanol verbindet beides: Es ist polar und bildet Wasserstoffbrücken, löst aber auch viele organische Stoffe. Propanon und Dichlormethan sind polar, tragen aber kein H-Atom an O, N oder F: Sie können selbst keine Wasserstoffbrücke anbieten. Propanon nimmt mit seinem Carbonyl-Sauerstoff trotzdem eine Wasserstoffbrücke an, Dichlormethan nicht. Ihr Dipol induziert dafür in unpolaren Molekülen einen Dipol, sodass sie auch Öl und Iod lösen.",
    "Reicht die Wechselwirkung nicht aus, löst sich der Stoff nicht: Öl ist ein großes unpolares Molekül und bleibt in Wasser unmischbar, weil die Wasserstoffbrücken der Wassermoleküle stärker sind als die schwachen induzierten Dipole zum Öl; es trennt sich in zwei Schichten. Iod löst sich in unpolaren Lösungsmitteln wie Hexan, in Wasser ist es praktisch unlöslich. Wenn du einen Stoff in einem Lösungsmittel nicht löst, liegt das nicht am Rührgerät, sondern an den zu schwachen Wechselwirkungen zwischen seinen Molekülen und denen des Lösungsmittels.",
  ],
  example: "Du willst Öl aus einem Tuch lösen. Wasser scheidet aus: Es ist polar, Öl ist unpolar, und die Wasserstoffbrücken des Wassers sind stärker als die schwachen induzierten Dipole zum Öl; das Öl schwimmt obenauf. Hexan passt: Beide sind unpolar, die London-Kräfte halten die Ölmoleküle zwischen den Hexanmolekülen fest, es entsteht eine homogene Lösung. Benzoesäure ist polar, doch ihr großer unpolarer Phenylrest begrenzt die Löslichkeit in Wasser: In Ethanol löst sie sich gut, in Wasser dagegen nur schlecht.",
  rule: "Gelöst wird, was passt: Unpolar löst in unpolar (London-Kräfte), polar in polar (Dipol-Dipol-Kräfte), mit Wasserstoffbrücken am besten in Lösungsmitteln, die Donor und Akzeptor sein können. Polare Lösungsmittel ohne Wasserstoffbrücken lösen über induzierte Dipole auch unpolare Stoffe.",
  terms: [
    ["Zwischenmolekulare Wechselwirkungen", "London-Kräfte · Dipol-Dipol-Kräfte · Wasserstoffbrücken · induzierte Dipole", "halten die Moleküle eines Stoffes zusammen"],
    ["Löslichkeit", "unlöslich · wenig löslich · löslich · gut löslich · beliebig (mischbar)", "Stufe 0 bis 4"],
    ["Polare und unpolare Moleküle", "polar: Ladungen ungleich verteilt · unpolar: Ladungen ausgeglichen", "bestimmen die möglichen Wechselwirkungen"],
  ],
  scenes: [
    ["Wasser und Öl", "Wasser polar, Öl unpolar", "Mischen", "zwei Schichten", q("Warum trennen sich Wasser und Öl beim Schütteln?", "Die Wasserstoffbrücken der Wassermoleküle sind stärker als die schwachen induzierten Dipole zu den unpolaren Ölmolekülen.", "Weil Öl schwerer als Wasser ist.", "Weil Öl in Wasser Wasserstoffbrücken bildet.", "Die induzierten Dipole reichen nicht aus, um die Wasserstoffbrücken des Wassers zu überwinden; das Gemisch trennt sich wieder in zwei Phasen.", "Welche Wechselwirkung hält die Wassermoleküle zusammen?")],
    ["Hexan und Öl", "beide Stoffe sind unpolar", "Mischen", "eine homogene Lösung", q("Warum löst Hexan Öl gut?", "Beide Moleküle sind unpolar, zwischen ihnen wirken London-Kräfte.", "Hexan ist polarer als Öl.", "Weil Hexan Wasserstoffbrücken bildet.", "Zwei unpolare Stoffe können über Dispersionskräfte eine homogene Mischung bilden.", "Welche Wechselwirkung herrscht zwischen unpolaren Molekülen?")],
    ["Iod", "Iod ist ein unpolares Molekül", "Lösemittel", "Hexan", q("Welches Lösungsmittel löst Iod besser?", "Hexan, weil beide Stoffe unpolar sind und London-Kräfte wirken.", "Wasser, weil dabei Wasserstoffbrücken entstehen.", "Wasser, weil Iod darin in Ionen zerfällt.", "Ein unpolarer Stoff löst sich in einem unpolaren Lösungsmittel.", "Wonach wählst du das Lösungsmittel?")],
  ],
  check: q("Welche Verbindung kann Wasserstoffbrücken als Donor bilden?", "Ethanol, weil es eine Hydroxygruppe hat.", "Hexan, weil es C-H-Bindungen hat.", "Propanon, weil es ein Carbonyl-Sauerstoffatom hat.", "Für eine Wasserstoffbrücke braucht es ein H-Atom an O, N oder F; Hexan und Propanon haben ein solches H-Atom nicht.", "Welches Atom trägt das H-Atom?"),
  transfer: [
    q("Ein Fleck soll mit einem Lösungsmittel entfernt werden. Woran orientierst du dich?", "An der Polarität des Stoffes und daran, ob das Lösungsmittel passende Wechselwirkungen mit ihm eingeht.", "Daran, welches Lösungsmittel am billigsten ist.", "Daran, welches Lösungsmittel am stärksten riecht.", "Die Molekülstruktur des Flecks und die Wechselwirkungen zum Lösungsmittel bestimmen die Eignung.", "Welche Größe entscheidet die Eignung?"),
    q("Warum löst sich Benzoesäure in Ethanol besser als in Wasser?", "Ethanol trifft beide Teile des Moleküls: Es hält den unpolaren Phenylrest mit London-Kräften und die Carboxylgruppe mit Wasserstoffbrücken; Wasser kommt an den unpolaren Rest nicht heran.", "Weil Wasser mit der Carboxylgruppe keine Wasserstoffbrücken bilden kann.", "Weil Benzoesäure in Wasser zersetzt.", "Der unpolare Phenylrest entscheidet: Ethanol solviert ihn mit, Wasser nicht; an der Carboxylgruppe bilden beide Lösungsmittel Wasserstoffbrücken.", "Welcher Teil des Moleküls entscheidet die Löslichkeit?"),
  ],
  lab: makeLab("loeslichkeit"),
  practice: loeslichkeitAufgabe,
  bindings: { ABU: 2 },
});

reactionLesson(ORGANIK, {
  id: "halogenierung-mechanismen",
  title: "Halogenierung: Substitution und Addition im Vergleich",
  why: "Chlor macht aus Methan Chlormethan, Brom macht aus Ethen 1,2-Dibromethan. Beide Reaktionen sehen ähnlich aus, laufen aber auf ganz verschiedene Weise ab. Wer die Mechanismen zeichnen kann, versteht auch, warum Licht und Bromwasser unterschiedlich wirken.",
  explanation: [
    "Halogenierung nennt man die Reaktion, bei der ein Wasserstoffatom eines Kohlenwasserstoffs durch ein Halogenatom ersetzt wird. Diese Substitution verläuft als Radikalreaktion in einer Kette aus drei Schritten: dem Start, bei dem durch Licht oder Wärme ein Halogenmolekül in zwei Radikale zerfällt, einem Chloratom mit einem ungepaarten Elektron; der Fortpflanzung, bei der ein Radikal ein H-Atom abreißt und das entstehende Radikal ein Halogenmolekül angreift; und dem Abbruch, bei dem zwei Radikale sich verbinden.",
    "Reagiert stattdessen ein ungesättigter Kohlenwasserstoff, so spricht man von einer Addition. Die Doppelbindung ist eine Quelle von Elektronenpaaren: Das π-Elektronenpaar greift das Brommolekül an, es entsteht ein Bromonium-Ion, das das Bromid-Ion von der Gegenseite öffnet. Das Ergebnis ist ein Dibromid, und die Beobachtung ist, dass das Bromwasser seine Farbe verliert. Diese Reaktion läuft ohne Licht und ohne Radikale ab.",
    "Der Vergleich zeigt, wie die Bindungssituation das Verfahren bestimmt: Beim gesättigten Kohlenwasserstoff fehlt ein schwaches π-Elektronenpaar, dort greift das Halogenradikal ein C-H-Bindungs-Elektronenpaar an und ein H-Atom wird ersetzt. Beim ungesättigten Kohlenwasserstoff ist das π-Elektronenpaar leichter angreifbar, es wird addiert statt substituiert. Das Licht ist dabei nicht nur Auslöser, es liefert die Energie für den Startschritt der Kettenreaktion.",
  ],
  example: "Methan reagiert mit Chlor unter Lichteinwirkung zu Chlormethan und Salzsäure. Im Startschritt wird das Chlormolekül gespalten: Cl₂ → 2 Cl·. In der Fortpflanzung reißt das Chlorradikal ein H-Atom vom Methan ab: Cl· + CH₄ → HCl + ·CH₃. Das Methylradikal greift ein weiteres Chlormolekül an: ·CH₃ + Cl₂ → CH₃Cl + Cl·. Das Chlorradikal ist wieder da, die Kette läuft weiter. Ethen reagiert dagegen ohne Licht: Das π-Elektronenpaar der Doppelbindung greift Br₂ an, es entsteht ein Bromonium-Ion, das das Bromid-Ion öffnet, und es entsteht 1,2-Dibromethan. Das Bromwasser wird dabei farblos.",
  rule: "Substitution: gesättigt, Radikale, Licht, Kettenreaktion aus Start, Fortpflanzung und Abbruch. Addition: ungesättigt, π-Elektronenpaar, Bromonium-Ion, ohne Licht.",
  terms: [
    ["Radikal", "Cl· mit einem ungepaarten Elektron", "entsteht in der Startreaktion"],
    ["Kettenreaktion", "Start → Fortpflanzung → Abbruch", "das Radikal wird zurückgebildet"],
    ["Elektrophile Addition", "π-Elektronenpaar + Br₂ → Bromonium-Ion → Dibromid", "das Bromwasser wird entfärbt"],
  ],
  scenes: [
    ["Startschritt", "Cl₂ unter Lichteinwirkung", "Homolyse", "zwei Chlorradikale", q("Was passiert im Startschritt der Radikalreaktion?", "Das Chlormolekül wird in zwei Chlorradikale mit je einem ungepaarten Elektron gespalten.", "Ein H-Atom wird vom Methan abgerissen.", "Ein Bromonium-Ion entsteht.", "Das Licht liefert die Energie für die Spaltung der Cl-Cl-Bindung in zwei Radikale.", "Wie entsteht aus einem Molekül ein Radikal?")],
    ["Fortpflanzung", "Cl· und CH₄", "H-Transfer", "HCl und ·CH₃", q("Warum läuft die Kettenreaktion weiter?", "Weil das Methylradikal ein weiteres Chlormolekül angreift und dabei ein Chlorradikal zurückbildet.", "Weil das Licht immer weiter einstrahlt.", "Weil sich das Chlormolekül von selbst spaltet.", "In der Fortpflanzung entsteht das angreifende Radikal neu, die Kette läuft weiter.", "Was entsteht beim Angriff des Methylradikals?")],
    ["Addition", "CH₂=CH₂ und Br₂", "Angriff des π-Elektronenpaars", "Bromonium-Ion", q("Welches Elektronenpaar greift beim Ethen das Brom an?", "Das π-Elektronenpaar der Doppelbindung.", "Das Elektronenpaar einer C-H-Bindung.", "Ein freies Elektronenpaar des Bromatoms.", "Die Doppelbindung ist eine Quelle von Elektronenpaaren, die der Bromakzeptor anzieht.", "Welches Elektronenpaar ist am reaktionsfähigsten?")],
  ],
  check: q("Woran erkennst du beim Bromwasser die Addition an Ethen?", "Das Bromwasser wird entfärbt, weil das Brom in das Molekül eingebaut wird.", "Das Bromwasser wird blau.", "Es entsteht Ruß.", "Bei der Addition wird Brom verbraucht, die Farbe verschwindet.", "Was passiert mit dem Brom?"),
  transfer: [
    q("Ein Gemisch aus Methan und Ethen wird mit Brom unter Lichteinwirkung versetzt. Was beobachtest du?", "Das Brom reagiert mit beiden Anteilen: mit Methan durch Substitution, mit Ethen durch Addition.", "Nur das Ethen reagiert, weil es eine Doppelbindung hat.", "Nur das Methan reagiert, weil es gesättigt ist.", "Beide Kohlenwasserstoffe reagieren, aber auf unterschiedliche Weise.", "Welche Voraussetzung hat jede der beiden Reaktionen?"),
    q("Warum läuft die Addition an Ethen auch ohne Licht ab?", "Weil das π-Elektronenpaar der Doppelbindung das Brommolekül angreift: Es entsteht ein Bromonium-Ion, es werden keine Radikale gebildet.", "Weil die Radikale auch ohne Licht entstehen, nur langsamer.", "Weil auch die Substitution ohne Licht abläuft, sobald ein Katalysator eingesetzt wird.", "Bei der Addition greift das π-Elektronenpaar an, deshalb braucht die Reaktion weder Licht noch Radikale.", "Welches Elektronenpaar reagiert?"),
  ],
  draw: halogenierungZeichnung,
});

reactionLesson(ORGANIK, {
  id: "halogenkohlenwasserstoffe-bewerten",
  title: "Halogenkohlenwasserstoffe in Alltag und Technik bewerten",
  why: "Im Kühlschrank, im Lacklöser und im Desinfektionsmittel stecken Halogenkohlenwasserstoffe. Sie sind nützlich, aber nicht ohne Folgen. Du lernst, Nutzen und Risiken gegeneinander abzuwägen.",
  explanation: [
    "Halogenkohlenwasserstoffe tragen ein Halogenatom wie Cl, Br, F oder I an einem Kohlenwasserstoffgerüst. Sie werden als Lösemittel eingesetzt, etwa Tetrachlormethan oder Dichlormethan zum Reinigen von Textilien und zum Lösen von Lacken. Als Kältemittel in Kühlschränken und Klimaanlagen dienten früher Fluorkohlenwasserstoffe mit Chlor (FCKW). In der Medizin und in der Landwirtschaft wirken chlorierte Verbindungen als Biozide, zum Beispiel in Desinfektionsmitteln; halogenierte Verbindungen stecken außerdem in vielen Kunststoffen.",
    "Die gleichen Eigenschaften, die die Stoffe nützlich machen, bringen Risiken: Sie sind oft giftig, reizend und schwer abbaubar. Bei den Kältemitteln musst du zwei Gruppen unterscheiden: Fluorkohlenwasserstoffe mit Chlor (FCKW) sind in der Atmosphäre sehr stabil, zerfallen dort aber unter dem Einfluss von UV-Licht und setzen Chloratome frei, die den Abbau der Ozonschicht in der Stratosphäre katalysieren. Rein fluorierte Kohlenwasserstoffe (FKW) enthalten kein Chlor: Sie sind ebenfalls sehr stabil, wirken aber als Treibhausgase, weil sie die Wärmeabstrahlung zurückhalten; einen Abbau der Ozonschicht verursachen sie nicht. Halogenierte Lösemittel verdunsten schnell und gelangen mit dem Abwasser in die Kläranlage, wo sie die Mikroorganismen beeinträchtigen können. Einige wirken außerdem krebserregend, etwa Tetrachlormethan.",
    "Für die Bewertung trägst du Nutzen und Belastung getrennt zusammen: Wo braucht man die Eigenschaft, welche Alternative gibt es, und welche Folgen hat der Einsatz? Nicht jedes halogenierte Molekül ist verboten, die Auswahl erfolgt im Rahmen von Gefahrstoffkennzeichnung, Anwendungsbereich und möglicher Substitution. Aktuelle Zahlen zu Produktion, Freisetzung oder Verboten holst du dir aus einer offiziellen Quelle, statt sie zu schätzen; das Paket liefert die Kriterien, die Recherche bleibt im Unterricht.",
  ],
  example: "Du bewertest Tetrachlormethan als Reinigungsmittel. Nutzen: Es löst Fette und Harze gut und verdunstet schnell, es ist damit wirksam bei der Textilreinigung. Risiko: Der Stoff ist giftig und vermutlich krebserregend, er reizt die Haut und belastet die Abwasseranlage. Ergebnis: Der Einsatz als Reinigungsmittel ist in der EU verboten, für viele Anwendungen nutzt man lösemittelfreie Verfahren. Für Zahlen zu Freisetzung und Verboten recherchierst du die aktuelle offizielle Quelle.",
  rule: "Halogenkohlenwasserstoffe: starke Wirkung, geringe Abbaubarkeit, Gefahr für Mensch und Umwelt. Bewerte Nutzen, Alternative und Folge getrennt und belege Zahlen aus offiziellen Quellen.",
  terms: [
    ["Typische Einsatzfelder", "Lösemittel · Kältemittel · Biozide · Kunststoffe", "überall im Alltag und in der Technik"],
    ["Ozonabbau", "FCKW: UV-Licht zerstört sie → Chloratome → Ozon wird abgebaut", "Gefahr für die Stratosphäre"],
    ["Treibhauseffekt", "FKW ohne Chlor: sehr stabil, halten Wärme zurück", "starker Treibhauseffekt, kein Ozonabbau"],
    ["Gefahrenstoffkennzeichnung", "H-Sätze · P-Sätze", "Risiko und Schutzmaßnahme"],
  ],
  scenes: [
    ["Lösemittel", "Tetrachlormethan reinigt Textilien", "Abwägung", "giftig und schwer abbaubar", q("Was ist der zentrale Nachteil von halogenierten Lösemitteln?", "Sie sind giftig und schwer abbaubar, sie belasten Mensch und Abwasseranlage.", "Sie lösen Fette schlecht.", "Sie verdunsten zu langsam.", "Halogenierte Lösemittel wirken stark, bleiben aber lange in der Umwelt und sind gesundheitsgefährdend.", "Was bleibt nach dem Einsatz zurück?")],
    ["Kältemittel", "FCKW in Kühlschränken", "Folge in der Atmosphäre", "Ozonabbau", q("Warum wurden FCKW als Kältemittel ersetzt?", "Unter UV-Licht zerbrechen die FCKW und setzen Chloratome frei, die den Abbau der Ozonschicht katalysieren.", "Weil sie zu schwer sind.", "Weil sie den Kühlschrank zu warm halten.", "Die hohe Stabilität der FCKW in der Atmosphäre führt unter UV-Licht zur Freisetzung von Chloratomen und damit zum Ozonabbau, deshalb wurden sie ersetzt.", "Was passiert mit ihnen in der Atmosphäre?")],
    ["Biozide", "chlorierte Desinfektionsmittel", "Abwägung", "Wirksamkeit gegen gesundheitliche Risiken", q("Wie bewertest du den Einsatz chlorierter Biozide?", "Du vergleichst die Wirkung mit den Risiken für Anwender und Umwelt und prüfst mögliche Substitutionen.", "Du bewertest nur die Wirksamkeit.", "Du verbietest alle chlorierten Verbindungen ohne jede Prüfung.", "Eine Bewertung vergleicht Nutzen, Risiko und mögliche Alternativen.", "Welche drei Dinge gehören in eine Bewertung?")],
  ],
  check: q("Welche Aussage zu Halogenkohlenwasserstoffen ist fachlich richtig?", "Sie wirken stark, sind aber oft giftig und schwer abbaubar.", "Sie sind vollständig harmlos, weil sie Kohlenwasserstoffe sind.", "Sie sind nur in der Atmosphäre schädlich.", "Die Halogengruppe macht die Moleküle reaktiv und zugleich beständig, deshalb braucht es eine Abwägung.", "Was bewirkt die Halogengruppe?"),
  transfer: [
    q("In einer Aufgabe sollst du die Folgen für die Umwelt abschätzen. Woher nimmst du die Zahlen?", "Aus einer offiziellen Quelle, zum Beispiel einer Behörde oder einem Umweltbericht, und du nennst die Quelle.", "Aus deiner Erinnerung, sofern sie ungefähr passen.", "Du lässt die Zahlen weg, weil sie nicht nötig sind.", "Belastbare Zahlen brauchen eine überprüfbare Quelle.", "Was macht eine Zahl belastbar?"),
    q("Warum kann ein halogenierter Stoff trotz seiner Gefahren nützlich sein?", "Weil die Halogengruppe Eigenschaften ermöglicht, die Alternativen nicht in gleichem Maße haben.", "Weil halogenierte Stoffe immer billiger sind.", "Weil halogenierte Stoffe vollständig abbaubar sind.", "Die starke Wirkung ist der Nutzen, die Beständigkeit das Risiko, und beides gehört in die Bewertung.", "Was ist der Nutzen der Halogengruppe?"),
  ],
  draw: halogenbewertungZeichnung,
});

reactionLesson(ORGANIK, {
  id: "aciditaet-alkohole-carbonsaeuren",
  title: "Acidität von Alkoholen und Carbonsäuren",
  why: "Essig ist eine Säure, Alkohol nicht, und doch enthalten beide eine OH-Gruppe. Der Unterschied steckt in der Elektronenverteilung. Wer ihn auf der Teilchenebene erklären kann, versteht viele Reaktionen in Küche, Labor und Technik.",
  explanation: [
    "Säuren geben Protonen ab. Bei Alkoholen und Carbonsäuren ist das H-Atom der OH-Gruppe daran beteiligt, weil der stark polarisierte Sauerstoff das Elektronenpaar der O-H-Bindung anzieht: Das H-Atom kann als Proton abgespalten werden. Bei den Alkoholen ist dieser Vorgang schwierig, bei den Carbonsäuren deutlich leichter. Als Maß dient der pK<sub>S</sub>-Wert: Je kleiner er ist, desto stärker ist die Säure. Ethanol hat einen pK<sub>S</sub>-Wert von rund 16, die Ethansäure von rund 4,8.",
    "Der Grund liegt im Carboxylat-Ion. Gibt eine Carbonsäure ein Proton ab, entsteht ein Anion, dessen negative Ladung zwischen den beiden O-Atomen verteilt ist: Die beiden mesomeren Grenzformen stellen das Carboxylat-Ion dar. Diese Delokalisierung stabilisiert das Ion sehr gut, sodass die Carbonsäure ihr Proton leichter abgibt. Beim Alkoholat-Ion gibt es keine zweite O-Gruppe, die Ladung bleibt an einem O-Atom lokalisiert und ist nicht stabilisiert.",
    "Deshalb reagiert eine Carbonsäure schon mit verdünnter Natronlauge sichtbar, ein Alkohol reagiert damit nicht. Fette sind Ester und werden von Lauge unter Verseifung zu Seife und Glycerin umgesetzt. Die Säure-Base-Reaktion ist eine Protonenübertragung: Die Carbonsäure gibt H⁺ ab, die Lauge nimmt es auf und bildet Wasser, zurück bleibt das Carboxylat-Ion, in Lösung das Salz. Vergleiche die Aciditäten über die pK<sub>S</sub>-Werte: Eine Differenz von rund 11 Einheiten bedeutet, dass die Carbonsäure rund 10¹¹-mal so stark ist wie der Alkohol.",
  ],
  example: "Du vergleichst Ethanol und Ethansäure mit Universalindikator: Beim Alkohol bleibt der Indikator farblos, bei der Essigsäure färbt er sich rot. Der pK<sub>S</sub>-Wert des Ethanols beträgt 16,0, der der Ethansäure 4,8, die Differenz ist 11,2. Die Ethansäure ist damit rund 10¹¹-mal so sauer wie der Alkohol. Auf der Teilchenebene: Beim Abspalten des Protons entsteht aus der Ethansäure ein Carboxylat-Ion mit delokalisierter Ladung, aus dem Ethanol ein Alkoholat-Ion ohne Delokalisierung.",
  rule: "Ein kleinerer pK<sub>S</sub>-Wert bedeutet die stärkere Säure. Die Carbonsäure ist stärker, weil ihr Carboxylat-Ion durch Mesomerie stabilisiert ist; der Alkohol hat diese Stabilisierung nicht.",
  terms: [
    ["pK<sub>S</sub>-Wert", "pK<sub>S</sub> = 16 (Alkohol) · pK<sub>S</sub> = 4,8 (Carbonsäure)", "je kleiner, desto stärker die Säure"],
    ["Carboxylat-Ion", "R−COO⁻ mit zwei mesomeren Grenzformen", "die Ladung ist delokalisiert"],
    ["Mesomerie", "Grenzform 1 ↔ Grenzform 2", "eine Delokalisierung, kein Gleichgewicht"],
  ],
  scenes: [
    ["Indikator", "Ethanol mit Universalindikator", "Beobachtung", "kein Farbumschlag", q("Warum färbt sich der Indikator in Ethanol nicht?", "Ethanol ist zu schwach sauer, es gibt kein Proton in nennenswerter Menge ab.", "Weil Ethanol keine Hydroxygruppe enthält.", "Weil der Indikator mit Ethanol reagiert.", "Alkohole sind sehr schwache Säuren, ihre Säurewirkung reicht nicht für den Umschlag.", "Wie stark ist Ethanol als Säure?")],
    ["Indikator", "Ethansäure mit Universalindikator", "Beobachtung", "Farbumschlag nach rot", q("Was zeigt der Farbumschlag bei der Ethansäure?", "Die Säure gibt Protonen ab, sie ist deutlich stärker sauer als der Alkohol.", "Dass die Ethansäure Wasserstoff enthält.", "Dass die Ethansäure löslich ist.", "Ein Farbumschlag zeigt Protonenabgabe an, die Carbonsäure ist deutlich stärker sauer.", "Wofür steht der Farbumschlag?")],
    ["Teilchenebene", "Carboxylat-Ion", "Mesomerie", "zwei Grenzformen", q("Warum ist das Carboxylat-Ion stabiler als das Alkoholat-Ion?", "Die negative Ladung ist auf zwei O-Atome verteilt, dadurch ist das Ion stabilisiert.", "Weil es zwei O-Atome hat und damit mehr Masse.", "Weil es keine freien Elektronenpaare hat.", "Die Delokalisierung der Ladung über zwei O-Atome stabilisiert das Carboxylat-Ion.", "Wo sitzt die negative Ladung?")],
  ],
  check: q("Ethanol hat den pK<sub>S</sub>-Wert 16,0, die Ethansäure den Wert 4,8. Was folgt daraus?", "Die Ethansäure ist rund 10¹¹-mal so stark sauer wie Ethanol.", "Der Ethanol ist die stärkere Säure.", "Beide Säuren sind gleich stark.", "Jede pK<sub>S</sub>-Einheit entspricht dem Faktor 10, die Differenz von 11,2 bedeutet also eine rund 10¹¹-fache Acidität.", "Wie wirkt sich die Differenz aus?"),
  transfer: [
    q("Warum reagiert Essig mit Backpulver, Ethanol aber nicht?", "Die Carbonsäure gibt Protonen ab und löst das Hydrogencarbonat, der Alkohol ist zu schwach sauer.", "Weil Ethanol neutral ist und Essig basisch ist.", "Weil Backpulver nur mit Alkoholen reagiert.", "Die Säurewirkung der Carbonsäure reicht für die Reaktion, die des Alkohols nicht.", "Welche Eigenschaft entscheidet?"),
    q("Ein Erdnussöl und eine Essigsäure werden mit Natronlauge versetzt. Was erwartest du?", "Beide reagieren: Die Essigsäure neutralisiert die Lauge sofort, das Erdnussöl wird unter Verseifung zu Seife und Glycerin umgesetzt.", "Nur die Essigsäure reagiert sichtbar, das Öl bleibt unverändert.", "Das Öl reagiert zuerst, weil es mehr Moleküle enthält.", "Die Essigsäure neutralisiert die Lauge sofort im Verhältnis 1 : 1. Das Erdnussöl ist ein Triglycerid und damit ein Ester, die Lauge spaltet es unter Verseifung zu Seife und Glycerin.", "Welcher Stoff reagiert, und warum?"),
  ],
  draw: aciditaetZeichnung,
  practice: aciditaetAufgabe,
  bindings: { ABU: 2 },
});

reactionLesson(ORGANIK, {
  id: "ester-veresterung",
  title: "Ester bilden: Veresterung und Stoffeigenschaften",
  why: "Der Duft von Obst und Zitrusfrüchten, ein Nagellack und der Ester in der Kosmetik: überall wirken Ester. Wenn du Veresterung und Wechselwirkungen verknüpfst, kannst du erklären, warum ein Ester so riecht, wie er riecht.",
  explanation: [
    "Reagieren ein Alkohol und eine Carbonsäure miteinander, entsteht unter Wasserabspaltung ein Ester. Die Reaktion verläuft als Kondensation: Die OH-Gruppe der Carbonsäure und das H-Atom des Alkohols bilden das Wasser, und die beiden Reste verbinden sich über eine Estergruppe. Der Sauerstoff des Alkohols bleibt dabei im Ester: Markiert man ihn mit ¹⁸O, findet man die Markierung im Ester und nicht im Wasser. Katalytisch wirken die H⁺-Ionen der Carbonsäure, die Umsetzung läuft deshalb schnell an. Die Carbonsäure selbst ist aber Edukt: Sie liegt im Überschuss vor, ein Teil davon wird zum Ester umgesetzt. Die Umsetzung ist eine Gleichgewichtsreaktion, sie läuft also nicht vollständig ab.",
    "Die Eigenschaften des Esters folgen aus den Wechselwirkungen: Der Ester besitzt eine polare C=O-Gruppe und einen polaren O-R-Teil, die eine Dipol-Dipol-Wechselwirkung ermöglichen. Seine Sauerstoffatome können außerdem Wasserstoffbrücken annehmen, sie sind Akzeptoren; als Donor fehlt dem Ester das H-Atom an einem Sauerstoffatom. Deshalb sind die meisten Ester schlechter in Wasser löslich als die entsprechenden Alkohole und Carbonsäuren, aber deutlich besser löslich als vergleichbare Kohlenwasserstoffe.",
    "Der Siedepunkt folgt derselben Logik: Mit wachsender Kettenlänge wachsen die London-Kräfte, der Siedepunkt steigt. Kleine Ester sind flüssig und flüchtig, große sind zähflüssig. Viele niedrige Ester haben einen charakteristischen, oft fruchtigen Geruch, weil ihre Moleküle mit den Rezeptoren der Nase in Wechselwirkung treten. Ester finden deshalb Verwendung als Aromastoffe, in der Kosmetik, als Lösungsmittel und in der Kunststoffherstellung.",
  ],
  example: "Du setzt 46,07 g Ethanol (1,00 mol) mit 120,10 g Ethansäure (2,00 mol) um. Die molare Masse des Ethylethanoats beträgt 88,10 g/mol. Aus 1 mol Ethanol und 1 mol Ethansäure entstehen 1 mol Ethylethanoat und 1 mol Wasser, also 88,10 g Ethylethanoat. Wegen des Überschusses an Säure ist der Ethanol der limitierende Reaktionspartner, die theoretische Ausbeute beträgt 88,10 g, also die maximal mögliche Masse. Erreichst du nur 70,08 g, sind das 70,08 g von 88,10 g, also 79,5 % Ausbeute.",
  rule: "Alkohol plus Carbonsäure ergibt Ester plus Wasser: eine Kondensation, katalysiert durch H⁺-Ionen, und ein Gleichgewicht mit unvollständigem Umsatz. Die polaren Gruppen erklären Löslichkeit und Siedepunkt, die Kettenlänge den Geruch.",
  terms: [
    ["Veresterung", "Alkohol + Carbonsäure ⇌ Ester + H₂O", "Kondensation mit Wasserabspaltung"],
    ["Estergruppe", "−CO−O−", "polare Gruppe ohne Donor für Wasserstoffbrücken"],
    ["Stoffmengenrechnung", "n = m ÷ M", "1 mol Alkohol ergibt 1 mol Ester"],
  ],
  scenes: [
    ["Veresterung", "Ethanol und Ethansäure", "Reaktion", "Ethylethanoat und Wasser", q("Was passiert bei der Veresterung?", "Alkohol und Carbonsäure reagieren unter Abspaltung von Wasser zu einem Ester.", "Der Alkohol reagiert mit der Säure zu Seife.", "Es entsteht nur eine Mischung, es reagiert nichts.", "Die OH-Gruppe der Säure und das H-Atom des Alkohols bilden das Wasser, übrig bleibt der Ester; der Sauerstoff des Alkohols bleibt im Ester.", "Welche Atome werden abgespalten?")],
    ["Carbonsäure", "Ethansäure im Reaktionsgemisch", "Wirkung", "Edukt und Katalysator", q("Wie wirkt die Carbonsäure in der Veresterung?", "Sie ist Edukt und wirkt zugleich katalytisch: Sie liefert H⁺-Ionen, die die Reaktion beschleunigen, und wird selbst zu einem Teil umgesetzt.", "Sie wirkt nur als Katalysator und wird dabei nicht verbraucht.", "Sie verhindert die Bildung von Wasser.", "Katalytisch wirken die H⁺-Ionen der Säure; die Säure selbst ist Edukt und liegt im Überschuss vor.", "Wie arbeitet ein Katalysator?")],
    ["Eigenschaften", "Ethylethanoat", "Vergleich", "weniger löslich als Ethanol", q("Warum ist Ethylethanoat schlechter in Wasser löslich als Ethanol?", "Ethanol kann Wasserstoffbrücken bilden, weil sein Sauerstoff ein H-Atom trägt; dem Ethylethanoat fehlt dieses H-Atom, es kann nur annehmen.", "Weil Ethylethanoat keine polare Gruppe enthält.", "Weil Ethanol ein Kohlenwasserstoff ist.", "Der Ester-Sauerstoff ist Akzeptor für Wasserstoffbrücken, dem Ester fehlt aber das H-Atom für den Donor; Ethanol kann beides.", "Welche Fähigkeit fehlt dem Ester?")],
  ],
  check: q("Welche Aussage zum Ester ist richtig?", "Bei der Veresterung wird Wasser abgespalten, und es entsteht eine Gleichgewichtsreaktion.", "Bei der Veresterung wird Wasser aufgenommen.", "Die Veresterung läuft immer vollständig ab, weil die Säure im Überschuss vorliegt.", "Die Veresterung ist eine Kondensation unter Wasserabspaltung und ein Gleichgewicht.", "Was passiert mit den Atomen?"),
  transfer: [
    q("Ein Ester riecht nach Ananas, ein anderer nicht. Woran kann das liegen?", "An der Kettenlänge und der Struktur, die bestimmen, welche Moleküle mit den Geruchsrezeptoren in Wechselwirkung treten.", "An der Menge des Esters im Gemisch.", "Am Lösungsmittel, in dem der Ester liegt.", "Der Geruch hängt an der Molekülstruktur und an ihrer Wechselwirkung mit den Rezeptoren.", "Was entscheidet über den Geruch?"),
    q("Warum gibst du bei einer Veresterung manchmal einen Überschuss an Carbonsäure zu?", "Weil die Säure den Umsatz des Alkohols erhöht, das Gleichgewicht liegt dann stärker auf der Produktseite.", "Weil die Säure das Wasser bindet und es unsichtbar macht.", "Weil die Säure den Ester vor Licht schützt.", "Mehr Säure verschiebt das Gleichgewicht zur Produktseite und erhöht den Umsatz des Alkohols.", "Welcher Effekt wird genutzt?"),
  ],
  lab: makeLab("veresterung"),
  practice: veresterungAufgabe,
});

reactionLesson(ORGANIK, {
  id: "ester-reversibilitaet",
  title: "Ester spalten: Reversibilität und Verseifung",
  why: "Joghurt riecht nach Frucht, weil Bakterien Ester abbauen. Fette kann man verseifen, und einen Nagellack löst man mit Lösungsmitteln. Aus dem Alltag lässt sich das Prinzip der umgekehrten Reaktion ableiten.",
  explanation: [
    "Jede chemische Reaktion verläuft in zwei Richtungen: Die Veresterung bildet aus Alkohol und Carbonsäure Ester und Wasser, die Hydrolyse (Verseifung) bildet aus Ester und Wasser wieder Alkohol und Carbonsäure. Beide Reaktionen sind Gleichgewichtsreaktionen, es stellen sich Edukte und Produkte im Gleichgewicht ein. Das Prinzip der Reversibilität bedeutet, dass du die Richtung einer Reaktion durch die Bedingungen beeinflussen kannst: Entfernst du ein Produkt oder erhöhst du die Menge eines Edukts, verschiebt sich das Gleichgewicht.",
    "Für die Hydrolyse brauchst du Wasser. Gibst du genug Wasser zu und lässt die Säure wirken, wird der Ester gespalten: Die Carbonsäure katalysiert die Reaktion, sie beschleunigt nur. Anders ist es mit einer Lauge: Die Base neutralisiert die entstehende Carbonsäure zum Salz und bindet sie damit aus dem Gleichgewicht heraus. Dadurch läuft die Spaltung praktisch vollständig ab. Diese Umsetzung heißt Verseifung, weil dabei Seife entsteht.",
    "Im Alltag findest du beide Richtungen: In Joghurt und reifem Käse bauen Bakterien durch Enzyme Ester ab, daher entstehen die typischen Aromen. Fette sind Ester des Glycerins mit Fettsäuren, beim Verseifen mit Natronlauge entstehen Seifen und Glycerin. Ein Nagellackentferner wirkt über Löslichkeit und nicht über Verseifung. Jede dieser Beobachtungen lässt sich mit dem Gleichgewicht und seinen Bedingungen erklären.",
  ],
  example: "Du verseifst 10,0 g Ethylethanoat (0,1135 mol) mit 120 mL Natronlauge (1,0 mol/L, also 0,120 mol Natriumhydroxid). Die Lauge liegt im Überschuss vor, damit wird der Ester vollständig umgesetzt. Es entstehen 0,1135 mol Ethanol (5,23 g) und 0,1135 mol Natriumacetat (9,31 g), also das Salz der Essigsäure. Bei einem Fett (Triglycerid) entstünden Seife und Glycerin. Ohne Lauge, nur mit Wasser, bliebe ein Gleichgewichtsgemisch aus Ester, Wasser, Ethanol und Ethansäure stehen, das Gleichgewicht läge auf beiden Seiten.",
  rule: "Die Hydrolyse ist die Rückreaktion der Veresterung. Wasser verschiebt das Gleichgewicht, Säure beschleunigt nur, Lauge bindet die Säure und macht die Spaltung vollständig: das ist die Verseifung.",
  terms: [
    ["Hydrolyse", "Ester + H₂O ⇌ Säure + Alkohol", "Rückreaktion der Veresterung"],
    ["Verseifung", "Ester + OH⁻ → Carboxylat + Alkohol", "mit Lauge läuft die Spaltung vollständig ab"],
    ["Gleichgewichtsverschiebung", "Edukt entfernen · Produkt entfernen · Konzentration erhöhen", "Prinzip von Le Chatelier"],
  ],
  scenes: [
    ["Reversibilität", "Ester plus Wasser", "Rückreaktion", "Säure und Alkohol", q("Was bedeutet die Reversibilität einer Reaktion?", "Sie läuft in beide Richtungen ab, es stellt sich ein Gleichgewicht aus Edukten und Produkten ein.", "Sie läuft nur unter Lichteinwirkung ab.", "Sie verläuft in zwei Schritten.", "Hin- und Rückreaktion laufen nebeneinander, bis das Gleichgewicht erreicht ist.", "Was stellt sich ein?")],
    ["Verseifung", "Ester und Natronlauge", "Reaktion", "Seife und Glycerin", q("Warum läuft die Spaltung mit Lauge vollständig ab?", "Die Lauge neutralisiert die entstehende Carbonsäure zum Salz und bindet sie aus dem Gleichgewicht heraus.", "Weil die Lauge das Wasser ersetzt.", "Weil die Lauge den Ester löst.", "Das Salz liegt nicht mehr im Gleichgewichtssystem, das Gleichgewicht wird vollständig auf die Produktseite verschoben.", "Was bindet die Lauge?")],
    ["Alltag", "reifer Joghurt", "Aroma", "durch Bakterien gebildete Ester", q("Warum riecht reifer Joghurt nach Frucht?", "Bakterien bauen durch Enzyme Ester ab, bei der Hydrolyse entstehen Aromastoffe.", "Weil Joghurt mit Fruchtsaftzusatz hergestellt wird.", "Weil die Fruchtsäure im Joghurt riecht.", "Beim Bakterienstoffwechsel werden Ester abgebaut und neu gebildet, dabei entstehen Aromastoffe.", "Was passiert mit den Estern im Joghurt?")],
  ],
  check: q("Was unterscheidet die Umsetzung mit Säure von der mit Lauge?", "Mit Säure läuft die Hydrolyse schneller, das Gleichgewicht verschiebt sich nicht; mit Lauge wird sie vollständig.", "Mit Säure wird der Ester vollständig gespalten.", "Mit Lauge entsteht kein Salz.", "Die Säure ist nur Katalysator, die Lauge bindet die Säure und verschiebt das Gleichgewicht.", "Welche Rolle spielt die Säure?"),
  transfer: [
    q("Du willst einen Ester vollständig spalten. Welche Maßnahme passt?", "Du gibst Lauge im Überschuss dazu, damit die Carbonsäure gebunden wird.", "Du kühlst stark herunter und gibst wenig Wasser.", "Du entfernst den Alkohol, bevor du beginnst.", "Nur das Entfernen eines Edukts oder Produkts oder die Lauge verschiebt das Gleichgewicht vollständig.", "Wie verschiebt man ein Gleichgewicht?"),
    q("Warum führt eine Rückreaktion nicht zwingend zum reinen Ausgangsstoff zurück?", "Weil das Gleichgewicht beide Seiten enthält und die Zusammensetzung von den Bedingungen abhängt.", "Weil die Rückreaktion eine andere Temperatur braucht.", "Weil die Produkte schwerer sind.", "Die Rückreaktion führt zum Gleichgewicht, nicht zwingend zum reinen Edukt; entscheidend sind die Bedingungen.", "Was stellt die Rückreaktion her?"),
  ],
  lab: makeLab("verseifung"),
});

/** Zeichnung zum Fall-Labor der Halogenierung. */
function halogenierungZeichnung(example: number): string {
  if (example === 0) {
    let out = open("Radikalische Substitution von Methan mit Chlor");
    out += rect(20, 24, 480, 82, "lab-box", 'rx="12"');
    out += text(36, 48, "Start: Spaltung der Cl-Cl-Bindung durch Licht", "lab-text-small");
    out += text(130, 84, "Cl—Cl", "lab-text-big", "middle");
    out += arrow(180, 80, 236, 80, "lab-side-a");
    out += text(300, 84, "Cl·  +  ·Cl", "lab-text-big", "middle");
    out += text(420, 84, "hν", "lab-text-big", "middle");
    out += rect(20, 118, 480, 118, "lab-box", 'rx="12"');
    out += text(36, 142, "Fortpflanzung: Radikale greifen an", "lab-text-small");
    out += text(160, 172, "Cl· + CH₄ → HCl + ·CH₃", "lab-text");
    out += text(160, 202, "·CH₃ + Cl₂ → CH₃Cl + Cl·", "lab-text");
    out += text(160, 228, "das Radikal entsteht neu: die Kette läuft weiter", "lab-text-small");
    out += rect(20, 248, 480, 72, "lab-box", 'rx="12"');
    out += text(36, 272, "Abbruch: zwei Radikale verbinden sich", "lab-text-small");
    out += text(160, 302, "Cl· + Cl· → Cl₂", "lab-text");
    out += text(290, 302, "·CH₃ + Cl· → CH₃Cl", "lab-text");
    return out + "</svg>";
  }
  if (example === 1) {
    let out = open("Kettenreaktion aus Start, Fortpflanzung und Abbruch");
    // Die Kisten sind so breit, dass die längste Zeile
    // "Cl· + CH₄ → HCl + ·CH₃" (150 Einheiten) vollständig hineinpasst.
    const kasten = (x: number, breite: number, titel: string, zeile: string) =>
      rect(x, 110, breite, 92, "lab-box", 'rx="12"') +
      text(x + breite / 2, 136, titel, "lab-text-small", "middle") +
      text(x + breite / 2, 168, zeile, "lab-text", "middle");
    out += kasten(20, 125, "Start", "Cl₂ → 2 Cl·");
    out += kasten(165, 190, "Fortpflanzung", "Cl· + CH₄ → HCl + ·CH₃");
    out += kasten(375, 125, "Abbruch", "Cl· + Cl· → Cl₂");
    out += arrow(147, 156, 163, 156, "lab-side-a");
    out += arrow(357, 156, 373, 156, "lab-side-a");
    out += path("M 430 206 L 430 240 L 90 240 L 90 210", "lab-side-b");
    out += arrow(90, 210, 90, 206, "lab-side-b");
    out += text(260, 262, "Das Radikal wird zurückgebildet: die Kette läuft weiter", "lab-text-small", "middle");
    out += text(260, 88, "Licht liefert die Energie für den Startschritt", "lab-text", "middle");
    return out + "</svg>";
  }
  let out = open("Elektrophile Addition von Brom an Ethen");
  out += rect(20, 60, 480, 120, "lab-box", 'rx="12"');
  out += text(36, 84, "Angriff des π-Elektronenpaars auf das Brommolekül", "lab-text-small");
  out += text(140, 130, "CH₂=CH₂", "lab-text-big", "middle");
  out += arrow(196, 124, 250, 124, "lab-side-b");
  out += text(320, 130, "Br—Br", "lab-text-big", "middle");
  out += text(140, 162, "π-Elektronenpaar", "lab-text-small", "middle");
  out += arrow(170, 150, 268, 118, "lab-side-b");
  out += rect(20, 196, 480, 120, "lab-box", 'rx="12"');
  out += text(36, 220, "Bromonium-Ion wird vom Bromid-Ion geöffnet", "lab-text-small");
  out += circle(200, 262, 22, "lab-fill-b");
  out += text(200, 268, "Br", "lab-text-big", "middle");
  out += text(266, 268, "+ Br⁻  →  CH₂Br—CH₂Br", "lab-text");
  out += text(266, 296, "Bromwasser wird entfärbt", "lab-text-small");
  out += text(260, 44, "ohne Licht, ohne Radikale", "lab-text", "middle");
  return out + "</svg>";
}

/** Zeichnung zum Fall-Labor der Bewertung von Halogenkohlenwasserstoffen. */
function halogenbewertungZeichnung(example: number): string {
  if (example === 0) {
    let out = open("Abwägung von Nutzen und Risiko beim Lösemittel");
    out += rect(20, 70, 230, 130, "lab-fill-ok", 'rx="12"');
    out += text(135, 98, "Nutzen", "lab-text-big", "middle");
    out += text(135, 128, "löst Fette und Harze", "lab-text-small", "middle");
    out += text(135, 150, "verdunstet schnell", "lab-text-small", "middle");
    out += text(135, 172, "wirksam bei der Textilreinigung", "lab-text-tick", "middle");
    out += rect(270, 70, 230, 130, "lab-fill-bad", 'rx="12"');
    out += text(385, 98, "Risiko", "lab-text-big", "middle");
    out += text(385, 128, "giftig und reizend", "lab-text-small", "middle");
    out += text(385, 150, "schwer abbaubar", "lab-text-small", "middle");
    out += text(385, 172, "belastet die Abwasseranlage", "lab-text-tick", "middle");
    out += line(260, 70, 260, 200, "lab-guide");
    out += text(260, 232, "Frage: Gibt es ein Verfahren ohne halogeniertes Lösungsmittel?", "lab-text", "middle");
    out += text(260, 262, "Zahlen zu Freisetzung und Verboten aus offizieller Quelle", "lab-text-small", "middle");
    return out + "</svg>";
  }
  if (example === 1) {
    let out = open("FCKW in der Atmosphäre");
    out += rect(20, 120, 480, 24, "lab-fill-a", 'rx="6"');
    // Die Schicht steht links am Band, damit sie das O₃-Label nicht überdeckt.
    out += text(36, 137, "Stratosphäre", "lab-text-tick", "start");
    out += circle(260, 132, 46, "lab-glass");
    out += text(260, 137, "O₃", "lab-text-big", "middle");
    out += text(70, 92, "UV-Licht", "lab-text-small");
    out += arrow(70, 100, 150, 124, "lab-side-b");
    out += text(300, 92, "FCKW mit Chlor", "lab-text-small");
    out += arrow(300, 100, 262, 112, "lab-side-b");
    out += text(430, 198, "Chloratome katalysieren", "lab-text-small", "middle");
    out += text(430, 218, "den Abbau der Ozonschicht", "lab-text-small", "middle");
    out += arrow(430, 184, 340, 160, "lab-side-b");
    out += text(260, 268, "Stabilität in der Atmosphäre wird zum Risiko", "lab-text", "middle");
    return out + "</svg>";
  }
  let out = open("Bewertung chlorierter Biozide");
  out += text(260, 40, "Wirksamkeit", "lab-text", "middle");
  out += text(260, 74, "gegen Keime und Schimmel", "lab-text-small", "middle");
  out += rect(150, 92, 220, 16, "lab-chip", 'rx="3"');
  out += rect(150, 92, 180, 16, "lab-bar-ok", 'rx="3"');
  out += text(260, 142, "Risiko", "lab-text", "middle");
  out += text(260, 172, "für Anwender, Abwasser und Natur", "lab-text-small", "middle");
  out += rect(150, 188, 220, 16, "lab-chip", 'rx="3"');
  out += rect(150, 188, 120, 16, "lab-bar-bad", 'rx="3"');
  out += text(260, 238, "Prüfe die Alternativen: Substitute, Anwendungsbereich, Kennzeichnung", "lab-text-small", "middle");
  out += text(260, 264, "Erst bewerten, dann entscheiden: Nutzen, Risiko, Alternative", "lab-text", "middle");
  return out + "</svg>";
}

/** Zeichnung zum Fall-Labor der Acidität. */
function aciditaetZeichnung(example: number): string {
  if (example === 0) {
    let out = open("Alkohol: polarisierte O-H-Bindung");
    out += circle(300, 150, 22, "lab-esp-pos");
    out += circle(210, 150, 22, "lab-esp-neg");
    out += text(110, 150, "C", "lab-text-big", "middle");
    out += line(126, 150, 186, 150, "lab-bond");
    out += text(210, 150, "O", "lab-text-big", "middle");
    out += line(228, 150, 276, 150, "lab-bond");
    out += text(300, 150, "H", "lab-text-big", "middle");
    out += text(300, 118, "δ+", "lab-text-small", "middle");
    out += text(210, 118, "δ−", "lab-text-small", "middle");
    out += arrow(296, 170, 216, 170, "lab-side-b");
    out += text(256, 192, "Elektronenpaar wandert zum O", "lab-text-tick", "middle");
    out += text(260, 238, "Alkohol: Abspalten des Protons kostet viel Energie", "lab-text", "middle");
    out += text(260, 266, "pK<sub>S</sub> = 16 (Ethanol)", "lab-text-small", "middle");
    return out + "</svg>";
  }
  if (example === 1) {
    let out = open("Carbonsäure: Carboxylgruppe");
    out += text(96, 150, "C", "lab-text-big", "middle");
    out += line(112, 150, 166, 150, "lab-bond");
    out += circle(190, 150, 24, "lab-fill-b");
    out += text(190, 150, "C", "lab-text-big", "middle");
    out += line(206, 134, 254, 120, "lab-bond");
    out += line(206, 166, 254, 180, "lab-bond");
    out += text(272, 120, "O", "lab-text-big", "middle");
    out += text(272, 190, "O", "lab-text-big", "middle");
    out += line(288, 190, 330, 190, "lab-bond");
    out += text(354, 190, "H", "lab-text-big", "middle");
    out += text(190, 208, "δ+", "lab-text-small", "middle");
    out += text(260, 238, "Zwei O-Atome: die Ladung kann verteilt werden", "lab-text", "middle");
    out += text(260, 266, "pK<sub>S</sub> = 4,8 (Ethansäure)", "lab-text-small", "middle");
    return out + "</svg>";
  }
  // Zwei Grenzformen nebeneinander: Die negative Ladung sitzt jeweils am
  // einfach gebundenen Sauerstoff, die Doppelbindung am anderen. Der Rest R
  // steht über dem C-Atom; die Bindungen laufen durch die Mitte der Buchstaben.
  let out = open("Mesomerie des Carboxylat-Ions");
  out += text(130, 70, "Grenzform 1", "lab-text-small", "middle");
  out += text(130, 100, "R", "lab-text-big", "middle");
  out += line(130, 108, 130, 130, "lab-bond");
  out += text(50, 150, "O", "lab-text-big", "middle");
  out += line(64, 139, 116, 139, "lab-bond");
  out += line(64, 149, 116, 149, "lab-bond");
  out += text(130, 150, "C", "lab-text-big", "middle");
  out += line(144, 144, 196, 144, "lab-bond");
  out += text(210, 150, "O", "lab-text-big", "middle");
  out += text(210, 186, "−", "lab-text-big", "middle");
  out += arrow(244, 144, 276, 144, "lab-side-b");
  out += arrow(276, 144, 244, 144, "lab-side-b");
  out += text(390, 70, "Grenzform 2", "lab-text-small", "middle");
  out += text(390, 100, "R", "lab-text-big", "middle");
  out += line(390, 108, 390, 130, "lab-bond");
  out += text(310, 150, "O", "lab-text-big", "middle");
  out += text(310, 186, "−", "lab-text-big", "middle");
  out += line(324, 144, 376, 144, "lab-bond");
  out += text(390, 150, "C", "lab-text-big", "middle");
  out += line(404, 139, 456, 139, "lab-bond");
  out += line(404, 149, 456, 149, "lab-bond");
  out += text(470, 150, "O", "lab-text-big", "middle");
  out += text(260, 222, "Die Ladung ist delokalisiert: das Ion ist stabil", "lab-text", "middle");
  out += text(260, 250, "Deshalb gibt die Carbonsäure leichter ein Proton ab", "lab-text-small", "middle");
  out += text(260, 284, "Alkoholat-Ion: Ladung bleibt an einem O-Atom", "lab-text-small", "middle");
  return out + "</svg>";
}
