import {
  hessEnthalpieGen,
  kalorimetrieGen,
  mesomerieEnergieGen,
} from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { triDiagram } from "../lab/diagrams";
import type { Stage } from "../model/types";
import { cases, cc, lesson } from "./helpers";
import { STAGE_ICONS } from "./stage-icons";

const B_BOTH = { gA: 5, eA: 5 } as const;
const B_EA = { eA: 5 } as const;

export const KOHLENWASSERSTOFFE: Stage = {
  id: "kohlenwasserstoffe",
  stageNumber: 5,
  title: "Kohlenwasserstoffe – Energieträger und Reaktionspartner",
  subtitle: "Rohstoffe, Thermochemie, Satz von Hess, S_R/A_E, HKW sowie eA-Aromaten und S_N",
  icon: "⬡",
  iconSvg: STAGE_ICONS.kohlenwasserstoffe,
  accent: "#c2410c",
  badgeTitle: "Thermochemie- & Aromaten-Profi",
  lehrplanLabel: "C12 LB 5 (gA · eA): Kohlenwasserstoffe – Energieträger und Reaktionspartner",
  lb: 5,
  lessons: [
    lesson("kohlenwasserstoffe", 1, {
      id: "rohstoffe-energietraeger",
      title: "Fossile und nachwachsende Rohstoffe bewerten",
      subtitle: "Energieträger vs. Grundstoffe · Netto-CO₂-Bilanz · Substitutionsstrategien",
      bindings: B_BOTH,
      why: "Erdöl, Erdgas und Kohle liefern gleichzeitig Kraftstoffe und fast die gesamte organische Grundstoffchemie – ihre Endlichkeit zwingt zu sparsamer, zirkulärer Nutzung.",
      html: `<p>Organische Kohlenwasserstoffe stammen traditionell aus <strong>fossilen Rohstoffen</strong> (Erdöl, Erdgas, Kohle), die über Jahrmillionen entstanden sind und begrenzt zur Verfügung stehen. Nach fraktionierter Destillation und Cracken dienen sie nicht nur als <strong>Energieträger</strong> (Verbrennung unter CO₂-Freisetzung), sondern auch als <strong>stoffliche Grundstoffe</strong> für Kunststoffe, Lacke, Lösemittel und Arzneien.</p>
<p><strong>Nachwachsende Rohstoffe</strong> (z. B. Biomasse, Pflanzenöle, Bioethanol, Biogas) sowie strombasierte Synthesen (<em>Power-to-Gas</em> / grünes Methan oder Methanol aus H₂ + CO₂) können fossile Quellen teilweise ersetzen, werfen aber eigene Zielkonflikte bei Flächenbedarf, Düngereinsatz oder Strombedarf auf.</p>
<p>Für belastbare Bewertungen kombinierst du Maßnahmen zur <strong>Einsparung</strong> (Effizienz, Wärmepumpen, Recycling statt Einweg) mit <strong>alternativen Stoff- und Energiequellen</strong> und prüfst jede Zahl über seriöse Primärquellen (z. B. Umweltbundesamt, Fachinstitute).</p>
<div class="example"><strong>Beispiel</strong><p>Verbrennt man Erdgas (CH₄) statt Heizöl (≈ C₁₆H₃₄), entsteht bezogen auf die freiwerdende Energie weniger CO₂, weil Methan einen höheren H : C-Anteil aufweist. Nachhaltig geschlossen wird der Kohlenstoffkreislauf jedoch erst bei Biogas aus Reststoffen oder Power-to-Gas mit erneuerbarem Strom – und Kunststoffe sollten im Kreislauf bleiben statt einfach verbrannt zu werden.</p></div>
<div class="merke">Kohlenwasserstoffe sind doppelt wertvoll: als Energieträger und als stoffliche Basis der Chemieindustrie. Entscheidend ist eine geprüfte Quellen- und Lebenszyklusbilanz.</div>`,
      diagram: triDiagram("Vom fossilen Verbrauch zum zirkulären Konzept", [
        ["Fossil", "Begrenzt & offen", "Bindet Jahr-Millionen alten Kohlenstoff in die Atmosphäre frei.", "box", "Erdöl / Erdgas", "+ O₂ → CO₂ ↑"],
        ["Nachwachsend", "Biomasse-Kreislauf", "Nutzt rezenten Kohlenstoff, konkurriert aber um Fläche und Wasser.", "bars", "Photosynthese", "Flächenkonflikt"],
        ["Einsparung/PtX", "Effizienz & Recycling", "Energie sparen, Kreisläufe schließen, Quellen prüfen.", "arrow-down", "chemisches Recycling", "Power-to-X"],
      ]),
      rule: "Fossile Rohstoffe sind endlich; nachhaltige Strategien kombinieren Einsparung, Kreislaufwirtschaft und erneuerbare Alternativen anhand geprüfter Primärquellen.",
      terms: [
        ["Stoffliche vs. energetische Nutzung", "Synthesebaustein vs. Verbrennung", "Verbrannter Kohlenstoff geht für Produkte verloren"],
        ["Netto-CO₂-Bilanz", "Gesamte Emissionen über Rohstoff, Prozess und Nutzung", "inkl. Herkunft von Strom und Prozesswärme"],
      ],
      quiz: [
        "Weshalb gilt die Verbrennung fossiler Kohlenwasserstoffe (z. B. Erdöl) klimawissenschaftlich nicht als CO₂-neutral, Bioethanol aus Reststroh aber deutlich günstiger?",
        "Fossile Rohstoffe setzen Kohlenstoff frei, der über Millionen Jahre unterirdisch festgelegt war; Pflanzen haben ihr CO₂ kurz zuvor der Atmosphäre entnommen.",
        "Fossile Rohstoffe bilden bei der Verbrennung grundsätzlich nur Wasser und gar kein CO₂.",
        "Bioethanol besitzt im Molekül gar keine Kohlenstoffatome.",
        "Entscheidend ist der Unterschied zwischen langzeit-gelagertem fossilem Kohlenstoff und einem geschlossenen rezenten Kreislauf (unter Berücksichtigung von Anbau und Energieaufwand).",
      ],
      lab: makeLab("rohstoffe-energietraeger"),
      exercises: [
        cases(
          "c12-rohstoffe-1",
          [
            cc("Warum ist stoffliches Kunststoffrecycling ökologisch meist sinnvoller als reine Müllverbrennung?", "Der gebundene Kohlenstoff bleibt als Werkstoff erhalten und spart erneutes Cracken von Rohöl ein.", ["Weil Kunststoff beim Recycling keinen Energieaufwand benötigt.", "Weil bei der Verbrennung von Kunststoffen Sauerstoff erzeugt wird."], "Eine Kaskadennutzung erhält die Polymerketten länger im Wirtschaftskreislauf.", "Vergleiche Kaskadennutzung mit einmaligem Verheizen."),
            cc("Worauf musst du beim Vergleich von Biokraftstoffen mit fossilem Diesel in einer Facharbeit besonders achten?", "Auf die vollständige Lebenszyklusbilanz inkl. Düngemittel, Flächennutzung und Herkunft der Daten.", ["Nur auf die Farbe der Flüssigkeit.", "Allein auf Werbeprospekte des Herstellers."], "Seriöse Umweltbilanzen stammen von unabhängigen Forschungsinstituten oder Bundesbehörden und betrachten die gesamte Prozesskette.", "Welche Systemgrenzen braucht eine Ökobilanz?"),
          ],
          [
            cc("Ein Hersteller wirbt damit, sein Power-to-Gas-Methan sei „klimaneutral“, betreibt die Elektrolyse aber mit Kohlestrom. Wie bewertest du die Aussage?", "Unzutreffend: Erst Strom aus erneuerbaren Quellen vermeidet zusätzliche fossile CO₂-Emissionen.", ["Vollkommen richtig, weil CH₄ immer CO₂-neutral ist.", "Unrelevant, weil Elektrolyse gar keinen Strom braucht."], "Synthetische Kraftstoffe sind nur so sauber wie der eingesetzte Strom und die Herkunft der CO₂-Quelle.", "Prüfe den Energieeinsatz der vorgeschalteten Wasserstofferzeugung."),
            cc("Welche Maßnahme reduziert unsere Abhängigkeit von fossilem Erdöl gleichzeitig im Verkehrs- und Chemiesektor?", "Effizienzsteigerung, Ausbau erneuerbarer Energie und werkstoffliches bzw. chemisches Recycling von Altplastik.", ["Möglichst schnelle Förderung aller verbleibenden Erdölfelder.", "Ersetzen aller Schienen durch Benzinmotoren."], "Einsparung senkt den Energiebedarf, während Recycling fossiles Naphtha als Rohstoff schont.", "Verbinde Einsparung mit Kreislaufwirtschaft."),
          ],
        ),
        cases(
          "c12-rohstoffe-2",
          [
            cc("Welche chemische Funktion erfüllen Erdöl-Fraktionen im Steamcracker vorrangig?", "Sie liefern kurzkettige Alkene wie Ethen und Propen als Grundbausteine für Kunststoffe und Chemikalien.", ["Sie dienen allein als Trinkwasserzusatz.", "Sie werden ungenutzt ins Grundwasser geleitet."], "Ohne kurzkettige Grundchemikalien aus Naphtha oder alternativen Quellen fehlen Kunststoffe, Lacke und viele Pharmavorstufen.", "Was entsteht beim thermischen Spalten langkettiger Alkane?"),
            cc("Wie prüfst du eine im Internet gefundene Statistik zur Rohstoffreichweite?", "Über die angegebene Primärquelle, das Erscheinungsjahr und eine mögliche Interessenbindung der herausgebenden Organisation.", ["Durch Abzählen der Ausrufezeichen in der Überschrift.", "Über die Schriftgröße des Diagramms."], "Urheberschaft, Methodik und Aktualität entscheiden über die Verlässlichkeit einer Quelle.", "Was gehört zur Quellenkritik?"),
          ],
          [
            cc("Warum hat Erdgas (vorwiegend CH₄) bei gleicher freiwerdender Verbrennungsenergie geringere CO₂-Emissionen als Steinkohle?", "Methan enthält pro C-Atom vier H-Atome (hohe Wasserbildungsenthalpie), Steinkohle dagegen viel Kohlenstoff und kaum Wasserstoff.", ["Methan verbrennt endotherm und nimmt CO₂ auf.", "Steinkohle enthält überwiegend Stickstoff statt Kohlenstoff."], "Bei der Oxidation von Wasserstoff zu Wasser (H₂O) wird Energie ohne CO₂-Bildung gewonnen, was die CO₂-Intensität je Megajoule senkt.", "Vergleiche das H : C-Verhältnis."),
            cc("Weshalb löst „Bio-Kunststoff“ aus Maisstärke allein nicht alle Umweltprobleme konventioneller Kunststoffe?", "Anbau beansprucht Agrarflächen und Dünger, und nicht jeder biobasierte Kunststoff ist überall rasch biologisch abbaubar.", ["Weil Pflanzen gar kein CO₂ aufnehmen.", "Weil Biokunststoffe zwingend giftige Schwermetalle enthalten."], "Biobasiert (Rohstoffherkunft) und biologisch abbaubar (Entsorgungsverhalten) sind zwei verschiedene Eigenschaften.", "Trenne Rohstoffherkunft von Abbaubarkeit."),
          ],
        ),
      ],
    }),

    lesson("kohlenwasserstoffe", 2, {
      id: "systeme-energie-enthalpie",
      title: "Systeme, Innere Energie und Reaktionsenthalpie",
      subtitle: "Offen · geschlossen · isoliert · ΔrU vs. ΔrH · Bindungsverhältnisse & Kalorimetrie",
      bindings: B_BOTH,
      why: "Warum unterscheiden Thermodynamiker zwischen Kalorimeterbombe und offenem Becherglas, und weshalb liefert eine Reaktion überhaupt Wärme? Systeme und Enthalpie trennen Wärme- und Volumenarbeit exakt.",
      html: `<p>Um Energieumsätze bei chemischen Reaktionen sauber zu bilanzieren, grenzt man zunächst den betrachteten Reaktionsraum (<strong>System</strong>) von seiner <strong>Umgebung</strong> ab:</p>
<ul>
<li><strong>Offenes System:</strong> Austausch von <em>Energie</em> und <em>Stoffen</em> (z. B. offenes Becherglas).</li>
<li><strong>Geschlossenes System:</strong> Austausch von <em>Energie</em> (Wärme Q und Arbeit W), aber kein Stoffaustausch (z. B. Gas in einem Zylinder mit beweglichem Kolben oder verschlossenes Reagenzglas).</li>
<li><strong>Isoliertes (abgeschlossenes) System:</strong> Weder Stoff- noch Energieaustausch mit der Umgebung (Ideal eines perfekten Dewar-Kalorimeters).</li>
</ul>
<p>Im geschlossenen System ändert sich die <strong>Innere Energie U</strong> durch Wärme Q und Volumenarbeit W: <strong>Δ<sub>r</sub>U = Q + W</strong>. Bei konstantem Volumen (starre Bombe, ΔV = 0) ist W = 0, sodass Δ<sub>r</sub>U der ausgetauschten Wärme Q<sub>V</sub> entspricht. Die allermeisten Laborreaktionen laufen jedoch bei <strong>konstantem Druck p</strong> mit variablem Volumen ab; hier berücksichtigt man neben der Wärme Q<sub>p</sub> direkt die Volumenarbeit p · ΔV über die Zustandsgröße <strong>Enthalpie H</strong>: <strong>Δ<sub>r</sub>H = Δ<sub>r</sub>U + p · ΔV = Q<sub>p</sub></strong>.</p>
<p>Bei <strong>exothermen Reaktionen</strong> (Δ<sub>r</sub>H &lt; 0) wird Energie an die Umgebung abgegeben: Die Edukte bilden ein energiereiches System, während die Produkte stabilere Bindungen und damit einen energieärmeren Zustand einnehmen. Bei <strong>endothermen Reaktionen</strong> (Δ<sub>r</sub>H &gt; 0) nimmt das System Energie aus der Umgebung auf. Experimentell bestimmt man Δ<sub>r</sub>H kalorimetrisch über die Temperaturänderung des Kalorimeterwassers: <strong>Δ<sub>r</sub>H = −(m · c · ΔT) ÷ n</strong>.</p>
<div class="example"><strong>Beispiel</strong><p>Im Kalorimeter verbrennen 0,010 mol Ethanol und erwärmen 250 g Wasser (c = 4,18 J/(g · K)) um ΔT = 13,1 K. Aufgenommene Wärme des Wassers: Q<sub>Wasser</sub> = 250 · 4,18 · 13,1 = 13 690 J ≈ 13,69 kJ. Bezogen auf das System erhältst du mit Systemvorzeichen: Δ<sub>c</sub>H = −13,69 kJ ÷ 0,010 mol = −1369 kJ/mol (exotherm; das System gibt Energie ab, weil CO₂ und H₂O stabilere Bindungen aufweisen als Ethanol + O₂).</p></div>
<div class="merke">Konstantes Volumen misst ΔrU, konstanter Druck misst die Reaktionsenthalpie ΔrH; exotherme Reaktionen besitzen ΔrH &lt; 0 und führen von energiereichen Edukten zu energieärmeren Produkten.</div>`,
      diagram: triDiagram("Thermodynamische Systeme und Zustandsgrößen", [
        ["Systemtypen", "Austauschgrenzen", "Offen (E + Stoff), geschlossen (nur E), isoliert (keins).", "box", "Q + W = ΔU", "Grenze prüft Austausch"],
        ["Enthalpie ΔrH", "Konstanter Druck p", "ΔrH = ΔrU + p · ΔV misst direkt die Reaktionswärme Qp.", "energy-step", "exotherm < 0", "endotherm > 0"],
        ["Kalorimeter", "Messung im Wasserbad", "Wärme im Wasser bestimmt die molare Enthalpie des Systems.", "tube", "Q = m · c · ΔT", "ΔrH = −Q ÷ n"],
      ]),
      rule: "Im geschlossenen System gilt ΔU = Q + W; bei konstantem Druck beschreibt die Reaktionsenthalpie ΔrH die ausgetauschte Wärme (exotherm: ΔrH < 0).",
      terms: [
        ["Reaktionsenthalpie ΔrH", "Enthalpieänderung bei konstantem Druck (ΔrH = −(m · c · ΔT) ÷ n)", "kJ/mol; exotherm < 0, endotherm > 0"],
        ["Innere Energie vs. Enthalpie", "ΔrU bei V = konst., ΔrH = ΔrU + p · ΔV bei p = konst.", "Unterscheidung über Volumenarbeit p · ΔV"],
      ],
      quiz: [
        "Wodurch unterscheidet sich ein geschlossenes chemisches System von einem offenen und einem isolierten System?",
        "Es kann Energie (Wärme und Arbeit) mit der Umgebung austauschen, lässt aber keine Stoffe hindurch.",
        "Es tauscht ausschließlich Stoffe aus, jedoch niemals Wärme.",
        "Es tauscht genau wie ein abgeschlossenes System weder Energie noch Stoffe aus.",
        "Offen: Energie + Stoff; geschlossen: nur Energie (z. B. Kolbenprober ohne Gasverlust); isoliert: gar kein Austausch.",
      ],
      lab: makeLab("systeme-energie-enthalpie"),
      exercises: [
        kalorimetrieGen,
        cases(
          "c12-systeme-cases",
          [
            cc("In einem Kalorimeter sinkt die Temperatur der wässrigen Lösung beim Auflösen eines Salzes um 6,5 K. Wie ist der Vorgang energetisch einzuordnen?", "Endotherm (ΔH > 0): Die Lösung bzw. das Gitteraufbrechen nimmt innere Energie aus der Umgebung auf, die Produkte sind enthalpiereicher.", ["Exotherm (ΔH < 0), weil die Wärme aus dem System ausgetreten ist.", "Athermisch ohne jeden Energieumsatz."], "Kühlt sich das umgebende Wasser ab, ist Wärme in das Reaktionssystem geflossen – das System wird energiereicher.", "Wohin fließt die thermische Energie des Wassers?"),
            cc("Wann stimmen ΔrU und ΔrH einer Reaktion nahezu exakt überein?", "Wenn keine Gase entstehen oder verbraucht werden (Δn_Gas = 0, damit praktisch keine Volumenarbeit p · ΔV).", ["Nur wenn die Temperatur auf 0 K fällt.", "Ausschließlich bei Verbrennungen mit massivem Gasüberschuss."], "Volumenänderungen spielen fast nur bei Bildung oder Verbrauch von Gasen eine nennenswerte Rolle.", "Wann entsteht kaum Volumenarbeit p · ΔV?"),
          ],
          [
            cc("Warum reagiert weißer Phosphor exotherm und heftig mit Sauerstoff, während die entstehenden Phosphoroxide reaktionsträge sind?", "Die Edukte sind energiereich, die Produkte liegen durch starke P–O-Bindungen auf einem deutlich energieärmeren Niveau.", ["Weil alle Produkte stets energiereicher als die Edukte sind.", "Weil bei exothermen Reaktionen die Entropie immer negativ wird."], "Eine stark exotherme Reaktion überführt ein energiereicheres Eduktsystem in stabilere, energieärmere Bindungsverhältnisse.", "Vergleiche das Enthalpieniveau von Edukten und Produkten."),
            cc("Ein Gasgemisch reagiert in einem beweglichen Kolbenprober unter doppelter Gasvolumenbildung bei konstantem Außendruck. Welche Größe beschreibt die direkt gemessene Wärme?", "Die Reaktionsenthalpie ΔrH (weil das System bei konstantem Druck Volumenarbeit an der Umgebung verrichtet).", ["Nur ΔrU ohne Beachtung der Ausdehnung.", "Ausschließlich die Massenänderung nach Einstein."], "Bei konstantem Druck mit beweglichem Kolben fließt ein Teil der Energie in Volumenarbeit p · ΔV – genau dies erfasst die Enthalpie H.", "Welcher Parameter wird durch den beweglichen Kolben konstant gehalten?"),
          ],
        ),
      ],
    }),

    lesson("kohlenwasserstoffe", 3, {
      id: "satz-von-hess",
      title: "Satz von Hess und Standardbildungsenthalpien",
      subtitle: "Zustandsfunktion H · Wegunabhängigkeit · ΔrH° = Σ ΔfH°(Produkte) − Σ ΔfH°(Edukte)",
      bindings: B_BOTH,
      why: "Viele Reaktionen lassen sich im Kalorimeter gar nicht direkt messen. Mit dem Satz von Hess berechnest du jede Reaktionsenthalpie exakt aus tabellierten Standardbildungsenthalpien.",
      html: `<p>Weil die Enthalpie H eine reine <strong>Zustandsgröße</strong> ist, hängt die Reaktionsenthalpie Δ<sub>r</sub>H° nur vom Anfangs- und Endzustand ab – niemals vom gewählten Reaktionsweg oder von Zwischenstufen (<strong>Satz von Hess</strong>).</p>
<p>Dadurch genügt ein einziger Satz von Referenzdaten: die <strong>molare Standardbildungsenthalpie Δ<sub>f</sub>H°</strong>. Sie gibt die Enthalpieänderung an, wenn genau 1 mol einer Verbindung bei Standardbedingungen (298 K, 1013 hPa) aus den stabilsten Reinformen ihrer Elemente entsteht. Für reine Elemente in ihrer stabilsten Modifikation (z. B. O₂(g), C(Graphit), N₂(g)) gilt definitionsgemäß <strong>Δ<sub>f</sub>H° = 0 kJ/mol</strong>.</p>
<p>Für jede Reaktion gilt damit der Umweg über die Elemente:</p>
<p><strong>Δ<sub>r</sub>H° = Σ ν<sub>P</sub> · Δ<sub>f</sub>H°(Produkte) − Σ ν<sub>E</sub> · Δ<sub>f</sub>H°(Edukte)</strong></p>
<div class="example"><strong>Beispiel</strong><p>Verbrennung von Methan: CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l). Mit Δ<sub>f</sub>H°(CO₂) = −393,5 kJ/mol, Δ<sub>f</sub>H°(H₂O, l) = −285,8 kJ/mol, Δ<sub>f</sub>H°(CH₄) = −74,8 kJ/mol und Δ<sub>f</sub>H°(O₂) = 0 kJ/mol folgt: Σ Produkte = −393,5 + 2 · (−285,8) = −965,1 kJ/mol; Σ Edukte = −74,8 kJ/mol. Daraus ergibt sich Δ<sub>r</sub>H° = −965,1 − (−74,8) = −890,3 kJ/mol (stark exotherm).</p></div>
<div class="merke">Stöchiometrische Koeffizienten immer mitmultiplizieren und zuerst die Summe der Produkte bilden, dann die Summe der Edukte subtrahieren!</div>`,
      diagram: triDiagram("Umweg über die Elemente nach Hess", [
        ["Zustand H", "Wegunabhängigkeit", "Direkter Weg und Umweg über Teilreaktionen ergeben identisches ΔrH°.", "arrow-down", "ΔrH°(direkt)", "= ΔH₁ + ΔH₂"],
        ["Referenzwert", "Elemente = 0", "Reine Elemente im Standardzustand besitzen ΔfH° = 0 kJ/mol.", "box", "O₂(g), N₂(g), C(s)", "ΔfH° = 0"],
        ["Rechenschema", "Produkte − Edukte", "Jede Bildungsenthalpie mit dem Umsatzfaktor ν gewichten.", "energy-step", "Σ ΔfH°(Prod)", "− Σ ΔfH°(Ed)"],
      ]),
      rule: "Satz von Hess: ΔrH° hängt nicht vom Reaktionsweg ab; ΔrH° = Σ ν · ΔfH°(Produkte) − Σ ν · ΔfH°(Edukte) mit ΔfH°(Element) = 0.",
      terms: [
        ["Satz von Hess", "ΔrH° = ΔH₁ + ΔH₂ (wegunabhängig)", "Zustandsgröße H erlaubt Kreisprozesse"],
        ["Standardbildungsenthalpie ΔfH°", "Bildung von 1 mol Stoff aus stabilsten Elementen (298 K, 1013 hPa)", "Elemente im Grundzustand: 0 kJ/mol"],
      ],
      quiz: [
        "Welcher häufige Fehler passiert beim Berechnen von ΔrH° aus tabellierten Standardbildungsenthalpien ΔfH° am ehesten?",
        "Man vertauscht Edukte und Produkte (Edukte − Produkte) oder vergisst die stöchiometrischen Koeffizienten.",
        "Man setzt für O₂(g) fälschlicherweise ΔfH° = 0 kJ/mol an.",
        "Man addiert alle Energien unabhängig vom Vorzeichen.",
        "Produkte stehen zuerst, Edukte werden subtrahiert, und jede Substanz geht mit ihrem Faktor ν aus der ausgeglichenen Gleichung ein.",
      ],
      lab: makeLab("satz-von-hess"),
      exercises: [
        hessEnthalpieGen,
        cases(
          "c12-hess-cases",
          [
            cc("Warum hat gasförmiger Sauerstoff O₂(g) eine Standardbildungsenthalpie von ΔfH° = 0 kJ/mol, Ozon O₃(g) jedoch ΔfH° = +142,7 kJ/mol?", "O₂ ist bei 298 K und 1013 hPa die thermodynamisch stabilste Modifikation des Elements Sauerstoff; Ozon ist eine energiereichere Modifikation.", ["Weil Ozon ein Edelgas ist.", "Weil O₂ nur zwei Elektronen hat."], "Die Null-Definition gilt ausschließlich für die stabilste Erscheinungsform eines Elements unter Standardbedingungen.", "Welche Sauerstoff-Modifikation liegt bei Standardbedingungen vor?"),
            cc("Warum liefert dieselbe Verbrennung von Glucose im Muskel über viele Enzymschritte exakt dieselbe Gesamtenthalpie wie im Kalorimeter?", "Weil die Enthalpie eine Zustandsgröße ist (Satz von Hess): Start- und Endzustand sind identisch.", ["Weil Enzyme Energie erschaffen.", "Weil im Muskel kein CO₂ entsteht."], "Zwischenstufen ändern zwar die Reaktionsgeschwindigkeit und Teilwärmen, nie aber die Gesamtbilanz ΔrH°.", "Was sagt der Satz von Hess über Zwischenstufen?"),
          ],
          [
            cc("Wie unterscheidet sich ΔrH° für die Bildung von 2 mol H₂O(l) (2 H₂ + O₂ → 2 H₂O) von der molaren Standardbildungsenthalpie ΔfH°(H₂O, l)?", "ΔrH° der Gleichung ist genau doppelt so groß (2 · ΔfH°), weil 2 mol Produkt entstehen.", ["Beide sind identisch, Koeffizienten werden nie berücksichtigt.", "ΔfH° ist immer positiv, ΔrH° immer negativ."], "Eine Reaktionsenthalpie gilt stets für den Formelumsatz der angeschriebenen Gleichung.", "Auf wie viel Mol Wasser bezieht sich die Gleichung?"),
            cc("Welche Auswirkung hat der Übergang von flüssigem zu gasförmigem Produktwasser H₂O(g) statt H₂O(l) auf die berechnete Verbrennungsenthalpie?", "Die freigesetzte Enthalpie wird betragsmäßig kleiner (weniger stark negativ), weil die Verdampfungsenthalpie des Wassers im Produkt verbleibt.", ["Sie wird noch negativer.", "Sie ändert sich überhaupt nicht."], "Flüssiges Wasser liegt energetisch tiefer als Wasserdampf (Verdampfen erfordert +44 kJ/mol).", "Liegt Wasserdampf energetisch höher oder tiefer als flüssiges Wasser?"),
          ],
        ),
      ],
    }),

    lesson("kohlenwasserstoffe", 4, {
      id: "alkane-alkene-mechanismen",
      title: "Reaktionen von Alkanen und Alkenen: S_R vs. A_E",
      subtitle: "Homolyse vs. Heterolyse · Kettenreaktion · Carbenium-Ion · Markownikow-Regel",
      bindings: B_BOTH,
      why: "Warum braucht Methan UV-Licht zur Reaktion mit Brom, während Ethen Bromwasser sofort im Dunkeln entfärbt? Zwei grundverschiedene Reaktionsmechanismen liefern die Antwort.",
      html: `<p>Gesättigte Alkane und ungesättigte Alkene reagieren völlig unterschiedlich mit Halogenmolekülen (z. B. Br₂):</p>
<ul>
<li><strong>Radikalische Substitution (S<sub>R</sub>) an Alkanen:</strong> Unpolare C–H- und C–C-Bindungen werden erst durch <strong>Licht/UV</strong> oder Hitze angestoßen. Bei der <em>Startreaktion</em> spaltet sich Br₂ <strong>homolytisch</strong> in zwei Brom-Radikale (Br· mit ungepaartem Elektron). In der <em>Kettenreaktion</em> (Fortpflanzung) abstrahiert Br· ein H-Atom vom Alkan zu HBr + Alkylradikal, das mit weiterem Br₂ ein Halogenalkan und neues Br· bildet. <em>Kettenabbruch</em> erfolgt durch Rekombination zweier Radikale.</li>
<li><strong>Elektrophile Addition (A<sub>E</sub>) an Alkenen:</strong> Die hohe Elektronendichte der C=C-π-Bindung polarisiert das herannahende Br₂-Molekül auch im Dunkeln. Es erfolgt eine <strong>heterolytische</strong> Spaltung über einen π-Komplex und ein zyklisches Bromonium- bzw. Carbenium-Ion; im zweiten Schritt greift das Nucleophil Br⁻ von der Rückseite an (<em>trans</em>-Addition zum Dibromalkan).</li>
</ul>
<p>Bei unsymmetrischen Alkenen (z. B. Propen + HBr) greift gemäß der <strong>Markownikow-Regel</strong> das Elektrophil (H⁺) so an, dass das energetisch günstigere, höher substituierte <strong>Carbenium-Ion</strong> (sekundär vor primär, stabilisiert durch +I-Effekt/Hyperkonjugation der Alkylreste) entsteht.</p>
<div class="example"><strong>Beispiel</strong><p>Aus Propen (CH₃–CH=CH₂) und HBr entsteht als Hauptprodukt 2-Brompropan statt 1-Brompropan: Das Proton bindet an C-1, damit die positive Ladung am stabileren sekundären C-2-Atom (mit zwei +I-Alkyl/Methylgruppen bzw. C-Nachbarn) entsteht.</p></div>
<div class="merke">Alkane reagieren unter Licht per homolytischer Kettenreaktion (S<sub>R</sub>, Nebenprodukt HBr); Alkene entfärben Brom ohne Licht per heterolytischer Addition (A<sub>E</sub>, ohne HBr).</div>`,
      diagram: triDiagram("S_R an Alkanen vs. A_E an Alkenen", [
        ["S_R (Radikal)", "Homolyse am Alkan", "UV-Licht spaltet Br₂ in Radikale → Substitution + HBr.", "tube", "hv → 2 Br·", "CH₃Br + HBr"],
        ["A_E (Addition)", "Heterolyse am Alken", "π-Wolke polarisiert Br₂ im Dunkeln → Zwischenstufe → Addition.", "box", "Br⁺ + Br⁻", "Dibromalkan"],
        ["Orientierung", "Markownikow-Regel", "Höher substituiertes Carbenium-Ion bildet das Hauptprodukt.", "energy-step", "sekundär stabiler", "als primär"],
      ]),
      rule: "S_R (Alkan + X₂ + Licht): homolytische Kettenreaktion mit HX-Entwicklung. A_E (Alken + X₂ im Dunkeln): heterolytische Addition über Carbenium-/Halogenium-Ion ohne HX.",
      terms: [
        ["Homolyse vs. Heterolyse", "Gleiche Teilung (Radikale) vs. ungleiche Teilung (Ionen)", "Start von S_R vs. Ablauf von A_E"],
        ["Carbenium-Ion-Stabilität", "tertiär > sekundär > primär", "erklärt die Markownikow-Regel"],
      ],
      quiz: [
        "Woran kannst du bei der Reaktion von Heptan + Br₂ (im Licht) gegenüber Hept-1-en + Br₂ (im Dunkeln) experimentell direkt unterscheiden, ob S_R oder A_E abläuft?",
        "Nur bei der Substitution am Heptan entweicht saures HBr-Gas (feuchtes Indikatorpapier wird rot); bei der Addition am Alken wird Br₂ ohne HBr-Abspaltung angelagert.",
        "Nur Heptan entfärbt Brom sofort im Dunkeln ohne Gasentwicklung.",
        "Bei Hept-1-en entsteht sofort metallischer Wasserstoff.",
        "Bei jeder Substitution wird ein H-Atom durch Br ersetzt und verlässt das Molekül als HBr; bei einer Addition werden beide Br-Atome eingebaut.",
      ],
      lab: makeLab("alkane-alkene-mechanismen"),
      exercises: [
        cases(
          "c12-sr-ae-1",
          [
            cc("Warum reagiert Ethen deutlich schneller mit Brom als Ethan im Dunkeln?", "Die frei zugängliche, elektronenreiche π-Bindung von Ethen lässt sich leicht durch Br₂ elektrophil angreifen, während Ethan nur unpolare σ-Bindungen besitzt.", ["Weil Ethen ein höheres Molekulargewicht hat.", "Weil Ethan fest ist."], "Im Ethen liegt über und unter der Molekülebene eine gut polarisierbare π-Elektronenwolke.", "Vergleiche σ-Bindungen mit π-Bindung."),
            cc("Was entsteht bei der Kettenabbruchreaktion einer radikalischen Chlorierung von Methan?", "Zwei Radikale (z. B. ·CH₃ + ·Cl oder ·CH₃ + ·CH₃) vereinigen sich zu einem neutralen Molekül, sodass die Radikalkette endet.", ["Aus einem Molekül entstehen zehn neue Radikale.", "Methan verwandelt sich spontan in Diamant."], "Beim Zusammenstoß zweier Radikale entsteht ohne Neubildung eines Radikals eine stabile Elektronenpaarbindung (auch Nebenprodukte wie Ethan).", "Was passiert, wenn zwei ungepaarte Elektronen aufeinandertreffen?"),
          ],
          [
            cc("Welches Hauptprodukt entsteht bei der Addition von HCl an 2-Methylpropen (CH₃)₂C=CH₂?", "2-Chlor-2-methylpropan über das sehr stabile tertiäre Carbenium-Ion.", ["1-Chlor-2-methylpropan über ein primäres Carbenium-Ion.", "2-Methylbutan."], "Das tertiäre Carbenium-Ion (CH₃)₃C⁺ ist deutlich energieärmer als das primäre Ion.", "Welches C-Atom trägt nach H⁺-Addition die positive Ladung stabiler?"),
            cc("Warum finden sich im Reaktionsgemisch von Methan und Chlor unter Licht oft auch Spuren von Ethan (C₂H₆)?", "Als Kettenabbruchprodukt, wenn zwei Methylradikale ·CH₃ + ·CH₃ miteinander rekombinieren.", ["Weil Chlor direkt Wasserstoff in Kohlenstoff umwandelt.", "Weil Methan ein Alken ist."], "Die nachweisbaren Ethanspuren sind ein klassischer Beleg für die Existenz freier Methylradikale im S_R-Mechanismus.", "Welche zwei Radikale können zu C₂H₆ kombinieren?"),
          ],
        ),
        cases(
          "c12-sr-ae-2",
          [
            cc("Wie spaltet sich ein Brom-Molekül im Startschritt der radikalischen Substitution unter UV-Bestrahlung?", "Homolytisch: Jedes Brom-Atom behält ein Elektron des gemeinsamen Paars (2 Br·).", ["Heterolytisch in Br⁺ und Br⁻.", "Unter Bildung von HBr."], "UV-Photonen überwinden die Br–Br-Dissoziationsenergie symmetrisch zu Radikalen.", "Bekommt ein Atom beide Elektronen oder jedes Atom eines?"),
            cc("Warum reagiert Cyclohexan bei Zimmertemperatur im Dunkeln nicht mit Bromwasser, Cyclohexen aber sofort?", "Cyclohexan enthält keine C=C-Doppelbindung für eine elektrophile Addition; ohne Licht startet auch keine S_R.", ["Cyclohexan ist anorganisch.", "Bromwasser enthält kein elementares Brom."], "S_R erfordert Aktivierungsenergie (Licht/Hitze), während A_E an Cyclohexen praktisch aktivierungsarm verläuft.", "Vergleiche Sättigung und Reaktionsbedingung."),
          ],
          [
            cc("Bei der Reaktion von Ethen mit Brom in einer konzentrierten Kochsalzlösung entsteht neben 1,2-Dibromethan auch 1-Brom-2-chlorethan. Wie beweist das den zweistufigen A_E-Mechanismus?", "Im zweiten Schritt greift das überschüssige Cl⁻-Ion als konkurrierendes Nucleophil das Bromonium-/Carbenium-Intermediat an.", ["Es beweist, dass Br₂ und NaCl vorher zu BrCl reagiert haben.", "Ethen zerfällt zuerst in einzelne C-Atome."], "Wäre die Addition ein rein gleichzeitiger Einschrittprozess, könnte kein fremdes Anion (Cl⁻) in das Produkt eingebaut werden.", "Wann kann Cl⁻ aus der Lösung in den Mechanismus eingreifen?"),
            cc("Warum benötigt die radikalische Substitution von Brom an Methan eine kontinuierliche oder anfängliche Lichtzufuhr, läuft danach aber pro Photon tausendfach weiter?", "Weil in jedem Zyklus der Kettenreaktion ein neues Bromradikal regeneriert wird.", ["Weil Licht das Methan kühlt.", "Weil bei der Reaktion ständig neue Photonen erzeugt werden."], "Ein einziges Startradikal stößt viele Produktzyklen an (hohe Quantenausbeute), bis Radikale abbrechen.", "Was wird in den Fortpflanzungsschritten immer wieder zurückgebildet?"),
          ],
        ),
      ],
    }),

    lesson("kohlenwasserstoffe", 5, {
      id: "halogenkohlenwasserstoffe",
      title: "Halogenkohlenwasserstoffe (HKW) in Technik und Umwelt",
      subtitle: "Polare C–X-Bindung · FCKW & Ozonabbau · Kunststoffe & Alternativen",
      bindings: B_BOTH,
      why: "Polytetrafluorethen in der Pfanne, PVC am Fenster und Kältemittel in der Wärmepumpe: Halogenkohlenwasserstoffe verbinden extreme Beständigkeit mit oft problematischer Umweltwirkung.",
      html: `<p>Ersetzt man in Kohlenwasserstoffen ein oder mehrere H-Atome durch Halogene (F, Cl, Br, I), entstehen <strong>Halogenkohlenwasserstoffe (HKW)</strong>. Die hohe Elektronegativität von Fluor und Chlor polarisiert die <strong>C–X-Bindung</strong>, während starke C–F-Bindungen Moleküle extrem reaktionsträge und hitzebeständig machen.</p>
<ul>
<li><strong>Technische Vorteile:</strong> Unbrennbare Kälte- und Löschmittel, wirksame Lösemittel (z. B. Dichlormethan) und langlebige Polymere wie <strong>PVC</strong> (Polyvinylchlorid) oder chemisch hochbeständiges <strong>PTFE</strong> (Teflon).</li>
<li><strong>Umwelt- und Gesundheitsrisiken:</strong> Sehr langlebige <strong>FCKW</strong> (Fluorchlorkohlenwasserstoffe) gelangen unverändert bis in die Stratosphäre. Dort spaltet kurzwellige UV-Strahlung Cl·-Radikale ab, die in einem katalytischen Zyklus zehntausende Ozon-Moleküle (O₃) zerstören (Ozonloch). Viele moderne teilfluorierte Ersatzstoffe (HFKW) schonen zwar die Ozonschicht (ODP ≈ 0), besitzen aber ein extrem hohes <strong>Treibhauspotential (GWP)</strong>.</li>
</ul>
<p>Bei Recherchen zu Verboten (Montreal-Protokoll, F-Gase-Verordnung) und modernen HFO-Alternativen oder Propan (R290) achtest du stets auf verlässliche Primärquellen und korrekte Belege.</p>
<div class="example"><strong>Beispiel</strong><p>Im Montreal-Protokoll wurden FCKW wie CCl₂F₂ (ODP = 1,0, GWP ≈ 10 900) weltweit verboten. Nachfolger wie R134a (CH₂FCF₃) schädigen zwar kein Ozon mehr (ODP = 0), tragen mit GWP ≈ 1430 jedoch stark zum Treibhauseffekt bei – deshalb wechseln moderne Anlagen zu natürlichen Kältemitteln wie Propan (R290, GWP ≈ 3) oder CO₂.</p></div>
<div class="merke">Hohe Beständigkeit macht HKW technisch nützlich, führt in der Umwelt aber oft zu Persistenz, stratosphärischem Ozonabbau (Chlorradikale aus FCKW) oder hohem GWP.</div>`,
      diagram: triDiagram("Chancen und Risiken von Halogenkohlenwasserstoffen", [
        ["Eigenschaften", "Starke C–X-Bindung", "Reaktionsträge, schwer brennbar, oft gutes Lösevermögen.", "box", "Cδ⁺–Fδ⁻ / Cδ⁺–Clδ⁻", "chemisch beständig"],
        ["Umweltwirkung", "ODP vs. GWP", "FCKW zerstören O₃ katalytisch; HFKW erhöhen das GWP.", "bars", "FCKW: ODP hoch", "HFKW: GWP hoch"],
        ["Regulation", "Alternativen", "Propan (R290) oder ungesättigte HFOs senken Verweildauer.", "arrow-down", "Montreal / F-Gase", "kurze Atmosphäre-t"],
      ]),
      rule: "HKW vereinigen hohe technische Stabilität mit Risiken (Persistenz, Ozonabbau durch FCKW-Chlorradikale, hohes Treibhauspotential von HFKW); Bewertungen auf Primärquellen stützen.",
      terms: [
        ["ODP & GWP", "Ozonabbaupotential & Treibhauspotential", "FCKW: beides hoch · HFKW: ODP 0, GWP hoch"],
        ["Katalytischer O₃-Abbau", "Cl· + O₃ → ClO· + O₂; ClO· + O → Cl· + O₂", "ein Cl·-Radikal zerstört tausende O₃-Moleküle"],
      ],
      quiz: [
        "Warum konnten ausgerechnet chemisch sehr harmlose, reaktionsträge FCKW wie CCl₂F₂ die stratosphärische Ozonschicht massiv schädigen?",
        "Gerade ihre Reaktionsträgheit verhindert den Abbau in der unteren Atmosphäre, sodass sie bis in die Stratosphäre aufsteigen und dort durch UV-Licht Chlorradikale freisetzen.",
        "Weil FCKW in Bodennähe sofort explodieren und Sauerstoff verbrauchen.",
        "Weil Fluor-Radikale Ozon direkt in Kochsalz umwandeln.",
        "Erst in 20–30 km Höhe spaltet energiereiche UV-Strahlung die C–Cl-Bindung homolytisch; die sehr feste C–F-Bindung allein bricht kaum.",
      ],
      lab: makeLab("halogenkohlenwasserstoffe"),
      exercises: [
        cases(
          "c12-hkw-1",
          [
            cc("Warum wirkt ein einzelnes Chlorradikal Cl· in der Stratosphäre verheerender als eine stöchiometrische Reaktion?", "Das Cl·-Radikal wird nach Reaktion mit O₃ und einem Sauerstoffatom immer wieder zurückgebildet (Katalysatorzyklus).", ["Weil ein Cl·-Radikal tausende Tonnen wiegt.", "Weil Cl· radioaktiv zerfällt."], "In einem Zyklus werden Ozon und Sauerstoffatome zu O₂ verbunden, während Cl· unverbraucht für den nächsten Angriff bleibt.", "Wird Cl· am Ende des Teilzyklus verbraucht?"),
            cc("Worin unterscheiden sich teilhalogenierte HFO-Kältemittel mit C=C-Doppelbindung ökologisch von gesättigten HFKW?", "Die C=C-Bindung wird in der Troposphäre rasch abgebaut (kurze Verweildauer → sehr kleines GWP).", ["HFOs steigen besonders schnell in die Stratosphäre auf.", "HFOs enthalten keine Fluoratome."], "OH-Radikale in der unteren Atmosphäre greifen ungesättigte HFOs innerhalb von Tagen an statt nach Jahrzehnten.", "Warum bleiben HFKW so lange in der Atmosphäre?"),
          ],
          [
            cc("Weshalb verwendet man Fluor- und nicht Iodkohlenwasserstoffe in langlebigen Beschichtungen wie PTFE (Teflon)?", "Die C–F-Bindung ist wegen der Kleinheit von Fluor sehr stark und reaktionsträge, während die C–I-Bindung leicht bricht.", ["Weil Iod in Kunststoffen blau leuchtet.", "Weil C–F schwächer ist als C–I."], "Kurze Bindungslänge und hohe Bindungsenergie schützen das Kohlenstoffgerüst im PTFE vor Chemikalien und Hitze.", "Vergleiche die Bindungsstärken von C–F und C–I."),
            cc("Welche Aussage zur Bewertung einer Wärmepumpe mit dem Kältemittel Propan (R290) gegenüber R134a trifft fachlich zu?", "Propan besitzt praktisch kein Treibhauspotential (GWP ≈ 3) und ODP = 0, erfordert aber Sicherheitsauflagen wegen Brennbarkeit.", ["Propan schädigt die Ozonschicht stärker als FCKW.", "R134a ist ein unbrennbares Naturgas ohne Treibhauswirkung."], "Bei Alternativen wiegt man stets Umweltwirkung (GWP/ODP) gegen technische Eigenschaften wie Brennbarkeit oder Giftigkeit ab.", "Welche Zielkonflikte entstehen zwischen F-Gasen und Kohlenwasserstoffen?"),
          ],
        ),
        cases(
          "c12-hkw-2",
          [
            cc("Warum sollte man chlorierte Kunststoffe wie PVC niemals im heimischen Kamin verbrennen?", "Bei unvollständiger Verbrennung entstehen ätzendes HCl-Gas sowie hochgiftige Dioxine.", ["Weil PVC gar keinen Kohlenstoff enthält.", "Weil beim Verbrennen nur reiner Wasserdampf entsteht."], "Chlorhaltige Polymere liefern bei unsachgemäßer Verbrennung säurebildendes HCl und chlorierte Aromaten.", "Was passiert mit den Chloratomen bei tiefer Verbrennungstemperatur?"),
            cc("Welche Quellenart eignet sich am besten, um Grenzwerte und Verbotsfristen für F-Gase rechtssicher nachzuschlagen?", "Offizielle Gesetzestexte der EU / des Bundesumweltministeriums oder Veröffentlichungen des Umweltbundesamts.", ["Ein anonymer Forenkommentar ohne Datum.", "Eine Werbebroschüre für Altgeräte."], "Rechtsvorschriften und Umweltkennzahlen erfordern geprüfte amtliche oder wissenschaftliche Primärquellen.", "Wo liegen verlässliche Urheberangaben vor?"),
          ],
          [
            cc("Ein Kältemittel trägt das Kürzel „ODP = 0, GWP = 2088“. Was bedeutet diese Kombination für den Einsatz?", "Es greift die Ozonschicht nicht direkt an, trägt bei Entweichen aber über 2000-mal stärker zur Erderwärmung bei als dieselbe Masse CO₂.", ["Es kühlt 2088-mal besser als Wasser.", "Es ist vollständig klimaneutral."], "Die schrittweise F-Gase-Reduktion richtet sich genau gegen hohe GWP-Werte ozonunschädlicher HFKW.", "Wofür stehen die englischen Abkürzungen ODP und GWP?"),
            cc("Warum zeigen flüssige Halogenalkane meist deutlich höhere Siedepunkte als vergleichbare Alkane gleicher Kettenlänge?", "Schwere, leicht polarisierbare Halogenatome (stärkere London-Kräfte) plus der polare C–X-Dipol verstärken die Anziehung zwischen den Molekülen.", ["Weil Halogenalkane aus Metallkationen bestehen.", "Weil Alkane Wasserstoffbrücken bilden."], "Sowohl höhere Elektronenzahl als auch permanente Dipole vergrößern die zwischenmolekularen Kräfte.", "Welche zwei Kräfte steigen durch Cl oder Br am C-Gerüst?"),
          ],
        ),
      ],
    }),

    lesson("kohlenwasserstoffe", 6, {
      id: "aromaten-benzol-mesomerie",
      title: "Aromaten, Benzol, Mesomerie und Orbitalmodell (eA)",
      subtitle: "Hückel-Regel · Delokalisierte π-Elektronenwolke · Grenzstrukturen & Mesomerieenergie",
      bindings: B_EA,
      why: "Mit 6 π-Elektronen bildet Benzol kein reaktionsfreudiges Trien, sondern ein unerwartet stabiles Sechseck – das Grundprinzip der ganzen Aromatenchemie.",
      html: `<p>Nach seiner Summenformel C₆H₆ müsste Benzol hoch ungesättigt sein wie ein Trien. Entgegen der Erwartung entfärbt Benzol Bromwasser jedoch nicht spontan, zeigt im Kristall sechs identische <strong>C–C-Bindungslängen von 139 pm</strong> (zwischen 154 pm Einfach- und 134 pm Doppelbindung) und liefert beim Hydrieren deutlich weniger Energie als berechnet.</p>
<ul>
<li><strong>Mesomeriemodell:</strong> Keine der beiden klassischen <em>Kekulé-Grenzstrukturformeln</em> existiert allein; der reale Zustand ist ein <strong>Mesomeriehybrid</strong> (Symbol: ↔). Achtung: Das Molekül schwingt nicht zwischen den Grenzformeln hin und her, vielmehr beschreibt jede Grenzformel nur eine unvollkommene Näherung der delokalisierten Ladungs- und Elektronenverteilung.</li>
<li><strong>Erweitertes Orbitalmodell:</strong> Alle sechs sp²-hybridisierten C-Atome bilden ein ebenes σ-Gerüst (120°); die sechs senkrecht stehenden p<sub>z</sub>-Orbitale überlappen ringförmig ober- und unterhalb der Ebene zu einem durchgehenden, delokalisierten <strong>π-Elektronensextett</strong>.</li>
<li><strong>Hückel-Regel &amp; Stabilität:</strong> Ebene, durchgehend konjugierte Ringsysteme sind besonders aromatisch stabilisiert, wenn sie <strong>4n + 2</strong> delokalisierte π-Elektronen besitzen (z. B. 6 bei Benzol, n = 1). Die Stabilisierung misst man als <strong>Mesomerieenergie</strong> aus der Differenz von berechneter und gemessener Hydrierungsenthalpie.</li>
</ul>
<div class="example"><strong>Beispiel</strong><p>Die Hydrierung von Cyclohexen (1 isolierte C=C-Bindung) setzt 120 kJ/mol frei (Δ<sub>hyd</sub>H = −120 kJ/mol). Für hypothetisches „Cyclohexa-1,3,5-trien“ erwartet man 3 · (−120) = −360 kJ/mol. Real misst man bei Benzol nur −208 kJ/mol: Benzol ist um |−360 − (−208)| = 152 kJ/mol energieärmer – das ist seine Mesomerieenergie.</p></div>
<div class="merke">Mesomere Grenzstrukturen sind Papiermodelle derselben Elektronenwolke – keine Gleichgewichtsreaktion! Im Benzol sind 6 π-Elektronen über 6 sp²-C-Atome delokalisiert (152 kJ/mol Mesomerieenergie).</div>`,
      diagram: triDiagram("Vom Kekulé-Bild zum delokalisierten Aromaten", [
        ["Befund", "Gleiche Abstände", "Alle 6 C–C-Bindungen messen 139 pm (statt abwechselnd 134/154).", "ring", "139 pm überall", "sp²-Planarität"],
        ["Mesomerie ↔", "Modellgrenze", "Grenzformeln stellen statische Schnitte derselben Elektronendichte dar.", "orbital", "Kekulé I ↔ II", "kein Gleichgewicht"],
        ["Energetik", "Mesomerieenergie", "Delokalisierung senkt die Enthalpie um rund 152 kJ/mol ab.", "energy-step", "3 × −120 = −360", "real: −208 kJ"],
      ]),
      rule: "Aromaten sind eben, zyklisch konjugiert und erfüllen die Hückel-Regel (4n + 2 π-Elektronen); Delokalisierung bewirkt identische Bindungslängen und hohe Mesomerieenergie.",
      terms: [
        ["Mesomerieenergie", "|ΔhydH(hypothetisch) − ΔhydH(gemessen)| ≈ 152 kJ/mol", "energetische Stabilisierung durch Delokalisierung"],
        ["Hückel-Regel", "4n + 2 π-Elektronen im ebenen konjugierten Ring", "z. B. 2, 6, 10, 14 π-Elektronen"],
      ],
      quiz: [
        "Welcher häufige Irrtum steckt hinter der Vorstellung, die beiden Kekulé-Grenzformeln von Benzol klappen ständig schnell hin und her?",
        "Zwischen Grenzformeln herrscht kein Gleichgewicht (⇄): Die Grenzformeln sind bloße Zeichengerüste für einen einzigen, dauerhaft symmetrischen Elektronenzustand (↔).",
        "Weil nur Benzol bei 0 °C einfriert.",
        "Weil π-Elektronen in σ-Bindungen umgewandelt werden.",
        "Ein Reaktionspfeil (⇄) bedeutet einen Stoffwechsel zwischen Isomeren; der Mesomeriepfeil (↔) verknüpft Papiermodelle ein und desselben Moleküls.",
      ],
      lab: makeLab("aromaten-benzol-mesomerie"),
      exercises: [
        mesomerieEnergieGen,
        cases(
          "c12-aromaten-cases",
          [
            cc("Warum bildet Cyclooctatetraen (C₈H₈, 8 π-Elektronen) kein ebenes, aromatisches System, sondern eine wannenförmige Struktur mit abwechselnden C–C- und C=C-Bindungen?", "8 π-Elektronen verletzen die Hückel-Regel (4n + 2), sodass ein ebenes System destabilisierend (antiaromatisch) wäre.", ["Weil acht C-Atome keinen Ring schließen können.", "Weil Cyclooctatetraen nur σ-Bindungen enthält."], "Nur 4n + 2 π-Elektronen füllen alle bindenden Ring-MOs paarweise ohne ungepaarte Elektronen.", "Prüfe, ob 8 die Form 4n + 2 hat."),
            cc("Wie erkennst du zwischen zwei denkbaren mesomeren Grenzstrukturen die energetisch wahrscheinlichere Hauptstruktur?", "Sie hat möglichst viele volle Oktette, möglichst wenige und geringe Formalladungen sowie negative Ladungen am elektronegativeren Atom.", ["Sie hat die meisten getrennten Vierfach-Ladungen.", "Sie verletzt bewusst die Oktettregel am Kohlenstoff."], "Ladungstrennung kostet Energie; Oktettvollständigkeit und elektronegativitätsgerechte Ladung stabilisieren.", "Nach welchen Kriterien bewertet man Grenzformeln?"),
          ],
          [
            cc("Das Cyclopentadienid-Anion (C₅H₅⁻) besitzt einen Fünfring mit einer negativen Ladung und vier Doppelbindungs-π-Elektronen. Warum ist es erstaunlich stabil?", "Die beiden freien Elektronen der negativen Ladung beteiligen sich am Ring-π-System → insgesamt 6 π-Elektronen (Hückel-Aromat).", ["Weil fünf C-Atome immer ein Gas sind.", "Weil das Anion sofort mit H₂O₂ reagiert."], "Bei sp²-Hybridisierung des fünften C-Atoms stehen 4 + 2 = 6 π-Elektronen zur Delokalisierung bereit.", "Zähle die π-Elektronen des Rings inklusive des freien Paars."),
            cc("Warum zeigt eine Röntgenstrukturanalyse von Benzol exakt sechs gleiche C–C-Abstände von 139 pm statt drei langer und drei kurzer?", "Die 6 π-Elektronen sind völlig gleichmäßig über alle sechs Bindungen verteilt (effektive Bindungsordnung 1,5 überall).", ["Weil die Röntgenstrahlung drei Bindungen unsichtbar macht.", "Weil die Doppelbindungen jede Picosekunde die Plätze tauschen."], "Eine symmetrische Bindungsordnung von 1,5 liegt exakt zwischen C–C (154 pm) und C=C (134 pm).", "Welche effektive Bindungsordnung hat jede C–C-Bindung im Ring?"),
          ],
        ),
      ],
    }),

    lesson("kohlenwasserstoffe", 7, {
      id: "induktive-mesomere-effekte",
      title: "Induktive und mesomere Effekte: Acidität, Basizität und Dirigierung (eA)",
      subtitle: "+I/−I-Effekt · +M/−M-Effekt · Ladungsstabilisierung · ortho/para vs. meta",
      bindings: B_EA,
      why: "Warum ist Trichloressigsäure über zehntausendmal stärker als Essigsäure, und Anilin rund eine Million Mal schwächer basisch als Cyclohexylamin? Elektronenschiebende und -ziehende Effekte erklären Reaktivität und Säure-Base-Stärke zugleich.",
      html: `<p>Substituenten verändern die Elektronendichte im benachbarten Kohlenstoffgerüst oder am aromatischen Ring über zwei Mechanismen:</p>
<ul>
<li><strong>Induktive Effekte (+I / −I entlang der σ-Bindungen):</strong> Elektronegative Gruppen (z. B. –Cl, –F, –NO₂) ziehen Bindungselektronen an (<strong>−I-Effekt</strong>). Alkylgruppen (z. B. –CH₃, –C₂H₅) wirken im Vergleich zu Wasserstoff schwach elektronenschiebend (<strong>+I-Effekt</strong>).</li>
<li><strong>Mesomere Effekte (+M / −M über das π-System):</strong> Gruppen mit einem freien Elektronenpaar am direkt gebundenen Atom (z. B. –OH, –NH₂, –OCH₃, –Cl) können Elektronendichte in einen konjugierten Ring hineindrücken (<strong>+M-Effekt</strong>). Gruppen mit elektronegativ gebundenem π-Akzeptor (z. B. –NO₂, –CHO, –CN, –COOH) ziehen π-Elektronendichte heraus (<strong>−M-Effekt</strong>).</li>
</ul>
<p><strong>Acidität und Basizität vergleichen:</strong></p>
<ul>
<li><strong>Säurestärke steigt</strong>, wenn die negative Ladung der konjugierten Base (Anion) nach Deprotonierung durch mesomere Delokalisierung (z. B. Phenolat-Ion, obwohl –OH am Aromaten ein +M-Substituent ist: Ethanol pK<sub>S</sub> ≈ 16 &gt; Phenol pK<sub>S</sub> ≈ 10) oder durch zusätzliche elektronenziehende −I-/−M-Substituenten stabilisiert wird (z. B. Essigsäure pK<sub>S</sub> = 4,76 &gt; Chloressigsäure pK<sub>S</sub> = 2,86 durch −I-Effekt des Cl-Atoms).</li>
<li><strong>Basenstärke steigt</strong>, wenn das freie Elektronenpaar gut verfügbar ist (+I-Effekt verstärkt, z. B. Ethylamin &gt; Ammoniak), und <strong>sinkt</strong> stark, wenn es per +M-Effekt in den Ring wegdelokalisiert wird (Anilin deutlich schwächer basisch als Cyclohexylamin).</li>
</ul>
<p>Am Aromaten steuern Erstsubstituenten die <strong>Zweitsubstitution</strong>: Elektronenschiebende <strong>+I/+M-Gruppen</strong> aktivieren den Ring und dirigieren überwiegend in <strong>ortho- und para-Stellung</strong>; stark ziehende <strong>−I/−M-Gruppen</strong> desaktivieren ihn und lenken in <strong>meta-Stellung</strong>. Halogene bilden eine Ausnahme: −I desaktiviert den Ring insgesamt, ihr +M-Effekt dirigiert dennoch ortho/para.</p>
<div class="example"><strong>Beispiel</strong><p>Phenol (pK<sub>S</sub> ≈ 10) gibt sein Proton millionenfach leichter ab als Cyclohexanol (pK<sub>S</sub> ≈ 16), weil die negative Ladung des Phenolat-Ions über vier Grenzstrukturen in die ortho- und para-Positionen des Benzolrings delokalisiert wird. Umgekehrt verliert Anilin genau durch diese Delokalisierung des N-Elektronenpaars an Basizität.</p></div>
<div class="merke">Anionstabilisierung (durch mesomere Ladungsdelokalisierung im Anion oder −I-/−M-Substituenten) erhöht die Säurestärke; Delokalisierung eines freien Elektronenpaars in einen Ring senkt die Basenstärke. +I/+M dirigieren ortho/para, −M (z. B. –NO₂) meta.</div>`,
      diagram: triDiagram("I- und M-Effekte auf Säuren, Basen und Ringe", [
        ["Induktiv (σ)", "+I vs. −I-Effekt", "Alkylschiebung (+I) vs. elektronegativer Zug (−I, z. B. Cl).", "arrow-down", "Cl–CH₂–COOH", "stärker sauer"],
        ["Mesomer (π)", "+M vs. −M-Effekt", "Delokalisierung verändert Säure-/Basenstärke und Grenzformeln.", "ring", "Phenolat: 4 Formeln", "Ladung verteilt"],
        ["Zweitangriff", "ortho/para vs. meta", "+I/+M dirigiert ortho/para; −M lenkt nach meta.", "bars", "–OH, –CH₃ → o/p", "–NO₂, –CHO → m"],
      ]),
      rule: "Mesomere Delokalisierung im Anion sowie −I-/−M-Substituenten stabilisieren konjugierte Basen (höhere Acidität); Delokalisierung des freien Elektronenpaars senkt die Basizität. +I/+M dirigieren ortho/para, −M dirigiert meta.",
      terms: [
        ["+I / −I-Effekt", "Elektronen schiebend/ziehend entlang σ-Bindungen", "klingt nach wenigen Bindungen stark ab"],
        ["+M / −M-Effekt", "Elektronenliefernd/-ziehend über π-Konjugation", "wirkt in ortho- und para-Position besonders stark"],
      ],
      quiz: [
        "Warum ist Trichloressigsäure (Cl₃C–COOH, pK_S ≈ 0,7) eine viel stärkere Säure als Essigsäure (CH₃–COOH, pK_S ≈ 4,8)?",
        "Die drei stark elektronegativen Chloratome ziehen Elektronendichte ab (−I-Effekt), schwächen die O–H-Bindung und stabilisieren die negative Ladung im Carboxylat-Ion.",
        "Weil drei Chloratome einen extrem starken +I-Effekt ausüben.",
        "Weil das Chloratom selbst ein H⁺-Ion als Salzsäure abspaltet.",
        "Elektronenentzug verteilt die negative Ladung des Anions über das gesamte Gerüst – das schwächt seine Rückanziehung für H⁺.",
      ],
      lab: makeLab("induktive-mesomere-effekte"),
      exercises: [
        cases(
          "c12-im-1",
          [
            cc("Warum reagiert Phenol mit verdünnter Natronlauge zu Natriumphenolat, Ethanol jedoch nicht?", "Im Phenolat-Ion stabilisiert der Ring die negative Ladung über mehrere mesomere Grenzstrukturen, sodass Phenol deutlich saurer ist.", ["Weil Ethanol zwei C-Atome besitzt.", "Weil Natronlauge Ethanol oxidiert."], "Beim Ethanolat-Ion bleibt die negative Ladung lokal auf dem O-Atom sitzen und wird durch den +I-Ethylrest sogar noch destabilisiert.", "Vergleiche Ethoxid und Phenolat bezüglich Delokalisierung."),
            cc("Weshalb ist Anilin (C₆H₅–NH₂) eine viel schwächere Base als Ammoniak oder Cyclohexylamin?", "Das freie Elektronenpaar des Stickstoffs delokalisiert (+M-Effekt) teilweise in den Benzolring und steht Protonen schlechter zur Verfügung.", ["Weil der Benzolring ein +I-Rest ist.", "Weil Anilin zwei Stickstoffatome besitzt."], "Protonierung am Stickstoff würde die vorteilhafte π-Delokalisierung zum Ring unterbrechen.", "Was passiert mit dem freien Elektronenpaar am Stickstoff im Anilin?"),
          ],
          [
            cc("Ordne Essigsäure, Monochloressigsäure und 2-Methylpropansäure nach steigender Säurestärke.", "2-Methylpropansäure (+I) < Essigsäure < Monochloressigsäure (−I).", ["Monochloressigsäure < Essigsäure < 2-Methylpropansäure.", "Essigsäure < Monochloressigsäure < 2-Methylpropansäure."], "Ein zusätzlicher +I-Rest schiebt Elektronendichte zum Carboxylat und senkt die Acidität, ein −I-Chloratom zieht ab und erhöht sie.", "Wende +I (destabilisiert Anion) und −I (stabilisiert Anion) an."),
            cc("Welche Zweitsubstitutions-Produkte entstehen bevorzugt bei der Nitrierung von Toluol (Methylbenzol) bzw. Nitrobenzol?", "Bei Toluol (+I) entstehen 2- und 4-Nitrotoluol (ortho/para), bei Nitrobenzol (−I/−M) entsteht hauptsächlich 1,3-Dinitrobenzol (meta).", ["Bei beiden ausschließlich ortho-Produkt.", "Bei Toluol meta, bei Nitrobenzol para."], "Im Toluol wird der ortho/para-σ-Komplex durch den +I-Effekt der CH₃-Gruppe stabilisiert; Nitro zieht Elektronen gerade aus ortho/para ab.", "Welche Positionen stabilisiert der Erstsubstituent im σ-Komplex?"),
          ],
        ),
        cases(
          "c12-im-2",
          [
            cc("Worauf beruht die +M-Wirkung einer Hydroxylgruppe (–OH) am Benzolring?", "Ein freies Elektronenpaar des Sauerstoffatoms überlappt mit dem π-System des Rings und erhöht dort die Elektronendichte.", ["Darauf, dass Sauerstoff weniger elektronegativ als Kohlenstoff ist.", "Auf einer sp³-Hybridisierung des Benzolrings."], "Obwohl O einen −I-Effekt besitzt, überwiegt die elektronenschiebende Konjugation (+M) am Aromaten.", "Was liefert Sauerstoff in den Ring hinein?"),
            cc("Welche beiden Positionen im σ-Komplex spüren den mesomeren Einfluss eines Substituenten unmittelbar?", "Die ortho- und die para-Position.", ["Ausschließlich die meta-Position.", "Nur das ipso-C-Atom selbst."], "Beim Durchzeichnen der mesomeren Grenzformeln wandert die positive oder negative Ladung nur auf die ortho- und para-C-Atome.", "Zeichne im Kopf die Ringladungen ausgehend vom Substituenten."),
          ],
          [
            cc("Warum reagiert Chlorbenzol langsamer in einer weiteren elektrophilen Substitution als Benzol, liefert aber dennoch vor allem o- und p-Dichlorbenzol?", "Der starke −I-Effekt von Chlor senkt die Gesamt-Elektronendichte (Desaktivierung), doch im Übergangszustand stabilisiert das +M-Elektronenpaar gezielt den ortho/para-σ-Komplex.", ["Weil Chlor +I und −M ausübt.", "Weil Chlorbenzol meta-ständig ein freies p-Orbital bildet."], "Reaktivität (Geschwindigkeit) wird vom −I-Zug bestimmt, die Orientierung (Regioselektivität) von der +M-Stabilisierung der Grenzstruktur.", "Trenne Gesamtelektronendichte (−I) von Grenzformelstabilisierung (+M)."),
            cc("Zwischen welchen beiden mesomeren Grenzstrukturen einer Carbonsäure vs. ihres Carboxylat-Anions liegt der Grund für die Stabilität des Anions?", "Im Carboxylat-Ion existieren zwei energiegleiche Grenzformeln ohne Ladungstrennung (je eine halbe negative Ladung pro O-Atom); in der neutralen Säure erfordert Mesomerie Ladungstrennung.", ["Die neutrale Säure hat drei gleichwertige Grenzformeln, das Anion keine.", "Im Anion trägt der Kohlenstoff eine Doppelladung."], "Äquivalente mesomere Grenzformeln ohne zusätzliche Ladungstrennung liefern maximale Stabilisierung.", "Vergleiche Ladungstrennung vor und nach Deprotonierung."),
          ],
        ),
      ],
    }),

    lesson("kohlenwasserstoffe", 8, {
      id: "elektrophile-aromatische-substitution",
      title: "Elektrophile aromatische Substitution (S_EAr) und SSS/KKK (eA)",
      subtitle: "Katalysator-Aktivierung · π- und σ-Komplex · Rearomatisierung · Seitenkette vs. Kern",
      bindings: B_EA,
      why: "Warum greift Brom einen Aromaten nur mit Eisentribromid am Ring an, bei Licht und Hitze aber plötzlich eine Alkyl-Seitenkette? Das Zusammenspiel aus S_EAr und S_R löst das Rätsel.",
      html: `<p>Weil das delokalisierte π-System des Benzols besonders stabil ist, reicht gewöhnliches Br₂ für eine Reaktion nicht aus, und eine normale Addition würde die teure Mesomerieenergie vernichten. Stattdessen läuft eine <strong>elektrophile aromatische Substitution (S<sub>E</sub>Ar)</strong> in vier Schritten ab:</p>
<ol>
<li><strong>Erzeugung eines starken Elektrophils:</strong> Die Lewis-Säure FeBr₃ (Katalysator) polarisiert Br₂ stark zu einem Br⁺-Donor (Br<sup>δ+</sup>–Br–FeBr₃<sup>δ−</sup>).</li>
<li><strong>π-Komplex:</strong> Lockere Anlagerung des polarisierten Elektrophils an das Ring-π-System.</li>
<li><strong>σ-Komplex (Wheland-Zwischenstufe):</strong> Das Br⁺-Elektrophil bildet eine C–Br-Bindung; das sp³-C-Atom unterbricht vorübergehend die Aromatizität, die positive Ladung wird jedoch über 3 Grenzformeln stabilisiert.</li>
<li><strong>Rearomatisierung (Eliminierung statt Addition!):</strong> Anstatt dass Br⁻ addiert, wird vom selben C-Atom ein Proton (H⁺) unter HBr-Abspaltung eliminiert – die energiereiche Aromatizität kehrt vollständig zurück und FeBr₃ wird regeneriert.</li>
</ol>
<p>Trägt der Ring eine Seitenkette (z. B. Toluol), steuern die Reaktionsbedingungen nach der Merkregel <strong>KKK vs. SSS</strong> den Angriffsort:</p>
<ul>
<li><strong>KKK (Kälte, Katalysator FeBr₃ → Kern):</strong> Elektrophile Substitution <strong>S<sub>E</sub>Ar</strong> liefert Bromtoluole (ortho/para).</li>
<li><strong>SSS (Siedehitze, Sonnenlicht/UV → Seitenkette):</strong> Radikalische Substitution <strong>S<sub>R</sub></strong> greift die Methylgruppe an und bildet über das mesomeriestabilisierte Benzylradikal vorwiegend Benzylbromid.</li>
</ul>
<div class="example"><strong>Beispiel</strong><p>Toluol + Br₂ im Dunkeln bei Raumtemperatur mit Eisenspänen (bildet FeBr₃): KKK greift – es entstehen 2- und 4-Bromtoluol + HBr. Toluol + Br₂ siedend unter UV-Lampe ohne Eisen: SSS greift – die CH₃-Gruppe reagiert zu (Brommethyl)benzol + HBr.</p></div>
<div class="merke">S_EAr erhält durch abschließende H⁺-Abspaltung das aromatische π-Sextett. Bei Alkylbenzolen gilt: KKK = Kern (S_EAr), SSS = Seitenkette (S_R).</div>`,
      diagram: triDiagram("Weg der S_EAr und Bedingungssteuerung", [
        ["Aktivierung", "Lewis-Säure FeBr₃", "Polarisiert Br₂ zu einem starken Elektrophil für den stabilen Ring.", "arrow-down", "Br₂ + FeBr₃", "→ Br⁺[FeBr₄]⁻"],
        ["Zwischenstufe", "σ-Komplex (Wheland)", "Aromatizität kurz aufgehoben; danach rettet −H⁺ das π-Sextett.", "energy-step", "kein Br⁻-Angriff", "→ −H⁺ Aromat"],
        ["Regio-Schalter", "KKK vs. SSS", "Katalysator/Kälte → Ring; Licht/Hitze → Alkylseitenkette.", "bars", "KKK: S_EAr (Kern)", "SSS: S_R (Kette)"],
      ]),
      rule: "S_EAr verläuft über Aktivierung, π-Komplex, σ-Komplex und Protonenabspaltung zur Rearomatisierung. Toluol reagiert nach KKK im Kern (S_EAr) und nach SSS in der Seitenkette (S_R).",
      terms: [
        ["σ-Komplex", "Mesomeriestabilisiertes Carbenium-Ion am Ring (sp³-C)", "entscheidend für Aktivierungsenergie und Orientierung"],
        ["KKK vs. SSS", "Kälte/Katalysator/Kern vs. Siedehitze/Sonnenlicht/Seitenkette", "trennt S_EAr von S_R bei Alkylaromaten"],
      ],
      quiz: [
        "Warum reagiert der kationische σ-Komplex im letzten Schritt von Benzol + Br₂/FeBr₃ nicht mit einem Bromid-Ion durch Addition weiter, sondern spaltet H⁺ ab?",
        "Durch Abspaltung des Protons wird das energetisch extrem günstige aromatische π-Sextett (ca. 152 kJ/mol Mesomerieenergie) zurückgewonnen.",
        "Weil Bromid-Ionen überhaupt keine Bindungen zu Kohlenstoff bilden können.",
        "Weil H⁺ viel schwerer ist als Br⁺.",
        "Eine Addition zum Dibromcyclohexadien würde die gesamte Mesomerieenergie endotherm einbüßen; H⁺-Eliminierung rettet die Aromatizität.",
      ],
      lab: makeLab("elektrophile-aromatische-substitution"),
      exercises: [
        cases(
          "c12-sear-1",
          [
            cc("Welche Aufgabe hat Eisentribromid (FeBr₃) bei der Bromierung von Benzol?", "Es polarisiert Br₂ als Lewis-Säure so stark, dass das Elektrophil überhaupt den stabilen Aromaten angreifen kann – und wird am Schluss zurückgebildet.", ["Es dient als Reduktionsmittel für Benzol.", "Es spaltet Benzol in Ethan-Radikale."], "FeBr₃ wirkt als echter Katalysator über das intermediäre [FeBr₄]⁻-Ion.", "Warum braucht Benzol einen Katalysator, Ethen aber nicht?"),
            cc("Welche Produkte erwartest du bei der Umsetzung von Ethylbenzol mit Chlor unter starkem UV-Licht bei Siedetemperatur ohne Katalysator (SSS)?", "Chlorierung in der Seitenkette zu 1-Chlorethylbenzol (und weiteren Seitenketten-Produkten) durch radikalische Substitution.", ["Reine Kernsubstitution an Position 4.", "Gar keine Reaktion."], "Siedehitze + Strahlung spalten Cl₂ homolytisch; besonders stabil ist das Benzyl-artige Radikal neben dem Ring.", "Prüfe SSS gegen KKK."),
          ],
          [
            cc("Warum reagiert bei SSS-Bedingungen an Ethylbenzol (C₆H₅–CH₂–CH₃) fast ausschließlich die CH₂-Position statt der endständigen CH₃-Gruppe?", "Das an der ringnächsten CH₂-Gruppe entstehende Radikal wird durch den benachbarten Benzolring mesomeriestabilisiert.", ["Weil CH₃ keine C–H-Bindungen besitzt.", "Weil der Ring ein starker Katalysator für primäre Radikale ist."], "Benzylische Radikale verteilen das ungepaarte Elektron über die ortho- und para-Atome des Rings.", "Welches Radikal liegt energetisch tiefer: das innere benzylische oder das äußere primäre?"),
            cc("Bei der Nitrierung von Benzol setzt man „Nitriersäure“ (konz. HNO₃ + konz. H₂SO₄) ein. Warum genügt reine Salpetersäure kaum?", "Die stärkere Schwefelsäure protoniert HNO₃ und setzt das hochreaktive Elektrophil Nitryl-Kation (NO₂⁺) frei.", ["Schwefelsäure löst Nitrat zu Ammoniak auf.", "Schwefelsäure kühlt das Gemisch auf −50 °C."], "Ohne Bildung von NO₂⁺ ist Salpetersäure ein zu schwaches Elektrophil für den stabilen Aromaten.", "Welches Kation entsteht aus HNO₃ + 2 H₂SO₄?"),
          ],
        ),
        cases(
          "c12-sear-2",
          [
            cc("Welche Hybridisierung besitzt das angegriffene Kohlenstoffatom im σ-Komplex der S_EAr?", "sp³-Hybridisierung (vier Bindungspartner), bevor es nach H⁺-Abspaltung wieder sp²-hybridisiert vorliegt.", ["sp-Hybridisierung.", "Keine Hybridisierung mehr."], "Während H und Br gleichzeitig am selben C-Atom hängen, bildet es vorübergehend eine tetraedrische sp³-Struktur.", "Wie viele Bindungspartner hat das angegriffene C-Atom im σ-Komplex?"),
            cc("Wie verhält sich der Bromwasser-Test bei Benzol ohne Eisenkatalysator im Reagenzglas?", "Benzol entfärbt Bromwasser im Dunkeln nicht (im Gegensatz zu Alkenen wie Cyclohexen).", ["Sofortige Explosion.", "Unmittelbare Entfärbung innerhalb einer Sekunde."], "Ohne Katalysator reicht die Elektrophilie von gelöstem Brom für den Aromaten nicht aus.", "Unterscheide Cyclohexen von Benzol."),
          ],
          [
            cc("Wie unterscheiden sich die Energieprofile einer einstufigen Reaktion von dem zweistufigen Verlauf der S_EAr?", "Das Profil der S_EAr besitzt zwei Übergangszustände (Aktivierungsberge) und ein lokales Energieminimum dazwischen, das dem σ-Komplex entspricht.", ["Es hat überhaupt keinen Übergangszustand.", "Die Produkte liegen immer höher als der Übergangszustand."], "Jede reale Zwischenstufe (hier der σ-Komplex) liegt in einem Tal zwischen zwei Aktivierungsbergen.", "Wo liegt eine isolierbare oder fassbare Zwischenstufe im Energiediagramm?"),
            cc("Ein Schüler mischt Phenol mit verdünntem Bromwasser und beobachtet sofort ohne Katalysator eine weiße Fällung von 2,4,6-Tribromphenol. Warum braucht Phenol hier kein FeBr₃?", "Der starke +M-Effekt der –OH-Gruppe erhöht die Elektronendichte in den beiden ortho- und der para-Position so enorm, dass unaktiviertes Br₂ direkt angreift.", ["Weil Phenol ein Alkan ist.", "Weil in Wasser immer Fe³⁺ vorliegt."], "Aktivierende +M-Substituenten beschleunigen S_EAr um viele Größenordnungen.", "Vergleiche die Elektronendichte im Ring von Phenol und Benzol."),
          ],
        ),
      ],
    }),

    lesson("kohlenwasserstoffe", 9, {
      id: "nukleophile-substitution-aromaten",
      title: "Nukleophile Substitution (S_N1 / S_N2) und Aromaten im Alltag (eA)",
      subtitle: "Nukleophil (Donator) vs. Elektrophil (Akzeptor) · Halogenaromaten · Gesundheit & Industrie",
      bindings: B_EA,
      why: "Polystyrol, Aspirin, Vanillin oder krebserregendes Benzol: Aromaten durchziehen Medizin und Werkstoffe, und Halogenalkane tauschen ihre Substituenten ganz anders als Aromaten – über ein Nukleophil als Elektronenpaardonator.",
      html: `<p>Bei der <strong>nukleophilen Substitution (S<sub>N</sub>)</strong> greift ein elektronenreiches Teilchen mit freiem Elektronenpaar (<strong>Nukleophil</strong> = Elektronenpaardonator, z. B. OH⁻, CN⁻, NH₃) ein positiv polarisiertes C-Atom eines Moleküls (<strong>Elektrophil</strong> = Elektronenpaarakzeptor, z. B. C<sup>δ+</sup>–Br<sup>δ−</sup>) an und verdrängt die Abgangsgruppe:</p>
<ul>
<li><strong>S<sub>N</sub>2-Mechanismus (bimolekular, einstufig):</strong> Bevorzugt bei primären Halogenalkanen. Das Nukleophil greift exakt von der Rückseite an; Bindungsknüpfung und Bindungsbruch laufen gleichzeitig über einen fünfbindigen Übergangszustand ab (<em>Walden-Umkehr</em>; Geschwindigkeit hängt von beiden Konzentrationen ab: v = k · c(Substrat) · c(Nukleophil)).</li>
<li><strong>S<sub>N</sub>1-Mechanismus (monomolekular, zweistufig):</strong> Bevorzugt bei tertiären Halogenalkanen. Langsamer, geschwindigkeitsbestimmender Schritt ist das Abspalten der Abgangsgruppe zum ebenen, stabilisierten <strong>tertiären Carbenium-Ion</strong> (v = k · c(Substrat)), erst dann addiert das Nukleophil rasch von beiden Seiten (Racemisierung).</li>
</ul>
<p>Bei <strong>Halogenaromaten</strong> (z. B. Chlorbenzol) bleibt ein normaler S<sub>N</sub>-Angriff bei milden Bedingungen aus: Zum einen schirmt die negative π-Wolke das Nukleophil ab, zum anderen verstärkt der +M-Effekt die C–Cl-Bindung partiell. Erst drastische Bedingungen oder stark elektronenziehende Gruppen (–NO₂ in o/p-Stellung) ermöglichen Reaktionen.</p>
<p><strong>Aromaten in Industrie, Alltag und Gesundheit:</strong> Reines <strong>Benzol</strong> ist giftig, knochenmarksschädigend und krebserregend (daher in Schullaboren und Kraftstoffen streng begrenzt). <strong>Styrol</strong> dient als wichtiges Monomer für Polystyrol, während substituierte Derivate wie <strong>Benzoesäure (E 210)</strong> als Konservierungsmittel, <strong>Vanillin</strong> oder <strong>Acetylsalicylsäure</strong> medizinisch und lebensmittelchemisch breit genutzt werden – Strukturdetails ändern die Toxizität radikal.</p>
<div class="example"><strong>Beispiel</strong><p>1-Brombutan (primär, räumlich offen) reagiert mit OH⁻ einstufig per S<sub>N</sub>2 zu Butan-1-ol. 2-Brom-2-methylpropan (tertiär, sterisch abgeschirmt) spaltet dagegen zuerst Br⁻ ab und reagiert per S<sub>N</sub>1 über das planare Carbenium-Ion (CH₃)₃C⁺. Chlorbenzol reagiert mit verdünnter NaOH bei 20 °C gar nicht.</p></div>
<div class="merke">Nukleophile Substitution ist eine Donator-Akzeptor-Reaktion (Nukleophil → Cδ⁺): primär bevorzugt S_N2 (einstufig), tertiär bevorzugt S_N1 (zweistufig über Carbenium-Ion). Substitution verändert die Toxizität von Aromaten massiv.</div>`,
      diagram: triDiagram("S_N2, S_N1 und aromatische Werkstoffe", [
        ["S_N2 (primär)", "Einstufiger Rückseitenangriff", "Gleichzeitiges Drücken und Verdrängen über Übergangszustand.", "energy-step", "v ~ c(RX)·c(Nu)", "Walden-Umkehr"],
        ["S_N1 (tertiär)", "Zweistufig über Carbenium", "Langsame Dissoziation bestimmt das Tempo allein.", "curve-up", "v = k · c(R-X)", "planares C⁺"],
        ["Aromaten-Check", "Nutzen vs. Risiko", "Benzol krebserregend; Benzoesäure/Polystyrol breit im Alltag.", "bars", "Benzol: karzinogen", "Derivate: gezielt nutzbar"],
      ]),
      rule: "S_N = Nukleophil (Elektronenpaardonator) verdrängt Abgangsgruppe am Cδ⁺ (Akzeptor): primär per einstufigem S_N2, tertiär per zweistufigem S_N1 über das Carbenium-Ion.",
      terms: [
        ["Nukleophil vs. Elektrophil", "Elektronenpaardonator vs. Elektronenpaarakzeptor", "Analog zu Lewis-Base und Lewis-Säure"],
        ["S_N2 vs. S_N1", "Bimolekular/einstufig vs. monomolekular/zweistufig", "gesteuert über sterische Hinderung & C⁺-Stabilität"],
      ],
      quiz: [
        "Wovon hängt die Reaktionsgeschwindigkeit einer reinen S_N1-Reaktion von tert-Butylbromid mit Wasser ab?",
        "Nur von der Konzentration des Halogenalkans, weil die geschwindigkeitsbestimmende Abspaltung des Bromid-Ions zum Carbenium-Ion ohne Beteiligung des Nukleophils erfolgt.",
        "Sowohl quadratisch von der Wasserkonzentration als auch der Temperatur.",
        "Gar nicht von der Substratkonzentration.",
        "S_N1 = monomolekular im langsamen ersten Schritt (v = k · c(Substrat)); die Reaktion des Nukleophils folgt danach sehr schnell.",
      ],
      lab: makeLab("nukleophile-substitution-aromaten"),
      exercises: [
        cases(
          "c12-sn-1",
          [
            cc("Warum reagiert Chlorbenzol bei 25 °C mit Natronlauge praktisch nicht nukleophil, während Benzylchlorid (C₆H₅–CH₂–Cl) rasch reagiert?", "In Chlorbenzol schirmt die π-Elektronenwolke des Rings das ankommende Nukleophil ab und das Cl-Atom ist über seinen +M-Effekt partiell doppelbindungsartig fest gebunden.", ["Weil Benzylchlorid ein reines Alkan ist.", "Weil Chlorbenzol keinen Kohlenstoff enthält."], "Erst eine –CH₂–Brücke trennt das Halogen vom Ring und stabilisiert sogar ein intermediäres Carbenium-Ion.", "Wo greift OH⁻ bei beiden Molekülen an – direkt am sp²-Ring oder am sp³-CH₂?"),
            cc("Welche Funktion übernimmt das Hydroxid-Ion OH⁻ bei der Synthese von Ethanol aus Bromethan?", "Es agiert als Elektronenpaardonator (Nukleophil) und greift das positiv polarisierte C-Atom (Elektrophil) an.", ["Es nimmt Elektronen auf und reduziert Bromid zu elementarem Brom.", "Es wirkt als Lichtkatalysator für eine Radikalspaltung."], "Jede nukleophile Substitution folgt dem Donator-Akzeptor-Konzept zwischen freiem Elektronenpaar und positiviertem C-Atom.", "Wer spendet das bindende Elektronenpaar?"),
          ],
          [
            cc("Ein optisch reines, chirales sekundäres/primäres Substrat zeigt nach S_N2-Umsetzung eine exakt umgekehrte räumliche Konfiguration (Walden-Umkehr). Warum tritt dies bei S_N1 nicht rein auf?", "Bei S_N1 durchläuft das Substrat ein ebenes (sp²-hybridisiertes) Carbenium-Ion, das das Nukleophil von beiden Seiten gleich wahrscheinlich angreift (Racemisierung).", ["Bei S_N1 findet gar keine Bindungsspaltung statt.", "Das S_N1-Produkt bleibt stets als reines Einzel-Enantiomer erhalten."], "Planare Carbenium-Ionen haben keine bevorzugte Vorder- oder Rückseite mehr.", "Vergleiche Rückseitenangriff vs. planares Intermediat."),
            cc("Verdoppelt man in einem S_N2-Ansatz gleichzeitig die Konzentration von Bromethan und von NaOH, wie verändert sich die Anfangsgeschwindigkeit?", "Sie vervierfacht sich (2 · 2 = 4), weil beide Teilchen am langsamen, einzigen Reaktionsschritt zusammenstoßen.", ["Sie bleibt völlig unverändert.", "Sie verdoppelt sich nur."], "Das S_N2-Zeitgesetz lautet v = k · c(Substrat) · c(Nukleophil).", "Beide Reaktanden erscheinen im Übergangszustand der S_N2-Reaktion."),
          ],
        ),
        cases(
          "c12-sn-2",
          [
            cc("Warum wurde Benzol als Reinigungsmittel und Lösemittel im Schülerlabor und in Farben weitgehend durch weniger toxische Stoffe wie Heptan oder Toluol ersetzt?", "Benzol wird im Körper zu reaktiven Epoxiden metabolisiert, schädigt das Knochenmark und ist eindeutig krebserregend.", ["Weil Benzol bei 5 °C sofort gefriert und nicht mehr verdampft.", "Weil Benzol extrem nach Vanille riecht."], "Im Gegensatz zu Toluol kann der Körper den reinen unsubstituierten Benzolring kaum über eine Seitenkette harmlos abbauen.", "Welche metabolische Schwäche hat unsubstituiertes Benzol gegenüber Toluol?"),
            cc("Wofür wird die einfach substituierte aromatische Verbindung Benzoesäure (und Natriumbenzoat, E 210) legal im Alltag verwendet?", "Als Konservierungsmittel in sauren Lebensmitteln (z. B. Getränken oder Feinkost), da es Mikroorganismen hemmt.", ["Als Treibstoff für Raketen.", "Als starkes Narkosegas in Kliniken."], "Schon eine Carboxylgruppe verändert Löslichkeit, Abbaubarkeit und Giftigkeit im Vergleich zu Benzol dramatisch.", "Welche biologische Wirkung hat E 210?"),
          ],
          [
            cc("Weshalb reagiert ein tertiäres Halogenalkan fast nie nach S_N2, sondern bevorzugt nach S_N1?", "Drei sperrige Alkylgruppen versperren dem Nukleophil den Rückseitenangriff (sterische Hinderung) und stabilisieren zugleich das intermediäre tertiäre Carbenium-Ion durch +I-Effekte.", ["Weil tertiäre C-Atome gar keine Halogene binden können.", "Weil nur primäre Carbenium-Ionen stabil sind."], "Sterische Abschirmung blockiert S_N2, während drei +I-Gruppen S_N1 energetisch erleichtern.", "Bewerte gleichzeitig räumlichen Zugang und Kation-Stabilität."),
            cc("Polystyrol-Verpackungen basieren auf dem Aromaten Styrol (Phenylethen). Welcher Arbeitsschutz-Grundsatz gilt beim Umgang mit dem Monomer Styrol vor der Polymerisation?", "Als flüchtiger Aromat wirkt monomeres Styrol reizend und steht im Verdacht auf Gesundheitsschäden (Absaugung, geschlossene Verarbeitung), im fertigen Polymer sind die Monomere fest eingebunden.", ["Fertiges Polystyrol ist genauso flüchtig und giftig wie Benzolgas.", "Monomeres Styrol ist völlig geruchlos und essbar."], "Industriechemische Bewertung unterscheidet stets das reaktive Monomer von dem verfestigten Polymer und beachtet Restmonomer-Grenzwerte.", "Unterscheide Monomer und Polymer in Exposition und Reaktivität."),
          ],
        ),
      ],
    }),
  ],
};
