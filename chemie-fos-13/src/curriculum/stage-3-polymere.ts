import { stage } from "./workshop";
import { STAGE_ICONS } from "./stage-icons";

export const POLYMERE = stage(
  3,
  "polymere",
  "Polymere",
  "Ketten entwerfen und Werkstoffe auswählen",
  STAGE_ICONS.kohlenwasserstoffe,
  "#8652c0",
  [
    {
      id: "netze",
      title: "Vernetzung und Wärme",
      why: "Warum lässt sich eine Flasche umformen, eine Steckdose aus Duroplast aber nicht?",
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
      explanation:
        "Beim homolytischen Zerfall eines Initiators erhält jedes Fragment ein Elektron des Bindungspaars. Ein Radikal addiert an eine C=C-Bindung und erzeugt am zweiten C ein neues Radikal. Die wiederholte Addition verlängert die Kette, bis etwa zwei Kettenradikale kombinieren.",
      example:
        "R• + CH₂=CH₂ → R–CH₂–CH₂•. Jedes weitere Ethen liefert zwei C-Atome im Rückgrat. Die Repetiereinheit lautet –CH₂–CH₂–. Bei Styrol ergibt sich –CH₂–CH(C₆H₅)–. Verschiedene Monomere in einer Kette ergeben ein Copolymer.",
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
      explanation:
        "Ein nukleophiles O oder N greift ein elektrophiles Carbonyl-C an. Nach Protonenübertragungen und Abspaltung etwa von Wasser entsteht eine Ester- oder Amidgruppe. Zwei funktionelle Gruppen pro Monomer ermöglichen lineare Ketten, drei oder mehr ermöglichen Verzweigung und Netzbildung.",
      example:
        "HOOC–R–COOH + HO–R′–OH → HOOC–R–COO–R′–OH + H₂O. Beide Enden können weiterreagieren. Bei PET stammen die Reste aus Terephthalsäure und Ethandiol. Ersetzt ein Diamin das Diol, entstehen Amidbindungen wie in Nylon. Für einen Schritt gilt R–COOH + H₂N–R′ → R–CO–NH–R′ + H₂O.",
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
          "Glycerin ersetzt einen Teil des zweiwertigen Alkohols. Betrachte die zusätzliche Bindungsstelle.",
        ],
      ],
    },
    {
      id: "polyaddition",
      title: "Polyaddition zu Polyurethan",
      why: "Warum fehlt Wasser in der Bilanz einer Urethanbildung?",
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
      id: "fasern",
      title: "Fasern und Rohstoffquellen",
      why: "Welche Gemeinsamkeit haben Nylon und Seide?",
      explanation:
        "Wolle und Seide bestehen aus Proteinen mit Amidbindungen. Baumwolle besteht aus Cellulose. Nylon ist ein synthetisches Polyamid, PET ein Polyester. Fossiles Erdöl liefert endliche Rohstoffe. Pflanzen liefern erneuerbare Bausteine, beanspruchen aber Boden und Wasser.",
      example:
        "Ein leichter Verbund aus Carbonfasern und Harz kann Metall ersetzen. Das Harz verbindet die Fasern, die Zugkräfte aufnehmen. Der Gewichtsvorteil im Betrieb steht Aufwand bei Herstellung und Trennung gegenüber. Auch ein Klebstoff kann durch Vernetzung aushärten.",
      rule: "Trenne die Herkunft der Bausteine von der Bindungsart in der Faser.",
      question: "Welche Bindung verknüpft die Bausteine?",
      cases: [
        [
          "Nylon",
          "Polyamid",
          "Amidbindung",
          "Das Rückgrat enthält Carbonylgruppen direkt neben Stickstoff.",
          "Eine Seidenfaser wird in Aminosäuren zerlegt. Welche Bindung wurde gespalten?",
        ],
        [
          "PET",
          "Polyester",
          "Esterbindung",
          "Alkohol und Carbonsäure bilden hier eine sauerstoffhaltige Brücke.",
          "Eine synthetische Textilfaser liefert bei vollständiger Hydrolyse Ethandiol und Terephthalsäure.",
        ],
        [
          "Baumwolle",
          "Cellulose",
          "glykosidische Bindung",
          "Glucoseeinheiten bilden das Polysaccharid.",
          "Eine Naturfaser besteht aus β-1,4-verknüpften Glucosebausteinen.",
        ],
      ],
    },
    {
      id: "staerkefolie",
      title: "Stärkefolie und Celluloseacetat",
      why: "Was verändert ein Weichmacher?",
      explanation:
        "Beim Verkleistern von Stärke werden Ketten beweglicher. Beim Trocknen entsteht ein Film. Glycerin bildet Wasserstoffbrücken zu den Ketten und erleichtert ihr Gleiten. Bei Celluloseacetat sind dagegen OH-Gruppen chemisch zu Estern umgesetzt. Cellophan besteht aus regenerierter Cellulose.",
      example:
        "Vergleiche im Unterricht gleich dicke Stärkefolien mit und ohne Weichmacher bei gleicher Feuchtigkeit. Iod-Kaliumiodid bildet mit Amylose eine blau gefärbte Einlagerungsverbindung. Prüfe mit bekannter Stärke und einer Blindprobe, ob der Nachweis funktioniert.",
      rule: "Unterscheide eine geänderte Kettenbeweglichkeit von einer neuen kovalenten Bindung.",
      question: "Was erklärt den Befund?",
      abuOnly: true,
      cases: [
        [
          "Blaufärbung mit Iod",
          "Helix",
          "Einlagerung in Amylose",
          "Polyiodide lagern sich in helikale Bereiche ein.",
          "Der Film zeigt mit Iodlösung die gleiche dunkle Farbe wie die Stärkeprobe.",
        ],
        [
          "Biegsam mit Glycerin",
          "beweglich",
          "Weichmachereffekt",
          "Neue Kontakte zu Glycerin lockern direkte Kontakte der Ketten.",
          "Eine Folie mit Zusatz lässt sich leichter biegen, ihre Bausteine bleiben unverändert.",
        ],
        [
          "Acetylreste an Cellulose",
          "Ester",
          "chemische Modifikation",
          "Aus Hydroxygruppen entstehen Estergruppen.",
          "Ein Biopolymer trägt nach der Umsetzung neue kovalent gebundene Säurereste.",
        ],
      ],
    },
    {
      id: "pla",
      title: "Polymilchsäure aufbauen",
      why: "Wie kann ein einziger Monomertyp eine Kette bilden?",
      explanation:
        "Milchsäure trägt eine OH- und eine Carboxygruppe. Die OH-Gruppe eines Moleküls kann am Carbonyl-C eines zweiten angreifen. Formal entsteht je Esterbrücke ein Wassermolekül. Wasserentzug begünstigt längere Ketten. Im Schulversuch können auch kurze Oligomere entstehen.",
      example:
        "Zwei Moleküle HO–CH(CH₃)–COOH ergeben HO–CH(CH₃)–CO–O–CH(CH₃)–COOH und Wasser. Eine lineare Kette aus fünf Bausteinen enthält vier Estergruppen. Die Repetiereinheit ist –O–CH(CH₃)–CO–.",
      rule: "Für eine offene Kette aus n Milchsäuremolekülen entstehen n − 1 Esterbrücken.",
      question:
        "Wie viele Wassermoleküle entstehen bei direkter Kondensation zu einer offenen Kette?",
      abuOnly: true,
      cases: [
        [
          "Dimer",
          "2 Bausteine",
          "eins",
          "Eine Verknüpfung verbindet das Paar.",
          "Zwei Milchsäuremoleküle bilden zusammen einen einzigen Ester.",
        ],
        [
          "Trimer",
          "3 Bausteine",
          "zwei",
          "Das mittlere Molekül ist auf beiden Seiten verknüpft.",
          "Ein Dimer wird um ein Monomer verlängert. Zähle ab den freien Monomeren.",
        ],
        [
          "Hexamer",
          "6 Bausteine",
          "fünf",
          "Zwischen sechs Bausteinen liegen fünf Verbindungsstellen.",
          "Zwei Trimere werden verbunden. Zähle alle Abspaltungen seit den freien Monomeren.",
        ],
      ],
    },
    {
      id: "kreislauf",
      title: "Kunststoff im Kreislauf",
      why: "Wann lohnt sich die Rückgewinnung eines Werkstoffs?",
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
    {
      id: "silikone",
      title: "Silikone und ihr Rückgrat",
      why: "Warum bleibt eine Silikondichtung beweglich?",
      explanation:
        "Silikone tragen organische Reste an einem anorganischen Gerüst aus abwechselnd Si und O. Im Modell entstehen durch Hydrolyse geeigneter Silane Silanolgruppen. Zwei Si–OH-Gruppen kondensieren zu Si–O–Si und Wasser. Bifunktionelle Bausteine bilden Ketten, höherfunktionelle ermöglichen Netze.",
      example:
        "Die Einheit –Si(CH₃)₂–O– wiederholt sich in Polydimethylsiloxan. Bewegliche Bindungen und geringe Anziehung zwischen Methylgruppen erlauben flexible Ketten. Anders als bei Polyethylen besteht die Hauptkette aus zwei Elementsorten.",
      rule: "Seitenreste beeinflussen die Oberfläche, der Vernetzungsgrad bestimmt das Fließen mit.",
      question: "Welche Produktform passt zum Silikonmodell?",
      abuOnly: true,
      cases: [
        [
          "Kurze freie Ketten",
          "linear",
          "Öl",
          "Kurze bewegliche Ketten gleiten aneinander vorbei.",
          "Ein Schmierstoff fließt und hat keine festen Querverbindungen.",
        ],
        [
          "Weitmaschig vernetzt",
          "elastisch",
          "Gummi",
          "Wenige Brücken erlauben Dehnung und Rückstellung.",
          "Eine flexible Dichtung kehrt nach Belastung zurück.",
        ],
        [
          "Engmaschig vernetzt",
          "starr",
          "Hartes Harz",
          "Viele kovalente Brücken begrenzen die Verformung.",
          "Eine harte Beschichtung soll ihre Form auch bei Wärme behalten.",
        ],
      ],
    },
  ],
);
