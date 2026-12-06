import { nutrition } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { condensationDrawing, fatDrawing, maltoseDrawing, micelleDrawing } from "../lab/structures";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const BIOMOLEKUELE = reactionStage(
  "biomolekuele",
  7,
  "Biomoleküle",
  "Kondensation, Fette und Seifen, Proteine und Denaturierung, Kohlenhydrate und Ernährung",
  "#b45309",
  "⬡",
  { S: 6 },
  "Biomolekül-Kenner",
);

const figure = (svg: string) => `<div class="lab-visual lesson-figure">${svg}</div>`;

reactionLesson(BIOMOLEKUELE, {
  id: "kondensation-biomolekuele",
  title: "Kondensation: So entstehen Fette, Proteine und Zucker",
  why: "Butter, Eiweiß und Stärke sehen völlig verschieden aus. Gebaut werden sie aber nach demselben Prinzip: Kleine Bausteine verbinden sich, und jedes Mal wird ein Wasser-Molekül abgespalten.",
  explanation: [
    "Bei einer Kondensationsreaktion verbinden sich zwei Moleküle zu einem größeren Molekül, und dabei wird ein kleines Molekül abgespalten, meistens Wasser. Eine OH-Gruppe des einen Moleküls und ein H-Atom des anderen bilden zusammen H₂O; die beiden Reste verknüpfen sich über ein Atom.",
    "Nach diesem Prinzip entstehen die großen Biomoleküle. Fette: Glycerin und drei Fettsäuren verbinden sich über drei Estergruppen –CO–O–. Proteine: Aminosäuren verbinden sich über Peptidbindungen –CO–NH–. Di- und Polysaccharide: Zuckerbausteine verbinden sich über glykosidische Bindungen –O– zwischen zwei Ringen.",
    "Am Strukturmerkmal erkennst du deshalb die Stoffklasse: Estergruppen zwischen Glycerin und langen Ketten bedeuten Fett, Peptidbindungen zwischen Aminosäure-Resten bedeuten Protein, ein Sauerstoff-Atom als Brücke zwischen Zuckerringen bedeutet Di- oder Polysaccharid. Die Umkehrung, bei der Wasser die Bindung wieder spaltet, heißt Hydrolyse; sie läuft bei der Verdauung ab.",
  ],
  figure: figure(maltoseDrawing()),
  example: "Zwei Glucose-Moleküle reagieren: Die OH-Gruppe an C1 des einen und die OH-Gruppe an C4 des anderen bilden Wasser, die Ringe verbinden sich über ein O-Atom. Es entsteht Maltose (Malzzucker), ein Disaccharid: C₆H₁₂O₆ + C₆H₁₂O₆ → C₁₂H₂₂O₁₁ + H₂O.",
  rule: "Kondensation: zwei Moleküle → größeres Molekül + Wasser. Estergruppe → Fett, Peptidbindung → Protein, glykosidische Bindung → Di- und Polysaccharid.",
  terms: [
    ["Kondensation", "A–OH + H–B → A–B + H₂O", "Hydrolyse ist die Umkehrung"],
    ["Strukturmerkmale", "Estergruppe –CO–O– · Peptidbindung –CO–NH– · glykosidische Bindung –O–", "Fett · Protein · Kohlenhydrat"],
  ],
  scenes: [
    ["Fett", "Glycerin + 3 Fettsäuren", "3 H₂O ab", "Estergruppen", q("An welchem Strukturmerkmal erkennst du ein Fett?", "An drei Estergruppen, die Glycerin mit langen Fettsäureresten verbinden.", "An Peptidbindungen.", "An Zuckerringen.", "Fette sind Ester aus Glycerin und Fettsäuren.", "Welche Bindung entsteht aus OH und COOH?")],
    ["Protein", "Aminosäure + Aminosäure", "H₂O ab", "Peptidbindung", q("Welche Bindung verknüpft Aminosäuren in Proteinen?", "Die Peptidbindung –CO–NH–.", "Die Estergruppe –CO–O–.", "Die glykosidische Bindung.", "Carboxygruppe und Aminogruppe kondensieren zur Peptidbindung.", "Welche Gruppen haben Aminosäuren?")],
    ["Zucker", "Glucose + Glucose", "H₂O ab", "glykosidische Bindung", q("Was entsteht, wenn sich zwei Glucose-Moleküle unter Wasserabspaltung verbinden?", "Ein Disaccharid wie Maltose.", "Ein Fett.", "Ein Protein.", "Zuckerringe verbinden sich über eine glykosidische Bindung.", "Wie viele Bausteine hat ein Disaccharid?")],
  ],
  draw: (example) => [fatDrawing(0), condensationDrawing(2), maltoseDrawing()][example],
  check: q("Was wird bei jeder Kondensation zweier Biomolekül-Bausteine abgespalten?", "Ein Wasser-Molekül.", "Ein Kohlenstoffdioxid-Molekül.", "Ein Sauerstoff-Molekül.", "OH und H bilden zusammen H₂O.", "Welches kleine Molekül entsteht aus OH und H?"),
  transfer: [
    q("Bei der Verdauung von Stärke entsteht Glucose. Wie heißt diese Reaktion?", "Hydrolyse: Wasser spaltet die glykosidischen Bindungen.", "Kondensation.", "Neutralisation.", "Die Hydrolyse ist die Umkehrung der Kondensation.", "Wird Wasser frei oder verbraucht?"),
    q("Ein Molekül enthält viele –CO–NH–-Gruppen in einer langen Kette. Zu welcher Stoffklasse gehört es?", "Zu den Proteinen.", "Zu den Fetten.", "Zu den Polysacchariden.", "Die Peptidbindung ist das Strukturmerkmal der Proteine.", "Welches Strukturmerkmal ist –CO–NH–?"),
  ],
});

