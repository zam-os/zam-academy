import { concentration, concentrationLab, indicatorLab, titreVolume, titrationLab } from "../chemistry/solutions";
import { fmt } from "../exercises/format";
import { numberField, withSlips } from "./helpers";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const SAEURE_BASE = reactionStage("saeure-base", 4, "Protonenübergänge", "pH, Protolyse, Neutralisation und Titration", "#166d8f", "H⁺", "C10 LB 2 (NTG) · C10 LB 4 (HG–SWG)");

reactionLesson(SAEURE_BASE, {
  id: "ph-indikatoren",
  title: "pH und Indikatoren",
  why: "Mit einer Farbskala kannst du Lösungen vergleichen, ohne sie zu probieren.",
  explanation: [
    "Bei Raumtemperatur ist eine wässrige Lösung unter pH 7 sauer, bei pH 7 neutral und über pH 7 basisch. In sauren Lösungen überwiegen Oxonium-Ionen H₃O⁺, in basischen Hydroxid-Ionen OH⁻. Neutrale Lösungen enthalten beide in gleicher Konzentration.",
    "Ein Universalindikator besteht aus mehreren Farbstoffen und lässt den pH-Bereich abschätzen. Lackmus zeigt vor allem den Charakter der Lösung. Phenolphthalein ist im sauren und neutralen Bereich farblos und in einem basischen Umschlagsbereich rosa.",
    "In Gewässern verändert ein pH-Wechsel die Lebensbedingungen. Magensaft ist sauer und unterstützt die Verdauung. Eine saure Lösung kann Kalk lösen; eine geeignete basische Reinigungslösung hilft, Fettverschmutzungen zu entfernen.",
  ],
  example: "Eine Gewässerprobe hat pH 5, eine zweite pH 7. Die erste ist saurer. In ihr ist die Konzentration der Oxonium-Ionen zehnmal zehnmal so groß, also hundertmal so groß.",
  rule: "Jede pH-Einheit entspricht bei verdünnten Lösungen einem Faktor zehn bei der Oxonium-Ionen-Konzentration.",
  terms: [["Indikator", "Farbe zeigt einen pH-Bereich", "Vergleiche mit der passenden Farbskala."], ["Neutral", "c(H₃O⁺) = c(OH⁻)", "pH 7 bei Raumtemperatur"]],
  scenes: [
    ["Saure Lösung", "pH 3", "Universalindikator", "rot bis orange", q("Welche Ionen überwiegen?", "Oxonium-Ionen", "Hydroxid-Ionen", "Beide gleich", "Unter pH 7 überwiegt bei Raumtemperatur H₃O⁺.", "Lies die saure Seite der Skala.")],
    ["Neutrale Lösung", "pH 7", "Universalindikator", "grün", q("Was gilt für beide Ionen?", "Ihre Konzentrationen sind gleich.", "Beide fehlen.", "Nur OH⁻ liegt vor.", "Auch neutrales Wasser enthält beide Ionen.", "Neutral beschreibt ein Verhältnis.")],
    ["Basische Lösung", "pH 11", "Universalindikator", "blau bis violett", q("Welche Ionen überwiegen?", "Hydroxid-Ionen", "Oxonium-Ionen", "Chlorid-Ionen", "Über pH 7 überwiegt bei Raumtemperatur OH⁻.", "Die Farbe gehört zur basischen Seite.")],
  ],
  check: q("Was zeigt ein pH-Wert von 4 bei Raumtemperatur?", "Die Lösung ist sauer.", "Die Lösung ist neutral.", "Die gelöste Säure ist zwingend eine starke Säure.", "Der pH beschreibt die Lösung. Die Säurestärke beschreibt das Protonenabgabevermögen eines Teilchens.", "Vergleiche mit pH 7."),
  transfer: [
    q("Der pH eines Sees sinkt von 7 auf 6. Wie ändert sich c(H₃O⁺)?", "Sie verzehnfacht sich.", "Sie halbiert sich.", "Sie verdoppelt sich.", "Ein pH-Schritt entspricht einem Faktor zehn.", "Sinkender pH bedeutet mehr Oxonium-Ionen."),
    q("Zwei farblose Proben bleiben mit Phenolphthalein farblos. Was folgt?", "Eine Unterscheidung zwischen sauer und neutral braucht einen anderen Indikator.", "Beide Proben sind sicher neutral.", "Beide Proben enthalten keine Ionen.", "Phenolphthalein trennt in diesem Bereich saure und neutrale Lösungen nicht.", "Prüfe, welche pH-Bereiche die gleiche Farbe haben."),
  ],
  lab: indicatorLab,
});

