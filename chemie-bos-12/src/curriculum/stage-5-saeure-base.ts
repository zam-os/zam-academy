import { makeLab } from "../lab/definitions";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const SAEURE_BASE = reactionStage(
  "saeure-base",
  5,
  "Säure-Base-Reaktionen",
  "Saure und basische Lösungen, pH-Skala, Brönsted-Konzept, Protonenübergänge und Neutralisation",
  "#be123c",
  "H⁺",
  { T: 5, ABU: 5, GH: 5 },
  "Protonenprofi",
);

reactionLesson(SAEURE_BASE, {
  id: "saure-basische-loesungen",
  title: "Saure und basische Lösungen in Alltag, Natur und Technik",
  why: "Essig im Salat, Kohlensäure im Sprudel, Natronlauge im Abflussreiniger, Schwefelsäure in der Autobatterie: Saure und basische Lösungen sind überall. Ihre gemeinsamen Eigenschaften verraten, was in ihnen steckt.",
  explanation: [
    "Saure Lösungen kennst du als Salzsäure (Magensaft, Reinigung von Metallen), Salpetersäure (Düngerherstellung), Kohlensäure (Mineralwasser), Schwefelsäure (Autobatterie), Phosphorsäure (Cola, Rostentferner), Ameisensäure (Ameisen, Entkalker) und Essigsäure (Speiseessig). Basische Lösungen sind Natronlauge (Abflussreiniger, Seifenherstellung), Ammoniakwasser (Glasreiniger) und Seifenlauge.",
    "Saure Lösungen schmecken sauer, leiten den elektrischen Strom, wirken in höherer Konzentration ätzend, reagieren mit unedlen Metallen wie Magnesium oder Zink unter Bildung von Wasserstoff und lösen Kalk. Basische Lösungen fühlen sich seifig an, leiten ebenfalls den Strom, wirken ätzend (besonders gefährlich für die Augen) und lösen Fett und Eiweiß. Beide verändern die Farbe von Indikatoren. Probieren und Fühlen sind im Labor verboten; die Eigenschaften prüfst du mit Indikatoren, Leitfähigkeit und Metallproben.",
    "Die Leitfähigkeit zeigt: Saure und basische Lösungen enthalten bewegliche Ionen. Saure Lösungen enthalten Oxonium-Ionen H₃O⁺, basische Lösungen Hydroxid-Ionen OH⁻. In Natur und Umwelt spielen sie eine große Rolle: Saurer Regen schädigt Wälder und Bauwerke, Kalkdünger hebt den pH-Wert saurer Böden an.",
  ],
  example: "Ein Magnesiumband in verdünnter Salzsäure löst sich auf, es perlt. Hält man ein Reagenzglas über die Öffnung und entzündet das Gas, ploppt es (Knallgasprobe): Wasserstoff. Mg + 2 H₃O⁺ → Mg²⁺ + H₂ + 2 H₂O.",
  rule: "Saure Lösungen: Oxonium-Ionen H₃O⁺, reagieren mit unedlen Metallen zu Wasserstoff, lösen Kalk. Basische Lösungen: Hydroxid-Ionen OH⁻, seifig, lösen Fett. Beide leiten den Strom, ätzen und färben Indikatoren.",
  terms: [
    ["Saure Lösungen", "Salzsäure · Salpetersäure · Kohlensäure · Schwefelsäure · Phosphorsäure · Ameisensäure · Essigsäure", "enthalten H₃O⁺"],
    ["Basische Lösungen", "Natronlauge · Ammoniakwasser · Seifenlauge", "enthalten OH⁻"],
  ],
  scenes: [
    ["Metallprobe", "Zink + Salzsäure", "Gas", "Wasserstoff", q("Welches Gas entsteht, wenn Zink mit Salzsäure reagiert?", "Wasserstoff.", "Sauerstoff.", "Kohlenstoffdioxid.", "Unedle Metalle reduzieren Oxonium-Ionen zu Wasserstoff.", "Welche Probe ploppt?")],
    ["Alltag", "Kalkfleck + Essig", "schäumt", "Kalk gelöst", q("Warum entfernt Essig Kalkflecken?", "Die saure Lösung reagiert mit Calciumcarbonat; es entsteht Kohlenstoffdioxid.", "Essig ist ein Fettlöser.", "Essig verdunstet den Kalk.", "Saure Lösungen lösen Carbonate unter Gasentwicklung.", "Was schäumt?")],
    ["Abfluss", "Natronlauge", "löst", "Haare, Fett", q("Warum wirkt Abflussreiniger mit Natronlauge gegen verstopfte Rohre?", "Basische Lösungen zersetzen Fett und Eiweiß wie Haare.", "Natronlauge ist eine Säure.", "Natronlauge verdampft das Wasser.", "Laugen greifen organische Stoffe an; deshalb sind sie auch für Haut und Augen gefährlich.", "Was steckt im Abfluss?")],
  ],
  check: q("Woran erkennst du im Labor eine saure Lösung, ohne sie zu probieren?", "An der Farbe eines Indikators und an der Gasentwicklung mit Magnesium.", "Am sauren Geschmack.", "Daran, dass sie keinen Strom leitet.", "Probieren ist verboten; Indikator und Metallprobe sind sichere Nachweise.", "Welche Eigenschaften kannst du gefahrlos prüfen?"),
  transfer: [
    q("Warum leiten Salzsäure und Natronlauge den elektrischen Strom, reines Wasser aber kaum?", "Sie enthalten viele bewegliche Ionen, reines Wasser nur sehr wenige.", "Weil sie Metalle enthalten.", "Weil sie wärmer sind.", "Ionen tragen den Strom in Lösungen.", "Was muss sich bewegen?"),
    q("Ein Landwirt streut Kalk auf einen sauren Boden. Was bewirkt das?", "Der Kalk reagiert mit der sauren Bodenlösung und hebt ihren pH-Wert an.", "Der Kalk macht den Boden saurer.", "Kalk hat keine Wirkung auf den Boden.", "Carbonat nimmt Protonen auf und neutralisiert.", "Wie reagiert Kalk mit sauren Lösungen?"),
  ],
  lab: makeLab("eigenschaften-loesungen"),
});

