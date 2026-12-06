import { acidContent, anomerShare, biot, freeSugar, phPoh, rfValue, stereoisomers, vitaminC } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { chiralDrawing, disaccharideDrawing, fischerDrawing, haworthDrawing, polysaccharideDrawing } from "../lab/structures";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const LEBENSMITTEL = reactionStage(
  "lebensmittel",
  2,
  "Lebensmittelchemie",
  "Inhaltsstoffe, Nachweise, Analytik, Stereochemie, Kohlenhydrate, Fette, Proteine und Verdauung",
  "#c2410c",
  "🍎",
  "C11 LB 2 (NTG): Lebensmittelchemie",
  2,
  "Lebensmittelchemiker",
);

reactionLesson(LEBENSMITTEL, {
  id: "lebensmittel-inhaltsstoffe",
  title: "Was steckt in Lebensmitteln?",
  why: "Wer die Zutatenliste und die Nährwerttabelle chemisch lesen kann, ordnet Lebensmittel nach eigenen, begründeten Kriterien.",
  explanation: [
    "Makronährstoffe liefern Energie und Baustoffe: Kohlenhydrate (Hydroxygruppen, Carbonylgruppe oder glykosidische Bindungen), Fette (Estergruppen zwischen Glycerin und Fettsäuren) und Proteine (Peptidbindungen zwischen 2-Aminocarbonsäuren). Mikronährstoffe wie Vitamine und Mineralsalze werden nur in kleinen Mengen gebraucht, sind aber unverzichtbar.",
    "Dazu kommen Ballaststoffe (unverdauliche Kohlenhydrate wie Cellulose), Wasser, sekundäre Pflanzenstoffe (zum Beispiel Farb- und Aromastoffe aus Obst und Gemüse) und Zusatzstoffe. Zusatzstoffe sind mit E-Nummern gekennzeichnet: Konsistenzgeber wie Pektin, Farbstoffe und Konservierungsmittel wie Sorbinsäure.",
    "Nach welchen Kriterien du Lebensmittel ordnest, entscheidest du selbst: nach dem Hauptnährstoff, nach dem Verarbeitungsgrad, nach der Energiedichte oder nach Zusatzstoffen. Wichtig ist, dass die Kriterien klar und chemisch begründet sind.",
  ],
  example: "Haferflocken: Pro 100 g überwiegen Kohlenhydrate (vor allem Stärke), dazu Proteine, wenig Fett und viele Ballaststoffe. Nach dem Kriterium „Hauptnährstoff“ gehören sie zu den kohlenhydratreichen Lebensmitteln, nach dem Kriterium „Verarbeitung“ zu den gering verarbeiteten.",
  rule: "Makronährstoffe: Kohlenhydrate, Fette, Proteine. Mikronährstoffe: Vitamine, Mineralsalze. Dazu Ballaststoffe, Wasser, sekundäre Pflanzenstoffe und Zusatzstoffe.",
  terms: [
    ["Makronährstoffe", "Kohlenhydrate · Fette · Proteine", "Energie und Baustoffe"],
    ["Mikronährstoffe", "Vitamine · Mineralsalze", "in kleinen Mengen lebensnotwendig"],
    ["Zusatzstoffe", "E-Nummern: Konsistenzgeber, Farbstoffe, Konservierungsmittel", "auf der Zutatenliste gekennzeichnet"],
  ],
  scenes: [
    ["Estergruppen", "Butter", "Hauptbestandteil", "Fett", q("Welche funktionelle Gruppe verbindet Glycerin und Fettsäuren im Fett?", "Die Estergruppe.", "Die Peptidgruppe.", "Die glykosidische Bindung.", "Fette sind Triester des Glycerins.", "Welche Gruppe entsteht aus Säure und Alkohol?")],
    ["Peptidbindungen", "Hühnerei-Eiklar", "Hauptbestandteil", "Protein", q("Woran erkennst du Proteine im Strukturmodell?", "An Peptidbindungen zwischen 2-Aminocarbonsäuren.", "An drei Estergruppen.", "An einem Benzolring.", "Proteine sind Ketten aus Aminocarbonsäure-Bausteinen.", "Welche Bausteine bilden Proteine?")],
    ["E-Nummer", "Pektin (E 440)", "Zusatzstoff", "Konsistenzgeber", q("Welche Aufgabe hat Pektin in Marmelade?", "Es lässt sie gelieren: ein Konsistenzgeber.", "Es färbt sie rot.", "Es ist ein Vitamin.", "Pektin ist ein Polysaccharid, das Wasser bindet und ein Gel bildet.", "Warum ist Marmelade fest?")],
  ],
  check: q("Welcher Bestandteil zählt zu den Mikronährstoffen?", "Eisen als Mineralstoff.", "Stärke.", "Sonnenblumenöl.", "Mikronährstoffe sind Vitamine und Mineralsalze, die in kleinen Mengen gebraucht werden.", "Wovon braucht der Körper nur Milligramm?"),
  transfer: [
    q("Ein Müsliriegel enthält Glucosesirup, Haferflocken, Palmfett und E 300. Was ist E 300?", "Ein Zusatzstoff (Ascorbinsäure als Antioxidationsmittel).", "Ein Ballaststoff.", "Ein Protein.", "E-Nummern kennzeichnen zugelassene Zusatzstoffe; E 300 ist Ascorbinsäure.", "Wofür stehen E-Nummern?"),
    q("Warum sind Ballaststoffe keine Makronährstoffe im Sinne der Energieversorgung, obwohl sie Kohlenhydrate sind?", "Der Mensch kann sie mit eigenen Enzymen nicht abbauen.", "Sie enthalten keinen Kohlenstoff.", "Sie sind Fette.", "Cellulose und andere Ballaststoffe passieren den Dünndarm weitgehend unverdaut.", "Was passiert mit Cellulose im Dünndarm?"),
  ],
});

