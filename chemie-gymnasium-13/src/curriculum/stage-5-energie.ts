import { stage } from "./workshop";
import { STAGE_ICONS } from "./stage-icons";
export const ENERGIE = stage(
  5,
  "energie",
  "Energie und Nachhaltigkeit",
  "Licht, Wasserstoff und Metalloberflächen",
  STAGE_ICONS.elektrochemie,
  "#be185d",
  [
    {
      id: "photosynthese",
      title: "Vom Sonnenlicht zum Energieträger",
      why: "Woher kommt der Sauerstoff, den Pflanzen abgeben?",
      advanced: false,
      explanation:
        "Licht treibt die Ladungstrennung in Photosystemen an. Bei der Oxidation von Wasser entstehen Sauerstoff, Protonen und Elektronen. Elektronenträger und ATP ermöglichen anschließend die Reduktion von CO₂ zu organischem Material. Künstliche Systeme können stattdessen Protonen zu Wasserstoff reduzieren.",
      example:
        "2 H₂O → O₂ + 4 H⁺ + 4 e⁻. Auf der Gegenseite liefern 4 H⁺ + 4 e⁻ → 2 H₂. Elektrolyse nutzt angelegte Spannung, Photokatalyse lichtangeregte Ladungsträger direkt. Große Katalysatorflächen können helfen, seltene Materialien und Ladungsrekombination begrenzen den Nutzen.",
      rule: "Bilanziere Elektronen getrennt. Wasserspaltung speichert Energie und benötigt eine Energiezufuhr.",
      question: "Welche Teilreaktion wird beschrieben?",
      cases: [
        [
          "Wasser gibt e⁻ ab",
          "H₂O → O₂",
          "Oxidation von Wasser",
          "Der Sauerstoff im freigesetzten Gas stammt aus Wassermolekülen.",
          "Markierter Sauerstoff aus Wasser erscheint im Gas einer beleuchteten Pflanze.",
        ],
        [
          "Kohlenstoff bindet e⁻",
          "CO₂ → Zucker",
          "Reduktion von Kohlenstoff",
          "Die mittlere Oxidationszahl des Kohlenstoffs sinkt von +IV auf null.",
          "Eine Pflanze baut aus anorganischem Kohlenstoff Kohlenhydrate auf.",
        ],
        [
          "Protonen binden e⁻",
          "H⁺ → H₂",
          "Wasserstoffbildung",
          "Je zwei Protonen nehmen zwei Elektronen auf und bilden ein Molekül.",
          "An der Kathode einer sauren Elektrolyse bildet sich ein zweiatomiges Gas.",
        ],
      ],
    },
    {
      id: "speicher",
      title: "Wasserstoff speichern und nutzen",
      why: "Welche Verluste erkaufst du mit einem leichteren Transport?",
      advanced: false,
      explanation:
        "Kompression erhöht die Gasdichte und braucht Arbeit. Metallhydride binden Wasserstoff im Feststoff, erhöhen aber die Masse. Bei Power-to-Gas kann aus H₂ und CO₂ Methan entstehen, bei Power-to-Liquid entstehen flüssige Kraftstoffe. Zusätzliche Umwandlungen benötigen Energie und Katalysatoren.",
      example:
        "Von 100 kWh Strom bleiben bei beispielhaft 70 % Elektrolyse und 50 % Rückverstromung 35 kWh Strom vor Transport. Prüfe für einen Standort Stromquelle, Materialbedarf, Speicherdauer und nutzbare Abwärme.",
      rule: "Vergleiche pro abgegebener Energiemenge über alle Stufen. Ein Speicher ist keine Energiequelle.",
      question: "Welche Speicherart ist gemeint?",
      cases: [
        [
          "Gas verdichten",
          "H₂ unter Druck",
          "physikalisch",
          "Das Molekül bleibt chemisch unverändert und der Druck steigt.",
          "Ein Kompressor füllt einen Druckbehälter mit molekularem Wasserstoff.",
        ],
        [
          "Metall beladen",
          "M → MHₓ",
          "Metallhydrid",
          "Ein Feststoff nimmt Wasserstoff reversibel in sein Gitter auf.",
          "Eine Legierung setzt beim Erwärmen gebundenen Wasserstoff frei.",
        ],
        [
          "Methan erzeugen",
          "CO₂ → CH₄",
          "Methanisierung",
          "Wasserstoff reduziert Kohlenstoffdioxid zu einem gasförmigen Kohlenwasserstoff.",
          "Ein Netzbetreiber will aus Elektrolysegas und CO₂ synthetisches Erdgas gewinnen.",
        ],
      ],
    },
    {
      id: "korrosion",
      title: "Rost und Säurekorrosion",
      why: "Warum kann Eisen auch ohne Sauerstoff in saurer Lösung angegriffen werden?",
      advanced: false,
      explanation:
        "An anodischen Stellen gilt Fe → Fe²⁺ + 2 e⁻. Im neutralen Wasser nimmt gelöster Sauerstoff an kathodischen Stellen Elektronen auf. Mit OH⁻ entstehen Eisenhydroxide, durch weitere Oxidation lockere Rostprodukte. In saurer Lösung können auch Oxonium-Ionen als Akzeptoren dienen.",
      example:
        "Unter einem Tropfen wird der sauerstoffarme Bereich oft zur Anode. Am sauerstoffreichen Rand gilt O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻. Dafür müssen zwei Eisenatome je zwei Elektronen liefern.",
      rule: "Trenne Metallauflösung und Elektronenaufnahme räumlich und gleiche die Elektronenzahlen aus.",
      question: "Welche Teilreaktion findet am betrachteten Ort statt?",
      cases: [
        [
          "Fe wird Fe²⁺",
          "Fe → Fe²⁺",
          "Metalloxidation",
          "Ein Eisenatom liefert zwei Elektronen an das Metall.",
          "An einer Schadstelle geht Eisen als Ion in den Elektrolyten über.",
        ],
        [
          "Luftreicher Rand",
          "O₂ → OH⁻",
          "Sauerstoffreduktion",
          "Gelöster Sauerstoff nimmt in neutralem Wasser Elektronen auf und bildet Hydroxid.",
          "Unter einem Wassertropfen steigt am luftreichen Rand der pH.",
        ],
        [
          "Säure ohne O₂",
          "H₃O⁺ → H₂",
          "Oxoniumreduktion",
          "Zwei Oxonium-Ionen nehmen zwei Elektronen auf und bilden Wasserstoff und zwei Wassermoleküle.",
          "Im sauerstofffreien sauren Elektrolyten bilden sich Wasserstoffblasen am Eisen.",
        ],
      ],
    },
    {
      id: "schutz",
      title: "Kontaktkorrosion und Schutz",
      why: "Warum schadet ein Kratzer im Zinnüberzug stärker als im Zinküberzug?",
      advanced: false,
      explanation:
        "Bei leitendem Kontakt im gemeinsamen Elektrolyten wird das unedlere aktive Metall bevorzugt oxidiert. Eine kleine Anode neben großer Kathode ist besonders gefährdet. Standardpotentiale geben eine Richtung vor, dichte Oxidschichten können die Reaktion kinetisch hemmen. Aluminium passiviert sich, Eloxieren verstärkt diese Schicht.",
      example:
        "Bei verzinktem Stahl liefert Zink auch am Kratzer Elektronen. Neben edlerem Zinn löst sich dagegen freiliegendes Eisen bevorzugt. Eine Lackschicht trennt nur bei intakter Barriere. Vergleiche Wartungskosten und Materialeinsparung über die Nutzungsjahre.",
      rule: "Passiver Schutz trennt vom Medium. Aktiver Schutz hält das Bauteil kathodisch.",
      question: "Was geschieht mit Stahl in feuchter, leitender Umgebung?",
      cases: [
        [
          "Zink in Kontakt",
          "Zn → Fe",
          "kathodischer Schutz",
          "Aktives Zink gibt Elektronen ab und wird als Opferanode verbraucht.",
          "Ein Stahlrumpf ist leitend mit einem unedleren aktiven Metall verbunden.",
        ],
        [
          "Kupfer in Kontakt",
          "Fe → Cu",
          "beschleunigter Angriff",
          "Eisen ist der unedlere Kontaktpartner und wird zur Anode.",
          "Eine kleine blanke Eisenstelle berührt ein großes edleres Blech im Elektrolyten.",
        ],
        [
          "Lack intakt",
          "Barriere",
          "passive Abschirmung",
          "Die dichte Beschichtung verhindert den Kontakt des Metalls zum Elektrolyten.",
          "Ein isolierender Überzug hält Feuchtigkeit und Ionen vollständig fern.",
        ],
      ],
    },
    {
      id: "elektrolyse",
      title: "Entladung und Überspannung",
      why: "Warum entsteht bei der Chloralkali-Elektrolyse Chlor statt des thermodynamisch erwarteten Sauerstoffs?",
      advanced: true,
      explanation:
        "Vergleiche Gleichgewichtspotentiale bei den tatsächlichen Konzentrationen. Bei endlicher Stromdichte verschiebt die materialabhängige Überspannung die nötigen Elektrodenpotentiale. Zur reversiblen Zellspannung kommen die Beträge der Überspannungen und der ohmsche Spannungsabfall hinzu.",
      example:
        "In konzentrierter Sole kann eine hohe Sauerstoffüberspannung gegenüber der Chlorentwicklung die Chloridoxidation begünstigen. An der Kathode wird Wasser reduziert. Die Membran lässt Natrium-Ionen in den Kathodenraum, wo Natronlauge entsteht.",
      rule: "Die bevorzugte Entladung hängt von Thermodynamik und Reaktionsgeschwindigkeit ab.",
      question: "Welche Funktion liegt im Membranverfahren vor?",
      cases: [
        [
          "Chlorid gibt e⁻ ab",
          "2 Cl⁻ → Cl₂",
          "Anodenreaktion",
          "Die Oxidation liefert je Chlormolekül zwei Elektronen.",
          "Im positiven Elektrodenraum wird Chlor gebildet.",
        ],
        [
          "Wasser nimmt e⁻ auf",
          "H₂O → H₂",
          "Kathodenreaktion",
          "Wasser liefert bei Reduktion Wasserstoff und Hydroxid-Ionen.",
          "An der negativen Elektrode steigt der pH und Gas entweicht.",
        ],
        [
          "Na⁺ wechselt Seite",
          "Na⁺ →",
          "Ionentransport",
          "Kationen gleichen die Ladungsbilanz zwischen beiden Räumen aus.",
          "Positive Ionen passieren die Trennschicht ohne Elektronenübertragung.",
        ],
      ],
    },
    {
      id: "faraday",
      title: "Faraday-Gesetze",
      why: "Wie viel Metall scheidet eine bestimmte Ladung ab?",
      advanced: true,
      explanation:
        "Strom ist Ladung pro Zeit. Mit Q = I · t und F ≈ 96 485 C/mol ergibt Q/F die Stoffmenge der Elektronen. Pro abgeschiedenem Metallatom werden z Elektronen verbraucht. Bei vollständiger Stromausbeute ist die Masse proportional zu Q und zur molaren Masse M geteilt durch z.",
      example:
        "Bei 1 929,7 C fließen 0,020 mol Elektronen. Cu²⁺ benötigt zwei pro Ion, also entstehen 0,010 mol Kupfer. Mit M = 63,55 g/mol sind das 0,6355 g. Nebenreaktionen verringern die Ausbeute.",
      rule: "m = M · I · t / (z · F) bei voller Stromausbeute, mit t in Sekunden.",
      question: "Wie viel Metall entsteht ideal mit 0,06 mol Elektronen?",
      cases: [
        [
          "Ag⁺",
          "z = 1",
          "0,06 mol",
          "Jedes Silber-Ion benötigt nur ein Elektron.",
          "Eine Schmelze enthält einfach positiv geladene Metall-Ionen.",
        ],
        [
          "Cu²⁺",
          "z = 2",
          "0,03 mol",
          "Zwei Elektronen reduzieren ein Kupfer(II)-Ion.",
          "Aus einer Lösung sollen zweiwertige Nickel-Ionen als Metall abgeschieden werden.",
        ],
        [
          "Al³⁺",
          "z = 3",
          "0,02 mol",
          "Für jedes Aluminiumatom sind drei Elektronen erforderlich.",
          "In einer Schmelze werden dreifach positive Metall-Ionen vollständig zum Metall reduziert.",
        ],
      ],
    },
    {
      id: "energie",
      title: "Farbstoffzelle und elektrochemische Speicher",
      why: "Was bestimmt bei einer Redox-Flow-Batterie die Kapazität?",
      advanced: true,
      explanation:
        "In der Grätzel-Zelle injiziert ein angeregter Farbstoff Elektronen in nanoporöses TiO₂. Ein Redoxvermittler regeneriert ihn und erhält Elektronen an der Gegenelektrode zurück. In einer Brennstoffzelle liefert zugeführter Wasserstoff Elektronen für die Sauerstoffreduktion. Eine Flow-Batterie speichert Energie in zwei gelösten Redoxpaaren.",
      example:
        "Verdoppelst du bei gleicher Konzentration beide Tankvolumina einer ausgeglichenen Flow-Batterie, verdoppelt sich ideal die verfügbare Ladung. Die Leistung ist durch Zellstapel und Stofftransport begrenzt. Prüfe bei Solarzellen und Akkus auch Trennbarkeit von Metallkontakten und Kunststofffolien.",
      rule: "Unterscheide direkte Lichtumwandlung, kontinuierliche Brennstoffzufuhr und wiederaufladbare Elektrolyte.",
      question: "Welche Technik passt?",
      cases: [
        [
          "Farbstoff auf TiO₂",
          "Licht → e⁻",
          "Grätzel-Zelle",
          "Ein angeregtes Molekül überträgt ein Elektron an den Halbleiter.",
          "Ein poröser Film vergrößert die Fläche für lichtabsorbierende Moleküle.",
        ],
        [
          "H₂ und Luft",
          "H₂ → H₂O",
          "Brennstoffzelle",
          "Die räumlich getrennte Redoxreaktion liefert Strom, solange Edukte nachströmen.",
          "Ein Fahrzeug wandelt zugeführten Wasserstoff und Sauerstoff elektrochemisch in Wasser um.",
        ],
        [
          "Zwei Tanks",
          "Ox ⇄ Red",
          "Redox-Flow-Batterie",
          "Die Redoxpartner werden extern gelagert und beim Laden regeneriert.",
          "Ein stationärer Speicher erhält mehr Kapazität durch größere Elektrolyttanks.",
        ],
      ],
    },
  ],
);