reactionLesson(SAEURE_BASE, {
  id: "indikatoren-ph",
  title: "Indikatoren und pH-Skala",
  why: "Rotkohl heißt in Bayern Blaukraut: Ohne Essig gekocht ist er blau, mit Apfel und Essig rot. Diese Farbe verrät, ob eine Lösung sauer, neutral oder basisch ist.",
  explanation: [
    "Indikatoren sind Farbstoffe, die ihre Farbe mit dem Charakter einer Lösung ändern. Natürliche Indikatoren sind Rotkohlsaft (sauer rot bis violett, neutral blau, basisch grün bis gelb) und Schwarztee (mit Zitronensaft heller, mit Natron dunkler). Der Universalindikator ist eine Mischung mehrerer Farbstoffe; er zeigt die Lage auf der pH-Skala über eine Farbskala an.",
    "Die pH-Skala reicht in wässrigen Lösungen meist von 0 bis 14. Lösungen unter 7 sind sauer, bei 7 neutral, über 7 basisch. Je weiter der Wert von 7 entfernt ist, desto stärker sauer oder basisch ist die Lösung: stark sauer (etwa 0 bis 3), schwach sauer (4 bis 6), neutral (7), schwach basisch (8 bis 11), stark basisch (12 bis 14). In Lernbereich 5 nutzt du den pH-Wert als einfaches Hilfsmittel zum Einordnen, noch ohne Konzentrationsrechnung (diese folgt in ABU in Lernbereich 7).",
    "Beispiele: Magensaft, Salzsäure, Zitronensaft und Haushaltsessig stark sauer, Mineralwasser mit Kohlensäure schwach sauer, Leitungswasser etwa neutral, Seifenlauge schwach basisch, Natronlauge stark basisch.",
  ],
  example: "Drei farblose Proben werden mit Universalindikator geprüft: Probe A färbt sich rot (stark sauer, etwa pH 1 bis 2, zum Beispiel verdünnte Salzsäure), Probe B grün (neutral, Leitungswasser), Probe C violett (stark basisch, Natronlauge). Mit Rotkohlsaft wären es rot, blau und gelb.",
  rule: "pH < 7 sauer, pH = 7 neutral, pH > 7 basisch. Je weiter von 7 entfernt, desto stärker sauer bzw. basisch. Indikatoren zeigen den Bereich durch ihre Farbe.",
  terms: [
    ["pH-Skala", "0 … 7 … 14", "sauer · neutral · basisch"],
    ["Universalindikator", "rot · orange/gelb · grün · blau · violett", "von stark sauer bis stark basisch"],
    ["Rotkohlsaft", "rot · violett · blau · grün · gelb", "natürlicher Indikator"],
  ],
  scenes: [
    ["Universalindikator", "Haushaltsessig", "rot", "stark sauer", q("Universalindikator färbt Essig rot. Was bedeutet das?", "Die Lösung ist stark sauer, etwa pH 3.", "Die Lösung ist neutral.", "Die Lösung ist basisch.", "Rot steht am sauren Ende der Farbskala.", "Lies die Farbskala.")],
    ["Rotkohl", "Natronlauge", "gelb", "stark basisch", q("Rotkohlsaft wird in einer Lösung gelb. Welcher Charakter liegt vor?", "Stark basisch.", "Stark sauer.", "Neutral.", "Gelb ist beim Rotkohlsaft die Farbe stark basischer Lösungen.", "Welches Ende der Rotkohlskala?")],
    ["Schwarztee", "Tee + Zitrone", "heller", "sauer", q("Warum wird Schwarztee heller, wenn du Zitronensaft hineingibst?", "Die Teefarbstoffe wirken als Indikator und zeigen die saure Lösung an.", "Der Zitronensaft verdünnt nur den Tee.", "Zitronensaft bleicht wie Chlor.", "Schwarztee enthält Farbstoffe, die im Sauren heller sind.", "Welche Rolle spielt der Tee hier?")],
  ],
  check: q("Welche Lösung ist am stärksten basisch?", "pH 13", "pH 8", "pH 1", "Je höher der pH-Wert über 7, desto stärker basisch.", "Wie weit liegt der Wert über 7?"),
  transfer: [
    q("Eine Probe hat pH 6. Wie ordnest du sie ein?", "Schwach sauer.", "Stark basisch.", "Neutral.", "Knapp unter 7 heißt schwach sauer.", "Liegt der Wert unter oder über 7?"),
    q("Warum eignet sich Phenolphthalein allein nicht, um sauer und neutral zu unterscheiden?", "Es ist in sauren und neutralen Lösungen gleich farblos.", "Es färbt alle Lösungen rot.", "Es reagiert nur mit Salzen.", "Ein Indikator unterscheidet nur Bereiche, in denen er seine Farbe ändert.", "Bei welchen pH-Werten ist es farblos?"),
  ],
  lab: makeLab("indikator"),
});