reactionLesson(LEBENSMITTEL, {
  id: "nachweise-lebensmittel",
  title: "Makronährstoffe nachweisen",
  why: "Mit einfachen Farbreaktionen und Schnelltests prüfst du, welche Nährstoffe ein Lebensmittel enthält.",
  explanation: [
    "Stärke weist du mit Iod-Kaliumiodid-Lösung nach: Iod lagert sich in die Helix der Amylose ein, die Probe färbt sich blauviolett. Glucose weist du spezifisch mit dem GOD-Test nach: Das Enzym Glucose-Oxidase setzt nur Glucose um, ein Farbstoff im Teststreifen zeigt das an.",
    "Reduzierende Zucker zeigen die Fehling-Probe (ziegelroter Niederschlag von Kupfer(I)-oxid) und die Silberspiegel-Probe. Proteine färben sich mit dem Biuret-Reagenz violett, weil Kupfer-Ionen mit den Peptidbindungen einen Komplex bilden. Fette hinterlassen auf Papier einen durchscheinenden Fleck, der beim Trocknen bleibt.",
    "Schnelltests (Teststreifen) gibt es auch für Nitrat-Ionen, Ascorbinsäure oder den pH-Wert. Sie sind schnell und bequem, aber meist nur halbquantitativ; für genaue Gehalte brauchst du quantitative Verfahren wie die Titration.",
  ],
  example: "Ein Pausenbrot wird untersucht: Iod färbt das Brot blauviolett (Stärke), Biuret färbt den Käse violett (Protein), der Butterfleck bleibt durchscheinend (Fett). Der GOD-Test am Brot bleibt negativ, weil Stärke keine freie Glucose ist.",
  rule: "Stärke: Iod → blauviolett. Glucose: GOD-Test. Reduzierende Zucker: Fehling, Silberspiegel. Proteine: Biuret → violett. Fett: Fettfleck.",
  terms: [
    ["Iod-Stärke-Reaktion", "Iod in der Amylose-Helix", "blauviolett"],
    ["Biuret-Reaktion", "Cu²⁺ + Peptidbindungen", "violett"],
    ["GOD-Test", "Glucose-Oxidase", "spezifisch für Glucose"],
  ],
  scenes: [
    ["Stärke", "Kartoffel + Iod", "Farbreaktion", "blauviolett", q("Warum färbt sich eine Kartoffel mit Iod-Lösung blauviolett?", "Iod lagert sich in die Helix der Amylose ein.", "Iod oxidiert Glucose zu Gluconsäure.", "Iod bildet mit Fett einen Fleck.", "Die Farbe entsteht durch Einlagerung des Iods in die Stärkehelix.", "Welche Form hat Amylose?")],
    ["Glucose", "Apfelsaft + GOD", "Enzymtest", "Farbumschlag", q("Warum zeigt der GOD-Test bei Saccharose ohne Spaltung nichts an?", "Glucose-Oxidase setzt nur freie Glucose um.", "Saccharose ist kein Zucker.", "Der Test reagiert nur auf Stärke.", "Das Enzym ist substratspezifisch.", "Ist in Saccharose die Glucose frei?")],
    ["Protein", "Eiklar + Biuret", "Komplexbildung", "violett", q("Welche Struktur weist das Biuret-Reagenz nach?", "Peptidbindungen.", "Estergruppen.", "Aldehydgruppen.", "Cu²⁺-Ionen bilden mit den N-Atomen der Peptidbindungen einen violetten Komplex.", "Welche Bindung gibt es nur in Proteinen?")],
  ],
  check: q("Ein Lebensmittel reagiert positiv auf Fehling, aber negativ im GOD-Test. Welcher Zucker könnte enthalten sein?", "Fructose, ein reduzierender Zucker, der keine Glucose ist.", "Nur Glucose.", "Nur Saccharose.", "Fehling zeigt reduzierende Zucker allgemein, GOD nur Glucose.", "Welche Zucker reduzieren, sind aber keine Glucose?"),
  transfer: [
    q("Warum ist ein Nitrat-Teststreifen für eine Lebensmittelkontrolle mit Grenzwert nur bedingt geeignet?", "Er zeigt nur grobe Konzentrationsstufen; für den Grenzwert braucht man ein quantitatives Verfahren.", "Er reagiert gar nicht auf Nitrat.", "Er ist genauer als jede Titration.", "Schnelltests sind halbquantitativ.", "Wie genau liest du eine Farbskala ab?"),
    q("Wie zeigst du, dass Honig Glucose enthält, ohne von anderen reduzierenden Zuckern getäuscht zu werden?", "Mit dem GOD-Test, weil er spezifisch Glucose erfasst.", "Mit der Iod-Probe.", "Mit der Fettfleckprobe.", "Nur der enzymatische Test unterscheidet Glucose von Fructose.", "Welcher Test ist spezifisch?"),
  ],
  lab: makeLab("nachweise-lebensmittel"),
});

reactionLesson(LEBENSMITTEL, {
  id: "saeure-base-titration-ph",
  title: "Säuregehalt bestimmen: Titration, pH und pOH",
  why: "Wie viel Säure in Essig, Zitronensaft oder Molke steckt, bestimmst du genau durch eine Säure-Base-Titration.",
  explanation: [
    "Bei der Säure-Base-Titration tropfst du eine Maßlösung bekannter Konzentration, zum Beispiel Natronlauge, zur Probe, bis der Äquivalenzpunkt erreicht ist: Dann hat die Lauge genau alle sauren Protonen aufgenommen. Ein Indikator wie Phenolphthalein schlägt dort von farblos nach rosa um; bei digitaler Messwerterfassung zeigt ein pH-Sensor den steilen Sprung der Titrationskurve.",
    "Aus Konzentration und Volumen der Maßlösung folgt die Stoffmenge: n(OH⁻) = c · V. Gibt ein Säuremolekül z Protonen ab, ist n(Säure) = n(OH⁻) ÷ z. Ethansäure und Milchsäure geben je ein Proton ab, Citronensäure drei. Mit m = n · M erhältst du die Masse.",
    "In wässrigen Lösungen hängen die Konzentrationen der Oxonium- und Hydroxid-Ionen zusammen. Der pH-Wert ist der negative dekadische Logarithmus von c(H₃O⁺), der pOH-Wert der von c(OH⁻). Bei 25 °C gilt: pH + pOH = 14. Eine Lösung mit pH 3 hat also pOH 11.",
  ],
  example: "1,00 mL Haushaltsessig verbraucht 8,3 mL Natronlauge (0,100 mol/L). n(Ethansäure) = 0,100 mol/L · 8,3 mL = 0,83 mmol; m = 0,83 mmol · 60,05 g/mol ≈ 50 mg. Der Essig enthält also etwa 5 g Ethansäure in 100 mL.",
  rule: "Am Äquivalenzpunkt gilt n(OH⁻) = z · n(Säure). pH + pOH = 14 (bei 25 °C).",
  terms: [
    ["Stoffmenge der Maßlösung", "n = c · V", "mol/L · mL = mmol"],
    ["Mehrprotonige Säure", "n(Säure) = n(OH⁻) ÷ z", "z abgegebene Protonen"],
    ["pH und pOH", "pH + pOH = 14", "bei 25 °C"],
  ],
  scenes: [
    ["Äquivalenzpunkt", "Essig + NaOH", "Phenolphthalein", "erstes Rosa", q("Wann liest du das Volumen an der Bürette ab?", "Beim ersten bleibenden Farbumschlag.", "Wenn die Lösung kräftig pink ist.", "Nach genau 10 mL.", "Am Äquivalenzpunkt ist gerade alle Säure neutralisiert.", "Jeder weitere Tropfen ist Überschuss.")],
    ["Mehrprotonig", "Citronensäure", "drei Protonen", "z = 3", q("Wie viel Natronlauge braucht ein Molekül Citronensäure bis zum Umschlag?", "Drei Hydroxid-Ionen.", "Ein Hydroxid-Ion.", "Sechs Hydroxid-Ionen.", "Citronensäure hat drei Carboxygruppen, die bei der Titration reagieren.", "Zähle die Carboxygruppen.")],
    ["pOH", "pH = 3", "pH + pOH = 14", "pOH = 11", q("Welchen pOH-Wert hat eine Lösung mit pH 5 bei 25 °C?", "9", "5", "19", "pOH = 14 − pH.", "Die Summe ist 14.")],
  ],
  check: q("Eine Probe verbraucht doppelt so viel Natronlauge wie eine zweite gleich große Probe derselben Säure. Was folgt?", "Sie enthält doppelt so viel Säure.", "Sie enthält halb so viel Säure.", "Die Säure gibt doppelt so viele Protonen ab.", "Bei gleicher Säure ist der Verbrauch proportional zur Stoffmenge.", "n = c · V"),
  transfer: [
    q("Warum titriert man Fruchtsäfte oft mit einem pH-Sensor statt mit Phenolphthalein?", "Die Eigenfarbe des Saftes überdeckt den Farbumschlag.", "Phenolphthalein reagiert nicht mit Säuren.", "Ein Sensor braucht keine Maßlösung.", "Die digitale Messwerterfassung zeigt den Sprung unabhängig von der Farbe.", "Was siehst du in einem roten Saft?"),
    q("Eine Lösung hat pOH 2. Ist sie sauer oder basisch?", "Basisch, denn pH = 12.", "Sauer, denn pOH ist klein.", "Neutral.", "pH = 14 − 2 = 12.", "Rechne den pH-Wert aus."),
  ],
  lab: makeLab("saeure-base-titration"),
  practice: { id: "saeure-base-rechnen", make: (rng, level) => (rng.next() < 0.5 ? acidContent : phPoh).make(rng, level) },
});