reactionLesson(BIOMOLEKUELE, {
  id: "fette-oele",
  title: "Fette und fette Öle: Bau und Eigenschaften",
  why: "Butter ist im Kühlschrank fest, Olivenöl flüssig, Leinöl wird für seine Omega-3-Fettsäuren gelobt. Den Unterschied machen winzige Knicke in den Fettsäureketten.",
  explanation: [
    "Fettmoleküle (Triglyceride) sind Carbonsäureester aus Glycerin (Propan-1,2,3-triol) und drei Fettsäuren. Fettsäuren sind langkettige Carbonsäuren mit meist 16 oder 18 C-Atomen. Gesättigte Fettsäuren wie die Stearinsäure haben nur Einfachbindungen, ungesättigte wie die Ölsäure eine oder mehrere C=C-Doppelbindungen.",
    "In natürlichen Fetten liegen die Doppelbindungen in der Z-Konfiguration (cis) vor: Die Kette knickt an der Doppelbindung ab. Gestreckte, gesättigte Ketten lagern sich dicht aneinander, die London-Wechselwirkungen sind stark: Das Fett ist bei Raumtemperatur fest (Butter, Kokosfett). Geknickte Ketten passen schlecht zusammen, die Wechselwirkungen sind schwächer: Das fette Öl ist flüssig (Raps-, Oliven-, Leinöl).",
    "Weil ein natürliches Fett ein Gemisch verschiedener Triglyceride ist, hat es keinen Schmelzpunkt, sondern einen Schmelzbereich. Fette sind lipophil: unlöslich in Wasser, löslich in Benzin. Mehrfach ungesättigte Fettsäuren wie die Omega-3-Fettsäure α-Linolensäure (in Leinöl, Rapsöl, Walnüssen) und die Omega-6-Fettsäure Linolsäure sind essenziell: Der Körper kann sie nicht selbst herstellen.",
  ],
  figure: figure(fatDrawing(2)),
  example: "Stearinsäure (C18, gesättigt) schmilzt bei 69 °C, Ölsäure (C18, eine Z-Doppelbindung) bei 13 °C, Linolsäure (zwei Doppelbindungen) bei etwa −5 °C. Je mehr Knicke, desto schlechter die Packung, desto niedriger die Schmelztemperatur.",
  rule: "Fett = Glycerin + 3 Fettsäuren (Ester). Gesättigte, gestreckte Ketten → dichte Packung → fest. Ungesättigte Ketten mit Z-Doppelbindungen → Knick → flüssig. Natürliche Fette haben einen Schmelzbereich.",
  terms: [
    ["Fettsäuren", "gesättigt (Stearinsäure) · ungesättigt (Ölsäure, Linolsäure, α-Linolensäure)", "meist 16 oder 18 C-Atome"],
    ["Z-Konfiguration", "cis-Doppelbindung: Knick in der Kette", "senkt die Schmelztemperatur"],
    ["Omega-3", "α-Linolensäure", "essenziell, in Leinöl und Rapsöl"],
  ],
  scenes: [
    ["Gesättigt", "Stearinsäure", "gestreckt", "fest, 69 °C", q("Warum ist ein Fett mit vielen Stearinsäure-Resten bei Raumtemperatur fest?", "Die gestreckten Ketten packen dicht und haben starke London-Wechselwirkungen.", "Weil Stearinsäure Wasserstoffbrücken mit Wasser bildet.", "Weil es Doppelbindungen enthält.", "Dichte Packung erfordert viel Energie zum Schmelzen.", "Wie gut passen gerade Ketten zusammen?")],
    ["Ungesättigt", "Ölsäure", "Z-Doppelbindung", "Knick, flüssig", q("Was bewirkt eine Z-Doppelbindung in der Fettsäurekette?", "Einen Knick, der die dichte Packung stört.", "Eine gerade, starre Kette.", "Eine Ionenladung.", "Geknickte Ketten wechselwirken schwächer: niedrigere Schmelztemperatur.", "Wie sieht die Kette an der Doppelbindung aus?")],
    ["Gemisch", "Butter", "viele Triglyceride", "Schmelzbereich", q("Warum wird Butter langsam weich statt bei einer Temperatur zu schmelzen?", "Sie ist ein Gemisch verschiedener Fettmoleküle mit verschiedenen Schmelztemperaturen.", "Weil Butter Wasser enthält.", "Weil Fette nicht schmelzen.", "Reinstoffe haben einen Schmelzpunkt, Gemische einen Schmelzbereich.", "Reinstoff oder Gemisch?")],
  ],
  check: q("Welches Öl enthält besonders viel einer essenziellen Omega-3-Fettsäure?", "Leinöl.", "Kokosfett.", "Butterschmalz.", "Leinöl enthält viel α-Linolensäure; Kokosfett ist überwiegend gesättigt.", "Welches Öl ist reich an mehrfach ungesättigten Fettsäuren?"),
  transfer: [
    q("Warum lässt sich ein Fettfleck nicht mit kaltem Wasser auswaschen?", "Fett ist lipophil und unpolar; es löst sich nicht in Wasser.", "Weil Fett schwerer als Wasser ist.", "Weil Fett mit Wasser reagiert.", "Gleiches löst sich in Gleichem.", "Polar oder unpolar?"),
    q("Was bedeutet „essenzielle Fettsäure“?", "Der Körper kann sie nicht selbst herstellen; sie muss mit der Nahrung aufgenommen werden.", "Sie ist besonders energiereich.", "Sie ist gesättigt.", "Linolsäure und α-Linolensäure sind essenziell.", "Kann der Körper sie bilden?"),
  ],
  lab: makeLab("fettsaeuren"),
});