reactionLesson(SAEURE_BASE, {
  id: "broensted-protolyse",
  title: "Brønsted-Säuren und -Basen",
  why: "Du erkennst an einer Gleichung, wer ein Proton abgibt und wer es aufnimmt.",
  explanation: [
    "Säuren sind nach Brønsted Protonendonatoren, Basen Protonenakzeptoren. Eine Protolyse überträgt H⁺. Abgabe setzt ein abgebbares Wasserstoffatom voraus. Zur Aufnahme dient beispielsweise ein freies Elektronenpaar.",
    "Nach der Abgabe bleibt die korrespondierende Base; nach der Aufnahme entsteht die korrespondierende Säure. Die Partner eines korrespondierenden Paares unterscheiden sich um genau ein Proton. Wasser ist ein Ampholyt: Es kann je nach Partner H⁺ aufnehmen oder abgeben.",
    "Bei der Umkehr gibt die neu gebildete Säure das Proton an ihre frühere Säure zurück. Der Gleichgewichtspfeil zeigt beide Richtungen. Bei der Protolyse von Ammoniak entsteht die basische Lösung durch Reaktion mit Wasser.",
  ],
  example: "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. NH₃ nimmt H⁺ auf; Wasser gibt H⁺ ab. NH₄⁺/NH₃ und H₂O/OH⁻ sind korrespondierende Paare.",
  rule: "Ein korrespondierendes Säure-Base-Paar unterscheidet sich um ein H⁺. Seine Ladung ändert sich dabei um eins.",
  terms: [["Protolyse", "HA + B ⇌ A⁻ + HB⁺", "Schematisch für zwei ungeladene Ausgangsteilchen"], ["Ampholyt", "H₂O ⇄ H₃O⁺ oder OH⁻", "Wasser kann H⁺ aufnehmen oder abgeben."]],
  scenes: [
    ["Chlorwasserstoff", "HCl + H₂O", "H⁺ an Wasser", "Cl⁻ + H₃O⁺", q("Welche Rolle hat Wasser?", "Protonenakzeptor", "Protonendonator", "Elektronendonator", "H₂O wird durch Aufnahme von H⁺ zu H₃O⁺.", "Vergleiche die H-Zahl bei Wasser.")],
    ["Ammoniak", "NH₃ + H₂O", "H⁺ an NH₃", "NH₄⁺ + OH⁻", q("Was ist die korrespondierende Säure von NH₃?", "NH₄⁺", "OH⁻", "H₂O", "NH₄⁺ enthält ein H⁺ mehr als NH₃.", "Suche den Partner mit gleicher Zahl an N-Atomen.")],
    ["Umkehr", "CH₃COO⁻ + H₃O⁺", "H⁺ an Acetat", "CH₃COOH + H₂O", q("Welche Rolle hat Acetat hier?", "Base", "Säure", "Zuschauerion", "Acetat nimmt das Proton auf.", "Welche Verbindung gewinnt ein H hinzu?")],
  ],
  check: q("Warum ist Wasser ein Ampholyt?", "Es kann Protonen aufnehmen und abgeben.", "Es kann nur Protonen aufnehmen.", "Es enthält immer gleich viele Säuren und Basen.", "In Reaktion mit HCl nimmt es H⁺ auf, mit NH₃ gibt es H⁺ ab.", "Vergleiche die beiden Protolysebeispiele."),
  transfer: [
    q("Welches Teilchen entsteht, wenn HCO₃⁻ ein Proton abgibt?", "CO₃²⁻", "H₂CO₃", "CO₃⁻", "Durch Abgabe von H⁺ sinken H-Zahl und Ladungszahl um eins.", "Ziehe formal H⁺ ab."),
    q("Was zeigt NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺?", "NH₄⁺ ist in der Hinreaktion eine Säure.", "NH₄⁺ nimmt in der Hinreaktion H⁺ auf.", "NH₃ entsteht durch Elektronenabgabe.", "NH₄⁺ gibt ein H⁺ an Wasser ab.", "Vergleiche NH₄⁺ mit NH₃."),
  ],
});