reactionLesson(LEBENSMITTEL, {
  id: "vitamin-c-redoxtitration",
  title: "Vitamin C durch Redox-Titration bestimmen",
  why: "Vitamin C ist empfindlich: Mit einer Redox-Titration misst du, wie viel davon in frischem und in gelagertem Saft steckt.",
  explanation: [
    "Ascorbinsäure (Vitamin C) ist ein Reduktionsmittel. Sie gibt zwei Elektronen und zwei Protonen ab und wird dabei zur Dehydroascorbinsäure oxidiert. Iod nimmt die Elektronen auf und wird zu Iodid-Ionen reduziert: C₆H₈O₆ + I₂ → C₆H₆O₆ + 2 I⁻ + 2 H⁺.",
    "Bei der Titration tropfst du Iod-Lösung zu. Solange noch Ascorbinsäure da ist, wird jedes Iod sofort verbraucht. Der erste Tropfen Iod im Überschuss bildet mit Stärke eine blaue Färbung: Das ist der Endpunkt. Weil das Stoffmengenverhältnis 1 : 1 ist, gilt n(Ascorbinsäure) = n(I₂) = c(I₂) · V.",
    "Vitamin C wird durch Luftsauerstoff, Wärme und Licht oxidiert und löst sich in Kochwasser. Deshalb enthält offen gelagerter Saft weniger Vitamin C als frischer, und Gemüse verliert beim langen Kochen einen Teil davon.",
  ],
  example: "20,0 mL frischer Orangensaft verbrauchen 10,2 mL Iod-Lösung (0,005 mol/L). n = 0,005 mol/L · 10,2 mL = 0,051 mmol; m = 0,051 mmol · 176,12 g/mol ≈ 9,0 mg. In 100 mL sind das etwa 45 mg Vitamin C.",
  rule: "Ascorbinsäure + I₂ → Dehydroascorbinsäure + 2 I⁻ + 2 H⁺; Stoffmengenverhältnis 1 : 1, Endpunkt: erste bleibende Blaufärbung mit Stärke.",
  terms: [
    ["Redox-Titration", "C₆H₈O₆ + I₂ → C₆H₆O₆ + 2 I⁻ + 2 H⁺", "Ascorbinsäure ist das Reduktionsmittel"],
    ["Endpunkt", "überschüssiges I₂ + Stärke → blau", "erste bleibende Färbung"],
    ["Masse", "m = c(I₂) · V · M(Ascorbinsäure)", "M = 176,12 g/mol"],
  ],
  scenes: [
    ["Oxidation", "Ascorbinsäure", "gibt 2 e⁻ ab", "Dehydroascorbinsäure", q("Welche Rolle spielt Ascorbinsäure bei der Reaktion mit Iod?", "Sie ist das Reduktionsmittel und wird oxidiert.", "Sie ist das Oxidationsmittel und wird reduziert.", "Sie ist nur der Indikator.", "Ascorbinsäure gibt Elektronen an Iod ab.", "Wer gibt Elektronen ab?")],
    ["Reduktion", "Iod I₂", "nimmt 2 e⁻ auf", "2 I⁻", q("Warum bleibt die Lösung zunächst farblos, obwohl du Iod zutropfst?", "Iod wird sofort zu farblosen Iodid-Ionen reduziert.", "Iod ist farblos.", "Stärke zerstört das Iod.", "Solange Ascorbinsäure vorhanden ist, liegt kein freies Iod vor.", "Was passiert mit jedem Iodmolekül?")],
    ["Endpunkt", "Iod-Überschuss", "+ Stärke", "blau", q("Was zeigt die erste bleibende Blaufärbung an?", "Alle Ascorbinsäure ist verbraucht; freies Iod liegt vor.", "Es entsteht Vitamin C.", "Die Probe ist verdorben.", "Erst überschüssiges Iod bildet mit Stärke den blauen Komplex.", "Wann ist freies Iod da?")],
  ],
  check: q("Ein Saft verbraucht nach drei Tagen weniger Iod-Lösung als frisch. Warum?", "Ein Teil der Ascorbinsäure wurde durch Luftsauerstoff oxidiert.", "Der Saft enthält jetzt mehr Vitamin C.", "Iod wurde schwächer.", "Weniger Reduktionsmittel verbraucht weniger Iod.", "Was macht Sauerstoff mit Ascorbinsäure?"),
  transfer: [
    q("Warum soll Gemüse für viel Vitamin C kurz und in wenig Wasser gegart werden?", "Vitamin C ist wasserlöslich und hitzeempfindlich.", "Vitamin C ist fettlöslich.", "Wasser erzeugt Vitamin C.", "Langes Kochen in viel Wasser zerstört und laugt Ascorbinsäure aus.", "Wohin geht ein wasserlöslicher Stoff?"),
    q("Wie ändert sich das Ergebnis, wenn der Saft selbst eine reduzierend wirkende Verunreinigung enthält?", "Es wird zu viel Vitamin C berechnet.", "Es wird zu wenig Vitamin C berechnet.", "Es ändert sich nichts.", "Jedes Reduktionsmittel verbraucht Iod und täuscht Ascorbinsäure vor.", "Wer verbraucht außer Vitamin C noch Iod?"),
  ],
  lab: makeLab("vitamin-c-titration"),
  practice: vitaminC,
});

