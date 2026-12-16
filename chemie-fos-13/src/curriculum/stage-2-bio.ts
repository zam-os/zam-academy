import { stage } from "./workshop";
import { STAGE_ICONS } from "./stage-icons";

export const BIO = stage(
  2,
  "bio",
  "Biomoleküle",
  "Vom Fett zum Protein, in ABU auch zu Tensiden",
  STAGE_ICONS.bindung,
  "#b53e65",
  [
    {
      id: "ester",
      title: "Fette als Triester",
      why: "Wie erkennst du ein Fett an der Halbstrukturformel?",
      explanation:
        "Glycerin ist Propan-1,2,3-triol. Jede seiner drei OH-Gruppen kann mit einer Fettsäure eine Estergruppe bilden. Im Triacylglycerin trägt das Gerüst an jedem C ein –O–C(=O)–R. Die langen Kohlenwasserstoffreste überwiegen gegenüber den polaren Estergruppen. Fette lösen sich deshalb kaum in Wasser.",
      example:
        "Schreibe CH₂–O–CO–R oben und unten, dazwischen CH–O–CO–R′ und verbinde die drei linken C senkrecht. Für diesen Triester wurden zwei gleiche und eine andere Fettsäure eingebaut. Formal entstehen dabei drei Wassermoleküle.",
      rule: "Zähle die veresterten OH-Gruppen am Glyceringerüst.",
      question: "Welcher Stoff liegt vor?",
      cases: [
        [
          "Drei freie OH",
          "3 OH",
          "Glycerin",
          "Alle drei Alkoholgruppen des Gerüsts sind frei.",
          "Die vollständige Fettspaltung liefert neben den Säuren einen dreiwertigen Alkohol.",
        ],
        [
          "Zwei Estergruppen",
          "1 OH frei",
          "Diacylglycerin",
          "Ein Platz am dreiwertigen Alkohol ist noch frei.",
          "Von einem Fett wird genau ein Säurerest abgespalten.",
        ],
        [
          "Drei Estergruppen",
          "0 OH frei",
          "Triacylglycerin",
          "Alle Plätze des Glycerins tragen Fettsäurereste.",
          "Bei vollständiger Hydrolyse eines Moleküls erhältst du Glycerin und drei Fettsäuremoleküle.",
        ],
      ],
    },
    {
      id: "fette",
      title: "Kettenform und Schmelzbereich",
      why: "Warum ist ein Öl bei Raumtemperatur flüssig?",
      explanation:
        "Bei gleicher Kettenlänge packen gestreckte gesättigte Reste dicht. Das begünstigt London-Kräfte zwischen den Ketten. Eine Doppelbindung in Z-Konfiguration erzeugt einen Knick und stört die Packung. Natürliche Fette sind Gemische mit einem Schmelzbereich.",
      example:
        "Palmitinsäure hat 16 C-Atome, Stearinsäure 18, beide sind gesättigt. Bei 18 C tragen Ölsäure eine, Linolsäure zwei und α-Linolensäure drei cis-Doppelbindungen. Ersetzt du Stearinsäurereste durch Ölsäurereste, verschiebt sich der Schmelzbereich meist nach unten.",
      rule: "Vergleiche bei gleicher Kettenlänge die Anzahl der cis-Knicke.",
      question: "Welches Packungsmuster erwartest du im Vergleich der drei C18-Reste?",
      cases: [
        [
          "Stearinsäure",
          "18 ∶ 0",
          "dichteste Packung",
          "Kein cis-Knick stört die geordnete Anlagerung.",
          "Ein Öl enthält nach vollständiger Hydrierung nur noch gesättigte C18-Reste.",
        ],
        [
          "Ölsäure",
          "18 ∶ 1",
          "ein Knick",
          "Genau eine Z-Doppelbindung ändert die Kettenrichtung.",
          "Ein C18-Rest besitzt nur zwischen C9 und C10 eine cis-Doppelbindung.",
        ],
        [
          "Linolsäure",
          "18 ∶ 2",
          "zwei Knicke",
          "Zwei cis-Doppelbindungen stören die Packung besonders stark.",
          "Ein ungesättigter Rest hat zwei getrennte Z-Doppelbindungen in seiner C18-Kette.",
        ],
      ],
    },
    {
      id: "fischer",
      title: "Chiralität in der Fischer-Projektion",
      why: "Wie unterscheidest du Spiegelbilder einer Aminosäure?",
      explanation:
        "Vier verschiedene Substituenten an einem tetraedrischen C machen es zum stereogenen Zentrum. Bei 2-Aminopropansäure (Alanin) ist das C2. Nummeriere ab dem Carboxyl-C und setze an C2 die Aminogruppe. Das dritte C bildet die Methylgruppe. Zeichne in der Fischer-Projektion COOH oben und den Rest unten. Senkrechte Bindungen zeigen nach hinten, waagerechte nach vorn.",
      example:
        "Für L-Alanin steht NH₂ links, H rechts und CH₃ unten. Spiegelung vertauscht links und rechts. Die Enantiomere lassen sich durch Drehen im Raum nicht zur Deckung bringen.",
      rule: "L und D bezeichnen hier die Konfiguration, nicht den Drehsinn von Licht.",
      question: "Welcher Fall liegt bei COOH oben und Rest unten vor?",
      cases: [
        [
          "Alanin, NH₂ links",
          "L",
          "L-Alanin",
          "Bei dieser Orientierung steht die Aminogruppe links und die Methylgruppe unten.",
          "Das Spiegelbild von D-Alanin wird in Standardorientierung gezeichnet.",
        ],
        [
          "Alanin, NH₂ rechts",
          "D",
          "D-Alanin",
          "Die Aminogruppe sitzt bei gleicher vertikaler Achse rechts.",
          "Bei L-Alanin werden nur H und NH₂ vertauscht.",
        ],
        [
          "Rest ist H",
          "H zweimal",
          "achirales Glycin",
          "Zwei gleiche Substituenten schließen ein asymmetrisches C2 aus.",
          "Die Seitenkette des Alanins wird durch H ersetzt.",
        ],
      ],
    },
    {
      id: "peptid",
      title: "Peptidbindung und Faltung",
      why: "Wieso kann eine flexible Kette lokal starr sein?",
      explanation:
        "Bei der Kondensation reagieren Carboxy- und Aminogruppe unter Wasserabspaltung zu –CO–NH–. Das freie Elektronenpaar am N ist über die Amidgruppe delokalisiert. Dadurch erhält die C–N-Bindung partiellen Doppelbindungscharakter. Die Peptidgruppe ist planar und kaum drehbar. Die Sequenz vom N- zum C-Ende ist die Primärstruktur.",
      example:
        "Ein lineares Tetrapeptid hat drei Peptidbindungen. Wasserstoffbrücken zwischen C=O und N–H des Rückgrats stabilisieren α-Helix und β-Faltblatt. Seitenketten können zusätzlich Salz- oder Disulfidbrücken bilden.",
      rule: "Unterscheide lokale Rückgratmuster, die Gesamtfaltung einer Kette und den Verband mehrerer Ketten.",
      question: "Welche Strukturebene wird beschrieben?",
      cases: [
        [
          "α-Helix",
          "Spirale",
          "Sekundärstruktur",
          "Wasserstoffbrücken stabilisieren ein regelmäßiges Rückgratmuster.",
          "Benachbarte Stränge bilden über Peptidgruppen ein β-Faltblatt.",
        ],
        [
          "Gesamtform einer Kette",
          "Faltung",
          "Tertiärstruktur",
          "Kontakte weit entfernter Reste bestimmen die räumliche Gesamtform einer Kette.",
          "Zwei Cysteinreste derselben Kette verbinden weit entfernte Abschnitte.",
        ],
        [
          "Mehrere Ketten",
          "Verband",
          "Quartärstruktur",
          "Mehrere gefaltete Untereinheiten bilden gemeinsam eine Funktionseinheit.",
          "Vier Polypeptide setzen sich zum Hämoglobin zusammen.",
        ],
      ],
    },
    {
      id: "biuret",
      title: "Peptidgruppen im Nachweis",
      why: "Was zeigt eine violette Probe wirklich?",
      explanation:
        "In alkalischer Lösung bilden Kupfer(II)-Ionen mit mehreren Peptidgruppen einen violetten Komplex. Einfache Dipeptide besitzen nur eine Peptidbindung und reagieren gewöhnlich negativ. Vergleiche mit einer bekannten Proteinlösung und einer Blindprobe. Eigenfarben können das Urteil stören.",
      example:
        "Sind Wasser blau, die Proteinreferenz violett und die unbekannte klare Probe nach der Reaktion violett, dann spricht das für mehrere Peptidbindungen. Welches Protein vorliegt, bleibt offen. Führe Nachweise nur im Unterricht nach Anleitung durch.",
      rule: "Prüfe zuerst die Kontrollen. Ein positiver Test identifiziert kein bestimmtes Protein.",
      question: "Wie wertest du diesen Versuch aus?",
      cases: [
        [
          "Probe violett, Kontrollen korrekt",
          "violett",
          "positiver Hinweis",
          "Mehrere Peptidgruppen können den farbigen Komplex bilden.",
          "Nur Wasser bleibt blau, Eiweiß und die zuvor farblose Probe werden violett.",
        ],
        [
          "Probe blau, Kontrollen korrekt",
          "blau",
          "kein Nachweis",
          "Unter den Messbedingungen ist keine violette Komplexfarbe erkennbar.",
          "Die Proteinreferenz reagiert, eine Glycinprobe bleibt wie der Blindwert blau.",
        ],
        [
          "Blindprobe violett",
          "Störung",
          "Test ungültig",
          "Die Negativkontrolle zeigt selbst die gesuchte Farbe.",
          "Schon die Wasserprobe hat dieselbe violette Farbe wie die Proteinlösung.",
        ],
      ],
    },
    {
      id: "enzyme",
      title: "Enzymwirkung und Denaturierung",
      why: "Warum hilft mehr Substrat manchmal kaum noch?",
      explanation:
        "Ein Enzym bindet passende Substrate am aktiven Zentrum und senkt die Aktivierungsbarriere für eine bestimmte Umsetzung. Das Schlüssel-Schloss-Modell zeigt Passform, lässt aber Beweglichkeit aus. Bei Sättigung begrenzt die Zahl aktiver Zentren den Umsatz. Extremwerte des pH ändern Ladungen, Schwermetall-Ionen können Seitenketten binden.",
      example:
        "Eine Waschmittelprotease spaltet Peptidbindungen. Moderate Erwärmung erhöht zunächst die Stoßhäufigkeit. Große Hitze zerstört die Faltung, hydrophobe Bereiche treten nach außen und das Protein kann ausfallen. Die Primärstruktur bleibt dabei meist erhalten.",
      rule: "Prüfe, wie viele Zentren intakt und wie viele besetzt sind.",
      question: "Welcher Faktor begrenzt den Umsatz hauptsächlich?",
      cases: [
        [
          "Wenig Substrat",
          "1 von 6",
          "Substratangebot",
          "Viele funktionierende Zentren warten auf Bindungspartner.",
          "Verdoppeln des Substrats erhöht die Anfangsgeschwindigkeit fast proportional.",
        ],
        [
          "Alle besetzt",
          "6 von 6",
          "Enzymmenge",
          "Bei Substratsättigung erhöhen weitere Enzymmoleküle die maximale Rate.",
          "Mehr Substrat bringt kaum etwas, doppelt so viel intaktes Enzym verdoppelt die Rate.",
        ],
        [
          "Stark erhitzt",
          "0 intakt",
          "Denaturierung",
          "Ein verformtes aktives Zentrum bindet das Substrat nicht mehr passend.",
          "Die Protease ist nach dem Abkühlen ausgeflockt und bleibt inaktiv.",
        ],
      ],
    },
    {
      id: "glucose",
      title: "D-Glucose zwischen Kette und Ring",
      why: "Warum verändert eine frische Glucoselösung ihren Drehwert?",
      explanation:
        "Zeichne die Fischer-Kette mit CHO oben und CH₂OH unten. Die OH-Gruppen an C2 bis C5 stehen rechts, links, rechts, rechts. Das O der C5-OH-Gruppe greift C1 an. Das Halbacetal hat einen Sechsring mit fünf C und einem O. Ringschluss über C4 ergäbe eine Furanose mit fünf Ringgliedern.",
      example:
        "In der üblichen Haworth-Ansicht der D-Glucopyranose steht CH₂OH oben. An C2 bis C4 stehen die OH-Gruppen unten, oben, unten. Die neue OH-Gruppe an C1 steht bei α unten, bei β oben. Über einen kleinen Anteil offener Ketten wandeln sich die Anomere ineinander um. Weil beide Formen Licht unterschiedlich stark drehen, ändert sich der Drehwert bis zum Gleichgewicht.",
      rule: "Vergleiche das anomere OH am früheren Carbonyl-C mit der Referenzgruppe an C5.",
      question: "Welche Form der D-Glucose ist gezeigt?",
      cases: [
        [
          "Aldehyd an C1",
          "CHO",
          "offene Kette",
          "C1 trägt noch die Carbonylgruppe.",
          "Bei der Ringöffnung entsteht wieder die endständige Aldehydgruppe.",
        ],
        [
          "OH an C1 unten, Sechsring",
          "C1 ↓",
          "α-D-Glucopyranose",
          "Das neue OH und die CH₂OH-Gruppe liegen auf entgegengesetzten Ringseiten.",
          "Das anomere OH steht im Sechsring trans zur Gruppe an C5.",
        ],
        [
          "OH an C1 oben, Sechsring",
          "C1 ↑",
          "β-D-Glucopyranose",
          "Beide Gruppen zeigen zur gleichen Ringseite.",
          "Beim erneuten Ringschluss liegen das neue OH und die CH₂OH-Gruppe am Sechsring auf derselben Seite.",
        ],
      ],
    },
    {
      id: "fructose",
      title: "D-Fructose und der Ringschluss",
      why: "Wieso hat Fructose ein anderes anomeres Zentrum?",
      explanation:
        "Bei D-Fructose liegt die Ketogruppe an C2. In der Fischer-Projektion stehen die OH-Gruppen von C3 bis C5 links, rechts, rechts. Die OH-Gruppe an C5 oder C6 kann mit C2 ein Halbketal bilden. Beide Ringgrößen und ihre Anomere stehen über die offene Form im Gleichgewicht.",
      example:
        "Zähle C2, C3, C4, C5 und das O von C5. Das ergibt eine Furanose. In der üblichen Haworth-Ansicht der D-Fructofuranose steht das OH an C2 bei β auf derselben Seite wie die CH₂OH-Gruppe an C5 und bei α auf der Gegenseite.",
      rule: "Zähle das Ring-O mit. Das frühere Keton-C wird zum anomeren Zentrum.",
      question: "Welche Form ergibt sich für D-Fructose?",
      abuOnly: true,
      cases: [
        [
          "Ketogruppe frei",
          "C2=O",
          "offene Form",
          "Die Ketogruppe hat noch kein Halbketal gebildet.",
          "Beide endständigen Alkoholgruppen sind frei und C2 ist trigonal-planar.",
        ],
        [
          "C5-O bindet an C2",
          "4 C + O",
          "Fructofuranose",
          "Vier Kohlenstoffatome bilden mit Sauerstoff einen Fünfring.",
          "Zwei CH₂OH-Gruppen ragen aus dem Ring aus vier C und einem O.",
        ],
        [
          "C6-O bindet an C2",
          "5 C + O",
          "Fructopyranose",
          "Der Ringschluss über das endständige O liefert sechs Ringglieder.",
          "Alle C-Atome außer C1 sind in den Ring eingebaut.",
        ],
      ],
    },
    {
      id: "staerke",
      title: "Maltose, Cellobiose und Fasern",
      why: "Warum kannst du Stärke verdauen, Baumwolle aber nicht?",
      explanation:
        "Maltose enthält zwei Glucosebausteine mit α-1,4-Bindung, Cellobiose mit β-1,4-Bindung. Das erste Muster wiederholt sich in Amylose, das zweite in Cellulose. Amylopektin hat zusätzlich α-1,6-Verzweigungen. Menschliche Verdauungsenzyme spalten die α-Bindungen der Stärke, uns fehlt eine eigene Cellulase.",
      example:
        "Die gedrehten Glucoseeinheiten der Cellulose bilden gestreckte Ketten. Wasserstoffbrücken bündeln sie zu zugfesten, wasserunlöslichen Fasern. Amylose kann Helices bilden. Stärkekörner quellen in heißem Wasser und verkleistern, ein Teil der Amylose löst sich.",
      rule: "Lies zuerst α oder β an C1, dann die Nummer des zweiten verknüpften C.",
      question: "Welches Polymer passt?",
      cases: [
        [
          "Nur α-1,4",
          "Maltose",
          "Amylose",
          "Die unverzweigte α-Kette kann sich schraubig anordnen.",
          "Du untersuchst einen unverzweigten Stärkeanteil mit helikalen Abschnitten.",
        ],
        [
          "α-1,4 und α-1,6",
          "Verzweigung",
          "Amylopektin",
          "An C6 können Seitenketten abzweigen.",
          "Ein Stärkeanteil enthält zahlreiche Verzweigungspunkte.",
        ],
        [
          "Nur β-1,4",
          "Cellobiose",
          "Cellulose",
          "Gestreckte Ketten lagern sich zu Faserbündeln zusammen.",
          "Eine Baumwollfaser widersteht menschlicher Amylase.",
        ],
      ],
    },
    {
      id: "nutzung",
      title: "Nahrung oder Rohstoff?",
      why: "Was geht verloren, wenn Nahrungsmittel zu Werkstoffen werden?",
      explanation:
        "Fette liefern viel Energie pro Gramm und essenzielle Fettsäuren. Verdauliche Kohlenhydrate liefern unter anderem Glucose. Nahrungsproteine liefern Aminosäuren für körpereigene Proteine. Dieselben Stoffklassen können Kraftstoffe oder Folien liefern. Prüfe Flächenbedarf, Anbau, Verarbeitung und die Konkurrenz zur Ernährung.",
      example:
        "Für eine Folie kommen Maisstärke oder Molkenprotein infrage. Nutzbare Restströme können den zusätzlichen Flächenbedarf begrenzen. Prüfe aber, ob die Molke bereits als Futtermittel dient und wie viel Energie das Trocknen kostet.",
      rule: "Bewerte Funktion, alternative Verwendung und Gewinnungsaufwand gemeinsam.",
      question: "Welche Stoffklasse nutzt du hauptsächlich?",
      cases: [
        [
          "Rapsöl",
          "Speicher",
          "Fette",
          "Die Triester liefern Fettsäurereste für Kraftstoffester.",
          "Ein Betrieb gewinnt Kraftstoff durch Umesterung pflanzlicher Triester.",
        ],
        [
          "Kartoffelstärke",
          "Glucoseketten",
          "Kohlenhydrate",
          "Stärkeketten können beim Trocknen einen Film bilden.",
          "Eine Folie basiert auf Amylose und Amylopektin.",
        ],
        [
          "Molkenprotein",
          "Aminosäuren",
          "Proteine",
          "Gefaltete Polypeptide können nach Entfaltung einen Film bilden.",
          "Die Folienmasse enthält zahlreiche Peptidbindungen und liefert bei Hydrolyse Aminosäuren.",
        ],
      ],
    },
    {
      id: "seife",
      title: "Kernseife und Schmierseife",
      why: "Welche Rolle spielt das Gegenion?",
      explanation:
        "Fett + 3 NaOH → Glycerin + 3 RCOONa gilt für drei gleiche Säurereste. Die Natriumsalze langkettiger Fettsäuren bilden typischerweise feste Kernseifen, die besser löslichen Kaliumsalze weichere Schmierseifen. Die Herstellung erfolgt im Unterricht unter Aufsicht.",
      example:
        "Aus einem Mol Tristearin entstehen mit drei Mol Kaliumhydroxid ein Mol Glycerin und drei Mol Kaliumstearat. Dessen Carboxylatkopf ist wasserfreundlich, der lange Rest fettfreundlich. In einer Mizelle zeigen die Köpfe ins Wasser.",
      rule: "Aus jeder Estergruppe entsteht ein Fettsäuresalz. Das Gegenion stammt aus der Lauge.",
      question: "Welches Produkt passt?",
      abuOnly: true,
      cases: [
        [
          "Stearat mit Natrium",
          "Na⁺",
          "Kernseife",
          "Das Natriumsalz bildet eine eher feste Seife.",
          "Ein festes Waschstück enthält Natriumsalze langkettiger Säuren.",
        ],
        [
          "Stearat mit Kalium",
          "K⁺",
          "Schmierseife",
          "Kaliumsalze ergeben typischerweise weichere Seifen.",
          "Bei der Fettspaltung wird ausschließlich Kalilauge eingesetzt. Gesucht ist der waschaktive Anteil.",
        ],
        [
          "Abgespaltenes Alkoholgerüst",
          "drei OH",
          "Glycerin",
          "Das Gerüst des Triesters erhält seine drei OH-Gruppen zurück.",
          "Gesucht ist das ungeladene dreiwertige Nebenprodukt der Verseifung.",
        ],
      ],
    },
    {
      id: "spaltung",
      title: "Warum die Verseifung abläuft",
      why: "Was verhindert die direkte Rückreaktion?",
      explanation:
        "Hydroxid greift das Carbonyl-C des Esters an, das π-Paar wandert zum O. Im tetraedrischen Zwischenprodukt bildet sich die Carbonylbindung zurück und ein Alkoholat geht ab. Es entzieht der entstehenden Carbonsäure ein Proton. Das mesomeriestabilisierte Carboxylat ist ein schwaches Elektrophil.",
      example:
        "Ethylacetat + Hydroxid → Acetat + Ethanol. Das verbrauchte Hydroxid erscheint in der Bilanz. Bei saurer Hydrolyse wird der Katalysator regeneriert. Essigsäure und Ethanol können wieder verestern.",
      rule: "Die abschließende Säure-Base-Reaktion macht die basische Spaltung praktisch irreversibel.",
      question: "Welchen Schritt erkennst du?",
      abuOnly: true,
      cases: [
        [
          "OH⁻ bindet am Carbonyl-C",
          "Addition",
          "nukleophiler Angriff",
          "Ein freies Elektronenpaar knüpft eine C–O-Bindung.",
          "Die Umgebung des Ester-C wechselt von trigonal-planar zu tetraedrisch.",
        ],
        [
          "Alkoholat geht ab",
          "Eliminierung",
          "Rückbildung von C=O",
          "Ein Elektronenpaar am O bildet die π-Bindung erneut.",
          "Aus dem tetraedrischen Zwischenprodukt wird die Alkoxygruppe abgespalten.",
        ],
        [
          "Carboxylat entsteht",
          "Protonentransfer",
          "Deprotonierung",
          "Das Alkoholat übernimmt das saure Proton.",
          "Die gebildete Säure gibt ein Proton an die abgespaltene Base ab.",
        ],
      ],
    },
    {
      id: "tenside",
      title: "Seifen im Härtetest",
      why: "Warum lässt die Waschkraft in hartem Wasser nach?",
      explanation:
        "Amphiphile Tenside besetzen Grenzflächen und senken die Grenzflächenspannung. Seifenanionen reagieren mit Wasser schwach basisch. Calciumionen binden je zwei Seifenanionen zu schwer löslicher Kalkseife. Säure protoniert die Köpfe. Viele synthetische Sulfonate bleiben unter diesen Bedingungen wirksam.",
      example:
        "Vergleiche bei gleicher Temperatur und gleichem Fettfleck Seife und Alkylbenzolsulfonat in weichem und hartem Wasser. Werte Restfleck und Niederschlag getrennt aus. Schaumhöhe allein misst keine Reinigungsleistung.",
      rule: "Prüfe, ob die hydrophile Kopfgruppe geladen und in Lösung bleibt.",
      question: "Welche Veränderung dominiert bei der Seife?",
      abuOnly: true,
      cases: [
        [
          "Calciumreiches Wasser",
          "Ca²⁺",
          "Kalkseifenbildung",
          "Ein zweiwertiges Kation bindet zwei Carboxylate im schwer löslichen Salz.",
          "Nach Zugabe von Calciumionen fallen Flocken aus.",
        ],
        [
          "Stark saures Wasser",
          "H₃O⁺",
          "freie Fettsäure",
          "Durch Protonierung verliert der Kopf seine Ladung.",
          "Bei sehr niedrigem pH bildet sich eine ungeladene langkettige Säure.",
        ],
        [
          "Weiches Wasser ohne Säure",
          "H₂O",
          "schwach alkalische Lösung",
          "Carboxylat nimmt von Wasser Protonen auf und es entstehen Hydroxidionen.",
          "Eine carbonatfreie reine Natriumseife erhöht in destilliertem Wasser den pH.",
        ],
      ],
    },
    {
      id: "waschmittel",
      title: "Waschmittel gezielt auswählen",
      why: "Was braucht ein Waschgang wirklich?",
      explanation:
        "Tenside lösen Fett, Gerüststoffe binden Härteionen, Enzyme spalten passende Schmutzstoffe. Bleichmittel oxidieren Farbstoffe, optische Aufheller wandeln UV-Licht in sichtbares Licht um. Farbübertragungsinhibitoren binden gelöste Farbstoffe, Vergrauungsinhibitoren halten Schmutz in Schwebe und Schaumregulatoren begrenzen Schaum.",
      example:
        "Für bunte Baumwolle mit Eiweißflecken wählst du ein geeignetes Colorwaschmittel mit Protease. Beachte Pflegezeichen, Wasserhärte und Dosierung. Überdosierung belastet das Abwasser, unnötig hohe Temperaturen kosten Energie.",
      rule: "Wähle die Funktion passend zu Faser, Fleck und Wasserhärte.",
      question: "Welcher Zusatz ist gefragt?",
      abuOnly: true,
      cases: [
        [
          "Protein spalten",
          "Eiweiß",
          "Protease",
          "Sie hydrolysiert Peptidbindungen.",
          "Ein getrockneter Eifleck soll enzymatisch entfernt werden.",
        ],
        [
          "Calcium binden",
          "Härte",
          "Gerüststoff",
          "Weniger freie Härteionen stören die Tenside.",
          "Die Maschine arbeitet mit sehr hartem Wasser und braucht Enthärtung.",
        ],
        [
          "Farbstoff oxidieren",
          "Oxidation",
          "Bleichmittel",
          "Oxidation kann das farbgebende Elektronensystem verändern.",
          "Ein farbiger Teefleck auf bleichfester Weißwäsche soll chemisch entfärbt werden.",
        ],
      ],
    },
    {
      id: "emulsion",
      title: "Emulgatoren an der Grenzfläche",
      why: "Wie bleiben kleine Tröpfchen getrennt?",
      explanation:
        "In einer Emulsion ist eine Flüssigkeit als Tröpfchen in einer zweiten verteilt. Emulgatoren richten ihren polaren Teil zum Wasser und den unpolaren zum Öl. Sie senken die Grenzflächenspannung. Eine Hülle kann das Zusammenfließen durch räumliche oder elektrische Abstoßung bremsen.",
      example:
        "In Mayonnaise liegen Öltröpfchen in einer wässrigen Phase. In Margarine sind meist Wassertröpfchen im Fett verteilt. Auch eine fettreiche Hautcreme kann Wasser einschließen. Entscheidend ist die durchgehende Phase.",
      rule: "Bestimme zuerst die äußere Phase. Zu ihr zeigt der passende Teil des Emulgators.",
      question: "Wie sieht die Grenzfläche aus?",
      abuOnly: true,
      cases: [
        [
          "Öl in Wasser",
          "O/W",
          "Köpfe außen",
          "Die polaren Köpfe berühren die wässrige Umgebung.",
          "Mayonnaise enthält fein verteiltes Öl in einer durchgehenden Wasserphase.",
        ],
        [
          "Wasser in Öl",
          "W/O",
          "Schwänze außen",
          "Die unpolaren Reste ragen in das umgebende Fett.",
          "Eine Schutzcreme enthält einzelne Wassertröpfchen im Öl.",
        ],
        [
          "Ohne Emulgator",
          "keine Hülle",
          "Tröpfchen verschmelzen leichter",
          "Eine stabilisierende Grenzschicht fehlt.",
          "Nach dem Schütteln trennen sich reines Öl und Wasser rasch wieder.",
        ],
      ],
    },
  ],
);
