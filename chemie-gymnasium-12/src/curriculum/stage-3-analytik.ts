import { edtaHaerteGen, lambertBeerGen, manganometrieGen, rfWertGen } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { triDiagram } from "../lab/diagrams";
import type { Stage } from "../model/types";
import { cases, cc, lesson } from "./helpers";
import { STAGE_ICONS } from "./stage-icons";

export const ANALYTIK: Stage = {
  id: "analytik",
  stageNumber: 3,
  title: "Analytik",
  subtitle: "Ionennachweise, funktionelle Gruppen, Blindproben sowie eA-Chromatographie, Titration und Fotometrie",
  icon: "🧪",
  iconSvg: STAGE_ICONS.analytik,
  accent: "#047857",
  badgeTitle: "Analytik-Experte",
  lehrplanLabel: "C12 LB 3 (gA · eA): Analytik",
  lb: 3,
  lessons: [
    lesson("analytik", 1, {
      id: "ionennachweise-salze",
      title: "Qualitative Ionennachweise an Salzen und Lösungen",
      subtitle: "Gasentwicklung · Fällungsreaktionen · Farbreaktionen",
      bindings: { gA: 3, eA: 3 },
      why: "Welche Ionen wirklich in Mineralwasser, Backpulver oder Entkalker stecken, überprüfst du mit klassischen Nachweisreaktionen unabhängig vom Etikett.",
      html: `<p>Um unbekannte Salze, Salzgemische oder wässrige Lösungen qualitativ zu untersuchen, nutzt die Analytik drei typische Reaktionstypen:</p>
<ul>
<li><strong>Gasentwicklung (Vortest):</strong> Versetzt man Carbonate (CO₃²⁻) mit Säure (HCl), entweicht geruchloses CO₂-Gas, das in Kalkwasser eine weiße Trübung (CaCO₃) bildet. Ammonium-Ionen (NH₄⁺) setzen nach Zugabe von Natronlauge beim Erwärmen stechend riechendes NH₃-Gas frei, das feuchtes Indikatorpapier blau färbt.</li>
<li><strong>Fällungsreaktionen:</strong> Halogenid-Ionen fallen mit Silbernitrat-Lösung nach Ansäuern mit Salpetersäure als schwerlösliche Silberhalogenide aus: <strong>AgCl</strong> weiß (in verdünntem NH₃ löslich), <strong>AgBr</strong> blassgelb, <strong>AgI</strong> gelb.</li>
<li><strong>Farbreaktionen:</strong> Indikatoren wie Universalindikator oder Bromthymolblau zeigen Oxonium- (H₃O⁺) und Hydroxid-Ionen (OH⁻) über ihre pH-abhängige Eigenfarbe an.</li>
</ul>
<div class="example"><strong>Beispiel</strong><p>Auf einer Brausetablette steht „enthält Natriumcarbonat und Kochsalz“. Säurezugabe erzeugt schäumendes Gas, das Kalkwasser trübt (CO₃²⁻); nach dem Ansäuern mit HNO₃ liefert AgNO₃ einen weißen, käsigen Niederschlag (Cl⁻).</p></div>
<div class="merke">Erst mit Salpetersäure ansäuern, bevor AgNO₃ zugegeben wird – sonst fällt störendes Silbercarbonat weiß aus und täuscht Chlorid vor!</div>`,
      diagram: triDiagram("Drei Wege zum Ionennachweis", [
        ["Vortest", "Gasentwicklung", "CO₂ aus Carbonat (+ H⁺) oder NH₃ aus Ammonium (+ OH⁻).", "tube", "Gasblasen", "Kalkwasser / Lackmus"],
        ["Fällung", "Silberhalogenide", "AgCl weiß, AgBr blassgelb, AgI gelb (in HNO₃-saurer Lösung).", "bars", "AgCl · AgBr", "AgI"],
        ["Säure/Base", "Farbreaktion", "Indikatoren zeigen H₃O⁺- bzw. OH⁻-Überschuss.", "box", "H₃O⁺ (sauer)", "OH⁻ (alkalisch)"],
      ]),
      rule: "Carbonate über CO₂ + Kalkwasser, Ammonium über NH₃ + Indikator, Halogenide über AgNO₃ in salpetersaurer Lösung nachweisen.",
      terms: [
        ["Halogenid-Fällung", "Ag⁺ + X⁻ → AgX ↓ (X = Cl, Br, I)", "vorher mit HNO₃ ansäuern"],
        ["Carbonat-Nachweis", "CO₃²⁻ + 2 H₃O⁺ → CO₂ ↑ + 3 H₂O", "Kalkwasser-Trübung durch CaCO₃"],
      ],
      quiz: [
        "Warum wird eine Probelösung vor dem Chlorid-Nachweis mit Silbernitrat unbedingt mit Salpetersäure (HNO₃) angesäuert?",
        "Um eventuell vorhandene Carbonat- oder Hydroxid-Ionen zu zerstören, die sonst ebenfalls mit Ag⁺ ausfallen würden.",
        "Damit Silbernitrat schneller zu metallischem Silber reduziert wird.",
        "Weil Salzsäure als Säure dieselbe Aufgabe ohne Fehler erfüllt.",
        "HCl würde eigene Chlorid-Ionen einbringen und das Ergebnis fälschen; HNO₃ zerstört störende Carbonate ohne neue Halogenide.",
      ],
      lab: makeLab("ionennachweise-salze"),
      exercises: [
        cases(
          "c12-ionen-1",
          [
            cc("Warum darf man beim Chlorid-Nachweis niemals Salzsäure (HCl) zum Ansäuern verwenden?", "Man schleppt Chlorid-Ionen ein und erhält immer einen positiven Niederschlag.", ["Salzsäure löst jedes Silberchlorid sofort auf.", "Salzsäure reagiert explosionsartig mit AgNO₃."], "Jeder Tropfen HCl enthält Cl⁻-Ionen – ein sicherer falsch-positiver Nachweis.", "Welche Ionen enthält HCl(aq)?"),
            cc("Ein weißer Niederschlag mit AgNO₃ lässt auf Cl⁻ schließen. Wie sicherst du ihn gegen Bromid ab?", "AgCl löst sich in verdünnter Ammoniaklösung unter Bildung von [Ag(NH₃)₂]⁺ auf, AgBr kaum.", ["Durch Zugabe von Wasser.", "Durch Abwarten von 5 Sekunden."], "Silberchlorid bildet leichter den löslichen Diamminsilber(I)-Komplex als AgBr oder AgI.", "Denke an den Diamminsilber(I)-Komplex."),
          ],
          [
            cc("Auf einem Etikett steht „kalium- und ammoniumfrei“. Nach NaOH-Zugabe färbt ein Gas über der Lösung feuchtes Universalindikatorpapier blau. Was folgt?", "Die Aussage auf dem Etikett ist widerlegt: Es entweicht alkalisches NH₃-Gas aus Ammonium-Ionen.", ["Die Lösung enthält nur reines Wasser.", "Es ist saures CO₂ entwichen."], "Unter den flüchtigen Gasen aus Salzen mit Lauge färbt Ammoniak (NH₃) feuchtes Indikatorpapier alkalisch blau.", "Welches Gas reagiert mit Wasser basisch?"),
            cc("Eine Probe schäumt mit HCl stark auf, gibt mit AgNO₃ nach HNO₃-Zusatz aber keinen Niederschlag. Welche Ionen liegen wahrscheinlich vor?", "Carbonat-Ionen (CO₃²⁻), aber keine nachweisbaren Halogenid-Ionen.", ["Sowohl Chlorid- als auch Iodid-Ionen.", "Nur Kalium- und Nitrat-Ionen."], "Die Gasentwicklung mit Säure belegt CO₃²⁻, die klare Lösung mit Ag⁺ schließt Halogenide aus.", "Werte beide Teiltests getrennt aus."),
          ],
        ),
        cases(
          "c12-ionen-2",
          [
            cc("Welche Beobachtung zeigt mit Kalkwasser (gesättigte Ca(OH)₂-Lösung) Kohlenstoffdioxid an?", "Eine weiße Trübung durch ausfallendes Calciumcarbonat (CaCO₃).", ["Eine tiefblaue Flammenfärbung.", "Eine braune Verfärbung des Glases."], "CO₂ bildet mit Ca(OH)₂ schwerlösliches CaCO₃.", "Welche Verbindung entsteht aus Ca(OH)₂ und CO₂?"),
            cc("Welche Farbreaktion zeigt unmittelbar ein Überwiegen von Oxonium-Ionen (H₃O⁺) gegenüber Hydroxid-Ionen?", "Bromthymolblau färbt sich gelb (saurer Bereich).", ["Phenolphthalein wird tiefpink.", "Stärkelösung wird blauviolett."], "Bromthymolblau ist im Sauren gelb, im Neutralen grün und im Alkalischen blau.", "Wann schlägt Phenolphthalein nach Pink um?"),
          ],
          [
            cc("Ein Schüler erwärmt festes Ammoniumchlorid ohne Lauge, hält trockenes Indikatorpapier darüber und sieht nichts. Warum funktioniert der NH₄⁺-Nachweis so nicht?", "Es braucht OH⁻ (NaOH) zum Protonenentzug zu NH₃ sowie Feuchtigkeit auf dem Papier für die OH⁻-Bildung.", ["Ammoniumchlorid enthält keinen Stickstoff.", "Ammoniak ist schwerer als Luft und sinkt nach unten."], "Aus NH₄⁺ entsteht erst durch Base OH⁻ flüchtiges NH₃, und erst mit Wasser reagiert NH₃ am Papier alkalisch.", "Was benötigt NH₄⁺, um zu NH₃ deprotoniert zu werden?"),
            cc("In einem Salzgemisch sind Br⁻ und CO₃²⁻ enthalten. In welcher Reihenfolge prüfst du geschickt?", "Zuerst Säurezugabe mit CO₂-Test, dann nach vollständigem Ausgasen Zugabe von AgNO₃.", ["Zuerst AgNO₃ ohne Säure, dann HCl.", "Beide Reagenzien gar nicht ansäuern."], "Säure treibt zunächst CO₃²⁻ als CO₂ aus, sodass danach AgBr eindeutig ausfällt.", "Wie vermeidest du die Querfällung von Ag₂CO₃?"),
          ],
        ),
      ],
    }),

    lesson("analytik", 2, {
      id: "nachweise-funktionelle-gruppen",
      title: "Funktionelle Gruppen organischer Moleküle nachweisen",
      subtitle: "Bromwasser · CAN · DNPH · Fehling · Tollens · Schiff · BTB · Rojahn",
      bindings: { gA: 3, eA: 3 },
      why: "Welche funktionelle Gruppe ein organischer Stoff trägt, erkennst du an sieben gezielten Nachweisreaktionen für Alkene, Alkohole, Carbonyle, Säuren und Ester.",
      html: `<p>Für organische Stoffklassen kombiniert man gezielte Gruppenreaktionen:</p>
<ul>
<li><strong>Mehrfachbindungen (Alkene):</strong> <em>Bromwasser-Probe</em> – oranges Bromwasser entfärbt sich durch elektrophile Addition sofort ohne Licht.</li>
<li><strong>Alkohole (OH):</strong> <em>Cer(IV)-ammoniumnitrat-Test (CAN)</em> – gelbe Lösung schlägt durch Komplexbildung am Cer(IV)-Ion nach Tiefrot um.</li>
<li><strong>Aldehyde &amp; Ketone (C=O):</strong> <em>2,4-Dinitrophenylhydrazin-Test (DNPH)</em> fällt mit beiden ein oranges Hydrazon. Zur Unterscheidung reagieren nur <strong>Aldehyde</strong> (reduzierend) positiv bei <em>Fehling-Probe</em> (ziegelrotes Cu₂O), <em>Tollens-Probe</em> (Silberspiegel) und <em>Schiffscher Probe</em> (magenta/violett).</li>
<li><strong>Carbonsäuren (COOH):</strong> <em>Bromthymolblau-Test (BTB)</em> zeigt H₃O⁺-Abgabe durch Gelbfärbung.</li>
<li><strong>Ester (COOR):</strong> Beim <em>Rojahn-Test</em> verseift alkalische Natronlauge mit Phenolphthalein den Ester in der Wärme, sodass die rote Farbe verschwindet (alternativ Hydroxamsäure-Test mit Fe³⁺ violett).</li>
</ul>
<div class="example"><strong>Beispiel</strong><p>Eine farblose Flüssigkeit entfärbt Bromwasser nicht, liefert mit DNPH einen orangen Niederschlag, bildet aber keinen Silberspiegel bei der Tollens-Probe: Es liegt ein Keton vor (Carbonylgruppe positiv, reduzierende Aldehydgruppe negativ).</p></div>
<div class="merke">DNPH erfasst alle Carbonyle (Aldehyde und Ketone); Fehling, Tollens und Schiff sind spezifisch für die leicht oxidierbare Aldehydgruppe.</div>`,
      diagram: triDiagram("Vom Molekülbaustein zum passenden Test", [
        ["C=C & OH", "Bromwasser & CAN", "Entfärbung durch Addition; Rotfärbung durch Ce(IV)-Komplex.", "tube", "Br₂ → farblos", "CAN → tiefrot"],
        ["Aldehyd / Keton", "DNPH + Fehling/Tollens", "DNPH erfasst beide; Fehling/Tollens/Schiff nur Aldehyde.", "bars", "DNPH: C=O", "Tollens: CHO"],
        ["Säure & Ester", "BTB & Rojahn-Test", "Gelb durch H₃O⁺ bei COOH; Entfärbung durch Verseifung bei Ester.", "box", "COOH → gelb", "Ester → Rojahn"],
      ]),
      rule: "Bromwasser (C=C), CAN (OH), DNPH (C=O allgemein), Fehling/Tollens/Schiff (Aldehyd), BTB (Säure) und Rojahn-Test (Ester).",
      terms: [
        ["Aldehyd-Tests", "Fehling (Cu₂O rot) · Tollens (Ag) · Schiff (violett)", "unterscheiden Aldehyde von Ketonen"],
        ["Säure vs. Ester", "BTB gelb (COOH) vs. Rojahn (COOR)", "Protonenabgabe vs. alkalische Hydrolyse"],
      ],
      quiz: [
        "Eine Probe reagiert im DNPH-Test positiv, aber in der Fehling- und Tollens-Probe negativ. Welche Stoffklasse liegt vor?",
        "Ein Keton (Carbonylgruppe vorhanden, aber nicht weiter zum Carbonsäure-Derivat oxidierbar).",
        "Ein primärer Alkohol.",
        "Ein gesättigter Kohlenwasserstoff (Alkan).",
        "DNPH zeigt jede C=O-Gruppe an; das Ausbleiben der Reduktion bei Fehling und Tollens schließt Aldehyde aus – also Keton.",
      ],
      lab: makeLab("nachweise-funktionelle-gruppen"),
      exercises: [
        cases(
          "c12-org-1",
          [
            cc("Wie unterscheidest du im Labor Cyclohexan und Cyclohexen sofort ohne Erwärmen?", "Mit Bromwasser im Dunkeln: Cyclohexen entfärbt die braunorange Lösung, Cyclohexan nicht.", ["Mit Fehling-Lösung im Wasserbad.", "Mit Bromthymolblau."], "Die C=C-Doppelbindung von Cyclohexen addiert Brom elektrophil ohne Licht.", "Welcher Test weist Mehrfachbindungen nach?"),
            cc("Welche Beobachtung zeigt bei der Tollens-Probe einen Aldehyd sicher an?", "Abscheidung von metallischem Silber als spiegelnder Belag an der Gefäßwand.", ["Entstehung eines weißen Niederschlags von Silberchlorid.", "Gelbfärbung durch Bromthymolblau."], "Die Aldehydgruppe reduziert [Ag(NH₃)₂]⁺ zu elementarem Silber.", "Was entsteht aus den Silber-Ionen im alkalischen Komplex?"),
          ],
          [
            cc("Ein Schüler möchte 1-Propanol von Propanal unterscheiden. Warum taugt ein rein positiver CAN-Test allein nicht zur Verwechslungsschutz-Prüfung, wenn beide gemischt sind?", "Im Gemisch überlagern sich Rotfärbung durch Alkohol und Reaktionen des Aldehyds; erst Fehling/Tollens weist eindeutig den Aldehyd nach.", ["CAN weist nur Alkane nach.", "1-Propanol bildet mit Tollens einen Silberspiegel."], "Man kombiniert die spezifischen Tests für -OH und -CHO gezielt im Ausschlussverfahren.", "Welcher Test erfasst gezielt die Aldehydgruppe?"),
            cc("Warum verschwindet beim Rojahn-Test mit Estern und heißer Natronlauge die rosarote Phenolphthalein-Färbung?", "Die Hydrolyse (Verseifung) verbraucht OH⁻-Ionen zur Bildung von Carboxylat-Anionen; der pH-Wert sinkt unter 8,2.", ["Der Ester oxidiert Phenolphthalein.", "Es entsteht eine Säure, die stärker als Schwefelsäure ist."], "Bei der Esterhydrolyse sinkt die Hydroxid-Konzentration, sodass der Indikator in seine farblose Form übergeht.", "Welche Ionen werden bei der alkalischen Esterhydrolyse verbraucht?"),
          ],
        ),
        cases(
          "c12-org-2",
          [
            cc("Welche Farbänderung zeigt die Schiffsche Probe beim Nachweis eines Aldehyds?", "Die farblose Fuchsin-schweflige Säure färbt sich intensiv violett-magenta.", ["Es fällt gelbes Silberiodid aus.", "Die Lösung entfärbt sich vollständig."], "Aldehyde regenerieren das farbige kationische Triarylmethan-System.", "Welche Farbe hat positives Schiff-Reagenz?"),
            cc("Was testet Cer(IV)-ammoniumnitrat (CAN)?", "Hydroxygruppen (Alkohole und Phenole) über einen roten Cer(IV)-Komplex.", ["Nur Carbonsäureester.", "Ausschließlich Alkane."], "Das Alkohol-Sauerstoffatom koordiniert an Ce⁴⁺ und bewirkt den Farbumschlag nach Rot.", "Welche funktionelle Gruppe bindet an das Cer(IV)-Ion?"),
          ],
          [
            cc("Warum gelingt ein Alkoholnachweis mit CAN nicht in einer mit Natriumhydroxid stark alkalisierten Lösung?", "Cer(IV) fällt im Alkalischen als Hydroxid aus und steht für den roten Komplex nicht mehr zur Verfügung.", ["Alkohole existieren im Basischen nicht.", "CAN funktioniert nur bei 100 °C."], "Der pH-Wert und die Löslichkeit der Reagenzien müssen beachtet werden, bevor ein negatives Testergebnis interpretiert wird.", "Was passiert mit mehrwertigen Metallkationen bei hohem pH-Wert?"),
            cc("Eine Probe liefert folgende Ergebnisse: Bromwasser bleibt orange, BTB wird gelb, DNPH bleibt klar. Welches Strukturelement ist sehr wahrscheinlich vorhanden?", "Eine Carboxygruppe (Carbonsäure).", ["Eine Aldehydgruppe.", "Eine C=C-Doppelbindung."], "Gelbes BTB belegt Säurewirkung; keine Entfärbung schließt C=C, klares DNPH schließt Aldehyd/Keton aus.", "Kombiniere alle drei Teilbefunde."),
          ],
        ),
      ],
    }),

    lesson("analytik", 3, {
      id: "validitaet-blindproben",
      title: "Validität von Untersuchungen: Hinweis vs. Nachweis",
      subtitle: "Positive & negative Blindprobe · Spezifität · Fehlerbeurteilung",
      bindings: { gA: 3, eA: 3 },
      why: "Ein verunreinigter Becher oder altes Reagenz kann jedes Ergebnis auf den Kopf stellen – Blindproben machen den Unterschied zwischen Vermutung und gültigem Beweis.",
      html: `<p>Nicht jede Beobachtung im Reagenzglas ist bereits ein sicherer Nachweis. In der Analytik unterscheidet man streng zwischen einem <strong>Hinweis</strong> (mehrere Stoffe könnten dieselbe Beobachtung hervorrufen, z. B. gelbe Flammenfarbe durch kleinste Na⁺-Spuren) und einem eindeutigen <strong>Nachweis</strong> unter gesicherten Bedingungen.</p>
<p>Um die Validität einer Untersuchung zu prüfen, setzt man zwei Kontrollen parallel zur eigentlichen Messprobe an:</p>
<ul>
<li><strong>Negative Blindprobe:</strong> Reines Lösungsmittel (meist destilliertes Wasser) plus alle Reagenzien. Sie muss negativ bleiben – reagiert sie positiv, sind Glasgeräte oder Reagenzien verunreinigt (falsch-positiv).</li>
<li><strong>Positive Blindprobe:</strong> Eine gesicherte Referenzlösung des gesuchten Stoffes plus Reagenzien. Sie muss positiv reagieren – bleibt sie negativ, ist das Reagenz verdorben oder die Bedingung falsch (falsch-negativ).</li>
</ul>
<div class="example"><strong>Beispiel</strong><p>Wenn eine lange gelagerte Fehling-Lösung mit Glucoselösung (positive Blindprobe) keinen ziegelroten Niederschlag mehr bildet, darf ein klares Ergebnis an der Apfelsaftprobe nicht als „zuckerfrei“ gedeutet werden.</p></div>
<div class="merke">Ohne saubere negative und wirksame positive Blindprobe ist ein Testergebnis analytisch nicht valide.</div>`,
      diagram: triDiagram("Drei Röhrchen sichern den Erkenntniswert", [
        ["Negativ-Probe", "H₂O + Reagenz", "Deckt Verunreinigungen und falsch-positive Signale auf.", "tube", "Soll: negativ (−)", "wenn + → verunreinigt"],
        ["Messprobe", "Unbekannte Probe", "Aussage nur gültig, wenn beide Kontrollen stimmen.", "box", "Beobachtung prüfen", "Hinweis vs. Nachweis"],
        ["Positiv-Probe", "Referenz + Reagenz", "Prüft Wirksamkeit des Reagenzes gegen falsch-negative Befunde.", "tube", "Soll: positiv (+)", "wenn − → unbrauchbar"],
      ]),
      rule: "Negative Blindprobe schließt Verunreinigung aus, positive Blindprobe belegt Reagenzaktivität; erst dann unterscheidet ein Test Hinweis und Nachweis.",
      terms: [
        ["Negative Blindprobe", "Lösungsmittel + Reagenz", "schützt vor falsch-positiven Befunden"],
        ["Positive Blindprobe", "Referenzstoff + Reagenz", "schützt vor falsch-negativen Befunden"],
      ],
      quiz: [
        "Wovor schützt dich die positive Blindprobe (Referenzlösung + Reagenz)?",
        "Vor falsch-negativen Ergebnissen durch verdorbene Reagenzien oder ungeeignete Reaktionsbedingungen.",
        "Sie spart destilliertes Wasser beim Spülen ein.",
        "Sie verwandelt jede beliebige Vermutung in ein quantitatives Ergebnis.",
        "Reagiert die sichere Referenzlösung nicht mehr, erkennt man sofort, dass das Reagenz wirkungslos geworden ist.",
      ],
      lab: makeLab("validitaet-blindproben"),
      exercises: [
        cases(
          "c12-valid-1",
          [
            cc("Im Schulversuch bildet selbst reines Leitungswasser bei AgNO₃-Zugabe einen weißen Niederschlag. Warum ist die negative Blindprobe dann mit destilliertem Wasser nötig?", "Leitungswasser enthält bereits geringe Chlorid-Spuren; nur mit deionisiertem Wasser ist der Nullwert sauber.", ["Destilliertes Wasser enthält mehr Silber.", "Leitungswasser verhindert jede Fällung."], "Leitungswasser ist für Halogenid-Tests nicht ionenfrei und würde jede Lösung falsch-positiv färben.", "Was schwimmt bereits im Trinkwasser?"),
            cc("Warum gilt eine gelbe Flammenfärbung an der Bunsenbrenner-Flamme allein meist nur als Hinweis auf Natrium?", "Schon kleinste Staub- oder Schweißspuren mit Na⁺ färben stark gelb.", ["Weil Natrium gar keine Flamme färbt.", "Weil Gelb immer Kupfer bedeutet."], "Die extreme Empfindlichkeit ohne Blindkontrolle erlaubt keinen Rückschluss auf relevante Substanzmengen.", "Wie viel Natrium reicht für gelbes Leuchten?"),
          ],
          [
            cc("Ein käuflicher Schnellteststreifen zeigt bei einem klaren Getränk „negativ“. Bei der Kontrolle mit bekannter Prüflösung bleibt der Streifen ebenfalls unverändert. Was ist gültig?", "Nichts – die Untersuchung ist ungültig, weil der Teststreifen laut Positivkontrolle nicht mehr funktionsfähig ist.", ["Das Getränk ist nachweislich frei vom Analyten.", "Das Ergebnis gilt, wenn man den Test zweimal wiederholt."], "Versagt die positive Blindprobe, ist ein negatives Messergebnis nicht aussagekräftig.", "Welchen Fehler deckt die Positivkontrolle auf?"),
            cc("Wann wird aus einem bloßen Hinweis (z. B. einheitlicher R_f-Wert) ein belastbarer Nachweis?", "Durch Kombination unabhängiger Merkmale (z. B. Co-Chromatographie + zweites Fließmittel oder spezifische Reaktion + Blindproben).", ["Durch Raten bei gutem Licht.", "Wenn zwei unterschiedliche Schüler denselben Tipp abgeben."], "Unabhängige Methoden und Kontrollproben verringern die Verwechslungsgefahr drastisch.", "Wie steigert man Spezifität in der Analytik?"),
          ],
        ),
        cases(
          "c12-valid-2",
          [
            cc("Was gehört in das Röhrchen der negativen Blindprobe?", "Genau das verwendete Lösungsmittel ohne den zu prüfenden Analyten plus dieselben Nachweisreagenzien.", ["Eine besonders hohe Konzentration des Analyten.", "Gar kein Reagenz, nur Luft."], "So prüft man, ob das Reagenz und das Lösungsmittel allein schon ein Signal auslösen.", "Welche Komponente fehlt gezielt in der Negativkontrolle?"),
            cc("Warum darf ein analytisches Testergebnis nicht ohne Quellenangabe zu Nachweisgrenzen aus dem Internet übernommen werden?", "Ohne Kenntnis der Methode und Nachweisgrenze lässt sich die Aussagekraft („nicht nachweisbar“ ≠ „null“) nicht beurteilen.", ["Weil im Internet keine Zahlen stehen.", "Weil Analytik keine Quellen kennt."], "„Unterhalb der Nachweisgrenze“ hängt direkt von der Empfindlichkeit des Verfahrens ab.", "Was bedeutet „unter der Nachweisgrenze“?"),
          ],
          [
            cc("Ein Schüler wäscht das Reagenzglas nach einem Fe³⁺-Test nicht mit destilliertem Wasser aus und testet anschließend auf Alkohole mit CAN. Was droht?", "Ein verfälschtes Farbsignal durch Restspuren (mangelnde Sauberkeit – erkennbar an der negativen Blindprobe).", ["Ein falsch-negativer Befund durch Verdampfung.", "Es bildet sich automatisch Glucose."], "Fremdionen aus verschleppten Proben führen zu Artefakten, wenn nicht sauber gespült und kontrolliert wird.", "Was lösen verschleppte Reagenzreste aus?"),
            cc("Eine Zeitung schreibt „Spuren von Nitrat nachgewiesen“ ohne Wert und Methode. Welchen analytischen Punkt fragst du zuerst nach?", "Welches quantitative Verfahren eingesetzt wurde, ob eine Blindprobe mitlief und wie der Wert zum gesetzlichen Grenzwert steht.", ["Welche Schriftart der Bericht nutzt.", "Ob das Wasser blau schmeckte."], "Erst quantitative Messmethode, Blindkontrolle und Grenzwertvergleich erlauben eine Einordnung.", "Was trennt reine Schlagzeile von validem Befund?"),
          ],
        ),
      ],
    }),

    lesson("analytik", 4, {
      id: "chromatographie-auswertung",
      title: "Chromatographie: DC und Gaschromatographie (eA)",
      subtitle: "Stationäre/mobile Phase · R_f-Wert · Co-Chromatographie · Retentionszeit",
      bindings: { eA: 3 },
      why: "Stoffgemische aus Synthesen, Lebensmitteln oder Umweltproben trennst du chromatographisch nach ihrer Wechselwirkung zwischen zwei Phasen.",
      html: `<p>Alle chromatographischen Verfahren beruhen auf der unterschiedlichen Verteilung von Stoffen zwischen einer ruhenden <strong>stationären Phase</strong> (z. B. polares Kieselgel bei der Dünnschichtchromatographie DC oder eine beschichtete Kapillarsäule in der Gaschromatographie GC/HPLC) und einer strömenden <strong>mobilen Phase</strong> (Fließmittel bzw. Trägergas).</p>
<p>Bei der <strong>DC</strong> wählt man die Polarität des Fließmittels so, dass sich die Banden sauber trennen: Ein polarer Stoff haftet stark am polaren Kieselgel und wandert langsam; ein unpolarer Stoff löst sich gut im unpolaren Fließmittel und wandert weit mit. Ausgewertet wird über den <strong>R<sub>f</sub>-Wert</strong> (Verhältnis von Substanzlaufstrecke zu Frontlaufstrecke ab Startlinie). Da R<sub>f</sub>-Werte von Platte und Fließmittel abhängen, identifiziert man sicher durch <strong>Co-Chromatographie</strong> (Referenz auf derselben Platte).</p>
<p>Bei der <strong>GC</strong> oder <strong>HPLC</strong> verlässt jeder Stoff die Säule nach seiner charakteristischen <strong>Retentionszeit t<sub>R</sub></strong> und erzeugt einen Peak, dessen <strong>Peakfläche</strong> proportional zur Stoffmenge ist (Quantifizierung).</p>
<div class="example"><strong>Beispiel</strong><p>Auf einer DC-Platte läuft die Front s<sub>F</sub> = 8,0 cm, Bande A läuft s<sub>A</sub> = 2,4 cm (R<sub>f</sub> = 0,30), Bande B läuft s<sub>B</sub> = 5,6 cm (R<sub>f</sub> = 0,70). Liegt eine mitaufgetragene Referenz genau bei 5,6 cm auf demselben R<sub>f</sub> = 0,70, entspricht das stark wahrscheinlich Stoff B.</p></div>
<div class="merke">R<sub>f</sub> = s<sub>Substanz</sub> ÷ s<sub>Front</sub> liegt zwischen 0 und 1; in GC/HPLC identifiziert t<sub>R</sub> den Stoff, während die Peakfläche die Menge angibt.</div>`,
      diagram: triDiagram("Trennen, identifizieren und quantifizieren", [
        ["Verteilung", "Stationär vs. mobil", "Unterschiedliche Haftung trennt das Gemisch in Einzelbanden.", "bars", "polar → langsam", "unpolar → schnell"],
        ["DC-Auswertung", "R_f & Co-Chromatographie", "Vergleich mit Referenz auf derselben Platte unter gleichen Bedingungen.", "box", "R_f = s_S ÷ s_F", "0 ≤ R_f ≤ 1"],
        ["GC / HPLC", "Retentionszeit & Fläche", "t_R nennt die Substanz, die Peakfläche liefert den Gehalt.", "curve-up", "t_R (Identität)", "Peakfläche (Menge)"],
      ]),
      rule: "Verteilung zwischen stationärer und mobiler Phase trennt Gemische; Co-Chromatographie (R_f) und Retentionszeit t_R identifizieren Reinstoffe.",
      terms: [
        ["Retentionsfaktor (DC)", "R<sub>f</sub> = s<sub>Substanz</sub> ÷ s<sub>Front</sub>", "ab Startlinie gemessen, 0 ≤ R_f ≤ 1"],
        ["GC / HPLC", "Retentionszeit t<sub>R</sub> & Peakfläche", "t_R qualitativ, Peakfläche quantitativ"],
      ],
      quiz: [
        "Auf einer Kieselgel-DC-Platte bleiben alle Probenflecken direkt auf der Startlinie sitzen. Wie passt du die mobile Phase an?",
        "Ein polareres Fließmittel wählen, damit die polaren Stoffe besser von der polaren stationären Phase gelöst werden.",
        "Ein noch unpolareres Fließmittel verwenden.",
        "Die Startlinie tiefer als die Fließmittelfront eintauchen.",
        "Bleibt alles am Start kleben, überwiegt die Haftung am polaren Kieselgel; ein polareres Fließmittel nimmt die Stoffe mit.",
      ],
      lab: makeLab("chromatographie-auswertung"),
      exercises: [
        rfWertGen,
        cases(
          "c12-chrom-cases",
          [
            cc("Warum vergleicht man bei der Co-Chromatographie Probe und Referenz immer auf derselben DC-Platte?", "Weil der R_f-Wert empfindlich von Schichtdicke, Kammersättigung und exakter Fließmittelzusammensetzung abhängt.", ["Weil sich Referenzstoffe sonst im Licht zersetzen.", "Damit die Laufstrecke über 1,0 steigt."], "Identische Versuchsbedingungen auf derselben Platte sichern die direkte Vergleichbarkeit.", "Welche Bedingungen schwanken zwischen zwei getrennten Läufen?"),
            cc("Welche Information liefert die Fläche unter einem Peak im Gaschromatogramm?", "Die relative Menge (Stoffmenge bzw. Konzentration) des betreffenden Bestandteils nach Kalibrierung.", ["Den Siedepunkt in Kelvin direkt ohne Eichung.", "Die Molmasse der stationären Phase."], "Größere Stoffmengen erzeugen größere Detektorsignale über die Peakbreite hinweg.", "Was wächst bei doppelter Einspritzmenge?"),
          ],
          [
            cc("Ein Gemisch zweier Ester wird im GC analysiert, aber die Peaks überlappen sich zu einem einzigen breiten Signal. Welche Maßnahme verbessert oft die Trennung?", "Die Säulentemperatur absenken oder ein langsameres Temperaturprogramm wählen.", ["Den Detektor abschalten.", "Die Startlinie auf der Platte nachzeichnen."], "Niedrigere Temperaturen verlangsamen den Übergang in die Gasphase, sodass kleine Unterschiede wirksam werden.", "Wie reagieren Retentionen in einer GC-Säule auf die Temperatur?"),
            cc("Warum trägt man bei einer DC den Probenfleck niemals so tief auf, dass er ins Fließmittel am Kammerboden eintaucht?", "Sonst löst sich die Probe direkt in das Fließmittelreservoir am Boden auf, statt nach oben zu wandern.", ["Sonst erstarrt das Kieselgel.", "Weil der R_f-Wert dann negativ wird."], "Die Startlinie muss immer deutlich oberhalb des Flüssigkeitsspiegels in der Trennkammer liegen.", "Wo soll die Probe sitzen, wenn die Front aufsteigt?"),
          ],
        ),
      ],
    }),

    lesson("analytik", 5, {
      id: "redox-titration-manganometrie",
      title: "Redox-Titration: Manganometrie (eA)",
      subtitle: "Eigenindikation mit MnO₄⁻ · Stöchiometrie · Gehaltsbestimmung",
      bindings: { eA: 3 },
      why: "Wie viel Eisen(II) oder Oxalat in einer Wasser- oder Bodenprobe gelöst ist, bestimmst du präzise durch Redox-Titration mit Kaliumpermanganat.",
      html: `<p>Bei einer <strong>Redox-Titration</strong> werden Elektronen statt Protonen zwischen Maßlösung und Probe übertragen. In der <strong>Manganometrie</strong> nutzt man eine Kaliumpermanganat-Maßlösung (MnO₄⁻, Oxidationsmittel, tiefviolett) in stark schwefelsaurer Lösung.</p>
<p>Bei der Reaktion mit Eisen(II)-Ionen gibt jedes Fe²⁺-Ion ein Elektron ab (Oxidation zu Fe³⁺), während jedes MnO₄⁻-Ion fünf Elektronen aufnimmt und zu nahezu farblosem Mn²⁺ reduziert wird:</p>
<p><strong>5 Fe²⁺ + MnO₄⁻ + 8 H₃O⁺ → 5 Fe³⁺ + Mn²⁺ + 12 H₂O</strong></p>
<p>Deshalb wirkt MnO₄⁻ als <strong>Eigenindikator</strong>: Solange noch Fe²⁺ vorliegt, entfärbt sich jeder Tropfen. Der erste überschüssige Tropfen färbt die Lösung bleibend schwach rosa – das ist der Äquivalenzpunkt.</p>
<div class="example"><strong>Beispiel</strong><p>25,0 mL Fe²⁺-Lösung verbrauchen 14,0 mL KMnO₄ (c = 0,020 mol/L). Stoffmenge n(MnO₄⁻) = 0,020 · 14,0 = 0,28 mmol. Da n(Fe²⁺) = 5 · n(MnO₄⁻) = 1,40 mmol gilt: c(Fe²⁺) = 1,40 mmol ÷ 25,0 mL = 0,0560 mol/L.</p></div>
<div class="merke">MnO₄⁻ reduziert sich im Sauren zu Mn²⁺ (5 Elektronen, Eigenindikation nach Rosa); vergiss nie den Elektronenfaktor in der Stöchiometrie!</div>`,
      diagram: triDiagram("Elektronenbilanz und Endpunkt bei MnO₄⁻", [
        ["Oxidation", "Elektronenabgabe", "5 Fe²⁺ → 5 Fe³⁺ + 5 e⁻ (oder Oxalat zu CO₂).", "arrow-down", "Reduktionsmittel", "gibt e⁻ ab"],
        ["Reduktion", "5 e⁻ auf MnO₄⁻", "Violettes Mn(+VII) wird zu farblosem Mn²⁺ (+II).", "tube", "MnO₄⁻ (violett)", "→ Mn²⁺ (farblos)"],
        ["Endpunkt", "Eigenindikator", "Erster Überschusstropfen MnO₄⁻ färbt schwach rosa.", "bars", "n(Fe²⁺) = 5·n(MnO₄⁻)", "c · V auswerten"],
      ]),
      rule: "Im Sauren nimmt 1 MnO₄⁻ fünf Elektronen auf; am ersten bleibenden Rosaton gilt die Elektronenbilanz n_e(Donator) = 5 · c(MnO₄⁻) · V(MnO₄⁻).",
      terms: [
        ["Manganometrie (Fe²⁺)", "c(Fe²⁺) = (5 · c(MnO₄⁻) · V(MnO₄⁻)) ÷ V(Probe)", "5-Elektronen-Übertragung"],
        ["Oxalat / H₂O₂", "2 MnO₄⁻ : 5 C₂O₄²⁻ bzw. 5 H₂O₂", "Faktor 2,5 gegenüber MnO₄⁻"],
      ],
      quiz: [
        "Warum braucht man bei der Titration mit Kaliumpermanganat im Sauren keinen zusätzlichen Farbindikator?",
        "Das tiefviolette MnO₄⁻-Ion entfärbt sich zu Mn²⁺; der erste überschüssige Tropfen färbt die Probe von selbst schwach rosa.",
        "Weil Permanganat einen pH-Wert von genau 7 einstellt.",
        "Weil Eisen(II)-Ionen von selbst tiefblau leuchten.",
        "Der krasse Farbkontrast zwischen intensiv violettem MnO₄⁻ und nahezu farblosem Mn²⁺ macht jeden extra Indikator überflüssig.",
      ],
      lab: makeLab("redox-titration-manganometrie"),
      exercises: [
        manganometrieGen,
        cases(
          "c12-mang-cases",
          [
            cc("Warum säuert man bei der Manganometrie mit verdünnter Schwefelsäure statt mit Salzsäure an?", "Salzsäure (Cl⁻) würde von stark oxidierendem MnO₄⁻ selbst zu Chlorgas oxidiert werden und das Ergebnis verfälschen.", ["Schwefelsäure verhindert die Farbreaktion.", "Salzsäure enthält keine Protonen."], "Chlorid-Ionen wirken gegenüber Permanganat als unerwünschtes Reduktionsmittel; Sulfat-Ionen sind dagegen stabil.", "Welches Anion wird durch MnO₄⁻ selbst oxidiert?"),
            cc("Was passiert beim Titrieren mit KMnO₄, wenn man versehentlich im Neutralen statt im Starksauren arbeitet?", "Es bildet sich schwerlöslicher brauner Braunstein (MnO₂) statt farblosem Mn²⁺ (3- statt 5-e⁻-Schritt).", ["Die Lösung bleibt farblos und braucht genauso viel Maßlösung.", "Kalium fällt metallisch aus."], "Ohne ausreichende H₃O⁺-Ionen bleibt die Reduktion bei braunem MnO₂ stehen und trübt den Endpunkt.", "Wie lauten die Produktstufen von Mn(+VII) je nach pH?"),
          ],
          [
            cc("Bei der Bestimmung von Wasserstoffperoxid gilt: 2 MnO₄⁻ + 5 H₂O₂ + 6 H₃O⁺ → 2 Mn²⁺ + 5 O₂ + 14 H₂O. Welcher stöchiometrische Faktor multipliziert n(MnO₄⁻) zur Berechnung von n(H₂O₂)?", "Faktor 2,5 (5 ÷ 2).", ["Faktor 5.", "Faktor 0,4."], "2 mol MnO₄⁻ entsprechen genau 5 mol H₂O₂, also n(H₂O₂) = 2,5 · n(MnO₄⁻).", "Teile den Koeffizienten von H₂O₂ durch den von MnO₄⁻."),
            cc("Ein Schüler stoppt erst, als die gesamte Probe tief dunkelviolett leuchtet. Welchen systematischen Fehler hat das berechnete c(Fe²⁺)?", "Ein zu hoher Wert, weil überschüssiges Volumen jenseits des Äquivalenzpunkts abgelesen wurde.", ["Ein zu niedriger Wert.", "Der Fehler gleicht sich durch doppeltes Ablesen aus."], "Jeder Milliliter nach dem ersten Rosaton vergrößert V(MnO₄⁻) und täuscht mehr Fe²⁺ vor.", "Wie wirkt sich ein zu großes Verbrauchsvolumen V im Zähler aus?"),
          ],
        ),
      ],
    }),

    lesson("analytik", 6, {
      id: "komplexometrische-titration-edta",
      title: "Komplexometrische Titration mit EDTA (eA)",
      subtitle: "Wasserhärte · Eriochromschwarz T · 1 : 1-Chelatstöchiometrie",
      bindings: { eA: 3 },
      why: "Ob Waschmittel richtig dosiert sind oder Leitungen verkalken, misst man exakt über die komplexometrische Bestimmung von Ca²⁺ und Mg²⁺.",
      html: `<p>Bei der <strong>komplexometrischen Titration</strong> reagiert ein Metall-Kation mit dem sechszähnigen Chelatliganden <strong>EDTA</strong> (Ethylendiamintetraacetat) im stets gleichen Stoffmengenverhältnis <strong>1 : 1</strong> zu einem extrem stabilen, wasserlöslichen Chelatkomplex.</p>
<p>Zur Bestimmung der <strong>Gesamthärte</strong> von Wasser (Summe aus Ca²⁺ und Mg²⁺) puffert man auf pH ≈ 10 und gibt wenig Indikator <strong>Eriochromschwarz T (Erio T)</strong> zu. Erio T bildet zunächst einen schwächeren, <strong>weinroten</strong> Komplex mit Mg²⁺. Sobald jedes Ca²⁺- und Mg²⁺-Ion vom viel stärkeren EDTA-Liganden gebunden ist, wird Erio T verdrängt und erscheint in seiner freien, <strong>rein blauen</strong> Form – der Äquivalenzpunkt ist erreicht.</p>
<div class="example"><strong>Beispiel</strong><p>100 mL Leitungswasser verbrauchen 18,0 mL EDTA-Maßlösung (c = 0,010 mol/L). n(EDTA) = 0,180 mmol ⇒ c(Ca²⁺ + Mg²⁺) = 1,80 mmol/L. Da 1 °dH (Grad deutscher Härte) 0,1783 mmol/L entspricht, beträgt die Wasserhärte 1,80 ÷ 0,1783 ≈ 10,1 °dH (Bereich „mittel“).</p></div>
<div class="merke">EDTA bindet zweiwertige Metall-Kationen exakt im Verhältnis 1 : 1; am Äquivalenzpunkt verdrängt EDTA den Indikator Erio T (Weinrot → Blau).</div>`,
      diagram: triDiagram("Indikatorwechsel bei der EDTA-Titration", [
        ["Vor Zugabe", "Erio T am Mg²⁺", "Schwacher Metall-Indikator-Komplex färbt weinrot.", "tube", "[Mg(Ind)]", "weinrot"],
        ["Titration", "EDTA verdrängt", "EDTA bindet freie Ca²⁺ und Mg²⁺ im Verhältnis 1 : 1.", "arrow-down", "+ EDTA⁴⁻", "stabiler Chelatkomplex"],
        ["Äquivalenzpunkt", "Freier Indikator", "Letztes Mg²⁺ geht an EDTA; Lösung schlägt nach Reinblau um.", "tube", "Ind frei (pH 10)", "rein blau ✓"],
      ]),
      rule: "1 : 1-Stöchiometrie n(M²⁺) = c(EDTA) · V(EDTA); Erio T schlägt bei pH 10 von Weinrot nach Reinblau um; 1 °dH ≈ 0,1783 mmol/L.",
      terms: [
        ["Wasserhärte (1 : 1)", "c(M²⁺) = (c(EDTA) · V(EDTA)) ÷ V(Probe)", "Stoffmenge in mmol ÷ Volumen in L = mmol/L"],
        ["Härtebereiche", "weich < 1,5 · mittel 1,5–2,5 · hart > 2,5 mmol/L", "1 °dH = 0,1783 mmol/L"],
      ],
      quiz: [
        "Warum wird vor der komplexometrischen Titration mit Erio T ein NH₃/NH₄⁺-Puffer (pH ≈ 10) zugegeben?",
        "Erio T zeigt nur um pH 10 einen scharfen Wechsel von Weinrot nach Blau, und die mehrfach deprotonierte Form von EDTA bindet dort vollständig.",
        "Damit die Metall-Ionen als Carbonate ausfallen.",
        "Damit das Glas der Bürette weicher wird.",
        "Indikatorfarbe und Bindungsfähigkeit des sechszähnigen EDTA-Liganden hängen stark vom pH-Wert ab.",
      ],
      lab: makeLab("komplexometrische-titration-edta"),
      exercises: [
        edtaHaerteGen,
        cases(
          "c12-edta-cases",
          [
            cc("Warum reagiert jedes Ca²⁺- und Mg²⁺-Ion unabhängig von seinem Ionenradius mit genau einem EDTA⁴⁻-Ion?", "EDTA ist sechszähnig und umhüllt genau ein zentrales Metallkation oktaedrisch (1 : 1).", ["Weil EDTA nur ein Donoratom besitzt.", "Weil immer drei EDTA-Ionen pro Kation nötig sind."], "Alle sechs Donoratome desselben EDTA-Anions greifen am selben Metallzentrum an.", "Wie viele Bindungsstellen bietet ein EDTA⁴⁻-Ion?"),
            cc("Welche Härtestufe liegt vor, wenn eine Wasserprobe genau 2,8 mmol/L Erdalkalimetall-Ionen enthält?", "Hart (über 2,5 mmol/L bzw. über 14 °dH).", ["Weich (unter 1,5 mmol/L).", "Mittel (1,5 bis 2,5 mmol/L)."], "Oberhalb von 2,5 mmol/L spricht man gesetzlich von hartem Wasser.", "Vergleiche 2,8 mmol/L mit den Schwellenwerten 1,5 und 2,5."),
          ],
          [
            cc("Wenn reines destilliertes Wasser nur Ca²⁺-Ionen, aber gar kein Mg²⁺ enthielte, bleibt der Erio-T-Umschlag oft schleppend. Warum hilft ein Tropfen Mg-EDTA-Komplex?", "Erio T bildet den intensiven weinroten Startkomplex zuverlässig nur mit Mg²⁺, ohne die Ca²⁺-Bilanz zu verändern.", ["Weil Mg²⁺ dann wie Calcium mit 2 : 1 reagiert.", "Weil EDTA kein Calcium binden kann."], "Im Mg-EDTA-Zusatz bringt jedes Mg²⁺ sein eigenes EDTA mit; erst freies Ca²⁺ tauscht aus, sodass Mg²⁺ am Ende scharf umschlägt.", "Wie ändert ein fertiger 1 : 1-Mg-EDTA-Komplex den Gesamtverbrauch?"),
            cc("Warum bildet hartes Wasser beim Erhitzen im Wasserkocher vermehrt Kesselstein (CaCO₃)?", "Beim Erwärmen entweicht CO₂ aus dem gelösten Calciumhydrogencarbonat, sodass schwerlösliches CaCO₃ ausfällt.", ["EDTA verdampft ab 80 °C.", "Magnesium wird zu festem Metall reduziert."], "Das Kalk-Kohlensäure-Gleichgewicht verschiebt sich bei CO₂-Verlust nach der Seite des festen CaCO₃.", "Was passiert mit der CO₂-Löslichkeit beim Kochen?"),
          ],
        ),
      ],
    }),

    lesson("analytik", 7, {
      id: "fotometrie-lambert-beer",
      title: "Quantitative Fotometrie und Lambert-Beersches Gesetz (eA)",
      subtitle: "Absorptionsmaximum · Kalibriergerade · Exaktheit der Gehaltsbestimmung",
      bindings: { eA: 3 },
      why: "Farbige Lösungen wie Komplexe, Nitrit-Azofarbstoffe oder Phosphat-Blau misst man schnell und berührungslos über die Lichtabschwächung im Fotometer.",
      html: `<p>Ein Fotometer durchstrahlt eine Probelösung in einer Küvette der Schichtdicke <strong>d</strong> mit Licht einer ausgewählten Wellenlänge <strong>λ</strong> und misst die <strong>Extinktion E = lg(I₀ / I)</strong> (Absorbanz). Vor jeder Messung bestimmt man das <strong>Absorptionsmaximum λ<sub>max</sub></strong> aus dem Absorptionsspektrum: Dort ist die Steigung am größten und der Messfehler am kleinsten.</p>
<p>Bei verdünnten Lösungen gilt das <strong>Lambert-Beersche Gesetz</strong>:</p>
<p><strong>E = ε · c · d</strong></p>
<p>Hierbei ist <strong>ε</strong> der stoff- und wellenlängenabhängige molare dekadische Extinktionskoeffizient. Trägt man die Extinktion bekannter Standardlösungen gegen die Konzentration auf, entsteht eine lineare <strong>Kalibriergerade</strong> durch den Ursprung. Aus ihr lässt sich jede unbekannte Konzentration grafisch oder rechnerisch bestimmen – begrenzt durch Eigenabsorption, Streulicht, chemische Gleichgewichte bei hoher Konzentration oder verschmutzte Küvetten.</p>
<div class="example"><strong>Beispiel</strong><p>Bei λ<sub>max</sub> = 580 nm, ε = 2400 L/(mol·cm) und d = 1,0 cm liefert eine 0,25 mmol/L-Lösung (= 0,00025 mol/L) die Extinktion E = 2400 · 0,00025 · 1,0 = 0,600. Misst man an einer unbekannten Probe E = 0,480, folgt c = 0,480 ÷ (2400 · 1,0) = 0,20 mmol/L.</p></div>
<div class="merke">Messung am Absorptionsmaximum liefert höchste Empfindlichkeit; nach Lambert-Beer ist E direkt proportional zu c und d, solange die Lösung verdünnt bleibt.</div>`,
      diagram: triDiagram("Vom Spektrum zur unbekannten Konzentration", [
        ["λ_max Spektrum", "λ_max im Spektrum", "Höchste Empfindlichkeit und geringste Fehler bei schmalen Peaks.", "curve-up", "E(λ) Peak", "λ_max wählen"],
        ["Messprinzip", "Lambert-Beer: E = ε·c·d", "Lichtabschwächung steigt proportional mit c und d.", "bars", "I₀ → Küvette", "→ I (geschwächt)"],
        ["Auswertung", "Kalibriergerade", "Bekannte Standards liefern Steigung ε·d für die Probe.", "curve-up", "Standards (R²)", "Probe ablesen"],
      ]),
      rule: "Am Absorptionsmaximum λ_max gilt für verdünnte Lösungen E = ε · c · d; eine Kalibriergerade verknüpft Messwerte und Konzentration.",
      terms: [
        ["Lambert-Beersches Gesetz", "E = ε · c · d", "ε in L/(mol·cm), c in mol/L, d in cm"],
        ["Kalibriergerade", "c = E ÷ Steigung", "Steigung = ε · d bei konstanter Küvette"],
      ],
      quiz: [
        "Warum misst man die Extinktion einer Kalibrierreihe möglichst bei der Wellenlänge des Absorptionsmaximums λ_max?",
        "Dort ändert sich die Extinktion mit der Konzentration am stärksten (maximale Empfindlichkeit) und kleine Wellenlängenfehler stören kaum.",
        "Weil nur am Maximum die Küvette durchsichtig wird.",
        "Weil sonst keine Lichtquelle existiert.",
        "Auf der flachen Kuppe des Peaks bleibt ε stabil, während die Steigung E(c) maximal groß ist.",
      ],
      lab: makeLab("fotometrie-lambert-beer"),
      exercises: [
        lambertBeerGen,
        cases(
          "c12-foto-cases",
          [
            cc("Warum nimmt man vor der eigentlichen Messreihe mit dem Fotometer einen Nullabgleich (Blindwert) mit reinem Lösungsmittel in derselben Küvette vor?", "Um Reflexionsverluste an den Küvettenwänden und Eigenabsorption des Lösungsmittels abzuziehen.", ["Um den Extinktionskoeffizienten ε zu verdoppeln.", "Damit das Lösungsmittel verdampft."], "Nur die Absorption des gelösten Stoffes darf in die Extinktion eingehen.", "Welche unerwünschten Lichtverluste entstehen schon an einer leeren/mit Wasser gefüllten Küvette?"),
            cc("Wie verändert sich die Extinktion nach Lambert-Beer, wenn man statt einer 1-cm-Küvette eine 2-cm-Küvette mit derselben Lösung verwendet?", "Sie verdoppelt sich (E ist direkt proportional zu d).", ["Sie halbiert sich.", "Sie bleibt gleich."], "In E = ε · c · d geht die Schichtdicke d linear ein.", "Prüfe den Faktor d in E = ε · c · d."),
          ],
          [
            cc("Bei sehr hohen Konzentrationen flacht eine Kalibriergerade oft nach unten ab und weicht vom linearen Verlauf ab. Warum?", "Bei hoher Teilchendichte beeinflussen Wechselwirkungen und Dissoziationsgleichgewichte ε sowie das Streulicht die Messung.", ["Weil das Gesetz bei kleinen Konzentrationen nicht gilt.", "Weil Photonen bei hohen Konzentrationen beschleunigt werden."], "Das Lambert-Beersche Gesetz ist ein Grenzgesetz für ausreichend verdünnte Lösungen ohne Assoziation/Dissoziationsverschiebung.", "Warum muss man zu konzentrierte Proben vor dem Messen verdünnen?"),
            cc("Eine Kalibriergerade hat im Excel-Diagramm eine leicht negative Achsenverschiebung und zwei stark streuende Punkte. Wie verbesserst du die Exaktheit der Gehaltsbestimmung?", "Messreihe durch Verdünnungsfehler-Kontrolle, saubere Küvetten und Dreifachmessung je Standard überprüfen.", ["Die Punkte einfach weglassen, bis eine Gerade passt.", "Eine andere Maßeinheit für die Konzentration erfinden."], "Exakte quantitative Analytik sichert saubere Kalibrierstandards, Verdünnungsreihen und Blindwertabgleich.", "Wie beurteilst und verbesserst du die Kalibriergerade?"),
          ],
        ),
      ],
    }),
  ],
};