reactionLesson(BIOMOLEKUELE, {
  id: "seifen",
  title: "Seifen: Herstellung und Wirkung",
  why: "Mit Wasser allein bekommst du fettige Hände nicht sauber, mit Seife schon. Seife stellst du aus Fett und Lauge selbst her, und ihr Bau erklärt, wie sie wirkt.",
  explanation: [
    "Erhitzt man ein Fett mit Natronlauge, werden die Estergruppen gespalten (basische Esterhydrolyse, Verseifung): Es entstehen Glycerin und die Natriumsalze der Fettsäuren. Diese Salze sind die Seife. Fett + 3 NaOH → Glycerin + 3 R–COO⁻Na⁺. Mit Natronlauge entsteht feste Kernseife, mit Kalilauge (KOH) weiche Schmierseife.",
    "Ein Seifen-Anion R–COO⁻ ist amphiphil: Die Carboxylatgruppe –COO⁻ ist geladen und hydrophil, die lange Kohlenwasserstoffkette ist lipophil. An der Grenzfläche zwischen Wasser und Luft oder Wasser und Fett ordnen sich die Seifen-Anionen so an, dass die Köpfe ins Wasser und die Schwänze heraus oder ins Fett ragen. Sie sind grenzflächenaktiv und setzen die Oberflächenspannung des Wassers herab: Wasser benetzt Stoffe besser.",
    "Beim Waschen dringen die lipophilen Ketten in Fetttröpfchen ein; die hydrophilen Köpfe zeigen nach außen ins Wasser. So entstehen Micellen, kleine von Seifen-Anionen umhüllte Fetttröpfchen, die im Wasser verteilt bleiben (Emulsion) und weggespült werden.",
  ],
  figure: figure(micelleDrawing()),
  example: "Kokosfett wird vorsichtig mit Natronlauge erhitzt (Schutzbrille, die Lauge ist ätzend). Nach dem Abkühlen und Aussalzen mit Kochsalz bildet sich eine feste Masse: Kernseife. Mit Olivenöl und Kalilauge entsteht eine weiche, schmierige Seife.",
  rule: "Verseifung: Fett + Lauge → Glycerin + Seife (Salze der Fettsäuren). Seifen-Anionen sind amphiphil: hydrophiler Kopf –COO⁻, lipophiler Schwanz. Sie sind grenzflächenaktiv und bilden Micellen um Fetttröpfchen.",
  terms: [
    ["Verseifung", "Fett + 3 NaOH → Glycerin + 3 R–COO⁻Na⁺", "basische Esterhydrolyse"],
    ["Kernseife / Schmierseife", "Natriumsalze (fest) / Kaliumsalze (weich)", "Wahl der Lauge entscheidet"],
    ["Amphiphil", "hydrophiler Kopf, lipophiler Schwanz", "grenzflächenaktiv, bildet Micellen"],
  ],
  scenes: [
    ["Herstellung", "Fett + NaOH", "Verseifung", "Glycerin + Kernseife", q("Welche Stoffe entstehen bei der Verseifung eines Fettes mit Natronlauge?", "Glycerin und Natriumsalze der Fettsäuren.", "Glycerin und Fettsäuren mit Wasser.", "Ethanol und Kochsalz.", "Die Lauge spaltet die Estergruppen; die Fettsäuren liegen als Salze vor.", "Was bleibt vom Ester übrig?")],
    ["Seifen-Anion", "R–COO⁻", "zwei Teile", "amphiphil", q("Warum ist ein Seifen-Anion amphiphil?", "Es hat einen hydrophilen geladenen Kopf und einen lipophilen Kohlenwasserstoffschwanz.", "Es ist vollständig wasserlöslich.", "Es ist vollständig unpolar.", "Beide Teile ziehen in verschiedene Richtungen: ins Wasser und ins Fett.", "Vergleiche Kopf und Schwanz.")],
    ["Waschen", "Fetttropfen + Seife", "Ketten ins Fett", "Micelle", q("Wie lösen Seifen ein Fetttröpfchen vom Stoff?", "Die lipophilen Ketten dringen ins Fett ein, die Köpfe zeigen ins Wasser: Micellen werden weggespült.", "Die Seife verbrennt das Fett.", "Die Seife verwandelt Fett in Wasser.", "Micellen verteilen das Fett im Wasser.", "Wohin zeigen Kopf und Schwanz?")],
  ],
  check: q("Wie stellst du eine weiche Schmierseife statt einer festen Kernseife her?", "Ich verwende Kalilauge statt Natronlauge.", "Ich verwende mehr Fett.", "Ich erhitze länger.", "Kaliumsalze der Fettsäuren sind weicher als Natriumsalze.", "Welche Lauge liefert welche Seife?"),
  transfer: [
    q("Ein Tropfen Seifenlösung auf Wasser lässt darauf gestreuten Pfeffer an den Rand flüchten. Was zeigt das?", "Die Seife ist grenzflächenaktiv und senkt die Oberflächenspannung.", "Seife ist schwerer als Wasser.", "Pfeffer ist polar.", "Die Seifen-Anionen besetzen die Oberfläche und verringern ihre Spannung.", "Was ändert sich an der Wasseroberfläche?"),
    q("Warum ist beim Seifensieden eine Schutzbrille Pflicht?", "Natron- und Kalilauge verätzen Augen und Haut (GHS05).", "Weil Seife giftig ist.", "Weil Glycerin explodieren kann.", "Laugen gehören zu den gefährlichsten Stoffen für die Augen.", "Welche Ausgangsstoffe sind ätzend?"),
  ],
  lab: makeLab("seife"),
});

