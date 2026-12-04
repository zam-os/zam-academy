import { EPA_GEOMETRIES, FORMAL_CHARGE_SPECIES, formalCharge } from "../chemistry/model";
import { makeLab } from "../lab/definitions";
import type { Lesson } from "../model/types";
import { DIAGRAMS } from "./diagrams";
import { cases, cc, lesson, numberField, signed, withSlips } from "./helpers";

const id = "molekuele";

export const LESSONS_4A: Lesson[] = [
  lesson(id, 1, {
    id: "orbitalmodell-valenzstrich",
    title: "Einfaches Orbitalmodell und Valenzstrichschreibweise",
    subtitle: "Orbitale als Elektronenwolken und Darstellung der Valenzelektronen von Atomen und Ionen",
    bindings: { NTG: 4 },
    why: "Wie erklären Chemiker, warum genau vier Wasserstoffatome an ein Kohlenstoffatom binden, aber nur zwei an Sauerstoff? Das einfache Orbitalmodell ordnet die Valenzelektronen räumlich in Paare und Einzelgänger.",
    html: "<p>Im <strong>einfachen Orbitalmodell</strong> stellen wir uns Elektronen nicht als winzige Kügelchen auf festen Bahnen vor, sondern als räumliche Aufenthaltsbereiche – sogenannte <strong>Orbitale</strong> (anschaulich wie Elektronenwolken). Jedes Orbital bietet Platz für höchstens <strong>zwei Elektronen</strong>.</p><p>In der 1. Energiestufe gibt es nur <strong>1 Orbital</strong> (Platz für maximal 2 e⁻ bei H und He). Auf der äußersten Energiestufe der 2. und 3. Periode stehen <strong>4 Valenzorbitale</strong> zur Verfügung (zusammen maximal 8 Valenzelektronen). Bei der Besetzung gilt eine einfache Regel: Zuerst wird jedes der 4 Valenzorbitale <strong>einzeln besetzt</strong>; erst ab dem 5. Valenzelektron bilden sich <strong>Elektronenpaare</strong> (doppelt besetzte Orbitale).</p><p>In der <strong>Valenzstrichschreibweise</strong> zeichnest du jedes einzeln besetzte Orbital als <strong>Punkt</strong> (Bindungselektron) und jedes doppelt besetzte Orbital als <strong>Strich</strong> (freies Elektronenpaar). Bei Atom-Ionen ergänzt du die abgegebenen oder aufgenommenen Elektronen und notierst die Ionenladung (z. B. Chlorid-Ion Cl⁻ mit vier Strichen um Cl und Ladung −).</p><div class=\"example\"><strong>Beispiel:</strong> Stickstoff (5. Hauptgruppe → 5 Valenzelektronen): 1 doppelt besetztes Orbital (1 Strich) und 3 einfach besetzte Orbitale (3 Punkte). Sauerstoff (6 Valenzelektronen): 2 Striche und 2 Punkte.</div>",
    diagram: DIAGRAMS["orbitalmodell-valenzstrich"],
    rule: "Ein Orbital fasst max. 2 Elektronen · Die 4 Valenzorbitale erst einzeln besetzen (Punkte), ab dem 5. Elektron paaren (Striche) · Atom-Ionen zeigen vollständiges Oktett bzw. leere Valenzorbitale mit Ladung",
    terms: [
      ["Orbital", "Aufenthaltsraum (Elektronenwolke) für max. 2 e⁻", "1. Stufe: 1 Orbital · 2./3. Stufe: 4 Valenzorbitale"],
      ["Punkt vs. Strich", "Punkt = 1 ungepaartes e⁻ · Strich = Elektronenpaar", "Basis der Valenzstrichformeln"],
      ["Atom-Ionen", "z. B. Na⁺ (keine Außenelektronen) · Cl⁻ (4 Striche, −)", "Ladungszahl stets angeben"],
    ],
    quiz: [
      "Wie viele ungepaarte Elektronen (Punkte) und freie Elektronenpaare (Striche) besitzt ein neutrales Schwefelatom (6. Hauptgruppe) in der Valenzstrichschreibweise?",
      "2 ungepaarte Elektronen (Punkte) und 2 Elektronenpaare (Striche).",
      "6 ungepaarte Elektronen und 0 Striche.",
      "4 ungepaarte Elektronen und 1 Strich.",
      "Die 6 Valenzelektronen verteilen sich auf die 4 Valenzorbitale zuerst einzeln (4) und paaren dann zweimal → 2 Paare und 2 Einzel-Elektronen.",
    ],
    lab: makeLab("orbital-valenzstrich"),
    exercises: [
      cases(
        "orbital-zaehlen",
        [
          cc(
            "Wie viele Valenzelektronen stehen bei Elementen der 2. und 3. Periode für die 4 Valenzorbitale maximal zur Verfügung?",
            "8 Valenzelektronen (4 Orbitale × 2 Elektronen)",
            ["4 Valenzelektronen", "2 Valenzelektronen"],
            "Jedes der vier Valenzorbitale nimmt bis zu zwei Elektronen auf.",
            "Multipliziere 4 Valenzorbitale mit der Höchstbesetzung je Orbital!",
          ),
          cc(
            "Wie viele Punkte und Striche zeichnet man um ein Fluoratom (7. Hauptgruppe)?",
            "3 Striche (Elektronenpaare) und 1 Punkt (ungepaartes Elektron)",
            ["1 Strich und 5 Punkte", "4 Striche und 0 Punkte"],
            "Bei 7 Valenzelektronen werden 3 der 4 Orbitale doppelt und 1 einfach besetzt.",
            "Verteile 7 Elektronen auf 4 Orbitale!",
          ),
        ],
        [
          cc(
            "Wie sieht das Sulfid-Ion S²⁻ in der Valenzstrichschreibweise aus?",
            "Schwefelsymbol umgeben von 4 Elektronenpaar-Strichen und der Ladung 2−",
            ["Schwefelsymbol mit 2 Punkten und Ladung 2+", "Schwefelsymbol ohne Striche mit Ladung 2−"],
            "S (6 Valenzelektronen) nimmt 2 e⁻ auf und hat dann 8 Valenzelektronen = 4 Paare.",
            "Wie viele Valenzelektronen besitzt S²⁻ insgesamt?",
          ),
          cc(
            "Warum hat Kohlenstoff in der Valenzstrichschreibweise genau 4 Punkte (ungepaarte Elektronen) und keinen Strich?",
            "Kohlenstoff besitzt 4 Valenzelektronen; diese besetzen alle 4 Valenzorbitale genau einzeln.",
            ["Weil Kohlenstoff 2 freie Paare hat.", "Weil Kohlenstoff nur 2 Orbitale besitzt."],
            "Nach der Einzelbesetzungsregel paaren sich Elektronen erst ab dem 5. Valenzelektron.",
            "Wie viele Valenzelektronen hat die 4. Hauptgruppe?",
          ),
        ],
      ),
      cases(
        "orbital-verstehen",
        [
          cc(
            "Was stellt ein Orbital im einfachen Orbitalmodell dar?",
            "Einen räumlichen Aufenthaltsraum (Elektronenwolke) für maximal zwei Elektronen",
            ["Eine flache Kreisbahn wie eine Planetenbahn", "Einen massiven Atomkern"],
            "Elektronen bewegen sich nicht auf starren Kreisen, sondern füllen räumliche Wolken.",
            "Wie beschreibt man den Aufenthaltsort im Orbitalmodell?",
          ),
          cc(
            "Wie viele Orbitale besitzt ein Wasserstoffatom auf der 1. Energiestufe?",
            "Genau 1 Orbital (mit 1 Elektron besetzt)",
            ["4 Valenzorbitale", "8 Orbitale"],
            "Die 1. Energiestufe besteht nur aus einem einzigen Orbital.",
            "Wie viele Elektronen fasst die 1. Stufe maximal?",
          ),
        ],
        [
          cc(
            "Warum gibt man beim Chlorid-Ion Cl⁻ vier Striche um das Cl-Symbol an, beim Natrium-Ion Na⁺ aber null Valenzelektronen-Striche auf der 3. Stufe?",
            "Cl⁻ hat seine 3. Stufe auf 8 Valenzelektronen aufgefüllt; Na⁺ hat sein einziges 3.-Stufen-Elektron abgegeben (die volle 2. Stufe liegt darunter).",
            ["Weil Natrium gar keine Elektronen mehr hat.", "Weil Cl⁻ nur 4 Elektronen besitzt."],
            "In der Valenzstrichschreibweise betrachtet man jeweils die besetzte Valenzschale des Ausgangsatoms.",
            "Was passiert mit dem Valenzelektron von Na bei der Bildung von Na⁺?",
          ),
          cc(
            "Welche gemeinsame Valenzstrichstruktur haben die Teilchen F⁻, Ne und O²⁻?",
            "Alle drei besitzen 8 Valenzelektronen als 4 Striche (Edelgaskonfiguration).",
            ["Keine, weil sie alle eine andere Elektronenzahl haben.", "Sie haben je 2 Punkte und 3 Striche."],
            "F (7+1=8), Ne (8) und O (6+2=8) haben alle vier besetzte Valenzorbitale.",
            "Zähle die Valenzelektronen aller drei Teilchen!",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 2, {
    id: "elektronenpaarbindung-mo",
    title: "Elektronenpaarbindung und Molekülorbital-Schema von H₂",
    subtitle: "Orbitalüberlagerung, Kräftegleichgewicht, bindendes vs. antibindendes Molekülorbital",
    bindings: { NTG: 4 },
    why: "Zwei Wasserstoffatome verbinden sich sofort zu H₂, zwei Heliumatome dagegen niemals zu He₂. Das einfache Molekülorbital-Schema liefert den entscheidenden Grund.",
    html: "<p>Nähern sich zwei Nichtmetallatome wie Wasserstoff an, überlagern (überlappen) sich ihre Atomorbitale. Im <strong>Kräftegleichgewicht</strong> halten sich die Anziehung zwischen den positiven Atomkernen und der gemeinsamen Elektronenwolke sowie die Abstoßung zwischen den gleich geladenen Kernen exakt die Waage – beim H₂‑Molekül beim Kernabstand <strong>r = 74 pm</strong> (<strong>Elektronenpaarbindung</strong> / Atombindung).</p><p>Durch die Überlagerung zweier Atomorbitale entstehen zwei neue <strong>Molekülorbitale (MO)</strong>:</p><ul><li>Das <strong>bindende Molekülorbital (σ)</strong> liegt energetisch <strong>tiefer</strong> als die einzelnen Atomorbitale; die Elektronendichte zwischen den Kernen wirkt wie ein elektrostatischer Klebstoff.</li><li>Das <strong>antibindende Molekülorbital (σ*)</strong> liegt energetisch <strong>höher</strong>; zwischen den Kernen befindet sich kaum Elektronendichte.</li></ul><p>Beim <strong>Wasserstoff-Molekül (H₂)</strong> stehen insgesamt 2 Elektronen zur Verfügung: Beide besetzen das energiearme bindende σ‑MO → Energie wird frei (<strong>Bindungsenergie 436 kJ/mol</strong>), das Molekül ist stabil. Bei zwei Helium-Atomen (4 Elektronen) müssten 2 Elektronen ins σ‑MO und 2 ins antibindende σ*‑MO – kein Netto-Energiegewinn, He₂ entsteht nicht.</p><div class=\"example\"><strong>Beispiel:</strong> Schiebt man zwei H‑Kerne näher als 74 pm zusammen, überwiegt die Kern‑Kern‑Abstoßung und die Energie steigt steil an. Zieht man sie auseinander, muss die Bindungsenergie von 436 kJ/mol aufgewendet werden.</div>",
    diagram: DIAGRAMS["elektronenpaarbindung-mo"],
    rule: "Überlagerung zweier Atomorbitale → bindendes (energieärmeres) σ‑MO + antibindendes (energiereicheres) σ*‑MO · H₂ besetzt nur das bindende MO und gewinnt Bindungsenergie",
    terms: [
      ["Bindendes MO (σ)", "energetisch tiefer als Atomorbitale", "Elektronendichte zwischen den Kernen erhöht"],
      ["Antibindendes MO (σ*)", "energetisch höher als Atomorbitale", "Besetzung schwächt bzw. verhindert Bindung"],
      ["Bindungsenergie (H₂)", "436 kJ/mol bei r = 74 pm", "Kräftegleichgewicht zwischen Anziehung und Abstoßung"],
    ],
    quiz: [
      "Warum entsteht aus zwei Wasserstoffatomen das stabile Molekül H₂, aus zwei Heliumatomen aber kein He₂?",
      "Bei H₂ besetzen beide Elektronen das tiefere bindende σ-MO; bei He₂ müssten auch zwei Elektronen das höhere antibindende σ*-MO besetzen.",
      "Heliumatome haben gar keine Elektronen in der Hülle.",
      "Helium ist zu schwer für eine Elektronenpaarbindung.",
      "Die Besetzung des antibindenden Molekülorbitals hebt den stabilisierenden Effekt des bindenden Orbitals auf.",
    ],
    lab: makeLab("mo-wasserstoff"),
    exercises: [
      cases(
        "mo-verstehen",
        [
          cc(
            "Welcher Zustand herrscht im Minimum der H₂‑Potentialkurve bei r = 74 pm?",
            "Anziehungskräfte und Abstoßungskräfte befinden sich im Gleichgewicht (geringste Energie).",
            ["Die Kerne berühren sich direkt bei Abstand 0 pm.", "Es gibt keinerlei Anziehung zwischen Kernen und Elektronen."],
            "Genau im Energieminimum kompensieren sich Anziehung und Abstoßung.",
            "Wo liegt der stabile Bindungsabstand in der Potentialkurve?",
          ),
          cc(
            "Wie verteilen sich die 2 Valenzelektronen eines H₂-Moleküls im Molekülorbital-Schema?",
            "Beide Elektronen besetzen gemeinsam das energieärmere bindende MO (σ); das antibindende MO bleibt unbesetzt.",
            ["Ein Elektron im bindenden, eines im antibindenden MO.", "Beide im antibindenden MO."],
            "Nach dem Prinzip des kleinsten Zwangs bzw. der geringsten Energie wird zuerst das tiefe MO mit 2 e⁻ gefüllt.",
            "Wie viele Elektronen passen in ein einzelnes Molekülorbital?",
          ),
        ],
        [
          cc(
            "Was steigt stark an, wenn du im Labor-Diagramm zwei gebundene H‑Atome von 74 pm auf 45 pm zusammendrückst?",
            "Die elektrostatische Abstoßung zwischen den beiden positiv geladenen Atomkernen (und zwischen den Elektronen).",
            ["Die Bindungsenergie wird noch zehnmal stabiler.", "Die Atome verschmelzen bei Raumtemperatur zu Helium."],
            "Unterhalb des Gleichgewichtsabstands dominiert die Kern-Kern-Abstoßung.",
            "Welche Ladungen tragen die beiden Atomkerne?",
          ),
          cc(
            "Wie viel Energie muss man aufwenden, um 1 mol H₂-Bindungen im Gas vollständig zu spalten?",
            "Genau die Bindungsenergie von 436 kJ/mol.",
            ["0 kJ/mol", "−436 kJ/mol wird dabei frei"],
            "Bindungsspaltung ist immer endotherm und benötigt die Bindungsenergie.",
            "Ist das Spalten einer Bindung exotherm oder endotherm?",
          ),
        ],
      ),
      cases(
        "mo-kräfte",
        [
          cc(
            "Was hält zwei Nichtmetallatome bei einer Elektronenpaarbindung eigentlich zusammen?",
            "Die elektrostatische Anziehung beider positiven Atomkerne auf das gemeinsame bindende Elektronenpaar zwischen ihnen.",
            ["Magnetismus der Protonen.", "Ungleich geladene ganze Atome (Kation und Anion)."],
            "Die gemeinsame negative Elektronenwolke zwischen den Kernen zieht beide Kerne an.",
            "Welche Ladungen liegen im bindenden Raum zwischen den Kernen vor?",
          ),
          cc(
            "Warum bildet sich zwischen einem Fluor- und einem Wasserstoffatom eine Elektronenpaarbindung aus?",
            "Beide überlagern jeweils ein einfach besetztes Valenzorbital zu einem gemeinsamen bindenden Elektronenpaar.",
            ["Fluor gibt 7 Elektronen an Wasserstoff ab.", "Wasserstoff hat 4 freie Paare."],
            "Aus zwei einfach besetzten Atomorbitalen entsteht ein gemeinsam besetztes bindendes Elektronenpaar.",
            "Wie viele ungepaarte Elektronen steuert jedes Atom zu einer Einfachbindung bei?",
          ),
        ],
        [
          cc(
            "Könnte theoretisch ein H₂⁺-Ion (zwei Kerne + nur 1 Elektron) zumindest schwach zusammenhalten?",
            "Ja, das eine Elektron besetzt das bindende σ-MO (halbe Bindungsordnung), das antibindende σ* ist leer.",
            ["Nein, ein Elektron kann kein MO besetzen.", "Nein, dafür bräuchte man zwingend drei Elektronen."],
            "Solange mehr Elektronen im bindenden als im antibindenden MO sitzen, entsteht eine Nettobindung.",
            "Ist beim H₂⁺ überhaupt ein antibindendes Elektron vorhanden?",
          ),
          cc(
            "Welche Aussage beschreibt das antibindende Molekülorbital (σ*) treffend?",
            "Es liegt energetisch über den Ausgangsorbitalen und weist zwischen den Kernen eine elektronendichtearme Knotenebene auf.",
            ["Es zieht die Kerne besonders stark zusammen.", "Es kann gar keine Elektronen aufnehmen."],
            "Da zwischen den Kernen Elektronendichte fehlt, stoßen sich die Kerne stärker ab.",
            "Warum destabilisiert σ* das Molekül?",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 3, {
    id: "bindigkeit-valenzstrichformeln",
    title: "Bindigkeit, Mehrfachbindungen und Valenzstrichformeln",
    subtitle: "Aus der Edelgasregel Bindigkeit vorhersagen und Molekülformeln sicher zeichnen",
    bindings: { NTG: 4 },
    why: "Mit wenigen Regeln aus dem Periodensystem zeichnest du die genaue Verknüpfung ganzer Moleküle – inklusive Doppel- und Dreifachbindungen.",
    html: "<p>Die <strong>Bindigkeit</strong> gibt an, wie viele Elektronenpaarbindungen ein Atom in Molekülen normalerweise ausbildet. Mithilfe der <strong>Edelgasregel</strong> sagst du sie direkt aus dem gekürzten Periodensystem voraus: Sie entspricht der Zahl der fehlenden Elektronen bis zur Edelgaskonfiguration (bzw. den einfach besetzten Valenzorbitalen):</p><ul><li><strong>Wasserstoff (H):</strong> 1‑bindig (2 e⁻ wie Helium)</li><li><strong>Kohlenstoff (C, 4. HG):</strong> 4‑bindig (4 fehlende e⁻ bis 8)</li><li><strong>Stickstoff (N, 5. HG):</strong> 3‑bindig + 1 freies Elektronenpaar</li><li><strong>Sauerstoff (O, 6. HG):</strong> 2‑bindig + 2 freie Elektronenpaare</li><li><strong>Halogene (F, Cl, Br, I, 7. HG):</strong> 1‑bindig + 3 freie Elektronenpaare</li></ul><p>Stehen weniger Bindungspartner bereit als für Einfachbindungen nötig, teilen sich zwei Atome zwei Elektronenpaare (<strong>Doppelbindung</strong>, z. B. O=C=O oder C=C) oder drei Elektronenpaare (<strong>Dreifachbindung</strong>, z. B. |N≡N| oder H–C≡C–H). Achte am Ende stets darauf: Alle Nichtmetallatome der 2. Periode erreichen genau 8 Valenzelektronen (Oktett), Wasserstoff erreicht 2.</p><div class=\"example\"><strong>Beispiel:</strong> Kohlenstoffdioxid (CO₂): C ist 4‑bindig, jedes O ist 2‑bindig. Verbindet man C über zwei Doppelbindungen mit den beiden O‑Atomen (O=C=O) und ergänzt je 2 freie Elektronenpaare an jedem O, haben C und beide O exakt 8 Valenzelektronen.</div>",
    diagram: DIAGRAMS["bindigkeit-valenzstrichformeln"],
    rule: "Typische Bindigkeit: H, F, Cl = 1 · O, S = 2 · N, P = 3 · C, Si = 4 · Reichen Partner nicht für Einfachbindungen → Doppel- oder Dreifachbindung bilden",
    terms: [
      ["Bindigkeit", "8 − Hauptgruppennummer (H: 1)", "C = 4, N = 3, O = 2, F/Cl = 1"],
      ["Mehrfachbindung", "2 oder 3 gemeinsame Elektronenpaare", "z. B. O=C=O, C₂H₄, N₂"],
      ["Elektronenbilanz", "Summe aller bindenden + freien Paare = Summe Valenz‑e⁻ / 2", "Oktett für C, N, O, F prüfen"],
    ],
    quiz: [
      "Wie viele bindende und wie viele freie Elektronenpaare sitzen am Stickstoffatom im Ammoniak-Molekül (NH₃)?",
      "3 bindende Elektronenpaare (zu den drei H‑Atomen) und 1 freies Elektronenpaar am N‑Atom.",
      "4 bindende Elektronenpaare und 0 freie Paare.",
      "1 bindendes Paar und 3 freie Paare.",
      "Stickstoff hat 5 Valenzelektronen: 3 gehen Bindungen zu H ein, die übrigen 2 bilden ein freies Elektronenpaar.",
    ],
    lab: makeLab("lewis-labor"),
    exercises: [
      cases(
        "bindigkeit-bestimmen",
        [
          cc(
            "Welche Bindigkeit erwartet man nach der Edelgasregel für Sauerstoff (6. Hauptgruppe)?",
            "2‑bindig (mit 2 freien Elektronenpaaren)",
            ["4‑bindig", "6‑bindig"],
            "8 − 6 = 2 fehlende Elektronen bis zum Oktett → 2 Bindungen.",
            "Wie viele Elektronen fehlen Sauerstoff bis 8?",
          ),
          cc(
            "Wie viele Elektronenpaare teilen sich die beiden N‑Atome im Stickstoff-Molekül N₂?",
            "3 gemeinsame Elektronenpaare (Dreifachbindung |N≡N|)",
            ["1 Elektronenpaar", "2 Elektronenpaare"],
            "Jedes N hat 5 Valenzelektronen und braucht 3 Bindungen fürs Oktett → N≡N plus je 1 freies Paar.",
            "Wie hoch ist die Bindigkeit von Stickstoff?",
          ),
        ],
        [
          cc(
            "Stelle die Valenzstrichformel von Methanal (H₂CO) gedanklich auf. Welche Bindung liegt zwischen C und O vor?",
            "Eine C=O‑Doppelbindung; C hat außerdem zwei C–H‑Einfachbindungen und O zwei freie Paare.",
            ["Eine C–O‑Einfachbindung mit einem freien Paar am C.", "Eine Dreifachbindung C≡O."],
            "C (4‑bindig) braucht neben zwei H‑Atomen (je 1) noch zwei Bindungen zum O (2‑bindig).",
            "Wie viele Bindungsarme bleiben dem C nach 2 × H?",
          ),
          cc(
            "Ein Molekül besteht aus 1 Phosphoratom (5. HG) und 3 Chloratomen (7. HG). Wie lautet Formel und Bau der Valenzstrichformel?",
            "PCl₃: drei P–Cl‑Einfachbindungen, 1 freies Paar an P und je 3 freie Paare an jedem Cl.",
            ["PCl₃ mit einer Doppelbindung zwischen P und Cl.", "P₃Cl mit drei freien Paaren an P."],
            "P ist 3‑bindig, Cl ist 1‑bindig → genau drei Einfachbindungen erfüllen alle Oktette.",
            "Wie groß ist die Bindigkeit von P und von Cl?",
          ),
        ],
      ),
      cases(
        "lewis-oktett",
        [
          cc(
            "Wie viele Gesamtelektronen sind im Kohlenstoffdioxid-Molekül (CO₂) an Bindungen und freien Paaren beteiligt?",
            "16 Valenzelektronen (8 Elektronenpaare: 4 bindend, 4 frei)",
            ["8 Valenzelektronen", "22 Valenzelektronen"],
            "C (4) + 2 × O (2 × 6) = 16 Valenzelektronen = 8 Striche.",
            "Addiere die Valenzelektronen von 1 C und 2 O!",
          ),
          cc(
            "Welche Regel gilt für Wasserstoffatome in einer Valenzstrichformel?",
            "Wasserstoff erreicht die Helium-Konfiguration mit genau 2 Valenzelektronen (1 Bindungsstrich).",
            ["Wasserstoff braucht stets 8 Elektronen (4 Striche).", "Wasserstoff bildet immer Doppelbindungen."],
            "Die 1. Energiestufe von H ist bereits mit 2 Elektronen voll.",
            "Wie viele Elektronen hat das Edelgas der 1. Periode?",
          ),
        ],
        [
          cc(
            "In einem Schülerheft steht für Wasser H=O=H. Welcher Fehler steckt darin?",
            "H kann nur 1 Bindung eingehen (Helium-Konfiguration); mit zwei Doppelbindungen hätte H je 4 Elektronen und O sogar 4 freie Paare weniger.",
            ["Keiner, Wasser hat Doppelbindungen.", "O muss immer 4 Bindungen haben."],
            "Wasserstoff ist stets einbindig: H–O–H mit zwei freien Paaren an O.",
            "Wie viele Elektronen wären um jedes H bei einer Doppelbindung?",
          ),
          cc(
            "Warum tritt im Ethen-Molekül (C₂H₄) zwischen den C‑Atomen eine Doppelbindung auf?",
            "Jedes C trägt zwei H‑Atome und braucht noch zwei weitere Bindungen zum Nachbar‑C, um vierbindig zu sein.",
            ["Weil Wasserstoff zweibindig ist.", "Weil C im Ethen nur 6 Elektronen besitzt."],
            "4 − 2 = 2 → C=C‑Doppelbindung vervollständigt das Oktett an beiden C‑Atomen.",
            "Wie viele Bindungen braucht jedes C insgesamt?",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 4, {
    id: "formalladung-mesomerie",
    title: "Formalladungen und Mesomerie-Modell",
    subtitle: "Formalladungen (CO, NH₄⁺, OH⁻) berechnen und Mesomerie (CO₃²⁻, NO₃⁻, SO₂, O₃) deuten",
    bindings: { NTG: 4 },
    why: "Manche Ionen und Moleküle wie Kohlenstoffmonooxid oder das Nitrat-Ion verletzen die übliche Bindigkeit oder lassen sich mit einer einzigen Formel gar nicht richtig zeichnen. Formalladung und Mesomerie lösen beide Rätsel.",
    html: "<p>Die <strong>Formalladung (FL)</strong> prüft für jedes Atom in einer Valenzstrichformel, wie viele Valenzelektronen ihm rechnerisch gehören, wenn man alle Bindungselektronenpaare gleichmäßig halbiert:</p><p class=\"formula-line\"><strong>FL = Valenzelektronen (PSE) − freie Elektronen − Zahl der Bindungsstriche</strong></p><p>Die Summe aller Formalladungen ergibt immer die Gesamtladung des Teilchens: Bei <strong>Kohlenstoffmonooxid (|C≡O|)</strong> trägt C (4 − 2 − 3) = <strong>−1</strong> und O (6 − 2 − 3) = <strong>+1</strong> (Summe 0). Beim <strong>Ammonium-Ion (NH₄⁺)</strong> trägt N (5 − 0 − 4) = <strong>+1</strong>, beim <strong>Hydroxid-Ion (|O̲̲–H)⁻</strong> trägt O (6 − 6 − 1) = <strong>−1</strong>.</p><p>Für viele Teilchen wie das <strong>Carbonat-Ion (CO₃²⁻)</strong>, das <strong>Nitrat-Ion (NO₃⁻)</strong>, <strong>Schwefeldioxid (SO₂)</strong> oder <strong>Ozon (O₃)</strong> lassen sich mehrere gleichwertige Valenzstrichformeln zeichnen, die sich nur in der Lage der Elektronenpaare unterscheiden (<strong>mesomere Grenzstrukturen</strong>, verbunden durch einen <strong>Mesomeriepfeil ↔</strong>). In der Natur existiert keine der Einzelformeln allein: Die Elektronen sind über mehrere Atome verteilt (delokalisiert), alle entsprechenden Bindungen sind exakt gleich lang und stark.</p><div class=\"example\"><strong>Beispiel:</strong> Im Nitrat-Ion NO₃⁻ liegen eine N=O‑Doppelbindung und zwei N–O⁻‑Einfachbindungen in drei gleichwertigen Grenzstrukturen vor. Messungen zeigen: Alle drei N–O‑Bindungen sind identisch und liegen zwischen Einfach- und Doppelbindung.</div>",
    diagram: DIAGRAMS["formalladung-mesomerie"],
    rule: "Formalladung = Valenzelektronen − freie e⁻ − Bindungsstriche · Mesomere Grenzstrukturen (↔) beschreiben gemeinsam einen einzigen delokalisierten Zustand",
    terms: [
      ["Formalladung", "FL = V − E_frei − B", "Summe = Gesamtladung des Teilchens"],
      ["Wichtige Ionen/Moleküle", "CO (C: −1, O: +1) · NH₄⁺ (N: +1) · OH⁻ (O: −1)", "Oktettregel bleibt erfüllt"],
      ["Mesomerie (↔)", "mehrere Grenzstrukturen für ein Teilchen", "z. B. CO₃²⁻, NO₃⁻, SO₂, O₃"],
    ],
    quiz: [
      "Welchen Wert hat die Formalladung des Stickstoffatoms im Ammonium-Ion NH₄⁺ (4 N–H‑Bindungen, keine freien Elektronenpaare am N)?",
      "+1 (5 Valenzelektronen − 0 freie e⁻ − 4 Bindungsstriche)",
      "0 (da Stickstoff immer neutral ist)",
      "−1",
      "Stickstoff hat laut 5. Hauptgruppe 5 Valenzelektronen; im NH₄⁺ werden ihm rechnerisch 4 aus den Bindungen zugeordnet → 5 − 4 = +1.",
    ],
    lab: makeLab("mesomerie-formal"),
    exercises: [
      {
        id: "formalladung-rechnen",
        make(rng, level) {
          const pool = [
            { sp: FORMAL_CHARGE_SPECIES[0], atomIdx: 0, label: "C in |C≡O|" }, // -1
            { sp: FORMAL_CHARGE_SPECIES[0], atomIdx: 1, label: "O in |C≡O|" }, // +1
            { sp: FORMAL_CHARGE_SPECIES[1], atomIdx: 0, label: "N in NH₄⁺" }, // +1
            { sp: FORMAL_CHARGE_SPECIES[2], atomIdx: 0, label: "O in OH⁻" }, // -1
            { sp: FORMAL_CHARGE_SPECIES[3], atomIdx: 1, label: "doppelt gebundenes O in CO₃²⁻" }, // 0
            { sp: FORMAL_CHARGE_SPECIES[3], atomIdx: 2, label: "einfach gebundenes O in CO₃²⁻" }, // -1
          ];
          const pick = rng.pick(pool);
          const a = pick.sp.atoms[pick.atomIdx];
          const ans = formalCharge(a.valence, a.freeE, a.bonds);
          return {
            prompt:
              level === 1
                ? `Berechne die Formalladung für ${pick.label}: Das Atom bringt ${a.valence} Valenzelektronen mit, trägt ${a.freeE} freie Elektronen (${a.freeE / 2} freie Paare) und ${a.bonds} Bindungsstriche.`
                : `Im Teilchen ${pick.sp.name} (${pick.sp.formula}) betrachtest du ${pick.label} (${a.freeE / 2} freie Elektronenpaare, ${a.bonds} Bindungen). Bestimme seine Formalladung.`,
            given:
              level === 1
                ? [`Valenzelektronen V = ${a.valence}`, `freie Elektronen E_frei = ${a.freeE}`, `Bindungsstriche B = ${a.bonds}`]
                : [],
            formulaHint: "FL = Valenzelektronen − freie Elektronen − Bindungsstriche",
            fields: [
              withSlips(
                numberField("FL =", ans, "", 0),
                [a.valence - a.freeE / 2 - a.bonds, "Bei den freien Elektronen zählt jedes Elektron einzeln (2 pro Strich), nicht nur die Paare!"],
                [-ans, "Vorzeichen prüfen: V − (E_frei + B)."],
              ),
            ],
            steps: [
              `Formel: FL = V − E_frei − B`,
              `FL = ${a.valence} − ${a.freeE} − ${a.bonds}`,
              `<strong>${signed(ans)}</strong>`,
            ],
          };
        },
      },
      cases(
        "mesomerie-verstaendnis",
        [
          cc(
            "Was bedeutet der Doppelpfeil ↔ zwischen zwei Grenzstrukturen des Ozon-Moleküls (O₃)?",
            "Beide Formeln beschreiben gemeinsam ein einziges Molekül, dessen Bindungselektronen über alle drei O‑Atome delokalisiert sind.",
            ["Ozon klappt millionenfach pro Sekunde zwischen zwei verschiedenen Molekülen hin und her.", "Es handelt sich um eine chemische Gleichgewichtsreaktion."],
            "Mesomerie ist kein Hin- und Herspringen, sondern eine Modellbeschreibung eines einheitlichen Zustands.",
            "Verändert der Mesomeriepfeil die Lage der Atomkerne?",
          ),
          cc(
            "Welche Aussage zu den drei N–O‑Bindungen im Nitrat-Ion (NO₃⁻) stimmt?",
            "Alle drei N–O‑Bindungen sind exakt gleich lang und liegen energetisch zwischen Einfach- und Doppelbindung.",
            ["Eine Bindung ist dauerhaft kürzer als die anderen beiden.", "Alle drei Bindungen sind echte Dreifachbindungen."],
            "Durch Delokalisation über drei äquivalente Grenzstrukturen sind alle Bindungen gleichwertig.",
            "Was folgt aus drei gleichwertigen Grenzstrukturen für die Bindungslängen?",
          ),
        ],
        [
          cc(
            "Warum ist beim Schwefeldioxid-Molekül (SO₂) neben der Struktur ohne Oktetterweiterung eine mesomere Darstellung nötig?",
            "Mit einer Doppel- und einer Einfachbindung entstehen zwei gleichwertige Grenzstrukturen; in Wirklichkeit sind beide S–O‑Bindungen gleich.",
            ["Weil Schwefel in SO₂ zwei verschiedene Kerne hat.", "Weil SO₂ kein Molekül, sondern ein Salz ist."],
            "Ohne Mesomerie würden fälschlich ungleiche Bindungen vorhergesagt.",
            "Wie viele gleichwertige Grenzstrukturen zeigt SO₂ mit einer S=O‑ und einer S–O‑Bindung?",
          ),
          cc(
            "Ein Schüler zeichnet für CO eine Doppelbindung C=O ohne Formalladungen (je 2 freie Paare). Was ist daran problematisch?",
            "Kohlenstoff hat dann nur 6 Valenzelektronen (Oktettlücke); erst |C≡O| mit −1 am C und +1 am O erfüllt für beide das Oktett.",
            ["Nichts, C=O erfüllt bereits die Edelgasregel für C.", "Sauerstoff darf höchstens 1 Paar haben."],
            "Die Oktettregel hat Vorrang; die Dreifachbindung |C≡O| erklärt auch experimentell die extrem hohe Bindungsstärke.",
            "Zähle die Elektronen um C in O=C versus |C≡O|!",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 5, {
    id: "epa-molekuelbau",
    title: "Elektronenpaarabstoßungsmodell (EPA) und Bindungswinkel",
    subtitle: "Räumlichen Bau von Molekülen und Bindungswinkel aus Elektronenpaaren ableiten",
    bindings: { NTG: 4 },
    profil: true,
    why: "Ob ein Molekül flach oder räumlich gewinkelt gebaut ist, entscheidet später über seinen Geruch, seine Löslichkeit und seine Siedetemperatur – selbst Wasser verdankt seine Besonderheiten seinem 104,5°-Winkel.",
    html: "<p>Das <strong>Elektronenpaarabstoßungsmodell (EPA)</strong> erklärt den dreidimensionalen Bau von Molekülen aus einer einfachen elektrostatischen Idee: Alle Elektronenwolken rund um das Zentralatom (bindende Bereiche und freie Elektronenpaare) sind negativ geladen und nehmen den <strong>größtmöglichen räumlichen Abstand</strong> zueinander ein.</p><p>Wichtig: Eine <strong>Doppel- oder Dreifachbindung zählt im EPA‑Modell als nur ein einziger bindender Bereich</strong> (eine Richtung)! Daraus ergeben sich folgende Grundformen und Bindungswinkel:</p><ul><li><strong>2 Bereiche</strong> (z. B. CO₂, Ethin): <strong>linear, 180°</strong>.</li><li><strong>3 Bereiche</strong> (z. B. Methanal H₂CO, Ethen): alle 3 bindend → <strong>trigonal-planar, 120°</strong>; mit 1 freien Paar (SO₂, O₃): <strong>gewinkelt, ~118°</strong>.</li><li><strong>4 Bereiche:</strong> 4 bindend (CH₄, NH₄⁺) → <strong>tetraedrisch, 109,5°</strong>; 3 bindend + 1 freies Paar (NH₃) → <strong>trigonal-pyramidal, 107°</strong>; 2 bindend + 2 freie Paare (H₂O) → <strong>gewinkelt, 104,5°</strong>.</li></ul><p><em>Warum verkleinert jedes freie Elektronenpaar den Winkel etwas?</em> Ein freies Paar gehört nur zu einem Atomkern, breitet sich seitlich stärker aus und drückt die Bindungen zusammen.</p><div class=\"example\"><strong>Beispiel:</strong> Im Wasser-Molekül (H₂O) umgeben Sauerstoff zwei H‑Bindungen und zwei freie Elektronenpaare → 4 Bereiche (tetraedrische Grundanordnung). Die zwei freien Paare drücken den H–O–H‑Winkel von 109,5° auf 104,5° zusammen.</div>",
    diagram: DIAGRAMS["epa-molekuelbau"],
    rule: "Bindende Bereiche (Mehrfachbindung = 1 Bereich!) + freie Elektronenpaare stoßen sich maximal ab · Freie Paare brauchen mehr Raum und verkleinern Bindungswinkel",
    terms: [
      ["2 & 3 Bereiche", "2 → linear (180°) · 3 → trigonal-planar (120°)", "z. B. CO₂ (180°), H₂CO (120°), SO₂ (~118° gewinkelt)"],
      ["4 Bereiche (Tetraeder)", "4 bindend → 109,5° · 3+1 → 107° · 2+2 → 104,5°", "CH₄ tetraedrisch · NH₃ pyramidal · H₂O gewinkelt"],
      ["Freie Elektronenpaare", "beanspruchen mehr Raum als bindende Paare", "drücken Bindungswinkel leicht zusammen"],
    ],
    quiz: [
      "Ammoniak (NH₃) besitzt am Stickstoff 3 bindende und 1 freies Elektronenpaar. Welche räumliche Struktur und welchen Winkel hat NH₃?",
      "Trigonal-pyramidal mit einem Bindungswinkel von etwa 107°.",
      "Linear mit 180°.",
      "Trigonal-planar (völlig flach) mit 120°.",
      "Die 4 Elektronengruppen ordnen sich tetraedrisch an; wegen 1 freien Elektronenpaars sitzen die drei H‑Atome als Pyramide bei ~107°.",
    ],
    lab: makeLab("epa-geometrie"),
    exercises: [
      {
        id: "epa-winkel-finden",
        make(rng, level) {
          const pick = rng.pick(EPA_GEOMETRIES);
          if (level === 1) {
            return {
              prompt: `Ein Zentralatom hat ${pick.bondingGroups} bindende Elektronengruppen und ${pick.lonePairs} freie Elektronenpaare (Beispiel: ${pick.example}). Welcher typische Bindungswinkel (in Grad) liegt vor?`,
              given: [
                `Bindungspartner: ${pick.bondingGroups}`,
                `Freie Paare: ${pick.lonePairs}`,
                `Molekülform: ${pick.molecularShape}`,
              ],
              formulaHint: "2 Gruppen: 180° · 3 Gruppen: 120° (118° mit freiem Paar) · 4 Gruppen: 109,5° / 107° / 104,5°",
              fields: [
                withSlips(
                  numberField("Winkel =", pick.angleDeg, "°", pick.angleDeg % 1 === 0 ? 0 : 1),
                  [109.5, "Bei freien Elektronenpaaren sinkt der Tetraederwinkel unter 109,5°!"],
                  [120, "Prüfe die Gesamtzahl der Elektronengruppen (bindend + frei)!"],
                ),
              ],
              steps: [
                `Gesamtzahl der Elektronengruppen: ${pick.bondingGroups} + ${pick.lonePairs} = ${pick.totalGroups}.`,
                `Grundanordnung: ${pick.electronGeometry}; Form: ${pick.molecularShape}.`,
                `<strong>${String(pick.angleDeg).replace(".", ",")}°</strong>`,
              ],
            };
          }
          return {
            prompt: `Leite für ${pick.example} (${pick.bondingGroups} bindende Gruppen, ${pick.lonePairs} freie Paare am Zentralatom) die Gesamtzahl der abstoßenden Elektronengruppen und den typischen Bindungswinkel ab.`,
            given: [],
            fields: [
              withSlips(
                numberField("Gruppen =", pick.totalGroups, "", 0),
                [pick.bondingGroups, "Vergiss die freien Elektronenpaare am Zentralatom nicht!"],
              ),
              withSlips(
                numberField("Winkel =", pick.angleDeg, "°", pick.angleDeg % 1 === 0 ? 0 : 1),
                [90, "Elektronenpaare nutzen alle 3 Raumdimensionen statt 90° in der Ebene!"],
              ),
            ],
            steps: [
              `Bindende Bereiche + freie Paare = ${pick.totalGroups} (${pick.electronGeometry}).`,
              `Durch ${pick.lonePairs} freie Paare ergibt sich ${pick.molecularShape} mit ca. ${String(pick.angleDeg).replace(".", ",")}°.`,
              `<strong>${pick.totalGroups} Gruppen, ${String(pick.angleDeg).replace(".", ",")}°</strong>`,
            ],
          };
        },
      },
      cases(
        "epa-geometrie-waehlen",
        [
          cc(
            "Warum ist das Kohlenstoffdioxid-Molekül (O=C=O) linear statt wie Wasser gewinkelt?",
            "Kohlenstoff in CO₂ hat nur 2 bindende Bereiche und keine freien Elektronenpaare; Sauerstoff in H₂O hat 2 freie Paare.",
            ["Weil Sauerstoffatome sich im CO₂ anziehen.", "Weil Doppelbindungen keinen Platz brauchen."],
            "Doppelbindungen zählen als je 1 Richtung → 2 Bereiche stehen sich bei 180° gegenüber.",
            "Wie viele freie Paare sitzen am C in CO₂ vs. am O in H₂O?",
          ),
          cc(
            "Welcher Bindungswinkel verkleinert sich gegenüber dem idealen Tetraederwinkel (109,5°) am stärksten?",
            "Wasser (H₂O: 104,5° wegen zweier freier Elektronenpaare)",
            ["Methan (CH₄)", "Ammoniak (NH₃)"],
            "Zwei freie Paare beanspruchen zusammen noch mehr Raum als ein freies Paar.",
            "Welches Molekül hat am Zentralatom zwei freie Paare?",
          ),
        ],
        [
          cc(
            "Wie ordnen sich die Bindungen rund um ein Kohlenstoffatom in einem Ethen-Molekül (H₂C=CH₂) räumlich an?",
            "Trigonal-planar mit Bindungswinkeln nahe 120° (die Doppelbindung zählt als ein Bereich).",
            ["Tetraedrisch mit 109,5°", "Linear mit 180°"],
            "Jedes C in Ethen hat 3 Bindungspartner (2 × H, 1 × C) und kein freies Paar → 3 Bereiche = 120°.",
            "Wie viele Bindungspartner (Richtungen) sitzen an einem Ethen-C‑Atom?",
          ),
          cc(
            "Das Ammonium-Ion (NH₄⁺) entsteht, wenn NH₃ ein H⁺‑Ion aufnimmt. Wie verändert sich dabei die Geometrie am N?",
            "Aus trigonal-pyramidal (107°) wird ein regelmäßiger Tetraeder (109,5°), da aus dem freien Paar ein 4. bindendes wird.",
            ["Es wird flach wie ein Dreieck (120°).", "Der Winkel sinkt auf 104,5°."],
            "Alle 4 Bereiche sind nun gleichwertige N–H‑Bindungen.",
            "Wie viele freie Paare bleiben am N im NH₄⁺?",
          ),
        ],
      ),
    ],
  }),
];