reactionLesson(LEBENSMITTEL, {
  id: "duennschichtchromatographie",
  title: "Dünnschichtchromatographie: Stoffe trennen und erkennen",
  why: "Ob ein Bonbon den angegebenen Farbstoff enthält, zeigt ein Dünnschichtchromatogramm im Vergleich mit einer Referenz.",
  explanation: [
    "Bei der Dünnschichtchromatographie (DC) trägst du die Probe als Fleck auf eine Startlinie der Platte auf. Die stationäre Phase ist eine dünne Schicht, zum Beispiel aus polarem Kieselgel. Das Fließmittel (mobile Phase) steigt durch Kapillarkräfte nach oben und nimmt die Stoffe mit.",
    "Jeder Stoff verteilt sich zwischen beiden Phasen. Ein Stoff, der stark an der stationären Phase haftet, wandert langsam; ein Stoff, der sich gut im Fließmittel löst, wandert schnell. Ist das Fließmittel zu unpolar, bleiben polare Stoffe am Start; ist es zu polar, laufen alle mit der Front. Ein passendes Fließmittel trennt die Stoffe.",
    "Ausgewertet wird über den Rf-Wert: Laufstrecke der Substanz geteilt durch die Laufstrecke des Fließmittels, beide ab der Startlinie. Unter gleichen Bedingungen ist er für einen Stoff charakteristisch. Sicher identifizierst du einen Stoff durch Co-Chromatographie: Probe und Referenz laufen nebeneinander auf derselben Platte. Farblose Stoffe machst du mit UV-Licht oder Sprühreagenzien sichtbar.",
  ],
  example: "Die Front ist 8,0 cm gelaufen, der gelbe Fleck 2,4 cm: Rf = 2,4 cm ÷ 8,0 cm = 0,30. Die Referenz Tartrazin liegt auf derselben Platte genau auf gleicher Höhe; die Probe enthält also wahrscheinlich Tartrazin.",
  rule: "Rf = Laufstrecke der Substanz ÷ Laufstrecke der Front; identifizieren durch Co-Chromatographie mit einer Referenz auf derselben Platte.",
  terms: [
    ["Rf-Wert", "Rf = s(Substanz) ÷ s(Front)", "zwischen 0 und 1"],
    ["Stationäre Phase", "Kieselgel (polar)", "hält polare Stoffe zurück"],
    ["Co-Chromatographie", "Probe und Referenz auf einer Platte", "gleiche Höhe → gleicher Stoff wahrscheinlich"],
  ],
  scenes: [
    ["Trennen", "Farbstoffgemisch", "passendes Fließmittel", "zwei Flecken", q("Warum trennt die DC zwei Farbstoffe?", "Sie haften verschieden stark an der stationären Phase.", "Sie sind verschieden schwer.", "Einer verdampft schneller.", "Die Verteilung zwischen stationärer und mobiler Phase bestimmt die Laufstrecke.", "Was hält einen Stoff zurück?")],
    ["Rf-Wert", "Fleck 3 cm, Front 6 cm", "teilen", "Rf = 0,5", q("Wovon wird beim Rf-Wert gemessen?", "Von der Startlinie aus.", "Vom unteren Plattenrand aus.", "Von der Front aus nach unten.", "Fleck und Front werden beide ab der Startlinie gemessen.", "Wo wurde die Probe aufgetragen?")],
    ["Identifizieren", "Probe + Referenz", "Co-Chromatographie", "gleiche Höhe", q("Warum trägt man die Referenz auf dieselbe Platte auf?", "Weil der Rf-Wert von Platte, Fließmittel und Kammer abhängt.", "Damit die Platte voller aussieht.", "Weil Referenzen allein nicht laufen.", "Nur unter identischen Bedingungen sind Laufstrecken vergleichbar.", "Was ändert sich von Platte zu Platte?")],
  ],
  check: q("Alle Flecken bleiben am Start liegen. Was änderst du?", "Ein polareres Fließmittel wählen.", "Mehr Probe auftragen.", "Die Platte länger trocknen.", "Ein zu unpolares Fließmittel löst die polaren Stoffe nicht von der Kieselgelschicht.", "Was müsste die Stoffe mitnehmen?"),
  transfer: [
    q("Ein farbloser Süßstoff soll auf der DC-Platte sichtbar werden. Was tust du?", "Die Platte unter UV-Licht betrachten oder mit einem Nachweisreagenz besprühen.", "Länger warten, bis er sich färbt.", "Mehr Fließmittel verwenden.", "Banden farbloser Stoffe macht man durch Fluoreszenzlöschung oder Sprühreagenzien sichtbar.", "Wie sieht man Unsichtbares?"),
    q("Zwei Stoffe haben auf einer Platte denselben Rf-Wert. Sind sie sicher identisch?", "Nein; erst weitere Fließmittel oder Nachweise erhöhen die Sicherheit.", "Ja, der Rf-Wert ist eindeutig.", "Nein, Rf-Werte sind immer zufällig.", "Verschiedene Stoffe können zufällig gleich weit laufen.", "Kann ein Merkmal zwei Stoffe verwechseln?"),
  ],
  lab: makeLab("duennschicht"),
  practice: rfValue,
});