reactionLesson(BIOMOLEKUELE, {
  id: "proteine-denaturierung",
  title: "Proteine und ihre Denaturierung",
  why: "Ein Ei wird beim Kochen fest, Milch flockt mit Zitronensaft aus, und hohes Fieber kann lebensgefährlich werden. Allen drei Vorgängen liegt dasselbe zugrunde: Proteine verlieren ihre Form.",
  explanation: [
    "Proteine (Eiweiße) sind lange Ketten aus Aminosäuren, verknüpft über Peptidbindungen –CO–NH–. Die Reihenfolge der Aminosäuren bestimmt, wie sich die Kette faltet. Die räumliche Form wird durch Wechselwirkungen zwischen den Seitenketten zusammengehalten, vor allem durch Wasserstoffbrücken, Ionenbindungen und London-Wechselwirkungen. Erst diese Raumstruktur macht ein Protein funktionsfähig, zum Beispiel als Enzym.",
    "Bei der Denaturierung geht die Raumstruktur verloren, die Peptidbindungen bleiben erhalten. Auslöser sind Hitze, starke Säuren und Laugen, Schwermetall-Ionen (Kupfer, Blei, Quecksilber), Alkohol oder Salze in hoher Konzentration. Die Denaturierung ist meistens nicht umkehrbar: Ein gekochtes Ei wird nicht wieder roh.",
    "Für Lebewesen hat das zwei Seiten. Beim Garen werden Proteine denaturiert und für Verdauungsenzyme leichter angreifbar, Fleisch und Eier werden so besser verdaulich, und Krankheitserreger werden abgetötet. Gefährlich wird es, wenn körpereigene Proteine denaturieren: bei sehr hohem Fieber (über 41 °C) oder wenn sich Schwermetalle im Körper anreichern und Enzyme blockieren.",
  ],
  figure: figure(condensationDrawing(2)),
  example: "Versuch: Vier Reagenzgläser mit Eiklar-Lösung. Erhitzen auf 80 °C, Zugabe von Zitronensaft, von Kupfersulfat-Lösung und von Ethanol: In allen vier wird die Lösung trüb und flockt aus. Ein fünftes Glas bleibt als Vergleich bei Raumtemperatur klar.",
  rule: "Protein = Aminosäurekette mit Peptidbindungen und Raumstruktur. Denaturierung (Hitze, Säure, Lauge, Schwermetalle, Alkohol) zerstört die Raumstruktur, nicht die Peptidbindungen, und ist meist nicht umkehrbar.",
  terms: [
    ["Peptidbindung", "–CO–NH–", "verknüpft Aminosäuren"],
    ["Denaturierung", "Raumstruktur zerstört, Kette bleibt", "Hitze, Säure, Lauge, Schwermetalle, Alkohol"],
  ],
  scenes: [
    ["Hitze", "Eiklar", "kochen", "fest und weiß", q("Was geschieht beim Kochen eines Eies mit dem Eiklar?", "Die Proteine denaturieren; ihre Raumstruktur bricht zusammen.", "Die Peptidbindungen werden gespalten.", "Das Eiklar verdampft.", "Hitze löst die Wechselwirkungen, die die Form halten.", "Was bleibt, was geht verloren?")],
    ["Säure", "Milch + Zitronensaft", "flockt", "Quark-Flocken", q("Warum flockt Milch mit Zitronensaft aus?", "Die saure Lösung verändert die Ladungen der Proteine; ihre Raumstruktur bricht zusammen.", "Zitronensaft ist ein Fett.", "Die Milch gefriert.", "Oxonium-Ionen stören Ionenbindungen und Wasserstoffbrücken im Protein.", "Welche Wechselwirkungen hängen von Ladungen ab?")],
    ["Schwermetall", "Eiklar + Kupfersulfat", "Niederschlag", "denaturiert", q("Warum sind Schwermetall-Ionen für Lebewesen giftig?", "Sie denaturieren Proteine, zum Beispiel Enzyme, und blockieren deren Funktion.", "Sie sind radioaktiv.", "Sie lösen Fette.", "Schwermetall-Ionen binden an Proteine und zerstören ihre Raumstruktur.", "Was passiert mit dem Eiklar?")],
  ],
  check: q("Was bleibt bei der Denaturierung eines Proteins erhalten?", "Die Peptidbindungen der Aminosäurekette.", "Die Raumstruktur.", "Die Funktion als Enzym.", "Nur die Faltung geht verloren.", "Werden Bindungen der Kette gespalten?"),
  transfer: [
    q("Warum ist gegartes Fleisch besser verdaulich als rohes?", "Die denaturierten Proteine sind für Verdauungsenzyme leichter zugänglich.", "Beim Garen entstehen mehr Proteine.", "Gegartes Fleisch enthält keine Proteine mehr.", "Die aufgefaltete Kette bietet Enzymen mehr Angriffsstellen.", "Was ändert sich an der Form?"),
    q("Wie würdest du prüfen, ob Ethanol Proteine denaturiert?", "Eiklar-Lösung mit Ethanol versetzen und mit einer unbehandelten Probe vergleichen.", "Ethanol trinken und abwarten.", "Eiklar ohne Vergleich erhitzen.", "Ein Vergleichsglas zeigt, dass die Trübung vom Ethanol kommt.", "Welche Variable veränderst du?"),
  ],
  lab: makeLab("denaturierung"),
});

