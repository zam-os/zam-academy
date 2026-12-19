import { PSE_20 } from "../chemistry/model";
import { round } from "../exercises/format";
import { makeLab } from "../lab/definitions";
import type { Stage } from "../model/types";
import { DIAGRAMS } from "./diagrams";
import { cases, cc, lesson, numberField, withSlips } from "./helpers";

const id = "atombau";

const ICON_SVG = `<svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
  <circle cx="16" cy="16" r="12" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2.5 2"/>
  <circle cx="16" cy="16" r="7.5" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="16" cy="16" r="3.2" fill="currentColor"/>
  <circle cx="28" cy="16" r="2.2" fill="#facc15" stroke="currentColor" stroke-width="1"/>
</svg>`;

export const STAGE_ATOMBAU: Stage = {
  id,
  stageNumber: 2,
  title: "Atombau und gekürztes Periodensystem",
  subtitle: "Vom Kern-Hülle-Modell zum Energiestufenmodell, Spektren, Isotopen und der Edelgasregel",
  icon: "⚛",
  iconSvg: ICON_SVG,
  accent: "#2563eb",
  badgeTitle: "Atommodell-Kenner",
  lehrplanLabel: "C9 LB 2 (NTG) · C9 LB 5 (HG–SWG)",
  lessons: [
    lesson(id, 1, {
      id: "ionisierungsenergie-stufen",
      title: "Ionisierungsenergie und Energiestufenmodell",
      subtitle: "Aufeinanderfolgende Ionisierungsenergien als Beleg für Energiestufen in der Atomhülle",
      bindings: { NTG: 2, CH: 5 },
      why: "Rutherfords Kern‑Hülle‑Modell erklärt noch nicht, warum sich Elektronen nicht beliebig leicht aus dem Atom entfernen lassen. Die Ionisierungsenergien enthüllen die Stufenordnung der Hülle.",
      html: "<p>Die <strong>Ionisierungsenergie (IE)</strong> gibt an, welche Energie mindestens nötig ist, um ein Elektron vollständig aus einem einzelnen, gasförmigen Atom (oder Ion) zu entfernen. Misst man beim schrittweisen Ablösen aller Elektronen eines Atoms die 1., 2., 3. … Ionisierungsenergie, erkennt man charakteristische <strong>Sprünge</strong>.</p><p>Innerhalb derselben Stufe steigen die Werte mäßig an, weil der positiv geladene Kern jedes weitere Elektron stärker festhält. Sobald aber das nächste Elektron aus einer <strong>tieferen, kernnäheren Energiestufe</strong> stammt, schnellt die Ionisierungsenergie sprunghaft hoch (oft um das Fünf- bis Zehnfache). Daraus folgt das <strong>Energiestufenmodell</strong>: Elektronen der Atomhülle besitzen bestimmte Energiezustände. Auf der 1. Stufe (n = 1) finden bis zu <strong>2</strong>, auf der 2. Stufe (n = 2) bis zu <strong>8</strong> und auf der 3. Stufe bis Kalzium ebenfalls bis zu <strong>8 Elektronen</strong> Platz (<strong>Elektronenkonfiguration</strong>, z. B. Na: 2 | 8 | 1).</p><div class=\"example\"><strong>Beispiel:</strong> Bei Magnesium (Z = 12) gilt IE₁ = 738 kJ/mol, IE₂ = 1451 kJ/mol – dann springt IE₃ auf 7733 kJ/mol! Die zwei äußersten Elektronen sitzen auf der 3. Energiestufe (Valenzelektronen), das dritte Elektron stammt bereits aus der voll besetzten 2. Stufe.</div>",
      diagram: DIAGRAMS["ionisierungsenergie-stufen"],
      rule: "Ein sprunghafter Anstieg der Ionisierungsenergie zeigt den Wechsel in eine kernnähere Energiestufe · Besetzung der Hauptgruppenelemente bis Z = 20: 2 / 8 / 8 / 2",
      terms: [
        ["Ionisierungsenergie", "Energie zum Entfernen eines Elektrons (kJ/mol)", "wird für innere Stufen extrem groß"],
        ["Energiestufenmodell", "n = 1 (max. 2 e⁻) · n = 2 (max. 8 e⁻)", "erklärt Ordnungsprinzip der Perioden"],
        ["Elektronenkonfiguration", "Verteilung auf die Stufen, z. B. Mg: 2 | 8 | 2", "äußerste Stufe enthält die Valenzelektronen"],
      ],
      quiz: [
        "Bei einem Element der 3. Periode liegt der große Sprung der Ionisierungsenergie zwischen IE₃ = 2745 kJ/mol und IE₄ = 11577 kJ/mol. Wie viele Valenzelektronen hat es?",
        "Genau 3 Valenzelektronen (das 4. stammt bereits aus der 2. Energiestufe).",
        "Genau 4 Valenzelektronen auf der äußersten Stufe.",
        "Nur 1 Valenzelektron, weil IE₁ am kleinsten ist.",
        "Die ersten drei Elektronen ließen sich noch mit moderater Energie abspalten; das vierte sitzt bereits eine Stufe tiefer am Kern.",
      ],
      lab: makeLab("energiestufen"),
      exercises: [
        cases(
          "ie-sprung",
          [
            cc(
              "Warum ist IE₂ bei Natrium (4562 kJ/mol) fast zehnmal so groß wie IE₁ (496 kJ/mol)?",
              "Das 1. Elektron ist das einzige Valenzelektron auf der 3. Stufe; das 2. liegt viel näher am Kern in der 2. Stufe.",
              ["Weil Natrium ein Edelgas ist.", "Weil beim zweiten Mal zwei Elektronen auf einmal fliegen."],
              "Der große Energieabstand zwischen 3. und 2. Energiestufe verursacht den Sprung.",
              "Auf welcher Energiestufe sitzt das 2. Elektron bei Natrium?",
            ),
            cc(
              "Wie lautet die Elektronenkonfiguration des Sauerstoffatoms (Z = 8) im Energiestufenmodell?",
              "2 Elektronen auf der 1. Stufe, 6 auf der 2. Stufe (2 | 6)",
              ["4 Elektronen auf der 1. Stufe, 4 auf der 2. Stufe", "8 Elektronen auf der 1. Stufe"],
              "Die 1. Energiestufe fasst maximal 2 Elektronen; die übrigen 6 sitzen auf Stufe 2.",
              "Wie viele Elektronen passen maximal auf die 1. Energiestufe?",
            ),
          ],
          [
            cc(
              "Bei Element X gilt: IE₁ = 900, IE₂ = 1757, IE₃ = 14849 kJ/mol. Zu welcher Hauptgruppe gehört X?",
              "2. Hauptgruppe (2 Valenzelektronen)",
              ["3. Hauptgruppe", "1. Hauptgruppe"],
              "Der riesige Sprung liegt nach dem 2. Elektron → 2 Elektronen auf der äußersten Energiestufe.",
              "Nach welchem Elektron erfolgt der gewaltige Sprung?",
            ),
            cc(
              "Warum nimmt die erste Ionisierungsenergie innerhalb der 1. Hauptgruppe von Lithium zu Natrium und Kalium ab?",
              "Das äußerste Valenzelektron sitzt auf immer weiter vom Kern entfernten Energiestufen und wird schwächer angezogen.",
              ["Weil Kalium weniger Protonen im Kern hat als Lithium.", "Weil Natrium keine Valenzelektronen besitzt."],
              "Größerer Abstand zum Kern und stärkere Abschirmung durch innere Elektronen erleichtern die Abgabe.",
              "Wie verändert sich der Kernabstand des Valenzelektrons von Periode 2 nach Periode 4?",
            ),
          ],
        ),
        cases(
          "ie-konfiguration",
          [
            cc(
              "Welches Element hat die Elektronenkonfiguration 2 | 8 | 7?",
              "Chlor (Z = 17, 3. Periode, 7. Hauptgruppe)",
              ["Fluor (Z = 9)", "Argon (Z = 18)"],
              "2 + 8 + 7 = 17 Elektronen → Ordnungszahl 17 (Chlor).",
              "Addiere alle Elektronen der drei Stufen zur Ordnungszahl Z!",
            ),
            cc(
              "Welche Aussage zum Kern-Hülle-Modell wird erst durch das Energiestufenmodell ergänzt?",
              "Die Elektronen in der Hülle bewegen sich auf unterschiedlich energiereichen Niveaus statt alle gleich gebunden zu sein.",
              ["Dass das Atom einen positiven Kern besitzt.", "Dass Protonen im Kern sitzen."],
              "Rutherford kannte Kern und Hülle, aber noch keine Energiestufen.",
              "Was weiß man über die Hülle durch die Ionisierungsenergien zusätzlich?",
            ),
          ],
          [
            cc(
              "Wie ändert sich IE₁ grundsätzlich innerhalb der 2. Periode von Lithium nach Neon (abgesehen von kleinen Detailsprüngen)?",
              "IE₁ steigt tendenziell stark an, weil die Kernladungszahl bei gleicher Stufenzahl wächst.",
              ["IE₁ fällt auf null ab.", "IE₁ bleibt für alle acht Elemente exakt gleich."],
              "Mehr Protonen ziehen die Elektronen derselben Energiestufe fester an den Kern.",
              "Wie verändert sich die Kernanziehung auf derselben Stufe von links nach rechts?",
            ),
            cc(
              "Ein Element besitzt besetzte Energiestufen 1, 2 und 3 und genau 6 Valenzelektronen. Welches Element ist es?",
              "Schwefel (Z = 16, Konfiguration 2 | 8 | 6)",
              ["Sauerstoff (Z = 8)", "Silicium (Z = 14)"],
              "3 besetzte Stufen → 3. Periode; 6 Valenzelektronen → 6. Hauptgruppe → Schwefel.",
              "Zähle 2 + 8 + 6 zusammen!",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 2, {
      id: "flammenfaerbung-spektren",
      title: "Flammenfärbung und Linienspektren",
      subtitle: "Charakteristische Lichtemission beim Elektronenrücksprung als Fingerabdruck der Atome",
      bindings: { NTG: 2 },
      profil: true,
      why: "Woher weiß man, aus welchen Elementen ferne Sterne bestehen – und warum leuchtet Natrium in Straßenlaternen gelb? Die Lösung liegt im Sprung zwischen Energiestufen.",
      html: "<p>Bringt man bestimmte Metallsalze in die entleuchtete Brennerflamme, leuchtet sie in typischen Farben: <strong>Natrium</strong> färbt gelb, <strong>Lithium</strong> karminrot, <strong>Kalium</strong> violett, <strong>Calcium</strong> ziegelrot, <strong>Barium</strong> fahlgrün und <strong>Kupfer</strong> blaugrün. Zerlegt man dieses Licht mit einem Prisma oder Spektroskop, sieht man kein durchgehendes Regenbogenband, sondern scharfe einzelne Linien auf dunklem Grund: ein <strong>Linienspektrum</strong>.</p><p>Das Energiestufenmodell erklärt diesen Befund: Durch die Hitze der Flamme nehmen Elektronen eine genau passende Energieportion auf und springen auf eine <strong>höhere Energiestufe</strong> (angeregter Zustand). Fällt das Elektron zurück in eine tiefere Stufe, gibt es die Energiedifferenz als Licht einer ganz bestimmten Wellenlänge ab. Da jedes Element eigene Abstände zwischen seinen Energiestufen hat, ist sein Linienspektrum ein eindeutiger <strong>atomarer Fingerabdruck</strong>.</p><div class=\"example\"><strong>Beispiel:</strong> Schaut man durch ein Spektroskop auf eine gelb leuchtende Kochsalz-Flamme, leuchtet besonders hell die gelbe Natrium‑D‑Linie bei 589 nm. Selbst wenn viele Salze gemischt sind, trennt das Spektrum ihre Linien sauber auf.</div>",
      diagram: DIAGRAMS["flammenfaerbung-spektren"],
      rule: "Elektron fällt von höherer auf tiefere Energiestufe → sendet Licht genau passender Wellenlänge aus · Linienspektrum = Fingerabdruck des Elements",
      terms: [
        ["Flammenfärbung", "Li karminrot · Na gelb · K violett · Ca ziegelrot · Ba fahlgrün · Cu blaugrün", "schneller qualitativer Nachweis"],
        ["Linienspektrum", "einzelne scharfe Farblinien", "Beweis für diskrete Energiestufen statt beliebiger Energien"],
        ["Anregung & Emission", "Energieaufnahme hebt Elektron; Rücksprung sendet Licht aus", "ΔE bestimmt die Wellenlänge (Farbe)"],
      ],
      quiz: [
        "Warum liefert ein angeregtes Gas im Spektroskop einzelne scharfe Linien statt eines lückenlosen Regenbogens?",
        "Weil Elektronen nur zwischen fest definierten Energiestufen springen und daher nur bestimmte Lichtenergien aussenden.",
        "Weil im Gas nicht genügend Atome vorhanden sind.",
        "Weil Glas im Spektroskop die übrigen Farben schluckt.",
        "Die scharfen Linien belegen, dass nur diskrete Energieabstände in der Atomhülle erlaubt sind.",
      ],
      lab: makeLab("linienspektrum"),
      exercises: [
        cases(
          "spektren-zuordnen",
          [
            cc(
              "Eine Probe zeigt in der Brennerflamme eine intensiv gelbe Färbung und eine helle Linie bei 589 nm. Welches Element ist enthalten?",
              "Natrium",
              ["Kupfer", "Lithium"],
              "Gelbe Flammenfärbung (589 nm) ist typisch für Natrium-Ionen/Atome.",
              "Welches Alkalimetall leuchtet gelb?",
            ),
            cc(
              "Welche Flammenfarbe zeigen Lithiumsalze?",
              "Karminrot",
              ["Gelb", "Blaugrün"],
              "Lithium färbt die Flamme karminrot (Linie bei 671 nm).",
              "Unterscheide Lithium (karminrot) von Calcium (ziegelrot) und Kupfer (blaugrün).",
            ),
          ],
          [
            cc(
              "Im Licht eines entfernten Sterns entdeckt man genau dieselben Spektrallinien, die Wasserstoff und Helium im Labor aussenden. Was beweist das?",
              "In der Sternatmosphäre kommen Wasserstoff und Helium vor.",
              ["Dass auf dem Stern Brennerflammen brennen.", "Dass Sterne keine Energiestufen haben."],
              "Spektrallinien hängen nur von den atomaren Energiestufen eines Elements ab – überall im Universum gleich.",
              "Warum ist das Linienspektrum ein eindeutiger Fingerabdruck?",
            ),
            cc(
              "Eine Mischung enthält Natrium- und Kaliumsalze. Mit bloßem Auge überdeckt das grelle Gelb alles. Wie weist man Kalium trotzdem nach?",
              "Mithilfe eines Spektroskops (oder Kobaltglas), um die charakteristischen Kalium-Linien getrennt zu beobachten.",
              ["Durch Abkühlen auf 0 °C.", "Gar nicht, Kalium hat kein Linienspektrum."],
              "Das Spektroskop zerlegt das Mischlicht in die Einzellinien jedes Elements.",
              "Welches Gerät trennt überlagerte Farben in Wellenlängen auf?",
            ),
          ],
        ),
        cases(
          "spektren-deuten",
          [
            cc(
              "Wann genau wird beim Flammenversuch das charakteristische Licht ausgesendet?",
              "Wenn angeregte Elektronen wieder auf tiefere Energiestufen zurückfallen.",
              ["Nur wenn Elektronen den Atomkern verlassen.", "Bevor der Brenner überhaupt eingeschaltet wird."],
              "Beim Zurückfallen wird die zuvor aufgenommene Energie als Licht frei.",
              "Wird Licht bei der Anregung oder beim Rücksprung abgegeben?",
            ),
            cc(
              "Welche Elemente zeigen grüne bzw. blaugrüne Flammenfärbungen?",
              "Barium (fahlgrün) und Kupfer (blaugrün)",
              ["Natrium und Kalium", "Calcium und Lithium"],
              "Barium leuchtet fahlgrün, Kupfer blaugrün.",
              "Prüfe das Labor zur Flammenfärbung.",
            ),
          ],
          [
            cc(
              "Warum belegt das Linienspektrum die Richtigkeit des Energiestufenmodells gegenüber einem Modell mit beliebig möglichen Elektronenenergien?",
              "Bei beliebigen Energien entstünde ein kontinuierliches Band aller Farben; diskrete Linien zeigen nur erlaubte Stufendifferenzen.",
              ["Weil alle Atome gleich viele Linien haben.", "Weil Elektronen keine Masse besitzen."],
              "Nur feste Energieabstände zwischen Stufen erzeugen scharf getrennte Linien.",
              "Was würde man sehen, wenn Elektronen jeden beliebigen Energiewert annehmen könnten?",
            ),
            cc(
              "Warum leuchtet der Metalldraht selbst in der heißen Flamme eher in einem gleichmäßigen Glühen statt in wenigen Linien?",
              "Im festen Metallgitter liegen viele dicht gedrängte Zustände vor; isolierte Atome im Gas zeigen scharfe Linienspektren.",
              ["Weil Feststoffe keine Elektronen enthalten.", "Weil Metallatome in der Flamme zu Gold werden."],
              "Scharfe atomare Linienspektren entstehen durch freie Atome in der Gasphase.",
              "Unterscheiden sich isolierte Gasatome und Festkörper im Spektrum?",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 3, {
      id: "gekuerztes-pse",
      title: "Gekürztes Periodensystem: Protonen, Nukleonen, Perioden und Hauptgruppen",
      subtitle: "Ordnungszahl Z, Nukleonenzahl A, Perioden und Hauptgruppen sicher aus dem PSE ablesen",
      bindings: { NTG: 2, CH: 5 },
      why: "Das gekürzte Periodensystem (Hauptgruppenelemente ohne Nebengruppen) ist deine wichtigste Landkarte in der Chemie: Ein Blick verrät Kernbau und Außenelektronen.",
      html: "<p>Im <strong>gekürzten Periodensystem</strong> stehen die Hauptgruppenelemente in acht Spalten (<strong>Hauptgruppen I bis VIII</strong>) und waagerechten Zeilen (<strong>Perioden 1 bis 7</strong>). Jedes Kästchen liefert entscheidende Zahlen zum Feinbau des Atoms:</p><ul><li>Die <strong>Ordnungszahl (Protonenzahl Z)</strong> gibt die Anzahl der positiv geladenen <strong>Protonen</strong> im Kern an. Bei neutralen Atomen ist sie gleich der Gesamtzahl der Elektronen.</li><li>Die <strong>Nukleonenzahl (Massenzahl A)</strong> eines Nuklids ist die Summe aller Kernteilchen: <strong>A = Z + N</strong> (Protonen plus Neutronen).</li><li>Die <strong>Periodennummer</strong> entspricht der Zahl der mit Elektronen besetzten <strong>Energiestufen</strong>.</li><li>Die <strong>Hauptgruppennummer</strong> gibt bei Hauptgruppenelementen direkt die Zahl der <strong>Valenzelektronen</strong> an (Ausnahme Helium: 2 Valenzelektronen in der 8. Hauptgruppe).</li></ul><div class=\"example\"><strong>Beispiel:</strong> Aluminium steht in der 3. Periode, 3. Hauptgruppe (Z = 13, A = 27). Es hat 13 Protonen, 27 − 13 = 14 Neutronen, 3 besetzte Energiestufen (2 | 8 | 3) und 3 Valenzelektronen.</div>",
      diagram: DIAGRAMS["gekuerztes-pse"],
      rule: "Ordnungszahl Z = Protonenzahl (und Elektronenzahl im neutralen Atom) · Nukleonenzahl A = Z + N · Periode = Energiestufen · Hauptgruppe = Valenzelektronen",
      terms: [
        ["Protonenzahl Z", "Anzahl der Protonen im Atomkern", "legt die Elementart fest"],
        ["Nukleonenzahl A", "A = Z + N (Protonen + Neutronen)", "N = A − Z"],
        ["Periode & Hauptgruppe", "Periode = Stufenzahl · Hauptgruppe = Valenzelektronen", "im gekürzten PSE für Hauptgruppenelemente"],
      ],
      quiz: [
        "Phosphor steht in der 3. Periode und 5. Hauptgruppe (Z = 15, Nukleonenzahl A = 31). Wie viele Neutronen und Valenzelektronen besitzt das Atom?",
        "16 Neutronen (31 − 15) und 5 Valenzelektronen.",
        "15 Neutronen und 3 Valenzelektronen.",
        "31 Neutronen und 8 Valenzelektronen.",
        "Neutronen: A − Z = 31 − 15 = 16; die 5. Hauptgruppe gibt 5 Valenzelektronen an.",
      ],
      lab: makeLab("pse-gekuerzt"),
      exercises: [
        {
          id: "nukleonen-rechnen",
          make(rng, level) {
            const sample = rng.pick(PSE_20.filter((e) => e.z >= 3));
            const neutrons = sample.massNumber - sample.z;
            if (level === 1) {
              return {
                prompt: `Bestimme die Anzahl der Neutronen im Kern eines ${sample.name}‑Atoms (Z = ${sample.z}, Nukleonenzahl A = ${sample.massNumber}).`,
                given: [`Ordnungszahl Z = ${sample.z}`, `Nukleonenzahl A = ${sample.massNumber}`],
                formulaHint: "N = A − Z",
                fields: [
                  withSlips(
                    numberField("N =", neutrons, "", 0),
                    [sample.massNumber + sample.z, "Du hast A und Z addiert statt N = A − Z zu rechnen."],
                    [sample.z, "Das ist die Protonenzahl Z, nicht die Neutronenzahl."],
                  ),
                ],
                steps: [
                  `Die Nukleonenzahl A ist die Summe aus Protonen und Neutronen: A = Z + N.`,
                  `N = ${sample.massNumber} − ${sample.z}`,
                  `<strong>${neutrons}</strong>`,
                ],
              };
            }
            return {
              prompt: `Ein Atomkern des Elements ${sample.name} besitzt ${neutrons} Neutronen und ${sample.z} Protonen. Welche Nukleonenzahl A und wie viele Valenzelektronen hat das Atom?`,
              given: [],
              fields: [
                withSlips(
                  numberField("A =", sample.massNumber, "", 0),
                  [Math.abs(neutrons - sample.z), "Die Nukleonenzahl ist die Summe Z + N, nicht die Differenz."],
                ),
                withSlips(
                  numberField("Valenzelektronen =", sample.valence, "", 0),
                  [sample.period, "Du hast die Periodenzahl (Energiestufen) statt der Hauptgruppe angegeben."],
                ),
              ],
              steps: [
                `Nukleonenzahl A = Z + N = ${sample.z} + ${neutrons} = ${sample.massNumber}.`,
                `${sample.name} steht in der ${sample.mainGroup}. Hauptgruppe → ${sample.valence} Valenzelektronen.`,
                `<strong>A = ${sample.massNumber}, Valenzelektronen = ${sample.valence}</strong>`,
              ],
            };
          },
        },
        cases(
          "pse-orientierung",
          [
            cc(
              "Was gibt die Periodennummer im gekürzten Periodensystem an?",
              "Die Anzahl der mit Elektronen besetzten Energiestufen",
              ["Die Anzahl der Protonen im Kern", "Die Neutronenzahl des Atoms"],
              "Alle Elemente der 3. Periode (Na bis Ar) nutzen drei Energiestufen.",
              "Was haben Natrium (Z = 11) und Chlor (Z = 17) in der 3. Periode gemeinsam?",
            ),
            cc(
              "Wo findest du die Zahl der Valenzelektronen von Silicium (4. Hauptgruppe, 3. Periode)?",
              "In der Hauptgruppennummer → 4 Valenzelektronen",
              ["In der Periodennummer → 3 Valenzelektronen", "In der Ordnungszahl → 14 Valenzelektronen"],
              "Die Hauptgruppennummer entspricht der Zahl der Elektronen auf der äußersten Energiestufe.",
              "Steht die Valenzelektronenzahl in der Zeile (Periode) oder Spalte (Hauptgruppe)?",
            ),
          ],
          [
            cc(
              "Ein Atom hat die Elektronenkonfiguration 2 | 8 | 2. In welcher Periode und Hauptgruppe steht es im PSE?",
              "3. Periode, 2. Hauptgruppe (Magnesium)",
              ["2. Periode, 3. Hauptgruppe", "3. Periode, 8. Hauptgruppe"],
              "3 Zahlen = 3 Energiestufen (3. Periode); 2 äußere Elektronen = 2. Hauptgruppe.",
              "Zähle die Stufenanzahl und das letzte Glied der Konfiguration!",
            ),
            cc(
              "Warum werden im „gekürzten Periodensystem“ die Nebengruppen zunächst weggelassen?",
              "Bei den 8 Hauptgruppen gelten die einfachen Regeln zwischen Hauptgruppe, Valenzelektronen und Energiestufen ohne Ausnahmen.",
              ["Weil Nebengruppen keine Protonen enthalten.", "Weil Übergangsmetalle keine Atome sind."],
              "Bei Nebengruppenelementen werden innere Stufen aufgefüllt, was erst später betrachtet wird.",
              "Für welche Elemente stimmt die Regel „Hauptgruppe = Valenzelektronen“?",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 4, {
      id: "isotope-modellvergleich",
      title: "Isotope, mittlere Atommasse und Atommodelle im Vergleich",
      subtitle: "Isotope erklären gebrochene Atommassen; Leistung und Grenzen der Atommodelle",
      bindings: { NTG: 2 },
      why: "Warum steht bei Chlor im Periodensystem die Atommasse 35,45 u und nicht einfach 35 u oder 37 u? Isotope klären das Rätsel – und zeigen, wie Modelle wachsen.",
      html: "<p>Die Protonenzahl Z legt eindeutig fest, zu welchem Element ein Atom gehört. Atome desselben Elements können jedoch unterschiedlich viele <strong>Neutronen</strong> im Kern enthalten. Solche Atomarten heißen <strong>Isotope</strong>: gleiche Ordnungszahl Z, aber verschiedene Nukleonenzahl A. Chemisch verhalten sich Isotope fast identisch, weil ihre Elektronenhülle gleich aufgebaut ist.</p><p>In der Natur liegt fast jedes Element als <strong>Isotopengemisch</strong> vor. Die im PSE gedruckte relative Atommasse ist der nach prozentualen Anteilen <strong>gewichtete Mittelwert</strong> aller natürlichen Isotope. Gleichzeitig überblickst du jetzt die Entwicklung der <strong>Atommodelle</strong>: <strong>Daltons Kugelmodell</strong> (Massenerhaltung, Atome als Kugeln; Grenze: erklärt weder Ladungen noch Atomaufbau), <strong>Rutherfords Kern-Hülle-Modell</strong> (Streubefund, Kern mit p⁺ und n⁰, Hülle mit e⁻; Grenze: erklärt keine Linienspektren und Periodizität) und <strong>Energiestufenmodell</strong> (Ionisierungsenergien, Stufen, PSE; Grenze: erklärt noch keine räumlichen Bindungswinkel).</p><div class=\"example\"><strong>Beispiel:</strong> Natürliches Chlor besteht zu 75,8 % aus ³⁵Cl (34,97 u) und zu 24,2 % aus ³⁷Cl (36,97 u): A_r = (75,8 · 34,97 u + 24,2 · 36,97 u) / 100 = 35,45 u.</div>",
      diagram: DIAGRAMS["isotope-modellvergleich"],
      rule: "Isotope = gleiche Protonenzahl Z, verschiedene Neutronenzahl N (verschiedene Nukleonenzahl A) · PSE‑Atommasse = gewichtetes Mittel der natürlichen Isotope",
      terms: [
        ["Isotope", "gleiches Element (gleiches Z), verschiedene A und N", "gleiche Hülle → gleiches chemisches Verhalten"],
        ["Mittlere Atommasse", "A_r = (p₁ · m₁ + p₂ · m₂) / 100", "erklärt Dezimalzahlen im PSE"],
        ["Modellgrenzen", "Dalton → Kern-Hülle → Energiestufen", "neues Experiment erfordert Modellweiterentwicklung"],
      ],
      quiz: [
        "Worin unterscheiden sich zwei Isotope desselben Elements wie Kohlenstoff-12 und Kohlenstoff-14?",
        "Nur in der Anzahl der Neutronen (und damit in Nukleonenzahl und Atommasse), nicht in der Protonenzahl.",
        "In der Anzahl der Protonen im Atomkern.",
        "In der Hauptgruppennummer im Periodensystem.",
        "Beide haben Z = 6 Protonen und 6 Elektronen; C‑12 hat 6 Neutronen, C‑14 hat 8 Neutronen.",
      ],
      lab: makeLab("isotope-modellvergleich"),
      exercises: [
        {
          id: "mittlere-atommasse",
          make(rng, level) {
            const p1 = rng.stepped(20, 80, 10);
            const p2 = 100 - p1;
            const useBor = rng.next() < 0.5;
            const m1 = useBor ? 10 : 35;
            const m2 = useBor ? 11 : 37;
            const elemName = useBor ? "Bor‑Modellprobe" : "Chlor‑Modellprobe";
            const ans = round((p1 * m1 + p2 * m2) / 100, 2);
            return {
              prompt:
                level === 1
                  ? `Eine ${elemName} enthält zu ${p1} % das Isotop mit der Masse ${m1} u und zu ${p2} % das Isotop mit ${m2} u. Berechne die mittlere Atommasse.`
                  : `Ein Massenspektrum liefert für ein Isotopengemisch ${p1} % Teilchen der Masse ${m1} u und ${p2} % Teilchen der Masse ${m2} u. Bestimme die resultierende relative Atommasse im Periodensystem.`,
              given:
                level === 1
                  ? [`Anteil 1: ${p1} % mit ${m1} u`, `Anteil 2: ${p2} % mit ${m2} u`]
                  : [],
              formulaHint: "A_r = (p₁ · m₁ + p₂ · m₂) / 100",
              fields: [
                withSlips(
                  numberField("A_r =", ans, "u", 2),
                  [round((m1 + m2) / 2, 2), "Du hast den einfachen Durchschnitt (50 % / 50 %) berechnet statt mit den Anteilen zu gewichten."],
                  [round((p2 * m1 + p1 * m2) / 100, 2), "Du hast die Prozentanteile den falschen Isotopenmassen zugeordnet."],
                ),
              ],
              steps: [
                `Jede Isotopenmasse wird mit ihrem Prozentanteil gewichtet:`,
                `A_r = (${p1} · ${m1} u + ${p2} · ${m2} u) / 100`,
                `<strong>${ans.toFixed(2).replace(".", ",")} u</strong>`,
              ],
            };
          },
        },
        cases(
          "modell-grenzen",
          [
            cc(
              "Welches Modell erklärt zwar das Gesetz der Massenerhaltung durch Atomumgruppierung, aber nicht das Rutherfordsche Streuexperiment?",
              "Daltons Atommodell (massive, unteilbare Kugeln)",
              ["Energiestufenmodell", "Kern-Hülle-Modell"],
              "Im Streuversuch flogen fast alle Alphateilchen durch die Atome hindurch – unmöglich bei massiven Kugeln.",
              "Welches Modell kannte noch keinen winzigen Kern und keine leere Hülle?",
            ),
            cc(
              "Warum ist die relative Atommasse von Bor mit 10,81 u kein ganzzahliger Wert?",
              "Weil natürliches Bor zu rund 20 % aus ¹⁰B und rund 80 % aus ¹¹B besteht.",
              ["Weil Protonen jeweils 0,81 u wiegen.", "Weil Bor aus 10,81 Elektronen besteht."],
              "Die gemittelte Masse eines Isotopengemischs ist in der Regel nicht ganzzahlig.",
              "Wie viele Isotope hat Bor in der Natur?",
            ),
          ],
          [
            cc(
              "Ein Massenspektrometer misst für natürliches Neon Signale bei 20 u, 21 u und 22 u. Welches Isotop dominiert bei einer Tabellenmasse von 20,18 u?",
              "²⁰Ne (Neon-20) mit rund 90 % Anteil",
              ["²²Ne mit über 90 %", "Alle drei zu genau je einem Drittel"],
              "Da der Mittelwert 20,18 u ganz nah an 20 u liegt, muss ²⁰Ne mit Abstand am häufigsten sein.",
              "Nähe zum Mittelwert verrät das häufigste Isotop!",
            ),
            cc(
              "Wo liegt eine zentrale Grenze des einfachen Energiestufenmodells?",
              "Es erklärt keine räumlichen Bindungswinkel in Molekülen wie Wasser (104,5°) oder Methan (109,5°).",
              ["Es kann keine Ionisierungsenergien einordnen.", "Es widerspricht dem Periodensystem."],
              "Für die räumliche Molekülgeometrie braucht man Orbital- und Elektronenpaarabstoßungsmodell (LB 4).",
              "Welches Thema folgt nach dem Periodensystem in LB 4?",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 5, {
      id: "edelgasregel-ionenladung",
      title: "Edelgaskonfiguration, Edelgasregel und Ionenladungszahl",
      subtitle: "Aus Valenzelektronen die stabile Ionenladung von Kationen und Anionen vorhersagen",
      bindings: { NTG: 2, CH: 5 },
      why: "Warum bildet Natrium stets Na⁺ und niemals Na²⁺, und warum hat das Oxid-Ion genau die Ladung 2−? Die Edelgasregel gibt auf beides eine einfache Antwort.",
      html: "<p>Die Elemente der <strong>8. Hauptgruppe</strong> – die <strong>Edelgase</strong> Helium (He), Neon (Ne), Argon (Ar) usw. – reagieren unter Normalbedingungen kaum. Ihr gemeinsames Merkmal ist eine voll besetzte äußerste Energiestufe mit <strong>8 Valenzelektronen</strong> (Oktett) bzw. <strong>2 Valenzelektronen</strong> beim Helium (Duett): die <strong>Edelgaskonfiguration</strong>.</p><p>Nach der <strong>Edelgasregel</strong> streben viele Hauptgruppenelemente bei Reaktionen diesen besonders energiearmen Zustand an, indem sie Elektronen abgeben oder aufnehmen:</p><ul><li><strong>Metallatome</strong> (Hauptgruppen I, II, III) haben 1, 2 oder 3 Valenzelektronen. Sie geben diese vollständig ab, erreichen die Edelgaskonfiguration des vorhergehenden Edelgases und werden zu positiv geladenen <strong>Kationen</strong> (Ladungszahl +1, +2, +3, z. B. Na⁺, Mg²⁺, Al³⁺).</li><li><strong>Nichtmetallatome</strong> (Hauptgruppen V, VI, VII) haben 5, 6 oder 7 Valenzelektronen. Sie nehmen 3, 2 oder 1 Elektron auf bis zum Oktett und werden zu negativ geladenen <strong>Anionen</strong> (Ladungszahl −3, −2, −1, z. B. N³⁻, O²⁻, Cl⁻).</li></ul><div class=\"example\"><strong>Beispiel:</strong> Schwefel steht in der 6. Hauptgruppe (6 Valenzelektronen). Bis zur Argon-Konfiguration (8 Valenzelektronen) fehlen 2 Elektronen → Schwefel-Atome nehmen 2 e⁻ auf und bilden Sulfid-Ionen S²⁻ (Ladungszahl −2).</div>",
      diagram: DIAGRAMS["edelgasregel-ionenladung"],
      rule: "Edelgaskonfiguration = 8 Valenzelektronen (Helium: 2) · Metalle (HG I–III) geben Valenzelektronen ab → Kationen · Nichtmetalle (HG V–VII) nehmen auf bis 8 → Anionen",
      terms: [
        ["Edelgaskonfiguration", "8 Valenzelektronen (bei He: 2)", "besonders stabiler, energiearmer Zustand"],
        ["Kation-Ladung", "Hauptgruppen I, II, III → +1, +2, +3", "z. B. K⁺, Ca²⁺, Al³⁺"],
        ["Anion-Ladung", "Hauptgruppen V, VI, VII → −3, −2, −1", "z. B. N³⁻, S²⁻, F⁻"],
      ],
      quiz: [
        "Calcium (Z = 20) steht in der 2. Hauptgruppe, Fluor (Z = 9) in der 7. Hauptgruppe. Welche Ionen erwarten wir nach der Edelgasregel?",
        "Ca²⁺ (gibt 2 Elektronen ab) und F⁻ (nimmt 1 Elektron auf).",
        "Ca²⁻ und F⁺.",
        "Ca⁺ und F⁷⁻.",
        "Calcium erreicht mit 2 abgegebenen Elektronen Argon-Konfiguration; Fluor erreicht mit 1 aufgenommenen Elektron Neon-Konfiguration.",
      ],
      lab: makeLab("edelgasregel-ionenladung"),
      exercises: [
        {
          id: "ionenladung-bestimmen",
          make(rng, level) {
            const candidates = PSE_20.filter((e) => e.ionCharge !== null && e.z >= 3 && e.ionCharge !== 0);
            const el = rng.pick(candidates);
            const q = el.ionCharge!;
            const isCation = q > 0;
            const slipMain = isCation ? -q : el.valence;
            const slipHint = isCation
              ? "Ein Metall-Kation entsteht durch Abgabe von Elektronen und ist positiv geladen!"
              : `Du hast die Zahl der Valenzelektronen angegeben, nicht die der fehlenden (aufgenommenen) Elektronen bis 8.`;
            return {
              prompt:
                level === 1
                  ? `${el.name} (${el.symbol}) steht in der ${el.mainGroup}. Hauptgruppe und hat ${el.valence} Valenzelektronen. Welche Ionenladungszahl (mit Vorzeichen) erwartet man nach der Edelgasregel?`
                  : `Ein Atom des Elements ${el.name} (${el.period}. Periode, ${el.mainGroup}. Hauptgruppe) erreicht bei einer Salzbildung Edelgaskonfiguration. Gib die erwartete Ladungszahl des entstehenden Atom-Ions an.`,
              given:
                level === 1 ? [`Hauptgruppe: ${el.mainGroup}`, `Valenzelektronen: ${el.valence}`] : [],
              formulaHint: isCation
                ? "Metall (HG I–III): alle Valenzelektronen abgeben → Ladung = +Valenzelektronen"
                : "Nichtmetall (HG V–VII): auf 8 ergänzen → Ladung = Hauptgruppe − 8",
              fields: [
                withSlips(
                  numberField("Ladungszahl =", q, "", 0),
                  [slipMain, slipHint],
                  [-q, "Vorzeichen prüfen: Elektronenabgabe macht positiv, Aufnahme negativ!"],
                ),
              ],
              steps: [
                isCation
                  ? `${el.name} hat ${el.valence} Valenzelektronen und gibt sie ab, um die vorherige Edelgaskonfiguration zu erreichen.`
                  : `${el.name} hat ${el.valence} Valenzelektronen; bis zur Edelgaskonfiguration (8) nimmt es ${8 - el.valence} Elektronen auf.`,
                `Die Ionenladung beträgt ${q > 0 ? `+${q}` : String(q).replace("-", "−")}.`,
                `<strong>${q > 0 ? `+${q}` : String(q).replace("-", "−")}</strong>`,
              ],
            };
          },
        },
        cases(
          "edelgas-verstaendnis",
          [
            cc(
              "Warum besitzen alle Edelgase außer Helium 8 Valenzelektronen?",
              "Helium gehört zur 1. Periode, deren 1. Energiestufe bereits mit 2 Elektronen voll besetzt ist.",
              ["Weil Helium gar keine Protonen besitzt.", "Weil Helium ein Metall der 2. Hauptgruppe ist."],
              "Die 1. Energiestufe hat nur Platz für zwei Elektronen.",
              "In welcher Periode steht Helium?",
            ),
            cc(
              "Welches Edelgas besitzt dieselbe Elektronenzahl wie das Oxid-Ion O²⁻ (Z = 8)?",
              "Neon (10 Elektronen)",
              ["Helium (2 Elektronen)", "Argon (18 Elektronen)"],
              "O hat 8 Elektronen und nimmt 2 auf → 10 Elektronen wie Neon.",
              "Addiere 8 + 2 Elektronen!",
            ),
          ],
          [
            cc(
              "Warum findet man in der Natur kein stabiles Na²⁺-Ion, obwohl man Natrium theoretisch ein zweites Elektron entreißen kann?",
              "Die 2. Ionisierungsenergie (aus der vollen 2. Stufe) ist extrem hoch und kann durch Gitterenergie meist nicht ausgeglichen werden.",
              ["Weil Natrium gar kein zweites Elektron hat.", "Weil zwei positive Ladungen bei keinem Metall möglich sind."],
              "Nach dem Abgeben des einen Valenzelektrons schützt die stabile Neon-Konfiguration vor weiterem Verlust.",
              "Was zeigt der riesige Sprung zwischen IE₁ und IE₂ bei Natrium?",
            ),
            cc(
              "Welche zwei Ionen besitzen genau die gleiche Elektronenzahl wie Argon (Z = 18)?",
              "Cl⁻ und K⁺ (beide 18 Elektronen)",
              ["Na⁺ und F⁻", "Mg²⁺ und O²⁻"],
              "Cl (17) + 1 = 18; K (19) − 1 = 18. Beide erreichen Argon-Konfiguration.",
              "Welches Element steht direkt vor Argon (17) und direkt nach Argon (19)?",
            ),
          ],
        ),
      ],
    }),
  ],
};
