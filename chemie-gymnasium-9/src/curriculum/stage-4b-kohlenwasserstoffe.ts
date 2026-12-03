import { makeLab } from "../lab/definitions";
import type { Lesson, Stage } from "../model/types";
import { DIAGRAMS } from "./diagrams";
import { cases, cc, lesson, numberField, withSlips } from "./helpers";
import { LESSONS_4A } from "./stage-4a-bindung";

const id = "molekuele";

const ICON_SVG = `<svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
  <circle cx="16" cy="14" r="4" fill="currentColor"/>
  <path d="M16 14V5M16 14l-8 7M16 14l8 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <circle cx="16" cy="5" r="2.2" fill="currentColor"/>
  <circle cx="8" cy="21" r="2.2" fill="currentColor"/>
  <circle cx="24" cy="21" r="2.2" fill="currentColor"/>
</svg>`;

const LESSONS_4B: Lesson[] = [
  lesson(id, 6, {
    id: "formeldarstellungen",
    title: "Formeldarstellungen umwandeln und gezielt wählen",
    subtitle: "Molekül‑, Valenzstrich‑, Halbstruktur‑, Struktur‑, Skelett‑ und Keilstrichformel",
    bindings: { NTG: 4 },
    why: "Ein ganzes Zuckermolekül mit jedem einzelnen C‑H‑Strich zu zeichnen kostet Minuten – eine Skelettformel erfasst du in Sekunden. Du musst alle Formelsprachen flüssig ineinander übersetzen können.",
    html: "<p>Je nachdem, was du an einem Molekül erkennen oder erklären willst, wählst du aus sechs <strong>Formeldarstellungen</strong>:</p><ul><li><strong>Molekülformel</strong> (z. B. C₄H₁₀): nennt Atomarten und Anzahlen, unterscheidet aber keine Isomere.</li><li><strong>Valenzstrichformel:</strong> zeigt alle Atome, alle Bindungsstriche und alle <em>freien Elektronenpaare</em>.</li><li><strong>Strukturformel</strong> (vollständige Konstitutionsformel): zeichnet alle Bindungen zwischen den Atomen.</li><li><strong>Halbstrukturformel</strong> (z. B. CH₃–CH₂–CH₂–CH₃): fasst H‑Atome je C‑Atom zusammen – schnell und kompakt in Gleichungen.</li><li><strong>Skelettformel:</strong> Jede Ecke und jedes Linienende ohne Symbol steht für ein C‑Atom (auf 4 Bindungen mit H ergänzt). Heteroatome wie O und deren H‑Atome (–OH) schreibt man ausdrücklich aus.</li><li><strong>Keilstrichformel:</strong> macht den 3D‑Raum sichtbar (ausgefüllter Keil nach vorn, gestrichelter Keil nach hinten, normale Striche in der Ebene).</li></ul><div class=\"example\"><strong>Beispiel:</strong> Die Skelettformel von Propan-1-ol zeigt ein Zickzack mit drei C‑Punkten (links Ende, Knick, rechts Punkt) und daran „–OH“. Zählst du an jedem C auf 4 Bindungen auf, erhältst du die Halbstrukturformel CH₃–CH₂–CH₂–OH und die Molekülformel C₃H₈O.</div>",
    diagram: DIAGRAMS["formeldarstellungen"],
    rule: "Molekülformel (Anzahl) · Valenzstrichformel (alle e⁻‑Paare) · Halbstrukturformel (Gruppen) · Skelettformel (C an Ecken/Enden) · Keilstrichformel (3D)",
    terms: [
      ["Skelettformel", "Ecke / Linienende = C + passende H", "O, N, –OH werden immer mitgeschrieben"],
      ["Halbstrukturformel", "z. B. CH₃–CH(CH₃)–CH₃", "unterscheidet Konstitutionsisomere eindeutig"],
      ["Keilstrichformel", "Keil (vorn) · gestrichelt (hinten)", "zeigt Tetraeder und E/Z‑Lage räumlich"],
    ],
    quiz: [
      "Eine reine Kohlenwasserstoff-Skelettformel besteht aus einer Zickzacklinie mit genau 4 Knicken und 2 freien Linienenden (keine Doppelbindung, kein Ring). Welcher Stoff ist dargestellt?",
      "Hexan (C₆H₁₄) – die 2 Enden plus 4 Ecken ergeben genau 6 C‑Atome.",
      "Butan (C₄H₁₀).",
      "Pentan (C₅H₁₂).",
      "In einer Skelettformel steht sowohl jedes Linienende als auch jede Ecke für ein C‑Atom: 2 + 4 = 6 C‑Atome.",
    ],
    lab: makeLab("darstellungs-wechsler"),
    exercises: [
      cases(
        "formeln-uebersetzen",
        [
          cc(
            "Welcher Bestandteil wird in einer Skelettformel niemals weggelassen?",
            "Heteroatome wie Sauerstoff oder Stickstoff und daran gebundene H‑Atome (z. B. –OH, –NH₂)",
            ["Die H‑Atome an normalen CH₂‑Gruppen", "Die C‑Symbole jeder Ecke"],
            "Nur C‑Atome und direkt an C gebundene H‑Atome werden implizit gelesen.",
            "Was schreibt man in der Skelettformel explizit mit Buchstaben?",
          ),
          cc(
            "Welche Darstellung eignet sich am besten, um Butan und 2-Methylpropan in einer Textzeile kompakt zu unterscheiden?",
            "Halbstrukturformel (CH₃–CH₂–CH₂–CH₃ vs. CH₃–CH(CH₃)–CH₃)",
            ["Molekülformel C₄H₁₀", "Reine Wortgleichung"],
            "Beide haben dieselbe Molekülformel C₄H₁₀; die Halbstrukturformel zeigt die Verzweigung.",
            "Unterscheidet C₄H₁₀ zwischen verzweigt und unverzweigt?",
          ),
        ],
        [
          cc(
            "Eine Skelettformel zeigt ein Sechseck ohne Doppelbindungen und eine seitliche Linie mit „–OH“. Wie lautet die Molekülformel?",
            "C₆H₁₂O (Cyclohexanol)",
            ["C₆H₁₄O", "C₅H₁₀O"],
            "Der Sechsring hat 6 C; an 5 CH₂ sitzen 10 H, an der Verknüpfungsstelle 1 CH und 1 OH → 10 + 1 + 1 = 12 H.",
            "Zähle 5 × CH₂ plus 1 × CH–OH zusammen!",
          ),
          cc(
            "Wann reicht eine einfache Strukturformel nicht mehr aus und du musst auf die Keilstrichformel wechseln?",
            "Wenn du den räumlichen Bau eines Tetraeders (vor/hinter der Papierebene) eindeutig festlegen willst.",
            ["Wenn du nur die Atommassen zusammenzählen möchtest.", "Wenn ein Stoff ein Metall ist."],
            "Nur Keile und gestrichelte Bindungen zeigen die 3D‑Ausrichtung.",
            "Was kodieren ausgefüllte und gestrichelte Keile?",
          ),
        ],
      ),
      {
        id: "skelett-h-zaehlen",
        make(rng, level) {
          const cCount = rng.int(3, 6);
          const isRing = rng.next() < 0.5;
          const hCount = isRing ? 2 * cCount : 2 * cCount + 2;
          const kindName = isRing ? `einem ungesubstituierten ${cCount}‑Eck‑Ring (Cycloalkan)` : `einer unverzweigten Zickzackkette mit ${cCount} C‑Punkten (Ecken + Enden)`;
          return {
            prompt:
              level === 1
                ? `Eine Skelettformel zeigt ein Kohlenwasserstoffgerüst aus ${kindName}. Wie viele C‑Atome und wie viele H‑Atome besitzt das Molekül?`
                : `Du übersetzt die Skelettformel ${isRing ? `eines reinen ${cCount}‑Rings ohne Mehrfachbindungen` : `eines unverzweigten Alkans mit ${cCount - 2} Knicken und 2 Enden`} in die Molekülformel CₓHᵧ. Bestimme x und y.`,
            given: level === 1 ? [`C‑Atome: ${cCount}`, `Ringstruktur: ${isRing ? "ja (CₙH₂ₙ)" : "nein (CₙH₂ₙ₊₂)"}`] : [],
            formulaHint: isRing ? "Cycloalkane: y = 2 · x" : "Offenkettige Alkane: y = 2 · x + 2",
            fields: [
              withSlips(numberField("C‑Atome x =", cCount, "", 0), [cCount - 2, "Vergiss die beiden Linienenden der Zickzackkette nicht!"]),
              withSlips(
                numberField("H‑Atome y =", hCount, "", 0),
                [isRing ? 2 * cCount + 2 : 2 * cCount, isRing ? "Ein Ring hat 2 H weniger als die offene Kette!" : "Die zwei Kettenenden tragen je ein zusätzliches H (2n + 2)!"],
              ),
            ],
            steps: [
              `Anzahl der C‑Atome aus Ecken/Enden: x = ${cCount}.`,
              isRing ? `Beim Ring entfallen 2 H: y = 2 · ${cCount} = ${hCount}.` : `Offene Kette ohne Mehrfachbindung: y = 2 · ${cCount} + 2 = ${hCount}.`,
              `<strong>x = ${cCount}, y = ${hCount}</strong>`,
            ],
          };
        },
      },
    ],
  }),

  lesson(id, 7, {
    id: "verzweigte-zyklische-kw",
    title: "Verzweigte und zyklische Kohlenwasserstoffe, Konstitutionsisomerie",
    subtitle: "Konstitutionsisomere unterscheiden, Cycloalkane einordnen und nach IUPAC benennen",
    bindings: { NTG: 4 },
    why: "Ab vier Kohlenstoffatomen reicht eine einzige Formel wie C₄H₁₀ nicht mehr für einen Stoff – es gibt zwei ganz verschiedene Stoffe mit unterschiedlichen Siedepunkten!",
    html: "<p>Moleküle mit exakt derselben Molekülformel, aber unterschiedlicher Verknüpfung ihrer Atome nennt man <strong>Konstitutionsisomere</strong>. Schon bei Butan (C₄H₁₀) gibt es zwei Konstitutionsisomere: unverzweigtes <strong>Butan</strong> und verzweigtes <strong>2‑Methylpropan</strong>. Bei Pentan (C₅H₁₂) sind es drei Isomere (Pentan, 2‑Methylbutan, 2,2‑Dimethylpropan), bei Hexan fünf!</p><p>So benennst du verzweigte Alkane systematisch nach <strong>IUPAC</strong>:</p><ol><li>Finde die <strong>längste durchgehende Kohlenstoffkette</strong> (sie bestimmt den Stammnamen, z. B. <em>Butan</em>, <em>Pentan</em>).</li><li>Nummeriere die Hauptkette von dem Ende her, sodass die Verzweigungen (<strong>Alkylgruppen</strong> wie Methyl‑ CH₃–, Ethyl‑ C₂H₅–) möglichst <strong>kleine Lokanten</strong> erhalten.</li><li>Fasse gleiche Reste mit Di‑, Tri‑ zusammen und ordne verschiedene Reste alphabetisch (z. B. 3‑Ethyl‑2‑methylpentan).</li></ol><p>Schließen sich C‑Atome zu einem Ring, entstehen <strong>Cycloalkane</strong> (z. B. Cyclopentan C₅H₁₀, Cyclohexan C₆H₁₂). Sie besitzen die allgemeine Formel <strong>CₙH₂ₙ</strong> und sind damit Isomere der Alkene (aber ohne Doppelbindung).</p><div class=\"example\"><strong>Beispiel:</strong> Ein C₅H₁₂‑Molekül hat eine Kette aus 3 C‑Atomen mit zwei Methylgruppen an C‑2: längste Kette = Propan, zwei Methylgruppen an 2 → <strong>2,2‑Dimethylpropan</strong>.</div>",
    diagram: DIAGRAMS["verzweigte-zyklische-kw"],
    rule: "Konstitutionsisomere = gleiche Molekülformel, andere Verknüpfung · IUPAC: längste Kette suchen, kleinste Nummern vergeben, Reste alphabetisch ordnen · Cycloalkane: CₙH₂ₙ",
    terms: [
      ["Konstitutionsisomerie", "gleiche Summenformel, andere Verknüpfung", "z. B. Butan und 2‑Methylpropan (C₄H₁₀)"],
      ["Alkylreste", "Methyl‑ (CH₃–) · Ethyl‑ (C₂H₅–)", "werden als Seitenketten nummeriert"],
      ["Cycloalkane", "Ringmoleküle mit CₙH₂ₙ", "z. B. Cyclopentan, Cyclohexan"],
    ],
    quiz: [
      "Welcher IUPAC‑Name gehört zum Konstitutionsisomer von Pentan (C₅H₁₂), das eine viergliedrige Hauptkette und eine Methylgruppe besitzt?",
      "2‑Methylbutan",
      "3‑Methylbutan",
      "1‑Methylbutan",
      "Zählt man vom näheren Ende der 4er‑Kette, sitzt die Methylgruppe an Position 2 (1‑Methylbutan wäre einfach unverzweigtes Pentan!).",
    ],
    lab: makeLab("isomere-baukasten"),
    exercises: [
      cases(
        "iupac-alkane",
        [
          cc(
            "Wie heißt ein Molekül der Formel CH₃–CH(CH₃)–CH₃ nach IUPAC?",
            "2‑Methylpropan",
            ["Isobutan (ist kein systematischer IUPAC-Name mit Lokant)", "1‑Methylpropan"],
            "Längste Kette = 3 C (Propan); Methylgruppe am mittleren C‑2.",
            "Wie lang ist die längste durchgehende C‑Kette?",
          ),
          cc(
            "Wie viele Konstitutionsisomere besitzt die Formel C₄H₁₀?",
            "Genau 2 (Butan und 2‑Methylpropan)",
            ["Nur 1", "4 verschiedene Isomere"],
            "Bei Propan (1) ist keine Verzweigung möglich; ab C₄ gibt es genau 2 Isomere.",
            "Kann man an C‑1 von Propan verzweigen?",
          ),
        ],
        [
          cc(
            "Ein Schüler nennt ein Alkan „3‑Methylbutan“. Welcher Fehler steckt im Namen?",
            "Von der falschen Seite nummeriert: Es heißt korrekt 2‑Methylbutan (kleinerer Lokant).",
            ["Es heißt Pentan.", "Butan hat nur drei C‑Atome."],
            "Man wählt stets die Nummerierungsrichtung mit den kleinsten Lokanten.",
            "Zähle die 4er‑Kette vom anderen Ende her!",
          ),
          cc(
            "Warum ist Cyclohexan (C₆H₁₂) KEIN Konstitutionsisomer zu Hexan (C₆H₁₄)?",
            "Ihre Molekülformeln unterscheiden sich um zwei H‑Atome (C₆H₁₂ vs. C₆H₁₄).",
            ["Weil Cyclohexan keine C‑Atome besitzt.", "Doch, beide sind Konstitutionsisomere."],
            "Konstitutionsisomere müssen zwingend dieselbe Molekülformel haben.",
            "Vergleiche die genauen Wasserstoffzahlen!",
          ),
        ],
      ),
      cases(
        "cycloalkane-vergleich",
        [
          cc(
            "Wie lautet die Molekülformel von Cyclopentan?",
            "C₅H₁₀",
            ["C₅H₁₂", "C₅H₈"],
            "Ein Cycloalkan folgt der allgemeinen Formel CₙH₂ₙ.",
            "Wie viele H‑Atome sitzen an jedem der 5 Ring-C‑Atome?",
          ),
          cc(
            "Warum existiert von Methan, Ethan und Propan nur je ein einziges Alkan ohne Isomere?",
            "Eine Verzweigung an endständigen C‑Atomen verlängert nur die Hauptkette; ein inneres C für einen Rest gibt es erst ab Butan (bzw. Verzweigung ab C‑2 von Propan = 4 C).",
            ["Weil Methan keinen Kohlenstoff enthält.", "Weil sich Ethan nur bei −100 °C verzweigt."],
            "Erst ab 4 C‑Atomen lassen sich unterschiedliche Verknüpfungen bauen.",
            "Was passiert, wenn du an das Ende von Propan ein Methyl hängst?",
          ),
        ],
        [
          cc(
            "Ein Alkan hat an einer 5er‑Kette an C‑2 eine Methylgruppe und an C‑3 eine Ethylgruppe. Wie lautet der exakte IUPAC‑Name?",
            "3‑Ethyl‑2‑methylpentan",
            ["2‑Methyl‑3‑ethylpentan (falsche alphabetische Reihenfolge)", "3‑Ethyl‑4‑methylpentan"],
            "Reste werden alphabetisch geordnet (E vor M), auch wenn 3 > 2 ist!",
            "Welcher Buchstabe kommt im Alphabet zuerst: E oder M?",
          ),
          cc(
            "Welche Stoffgruppe teilt sich mit den Cycloalkanen die allgemeine Formel CₙH₂ₙ?",
            "Die Alkene (mit einer C=C‑Doppelbindung)",
            ["Die gesättigten Alkane", "Die Alkine"],
            "Sowohl 1 Ring als auch 1 Doppelbindung kosten 2 H‑Atome gegenüber CₙH₂ₙ₊₂.",
            "Vergleiche die allgemeine Summenformel von Cyclopentan und Pent‑1‑en!",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 8, {
    id: "alkene-alkine-ez",
    title: "Alkene, Alkine und E/Z-Isomerie",
    subtitle: "Doppel- und Dreifachbindungen, Nomenklatur und räumliche Stereoisomerie",
    bindings: { NTG: 4 },
    why: "Viele Naturstoffe, Vitamine und Kunststoffe enthalten Doppelbindungen. Anders als Einfachbindungen sind Doppelbindungen starr – deshalb gibt es verschiedene räumliche Formen.",
    html: "<p>Kohlenwasserstoffe mit mindestens einer <strong>C=C‑Doppelbindung</strong> heißen <strong>Alkene</strong> (Endung <strong>‑en</strong>, z. B. Ethen C₂H₄, Propen C₃H₆; allgemeine Formel mit einer Doppelbindung: CₙH₂ₙ). Kohlenwasserstoffe mit einer <strong>C≡C‑Dreifachbindung</strong> heißen <strong>Alkine</strong> (Endung <strong>‑in</strong>, z. B. Ethin C₂H₂, linear 180°). Bei längeren Ketten gibt ein Lokant die erste Position der Mehrfachbindung an, z. B. But‑1‑en vs. But‑2‑en (Positionsisomerie).</p><p>Um eine C–C‑Einfachbindung sind die Molekülteile frei drehbar; um eine <strong>C=C‑Doppelbindung</strong> ist die freie Drehung jedoch <strong>blockiert</strong>. Tragen beide beteiligten C‑Atome je zwei <em>verschiedene</em> Substituenten, entstehen zwei räumliche Isomere (<strong>E/Z‑Isomerie</strong>):</p><ul><li><strong>(Z)‑Isomer</strong> (<em>zusammen</em>): Die Gruppen höherer Priorität (größere Ordnungszahl des direkt gebundenen Atoms) liegen auf <strong>derselben Seite</strong> der Doppelbindung.</li><li><strong>(E)‑Isomer</strong> (<em>entgegen</em>): Die Gruppen höherer Priorität liegen auf <strong>gegenüberliegenden Seiten</strong>.</li></ul><div class=\"example\"><strong>Beispiel:</strong> Bei But‑2‑en trägt jedes Doppelbindungs‑C eine CH₃‑Gruppe (C: Z = 6) und ein H‑Atom (Z = 1). Liegen beide CH₃ auf derselben Seite, heißt der Stoff <strong>(Z)‑But‑2‑en</strong>; liegen sie schräg gegenüber, heißt er <strong>(E)‑But‑2‑en</strong>.</div>",
    diagram: DIAGRAMS["alkene-alkine-ez"],
    rule: "Alkene: C=C (‑en) · Alkine: C≡C (‑in) · Blockierte Drehbarkeit um C=C führt bei je zwei verschiedenen Gruppen pro C zu (Z)usammen vs. (E)ntgegen",
    terms: [
      ["Alkene (CₙH₂ₙ)", "mindestens eine C=C‑Doppelbindung", "trigonal-planar an C=C (~120°)"],
      ["Alkine (CₙH₂ₙ₋₂)", "mindestens eine C≡C‑Dreifachbindung", "linear um C≡C (180°), z. B. Ethin"],
      ["E/Z‑Isomerie", "(Z) = hohe Prioritäten auf gleicher Seite · (E) = gegenüber", "unmöglich bei zwei gleichen Gruppen am selben C"],
    ],
    quiz: [
      "Warum besitzt But-1-en (CH₂=CH–CH₂–CH₃) KEINE E/Z-Isomerie, But-2-en dagegen schon?",
      "Weil am C‑1 von But-1-en zwei gleiche H‑Atome sitzen; beim Tausch entsteht dasselbe Molekül.",
      "Weil But-1-en eine Dreifachbindung besitzt.",
      "Weil sich um die Doppelbindung von But-1-en alles frei dreht.",
      "E/Z‑Isomerie tritt nur auf, wenn BEIDE C‑Atome der Doppelbindung je zwei unterschiedliche Substituenten tragen.",
    ],
    lab: makeLab("ez-isomerie"),
    exercises: [
      cases(
        "ez-entscheiden",
        [
          cc(
            "Beim Molekül 1,2‑Dichlorethen (ClHC=CHCl) stehen beide Cl‑Atome (Z = 17) oberhalb der C=C‑Achse und beide H‑Atome unten. Welche Konfiguration liegt vor?",
            "(Z)‑1,2‑Dichlorethen",
            ["(E)‑1,2‑Dichlorethen", "Keine E/Z‑Isomerie möglich"],
            "Cl hat Z = 17 > H (Z = 1); beide Cl liegen zusammen auf derselben Seite → (Z).",
            "Auf derselben Seite → (Z)usammen oder (E)ntgegen?",
          ),
          cc(
            "Welche Bindung und welchen Winkel besitzt das Ethin-Molekül (H–C≡C–H)?",
            "Eine C≡C‑Dreifachbindung; das ganze Molekül ist linear (180°).",
            ["Eine C=C‑Doppelbindung; gewinkelt 120°.", "Nur Einfachbindungen; Tetraeder 109,5°."],
            "Zwei Bindungspartner an jedem C ohne freie Paare ergeben nach EPA 180°.",
            "Wie viele Bindungsrichtungen hat jedes C in Ethin?",
          ),
        ],
        [
          cc(
            "Warum zeigt Ethin (H–C≡C–H) niemals E/Z-Isomerie?",
            "Jedes C der Dreifachbindung trägt nur einen einzigen weiteren Bindungspartner in linearer Anordnung.",
            ["Weil Ethin aus Ionen besteht.", "Weil Dreifachbindungen sich schneller drehen als Doppelbindungen."],
            "Für Oben/Unten auf einer Seite braucht jedes C zwei verschiedene Partner.",
            "Wie viele Reste sitzen an einem Alkin‑C außer der C≡C‑Bindung?",
          ),
          cc(
            "Benenne CH₃–CH₂–CH=CH₂ systematisch nach IUPAC!",
            "But‑1‑en",
            ["But‑3‑en", "But‑1‑in"],
            "4 C‑Atome mit Doppelbindung; man zählt von rechts, damit C=C bei Position 1 startet.",
            "Von welchem Kettenende bekommt die Doppelbindung die kleinste Nummer?",
          ),
        ],
      ),
      cases(
        "alken-alkin-namen",
        [
          cc(
            "Wie lautet die Endung für Kohlenwasserstoffe mit einer C≡C‑Dreifachbindung?",
            "‑in (Alkine)",
            ["‑en (Alkene)", "‑an (Alkane)"],
            "Alkan (Einfach), Alken (Doppel), Alkin (Dreifachbindung).",
            "Achte auf den Vokalwechsel a → e → i!",
          ),
          cc(
            "Wie viele Wasserstoffatome besitzt Pent‑1‑in (C₅‑Alkin mit einer Dreifachbindung)?",
            "8 H‑Atome (C₅H₈)",
            ["10 H‑Atome (C₅H₁₀)", "12 H‑Atome (C₅H₁₂)"],
            "Allgemeine Formel für Alkine mit 1 Dreifachbindung: CₙH₂ₙ₋₂ → 2 · 5 − 2 = 8.",
            "Jede zusätzliche Bindung zwischen C‑Atomen spart 2 H‑Atome.",
          ),
        ],
        [
          cc(
            "Ein C=C‑Molekül trägt links –F (Z = 9) oben und –H (Z = 1) unten; rechts –Br (Z = 35) unten und –CH₃ (Z = 6) oben. Wie heißt die Konfiguration?",
            "(E)‑Konfiguration",
            ["(Z)‑Konfiguration", "Gar keine E/Z‑Isomerie"],
            "Links hat F (Z = 9, oben) höhere Priorität; rechts hat Br (Z = 35, unten) höhere Priorität → gegenüber = (E)!",
            "Vergleiche die Ordnungszahlen direkt am C=C auf beiden Seiten!",
          ),
          cc(
            "Wieso unterscheiden sich (E)‑ und (Z)‑But‑2‑en trotz gleicher Verknüpfung leicht in Schmelz- und Siedetemperatur?",
            "Ihre unterschiedliche räumliche Anordnung verändert die Molekülform und Ladungsverteilung im Raum.",
            ["Weil sie verschiedene Atommassen besitzen.", "Weil (Z)‑Isomere keine Kohlenstoffatome enthalten."],
            "Unterschiedliche Geometrie beeinflusst Packung und zwischenmolekulare Anziehung.",
            "Sind Stereoisomere in allen Stoffeigenschaften identisch?",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 9, {
    id: "nachweis-mehrfachbindungen",
    title: "Nachweis von Mehrfachbindungen",
    subtitle: "Alkane von Alkenen und Alkinen mit Bromwasser im Dunkeln oder KMnO₄ unterscheiden",
    bindings: { NTG: 4 },
    profil: true,
    why: "Zwei farblose Flüssigkeiten im Labor: Hexan oder Hex-1-en? Mit einem einzigen Tropfen Bromwasser im Dunkeln erkennst du den Unterschied in einer Sekunde.",
    html: "<p>Gesättigte Alkane und Cycloalkane besitzen ausschließlich C–C‑Einfachbindungen. Ungesättigte <strong>Alkene</strong> (C=C) und <strong>Alkine</strong> (C≡C) tragen dagegen reaktive <strong>Mehrfachbindungen</strong>, die sich experimentell eindeutig nachweisen lassen:</p><ul><li><strong>Bromwasser-Probe (im Dunkeln):</strong> Schüttelt man ein Alken oder Alkin mit braunem Bromwasser unter Lichtausschluss, entfärbt sich die Lösung <strong>sofort</strong>. Gesättigte Alkane (wie Hexan oder Cyclohexan) lassen das Bromwasser im Dunkeln braun (Licht wird ausgeschlossen, weil UV‑Licht bei Alkanen eine langsame Ersatzreaktion starten würde).</li><li><strong>Baeyer‑Probe:</strong> Violette Kaliumpermanganat-Lösung (KMnO₄) verfärbt sich beim Schütteln mit einem Alken oder Alkin rasch unter Abscheidung eines braunen Niederschlags (Braunstein); Alkane reagieren nicht.</li></ul><div class=\"example\"><strong>Beispiel:</strong> Cyclohexan (nur Einfachbindungen) und Cyclohexen (eine C=C‑Doppelbindung) riechen beide benzinartig. Im verdunkelten Reagenzglas entfärbt nur Cyclohexen sofort das braune Bromwasser.</div>",
    diagram: DIAGRAMS["nachweis-mehrfachbindungen"],
    rule: "Bromwasser im Dunkeln: Alkene & Alkine entfärben sofort, Alkane bleiben braun · Lichtausschluss verhindert Fehlreaktion der Alkane",
    terms: [
      ["Bromwasser-Probe", "braun → farblos (sofort, ohne Licht)", "positiver Nachweis für C=C und C≡C"],
      ["Baeyer-Probe", "KMnO₄ violett → brauner Niederschlag", "Alternativnachweis für Mehrfachbindungen"],
      ["Blind- und Lichtkontrolle", "Versuch im Dunkeln durchführen", "schließt langsame Lichtreaktion von Alkanen aus"],
    ],
    quiz: [
      "Warum muss die Bromwasser-Probe zur Unterscheidung von Hexan und Hex-1-en im Dunkeln (ohne grelles UV-Licht) durchgeführt werden?",
      "Weil bei starker Belichtung auch das gesättigte Alkan Hexan langsam mit Brom reagieren und entfärben würde.",
      "Weil Hex-1-en nur bei völliger Dunkelheit flüssig bleibt.",
      "Weil Bromwasser im Licht explodiert.",
      "Im Dunkeln reagiert ausschließlich die Mehrfachbindung sofort; gesättigte Alkane bleiben unverändert braun.",
    ],
    lab: makeLab("mehrfachbindung-nachweis"),
    exercises: [
      cases(
        "mehrfachbindung-probe",
        [
          cc(
            "Du gibst im Dunkeln jeweils 5 Tropfen Bromwasser zu Cyclohexan und zu Cyclohexen. Was beobachtest du?",
            "Cyclohexen entfärbt das Bromwasser sofort; Cyclohexan bleibt braun.",
            ["Beide Proben entfärben sich sofort.", "Cyclohexan entfärbt sich, Cyclohexen bleibt braun."],
            "Nur Cyclohexen besitzt eine C=C‑Doppelbindung; Cyclohexan ist ein gesättigter Ring.",
            "Welcher Stoff ist ungesättigt?",
          ),
          cc(
            "Woran erkennst du eine positive Baeyer-Probe (Kaliumpermanganat)?",
            "Die violette Lösung entfärbt sich und es entsteht ein brauner Niederschlag.",
            ["Die Lösung leuchtet neongrün.", "Es entsteht eine weiße Flamme."],
            "Kaliumpermanganat reagiert mit Mehrfachbindungen zu Braunstein.",
            "Welche Farbe hat KMnO₄ am Anfang?",
          ),
        ],
        [
          cc(
            "Eine unbekannte farblose Flüssigkeit entfärbt Bromwasser im Dunkeln NICHT, brennt aber rußend. Zu welcher Klasse gehört sie am ehesten?",
            "Zu den gesättigten Cycloalkanen (z. B. Cyclohexan) oder Alkanen – sie enthält keine C=C/C≡C‑Bindung.",
            ["Es muss ein Alkin sein.", "Es ist mit Sicherheit Hex-1-en."],
            "Da Bromwasser braun bleibt, fehlt eine nachweisbare Mehrfachbindung.",
            "Wie reagiert ein Alken im Dunkeln mit Bromwasser?",
          ),
          cc(
            "Was passiert auf Molekülebene ganz allgemein bei der schnellen Entfärbung von Brom mit Ethen?",
            "Brom-Atome lagern sich an die beiden C‑Atome der Doppelbindung an, sodass aus C=C eine Einfachbindung wird.",
            ["Ethen zerfällt dabei in einzelne C‑Atome.", "Ethen gibt nur Wärme ab, ohne zu reagieren."],
            "Die Doppelbindung öffnet sich und bindet die zwei Brom-Atome.",
            "Bleibt beim entfärbten Produkt elementares Br₂ übrig?",
          ),
        ],
      ),
      cases(
        "mehrfachbindung-sicherheit",
        [
          cc(
            "Warum führt nur die Lehrkraft die Versuche mit Bromwasser im Abzug durch?",
            "Brom wirkt stark reizend, giftig und umweltgefährdend (Dämpfe nicht einatmen!).",
            ["Weil Bromwasser bei Berührung sofort gefriert.", "Weil der Abzug den Raum beleuchtet."],
            "Bromdämpfe schädigen Atemwege und Schleimhäute schwer.",
            "Welche Schutzmaßnahme gehört zu giftigen, flüchtigen Halogenen?",
          ),
          cc(
            "Welche Verbindungsklasse lässt sich durch die schnelle Bromwasser-Probe bei Raumtemperatur im Dunkeln sicher nachweisen?",
            "Alkene und Alkine (Verbindungen mit C=C‑ oder C≡C‑Mehrfachbindung)",
            ["Nur Edelgase", "Nur Kochsalzlösungen"],
            "Beide ungesättigten Kohlenwasserstoffklassen entfärben Bromwasser im Dunkeln rasch.",
            "Welche Strukturmerkmale lösen die sofortige Entfärbung aus?",
          ),
        ],
        [
          cc(
            "Ein Fläschchen enthält angeblich reines Heptan, entfärbt aber im Dunkeln sofort 2 Tropfen Bromwasser. Was schließt du daraus?",
            "Die Probe ist nicht reines Heptan, sondern enthält ein ungesättigtes Alken oder Alkin als Verunreinigung.",
            ["Heptan besitzt im Sommer immer eine Doppelbindung.", "Das Bromwasser war verdorben und hat sich selbst entfärbt."],
            "Reines gesättigtes Heptan entfärbt Bromwasser im Dunkeln nicht.",
            "Was zeigt eine sofortige Entfärbung im Dunkeln zuverlässig an?",
          ),
          cc(
            "Warum löst sich braunes Brom beim vorsichtigen Schütteln mit Hexan zunächst mit brauner Farbe im Hexan, statt sich zu entfärben?",
            "Unpolares Brom löst sich physikalisch im unpolaren Hexan, reagiert aber ohne Licht chemisch nicht.",
            ["Weil Hexan ein Metall ist.", "Weil Wasser schwerer ist als Hexan und das Brom verschluckt."],
            "Ohne chemische Reaktion bleibt die charakteristische Farbe von gelöstem Br₂ erhalten.",
            "Findet im Dunkeln zwischen Hexan und Br₂ eine chemische Reaktion statt?",
          ),
        ],
      ),
    ],
  }),
];

export const STAGE_MOLECULES: Stage = {
  id,
  stageNumber: 4,
  title: "Moleküle: Orbitalmodell und räumlicher Bau",
  subtitle: "Von Valenzorbitalen über EPA‑Geometrie und Formeln zu Kohlenwasserstoffen",
  icon: "⬡",
  iconSvg: ICON_SVG,
  accent: "#7c3aed",
  badgeTitle: "Molekül-Architekt",
  lehrplanLabel: "C9 LB 4 (NTG)",
  lessons: [...LESSONS_4A, ...LESSONS_4B],
};
