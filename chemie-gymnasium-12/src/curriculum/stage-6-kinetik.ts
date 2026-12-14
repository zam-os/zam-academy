import { reaktionsgeschwindigkeitGen, rgtRegelGen } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { triDiagram } from "../lab/diagrams";
import type { Stage } from "../model/types";
import { cases, cc, lesson } from "./helpers";
import { STAGE_ICONS } from "./stage-icons";

const B = { gA: 6, eA: 6 } as const;

export const KINETIK: Stage = {
  id: "kinetik",
  stageNumber: 6,
  title: "Reaktionsgeschwindigkeit – Ermittlung und Deutung auf Teilchenebene",
  subtitle: "Zeit-Umsatz-Diagramme, Stoßtheorie, RGT-Regel und Katalyse",
  icon: "⚡",
  iconSvg: STAGE_ICONS.kinetik,
  accent: "#0369a1",
  badgeTitle: "Kinetik-Stratege",
  lehrplanLabel: "C12 LB 6 (gA · eA): Reaktionsgeschwindigkeit – Ermittlung und Deutung auf Teilchenebene",
  lb: 6,
  lessons: [
    lesson("kinetik", 1, {
      id: "reaktionsgeschwindigkeit-diagramme",
      title: "Mittlere und momentane Reaktionsgeschwindigkeit ermitteln",
      subtitle: "Stoffmengenänderung pro Zeit · Sekantensteigung · Tangentensteigung",
      bindings: B,
      why: "Ob Airbag-Zündung in Millisekunden oder Eisenrosten über Jahre: Erst das Konzentrations- oder Volumen-Zeit-Diagramm macht Reaktionstempo exakt messbar.",
      html: `<p>Die <strong>Reaktionsgeschwindigkeit v</strong> beschreibt, wie schnell sich die Stoffmenge oder Konzentration eines Reaktionsteilnehmers pro Zeiteinheit ändert. Bei Reaktionen mit Gasentwicklung (z. B. Magnesium + Salzsäure → H₂ ↑) misst man oft direkt das gebildete Gasvolumen V(t) oder den Massenverlust m(t).</p>
<ul>
<li><strong>Mittlere Reaktionsgeschwindigkeit v̄</strong> über ein Zeitintervall Δt = t₂ − t₁: entspricht geometrisch der <strong>Sekantensteigung</strong> zwischen zwei Messpunkten:<br><strong>v̄ = |Δc| ÷ Δt</strong> (in mol/(L · s)) bzw. <strong>v̄ = ΔV ÷ Δt</strong> (in mL/s).</li>
<li><strong>Momentane Reaktionsgeschwindigkeit v(t)</strong> zu einem genauen Zeitpunkt t: entspricht dem Grenzwert Δt → 0, also der <strong>Tangentensteigung</strong> (1. Ableitung) an der c(t)- bzw. V(t)-Kurve.</li>
</ul>
<p>Da während der Reaktion ständig Eduktteilchen verbraucht werden, nimmt die momentane Geschwindigkeit ausgehend von ihrem Maximalwert bei t = 0 stetig ab, bis die Kurve waagerecht verläuft (v = 0, Reaktion beendet).</p>
<div class="example"><strong>Beispiel</strong><p>Aus einem Reaktionskolben entweichen zwischen t₁ = 10 s (V₁ = 32,0 mL) und t₂ = 30 s (V₂ = 68,0 mL) Wasserstoffgas. Die mittlere Geschwindigkeit in diesem Abschnitt beträgt v̄ = (68,0 − 32,0) mL ÷ (30 − 10) s = 36,0 mL ÷ 20 s = 1,80 mL/s. Zu Beginn bei t = 0 s liegt die Tangente viel steiler, weil die H₃O⁺-Konzentration noch maximal ist.</p></div>
<div class="merke">Die Sekante liefert die mittlere Geschwindigkeit über Δt, die Tangente im Berührpunkt liefert die momentane Geschwindigkeit v(t).</div>`,
      diagram: triDiagram("Vom Messverlauf zur Reaktionsgeschwindigkeit", [
        ["Zeit-Kurve", "V(t) oder c(t)", "Produkte nehmen anfangs steil zu, Edukte nehmen steil ab.", "curve-up", "Steil zu Beginn", "flacht nach hinten ab"],
        ["Mittlere Rate", "Sekante durch 2 Punkte", "v̄ = ΔV ÷ Δt mittelt das Tempo über das gesamte Intervall.", "bars", "v̄ = (V₂ − V₁) ÷ (t₂ − t₁)", "Sekantensteigung"],
        ["Momentanrate", "Tangente im Punkt t", "Anliegende Gerade gibt die aktuelle Geschwindigkeit bei genau t an.", "arrow-down", "v(t) = dV/dt", "bei t = 0 maximal"],
      ]),
      rule: "v̄ = |Δc|/Δt bzw. ΔV/Δt entspricht der Sekantensteigung; die momentane Reaktionsgeschwindigkeit v(t) ist die Tangentensteigung und sinkt meist mit abnehmender Eduktkonzentration.",
      terms: [
        ["Mittlere Geschwindigkeit", "v̄ = |Δc| ÷ Δt (mol/(L · s)) oder ΔV ÷ Δt (mL/s)", "Sekante zwischen t₁ und t₂"],
        ["Momentangeschwindigkeit", "Tangentensteigung an c(t) bzw. V(t) bei t", "Maximalwert meist bei t = 0 s"],
      ],
      quiz: [
        "Woran erkennst du an einem Volumen-Zeit-Diagramm einer Gasentwicklung (z. B. CaCO₃ + HCl → CO₂ ↑), zu welchem Zeitpunkt die Reaktion am schnellsten verläuft?",
        "Dort, wo der Graph am steilsten ansteigt (maximale Tangentensteigung, meist ganz zu Beginn bei t = 0 s).",
        "Dort, wo die Kurve völlig waagerecht verläuft.",
        "Am Gesamtendvolumen ganz am Schluss der Messung.",
        "Je steiler die Kurve, desto mehr Produkt entsteht in derselben kurzen Zeitspanne – eine waagerechte Kurve bedeutet Stillstand (v = 0).",
      ],
      lab: makeLab("reaktionsgeschwindigkeit-diagramme"),
      exercises: [
        reaktionsgeschwindigkeitGen,
        cases(
          "c12-kinetik-cases",
          [
            cc("Warum hat eine Konzentration-Zeit-Kurve für ein Edukt (z. B. c(HCl)) eine negative Steigung, die Reaktionsgeschwindigkeit wird aber positiv angegeben?", "Die Eduktkonzentration nimmt ab (Δc < 0), als Geschwindigkeitsbetrag definiert man für Edukte v = −Δc ÷ Δt > 0.", ["Weil Edukte immer langsamer werden und ins Negative laufen.", "Weil die Zeit rückwärts gezählt wird."], "Durch das Minuszeichen bei Edukten bleiben Geschwindigkeiten von Hin- und Produktbildung direkt positiv vergleichbar.", "Warum braucht v für abnehmende Edukte ein Minus vor Δc?"),
            cc("Wie verhält sich die momentane Geschwindigkeit eines chemischen Umsatzes von t = 0 s bis zum Ende der Reaktion typischerweise?", "Sie ist am Anfang am größten und sinkt dann kontinuierlich ab, weil immer weniger Eduktteilchen pro Volumen für Stöße bleiben.", ["Sie steigt bis zur völligen Erschöpfung exponentiell an.", "Sie bleibt exakt konstant, bis sie abrupt auf null fällt."], "Sinkende Eduktkonzentration bedeutet weniger wirksame Zusammenstöße pro Sekunde.", "Wie ändert sich die Teilchenzahl der Edukte während der Reaktion?"),
          ],
          [
            cc("Im V(t)-Diagramm einer Reaktion fällt die Kurve nach steilem Start ab t = 90 s in eine exakte Waagerechte bei V = 48 mL. Welche Aussagen gelten bei t = 120 s?", "Das gebildete Gesamtvolumen beträgt 48 mL, die momentane Geschwindigkeit beträgt aber 0 mL/s.", ["Die momentane Geschwindigkeit beträgt 48 mL/s.", "Es entsteht weiterhin jede Sekunde gleich viel Gas."], "Ein konstanter Endwert bedeutet ΔV = 0, also keine weitere Reaktion mehr.", "Unterscheide Funktionswert V(120) von Ableitung dV/dt bei 120 s."),
            cc("Du wählst zur Bestimmung der Startgeschwindigkeit v(0) einmal ein langes Intervall [0 s; 60 s] und einmal das kurze Intervall [0 s; 5 s]. Welcher Wert trifft v(0) besser?", "Das sehr kurze Intervall [0 s; 5 s], weil die Sekante dort der tatsächlichen Tangente bei t = 0 s sehr nahe kommt.", ["Das 60-s-Intervall, weil darin mehr Produkt enthalten ist.", "Beide liefern bei gekrümmten Kurven stets den identischen Wert."], "Bei stark gekrümmten Kurven unterschätzt ein langes Intervall die echte Anfangsgeschwindigkeit massiv.", "Je kürzer Δt, desto besser nähert die Sekante die Tangente."),
          ],
        ),
      ],
    }),

    lesson("kinetik", 2, {
      id: "stosstheorie-reaktionsbedingungen",
      title: "Stoßtheorie und Einfluss der Reaktionsbedingungen",
      subtitle: "Aktivierungsenergie E_A · Maxwell-Boltzmann · Konzentration · Zerteilungsgrad · Druck · RGT",
      bindings: B,
      why: "Warum entzündet sich Mehlstaub explosionsartig, während ein ganzes Weizenkorn nur glimmt – und warum verdoppelt oder verdreifacht Wärme fast jedes Reaktionstempo? Die Stoßtheorie erklärt alle Einflussgrößen gemeinsam.",
      html: `<p>Nach der <strong>Stoßtheorie</strong> läuft eine Reaktion auf Teilchenebene nur dann ab, wenn Reaktandteilchen miteinander zusammenstoßen und zwei Bedingungen erfüllen:</p>
<ol>
<li>Die Stoßenergie muss mindestens die <strong>Aktivierungsenergie E<sub>A</sub></strong> erreichen, damit bestehende Bindungen im Übergangszustand aufgebrochen oder gedehnt werden können.</li>
<li>Die Teilchen müssen bei der Kollision räumlich <strong>günstig orientiert</strong> sein (passender Stoßwinkel; sterischer Faktor).</li>
</ol>
<p>Alle fünf Reaktionsbedingungen steuern entweder die <strong>Stoßhäufigkeit</strong> oder den <strong>Anteil wirksamer Stöße oberhalb von E<sub>A</sub></strong>:</p>
<ul>
<li><strong>Konzentration / Druck (bei Gasen):</strong> Höhere Teilchendichte im gleichen Volumen erhöht direkt die Stoßhäufigkeit pro Zeit.</li>
<li><strong>Zerteilungsgrad (bei Feststoffen):</strong> Zerkleinern vergrößert die zugängliche Oberfläche drastisch → mehr Zusammenstöße an der Phasengrenze.</li>
<li><strong>Temperatur:</strong> Nach der <strong>Maxwell-Boltzmann-Verteilung</strong> verschiebt sich bereits bei geringer Temperaturerhöhung der Energiemittelwert nach rechts, sodass der Teilchenanteil mit E ≥ E<sub>A</sub> stark überproportional wächst. Als Faustregel dient die <strong>RGT-Regel</strong> (Reaktionsgeschwindigkeit-Temperatur-Regel): Eine Erhöhung um ΔT = 10 K verdoppelt bis verdreifacht v häufig (Faktor 2 bis 3 pro 10 K).</li>
</ul>
<div class="example"><strong>Beispiel</strong><p>Bei 20 °C löst sich eine Brausetablette mit v₀ = 0,40 mL/s. Erhöht man die Temperatur um 20 K auf 40 °C (zwei 10-K-Schritte, RGT-Faktor 2), wächst die Geschwindigkeit um den Faktor 2² = 4 auf v = 0,40 · 4 = 1,60 mL/s; die Reaktionsdauer sinkt auf ein Viertel.</p></div>
<div class="merke">Konzentration, Druck und Oberfläche erhöhen die Stoßzahl; die Temperatur vervielfacht vor allem den Anteil energiereicher Teilchen oberhalb der Aktivierungsenergie E_A.</div>`,
      diagram: triDiagram("Wie Bedingungen die Stoßtheorie steuern", [
        ["Stoßtheorie", "Wirksamer Stoß", "E_Stoß ≥ E_A UND günstige räumliche Ausrichtung nötig.", "box", "Stoßenergie ≥ E_A", "+ Orientierung ✓"],
        ["Dichte & Fläche", "c, p & Zerteilungsgrad", "Mehr Teilchen pro Volumen oder Fläche → mehr Stöße/s.", "bars", "c ↑, p ↑, Oberfläche ↑", "Stoßfrequenz ↑"],
        ["Temperatur T", "Maxwell-Boltzmann", "Steiler Anstieg der Teilchenzahl oberhalb von E_A (RGT).", "curve-up", "Fläche E ≥ E_A ↑↑", "Faktor ~2–3 / 10 K"],
      ]),
      rule: "Wirksame Stöße brauchen E ≥ E_A und passende Orientierung; c, p und Zerteilungsgrad erhöhen die Stoßzahl, T steigert den Anteil energiereicher Teilchen überproportional.",
      terms: [
        ["Aktivierungsenergie E_A", "Mindestenergie für einen wirksamen Zusammenstoß", "kJ/mol; Übergangszustand überwinden"],
        ["RGT-Regel", "v(T + ΔT) ≈ v₀ · f^(ΔT / 10 K) mit f ≈ 2–3", "Faustregel für Temperaturabhängigkeit"],
      ],
      quiz: [
        "Weshalb steigt die Reaktionsgeschwindigkeit bei einer Temperaturerhöhung um nur 10 K oft auf das Doppelte, obwohl sich die mittlere Teilchengeschwindigkeit nur um rund 2 % erhöht?",
        "Weil der Anteil der Teilchen oberhalb der Aktivierungsenergie E_A am rechten Rand der Maxwell-Boltzmann-Verteilung sprunghaft anwächst.",
        "Weil bei +10 K die Aktivierungsenergie E_A plötzlich auf null sinkt.",
        "Weil doppelt so viele Atome pro Sekunde durch Kernspaltung entstehen.",
        "Nicht die gesamte mittlere Stoßzahl, sondern die Fläche unter dem Hochenergie-Ausläufer rechts von E_A wächst stark exponentiell mit T.",
      ],
      lab: makeLab("stosstheorie-reaktionsbedingungen"),
      exercises: [
        rgtRegelGen,
        cases(
          "c12-stosstheorie-cases",
          [
            cc("Warum reagiert Zinkpulver mit verdünnter Salzsäure viel stürmischer als ein gleich schweres Stück Zinkblech derselben Masse?", "Zinkpulver hat eine drastisch größere Reaktionsoberfläche, sodass viel mehr H₃O⁺-Ionen gleichzeitig angreifen können.", ["Zinkpulver hat eine niedrigere Aktivierungsenergie.", "Zinkpulver ist wärmer als Zinkblech."], "Ein hoher Zerteilungsgrad vervielfacht die zugängliche Kontaktfläche an der Fest-Flüssig-Grenze.", "Welche Variable ändert das Zerkleinern bei konstanter Masse und Temperatur?"),
            cc("Warum kühlt man verderbliche Lebensmittel im Kühlschrank auf ca. 6 °C statt 26 °C zu lagern?", "Nach der RGT-Regel sinkt die Geschwindigkeit der biochemischen Zersetzungsreaktionen um etwa den Faktor 4 bis 9.", ["Weil bei 6 °C alle Bakterien zu Eis erstarren und verdampfen.", "Weil sich dadurch der pH-Wert aller Lebensmittel um 5 erhöht."], "Zwanzig Kelvin Abkühlung bremsen Abbaureaktionen über den kleineren Anteil wirksamer Teilchenstöße erheblich.", "Wende die RGT-Regel auf ΔT = −20 K an."),
          ],
          [
            cc("Ein Schüler plant ein hypothesengeleitetes Experiment zum Nachweis des Konzentrationseinflusses bei Na₂S₂O₃ + HCl → S ↓. Was muss konstant bleiben?", "Temperatur, Gesamtvolumen im Reaktionsgefäß, Säurekonzentration und Beurteilungskriterium (z. B. verschwindendes Kreuz).", ["Sowohl Temperatur als auch Na₂S₂O₃-Konzentration müssen gleichzeitig steigen.", "Es dürfen verschiedene Thermometer und Gläser für jeden Versuch benutzt werden."], "Nur wenn alle übrigen Faktoren konstant gehalten werden, belegt die kürzere Trübungszeit den reinen Konzentrationseinfluss.", "Wende die Variablenkontrolle aus LB 1 auf Kinetik an."),
            cc("Zwei Gasreaktionen besitzen die gleiche Temperatur und gleiche Konzentrationen, doch Reaktion B läuft hundertmal langsamer ab als Reaktion A. Was liegt auf Teilchenebene nahe?", "Reaktion B hat entweder eine deutlich höhere Aktivierungsenergie E_A oder strengere räumliche Orientierungsanforderungen beim Zusammenstoß.", ["Bei Reaktion B herrscht eine kleinere Temperatur T.", "In Reaktion B fehlen die Produkte im Ansatz."], "Kleine sterische Faktoren bei komplexen Molekülen oder höhere Energiebarrieren verringern den Bruchteil wirksamer Stöße enorm.", "Welche zwei Parameter in der Stoßtheorie sind stoff- und reaktionsspezifisch?"),
          ],
        ),
      ],
    }),

    lesson("kinetik", 3, {
      id: "katalyse-abgaskatalysator",
      title: "Katalyse und technische Bewertung am Abgaskatalysator",
      subtitle: "Alternativer Reaktionsweg · niedrigere E_A · unverändertes ΔrH · Dreiwegekatalysator",
      bindings: B,
      why: "Ohne Katalysatoren würden weder die Autoabgasreinigung noch Düngerproduktion oder unsere eigene Zellatmung bei lebensverträglichen Temperaturen funktionieren.",
      html: `<p>Ein <strong>Katalysator</strong> beschleunigt eine thermodynamisch mögliche chemische Reaktion, indem er einen <strong>alternativen Reaktionsweg über instabile Zwischenstufen mit deutlich geringerer Aktivierungsenergie E<sub>A,Kat</sub> &lt; E<sub>A</sub></strong> eröffnet, und geht aus der Reaktion chemisch unverändert wieder hervor.</p>
<p>Dadurch erreichen schon bei gleicher Temperatur wesentlich mehr Teilchen die niedrigere Schwelle E<sub>A,Kat</sub>. Entscheidend für die Energetik: Anfangs- und Endniveau der Edukte und Produkte – und damit die gesamte <strong>Reaktionsenthalpie Δ<sub>r</sub>H</strong> – werden durch den Katalysator <strong>nicht verändert</strong>!</p>
<ul>
<li><strong>Homogene Katalyse:</strong> Katalysator und Reaktanden liegen in derselben Phase vor (z. B. gelöste Säure bei Veresterung).</li>
<li><strong>Heterogene Katalyse:</strong> Katalysator ist meist ein Feststoff mit großer poröser Oberfläche, über den flüssige oder gasförmige Reaktanden strömen (Adsorption → geschwächte Bindungen → Reaktion → Desorption).</li>
</ul>
<p><strong>Technik &amp; Ökologie – Dreiwege-Abgaskatalysator:</strong> Auf einer wabenförmigen Keramikstruktur mit Edelmetallen (Pt, Pd, Rh) laufen parallel drei Reaktionen ab: Oxidation von giftigem <strong>CO</strong> zu CO₂, Oxidation unverbrannter <strong>Kohlenwasserstoffe (C<sub>x</sub>H<sub>y</sub>)</strong> zu CO₂ + H₂O sowie Reduktion schädlicher <strong>Stickoxide (NO<sub>x</sub>)</strong> zu unschädlichem N₂. Ökologischer Blick: Massive Senkung toxischer Schadstoffe und Einsparung von Prozessenergie, andererseits bleiben Edelmetall-Ressourcenbedarf, fehlende Wirkung vor Erreichen der Betriebstemperatur (~300 °C) und weiter anfallendes CO₂ zu bedenken.</p>
<div class="example"><strong>Beispiel</strong><p>Zersetzung von H₂O₂: Unkatalysiert bei Raumtemperatur liegt die Aktivierungsenergie bei ca. 75 kJ/mol (kaum Gasblasen). Mit einem Tropfen Fe³⁺ sinkt E_A auf ~49 kJ/mol, mit dem Biokatalysator Katalase sogar auf ca. 20 kJ/mol – Millionenfach schneller bei exakt gleichem ΔrH.</p></div>
<div class="merke">Ein Katalysator senkt über einen neuen Reaktionsweg die Aktivierungsenergie E_A für Hin- und Rückreaktion gleichermaßen; ΔrH bleibt völlig unverändert.</div>`,
      diagram: triDiagram("Wirkung und Bewertung der Katalyse", [
        ["Energieprofil", "Neuer Weg mit E_A,Kat ↓", "Zwischenbindungen über den Katalysator umgehen den hohen Berg.", "energy-step", "E_A ↓", "ΔrH unverändert"],
        ["Heterogen", "Adsorption → Desorption", "Edukte binden an aktive Zentren der Oberfläche und reagieren dort.", "box", "große Oberfläche", "z. B. Pt, Rh, Fe"],
        ["Abgaskat", "3-Wege-Umwandlung", "Entgiftet CO, C_xH_y und NO_x nach Anspringtemperatur.", "arrow-down", "CO, NO_x → CO₂, N₂", "Ressourcen prüfen"],
      ]),
      rule: "Katalysatoren senken durch einen alternativen Reaktionsweg die Aktivierungsenergie E_A, ändern aber ΔrH nicht; Dreiwege-Katalysatoren bauen CO, C_xH_y und NO_x parallel ab.",
      terms: [
        ["Katalysatorprinzip", "E_A,Kat < E_A durch alternativen Mechanismus", "geht chemisch unverändert hervor; ΔrH konstant"],
        ["Heterogene Katalyse", "Adsorption → Reaktion → Desorption an Oberfläche", "z. B. Dreiwege-Abgaskat (Pt/Pd/Rh) bei ≈ 300 °C"],
      ],
      quiz: [
        "Was verändert ein Katalysator im Energiediagramm einer Reaktion – und was bleibt zwingend gleich?",
        "Er senkt den Aktivierungsberg E_A durch einen alternativen Reaktionsweg (oft mit Mulden für Katalysator-Zwischenstufen), während ΔrH zwischen Edukten und Produkten unverändert bleibt.",
        "Er hebt ΔrH stark an und verschiebt die Produkt-Enthalpie nach unten.",
        "Er erhöht die Temperatur ohne jeden Stoffkontakt.",
        "Edukte und Produkte sind dieselben Stoffe – deshalb kann sich deren Enthalpiedifferenz ΔrH nicht ändern.",
      ],
      lab: makeLab("katalyse-abgaskatalysator"),
      exercises: [
        cases(
          "c12-kat-1",
          [
            cc("Warum startet der Autoabgaskatalysator auf den ersten hundert Metern nach einem Kaltstart noch nicht zuverlässig?", "Die Oberflächenreaktionen an den Edelmetallen benötigen eine Mindest-Anspringtemperatur (~250–300 °C), um hinreichend schnell abzulaufen.", ["Weil kaltes Benzin kein CO₂ erzeugen kann.", "Weil Platin unter 200 °C verdampft."], "Selbst mit abgesenktem E_A ist bei 0–20 °C die thermische Energie der Abgase noch zu gering für schnellen Umsatz.", "Was fehlt beim Kaltstart an der Katalysatoroberfläche?"),
            cc("Warum werden Katalysatoren im Reaktor als extrem poröse Keramik-Wabenkörper oder feine Pellets mit Edelmetall-Nanopartikeln gefertigt?", "Um bei kleinem teurem Materialeinsatz eine riesige spezifische Oberfläche (viele aktive Zentren) für den Gaskontakt zu schaffen.", ["Damit das Abgas gar nicht durchströmen kann.", "Weil massive Platinblöcke leichter schmelzen."], "Bei heterogener Katalyse findet die Reaktion ausschließlich an der zugänglichen Oberfläche statt.", "Wie hängen Edelmetallkosten und spezifische Oberfläche zusammen?"),
          ],
          [
            cc("In einem Motor fällt die Lambda-Regelung aus, sodass ständig starker Luftüberschuss („mager“) herrscht. Welcher Teilprozess im Dreiwege-Kat leidet darunter besonders?", "Die Reduktion der Stickoxide (NO_x zu N₂), weil reduzierendes CO bzw. Kohlenwasserstoffe sofort mit dem freien O₂ abreagieren statt mit NO_x.", ["Die Oxidation von CO zu CO₂ fällt komplett aus.", "Aus Stickstoff entsteht plötzlich Platin."], "Im Dreiwege-Kat müssen Oxidation (mit O₂/NO_x) und Reduktion von NO_x exakt im stöchiometrischen Fenster (λ ≈ 1) balanciert werden.", "Warum braucht die NO_x-Reduktion reduzierende Abgaspartner wie CO?"),
            cc("Blei- oder Schwefelverbindungen gelten als „Katalysatorgifte“. Was passiert auf Teilchenebene?", "Sie adsorbieren dauerhaft und irreversibel an den aktiven Oberflächenzentren des Edelmetalls und blockieren so die Edukte.", ["Sie verwandeln Platin in reines Eisen.", "Sie heben lediglich die Abgastemperatur auf 2000 °C."], "Wenn aktive Zentren dauerhaft belegt bleiben, bricht der katalysierte Reaktionsweg zusammen – daher wurde verbleites Benzin abgeschafft.", "Vergleiche reversible Adsorption mit irreversibler Blockade."),
          ],
        ),
        cases(
          "c12-kat-2",
          [
            cc("Warum senkt ein Katalysator im technischen Prozess indirekt auch den Energiebedarf und die CO₂-Emissionen einer Chemiefabrik?", "Weil derselbe Durchsatz bereits bei deutlich niedrigerer Reaktionstemperatur und geringerem Heizaufwand gelingt.", ["Weil der Katalysator selbst als Brennstoff mitverheizt wird.", "Weil CO₂ dadurch in Platin umgewandelt wird."], "Eine niedrigere Betriebstemperatur spart enorme Mengen Prozesswärme ein.", "Welche Folge hat E_A ↓ für die benötigte Arbeitstemperatur?"),
            cc("Welcher Vorteil kennzeichnet Enzyme (Biokatalysatoren) gegenüber vielen technischen Metallkatalysatoren?", "Sie wirken bereits bei ~20–40 °C hochspezifisch und vermeiden unerwünschte Nebenprodukte.", ["Sie überstehen Temperaturen von 900 °C unbeschadet.", "Sie brauchen gar keine Wechselwirkung mit dem Substrat."], "Die dreidimensionale Proteinstruktur bietet hochselektive aktive Zentren, denaturiert jedoch bei zu großer Hitze.", "Vergleiche Selektivität und Temperaturstabilität von Enzymen."),
          ],
          [
            cc("Eine Reaktion ist unter Standardbedingungen stark endergonisch und läuft nicht freiwillig ab. Kann ein geeigneter Katalysator diese Reaktion dennoch erzwingen?", "Nein, ein Katalysator ändert nur die Kinetik (Geschwindigkeit), macht aber eine thermodynamisch nicht freiwillige Reaktion niemals freiwillig.", ["Ja, jedes Edelmetall macht endergonische Reaktionen exergon.", "Ja, wenn man die Masse des Katalysators verzehnfacht."], "Thermodynamik (ob überhaupt möglich) und Kinetik (wie schnell) sind streng zu trennen.", "Kann ein niedrigerer Pass einen Berg hinauf eine Abfahrt machen?"),
            cc("Wie bewerten wir den großtechnischen Einsatz von Dreiwegekatalysatoren zusammenfassend unter Nachhaltigkeitsaspekten?", "Unverzichtbarer Schutz vor akuten Abgasgiften (CO, NO_x), aber verbunden mit kritischem Edelmetallabbau und keinem Rückhalt für Treibhausgas CO₂.", ["Völlig frei von Nachteilen, da Platin unbegrenzt vorrätig ist.", "Komplett wirkungslos bei Pkw mit Ottomotor."], "Nachhaltigkeitsbewertung wiegt direkte Emissionssenkung gegen Rohstoffknappheit, Recyclingbedarf und verbleibende CO₂-Emissionen ab.", "Nenne positiven Umwelteffekt und verbleibende Grenzen."),
          ],
        ),
      ],
    }),
  ],
};
