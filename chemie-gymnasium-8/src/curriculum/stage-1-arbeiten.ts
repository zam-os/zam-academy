import { makeLab } from "../lab/definitions";
import type { Stage } from "../model/types";
import { cases, cc, lesson } from "./helpers";

const id = "arbeiten";

export const STAGE_ARBEITEN: Stage = {
  id,
  stageNumber: 1,
  title: "Wie Chemiker denken und arbeiten",
  subtitle: "Sicherheit, Erkenntnisweg, Modelle, Fachsprache und Quellen",
  icon: "🥽",
  accent: "#0d9488",
  badgeTitle: "Laborprofi",
  lehrplanLabel: "C8 LB 1 (NTG)",
  lessons: [
    lesson(id, 1, {
      id: "gefahrstoffe",
      title: "Gefahrstoffe, Laborregeln und Entsorgung",
      subtitle: "GHS-Piktogramme lesen, Schutzmaßnahmen und Entsorgung ableiten",
      bindings: { NTG: 1 },
      why: "Das Etikett auf einer Flasche – auch auf dem Rohrreiniger zu Hause – sagt dir vor dem Öffnen, wie du dich und die Umwelt schützt.",
      html: "<p>Im Chemieraum experimentierst du erst nach der <strong>Sicherheitsunterweisung</strong> und nur nach Anweisung der Lehrkraft. Gefahrstoffe sind nach dem weltweit einheitlichen <strong>GHS</strong> gekennzeichnet: neun rot umrandete Piktogramme (<strong>GHS01 bis GHS09</strong>), ein Signalwort (<strong>„Gefahr“</strong> oder <strong>„Achtung“</strong>) sowie <strong>H-Sätze</strong> (Gefahrenhinweise) und <strong>P-Sätze</strong> (Sicherheitshinweise). Dieselben Zeichen findest du auf Haushaltsprodukten wie Rohrreiniger, Entkalker oder Grillanzünder.</p><p>Aus dem Piktogramm leitest du die Maßnahme ab: Explosive Stoffe (<strong>GHS01</strong>) vor Schlag und Wärme schützen, entzündbare (<strong>GHS02</strong>) und brandfördernde Stoffe (<strong>GHS03</strong>) von Flammen fernhalten, Gasflaschen (<strong>GHS04</strong>) gegen Umfallen sichern. Bei ätzenden Stoffen (<strong>GHS05</strong>) trägst du Schutzbrille und Handschuhe; giftige oder gesundheitsschädliche Stoffe (<strong>GHS06</strong>, <strong>GHS07</strong>, <strong>GHS08</strong>) gehören in den Abzug oder in die Hand der Lehrkraft. Umweltgefährliche Stoffe (<strong>GHS09</strong>) kommen nie in den Ausguss, sondern in den passenden <strong>Sammelbehälter</strong>.</p><div class=\"example\"><strong>Beispiel:</strong> Brennspiritus trägt das Piktogramm Flamme (GHS02) und das Signalwort „Gefahr“. Also: Flasche sofort wieder verschließen, keine offene Flamme in der Nähe, Reste in den Sammelbehälter für organische Lösungsmittel.</div>",
      rule: "Piktogramm (GHS01–GHS09), Signalwort und H-/P-Sätze lesen → Gefahr erkennen → Schutzmaßnahme ergreifen → Reste getrennt entsorgen",
      terms: [
        ["GHS01 · GHS02 · GHS03", "explodierende Bombe · Flamme · Flamme über einem Kreis", "explosiv · entzündbar · brandfördernd"],
        ["GHS04 · GHS05 · GHS06", "Gasflasche · Ätzwirkung · Totenkopf", "Gas unter Druck · ätzend · akut giftig"],
        ["GHS07 · GHS08 · GHS09", "Ausrufezeichen · Gesundheitsgefahr · Umwelt", "reizend · langfristig gesundheitsschädlich · gewässergefährdend"],
      ],
      quiz: [
        "Eine Lösung trägt die Piktogramme Ätzwirkung (GHS05) und Umwelt (GHS09). Was ist richtig?",
        "Schutzbrille und Handschuhe tragen; Reste in den vorgesehenen Sammelbehälter geben.",
        "Am offenen Fenster arbeiten und die Reste stark verdünnt in den Ausguss gießen.",
        "GHS05 verlangt Schutz für Augen und Haut, GHS09 verbietet das Entsorgen über das Abwasser.",
      ],
      lab: makeLab("ghs"),
      exercises: [
        cases(
          "ghs-massnahmen",
          [
            cc("Welche Gefahr zeigt das Piktogramm „Flamme“ (GHS02)?", "Der Stoff ist entzündbar.", ["Der Stoff ist ätzend.", "Der Stoff ist umweltgefährlich."], "GHS02 steht für entzündbare Stoffe; Flammen und Funken müssen fern bleiben.", "Denke an das Bild auf dem Piktogramm."),
            cc("Wohin gehören Reste einer Kupfer(II)-sulfat-Lösung mit dem Piktogramm GHS09?", "In den Sammelbehälter für Schwermetallsalze.", ["In den Ausguss, mit viel Wasser verdünnt.", "In den Restmüll, eingewickelt in Papier."], "Umweltgefährliche Stoffe dürfen nicht ins Abwasser gelangen.", "Was bedeutet das Piktogramm mit Baum und Fisch?"),
            cc("Was bedeutet das Signalwort „Gefahr“ im Vergleich zu „Achtung“?", "Es kennzeichnet die schwerwiegenderen Gefahren.", ["Es kennzeichnet ungefährliche Stoffe.", "Es bedeutet dasselbe wie „Achtung“."], "„Gefahr“ steht für die schwerere Gefahrenkategorie, „Achtung“ für die weniger schwere.", "Welches Wort klingt dringender?"),
          ],
          [
            cc("Ein Grillanzünder trägt GHS02 und GHS07. Wie bewahrst du ihn zu Hause auf?", "Verschlossen, kühl, fern von Flammen und außer Reichweite von Kindern.", ["Offen neben dem Gasherd, damit er griffbereit ist.", "Umgefüllt in eine Getränkeflasche, damit er wenig Platz braucht."], "Entzündbar (GHS02) und reizend (GHS07): Zündquellen meiden, Verwechslung ausschließen.", "Welche zwei Gefahren nennen die Piktogramme?"),
            cc("Warum darfst du Chemikalien nie in Getränkeflaschen umfüllen?", "Sie könnten mit Getränken verwechselt und getrunken werden.", ["Weil Getränkeflaschen zu klein sind.", "Weil sich Chemikalien in Kunststoff immer auflösen."], "Gefahrstoffe bleiben im Originalgefäß mit Kennzeichnung – das schützt vor Verwechslung.", "Wer könnte die Flasche später in die Hand nehmen?"),
          ],
        ),
        cases(
          "laborregeln",
          [
            cc("Wann trägst du im Chemieraum die Schutzbrille?", "Bei jedem Experiment, auch beim Zuschauen in der Nähe.", ["Nur bei Versuchen mit offener Flamme.", "Nur wenn die Lehrkraft eine trägt."], "Spritzer können bei jedem Versuch entstehen; Augen sind besonders empfindlich.", "Welche Körperstelle ist am verletzlichsten?"),
            cc("Wie prüfst du den Geruch eines Stoffes, wenn die Lehrkraft es erlaubt?", "Durch vorsichtiges Zufächeln mit der Hand.", ["Direkt an der Öffnung kräftig einatmen.", "Einen Tropfen auf die Zunge geben."], "Zufächeln verdünnt die Dämpfe; Kosten ist im Labor immer verboten.", "Wie kommt möglichst wenig Dampf in die Nase?"),
          ],
          [
            cc("Beim Erhitzen in einem Reagenzglas zeigt die Öffnung zu deinem Nachbarn. Was ist falsch?", "Die Öffnung muss von allen Personen weg zeigen, weil Inhalt herausspritzen kann.", ["Nichts, solange das Glas nur halb voll ist.", "Das Reagenzglas muss senkrecht in die Flamme gehalten werden."], "Siedeverzug kann den Inhalt schlagartig herausschleudern.", "Wohin fliegt der Inhalt, wenn er plötzlich siedet?"),
            cc("Bei einem Versuch spritzt dir eine ätzende Lösung ins Auge. Was tust du zuerst?", "Sofort an der Augendusche mehrere Minuten spülen und die Lehrkraft rufen.", ["Das Auge reiben, bis es nicht mehr brennt.", "Abwarten, ob es nach dem Unterricht besser wird."], "Je schneller ätzende Stoffe ausgespült werden, desto geringer ist der Schaden.", "Was verdünnt und entfernt den Stoff am schnellsten?"),
          ],
        ),
      ],
    }),
    lesson(id, 2, {
      id: "erkenntnisweg",
      title: "Erkenntnisweg und Versuchsprotokoll",
      subtitle: "Fragestellung, Hypothese, Variablenkontrolle, Blindprobe, Beobachtung und Deutung",
      bindings: { NTG: 1 },
      why: "Ob Werbung, Zeitungsbericht oder eigenes Experiment: Wer den Erkenntnisweg kennt, erkennt, was ein Versuch wirklich beweist.",
      html: "<p>Naturwissenschaftliches Wissen entsteht auf einem <strong>Erkenntnisweg</strong>: Aus einem Alltagsphänomen formulierst du eine <strong>Fragestellung</strong>, stellst eine prüfbare <strong>Hypothese</strong> auf („Wenn …, dann …“), planst ein <strong>Experiment</strong>, führst es durch, wertest die <strong>Daten</strong> aus und prüfst die Hypothese. Bestätigt sich eine Hypothese immer wieder, wird sie zur <strong>Regel</strong> oder zum <strong>Gesetz</strong>. Nicht jede Frage lässt sich so beantworten: „Ist Gold schöner als Silber?“ ist Geschmack, „Welche Dichte hat Gold?“ ist messbar.</p><p>Bei der Planung änderst du genau eine Größe, die <strong>unabhängige Variable</strong>, und misst, wie sich die <strong>abhängige Variable</strong> ändert; alle anderen Größen hältst du <strong>konstant</strong> (Variablenkontrolle). Eine <strong>Blindprobe</strong> dient als Vergleich: Die <strong>negative Blindprobe</strong> zeigt, wie das Ergebnis ohne den gesuchten Stoff aussieht, die <strong>positive</strong>, wie es mit ihm aussieht. Im <strong>Protokoll</strong> trennst du streng die <strong>Beobachtung</strong> (was du siehst oder misst) von der <strong>Deutung</strong> (die Erklärung). Deine Deutung kann von Messfehlern, Vorwissen und Erwartungen beeinflusst sein – deshalb wiederholst du Messungen.</p><div class=\"example\"><strong>Beispiel:</strong> Frage: Enthält Ausatemluft mehr Kohlenstoffdioxid als Raumluft? Du leitest beide Luftproben gleich lang durch gleich viel Kalkwasser (Variablenkontrolle). Beobachtung: Nur mit Ausatemluft trübt sich das Kalkwasser deutlich. Deutung: Ausatemluft enthält mehr Kohlenstoffdioxid; die Raumluftprobe war die negative Blindprobe.</div>",
      rule: "Frage → Hypothese → Experiment mit Variablenkontrolle und Blindprobe → Beobachtung → Deutung → Hypothese bestätigt oder widerlegt",
      terms: [
        ["Variablen", "unabhängige Variable (wird verändert) · abhängige Variable (wird gemessen)", "alle übrigen Größen bleiben konstant"],
        ["Blindprobe", "negativ: ohne den gesuchten Stoff · positiv: mit dem gesuchten Stoff", "macht ein Ergebnis vergleichbar"],
        ["Protokoll", "Fragestellung · Material · Durchführung · Beobachtung · Deutung", "Beobachtung und Deutung getrennt halten"],
      ],
      quiz: [
        "Welcher Satz ist eine Beobachtung und keine Deutung?",
        "„Das Kalkwasser trübt sich weiß.“",
        "„Die Atemluft enthält Kohlenstoffdioxid.“",
        "Eine Beobachtung beschreibt nur, was man sieht oder misst; die Erklärung ist die Deutung.",
      ],
      lab: makeLab("erkenntnisweg"),
      exercises: [
        cases(
          "variablen",
          [
            cc("Du prüfst, ob Zucker in warmem Wasser schneller gelöst ist. Was ist die unabhängige Variable?", "Die Wassertemperatur.", ["Die Zeit bis zum Auflösen.", "Die Farbe des Glases."], "Die Temperatur veränderst du gezielt; die Lösezeit misst du als abhängige Variable.", "Welche Größe stellst du selbst ein?"),
            cc("Im Versuch zur Lösegeschwindigkeit nimmst du für warmes Wasser 5 g Zucker, für kaltes 10 g. Was ist der Fehler?", "Die Zuckermenge muss konstant bleiben.", ["Die Temperatur müsste auch gleich sein.", "Es fehlt eine dritte Zuckersorte."], "Werden zwei Größen gleichzeitig verändert, weiß man nicht, welche die Wirkung hatte.", "Wie viele Größen dürfen sich ändern?"),
            cc("Wozu dient eine negative Blindprobe?", "Sie zeigt das Ergebnis ohne den gesuchten Stoff als Vergleich.", ["Sie ersetzt den eigentlichen Versuch.", "Sie macht den Versuch schneller."], "Erst der Vergleich zeigt, ob eine Veränderung wirklich vom gesuchten Stoff kommt.", "Womit vergleichst du dein Ergebnis?"),
          ],
          [
            cc("Ein Schüler behauptet: „Mein Versuch hat bewiesen, dass Salz das Eis schmilzt“ – er hat nur ein Glas mit Salz untersucht. Was fehlt?", "Ein Vergleichsglas ohne Salz unter sonst gleichen Bedingungen.", ["Ein zweites Glas mit noch mehr Salz.", "Nichts, ein Glas reicht als Beweis."], "Ohne Blindprobe könnte das Eis auch durch die Raumwärme geschmolzen sein.", "Was wäre ohne Salz passiert?"),
            cc("Welche Fragestellung lässt sich mit chemischen Methoden beantworten?", "Bei welcher Temperatur siedet eine unbekannte Flüssigkeit?", ["Ist Rot eine schönere Farbe als Blau?", "Sollte man lieber im Sommer Urlaub machen?"], "Naturwissenschaftliche Fragen müssen sich durch Messung oder Beobachtung prüfen lassen.", "Welche Frage lässt sich messen?"),
          ],
        ),
        cases(
          "beobachtung-deutung",
          [
            cc("Ordne zu: „Der glimmende Span flammt auf.“", "Beobachtung", ["Deutung", "Hypothese"], "Der Satz beschreibt nur, was zu sehen ist.", "Enthält der Satz eine Erklärung?"),
            cc("Ordne zu: „Wenn man Magnesium erhitzt, entsteht ein neuer Stoff.“", "Hypothese", ["Beobachtung", "Deutung"], "Eine Wenn-dann-Vermutung vor dem Versuch ist eine Hypothese.", "Wird hier etwas vorhergesagt oder berichtet?"),
          ],
          [
            cc("Zwei Gruppen messen die Siedetemperatur von Wasser: 98 °C und 100 °C. Wie gehst du vor?", "Messung wiederholen und mögliche Messfehler prüfen, etwa die Lage des Thermometers.", ["Den Wert nehmen, den man erwartet hat, und den anderen streichen.", "Den Versuch als gescheitert abbrechen."], "Abweichungen können von Messfehlern oder dem Luftdruck kommen; Wiederholungen machen Ergebnisse zuverlässig.", "Woran könnte die Abweichung liegen?"),
            cc("Warum soll die Deutung von der Beobachtung getrennt werden?", "Weil die Deutung von Vorwissen und Erwartungen beeinflusst sein kann, die Beobachtung aber für alle gleich ist.", ["Weil die Deutung immer falsch ist.", "Weil die Beobachtung nicht wichtig ist."], "Andere können die Beobachtung prüfen und eventuell anders deuten.", "Was können andere später nachprüfen?"),
          ],
        ),
      ],
    }),
    lesson(id, 3, {
      id: "modelle-fachsprache",
      title: "Modelle, Fachsprache und Formelsprache",
      subtitle: "Eigenschaften und Grenzen von Modellen, Stoff- und Teilchenebene, Symbole und Formeln",
      bindings: { NTG: 1 },
      why: "Atome kann niemand sehen. Mit Modellen und einer genauen Fachsprache erklärst du trotzdem, warum Stoffe sich so verhalten.",
      html: "<p>Ein <strong>Modell</strong> ist eine vereinfachte Darstellung der Wirklichkeit, die bestimmte Eigenschaften zeigt und andere weglässt. Es gibt <strong>materielle Modelle</strong> (Kugelmodell aus Holz) und <strong>ideelle Modelle</strong> (Vorstellungen und Zeichnungen). Ein Modell ist nie „wahr“, sondern mehr oder weniger <strong>geeignet</strong>: Das <strong>Teilchenmodell</strong> erklärt Aggregatzustände und Diffusion, das <strong>Daltonsche Atommodell</strong> die Massenerhaltung bei Reaktionen, das <strong>Kern-Hülle-Modell</strong> den Streuversuch. Stößt ein Modell an eine <strong>Grenze</strong>, wird es kritisch geprüft und weiterentwickelt.</p><p>In der Fachsprache unterscheidest du genau zwischen <strong>Stoffebene</strong> (was du beobachtest: „Wasser siedet bei 100 °C“) und <strong>Teilchenebene</strong> (Modellvorstellung: „Wassermoleküle lösen sich voneinander“). Ein einzelnes Wassermolekül siedet nicht und ist nicht nass! Für die Teilchenebene nutzt du die <strong>Symbol- und Formelsprache</strong>: Atomsymbole (O, H, Na), <strong>Molekülformeln</strong> (H<sub>2</sub>O: ein Molekül aus zwei H-Atomen und einem O-Atom) und <strong>Verhältnisformeln</strong> (NaCl: Natrium- und Chlorid-Ionen im Verhältnis 1 : 1).</p><div class=\"example\"><strong>Beispiel:</strong> Alltagssprache: „Der Zucker verschwindet im Tee.“ Fachsprache auf der Stoffebene: „Der Zucker löst sich im Wasser.“ Teilchenebene: „Die Zuckermoleküle verteilen sich zwischen den Wassermolekülen.“</div>",
      rule: "Modelle vereinfachen und haben Grenzen · Stoffebene (beobachtbar) und Teilchenebene (Modell) streng trennen · Molekülformel: Atome in einem Molekül · Verhältnisformel: Zahlenverhältnis der Ionen",
      terms: [
        ["Modell", "vereinfachte Darstellung mit Aussagekraft und Grenzen", "materiell (Kugelmodell) oder ideell (Vorstellung)"],
        ["Molekülformel", "H<sub>2</sub>O, CO<sub>2</sub>, CH<sub>4</sub>", "Anzahl der Atome in einem Molekül"],
        ["Verhältnisformel", "NaCl, MgCl<sub>2</sub>, Al<sub>2</sub>O<sub>3</sub>", "Zahlenverhältnis der Ionen in einem Salz"],
      ],
      quiz: [
        "Welche Aussage vermischt Stoff- und Teilchenebene fachlich falsch?",
        "„Ein Wassermolekül ist flüssig und siedet bei 100 °C.“",
        "„Wasser siedet bei Normdruck bei 100 °C.“",
        "Aggregatzustände und Siedetemperaturen sind Eigenschaften eines Stoffes, nicht eines einzelnen Teilchens.",
      ],
      lab: makeLab("modellgrenzen"),
      exercises: [
        cases(
          "stoff-teilchen",
          [
            cc("Ordne zu: „Kupfer glänzt rötlich.“", "Stoffebene", ["Teilchenebene", "Formelsprache"], "Glanz und Farbe beobachtest du am Stoff.", "Kannst du das mit bloßem Auge sehen?"),
            cc("Ordne zu: „Im Eis schwingen die Wassermoleküle an festen Plätzen.“", "Teilchenebene", ["Stoffebene", "Beobachtung"], "Moleküle und ihre Bewegung sind eine Modellvorstellung.", "Kann man Moleküle sehen?"),
            cc("Was gibt die Molekülformel CO₂ an?", "Ein Molekül besteht aus einem Kohlenstoffatom und zwei Sauerstoffatomen.", ["Der Stoff besteht aus Kohlenstoff und zwei Gramm Sauerstoff.", "Kohlenstoffdioxid ist ein Gemisch aus C und O₂."], "Die tiefgestellte Zahl gilt für das Atom davor; ohne Zahl ist es eins.", "Wofür steht die tiefgestellte 2?"),
          ],
          [
            cc("Übersetze in Fachsprache: „Das Salz ist im Wasser verschwunden.“", "Das Salz hat sich im Wasser gelöst.", ["Das Salz ist verdampft.", "Das Salz hat sich in Wasser umgewandelt."], "Der Stoff ist noch vorhanden; beim Eindampfen bleibt er zurück.", "Was bleibt nach dem Eindampfen übrig?"),
            cc("Warum spricht man vom Teilchen-„Modell“ und nicht von der Teilchen-„Wahrheit“?", "Weil es die Wirklichkeit vereinfacht und nur bestimmte Phänomene erklärt.", ["Weil niemand weiß, ob es Stoffe gibt.", "Weil Modelle immer falsch sind."], "Modelle haben eine Aussagekraft und Grenzen; deshalb gibt es mehrere.", "Was erklärt das Teilchenmodell nicht?"),
          ],
        ),
        cases(
          "modellgrenzen",
          [
            cc("Welches Modell erklärt am einfachsten, warum sich Parfümduft im Raum verteilt?", "Das Teilchenmodell mit bewegten Teilchen.", ["Das Kern-Hülle-Modell.", "Das Modell des Ionengitters."], "Für die Diffusion genügt die Vorstellung kleiner Teilchen in ständiger Bewegung.", "Brauchst du dafür Atomkerne?"),
            cc("Wodurch stieß das Daltonsche Atommodell an seine Grenze?", "Durch Versuche, die geladene Bausteine im Atom zeigten, etwa den Streuversuch.", ["Durch die Massenerhaltung bei Reaktionen.", "Durch die Verteilung von Duft im Raum."], "Daltons massive, ungeladene Kugeln erklären keine Ladungen und keinen fast leeren Atombau.", "Was enthält Daltons Kugel nicht?"),
          ],
          [
            cc("Eine Mitschülerin sagt: „Das Teilchenmodell ist falsch, weil es keine Ladungen kennt.“ Was antwortest du?", "Es ist für Aggregatzustände geeignet; für Ladungen braucht man ein erweitertes Modell.", ["Sie hat recht, man sollte es nicht mehr verwenden.", "Teilchen haben grundsätzlich keine Ladungen."], "Ein Modell wird nach seiner Eignung für eine Frage beurteilt.", "Wofür wurde das Teilchenmodell entwickelt?"),
            cc("Warum entwickeln Naturwissenschaftler Modelle weiter?", "Weil neue Beobachtungen auftreten, die das alte Modell nicht erklären kann.", ["Weil alte Modelle aus der Mode kommen.", "Weil jedes Jahr ein neues Modell vorgeschrieben ist."], "Experimentelle Befunde zeigen Grenzen auf und führen zu besseren Modellen.", "Was löste den Wechsel von Dalton zum Kern-Hülle-Modell aus?"),
          ],
        ),
      ],
    }),
    lesson(id, 4, {
      id: "quellen-bewerten",
      title: "Quellen auswerten und Sachverhalte bewerten",
      subtitle: "Verlässliche Quellen, Meinungsbeeinflussung, Pro und Kontra, Nachhaltigkeit",
      bindings: { NTG: 1 },
      why: "Werbung, Videos und Diagramme wollen dich oft überzeugen. Mit Kriterien entscheidest du selbst, was stimmt und was dir wichtig ist.",
      html: "<p>Viele chemische Fragen beantwortest du, indem du <strong>Quellen</strong> auswertest: Schulbuch, populärwissenschaftliche Texte oder Internetseiten. Prüfe dabei: Wer hat den Text geschrieben, mit welcher Absicht? Werden Zahlen mit Quelle belegt? Bei <strong>Diagrammen</strong> lohnt der Blick auf die Achsen: Beginnt eine Achse nicht bei null oder ist nur ein kleiner Ausschnitt gezeigt, wirken Unterschiede größer, als sie sind – eine <strong>Gefahr der Meinungsbeeinflussung</strong>. Werbeaussagen wie „chemiefrei“ sind fachlich falsch, denn jeder Stoff ist eine Chemikalie.</p><p>Bei <strong>Bewertungsfragen</strong> („Soll man …?“) gibt es nicht eine richtige Antwort. Du sammelst <strong>Pro- und Kontra-Argumente</strong>, ordnest sie nach <strong>Kriterien</strong> und wägst ab. Für <strong>Nachhaltigkeit</strong> betrachtest du drei Seiten: <strong>ökologisch</strong> (Umwelt, Klima), <strong>ökonomisch</strong> (Kosten) und <strong>sozial</strong> (Menschen, Gerechtigkeit). Deine Entscheidung begründest du und machst deine Gewichtung offen.</p><div class=\"example\"><strong>Beispiel:</strong> Bioethanol statt Benzin? Pro (ökologisch): Der Kohlenstoff stammt aus Pflanzen, die ihn vorher aus der Luft aufgenommen haben. Kontra (sozial, ökologisch): Anbauflächen fehlen womöglich für Nahrungsmittel; Anbau und Transport verbrauchen Energie. Kontra (ökonomisch): eventuell höhere Kosten. Deine Abwägung hängt davon ab, wie du diese Kriterien gewichtest.</div>",
      rule: "Quelle prüfen (Wer? Absicht? Beleg? Achsen?) · Bewertung: Pro und Kontra nach ökologischen, ökonomischen und sozialen Kriterien abwägen und die Gewichtung begründen",
      terms: [
        ["Quellenprüfung", "Autor · Absicht · Belege · Datum", "Schulbuch und Fachseiten sind verlässlicher als Werbung"],
        ["Diagramm-Check", "Achsenbeginn · Einheit · Ausschnitt", "abgeschnittene Achsen übertreiben Unterschiede"],
        ["Nachhaltigkeit", "ökologisch · ökonomisch · sozial", "drei Kriterien für Bewertungen"],
      ],
      quiz: [
        "Ein Säulendiagramm zeigt zwei Produkte; die y-Achse beginnt bei 95 %. Was folgt daraus?",
        "Der Unterschied wirkt größer, als er ist; man muss die Zahlenwerte vergleichen.",
        "Das Produkt mit der höheren Säule ist sicher viel besser.",
        "Ein abgeschnittener Achsenbeginn vergrößert kleine Unterschiede optisch.",
      ],
      lab: makeLab("quellencheck"),
      exercises: [
        cases(
          "quellen",
          [
            cc("Welche Quelle ist für die Siedetemperatur von Ethanol am verlässlichsten?", "Ein Tabellenwerk oder das Schulbuch", ["Ein Werbeprospekt für Desinfektionsmittel", "Ein anonymer Kommentar in einem Forum"], "Geprüfte Fachquellen geben Messwerte ohne Verkaufsabsicht an.", "Wer hat ein Interesse, dich zu überzeugen?"),
            cc("Ein Etikett wirbt mit „ohne Chemie“. Wie beurteilst du das fachlich?", "Falsch, denn jeder Stoff – auch Wasser – ist eine Chemikalie.", ["Richtig, natürliche Stoffe sind keine Chemikalien.", "Richtig, wenn das Produkt grün verpackt ist."], "Die Aussage soll ein gutes Gefühl erzeugen, ist aber sachlich falsch.", "Woraus besteht ein Shampoo?"),
            cc("Was prüfst du bei einem Diagramm zuerst?", "Achsenbeschriftung, Einheit und Achsenbeginn", ["Nur die Farbe der Balken", "Nur die Überschrift"], "Erst Achsen und Einheiten zeigen, wie groß Unterschiede wirklich sind.", "Wo stehen die Zahlenwerte?"),
          ],
          [
            cc("Ein Video behauptet ohne Quellenangabe, ein Hausmittel löse jeden Kalk in Sekunden. Wie gehst du vor?", "Die Aussage mit einer verlässlichen Quelle oder einem eigenen kontrollierten Versuch prüfen.", ["Glauben, weil das Video viele Aufrufe hat.", "Das Hausmittel sofort in großer Menge kaufen."], "Aufrufzahlen belegen nichts; überprüfbare Belege schon.", "Was beweist eine Aussage?"),
            cc("Zwei Diagramme zeigen denselben CO₂-Anstieg, eines mit Achse ab 0, eines ab 300 ppm. Was gilt?", "Beide Daten sind gleich; das zweite lässt den Anstieg steiler wirken.", ["Im zweiten Diagramm ist mehr CO₂ in der Luft.", "Das erste Diagramm ist gefälscht."], "Der Achsenausschnitt verändert den Eindruck, nicht die Daten.", "Ändern sich die Zahlen oder nur die Darstellung?"),
          ],
        ),
        cases(
          "bewerten",
          [
            cc("Zu welchem Nachhaltigkeitskriterium gehört „Die Herstellung ist teurer“?", "ökonomisch", ["ökologisch", "sozial"], "Kosten und Wirtschaftlichkeit sind ökonomische Kriterien.", "Geht es um Geld, Umwelt oder Menschen?"),
            cc("Zu welchem Kriterium gehört „Für den Anbau werden Wälder gerodet“?", "ökologisch", ["ökonomisch", "sozial"], "Eingriffe in Natur und Klima sind ökologische Kriterien.", "Wer ist betroffen: Umwelt, Geldbeutel oder Menschen?"),
          ],
          [
            cc("Was macht eine Bewertung fachlich gut?", "Argumente werden nach Kriterien geordnet, abgewogen und die Gewichtung wird begründet.", ["Man nennt nur Argumente für die eigene Meinung.", "Man übernimmt die Meinung der Mehrheit."], "Eine Bewertung bleibt nachvollziehbar, wenn die Gewichtung offenliegt.", "Kann ein anderer deine Entscheidung nachvollziehen?"),
            cc("Zwei Personen bewerten Bioethanol mit denselben Fakten unterschiedlich. Wie ist das möglich?", "Sie gewichten die ökologischen, ökonomischen und sozialen Kriterien verschieden.", ["Eine von beiden muss die Fakten falsch kennen.", "Bewertungen hängen nur vom Zufall ab."], "Bewerten heißt Fakten nach Werten gewichten; das kann verschieden ausfallen.", "Was unterscheidet eine Bewertung von einer Messung?"),
          ],
        ),
      ],
    }),
  ],
};