reactionLesson(SAEURE_BASE, {
  id: "broensted-saeuren-basen",
  title: "Säuren und Basen nach Brönsted",
  why: "Warum ist Chlorwasserstoff eine Säure, Ammoniak eine Base und Methan keines von beiden? Ein Blick auf die Valenzstrichformel genügt, wenn du weißt, worauf es ankommt.",
  explanation: [
    "Nach Brönsted ist eine Säure ein Teilchen, das ein Proton (H⁺) abgeben kann: ein Protonendonator. Eine Base ist ein Teilchen, das ein Proton aufnehmen kann: ein Protonenakzeptor. Säure-Base-Reaktionen sind Protonenübergänge vom Donator zum Akzeptor. Säure und Base beschreiben also Teilchen und ihre Rolle in einer Reaktion, nicht Stoffe oder Lösungen.",
    "Ob ein Teilchen als Säure geeignet ist, siehst du an seiner Valenzstrichformel: Es braucht ein H-Atom an einem stark elektronegativen Atom, also eine polare Bindung mit acidem (abspaltbarem) Wasserstoff-Atom, zum Beispiel H–Cl oder O–H in der Carboxygruppe. C–H-Bindungen sind fast unpolar; ihre H-Atome werden nicht abgegeben.",
    "Eine Base braucht ein freies Elektronenpaar, an das sich das Proton binden kann, wie am N-Atom des Ammoniaks oder am O-Atom des Hydroxid-Ions. Eine negative Ladung macht ein Teilchen zu einer stärkeren Base, eine positive zu einer stärkeren Säure. Teilchen, die beides können, heißen Ampholyte; das wichtigste ist Wasser.",
  ],
  example: "HCl + NH₃ → Cl⁻ + NH₄⁺. Chlorwasserstoff hat eine stark polare H–Cl-Bindung und gibt das Proton ab (Säure). Ammoniak nimmt es mit dem freien Elektronenpaar am N-Atom auf (Base). Es entsteht weißer Rauch aus Ammoniumchlorid.",
  rule: "Säure = Protonendonator (polar gebundenes, acides H-Atom). Base = Protonenakzeptor (freies Elektronenpaar). Säure-Base-Reaktion = Protonenübergang.",
  terms: [
    ["Säure nach Brönsted", "HA → A⁻ + H⁺", "Protonendonator mit acidem H-Atom"],
    ["Base nach Brönsted", "B + H⁺ → HB⁺", "Protonenakzeptor mit freiem Elektronenpaar"],
  ],
  scenes: [
    ["Säure", "H–Cl", "polare Bindung", "gibt H⁺ ab", q("Was macht HCl zu einer Säure?", "Die stark polare H–Cl-Bindung erlaubt die Abgabe eines Protons.", "Das freie Elektronenpaar am H-Atom.", "Die negative Ladung des Moleküls.", "Acide H-Atome sitzen an stark elektronegativen Atomen.", "Wo sitzt das H-Atom?")],
    ["Base", "NH₃", "freies Elektronenpaar", "nimmt H⁺ auf", q("Woran erkennst du an der Valenzstrichformel, dass NH₃ eine Base ist?", "Am freien Elektronenpaar am N-Atom.", "An den drei H-Atomen.", "An der Doppelbindung.", "Das Proton bindet an das freie Elektronenpaar.", "Was braucht ein Proton zum Andocken?")],
    ["Weder noch", "CH₄", "unpolare C–H", "keine Reaktion", q("Warum ist Methan weder Säure noch Base?", "Es hat keine polar gebundenen H-Atome und kein freies Elektronenpaar.", "Es ist zu klein.", "Es ist ein Gas.", "Beide strukturellen Voraussetzungen fehlen.", "Prüfe beide Kriterien.")],
  ],
  check: q("Welches Teilchen kann nur als Base, nicht als Säure wirken?", "Das Chlorid-Ion Cl⁻: Es hat freie Elektronenpaare, aber kein H-Atom.", "Das Ammonium-Ion NH₄⁺.", "Das Chlorwasserstoff-Molekül HCl.", "Ohne H-Atom kann ein Teilchen kein Proton abgeben.", "Welches Teilchen hat kein H-Atom?"),
  transfer: [
    q("Warum ist das Ammonium-Ion NH₄⁺ eine Säure, aber keine Base?", "Es hat polar gebundene H-Atome, aber kein freies Elektronenpaar mehr.", "Es ist negativ geladen.", "Es hat kein H-Atom.", "Das freie Paar des Ammoniaks ist zur N–H-Bindung geworden.", "Zähle die freien Elektronenpaare."),
    q("Welche H-Atome in Ethansäure CH₃COOH sind acide?", "Nur das H-Atom der O–H-Gruppe.", "Alle vier H-Atome.", "Nur die drei H-Atome der CH₃-Gruppe.", "Nur das an O gebundene H ist polar genug gebunden.", "Welches H sitzt an einem elektronegativen Atom?"),
  ],
  lab: makeLab("saeure-base-teilchen"),
});

