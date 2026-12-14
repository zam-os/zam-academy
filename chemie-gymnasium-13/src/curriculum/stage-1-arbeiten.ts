import { makeLab } from "../lab/definitions";
import { triDiagram } from "../lab/diagrams";
import type { Stage } from "../model/types";
import { cases, cc, lesson } from "./helpers";
import { STAGE_ICONS } from "./stage-icons";

const B = { gA: 1, eA: 1 } as const;

export const ARBEITEN: Stage = {
  id: "arbeiten",
  stageNumber: 1,
  title: "Wie Chemikerinnen und Chemiker denken und arbeiten",
  subtitle: "Erkenntnisweg, Messdaten, Fachsprache und Nachhaltigkeitsbewertung",
  icon: "⚗",
  iconSvg: STAGE_ICONS.arbeiten,
  accent: "#0f766e",
  badgeTitle: "Methodik-Profi",
  lehrplanLabel: "C13 LB 1 (gA · eA): Wie Chemikerinnen und Chemiker denken und arbeiten",
  lb: 1,
  lessons: [
    lesson("arbeiten", 1, {
      id: "erkenntnisweg-hypothesen",
      title: "Fragestellung, Hypothese und Versuchsplan",
      subtitle: "Ceteris-paribus-Prinzip · Kontrollansatz · Falsifizierbarkeit",
      bindings: B,
      why: "Nur ein geplanter Versuch mit sauberer Variablenkontrolle erlaubt verlässliche Schlüsse von Beobachtungen auf die Teilchenebene.",
      html: `<p>Am Beginn einer naturwissenschaftlichen Untersuchung steht eine präzise Frage aus dem Alltag oder Labor. Aus bereits bekannten Konzepten wie dem Donator-Akzeptor-Prinzip oder dem Teilchenmodell leitest du eine prüfbare, falsifizierbare <strong>Hypothese</strong> ab.</p>
<p>Bei der Versuchsplanung veränderst du gezielt eine <strong>unabhängige Variable</strong> und misst eine abhängige Zielgröße. Alle übrigen Einflussgrößen bleiben als <strong>Kontrollvariablen</strong> konstant. Ein zusätzlicher Kontrollansatz schließt Störeinflüsse aus und prüft Reproduzierbarkeit und Gültigkeit.</p>
<div class="example"><strong>Beispiel</strong><p>Frage: Beschleunigt Kochsalz das Rosten von Eisen? Unabhängige Variable: NaCl-Konzentration (0 mol/L vs. 0,5 mol/L). Kontrollvariablen: Temperatur (22 °C), Eisendrahtmasse (2,0 g), Luftzutritt und Zeit (48 h).</p></div>
<div class="merke">Eine Hypothese muss grundsätzlich durch Experimente widerlegbar (falsifizierbar) sein; im Versuch variierst du immer nur eine Einflussgröße gezielt.</div>`,
      diagram: triDiagram("Vom Alltagsphänomen zur geprüften Aussage", [
        ["Schritt 1", "Fragestellung", "Aus Beobachtung wird eine theoriegeleitete Vermutung formuliert.", "box", "Beobachtung", "→ Hypothese"],
        ["Schritt 2", "Variablenkontrolle", "Genau eine Größe variieren, Störgrößen konstant halten.", "bars", "Kontrollansatz", "Störgrößen konstant"],
        ["Schritt 3", "Prüfung", "Daten bestätigen oder falsifizieren die Vorhersage.", "arrow-down", "Messreihe", "Bestätigung / Revision"],
      ]),
      rule: "Unabhängige Variable variieren, Kontrollvariablen konstant halten und Hypothesen durch Kontrollansätze prüfbar machen.",
      terms: [
        ["Ceteris-paribus-Prinzip", "Nur eine unabhängige Variable verändern", "übrige Einflussgrößen bleiben konstant"],
        ["Falsifizierbarkeit", "Aussage durch Messung widerlegbar", "Kriterium wissenschaftlicher Aussagen"],
      ],
      quiz: [
        "Wann ist ein Experiment geeignet, eine Hypothese zum Einfluss der Temperatur auf die Reaktionsgeschwindigkeit zu prüfen?",
        "Wenn nur die Temperatur variiert wird, Konzentration, Zerteilungsgrad und Katalysator aber konstant bleiben.",
        "Wenn gleichzeitig Temperatur und Säurekonzentration erhöht werden.",
        "Wenn auf einen Kontrollansatz verzichtet wird, um Zeit zu sparen.",
        "Verändert man mehrere Größen zugleich, lässt sich die beobachtete Wirkung keiner Ursache eindeutig zuordnen.",
      ],
      lab: makeLab("erkenntnisweg-hypothesen"),
      exercises: [
        cases(
          "c13-erkenntnisweg-1",
          [
            cc("Du möchtest prüfen, ob Licht Ascorbinsäure im Orangensaft abbaut.", "Zwei gleiche Glasflaschen bei gleicher Temperatur: eine im Dunkeln, eine im Licht.", ["Eine gekühlte Flasche im Dunkeln und eine warme Flasche am Fenster.", "Nur eine offene Flasche über zwei Tage am Fenster beobachten."], "Nur wenn Temperatur und Luftkontakt gleich bleiben, zeigt der Vergleich den reinen Lichteinfluss.", "Was darf sich zwischen den beiden Ansätzen allein unterscheiden?"),
            cc("Woran erkennst du eine naturwissenschaftlich prüfbare Hypothese?", "Sie macht eine überprüfbare Vorhersage, die durch Messwerte widerlegt werden kann.", ["Sie klingt kompliziert und benutzt viele Fremdwörter.", "Sie behauptet etwas, das prinzipiell nicht messbar ist."], "Wissenschaftliche Aussagen sind intersubjektiv prüfbar und falsifizierbar.", "Überlege, welche Aussage du mit einem Experiment widerlegen könntest."),
          ],
          [
            cc("Zwei Schüler erhitzen jeweils Salzsäure mit Zink, doch Schüler A verwendet Zinkpulver und 20 °C, Schüler B ein Zinkblech und 50 °C. Was lässt sich folgern?", "Kein eindeutiger Schluss über den Einfluss von Temperatur oder Zerteilungsgrad.", ["Die Temperatur allein verdoppelt die Geschwindigkeit.", "Zinkblech reagiert grundsätzlich schneller als Pulver."], "Beide Variablen wurden gleichzeitig geändert; ihre Effekte überlagern sich.", "Prüfe, ob die Ceteris-paribus-Bedingung eingehalten wurde."),
            cc("Warum wiederholt man einen Versuch dreimal unter gleichen Bedingungen?", "Um zufällige Streuungen zu erkennen und die Reproduzierbarkeit zu sichern.", ["Um den systematischen Fehler eines falsch kalibrierten Messgeräts zu beheben.", "Damit die chemische Gleichung sich ändert."], "Wiederholungen decken zufällige Schwankungen auf; gegen systematische Gerätefehler hilft nur Kalibrierung.", "Unterscheide Reproduzierbarkeit von Gerätekalibrierung."),
          ],
        ),
        cases(
          "c13-erkenntnisweg-2",
          [
            cc("Welche Größe ist beim Titrieren mit bekannter NaOH-Maßlösung bis zum Äquivalenzpunkt die gesuchte Zielgröße?", "Das verbrauchte Volumen der Maßlösung.", ["Die Raumtemperatur beim Ablesen.", "Die Farbe des Etiketts der Bürette."], "Das Verbrauchsvolumen hängt direkt von der Stoffmenge der Probe ab.", "Welche Größe liest du nach dem Farbumschlag ab?"),
            cc("Welche Eigenschaft zeichnet wissenschaftliche Erkenntnisse aus?", "Vorläufigkeit, logische Konsistenz, Reproduzierbarkeit und Falsifizierbarkeit.", ["Unveränderlichkeit für alle Zeiten.", "Abhängigkeit vom einzelnen Beobachter."], "Wissenschaftliche Modelle bleiben vorläufig, solange keine neuen Befunde eine Verfeinerung fordern.", "Denke an den Übergang vom Schalenmodell zum Orbitalmodell."),
          ],
          [
            cc("Eine Schülergruppe behauptet ohne Kontrollversuch, ein neues Pulver katalysiere die Wasserstoffperoxid-Zersetzung. Was fehlt zwingend?", "Ein Ansatz ohne Pulver unter sonst gleichen Bedingungen als Referenz.", ["Ein zweiter Katalysator mit doppelter Masse.", "Eine höhere Raumtemperatur im Vergleichsansatz."], "Ohne die unkatalysierte Referenz bleibt offen, ob sich H₂O₂ nicht schon von selbst genauso schnell zersetzt.", "Womit muss man jede katalysierte Reaktion vergleichen?"),
            cc("Welche Aussage beschreibt einen systematischen Fehler beim Ablesen einer Bürette?", "Man liest konsequent schräg von oben statt auf Augenhöhe mit dem Meniskus ab (Parallaxe).", ["Einzelne Tropfen weichen um ±0,02 mL zufällig nach oben oder unten ab.", "Eine von fünf Proben wurde versehentlich mit Wasser verdünnt."], "Eine gleichbleibende Blickwinkelabweichung verschiebt alle Werte in eine Richtung.", "Systematische Fehler verschieben alle Messungen gleichsinnig."),
          ],
        ),
      ],
    }),

    lesson("arbeiten", 2, {
      id: "daten-modelle-simulation",
      title: "Messdaten auswerten, Modelle und Simulationen",
      subtitle: "Trends · Fehlerquellen · Möglichkeiten und Grenzen von Modellen",
      bindings: B,
      why: "Messreihen streuen und Modelle vereinfachen: Erst wer Ausreißer, Fehlerarten und Modellgrenzen einordnet, deutet Kurven und Simulationen richtig.",
      html: `<p>Erhobene oder recherchierte Messwerte lassen sich tabellarisch aufbereiten, als Diagramm darstellen und mit Ausgleichsgeraden oder Simulationen auswerten. So erkennst du Trends, Proportionalitäten und Abweichungen zwischen Theorie und Messung.</p>
<p>Bei Messwerten unterscheidest du <strong>zufällige Fehler</strong> (Streuung um den wahren Wert, verringerbar durch Mittelwertbildung) von <strong>systematischen Fehlern</strong> (konstante Verschiebung durch falsche Kalibrierung oder Parallaxe) sowie <strong>groben Fehlern</strong> (Ausreißer durch Verwechslung oder Ablesefehler).</p>
<p>Chemische Modelle wie Atomorbitale, Hybridisierung oder Molekülsimulationen machen nicht sichtbare Teilchen handhabbar. Jedes Modell beantwortet bestimmte Fragen gut, hat aber klare <strong>Gültigkeitsgrenzen</strong>.</p>
<div class="example"><strong>Beispiel</strong><p>Fünf Fotometrie-Werte liegen eng auf einer Kalibriergeraden (R² = 0,998), ein sechster Punkt liegt deutlich darunter, weil die Küvette Fingerabdrücke trug: Ein grober Fehler muss begründet geprüft und darf nicht die Geradensteigung verzerren.</p></div>
<div class="merke">Mittelwertbildung verkleinert zufällige Streuung, beseitigt aber keine systematischen Fehler; Modelle erklären Teilaspekte und besitzen stets Grenzen.</div>`,
      diagram: triDiagram("Daten und Modelle sicher beurteilen", [
        ["Messreihe", "Zufällig vs. systematisch", "Streuung sinkt durch Wiederholung, Offset bleibt ohne Kalibrierung.", "bars", "Streuung ±", "Offset Δ"],
        ["Diagramm", "Trend & Ausreißer", "Ausgleichsgerade zeigt funktionalen Zusammenhang und R².", "curve-up", "Kalibriergerade", "Signal(c)"],
        ["Modell", "Nutzen & Grenzen", "Denkmodelle und Simulationen gelten nur unter ihren Annahmen.", "orbital", "Realität", "≠ exaktes Abbild"],
      ]),
      rule: "Trends aus Diagrammen ableiten, Fehlerarten trennen und bei jedem Modell gezielt nach seinen Annahmen und Grenzen fragen.",
      terms: [
        ["Systematischer Fehler", "Richtige Richtung verfälscht", "verschiebt alle Werte gleichsinnig"],
        ["Zufälliger Fehler", "Streuung um den Mittelwert", "durch Wiederholungsmessungen reduzierbar"],
      ],
      quiz: [
        "Woran erkennst du einen systematischen Fehler an einem Kalibrierdiagramm?",
        "Alle Messwerte liegen parallel verschoben ober- oder unterhalb der Sollgeraden, auch nach vielen Wiederholungen.",
        "Die Punkte streuen gleichmäßig nach oben und unten um die Sollgerade.",
        "Genau ein einziger Messwert liegt weit außerhalb der Geraden.",
        "Systematische Fehler wie ein falsch justierter Nullpunkt verschieben alle Messwerte konsistent in eine Richtung.",
      ],
      lab: makeLab("daten-modelle-simulation"),
      exercises: [
        cases(
          "c13-daten-1",
          [
            cc("Ein Schüler misst den pH-Wert dreimal und erhält 4,12 · 4,15 · 4,13; die Pufferlösung hat aber tatsächlich pH = 4,00. Was liegt vor?", "Hohe Präzision (kleine zufällige Streuung), aber ein systematischer Fehler (+0,13).", ["Hohe Richtigkeit ohne Fehler.", "Ausschließlich ein grober Ablesefehler."], "Die Werte liegen eng beieinander, weichen aber alle gleichsinnig um rund +0,13 vom wahren Wert ab.", "Unterscheide Streuung untereinander von der Abweichung zum Sollwert."),
            cc("Wozu dient eine Computersimulation des chemischen Gleichgewichts?", "Sie macht viele gleichzeitige Teilchenstöße auf der Submikroebene sichtbar und verknüpft sie mit dem c(t)-Verlauf.", ["Sie ersetzt die reale Stofftrennung und Sicherheitsprüfung vollständig.", "Sie beweist ohne Experiment jede beliebige Reaktionsgleichung."], "Simulationen veranschaulichen Modelle auf Teilchenebene, setzen aber ein passendes Modell voraus.", "Welche Ebene macht eine Gleichgewichtssimulation sichtbar?"),
          ],
          [
            cc("Beim Zeichnen einer Ausgleichsgeraden ignoriert eine Software einen deutlich verschmutzten Ausreißer nicht. Was passiert mit dem Bestimmtheitsmaß R²?", "R² sinkt deutlich und die Steigung wird verfälscht.", ["R² steigt auf genau 1,000.", "Die Steigung bleibt unverändert."], "Ein einzelner Ausreißer am Rand der Messreihe zieht die kleinste-Quadrate-Gerade stark zu sich.", "Überlege, wie ein weit entfernter Punkt auf eine lineare Regression wirkt."),
            cc("Warum bleiben das Bohrsche Schalenmodell und das Orbitalmodell nebeneinander sinnvoll?", "Einfache Schalen erklären Wertigkeiten rasch, während erst das Orbitalmodell Spektren, Geometrie und Bindungsordnungen erfasst.", ["Das Schalenmodell beschreibt Elektronen exakt auf festen Kreisbahnen.", "Das Orbitalmodell gilt nur für Metalle."], "Man wählt stets das einfachste Modell, das die konkrete Frage noch tragfähig beantwortet.", "Vergleiche Komplexität und Erklärungsreichweite."),
          ],
        ),
        cases(
          "c13-daten-2",
          [
            cc("Wie unterscheidet sich ein grober Fehler von zufälligen Schwankungen?", "Ein grober Fehler entsteht durch ein vermeidbares Versehen (z. B. Pipettierfehler) und fällt stark heraus.", ["Zufällige Schwankungen betreffen nur genau eine Messreihe.", "Grobe Fehler lassen sich durch einfaches Mitteln ohne Prüfung korrigieren."], "Ausreißer werden dokumentiert und nach begründeter Prüfung getrennt betrachtet.", "Denke an vergessenes Nachspülen einer Küvette."),
            cc("Was bedeutet der Satz „Modelle sind kein Abbild der Wirklichkeit“ in der Chemie?", "Modelle heben ausgewählte Merkmale hervor und vernachlässigen andere bewusst.", ["Modelle sind grundsätzlich falsch und nutzlos.", "Ein Molekül sieht im Inneren genauso aus wie farbige Plastikkugeln."], "Gerade die gezielte Vereinfachung macht Modelle leistungsfähig, setzt aber Grenzen.", "Denke an Kugel-Stab-Modelle vs. Elektronendichte."),
          ],
          [
            cc("Zwei Teams vergleichen experimentelle Kurven mit einer Simulation. Wann stützt das Ergebnis die Hypothese?", "Wenn Trend und Größenordnung innerhalb der abgeschätzten Messunsicherheit übereinstimmen.", ["Wenn ein beliebiger Datenpunkt zufällig passt.", "Wenn man die Achsen so umskaliert, dass Abweichungen verschwinden."], "Kritischer Abgleich bezieht Messunsicherheiten und abweichende Befunde ausdrücklich ein.", "Worauf prüfst du die Übereinstimmung?"),
            cc("Warum schätzt man vor einer digitalen Regression die erwartete Kurvenform fachlich ab?", "Um zu vermeiden, dass eine beliebige Kurve ohne chemisches Gesetz Messrauschen nachzeichnet.", ["Weil digitale Tabellen nur lineare Funktionen zeichnen können.", "Damit man keine Einheiten mehr benötigt."], "Die Modellgleichung (z. B. linear nach Lambert-Beer oder exponentiell beim Zerfall) folgt aus dem Naturgesetz.", "Welche Beziehung liefert das Lambert-Beersche Gesetz?"),
          ],
        ),
      ],
    }),

    lesson("arbeiten", 3, {
      id: "fachsprache-quellen",
      title: "Fachsprache, Darstellungsformen und Quellenkritik",
      subtitle: "Stoff- und Teilchenebene · Urheberschaft · Validität von Medien",
      bindings: B,
      why: "Im Abitur und im Alltag musst du Behauptungen aus Werbung, Presse und Fachberichten trennen und sachgerecht in Fachsprache übersetzen.",
      html: `<p>Chemische Sachverhalte bewegen sich ständig zwischen der makroskopischen <strong>Stoffebene</strong> (Farbe, Schmelztemperatur, Leitfähigkeit) und der submikroskopischen <strong>Teilchenebene</strong> (Atome, Ionen, Moleküle, Orbitale). Präzise Fachsprache vermischt diese Ebenen niemals: Nicht „Natriumchlorid ist ein Ion“, sondern „Natriumchlorid besteht aus Natrium- und Chlorid-Ionen“.</p>
<p>Beim Erschließen analoger und digitaler Quellen prüfst du systematisch <strong>Urheberschaft</strong>, <strong>Intention</strong> (Information vs. Werbung), <strong>Primärbelege</strong>, Einheiten und mögliche Interessenskonflikte. Zitate werden stets gekennzeichnet und belegt.</p>
<div class="example"><strong>Beispiel</strong><p>Ein Blog verspricht „basisches Wasser neutralisiert sofort jede Körpersäure“. Ein Fachbericht belegt dagegen, dass Puffersysteme im Blut (Kohlensäure/Hydrogencarbonat) den pH-Wert eng regeln und der Magen jede kleine Basenmenge ohnehin abpuffert.</p></div>
<div class="merke">Stoff- und Teilchenebene sprachlich sauber trennen; Quellen immer nach Urheberschaft, Belegen, Einheiten und Autorenintention prüfen.</div>`,
      diagram: triDiagram("Sprache und Quellen auf dem Prüfstand", [
        ["Sprachebene", "Stoff vs. Teilchen", "Beobachtung an Stoffen durch Teilchenwechselwirkungen erklären.", "arrow-down", "Stoffebene (Siedepunkt)", "Teilchenebene (Kräfte)"],
        ["Darstellung", "Form, Formel, Graph", "Geeignete Form wählen: Gleichung, Energieschema oder Tabelle.", "box", "Gleichung / Diagramm", "adressatengerecht"],
        ["Quellenkritik", "Validität & Urheber", "Wer schreibt, mit welcher Absicht und mit welchen Messbelegen?", "balance", "Primärquelle / Beleg", "Werbung / Behauptung"],
      ]),
      rule: "Zwischen Stoff- und Teilchenebene unterscheiden; jede Quelle auf Urheberschaft, Methodik, Einheiten und Intention prüfen.",
      terms: [
        ["Stoffebene vs. Teilchenebene", "makroskopisch ≠ submikroskopisch", "z. B. farbloses Gas vs. Moleküle"],
        ["Quellenvalidität", "Urheberschaft · Beleg · Intention", "Prüfung vor Übernahme von Daten"],
      ],
      quiz: [
        "Welcher Satz trennt Stoff- und Teilchenebene fachsprachlich korrekt?",
        "Kupfer leitet Strom gut, weil in seinem Metallgitter frei bewegliche Elektronen vorhanden sind.",
        "Kupferatome schmelzen bei 1085 °C zu flüssigen Atomen.",
        "Das Wassermolekül siedet bei 100 °C.",
        "Schmelz- und Siedepunkte sind Eigenschaften von Stoffen (viele Teilchen), nicht von einzelnen Atomen oder Molekülen.",
      ],
      lab: makeLab("fachsprache-quellen"),
      exercises: [
        cases(
          "c13-sprache-1",
          [
            cc("Welche Aussage verwendet Alltags- statt Fachsprache fehlerhaft?", "„Kochsalz löst sich auf, weil die Salzmoleküle schmelzen.“", ["„Beim Lösen von Natriumchlorid bilden sich hydratisierte Na⁺- und Cl⁻-Ionen.“", "„Ionen-Dipol-Wechselwirkungen überwinden die Gitterenergie.“"], "Natriumchlorid bildet ein Ionengitter ohne Moleküle, und Lösen ist kein Schmelzen.", "Prüfe Bindungstyp (Ionengitter) und Vorgang (Hydratation)."),
            cc("Warum prüfst du vor dem Übernehmen einer Grafik zu Batterie-Rohstoffen die Urheberschaft?", "Um versteckte wirtschaftliche Interessen, veraltete Daten oder verkürzte Systemgrenzen zu erkennen.", ["Weil Grafiken ohne bekannten Autor prinzipiell nicht gedruckt werden können.", "Weil alle Webseiten automatisch dieselben Einheiten nutzen."], "Herstellerverbände oder Kampagnen setzen oft unterschiedliche Bezugsgrößen ein.", "Denke an Systemgrenzen bei Ökobilanzen."),
          ],
          [
            cc("In einer Diskussion sagt jemand: „Die Luftblasen im kochenden Wasser bestehen aus Wasserstoff und Sauerstoff.“ Wie beurteilst du das chemisch?", "Fachlich falsch: Beim Sieden ändern sich nur zwischenmolekulare H-Brücken; es entsteht gasförmiges Wasser.", ["Richtig, jede Temperaturerhöhung spaltet Wasser in H₂ und O₂.", "Richtig, ab 100 °C bricht die kovalente O–H-Bindung vollständig."], "Bei 100 °C werden nur Wasserstoffbrücken überwunden (physikalischer Vorgang), keine Elektronenpaarbindungen.", "Unterscheide zwischenmolekulare Kräfte von Elektronenpaarbindungen."),
            cc("Wie kennzeichnest du eine fremde Statistik oder Definition in einer Seminararbeit korrekt?", "Mit direktem Zitat oder sinngemäßem Verweis samt vollständiger Quellen- und Datumsangabe.", ["Ohne Angabe, wenn die Quelle öffentlich im Internet steht.", "Nur mit dem Namen der Suchmaschine."], "Suchmaschinen sind keine Urheber; wissenschaftliche Redlichkeit verlangt nachvollziehbare Originalbelege.", "Wer ist der tatsächliche Urheber?"),
          ],
        ),
        cases(
          "c13-sprache-2",
          [
            cc("Wann wählst du ein Energiediagramm statt eines Fließtextes?", "Wenn Aktivierungsenergie, Reaktionsenthalpie und Zwischenstufen auf einen Blick sichtbar werden sollen.", ["Wenn nur drei Sicherheitsregeln aufgelistet werden.", "Wenn du Molmassen alphabetisch sortierst."], "Diagramme zeigen Größenverhältnisse und Verläufe kompakter als lange Textbeschreibungen.", "Was stellt ein Energiediagramm unmittelbar dar?"),
            cc("Welche Angabe fehlt häufig in unseriösen Online-Artikeln über Schadstoffe?", "Konkrete Messwerte mit Einheiten, Nachweisgrenze und Primärquelle.", ["Fettgedruckte Überschriften.", "Ausrufezeichen."], "Ohne Konzentration, Einheit und Bezugsgröße lässt sich kein Risiko sachlich beurteilen.", "Die Dosis macht das Gift: Was muss angegeben sein?"),
          ],
          [
            cc("Eine Schlagzeile warnt: „Giftige Kalium-Ionen in Bananen nachgewiesen!“ Wie ordnest du diese Information ein?", "Irreführende Panikmache: Kalium-Ionen sind ein lebenswichtiger Mineralstoff; ohne Mengenangabe und Grenzwertbezug ist die Aussage wertlos.", ["Sofort zutreffend, weil das Element Kalium heftig mit Wasser reagiert.", "Richtig, denn jedes Ion ist giftig."], "Elementeigenschaften (metallisches K) unterscheiden sich fundamental vom K⁺-Ion im Lebensmittel.", "Unterscheide Element und Ion sowie natürliche Mengen von toxischen Dosen."),
            cc("Welche Darstellungsform eignet sich am besten, um die Zusammensetzung mehrerer Stoffgemische exakt zu vergleichen?", "Eine Tabelle oder gestapelte Prozentbalken mit einheitlicher Bezugsgröße (z. B. Massenanteil in %).", ["Ein unbeschriftetes Fotosymbol.", "Eine reine Aufzählung ohne Zahlen."], "Vergleichbarkeit erfordert dieselbe Bezugsgröße und saubere Einheiten.", "Welche Größe ermöglicht direkten Vergleich?"),
          ],
        ),
      ],
    }),

    lesson("arbeiten", 4, {
      id: "bewerten-nachhaltigkeit",
      title: "Kriteriengeleitet bewerten und entscheiden",
      subtitle: "Nachhaltige Entwicklung · Chancen/Risiken · Grenzen chemischer Sicht",
      bindings: B,
      why: "Ob Elektromobilität, Kältemittel oder Düngemittelproduktion: Chemisches Wissen liefert Fakten für begründete Entscheidungen zwischen konkurrierenden Zielen.",
      html: `<p>Viele gesellschaftliche Fragen lassen sich nicht mit einer einzigen Messzahl lösen. Bei einer kriteriengeleiteten Bewertung entwickelst du aus chemischen Fakten klare Maßstäbe und wägst Alternativen anhand des Dreiecks der <strong>nachhaltigen Entwicklung</strong> ab: ökologische Verträglichkeit, ökonomische Machbarkeit und soziale/gesundheitliche Aspekte.</p>
<p>Dabei erkennst du auch <strong>Zielkonflikte</strong> (z. B. hoher Energiebedarf vs. geringe Giftigkeit) sowie die <strong>Grenzen rein chemischer Sichtweisen</strong>: Chemie berechnet Wirkungsgrade und Stoffkreisläufe, doch wie streng Risiken gewichtet werden, ist eine gesellschaftliche Wertentscheidung.</p>
<div class="example"><strong>Beispiel</strong><p>Beim Vergleich von Treibstoffen oder Kältemitteln prüfst du Ozonabbaupotential (ODP), Treibhauspotential (GWP), Abbaubarkeit, Explosionsschutz und Kosten gleichzeitig – nicht nur einen einzelnen Vorteil.</p></div>
<div class="merke">Bewertungen trennen Sachurteil (chemische Daten) und Werturteil (Gewichtung der Kriterien) transparent.</div>`,
      diagram: triDiagram("Nachhaltig und mehrperspektivisch bewerten", [
        ["Sachurteil", "Chemische Fakten", "Stoffbilanzen, Wirkungsgrade, Toxizität und Verweilzeit erfassen.", "bars", "Datenbasis", "Bilanzen"],
        ["Dimensionen", "Ökologie · Ökonomie · Soziales", "Auswirkungen über gesamten Lebenszyklus abwägen.", "balance", "Zielkonflikt", "abwägen"],
        ["Reflexion", "Gewichtung & Grenzen", "Eigene Kriterien offenlegen und Werturteil begründen.", "box", "Begründung", "Handlungsoption"],
      ]),
      rule: "Sachurteil (chemische Daten) sauber vom Werturteil (Gewichtung in Ökologie, Ökonomie, Soziales) trennen und Zielkonflikte benennen.",
      terms: [
        ["Nachhaltigkeitsdreieck", "Ökologie · Ökonomie · Soziales", "Abwägen von Zielkonflikten"],
        ["Sach- vs. Werturteil", "Messdaten vs. Gewichtung", "macht Entscheidungen nachvollziehbar"],
      ],
      quiz: [
        "Worin zeigt sich eine Grenze rein chemischer Sichtweisen bei der Wahl zwischen zwei Energiekonzepten?",
        "Die Chemie ermittelt Wirkungsgrade und CO₂-Bilanzen, kann aber nicht allein entscheiden, wie hoch Komfort oder Kosten gewichtet werden.",
        "Die Chemie kann grundsätzlich keine Massen- und Energiebilanzen berechnen.",
        "Chemische Gesetze gelten in technischen Anlagen nicht.",
        "Naturwissenschaftliche Daten begründen Folgen; die politische oder persönliche Gewichtung bleibt ein Werturteil.",
      ],
      lab: makeLab("bewerten-nachhaltigkeit"),
      exercises: [
        cases(
          "c13-bewerten-1",
          [
            cc("Warum ersetzt ein kriteriengeleiteter Vergleich das bloße Aufzählen von Vor- und Nachteilen?", "Weil explizite Kriterien und ihre Gewichtung zeigen, warum eine Option insgesamt vorgezogen wird.", ["Weil man dann gar keine chemischen Fakten mehr braucht.", "Weil jede Option genau gleich gut abschneidet."], "Transparente Maßstäbe verhindern willkürliche Bauchentscheidungen.", "Was macht Abwägungen nachvollziehbar?"),
            cc("Welche Frage gehört zur ökologischen Perspektive beim Produktvergleich?", "Wie hoch sind Rohstoffverbrauch, Energieeinsatz, Recyclingfähigkeit und Umweltpersistenz?", ["Wie hoch ist der aktuelle Ladenpreis je Stück?", "Welche Farbe hat die Verpackung?"], "Ökologische Kriterien betrachten Stoffkreisläufe, Emissionen und Umweltfolgen über den Lebenszyklus.", "Suche nach Stoff- und Umweltfolgen."),
          ],
          [
            cc("Ein neues Lösungsmittel ist ungiftig, verdampft aber langsam und braucht zur Abtrennung deutlich mehr Heizenergie. Wie nennt man diese Situation?", "Einen Zielkonflikt zwischen Gesundheitsschutz und Energiebedarf.", ["Einen Rechenfehler bei der molaren Masse.", "Einen Beweis für den Ersten Hauptsatz."], "Oft lässt sich nicht jedes Kriterium gleichzeitig maximieren; man muss abwägen.", "Wenn ein Vorteil einen Nachteil an anderer Stelle nach sich zieht …"),
            cc("Warum spielt das eigene Konsumverhalten bei chemischen Produkten eine Rolle?", "Längere Nutzungsdauer, Reparatur und sortenreine Rückgabe senken Rohstoff- und Energiebedarf real.", ["Weil im Alltag keine chemischen Stoffe genutzt werden.", "Weil Konsum keine Stoffströme beeinflusst."], "Nachhaltige Entwicklung schließt technische Verbesserungen und eigenes Handeln ein.", "Denke an Batterierecycling und Lebensdauer."),
          ],
        ),
        cases(
          "c13-bewerten-2",
          [
            cc("Was beschreibt ein Sachurteil im Unterschied zu einem Werturteil?", "„Verfahren A emittiert pro kg Produkt 30 % weniger CO₂ als Verfahren B.“", ["„Verfahren A ist für unsere Gesellschaft unbedingt die beste Wahl.“", "„Ich finde Verfahren A sympathischer.“"], "Ein Sachurteil nennt überprüfbare Mess- oder Bilanzgrößen ohne normative Bewertung.", "Achte auf überprüfbare Mengen- oder Verhältnisangaben."),
            cc("Warum müssen beim Bewerten moderner Verfahren alle drei Nachhaltigkeitssäulen betrachtet werden?", "Ein ökologisch ideales Verfahren scheitert, wenn es unbezahlbar oder gesundheitlich unzumutbar ist.", ["Nur ökonomische Gewinne zählen rechtlich.", "Soziale Aspekte haben keinen Bezug zu Arbeitsplätzen oder Sicherheit."], "Tragfähige Lösungen brauchen ein Gleichgewicht aller drei Perspektiven.", "Was passiert, wenn eine der drei Säulen völlig versagt?"),
          ],
          [
            cc("Ein Kunststoff wird vollständig aus Maisstärke hergestellt, verbraucht aber in der Verarbeitung mehr fossile Prozesswärme als recyceltes PET. Was zeigt das?", "„Nachwachsend“ bedeutet nicht automatisch klimafreundlicher; entscheidend ist die gesamte Lebenszyklusbilanz.", ["Biobasierte Stoffe sind immer klimaneutral.", "Recycling verbraucht grundsätzlich mehr Energie als Neuproduktion."], "Erst die gesamte Bilanz von Rohstoff, Herstellung und Entsorgung erlaubt ein tragfähiges Urteil.", "Prüfe den gesamten Lebenszyklus."),
            cc("Wozu dient die Reflexion eigener Bewertungsstrategien?", "Sie deckt blinde Flecken auf und prüft, ob man Kriterien konsistent und fair angewendet hat.", ["Sie macht Laborversuche überflüssig.", "Sie garantiert, dass andere immer derselben Meinung sind."], "Gute Urteile lassen sich auch bei veränderter Gewichtung nachvollziehen.", "Warum legt man Maßstäbe offen?"),
          ],
        ),
      ],
    }),
  ],
};