reactionLesson(BIOMOLEKUELE, {
  id: "kohlenhydrate",
  title: "Kohlenhydrate: Mono-, Di- und Polysaccharide",
  why: "Traubenzucker, Haushaltszucker und Kartoffelstärke sind alle Kohlenhydrate, aber nur einer davon schmeckt kaum süß. Ihr Bau aus Zuckerbausteinen erklärt den Unterschied.",
  explanation: [
    "Kohlenhydrate (Saccharide) sind aus Zuckerbausteinen aufgebaut. Monosaccharide (Einfachzucker) wie Glucose (Traubenzucker) und Fructose (Fruchtzucker) haben die Summenformel C₆H₁₂O₆. In Wasser liegt Glucose überwiegend als Ring vor: Fünf C-Atome und ein O-Atom bilden einen Sechsring, an dem die OH-Gruppen sitzen.",
    "Disaccharide (Zweifachzucker) bestehen aus zwei Bausteinen, die durch Kondensation über eine glykosidische Bindung verknüpft sind: Maltose (Malzzucker) aus zwei Glucose-Einheiten, Saccharose (Haushaltszucker) aus Glucose und Fructose, Lactose (Milchzucker) aus Galactose und Glucose. Mono- und Disaccharide sind gut wasserlöslich und schmecken süß.",
    "Polysaccharide (Vielfachzucker) bestehen aus Hunderten bis Tausenden Glucose-Bausteinen. Stärke ist der Speicherstoff der Pflanzen (Kartoffeln, Getreide, Reis), Glykogen der Speicherstoff von Tieren und Menschen in Leber und Muskeln, Cellulose der Baustoff der pflanzlichen Zellwände. Polysaccharide schmecken kaum süß und lösen sich schlecht; Cellulose kann der Mensch nicht verdauen, sie ist ein Ballaststoff.",
  ],
  figure: figure(maltoseDrawing()),
  example: "Kaust du ein Stück Brot lange, schmeckt es süßlich. Das Enzym Amylase im Speichel spaltet Stärke durch Hydrolyse in Maltose; die glykosidischen Bindungen werden mit Wasser gespalten.",
  rule: "Monosaccharide (Glucose, Fructose) → Disaccharide (Maltose, Saccharose, Lactose) → Polysaccharide (Stärke, Glykogen, Cellulose), verknüpft über glykosidische Bindungen.",
  terms: [
    ["Monosaccharide", "Glucose, Fructose: C₆H₁₂O₆", "Glucose als Sechsring"],
    ["Disaccharide", "Maltose · Saccharose · Lactose: C₁₂H₂₂O₁₁", "zwei Bausteine, glykosidische Bindung"],
    ["Polysaccharide", "Stärke · Glykogen · Cellulose", "viele Glucose-Bausteine"],
  ],
  scenes: [
    ["Monosaccharid", "Traubenzucker", "ein Baustein", "Glucose", q("Zu welcher Gruppe gehört Traubenzucker?", "Monosaccharid.", "Disaccharid.", "Polysaccharid.", "Traubenzucker ist Glucose, ein einzelner Baustein.", "Wie viele Bausteine?")],
    ["Disaccharid", "Haushaltszucker", "zwei Bausteine", "Saccharose", q("Aus welchen Bausteinen besteht Haushaltszucker?", "Aus Glucose und Fructose.", "Aus zwei Glucose-Bausteinen.", "Aus vielen Glucose-Bausteinen.", "Saccharose ist ein Disaccharid aus Glucose und Fructose.", "Welche zwei Einfachzucker?")],
    ["Polysaccharid", "Kartoffelstärke", "viele Bausteine", "Stärke", q("Warum schmeckt Stärke kaum süß, obwohl sie aus Glucose besteht?", "Die riesigen Moleküle lösen sich kaum und passen nicht an die Geschmacksrezeptoren.", "Stärke enthält keine Glucose.", "Stärke ist ein Fett.", "Erst nach der Spaltung in kleine Zucker wird es süß.", "Wie groß ist ein Stärke-Molekül?")],
  ],
  check: q("Welches Kohlenhydrat ist der Speicherstoff des Menschen?", "Glykogen.", "Cellulose.", "Saccharose.", "Glykogen wird in Leber und Muskeln gespeichert.", "Pflanze oder Tier?"),
  transfer: [
    q("Warum liefert Cellulose dem Menschen kaum Energie, Stärke aber schon?", "Der Mensch hat kein Enzym, das die Bindungen der Cellulose spaltet.", "Cellulose enthält keine Glucose.", "Stärke ist ein Fett.", "Cellulose wird nicht verdaut und wirkt als Ballaststoff.", "Was kann der Körper spalten?"),
    q("Welche Summenformel hat Maltose, wenn zwei Glucose-Moleküle (C₆H₁₂O₆) kondensieren?", "C₁₂H₂₂O₁₁", "C₁₂H₂₄O₁₂", "C₆H₁₀O₅", "2 · C₆H₁₂O₆ − H₂O.", "Ziehe ein Wasser-Molekül ab."),
  ],
  lab: makeLab("kohlenhydrate"),
});

