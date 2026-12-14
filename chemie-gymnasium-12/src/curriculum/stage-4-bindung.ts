import { bindungsordnungGen } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { triDiagram } from "../lab/diagrams";
import type { Stage } from "../model/types";
import { cases, cc, lesson } from "./helpers";
import { STAGE_ICONS } from "./stage-icons";

const B = { gA: 4, eA: 4 } as const;

export const BINDUNG: Stage = {
  id: "bindung",
  stageNumber: 4,
  title: "Chemische Bindung",
  subtitle: "Welle-Teilchen-Dualismus, Orbitale, LCAO-Molekülorbitale, Hybridisierung und Stoffklassen",
  icon: "☍",
  iconSvg: STAGE_ICONS.bindung,
  accent: "#6d28d9",
  badgeTitle: "Orbital-Architekt",
  lehrplanLabel: "C12 LB 4 (gA · eA): Chemische Bindung",
  lb: 4,
  lessons: [
    lesson("bindung", 1, {
      id: "welle-teilchen-orbitale",
      title: "Welle-Teilchen-Dualismus, Unbestimmtheit und Orbitale",
      subtitle: "Doppelspaltexperiment · Heisenberg · Wellenfunktion ψ und |ψ|²",
      bindings: B,
      why: "Elektronen kreisen nicht auf festen Bohrschen Bahnen: Erst ihre Wellennatur erklärt die räumlichen Orbitale und damit die ganze Molekülgeometrie.",
      html: `<p>Schickt man einzelne Elektronen auf einen <strong>Doppelspalt</strong>, entsteht auf dem Schirm nach vielen Treffern ein <strong>Interferenzmuster</strong> aus Maxima und Minima – das typische Kennzeichen einer Welle. Misst man hingegen am Spalt den genauen Durchgangsort, verschwindet das Interferenzmuster sofort. Elektronen zeigen damit einen <strong>Welle-Teilchen-Dualismus</strong>.</p>
<p>Nach der <strong>Heisenbergschen Unbestimmtheitsrelation</strong> können Ort Δx und Impuls Δp eines Elektrons nicht gleichzeitig beliebig genau bestimmt sein (Δx · Δp ≥ h / 4π). Statt fester Kreisbahnen beschreibt man Elektronen durch <strong>Wellenfunktionen ψ</strong> als Lösungen der Schrödinger-Gleichung.</p>
<p>Das Vorzeichen von ψ charakterisiert die Phase der Elektronenwelle, während erst das Betragsquadrat <strong>|ψ|²</strong> die räumliche <strong>Aufenthaltswahrscheinlichkeitsdichte</strong> angibt. Ein <strong>Orbital</strong> ist meist die Grenzfläche, innerhalb derer ein Elektron mit z. B. 90 % Wahrscheinlichkeit angetroffen wird.</p>
<div class="example"><strong>Beispiel</strong><p>Die 1s-Wellenfunktion ψ(r) ist kugelsymmetrisch und überall gleichphasig ohne Knotenfläche. Ein 2p-Orbital besitzt dagegen eine Knotenebene durch den Kern (|ψ|² = 0) mit entgegengesetzten Wellenvorzeichen (+ / −) in den beiden Hantelkeulen.</p></div>
<div class="merke">Heisenbergs Unbestimmtheit verbietet feste Bahnen; |ψ|² gibt die Antreffwahrscheinlichkeit eines Elektrons im Orbital an.</div>`,
      diagram: triDiagram("Vom Doppelspalt zum Orbital", [
        ["Doppelspalt", "Welle & Teilchen", "Einzeltreffer summieren sich zu Interferenzstreifen.", "spectrum", "Interferenz", "ohne Spaltmessung"],
        ["Heisenberg", "Unbestimmtheitsrelation", "Ort und Impuls nicht zugleich beliebig scharf bestimmbar.", "box", "Δx · Δp ≥ h / 4π", "keine festen Bahnen"],
        ["Orbital |ψ|²", "Aufenthaltswahrscheinlichkeit", "Betragsquadrat der Wellenfunktion ergibt 90-%-Raumbereich.", "orbital", "Phase ψ (+ / −)", "Dichte |ψ|² ≥ 0"],
      ]),
      rule: "Welle-Teilchen-Dualismus und Heisenbergsche Unbestimmtheit führen zur Beschreibung durch Wellenfunktionen ψ; |ψ|² misst die Antreffwahrscheinlichkeit.",
      terms: [
        ["Wellenfunktion & Dichte", "ψ (Phase) → |ψ|² (Wahrscheinlichkeitsdichte)", "|ψ|² ist stets ≥ 0; Knotenebenen mit ψ = 0"],
        ["Orbital", "Raumbereich hoher Antreffwahrscheinlichkeit (meist 90 %)", "keine feste Bahnkurve"],
      ],
      quiz: [
        "Was gibt das Betragsquadrat |ψ|² der Wellenfunktion eines Elektrons an?",
        "Die Wahrscheinlichkeitsdichte, das Elektron an einem bestimmten Ort im Raum anzutreffen.",
        "Die exakte Umlaufbahn nach dem Bohrschen Schalenmodell.",
        "Die elektrische Ladungszahl des Atomkerns.",
        "Während ψ selbst positive oder negative Vorzeichen (Phasen) besitzt, beschreibt |ψ|² die reale räumliche Antreffwahrscheinlichkeit.",
      ],
      lab: makeLab("welle-teilchen-orbitale"),
      exercises: [
        cases(
          "c12-duality-1",
          [
            cc("Warum widerlegt die Heisenbergsche Unbestimmtheitsrelation feste Kreisbahnen für Elektronen?", "Auf einer festen Bahn müssten Ort und Geschwindigkeit (Impuls) zu jedem Zeitpunkt exakt festgelegt sein.", ["Weil Elektronen keine Masse besitzen.", "Weil Atomkerne nicht positiv geladen sind."], "Die Bedingung Δx · Δp ≥ h / (4π) schließt eine gleichzeitige Schärfe von Ort und Impuls prinzipiell aus.", "Welche beiden Größen verknüpft Heisenberg?"),
            cc("Was bedeutet eine Knotenebene in einem 2p-Orbital?", "Auf dieser Ebene durch den Atomkern gilt ψ = 0 und damit |ψ|² = 0 (Antreffwahrscheinlichkeit null).", ["Hier befindet sich das Elektron ständig.", "Dort liegen die Protonen in einer Reihe."], "An einem Knoten wechselt die Wellenfunktion ihr Vorzeichen und durchquert null.", "Welchen Wert hat |ψ|² bei einem Vorzeichenwechsel von ψ?"),
          ],
          [
            cc("Im Doppelspaltexperiment trifft immer nur ein einzelnes Elektron pro Sekunde am Schirm ein. Warum entsteht trotzdem ein Interferenzmuster?", "Jedes einzelne Elektron breitet sich als Wahrscheinlichkeitswelle durch beide Spalte aus und interferiert mit sich selbst.", ["Weil spätere Elektronen frühere im Schirm anstoßen.", "Weil Elektronen auf dem Flugweg zerfallen."], "Die Interferenz bleibt selbst bei Einzelelektronen-Durchgang erhalten, solange der Spalt nicht gemessen wird.", "Durch wie viele Spalte geht die Elektronenwelle?"),
            cc("Warum zeichnet man 3D-Orbitale meist als glatte Grenzflächen statt als unendlich ausgedehnte Wolke?", "Ab einer gewählten Wahrscheinlichkeitsschwelle (z. B. 90 %) schneidet man die räumliche Dichte ab, um die Form klar darzustellen.", ["Weil |ψ|² außerhalb exakt auf null springt.", "Weil Elektronen an der Grenzfläche abprallen."], "Die Wellenfunktion klingt exponentiell ab, wird aber erst im Unendlichen exakt null.", "Endet die Wahrscheinlichkeitsdichte hart an der gezeichneten Hülle?"),
          ],
        ),
        cases(
          "c12-duality-2",
          [
            cc("Wann verschwindet das Interferenzmuster beim Elektronen-Doppelspalt?", "Sobald ein Detektor genau misst, durch welchen der beiden Spalte das Elektron fliegt.", ["Wenn man das Licht im Raum ausschaltet.", "Wenn man mehr Elektronen losschickt."], "Eine genaue Ortsmessung am Spalt legt einen großen Impulsübertrag bzw. den Zustand auf einen Spalt fest.", "Was zerstört die Überlagerung zweier Wege?"),
            cc("Worin liegt der wesentliche Unterschied zwischen ψ und |ψ|²?", "ψ besitzt Vorzeichen (Phase +/−) für Überlagerungen, während |ψ|² als reelle Wahrscheinlichkeitsdichte immer ≥ 0 ist.", ["|ψ|² ist negativ und ψ ist immer null.", "Es gibt keinen Unterschied."], "Nur mit den Vorzeichen von ψ lassen sich konstruktive und destruktive Überlagerungen bei Bindungen erklären.", "Wofür braucht man die Vorzeichen (+ / −) von ψ?"),
          ],
          [
            cc("Weshalb löste die Wellenmechanik historisch das Bohrsche Atommodell ab?", "Bohr konnte Mehrelektronenatome, Feinstrukturen und räumliche Bindungswinkel nicht erklären.", ["Weil Bohr keine Kreisbahnen kannte.", "Weil Wasserstoff kein Linienspektrum besitzt."], "Bohrs Modell war ein halbklassischer Übergang, versagte aber schon bei Helium und kovalenten Molekülen.", "Bei welchen Atomen und Fragen versagte Bohrs Bahnmodell?"),
            cc("Warum steigt die Anzahl der Knotenflächen mit der Hauptquantenzahl n?", "Höhere stehende Elektronenwellen haben kürzere Wellenlängen bzw. mehr Schwingungsbäuche im gleichen Potential.", ["Weil der Kern schrumpft.", "Weil nur 1s-Elektronen Wellen sind."], "Wie bei schwingenden Saiten bedeuten höhere Eigenzustände mehr Knoten (n − 1 Gesamtknoten).", "Vergleiche eine 1D-Welle mit n = 1, 2, 3."),
          ],
        ),
      ],
    }),

    lesson("bindung", 2, {
      id: "molekuelorbitale-lcao",
      title: "Molekülorbitale durch Linearkombination (LCAO)",
      subtitle: "Orbitalerhalt · σ- und π-Überlagerung · bindende vs. antibindende MOs",
      bindings: B,
      why: "Wie zwei Atomwellen zusammenfinden oder sich auslöschen, entscheidet darüber, ob eine kovalente Bindung entsteht oder nicht.",
      html: `<p>Im <strong>LCAO-Modell</strong> (<em>Linear Combination of Atomic Orbitals</em>) nähern sich zwei Atome einander an, sodass ihre Atomorbitale überlappen. Beim Kombinieren gilt der <strong>Orbitalerhalt</strong>: Aus n Atomorbitalen gleicher Energie und passender Symmetrie entstehen stets genau n <strong>Molekülorbitale (MOs)</strong>.</p>
<ul>
<li><strong>Konstruktive Überlagerung (phasengleich, +/+):</strong> Die Elektronendichte zwischen den Kernen wächst stark an, schirmt die Kernabstoßung ab und senkt die Energie – es entsteht ein <strong>bindendes MO (σ oder π)</strong>.</li>
<li><strong>Destruktive Überlagerung (gegenphasig, +/−):</strong> Zwischen den Kernen liegt eine Knotenebene (|ψ|² = 0); die Energie steigt an – es entsteht ein <strong>antibindendes MO (σ* oder π*)</strong>.</li>
</ul>
<p>Man unterscheidet rotationssymmetrische <strong>σ-Molekülorbitale</strong> (entlang der Kernverbindungsachse, <em>end-on</em>-Überlappung z. B. s + s, s + p oder p + p) von <strong>π-Molekülorbitalen</strong> (seitliche <em>side-on</em>-Überlappung paralleler p-Orbitale mit Knotenebene in der Bindungsachse).</p>
<div class="example"><strong>Beispiel</strong><p>Aus zwei 1s-Orbitalen zweier H-Atome entstehen ein σ(1s)- und ein σ*(1s)-MO. Im H₂-Molekül besetzen beide Elektronen das tiefliegende σ(1s)-MO (BO = (2 − 0) ÷ 2 = 1). Bei He₂ müssten auch 2 Elektronen in σ*(1s) (BO = 0) – He₂ ist nicht stabil.</p></div>
<div class="merke">Aus 2 Atomorbitalen entstehen 1 bindendes und 1 antibindendes Molekülorbital; σ entsteht durch end-on-, π durch side-on-Überlappung.</div>`,
      diagram: triDiagram("LCAO-Prinzip: Aus Atomorbitalen werden MOs", [
        ["Konstruktiv", "σ-MO (bindend)", "Gleiche Phase verstärkt Dichte zwischen beiden Kernen.", "orbital", "ψ_A + ψ_B", "Energie sinkt ↓"],
        ["Destruktiv", "σ*-MO (antibindend)", "Gegensätzliche Phase erzeugt Knotenebene in der Mitte.", "box", "ψ_A − ψ_B", "Energie steigt ↑"],
        ["Symmetrie", "end-on vs. side-on", "Kopf-an-Kopf liefert σ, seitliches Überlappen liefert π.", "ring", "σ (Achse)", "π (parallel)"],
      ]),
      rule: "Orbitalerhalt: Aus 2 Atomorbitalen entstehen stets 1 bindendes MO (σ/π) und 1 antibindendes MO (σ*/π*); nur vergleichbare Energie und Symmetrie kombinieren.",
      terms: [
        ["Orbitalerhalt (LCAO)", "N(MOs) = N(kombinierte AOs)", "Hälfte bindend, Hälfte antibindend"],
        ["σ vs. π", "σ: end-on (rotationssymmetrisch) · π: side-on", "π-Überlappung schwächer als σ"],
      ],
      quiz: [
        "Welche Voraussetzung müssen zwei Atomorbitale erfüllen, damit sie wirksam zu einem Molekülorbital kombinieren können?",
        "Vergleichbare Energie, ausreichende räumliche Überlappung und passende Symmetrie.",
        "Sie müssen sich in weit entfernten Hauptschalen mit sehr großer Energiedifferenz befinden.",
        "Beide Atomorbitale müssen leer sein.",
        "Nur Orbitale ähnlicher Energie und passender Orientierung (z. B. s+s oder p_z+p_z) erzeugen messbare Aufspaltung in σ/σ*.",
      ],
      lab: makeLab("molekuelorbitale-lcao"),
      exercises: [
        cases(
          "c12-lcao-1",
          [
            cc("Wie viele Molekülorbitale entstehen insgesamt, wenn sich die sechs 2p-Atomorbitale zweier Atome der 2. Periode kombinieren?", "Genau 6 Molekülorbitale (σ(2p), zwei π(2p), zwei π*(2p) und σ*(2p)).", ["Genau 2 Molekülorbitale.", "Genau 12 Molekülorbitale."], "Der Orbitalerhalt verlangt, dass 3 + 3 = 6 Atomorbitale genau 6 Molekülorbitale bilden.", "Zähle die kombinierten AOs: 3 + 3."),
            cc("Welche Überlappung liefert ein π-Molekülorbital?", "Seitliche (side-on) Überlappung zweier parallel ausgerichteter p-Orbitale.", ["Frontal-axiale Überlappung zweier 1s-Orbitale.", "Überlappung eines 1s- mit einem senkrechten 2p-Orbital."], "Bei senkrechter Orientierung heben sich positive und negative Überlappung exakt auf (Nullüberlappung); erst parallele p-Orbitale bilden π.", "Wie stehen die beiden p-Orbitale bei einer π-Bindung zueinander?"),
          ],
          [
            cc("Warum kann zwischen zwei Atomen kein s-Orbital mit einem senkrecht zur Bindungsachse stehenden p_y-Orbital ein bindendes σ-MO bilden?", "Die positiven und negativen Überlappungsanteile sind exakt gleich groß und löschen einander symmetriebedingt aus.", ["Weil s-Orbitale keine Energie haben.", "Weil p-Orbitale nur in Edelgasen vorkommen."], "Die Symmetrie der beiden Orbitale entlang der Bindungsachse passt nicht zusammen.", "Skizziere ein Kugelsymmetrie-s-Orbital neben einem quer liegenden p-Orbital."),
            cc("Warum ist eine π-Bindung in der Regel schwächer (geringere Aufspaltung) als eine σ-Bindung?", "Die seitliche side-on-Überlappung der p-Orbitale ist räumlich weniger stark als die frontale end-on-Überlappung.", ["Weil π-Elektronen außerhalb des Atoms sitzen.", "Weil π-Orbitale antibindend sind."], "Stärkere Überlappung auf der Kernverbindungsachse ergibt größere Energieabsenkung bei σ.", "Vergleiche Überlappungsregion von end-on vs. side-on."),
          ],
        ),
        cases(
          "c12-lcao-2",
          [
            cc("Welche Auswirkung hat die Besetzung eines σ*-Molekülorbitals auf die Bindung?", "Sie hebt die Stabilisierung durch ein bindendes σ-MO ganz oder teilweise auf (destabilisierend).", ["Sie verdoppelt die Bindungsordnung.", "Sie senkt die Energie des Moleküls unter die getrennten Atome."], "Antibindende MOs besitzen eine Knotenebene zwischen den Kernen und wirken abstoßend.", "Wofür steht der Stern *?"),
            cc("Warum ist das Molekül-Ion He₂⁺ mit 3 Elektronen im Gegensatz zu He₂ existent?", "Es hat 2 Elektronen in σ(1s) und nur 1 Elektron in σ*(1s), also Bindungsordnung (2 − 1) ÷ 2 = 0,5 > 0.", ["Weil Helium ein Metall ist.", "Weil He₂⁺ keine antibindenden Orbitale besitzt."], "Ein Überschuss bindender Elektronen (BO = 0,5) reicht aus, um in der Gasphase zu existieren.", "Berechne die Bindungsordnung für 3 Elektronen."),
          ],
          [
            cc("Was beschreibt der Gleichgewichtsabstand r₀ = 74 pm in der Potentialkurve von H₂?", "Den Kernabstand, bei dem Anziehung durch elektronische Überlappung und Kern-Kern-Abstoßung ihr Energieminimum erreichen.", ["Den größten möglichen Abstand im Vakuum.", "Den Radius des Wasserstoffkerns."], "Noch kleinerer Abstand erhöht die Kern-Kern-Abstoßung stark, größerer Abstand verringert die Überlappung.", "Wo liegt das Minimum der Morse-Kurve?"),
            cc("Zwei 2s-Orbitale zweier Atome bilden ein σ(2s)- und ein σ*(2s)-MO. Wenn beide voll mit insgesamt 4 Elektronen besetzt sind, welchen Beitrag liefern sie zur Bindungsordnung?", "Beitrag 0, da sich zwei bindende und zwei antibindende Elektronen aufheben.", ["Beitrag 2.", "Beitrag 1."], "Vollbesetzte innere oder bindend/antibindend-Paare liefern (2 − 2) ÷ 2 = 0 netto zur Bindung.", "Berechne (2 − 2) ÷ 2."),
          ],
        ),
      ],
    }),

    lesson("bindung", 3, {
      id: "mo-schemata-zweite-periode",
      title: "Energieniveauschemata zweiatomiger Moleküle (2. Periode)",
      subtitle: "Bindungsordnung · HOMO und LUMO · Paramagnetismus von O₂",
      bindings: B,
      why: "Das MO-Schema der zweiten Periode sagt nicht nur vorher, warum N₂ extrem stabil und Ne₂ unmöglich ist, sondern löst auch das Rätsel des paramagnetischen Sauerstoffs.",
      html: `<p>Kombiniert man alle Valenzorbitale (2s und 2p) zweier Atome der 2. Periode, erhält man acht MOs: <strong>σ(2s), σ*(2s)</strong> sowie aus den drei 2p-Orbitalen eine <strong>σ(2p)</strong>-Bindung, zwei energiegleiche <strong>π(2p)</strong>-Bindungen und die zugehörigen antibindenden Niveaus <strong>π*(2p)</strong> und <strong>σ*(2p)</strong>.</p>
<p>Bei den schweren Elementen <strong>O₂, F₂ und Ne₂</strong> liegt σ(2p) unter π(2p). Bei den leichteren <strong>B₂, C₂ und N₂</strong> liegen 2s und 2p energetisch näher zusammen (<em>s-p-Mischung</em>), sodass π(2p) unter σ(2p) rutscht.</p>
<p>Aus dem besetzten Schema liest du drei zentrale Eigenschaften ab: die <strong>Bindungsordnung BO = (N<sub>b</sub> − N<sub>a</sub>) ÷ 2</strong> (Existenzvorhersage für Moleküle und Molekül-Ionen wie O₂⁺), den <strong>Magnetismus</strong> (ungepaarte Elektronen → paramagnetisch) sowie <strong>HOMO</strong> (höchstes besetztes MO) und <strong>LUMO</strong> (niedrigstes unbesetztes MO) für Reaktivität und Lichtabsorption.</p>
<div class="example"><strong>Beispiel</strong><p>O₂ besitzt 12 Valenzelektronen: 2 in σ(2s), 2 in σ*(2s), 2 in σ(2p), 4 in π(2p) und 2 im entarteten π*(2p)-Paar. Nach der Hundschen Regel sitzen diese beiden antibindenden Elektronen einzeln mit parallelem Spin in den beiden π*(2p)-Orbitalen: BO = (8 − 4) ÷ 2 = 2,0 und paramagnetisch!</p></div>
<div class="merke">BO = (N<sub>b</sub> − N<sub>a</sub>) ÷ 2: Ist BO > 0, existiert die Spezies; ungepaarte Elektronen im HOMO (z. B. bei O₂ und B₂) machen ein Molekül paramagnetisch.</div>`,
      diagram: triDiagram("MO-Diagramme der 2. Periode richtig lesen", [
        ["Bindungsordnung", "BO = (N_b − N_a) ÷ 2", "N₂: BO = 3 · O₂: BO = 2 · F₂: BO = 1 · Ne₂: BO = 0.", "bars", "N₂ (BO 3)", "Ne₂ (BO 0)"],
        ["HOMO / LUMO", "Grenzorbitale", "HOMO liefert Elektronen bei Reaktionen, LUMO nimmt auf.", "energy-step", "HOMO (besetzt)", "LUMO (leer)"],
        ["O₂-Rätsel", "Paramagnetismus", "Zwei ungepaarte Elektronen besetzen π*(2p) einfach.", "box", "π*(2p): [↑][↑]", "O₂ magnetisch"],
      ]),
      rule: "Bindungsordnung BO = (N_b − N_a) ÷ 2 bestimmt Bindungsstärke und Existenz; HOMO und LUMO steuern Elektronenübergänge, Hund erklärt Paramagnetismus.",
      terms: [
        ["Bindungsordnung", "BO = (N<sub>b</sub> − N<sub>a</sub>) ÷ 2", "N_b bindende, N_a antibindende Valenzelektronen"],
        ["Grenzorbitale", "HOMO & LUMO", "höchstes besetztes bzw. niedrigstes unbesetztes MO"],
      ],
      quiz: [
        "Warum wird flüssiger Sauerstoff zwischen den Polen eines starken Magneten festgehalten, obwohl die einfache Valenzstrichformel alle Elektronen gepaart zeigt?",
        "Im MO-Energieschema von O₂ besetzen die zwei höchsten Elektronen die beiden entarteten π*(2p)-Orbitale nach der Hundschen Regel einzeln (paramagnetisch).",
        "Weil Sauerstoffatome einen Eisenkern besitzen.",
        "Weil die Bindungsordnung von O₂ gleich 3 ist.",
        "Die klassische Lewis-Formel übersieht die zwei ungepaarten π*(2p)-Elektronen, die das MO-Modell direkt vorhersagt.",
      ],
      lab: makeLab("mo-schemata-zweite-periode"),
      exercises: [
        bindungsordnungGen,
        cases(
          "c12-mo2-cases",
          [
            cc("Welche Aussage trifft auf das O₂⁺-Kation im Vergleich zum neutralen O₂-Molekül zu?", "O₂⁺ verliert ein antibindendes π*-Elektron; seine Bindungsordnung steigt auf 2,5 und die Bindung wird stärker/kürzer.", ["O₂⁺ verliert ein bindendes σ-Elektron; seine Bindungsordnung sinkt.", "O₂⁺ zerfällt sofort, weil BO = 0."], "Weniger antibindende Elektronen erhöhen die Netto-Bindungsordnung.", "Aus welchem Orbital wird das 12. Elektron entfernt?"),
            cc("Warum existiert im Gegensatz zu N₂ kein stabiles Be₂-Molekül mit kovalenter Einfachbindung?", "Bei Be₂ mit 4 Valenzelektronen sind σ(2s) und σ*(2s) voll besetzt: BO = (2 − 2) ÷ 2 = 0.", ["Beryllium hat gar keine 2s-Elektronen.", "Be₂ hat Bindungsordnung 4."], "Ohne Elektronenüberschuss in bindenden MOs entsteht keine kovalente Bindung.", "Berechne BO für 4 Valenzelektronen."),
          ],
          [
            cc("Welche Funktion erfüllen HOMO und LUMO bei chemischen Reaktionen oder Farbanregungen?", "Das HOMO stellt als höchstes besetztes Orbital Elektronen zur Verfügung, das LUMO nimmt Elektronen oder angeregte Zustände auf.", ["Sie gehören zu den innersten 1s-Rumpfelektronen.", "Sie bestimmen nur die Atommasse."], "Fast jede chemische Reaktion und Lichtabsorption im Sichtbaren/UV spielt sich zwischen den Grenzorbitalen HOMO und LUMO ab.", "Wofür stehen die englischen Abkürzungen HOMO und LUMO?"),
            cc("Warum ist B₂ (6 Valenzelektronen) laut MO-Schema paramagnetisch, obwohl 6 eine gerade Elektronenzahl ist?", "Wegen der s-p-Mischung liegen die zwei π(2p)-Orbitale tiefer als σ(2p) und werden mit zwei Elektronen jeweils einfach besetzt.", ["Weil Bor ein Übergangsmetall ist.", "Weil σ*(2s) unbesetzt bleibt."], "Ohne Energieabstand zwischen den beiden π(2p)-Orbitalen erzwingt die Hundsche Regel zwei parallele Einzelelektronen.", "Vergleiche π(2p) vs. σ(2p) bei leichten Atomen der 2. Periode."),
          ],
        ),
      ],
    }),

    lesson("bindung", 4, {
      id: "hybridisierung-molekuelbau",
      title: "Hybridisierung, EPA-Modell und Computer-Modelling",
      subtitle: "sp³-, sp²-, sp-Hybridorbitale · Bindungslängen · isolierte/konjugierte π-Bindungen",
      bindings: B,
      why: "Warum besitzt Methan vier exakt gleiche Bindungen unter 109,5° und warum sind konjugierte Moleküle eben und verkürzt? Das Hybridisierungsmodell verbindet EPA mit Orbitalen.",
      html: `<p>Ein einzelnes C-Atom besitzt ein 2s- und drei 2p-Orbitale – daraus ließen sich ohne Anpassung weder die vier gleichen Bindungen von Methan noch der Tetraederwinkel erklären. Die <strong>Hybridisierung</strong> ist ein mathematisches Näherungsverfahren, bei dem Atomorbitale <strong>am selben Atom</strong> je nach Zahl der Bindungspartner und freien Elektronenpaare (EPA-Zahl) linear kombiniert werden:</p>
<ul>
<li><strong>sp³ (4 Elektronenwolken, z. B. Ethan):</strong> 1 s + 3 p → 4 gleichwertige sp³-Orbitale im Tetraeder (109,5°), nur σ-Bindungen (C–C 154 pm).</li>
<li><strong>sp² (3 Elektronenwolken, z. B. Ethen, Benzol):</strong> 1 s + 2 p → 3 planare sp²-Orbitale (120°) plus 1 senkrechtes p-Orbital für eine π-Bindung (C=C 134 pm).</li>
<li><strong>sp (2 Elektronenwolken, z. B. Ethin):</strong> 1 s + 1 p → 2 lineare sp-Orbitale (180°) plus 2 senkrechte p-Orbitale für zwei π-Bindungen (C≡C 120 pm).</li>
</ul>
<p>Bei mehrfachen Doppelbindungen unterscheidet man <strong>isolierte</strong> (durch sp³-C getrennt), <strong>kumulierte</strong> (=C= direkt benachbart) und <strong>konjugierte</strong> (abwechselnd Einfach-/Doppelbindung, durch Überlappung mesomeriestabilisiert, C–C in Benzol 139 pm) π-Bindungen. Der Vergleich mit <strong>Molecular Modelling am Computer</strong> zeigt Stärken und Grenzen: Hybridisierung ist anschaulich für lokale Winkel/Längen, während Computer-MOs die reale Elektronendichte über das gesamte Molekül verteilen.</p>
<div class="example"><strong>Beispiel</strong><p>Ethan (sp³, 154 pm, 109,5°), Ethen (sp², 134 pm, 120°), Ethin (sp, 120 pm, 180°) und Benzol (konjugiertes sp²-System, alle sechs Ringbindungen einheitlich 139 pm).</p></div>
<div class="merke">Die Zahl der Nachbaratome + freie Elektronenpaare legt die Hybridisierung fest (4 → sp³, 3 → sp², 2 → sp); Konjugation ermöglicht Delokalisierung.</div>`,
      diagram: triDiagram("Hybridisierung nach Bindungspartnern", [
        ["sp³ · 109,5°", "Tetraeder (Ethan)", "4 σ-Bindungen um das C-Atom; C–C-Länge 154 pm.", "box", "4 Partner", "nur σ (154 pm)"],
        ["sp² · 120°", "Trigonal planar (Ethen)", "3 sp²-σ-Bindungen + 1 senkrechte π-Bindung (134 pm).", "orbital", "3 Partner", "σ + 1 π (134 pm)"],
        ["sp · 180°", "Linear (Ethin)", "2 sp-σ-Bindungen + 2 senkrechte π-Bindungen (120 pm).", "ring", "2 Partner", "σ + 2 π (120 pm)"],
      ]),
      rule: "4 Elektronenwolken → sp³ (109,5°); 3 → sp² (120°, 1 p-Orbital für π); 2 → sp (180°, 2 p-Orbitale für π); Konjugation glättet Bindungslängen.",
      terms: [
        ["sp³ / sp² / sp", "109,5° / 120° / 180°", "Geometrie nach Bindungspartnerzahl am C-Atom"],
        ["C–C-Abstände", "154 pm (sp³) > 139 pm (aromat.) > 134 pm (sp²) > 120 pm (sp)", "höhere Bindungsordnung verkürzt Abstand"],
      ],
      quiz: [
        "Welcher Bindungswinkel und welche Hybridisierung liegen an beiden C-Atomen von Ethin (H–C≡C–H) vor?",
        "sp-Hybridisierung mit linearem Bindungswinkel von 180° und zwei aufeinander senkrechten π-Bindungen.",
        "sp³-Hybridisierung mit 109,5°.",
        "sp²-Hybridisierung mit 120°.",
        "Jedes C-Atom in Ethin hat zwei Bindungspartner (H und C), also zwei sp-Hybridorbitale (180°) plus zwei freie p-Orbitale.",
      ],
      lab: makeLab("hybridisierung-molekuelbau"),
      exercises: [
        cases(
          "c12-hyb-1",
          [
            cc("Welches π-Bindungssystem liegt in Penta-1,3-dien (CH₂=CH–CH=CH–CH₃) vor?", "Konjugierte Doppelbindungen (durch genau eine Einfachbindung getrennt, durchgehende p-Orbital-Überlappung).", ["Isolierte Doppelbindungen.", "Kumulierte Doppelbindungen."], "Abwechselnde Einfach- und Doppelbindungen erlauben eine Überlappung der p-Orbitale über vier C-Atome.", "Zähle die C–C-Einfachbindungen zwischen den zwei C=C-Gruppen."),
            cc("Warum ist eine C=C-Doppelbindung in Ethen (134 pm) kürzer als eine C–C-Einfachbindung in Ethan (154 pm)?", "Zusätzliche π-Elektronendichte und höherer s-Anteil im sp²-Orbital ziehen die C-Kerne dichter zusammen.", ["Weil in Ethen mehr Wasserstoffatome am C-Atom sitzen.", "Weil Ethen ein Ionengitter bildet."], "Höhere Bindungsordnung und kürzerer, kernnaher s-Anteil verringern den Bindungsabstand.", "Vergleiche s-Anteil und Bindungsordnung."),
          ],
          [
            cc("Worin liegt ein Vorteil von Molecular-Modelling-MOs am Computer gegenüber dem klassischen Hybridisierungsmodell?", "Computer-MOs zeigen direkt über das ganze Molekül delokalisierte Orbitale (HOMO/LUMO) und reale Energiesprünge.", ["Das Computer-Modell zeigt keine Orbitale, nur Kugelstäbchen.", "Hybridisierung erklärt die Quantenzahlen besser als jedes Orbitalmodell."], "Hybridisierung ist eine lokale Konstruktion für Valenzbindungen, während kanonische Computer-MOs Elektronendichten und Ionisierungsenergien direkt treffen.", "Was zeigt die Betrachtung des ganzen Moleküls im Vergleich zur lokalen Bindung?"),
            cc("Welcher Bindungswinkel herrscht am C-Atom eines Formaldehyd-Moleküls (H₂C=O) näherungsweise?", "Etwa 120° (trigonal planar, sp²-hybridisiert).", ["Genau 180° (linear).", "Genau 90°."], "Das Carbonyl-C-Atom hat drei Bindungspartner (2 H und 1 O) und kein freies Elektronenpaar.", "Zähle die Bindungspartner am C-Atom."),
          ],
        ),
        cases(
          "c12-hyb-2",
          [
            cc("Woran erkennst du kumulierte Doppelbindungen (z. B. im Propadien H₂C=C=CH₂)?", "Zwei Doppelbindungen stoßen direkt am selben sp-hybridisierten C-Atom aneinander.", ["Zwischen ihnen liegen drei Einfachbindungen.", "Sie bilden einen Sechsring."], "Kumuliert bedeutet aufeinanderfolgend am selben mittleren C-Atom.", "Wo treffen die beiden C=C-Bindungen in Allenen zusammen?"),
            cc("Wie viele σ- und wie viele π-Bindungen befinden sich zwischen den beiden C-Atomen im Ethin-Molekül?", "1 σ-Bindung (aus zwei sp-Orbitalen) und 2 π-Bindungen (aus je zwei parallelen p-Orbitalen).", ["3 σ-Bindungen und 0 π-Bindungen.", "2 σ-Bindungen und 1 π-Bindung."], "Jede Mehrfachbindung enthält genau eine σ-Bindung auf der Achse; die übrigen Komponenten sind π-Bindungen.", "Welche Bindungsart liegt auf der Verbindungsachse?"),
          ],
          [
            cc("Warum erschwert die π-Bindung in But-2-en im Gegensatz zur Einfachbindung in Butan die freie Drehbarkeit bei Raumtemperatur?", "Eine Drehung um 90° würde die seitliche Überlappung der beiden parallelen p-Orbitale vollständig aufheben (hoher Energieaufwand).", ["Weil sp²-Kerne dreimal schwerer sind.", "Weil But-2-en ein Salz ist."], "Ohne seitliche Überlappung bricht die π-Bindung vorübergehend – daher existieren stabile cis/trans-Isomere.", "Was passiert mit zwei parallelen p-Orbitalen bei 90°-Drehung?"),
            cc("Wie ordnest du Penta-1,4-dien (CH₂=CH–CH₂–CH=CH₂) ein?", "Isolierte Doppelbindungen, weil eine sp³-CH₂-Gruppe die p-Orbitale trennt.", ["Konjugierte Doppelbindungen.", "Aromatischer Ring."], "An einem sp³-C-Atom existiert kein freies p-Orbital für eine durchgehende π-Delokalisierung.", "Prüfe das C-3-Atom in der Mitte."),
          ],
        ),
      ],
    }),

    lesson("bindung", 5, {
      id: "stoffklassen-wechselwirkungen",
      title: "Stoffklassen, Bindungsarten und Wechselwirkungen",
      subtitle: "Metalle · Salze · Nichtmetalle & molekulare Stoffe · Leitfähigkeit & Siedetemperatur",
      bindings: B,
      why: "Warum schmilzt Kochsalz erst bei 801 °C, leitet aber fest keinen Strom, während Kupfer fest leitet und Methan bei −162 °C siedet? Die Teilchenebene erklärt alle Stoffklassen einheitlich.",
      html: `<p>Alle Stoffe lassen sich über Art und Anordnung ihrer Teilchen sowie die wirkenden Kräfte in vier Hauptklassen ordnen:</p>
<ul>
<li><strong>Metalle (Metallbindung):</strong> Metall-Atomrümpfe im regelmäßigen Gitter, eingebettet in ein frei bewegliches <strong>Elektronengas</strong>. Sie leiten elektrischen Strom schon im festen und flüssigen Zustand und sind verformbar.</li>
<li><strong>Salze (Ionenbindung):</strong> Wechselnde Anordnung von Kationen und Anionen im starren <strong>Ionengitter</strong>. Starke elektrostatische Anziehung sorgt für hohe Schmelztemperaturen; Strom leiten Salze nur in der Schmelze oder Lösung (bewegliche Ionen).</li>
<li><strong>Molekulare Stoffe (kovalente Bindung + zwischenmolekulare Kräfte):</strong> Abgeschlossene Moleküle ohne frei bewegliche Ladungsträger (Nichtleiter). Ihre Schmelz- und Siedetemperaturen bestimmen schwächere Kräfte zwischen den Molekülen: <strong>London-Dispersions-Wechselwirkungen</strong> (unpolar, mit Teilchengröße/Oberfläche wachsend), <strong>Dipol-Dipol-Wechselwirkungen</strong> und starke <strong>Wasserstoffbrücken</strong> (z. B. H₂O).</li>
<li><strong>Nichtmetalle mit Riesenmolekülen (z. B. Diamant, Graphit):</strong> Durchgehende kovalente Netze mit extrem hohen Schmelztemperaturen; Graphit leitet längs der Schichten durch delokalisierte π-Elektronen.</li>
</ul>
<p>Beim Lösen von Salzen in polarem Wasser bilden sich stabile <strong>Ion-Dipol-Wechselwirkungen</strong> (Hydrathüllen).</p>
<div class="example"><strong>Beispiel</strong><p>Methan (CH₄, 16 u, unpolar, nur schwache London-Kräfte) siedet bei −162 °C; Wasser (H₂O, 18 u, ähnliche Masse, aber räumliche Wasserstoffbrücken) siedet erst bei +100 °C – über 260 K höher!</p></div>
<div class="merke">Schmelzpunkt und Leitfähigkeit folgen direkt aus der Frage: Welche Teilchen liegen vor, wie fest sind sie gebunden und sind Ladungsträger frei beweglich?</div>`,
      diagram: triDiagram("Vom Teilchenmodell zu messbaren Eigenschaften", [
        ["Metalle & Salze", "Gitterkräfte & Ladungsträger", "Elektronengas leitet fest; Ionengitter leitet erst geschmolzen.", "cell", "Metall: e⁻ frei", "Salz: Ionen fest"],
        ["Kräfte", "London < Dipol < H-Brücken", "Stärkere Kräfte erfordern höhere Siedetemperatur.", "bars", "CH₄ (−162 °C)", "H₂O (+100 °C)"],
        ["Lösung", "Ion-Dipol-Kräfte", "Polare H₂O-Moleküle umhüllen gelöste Kationen und Anionen.", "box", "Hydrathülle", "Ion + Dipol"],
      ]),
      rule: "Metalle leiten fest (Elektronengas), Salze nur geschmolzen/gelöst (Ionen), molekulare Stoffe sind Nichtleiter mit Siedetemperaturen nach London < Dipol-Dipol < H-Brücken.",
      terms: [
        ["Elektrische Leitfähigkeit", "Metalle: e⁻ (fest/flüssig) · Salze: Ionen (Schmelze/Lösung)", "Voraussetzung: frei bewegliche Ladungsträger"],
        ["Zwischenmolekulare Kräfte", "London-Dispersion < Dipol-Dipol < Wasserstoffbrücken < Ion-Dipol", "steuert Siede-/Schmelztemperaturen & Löslichkeit"],
      ],
      quiz: [
        "Warum leitet festes Kaliumchlorid keinen elektrischen Strom, geschmolzenes Kaliumchlorid dagegen sehr gut?",
        "Im festen Kristall sind die K⁺- und Cl⁻-Ionen starr im Ionengitter fixiert; erst beim Schmelzen werden sie frei beweglich.",
        "Beim Schmelzen entstehen freie Elektronengas-Wolken wie im Metall.",
        "Weil Kaliumchlorid erst ab 801 °C kovalente Bindungen bildet.",
        "Stromleitung in Salzen ist Ionenleitung und erfordert bewegliche Kationen und Anionen.",
      ],
      lab: makeLab("stoffklassen-wechselwirkungen"),
      exercises: [
        cases(
          "c12-stoff-1",
          [
            cc("Warum hat Iod (I₂) bei Raumtemperatur einen festen Aggregatzustand, während Fluor (F₂) ein Gas ist?", "Iod-Moleküle besitzen viel mehr Elektronen und eine größere, leichter polarisierbare Elektronenhülle → stärkere London-Dispersions-Wechselwirkungen.", ["Iod bildet ein Ionengitter.", "Fluor bildet starke Wasserstoffbrücken."], "London-Kräfte nehmen stark mit der Elektronenzahl und Moleküloberfläche zu.", "Vergleiche Elektronenhüllengröße von F₂ und I₂."),
            cc("Warum ist NaCl spröde und zerspringt beim Schlag mit dem Hammer?", "Verschiebt man Gitterebenen gegeneinander, treffen gleichnamige Ladungen aufeinander und stoßen sich stark ab.", ["Weil Salze keine Bindungen haben.", "Weil NaCl aus Gasen besteht."], "Im Gegensatz zum flexiblen Elektronengas im Metall zerbricht die Gitterverschiebung das Ionengitter.", "Was passiert, wenn Kationen auf Kationen verschoben werden?"),
          ],
          [
            cc("Ein weißer, kristalliner Feststoff schmilzt bei 115 °C, löst sich schlecht in Wasser, aber gut in Heptan und leitet auch geschmolzen keinen Strom. Zu welcher Stoffklasse gehört er?", "Zu den unpolaren molekularen Verbindungen (z. B. Schwefel oder unpolarer Feststoff).", ["Zu den Salzen.", "Zu den Metallen."], "Niedriger Schmelzpunkt, fehlende Leitfähigkeit auch in der Schmelze und gute Löslichkeit in unpolarem Heptan zeigen unpolare Moleküle.", "Prüfe Leitfähigkeit der Schmelze und Löslichkeit."),
            cc("Warum sinkt der Schmelzpunkt beim Übergang von NaCl (801 °C) zu KBr (734 °C) leicht ab?", "Die größeren K⁺- und Br⁻-Ionen haben einen größeren Abstand, sodass die elektrostatische Gitteranziehung schwächer wird.", ["KBr ist gar kein Salz.", "Kalium bildet Moleküle."], "Kleinere Ionen mit höherer Ladung bewirken eine stärkere Coulomb-Anziehung im Ionengitter.", "Welche Rolle spielt der Ionenabstand nach dem Coulomb-Gesetz?"),
          ],
        ),
        cases(
          "c12-stoff-2",
          [
            cc("Welche Wechselwirkung bildet sich beim Lösen von Na⁺-Ionen in Wasser zwischen dem Ion und dem Lösungsmittel?", "Ion-Dipol-Wechselwirkung (negativ polarisierter Sauerstoff zeigt zum Kation).", ["Metallbindung.", "Kovalente C=C-Bindung."], "Wassermoleküle sind permanente Dipole und lagern sich mit dem negativen Pol an Kationen an.", "Wie richten sich Wasserdipole um ein Na⁺-Ion aus?"),
            cc("Warum leitet Graphit elektrischen Strom, obwohl Kohlenstoff ein Nichtmetall ist?", "Jedes sp²-C-Atom liefert innerhalb der ebenen Sechseckschichten ein delokalisiertes, frei bewegliches π-Elektron.", ["Weil Graphit nur aus Ionen besteht.", "Weil Graphit bei Raumtemperatur flüssig ist."], "Im Gegensatz zum dreidimensionalen sp³-Diamanten bildet Graphit ein leitfähiges π-Elektronensystem parallel zu den Schichten.", "Welche Elektronen bewegen sich zwischen den sp²-Atomen im Graphit?"),
          ],
          [
            cc("Ethanol (46 g/mol) siedet bei +78 °C, der isomere Dimethylether (CH₃–O–CH₃, ebenfalls 46 g/mol) bereits bei −24 °C. Warum?", "Ethanol kann zwischenmolekulare Wasserstoffbrücken ausbilden (O–H-Gruppe), Dimethylether besitzt nur schwächere Dipol-Dipol-Kräfte.", ["Dimethylether ist schwerer als Ethanol.", "Ethanol bildet ein Ionengitter."], "H-Brücken erfordern an N, O oder F gebundene H-Atome; im Ether fehlen H-Atome am Sauerstoff.", "Vergleiche H–O–C vs. C–O–C."),
            cc("Warum schützt man bei kaltem Wetter Kühlerwasser mit Glykol (Ethan-1,2-diol), statt reines Methanol zu nehmen?", "Glykol hat zwei OH-Gruppen, siedet deutlich höher (197 °C) und verdampft im heißen Motor kaum, während es mit Wasser starke H-Brücken bildet.", ["Methanol friert bereits bei +50 °C.", "Glykol bildet ein Metallgitter."], "Zwei OH-Gruppen erhöhen Siedepunkt und Mischbarkeit über dichte Wasserstoffbrückennetze.", "Zähle die H-Brücken-fähigen Gruppen."),
          ],
        ),
      ],
    }),
  ],
};