reactionLesson(SAEURE_BASE, {
  id: "aciditaet-kohlensaeure",
  title: "Acidität und reversible Protolyse",
  why: "Warum gibt Ethansäure ein Proton leichter ab als Ethanol? Warum perlt Sprudel nach dem Öffnen?",
  explanation: [
    "Eine polare O–H-Bindung erleichtert die Abgabe eines Protons. Entscheidend ist auch die Stabilität des entstehenden Anions. Beim Acetat ist die negative Ladung über beide O-Atome delokalisiert; beim Ethanolat ist sie überwiegend an einem O-Atom lokalisiert. Darum ist Ethansäure deutlich saurer als Ethanol.",
    "Grenzstrukturen sind Darstellungsweisen derselben Elektronenverteilung. Bei der Protolyse schwacher Säuren bleiben in Wasser sowohl undissoziierte Teilchen als auch Produkte vorhanden.",
    "Ein Teil des gelösten Kohlenstoffdioxids bildet mit Wasser Kohlensäure. Kohlensäure und Hydrogencarbonat stehen durch Protolyse miteinander in Verbindung. Beim Öffnen sinkt der CO₂-Druck über der Flüssigkeit, CO₂ entweicht; Erwärmen begünstigt das Entgasen ebenfalls.",
  ],
  example: "Zwei gleich konzentrierte wässrige Proben enthalten Ethansäure beziehungsweise Ethanol. Ethansäure bildet durch stärker begünstigte Protolyse deutlich mehr Oxonium-Ionen.",
  rule: "Je stabiler die korrespondierende Base bei vergleichbaren Säuren, desto leichter wird H⁺ abgegeben.",
  terms: [["Acetat", "CH₃COO⁻", "Ladung über beide O-Atome delokalisiert"], ["Kohlensäure", "CO₂ + H₂O ⇌ H₂CO₃", "Qualitatives Modell für die Bildung und Zersetzung"]],
  scenes: [
    ["Ethansäure", "CH₃COOH", "H⁺-Abgabe", "CH₃COO⁻", q("Was stabilisiert Acetat?", "Delokalisierung über zwei O-Atome", "Freie Protonen am Acetat", "Eine zusätzliche C–C-Bindung", "Die beiden relevanten O-Atome tragen gemeinsam die negative Ladung.", "Vergleiche die beiden mesomeren Grenzstrukturen.")],
    ["Ethanol", "CH₃CH₂OH", "H⁺-Abgabe", "CH₃CH₂O⁻", q("Wo liegt die negative Ladung hauptsächlich?", "Am einzelnen O-Atom", "An zwei O-Atomen", "Am gelösten Wasserstoffmolekül", "Ethanolat hat nur ein O-Atom und kein entsprechendes delokalisiertes System.", "Zähle die O-Atome.")],
    ["Sprudel", "CO₂(aq) + H₂O", "Umkehrbar", "H₂CO₃", q("Was passiert nach dem Öffnen?", "Gelöstes CO₂ kann ausgasen.", "Gelöstes CO₂ erstarrt.", "Wasser wird zu reinem CO₂.", "Der CO₂-Druck über dem Getränk sinkt.", "Vergleiche den Gasdruck bei geschlossenem und offenem Gefäß.")],
  ],
  check: q("Welche Struktur begünstigt die Protonenabgabe stärker?", "Eine Carboxygruppe gegenüber einer alkoholischen Hydroxygruppe.", "Eine alkoholische Hydroxygruppe gegenüber jeder Carboxygruppe.", "Die C–C-Einfachbindung.", "Das entstehende Carboxylat ist mesomeriestabilisiert.", "Betrachte das Anion nach der Abgabe."),
  transfer: [
    q("Warum belegen zwei Grenzstrukturen keine wechselnden C–O-Bindungslängen im Acetat?", "Sie beschreiben gemeinsam denselben delokalisierten Zustand.", "Acetat enthält gar keine C–O-Bindungen.", "Es gibt zwei dauerhaft getrennte Acetat-Vorräte.", "Mesomerie ist eine Darstellung, keine zeitliche Umwandlung.", "Unterscheide Darstellungen von beobachtbaren Zuständen."),
    q("Zwei geöffnete Sprudelproben sind gleich groß. Welche verliert bei sonst gleichen Bedingungen leichter CO₂?", "Die wärmere Probe.", "Die kältere Probe.", "Keine, ihre Temperatur spielt keine Rolle.", "CO₂ bleibt bei tieferer Temperatur besser gelöst.", "Vergleiche kalte und warme Sprudelgetränke."),
  ],
});