reactionLesson(SAEURE_BASE, {
  id: "saeure-saure-loesung",
  title: "Säure, saure Lösung, Base, basische Lösung",
  why: "Chlorwasserstoff ist ein Gas, Salzsäure eine Flüssigkeit. Ammoniak ist ein Gas, Ammoniakwasser reinigt Fenster. Erst die Reaktion mit Wasser macht aus der Säure eine saure Lösung und aus der Base eine basische.",
  explanation: [
    "Eine Säure ist ein Teilchen (zum Beispiel ein HCl-Molekül). Eine saure Lösung entsteht, wenn Säureteilchen mit Wasser reagieren: HCl + H₂O → H₃O⁺ + Cl⁻. Wasser nimmt das Proton auf und wird zum Oxonium-Ion H₃O⁺. Oxonium-Ionen sind der gemeinsame Bestandteil aller sauren Lösungen und verursachen ihre Eigenschaften. Salzsäure ist also eigentlich eine saure Lösung von Chlorwasserstoff.",
    "Entsprechend ist eine Base ein Teilchen (zum Beispiel ein NH₃-Molekül). Eine basische Lösung entsteht, wenn Basenteilchen Protonen von Wasser-Molekülen aufnehmen: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. Hydroxid-Ionen OH⁻ sind der gemeinsame Bestandteil aller basischen Lösungen. Natronlauge entsteht anders, durch Lösen des Salzes Natriumhydroxid, enthält aber ebenfalls Hydroxid-Ionen.",
    "Wasser reagiert mit HCl als Base und mit NH₃ als Säure: Wasser ist ein Ampholyt. Der Springbrunnenversuch zeigt die Reaktion mit Wasser eindrucksvoll: Chlorwasserstoff oder Ammoniak lösen sich unter Reaktion so stark, dass im Kolben ein Unterdruck entsteht und Wasser als Fontäne hineinschießt; der Indikator färbt sich sauer bzw. basisch.",
  ],
  example: "Trockenes Chlorwasserstoffgas färbt trockenes Indikatorpapier nicht. Erst wenn das Papier feucht ist, färbt es sich rot. Erst mit Wasser entstehen Oxonium-Ionen: Das Gas ist die Säure, die Lösung ist sauer.",
  rule: "Säure und Base sind Teilchen; saure und basische Lösungen entstehen erst durch Reaktion mit Wasser. Saure Lösungen enthalten H₃O⁺, basische Lösungen OH⁻. Wasser ist ein Ampholyt.",
  terms: [
    ["Saure Lösung", "HCl + H₂O → H₃O⁺ + Cl⁻", "Oxonium-Ionen"],
    ["Basische Lösung", "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻", "Hydroxid-Ionen"],
    ["Ampholyt", "H₂O: Base gegenüber HCl, Säure gegenüber NH₃", "kann Protonen aufnehmen und abgeben"],
  ],
  scenes: [
    ["Saure Lösung", "HCl(g) + H₂O", "Protonenübergang", "H₃O⁺ + Cl⁻", q("Welches Teilchen ist für den sauren Charakter von Salzsäure verantwortlich?", "Das Oxonium-Ion H₃O⁺.", "Das Chlorid-Ion Cl⁻.", "Das HCl-Molekül allein.", "Erst die Reaktion mit Wasser bildet H₃O⁺.", "Was ist allen sauren Lösungen gemeinsam?")],
    ["Basische Lösung", "NH₃(g) + H₂O", "Protonenübergang", "NH₄⁺ + OH⁻", q("Welche Rolle spielt Wasser bei der Reaktion mit Ammoniak?", "Es gibt ein Proton ab und wirkt als Säure.", "Es nimmt ein Proton auf und wirkt als Base.", "Es bleibt unverändert.", "Gegenüber NH₃ ist Wasser der Protonendonator.", "Wer verliert hier ein H?")],
    ["Trocken", "HCl(g) + trockenes Papier", "kein Wasser", "keine Farbänderung", q("Warum färbt trockenes HCl-Gas trockenes Indikatorpapier nicht?", "Ohne Wasser entstehen keine Oxonium-Ionen.", "Weil HCl keine Säure ist.", "Weil das Papier zu dick ist.", "Die saure Lösung entsteht erst durch die Reaktion mit Wasser.", "Was fehlt für eine saure Lösung?")],
  ],
  check: q("Was ist der Unterschied zwischen „Säure“ und „saurer Lösung“?", "Eine Säure ist ein Protonendonator-Teilchen; eine saure Lösung entsteht erst durch Reaktion mit Wasser und enthält H₃O⁺.", "Es gibt keinen Unterschied.", "Eine saure Lösung enthält keine Ionen.", "Fachsprache trennt Teilchenebene und Stoffebene.", "Teilchen oder Lösung?"),
  transfer: [
    q("Warum spritzt beim Springbrunnenversuch mit Ammoniak Wasser in den Kolben?", "Ammoniak reagiert mit dem eingespritzten Wasser und löst sich sehr gut; im Kolben entsteht Unterdruck.", "Ammoniak drückt das Wasser nach oben.", "Wasser wird vom Indikator angezogen.", "Das Gas verschwindet aus dem Gasraum; der äußere Luftdruck drückt Wasser hinein.", "Was passiert mit dem Gas im Kolben?"),
    q("Ist reines Ammoniakgas basisch?", "Nein; Ammoniak ist eine Base, eine basische Lösung entsteht erst mit Wasser.", "Ja, jedes Gas ist basisch.", "Nein, Ammoniak ist eine Säure.", "Basisch beschreibt Lösungen mit Hydroxid-Ionen.", "Wo entstehen die OH⁻-Ionen?"),
  ],
  lab: makeLab("springbrunnen"),
});

