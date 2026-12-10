import { dElektronenGen, komplex18eGen, quantenzahlenGen } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { triDiagram } from "../lab/diagrams";
import type { Stage } from "../model/types";
import { cases, cc, lesson } from "./helpers";
import { STAGE_ICONS } from "./stage-icons";

export const ATOMBAU: Stage = {
  id: "atombau",
  stageNumber: 2,
  title: "Atombau und koordinative Bindung",
  subtitle: "Emissionsspektren, Quantenzahlen, PSE-Aufbau, Nebengruppen-Ionen und Komplexe",
  icon: "⚛",
  iconSvg: STAGE_ICONS.atombau,
  accent: "#1d4ed8",
  badgeTitle: "Quantenzahlen-Meister",
  lehrplanLabel: "C12 LB 2 (gA): Atombau · C12 LB 2 (eA): Atombau und koordinative Bindung",
  lb: 2,
  lessons: [
    lesson("atombau", 1, {
      id: "spektren-quantenzahlen",
      title: "Emissionsspektren und die vier Quantenzahlen",
      subtitle: "Balmer-Serie · Unterenergiestufen · Natrium-Doppellinie",
      bindings: { gA: 2, eA: 2 },
      why: "Linienspektren und Sprünge der ersten Ionisierungsenergien beweisen, dass Elektronenhüllen aus gestaffelten Unterniveaus bestehen.",
      html: `<p>Regt man Atome in der Flamme oder Gasentladung an, senden sie beim Zurückfallen der Elektronen charakteristische <strong>Linienspektren</strong> aus (z. B. beim Wasserstoff die sichtbare Balmer-Serie auf n = 2). Auch beim Blick auf die ersten Ionisierungsenergien der Hauptgruppen zeigen sich regelmäßige „Knicke“ (Be → B, N → O): Innerhalb derselben Hauptschale existieren verschiedene <strong>Unterenergiestufen</strong>.</p>
<p>Die hochaufgelöste <strong>Natrium-Doppellinie</strong> (589,0 nm und 589,6 nm) spaltet sogar einen einzigen Übergang in zwei eng benachbarte Linien auf. Deshalb reichen zwei Quantenzahlen nicht aus – jedes Elektron wird durch genau <strong>vier Quantenzahlen</strong> beschrieben:</p>
<p><strong>n</strong> (Hauptquantenzahl: 1, 2, 3, …; Schalengröße und Hauptenergie), <strong>l</strong> (Nebenquantenzahl: 0 bis n − 1 entspricht s, p, d, f), <strong>m<sub>l</sub></strong> (Magnetquantenzahl: −l bis +l für die räumliche Orientierung der 2l + 1 Orbitale) und <strong>m<sub>s</sub></strong> (Spinquantenzahl: +½ oder −½).</p>
<div class="example"><strong>Beispiel</strong><p>In der 3. Schale (n = 3) gibt es l = 0 (ein 3s-Orbital), l = 1 (drei 3p-Orbitale) und l = 2 (fünf 3d-Orbitale), also zusammen 1 + 3 + 5 = 9 = 3² Orbitale mit maximal 2 · 3² = 18 Elektronen. Bei der H-α-Linie (n₂ = 3 → n₁ = 2) wird rotes Licht der Wellenlänge λ ≈ 656 nm emittiert.</p></div>
<div class="merke">Vier Quantenzahlen (n, l, m<sub>l</sub>, m<sub>s</sub>) bestimmen jeden Elektronenzustand eindeutig; Schale n fasst höchstens 2n² Elektronen.</div>`,
      diagram: triDiagram("Vom Spektrum zu den vier Quantenzahlen", [
        ["Spektrum", "Balmer & Ionisierung", "Knicke bei IE₁ und Linienspektren zeigen Unterenergiestufen.", "spectrum", "Hα 656 nm", "Hβ 486 nm"],
        ["Doppellinie", "Natrium 589 nm", "Aufspaltung belegt zwei Spinorientierungen (m_s = ±½).", "bars", "n, l, m_l", "Spin m_s = ±½"],
        ["Kapazität", "2n² je Hauptschale", "s (1), p (3), d (5), f (7) Orbitale mit je 2 Elektronen.", "box", "n = 3 → 9 Orbitale", "max. 18 e⁻"],
      ]),
      rule: "Die vier Quantenzahlen sind n ≥ 1, 0 ≤ l ≤ n − 1, −l ≤ m_l ≤ +l und m_s = ±½; je Hauptschale n finden maximal 2n² Elektronen Platz.",
      terms: [
        ["Maximale Elektronenzahl", "N<sub>max</sub> = 2 · n<sup>2</sup>", "n Hauptquantenzahl"],
        ["Unterniveau-Kapazität", "N<sub>max</sub>(l) = 2 · (2l + 1)", "l = 0 (s), 1 (p), 2 (d), 3 (f)"],
        ["Balmer-Formel (H)", "1/λ = R<sub>∞</sub> · (1/2<sup>2</sup> − 1/n<sub>2</sub><sup>2</sup>)", "n₂ = 3, 4, 5, 6 → sichtbare Linien"],
      ],
      quiz: [
        "Welches Experiment erzwingt direkt die Einführung der Spinquantenzahl m_s = ±½?",
        "Die Aufspaltung der gelben Natrium-Linie in die eng benachbarte Natrium-Doppellinie.",
        "Die grüne Flammenfärbung von Barium.",
        "Die höhere Atommasse von Chlor gegenüber Fluor.",
        "Die Natrium-Doppellinie zeigt eine feine Energieaufspaltung desselben 3p-Niveaus durch den Eigendrehimpuls (Spin) des Elektrons.",
      ],
      lab: makeLab("spektren-quantenzahlen"),
      exercises: [
        quantenzahlenGen,
        cases(
          "c12-quanten-cases",
          [
            cc("Warum sinkt die 1. Ionisierungsenergie von Beryllium (Z = 4) zu Bor (Z = 5) leicht ab, obwohl die Kernladung steigt?", "Das 5. Elektron besetzt erstmals das energiereichere 2p-Unterniveau (Abschirmung durch 2s²).", ["Bor hat mehr Neutronen im Kern.", "Beryllium besitzt ein vollbesetztes d-Niveau."], "Der Sprung von s auf das etwas energiereichere p-Unterniveau belegt die Existenz von Unterenergiestufen.", "Vergleiche 2s² mit 2s² 2p¹."),
            cc("Wie viele verschiedene Werte nimmt m_l bei einem d-Unterniveau (l = 2) an?", "5 Werte (−2, −1, 0, +1, +2) für fünf 3d-Orbitale.", ["3 Werte für drei p-Orbitale.", "7 Werte für sieben f-Orbitale."], "Für jede Nebenquantenzahl l gibt es 2l + 1 räumlich verschieden orientierte Orbitale.", "Berechne 2l + 1 für l = 2."),
          ],
          [
            cc("Warum existieren keine 2d-Orbitale?", "Für n = 2 ist maximal l = n − 1 = 1 (p-Niveau) zulässig; l = 2 (d) ist erst ab n = 3 möglich.", ["Weil d-Orbitale nur in Gasen vorkommen.", "Weil in die 2. Schale höchstens 2 Elektronen passen."], "Die Nebenquantenzahl l darf höchstens n − 1 betragen.", "Prüfe die Bedingung 0 ≤ l ≤ n − 1."),
            cc("Warum fällt die 1. Ionisierungsenergie von Stickstoff (Z = 7) zu Sauerstoff (Z = 8) ab?", "Beim 8. Elektron tritt erstmals Spinpaarung in einem schon einfach besetzten 2p-Orbital auf (Abstoßung).", ["Sauerstoff gehört in die 3. Periode.", "Stickstoff hat ein unbesetztes 1s-Orbital."], "Drei halb besetzte 2p-Orbitale bei N sind energetisch günstiger als ein doppelt besetztes 2p-Orbital bei O.", "Vergleiche 2p³ mit 2p⁴."),
          ],
        ),
      ],
    }),

    lesson("atombau", 2, {
      id: "elektronenkonfiguration-pse",
      title: "Elektronenkonfiguration und Bau des Periodensystems",
      subtitle: "Aufbauprinzip · Pauli-Prinzip · Hundsche Regel · Blöcke s, p, d, f",
      bindings: { gA: 2, eA: 2 },
      why: "Das gesamte Periodensystem mit Haupt-, Nebengruppen, Lanthanoiden und Actinoiden folgt unmittelbar aus den drei Besetzungsregeln.",
      html: `<p>Drei Regeln legen fest, wie die Orbitale im Grundzustand eines Atoms besetzt werden:</p>
<ul>
<li><strong>Aufbauprinzip:</strong> Elektronen besetzen zuerst die energetisch günstigsten Orbitale. Wegen der Abschirmung liegt 4s etwas tiefer als 3d (Merkschema nach steigender (n + l)-Summe: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, …).</li>
<li><strong>Pauli-Prinzip:</strong> In einem Atom dürfen niemals zwei Elektronen in allen vier Quantenzahlen übereinstimmen. Jedes Orbital fasst höchstens zwei Elektronen mit antiparallelem Spin (↑↓).</li>
<li><strong>Hundsche Regel:</strong> Energetisch gleichwertige (entartete) Orbitale eines Unterniveaus werden zunächst jeweils einfach mit parallelem Spin besetzt, bevor ein zweites Elektron gepaart wird.</li>
</ul>
<p>Daraus ergibt sich die Einteilung des vollständigen PSE in <strong>s-, p-, d- und f-Block</strong>: Die Lanthanoide (Seltene Erden) füllen schrittweise 4f-, die Actinoide 5f-Orbitale auf.</p>
<div class="example"><strong>Beispiel</strong><p>Kohlenstoff (Z = 6): 1s² 2s² 2p². Die zwei 2p-Elektronen belegen nach Hund zwei verschiedene 2p-Kästchen mit parallelem Spin [↑][↑][ ]. Bei Chrom (Z = 24) und Kupfer (Z = 29) wechselt ein 4s-Elektron ins 3d-Niveau: [Ar] 3d⁵ 4s¹ bzw. [Ar] 3d¹⁰ 4s¹.</p></div>
<div class="merke">Das PSE spiegelt die Orbitalblöcke s (2 Spalten), p (6 Spalten), d (10 Nebengruppen) und f (14 Lanthanoide/Actinoide) exakt wider.</div>`,
      diagram: triDiagram("Die drei Besetzungsregeln und die PSE-Blöcke", [
        ["Aufbauprinzip", "Reihenfolge der Energien", "4s wird vor 3d besetzt (Gang der Orbitalenergien).", "energy-step", "4s zuerst", "dann 3d"],
        ["Pauli & Hund", "Kästchenschreibweise", "Max. 2 e⁻ antiparallel; gleiche Energie erst einfach besetzen.", "bars", "↑  ↑  ↑", "Hundsche Regel"],
        ["PSE-Blöcke", "s · p · d · f", "Hauptgruppen (s, p), Nebengruppen (d), Lanthanoide/Actinoide (f).", "box", "d-Block: 10", "f-Block: 14"],
      ]),
      rule: "Aufbauprinzip (tiefste Energie zuerst), Pauli-Prinzip (max. 2 e⁻ antiparallel pro Orbital) und Hundsche Regel (entartete Orbitale erst einfach besetzen).",
      terms: [
        ["Reihenfolge bis Z = 36", "1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p", "Merkschema der Orbitalenergien"],
        ["PSE-Blöcke", "s (2) · p (6) · d (10) · f (14)", "Spaltenbreite = max. Elektronenzahl des Unterniveaus"],
      ],
      quiz: [
        "Wie verteilen sich die drei 2p-Elektronen im Stickstoff-Atom (Z = 7) auf die drei 2p-Orbitale?",
        "Je ein Elektron mit parallelem Spin pro 2p-Orbital ([↑][↑][↑]).",
        "Zwei Elektronen im ersten 2p-Orbital und eines im zweiten ([↑↓][↑][ ]).",
        "Alle drei Elektronen gemeinsam im ersten 2p-Orbital.",
        "Nach der Hundschen Regel werden entartete Orbitale zuerst einfach mit parallelem Spin besetzt, um Elektronenabstoßung zu minimieren.",
      ],
      lab: makeLab("elektronenkonfiguration-pse"),
      exercises: [
        cases(
          "c12-pse-cases",
          [
            cc("Warum hat der d-Block (Nebengruppen) genau 10 Elemente pro Periode?", "Fünf d-Orbitale fassen nach dem Pauli-Prinzip maximal 5 · 2 = 10 Elektronen.", ["Jede Schale hat 10 p-Orbitale.", "Ein d-Orbital fasst 10 Elektronen."], "Jedes einzelne Orbital fasst maximal 2 Elektronen; 5 d-Orbitale ergeben 10 Plätze.", "Zähle die fünf d-Orbitale."),
            cc("In welchen Block gehören die Lanthanoide (Seltene Erden)?", "f-Block (schrittweise Besetzung der sieben 4f-Orbitale).", ["s-Block (1. Hauptgruppe).", "p-Block (Edelgase)."], "Die 14 Lanthanoide füllen die sieben 4f-Orbitale sukzessive auf.", "7 Orbitale × 2 Elektronen = 14 Elemente."),
          ],
          [
            cc("Ein neutrales Atom endet auf [Ar] 3d³ 4s². Um welches Element handelt es sich?", "Vanadium (Z = 18 + 3 + 2 = 23, 5. Nebengruppe).", ["Titan (Z = 22).", "Chrom (Z = 24)."], "Argon stellt 18 Elektronen, dazu kommen 2 Elektronen in 4s und 3 Elektronen in 3d = 23.", "Addiere 18 + 4s + 3d."),
            cc("Welches Grundprinzip verbietet eine Besetzung [↑↑] innerhalb eines einzigen Kästchens?", "Das Pauli-Prinzip (zwei Elektronen im selben Orbital müssen entgegengesetzten Spin haben).", ["Die Hundsche Regel.", "Die Oktettregel für Halogenide."], "Mit identischem m_s wären alle vier Quantenzahlen der beiden Elektronen gleich – durch Pauli ausgeschlossen.", "Welche Regel steuert den Spin im selben Orbital?"),
          ],
        ),
        dElektronenGen,
      ],
    }),

    lesson("atombau", 3, {
      id: "nebengruppen-ionen",
      title: "Nebengruppen-Ionen und d-Orbital-Stabilität",
      subtitle: "4s-Abgabe vor 3d · halb- und vollbesetzte d-Orbitale · Fe²⁺/Fe³⁺, Cu⁺/Cu²⁺",
      bindings: { gA: 2, eA: 2 },
      why: "Warum bildet Eisen leicht zweifach und dreifach positive Ionen und Kupfer sogar einfach positive Ionen? Die Antwort liegt in den 3d-Elektronen.",
      html: `<p>Bei Nebengruppenelementen liegen 4s- und 3d-Energien sehr dicht beieinander. Während beim neutralen Aufbau 4s vor 3d gefüllt wird, dreht sich die Energieabfolge bei Kationen durch den Wegfall der Kernabschirmung um: <strong>Bei der Ionisation werden stets die äußersten 4s-Elektronen vor den 3d-Elektronen abgegeben.</strong></p>
<p>Dadurch erklärt sich die häufige Oxidationsstufe +II in der ersten Übergangsmetallreihe (Abgabe beider 4s-Elektronen). Abweichende und besonders beständige Ionenladungszahlen entstehen immer dann, wenn eine <strong>halb besetzte (d⁵)</strong> oder <strong>voll besetzte (d¹⁰)</strong> d-Unterschale erreicht wird – diese sind durch Austausch- und Symmetrieenergie besonders stabil.</p>
<div class="example"><strong>Beispiel</strong><p>Eisen (Z = 26, [Ar] 3d⁶ 4s²) bildet Fe²⁺ ([Ar] 3d⁶) durch Abgabe der beiden 4s-Elektronen und wird an Luft leicht weiter zu Fe³⁺ ([Ar] 3d⁵, fünf ungepaarte Elektronen – exakt halb besetzt!) oxidiert. Kupfer ([Ar] 3d¹⁰ 4s¹) erreicht mit Cu⁺ sofort eine vollbesetzte 3d¹⁰-Konfiguration; Zn²⁺ ebenfalls.</p></div>
<div class="merke">3d-Metalle verlieren zuerst 4s-Elektronen; halb- (d⁵) und vollbesetzte (d¹⁰) 3d-Orbitale stabilisieren bestimmte Ionenladungszahlen.</div>`,
      diagram: triDiagram("Ionenbildung in der 4. Periode (d-Block)", [
        ["Ionisation", "4s vor 3d abgeben", "Beim Kation liegt 3d energetisch unter 4s.", "energy-step", "[Ar] 3d⁶ 4s²", "Fe²⁺: [Ar] 3d⁶"],
        ["Halbbesetzt", "3d⁵ (z. B. Fe³⁺, Mn²⁺)", "Jedes der fünf d-Orbitale einfach mit parallelem Spin.", "bars", "Fe³⁺ / Mn²⁺", "3d⁵ stabil"],
        ["Vollbesetzt", "3d¹⁰ (z. B. Cu⁺, Zn²⁺)", "Alle fünf d-Orbitale doppelt besetzt.", "box", "Cu⁺ / Zn²⁺", "3d¹⁰ stabil"],
      ]),
      rule: "Bei Übergangsmetall-Kationen werden 4s-Elektronen vor 3d-Elektronen entfernt; d⁵ und d¹⁰ sind energetisch begünstigt.",
      terms: [
        ["Fe²⁺ vs. Fe³⁺", "[Ar] 3d⁶ vs. [Ar] 3d⁵", "Fe³⁺ erreicht halbbesetzte d-Orbitale"],
        ["Cu⁺ vs. Zn²⁺", "[Ar] 3d¹⁰ vs. [Ar] 3d¹⁰", "beide mit vollbesetztem 3d-Unterniveau"],
      ],
      quiz: [
        "Welche Elektronenkonfiguration hat das Eisen(III)-Ion Fe³⁺ (Z = 26)?",
        "[Ar] 3d⁵",
        "[Ar] 3d³ 4s²",
        "[Ar] 3d⁶ 4s¹",
        "Von [Ar] 3d⁶ 4s² gehen zuerst die beiden 4s-Elektronen und dann ein 3d-Elektron ab; es bleibt das energetisch begünstigte 3d⁵.",
      ],
      lab: makeLab("nebengruppen-ionen"),
      exercises: [
        dElektronenGen,
        cases(
          "c12-nebengruppen-cases",
          [
            cc("Warum tritt Mangan in vielen Verbindungen stabil als Mn²⁺ auf (Z = 25)?", "Mn ([Ar] 3d⁵ 4s²) behält nach Abgabe beider 4s-Elektronen ein halbbesetztes 3d⁵-Niveau.", ["Mn²⁺ erreicht eine Edelgaskonfiguration.", "Mangan besitzt keine 4s-Elektronen."], "Mn²⁺ vereint die leichte 4s-Abgabe mit einem halbbesetzten 3d⁵-Unterniveau.", "Prüfe die 3d-Zahl von Mn (Z = 25)."),
            cc("Welche beiden Ionen sind isoelektronisch mit [Ar] 3d¹⁰?", "Cu⁺ (Z = 29) und Zn²⁺ (Z = 30).", ["Fe²⁺ und Cu²⁺.", "Sc³⁺ und Ti⁴⁺."], "29 − 1 = 28 und 30 − 2 = 28 Elektronen ergeben jeweils [Ar] 3d¹⁰.", "Berechne Z minus Ionenladung."),
          ],
          [
            cc("Scandium (Z = 21, [Ar] 3d¹ 4s²) bildet fast ausschließlich Sc³⁺. Warum?", "Durch Abgabe aller drei Valenzelektronen (4s² und 3d¹) erreicht es die stabile Argon-Edelgaskonfiguration [Ar].", ["Sc³⁺ hat eine halbbesetzte d-Schale.", "Sc³⁺ besitzt zehn d-Elektronen."], "Mit 21 − 3 = 18 Elektronen entspricht Sc³⁺ genau Argon.", "Wie viele Elektronen besitzt Sc³⁺?"),
            cc("Warum ist Chrom im Grundzustand [Ar] 3d⁵ 4s¹ statt [Ar] 3d⁴ 4s²?", "Der Energiegewinn durch das halbbesetzte 3d⁵-Niveau überwiegt den kleinen Abstand zu 4s.", ["Weil 4s-Orbitale immer leer bleiben.", "Weil Chrom 25 Elektronen hat."], "Halbbesetzte d-Orbitale senken die Gesamtenergie spürbar ab.", "Vergleiche d⁴ s² mit d⁵ s¹."),
          ],
        ),
      ],
    }),

    lesson("atombau", 4, {
      id: "komplexe-koordinative-bindung",
      title: "Komplexverbindungen und koordinative Bindung (eA)",
      subtitle: "Donator-Akzeptor-Prinzip · Koordinationspolyeder · Chelateffekt · Anwendungen",
      bindings: { eA: 2 },
      why: "Von der Wasserhärtebestimmung mit EDTA über Berliner Blau bis zu Hämoglobin und Chlorophyll: Überall stabilisieren Liganden ein Metallzentrum koordinativ.",
      html: `<p>Ein <strong>Komplex</strong> besteht aus einem zentralen Metall-Atom oder -Ion (Elektronenpaarakzeptor mit unbesetzten Orbitalen) und umgebenden Molekülen oder Anionen als <strong>Liganden</strong> (Elektronenpaardonatoren mit freien Elektronenpaaren, z. B. H₂O, NH₃, Cl⁻, CN⁻). Zwischen beiden entsteht eine <strong>koordinative Bindung</strong>, bei der beide Bindungselektronen vom Liganden stammen.</p>
<p>Die Anzahl der gebundenen Liganden-Donoratome ist die <strong>Koordinationszahl (KZ)</strong>. Sie bestimmt die räumliche Gestalt (<strong>Koordinationspolyeder</strong>): KZ 6 → <strong>oktaedrisch</strong>, KZ 4 → <strong>tetraedrisch</strong> oder <strong>quadratisch planar</strong> (z. B. Cisplatin [PtCl₂(NH₃)₂]), KZ 2 → <strong>linear</strong> (z. B. [Ag(NH₃)₂]⁺).</p>
<p>Besonders stabil sind Komplexe, wenn das Zentrum gemäß der <strong>18-Elektronen-Regel</strong> Edelgaskonfiguration erreicht oder wenn mehrzähnige <strong>Chelatliganden</strong> wie EDTA⁴⁻ (6-zähnig) mehrere einzähnige Wassermoleküle verdrängen (<strong>Chelateffekt</strong> durch starke Entropiezunahme, da aus wenigen Teilchen viele freie Moleküle werden). Beim Ligandenaustausch wechseln Farbe und Löslichkeit, etwa beim tiefblauen Tetraamminkupfer(II)-Komplex, beim blutroten Eisen(III)-thiocyanat-Komplex, bei Berliner Blau sowie bei biologischen Komplexen wie Hämoglobin (Fe²⁺ im Porphyrinring) und Chlorophyll (Mg²⁺).</p>
<div class="example"><strong>Beispiel</strong><p>[Fe(CN)₆]⁴⁻: Fe²⁺ (Gruppe 8 − 2 = 6 d-Elektronen) + 6 CN⁻-Liganden (je 2 Elektronen) = 6 + 12 = 18 Valenzelektronen. Bei der Reaktion [Ni(H₂O)₆]²⁺ + EDTA⁴⁻ → [Ni(EDTA)]²⁻ + 6 H₂O steigt die Teilchenzahl von 2 auf 7 – ein starker Entropieantrieb.</p></div>
<div class="merke">Zentralteilchen = Elektronenpaarakzeptor, Ligand = Elektronenpaardonator; Chelatliganden erhöhen die Komplexstabilität massiv durch Entropiegewinn.</div>`,
      diagram: triDiagram("Bau und Stabilität von Komplexen", [
        ["Bindung", "Koordinative Bindung", "Ligand liefert das freie Elektronenpaar ins leere Orbital.", "orbital", "M (Akzeptor)", "← :L (Donator)"],
        ["Geometrie", "KZ 2, 4 und 6", "Linear (2), Tetraeder / planar (4), Oktaeder (6).", "ring", "Polyeder", "KZ bestimmt Bau"],
        ["Stabilität", "18-e⁻ & Chelateffekt", "Freisetzung vieler H₂O-Moleküle treibt die Bildung an.", "bars", "EDTA⁴⁻: 6-zähnig", "Teilchenzahl ↑"],
      ]),
      rule: "Koordinative Bindung: Ligand (Donator) → unbesetztes Orbital am Zentralteilchen (Akzeptor); Chelatliganden verdrängen mehrere einzähnige Liganden (Entropiegewinn).",
      terms: [
        ["Koordinationspolyeder", "KZ 6 Oktaeder · KZ 4 Tetraeder/planar · KZ 2 linear", "räumliche Anordnung der Liganden"],
        ["18-Elektronen-Regel", "d-Elektronen + 2 · Donorpaare = 18", "stabile Edelgasschale am Zentralteilchen"],
        ["Biologische & analytische Komplexe", "Häm (Fe²⁺), Chlorophyll (Mg²⁺), EDTA, Berliner Blau", "Anwendung in Natur, Medizin & Titration"],
      ],
      quiz: [
        "Warum ist der Komplex [Ni(EDTA)]²⁻ viel stabiler als [Ni(NH₃)₆]²⁺?",
        "Bei der Bindung eines sechszähnigen EDTA⁴⁻-Ions werden sechs gebundene Liganden freigesetzt, was die Teilchenzahl und Entropie stark erhöht (Chelateffekt).",
        "Weil EDTA radioaktiv ist.",
        "Weil Ammoniak keine freien Elektronenpaare besitzt.",
        "Der Chelateffekt beruht maßgeblich auf dem Entropiezuwachs durch Freisetzung vieler einzähniger Liganden (2 Teilchen → 7 Teilchen).",
      ],
      lab: makeLab("komplexe-koordinative-bindung"),
      exercises: [
        komplex18eGen,
        cases(
          "c12-komplex-cases",
          [
            cc("Welche Rolle übernimmt das H₂O-Molekül im Hexaaquakupfer(II)-Ion [Cu(H₂O)₆]²⁺?", "Es wirkt über ein freies Elektronenpaar am Sauerstoff als Elektronendonator (Ligand).", ["Es ist das Elektronenpaarakzeptor-Zentralteilchen.", "Es gibt Protonen an Kupfer ab."], "Alle Liganden stellen freie Elektronenpaare für leere Orbitale des Metallkations bereit.", "Wer liefert das bindende Elektronenpaar?"),
            cc("Welches Zentral-Ion liegt im biologischen Farbstoff Chlorophyll bzw. in der Hämgruppe von Hämoglobin vor?", "Mg²⁺ im Chlorophyll und Fe²⁺ im Häm.", ["Cu²⁺ im Chlorophyll und Zn²⁺ im Häm.", "Na⁺ in beiden Molekülen."], "Beide Biomoleküle nutzen ein Porphyrin- bzw. Chlorin-Ringsystem als vierzähnigen Chelatliganden.", "Denke an Blattgrün und den roten Blutfarbstoff."),
          ],
          [
            cc("Versetzt man eine blassblaue Kupfersulfat-Lösung mit konzentrierter Ammoniaklösung, schlägt die Farbe nach Tiefblau um. Was läuft ab?", "Ein Ligandenaustausch: NH₃-Liganden verdrängen vier H₂O-Liganden zu [Cu(NH₃)₄(H₂O)₂]²⁺.", ["Kupfer wird zu elementarem Kupfer reduziert.", "Ammoniak fällt Kupfer vollständig als weißes Salz aus."], "Der Austausch der Liganden verändert die Wechselwirkung im Komplex und damit die Lichtabsorption.", "Bleibt die Ladung des Kupfers (+2) unverändert?"),
            cc("Warum verwendet man zur analytischen Wasserenthärtung bevorzugt einen Chelatliganden wie EDTA?", "Er bindet Erdalkalimetall-Ionen bereits im Verhältnis 1 : 1 nahezu quantitativ in einen stabilen Chelatkomplex.", ["Er oxidiert Calcium zu elementarem Metall.", "Er senkt den pH-Wert auf unter 1 ab."], "Die hohe Komplexstabilität verhindert störende Nebenreaktionen und erlaubt einen scharfen Endpunkt.", "Wie viele Donoratome besitzt EDTA⁴⁻?"),
          ],
        ),
      ],
    }),
  ],
};
