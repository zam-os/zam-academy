import { loeslichkeitsproduktGen, mwgRechnenGen } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { triDiagram } from "../lab/diagrams";
import type { Stage } from "../model/types";
import { cases, cc, lesson } from "./helpers";
import { STAGE_ICONS } from "./stage-icons";

const B_BOTH = { gA: 7, eA: 7 } as const;
const B_EA = { eA: 7 } as const;

export const GLEICHGEWICHT: Stage = {
  id: "gleichgewicht",
  stageNumber: 7,
  title: "Chemisches Gleichgewicht – Reversible Reaktion und dynamisches Gleichgewicht",
  subtitle: "Umkehrbarkeit, Le Chatelier, Massenwirkungsgesetz, Haber-Bosch/Ozeane und eA-K_L",
  icon: "⇌",
  iconSvg: STAGE_ICONS.gleichgewicht,
  accent: "#be185d",
  badgeTitle: "Gleichgewichts-Lotse",
  lehrplanLabel: "C12 LB 7 (gA · eA): Chemisches Gleichgewicht – Reversible Reaktion und dynamisches Gleichgewicht",
  lb: 7,
  lessons: [
    lesson("gleichgewicht", 1, {
      id: "dynamisches-gleichgewicht",
      title: "Reversible Reaktionen und dynamisches Gleichgewicht",
      subtitle: "Stoffebene (konstant) vs. Teilchenebene (v_hin = v_rück > 0) · geschlossenes System",
      bindings: B_BOTH,
      why: "Warum hört eine Veresterung scheinbar bei 67 % Umsatz auf, obwohl noch reichlich Säure und Alkohol da sind? Hin- und Rückreaktion heben einander exakt auf.",
      html: `<p>Viele chemische Reaktionen sind <strong>reversibel</strong> (umkehrbar) und verlaufen gleichzeitig in beide Richtungen (Reaktionspfeil <strong>⇌</strong>): Während Edukte zu Produkten reagieren (Hinreaktion, v<sub>hin</sub>), setzen sich gebildete Produkte wieder zu Edukten um (Rückreaktion, v<sub>rück</sub>).</p>
<p>In einem <strong>geschlossenen System</strong> nähern sich Hin- und Rückreaktion einander an, bis ein <strong>dynamisches Gleichgewicht</strong> erreicht ist:</p>
<ul>
<li><strong>Auf der Teilchenebene (dynamisch):</strong> Pro Sekunde laufen ebenso viele Hin- wie Rückreaktionen ab: <strong>v<sub>hin</sub> = v<sub>rück</sub> &gt; 0</strong>. Die Reaktion steht niemals still!</li>
<li><strong>Auf der Stoffebene (scheinbar statisch):</strong> Da in jeder Zeiteinheit gleich viele Moleküle neu entstehen wie zerfallen, ändern sich die makroskopischen Konzentrationen, Farben, Drücke und die Dichte nicht mehr (<strong>c(t) = konstant</strong> – Achtung: Edukt- und Produktkonzentrationen müssen dabei keineswegs gleich groß sein!).</li>
</ul>
<div class="example"><strong>Beispiel</strong><p>Mischt man 1 mol Essigsäure mit 1 mol Ethanol (etwas H₂SO₄ als Katalysator) oder startet umgekehrt mit 1 mol Ethansäureethylester + 1 mol Wasser bei gleicher Temperatur, enden beide Ansätze bei exakt derselben Stoffmengenzusammensetzung: jeweils 0,67 mol Ester und 0,67 mol Wasser sowie 0,33 mol Essigsäure und 0,33 mol Ethanol.</p></div>
<div class="merke">Im chemischen Gleichgewicht gilt v<sub>hin</sub> = v<sub>rück</sub> &gt; 0 – die Konzentrationen werden konstant, sind aber im Allgemeinen nicht gleich groß (c(Edukte) ≠ c(Produkte)).</div>`,
      diagram: triDiagram("Makroskopische Ruhe bei mikroskopischer Bewegung", [
        ["Stoffebene", "Konstante Messwerte", "Farbe, Druck und Konzentrationen bleiben ab t_GG unverändert.", "curve-up", "c(t) = konstant", "aber c(Ed) ≠ c(Prod)"],
        ["Teilchenebene", "Ständiger Umsatz", "Hin- und Rückreaktion finden gleich schnell statt.", "balance", "v_hin = v_rück > 0", "kein Stillstand"],
        ["Bedingung", "Geschlossenes System", "Kein Entweichen gasförmiger Produkte (wie in offenen Gefäßen).", "box", "Eduktstart oder Produktstart", "selber Endzustand"],
      ]),
      rule: "Im dynamischen Gleichgewicht im geschlossenen System sind Hin- und Rückreaktionsgeschwindigkeit gleich (v_hin = v_rück > 0); makroskopische Konzentrationen bleiben konstant.",
      terms: [
        ["Dynamisches Gleichgewicht", "v_hin = v_rück > 0 im geschlossenen System", "konstante, aber meist ungleiche Konzentrationen"],
        ["Startunabhängigkeit", "Von Edukt- oder Produktseite wird derselbe Gleichgewichtszustand erreicht", "bei identischer Startatom-Bilanz und Temperatur"],
      ],
      quiz: [
        "Welche Aussage charakterisiert ein homogenes chemisches System im dynamischen Gleichgewicht exakt?",
        "Hin- und Rückreaktion laufen weiter mit gleicher Geschwindigkeit (v_hin = v_rück), sodass alle Stoffkonzentrationen makroskopisch konstant bleiben.",
        "Beide Reaktionen kommen komplett zum Stillstand (v_hin = v_rück = 0).",
        "Im Gleichgewicht liegen stets exakt 50 % Edukte und 50 % Produkte vor.",
        "„Dynamisch“ bedeutet fortwährender Teilchenumsatz bei netto null Änderung; gleiche Geschwindigkeiten bedeuten nicht gleiche Konzentrationen.",
      ],
      lab: makeLab("dynamisches-gleichgewicht"),
      exercises: [
        cases(
          "c12-dgg-1",
          [
            cc("Woran scheitert die Einstellung eines Gleichgewichts bei der Reaktion von Kalk mit Salzsäure (CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂ ↑) im offenen Becherglas?", "Das gasförmige Produkt CO₂ entweicht laufend, sodass die Rückreaktion nicht im geschlossenen System stattfinden kann.", ["Weil Calcium ein Metall ohne Rückreaktion ist.", "Weil Salzsäure zu kalt ist."], "Ohne geschlossenes System geht Produkt verloren und die Reaktion läuft vollständig einseitig bis zum Verbrauch ab.", "Vergleiche offenes und geschlossenes System."),
            cc("Eine Schülerin gibt einem braunen N₂O₄/NO₂-Gleichgewicht im abgeschmolzenen Kolben einen Katalysator hinzu. Wie ändert sich die Gleichgewichtskonzentration von braunem NO₂?", "Gar nicht – der Katalysator beschleunigt Hin- und Rückreaktion um genau denselben Faktor und lässt die Lage unverändert.", ["Das Gas wird sofort tiefschwarz.", "Die Rückreaktion hört komplett auf."], "Ein Katalysator verkürzt nur die Zeit bis zum Erreichen des Gleichgewichts.", "Wirkt ein Katalysator einseitig nur auf v_hin oder auf beide Richtungen?"),
          ],
          [
            cc("Wie lässt sich im Labor anschaulich zeigen, dass im gesättigten Gleichgewicht zwischen festem Kristall und Lösung noch Teilchenaustausch stattfindet?", "Man hängt einen mit radioaktiven oder markierten Ionen versetzten Kristall in eine klar gesättigte Lösung – die Markierung verteilt sich zwischen Lösung und Kristall.", ["Man schüttet das ganze Wasser weg und wiegt neu.", "Die Lösung kocht bei Raumtemperatur von selbst."], "Isotopenaustausch belegt, dass bei konstanter Löslichkeit laufend Teilchen sowohl in Lösung gehen als auch ausfallen.", "Wie macht man Hin- und Rückaustausch bei konstanter Gesamtmasse sichtbar?"),
            cc("Ein Versuch startet einmal mit reinem 2 SO₂ + O₂ und einmal bei exakt gleicher Temperatur und identischer Gesamtstoffmenge mit reinem 2 SO₃ im gleichen Volumen. Wie verhalten sich beide Ansätze nach langer Zeit?", "Beide erreichen denselben Gleichgewichtszustand mit identischen Konzentrationen aller drei Gase.", ["Der SO₃-Ansatz bleibt zu 100 % bei SO₃.", "Der Eduktansatz reagiert komplett ohne Rückreaktion."], "Die Gleichgewichtslage bei gegebener Temperatur hängt nicht davon ab, ob man von links oder rechts kommt.", "Hängt die Gleichgewichtslage vom Ausgangspunkt (Edukt vs. Produkt) ab?"),
          ],
        ),
        cases(
          "c12-dgg-2",
          [
            cc("Warum sinkt die Geschwindigkeit der Hinreaktion auf dem Weg ins Gleichgewicht meist ab, während die der Rückreaktion ansteigt?", "Edukte werden verbraucht (v_hin ↓), während erst entstehende Produkte mit steigender Konzentration häufiger zurückreagieren (v_rück ↑).", ["Weil die Temperatur währenddessen automatisch sinkt.", "Weil Produkte keine Aktivierungsenergie brauchen."], "Die Raten folgen den jeweiligen Konzentrationen der beteiligten Edukte bzw. Produkte bis zum Schnittpunkt v_hin = v_rück.", "Wie entwickeln sich die Teilchenkonzentrationen ab t = 0?"),
            cc("Gilt im Gleichgewicht A + B ⇌ C zwingend c(A) = c(C)?", "Nein, konstant bedeutet nur zeitlich unverändert – je nach Reaktion überwiegen stark Edukte oder Produkte.", ["Ja, Gleichgewicht bedeutet immer 1 : 1.", "Ja, aber nur bei Gasen."], "Lediglich die Bildungs- und Zerfallsraten (v_hin und v_rück) müssen gleich sein, nicht die Konzentrationswerte selbst.", "Was genau steht links und rechts vom Gleichheitszeichen v_hin = v_rück?"),
          ],
          [
            cc("In ein schon bestehendes Gleichgewicht H₂ + I₂ ⇌ 2 HI spritzt man kleine Mengen H₂ ein. Was passiert im ersten Moment auf Teilchenebene?", "v_hin steigt sprunghaft an (mehr H₂-Stöße mit I₂), während v_rück zunächst unverändert bleibt, bis wieder mehr HI gebildet ist und ein neues Gleichgewicht mit v'_hin = v'_rück erreicht wird.", ["v_hin und v_rück sinken sofort beide auf null.", "v_rück steigt zuerst, während v_hin sinkt."], "Stoßtheorie erklärt die Auslenkung direkt: höhere c(H₂) macht mehr Stöße für die Hinreaktion, später zieht die steigende HI-Konzentration v_rück nach.", "Welche Richtung spürt die höhere H₂-Konzentration zuerst?"),
            cc("Weshalb genügt ein einfaches Öffnen eines Sprudeldeckels, damit aus gelöster Kohlensäure laufend CO₂ entweicht?", "Es herrscht kein geschlossenes System mehr; der CO₂-Partialdruck über der Flüssigkeit fällt auf nahezu null, sodass die Hin- bzw. Entgasungsreaktion überwiegt.", ["Weil Öffnen die Reaktionstemperatur sofort verdreifacht.", "Weil CO₂ im Wasser plötzlich zu O₂ wird."], "Sobald gasförmige Produkte entweichen können, läuft ein reversibles System bis zur Erschöpfung in Richtung Gasabgabe.", "Warum stellt sich in der offenen Flasche kein stationäres Gleichgewicht wie bei geschlossener Flasche ein?"),
          ],
        ),
      ],
    }),

    lesson("gleichgewicht", 2, {
      id: "prinzip-le-chatelier",
      title: "Einfluss von Außenfaktoren: Prinzip von Le Chatelier",
      subtitle: "Konzentrationsänderung · Druck/Volumen · Temperatur (exotherm vs. endotherm)",
      bindings: B_BOTH,
      why: "Wie zwingt man eine Industrieanlage zu mehr Ausbeute – heiß oder kalt, Hochdruck oder Niederdruck? Das Prinzip vom kleinsten Zwang sagt die Verschiebung jeder Gleichgewichtslage voraus.",
      html: `<p>Übt man auf ein chemisches Gleichgewicht einen äußeren Zwang aus (Änderung von Konzentration, Druck/Volumen oder Temperatur), weicht das System so aus, dass es diesem Zwang entgegenwirkt (<strong>Prinzip von Le Chatelier</strong>):</p>
<ul>
<li><strong>Konzentration ändern:</strong> Zugabe eines Edukts (oder Entfernen eines Produkts) verschiebt die Gleichgewichtslage zur <strong>Produktseite</strong>, weil das System den Überschuss abbaut bzw. den Verlust ersetzt.</li>
<li><strong>Druck / Volumen bei Gasen ändern:</strong> Druckerhöhung (Volumenverkleinerung) begünstigt die Seite mit der <strong>geringeren Gasteilchenzahl</strong> (weniger mol Gas). Sind links und rechts gleich viele Gasmoleküle (z. B. H₂ + I₂ ⇌ 2 HI), bleibt die Gleichgewichtslage druckunabhängig!</li>
<li><strong>Temperatur ändern:</strong> Temperaturerhöhung begünstigt stets die <strong>endotherme</strong> Reaktionsrichtung (sie nimmt die zugeführte Wärme auf). Bei einer exothermen Hinreaktion (Δ<sub>r</sub>H &lt; 0) verschiebt Erwärmen das Gleichgewicht also zurück zur <strong>Eduktseite</strong>, Abkühlen zur Produktseite!</li>
</ul>
<div class="example"><strong>Beispiel</strong><p>Ammoniakgleichgewicht: N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) (Δ<sub>r</sub>H = −92 kJ/mol, exotherm). Links stehen 4 mol Gas, rechts nur 2 mol Gas. Daher erhöhen <strong>hoher Druck</strong>, <strong>tiefe Temperatur</strong> und laufendes <strong>Entfernen von NH₃</strong> den Gleichgewichtsanteil an Ammoniak.</p></div>
<div class="merke">Temperaturerhöhung begünstigt immer die endotherme Richtung; Druckerhöhung begünstigt immer die Seite mit weniger Gasmolekülen. Katalysatoren verschieben nie die Gleichgewichtslage!</div>`,
      diagram: triDiagram("Die drei Stellschrauben nach Le Chatelier", [
        ["Konzentration", "Stoff zu- oder abführen", "Mehr Edukt oder stetes Abziehen von Produkt → mehr Produkt.", "arrow-down", "c(Ed) ↑ / c(Pr) ↓", "→ Ausbeute ↑"],
        ["Druck / Volumen", "Gasteilchen-Bilanz Δn_Gas", "Komprimieren drückt zur Seite mit weniger Gasmolekülen.", "bars", "4 mol → 2 mol Gas", "p ↑ hilft Produkt"],
        ["Temperatur T", "Endotherme Richtung", "Wärme zuführen fördert wärmeverbrauchende Richtung (ΔH > 0).", "energy-step", "T ↑: endotherm", "ΔH < 0: links"],
      ]),
      rule: "Nach Le Chatelier weicht ein Gleichgewicht äußerem Zwang aus: c(Edukt) ↑ oder c(Produkt) ↓ → nach rechts; p ↑ → Seite mit weniger Gasteilchen; T ↑ → endotherme Richtung.",
      terms: [
        ["Druckeinfluss", "Nur wirksam bei unterschiedlicher Gasmolzahl Δn_Gas ≠ 0", "feste und flüssige Phasen zählen bei Δn_Gas nicht mit"],
        ["Temperatureinfluss", "Einzige Größe, die auch die Konstante K_c selbst verändert", "T ↑ begünstigt stets die endotherme Reaktion"],
      ],
      quiz: [
        "Wie verschiebt sich die Gleichgewichtslage einer exothermen chemischen Reaktion (ΔrH < 0), wenn die Temperatur erhöht wird?",
        "Sie verschiebt sich nach links auf die Seite der Edukte, da die wärmeaufnehmende (endotherme) Rückreaktion begünstigt wird.",
        "Sie verschiebt sich weiter nach rechts zur Produktseite.",
        "Sie verändert sich grundsätzlich gar nicht, nur die Einstellung wird schneller.",
        "Bei exothermer Hinreaktion (Wärme wird frei) ist die Rückreaktion endotherm – Wärmezufuhr unterstützt genau die Richtung, die Energie aufnimmt.",
      ],
      lab: makeLab("prinzip-le-chatelier"),
      exercises: [
        cases(
          "c12-lc-1",
          [
            cc("Für das farblos/braune Gasgleichgewicht N₂O₄(g, farblos) ⇌ 2 NO₂(g, braun) ist die Hinreaktion endotherm (ΔH = +57 kJ/mol). Was beobachtest du beim Eintauchen des Glasröhrchens in heißes Wasser?", "Die Mischung färbt sich deutlich dunkler braun, weil Temperaturerhöhung die endotherme Hinreaktion zu 2 NO₂ fördert.", ["Die Mischung entfärbt sich vollständig.", "Die Farbe bleibt exakt identisch."], "Zugeführte Wärme treibt das System in die wärmeverbrauchende (endotherme) Richtung.", "Welche Seite verbraucht beim Entstehen Wärmeenergie?"),
            cc("Im gleichen Gleichgewicht N₂O₄(g) ⇌ 2 NO₂(g) drückst du bei konstanter Temperatur einen Kolbenprober rasch auf das halbe Volumen zusammen. Was passiert nach dem ersten kurzen Druckstoß?", "Das System weicht zur teilchenärmeren Seite (1 mol N₂O₄ statt 2 mol NO₂) aus – nach kurzem Nachdunkeln durch Kompression hellt sich das Gas merklich auf.", ["Es bildet sich noch mehr NO₂, weil rechts doppelt so viele Moleküle stehen.", "Gasvolumen und Teilchenzahl haben keinen Einfluss."], "Weniger Teilchen im selben Volumen senken den Druck ab – die linke Seite (1 Gas-Mol) gewinnt.", "Zähle die Gasmoleküle links vs. rechts."),
          ],
          [
            cc("Betrachte die Eisensynthese 3 Fe(s) + 4 H₂O(g) ⇌ Fe₃O₄(s) + 4 H₂(g). Wie verändert Verdopplung des Gesamtdrucks im geschlossenen Behälter die Gleichgewichtslage?", "Sie bleibt unverändert, weil auf beiden Seiten exakt gleich viele Gasmoleküle (jeweils 4 mol Gas) stehen; Feststoffe tragen nicht zum Gasvolumen bei.", ["Stark nach links zum reinen Eisen.", "Stark nach rechts zu H₂."], "Bei heterogenen Gleichgewichten zählen für Δn_Gas nur die gasförmigen Teilchen (4 mol H₂O vs. 4 mol H₂).", "Welche der vier Substanzen liegen gasförmig vor?"),
            cc("Bei der Veresterung CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (ΔH ≈ 0) willst du nahezu vollständigen Umsatz erreichen. Welche Maßnahme nutzt Le Chatelier elegant aus?", "Entzug eines Produkts aus dem Gleichgewicht, z. B. durch Abdestillieren des Esters oder Binden des Wassers.", ["Erhöhung des Drucks auf 500 bar (reine Flüssigkeiten).", "Zugabe von viel extra Wasser."], "Laufendes Entfernen von Wasser oder Ester zwingt Hinreaktion ohne Rückreaktion zur Nachbildung.", "Wie verhinderst du die Rückreaktion von Ester + Wasser?"),
          ],
        ),
        cases(
          "c12-lc-2",
          [
            cc("Warum verändert ein Katalysator (z. B. Eisenoxid beim Ammoniakgleichgewicht) die Gleichgewichtskonzentration von NH₃ nicht?", "Weil er Hin- und Rückreaktion gleichermaßen beschleunigt (senkt denselben Übergangszustand für beide Richtungen).", ["Weil ein Katalysator nur die Druckänderung ersetzt.", "Weil Katalysatoren im Gleichgewicht zerfallen."], "Im Energiediagramm liegen Edukte und Produkte trotz tieferem Sattel auf unveränderter Höhe.", "Ändert ein niedrigerer Pass das Höhenverhältnis der beiden Täler?"),
            cc("Was bewirkt ständiges Entfernen des Produkts CO₂ beim thermischen Kalkbrennen (CaCO₃(s) ⇌ CaO(s) + CO₂(g)) im technischen Drehofen?", "Der Gleichgewichtsdruck kann sich nicht aufbauen, sodass CaCO₃ vollständig zu CaO zersetzt wird.", ["Die Reaktion friert ein.", "CaO wandelt sich wieder komplett in CaCO₃ um."], "Ausblasen bzw. Absaugen eines Produkts hält Q dauerhaft kleiner als K.", "Was geschieht mit der Rückreaktion, wenn CO₂ laufend abgeführt wird?"),
          ],
          [
            cc("Beim Boudouard-Gleichgewicht C(s) + CO₂(g) ⇌ 2 CO(g) (ΔH = +172 kJ/mol, endotherm) wünscht sich ein Hochofen möglichst viel reduzierendes CO-Gas. Welche Temperatur ist günstig?", "Hohe Temperatur (z. B. über 900 °C), weil sie die stark endotherme Hinreaktion zu CO fördert (zugleich wäre niedriger Druck günstiger wegen 1 → 2 Gas-Mol).", ["Sehr tiefe Temperatur unter 0 °C und extrem hoher Druck.", "Temperatur hat gar keinen Einfluss."], "Hier wirken zwei Le-Chatelier-Faktoren anschaulich: T ↑ treibt endotherm nach rechts (2 CO), während hoher Druck zur 1-mol-CO₂-Seite drückt.", "Analysiere ΔH (+172 kJ/mol) für die Temperaturrichtung."),
            cc("Nach Zugabe von NaOH-Lösung entfärbt sich eine gelbe/orange Chromat-Dichromat-Mischung (2 CrO₄²⁻ + 2 H₃O⁺ ⇌ Cr₂O₇²⁻ + 3 H₂O) nach Gelb. Warum?", "OH⁻ neutralisiert H₃O⁺ und entzieht damit der linken Seite einen Reaktanden – das System bildet H₃O⁺ und gelbes CrO₄²⁻ nach.", ["OH⁻ reduziert Chrom zu Metall.", "OH⁻ erhöht die Konzentration von H₃O⁺."], "Konzentrationsentzug eines Partners (H₃O⁺ ↓) zieht das Gleichgewicht auf jene Seite, um den Mangel teilweise auszugleichen.", "Welche Teilchenart auf der linken Seite reagiert mit OH⁻?"),
          ],
        ),
      ],
    }),

    lesson("gleichgewicht", 3, {
      id: "massenwirkungsgesetz-kc",
      title: "Massenwirkungsgesetz (MWG) und Reaktionsquotient Q",
      subtitle: "K_c = Produkte ÷ Edukte · stöchiometrische Exponenten · Q vs. K_c · T-Abhängigkeit",
      bindings: B_BOTH,
      why: "Le Chatelier nennt die Richtung, das Massenwirkungsgesetz berechnet exakt die Ausbeute – und sagt über den Vergleich von Q mit K_c vorher, ob eine Mischung spontan vorwärts oder rückwärts läuft.",
      html: `<p>Im dynamischen Gleichgewicht einer allgemeinen homogenen Reaktion <strong>a A + b B ⇌ c C + d D</strong> steht bei fester Temperatur das Konzentrationsverhältnis der Produkte zu den Edukten in einer konstanten Beziehung, dem <strong>Massenwirkungsgesetz (MWG)</strong>:</p>
<p><strong>K<sub>c</sub> = (c(C)<sup>c</sup> · c(D)<sup>d</sup>) ÷ (c(A)<sup>a</sup> · c(B)<sup>b</sup>)</strong></p>
<ul>
<li><strong>Exponenten:</strong> Die stöchiometrischen Koeffizienten werden zwingend zu <em>Exponenten</em> der Gleichgewichtskonzentrationen.</li>
<li><strong>Heterogene Systeme &amp; Lösungsmittel:</strong> Die Konzentrationen reiner Feststoffe, reiner Flüssigkeiten sowie des Lösungsmittels Wasser in verdünnten Lösungen bleiben konstant und erscheinen nicht explizit im MWG-Bruch.</li>
<li><strong>Lage des Gleichgewichts:</strong> Sehr großes K<sub>c</sub> (&gt;&gt; 1) bedeutet Produktüberschuss; sehr kleines K<sub>c</sub> (&lt;&lt; 1) bedeutet, das Gleichgewicht liegt weit auf Seite der Edukte.</li>
<li><strong>Richtungsvorhersage mit Q:</strong> Setzt man beliebige <em>momentane</em> Konzentrationen in denselben Bruch ein, erhält man den <strong>Reaktionsquotienten Q</strong>. Ist <strong>Q &lt; K<sub>c</sub></strong>, läuft netto die <em>Hinreaktion</em> ab; ist <strong>Q &gt; K<sub>c</sub></strong>, läuft netto die <em>Rückreaktion</em> ab; bei <strong>Q = K<sub>c</sub></strong> herrscht Gleichgewicht.</li>
</ul>
<p>Nur die <strong>Temperatur</strong> verändert den Zahlenwert der Konstanten K<sub>c</sub> selbst (Konzentrations-, Druck- und Katalysatoränderungen lassen K<sub>c</sub> völlig unverändert).</p>
<div class="example"><strong>Beispiel</strong><p>Für H₂(g) + I₂(g) ⇌ 2 HI(g) misst man bei 450 °C im Gleichgewicht [H₂] = 0,20 mol/L, [I₂] = 0,20 mol/L und [HI] = 1,40 mol/L. Daraus folgt K<sub>c</sub> = [HI]² ÷ ([H₂] · [I₂]) = 1,40² ÷ (0,20 · 0,20) = 1,96 ÷ 0,04 = 49. Misst man in einem zweiten Versuch momentan Q = 64 &gt; 49, zerfällt netto HI wieder in H₂ und I₂.</p></div>
<div class="merke">Produkte im Zähler, Edukte im Nenner, Koeffizienten als Exponenten! K<sub>c</sub> hängt ausschließlich von der Temperatur ab.</div>`,
      diagram: triDiagram("Mit Q und K_c sicher rechnen und steuern", [
        ["MWG-Bruch", "Produkte ÷ Edukte", "Stöchiometrische Zahlen wandern in die Hochzahl.", "box", "K_c = [C]^c · [D]^d / …", "Feststoffe weglassen"],
        ["Lage-Check", "Q vs. K_c vergleichen", "Ist der Produktanteil zu klein (Q < K_c), geht es vorwärts.", "balance", "Q < K_c → Hin", "Q > K_c → Rück"],
        ["Konstanz", "Nur T ändert K_c", "Zugaben von Stoffen ändern Q, nicht die Konstante K_c.", "energy-step", "T ↑ & ΔH < 0", "⇒ K_c sinkt"],
      ]),
      rule: "MWG: K_c = Π c(Produkt)^ν ÷ Π c(Edukt)^ν (nur gelöste Stoffe/Gase). Ist Q < K_c, läuft Hinreaktion; ist Q > K_c, Rückreaktion; nur die Temperatur verändert K_c.",
      terms: [
        ["Massenwirkungsgesetz", "K_c = ([C]^c · [D]^d) ÷ ([A]^a · [B]^b)", "Zustand im Gleichgewicht; nur T-abhängig"],
        ["Reaktionsquotient Q", "Aktuelles Verhältnis vor Erreichen des Gleichgewichts", "Q < K_c → rechts; Q = K_c → Gleichgewicht; Q > K_c → links"],
      ],
      quiz: [
        "In ein bestehendes Gleichgewicht A + B ⇌ 2 C bei fester Temperatur wird zusätzliches B eingespritzt. Wie verändern sich Q und K_c?",
        "Q sinkt sofort unter K_c ab (weil der Nenner wächst); die Hinreaktion läuft nach rechts ab, bis wieder Q = K_c erreicht ist – K_c selbst bleibt konstant.",
        "K_c verdoppelt sich dauerhaft durch die Zugabe von B.",
        "Q steigt über K_c und zwingt das System nach links.",
        "Nur die Temperatur verändert K_c. Eine Eduktzugabe vergrößert den Nenner von Q, macht Q < K_c und treibt das System solange nach rechts, bis der alte Wert K_c wieder stimmt.",
      ],
      lab: makeLab("massenwirkungsgesetz-kc"),
      exercises: [
        mwgRechnenGen,
        cases(
          "c12-mwg-cases",
          [
            cc("Warum taucht festes Calciumcarbonat CaCO₃(s) beim Kalkbrennen (CaCO₃(s) ⇌ CaO(s) + CO₂(g)) nicht im Ausdruck von K_c = [CO₂] auf?", "Reine Feststoffe besitzen eine konstante Dichte bzw. Stoffkonzentration und werden daher in die Gleichgewichtskonstante K_c mit einbezogen.", ["Weil CaCO₃ überhaupt nicht an der Reaktion teilnimmt.", "Weil Feststoffe unendlich groß konzentriert sind."], "Die Konzentration innerhalb eines reinen Kristallgitters ändert sich während des Verbrauchs nicht.", "Ändert sich die Stoffkonzentration im Inneren eines Kalksteins beim Abtragen der Oberfläche?"),
            cc("Eine Reaktion besitzt bei 25 °C die extrem große Konstante K_c = 10³⁰. Was folgt sofort für die chemische Aussage?", "Das Gleichgewicht liegt nahezu vollständig auf der Seite der Produkte (quantitative Reaktion) – über die Geschwindigkeit sagt K_c jedoch nichts!", ["Die Reaktion läuft zwingend innerhalb von 0,1 Sekunden explosionsartig ab.", "Es liegen am Ende fast ausschließlich Edukte vor."], "K_c ist eine rein thermodynamische Kennzahl für die Endlage, keine kinetische Angabe (Beispiel Knallgas bei 25 °C).", "Trennt das MWG die Gleichgewichtslage vom Reaktionstempo?"),
          ],
          [
            cc("Bei der Reaktion N₂ + 3 H₂ ⇌ 2 NH₃ sinkt K_c beim Erhitzen von 400 °C auf 600 °C stark ab. Was folgt daraus unmittelbar für das Vorzeichen der Reaktionsenthalpie ΔrH?", "Die Hinreaktion ist exotherm (ΔrH < 0), weil Wärmezufuhr K_c verkleinert (Gleichgewicht nach links verschiebt).", ["Die Hinreaktion ist stark endotherm.", "K_c müsste beim Abkühlen null werden."], "Wenn T ↑ das Gleichgewicht zu den Edukten treibt, sinkt [NH₃] im Zähler und K_c wird kleiner.", "Wann verschiebt Erwärmen ein Gleichgewicht auf die Eduktseite?"),
            cc("Halbiert man im Gleichgewicht H₂(g) + I₂(g) ⇌ 2 HI(g) bei konstanter Temperatur T plötzlich alle Konzentrationen auf das Doppelte des Volumens, wie ändert sich der Quotient Q?", "Gar nicht! Sowohl im Zähler ([HI]²) als auch im Nenner ([H₂] · [I₂]) stehen zwei Konzentrationsfaktoren: (1/2)² ÷ ((1/2) · (1/2)) = 1.", ["Q fällt sofort auf ein Viertel von K_c.", "Q verdoppelt sich sofort."], "Da Δn_Gas = 2 − 2 = 0 gilt, kürzt sich jede Volumenänderung exakt aus Q heraus.", "Prüfe die Gesamtexponenten in Zähler und Nenner."),
          ],
        ),
      ],
    }),

    lesson("gleichgewicht", 4, {
      id: "haber-bosch-ozeane",
      title: "Gleichgewichte in Technik und Natur: Haber-Bosch & Ozean-CO₂",
      subtitle: "Kompromiss zwischen Ausbeute und Geschwindigkeit · Kalk-Kohlensäure-System · Ökologie",
      bindings: B_BOTH,
      why: "Ohne Haber-Bosch-Ammoniak gäbe es keine weltweite Düngemittelversorgung – und in den Weltmeeren steuert ein gekoppeltes CO₂-Carbonat-Gleichgewicht die Versauerung der Ozeane.",
      html: `<p>In der Realität greifen Thermodynamik, Kinetik, Ökonomie und Ökologie direkt ineinander:</p>
<ul>
<li><strong>Industrielles Gleichgewicht – Haber-Bosch-Synthese:</strong><br>N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) &nbsp;(Δ<sub>r</sub>H° = −92 kJ/mol)<br>Ausbeutemaximum nach Le Chatelier verlangt eigentlich <em>tiefe</em> Temperaturen. Doch wegen der sehr stabilen N≡N-Dreifachbindung ist die Aktivierungsenergie so hoch, dass die Reaktion bei Zimmertemperatur praktisch stillsteht. Die Technik wählt einen <strong>Kompromiss</strong>: rund <strong>450 °C</strong> + <strong>Eisen-Katalysator</strong> (ausreichende Geschwindigkeit), <strong>200–300 bar</strong> Druck (Verschiebung zu 2 mol NH₃ und höhere Teilchendichte), dazu kontinuierliches <strong>Ausfrieren/Abtrennen von NH₃</strong> und Kreislaufführung des Restgases. Ökonomisch und ökologisch prägen der enorme Energiebedarf und die CO₂-Emissionen der H₂-Gewinnung aus Erdgas die Bewertung (Perspektive: grüner H₂).</li>
<li><strong>Ökologisches Gleichgewicht – Ozeane als CO₂-Senke:</strong><br>CO₂(g) ⇌ CO₂(aq); &nbsp;CO₂(aq) + 2 H₂O ⇌ H₃O⁺ + HCO₃⁻; &nbsp;HCO₃⁻ + H₂O ⇌ H₃O⁺ + CO₃²⁻<br>Steigender atmosphärischer CO₂-Druck drückt vermehrt CO₂ ins Meerwasser, bildet H₃O⁺-Ionen und senkt den pH-Wert (<strong>Ozeanversauerung</strong>). Diese H₃O⁺-Ionen lösen zudem schwerlösliche Kalkschalen (CaCO₃(s) + H₃O⁺ → Ca²⁺ + HCO₃⁻ + H₂O) an – eine Gefahr für Korallen und Schalentiere.</li>
</ul>
<div class="example"><strong>Beispiel</strong><p>Im Haber-Bosch-Reaktor liegt der thermodynamische Gleichgewichtsanteil bei 450 °C und 250 bar bei rund 28 % NH₃ im Gasgemisch; wegen der kurzen Verweilzeit erreicht man pro Durchgang real oft nur etwa 15–20 %. Durch Kondensation des flüssigen Ammoniaks und Rückführung der Restgase N₂/H₂ steigt der Gesamtumsatz dennoch auf über 98 %.</p></div>
<div class="merke">Das Haber-Bosch-Verfahren optimiert Temperatur als Kompromiss aus Ausbeute und Tempo; in den Ozeanen verschiebt steigendes CO₂ das Kohlensäure-Carbonat-Gleichgewicht hin zu sinkendem pH und abnehmenden CO₃²⁻-Ionen.</div>`,
      diagram: triDiagram("Gleichgewichtssteuerung in Industrie und Umwelt", [
        ["Haber-Bosch", "Kompromiss ~450 °C", "Katalysator + mäßige Hitze sichern Tempo; Druck/Abzug Ausbeute.", "bars", "200–300 bar", "Kreislauf → > 98 %"],
        ["Kritik & Zukunft", "Grauer vs. grüner H₂", "Hoher Erdgas-/Energiebedarf als ökologischer Flaschenhals.", "box", "Dampfreformierung", "vs. Elektrolyse-H₂"],
        ["Ozean-CO₂", "pH-Absenkung ↓", "Mehr CO₂(g) treibt H₃O⁺ hoch und verbraucht CO₃²⁻.", "curve-down", "p(CO₂) ↑ → pH ↓", "Kalkschalen gefährdet"],
      ]),
      rule: "Haber-Bosch balanciert tiefe Ausbeute-T gegen hohe Kinetik-T (~450 °C, Fe-Kat, 200–300 bar, Produktabzug); steigendes CO₂ versauert Ozeane und verringert verfügbares CO₃²⁻.",
      terms: [
        ["Haber-Bosch-Kompromiss", "~450 °C, 200–300 bar, Fe-Kat, NH₃-Kondensation", "verbindet Kinetik, Le Chatelier und Kreislaufführung"],
        ["Ozeanversauerung", "CO₂(aq) + H₂O + CO₃²⁻ → 2 HCO₃⁻", "sinkender Meerwasser-pH und Abbau freier CO₃²⁻-Ionen"],
      ],
      quiz: [
        "Warum führt man die exotherme Ammoniaksynthese (ΔrH = −92 kJ/mol) technisch bei rund 450 °C statt bei 20 °C durch, obwohl bei 20 °C die Gleichgewichtslage viel günstiger läge?",
        "Bei 20 °C ist die Reaktionsgeschwindigkeit selbst mit Eisenkatalysator viel zu gering, weil die N≡N-Dreifachbindung eine sehr hohe Aktivierungsenergie besitzt.",
        "Weil Stickstoff bei 20 °C fest wird.",
        "Weil Ammoniak bei 450 °C von allein aus dem Eisen entsteht.",
        "Ein hoher Gleichgewichtsumsatz nützt technisch nichts, wenn das Gleichgewicht erst nach Jahrzehnten erreicht würde – 450 °C plus Produktabzug löst das Problem.",
      ],
      lab: makeLab("haber-bosch-ozeane"),
      exercises: [
        cases(
          "c12-haber-1",
          [
            cc("Welche einzelne Maßnahme im Haber-Bosch-Prozess steigert sowohl die Reaktionsgeschwindigkeit als auch die Gleichgewichtsausbeute von NH₃?", "Erhöhung des Drucks (200–300 bar): höhere Teilchendichte beschleunigt Stöße und verschiebt das System zugleich zur 2-mol-NH₃-Seite.", ["Erhöhung der Temperatur auf 1200 °C.", "Zugabe des Eisenkatalysators."], "Druckerhöhung hilft hier doppelt (kinetisch über Stoßzahl und thermodynamisch über 4 → 2 Gasmole), während T ↑ Ausbeute senkt und ein Kat nur Tempo erhöht.", "Prüfe c/p, T und Katalysator getrennt auf Kinetik und Lage."),
            cc("Warum entzieht man im Reaktorkreislauf das entstandene NH₃ durch Abkühlen auf ca. −20 °C unter Verflüssigung?", "Flüssiges NH₃ fließt ab, sodass N₂ und H₂ mit kaum NH₃ zurückgeleitet werden und laut Le Chatelier neues Ammoniak nachgebildet wird.", ["Weil sich Stickstoff zuerst bei −20 °C verflüssigt.", "Damit Eisen verdampft."], "Ammoniak hat dank Wasserstoffbrücken den mit Abstand höchsten Siedepunkt und lässt sich selektiv abscheiden.", "Welcher der drei Stoffe lässt sich am leichtesten verflüssigen?"),
          ],
          [
            cc("Warum löst wärmeres Meerwasser weniger CO₂ direkt, verschärft aber zugleich der Anstieg von p(CO₂) in der Luft die Versauerung des Oberflächenwassers?", "Warmes Wasser hat eine geringere Gaslöslichkeit (Gleichgewicht verschiebt sich in die Luft), doch ein steigender atmosphärischer CO₂-Partialdruck drückt netto mehr CO₂ hinein und senkt [CO₃²⁻].", ["Weil kaltes Wasser alkalisch auf pH 14 steigt.", "Weil CO₂ mit Wasser zu reinem Methan reagiert."], "Bei Gasen in Wasser konkurrieren Temperaturausgasung (CO₂ ↑ bei Erwärmung) und Henry-/Le-Chatelier-Eintrieb durch p(CO₂) ↑.", "Wie wirken T ↑ auf Gaslöslichkeit einerseits und p(CO₂) ↑ andererseits?"),
            cc("Warum schwächt ein sinkender pH-Wert im Ozean (z. B. von 8,2 auf 8,0) besonders kalkbildende Organismen wie Korallen und Muscheln?", "Die zusätzlichen H₃O⁺-Ionen protonieren Carbonat-Ionen (CO₃²⁻ + H₃O⁺ → HCO₃⁻ + H₂O), sodass die CaCO₃-Sättigung fällt und Schalenbildung erschwert wird.", ["Weil Calcium-Ionen bei pH 8,0 verdampfen.", "Weil Korallen aus reinem Natriumchlorid bestehen."], "Weniger verfügbares CO₃²⁻ bedeutet kleineres Ionenprodukt Q_L für den Aufbau des Kalkskeletts.", "Was passiert nach Brønsted mit CO₃²⁻, wenn [H₃O⁺] steigt?"),
          ],
        ),
        cases(
          "c12-haber-2",
          [
            cc("Warum gilt Ammoniak trotz seiner hohen Energieintensität als möglicher grüner Energieträger bzw. Chemie-Grundstoff der Zukunft?", "Wenn der eingesetzte Wasserstoff durch Elektrolyse mit erneuerbarem Strom stammt, benötigt die Synthese keine fossilen Rohstoffe mehr.", ["Weil Ammoniak aus Luft und reinem Kohlenstoff entsteht.", "Weil Ammoniak beim Verbrennen in der Luft noch energieärmer als N₂ ist."], "Die Ökobilanz hängt maßgeblich von der Wasserstoffquelle ab (Erdgas-Dampfreformierung vs. grüner Strom).", "Woher stammt bisher das meiste CO₂ im Haber-Bosch-Werk?"),
            cc("Warum sinkt beim Abbau von CO₂ durch Meerwasser die Konzentration an H₃O⁺ nicht einfach durch Verdünnung auf null?", "Ein gekoppeltes System aus CO₂/HCO₃⁻/CO₃²⁻ puffert zwar zunächst Änderungen, aber zusätzliche Kohlensäure verbraucht die Carbonat-Pufferreserve nach und nach.", ["Weil Meerwasser absolut kein Puffervermögen besitzt.", "Weil H₃O⁺ im Meerwasser sofort fest wird."], "Carbonate wirken als natürlicher Puffer, doch anhaltender CO₂-Eintrag verschiebt das Verhältnis zunehmend in Richtung HCO₃⁻ und H₃O⁺.", "Welche Rolle spielt der Carbonat-Hydrogencarbonat-Puffer im Meer?"),
          ],
          [
            cc("Du liest zwei gegensätzliche Blogbeiträge über die Dringlichkeit der Ozeanversauerung – einen ohne Belege, einen von einer meeresbiologischen Forschungseinrichtung mit Messreihen. Wie gehst du fachlich vor?", "Du prüfst Messmethodik, Datenbasis und unabhängige Fachliteratur (z. B. IPCC / Leibniz-Institute) und kennzeichnest Aussagen sauber mit Quellen.", ["Du mittelst beide Meinungen einfach zu 50 %.", "Du vertraust automatisch dem kürzeren Beitrag."], "Inhaltliche Richtigkeit erkennt man an prüfbaren Primärdaten und fehlenden Interessenkonflikten, nicht an Lautstärke.", "Welche Prüfkriterien für Quellen gelten im LehrplanPLUS?"),
            cc("Wie verändert sich die Gleichgewichtskonstante K_c der Ammoniaksynthese, wenn eine Fabrik den Druck verdreifacht, die Temperatur aber exakt bei 450 °C hält?", "K_c bleibt unverändert, lediglich der prozentuale Umsatzanteil von NH₃ bei diesem Druck verschiebt sich im selben K_c-Ausdruck nach rechts.", ["K_c verdreifacht sich ebenfalls.", "K_c wird negativ."], "Druckänderung verkleinert das Volumen und treibt Q vorübergehend aus K_c, ändert aber niemals K_c(T).", "Ändert Druckänderung jemals die Temperaturkonstante K_c?"),
          ],
        ),
      ],
    }),

    lesson("gleichgewicht", 5, {
      id: "loeslichkeitsprodukt-kl",
      title: "Das Löslichkeitsprodukt K_L und der gleichionige Zusatz (eA)",
      subtitle: "Heterogenes Gleichgewicht · Q_L vs. K_L · Fällung und Aussalzen",
      bindings: B_EA,
      why: "Warum bildet hartes Wasser Kesselstein und wieso senkt Kochsalz die Löslichkeit von Silberchlorid um tausende Prozent? Das Löslichkeitsprodukt K_L beschreibt die Grenze zwischen klarer Lösung und Niederschlag exakt.",
      html: `<p>Auch beim Auflösen eines „schwerlöslichen“ Ionenkristalls in Wasser stellt sich im gesättigten Zustand ein <strong>dynamisches heterogenes Gleichgewicht</strong> zwischen festem Bodenkörper und gelösten hydratisierten Ionen ein (z. B. AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)): Pro Sekunde lösen sich gleich viele Ionen ab wie sich wieder am Kristall anlagern.</p>
<p>Wendet man das MWG auf diesen Prozess an und zieht den konstanten Feststoff AgCl(s) in die Konstante, erhält man das <strong>Löslichkeitsprodukt K<sub>L</sub></strong> (für AB₂-Salze wie CaF₂ entsprechend mit Quadrat K<sub>L</sub> = c(Ca²⁺) · c(F⁻)²):</p>
<p><strong>K<sub>L</sub>(AgCl) = c(Ag⁺) · c(Cl⁻)</strong></p>
<ul>
<li><strong>Molare Löslichkeit c<sub>L</sub> in reinem Wasser:</strong> Aus c(Ag⁺) = c(Cl⁻) = c<sub>L</sub> folgt für AB-Salze <strong>c<sub>L</sub> = √K<sub>L</sub></strong>.</li>
<li><strong>Fällungsbedingung (Ionenprodukt Q<sub>L</sub>):</strong> Ist momentan <strong>Q<sub>L</sub> &gt; K<sub>L</sub></strong> (übersättigt), fällt solange Niederschlag aus, bis Q<sub>L</sub> = K<sub>L</sub> gilt. Für Q<sub>L</sub> &lt; K<sub>L</sub> bleibt alles gelöst (Bodenkörper löst sich ggf. weiter).</li>
<li><strong>Gleichioniger Zusatz:</strong> Gibt man z. B. NaCl-Lösung (Cl⁻-Überschuss) zu gesättigtem AgCl, wächst c(Cl⁻) massiv. Damit das konstante K<sub>L</sub> nicht überschritten wird, muss c(Ag⁺) = K<sub>L</sub> ÷ c(Cl⁻) extrem abfallen: Es fällt zusätzliches AgCl aus!</li>
</ul>
<div class="example"><strong>Beispiel</strong><p>Für Silberchlorid gilt K<sub>L</sub>(AgCl) = 1,8 · 10<sup>−10</sup> (mol/L)². In reinem Wasser lösen sich c<sub>L</sub> = √(1,8 · 10<sup>−10</sup>) ≈ 1,34 · 10<sup>−5</sup> mol/L (= 13,4 µmol/L) Ag⁺ und Cl⁻. Gibt man NaCl hinzu bis c(Cl⁻) = 0,10 mol/L, sinkt die verbleibende Silber-Ionen-Konzentration auf c(Ag⁺) = 1,8 · 10<sup>−10</sup> ÷ 0,10 = 1,8 · 10<sup>−9</sup> mol/L (= 1,8 nmol/L) – um mehr als das 7000-Fache zurückgedrängt!</p></div>
<div class="merke">Sobald das aktuelle Ionenprodukt Q<sub>L</sub> größer als K<sub>L</sub> wird, fällt Niederschlag aus. Ein gleichioniger Zusatz vergrößert eine Ionenkonzentration und senkt dadurch die maximale Konzentration des Gegenions drastisch ab.</div>`,
      diagram: triDiagram("Vom Bodenkörper zum Löslichkeitsprodukt", [
        ["Dynamik", "Lösen ⇌ Ausfallen", "Im gesättigten Überstand tauschen Ionen stetig mit dem Bodenkörper.", "balance", "v_Lösen = v_Fällen", "Konstantes K_L(T)"],
        ["Ionenprodukt", "Q_L vs. K_L", "Übersteigt c(M⁺) · c(X⁻) die Schwelle K_L, entsteht Niederschlag.", "tube", "Q_L < K_L: klar", "Q_L > K_L: Fällung ↓"],
        ["Gleichionig", "Le Chatelier am Salz", "Überschuss von X⁻ drückt c(M⁺) = K_L ÷ c(X⁻) steil herab.", "bars", "Cl⁻ ↑ (NaCl)", "Ag⁺ ↓↓"],
      ]),
      rule: "K_L = c(Kation)^a · c(Anion)^b charakterisiert schwerlösliche Salze (Feststoff entfällt). Bei Q_L > K_L tritt Fällung ein; ein gleichioniger Zusatz senkt die Löslichkeit stark.",
      terms: [
        ["Löslichkeitsprodukt K_L", "K_L = c(A)^a · c(B)^b im gesättigten Gleichgewicht", "Molare Löslichkeit für 1 : 1-Salze: c_L = √K_L"],
        ["Gleichioniger Zusatz", "Senkt Konzentration des Partner-Ions gemäß c = K_L ÷ c(Zusatz)", "Anwendung in der quantitativen Fällungsanalytik"],
      ],
      quiz: [
        "Weshalb wäscht man einen gefällten Bariumsulfat-Niederschlag (BaSO₄) in der Analytik zum Reinigen gern mit ganz wenig sehr stark verdünnter Schwefelsäure statt mit viel reinem Wasser?",
        "Das zusätzliche Sulfat aus der verdünnten Säure drängt über den gleichionigen Effekt (K_L = c(Ba²⁺) · c(SO₄²⁻)) die Auflösung des BaSO₄-Niederschlags fast vollständig zurück.",
        "Weil Schwefelsäure BaSO₄ zu metallischem Barium reduziert.",
        "Weil Sulfat das Löslichkeitsprodukt K_L auf 1000 erhöht.",
        "Reines Wasser würde immer kleine Mengen BaSO₄ nachlösen (Q_L < K_L); Sulfatüberschuss hält c(Ba²⁺) extrem klein.",
      ],
      lab: makeLab("loeslichkeitsprodukt-kl"),
      exercises: [
        loeslichkeitsproduktGen,
        cases(
          "c12-kl-cases",
          [
            cc("Ein Schüler vergleicht die Löslichkeit zweier schwerlöslicher Salze anhand gleicher K_L-Werte (AgCl, 1 : 1, vs. Ag₂CrO₄, 2 : 1). Darf man bei unterschiedlichen Formeltypen direkt die K_L-Zahlen vergleichen, um zu sagen, welches mehr Mol löst?", "Nein! Bei 1 : 1-Salz gilt c_L = √K_L, beim 2 : 1-Salz Ag₂CrO₄ jedoch K_L = (2 c_L)² · c_L = 4 c_L³ ⇒ c_L = ∛(K_L ÷ 4). Immer erst c_L ausrechnen!", ["Ja, größeres K_L bedeutet ohne Ausnahme stets höhere molare Löslichkeit.", "Die Exponenten der Stöchiometrie spielen für K_L keine Rolle."], "Erst die umgestellte molare Löslichkeit c_L berücksichtigt den Exponenten (z. B. 4 c_L³ bei AB₂).", "Stelle K_L(AB₂) in Abhängigkeit von c_L auf!"),
            cc("Was beobachtest du im Reagenzglas, wenn du in eine exakt gesättigte, klare Kochsalzlösung (c = c_max) hochkonzentrierte Salzsäure (HCl) tropfst?", "Feine weiße Kochsalzkristalle (NaCl) fallen aus, weil die stark steigende Cl⁻-Konzentration Q_L über K_L(NaCl) hebt.", ["Das Glas friert schlagartig ein.", "Das vorhandene NaCl löst sich plötzlich noch schneller weiter."], "Zugabe von HCl liefert massive Cl⁻-Konzentration als gleichionigen Zusatz.", "Welche Ionenart der Salzsäure kommt auch im NaCl vor?"),
          ],
          [
            cc("Man gibt zu je 50 mL einer MgCl₂- und einer CaCl₂-Lösung derselben Konzentration tropfenweise Na₂CO₃-Lösung. K_L(CaCO₃) = 4,5 · 10⁻⁹, K_L(MgCO₃) = 6,8 · 10⁻⁶. Welches Salz fällt zuerst aus?", "Calciumcarbonat (CaCO₃), weil es das um mehr als tausendfach kleinere Löslichkeitsprodukt besitzt und sein K_L schon bei kleinem CO₃²⁻-Zusatz überschritten wird.", ["Magnesiumcarbonat (MgCO₃), weil ein größeres K_L leichter ausfällt.", "Beide fallen bei exakt demselben Tropfen aus."], "Bei gleichem Formeltyp (1 : 1) erreicht das Salz mit kleinerem K_L zuerst die Übersättigung Q_L > K_L (fraktionierte Fällung).", "Bei welchem Salz ist die Schwelle Q_L > K_L früher erreicht?"),
            cc("Warum löst sich schwerlösliches CaCO₃ (Kesselstein / Marmor) in Essigsäure oder Zitronensäure sehr viel besser als in reinem Wasser?", "H₃O⁺ protoniert gelöstes CO₃²⁻ zu HCO₃⁻ und H₂CO₃/CO₂ ↑; damit sinkt c(CO₃²⁻) fortlaufend, sodass Q_L < K_L bleibt und weiterer Feststoff nachlöst.", ["Essigsäure reduziert Calcium zu gasförmigem Metall.", "Essigsäure erhöht die Konstante K_L(CaCO₃) direkt auf 10."], "Durch Entfernen eines Produkts aus dem Lösungsgleichgewicht verschiebt Le Chatelier das Gleichgewicht auf die gelöste Seite.", "Was passiert mit einem der beiden Produkte (CO₃²⁻) bei Säurezugabe?"),
          ],
        ),
      ],
    }),
  ],
};