reactionLesson(SAEURE_BASE, {
  id: "stoffmengenkonzentration",
  title: "Lösungen definierter Konzentration",
  why: "Wenn du aus einer Probe auf ihren Gehalt schließen willst, müssen Konzentration und Volumen zusammenpassen.",
  explanation: [
    "Die Stoffmengenkonzentration c gibt die Stoffmenge n eines gelösten Stoffes pro Endvolumen V der Lösung an. Verwende mol und Liter oder mmol und mL; beide Quotienten liefern mol/L.",
    "Beim Verdünnen mit reinem Wasser bleibt die Stoffmenge des gelösten Stoffs im betrachteten Gefäß gleich. Ein Messkolben kennzeichnet das Endvolumen. Für eine Lösung aus einem Feststoff berechnest du zuerst n = c · V und danach m = n · M.",
    "Massenkonzentration m/V, Volumenkonzentration des Bestandteils Vᵢ/V und Massenanteil mᵢ/m beziehen sich auf unterschiedliche Größen. Lies bei Prozentangaben deshalb immer die Bezugsgröße.",
  ],
  example: "In 250 mL Lösung sind 20 mmol gelöst. c = 20 mmol / 250 mL = 0,080 mol/L. Nach Verdünnen auf 500 mL sind es 0,040 mol/L.",
  rule: "n = c · V. Beim Verdünnen bleibt n gleich; das Endvolumen bestimmt die neue Konzentration.",
  terms: [["Stoffmengenkonzentration", "c = n / V", "Stoffmenge je Volumen der Lösung"], ["Massenanteil", "w = mᵢ / m", "Masse eines Bestandteils geteilt durch Gesamtmasse"]],
  scenes: [
    ["Stoffmenge ablesen", "20 mmol", "V = 250 mL", "0,080 mol/L", q("Welche Bezugsgröße brauchst du?", "Das Endvolumen der Lösung.", "Die zugegebene Wassermenge allein.", "Die Molmasse von Wasser.", "c bezieht sich auf das Volumen der fertigen Lösung.", "Lies den Nenner in c = n/V.")],
    ["Verdünnen", "250 mL", "Gleiche Stoffmenge", "500 mL", q("Wie ändert sich c?", "Sie halbiert sich.", "Sie verdoppelt sich.", "Sie bleibt gleich.", "Gleiches n bei doppeltem V halbiert den Quotienten.", "Betrachte n/V.")],
    ["Massenanteil", "5 g Salz", "100 g Lösung", "5 %", q("Was steht im Nenner?", "100 g Lösung", "5 g Salz", "95 g Wasser", "Der Massenanteil bezieht sich auf die gesamte Mischung.", "Zähle gelösten Stoff und Lösemittel zusammen.")],
  ],
  check: q("Wie groß ist c bei 10 mmol in 200 mL Lösung?", "0,050 mol/L", "0,005 mol/L", "20 mol/L", "10/200 = 0,05; mmol/mL ist gleich mol/L.", "Teile die Stoffmenge durch das Endvolumen."),
  transfer: [
    q("Eine Probe mit c = 0,60 mol/L und V = 50 mL wird auf 150 mL verdünnt. Wie groß ist c danach?", "0,20 mol/L", "0,30 mol/L", "1,80 mol/L", "Das Endvolumen ist dreimal so groß, die Konzentration ein Drittel.", "Die Stoffmenge bleibt erhalten."),
    q("Ein Etikett nennt 8 g/L. Was beschreibt es?", "Eine Massenkonzentration.", "Einen Massenanteil.", "Eine Stoffmengenkonzentration.", "g/L bezeichnet Masse je Volumen.", "Prüfe die Einheit im Zähler."),
  ],
  lab: concentrationLab,
  practice: {
    id: "konzentration-berechnen",
    make(rng, level) {
      const n = rng.int(2, 9) * 10;
      const v = rng.pick([100, 200, 250, 400, 500]);
      const factor = level === 1 ? 1 : rng.int(2, 4);
      const c = concentration(n, v * factor);
      return {
        prompt: level === 1 ? "Berechne die Stoffmengenkonzentration." : `Eine Probe von ${v} mL enthält ${n} mmol. Sie wird auf ${v * factor} mL verdünnt. Wie groß ist die Stoffmengenkonzentration danach?`,
        given: level === 1 ? [`n = ${n} mmol`, `V = ${v} mL`] : [],
        formulaHint: "c = n / V",
        fields: [withSlips(numberField("c =", c, "mol/L", 3), [n / v, "Verwende das Endvolumen."], [c / 1000, "mmol/mL und mol/L sind gleichwertig."])],
        steps: ["Die Stoffmenge des gelösten Stoffs bleibt beim Verdünnen gleich.", `Teile ${n} mmol durch ${v * factor} mL.`, `<strong>${fmt(c, 3)} mol/L</strong>`],
      };
    },
  },
});

