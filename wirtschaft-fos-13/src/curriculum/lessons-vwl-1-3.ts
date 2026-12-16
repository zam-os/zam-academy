import type { Lesson } from "../model/types";
import { lesson } from "./lesson";

/** VWL 13 LB 1 bis 3 (beide Lehrplanstände). */
export const LESSONS_VWL_1_3: Lesson[] = [
  /* ------------------------------------------------ LB 1 Konzeptionen und Fiskalpolitik */
  lesson({
    id: "wp-ziele",
    stage: "wp",
    title: "Wirtschaftspolitische Ziele und Zielkonflikte",
    intro: "Niedrige Preise, viele Jobs, stetiges Wachstum, ausgeglichener Handel: Warum heißt das Viereck magisch?",
    text: [
      "§ 1 des Stabilitätsgesetzes von 1967 verpflichtet Bund und Länder, das gesamtwirtschaftliche Gleichgewicht zu beachten. Genannt sind vier Ziele: Stabilität des Preisniveaus, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht und stetiges, angemessenes Wirtschaftswachstum, und zwar im Rahmen der marktwirtschaftlichen Ordnung. Weil sich alle vier selten gleichzeitig erreichen lassen, spricht man vom magischen Viereck. Oft werden eine gerechte Einkommens- und Vermögensverteilung und der Schutz der Umwelt ergänzt; dann ist es ein Sechseck.",
      "Zwischen Zielen gibt es Harmonie, Neutralität oder Konflikt. Wachstum und Beschäftigung gehen meist Hand in Hand. Läuft die Wirtschaft aber auf Hochtouren, steigen Löhne und Preise: Beschäftigung und Preisstabilität geraten in Konflikt. Hohe Zinsen gegen Inflation bremsen Investitionen. Mehr Produktion kann die Umwelt belasten, muss es aber nicht, wenn sie mit weniger Ressourcen auskommt. Wirtschaftspolitik heißt deshalb, Prioritäten zu setzen, und das ist eine politische, keine rein fachliche Frage.",
    ],
    example:
      "Ein Modellland senkt in der Rezession die Steuern und baut Schienen aus. Die Arbeitslosenquote fällt von 8 % auf 5 %, die Wirtschaft wächst. Zugleich steigt die Inflationsrate von 1 % auf 4 %, weil Baufirmen ausgelastet sind, und die Schulden nehmen zu. Zwei Ziele wurden erreicht, zwei geraten in Gefahr.",
    takeaway:
      "Magisches Viereck (§ 1 StabG): Preisniveaustabilität, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht, stetiges und angemessenes Wachstum. Konflikte zwischen den Zielen verlangen politische Prioritäten.",
    sources: ["stabg1", "destatis-vgr", "svr"],
    quiz: [
      "Welches Ziel steht nicht in § 1 des Stabilitätsgesetzes?",
      "Gerechte Einkommensverteilung",
      "Außenwirtschaftliches Gleichgewicht",
      "Hoher Beschäftigungsstand",
      "Verteilungsgerechtigkeit und Umweltschutz sind Erweiterungen des Vierecks, nicht Teil des Gesetzestextes.",
    ],
    sort: {
      instruction: "Harmonie oder Konflikt?",
      categories: ["Zielharmonie", "Zielkonflikt"],
      cases: [
        ["Mehr Wachstum schafft mehr Arbeitsplätze.", 0, "Beide Ziele unterstützen einander."],
        ["Vollbeschäftigung führt zu stark steigenden Löhnen und Preisen.", 1, "Beschäftigung gegen Preisstabilität."],
        ["Die Dämmung von Schulen spart Energie und gibt dem Handwerk Aufträge.", 0, "Umwelt und Beschäftigung gewinnen."],
        ["Hohe Zinsen bremsen die Inflation und die Investitionen.", 1, "Preisstabilität gegen Wachstum."],
      ],
    },
    tasks: [
      [
        "Wähle zwei Ziele des magischen Vierecks und erkläre einen Zielkonflikt Schritt für Schritt.",
        "Beginne mit einer Maßnahme.",
        "Zeige die Wirkungskette bis zum zweiten Ziel.",
        "Ich wähle hohen Beschäftigungsstand und Preisstabilität. Der Staat vergibt viele Bauaufträge. Die Betriebe stellen Menschen ein, die Arbeitslosigkeit sinkt. Sind fast alle Fachkräfte beschäftigt, müssen Betriebe höhere Löhne bieten. Diese Kosten geben sie über die Preise weiter, zugleich kaufen mehr Haushalte ein. Das Preisniveau steigt. Das eine Ziel wird auf Kosten des anderen erreicht.",
        "Zwei Ziele sind richtig benannt.",
        "Die Wirkungskette ist lückenlos.",
        "Der Konflikt ist ausdrücklich formuliert.",
      ],
      [
        "Eine Partei fordert, „Klimaneutralität“ in das Stabilitätsgesetz aufzunehmen. Erörtere den Vorschlag.",
        "Welche Harmonien und Konflikte entstehen mit den vorhandenen Zielen?",
        "Was ändert ein Gesetz, das nur Ziele nennt?",
        "Dafür spricht, dass Umweltschäden Wohlstand kosten und Wirtschaftspolitik sie bisher leicht übersieht. Ein Ziel im Gesetz müsste bei jeder Entscheidung mitbedacht werden. Konflikte entstehen, wenn Auflagen kurzfristig Produktion verteuern; Harmonie, wenn neue Technik Arbeitsplätze schafft. Dagegen lässt sich sagen, dass mehr Ziele das Gesetz unübersichtlicher machen und es für Klimaschutz schon eigene Gesetze gibt. Außerdem erzwingt § 1 keine bestimmte Maßnahme. Ich halte die Aufnahme für sinnvoll, weil sie die Abwägung sichtbar macht, sie ersetzt aber keine wirksamen Instrumente.",
        "Pro und Kontra sind aufgeführt.",
        "Beziehungen zu bestehenden Zielen sind einbezogen.",
        "Die begrenzte Wirkung eines Zielkatalogs ist erkannt.",
      ],
    ],
    diagram: {
      title: "Ziele und ihre Beziehungen",
      layout: "cards",
      parts: [
        ["Viereck", "vier Ziele im Gesetz", "§ 1 StabG, 1967", "Preise, Beschäftigung, Außenwirtschaft und Wachstum sollen zugleich erreicht werden."],
        ["Harmonie", "Wachstum und Jobs", "Ziele fördern sich", "Steigt die Produktion, werden meist mehr Arbeitskräfte gebraucht."],
        ["Konflikt", "Jobs und Preise", "Ziele behindern sich", "Bei voller Auslastung steigen Löhne und Preise. Dann muss die Politik abwägen."],
      ],
    },
  }),
  lesson({
    id: "wp-konzeptionen",
    stage: "wp",
    title: "Angebots- und nachfrageorientierte Wirtschaftspolitik",
    intro: "Die Wirtschaft lahmt. Soll der Staat Geld ausgeben oder Hindernisse abbauen? Zwei Denkschulen streiten.",
    text: [
      "Die nachfrageorientierte Konzeption geht auf John Maynard Keynes zurück. Sie hält Marktwirtschaften für instabil: Bricht die Nachfrage ein, fahren Betriebe die Produktion zurück, Menschen verlieren ihr Einkommen, und die Nachfrage sinkt weiter. Der Staat soll gegensteuern (antizyklische Fiskalpolitik): in der Krise mehr ausgeben und Steuern senken, auch mit Krediten (deficit spending), im Aufschwung sparen und die Schulden tilgen. Kritik: Maßnahmen wirken oft zu spät, im Aufschwung wird selten gespart, Schulden und Preise steigen, und Strukturprobleme bleiben.",
      "Die angebotsorientierte Konzeption, verbunden mit dem Monetarismus Milton Friedmans, hält Märkte für grundsätzlich stabil. Wachstum entsteht, wenn sich Investitionen lohnen. Der Staat soll verlässliche Bedingungen schaffen: niedrige Unternehmenssteuern, wenig Bürokratie, flexible Arbeitsmärkte, Wettbewerb, stetige Geldpolitik, ausgeglichene Haushalte. Kritik: Gewinne werden nicht automatisch investiert, Lasten treffen eher Menschen mit niedrigen Einkommen, und bei fehlender Nachfrage hilft ein besseres Angebot wenig. In der Praxis mischen Regierungen beides. Welche Ausrichtung gerade überwiegt, erkennst du am Koalitionsvertrag, am Haushalt und am Jahreswirtschaftsbericht der Bundesregierung.",
    ],
    example:
      "Dieselbe Krise, zwei Antworten. Nachfrageorientiert: 20 Mrd. € für Schulen und Bahn, höhere Zuschüsse für Familien. Angebotsorientiert: bessere Abschreibungsmöglichkeiten für Maschinen, schnellere Genehmigungen, niedrigere Lohnnebenkosten. Eine Investitionsprämie passt zu beiden: Sie schafft Nachfrage nach Maschinen und stärkt das künftige Angebot.",
    takeaway:
      "Nachfrageorientiert (Keynes): Der Staat gleicht Nachfrageausfälle antizyklisch aus. Angebotsorientiert (Friedman): Der Staat verbessert dauerhaft die Bedingungen für Investitionen. Reale Politik kombiniert beide.",
    sources: ["svr", "bpb", "bmf-finanzen"],
    quiz: [
      "Welche Maßnahme ist typisch nachfrageorientiert?",
      "Ein kreditfinanziertes Programm für den Bau von Schulen in der Rezession",
      "Der Abbau von Genehmigungspflichten",
      "Eine dauerhafte Senkung der Körperschaftsteuer",
      "Der Staat ersetzt fehlende private Nachfrage und nimmt dafür in der Krise ein Defizit in Kauf.",
    ],
    sort: {
      instruction: "Zu welcher Konzeption passt die Aussage oder Maßnahme am besten?",
      categories: ["Nachfrageorientiert", "Angebotsorientiert"],
      cases: [
        ["„Ohne Aufträge stellt niemand ein, egal wie niedrig die Steuern sind.“", 0, "Engpass ist die Nachfrage."],
        ["„Wer Gewinne erwartet, investiert und schafft Arbeitsplätze.“", 1, "Gewinnerwartung als Motor."],
        ["Im Aufschwung Rücklagen bilden, in der Krise ausgeben", 0, "Antizyklische Fiskalpolitik."],
        ["Geldmenge stetig und berechenbar wachsen lassen", 1, "Eine Regel des Monetarismus."],
        ["Einmalzahlung an alle Haushalte mit kleinem Einkommen", 0, "Sie stärkt den Konsum."],
      ],
    },
    tasks: [
      [
        "Stelle die Annahmen beider Konzeptionen über Märkte, die Ursache von Krisen und die Aufgabe des Staates gegenüber.",
        "Lege gedanklich eine Tabelle mit drei Zeilen an.",
        "Formuliere zu jeder Zeile einen Satz pro Konzeption.",
        "Märkte: Nach Keynes können sie längere Zeit im Ungleichgewicht bleiben; nach Friedman finden sie von selbst zurück. Krisen: Nachfrageorientierte sehen fehlende Nachfrage als Ursache, Angebotsorientierte schlechte Bedingungen für Investitionen oder falsche staatliche Eingriffe. Staat: Er soll nach Keynes aktiv gegen die Konjunktur steuern, nach der Angebotspolitik nur einen verlässlichen Rahmen setzen und sich mit Ausgaben zurückhalten.",
        "Drei Vergleichspunkte sind behandelt.",
        "Beide Positionen sind sachlich richtig.",
        "Die Gegenüberstellung ist direkt vergleichend.",
      ],
      [
        "In einem Land fehlen Fachkräfte, Betriebe sind ausgelastet, trotzdem wächst die Wirtschaft kaum. Eine Regierung plant ein Ausgabenprogramm von 30 Mrd. € für den privaten Konsum. Vertritt begründet deinen Standpunkt.",
        "Liegt der Engpass bei der Nachfrage oder beim Angebot?",
        "Welche Argumente der Gegenseite nimmst du ernst?",
        "Ich halte das Programm für falsch. Die Betriebe sind ausgelastet, mehr Konsum trifft also auf fehlendes Angebot. Die Folge wären vor allem höhere Preise und mehr Importe. Der Engpass liegt bei Arbeitskräften und Produktivität. Sinnvoller wären Ausbildung, Anerkennung ausländischer Abschlüsse, Kinderbetreuung und digitale Technik. Richtig am Vorschlag ist, dass Haushalte mit wenig Einkommen Unterstützung brauchen; das lässt sich aber gezielt statt breit lösen. Wäre die Wirtschaft unterausgelastet, würde ich anders urteilen.",
        "Die Diagnose ist aus den Angaben abgeleitet.",
        "Ein Gegenargument ist gewürdigt.",
        "Der eigene Standpunkt ist klar und begründet.",
      ],
    ],
    diagram: {
      title: "Antizyklisch gegen die Konjunktur",
      layout: "chart",
      shape: "wave",
      xAxis: "Zeit",
      yAxis: "Produktion",
      parts: [
        ["Aufschwung", "Staat spart", "Überschüsse bilden", "Nach Keynes soll der Staat jetzt Ausgaben senken und Schulden tilgen."],
        ["Abschwung", "Nachfrage fällt", "Produktion sinkt", "Betriebe kürzen, Einkommen und Konsum sinken. Der Abschwung verstärkt sich."],
        ["Erholung", "Staat gibt aus", "deficit spending", "Mehr Ausgaben und niedrigere Steuern sollen die Nachfrage anschieben. Wirkt das zu spät, heizt es den nächsten Aufschwung an."],
      ],
    },
  }),
  lesson({
    id: "wp-fiskalpolitik",
    stage: "wp",
    title: "Fiskalpolitik und ihre Wirkung",
    intro: "Der Staat gibt 10 Milliarden aus. Kann die Wirtschaft dadurch um mehr als 10 Milliarden wachsen?",
    text: [
      "Fiskalpolitik heißt, mit Einnahmen und Ausgaben des Staates die Wirtschaft zu beeinflussen. Bei zusätzlichen Ausgaben entsteht zuerst Nachfrage in gleicher Höhe. Die beauftragten Betriebe zahlen Löhne, die Beschäftigten geben einen Teil davon wieder aus, andere Betriebe verdienen daran. So wandert der Impuls durch die Wirtschaft. Im einfachen Modell beträgt die Gesamtwirkung Impuls mal Multiplikator 1 / (1 − c), wobei c der Anteil ist, der in jeder Runde wieder für heimische Güter ausgegeben wird.",
      "In Wirklichkeit ist die Wirkung kleiner. Ein Teil des Geldes wird gespart, versteuert oder für Importe ausgegeben. Haushalte und Betriebe können sich zurückhalten, weil sie später höhere Steuern erwarten. Nimmt der Staat viele Kredite auf, können Zinsen und Baupreise steigen und private Investitionen verdrängen (crowding-out). Dazu kommen Zeitverzögerungen: erkennen, beschließen, umsetzen, wirken. Vergangene Programme zeigen: Schnell wirken gezielte, zeitlich begrenzte Maßnahmen bei freien Kapazitäten. Vorgezogene Käufe, etwa durch eine Abwrackprämie, fehlen später.",
    ],
    example:
      "Impuls 10 Mrd. €, c = 40 %. Runde 1: 10 Mrd. €, Runde 2: 4 Mrd. €, Runde 3: 1,6 Mrd. € und so weiter. Multiplikator = 1 / 0,6 = 1,67, Gesamtwirkung rund 16,7 Mrd. €. Verdrängt das Programm 3 Mrd. € private Investitionen, bleiben 7 · 1,67 = 11,7 Mrd. €.",
    takeaway:
      "Multiplikator = 1 / (1 − c). Sparen, Steuern, Importe, Verdrängung und Zeitverzögerung verkleinern die Wirkung. Fiskalpolitik wirkt am ehesten bei freien Kapazitäten, gezielt und rechtzeitig.",
    sources: ["svr", "bmf-finanzen", "bpb"],
    quiz: [
      "Wodurch wird der Multiplikator kleiner?",
      "Ein größerer Teil des Einkommens fließt in Importe.",
      "Haushalte geben einen größeren Teil für heimische Güter aus.",
      "Der Staat erhöht seinen Impuls.",
      "Geld, das ins Ausland fließt, schafft im Inland in der nächsten Runde keine Nachfrage. Die Höhe des Impulses ändert den Multiplikator nicht.",
    ],
    sort: {
      instruction: "Verstärkt oder schwächt der Umstand die Wirkung eines Konjunkturprogramms?",
      categories: ["Verstärkt", "Schwächt"],
      cases: [
        ["Viele Baufirmen haben freie Kapazitäten.", 0, "Aufträge führen zu mehr Produktion statt zu höheren Preisen."],
        ["Haushalte sparen den Zuschuss aus Angst vor Arbeitslosigkeit.", 1, "Das Geld wandert nicht weiter."],
        ["Das Geld geht an Haushalte, die fast ihr ganzes Einkommen ausgeben.", 0, "c ist groß."],
        ["Das Programm startet erst im nächsten Aufschwung.", 1, "Die Zeitverzögerung macht es wirkungslos oder schädlich."],
        ["Private Bauherren finden keine Handwerker mehr.", 1, "Verdrängung privater Investitionen."],
      ],
    },
    tasks: [
      [
        "Erkläre den Multiplikatoreffekt am Beispiel eines neuen Schwimmbads, das eine Stadt bauen lässt.",
        "Wer verdient zuerst, wer danach?",
        "Wo geht Geld verloren?",
        "Die Stadt bezahlt die Baufirma. Diese zahlt Löhne und kauft Fliesen. Die Beschäftigten geben einen Teil ihres Lohns im Ort aus, zum Beispiel im Gasthaus. Die Wirtin verdient mehr und kauft wiederum ein. Jede Runde ist kleiner, weil ein Teil gespart, als Steuer gezahlt oder für Waren von außerhalb ausgegeben wird. Am Ende ist die gesamte Nachfrage höher als die ursprüngliche Ausgabe der Stadt.",
        "Mindestens drei Runden sind beschrieben.",
        "Das Versickern in jeder Runde ist erklärt.",
        "Das Ergebnis ist richtig formuliert.",
      ],
      [
        "Bewerte eine befristete Senkung der Umsatzsteuer um 3 Prozentpunkte als Mittel gegen eine Rezession. Beziehe die Grundsätze der Sozialen Marktwirtschaft ein.",
        "Wer profitiert, und geben die Händler die Senkung weiter?",
        "Greift die Maßnahme in einzelne Märkte ein?",
        "Vorteil: Sie wirkt schnell, verzerrt den Wettbewerb kaum, weil sie fast alle Güter betrifft, und ist damit marktkonform. Haushalte mit kleinem Einkommen geben fast alles aus und werden relativ stärker entlastet. Nachteile: Händler müssen die Senkung nicht weitergeben; wer viel kauft, spart in Euro am meisten. Große Käufe werden vorgezogen und fehlen nach Ablauf. Der Steuerausfall erhöht die Schulden. Ich halte sie für vertretbar, wenn die Rezession aus fehlendem Konsum entsteht. Gezielte Hilfen für Haushalte mit kleinem Einkommen wirken je eingesetztem Euro aber wahrscheinlich stärker und entsprechen dem sozialen Ausgleich besser.",
        "Wirkungen und Folgen sind abgewogen.",
        "Der Bezug zur Sozialen Marktwirtschaft ist hergestellt.",
        "Das Urteil nennt eine Bedingung oder Alternative.",
      ],
    ],
    diagram: {
      title: "Der Impuls wird mit jeder Runde kleiner",
      layout: "bars",
      weights: [100, 40, 16],
      parts: [
        ["1. Runde", "10 Mrd. €", "Staatsauftrag", "Der Staat gibt aus, Betriebe und Beschäftigte verdienen."],
        ["2. Runde", "4 Mrd. €", "40 % werden ausgegeben", "60 % werden gespart, versteuert oder für Importe verwendet."],
        ["3. Runde", "1,6 Mrd. €", "wieder 40 %", "Die Runden werden immer kleiner. Alle zusammen ergeben rund 16,7 Mrd. €."],
      ],
    },
    lab: "fiskal",
    practice: "fiskal",
  }),
  lesson({
    id: "wp-staatsverschuldung",
    stage: "wp",
    title: "Staatsverschuldung und Schuldenbremse",
    intro: "Sind Schulden eine Last für deine Generation oder eine Investition in deine Zukunft? Es kommt darauf an, wofür.",
    text: [
      "Um Schulden vergleichen zu können, bezieht man sie auf die Wirtschaftsleistung. Die Schuldenstandsquote ist der gesamte Schuldenstand in Prozent des BIP, die Defizitquote die Neuverschuldung eines Jahres in Prozent des BIP. In der EU gelten Referenzwerte von 60 % und 3 %. In Deutschland begrenzt die Schuldenbremse in Artikel 109 und 115 des Grundgesetzes die Kredite: Der Bund darf unabhängig von der Konjunktur höchstens 0,35 % des BIP aufnehmen, seit 2025 gilt das auch für die Länder zusammen. Ausnahmen gibt es für die Konjunktur und für Notlagen. Seit 2025 werden Verteidigungs- und bestimmte Sicherheitsausgaben, soweit sie 1 % des BIP übersteigen, nicht mitgerechnet; dazu kommt ein kreditfinanziertes Sondervermögen für Infrastruktur und Klimaneutralität.",
      "Für Schulden spricht, dass Brücken, Schulen oder Klimaschutz auch künftigen Generationen nützen und diese sich an den Kosten beteiligen können. In Krisen stabilisieren Kredite die Wirtschaft. Dagegen spricht die Zinslast, die Spielraum nimmt, die Gefahr höherer Zinsen und der Vertrauensverlust bei sehr hohen Schulden. Ob die Quote steigt oder sinkt, hängt vom Primärsaldo (Saldo ohne Zinsen) und vom Verhältnis zwischen Zins und Wachstum ab. Wächst das BIP schneller, als die Schulden verzinst werden, kann die Quote sinken, obwohl die Schulden in Euro steigen.",
    ],
    example:
      "BIP 4.000 Mrd. €, Schulden 2.600 Mrd. €: Quote 65 %. Neue Kredite 100 Mrd. € (Defizitquote 2,5 %), nominales Wachstum 5 %: Schulden 2.700 Mrd. €, BIP 4.200 Mrd. €, Quote 64,29 %. Die Schulden sind gestiegen, die Quote ist gesunken.",
    takeaway:
      "Entscheidend ist nicht nur die Höhe der Schulden, sondern ihr Verhältnis zum BIP, die Zinslast und der Zweck. Die Schuldenbremse steht in Artikel 109 und 115 GG, die EU-Referenzwerte lauten 60 % und 3 %.",
    sources: ["gg109", "gg115", "bmf-finanzen", "destatis-schulden"],
    quiz: [
      "Die Schulden steigen um 2 %, das nominale BIP um 4 %. Was geschieht mit der Schuldenstandsquote?",
      "Sie sinkt.",
      "Sie steigt um 2 Prozentpunkte.",
      "Sie bleibt gleich.",
      "Der Nenner wächst schneller als der Zähler. Deshalb sinkt der Quotient, obwohl die Schulden in Euro höher sind.",
    ],
    sort: {
      instruction: "Argument für oder gegen kreditfinanzierte Ausgaben?",
      categories: ["Dafür", "Dagegen"],
      cases: [
        ["Eine neue Bahnstrecke nützt auch den Menschen in 40 Jahren.", 0, "Die Nutznießer tragen die Kosten mit."],
        ["Jeder Euro Zinsen fehlt für Bildung.", 1, "Die Zinslast engt den Haushalt ein."],
        ["In einer schweren Krise würde Sparen den Abschwung verstärken.", 0, "Kredite stabilisieren die Nachfrage."],
        ["Laufende Ausgaben auf Kredit hinterlassen keinen Gegenwert.", 1, "Künftige Generationen zahlen ohne Nutzen."],
        ["Anleger verlangen bei sehr hohen Schulden höhere Zinsen.", 1, "Das Ausfallrisiko steigt."],
      ],
    },
    tasks: [
      [
        "Erkläre den Unterschied zwischen Defizitquote und Schuldenstandsquote und warum man beide auf das BIP bezieht.",
        "Was ist ein Strom, was ein Bestand?",
        "Vergleiche ein großes und ein kleines Land.",
        "Die Defizitquote zeigt, wie viel ein Staat in einem Jahr neu leiht; das ist eine Stromgröße. Die Schuldenstandsquote zeigt, was sich bis heute angesammelt hat, also einen Bestand. 100 Mrd. € Schulden sind für ein kleines Land erdrückend, für ein großes überschaubar. Erst der Vergleich mit der Wirtschaftsleistung, aus der Steuern gezahlt werden, zeigt, wie tragbar die Schulden sind.",
        "Strom- und Bestandsgröße sind unterschieden.",
        "Der Bezug zum BIP ist begründet.",
        "Ein Beispiel macht die Erklärung anschaulich.",
      ],
      [
        "Diskutiere die These: „Die Schuldenbremse schützt die Jugend.“",
        "Was passiert, wenn gar nicht investiert wird?",
        "Unterscheide Investitionen und laufende Ausgaben.",
        "Für die These spricht, dass weniger Schulden weniger Zinsen bedeuten und künftige Regierungen mehr Spielraum behalten. Die Regel zwingt außerdem zu Prioritäten. Dagegen spricht, dass auch marode Brücken, schlechte Schulen und der Klimawandel eine Last für die Jugend sind; unterlassene Investitionen stehen nur in keiner Schuldenstatistik. Entscheidend ist der Zweck: Konsum auf Kredit belastet die Jungen, gut geplante Investitionen können ihnen nützen. Ich halte eine Regel für sinnvoll, die laufende Ausgaben streng begrenzt, aber nachprüfbare Investitionen in Grenzen zulässt. So sind die Interessen mehrerer Generationen berücksichtigt.",
        "Argumente beider Seiten sind enthalten.",
        "Der Zweck der Ausgaben spielt eine Rolle.",
        "Das eigene Urteil ist differenziert.",
      ],
    ],
    diagram: {
      title: "Was bewegt die Schuldenstandsquote?",
      layout: "cards",
      parts: [
        ["Primärsaldo", "Einnahmen − Ausgaben ohne Zinsen", "Defizit erhöht die Quote", "Diesen Teil kann die Regierung direkt beeinflussen."],
        ["Zinslast", "Schulden · Durchschnittszins", "steigt mit Zins und Schulden", "Auch ohne neue Ausgaben wachsen die Schulden, wenn Zinsen mit Krediten bezahlt werden."],
        ["Wachstum", "BIP im Nenner", "senkt die Quote", "Wächst das BIP schneller als die Schulden, sinkt die Quote."],
      ],
    },
    lab: "schulden",
    practice: "schulden",
  }),

  /* ------------------------------------------------ LB 2 Arbeitsmarkt */
  lesson({
    id: "am-messung",
    stage: "am",
    title: "Arbeitslosigkeit messen",
    intro: "Jeden Monat nennen die Nachrichten eine Quote. Wer zählt, und wer fehlt?",
    text: [
      "Die Bundesagentur für Arbeit zählt registrierte Arbeitslose. Arbeitslos ist danach, wer keine Beschäftigung oder weniger als 15 Stunden Arbeit je Woche hat, eine versicherungspflichtige Beschäftigung sucht, der Vermittlung zur Verfügung steht und sich arbeitslos gemeldet hat. Die Arbeitslosenquote teilt diese Zahl durch die zivilen Erwerbspersonen, also Erwerbstätige plus Arbeitslose. Daneben berechnet das Statistische Bundesamt eine Erwerbslosenquote nach dem Konzept der Internationalen Arbeitsorganisation (ILO) auf Grundlage einer Befragung. Wer dort auch nur eine Stunde in der Woche arbeitet, gilt als erwerbstätig. Diese Quote ist meist niedriger und eignet sich für internationale Vergleiche.",
      "Beide Quoten zeigen nicht alles. Wer an bestimmten Maßnahmen teilnimmt oder kurzfristig krank ist, zählt nicht als arbeitslos, aber zur Unterbeschäftigung. Zur Stillen Reserve gehören Menschen, die arbeiten möchten, aber nicht mehr oder noch nicht suchen. Beurteile eine Quote deshalb immer mit Blick auf Entwicklung, Dauer, Region, Alter und Qualifikation, zum Beispiel Langzeitarbeitslose (ein Jahr und länger) und Menschen ohne Berufsabschluss. Aktuelle Werte findest du bei der Bundesagentur und bei Destatis.",
    ],
    example:
      "Modellregion: 920.000 Erwerbstätige, 80.000 registrierte Arbeitslose. Quote = 80 / 1.000 = 8 %. Beginnen 20.000 Arbeitslose eine Weiterbildung, sinkt sie auf 60 / 980 = 6,12 %, ohne dass eine einzige Stelle entstanden ist.",
    takeaway:
      "Arbeitslosenquote = registrierte Arbeitslose / (Erwerbstätige + Arbeitslose) · 100 %. Sie erfasst weder Unterbeschäftigung durch Maßnahmen noch die Stille Reserve und ist nicht dasselbe wie die Erwerbslosenquote der ILO.",
    sources: ["ba-statistik", "destatis-arbeit", "sgb3-16"],
    quiz: [
      "Eine Person arbeitet 5 Stunden in der Woche und sucht als gemeldete Arbeitslose eine Vollzeitstelle. Wie wird sie erfasst?",
      "Bei der Bundesagentur als arbeitslos, nach ILO als erwerbstätig",
      "In beiden Statistiken als arbeitslos",
      "In beiden Statistiken als erwerbstätig",
      "Die Bundesagentur erlaubt weniger als 15 Stunden Arbeit. Nach der ILO genügt eine Stunde, um als erwerbstätig zu gelten.",
    ],
    sort: {
      instruction: "Wie wird die Person in der Statistik der Bundesagentur geführt?",
      categories: ["Registriert arbeitslos", "Erwerbstätig", "Weder noch (verdeckt oder nicht verfügbar)"],
      cases: [
        ["Gemeldet, ohne Arbeit, sofort verfügbar", 0, "Alle Merkmale sind erfüllt."],
        ["In einer geförderten Vollzeitschulung", 2, "Sie zählt zur Unterbeschäftigung."],
        ["20 Stunden im Supermarkt, sucht mehr Stunden", 1, "Ab 15 Stunden ist man nicht arbeitslos."],
        ["Hat die Suche entmutigt aufgegeben", 2, "Das ist die Stille Reserve."],
      ],
    },
    tasks: [
      [
        "Erkläre, warum die Arbeitslosenquote sinken kann, obwohl sich die Lage am Arbeitsmarkt nicht verbessert hat. Nenne zwei Gründe.",
        "Wer kann die Statistik verlassen, ohne Arbeit zu finden?",
        "Denke an Alter und Maßnahmen.",
        "Erstens können Arbeitslose in eine Weiterbildung wechseln. Sie stehen dann nicht sofort zur Verfügung und zählen nicht mehr als arbeitslos, sondern zur Unterbeschäftigung. Zweitens können Menschen die Suche aufgeben oder in Rente gehen; sie gehören dann nicht mehr zu den Erwerbspersonen. In beiden Fällen sinkt die Quote, ohne dass eine Stelle entstanden ist. Deshalb sollte man auch die Zahl der Erwerbstätigen ansehen.",
        "Zwei verschiedene Gründe sind erklärt.",
        "Die Begriffe sind richtig verwendet.",
        "Eine ergänzende Kennzahl ist genannt.",
      ],
      [
        "Eine Zeitung titelt: „Land A hat 4 %, Land B 7 % Arbeitslosigkeit. A macht die bessere Politik.“ Nimm kritisch Stellung und nenne Daten, die du brauchst.",
        "Sind die Zahlen gleich gemessen?",
        "Was könnte hinter einer niedrigen Quote stecken?",
        "Der Schluss ist voreilig. Zuerst muss geklärt werden, ob beide Quoten nach demselben Konzept, am besten dem der ILO, berechnet sind. Eine niedrige Quote kann auch daher kommen, dass viele in Maßnahmen, in Teilzeit oder im Ausland arbeiten oder gar nicht mehr suchen. Außerdem spielen Konjunktur, Altersaufbau und Branchen eine Rolle, die Politik kurzfristig kaum ändert. Ich bräuchte die Erwerbstätigenquote, die Jugend- und Langzeitarbeitslosigkeit, Teilzeitanteile und die Entwicklung über mehrere Jahre. Erst dann lässt sich die Politik beurteilen.",
        "Die Messkonzepte sind hinterfragt.",
        "Andere Ursachen als Politik sind genannt.",
        "Passende zusätzliche Daten sind verlangt.",
      ],
    ],
    diagram: {
      title: "Wer zählt, wer fehlt?",
      layout: "cards",
      parts: [
        ["Registriert arbeitslos", "in der Quote", "gemeldet, suchend, verfügbar", "Unter 15 Stunden Arbeit je Woche sind erlaubt."],
        ["Unterbeschäftigung", "zusätzlich in Maßnahmen", "nicht in der Quote", "Dazu gehören zum Beispiel Menschen in Weiterbildung."],
        ["Stille Reserve", "nicht gemeldet", "nicht in der Quote", "Menschen, die gern arbeiten würden, aber nicht suchen."],
      ],
    },
    lab: "quote",
    practice: "quote",
  }),
  lesson({
    id: "am-ursachen",
    stage: "am",
    title: "Ursachen der Arbeitslosigkeit",
    intro: "Nur wer die Ursache kennt, kann helfen. Der Eisverkäufer im Januar braucht etwas anderes als der Bergmann.",
    text: [
      "Nach der Ursache unterscheidet man vier Arten. Friktionelle Arbeitslosigkeit entsteht beim Wechsel zwischen zwei Stellen; sie ist kurz und kaum vermeidbar. Saisonale hängt von der Jahreszeit ab. Konjunkturelle entsteht im Abschwung, wenn in vielen Branchen zugleich die Nachfrage fehlt. Strukturelle entsteht, wenn Angebot und Nachfrage auf dem Arbeitsmarkt dauerhaft nicht zusammenpassen: nach Branche, Region, Technik oder Qualifikation. Sie dauert am längsten. Dann gibt es oft zugleich offene Stellen und Arbeitslose.",
      "Zwei Erklärungen streiten über die tiefere Ursache. Klassische Arbeitslosigkeit: Der Reallohn liegt über dem Gleichgewicht. Für die Betriebe lohnt sich die Einstellung mancher Menschen nicht, obwohl sie ihre Güter verkaufen könnten. Keynesianische Arbeitslosigkeit: Die Güternachfrage fehlt. Betriebe können nicht verkaufen, was sie produzieren würden, und stellen deshalb niemanden ein, auch nicht zu niedrigerem Lohn. Die Diagnose bestimmt die Therapie: Lohnsenkungen würden im zweiten Fall die Nachfrage weiter schwächen.",
    ],
    example:
      "Arbeitsmarktmodell: Nachfrage 100 − 2·w, Angebot 3·w (Mio. Stunden, w in €). Gleichgewicht bei 20 € und 60 Mio. Stunden. Steigt der Lohn auf 24 €, werden 52 nachgefragt und 72 angeboten: 20 Mio. Stunden klassische Arbeitslosigkeit. Bleibt der Lohn bei 20 €, sinkt aber die Nachfragekurve wegen schwacher Aufträge auf 80 − 2·w, werden nur 40 nachgefragt: 20 Mio. Stunden keynesianische Arbeitslosigkeit.",
    takeaway:
      "Friktionell, saisonal, konjunkturell und strukturell beschreiben den Anlass. Klassisch heißt zu hohe Reallöhne, keynesianisch heißt fehlende Güternachfrage. Die Ursache entscheidet über die passende Maßnahme.",
    sources: ["ba-statistik", "iab", "bpb"],
    quiz: [
      "In einer Stadt schließt die letzte Textilfabrik. Gleichzeitig suchen Softwarefirmen vergeblich Personal. Welche Arbeitslosigkeit liegt vor?",
      "Strukturelle",
      "Konjunkturelle",
      "Friktionelle",
      "Es gibt offene Stellen, aber Qualifikationen und Branche passen nicht zusammen. Ein Aufschwung allein würde das nicht lösen.",
    ],
    sort: {
      instruction: "Welche Art der Arbeitslosigkeit beschreibt der Fall?",
      categories: ["Friktionell", "Saisonal", "Konjunkturell", "Strukturell"],
      cases: [
        ["Eine Köchin kündigt in Augsburg und beginnt sechs Wochen später in Passau.", 0, "Eine kurze Suchphase zwischen zwei Stellen."],
        ["Der Skilift schließt im April.", 1, "Die Jahreszeit ist die Ursache."],
        ["In einer Rezession entlassen Autohändler, Hotels und Druckereien.", 2, "Viele Branchen sind gleichzeitig betroffen."],
        ["Bankfilialen schließen, weil Kunden online überweisen.", 3, "Technik und Verhalten ändern sich dauerhaft."],
      ],
    },
    tasks: [
      [
        "Untersuche einen Beruf, der dich interessiert: Welche Art von Arbeitslosigkeit könnte ihn treffen, und wie kannst du vorsorgen?",
        "Hängt der Beruf von Konjunktur, Jahreszeit oder Technik ab?",
        "Welche Fähigkeiten bleiben auch anderswo nützlich?",
        "Mich interessiert der Beruf der Industriekauffrau. Konjunkturelle Arbeitslosigkeit ist möglich, wenn die Industrie wenig verkauft. Strukturell könnte KI Routinearbeiten wie das Prüfen von Rechnungen übernehmen. Ich sorge vor, indem ich Datenanalyse lerne, Englisch verbessere und Aufgaben mit Kundenkontakt übernehme, die sich schwer automatisieren lassen. So kann ich auch die Branche wechseln.",
        "Mindestens eine Art ist passend zugeordnet.",
        "Die Zuordnung ist begründet.",
        "Konkrete eigene Vorsorge ist beschrieben.",
      ],
      [
        "In einem Land steigt die Arbeitslosigkeit, während Lager voll sind und die Löhne seit Jahren kaum steigen. Ein Politiker fordert Lohnsenkungen. Beurteile Diagnose und Vorschlag.",
        "Worauf deuten volle Lager hin?",
        "Wie wirken niedrigere Löhne auf den Konsum?",
        "Volle Lager zeigen, dass die Betriebe ihre Waren nicht loswerden; es fehlt Güternachfrage. Da die Löhne kaum gestiegen sind, spricht wenig für zu hohe Reallöhne. Es handelt sich also eher um keynesianische Arbeitslosigkeit. Lohnsenkungen würden Betriebe zwar entlasten, aber auch Einkommen und Konsum verringern und das Problem verschärfen. Nur wenn das Land viel exportiert, könnten niedrigere Kosten die Auslandsnachfrage erhöhen. Ich würde zuerst die Nachfrage stützen, etwa mit öffentlichen Investitionen.",
        "Die Diagnose stützt sich auf die Angaben.",
        "Beide Wirkungen von Lohnsenkungen sind genannt.",
        "Der Alternativvorschlag passt zur Diagnose.",
      ],
    ],
    diagram: {
      title: "Zu hoher Lohn oder zu wenig Aufträge?",
      layout: "chart",
      shape: "market",
      xAxis: "Arbeit in Stunden",
      yAxis: "Reallohn",
      parts: [
        ["Gleichgewicht", "20 €, 60 Mio. Std.", "Angebot = Nachfrage", "Wer zu diesem Lohn arbeiten will, findet im Modell Arbeit."],
        ["Klassisch", "Lohn über dem Gleichgewicht", "24 €: 72 gegen 52", "Mehr Menschen wollen arbeiten, weniger werden gebraucht."],
        ["Keynesianisch", "Nachfrage verschoben", "20 €: 60 gegen 40", "Wegen fehlender Aufträge brauchen Betriebe bei jedem Lohn weniger Arbeit."],
      ],
    },
    lab: "arbeitsmarkt",
  }),
  lesson({
    id: "am-massnahmen",
    stage: "am",
    title: "Arbeitsmarkt- und Beschäftigungspolitik",
    intro: "Geld zum Leben, ein Kurs oder ein neuer Arbeitsplatz: Was hilft am besten?",
    text: [
      "Arbeitsmarktpolitik setzt bei den einzelnen Menschen an. Passive Arbeitsmarktpolitik sichert das Einkommen, vor allem durch Arbeitslosengeld und Leistungen der Grundsicherung für Arbeitsuchende. Aktive Arbeitsmarktpolitik bringt Menschen und Stellen zusammen: Vermittlung, Beratung, Aus- und Weiterbildung, Eingliederungszuschüsse an Arbeitgeber, Gründungszuschuss. Beides wirkt zusammen. Ohne Absicherung müssten Arbeitslose sofort jede Stelle annehmen, auch wenn sie nicht zu ihnen passt. Ohne aktive Hilfe droht Langzeitarbeitslosigkeit.",
      "Beschäftigungspolitik will die Zahl der Arbeitsplätze insgesamt erhöhen. Angebotsorientiert: niedrigere Lohnnebenkosten, flexiblere Arbeitszeiten, weniger Bürokratie, bessere Kinderbetreuung, Zuwanderung von Fachkräften. Nachfrageorientiert: öffentliche Aufträge, Konjunkturprogramme, höhere Kaufkraft. Zur Beurteilung prüfst du Zielgrößen: Wie viele zusätzliche reguläre Stellen entstehen? Wie lange bleiben die Menschen in Arbeit? Was kostet es? Mitnahmeeffekte (der Betrieb hätte ohnehin eingestellt), Verdrängung (andere verlieren ihre Stelle) und Lock-in-Effekte (während der Maßnahme sucht man weniger) schmälern den Erfolg.",
    ],
    example:
      "Programm: 1.000 Eingliederungszuschüsse zu je 6.000 €, also 6 Mio. €. 600 Personen arbeiten nach einem Jahr noch dort. In einer Vergleichsgruppe ohne Zuschuss sind es 450. Zusätzlich wirkt das Programm also nur für 150 Personen: 40.000 € je zusätzlicher dauerhafter Beschäftigung statt der scheinbaren 10.000 €.",
    takeaway:
      "Passiv sichert Einkommen, aktiv fördert die Rückkehr in Arbeit. Den Erfolg einer Maßnahme zeigt der Vergleich mit dem, was ohne sie geschehen wäre.",
    sources: ["sgb3-3", "iab", "ba-statistik"],
    quiz: [
      "Warum genügt es nicht zu zählen, wie viele Teilnehmende nach einer Maßnahme Arbeit haben?",
      "Ein Teil von ihnen hätte auch ohne Maßnahme Arbeit gefunden.",
      "Die Zahl ist geheim.",
      "Arbeit nach einer Maßnahme zählt nicht als regulär.",
      "Nur der Vergleich mit einer ähnlichen Gruppe ohne Maßnahme zeigt die zusätzliche Wirkung.",
    ],
    sort: {
      instruction: "Ordne die Maßnahme zu.",
      categories: ["Passive Arbeitsmarktpolitik", "Aktive Arbeitsmarktpolitik", "Nachfrageorientierte Beschäftigungspolitik", "Angebotsorientierte Beschäftigungspolitik"],
      cases: [
        ["Arbeitslosengeld", 0, "Es ersetzt einen Teil des Einkommens."],
        ["Umschulung zur Pflegefachkraft", 1, "Sie verbessert die Chancen Einzelner."],
        ["Öffentliches Bauprogramm in der Rezession", 2, "Der Staat schafft Nachfrage."],
        ["Senkung der Beiträge zur Sozialversicherung für Arbeitgeber", 3, "Arbeit wird für Betriebe billiger."],
        ["Gründungszuschuss", 1, "Er fördert den Weg in die Selbstständigkeit."],
      ],
    },
    tasks: [
      [
        "Beschreibe für strukturelle Arbeitslosigkeit eine passende und eine unpassende Maßnahme und begründe.",
        "Was fehlt bei struktureller Arbeitslosigkeit?",
        "Hilft es, die Nachfrage allgemein zu erhöhen?",
        "Passend ist eine Umschulung, zum Beispiel vom Drucker zum Mechatroniker, denn die Qualifikation passt nicht zu den offenen Stellen. Unpassend ist ein allgemeines Konsumprogramm: Es erhöht zwar Umsätze, gibt den Betroffenen aber nicht die Fähigkeiten, die gesucht werden. Auch reine Geldleistungen lösen das Problem nicht, sie sichern nur den Lebensunterhalt während des Wechsels.",
        "Die Ursache ist richtig genannt.",
        "Eine passende Maßnahme ist begründet.",
        "Die unpassende Maßnahme ist begründet verworfen.",
      ],
      [
        "Beurteile einen Vorschlag, die Bezugsdauer des Arbeitslosengeldes zu verkürzen. Ziehe Folgerungen für deine politische Meinung.",
        "Welche Anreize entstehen?",
        "Wie wirkt das auf verschiedene Gruppen und in der Rezession?",
        "Befürworter erwarten, dass Arbeitslose schneller suchen und die Beiträge sinken. Dafür spricht, dass lange Arbeitslosigkeit die Chancen verschlechtert. Dagegen spricht, dass Menschen vorschnell Stellen unter ihrer Qualifikation annehmen; das schadet ihnen und der Volkswirtschaft. Ältere und Menschen in schwachen Regionen finden auch mit mehr Druck oft keine Stelle. In einer Rezession fehlen Stellen überhaupt, und die geringeren Leistungen schwächen den Konsum. Ich halte eine allgemeine Verkürzung für falsch und würde eher früh und intensiv vermitteln und Weiterbildung belohnen. Bei guter Arbeitsmarktlage könnte ich eine maßvolle Verkürzung vertreten.",
        "Anreiz- und Schutzwirkung sind abgewogen.",
        "Unterschiedliche Gruppen oder Lagen sind berücksichtigt.",
        "Die eigene Meinung folgt aus den Argumenten.",
      ],
    ],
    diagram: {
      title: "Wirkt das Programm wirklich?",
      layout: "bars",
      weights: [100, 75, 25],
      parts: [
        ["Mit Zuschuss", "600 in Arbeit", "nach einem Jahr", "Diese Zahl nennt die Pressemitteilung."],
        ["Ohne Zuschuss", "450 in Arbeit", "Vergleichsgruppe", "So viele hätten wahrscheinlich ohnehin Arbeit gefunden."],
        ["Zusätzliche Wirkung", "150 Personen", "40.000 € je Person", "Nur dieser Unterschied ist der Erfolg des Programms."],
      ],
    },
  }),
  lesson({
    id: "am-wachstum-tarif",
    stage: "am",
    title: "Wachstum, Beschäftigung und Tarifpolitik",
    intro: "7 % mehr Lohn fordert die eine Seite, 2 % bietet die andere. Beide haben Zahlen dabei.",
    text: [
      "Wachstum schafft nicht automatisch Arbeitsplätze. Steigt die Arbeitsproduktivität, also die Produktion je Erwerbstätigenstunde, so schnell wie das reale BIP, genügt dieselbe Arbeitszeit. Erst wenn das BIP stärker wächst als die Produktivität, steigt das Arbeitsvolumen. Man spricht von der Beschäftigungsschwelle. Wichtige Kennzahlen im internationalen Vergleich sind BIP-Wachstum, Arbeitslosenquote, Produktivität und Lohnstückkosten, also Lohnkosten je Produktionseinheit. Sie steigen, wenn Löhne schneller wachsen als die Produktivität.",
      "Löhne handeln Gewerkschaften und Arbeitgeber oder ihre Verbände frei vom Staat aus (Tarifautonomie, Artikel 9 Absatz 3 des Grundgesetzes). Gewerkschaften betonen Inflationsausgleich, Beteiligung am Produktivitätsfortschritt und Kaufkraft: Löhne sind Nachfrage. Arbeitgeberverbände betonen Kosten, Wettbewerbsfähigkeit und sichere Arbeitsplätze: Löhne sind Kosten. Beides stimmt. Eine gängige Orientierung ist der verteilungsneutrale Spielraum: Produktivitätsfortschritt plus Preissteigerung. Steigen die Löhne genau so stark, bleibt die Verteilung zwischen Löhnen und Gewinnen unverändert.",
    ],
    example:
      "Produktivität + 1 %, Preise + 2 %: Spielraum rund 3 %. Bei einem Abschluss von 4 % steigen die Lohnstückkosten um 1,04 / 1,01 − 1 = 2,97 %, der Reallohn um 1,04 / 1,02 − 1 = 1,96 %. Bei 2 % Abschluss bleibt der Reallohn gleich, die Lohnstückkosten steigen um 0,99 %.",
    takeaway:
      "Löhne sind Kosten und Nachfrage zugleich. Verteilungsneutraler Spielraum = Produktivitätswachstum + Preissteigerung. Beschäftigung wächst, wenn das BIP schneller steigt als die Produktivität.",
    sources: ["destatis-arbeit", "wsi", "gg9"],
    quiz: [
      "Das reale BIP wächst um 1 %, die Stundenproduktivität um 1,5 %. Was folgt für das Arbeitsvolumen?",
      "Es sinkt leicht.",
      "Es steigt um 2,5 %.",
      "Es steigt um 1 %.",
      "Die Mehrproduktion lässt sich mit weniger Stunden schaffen. Das Wachstum liegt unter der Beschäftigungsschwelle.",
    ],
    sort: {
      instruction: "Wer argumentiert typischerweise so?",
      categories: ["Gewerkschaft", "Arbeitgeberverband"],
      cases: [
        ["„Die Preise sind um 5 % gestiegen, die Löhne um 2 %.“", 0, "Kaufkraftverlust als Begründung."],
        ["„Unsere Lohnstückkosten liegen über denen der Nachbarländer.“", 1, "Wettbewerbsfähigkeit als Begründung."],
        ["„Höhere Löhne beleben den Konsum im Inland.“", 0, "Das Kaufkraftargument."],
        ["„Bei diesem Abschluss verlagern Betriebe die Produktion.“", 1, "Das Kostenargument."],
        ["„Die Gewinne der Branche sind um 12 % gewachsen.“", 0, "Forderung nach Beteiligung."],
      ],
    },
    tasks: [
      [
        "Berechne für Produktivität + 1,5 % und Preise + 2,5 % den Spielraum und erkläre, was ein Abschluss von 6 % für beide Seiten bedeutet.",
        "Addiere die beiden Werte.",
        "Wie verändern sich Reallohn und Lohnstückkosten?",
        "Der verteilungsneutrale Spielraum beträgt etwa 4 %. Bei 6 % gewinnen die Beschäftigten: Der Reallohn steigt um rund 3,4 %, ihr Anteil am Ergebnis wächst. Für die Betriebe steigen die Lohnstückkosten um rund 4,4 %, mehr als die Preise. Gewinne schrumpfen, oder Preise werden erhöht. Wer stark im internationalen Wettbewerb steht, kommt unter Druck.",
        "Der Spielraum ist richtig berechnet.",
        "Folgen für Beschäftigte sind genannt.",
        "Folgen für Betriebe sind genannt.",
      ],
      [
        "Schreibe ein kurzes Streitgespräch zwischen einer Gewerkschafterin und einem Arbeitgebervertreter in einer Branche mit hohen Gewinnen und Fachkräftemangel. Formuliere am Ende einen möglichen Kompromiss.",
        "Welche Kennzahlen nutzt jede Seite?",
        "Worüber kann man außer dem Lohn noch verhandeln?",
        "Gewerkschafterin: „Die Gewinne stiegen um 12 %, die Preise um 3 %. 7 % sind fair.“ Arbeitgeber: „Nicht jeder Betrieb verdient so gut. Unsere Produktivität stieg nur um 1 %.“ Gewerkschafterin: „Ihr findet keine Leute, weil andere mehr zahlen.“ Arbeitgeber: „Stimmt, aber kleine Betriebe verkraften 7 % nicht auf einmal.“ Kompromiss: 5 % in zwei Stufen über 18 Monate, zwei zusätzliche freie Tage, dazu eine Öffnungsklausel für Betriebe in Not. So steigt der Reallohn, die Kosten bleiben planbar, und die Branche wird attraktiver.",
        "Beide Seiten argumentieren mit Kennzahlen.",
        "Die Argumente gehen aufeinander ein.",
        "Der Kompromiss enthält mehr als eine Prozentzahl.",
      ],
    ],
    diagram: {
      title: "Wie weit reicht der Spielraum?",
      layout: "bars",
      weights: [25, 75, 100],
      parts: [
        ["Produktivität", "+ 1 %", "mehr Leistung je Stunde", "Um so viel kann der Reallohn steigen, ohne dass die Verteilung sich ändert."],
        ["Spielraum", "rund 3 %", "+ 2 % Preissteigerung", "Bei diesem Abschluss bleibt die Verteilung zwischen Löhnen und Gewinnen gleich."],
        ["Abschluss", "4 %", "1 Prozentpunkt darüber", "Beschäftigte gewinnen hinzu, die Lohnstückkosten steigen schneller als die Preise."],
      ],
    },
    lab: "lohnstueck",
    practice: "lohnstueck",
  }),

  /* ------------------------------------------------ LB 3 Strukturpolitik */
  lesson({
    id: "sp-strukturwandel",
    stage: "sp",
    title: "Strukturwandel: Ursachen und Folgen",
    intro: "Wo früher Webstühle ratterten, steht heute ein Rechenzentrum. Für manche ist das Fortschritt, für andere Verlust.",
    text: [
      "Strukturwandel heißt: Die Anteile der Branchen, Regionen und Berufe an der Wirtschaft verschieben sich dauerhaft. Der sektorale Wandel führt seit Langem von der Landwirtschaft (primärer Sektor) über die Industrie (sekundärer Sektor) zu den Dienstleistungen (tertiärer Sektor). Der regionale Wandel betrifft Räume: Manche wachsen, andere verlieren Betriebe und Einwohner. Ursachen sind neue Technik wie Digitalisierung und KI, veränderte Wünsche, Globalisierung und internationaler Standortwettbewerb, der demografische Wandel, knappe Rohstoffe und politische Entscheidungen wie der Ausstieg aus der Kohle.",
      "Der Wandel hat zwei Seiten. Er ist die Grundlage steigenden Wohlstands, weil produktivere Betriebe weniger produktive ablösen. Zugleich verlieren Menschen Arbeit, Können wird entwertet, ganze Orte geraten in eine Abwärtsspirale: Betriebe schließen, junge Leute ziehen weg, Läden und Schulen folgen. Soll der Staat eingreifen? Dagegen spricht, dass der Markt Arbeitskräfte und Kapital in aussichtsreiche Bereiche lenkt und Politiker die Zukunft nicht kennen. Dafür spricht, dass Anpassung Zeit braucht, soziale Härten den Zusammenhalt gefährden und gleichwertige Lebensverhältnisse ein Ziel des Staates sind.",
    ],
    example:
      "Modellregion mit 100.000 Beschäftigten: Die Industrie verliert 10 Jahre lang jährlich 5 % ihrer 40.000 Stellen, es bleiben rund 23.950. Wechselt die Hälfte der Betroffenen in Dienstleistungen, fehlen trotzdem 8.025 Arbeitsplätze. Bei 90 % wären es nur 1.605.",
    takeaway:
      "Strukturwandel verschiebt Branchen, Regionen und Berufe dauerhaft. Er steigert langfristig den Wohlstand, verteilt Gewinne und Lasten aber ungleich. Deshalb ist umstritten, wie stark der Staat eingreifen soll.",
    sources: ["destatis-arbeit", "bpb", "gg91a"],
    quiz: [
      "Worin unterscheidet sich Strukturwandel von einem Konjunkturabschwung?",
      "Er verändert die Wirtschaft dauerhaft und trifft Branchen verschieden.",
      "Er dauert höchstens zwei Jahre.",
      "Er betrifft immer alle Branchen gleich stark.",
      "Nach einem Abschwung erholt sich die Wirtschaft meist in alter Form. Im Strukturwandel kommen manche Arbeitsplätze nicht zurück, dafür entstehen andere.",
    ],
    sort: {
      instruction: "Welche Ursache des Strukturwandels steckt hinter dem Fall?",
      categories: ["Technik", "Nachfrage", "Globalisierung", "Politik"],
      cases: [
        ["Übersetzungsprogramme ersetzen einen Teil der Übersetzungsbüros.", 0, "Neue Technik verändert Berufe."],
        ["Immer mehr Menschen kaufen pflanzliche Lebensmittel.", 1, "Wünsche der Kundschaft ändern sich."],
        ["Porzellan wird günstiger aus Übersee geliefert.", 2, "Internationaler Wettbewerb."],
        ["Ein Gesetz beendet die Verstromung von Braunkohle.", 3, "Eine politische Entscheidung."],
      ],
    },
    tasks: [
      [
        "Beschreibe die Abwärtsspirale einer Region nach der Schließung eines großen Werks in mindestens vier Schritten.",
        "Wer verliert zuerst Einkommen?",
        "Was geschieht mit Läden, Steuern und jungen Menschen?",
        "Das Werk schließt, 800 Menschen verlieren ihr Einkommen. Sie kaufen weniger ein, Gasthäuser und Läden geben auf. Die Gemeinde nimmt weniger Gewerbesteuer ein und spart bei Schwimmbad und Bus. Junge, gut ausgebildete Menschen ziehen weg. Dadurch wird der Ort für neue Betriebe noch weniger interessant. So verstärkt jeder Schritt den nächsten.",
        "Vier Schritte hängen ursächlich zusammen.",
        "Wirtschaftliche und soziale Folgen kommen vor.",
        "Die Verstärkung ist erkannt.",
      ],
      [
        "Diskutiere: „Der Staat sollte den Strukturwandel einfach laufen lassen.“ Nutze deine Kenntnisse über die Marktwirtschaft.",
        "Welche Aufgabe haben Preise und Gewinne?",
        "Wo versagt der Markt, und was verlangt das Soziale in der Sozialen Marktwirtschaft?",
        "Für die These spricht die Lenkungsfunktion des Marktes: Sinkende Gewinne zeigen, dass Kapital und Arbeit anderswo mehr leisten. Greift der Staat ein, hält er oft unrentable Betriebe am Leben und belastet erfolgreiche mit Steuern. Gegen die These spricht, dass Menschen nicht so beweglich sind wie Geld: Häuser, Familien und Qualifikationen binden sie. Arbeitslosigkeit und verlassene Orte verursachen hohe Folgekosten. Die Soziale Marktwirtschaft verbindet Freiheit und Ausgleich. Deshalb soll der Staat nach meiner Meinung den Wandel nicht aufhalten, sondern begleiten: Weiterbildung, Infrastruktur und befristete Hilfen. Die Entscheidung, welche Betriebe überleben, sollte der Markt treffen.",
        "Marktmechanismus und Grenzen sind erklärt.",
        "Die Soziale Marktwirtschaft ist einbezogen.",
        "Der eigene Standpunkt unterscheidet Begleiten und Aufhalten.",
      ],
    ],
    diagram: {
      title: "Anteile verschieben sich",
      layout: "chart",
      shape: "growth",
      xAxis: "Zeit",
      yAxis: "Anteil der Beschäftigten",
      parts: [
        ["Landwirtschaft", "sinkt früh und stark", "primärer Sektor", "Maschinen ersetzen viel Handarbeit. Heute arbeitet dort nur noch ein kleiner Teil der Erwerbstätigen."],
        ["Industrie", "steigt, dann sinkt", "sekundärer Sektor", "Nach einem Höhepunkt verliert sie Anteile, bleibt in Deutschland aber wichtig."],
        ["Dienstleistungen", "steigen lange", "tertiärer Sektor", "Handel, Pflege, Bildung, Software und Beratung beschäftigen heute die meisten Menschen."],
      ],
    },
    lab: "sektoren",
    practice: "sektoren",
  }),
  lesson({
    id: "sp-regional",
    stage: "sp",
    title: "Regionale Strukturpolitik",
    intro: "Glasfaser, Gewerbegebiet, Hochschule: Wie holt eine Region auf, und wer bezahlt?",
    text: [
      "Regionale Strukturpolitik will Unterschiede zwischen Regionen verringern. Mehrere Ebenen arbeiten zusammen. Gemeinden haben das Recht auf Selbstverwaltung (Artikel 28 des Grundgesetzes). Sie weisen Gewerbegebiete aus, legen den Hebesatz der Gewerbesteuer fest, bauen Straßen, Kitas und schnelles Internet aus. Der Freistaat Bayern steuert mit dem Landesentwicklungsprogramm, fördert Investitionen, gründet Hochschulstandorte außerhalb der Ballungsräume und verlagert Behörden.",
      "Bund und Länder tragen gemeinsam die Gemeinschaftsaufgabe „Verbesserung der regionalen Wirtschaftsstruktur“ (GRW, Artikel 91a GG). In strukturschwachen Gebieten gibt es Zuschüsse für Investitionen von Betrieben und für wirtschaftsnahe Infrastruktur; der Bund zahlt die Hälfte. Die EU fördert über den Europäischen Fonds für regionale Entwicklung (EFRE) und weitere Fonds, vor allem weniger entwickelte Regionen, damit die Union zusammenwächst (Kohäsion). Ob eine Förderung gut ist, prüfst du mit drei Fragen: Wirkt sie zusätzlich, oder nehmen Betriebe nur Geld mit? Bleibt der Erfolg, wenn die Förderung endet? Passt sie zur Sozialen Marktwirtschaft, oder verzerrt sie den Wettbewerb?",
    ],
    example:
      "100 Mio. € Investitionen werden mit 20 % gefördert: 20 Mio. € Zuschuss für 400 Arbeitsplätze. Wären 40 % davon ohnehin entstanden, sind nur 240 zusätzlich: 83.333 € je zusätzlichem Arbeitsplatz statt 50.000 €.",
    takeaway:
      "Träger der regionalen Strukturpolitik sind Gemeinden, Freistaat, Bund (GRW nach Artikel 91a GG) und EU (EFRE). Prüfe Zusätzlichkeit, Dauerhaftigkeit und Wettbewerbswirkung.",
    sources: ["gg91a", "gg28", "landesentwicklung", "grw", "eu-regio"],
    quiz: [
      "Wer legt den Hebesatz der Gewerbesteuer fest?",
      "Die Gemeinde",
      "Der Freistaat Bayern",
      "Die Europäische Union",
      "Das Hebesatzrecht gehört zur kommunalen Selbstverwaltung. Damit konkurrieren Gemeinden um Betriebe.",
    ],
    sort: {
      instruction: "Welche Ebene handelt?",
      categories: ["Gemeinde", "Freistaat Bayern", "Bund und Länder gemeinsam", "Europäische Union"],
      cases: [
        ["Ein Bebauungsplan schafft Platz für Handwerksbetriebe.", 0, "Kommunale Planung."],
        ["Landesentwicklungsprogramm", 1, "Raumordnung ist Aufgabe des Landes."],
        ["Zuschüsse nach der Gemeinschaftsaufgabe GRW", 2, "Artikel 91a GG, der Bund trägt die Hälfte."],
        ["Mittel aus dem EFRE", 3, "Europäische Regionalpolitik."],
        ["Verlagerung einer Landesbehörde in die Oberpfalz", 1, "Der Freistaat entscheidet über seine Behörden."],
      ],
    },
    tasks: [
      [
        "Entwirf für eine ländliche Gemeinde mit leerem Gewerbegebiet drei Maßnahmen und nenne jeweils den passenden Träger.",
        "Was brauchen Betriebe und Familien?",
        "Was kann die Gemeinde selbst, wofür braucht sie Hilfe?",
        "Erstens verlegt die Gemeinde Glasfaser ins Gewerbegebiet und beantragt dafür Fördermittel von Land und Bund. Zweitens senkt der Gemeinderat den Hebesatz der Gewerbesteuer und richtet eine feste Ansprechperson für Gründer ein; das kann er selbst entscheiden. Drittens bewirbt sie sich mit den Nachbargemeinden um einen Forschungsableger einer Hochschule, über den der Freistaat entscheidet. Zusammen sprechen die Maßnahmen Betriebe und junge Fachkräfte an.",
        "Drei Maßnahmen sind konkret.",
        "Die Träger sind richtig zugeordnet.",
        "Das Zusammenspiel ist erklärt.",
      ],
      [
        "Ein internationaler Konzern verlangt für ein Werk mit 2.000 Arbeitsplätzen Zuschüsse in dreistelliger Millionenhöhe, sonst geht er ins Nachbarland. Bewerte die Förderung hinsichtlich Erfolg, Nachhaltigkeit und Sozialer Marktwirtschaft.",
        "Wer kann die Drohung prüfen?",
        "Was passiert, wenn alle Länder mitbieten?",
        "Erfolg: 2.000 Stellen und Aufträge für Zulieferer wären für eine schwache Region viel. Ob der Konzern ohne Geld wirklich ginge, lässt sich aber schwer prüfen; ein Mitnahmeeffekt ist möglich. Nachhaltigkeit: Nach Ablauf der Bindungsfrist könnte er weiterziehen; Wasser- und Flächenverbrauch sind zu prüfen. Soziale Marktwirtschaft: Ein einzelner Konzern wird bevorzugt, kleine Betriebe zahlen mit ihren Steuern mit. Bieten alle Staaten mit, gewinnen am Ende nur die Konzerne. Deshalb kontrolliert die EU Beihilfen. Ich würde nur fördern mit Rückzahlungspflicht bei Wegzug, Ausbildungsplätzen und Umweltauflagen, und das Geld lieber in Infrastruktur stecken, die allen nützt.",
        "Alle drei Kriterien sind geprüft.",
        "Der Subventionswettlauf ist erkannt.",
        "Bedingungen oder Alternativen sind genannt.",
      ],
    ],
    diagram: {
      title: "Wer fördert Regionen?",
      layout: "cards",
      parts: [
        ["Gemeinde und Freistaat", "Flächen, Hebesatz, Hochschulen", "Artikel 28 GG, Landesentwicklung", "Sie kennen die Region am besten und schaffen die Grundlagen vor Ort."],
        ["Bund und Länder", "GRW-Zuschüsse", "Artikel 91a GG", "Investitionen in strukturschwachen Gebieten werden gemeinsam gefördert."],
        ["Europäische Union", "EFRE und weitere Fonds", "Kohäsion", "Die EU fördert vor allem Regionen mit geringer Wirtschaftskraft und kontrolliert Beihilfen."],
      ],
    },
    lab: "foerderung",
    practice: "foerderung",
  }),
  lesson({
    id: "sp-sektoral",
    stage: "sp",
    title: "Sektorale Strukturpolitik und EU-Agrarpolitik",
    intro: "Soll der Staat Zukunftsbranchen fördern, alte Branchen schützen oder beides lassen?",
    text: [
      "Sektorale Strukturpolitik richtet sich an einzelne Branchen. Strukturerhaltung schützt Wirtschaftszweige, die allein nicht bestehen würden, etwa aus Gründen der Versorgungssicherheit oder der Beschäftigung. Strukturanpassung erleichtert den Übergang und ist zeitlich befristet, so wie die Hilfen für Braunkohleregionen. Strukturgestaltung oder Wachstumspolitik fördert Zukunftsfelder, etwa Forschung zu Wasserstoff, Halbleitern oder KI; auch Bayern unterstützt Technologie und Hochschulen. Das Risiko: Der Staat weiß nicht, welche Technik sich durchsetzt, und einmal gewährte Subventionen lassen sich schwer wieder streichen.",
      "Ein großer Posten im EU-Haushalt ist die Gemeinsame Agrarpolitik (GAP). Früher garantierte die EU hohe Preise. Das führte zu Überschüssen, den sogenannten Butterbergen und Milchseen. Seit den Reformen gibt es zwei Säulen: Aus der ersten erhalten Betriebe Direktzahlungen, überwiegend je Hektar und an Umweltauflagen gebunden, dazu freiwillige Öko-Regelungen. Aus der zweiten wird die Entwicklung des ländlichen Raums gefördert, zum Beispiel Agrarumweltmaßnahmen. Kritik: Große Betriebe erhalten viel, kleine wenig; die Umweltwirkung ist umstritten. Befürworter verweisen auf Versorgung, Landschaftspflege und den Ausgleich von Nachteilen gegenüber Ländern mit geringeren Auflagen.",
    ],
    example:
      "Zwei Höfe, vereinfachte Annahme 200 € Direktzahlung je Hektar: Hof A mit 20 Hektar bekommt 4.000 €, Hof B mit 400 Hektar 80.000 €. Wird stattdessen für ökologische Leistungen gezahlt, zum Beispiel 600 € je Hektar Blühfläche, erhält Hof A mit 5 Hektar 3.000 € zusätzlich. Das Geld folgt dann der Leistung statt der Fläche.",
    takeaway:
      "Erhaltung bewahrt, Anpassung begleitet, Gestaltung fördert Neues. Subventionen sind am ehesten vertretbar, wenn sie befristet sind, ein klares Ziel haben und den Wettbewerb wenig verzerren.",
    sources: ["eu-gap", "bmleh", "bpb"],
    quiz: [
      "Wie nennt man dauerhafte Beihilfen, die eine nicht wettbewerbsfähige Branche am Leben halten?",
      "Strukturerhaltungspolitik",
      "Strukturgestaltungspolitik",
      "Konjunkturpolitik",
      "Die Branche soll so bleiben, wie sie ist. Anpassungshilfen sind dagegen befristet und zielen auf Veränderung.",
    ],
    sort: {
      instruction: "Welche Form der sektoralen Strukturpolitik liegt vor?",
      categories: ["Erhaltung", "Anpassung", "Gestaltung"],
      cases: [
        ["Unbefristete Zuschüsse für eine Werft ohne Aufträge", 0, "Der Bestand wird gesichert."],
        ["Forschungsgelder für neue Batterietypen", 2, "Ein Zukunftsfeld wird aufgebaut."],
        ["Umschulungen für Beschäftigte eines auslaufenden Tagebaus", 1, "Der Übergang wird erleichtert."],
        ["Einfuhrzölle zum Schutz einer Textilindustrie", 0, "Konkurrenz wird ferngehalten."],
        ["Gründerzentrum für KI-Unternehmen", 2, "Neue Strukturen sollen entstehen."],
      ],
    },
    tasks: [
      [
        "Erkläre, warum garantierte Mindestpreise in der Landwirtschaft zu Überschüssen führen.",
        "Wie reagieren Anbieter, wie Nachfrager?",
        "Wer muss den Überschuss bezahlen?",
        "Liegt der garantierte Preis über dem Gleichgewichtspreis, lohnt sich für die Betriebe eine größere Produktion. Gleichzeitig kaufen die Haushalte wegen des hohen Preises weniger. Das Angebot übersteigt die Nachfrage, ein Überschuss entsteht. Damit der Preis hält, muss der Staat die überschüssige Menge aufkaufen, lagern oder verbilligt ins Ausland verkaufen. Bezahlt wird das von den Steuerzahlern, und die Verbraucher zahlen zusätzlich höhere Preise.",
        "Beide Marktseiten sind richtig beschrieben.",
        "Der Überschuss ist hergeleitet.",
        "Die Kosten sind richtig zugeordnet.",
      ],
      [
        "Bewerte den Vorschlag, alle Direktzahlungen an Landwirte schrittweise durch Zahlungen für Umwelt- und Tierwohlleistungen zu ersetzen.",
        "Wer gewinnt, wer verliert?",
        "Welche Schwierigkeiten gibt es bei der Umsetzung?",
        "Der Vorschlag folgt dem Grundsatz „öffentliches Geld für öffentliche Leistungen“ und passt gut zur Sozialen Marktwirtschaft, weil er Leistungen bezahlt, die der Markt nicht vergütet. Kleine Betriebe mit viel Grünland könnten profitieren, große Ackerbaubetriebe verlieren. Risiken sind ein hoher Kontrollaufwand, Einkommensverluste in der Umstellung und mehr Importe, wenn die heimische Erzeugung sinkt. Ich befürworte den Umbau über etwa zehn Jahre mit klaren, einfach messbaren Leistungen. Ohne Übergang würden viele Höfe aufgeben, was dem Ziel des ländlichen Raums widerspräche.",
        "Der Grundsatz der Honorierung ist erklärt.",
        "Gewinner, Verlierer und Risiken sind genannt.",
        "Das Urteil enthält Bedingungen für die Umsetzung.",
      ],
    ],
    diagram: {
      title: "Drei Wege, Branchen zu beeinflussen",
      layout: "cards",
      parts: [
        ["Erhalten", "schützen", "Subvention, Zoll", "Sichert Arbeitsplätze heute, bindet aber Geld in schwachen Bereichen."],
        ["Anpassen", "begleiten", "befristet, sozial abgefedert", "Gibt Menschen und Regionen Zeit für den Wechsel."],
        ["Gestalten", "Neues fördern", "Forschung, Gründung", "Kann Zukunftsfelder öffnen. Der Staat kann sich aber irren."],
      ],
    },
  }),
];