reactionLesson(LEBENSMITTEL, {
  id: "polarimetrie",
  title: "Optische Aktivität und Polarimeter",
  why: "Mit einem Polarimeter bestimmst du den Zuckergehalt einer Lösung und erkennst, ob ein Stoff rechts- oder linksdrehend ist.",
  explanation: [
    "Licht ist eine Transversalwelle. Ein Polarisator lässt nur Licht einer Schwingungsebene durch: linear polarisiertes Licht. Läuft es durch die Lösung eines optisch aktiven Stoffes, wird die Schwingungsebene um den Drehwinkel α gedreht. Ein zweites Filter, der Analysator, wird so weit gedreht, bis wieder maximale Helligkeit (oder Dunkelheit) erreicht ist.",
    "Optisch aktiv sind Stoffe aus chiralen Molekülen, zum Beispiel Zucker und Milchsäure. Rechtsdrehende Stoffe (+) drehen im Uhrzeigersinn, linksdrehende (−) dagegen. Zwei Enantiomere drehen um gleich viel, aber in entgegengesetzter Richtung. Ein 1 : 1-Gemisch (Racemat) dreht gar nicht.",
    "Das Biot-Gesetz verknüpft den Drehwinkel mit der Massenkonzentration β und der Länge l des Probenrohrs: α = [α] · β · l. Der spezifische Drehwinkel [α] ist eine Kenneigenschaft des Stoffes (bei festgelegter Temperatur und Wellenlänge); mit ihm charakterisierst und identifizierst du optisch aktive Substanzen.",
  ],
  example: "Eine Saccharose-Lösung mit β = 0,10 g/mL dreht im 2-dm-Rohr um α = 66,5 · 0,10 · 2 = +13,3°. Eine D-Fructose-Lösung derselben Konzentration dreht im 1-dm-Rohr um −9,24°.",
  rule: "Biot-Gesetz: α = [α] · β · l. Der spezifische Drehwinkel [α] ist eine Kenneigenschaft; Enantiomere drehen gleich stark in entgegengesetzte Richtungen.",
  terms: [
    ["Biot-Gesetz", "α = [α] · β · l", "β in g/mL, l in dm"],
    ["Spezifischer Drehwinkel", "Saccharose +66,5 · D-Glucose +52,7 · D-Fructose −92,4", "Gleichgewichtswerte, °·mL/(g·dm)"],
    ["Racemat", "1 : 1-Gemisch zweier Enantiomere", "α = 0"],
  ],
  scenes: [
    ["Polarisieren", "Lampenlicht", "Polarisator", "eine Schwingungsebene", q("Was macht der Polarisator?", "Er lässt nur Licht einer Schwingungsebene durch.", "Er färbt das Licht.", "Er dreht die Lösung.", "Erst polarisiertes Licht zeigt eine Drehung durch die Probe.", "Welche Schwingungen kommen hindurch?")],
    ["Drehen", "chirale Moleküle", "Probenrohr", "Ebene um α gedreht", q("Welche Moleküle drehen die Schwingungsebene?", "Chirale Moleküle.", "Alle gelösten Ionen.", "Nur Wassermoleküle.", "Optische Aktivität setzt chirale Moleküle voraus.", "Was haben Zucker und Milchsäure gemeinsam?")],
    ["Messen", "Analysator", "nachdrehen", "α ablesen", q("Wie ändert sich α, wenn das Rohr doppelt so lang ist?", "Es verdoppelt sich.", "Es halbiert sich.", "Es bleibt gleich.", "α ist nach dem Biot-Gesetz proportional zu l.", "Längerer Weg, mehr Moleküle.")],
  ],
  check: q("Eine Lösung zeigt im Polarimeter α = 0°, obwohl sie Milchsäure enthält. Was ist eine mögliche Erklärung?", "Sie enthält D- und L-Milchsäure im Verhältnis 1 : 1 (Racemat).", "Milchsäure ist nicht chiral.", "Die Konzentration ist zu hoch.", "Die Drehungen der Enantiomere heben sich gegenseitig auf.", "Was passiert, wenn zwei gleich starke Drehungen gegeneinander wirken?"),
  transfer: [
    q("Wie unterscheidest du Lösungen gleicher Konzentration von Glucose und Fructose mit dem Polarimeter?", "Glucose dreht nach rechts (+), Fructose nach links (−).", "Gar nicht, beide drehen gleich.", "Nur am Geschmack.", "Die spezifischen Drehwinkel haben verschiedene Vorzeichen.", "Vergleiche die Vorzeichen von [α]."),
    q("Warum heißt hydrolysierte Saccharose „Invertzucker“?", "Der Drehsinn kehrt sich um: Das Gemisch aus Glucose und Fructose dreht nach links.", "Weil die Moleküle auf dem Kopf stehen.", "Weil Invertzucker nicht süß ist.", "Fructose dreht stärker nach links als Glucose nach rechts.", "Addiere die Drehungen von Glucose und Fructose."),
  ],
  lab: makeLab("polarimeter"),
  practice: biot,
});

reactionLesson(LEBENSMITTEL, {
  id: "chiralitaet-stereoisomere",
  title: "Chirale Moleküle und Stereoisomerie",
  why: "Bild und Spiegelbild eines Moleküls können verschieden schmecken, riechen oder wirken; die Ursache liegt an einem einzigen C-Atom.",
  explanation: [
    "Ein Kohlenstoff-Atom mit vier verschiedenen Substituenten ist asymmetrisch; man nennt es Chiralitätszentrum oder Stereozentrum (Kennzeichen C*). Ein Molekül mit genau einem solchen Zentrum ist chiral: Es lässt sich mit seinem Spiegelbild nicht zur Deckung bringen, wie die linke und die rechte Hand.",
    "Bild und Spiegelbild heißen Enantiomere. Sie haben gleiche Schmelz- und Siedetemperaturen und gleiche Löslichkeit, drehen aber die Ebene polarisierten Lichts in entgegengesetzte Richtungen und können mit anderen chiralen Molekülen, etwa Enzymen und Rezeptoren, verschieden reagieren.",
    "Hat ein Molekül mehrere Stereozentren, gibt es höchstens 2ⁿ Stereoisomere. Stereoisomere, die nicht Spiegelbilder voneinander sind, heißen Diastereomere; sie unterscheiden sich in ihren physikalischen Eigenschaften. Mit Modellierungssoftware drehst du Moleküle im Raum und prüfst, ob sie deckungsgleich sind.",
  ],
  example: "Milchsäure CH₃–CH(OH)–COOH: Das mittlere C-Atom trägt H, OH, CH₃ und COOH, also vier verschiedene Gruppen. Es gibt D- und L-Milchsäure. Propan-2-ol trägt am mittleren C zweimal CH₃ und ist deshalb nicht chiral.",
  rule: "Vier verschiedene Substituenten → asymmetrisches C-Atom. Enantiomere: Spiegelbilder; Diastereomere: Stereoisomere, die keine Spiegelbilder sind. Höchstens 2ⁿ Stereoisomere.",
  terms: [
    ["Stereozentrum", "C* mit vier verschiedenen Substituenten", "Ursache der Chiralität"],
    ["Enantiomere", "Bild und Spiegelbild", "gleiche Eigenschaften außer Drehsinn und Wirkung an chiralen Partnern"],
    ["Diastereomere", "Stereoisomere ohne Spiegelbildbeziehung", "verschiedene Eigenschaften"],
  ],
  scenes: [
    ["Spiegelbilder", "D-Milchsäure", "spiegeln", "L-Milchsäure", q("Wie nennt man D- und L-Milchsäure zueinander?", "Enantiomere.", "Diastereomere.", "Konstitutionsisomere.", "Sie verhalten sich wie Bild und Spiegelbild.", "Liegt eine Spiegelebene dazwischen?")],
    ["Stereozentrum", "C mit H, OH, CH₃, COOH", "vier verschiedene", "C*", q("Warum ist das mittlere C-Atom der Milchsäure ein Stereozentrum?", "Es trägt vier verschiedene Substituenten.", "Es ist an Sauerstoff gebunden.", "Es liegt in der Mitte der Kette.", "Nur vier verschiedene Gruppen machen ein C-Atom asymmetrisch.", "Zähle die verschiedenen Gruppen.")],
    ["Nicht chiral", "Propan-2-ol", "zwei gleiche CH₃", "kein C*", q("Warum ist Propan-2-ol nicht chiral?", "Das mittlere C-Atom trägt zwei gleiche Methylgruppen.", "Es hat keine OH-Gruppe.", "Es hat nur drei C-Atome.", "Mit zwei gleichen Substituenten ist das Spiegelbild deckungsgleich.", "Sind alle vier Gruppen verschieden?")],
  ],
  check: q("D-Glucose und D-Galactose unterscheiden sich nur an C4. In welcher Beziehung stehen sie?", "Sie sind Diastereomere.", "Sie sind Enantiomere.", "Sie sind identisch.", "Sie sind Stereoisomere, aber keine Spiegelbilder.", "Sind alle Stereozentren gespiegelt?"),
  transfer: [
    q("Warum kann ein Enzym nur eines von zwei Enantiomeren umsetzen?", "Sein aktives Zentrum ist selbst chiral und passt nur zu einer räumlichen Anordnung.", "Enantiomere haben verschiedene Summenformeln.", "Das andere Enantiomer ist nicht wasserlöslich.", "Chirale Partner unterscheiden Bild und Spiegelbild.", "Passt ein rechter Handschuh an die linke Hand?"),
    q("Wie viele Stereoisomere hat ein Molekül mit drei verschiedenen Stereozentren höchstens?", "8", "6", "3", "2³ = 8.", "Jedes Zentrum verdoppelt die Möglichkeiten."),
  ],
  draw: chiralDrawing,
  practice: stereoisomers,
});