reactionLesson(SAEURE_BASE, {
  id: "neutralisation",
  title: "Neutralisation und Salzbildung",
  why: "Die Teilchengleichung erklärt, warum bestimmte basische Arzneistoffe Magensäure abfangen.",
  explanation: [
    "Bei der Neutralisation geben Oxonium-Ionen Protonen an Hydroxid-Ionen ab. Es entstehen Wassermoleküle; dabei wird Wärme frei. Die Zuschauerionen einer Salzsäure- und Natronlaugenlösung sind Cl⁻ und Na⁺. Aus ihnen kann beim Entfernen von Wasser Natriumchlorid kristallisieren.",
    "Für das passende Mengenverhältnis zählt die übertragene Protonenzahl. Ein Teilchen Schwefelsäure kann bei vollständiger Neutralisation zwei Protonen abgeben. Ein Calciumhydroxid liefert je Formeleinheit zwei Hydroxid-Ionen.",
    "In der Schule beurteilst du Neutralisation und Entsorgung anhand der vorgegebenen Sicherheitsregeln. Das Teilchenmodell erklärt die Reaktion; es ersetzt keine Entsorgungsanweisung.",
  ],
  example: "Je 10 mmol H₃O⁺ und OH⁻ reagieren zu 20 mmol H₂O. Sind 15 mmol OH⁻ vorhanden, bleiben nach der Reaktion 5 mmol im Überschuss.",
  rule: "H₃O⁺ + OH⁻ → 2 H₂O. Die Stoffmengen der verbrauchten Ionen stehen im Verhältnis eins zu eins.",
  terms: [["Teilchengleichung", "H₃O⁺ + OH⁻ → 2 H₂O", "Atome und Gesamtladung sind auf beiden Seiten gleich."], ["Zuschauerion", "Na⁺, Cl⁻", "Teilchen, die im Beispiel unverändert bleiben"]],
  scenes: [
    ["Oxonium und Hydroxid", "H₃O⁺ + OH⁻", "Protonenübergang", "2 H₂O", q("Welches Teilchen nimmt H⁺ auf?", "OH⁻", "H₃O⁺", "Na⁺", "OH⁻ wird durch ein Proton zu H₂O.", "Die Base nimmt das Proton auf.")],
    ["Salzsäure und Natronlauge", "HCl + NaOH", "Stoffebene", "NaCl + H₂O", q("Welche Ionen bleiben Zuschauer?", "Na⁺ und Cl⁻", "H₃O⁺ und OH⁻", "Na⁺ und H₃O⁺", "Na⁺ und Cl⁻ nehmen nicht am Protonenübergang teil.", "Streiche die Ionen, aus denen Wasser entsteht.")],
    ["Basenüberschuss", "10 mmol + 15 mmol", "Verbrauch 1 : 1", "5 mmol OH⁻ übrig", q("Wie viele mmol OH⁻ bleiben?", "5 mmol", "10 mmol", "25 mmol", "Je 10 mmol reagieren, also bleiben 15 − 10 mmol OH⁻.", "Das knappere Ion begrenzt die Reaktion.")],
  ],
  check: q("Was erklärt den Temperaturanstieg bei einer Neutralisation?", "Die Reaktion gibt Wärme ab.", "Na⁺ wird zu metallischem Natrium.", "Die Reaktion nimmt Wärme auf.", "Der Protonenübergang ist exotherm.", "Ein Temperaturanstieg der Lösung spricht für Wärmeabgabe durch die Reaktion."),
  transfer: [
    q("Welche Stoffmenge OH⁻ neutralisiert 4 mmol H₂SO₄ vollständig?", "8 mmol", "4 mmol", "2 mmol", "Schwefelsäure kann zwei Protonen pro Molekül abgeben.", "Achte auf den Faktor zwei."),
    q("Ein basischer Wirkstoff liefert 2 mmol Mg(OH)₂. Wie viel H₃O⁺ kann er rechnerisch neutralisieren?", "4 mmol", "2 mmol", "1 mmol", "Pro Formeleinheit stehen zwei Hydroxid-Gruppen zur Verfügung.", "Lies den Index hinter der Klammer."),
  ],
});