reactionLesson(SAEURE_BASE, {
  id: "korrespondierende-paare",
  title: "Umkehrbare Protonenübergänge und korrespondierende Säure-Base-Paare",
  why: "Erhitzt du Ammoniumchlorid, scheint es zu verschwinden und setzt sich weiter oben wieder ab. Dahinter steckt ein Protonenübergang, der in beide Richtungen läuft.",
  bindings: { ABU: 5 },
  explanation: [
    "Ammoniak und Chlorwasserstoff reagieren schon als Gase zu weißem Ammoniumchlorid: NH₃ + HCl → NH₄Cl (Synthese). Erhitzt man Ammoniumchlorid, zerfällt es wieder in Ammoniak und Chlorwasserstoff (Thermolyse); an der kälteren Glaswand bildet sich erneut Ammoniumchlorid. Der Protonenübergang ist also umkehrbar: NH₃ + HCl ⇌ NH₄⁺ + Cl⁻. Der Doppelpfeil zeigt, dass beide Richtungen möglich sind.",
    "Betrachtet man die Rückreaktion, gibt das Ammonium-Ion ein Proton ab (Säure) und das Chlorid-Ion nimmt es auf (Base). Eine Säure und die Base, die nach Abgabe des Protons übrig bleibt, bilden ein korrespondierendes Säure-Base-Paar: HCl/Cl⁻ und NH₄⁺/NH₃. Die Partner eines Paares unterscheiden sich um genau ein H⁺.",
    "Jede Säure-Base-Reaktion enthält zwei korrespondierende Paare. In Gleichungen kennzeichnest du sie, zum Beispiel mit Bögen oder Farben: Säure 1/Base 1 und Säure 2/Base 2. Auch die Reaktion von Ammoniak mit Wasser ist umkehrbar; deshalb liegen in Ammoniakwasser NH₃-Moleküle neben NH₄⁺- und OH⁻-Ionen vor.",
  ],
  example: "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. Paar 1: H₂O/OH⁻ (Säure 1 und Base 1). Paar 2: NH₄⁺/NH₃ (Säure 2 und Base 2). In der Hinreaktion gibt Wasser das Proton ab, in der Rückreaktion das Ammonium-Ion.",
  rule: "Protonenübergänge sind umkehrbar (⇌). Ein korrespondierendes Säure-Base-Paar unterscheidet sich um genau ein Proton; jede Säure-Base-Reaktion enthält zwei solche Paare.",
  terms: [
    ["Korrespondierendes Paar", "HA/A⁻ · NH₄⁺/NH₃ · H₃O⁺/H₂O · H₂O/OH⁻", "unterscheiden sich um ein H⁺"],
    ["Umkehrbarkeit", "NH₃ + HCl ⇌ NH₄Cl", "Synthese und Thermolyse"],
  ],
  scenes: [
    ["Synthese", "NH₃ + HCl", "Protonenübergang", "NH₄Cl (weißer Rauch)", q("Welches Teilchen nimmt bei der Synthese von Ammoniumchlorid das Proton auf?", "Das Ammoniak-Molekül.", "Das Chlorwasserstoff-Molekül.", "Das Chlorid-Ion.", "NH₃ ist der Protonenakzeptor und wird zu NH₄⁺.", "Wer hat das freie Elektronenpaar?")],
    ["Thermolyse", "NH₄Cl erhitzen", "Rückreaktion", "NH₃ + HCl", q("Was zeigt die Thermolyse von Ammoniumchlorid?", "Der Protonenübergang ist umkehrbar.", "Ammoniumchlorid verdampft unverändert.", "Es entsteht Chlor.", "Beim Erhitzen gibt NH₄⁺ das Proton an Cl⁻ zurück.", "In welche Richtung läuft die Reaktion beim Erhitzen?")],
    ["Paar", "HCO₃⁻", "gibt H⁺ ab", "CO₃²⁻", q("Was ist die korrespondierende Base von HCO₃⁻?", "CO₃²⁻", "H₂CO₃", "OH⁻", "Ohne das abgegebene Proton bleibt CO₃²⁻; die Ladung sinkt um eins.", "Ziehe ein H⁺ ab.")],
  ],
  check: q("Welches Paar ist ein korrespondierendes Säure-Base-Paar?", "H₃O⁺/H₂O", "HCl/H₂O", "NH₄⁺/OH⁻", "H₃O⁺ und H₂O unterscheiden sich um genau ein Proton.", "Vergleiche die Formeln: Was fehlt dem Partner?"),
  transfer: [
    q("Was ist die korrespondierende Säure des Hydroxid-Ions?", "H₂O", "H₃O⁺", "O²⁻", "OH⁻ + H⁺ → H₂O.", "Füge ein Proton hinzu."),
    q("Warum enthält Ammoniakwasser noch viele NH₃-Moleküle?", "Die Reaktion von Ammoniak mit Wasser ist umkehrbar; nur ein Teil reagiert zu Ionen.", "Weil Ammoniak nicht mit Wasser reagiert.", "Weil Wasser keine Protonen abgibt.", "Hin- und Rückreaktion laufen nebeneinander.", "Was bedeutet der Doppelpfeil?"),
  ],
});