reactionLesson(LEBENSMITTEL, {
  id: "fischer-projektion-dl",
  title: "Fischer-Projektion und D-/L-Nomenklatur",
  why: "Mit der Fischer-Projektion zeichnest du räumliche Moleküle eindeutig auf Papier und ordnest Zucker und Aminosäuren der D- oder L-Reihe zu.",
  explanation: [
    "In der Fischer-Projektion steht die Kohlenstoffkette senkrecht, das am höchsten oxidierte C-Atom (zum Beispiel CHO oder COOH) oben. An jedem Stereozentrum zeigen die senkrechten Bindungen vom Betrachter weg, die waagrechten zum Betrachter hin. Du darfst die Projektion in der Ebene um 180° drehen, aber nicht um 90°.",
    "Die D-/L-Nomenklatur bezieht sich auf Glycerinaldehyd: Steht die OH-Gruppe am Stereozentrum rechts, ist es D-Glycerinaldehyd, steht sie links, L-Glycerinaldehyd. Bei Zuckern entscheidet das unterste Stereozentrum, also das vom Carbonyl-C am weitesten entfernte. Natürliche Zucker sind fast alle D-Zucker.",
    "Bei Aminocarbonsäuren entscheidet die Aminogruppe am C2 (COOH oben): Steht NH₂ links, ist es eine L-Aminocarbonsäure. Proteine bestehen aus L-2-Aminocarbonsäuren. D und L beschreiben die Konfiguration, nicht den Drehsinn: D-Fructose ist linksdrehend.",
  ],
  example: "D-Glucose in der Fischer-Projektion: CHO oben, dann OH rechts, links, rechts, rechts, unten CH₂OH. Das unterste Stereozentrum C5 trägt OH rechts, also D. Im Spiegelbild L-Glucose stehen alle vier OH-Gruppen auf der anderen Seite.",
  rule: "Höchst oxidiertes C oben; unterstes Stereozentrum mit OH (bei Aminosäuren NH₂) rechts → D, links → L. D/L sagt nichts über den Drehsinn.",
  terms: [
    ["Fischer-Projektion", "senkrecht: hinten · waagrecht: vorne", "höchst oxidiertes C oben"],
    ["D-/L-Nomenklatur", "OH am untersten Stereozentrum rechts = D", "Bezug: Glycerinaldehyd"],
    ["L-Aminocarbonsäuren", "NH₂ links (COOH oben)", "Bausteine der Proteine"],
  ],
  scenes: [
    ["Bezugssubstanz", "Glycerinaldehyd", "OH rechts", "D-Form", q("Woran erkennst du D-Glycerinaldehyd in der Fischer-Projektion?", "Die OH-Gruppe steht rechts.", "Die OH-Gruppe steht links.", "Die CHO-Gruppe steht unten.", "D-Glycerinaldehyd ist durch die rechte OH-Gruppe festgelegt.", "D wie dexter, rechts.")],
    ["Spiegelbild", "L-Glycerinaldehyd", "OH links", "L-Form", q("Was passiert mit D/L, wenn du die Fischer-Projektion in der Ebene um 180° drehst?", "Nichts: Das Molekül bleibt dasselbe.", "Aus D wird L.", "Das Molekül wird zum Racemat.", "Eine 180°-Drehung in der Ebene bildet dasselbe Molekül ab.", "Zeigen die Bindungen danach noch in dieselben Raumrichtungen?")],
    ["Zucker", "D-Glucose", "unterstes C*", "C5: OH rechts", q("Welches C-Atom entscheidet bei Glucose über D oder L?", "C5, das unterste Stereozentrum.", "C1, die Aldehydgruppe.", "C2, das erste Stereozentrum.", "Bei Zuckern zählt das vom Carbonyl-C entfernteste Stereozentrum.", "Suche das unterste C mit vier verschiedenen Gruppen.")],
  ],
  check: q("Welche Aussage über D-Fructose ist richtig?", "Sie gehört zur D-Reihe, dreht die Ebene polarisierten Lichts aber nach links.", "Sie ist rechtsdrehend, weil sie ein D-Zucker ist.", "Sie hat kein Stereozentrum.", "D/L beschreibt die Konfiguration, (+)/(−) den gemessenen Drehsinn.", "Hängen Konfiguration und Drehsinn zusammen?"),
  transfer: [
    q("In der Fischer-Projektion von Alanin (COOH oben, CH₃ unten) steht NH₂ links. Welche Form liegt vor?", "L-Alanin, wie in Proteinen.", "D-Alanin.", "Ein Racemat.", "NH₂ links am C2 kennzeichnet die L-Form.", "Bei Aminosäuren entscheidet die Aminogruppe."),
    q("Du drehst eine Fischer-Projektion um 90° in der Ebene. Was hast du dann gezeichnet?", "Im Allgemeinen das Enantiomer, weil vorne und hinten vertauscht sind.", "Dasselbe Molekül.", "Ein Konstitutionsisomer.", "Eine 90°-Drehung vertauscht die Bedeutung von waagrecht und senkrecht.", "Was bedeuten waagrechte Striche?"),
  ],
  draw: fischerDrawing,
});