reactionLesson(SAEURE_BASE, {
  id: "saeure-base-titration",
  title: "Säure-Base-Titration",
  why: "Aus einer bekannten Maßlösung und ihrem Verbrauch kannst du die unbekannte Konzentration einer Probe bestimmen.",
  explanation: [
    "Die Maßlösung besitzt eine bekannte Konzentration. Gib sie im Unterricht mit einer Bürette zu einem genau bekannten Probenvolumen. Ein geeigneter Indikator zeigt den Endpunkt nahe dem Äquivalenzpunkt; der Farbumschlag ist eine Beobachtung.",
    "Der Äquivalenzpunkt ist durch das Stoffmengenverhältnis der Reaktionsgleichung definiert. Bei einprotoniger Säure und einwertiger Base gilt n(Säure) = n(Base). Mehrprotonige Säuren brauchen bei vollständiger Neutralisation entsprechend mehr Hydroxid-Ionen.",
    "Bei Salzsäure und Natronlauge liegt der Äquivalenzpunkt bei Raumtemperatur nahe pH 7. Bei anderen Säure-Base-Paaren kann der pH dort abweichen. Wiederholte Messungen zeigen, wie gut sich der Verbrauch reproduzieren lässt.",
  ],
  example: "20 mL Salzsäure verbrauchen 10 mL Natronlauge mit 0,10 mol/L. Das sind 1 mmol OH⁻ und damit 1 mmol Säure in 20 mL. c = 0,050 mol/L.",
  rule: "Bestimme zuerst die Stoffmenge der Maßlösung. Rechne mit dem stöchiometrischen Verhältnis auf die Probe zurück.",
  terms: [["Äquivalenzpunkt", "Stoffmengen im Reaktionsverhältnis", "Rechnerischer Punkt für den betrachteten Umsatz"], ["Einprotonige Säure", "cₛ · Vₛ = cᵦ · Vᵦ", "Gilt bei Messung mit einwertiger Base und Verhältnis 1 : 1"]],
  scenes: [
    ["Start", "Probe mit H₃O⁺", "Zugabe von OH⁻", "Neutralisation", q("Was muss von der Maßlösung bekannt sein?", "Ihre Konzentration.", "Der pH der Probe.", "Die Dichte des Indikators.", "Die Konzentration und der Verbrauch liefern n der Maßlösung.", "Denke an n = c · V.")],
    ["Äquivalenz", "1 mmol H₃O⁺", "1 mmol OH⁻", "Kein Überschuss", q("Welches Verhältnis gilt im Modell?", "1 : 1", "1 : 2", "2 : 1", "Je ein Oxonium- und Hydroxid-Ion reagieren miteinander.", "Lies die Koeffizienten der Teilchengleichung.")],
    ["Mehrprotonige Säure", "1 mmol H₂SO₄", "Vollständig neutral", "2 mmol OH⁻", q("Welche Stoffmenge Base wird verbraucht?", "2 mmol OH⁻", "1 mmol OH⁻", "0,5 mmol OH⁻", "Pro Schwefelsäuremolekül werden zwei Protonen übertragen.", "Zähle die abgebbaren Protonen.")],
  ],
  check: q("Was kennzeichnet den Äquivalenzpunkt?", "Die reagierenden Stoffmengen stehen im Verhältnis der Gleichung.", "Jede titrierte Lösung hat dort genau pH 7.", "Die Volumina von Probe und Maßlösung sind immer gleich.", "Die Teilchenbilanz legt den Punkt fest.", "Vergleiche Stoffmengen mit Volumina."),
  transfer: [
    q("Warum ist eine Bürette mit einer Luftblase in der Spitze eine Fehlerquelle?", "Ein Teil des abgelesenen Verbrauchs füllt zunächst die Spitze.", "Luft macht die Probe zwangsläufig stark sauer.", "Die Konzentration der Maßlösung verdoppelt sich.", "Die abgelesene Volumenänderung überschätzt das zugegebene Volumen.", "Unterscheide abgelesenes und tatsächlich zugegebenes Volumen."),
    q("40 mL einprotonige Säure verbrauchen 20 mL Base mit 0,20 mol/L. Welche Konzentration hat die Säure?", "0,10 mol/L", "0,20 mol/L", "0,40 mol/L", "4 mmol Säure verteilen sich auf 40 mL Probe.", "Berechne zuerst n der Maßlösung."),
  ],
  lab: titrationLab,
  practice: {
    id: "titration-verbrauch",
    make(rng, level, track) {
      const v = rng.pick([10, 20, 25]);
      const c = rng.pick([0.04, 0.06, 0.08, 0.10]);
      const protons = level === 2 && track === "NTG" ? 2 : 1;
      const acid = protons === 1 ? "Salzsäureprobe" : "Schwefelsäureprobe";
      const result = titreVolume(v, c, protons, 0.1);
      return {
        prompt: level === 1 ? "Wie viel Natronlauge verbraucht die Salzsäureprobe?" : `Eine ${v}-mL-${acid} mit ${fmt(c, 2)} mol/L wird vollständig mit Natronlauge (0,10 mol/L) neutralisiert. Welchen Verbrauch erwartest du?`,
        given: level === 1 ? [`V(Probe) = ${v} mL`, `c(Probe) = ${fmt(c, 2)} mol/L`, "c(Natronlauge) = 0,10 mol/L"] : [],
        formulaHint: "Bestimme erst die Stoffmenge der Säure.",
        fields: [protons === 1
          ? numberField("V =", result, "mL", 1)
          : withSlips(numberField("V =", result, "mL", 1), [result / 2, "Bei vollständiger Neutralisation gibt jedes Schwefelsäuremolekül zwei Protonen ab."])],
        steps: [`Die Probe enthält ${fmt(v * c, 2)} mmol Säure.`, `Die Stoffmenge OH⁻ ist ${protons === 1 ? "gleich groß" : "doppelt so groß"}.`, `<strong>${fmt(result, 1)} mL</strong>`],
      };
    },
  },
});

