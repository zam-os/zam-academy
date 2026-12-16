import { stage } from "./workshop";
import { STAGE_ICONS } from "./stage-icons";

export const AROMATEN = stage(
  4,
  "aromaten",
  "Stoffe mit delokalisierten Elektronensystemen",
  "Vom Orbital zur Reaktion am Ring",
  STAGE_ICONS.atombau,
  "#b35813",
  [
    {
      id: "benzol",
      title: "Benzol im Orbitalmodell",
      why: "Warum sind alle sechs C–C-Bindungen gleich lang?",
      explanation:
        "Jedes C im Benzol ist sp²-hybridisiert. Drei Hybridorbitale bilden σ-Bindungen zu zwei C und einem H in einer Ebene mit Winkeln von etwa 120°. Je ein einfach besetztes p-Orbital steht senkrecht dazu. Seitliche Überlappung aller sechs p-Orbitale ergibt ein gemeinsames System mit sechs π-Elektronen.",
      example:
        "Ein Modell mit drei isolierten Doppelbindungen würde abwechselnd kurze und lange Bindungen erwarten lassen. Tatsächlich liegen alle sechs Längen zwischen typischen Einfach- und Doppelbindungen. Eine Addition würde die zyklische Delokalisierung unterbrechen.",
      rule: "Trenne das ebene σ-Gerüst von der π-Dichte oberhalb und unterhalb der Ringebene.",
      question: "Welchen Teil des Modells betrachtest du?",
      cases: [
        [
          "Ebene Bindungsachsen",
          "120°",
          "σ-Gerüst",
          "Die drei sp²-Orbitale jedes C liegen in der Ringebene.",
          "Du zeichnest nur die direkten Verbindungen von C zu seinen drei Nachbarn.",
        ],
        [
          "Ein senkrechtes Orbital",
          "ein C",
          "p-Orbital",
          "Je C bleibt ein nicht hybridisiertes Orbital übrig.",
          "Gesucht ist der Beitrag eines einzelnen Kohlenstoffatoms vor der seitlichen Überlappung.",
        ],
        [
          "Gemeinsame Elektronenwolke",
          "6 π-Elektronen",
          "delokalisiertes π-System",
          "Die Elektronendichte erstreckt sich über alle Ringatome.",
          "Die gleich langen Ringbindungen sollen durch eine gemeinsame Verteilung der Elektronen erklärt werden.",
        ],
      ],
    },
    {
      id: "mesomerie",
      title: "Grenzstrukturen richtig deuten",
      why: "Springen Doppelbindungen im Benzol hin und her?",
      explanation:
        "Mesomere Grenzformeln unterscheiden sich nur in der Elektronenverteilung. Atompositionen, Elektronenzahl und Gesamtladung bleiben gleich. Der Doppelpfeil ↔ verbindet Zeichnungen desselben Teilchens. Die reale Verteilung ist delokalisiert. Eine Dichtekarte stellt die räumliche Verteilung besser dar.",
      example:
        "Verschiebe die drei π-Paare einer Kekulé-Formel jeweils um eine Ringkante. Du erhältst die zweite Grenzformel. Gegenüber einer hypothetischen lokalisierten Struktur liegt das reale Benzol energetisch tiefer. Diese Stabilisierung nennt man Mesomerieenergie.",
      rule: "Prüfe, ob Kerne bewegt wurden und ob die Gesamtladung erhalten bleibt.",
      question: "Wie deutest du die Darstellung?",
      cases: [
        [
          "Nur π-Paare versetzt",
          "↔",
          "Mesomerie",
          "Das Atomgerüst bleibt gleich und nur die Elektronenzuordnung wechselt.",
          "In zwei Carboxylatzeichnungen sitzt die negative Formalladung an jeweils einem anderen O.",
        ],
        [
          "Proton wechselt den Ort",
          "H wandert",
          "chemische Umwandlung",
          "Ein Atom wird neu gebunden und es entstehen andere Teilchen.",
          "Ein Phenolmolekül gibt ein Proton an eine Base ab.",
        ],
        [
          "Kreis im Sechseck",
          "π-Wolke",
          "vereinfachtes Gesamtbild",
          "Der Kreis fasst die Gleichwertigkeit aller Ringbindungen zusammen.",
          "Ein einziges Symbol im Ring ersetzt die drei gezeichneten Doppelbindungen.",
        ],
      ],
    },
    {
      id: "effekte",
      title: "Acidität und Basizität vergleichen",
      why: "Warum gibt Phenol leichter ein Proton ab als Ethanol?",
      explanation:
        "Ein I-Effekt wirkt über σ-Bindungen, ein M-Effekt über ein konjugiertes π-System. Elektronenziehende Gruppen stabilisieren negative Ladung. Im Ethanolat bleibt die Ladung am O lokalisiert und der Alkylrest schiebt Elektronendichte nach. Im Phenolat verteilt sich Ladung auch auf den Ring, im Carboxylat auf zwei elektronegative O.",
      example:
        "Essigsäure ist stärker sauer als Phenol, Phenol stärker als Ethanol. Bei Basen fragst du nach der Verfügbarkeit des freien Paars. Anilin gibt Elektronendichte in den Ring ab. Das Paar steht zur Protonierung weniger bereit als beim Ethylamin mit seinem +I-Effekt.",
      rule: "Vergleiche bei Säuren die konjugierten Basen, bei Aminen die freien Elektronenpaare.",
      question: "Welche Erklärung passt zum Vergleich?",
      cases: [
        [
          "Essigsäure vor Phenol",
          "Acetat",
          "zwei gleichwertige O",
          "Beide O-Atome tragen zur Stabilisierung des Säurerestions bei.",
          "Eine Säure bildet ein Anion mit zwei gleich langen C–O-Bindungen.",
        ],
        [
          "Phenol vor Ethanol",
          "Phenolat",
          "Delokalisierung im Ringanion",
          "Die negative Ladung kann auf Ringpositionen verteilt werden.",
          "Die Verbindung mit OH direkt am aromatischen Ring gibt leichter ein Proton ab als der aliphatische.",
        ],
        [
          "Ethylamin basischer als Anilin",
          "Amin",
          "besser verfügbares N-Paar",
          "Im aliphatischen Amin konkurriert kein aromatisches π-System um das freie Paar.",
          "Du vergleichst die Protonenaufnahme an zwei Stickstoffatomen, nur eines ist direkt an Benzol gebunden.",
        ],
      ],
    },
    {
      id: "halogene",
      title: "Drei Wege der Halogenierung",
      why: "Warum reagiert Brom mit Ethen anders als mit Benzol?",
      explanation:
        "Beim Alkan startet Licht die Homolyse von Br₂. Br• abstrahiert H, das Alkylradikal reagiert mit Br₂ zu Bromalkan und Br•. Rekombination beendet die Kette. Beim Alken polarisiert die π-Bindung Br₂. Die Bindung spaltet heterolytisch, ein Bromoniumion und Bromid entstehen. Bromid öffnet den Dreiring von hinten.",
      example:
        "Ethen + Br₂ → 1,2-Dibromethan im inerten Lösungsmittel. Die Entfärbung ist ein Indiz für Mehrfachbindungen, aber kein eindeutiger Beweis. Am Benzol aktiviert eine Lewis-Säure Brom. Nach dem Angriff geht ein Proton verloren und das π-System kehrt zurück.",
      rule: "Prüfe, ob H ersetzt oder die π-Bindung durch zwei neue Bindungen abgelöst wird.",
      question: "Welcher Mechanismus ist typisch?",
      cases: [
        [
          "Alkan unter Licht",
          "R–H",
          "radikalische Substitution",
          "Eine Radikalkette ersetzt ein H-Atom durch Brom.",
          "Ein gesättigter Kohlenwasserstoff bildet nach Belichtung Bromalkan und HBr.",
        ],
        [
          "Alken mit Brom",
          "C=C",
          "elektrophile Addition",
          "Zwei neue C–Br-Bindungen entstehen an benachbarten C.",
          "Ein farbiges Halogen wird verbraucht und es entsteht ein vicinales Dibromid.",
        ],
        [
          "Benzol mit Katalysator",
          "Ar–H",
          "elektrophile aromatische Substitution",
          "Nach Ersatz eines H ist der aromatische Ring wieder vollständig konjugiert.",
          "Ein Halogen ersetzt einen Ringwasserstoff und das aromatische System bleibt im Produkt erhalten.",
        ],
      ],
    },
    {
      id: "sigma",
      title: "Vom Angriff zum aromatischen Produkt",
      why: "Was unterscheidet ein Zwischenprodukt vom Übergangszustand?",
      explanation:
        "FeBr₃ polarisiert Br₂. Ein π-Paar des Benzols bildet eine C–Br-Bindung, das Br–Br-Paar geht zum abgehenden Partner. Im σ-Komplex trägt ein Ring-C sowohl H als auch Br und ist sp³-hybridisiert. Die positive Ladung ist verteilt. Ein Übergangszustand liegt am Energiemaximum, das Zwischenprodukt in einem lokalen Minimum.",
      example:
        "FeBr₄⁻ nimmt ein Proton vom angegriffenen C auf. Das C–H-Paar bildet erneut eine π-Bindung. Es entstehen Brombenzol, HBr und der regenerierte Katalysator. Die Wiederherstellung der Aromatizität begünstigt diesen Schritt.",
      rule: "Lies ein Reaktionsprofil von links nach rechts und unterscheide Gipfel und Täler.",
      question: "Was markiert der Punkt im Energieprofil?",
      cases: [
        [
          "Erster Gipfel",
          "Angriff",
          "Übergangszustand der Bindungsbildung",
          "Die neue C–Br-Bindung bildet sich gerade.",
          "Die Aktivierungsbarriere zum nichtaromatischen Kation wird überschritten.",
        ],
        [
          "Tal zwischen Gipfeln",
          "σ-Komplex",
          "Zwischenprodukt",
          "Das Kation hat eine endliche Lebensdauer und ein lokales Energieminimum.",
          "Ein Ring-C trägt bereits Brom und noch das abzugebende Proton.",
        ],
        [
          "Zweiter Gipfel",
          "H⁺ geht ab",
          "Übergangszustand der Deprotonierung",
          "Die C–H-Bindung löst sich gerade, das π-System bildet sich zurück.",
          "Die letzte Barriere vor dem aromatischen Produkt liegt an der Protonenübertragung.",
        ],
      ],
    },
    {
      id: "lenkung",
      title: "Seitenkette oder Ring?",
      why: "Wo landet der nächste Substituent?",
      explanation:
        "Bei Toluol erinnert SSS an Seitenkette, Sonne, Siedehitze und KKK an Kern, Kälte, Katalysator. Die Regeln unterscheiden radikalischen Seitenkettenangriff und elektrophilen Ringangriff. Sie sind Merkhilfen für typische Bedingungen. Am Ring heißen die Positionen neben dem Erstsubstituenten ortho, die übernächsten meta und die gegenüberliegende para.",
      example:
        "Methyl begünstigt ortho und para durch Stabilisierung der entsprechenden σ-Komplexe. Eine Nitrogruppe entzieht über −M und −I Elektronendichte und benachteiligt diese Angriffe besonders. Meta wird relativ bevorzugt. Die Lenkung beschreibt bevorzugte Positionen. Andere Produkte können ebenfalls entstehen.",
      rule: "Entscheide zuerst über den Mechanismus, dann über die bevorzugten Ringpositionen.",
      question: "Welcher Angriff wird bevorzugt?",
      cases: [
        [
          "Toluol unter Licht",
          "SSS",
          "Seitenkette",
          "Das benzylische Radikal ist durch Delokalisierung stabilisiert.",
          "Bei einer radikalischen Chlorierung von Methylbenzol wird ein H des Alkylrests ersetzt.",
        ],
        [
          "Toluol mit Lewis-Säure",
          "KKK",
          "ortho und para",
          "Der Alkylrest stabilisiert die entsprechenden kationischen Zwischenprodukte.",
          "Ein elektrophiler Zweitangriff erfolgt an einem Ring mit elektronenschiebender Methylgruppe.",
        ],
        [
          "Nitrobenzol, Ringangriff",
          "−M",
          "meta",
          "Bei ortho und para ist eine Grenzformel mit positiver Ladung am nitrotragenden C besonders ungünstig.",
          "Der stark elektronenziehende Substituent mit Nitrogruppe erschwert die Reaktion an den Nachbarpositionen und gegenüber.",
        ],
      ],
    },
    {
      id: "alltag",
      title: "Aromaten im Alltag beurteilen",
      why: "Sind alle Stoffe mit Benzolring gleich gefährlich?",
      explanation:
        "Beurteile die ganze Struktur und die Exposition. Benzol ist krebserzeugend und ein industrieller Grundstoff. Styrol besitzt eine reaktive Vinylgruppe und ist Ausgangsstoff für Polystyrol. Monomer und Polymer unterscheiden sich in Flüchtigkeit und Reaktivität. Bei der Verarbeitung sind mögliche Monomerdämpfe zu berücksichtigen.",
      example:
        "Benzoesäure kann in sauren Lebensmitteln konservieren. Dort ist ein größerer Anteil undissoziiert. Ein Benzolring allein erlaubt keine Übertragung der Gefahren von Benzol auf Benzoesäure. Prüfe für den konkreten Stoff Anwendung, Konzentration und Aufnahmeweg.",
      rule: "Vergleiche Nutzen und mögliche Exposition für jeden Stoff einzeln.",
      question: "Welcher Aromat ist gemeint?",
      cases: [
        [
          "Unsubstituierter Ring",
          "C₆H₆",
          "Benzol",
          "Das Molekül hat sechs Ringwasserstoffe und keine Seitenkette.",
          "Gesucht ist der krebserzeugende Grundkörper der drei Beispiele.",
        ],
        [
          "Vinylgruppe am Ring",
          "–CH=CH₂",
          "Styrol",
          "Über die Doppelbindung der Seitenkette kann eine Polymerkette wachsen.",
          "Das Monomer für einen Schaumkunststoff trägt eine polymerisierbare Seitenkette.",
        ],
        [
          "Carboxygruppe am Ring",
          "–COOH",
          "Benzoesäure",
          "Die Gruppe kann ein Proton abgeben und Benzoat bilden.",
          "Eine aromatische Säure wird zur Konservierung saurer Produkte verwendet.",
        ],
      ],
    },
  ],
);