reactionLesson(LEBENSMITTEL, {
  id: "monosaccharide-ringform",
  title: "Monosaccharide: Kette, Ring und Anomere",
  why: "Glucose, Fructose und Galactose liegen in Lebensmitteln fast nur als Ringe vor; der Ringschluss erklärt Mutarotation und Nachweisreaktionen.",
  explanation: [
    "Glucose und Galactose sind Aldohexosen (C₆H₁₂O₆ mit Aldehydgruppe), Fructose ist eine Ketohexose (Ketogruppe an C2). Glucose und Galactose unterscheiden sich nur in der Konfiguration an C4. In Wasser reagiert eine Hydroxygruppe des eigenen Moleküls mit der Carbonylgruppe: Es entsteht ein ringförmiges Halbacetal.",
    "Bei Glucose greift das O-Atom an C5 das C1 an: Ein Sechsring mit einem O-Atom entsteht (Pyranose-Form). Fructose bildet auch Fünfringe (Furanose-Form), zum Beispiel in der Saccharose. Die Haworth-Projektion zeichnet den Ring als ebene Fläche: Gruppen, die in der Fischer-Projektion rechts stehen, zeigen nach unten.",
    "Beim Ringschluss entsteht an C1 ein neues Stereozentrum, das anomere C-Atom. Steht die OH-Gruppe an C1 (bei D-Zuckern) unten, liegt das α-Anomer vor, steht sie oben, das β-Anomer. Über die offenkettige Form wandeln sich die Anomere ineinander um, bis ein Gleichgewicht erreicht ist (Mutarotation): Bei Glucose etwa 36 % α, 64 % β und weniger als ein Prozent offenkettig.",
  ],
  example: "Löst man reine α-D-Glucose ([α] = +112) in Wasser, sinkt der Drehwinkel der Lösung, bis er beim Gleichgewichtswert +52,7 stehen bleibt. Reine β-D-Glucose ([α] = +18,7) steigt auf denselben Wert.",
  rule: "Ringschluss: OH an C5 + Carbonyl-C1 → Halbacetal (Pyranose). α: OH an C1 unten, β: oben (Haworth, D-Zucker). Mutarotation: Anomere stellen über die offene Kette ein Gleichgewicht ein.",
  terms: [
    ["Halbacetal", "R–CH(OH)–O–R′", "entsteht beim Ringschluss"],
    ["Pyranose / Furanose", "Sechsring / Fünfring mit einem O-Atom", "Glucose meist Pyranose"],
    ["Anomere", "α: OH an C1 unten · β: OH an C1 oben", "Mutarotation bis zum Gleichgewicht"],
  ],
  scenes: [
    ["Ringschluss", "offene D-Glucose", "O5 greift C1 an", "Halbacetal", q("Welche Gruppen reagieren beim Ringschluss der Glucose?", "Die OH-Gruppe an C5 und die Aldehydgruppe an C1.", "Die OH-Gruppen an C2 und C3.", "Zwei Glucosemoleküle miteinander.", "Die intramolekulare Reaktion bildet ein Halbacetal.", "Welches O-Atom kann einen Sechsring schließen?")],
    ["α-Anomer", "α-D-Glucopyranose", "OH an C1 unten", "[α] = +112", q("Woran erkennst du in der Haworth-Projektion α-D-Glucose?", "Die OH-Gruppe am anomeren C1 zeigt nach unten.", "Die CH₂OH-Gruppe zeigt nach unten.", "Der Ring hat fünf Atome.", "Bei D-Zuckern ist die α-OH-Gruppe an C1 unten.", "Schau auf C1 neben dem Ring-O.")],
    ["β-Anomer", "β-D-Glucopyranose", "OH an C1 oben", "[α] = +18,7", q("Warum liegt im Gleichgewicht mehr β- als α-Glucose vor?", "Im β-Anomer stehen alle großen Gruppen günstiger, es ist etwas stabiler.", "Weil α-Glucose sofort zerfällt.", "Weil β-Glucose eine andere Summenformel hat.", "Das Gleichgewicht liegt auf der Seite des energieärmeren Anomers.", "Welche Form ist energieärmer?")],
  ],
  check: q("Was zeigt die Mutarotation?", "α- und β-Glucose wandeln sich in Lösung über die offenkettige Form ineinander um.", "Glucose zerfällt in Wasser zu Fructose.", "Glucose ist nicht optisch aktiv.", "Der Drehwinkel ändert sich, bis das Anomeren-Gleichgewicht erreicht ist.", "Warum ändert sich der Drehwinkel mit der Zeit?"),
  transfer: [
    q("Warum zeigt Glucose die Fehling-Probe, obwohl sie fast nur als Ring vorliegt?", "Über das Gleichgewicht wird ständig offenkettige Glucose mit Aldehydgruppe nachgebildet.", "Der Ring selbst ist eine Aldehydgruppe.", "Fehling öffnet nur Fünfringe.", "Die kleine Menge offener Form wird oxidiert und aus dem Ring nachgeliefert.", "Was passiert mit einem Gleichgewicht, wenn ein Partner verbraucht wird?"),
    q("Welcher Unterschied besteht zwischen D-Glucose und D-Galactose?", "Die Stellung der OH-Gruppe an C4.", "Galactose ist eine Ketose.", "Galactose hat sieben C-Atome.", "Beide sind Aldohexosen und Diastereomere, die sich nur an C4 unterscheiden.", "Vergleiche die Fischer-Projektionen."),
  ],
  draw: haworthDrawing,
  lab: makeLab("mutarotation"),
  practice: anomerShare,
});

reactionLesson(LEBENSMITTEL, {
  id: "disaccharide",
  title: "Disaccharide und glykosidische Bindung",
  why: "Haushaltszucker, Milchzucker und Malzzucker bestehen aus zwei Bausteinen; wie sie verknüpft sind, entscheidet über Nachweis und Verträglichkeit.",
  explanation: [
    "Zwei Monosaccharide verbinden sich unter Abspaltung von Wasser (Kondensation): Die OH-Gruppe am anomeren C-Atom des einen Bausteins reagiert mit einer OH-Gruppe des anderen. Es entsteht eine glykosidische Bindung, ein Vollacetal. Man benennt sie nach dem anomeren C und dem Partner-C, zum Beispiel α-1,4.",
    "Maltose (Malzzucker) besteht aus zwei Glucose-Bausteinen, α-1,4-verknüpft; Cellobiose ebenfalls, aber β-1,4. Lactose (Milchzucker) ist Galactose und Glucose, β-1,4-verknüpft. Saccharose (Haushaltszucker) ist Glucose und Fructose, verknüpft über beide anomeren C-Atome (α-1,β-2). Trehalose verknüpft zwei Glucose-Bausteine α-1,α-1.",
    "Bleibt an einem Baustein das anomere C-Atom frei, kann sich der Ring öffnen: Das Disaccharid wirkt reduzierend (Fehling-Probe, Silberspiegel-Probe positiv), wie Maltose, Lactose und Cellobiose. Sind beide anomeren C-Atome gebunden, wie bei Saccharose und Trehalose, ist es nicht reduzierend. Die Seliwanow-Probe zeigt Ketosen wie Fructose an.",
  ],
  example: "Saccharose reagiert bei der Fehling-Probe negativ. Kocht man sie mit verdünnter Säure, wird die glykosidische Bindung hydrolysiert. Das entstehende Gemisch aus Glucose und Fructose reagiert positiv.",
  rule: "Glykosidische Bindung: Vollacetal aus anomerem C und einer OH-Gruppe. Freies anomeres C → reduzierend; beide anomeren C gebunden → nicht reduzierend.",
  terms: [
    ["Glykosidische Bindung", "Kondensation unter Abspaltung von H₂O", "Vollacetal, z. B. α-1,4"],
    ["Reduzierend", "Maltose · Lactose · Cellobiose", "ein anomeres C frei"],
    ["Nicht reduzierend", "Saccharose · Trehalose", "beide anomeren C gebunden"],
  ],
  scenes: [
    ["Maltose", "Glc + Glc", "α-1,4", "reduzierend", q("Warum ist Maltose ein reduzierender Zucker?", "Der zweite Glucose-Baustein hat ein freies anomeres C-Atom.", "Maltose enthält Fructose.", "Maltose hat keine glykosidische Bindung.", "Am freien Halbacetal kann sich der Ring öffnen.", "Welches anomere C ist noch frei?")],
    ["Lactose", "Gal + Glc", "β-1,4", "reduzierend", q("Aus welchen Bausteinen besteht Lactose?", "Galactose und Glucose.", "Glucose und Fructose.", "Zwei Glucose-Bausteine.", "Milchzucker ist β-1,4-verknüpfte Galactose und Glucose.", "Milchzucker, nicht Malzzucker.")],
    ["Saccharose", "Glc + Fru", "α-1,β-2", "nicht reduzierend", q("Warum reduziert Saccharose Fehling-Lösung nicht?", "Beide anomeren C-Atome sind in der glykosidischen Bindung gebunden.", "Saccharose ist kein Kohlenhydrat.", "Saccharose ist zu süß.", "Ohne freies Halbacetal kann sich kein Ring öffnen.", "Welche C-Atome verbindet die Bindung?")],
  ],
  check: q("Welches Disaccharid zeigt eine negative Fehling-Probe?", "Trehalose.", "Lactose.", "Cellobiose.", "Bei Trehalose sind beide anomeren C-Atome α-1,α-1 verknüpft.", "Suche ein Disaccharid ohne freies anomeres C."),
  transfer: [
    q("Was entsteht, wenn Lactose mit dem Enzym Lactase gespalten wird?", "Galactose und Glucose.", "Zwei Moleküle Glucose.", "Glucose und Fructose.", "Lactase hydrolysiert die β-1,4-glykosidische Bindung.", "Aus welchen Bausteinen besteht Milchzucker?"),
    q("Cellobiose und Maltose bestehen beide aus zwei Glucose-Bausteinen. Was unterscheidet sie?", "Die Verknüpfung: β-1,4 bei Cellobiose, α-1,4 bei Maltose.", "Cellobiose enthält Fructose.", "Maltose ist nicht reduzierend.", "Der Unterschied liegt nur in der Konfiguration am anomeren C.", "Schau auf α und β."),
  ],
  draw: disaccharideDrawing,
});