reactionLesson(SAEURE_BASE, {
  id: "profil-indikatoren-ionen",
  title: "NTG-Profil: Indikatoren und bewegliche Ionen",
  bindings: { NTG: 2 },
  profil: true,
  why: "Farbe und Leitfähigkeit messen verschiedene Eigenschaften derselben Lösung.",
  explanation: [
    "Pflanzenfarbstoffe wie die Anthocyane des Rotkohls liegen je nach pH in unterschiedlich gefärbten Formen vor. Weil Farbton und Konzentration von der Probe abhängen, vergleichst du einen Pflanzenextrakt mit Referenzlösungen bekannter pH-Bereiche.",
    "Elektrische Leitfähigkeit in wässriger Lösung setzt bewegliche Ionen voraus. Wie gut eine Lösung leitet, hängt von Konzentration, Art und Beweglichkeit der Ionen sowie von Temperatur und Messaufbau ab. Eine neutrale Salzlösung kann gut leiten.",
    "Bei einem Springbrunnen-Modell löst sich Gas in Wasser. Der Druck im Gasraum sinkt und der äußere Druck treibt Wasser hinein. Mit einem Indikator lässt sich bei Ammoniak zusätzlich die basische Reaktion des gelösten Gases mit Wasser erkennen.",
    "Beim Lösen eines Salzes können seine Ionen Protonen übertragen. Acetat nimmt H⁺ von Wasser auf; dabei entstehen Ethansäure und OH⁻. Das erklärt den basischen Charakter einer Natriumacetat-Lösung.",
  ],
  example: "Eine Kochsalzlösung ist ungefähr neutral, leitet aber wegen beweglicher Na⁺- und Cl⁻-Ionen. Ein pH-Indikator und ein Leitfähigkeitssensor beantworten hier unterschiedliche Fragen.",
  rule: "pH zeigt den sauren oder basischen Charakter. Leitfähigkeit zeigt den Ladungstransport durch bewegliche Ionen.",
  terms: [["Natriumacetat", "CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻", "Acetat reagiert als Base."], ["Referenz", "Lösung mit bekanntem pH-Bereich", "Vergleich für die Farbe eines Pflanzenindikators"]],
  scenes: [
    ["Pflanzenindikator", "Anthocyane", "pH verändert Form", "Anderer Farbton", q("Was brauchst du für einen sinnvollen Farbvergleich?", "Referenzlösungen.", "Eine beliebige Farbkarte ohne pH-Bezug.", "Nur größere Gefäße.", "Bekannte pH-Werte ordnen die Farben ein.", "Vergleiche gleichartige Proben mit bekanntem pH.")],
    ["Springbrunnen", "Viel Gas im Kolben", "Gas löst sich", "Druck im Kolben sinkt", q("Was treibt im Modell Wasser hinein?", "Der höhere Außendruck.", "Ein höherer Innendruck.", "Die Farbe des Indikators.", "Die Druckdifferenz bewegt Wasser.", "Vergleiche Außen- und Innendruck.")],
    ["Salzlösung", "Acetat + Wasser", "Protonenaufnahme", "Ethansäure + OH⁻", q("Warum ist die Lösung basisch?", "Bei der Protolyse entstehen OH⁻-Ionen.", "Natrium bildet ohne Wasser neuen Wasserstoff.", "Das Anion gibt ein Elektron an Wasser ab.", "Acetat entzieht einem Wassermolekül ein Proton.", "Suche das Ion, das auf eine basische Lösung hinweist.")],
  ],
  check: q("Was folgerst du aus guter Leitfähigkeit allein?", "Es sind genügend bewegliche Ladungsträger vorhanden.", "Die Lösung ist sicher stark sauer.", "Die Lösung enthält ausschließlich Hydroxid-Ionen.", "Auch ungefähr neutrale Salzlösungen leiten.", "Vergleiche Kochsalzlösung mit destilliertem Wasser."),
  transfer: [
    q("Warum ist ein schwacher Farbton in Rotkohlsaft ohne Referenz schwer deutbar?", "Farbstoffmenge und pH können beide die Beobachtung beeinflussen.", "Der pH ist aus der Farbintensität immer exakt ablesbar.", "Alle Anthocyane reagieren wie Lackmus.", "Referenzen halten die Farbstoffbedingungen vergleichbar.", "Unterscheide Intensität vom zum pH passenden Farbton."),
    q("Welche Aussage erklärt Entkalken und Aufschäumen von Brausepulver?", "Säure überträgt Protonen auf Carbonat oder Hydrogencarbonat; CO₂ kann entstehen.", "Die Carbonat-Ionen geben Elektronen an Wasser ab.", "Ausschließlich Kochsalz erzeugt die Gasentwicklung.", "Aus der kurzzeitig gebildeten Kohlensäure kann CO₂ frei werden.", "Verbinde die Beobachtung mit der Carbonat-Teilchenbilanz."),
  ],
});

