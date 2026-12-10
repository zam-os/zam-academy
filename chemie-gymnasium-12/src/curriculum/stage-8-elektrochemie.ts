import {
  elektrischeArbeitGen,
  gibbsRechnenGen,
  nernstRechnenGen,
  zellspannungGen,
} from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { triDiagram } from "../lab/diagrams";
import type { Stage } from "../model/types";
import { cases, cc, lesson } from "./helpers";
import { STAGE_ICONS } from "./stage-icons";

const B_BOTH = { gA: 8, eA: 8 } as const;
const B_EA = { eA: 8 } as const;

export const ELEKTROCHEMIE: Stage = {
  id: "elektrochemie",
  stageNumber: 8,
  title: "Redoxgleichgewichte – Energetik und technische Anwendung",
  subtitle: "Galvanische Zellen, Spannungsreihe, Nernst (eA), Brennstoffzelle, Entropie/Gibbs & Akkus",
  icon: "🔋",
  iconSvg: STAGE_ICONS.elektrochemie,
  accent: "#a16207",
  badgeTitle: "Elektrochemie-Ingenieur",
  lehrplanLabel: "C12 LB 8 (gA · eA): Redoxgleichgewichte – Energetik und technische Anwendung",
  lb: 8,
  lessons: [
    lesson("elektrochemie", 1, {
      id: "galvanische-zelle-arbeit",
      title: "Galvanische Zelle und elektrische Nutzarbeit",
      subtitle: "Räumliche Trennung · Anode vs. Kathode · W_el = U · I · t vs. Wärmeentwicklung",
      bindings: B_BOTH,
      why: "Steckst du ein Zinkblech direkt in Kupfersulfat-Lösung, wird die Lösung bloß warm. Erst die räumliche Trennung in zwei Halbzellen zwingt Elektronen durch einen äußeren Draht und liefert nutzbaren Strom.",
      html: `<p>Bei einer direkten exothermen Redoxreaktion wie Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s) wechseln die Elektronen unmittelbar an der Metalloberfläche – die gesamte freiwerdende Reaktionsenthalpie verpufft thermometrisch messbar als ungeordnete Wärme.</p>
<p>In einer <strong>galvanischen Zelle</strong> (z. B. dem <strong>Daniell-Element</strong>) trennt man die Donator-Halbzelle (Oxidation) räumlich von der Akzeptor-Halbzelle (Reduktion) über eine Ionenbrücke (oder ein Diaphragma) und verbindet beide Metalle durch einen äußeren Elektronenleiter:</p>
<ul>
<li><strong>Anode = Ort der Oxidation:</strong> Beim galvanischen Element der <strong>Minuspol</strong> (unedleres Metall Zn → Zn²⁺ + 2 e⁻ gibt Elektronen in den äußeren Draht ab).</li>
<li><strong>Kathode = Ort der Reduktion:</strong> Beim galvanischen Element der <strong>Pluspol</strong> (edlere Cu²⁺-Ionen nehmen Elektronen auf: Cu²⁺ + 2 e⁻ → Cu).</li>
<li><strong>Ionenbrücke / Diaphragma:</strong> Schließt den inneren Stromkreis über Ionenwanderung (Anionen wandern zur Anode, Kationen zur Kathode), verhindert aber das Vermischen der Lösungen und sichert Ladungsneutralität.</li>
</ul>
<p>Durch Messen von Spannung U und Stromstärke I über die Zeitspanne t bestimmst du die gewonnene <strong>elektrische Nutzarbeit W<sub>el</sub> = U · I · t</strong>.</p>
<div class="example"><strong>Beispiel</strong><p>Eine geschlossene galvanische Zelle treibt bei konstanter Lastspannung U = 1,10 V einen Strom I = 200 mA (= 0,20 A) für 10 min (= 600 s). Die gelieferte elektrische Arbeit beträgt W<sub>el</sub> = 1,10 V · 0,20 A · 600 s = 132 J.</p></div>
<div class="merke">In jeder elektrochemischen Zelle gilt: Oxidation = Anode, Reduktion = Kathode! Im freiwillig Strom liefernden galvanischen Element ist die Anode der Minuspol.</div>`,
      diagram: triDiagram("Vom Becherglas zur galvanischen Zelle", [
        ["Direktkontakt", "Nur Wärme", "Elektronen springen direkt über; Temperatur steigt messbar.", "tube", "Zn direkt in Cu²⁺", "keine Nutzarbeit"],
        ["Trennung", "Daniell-Element", "Äußerer Draht erzwingt Elektronenfluss; Ionenbrücke gleicht aus.", "cell", "Anode (−): Zn → Zn²⁺", "Kathode (+): Cu²⁺ → Cu"],
        ["Nutzenergie", "Elektrische Arbeit", "U und I messen direkt, wie viel Energie als Strom nutzbar wird.", "bars", "W_el = U · I · t", "in Joule (J = V·A·s)"],
      ]),
      rule: "Räumliche Trennung von Oxidation (Anode = Minuspol) und Reduktion (Kathode = Pluspol) + Ionenbrücke liefert nutzbare elektrische Arbeit W_el = U · I · t.",
      terms: [
        ["Anode vs. Kathode", "Anode: Oxidation · Kathode: Reduktion", "Polung im galvanischen Element: Anode (−), Kathode (+)"],
        ["Elektrische Arbeit", "W_el = U · I · t (1 J = 1 V · A · s)", "mit U in V, I in A, t in s"],
      ],
      quiz: [
        "An welcher Elektrode eines galvanischen Elements (z. B. Daniell-Zelle Zn/Cu) findet stets die Oxidation statt, und welchen Pol bildet sie dort?",
        "Stets an der Anode – im freiwillig Strom liefernden galvanischen Element ist sie der Minuspol (Elektronenüberschuss durch Oxidation).",
        "Stets an der Kathode als Minuspol.",
        "An der Anode als Pluspol.",
        "Eselsbrücke „Oma“ (Oxidation am Minuspol bei Anode) hilft für galvanische Zellen: Oxidation = Anode gilt immer, die Minus-Polung im galvanischen Entladebetrieb.",
      ],
      lab: makeLab("galvanische-zelle-arbeit"),
      exercises: [
        elektrischeArbeitGen,
        cases(
          "c12-galvani-1",
          [
            cc("Was geschieht sofort beim Herausziehen der Salzbrücke (Ionenbrücke) aus einer laufenden Daniell-Zelle?", "Stromstärke I und Zellspannung brechen auf null zusammen, weil ohne Ionenausgleich keine weitere Elektronenverschiebung möglich bleibt.", ["Die Spannung verdoppelt sich schlagartig.", "Die Elektronen fließen einfach durch die Luft weiter."], "Ohne Ladungsausgleich würde sich eine Halbzelle positiv, die andere negativ aufladen – das stoppt die Reaktion sofort.", "Welche Aufgabe erfüllt die Ionenbrücke im Stromkreis?"),
            cc("Warum erwärmt sich die blaue Kupfersulfatlösung stark, wenn man Zinkpulver direkt einrührt und ein Thermometer hineinhält?", "Die freie Reaktionsenergie der exothermen Redoxreaktion wird beim Direktkontakt fast vollständig ungeordnet als Wärme freigesetzt.", ["Weil Zinkpulver ein Katalysator für endothermes Kühlen ist.", "Weil Wasser von selbst siedet."], "Ohne räumliche Trennung entsteht kein geordneter Elektronenstrom in einem Nutzverbraucher.", "Wohin fließt die freiwerdende chemische Energie ohne Halbzellentrennung?"),
          ],
          [
            cc("Warum beobachtet man nach längerem Betrieb an der Zink-Elektrode des Daniell-Elements einen Masseverlust, an der Kupfer-Elektrode jedoch eine Massenzunahme?", "Zink geht als Zn²⁺ in Lösung (Oxidation: Masse sinkt), während sich Cu²⁺-Ionen aus der Lösung als festes Kupfer auf der Kathode abscheiden (Masse steigt).", ["Kupferatome wandern durch das Kabel zu Zink.", "Die Salzbrücke lagert Sulfat an der Kathode als Metall an."], "Die Massenbilanz der Elektroden bestätigt direkt Oxidation an der Anode und Reduktion an der Kathode.", "Was passiert mit den Kationen an beiden Elektroden?"),
            cc("Wohin wandern die negativ geladenen Sulfat-Ionen (SO₄²⁻) durch das Diaphragma während der Stromentnahme im Daniell-Element?", "Zur Zink-Halbzelle (Anodenraum), um die dort neu entstehenden positiven Zn²⁺-Ionen elektrisch auszugleichen.", ["Zur Kupfer-Halbzelle, weil dort neuer Überschuss an Cu²⁺ entsteht.", "Sie bleiben völlig unbeweglich."], "Da sich im Anodenraum Zn²⁺ anhäuft, dringen Anionen hinein (oder Kationen hinaus), um Elektroneutralität zu wahren.", "Welcher Halbraum erhält laufend neue positive Kationen?"),
          ],
        ),
      ],
    }),

    lesson("elektrochemie", 2, {
      id: "spannungsreihe-standardpotential",
      title: "Standardwasserstoffelektrode und elektrochemische Spannungsreihe",
      subtitle: "Referenz E°(H₃O⁺/H₂) = 0,00 V · Zellspannung U° = E°(Kat) − E°(An) · Spontaneität",
      bindings: B_BOTH,
      why: "Reagiert Eisen mit Silbernitrat-Lösung, oder doch Silber mit Eisensulfat? Die Standardpotentiale der Spannungsreihe verraten Richtung und Leerlaufspannung jeder Kombination auf einen Blick.",
      html: `<p>Einzelpotentiale lassen sich absolut nicht direkt messen – man misst stets eine Spannungsdifferenz gegen dieselbe Bezugshalbzelle: die <strong>Standardwasserstoffelektrode (SHE)</strong> bei Standardbedingungen (25 °C = 298 K, Druck 1013 hPa, Ionenkonzentration c(H₃O⁺) = 1,0 mol/L an einer platinierten Pt-Elektrode). Ihr Potential wird definitionsgemäß als <strong>E° = 0,00 V</strong> festgelegt.</p>
<p>Ordnet man alle Redoxpaare nach wachsendem Standardpotential E°, entsteht die <strong>elektrochemische Spannungsreihe</strong>:</p>
<ul>
<li><strong>Kleine / stark negative E°-Werte (unedle Metalle, z. B. Mg −2,37 V, Zn −0,76 V):</strong> starke Reduktionsmittel (Elektronendonatoren), geben leicht Elektronen ab.</li>
<li><strong>Große / positive E°-Werte (edle Metalle / Halogene, z. B. Cu +0,34 V, Ag +0,80 V, Cl₂ +1,36 V):</strong> starke Oxidationsmittel (Elektronenakzeptoren) in ihrer oxidierten Form, nehmen begierig Elektronen auf.</li>
</ul>
<p>Freiwillig läuft eine Redoxreaktion genau dann ab, wenn das Redoxpaar mit dem <strong>höheren Potential (Akzeptor/Kathode)</strong> das Paar mit dem <strong>niedrigeren Potential (Donator/Anode)</strong> oxidiert (<em>ΔE° &gt; 0</em>). Die theoretische Standardzellspannung (Leerlaufspannung) lautet:</p>
<p><strong>U° = E°(Akzeptor / Kathode) − E°(Donator / Anode)</strong></p>
<div class="example"><strong>Beispiel</strong><p>Daniell-Zelle aus Zn²⁺/Zn (E° = −0,76 V) und Cu²⁺/Cu (E° = +0,34 V). Das edlere Paar Cu²⁺/Cu bildet die Kathode (Pluspol), Zn²⁺/Zn die Anode (Minuspol). Somit entsteht freiwillig U° = (+0,34 V) − (−0,76 V) = +1,10 V.</p></div>
<div class="merke">Elektronen fließen im äußeren Stromkreis freiwillig stets vom tieferen Standardpotential (Anode/Donator) zum höheren Standardpotential (Kathode/Akzeptor); U° = E°(Kathode) − E°(Anode).</div>`,
      diagram: triDiagram("Vom Nullpunkt SHE zur Spannungsreihe", [
        ["Referenz SHE", "E° = 0,00 V", "H₂(1013 hPa) an Pt in H₃O⁺(1 mol/L) bei 25 °C definiert Nullpunkt.", "box", "H₃O⁺ / H₂", "Norm-Nullpunkt"],
        ["Potentialleiter", "Unedel vs. Edel", "Negative E°: starke Donatoren; positive E°: starke Akzeptoren.", "bars", "Zn: −0,76 V", "Cu: +0,34 V · Ag: +0,80 V"],
        ["Zellspannung", "Kathode − Anode", "Positive Differenz U° zeigt eine freiwillige Redoxreaktion an.", "energy-step", "U° = E_K − E_A", "Muss > 0 V sein"],
      ]),
      rule: "Die Spannungsreihe bezieht Standardpotentiale auf die Standardwasserstoffelektrode (0,00 V). Freiwillig reagiert die edlere oxidierte Spezies mit der unedleren reduzierten Spezies bei U° = E°(Kat) − E°(An) > 0.",
      terms: [
        ["Standardbedingungen (Elektrochemie)", "c = 1 mol/L, p = 1013 hPa, T = 298 K (25 °C)", "Messbezug für E° (Volt)"],
        ["Standardzellspannung U°", "E°(Akzeptor/Kathode) − E°(Donator/Anode)", "nur für U° > 0 freiwilliger Ablauf"],
      ],
      quiz: [
        "Ein Kupferdraht (E°(Cu²⁺/Cu) = +0,34 V) wird in eine klare wässrige Silbernitrat-Lösung (E°(Ag⁺/Ag) = +0,80 V) getaucht. Was beobachtest du und warum?",
        "Auf dem Kupfer scheidet sich graues Silber ab und die Lösung färbt sich blau (Cu²⁺), weil Ag⁺ das höhere Potential besitzt und Kupfer oxidiert (U° = +0,46 V).",
        "Es passiert gar nichts, weil Kupfer bereits positiv in der Reihe steht.",
        "Auf dem Kupfer entsteht metallisches Zink.",
        "Nicht das Vorzeichen von E° allein entscheidet, sondern die Differenz zwischen beiden Paaren: +0,80 V > +0,34 V, also oxidiert Ag⁺ zu Ag und Cu zu Cu²⁺.",
      ],
      lab: makeLab("spannungsreihe-standardpotential"),
      exercises: [
        zellspannungGen,
        cases(
          "c12-e0-cases",
          [
            cc("Warum löst sich Zink unter Wasserstoffentwicklung in verdünnter Salzsäure auf, reines Kupfer dagegen nicht?", "E°(Zn²⁺/Zn) = −0,76 V liegt tiefer als 0,00 V (H₃O⁺/H₂), sodass H₃O⁺ Zink oxidieren kann; Cu (+0,34 V) ist edler als Wasserstoff.", ["Weil Kupfer gar keine Außenelektronen hat.", "Weil Salzsäure mit Zink zu Kochsalz reagiert."], "Alle unedlen Metalle mit negativem Standardpotential unterhalb der Wasserstoff-Null-Linie werden von H₃O⁺ aufgelöst.", "Vergleiche die E°-Werte beider Metalle mit E°(H₃O⁺/H₂) = 0,00 V."),
            cc("Was bedeutet der Wert E°(Cl₂ / 2 Cl⁻) = +1,36 V in einer Tabelle der Spannungsreihe?", "Elementares Chlor Cl₂ ist ein extrem starker Elektronenakzeptor (Oxidationsmittel), der Chlorid nur schwer wieder abgibt.", ["Chlorid-Ionen sind das stärkste bekannte Reduktionsmittel.", "Chlor hat bei 25 °C eine Ladung von +1,36."], "Je positiver E°, desto begieriger nimmt die oxidierte Spezies Elektronen auf.", "Bezieht sich ein hohes positives E° auf starke Donator- oder Akzeptortendenz der oxidierten Form?"),
          ],
          [
            cc("Eine Schülerin möchte Silber-Ionen Ag⁺ (+0,80 V) aus einer Lösung entfernen und gibt Magnesiumspäne (−2,37 V) bzw. Eisenpulver (−0,44 V) zur Auswahl. Beide reagieren freiwillig – welches liefert theoretisch die größere Zellspannung?", "Die Kombination Mg / Ag⁺ mit U° = 0,80 V − (−2,37 V) = 3,17 V gegenüber 1,24 V bei Fe / Ag⁺.", ["Fe / Ag⁺, weil −0,44 kleiner ist im Betrag.", "Beide liefern genau 0,80 V."], "Je weiter die beiden Potentiale auf der Skala auseinanderliegen, desto größer ist U°.", "Berechne den Potentialabstand beider Kombinationen zu +0,80 V."),
            cc("Welche Vorbedingung muss in einer Referenz-Standardwasserstoffelektrode exakt eingestellt sein, damit ihr Potential wirklich 0,00 V beträgt?", "pH = 0 (c(H₃O⁺) = 1,0 mol/L), H₂-Gasdruck 1013 hPa umspült die Pt-Elektrode bei T = 298 K (25 °C).", ["Neutrales destilliertes Wasser (pH = 7) an einer Silberelektrode.", "Konzentrierte Natronlauge (pH = 14) bei 100 °C."], "Standardpotentiale gelten per Definition immer bei Aktivität/Konzentration 1 mol/L – für H₃O⁺ entspricht 1 mol/L genau pH = 0.", "Welcher pH-Wert gehört zu c(H₃O⁺) = 1,0 mol/L?"),
          ],
        ),
      ],
    }),

    lesson("elektrochemie", 3, {
      id: "nernst-konzentrationszelle",
      title: "Nernst-Gleichung, Le Chatelier und Konzentrationszelle (eA)",
      subtitle: "E = E° + (0,059 V / z) · lg(c(Ox)/c(Red)) · Konzentrationsabhängigkeit der Spannung",
      bindings: B_EA,
      why: "Warum liefert dieselbe Zn/Cu-Zelle plötzlich eine andere Spannung bei verdünnten Lösungen – und wie lässt sich allein durch Konzentrationsunterschiede zweier gleicher Elektroden Strom gewinnen?",
      html: `<p>Standardpotentiale E° gelten nur für c = 1,0 mol/L. Weicht die Konzentration der gelösten Ionen davon ab, greift auch in Halbzellen das <strong>Prinzip von Le Chatelier</strong>:</p>
<p>Bei einer Metall-Halbzelle <strong>Me(s) ⇌ Me<sup>z+</sup>(aq) + z e⁻</strong> begünstigt eine hohe Konzentration an Metallkationen c(Me<sup>z+</sup>) die Reduktion (Elektronenaufnahme); das Halbzellenpotential E steigt über E°. Umgekehrt erleichtert Verdünnung das Herauslösen neuer Metallkationen; das Potential E sinkt unter E°.</p>
<p>Quantitativ fasst die <strong>Nernst-Gleichung</strong> bei 25 °C (298 K) diesen logarithmischen Zusammenhang zusammen (für reine Metalle gilt formal c(Red) = 1):</p>
<p><strong>E = E° + (0,059 V ÷ z) · lg(c(Ox) ÷ c(Red))</strong></p>
<p>In einer <strong>Konzentrationszelle</strong> bestehen beide Halbzellen aus demselben Metall-Redoxpaar (gleiches E°!), enthalten aber unterschiedliche Ionenkonzentrationen (c₁ &lt; c₂). Wegen U = E₂ − E₁ kürzt sich E° vollständig heraus: <strong>U = (0,059 V ÷ z) · lg(c₂ ÷ c₁)</strong>. Die stärker verdünnte Halbzelle bildet stets den Minuspol (Anode: Metall löst sich auf, Konzentration wächst), die konzentriertere den Pluspol (Kathode: Metall scheidet ab), bis beide Konzentrationen ausgeglichen sind (U = 0 V).</p>
<div class="example"><strong>Beispiel</strong><p>Eine Cu²⁺/Cu-Halbzelle (E° = +0,34 V, z = 2) enthält statt 1 mol/L nur c(Cu²⁺) = 0,010 mol/L (= 10⁻² mol/L). Nach Nernst folgt: E = 0,34 V + (0,059 V ÷ 2) · lg(10⁻²) = 0,34 V + 0,0295 V · (−2) = 0,34 V − 0,059 V = +0,281 V. Kombiniert mit einer zweiten Cu-Halbzelle bei 1,0 mol/L entsteht U = 0,340 − 0,281 = 0,059 V.</p></div>
<div class="merke">Höhere Kationenkonzentration erhöht das Halbzellenpotential nach Nernst; pro Zehnerpotenz Konzentrationsänderung verschiebt sich E bei 25 °C um (0,059 V ÷ z).</div>`,
      diagram: triDiagram("Konzentrationssteuerung nach Nernst", [
        ["Le Chatelier", "Konzentration ändert E", "Mehr Me^z+ drückt zur Reduktion (E ↑), Verdünnung senkt E.", "balance", "c ↑ → E ↑", "c ↓ → E ↓"],
        ["Nernst-Formel", "0,059 V ÷ z bei 25 °C", "Dekadischer Logarithmus macht Zehnerpotenzen direkt ablesbar.", "curve-up", "÷ 10 bei z=1", "⇒ ΔE = −59 mV"],
        ["Konz.-Zelle", "Gleiches Metall, andere c", "Verdünnte Zelle ist stets die Anode (−), bis c₁ = c₂.", "cell", "c_klein: Anode (−)", "c_groß: Kathode (+)"],
      ]),
      rule: "Nernst (25 °C): E = E° + (0,059 V / z) · lg(c(Ox)/c(Red)). Verdünnen senkt das Potential von Metall-Halbzellen; bei Konzentrationszellen bestimmt U = (0,059 V / z) · lg(c₂/c₁) die Spannung.",
      terms: [
        ["Nernst-Gleichung (25 °C)", "E = E° + (0,059 V ÷ z) · lg(c(Ox) ÷ c(Red))", "Faktor 0,059 V enthält R · T · ln(10) ÷ F"],
        ["Konzentrationszelle", "U = (0,059 V ÷ z) · lg(c_groß ÷ c_klein)", "Ausgleichsbestreben treibt Anode (c_klein) → Kathode (c_groß)"],
      ],
      quiz: [
        "In einer Kupfer-Konzentrationszelle stehen zwei Cu-Bleche in Lösungen mit c₁ = 0,001 mol/L und c₂ = 1,0 mol/L. Welche Halbzelle bildet die Anode (Minuspol), und welche Zellspannung misst man bei 25 °C?",
        "Die verdünnte Lösung (c₁ = 0,001 mol/L) ist die Anode (Cu → Cu²⁺ + 2 e⁻); die Zellspannung beträgt (0,059 V ÷ 2) · lg(1000) = 0,0885 V.",
        "Die konzentriertere Lösung ist die Anode bei U = 0,00 V.",
        "Die Zellspannung beträgt unabhängig von c und z immer 0,34 V.",
        "In der verdünnteren Halbzelle wächst c₁ durch Auflösen von Kupfer (Oxidation = Anode), und wegen z = 2 sowie drei Zehnerpotenzen gilt (0,059 ÷ 2) · 3 = 0,0885 V.",
      ],
      lab: makeLab("nernst-konzentrationszelle"),
      exercises: [
        nernstRechnenGen,
        cases(
          "c12-nernst-cases",
          [
            cc("Wie optimierst du die Leerlaufspannung einer Daniell-Zelle Zn | Zn²⁺ || Cu²⁺ | Cu mithilfe von Le Chatelier und der Nernst-Gleichung?", "Du erhöhst die c(Cu²⁺) in der Kathode (E_Kat ↑) und/oder senkst c(Zn²⁺) in der Anode (E_An ↓), sodass U = E_Kat − E_An wächst.", ["Du senkst beide Konzentrationen gleichermaßen ab.", "Du verdünnst das Kupfersulfat und konzentrierst das Zinksulfat maximal."], "Damit Cu²⁺ noch stärker reduziert wird und Zn leichter oxidiert wird, braucht man hohe c(Cu²⁺) und niedrige c(Zn²⁺).", "In welche Richtung müssen sich E_Kat und E_An ändern, damit U = E_Kat − E_An wächst?"),
            cc("Wann zeigt eine ursprünglich geladene Konzentrationszelle exakt U = 0,000 V?", "Wenn der Konzentrationsausgleich durch Betrieb abgeschlossen ist und c₁ = c₂ vorliegt.", ["Unmittelbar nach dem Zusammenstecken bei c₁ ≠ c₂.", "Erst wenn das ganze Wasser verdunstet ist."], "Bei lg(c₂ ÷ c₁) = lg(1) = 0 sind beide Potentiale gleich und das dynamische Gleichgewicht ist erreicht.", "Für welchen Wert von c₂ ÷ c₁ wird lg(c₂ ÷ c₁) null?"),
          ],
          [
            cc("In einer Daniell-Zelle (Zn/Cu, Standard U° = 1,10 V) setzt man dem Kathodenraum konzentrierte Ammoniak-Lösung zu, sodass fast alle Cu²⁺-Ionen als tiefblauer Komplex [Cu(NH₃)₄]²⁺ gebunden werden. Was geschieht mit der Zellspannung?", "Die Konzentration an freien Cu²⁺-Ionen sinkt extrem stark ab – dadurch fällt E(Cu²⁺/Cu) nach Nernst deutlich und die Zellspannung bricht stark ein.", ["Die Spannung steigt stark auf über 2 V an.", "Ammoniak ändert die Spannung gar nicht, weil blau schön leuchtet."], "Nur freie, hydratisierte Cu²⁺-Ionen stehen direkt für das Nernst-Potential zur Verfügung; Komplexierung oder Fällung (z. B. mit S²⁻) senkt c(Cu²⁺) enorm.", "Wie ändert das Wegfangen freier Cu²⁺-Ionen das Kathodenpotential?"),
            cc("Bei der pH-abhängigen Halbzelle MnO₄⁻ + 8 H₃O⁺ + 5 e⁻ ⇌ Mn²⁺ + 12 H₂O steht [H₃O⁺]⁸ im Zähler des Nernst-Quotienten! Wie verändert eine Erhöhung des pH-Werts (Verdünnung von Säure) die Oxidationskraft von Permanganat?", "Sie sinkt stark ab, weil mit steigendem pH [H₃O⁺] sinkt und damit E der Halbzelle deutlich kleiner wird.", ["Die Oxidationskraft steigt im Alkalischen dramatisch.", "Permanganat reagiert völlig pH-unabhängig."], "Nicht ohne Grund titriert man bei der Manganometrie stets im stark schwefelsauren Milieu.", "Welchen Einfluss hat sinkendes [H₃O⁺] (höherer pH) auf den Quotienten im Nernst-Logarithmus?"),
          ],
        ),
      ],
    }),

    lesson("elektrochemie", 4, {
      id: "primaerzellen-brennstoffzelle",
      title: "Primärzellen, Brennstoffzelle und der 2. Hauptsatz",
      subtitle: "Alkali-Mangan-Batterie · PEM-Brennstoffzelle · „Energieverlust“ & Entropie · Verbrenner-Vergleich",
      bindings: B_BOTH,
      why: "Warum wird jedes Handy beim Arbeiten warm, obwohl Energie angeblich nicht verloren geht – und weshalb nutzt eine Brennstoffzelle denselben Brennstoff theoretisch effizienter als ein Wärmekraftwerk?",
      html: `<p>Technische galvanische Zellen lassen sich in nicht wiederaufladbare <strong>Primärzellen</strong> und kontinuierlich gespeiste <strong>Brennstoffzellen</strong> gliedern:</p>
<ul>
<li><strong>Primärzellen (z. B. Alkali-Mangan-Batterie, 1,5 V):</strong> Zinkpulver als Anode und Mangandioxid (MnO₂, Braunstein) als Kathode sind gemeinsam in konzentrierter Kalilauge (KOH) fest verbaut. Ist der Zn/MnO₂-Vorrat verbraucht, ist die Zelle erschöpft und gehört ins Recycling (Rohstoffe Zink, Mangan).</li>
<li><strong>PEM-Brennstoffzelle (H₂ / O₂, ≈ 0,7–1,0 V je Zelle):</strong> Die Reaktanden Wasserstoff (Anode: 2 H₂ → 4 H⁺ + 4 e⁻) und Sauerstoff (Kathode: O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O) strömen fortlaufend von außen durch eine protonenleitende Polymermembran (PEM) zu.</li>
</ul>
<p><strong>Wärme, „Energieverlust“ und 2. Hauptsatz:</strong> Nach dem 1. Hauptsatz geht Energie niemals verloren (Energieerhaltung). Warum spricht man dennoch von „Energieverlust“ oder „Energieverbrauch“? Nach dem <strong>2. Hauptsatz der Thermodynamik</strong> kann ungeordnete thermische Energie (Wärme) niemals vollständig in geordnete mechanische oder elektrische Arbeit umgewandelt werden – ein Teil der eingesetzten chemischen Enthalpie zerstreut sich stets als entwertete Abwärme unter <strong>Entropiezunahme</strong>. Brennstoffzellen umgehen den Umweg über hohe Verbrennungshitze (Carnot-Grenze der Wärmekraftmaschinen) und erreichen daher im Nenn- und Teillastbereich meist deutlich höhere direkte elektrische Wirkungsgrade als Verbrennungskraftwerke; Wasserstoffspeicherung, Infrastruktur und Katalysatorkosten bleiben jedoch zentrale Herausforderungen (aktuelle Kennwerte z. B. anhand von Veröffentlichungen des Umweltbundesamts oder Fraunhofer ISE prüfen).</p>
<div class="example"><strong>Beispiel</strong><p>In einem Verbrennungsmotor geht der Großteil der chemischen Enthalpie von Benzin aufgrund der Carnot-Begrenzung als Kühlwasser- und Abgaswärme ungenutzt in die Umgebung verloren (hohe Entwertung). In einer PEM-Brennstoffzelle wandeln elektrochemische Halbzellen bei moderater Temperatur ohne Verbrennungszwischenschritt direkt in Strom um; lediglich der nicht nutzbare Entropieanteil T · ΔS sowie Verluste am Innenwiderstand entweichen als Abwärme.</p></div>
<div class="merke">Energie verschwindet nie (1. Hauptsatz), wird aber teilweise in niedrigwertige Wärme zerstreut („Entwertung“, 2. Hauptsatz). Brennstoffzellen umgehen den Carnot-Umweg der Wärmekraftmaschine.</div>`,
      diagram: triDiagram("Batterie, Brennstoffzelle und 2. Hauptsatz", [
        ["Primärzelle", "Einmal-Vorrat intern", "Alkali-Mangan liefert Strom bis zur Erschöpfung; danach Recycling.", "cell", "Zn / MnO₂ in KOH", "nicht wiederaufladbar"],
        ["Brennstoffzelle", "Kontinuierliche Zufuhr", "H₂ + O₂ liefern über eine Protonenmembran kontinuierlich Strom.", "arrow-down", "2 H₂ + O₂ → 2 H₂O", "direkte Wandlung"],
        ["2. Hauptsatz", "Wärme ≠ 100 % Arbeit", "Carnot bremst Verbrenner; direkte Zellen sparen Umwege ein.", "bars", "W_el + Abwärme", "Entropie nimmt zu"],
      ]),
      rule: "Primärzellen speichern die Reaktanden fest im Gehäuse; Brennstoffzellen wandeln kontinuierlich zugeführtes H₂/O₂ direkt elektrochemisch um. Wegen des 2. Hauptsatzes entweicht stets Abwärme („Energieverlust“ = Energieentwertung).",
      terms: [
        ["Alkali-Mangan-Primärzelle", "Zn-Anode / MnO₂-Kathode in KOH", "1,5 V, einmalig nutzbar, Rohstoffrecycling nötig"],
        ["Energieentwertung (2. Hauptsatz)", "Wärme nicht vollständig in Arbeit wandelbar", "erklärt Alltagsbegriff „Energieverbrauch“"],
      ],
      quiz: [
        "Wieso ist der Alltagsausdruck „Energieverbrauch“ physikalisch-chemisch ungenau, und welches Naturgesetz beschreibt stattdessen den tatsächlichen Vorgang?",
        "Nach dem Energieerhaltungssatz bleibt die Gesamtenergie konstant; „verbraucht“ (entwertet) wird ihre Fähigkeit, Arbeit zu verrichten, weil sich nach dem 2. Hauptsatz stets ungerichtete Wärme ausbreitet.",
        "Weil jedes Molekül am Ende in reines Vakuum verschwindet.",
        "Weil nur Strommenge verschwindet, während Masse im selben Maß zunimmt.",
        "Energie bleibt quantitativ erhalten, verliert bei Umwandlungen aber Qualität/Nutzbarkeit durch Entropieerzeugung.",
      ],
      lab: makeLab("primaerzellen-brennstoffzelle"),
      exercises: [
        cases(
          "c12-zelle-1",
          [
            cc("Worin unterscheidet sich eine H₂/O₂-Brennstoffzelle konstruktiv grundsätzlich von einer normalen Zink-Kohle- oder Alkali-Mangan-Batterie?", "Die Energieträger (Wasserstoff und Sauerstoff) liegen in externen Tanks bzw. der Luft und werden stetig zugeführt, statt fest im Zellgehäuse eingeschlossen zu sein.", ["In der Brennstoffzelle gibt es keine Anode und keine Kathode.", "Eine Batterie braucht ständige Luftzufuhr über einen Kompressor."], "Solange Brennstoff nachströmt, entlädt sich eine Brennstoffzelle nicht wie eine geschlossene Primärzelle.", "Wo befinden sich die Reaktanden vor der Entladung?"),
            cc("Welche Teilchen wandern durch die feuchte Polymer-Elektrolyt-Membran (PEM) einer sauren H₂/O₂-Brennstoffzelle von der Anode zur Kathode?", "Hydratisierte Protonen (H⁺ / H₃O⁺), während die Elektronen den Umweg durch den äußeren Nutzstromkreis nehmen.", ["Freie Sauerstoffmoleküle und Zink-Ionen.", "Elektronen selbst quer durch die Membran."], "Eine gute PEM muss für Elektronen isolieren (sonst Kurzschluss!), aber selektiv Protonen durchlassen.", "Welche Teilchen gehen durch das Kabel, welche durch die Membran?"),
          ],
          [
            cc("Warum sinkt der maximale Wirkungsgrad eines Dampf- oder Gaskraftwerks prinzipiell stärker durch Abwärmeverluste als der einer Brennstoffzelle?", "Kraftwerke setzen chemische Energie zuerst komplett in ungeordnete Wärme bei hoher Temperatur um und unterliegen dann direkt dem Carnot-Wirkungsgrad; Brennstoffzellen koppeln chemisches ΔG direkt elektrisch aus.", ["Weil Turbinen überhaupt keinen Strom erzeugen können.", "Weil in Kraftwerken gar keine Redoxreaktionen ablaufen."], "Der Umweg über hohe thermische Energie vergrößert unvermeidliche Entropieerzeugung.", "Welchen energetischen Zwischenschritt spart sich die Brennstoffzelle?"),
            cc("Ein Schüler diskutiert Wasserstoff-Brennstoffzellen-Pkw ökologisch und schreibt: „Das Auto stößt nur Wasser aus, also ist es automatisch komplett klimaneutral.“ Was muss er kritisch prüfen?", "Die Vorkette der Wasserstoffherstellung: Wurde H₂ klimafreundlich durch Elektrolyse mit Ökostrom erzeugt oder durch Dampfreformierung von fossilem Erdgas (grauer H₂)?", ["Ob Wasser als Wasserdampf giftig für Fische ist.", "Ob das Fahrzeug überhaupt Sauerstoff aus der Luft aufnimmt."], "Auch beim Wasserstofffahrzeug entscheidet die Herkunft des Energieträgers (und des Platins) über die Lebenszyklusbilanz.", "Womit steht und fällt die CO₂-Bilanz eines H₂-Fahrzeugs?"),
          ],
        ),
        cases(
          "c12-zelle-2",
          [
            cc("Warum darf eine gewöhnliche Alkali-Mangan-Primärzelle nicht im Hausmüll landen und nicht einfach am Ladegerät geladen werden?", "Sie enthält wertvolle Metallrohstoffe (Zn, Mn) für das Recycling; beim erzwungenen Laden bildet sich Gas/Druck mit Auslauf- oder Berstgefahr.", ["Weil Alkali-Mangan-Batterien explodieren, sobald man sie anschaut.", "Weil sie aus reinem Platin bestehen."], "Irreversible Nebenreaktionen und feste Passivschichten machen Primärzellen ungeeignet für Umkehrströme.", "Was passiert bei der Gasbildung im verschlossenen Batteriegehäuse?"),
            cc("Welcher Vorteil machte das historische Kohlekraftwerk trotz niedrigeren Wirkungsgrads lange Zeit dominant gegenüber frühen Brennstoffzellen?", "Robuste Großtechnik mit billigem festem Brennstoff (Kohle) statt hochreinem Gas und teuren Edelmetall-Katalysatoren wie Platin.", ["Kohle verbrennt ohne Sauerstoff.", "Kohle hat keine Entropiezunahme."], "Ökonomische Skalierung, Brennstoffreinheit und Rohstoffkosten (Platin-Katalysator) steuern den technischen Einsatz genauso wie Wirkungsgrade.", "Welche technischen/ökonomischen Hürden hat eine PEM-Zelle?"),
          ],
          [
            cc("Bei der Bildung von flüssigem Wasser aus H₂ und O₂ (H₂(g) + ½ O₂(g) → H₂O(l)) ist ΔrH° = −286 kJ/mol, aber maximal ΔrG° = −237 kJ/mol lassen sich bei 298 K theoretisch als elektrische Arbeit gewinnen. Wo bleiben die restlichen 49 kJ/mol zwingend?", "Weil die Teilchenzahl und Entropie stark abnehmen (1,5 mol Gas → 1 mol Flüssigkeit, ΔrS° < 0), muss das System zwingend die Wärme T · |ΔrS°| ≈ 49 kJ/mol an die Umgebung abgeben, damit die Gesamtentropie nicht sinkt!", ["Sie verschwinden spurlos entgegen dem 1. Hauptsatz.", "Sie lagern sich dauerhaft im Platin-Katalysator ab."], "Selbst in einer ideal verlustfreien Brennstoffzelle schränkt ein negatives ΔrS den nutzbaren Arbeitsanteil von ΔrH auf ΔrG ein.", "Wie kompensiert eine exotherme Reaktion ihre eigene negative Entropieänderung (ΔS < 0) gegenüber der Umgebung?"),
            cc("In einem Antriebsvergleich nutzt Pkw A grünen H₂ direkt elektrochemisch in einer Brennstoffzelle ohne Carnot-Wärmestufe, Pkw B verbrennt denselben grünen H₂ in einem H₂-Verbrennungsmotor unter hoher Abwärmebildung. Welche thermodynamische Aussage trifft zu?", "Bei gleichem Wasserstoffvorrat erzielt die Brennstoffzelle aufgrund der direkten elektrochemischen Umwandlung die deutlich höhere nutzbare Reichweite.", ["Beide nutzen H₂ mit exakt demselben Gesamtwirkungsgrad.", "Der Verbrennungsmotor wandelt Wärme vollständig in mechanische Arbeit um."], "Die Umgehung der Carnot-Wärmestufe reduziert Abwärmeverluste – Systemkosten, Wasserstoffbereitstellung und Lebensdauer bleiben in die Gesamtbewertung einzubeziehen.", "Vergleiche die Energieumwandlung mit und ohne zwischengeschaltete Wärmekraftmaschine."),
          ],
        ),
      ],
    }),

    lesson("elektrochemie", 5, {
      id: "entropie-gibbs-qualitativ",
      title: "Entropie und Gibbs-Helmholtz qualitativ abschätzen",
      subtitle: "Verteilung von Teilchen & Energie · ΔrH vs. ΔrS · exergon vs. endergon (gA)",
      bindings: B_BOTH,
      why: "Warum lösen sich manche Salze freiwillig unter starker Abkühlung, obwohl Wärme aufgenommen wird? Neben der Energie entscheidet die Entropie – das Maß für Verteilung und Wahrscheinlichkeit.",
      html: `<p>Nicht jede endotherme Reaktion unterbleibt von selbst (Beispiel: Auflösen von Kältekompressen-Salzen in Wasser oder Kalkbrennen bei Hitze). Offensichtlich gibt es eine zweite Triebkraft neben der Enthalpieänderung Δ<sub>r</sub>H: die <strong>Entropieänderung Δ<sub>r</sub>S</strong>.</p>
<ul>
<li><strong>Entropie S qualitativ:</strong> Sie misst die räumliche und energetische Verteilungsmöglichkeiten („Unordnung“ / Anzahl realisierbarer Mikrozustände). Die Entropie eines Systems <strong>steigt (Δ<sub>r</sub>S &gt; 0)</strong>, wenn die Zahl beweglicher Teilchen wächst (z. B. 1 → 2), wenn aus einem geordneten Feststoff eine Flüssigkeit oder vor allem ein <strong>Gas</strong> entsteht (S<sub>Gas</sub> ≫ S<sub>Flüssigkeit</sub> &gt; S<sub>Feststoff</sub>) oder wenn Stoffe sich mischen.</li>
<li><strong>Gibbs-Helmholtz-Beziehung qualitativ:</strong> Die Richtung eines freiwilligen Vorgangs beschreibt das Vorzeichen der freien Reaktionsenthalpie <strong>Δ<sub>r</sub>G = Δ<sub>r</sub>H − T · Δ<sub>r</sub>S</strong>.<br>Ist <strong>Δ<sub>r</sub>G &lt; 0</strong>, verläuft der Vorgang freiwillig (<strong>exergon</strong>). Ist <strong>Δ<sub>r</sub>G &gt; 0</strong>, ist er nicht freiwillig (<strong>endergon</strong>).</li>
</ul>
<p>Durch Kombinieren der Vorzeichen von Δ<sub>r</sub>H und Δ<sub>r</sub>S ergeben sich genau <strong>vier Fälle</strong>:</p>
<ol>
<li><strong>Δ<sub>r</sub>H &lt; 0 und Δ<sub>r</sub>S &gt; 0:</strong> Immer exergon (Δ<sub>r</sub>G &lt; 0 bei jeder Temperatur).</li>
<li><strong>Δ<sub>r</sub>H &gt; 0 und Δ<sub>r</sub>S &lt; 0:</strong> Immer endergon (Δ<sub>r</sub>G &gt; 0 bei jeder Temperatur – z. B. O₂-Zerfall zu keinem Vorteil).</li>
<li><strong>Δ<sub>r</sub>H &lt; 0 und Δ<sub>r</sub>S &lt; 0:</strong> Exergon nur bei <strong>tiefer Temperatur</strong> (Enthalpie dominiert).</li>
<li><strong>Δ<sub>r</sub>H &gt; 0 und Δ<sub>r</sub>S &gt; 0:</strong> Exergon erst bei <strong>hoher Temperatur</strong> (der −T · Δ<sub>r</sub>S-Term dominiert).</li>
</ol>
<div class="example"><strong>Beispiel</strong><p>Beim Auflösen von Ammoniumnitrat in Wasser (Sofort-Kühlpack) bricht das feste Kristallgitter unter Energieaufnahme auf (endotherm, ΔH &gt; 0). Dennoch läuft der Vorgang sofort freiwillig ab, weil aus einem geordneten Kristall viele frei bewegliche hydratisierte Ionen werden: Die Entropiezunahme (ΔS &gt; 0) treibt das System in den exergonen Bereich (ΔG &lt; 0).</p></div>
<div class="merke">Zunehmende Teilchenzahl und Übergänge fest → flüssig → gasförmig bedeuten Δ<sub>r</sub>S &gt; 0. Eine Reaktion läuft bei konstanter Temperatur genau dann freiwillig ab, wenn Δ<sub>r</sub>G &lt; 0 (exergon).</div>`,
      diagram: triDiagram("Entropie-Einschätzung und die 4 Vorzeichen-Fälle", [
        ["Entropie ΔS", "Zustände & Teilchen", "Gasbildung (s/l → g) und steigende Molzahl liefern ΔS > 0.", "bars", "s < l ≪ g", "Teilchenzahl ↑ ⇒ ΔS > 0"],
        ["Triebkräfte", "ΔH gegen −T · ΔS", "Exothermie (ΔH < 0) und Entropiezuwachs (ΔS > 0) treiben an.", "balance", "exergon: ΔG < 0", "endergon: ΔG > 0"],
        ["T-Schalter", "Gegenläufige Fälle", "Gleiche Vorzeichen machen das Vorzeichen von ΔG T-abhängig.", "energy-step", "H−/S−: tief T", "H+/S+: hoch T"],
      ]),
      rule: "Die Entropie steigt bei Vergrößerung von Teilchenzahl und Bewegungsfreiheit (fest → flüssig → gasförmig). Qualitativ nach ΔrG = ΔrH − T · ΔrS steuert das Zusammenspiel der Vorzeichen mit T über exergon (< 0) oder endergon (> 0).",
      terms: [
        ["Entropie S", "Maß für Teilchen- und Energieverteilung", "S(Gas) ≫ S(flüssig) > S(fest)"],
        ["Exergon vs. endergon", "ΔrG < 0 (freiwillig) vs. ΔrG > 0 (erzwungen)", "hängt von ΔrH, ΔrS und T ab"],
      ],
      quiz: [
        "Welcher Fall der Gibbs-Helmholtz-Beziehung trifft auf eine Reaktion zu, die bei Raumtemperatur nicht freiwillig startet (endergon), aber beim starken Erhitzen freiwillig abläuft?",
        "Endotherm mit Entropiegewinn (ΔrH > 0 und ΔrS > 0), sodass erst bei hohem T der Entropieterm −T · ΔrS die positive Enthalpie überwiegt.",
        "Exotherm mit Entropiegewinn (ΔrH < 0 und ΔrS > 0).",
        "Endotherm mit Entropieverlust (ΔrH > 0 und ΔrS < 0).",
        "Nur wenn ΔH und ΔS dasselbe Vorzeichen tragen, kann die Temperatur den Vorzeichenwechsel von ΔG herbeiführen; dass Hitze sie freiwillig macht, erfordert ΔS > 0.",
      ],
      lab: makeLab("entropie-gibbs-qualitativ"),
      exercises: [
        cases(
          "c12-entropie-qual-1",
          [
            cc("Schätze das Vorzeichen der Entropieänderung ΔrS bei der Knallgas-Reaktion 2 H₂(g) + O₂(g) → 2 H₂O(l) qualitativ ab.", "Stark negativ (ΔrS < 0), weil aus 3 mol frei beweglichen Gasen nur 2 mol eng gepacktes flüssiges Wasser entstehen.", ["Stark positiv (ΔrS > 0), weil eine Flüssigkeit ungeordneter als Gas ist.", "Exakt null, weil die Masse gleich bleibt."], "Der Phasenübergang vom Gas zur Flüssigkeit verringert die räumlichen Verteilungsmöglichkeiten drastisch.", "Vergleiche Gasmolzahl und Aggregatzustand links vs. rechts."),
            cc("Für die Verbrennung von flüssigem Octan (2 C₈H₁₈(l) + 25 O₂(g) → 16 CO₂(g) + 18 H₂O(g)) gilt ΔrH < 0 und ΔrS > 0. Bei welchen Temperaturen ist sie exergon?", "Bei jeder Temperatur (immer exergon, ΔrG < 0), weil Enthalpie- und Entropieterm beide negativ zu ΔrG beitragen.", ["Nur weit unter 0 °C.", "Niemals, weil zu viele Gase entstehen."], "Ein negatives ΔrH minus ein positives T · ΔrS ergibt bei jedem T > 0 K eine negative Zahl.", "Welches Vorzeichen hat ΔH − T · ΔS bei ΔH < 0 und ΔS > 0?"),
          ],
          [
            cc("Bariumhydroxid-Octahydrat und festes Ammoniumthiocyanat reagieren beim Verrühren in einem Becher stark endotherm (Becher friert am nassen Brett an!), setzen dabei aber Ammoniakgas und Wasser frei. Warum läuft das Gemisch von allein ab?", "Die Freisetzung vieler gelöster Teilchen, von Wasser und von NH₃-Gas liefert einen so großen Entropiegewinn (ΔrS ≫ 0), dass −T · ΔrS den positiven Enthalpiebedarf übertrifft und ΔrG < 0 wird.", ["Weil sich das Holzbrett als Katalysator verbraucht.", "Weil exotherme Reaktionen immer kalt sind."], "Kältekompressen und Frostversuche aus Feststoffen beweisen eindrucksvoll die eigenständige Entropietriebkraft.", "Was überwiegt in ΔG = ΔH − T · ΔS bei diesem Kälteversuch?"),
            cc("Eine Reaktion weist ΔrH < 0 und ΔrS < 0 auf (z. B. Ammoniaksynthese N₂ + 3 H₂ → 2 NH₃). Warum wird diese Reaktion bei extrem hohen Temperaturen endergon (ΔrG > 0)?", "Weil bei großem T der positive Term −T · ΔrS (= +T · |ΔrS|) den negativen Enthalpieterm ΔrH übersteigt.", ["Weil bei hohen Temperaturen ΔrH positiv wird.", "Weil Entropie bei Hitze verschwindet."], "Beachte das doppelte Minus bei negativem ΔrS: −T · (−|ΔrS|) = +T · |ΔrS| wächst linear mit T!", "Welches Vorzeichen hat der Term −T · ΔrS, wenn ΔrS negativ ist?"),
          ],
        ),
        cases(
          "c12-entropie-qual-2",
          [
            cc("Bei welcher Reaktion erwartest du eindeutig eine positive Entropieänderung (ΔrS > 0)?", "CaCO₃(s) → CaO(s) + CO₂(g) (aus reinem Feststoff entsteht ein Gas).", ["NH₃(g) + HCl(g) → NH₄Cl(s) (zwei Gase bilden einen Feststoff).", "2 CO(g) + O₂(g) → 2 CO₂(g) (3 mol Gas → 2 mol Gas)."], "Die Neubildung eines Gases aus einem Feststoff vervielfacht die Anzahl möglicher Mikrozustände.", "In welcher Gleichung nimmt die Zahl an Gasmolekülen zu?"),
            cc("Welche Aussage gilt für eine Reaktion mit ΔrH > 0 und ΔrS < 0 (z. B. Bildung von Ozon aus Sauerstoff 3 O₂(g) → 2 O₃(g))?", "Sie ist bei jeder Temperatur endergon (ΔrG > 0) und läuft weder kalt noch heiß spontan ab (nur durch Strahlung/elektrische Entladung erzwingbar).", ["Sie läuft oberhalb von 1000 °C von allein exergon ab.", "Sie ist bei jeder Temperatur exergon."], "Sowohl ΔrH (> 0) als auch −T · ΔrS (> 0 wegen ΔrS < 0) sind positiv – ihre Summe kann bei T > 0 K nie negativ werden.", "Kann die Summe zweier positiver Größen kleiner als null sein?"),
          ],
          [
            cc("Was beschreibt ein Molekülmodell der Entropie in Bezug auf Energieverteilung beim Abkühlen einer heißen Tasse Tee im kalten Zimmer?", "Die konzentrierte Wärmeenergie des Tees verteilt sich spontan auf sehr viel mehr Teilchen im Raum (Entropie des Gesamtsystems steigt) – der umgekehrte spontane Wärme-Rückfluss bleibt aus.", ["Wärme sammelt sich am Liebsten wieder in einer einzelnen Teetasse.", "Die Gesamtzahl an Atomen im Zimmer verdoppelt sich."], "Entropie umfasst sowohl räumliche Verteilung der Teilchen als auch Verteilung thermischer Energiequanten.", "Warum bleibt die Tasse Tee niemals von selbst heißer als der Raum?"),
            cc("Wie ändern sich Enthalpie- und Entropiewirkung, wenn du flüssiges Wasser bei +20 °C vs. bei −10 °C betrachtest (Übergang H₂O(l) → H₂O(s))?", "Das Gefrieren ist exotherm (ΔH < 0) und entropievermindernd (ΔS < 0). Erst unter 0 °C (273 K) gewinnt der Enthalpieterm gegen −T · ΔS, sodass Eis freiwillig entsteht.", ["Gefrieren ist endotherm und entropiesteigernd.", "Eis entsteht freiwillig bei +100 °C."], "Der Schmelzpunkt 273 K ist exakt die Kipptemperatur, an der ΔH und T · ΔS im Gleichgewicht stehen (ΔG = 0).", "Vergleiche Kristallordnung (ΔS) und H-Brückenbildung (ΔH) beim Gefrieren."),
          ],
        ),
      ],
    }),

    lesson("elektrochemie", 6, {
      id: "gibbs-helmholtz-quantitativ",
      title: "Gibbs-Helmholtz-Gleichung quantitativ & Kipptemperatur (eA)",
      subtitle: "ΔrG° = ΔrH° − T · ΔrS° · J/kJ-Einheitenfalle · T_kipp = ΔrH° ÷ ΔrS° · Gleichgewichtslage",
      bindings: B_EA,
      why: "Ab exakt wie viel Grad Celsius springt ein Hochofenprozess oder das Kalkbrennen von endergon zu exergon um? Die quantitative Gibbs-Helmholtz-Gleichung berechnet den Kipppunkt aufs Kelvin genau.",
      html: `<p>Im erhöhten Anforderungsniveau wendest du die <strong>Gibbs-Helmholtz-Gleichung</strong> rechnerisch an, um die Richtung einer Reaktion und den Übergang zwischen beiden Richtungen bei einer Temperatur T (zwingend in <strong>Kelvin</strong>!) zu bestimmen:</p>
<p><strong>Δ<sub>r</sub>G°(T) = Δ<sub>r</sub>H° − T · Δ<sub>r</sub>S°</strong></p>
<ul>
<li><strong>Einheitenfalle beachten:</strong> Tabellierte Werte stehen fast immer als Δ<sub>r</sub>H° in <strong>kJ/mol</strong>, Δ<sub>r</sub>S° aber in <strong>J/(mol · K)</strong>! Vor dem Verrechnen teilst du Δ<sub>r</sub>S° durch 1000 (Umrechnung in kJ/(mol · K)) oder rechnest Δ<sub>r</sub>H° mal 1000 in J/mol um.</li>
<li><strong>Kipptemperatur T<sub>kipp</sub>:</strong> Haben Δ<sub>r</sub>H° und Δ<sub>r</sub>S° dasselbe Vorzeichen, wechselt die Freiwilligkeit genau bei Δ<sub>r</sub>G = 0:<br><strong>T<sub>kipp</sub> = Δ<sub>r</sub>H° ÷ Δ<sub>r</sub>S°</strong> (sofern man nährungsweise Temperaturunabhängigkeit von ΔH° und ΔS° ansetzt).</li>
<li><strong>Gleichgewichtseinstellung &amp; Zellspannung:</strong> Bei <strong>Δ<sub>r</sub>G = 0</strong> herrscht chemisches Gleichgewicht (Q = K). Je stärker negativ Δ<sub>r</sub>G° ausfällt, desto weiter liegt das Gleichgewicht auf Seite der Produkte (<strong>Δ<sub>r</sub>G° = −R · T · ln K</strong>). Direkt gekoppelt ist auch die maximale elektrische Nutzarbeit bzw. Standardzellspannung: <strong>Δ<sub>r</sub>G° = −z · F · U°</strong>.</li>
</ul>
<div class="example"><strong>Beispiel</strong><p>Kalkbrennen: CaCO₃(s) → CaO(s) + CO₂(g) mit Δ<sub>r</sub>H° = +178,3 kJ/mol und Δ<sub>r</sub>S° = +160,5 J/(mol · K) = +0,1605 kJ/(mol · K). Bei 298 K gilt: Δ<sub>r</sub>G° = +178,3 − 298 · 0,1605 ≈ +130,5 kJ/mol (endergon). Erst oberhalb der Kipptemperatur T<sub>kipp</sub> = 178 300 J/mol ÷ 160,5 J/(mol · K) ≈ 1111 K (= 838 °C) wird Δ<sub>r</sub>G° &lt; 0 und Kalk brennt spontan zu Branntkalk.</p></div>
<div class="merke">Immer J/(mol · K) von Δ<sub>r</sub>S° erst durch 1000 teilen und Temperatur T in Kelvin einsetzen! Am Kipppunkt Δ<sub>r</sub>G = 0 liegt T<sub>kipp</sub> = Δ<sub>r</sub>H ÷ Δ<sub>r</sub>S.</div>`,
      diagram: triDiagram("Gibbs-Helmholtz quantitativ anwenden", [
        ["Einheiten", "kJ vs. J/(mol · K)", "ΔrS erst durch 1000 teilen und Celsius in Kelvin (+ 273) umrechnen.", "box", "T in K", "ΔS in kJ/(mol·K)"],
        ["Kipptemperatur", "Nullstelle ΔrG = 0", "Schnittpunkt zwischen Enthalpie und T · ΔS markiert Richtungsumkehr.", "curve-down", "T_kipp = ΔH ÷ ΔS", "ΔrG(T_kipp) = 0"],
        ["Gleichgewicht", "Verbindung zu K & U°", "ΔrG° = −z · F · U° und ΔrG° = −R · T · ln K verknüpfen alles.", "energy-step", "ΔrG° ≪ 0", "⇒ K ≫ 1, U° > 0"],
      ]),
      rule: "ΔrG° = ΔrH° − T · ΔrS° (mit einheitlicher Energieeinheit und T in K). Bei gleichem Vorzeichen von ΔrH° und ΔrS° trennt T_kipp = ΔrH° ÷ ΔrS° den exergonen und endergonen Bereich.",
      terms: [
        ["Gibbs-Helmholtz-Gleichung", "ΔrG° = ΔrH° − T · (ΔrS° ÷ 1000) [in kJ/mol]", "Voraussetzung: T in K = ϑ(°C) + 273,15"],
        ["Kipptemperatur & Spannung", "T_kipp = (ΔrH° · 1000) ÷ ΔrS°; ΔrG° = −z · F · U°", "F = 96 485 C/mol (Faraday-Konstante)"],
      ],
      quiz: [
        "Worauf musst du bei der Berechnung von ΔrG° = ΔrH° − T · ΔrS° mit Standard-Tabellenwerten besonders achten?",
        "ΔrH° steht meist in kJ/mol, ΔrS° dagegen in J/(mol · K) (Faktor 1000 umrechnen) und die Temperatur T muss in Kelvin eingesetzt werden.",
        "Man setzt T einfach immer in Grad Celsius und subtrahiert ohne Einheitenabgleich.",
        "Das Vorzeichen von ΔrH° muss beim Einsetzen stets umgedreht werden.",
        "Ohne ÷ 1000 überwiegt der Entropieterm T · ΔrS° fälschlich um den Faktor 1000 – der klassischste Fehler in Klausuren.",
      ],
      lab: makeLab("gibbs-helmholtz-quantitativ"),
      exercises: [
        gibbsRechnenGen,
        cases(
          "c12-gibbs-quant-cases",
          [
            cc("Warum gilt für die Standardreaktionsenthalpie ΔrG° und die Gleichgewichtskonstante K derselbe Trend: ΔrG° < 0 ↔ K > 1?", "Gemäß ΔrG° = −R · T · ln K entspricht ein negatives ΔrG° einem positiven ln K, also K > 1 (Produkte begünstigt im Gleichgewicht).", ["Bei negativem ΔrG° ist K stets negativ.", "K > 1 bedeutet immer ein stark positives ΔrG°."], "So verbindet die Thermodynamik direkt Energiebilanzen mit den MWG-Ausbeuten aus LB 7.", "Welches Vorzeichen hat ln K für K > 1?"),
            cc("Welche Bedeutung hat der Punkt ΔrG = 0 im Verlauf einer chemischen Reaktion bei konstanter Temperatur und konstantem Druck?", "Das System befindet sich im chemischen Gleichgewicht; in keine Richtung sinkt G weiter ab.", ["Die Reaktion verläuft unendlich schnell.", "Alle Atome sind verschwunden."], "Am Minimum von G(ξ) besitzt die Kurve die Steigung ΔrG = 0 – Hin- und Rückreaktion sind im Gleichgewicht.", "Was passiert am Minimum der freien Enthalpie?"),
          ],
          [
            cc("Warum berechnest du beim Kalkbrennen (ΔrH° = +178,3 kJ/mol, ΔrS° = +160,5 J/(mol·K)) T_kipp ≈ 1111 K – obwohl sich Kalk unter Vakuum oder ständigem CO₂-Abzug schon bei niedrigeren Temperaturen zersetzt?", "T_kipp = 1111 K gilt exakt für Standardbedingungen mit p(CO₂) = 1013 hPa! Sinkt der CO₂-Partialdruck im offenen Ofen darunter, sinkt auch die praktische Zersetzungstemperatur.", ["Weil die Zahlen in der Physik ab 1000 K nicht mehr gelten.", "Weil CaCO₃ bei jedem Druck nur ab 1111 K reagiert."], "Unter Nicht-Standardbedingungen berücksichtigt der Druck-/Konzentrationsterm +R·T·ln Q die geringere CO₂-Anwesenheit.", "Für welchen CO₂-Druck gelten ΔrH° und ΔrS°?"),
            cc("Für die Daniell-Zelle (z = 2, U° = 1,10 V) beträgt die maximal nutzbare freie Standardreaktionsenthalpie ΔrG° = −2 · 96 485 · 1,10 J/mol ≈ −212,3 kJ/mol. Wie verändert sich |ΔrG|, wenn du drei solche Zellen in Reihe schaltest vs. eine größere Elektrode nimmst?", "Drei Zellen in Reihe verdreifachen die Spannung U und die je Umsatz gelieferte Energie; eine breitere Elektrode erhöht nicht die molare Größe ΔrG, sondern nur den Maximalstrom und den Gesamtvorrat.", ["Eine größere Elektrode verdoppelt automatisch die Spannung U° auf 2,20 V.", "Reihenschaltung senkt U° auf ein Drittel."], "Spannung und molares ΔrG sind intensive Stoff- bzw. Zustandseigenschaften unabhängig von der Elektrodenfläche.", "Ist U° bzw. ΔrG intensiv (stoffspezifisch) oder mengenabhängig?"),
          ],
        ),
      ],
    }),

    lesson("elektrochemie", 7, {
      id: "kopplung-elektrolyse-akkus",
      title: "Energetische Kopplung, Elektrolyse und Sekundärzellen (Akkus)",
      subtitle: "Exergon treibt endergon · Elektrolyse-Polung · Li-Ionen-Interkalation · E-Mobilität",
      bindings: B_BOTH,
      why: "Wie laden wir einen Lithium-Ionen-Akku gegen seinen freiwilligen Entladewunsch auf, und wie sauber ist Elektromobilität wirklich? Energetische Kopplung und Elektrochemie beantworten beide Fragen.",
      html: `<p>Viele technisch und biologisch unverzichtbare Reaktionen laufen nicht freiwillig ab (<strong>endergon, Δ<sub>r</sub>G &gt; 0</strong>), zum Beispiel die Gewinnung von Aluminium oder das Laden eines Akkus. Um sie dennoch zu erzwingen, nutzt man das Prinzip der <strong>energetischen Kopplung</strong>:</p>
<p>Man koppelt die endergone Zielreaktion an eine ausreichend stark freiwillige (<strong>exergone, Δ<sub>r</sub>G<sub>ex</sub> &lt; 0</strong>) Reaktion oder eine äußere elektrische Spannungsquelle, sodass die Gesamtbilanz wieder negativ wird: <strong>Δ<sub>r</sub>G<sub>ges</sub> = Δ<sub>r</sub>G<sub>end</sub> + Δ<sub>r</sub>G<sub>ex</sub> &lt; 0</strong>. Der reale Mehraufwand oberhalb von Δ<sub>r</sub>G<sub>end</sub> (z. B. durch Überspannung oder Ladewärme) geht als unvermeidliche <strong>Entropieerzeugung</strong> in die Umgebung.</p>
<ul>
<li><strong>Elektrolyse (erzwungene Redoxreaktion):</strong> Durch Anlegen einer Spannung oberhalb der Zersetzungsspannung wird die freiwillige Zellreaktion umgekehrt. Achtung bei der Polung: <em>Oxidation = Anode</em> und <em>Reduktion = Kathode</em> gelten weiterhin, doch durch das äußere Netzteil liegen jetzt der <strong>Pluspol an der Anode</strong> und der <strong>Minuspol an der Kathode</strong>!</li>
<li><strong>Sekundärzellen / Lithium-Ionen-Akku:</strong> Beim Entladen (galvanisch) wandern Li⁺-Ionen durch einen wasserfreien organischen Elektrolyten aus der <strong>Graphit-Schichtgitter-Anode (−)</strong> in die <strong>Lithium-Metalloxid-Kathode (+)</strong>, während Elektronen über den Motor fließen. Beim Laden (Elektrolyse) presst das Ladegerät beide wieder reversibel zurück (<strong>Interkalation / Deinterkalation</strong>).</li>
</ul>
<p><strong>Elektromobilität bewerten:</strong> Elektroantriebe umgehen die Carnot-Begrenzung der Verbrennung und wandeln gespeicherte elektrische Energie ab Batterie deutlich effizienter in mechanische Arbeit um als Verbrennungsmotoren (keine Leerlaufverluste, Energierückgewinnung per Rekuperation). Ökonomische und ökologische Bilanzen hängen entscheidend vom Ladestrommix (Ökostrom vs. fossile Erzeugung), Rohstoffgewinnung und Recycling (z. B. Lithium, Kobalt, Nickel oder LFP) sowie der Lebensdauerfahrleistung ab – konkrete Kennzahlen jeweils direkt in aktuellen Ökobilanzstudien (z. B. Umweltbundesamt, Fraunhofer ISI) prüfen!</p>
<div class="example"><strong>Beispiel</strong><p>Entlädt ein Smartphone-Akku bei ~3,7 V (exergon), wirkt der Graphit-Pol als Anode (−). Steckt das Ladegerät mit > 4,2 V dran (endergoner Ladeprozess gekoppelt mit externem Stromnetz), dreht die Stromrichtung um: Elektronen werden in die Graphitelektrode hineingezwungen (dort jetzt Reduktion = Kathode, bleibt aber elektrisch mit − des Laders verbunden), ein Teil der Energie geht als Ladewärme durch Entropieerzeugung verloren.</p></div>
<div class="merke">Energetische Kopplung überwindet ΔrG &gt; 0 nur mit exergonem Antrieb plus Entropieverlust. Im Li-Ionen-Akku wechseln sich beim Entladen/Laden galvanischer Betrieb und Elektrolyse über reversible Li⁺-Interkalation ab.</div>`,
      diagram: triDiagram("Kopplung, Elektrolyse und Akku-Zyklus", [
        ["Kopplung", "Exergon + Endergon", "Gesamtprozess braucht ΔG_ges < 0 plus Abwärme (Entropie).", "energy-step", "|ΔG_Antr| > ΔG_Z", "Abwärme > 0"],
        ["Polwechsel", "Galvani vs. Elektrolyse", "Oxidation bleibt Anode – wechselt aber von (−) auf (+).", "cell", "Entladen: An = (−)", "Laden: An = (+)"],
        ["Li-Ionen-Akku", "Reversible Interkalation", "Li⁺ gleitet schadlos zwischen Graphit und Metalloxid hin und her.", "bars", "Hoher Wirkungsgrad (ohne Carnot)", "Strommix & Recycling"],
      ]),
      rule: "Endergone Prozesse erfordern Kopplung an einen stärkeren exergonen Prozess (ΔG_ges < 0, Entropieerzeugung). Bei der Elektrolyse gilt: Anode = Pluspol, Kathode = Minuspol. Li-Ionen-Akkus nutzen reversible Interkalation.",
      terms: [
        ["Elektrolyse vs. Galvanisch", "Anode (+) / Kathode (−) bei Elektrolyse vs. Anode (−) / Kathode (+) galvanisch", "Oxidation findet immer an der Anode statt"],
        ["Li-Ionen-Interkalation", "Reversible Einlagerung von Li⁺ in Graphit & Übergangsmetalloxid", "vermeidet destruktives Lithium-Dendritenwachstum"],
      ],
      quiz: [
        "Welches Funktionsprinzip ermöglicht das hundertfache reversible Laden und Entladen moderner Lithium-Ionen-Akkus ohne schnellen Strukturzerfall der Elektroden?",
        "Die reversible Interkalation (Ein- und Auslagerung) von Li⁺-Ionen in die Schichtgitter von Graphit und Übergangsmetalloxiden ohne metallische Zersetzung.",
        "Die vollständige Auflösung und Neuabscheidung von flüssigem Kalium.",
        "Die Verbrennung von Graphit zu CO₂ bei jedem Ladevorgang.",
        "Da nur kleine Li⁺-Ionen zerstörungsfrei zwischen die Wirtsgitter-Schichten gleiten, bleibt das Elektrodenkristallgerüst über sehr viele Zyklen erhalten.",
      ],
      lab: makeLab("kopplung-elektrolyse-akkus"),
      exercises: [
        cases(
          "c12-akku-1",
          [
            cc("Warum bleibt beim Aufladen eines Akkus mittels Ladekabel immer etwas Wärme an Netzteil und Akku spürbar (Ladewirkungsgrad < 100 %)?", "Wegen der energetischen Kopplung und irreversibler Innenwiderstände bzw. Überspannung wird stets Energie unter Entropieerzeugung entwertet.", ["Weil ein Ladekabel neue Kalorien aus Vakuum erzeugt.", "Weil Entropie beim Laden negativ wird und kühlt."], "Keine reale Kopplung erreicht ΔG_ges = 0 ohne Reibungs- und Übertragungswärme.", "Was entsteht zusätzlich beim Erzwingen eines endergonen Vorgangs?"),
            cc("Was verhindert in einem handelsüblichen Lithium-Ionen-Akku den direkten Gebrauch von reinem Wasser als Lösungsmittel für das Leitsalz?", "Wasser würde bereits weit unter 3,7 V zersetzt (Wasserstoff-/Sauerstoff-Elektrolyse) und zudem heftig mit hochreaktivem Lithium/lithiiertem Graphit reagieren.", ["Weil Wasser den Strom nicht isolieren kann.", "Weil Wasser eine höhere Dichte als Graphit hat."], "Das kleine elektrochemische Spannungsfenster von Wasser (~1,23 V plus Überspannung) erzwingt wasserfreie organische Carbonate als Elektrolyt.", "Bei welcher Spannung zersetzt sich Wasser?"),
          ],
          [
            cc("Während der Elektrolyse einer wässrigen Zinkiodid-Lösung entsteht am Pluspol violett-braunes Iod (2 I⁻ → I₂ + 2 e⁻) und am Minuspol metallisches Zink (Zn²⁺ + 2 e⁻ → Zn). Benenne Anode und Kathode!", "Der Pluspol ist die Anode (Oxidation von I⁻), der Minuspol die Kathode (Reduktion von Zn²⁺).", ["Der Pluspol ist die Kathode und der Minuspol die Anode.", "Beide Pole sind gleichzeitig Anoden."], "Oxidation findet grundsätzlich an der Anode statt – beim Umschalten auf Elektrolyse wandert lediglich das Plus-/Minus-Schild der äußeren Quelle.", "Welche Teilreaktion (Oxidation vs. Reduktion) legt fest, wo Anode und Kathode sind?"),
            cc("In einem Vergleich schneidet das LFP-Kathodenmaterial (Lithium-Eisenphosphat) gegen NMC (Nickel-Mangan-Cobalt) zwar mit etwas geringerer Energiedichte, aber sehr hoher Lebensdauer und ohne Cobalt ab. Welche Bewertungskriterien wurden hier kombiniert?", "Technisch-energetische Kriterien (Energiedichte, Zyklenfestigkeit) mit ökonomisch-ökologischen und sozialen Kriterien (Verzicht auf kritisches Cobalt, Langlebigkeit).", ["Allein die Farbe des Gehäuses.", "Ausschließlich der Siedepunkt von Eisen."], "Eine sachgerechte Bewertung der Elektromobilität verknüpft stets Effizienz, Ressourceneinsatz und Lebenszyklus.", "Welche unterschiedlichen Perspektiven nennt der LehrplanPLUS zur Bewertung von Sekundärzellen?"),
          ],
        ),
        cases(
          "c12-akku-2",
          [
            cc("Wieso arbeitet ein Elektroauto auf Landstraßen und vor allem im Stadtverkehr energetisch besonders effizient im Vergleich zum Verbrenner?", "Elektromotoren arbeiten über breite Drehzahlbereiche ohne Carnot-Wärmeverlust mit hohem Wirkungsgrad, im Stand entfällt der Leerlauf und beim Bremsen gewinnt Rekuperation Bewegungsenergie als Ladestrom zurück.", ["Weil Elektromotoren während des Bremsens Benzin aus Luft herstellen.", "Weil Batterien gar kein Gewicht haben."], "Im Gegensatz zum wärmegebundenen Verbrenner vermeidet der Elektromotor den Carnot-Verlust an Ort und Stelle und nutzt Rekuperation.", "Welche beiden physikalisch-technischen Effekte machen den E-Antrieb im Stop-and-Go so effizient?"),
            cc("Warum gilt eine Zersetzungsspannung oft höher als die theoretisch berechnete Differenz U° = E°(Kat) − E°(An)?", "Zusätzliche kinetische Hemmungen an den Elektrodenoberflächen (Überspannung, besonders bei H₂- oder O₂-Gasbildung) plus ohmscher Widerstand erfordern höhere Mindestspannung.", ["Weil die Nernst-Konstante sich während einer Elektrolyse umdreht.", "Weil Elektronen doppelt so schwer werden."], "U_Zers = U_rev + U_Überspannung erklärt zum Beispiel, warum bei der Chloralkali-Elektrolyse an Titan/Graphit Cl₂ vor O₂ entsteht oder Zink sich abscheidet.", "Welcher reale Zusatzterm addiert sich zur Gleichgewichtsspannung?"),
          ],
          [
            cc("In einer Diskussion über E-Autos wird ein pauschaler Kilometer-Schwellenwert für die „Amortisation“ des CO₂-Rucksacks der Batterieherstellung behauptet. Was ist bei einer fachlichen Bewertung richtig?", "Eine Lebenszyklusanalyse (Wiege bis Bahre) heranziehen, realen Strommix, Batteriegröße und Fahrleistung differenzieren und Primärdatenquellen (z. B. Umweltbundesamt, Fraunhofer ISI) direkt prüfen.", ["Behaupten, der Akku benötige in der Herstellung null Energie.", "Die Batteriefertigung komplett weglassen und nur Auspuff-Emissionen zählen."], "Nur eine quellengestützte Ganzheitsbetrachtung von Rohstoffabbau, Zellfertigung, Nutzungsstrommix und Batterierecycling ermöglicht eine fundierte Bewertung.", "Was umfasst der Begriff „Lebenszyklusbilanz“ beim Fahrzeugvergleich?"),
            cc("Wie hilft die biologische ATP-Hydrolyse (ATP + H₂O → ADP + P_i, ΔrG° = −30,5 kJ/mol) in lebenden Zellen nach genau demselben Grundprinzip wie eine Elektrolyse beim Akku?", "Als exergone Standardwährung treibt die ATP-Spaltung endergone Stoffwechselschritte (z. B. Proteinsynthese oder Ionenpumpen) energetisch gekoppelt an, wobei etwas Wärme (Entropie) frei wird.", ["ATP kühlt die Zelle unter den absoluten Nullpunkt.", "ATP verletzt den 2. Hauptsatz, indem es ohne Verlust arbeitet."], "Energetische Kopplung ist das universelle Prinzip der Natur und Technik, endergone Vorgänge durch einen stärkeren exergonen Prozess zu realisieren.", "Welcher gemeinsame Nenner verbindet ATP-Kopplung und Akkuladen?"),
          ],
        ),
      ],
    }),
  ],
};