reactionLesson(LEBENSMITTEL, {
  id: "polysaccharide-ernaehrung",
  title: "Polysaccharide und Kohlenhydrate in der Ernährung",
  why: "Stärke macht satt, Cellulose hält den Darm in Bewegung, zu viel freier Zucker schadet; der Molekülbau erklärt die Unterschiede.",
  explanation: [
    "Stärke besteht aus Amylose (unverzweigte α-1,4-verknüpfte Glucoseketten, schraubig gewunden) und Amylopektin (zusätzlich α-1,6-Verzweigungen). Glykogen, die Speicherform in Leber und Muskeln, ist noch stärker verzweigt; viele Kettenenden erlauben einen schnellen Abbau. Inulin ist ein Fructose-Polysaccharid und zählt zu den Ballaststoffen.",
    "Cellulose besteht aus β-1,4-verknüpfter Glucose. Die Ketten sind gestreckt und durch Wasserstoffbrücken zu Fasern verbunden. Menschliche Verdauungsenzyme spalten α-glykosidische Bindungen der Stärke, aber keine β-glykosidischen der Cellulose: Cellulose ist für uns ein Ballaststoff.",
    "Kohlenhydrate sind eine Hauptenergiequelle (17 kJ pro Gramm). Stärke wird langsam zu Glucose abgebaut, freie Zucker gelangen schnell ins Blut. Ein hoher Konsum freier Zucker begünstigt Übergewicht und Adipositas sowie Diabetes Typ 2. Die WHO empfiehlt, weniger als 10 % der Energie aus freien Zuckern aufzunehmen.",
  ],
  example: "Ein Vollkornbrot liefert Stärke und Ballaststoffe: Der Blutzucker steigt langsam. Eine Limonade mit 35 g Zucker liefert 35 g · 17 kJ/g = 595 kJ als freien Zucker, bei 10 000 kJ Tagesbedarf etwa 6 % der Energie.",
  rule: "Stärke (Amylose, Amylopektin) und Glykogen: α-glykosidisch, verdaulich. Cellulose: β-1,4, unverdaulich, Ballaststoff. Freie Zucker: unter 10 % der Energie.",
  terms: [
    ["Amylose / Amylopektin", "α-1,4 / α-1,4 und α-1,6", "Stärke, Iodprobe blauviolett"],
    ["Cellulose", "β-1,4, gestreckt, H-Brücken", "Ballaststoff"],
    ["Glykogen", "stark verzweigt, α-1,4 und α-1,6", "Speicher in Leber und Muskeln"],
  ],
  scenes: [
    ["Amylose", "α-1,4-Glucose", "Helix", "Iod: blau", q("Warum färbt Iod Amylose blauviolett?", "Iod lagert sich in die schraubige Helix ein.", "Iod oxidiert die Glucose.", "Amylose ist von Natur aus blau.", "Die Einlagerung in die Helix erzeugt die Farbe.", "Welche Form hat die Amylose-Kette?")],
    ["Amylopektin", "Ketten + Äste", "α-1,6-Verzweigung", "viele Enden", q("Welchen Vorteil hat die starke Verzweigung des Glykogens?", "Viele Kettenenden, an denen gleichzeitig Glucose abgespalten werden kann.", "Es löst sich gar nicht.", "Es ist für Enzyme unverdaulich.", "Enzyme spalten Glucose von den Kettenenden ab.", "Wo setzen abbauende Enzyme an?")],
    ["Cellulose", "β-1,4-Glucose", "H-Brücken", "Fasern", q("Warum kann der Mensch Cellulose nicht als Energiequelle nutzen?", "Ihm fehlen Enzyme, die β-1,4-glykosidische Bindungen spalten.", "Cellulose enthält keine Glucose.", "Cellulose ist ein Fett.", "Unsere Amylasen spalten nur α-glykosidische Bindungen.", "α oder β?")],
  ],
  check: q("Welche Aussage zur Ernährung ist fachlich richtig?", "Ein hoher Konsum freier Zucker begünstigt Übergewicht und Diabetes Typ 2.", "Ballaststoffe liefern die meiste Energie.", "Stärke ist ungesünder als freier Zucker, weil sie größer ist.", "Freie Zucker liefern schnell viel Energie ohne Sättigung oder Ballaststoffe.", "Was sagt die WHO-Empfehlung?"),
  transfer: [
    q("Warum steigt der Blutzucker nach Vollkornbrot langsamer als nach Weißbrot oder Limonade?", "Stärke in der Vollkornmatrix mit Ballaststoffen wird langsamer zu Glucose abgebaut.", "Vollkornbrot enthält keine Kohlenhydrate.", "Ballaststoffe sind schneller verdaulich.", "Die Glucose muss erst aus Stärke freigesetzt werden.", "Was muss mit Stärke passieren, bevor Glucose ins Blut geht?"),
    q("Wiederkäuer können Gras verwerten. Was ermöglicht das?", "Mikroorganismen im Pansen spalten Cellulose.", "Sie bilden selbst Amylase für Cellulose.", "Gras enthält nur Stärke.", "Die Enzyme der Mikroorganismen spalten β-glykosidische Bindungen.", "Wer liefert das fehlende Enzym?"),
  ],
  draw: polysaccharideDrawing,
  practice: freeSugar,
});
