import { stage } from "./workshop";
import { STAGE_ICONS } from "./stage-icons";
export const KETTEN = stage(
  4,
  "ketten",
  "Natürliche und synthetische Makromoleküle",
  "Von Aminosäuren bis zu Funktionswerkstoffen",
  STAGE_ICONS.bindung,
  "#9333ea",
  [
    {
      id: "aminosaeuren",
      title: "Aminocarbonsäuren und Seitenketten",
      why: "Wie liest du Eigenschaften aus dem Rest R ab?",
      advanced: false,
      explanation:
        "Nummeriere ab dem Carboxyl-C. Bei einer 2-Aminocarbonsäure trägt C2 die Aminogruppe. In Wasser liegt häufig ein Zwitter-Ion mit NH₃⁺ und COO⁻ vor. Starke Ionenanziehung erklärt hohe Schmelz- oder Zersetzungstemperaturen. Der Rest beeinflusst Hydratation und Ladung.",
      example:
        "CH₃–CH(NH₂)–COOH hat drei C-Atome und heißt 2-Aminopropansäure (Alanin). Ersetze am Rest ein H durch OH und du erhältst die polare Seitenkette von Serin.",
      rule: "Betrachte den Rest getrennt vom gemeinsamen Grundgerüst.",
      question: "Wie verhält sich der Rest nahe pH 7?",
      cases: [
        [
          "Alanin",
          "–CH₃",
          "unpolar",
          "Der Kohlenwasserstoffrest besitzt keine stark polare Gruppe.",
          "Der Rest besteht nur aus einer kurzen Alkylkette.",
        ],
        [
          "Serin",
          "–CH₂OH",
          "polar und ungeladen",
          "Die OH-Gruppe bildet Wasserstoffbrücken mit Wasser.",
          "Eine Hydroxymethylgruppe erhöht die Hydratation ohne zusätzliche Ionenladung.",
        ],
        [
          "Aspartat",
          "–CH₂COO⁻",
          "negativ geladen",
          "Eine weitere Carboxygruppe ist bei diesem pH überwiegend deprotoniert.",
          "Die Seitenkette hat ihr Carboxylproton bereits abgegeben.",
        ],
      ],
    },
    {
      id: "fischer",
      title: "Chiralität in der Fischer-Projektion",
      why: "Wie unterscheidest du Spiegelbilder einer Aminosäure?",
      advanced: true,
      explanation:
        "Vier verschiedene Substituenten an einem tetraedrischen C machen es zum stereogenen Zentrum. Beim Alanin gibt es genau eines. Zeichne in der Fischer-Projektion COOH oben und den Rest unten. Senkrechte Bindungen zeigen nach hinten, waagerechte nach vorn.",
      example:
        "Für L-2-Aminopropansäure steht NH₂ links, H rechts und CH₃ unten. Spiegelung vertauscht links und rechts. Die Enantiomere lassen sich durch Drehen im Raum nicht zur Deckung bringen.",
      rule: "L und D bezeichnen hier die Konfiguration, nicht den Drehsinn von Licht.",
      question: "Welcher Fall liegt bei COOH oben und Rest unten vor?",
      cases: [
        [
          "NH₂ links",
          "L",
          "L-Alanin",
          "Am C2 steht die Aminogruppe links und CH₃ unten.",
          "Das Spiegelbild von D-Alanin wird in Standardorientierung gezeichnet.",
        ],
        [
          "NH₂ rechts",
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
      id: "elektrophorese",
      title: "Ladung und Elektrophorese",
      why: "Warum kann dieselbe Aminosäure in beide Richtungen wandern?",
      advanced: false,
      explanation:
        "Säure protoniert die Carboxylatgruppe des Glycin-Zwitter-Ions, Base entzieht der Ammoniumgruppe ein Proton. Am isoelektrischen Punkt pI ist die mittlere Nettoladung null. Im elektrischen Feld bestimmt ihr Vorzeichen die Wanderungsrichtung.",
      example:
        "Plane eine gemeinsame Startlinie mit Referenzen. Halte Puffer, Spannung und Laufzeit gleich. Bei pH 5 wandert eine Probe mit pI 6 zur Kathode, eine mit pI 3 zur Anode. Die Strecke hängt auch von der Reibung ab.",
      rule: "Unter dem pI ist die mittlere Ladung positiv, darüber negativ.",
      question: "Wo liegt die Bande im idealisierten Feld?",
      cases: [
        [
          "pH unter pI",
          "+",
          "an der Kathodenseite",
          "Protonierung erhöht die mittlere Ladung. Der Minuspol zieht Kationen an.",
          "Der Puffer hat pH 4, die Probe pI 6.",
        ],
        [
          "pH gleich pI",
          "±",
          "am Start",
          "Die positiven und negativen Beiträge gleichen sich im Mittel aus.",
          "Der Laufpuffer entspricht genau dem isoelektrischen Punkt.",
        ],
        [
          "pH über pI",
          "−",
          "an der Anodenseite",
          "Deprotonierung senkt die mittlere Ladung. Der Pluspol zieht Anionen an.",
          "Eine Probe mit pI 5 wird bei pH 8 getrennt.",
        ],
      ],
    },
    {
      id: "nachweise",
      title: "Drei Farbreaktionen im Vergleich",
      why: "Beweist eine violette Probe schon ein Protein?",
      advanced: false,
      explanation:
        "Vergleiche bei jedem Test Probe, bekannte Positivkontrolle und Blindwert. Ninhydrin zeigt viele freie Aminogruppen an. Die Biuret-Reaktion beruht auf der Komplexbildung von Kupfer(II) mit mehreren Peptidbindungen. Die Xanthoprotein-Reaktion erfasst leicht nitrierbare aromatische Reste.",
      example:
        "Glycin reagiert violett mit Ninhydrin, bleibt aber im Biuret-Test negativ. Ein Tripeptid besitzt zwei Peptidbindungen und kann die Biuret-Probe positiv machen. Eine negative Gelbfärbung schließt Proteine ohne passende Aromaten nicht aus.",
      rule: "Erst Reagenz und Kontrollprobe machen eine Farbe aussagekräftig.",
      question: "Welcher Test nutzt das genannte Prinzip?",
      cases: [
        [
          "Freies Glycin",
          "Aminogruppe",
          "Ninhydrin",
          "Eine freie primäre Aminogruppe ermöglicht die typische blauviolette Reaktion.",
          "Auf einem Chromatogramm sollen freie α-Aminosäuren sichtbar werden.",
        ],
        [
          "Peptidkomplex",
          "Cu²⁺",
          "Biuret",
          "Mehrere Peptidgruppen koordinieren Kupfer im alkalischen Milieu.",
          "Ein violetter Kupferkomplex zeigt im Eiweißextrakt Peptidbindungen an.",
        ],
        [
          "Aromat nitriert",
          "Ar–NO₂",
          "Xanthoprotein",
          "Der aromatische Ring etwa von Tyrosin liefert ein gelbes Nitroderivat.",
          "Ein tyrosinreiches Protein färbt sich durch Einführung einer Nitrogruppe gelb.",
        ],
      ],
    },
    {
      id: "peptid",
      title: "Peptidbindung und Faltung",
      why: "Wieso kann eine flexible Kette lokal starr sein?",
      advanced: false,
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
          "Eine Kette",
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
      id: "enzyme",
      title: "Enzymwirkung und Denaturierung",
      why: "Warum hilft mehr Substrat manchmal kaum noch?",
      advanced: false,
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
      id: "proteinwahl",
      title: "Proteine als Nahrung und Werkzeug",
      why: "Wie vergleichst du Proteinquellen fair?",
      advanced: false,
      explanation:
        "Globuläre Proteine haben oft eine hydrophile Oberfläche, Faserproteine wie Keratin bilden belastbare, wenig lösliche Strukturen. In der Biotechnologie übernehmen Enzyme gezielte Umsetzungen, etwa Lactase die Spaltung von Milchzucker. Für Nahrung zählen zusätzlich Aminosäuremuster und Verdaulichkeit.",
      example:
        "Vergleiche Hülsenfrüchte und Milchprodukte pro gleicher nutzbarer Proteinmenge. 200 g mit 10 g Protein je 100 g liefern ebenso 20 g wie 100 g mit 20 g. Prüfe bei Herstellerdaten Systemgrenze, Urheber und unabhängige Gegenquelle.",
      rule: "Lege die Bezugsgröße fest und begründe, wie du Umwelt, Preis und Tierwohl gewichtest.",
      question: "Welche Perspektive prüfst du unmittelbar?",
      cases: [
        [
          "Flächenbedarf",
          "m²",
          "ökologisch",
          "Nutzfläche je Proteinportion macht Ressourcenbedarf vergleichbar.",
          "Eine Studie vergleicht den Wasserverbrauch pro 20 g nutzbarem Protein.",
        ],
        [
          "Portionspreis",
          "Euro",
          "ökonomisch",
          "Kosten je gleichwertiger Portion beeinflussen die Bezahlbarkeit.",
          "Eine Mensa kalkuliert den Einkauf für 500 gleichwertige Mahlzeiten.",
        ],
        [
          "Tierhaltung",
          "Tierwohl",
          "ethisch",
          "Die Bewertung von Haltungsbedingungen setzt Wertmaßstäbe voraus.",
          "Der Schulrat diskutiert, welches Tierleid er für vertretbar hält.",
        ],
      ],
    },
    {
      id: "netze",
      title: "Vernetzung und Wärme",
      why: "Warum lässt sich eine Flasche umformen, eine Steckdose aus Duroplast aber nicht?",
      advanced: false,
      explanation:
        "Unvernetzte Ketten können bei ausreichender Wärme aneinander vorbeigleiten. Zwischenmolekulare Kräfte und Kristallinität beeinflussen das Erweichen. Weite Netzmaschen erlauben Streckung mit Rückstellung, enge Maschen verhindern Fließen. Beim starken Erhitzen zersetzen sich kovalente Netze.",
      example:
        "Für eine elastische Dichtung wählst du ein weitmaschiges Netz. Ein eng vernetzter Griff bleibt formstabil, lässt sich aber nicht erneut aufschmelzen.",
      rule: "Die Dichte dauerhafter Querverbindungen begrenzt die Beweglichkeit.",
      question: "Welche Werkstoffklasse passt?",
      cases: [
        [
          "Freie Ketten",
          "0 Brücken",
          "Thermoplast",
          "Ohne dauerhafte Vernetzung ist erneutes Schmelzverarbeiten möglich.",
          "Sortenreine Flaschen werden eingeschmolzen und neu geformt.",
        ],
        [
          "Weite Maschen",
          "wenige",
          "Elastomer",
          "Kettensegmente strecken sich und kehren nach Entlastung zurück.",
          "Ein Gummiband federt nach deutlicher Dehnung zurück und schmilzt nicht.",
        ],
        [
          "Enges Netz",
          "viele",
          "Duroplast",
          "Zahlreiche Brücken fixieren die harte Form bis zur Zersetzung.",
          "Ein harter Topfgriff aus Harz zersetzt sich ohne vorher zu fließen.",
        ],
      ],
    },
    {
      id: "radikale",
      title: "Radikalische Polymerisation",
      why: "Wie wächst aus Ethen eine lange Kette?",
      advanced: false,
      explanation:
        "Beim homolytischen Zerfall eines Initiators erhält jedes Fragment ein Elektron des Bindungspaars. Ein Radikal addiert an eine C=C-Bindung und erzeugt am zweiten C ein neues Radikal. Die wiederholte Addition verlängert die Kette, bis etwa zwei Kettenradikale kombinieren.",
      example:
        "R• + CH₂=CH₂ → R–CH₂–CH₂•. Jedes weitere Ethen liefert zwei C-Atome im Rückgrat. Bei Propen bleibt an jeder zweiten Position eine Methylgruppe. Verschiedene Monomere in einer Kette ergeben ein Copolymer.",
      rule: "Verfolge das ungepaarte Elektron. Beim Wachstum bleibt ein aktives Kettenende erhalten.",
      question: "Welcher Abschnitt ist gezeigt?",
      cases: [
        [
          "Initiatorzerfall",
          "R–R → 2 R•",
          "Start",
          "Durch Homolyse entstehen die ersten Radikale.",
          "Eine schwache Bindung spaltet sich in zwei reaktive Fragmente mit je einem ungepaarten Elektron.",
        ],
        [
          "Monomeranbau",
          "P• + M → PM•",
          "Wachstum",
          "Die π-Bindung öffnet sich und das aktive Ende wandert weiter.",
          "Eine aktive Polymerkette bindet ein weiteres Styrol und bleibt radikalisch.",
        ],
        [
          "Kombination",
          "P• + Q• → P–Q",
          "Abbruch",
          "Zwei ungepaarte Elektronen bilden ein gemeinsames Bindungspaar.",
          "Zwei wachsende Makroradikale verbinden sich zu einer inaktiven Kette.",
        ],
      ],
    },
    {
      id: "kondensation",
      title: "Polyester und Polyamide",
      why: "Wie erkennst du aus einer Faser die Ausgangsgruppen?",
      advanced: false,
      explanation:
        "Ein nukleophiles O oder N greift ein elektrophiles Carbonyl-C an. Nach Protonenübertragungen und Abspaltung etwa von Wasser entsteht eine Ester- oder Amidgruppe. Zwei funktionelle Gruppen pro Monomer ermöglichen lineare Ketten, drei oder mehr ermöglichen Verzweigung und Netzbildung.",
      example:
        "HOOC–R–COOH + HO–R′–OH → HOOC–R–COO–R′–OH + H₂O. Beide Enden können weiterreagieren. Bei PET stammen die Reste aus Terephthalsäure und Ethandiol. Ersetzt ein Diamin das Diol, entstehen Amidbindungen wie in Nylon.",
      rule: "Trenne die Bindung am Carbonyl-C gedanklich und ergänze OH und H für die Monomere.",
      question: "Welches Merkmal folgt aus der Monomerwahl?",
      cases: [
        [
          "Disäure + Diol",
          "–CO–O–",
          "Esterbrücken",
          "Das angreifende Alkohol-O verbindet die beiden Bausteine.",
          "In einer linearen Faser findest du Ethandiol und eine Dicarbonsäure als Hydrolyseprodukte.",
        ],
        [
          "Disäure + Diamin",
          "–CO–NH–",
          "Amidbrücken",
          "Der Amin-Stickstoff bleibt am Carbonyl-C gebunden.",
          "Bei der Hydrolyse einer Nylonprobe entstehen Diamin und Dicarbonsäure.",
        ],
        [
          "Dritte OH-Gruppe",
          "3 Arme",
          "Verzweigung möglich",
          "Drei reaktive Stellen können drei Kettenabschnitte verbinden.",
          "Glycerin ersetzt einen Teil des zweiwertigen Alkohols, welche zusätzliche Topologie ist möglich?",
        ],
      ],
    },
    {
      id: "polyaddition",
      title: "Polyaddition zu Polyurethan",
      why: "Warum fehlt Wasser in der Bilanz einer Urethanbildung?",
      advanced: true,
      explanation:
        "Das Alkohol-O greift das elektrophile C der Isocyanatgruppe –N=C=O an. Nach Protonenübertragung auf den Stickstoff entsteht –NH–CO–O–. Bei Diol und Diisocyanat wiederholt sich die Addition stufenweise. Sämtliche Atome bleiben im Produkt.",
      example:
        "R–N=C=O + HO–R′ → R–NH–CO–O–R′. Mit Polyolen höherer Funktionalität werden Netzwerke für Beschichtungen möglich. Flexible Kettenabschnitte beeinflussen die Elastizität.",
      rule: "Unterscheide den stufenweisen Anbau ohne Abspaltung von der Polykondensation und dem radikalischen Kettenwachstum.",
      question: "Welcher Weg passt zum Befund?",
      cases: [
        [
          "NCO und OH",
          "+ ROH",
          "Polyaddition",
          "Eine Urethanbindung entsteht ohne kleines Nebenprodukt.",
          "Ein Diisocyanat reagiert mit einem Diol, beide Massen bleiben vollständig gebunden.",
        ],
        [
          "COOH und OH",
          "− H₂O",
          "Polykondensation",
          "Beim Aufbau der Esterbindung wird ein kleines Molekül frei.",
          "Je neuer Esterbrücke zweier Bausteine entsteht ein Wassermolekül.",
        ],
        [
          "Vinyl und Radikal",
          "C=C → C–C",
          "radikalische Polymerisation",
          "Ein aktives Kettenende addiert fortlaufend Alkene.",
          "Ein Peroxid startet die Kettenreaktion von Styrol.",
        ],
      ],
    },
    {
      id: "spezial",
      title: "Silikone und leitfähige Polymere",
      why: "Warum kann ein Polymer Wasser abweisen und ein anderes Strom leiten?",
      advanced: false,
      explanation:
        "Hydrolyse von Dimethyldichlorsilan liefert Silanolgruppen. Zwei Si–OH kondensieren unter Wasserabgabe zur Si–O–Si-Brücke. Das flexible anorganische Rückgrat trägt unpolare Methylreste. Eine solche Beschichtung kann auf nanoskaliger Rauheit Luft einschließen und Benetzung vermindern.",
      example:
        "Auf silikonisierter Oberfläche perlt ein Tropfen ab. Bei Polyacetylen hingegen ermöglicht die Folge konjugierter Doppelbindungen delokalisierte Zustände. Erst viele bewegliche Ladungsträger, etwa durch Dotierung, sorgen für hohe Leitfähigkeit.",
      rule: "Oberflächengruppen steuern Benetzung, bewegliche Ladungen den Stromtransport.",
      question: "Was bewirkt die genannte Veränderung?",
      cases: [
        [
          "Silanole verbinden",
          "Si–O–Si",
          "Kettenaufbau",
          "Zwei Silanolenden bilden durch Kondensation eine Sauerstoffbrücke.",
          "Ein Silikonöl entsteht unter Wasserabspaltung aus bifunktionellen Silanolen.",
        ],
        [
          "Methylreste außen",
          "–CH₃",
          "Hydrophobierung",
          "Die unpolare Außenschicht wechselwirkt schwach mit Wasser.",
          "Ein Tropfen bildet auf einer beschichteten Textilfaser einen hohen Kontaktwinkel.",
        ],
        [
          "π-System dotiert",
          "π + Ladung",
          "bessere Leitfähigkeit",
          "Dotieren schafft bewegliche Ladungsträger entlang konjugierter Abschnitte.",
          "Eine Folie aus Polyacetylen transportiert nach teilweiser Oxidation mehr Strom.",
        ],
      ],
    },
    {
      id: "oled",
      title: "Leuchtende Schichten in der OLED",
      why: "Warum braucht ein leuchtendes Pixel zwei Kontakte?",
      advanced: true,
      explanation:
        "Ein Kontakt führt Elektronen zu, am anderen entstehen Elektronenlücken. Organische Schichten transportieren beide Ladungsträger zur Leuchtzone. Bei ihrer Begegnung kann ein angeregter Zustand entstehen. Beim strahlenden Übergang wird ein Photon frei.",
      example:
        "Ein blauer Emitter gibt energiereichere Photonen ab als ein roter. Leitfähige Polymere erlauben leichte, flexible Schichten, haben gegenüber Metallleitungen aber oft höhere Widerstände und sind empfindlich gegenüber Sauerstoff und Feuchte.",
      rule: "Transport bringt Ladungen zusammen. Die Energie des strahlenden Übergangs bestimmt die Lichtfarbe.",
      question: "Welche Funktion erfüllt der beschriebene Schritt?",
      cases: [
        [
          "Am Kontakt",
          "e⁻ hinein",
          "Injektion",
          "Die Grenzfläche führt Ladungsträger in die organische Schicht ein.",
          "Ein Elektron wechselt aus der Kathode ins organische Material.",
        ],
        [
          "Im Film",
          "e⁻ → ← ⁺",
          "Transport",
          "Ladungsträger wandern durch Schichten zur aktiven Zone.",
          "Elektronenlücken bewegen sich vom Kontakt zur Leuchtschicht.",
        ],
        [
          "Licht entsteht",
          "ΔE → hν",
          "Emission",
          "Der angeregte Zustand gibt Energie als Photon ab.",
          "Der Emitter kehrt strahlend in einen energieärmeren Zustand zurück.",
        ],
      ],
    },
    {
      id: "kreislauf",
      title: "Kunststoff im Kreislauf",
      why: "Wann lohnt sich die Rückgewinnung eines Werkstoffs?",
      advanced: false,
      explanation:
        "Werkstoffliches Recycling erhält Polymerketten weitgehend. Rohstoffliche Verfahren zerlegen sie zu nutzbaren Bausteinen, brauchen aber Energie. Verbrennen liefert Wärme und zerstört das Material. Prüfe zuerst Vermeidung und Mehrweg. Biobasiert beschreibt die Herkunft, biologische Abbaubarkeit hängt von Struktur und Bedingungen ab.",
      example:
        "Vergleiche eine Mehrwegbox und eine Einwegfolie pro geschützter Mahlzeit. Berücksichtige Umläufe, Waschen, Transport, Lebensmittelverluste, Sortierkosten und die Herkunft der Daten. Nachwachsende Rohstoffe beanspruchen Fläche, fossile endliche Ressourcen.",
      rule: "Verfolge die Materie über den gesamten Lebensweg und prüfe Herstellerangaben anhand unabhängiger Bilanzen.",
      question: "Wie wird der Abfall hier verwertet?",
      cases: [
        [
          "Einschmelzen",
          "Kette bleibt",
          "werkstofflich",
          "Das Polymer wird erneut geformt und bleibt Werkstoff.",
          "Aus sortierten PET-Flakes werden durch Schmelzspinnen Fasern.",
        ],
        [
          "Zerlegung",
          "Bausteine",
          "rohstofflich",
          "Die Spaltung liefert chemische Ausgangsstoffe für neue Produkte.",
          "Ein Betrieb gewinnt aus Polyester wieder Monomere.",
        ],
        [
          "Verbrennen",
          "Wärme",
          "thermisch",
          "Die chemische Energie wird genutzt, das Polymer geht verloren.",
          "Ein Heizwerk ersetzt einen Teil des Brennstoffs durch nicht trennbare Restfolien.",
        ],
      ],
    },
  ],
);
