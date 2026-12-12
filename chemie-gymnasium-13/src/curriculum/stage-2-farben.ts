import { stage } from "./workshop";
import { STAGE_ICONS } from "./stage-icons";
export const FARBEN = stage(
  2,
  "farben",
  "Farbigkeit und Farbstoffe",
  "Licht, Elektronen und die Farbe von Stoffen",
  STAGE_ICONS.kohlenwasserstoffe,
  "#b45309",
  [
    {
      id: "licht",
      title: "Lichtwege und Farbmischung",
      why: "Warum wirkt ein gelber Ausdruck im blauen Licht dunkel?",
      advanced: false,
      explanation:
        "Lichtquellen emittieren Strahlung. Ein Körper kann Anteile absorbieren und andere streuen oder durchlassen. Ins Auge gelangt nur das verbleibende Spektrum. Bei weißer Beleuchtung siehst du bei idealer Absorption eines Farbanteils die Komplementärfarbe.",
      example:
        "Gelbe Druckfarbe entzieht Weiß den Blauanteil. Beleuchtest du das Papier nur blau, bleibt kaum Licht für die Reflexion.",
      rule: "Lichtquellen addieren Spektren. Filter entfernen Anteile.",
      question: "Welche Mischung beobachtest du?",
      cases: [
        [
          "Rot + Grün",
          "R + G",
          "Gelb",
          "Bei der additiven Mischung reizen beide Lichtquellen gemeinsam das Auge.",
          "Zwei Scheinwerfer überlagern sich auf einer weißen Wand, einer rot und einer grün.",
        ],
        [
          "Cyan + Gelb",
          "−R −B",
          "Grün",
          "Der Cyanfilter absorbiert Rot, der Gelbfilter Blau. Nur die gemeinsame Durchlassfarbe bleibt.",
          "Weißes Licht durchläuft erst einen idealen Rotblocker, dann einen Blaublocker.",
        ],
        [
          "RGB-Licht",
          "R + G + B",
          "Weiß",
          "Alle drei Grundlichter ergänzen sich bei passender Intensität.",
          "Alle drei Subpixel eines kalibrierten Bildschirms leuchten mit voller Stärke.",
        ],
      ],
    },
    {
      id: "spektrum",
      title: "Energielücke und Spektrum",
      why: "Warum erscheint eine Lösung trotz eines hohen Absorptionsmaximums bei Blau gelblich?",
      advanced: false,
      explanation:
        "Im Orbitalmodell aus der Vorstufe sind Elektronen in konjugierten Systemen über mehrere Atome verteilt. Ein Photon passender Energie hebt ein Elektron vom höchsten besetzten Orbital (HOMO) ins niedrigste unbesetzte (LUMO), sofern der Übergang erlaubt ist. Beim Zurückfallen kann Licht emittiert oder Energie als Wärme abgegeben werden.",
      example:
        "Lies am Gipfel der Extinktionskurve die Wellenlänge ab. Bei 450 nm fehlt viel Blau im durchgelassenen weißen Licht. Das Auge sieht näherungsweise Gelb. Die Höhe gibt die Extinktion an, nicht die Photonenenergie.",
      rule: "ΔE = h · c / λ. Je länger die Welle, desto kleiner die Energielücke.",
      question:
        "Vergleiche 450, 530 und 650 nm. Wie groß ist die jeweilige Energielücke relativ zu den anderen?",
      cases: [
        [
          "Blauabsorption",
          "450 nm",
          "am größten",
          "Blau hat hier die kürzeste Wellenlänge und die energiereichsten Photonen.",
          "Ein Farbstoff lässt vor allem Rot und Grün passieren und absorbiert bei 450 nm.",
        ],
        [
          "Grünabsorption",
          "530 nm",
          "dazwischen",
          "Das Maximum liegt zwischen den beiden anderen Banden. Die Lösung wirkt etwa magenta.",
          "Eine magentafarbene Probe hat eine breite Bande um 530 nm.",
        ],
        [
          "Rotabsorption",
          "650 nm",
          "am kleinsten",
          "Für die langwellige Bande genügt die geringste Anregungsenergie.",
          "Ein cyanfarbener Filter absorbiert vor allem bei 650 nm.",
        ],
      ],
    },
    {
      id: "farbwahl",
      title: "Farbstoffe im Alltag",
      why: "Darf eine kräftige Textilfarbe auch in eine Süßigkeit?",
      advanced: false,
      explanation:
        "Ein gelöster Farbstoff verteilt sich molekular, ein Pigment bleibt als Teilchen dispergiert. Welche Exposition entsteht, hängt von Freisetzung, Dosis und Aufnahmeweg ab. Prüfe bei einer Recherche Stoffidentität, Zweck, Datenquelle und Interessen. Die synthetische Farbstoffindustrie machte reproduzierbare Töne in großen Mengen verfügbar und förderte industrielle Forschung, erzeugte aber auch belastete Abwässer.",
      example:
        "Ein Waschversuch zeigt, dass Farbe aus einem Tuch austritt. Das belegt Freisetzung. Für ein Gesundheitsurteil fehlen Stoffdaten und die tatsächlich aufgenommene Menge.",
      rule: "Beurteile ein Risiko immer für die konkrete Verwendung.",
      question: "Welcher Prüfpunkt passt am direktesten?",
      cases: [
        [
          "Bonbon",
          "Mund",
          "Aufnahme mit Nahrung",
          "Für essbare Produkte zählen die aufgenommene Masse und die Eignung als Lebensmittelzusatz.",
          "Ein Hersteller will eine Glasur für Kekse einfärben.",
        ],
        [
          "Haarfarbe",
          "Haut",
          "Kontaktallergie",
          "Bei äußerlicher Anwendung kann sensibilisierender Hautkontakt entscheidend sein.",
          "Eine Studie untersucht juckende Kopfhaut nach dem Färben.",
        ],
        [
          "Wandfarbe",
          "Luft",
          "Einatmen von Staub",
          "Beim trockenen Abschleifen können pigmenthaltige Partikel in die Luft gelangen.",
          "Bei der Renovierung wird ein alter Anstrich trocken abgetragen.",
        ],
      ],
    },
    {
      id: "chromophor",
      title: "Chromophor und Substituenten",
      why: "Was verschiebt ein Maximum in Richtung Rot?",
      advanced: true,
      explanation:
        "Im Chromophor überlappen benachbarte p-Orbitale. Mehr konjugierte Doppelbindungen in einer Polyenreihe verkleinern meist die HOMO-LUMO-Lücke. Ein auxochromer Donator wie −NH₂ speist Elektronendichte ein, ein antiauxochromer Akzeptor wie −NO₂ zieht sie ab. Zusammen können sie die Anregung zu einem Ladungstransfer erleichtern.",
      example:
        "Ein Modell-Azofarbstoff absorbiert bei 430 nm, nach Einbau eines passenden Donators bei 500 nm. Die Verschiebung um 70 nm heißt bathochrom. Auch Triphenylmethanfarbstoffe zeigen je nach Delokalisierung verschiedene Maxima.",
      rule: "Entscheidend ist der durchgehende Überlappungsbereich.",
      question: "Welcher Effekt steht im Vordergrund?",
      cases: [
        [
          "Polyen verlängert",
          "π → π → π",
          "größerer konjugierter Bereich",
          "Eine weitere alternierende Doppelbindung erweitert die Delokalisierung.",
          "Eine Doppelbindung schließt sich über genau eine Einfachbindung an das Polyen an.",
        ],
        [
          "sp³-Brücke",
          "π × π",
          "Unterbrechung",
          "Ein gesättigtes C-Atom stellt kein passendes p-Orbital bereit.",
          "Eine mittlere Doppelbindung wird hydriert.",
        ],
        [
          "Donator am Ring",
          "NH₂ → π",
          "Elektronenschub",
          "Das freie Elektronenpaar kann in das benachbarte π-System einbezogen werden.",
          "Eine direkt gebundene Aminogruppe ersetzt ein H am aromatischen Ring.",
        ],
      ],
    },
    {
      id: "farbstoffsynthese",
      title: "Azo- und Triphenylmethanfarbstoffe",
      why: "Wo entsteht die farbgebende Verbindung zwischen den Ringen?",
      advanced: true,
      explanation:
        "Bei der Diazotierung greift das freie Elektronenpaar eines primären aromatischen Amins ein Nitrosyl-Elektrophil an. Protonenübertragungen und Wasserabspaltung führen zum Diazonium-Ion. Bei der Kupplung greift ein elektronenreicher Aromat dessen endständiges N an. Abgabe eines Protons stellt die Aromatizität wieder her.",
      example:
        "Beim Modell für Malachitgrün greift ein aktivierter Aromat das protonierte Carbonyl-C eines Aldehyds an. Nach Wasserabgabe greift ein zweiter Aromat an. Oxidation der Leukoform liefert das delokalisierte farbige Kation.",
      rule: "Die Azobrücke enthält zwei N-Atome. Im Triphenylmethangerüst verbindet ein C drei Ringe.",
      question: "Welcher Schritt ist dargestellt?",
      cases: [
        [
          "Amin aktiviert",
          "Ar–N₂⁺",
          "Diazotierung",
          "Der Stickstoff des Amins wird Teil der Diazoniumgruppe.",
          "Aus Anilin entsteht ein aromatisches Kation mit zwei benachbarten N-Atomen.",
        ],
        [
          "Ring greift N an",
          "Ar–N=N–Ar",
          "Azokupplung",
          "Eine neue C–N-Bindung verbindet das zweite Ringsystem mit der Azogruppe.",
          "Ein Phenolat-Ring reagiert mit einem Diazonium-Ion unter Wiederherstellung der Aromatizität.",
        ],
        [
          "Aldehyd + Ringe",
          "Ar₃CH",
          "Kondensation zur Leukoform",
          "Das frühere Carbonyl-C trägt nach der Wasserabspaltung und Ringverknüpfung drei Arylreste.",
          "Zwei aktivierte Aromaten und Benzaldehyd ergeben unter Wasserverlust ein Kohlenstoffgerüst.",
        ],
      ],
    },
    {
      id: "faerben",
      title: "Faserbindung und Küpenfärbung",
      why: "Warum färbt man Jeans mit einer löslichen Vorstufe?",
      advanced: true,
      explanation:
        "Unlöslicher Indigo wird in der Küpe zur unter alkalischen Bedingungen löslichen Leukoform reduziert. Sie dringt in die Faser ein. Luftsauerstoff oxidiert sie zurück zum schwer löslichen Indigo. Direktfarbstoffe haften dagegen etwa durch viele Wasserstoffbrücken und London-Kräfte an Cellulose.",
      example:
        "Für Wolle mit protonierten Aminogruppen eignet sich ein anionischer Farbstoff. Auf Cellulose kann ein Reaktivfarbstoff mit OH-Gruppen kovalente Bindungen bilden. Prüfe die Waschbeständigkeit an gleich behandelten Proben.",
      rule: "Prüfe Ladungen, reaktive Gruppen und die Löslichkeit in der Faser.",
      question: "Welches Prinzip hält hier die Farbe fest?",
      cases: [
        [
          "Wolle und Anion",
          "NH₃⁺ ⋯ ⁻O₃S",
          "Ionenanziehung",
          "Gegenladungen von Faser und Farbstoff ziehen sich an.",
          "Das Färbebad protoniert Aminogruppen und verbessert die Aufnahme eines Sulfonats.",
        ],
        [
          "Reaktivfarbe",
          "Faser–O–R",
          "kovalente Bindung",
          "Ein Sauerstoff der Cellulose wird Teil einer neuen Elektronenpaarbindung.",
          "Ein Farbstoffrest bleibt nach chemischer Reaktion über eine Etherbrücke am Garn.",
        ],
        [
          "Indigoküpe",
          "Leuko → Indigo",
          "schwer lösliche Einlagerung",
          "Durch Reoxidation bildet sich der blaue Feststoff in der Faser.",
          "Das getränkte Gewebe wird erst an der Luft tiefblau.",
        ],
      ],
    },
    {
      id: "indikatoren",
      title: "Indikatoren als molekulare Schalter",
      why: "Was ändert sich beim Farbumschlag am Molekül?",
      advanced: true,
      explanation:
        "Bei Säure-Base-Indikatoren besitzen protonierte und deprotonierte Form unterschiedliche Elektronenverteilungen und Absorptionsbanden. Redoxindikatoren wechseln durch Elektronenaufnahme oder -abgabe die Form. Der Umschlag zeigt ein Konzentrationsverhältnis beider Formen an.",
      example:
        "Bromthymolblau wirkt im Sauren gelb und im Basischen blau. Dazwischen absorbieren beide Formen. Bei Methylenblau kann dagegen Reduktion die sichtbare Farbe verschwinden lassen.",
      rule: "Identifiziere zuerst das übertragene Teilchen.",
      question: "Welcher Vorgang erklärt den Wechsel?",
      cases: [
        [
          "H⁺ kommt hinzu",
          "In⁻ → HIn",
          "Protonierung",
          "Die basische Form bindet ein Proton, ihre Mesomeriemöglichkeiten ändern sich.",
          "Eine Indikatorbase wird im sauren Milieu in ihre konjugierte Säure überführt.",
        ],
        [
          "H⁺ geht ab",
          "HIn → In⁻",
          "Deprotonierung",
          "Die Indikatorsäure überträgt ein Proton auf eine Base.",
          "Hydroxid verbraucht die saure Indikatorform unter Wasserbildung.",
        ],
        [
          "Elektronen hinein",
          "Ox → Red",
          "Reduktion",
          "Elektronen besetzen zuvor freie Zustände und verändern das Chromophor.",
          "Ein Reduktionsmittel entfärbt Methylenblau zur Leukoform.",
        ],
      ],
    },
  ],
);