reactionLesson(SAEURE_BASE, {
  id: "profil-neutralisationswaerme",
  title: "NTG-Profil: Wärme bei der Neutralisation",
  bindings: { NTG: 2 },
  profil: true,
  why: "Aus einer Temperaturänderung kannst du abschätzen, welche Wärme die Flüssigkeit aufgenommen hat.",
  explanation: [
    "Die Neutralisation von Oxonium- und Hydroxid-Ionen ist exotherm. In einem vereinfachten Kalorimetermodell dient die Temperaturänderung der Flüssigkeit zur Wärmeabschätzung: Q = m · c · ΔT. Hier steht c für die spezifische Wärmekapazität, nicht für die Stoffmengenkonzentration.",
    "Bei verdünnten wässrigen Lösungen lässt sich c näherungsweise wie bei Wasser ansetzen. Reale Messungen sind von Wärmeverlusten, Gefäß und Sensorreaktion beeinflusst. Digitale Messwerterfassung zeigt zum Beispiel, ob ein Maximum aufgrund der Verzögerung erst später erscheint.",
  ],
  example: "100 g Flüssigkeit erwärmen sich um 2,0 K. Mit 4,18 J/(g · K) nimmt die Flüssigkeit etwa 836 J auf. Ein Teil der freigesetzten Wärme kann auch das Gefäß oder die Umgebung erwärmen.",
  rule: "Die gemessene Temperaturerhöhung ist eine Schätzung über die Wärmekapazität der Flüssigkeit.",
  terms: [["Kalorimetrische Abschätzung", "Q = m · c · ΔT", "Q der Flüssigkeit, c ≈ 4,18 J/(g · K)"], ["Exotherm", "Energieabgabe als Wärme", "Das umgebende Gemisch kann wärmer werden."]],
  scenes: [
    ["Ausgangswerte", "100 g Flüssigkeit", "Temperaturänderung", "ΔT = 2,0 K", q("Welche Größen brauchst du noch?", "Die spezifische Wärmekapazität.", "Die Farbe des Kolbens.", "Die Dichte von Luft.", "m, c und ΔT ergeben eine Wärmeenergie.", "Lies die drei Faktoren in Q.")],
    ["Berechnung", "100 g · 4,18 J/(g · K)", "Mal 2,0 K", "836 J", q("Welche Einheit bleibt übrig?", "Joule", "Kelvin", "Gramm", "g und K kürzen sich.", "Kürze die Einheiten.")],
    ["Wärmeverlust", "Reaktion gibt Wärme ab", "Gefäß und Umgebung", "Kleineres ΔT", q("Wie wirkt der Verlust auf die Schätzung?", "Die Flüssigkeit allein unterschätzt die abgegebene Wärme.", "Er führt zwingend zur gleichen Schätzung.", "Die Wärmeabgabe wird dadurch null.", "Ein Teil der Wärme erreicht die Flüssigkeit nicht oder verlässt sie wieder.", "Verfolge mehrere mögliche Wege der Energie.")],
  ],
  check: q("Warum kann bei gleicher Wärme eine doppelte Flüssigkeitsmasse eine kleinere Temperaturzunahme zeigen?", "Die Energie verteilt sich auf eine größere Wärmekapazität.", "Die Energie wird doppelt so groß.", "Wasser kann keine Wärme aufnehmen.", "Bei gleicher spezifischer Wärmekapazität halbiert sich im Modell ΔT.", "Stelle Q = m · c · ΔT nach ΔT um."),
  transfer: [
    q("200 g Lösung werden um 1,0 K wärmer. Wie ist die geschätzte Wärme im Vergleich zu 100 g und 2,0 K?", "Sie ist gleich groß.", "Sie ist doppelt so groß.", "Sie ist halb so groß.", "Das Produkt aus Masse und Temperaturänderung bleibt gleich.", "Vergleiche m · ΔT."),
    q("Warum zeichnest du vor und nach dem Mischen mehrere Temperaturen auf?", "Du kannst den Ausgangstrend und das Maximum besser beurteilen.", "Ein Einzelwert hätte automatisch weniger Stellen.", "Die Messkurve zeigt direkt das Salz im Gefäß.", "Mehr Zeitpunkte zeigen Verzögerung und Abkühlung.", "Vergleiche eine Messreihe mit einem einzelnen Messpunkt."),
  ],
});