reactionLesson(BIOMOLEKUELE, {
  id: "naehrstoffe-bewerten",
  title: "Fette, Kohlenhydrate und Proteine in der Ernährung",
  why: "Die Nährwerttabelle auf jeder Verpackung nennt Fett, Kohlenhydrate und Eiweiß. Mit Chemie kannst du sie lesen: Wie viel Energie steckt darin, und wofür braucht der Körper die Stoffe?",
  explanation: [
    "Kohlenhydrate sind die wichtigsten Energielieferanten: Glucose kommt schnell ins Blut, Stärke wird langsamer gespalten und sättigt länger. Fette liefern pro Gramm mehr als doppelt so viel Energie (37 kJ/g) wie Kohlenhydrate und Proteine (je 17 kJ/g); sie sind Energiespeicher, Träger der fettlöslichen Vitamine A, D, E und K und liefern essenzielle Fettsäuren.",
    "Proteine sind vor allem Baustoffe: Muskeln, Haut, Haare, Enzyme und Antikörper bestehen aus Proteinen. Einige Aminosäuren sind essenziell und müssen mit der Nahrung aufgenommen werden. Ballaststoffe wie Cellulose liefern kaum Energie, fördern aber die Verdauung.",
    "Bewerten heißt abwägen: Ein Lebensmittel mit viel Fett hat eine hohe Energiedichte, kann aber wertvolle ungesättigte Fettsäuren liefern. Zucker liefert schnelle Energie ohne Vitamine und Ballaststoffe. Aktuelle Empfehlungen zu Mengen und Anteilen gibt die Deutsche Gesellschaft für Ernährung (DGE); die Chemie erklärt, warum die Stoffe so wirken.",
  ],
  example: "100 g Nussnougatcreme enthalten etwa 57 g Kohlenhydrate, 31 g Fett und 6 g Eiweiß. E = 17 · 57 + 37 · 31 + 17 · 6 = 969 + 1147 + 102 = 2218 kJ. Obwohl Fett nur ein knappes Drittel der Masse ausmacht, liefert es über die Hälfte der Energie.",
  rule: "Energiegehalt: Fett 37 kJ/g, Kohlenhydrate und Proteine je 17 kJ/g. Kohlenhydrate: schnelle Energie. Fette: Energiespeicher, fettlösliche Vitamine, essenzielle Fettsäuren. Proteine: Baustoffe und Enzyme.",
  terms: [
    ["Energiegehalt", "E = 17 kJ/g · m(KH) + 37 kJ/g · m(Fett) + 17 kJ/g · m(Protein)", "Faktoren der Lebensmittelinformationsverordnung"],
    ["Funktionen", "Kohlenhydrate: Energie · Fette: Speicher, Vitamine · Proteine: Baustoffe, Enzyme", "ernährungsphysiologische Bedeutung"],
  ],
  scenes: [
    ["Energie", "1 g Fett", "Vergleich", "37 kJ", q("Wie viel Energie liefert 1 g Fett im Vergleich zu 1 g Zucker?", "Mehr als doppelt so viel (37 kJ gegenüber 17 kJ).", "Gleich viel.", "Halb so viel.", "Fette sind die energiereichsten Nährstoffe.", "Vergleiche 37 und 17 kJ/g.")],
    ["Baustoff", "Proteine", "Muskeln, Enzyme", "Aufbau", q("Wofür braucht der Körper Proteine vor allem?", "Als Baustoffe für Muskeln, Enzyme und Antikörper.", "Nur als Energiequelle.", "Zur Speicherung von Vitamin D.", "Proteine bauen den Körper auf und steuern Reaktionen.", "Woraus bestehen Muskeln?")],
    ["Vitamine", "Vitamin A, D, E, K", "fettlöslich", "mit Fett aufnehmen", q("Warum sollte ein Karottensalat etwas Öl enthalten?", "Das Provitamin A der Karotte ist fettlöslich und wird mit Fett besser aufgenommen.", "Öl macht Karotten süßer.", "Öl enthält Vitamin C.", "Fettlösliche Vitamine brauchen Fett als Träger.", "Welche Vitamine sind fettlöslich?")],
  ],
  check: q("Ein Müsliriegel hat 20 g Kohlenhydrate, 5 g Fett und 3 g Eiweiß. Wie viel Energie liefert er?", "580 kJ", "476 kJ", "1036 kJ", "17 · 20 + 37 · 5 + 17 · 3 = 340 + 185 + 51 = 576 ≈ 580 kJ.", "Verwende 37 kJ/g für Fett."),
  transfer: [
    q("Warum ist ein Lebensmittel mit viel Ballaststoffen sinnvoll, obwohl es kaum Energie liefert?", "Ballaststoffe fördern die Verdauung und sättigen.", "Weil Ballaststoffe Fett enthalten.", "Weil Ballaststoffe Proteine sind.", "Cellulose wird nicht verdaut, ist aber für den Darm wichtig.", "Wozu dienen Stoffe, die nicht verdaut werden?"),
    q("Zwei Snacks haben gleich viel Energie. Woran erkennst du den ernährungsphysiologisch wertvolleren?", "An Zusammensetzung und Inhaltsstoffen: Ballaststoffe, ungesättigte Fettsäuren, Proteine, wenig zugesetzter Zucker.", "Nur am Preis.", "Am Gewicht der Verpackung.", "Energie allein sagt nichts über den Nährwert.", "Was steht außer der Energie noch auf der Tabelle?"),
  ],
  lab: makeLab("energiebilanz"),
  practice: nutrition,
});