reactionLesson(SAEURE_BASE, {
  id: "neutralisation",
  title: "Neutralisation auf der Teilchenebene",
  why: "Saure Abwässer aus dem Labor dürfen nicht einfach in den Ausguss. Gibt man genau die richtige Menge Natronlauge dazu, bleiben Salzwasser und Wärme übrig. Das ist die Neutralisation.",
  explanation: [
    "Gibt man eine saure und eine basische Lösung zusammen, reagieren die Oxonium-Ionen mit den Hydroxid-Ionen: H₃O⁺ + OH⁻ → 2 H₂O. Das Oxonium-Ion überträgt ein Proton auf das Hydroxid-Ion; es entstehen zwei Wasser-Moleküle. Diese Reaktion heißt Neutralisation; sie ist exotherm, die Lösung erwärmt sich.",
    "Die übrigen Ionen nehmen an der Reaktion nicht teil (Zuschauerionen). Aus Salzsäure und Natronlauge bleiben Natrium- und Chlorid-Ionen in Lösung, beim Eindampfen kristallisiert Natriumchlorid aus: Säure + Lauge → Salzlösung + Wasser. Ist von beiden genau gleich viel H₃O⁺ und OH⁻ vorhanden, ist die Lösung neutral (Äquivalenzpunkt).",
    "Bei Schwefelsäure gibt jedes Molekül zwei Protonen ab; für die gleiche Stoffmenge Schwefelsäure braucht man deshalb doppelt so viel Natronlauge wie für Salzsäure: H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O. Die Neutralisation dient der umweltgerechten Entsorgung: Saure und basische Reste werden mit Indikator kontrolliert neutralisiert und erst dann nach Anweisung entsorgt.",
  ],
  example: "10 mL Salzsäure (c = 0,1 mol/L) enthalten 1 mmol H₃O⁺. Nach Zugabe von 10 mL Natronlauge (c = 0,1 mol/L), also 1 mmol OH⁻, ist alles neutralisiert: Der Universalindikator wird grün. Gibt man mehr Lauge zu, färbt er sich blau, weil OH⁻ übrig bleibt.",
  rule: "Neutralisation: H₃O⁺ + OH⁻ → 2 H₂O (exotherm). Säure + Lauge → Salzlösung + Wasser. Neutral, wenn gleich viel H₃O⁺ und OH⁻ reagiert haben.",
  terms: [
    ["Neutralisation", "H₃O⁺ + OH⁻ → 2 H₂O", "Protonenübergang, exotherm"],
    ["Mit Schwefelsäure", "H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O", "zwei Protonen je Molekül"],
    ["Zuschauerionen", "Na⁺, Cl⁻, SO₄²⁻", "reagieren nicht mit, bilden das Salz"],
  ],
  scenes: [
    ["Teilchenebene", "H₃O⁺ + OH⁻", "Proton wandert", "2 H₂O", q("Was geschieht bei der Neutralisation auf Teilchenebene?", "Ein Oxonium-Ion überträgt ein Proton auf ein Hydroxid-Ion.", "Natrium- und Chlorid-Ionen verbinden sich zu Molekülen.", "Wasser zerfällt in Ionen.", "Aus H₃O⁺ und OH⁻ werden zwei Wasser-Moleküle.", "Wer gibt, wer nimmt das Proton?")],
    ["Zuschauer", "Na⁺, Cl⁻", "bleiben gelöst", "Kochsalzlösung", q("Was bleibt nach der Neutralisation von Salzsäure mit Natronlauge in der Lösung?", "Natrium- und Chlorid-Ionen, also eine Kochsalzlösung.", "Reines Wasser ohne Ionen.", "Chlorgas.", "Die Zuschauerionen bilden beim Eindampfen Natriumchlorid.", "Welche Ionen haben nicht reagiert?")],
    ["Schwefelsäure", "1 mmol H₂SO₄", "2 Protonen", "2 mmol NaOH", q("Wie viel mmol Natriumhydroxid neutralisieren 1 mmol Schwefelsäure?", "2 mmol", "1 mmol", "0,5 mmol", "Jedes H₂SO₄ gibt zwei Protonen ab.", "Wie viele Protonen hat H₂SO₄?")],
  ],
  check: q("Warum erwärmt sich die Lösung bei der Neutralisation?", "Die Reaktion von H₃O⁺ mit OH⁻ ist exotherm.", "Weil Natronlauge heiß ist.", "Weil Salz beim Lösen immer Wärme abgibt.", "Bei der Bildung der Wasser-Moleküle wird Energie frei.", "Endotherm oder exotherm?"),
  transfer: [
    q("Ein saurer Laborrest soll entsorgt werden. Wie gehst du vor?", "Unter Indikatorkontrolle Natronlauge zugeben, bis die Lösung neutral ist, dann nach Anweisung entsorgen.", "Den Rest sofort in den Ausguss gießen.", "Den Rest mit gleich viel Wasser verdünnen und fertig.", "Neutralisation entfernt die ätzenden Ionen; der Indikator zeigt den Endpunkt.", "Woran erkennst du neutral?"),
    q("Nach der Zugabe von zu viel Natronlauge färbt sich Universalindikator blau. Was liegt vor?", "Hydroxid-Ionen sind im Überschuss; die Lösung ist basisch.", "Die Lösung ist neutral.", "Die Lösung ist sauer.", "Über den Äquivalenzpunkt hinaus bleibt OH⁻ übrig.", "Welche Ionen sind übrig?"),
  ],
  lab: makeLab("neutralisation"),
});
