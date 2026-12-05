import type { Lesson } from "../model/types";
import { check, compare, decide, file, place, sequence, sort, term, timeline, write } from "./lesson-parts";

/** Profilbereich of the WWG: the class chooses among the Vertiefungen 5.1 to 5.4. */
const DEEPEN_COMPANIES = place({ WWG: "5.1" }, [
  {
    id: "profil-innovation",
    title: "Vertiefung: Innovationen, Unternehmerpersönlichkeiten und Lobbyismus",
    intro: "Vom Kaffeefilter bis zum Smartphone: Wie verändern Ideen einzelner Menschen ganze Volkswirtschaften?",
    paragraphs: [
      "Hinter vielen Neuerungen stehen **Unternehmerpersönlichkeiten**. Melitta Bentz meldete 1908 einen Kaffeefilter aus Löschpapier zum Patent an und gründete daraus ein Unternehmen, das bis heute besteht. Typisch sind Eigenschaften wie Mut zum Risiko, Ausdauer nach Rückschlägen und die Fähigkeit, ein Bedürfnis zu erkennen, das andere übersehen.",
      "Eine **Innovation** ist eine Neuerung, die sich am Markt durchsetzt. Bei einer **Produktinnovation** entsteht ein neues Gut, etwa das E-Bike, bei einer **Prozessinnovation** ein neues Herstellungsverfahren, etwa der Einsatz von Robotern. Innovationen steigern die Produktivität und schaffen Wachstum und neue Arbeitsplätze. Zugleich verdrängen sie alte Produkte, Berufe und Unternehmen. Der Ökonom Joseph Schumpeter nannte das **schöpferische Zerstörung**. Für die Gesellschaft entstehen Chancen, etwa bessere Medizin, und Herausforderungen, etwa der Umstieg von Beschäftigten in neue Berufe.",
      "Unternehmen und Verbände versuchen, politische Entscheidungen zu beeinflussen. Diese **Einflussnahme von Interessengruppen** heißt **Lobbyismus**. Sie ist in einer Demokratie erlaubt und kann Fachwissen in die Gesetzgebung bringen; das gilt für Wirtschaftsverbände ebenso wie für Gewerkschaften und Umweltverbände. Problematisch wird es, wenn finanzstarke Gruppen ungleich mehr Gehör finden oder Einfluss im Verborgenen bleibt. Deshalb müssen sich Interessenvertreter, die sich an Bundestag oder Bundesregierung wenden, seit 2022 in das **Lobbyregister** eintragen.",
    ],
    terms: [
      term("Innovation", "Neuerung bei Produkten oder Verfahren, die sich am Markt durchsetzt."),
      term("Schöpferische Zerstörung", "Innovationen verdrängen Altes und schaffen dabei Neues (nach Joseph Schumpeter)."),
      term("Lobbyismus", "Versuch von Interessengruppen, politische Entscheidungen in ihrem Sinn zu beeinflussen."),
    ],
    visual: compare(
      "Folgen einer Innovation",
      "Chancen: neue Produkte · höhere Produktivität · Wachstum · neue Berufe und Unternehmen",
      "Herausforderungen: alte Produkte und Berufe verschwinden · Umschulung nötig · Marktmacht der Innovatoren",
    ),
    takeaway:
      "Unternehmerpersönlichkeiten bringen Innovationen voran, die Wachstum schaffen und zugleich Altes verdrängen. Interessengruppen beeinflussen Politik legitim, brauchen aber Transparenz, etwa durch das Lobbyregister.",
    quiz: check(
      "Ein Autohersteller stellt seine Lackiererei auf Roboter um. Welche Innovation ist das?",
      "Eine Prozessinnovation",
      ["Eine Produktinnovation", "Schöpferische Zerstörung ohne Neuerung"],
      "Neu ist das Herstellungsverfahren, nicht das Auto selbst.",
    ),
    workshop: sort(
      "Produkt, Prozess oder Lobbyarbeit?",
      "Ordne jedes Beispiel ein.",
      ["Produktinnovation", "Prozessinnovation", "Einflussnahme auf Politik"],
      [
        ["Ein Start-up bringt einen faltbaren Fahrradhelm auf den Markt.", 0, "Ein neues Gut entsteht."],
        ["Eine Bäckerei bestellt Mehl automatisch nach Lagerbestand.", 1, "Der Ablauf im Betrieb wird neu gestaltet."],
        ["Ein Branchenverband schickt dem Ministerium eine Stellungnahme zu einem Gesetzentwurf.", 2, "Er versucht, die Gesetzgebung zu beeinflussen."],
        ["Eine Bank prüft Kreditanträge mit einer neuen Software.", 1, "Das Verfahren ändert sich."],
        ["Ein Umweltverband lädt Abgeordnete zu einer Fachtagung ein.", 2, "Auch Umweltverbände betreiben Lobbyarbeit."],
      ],
      "Innovationen verändern Märkte, Lobbyarbeit verändert die Regeln, unter denen Märkte arbeiten.",
    ),
    casework: file(
      "Das Ende der Videothek",
      "Früher gab es in fast jeder Stadt eine Videothek. Mit dem Streaming haben die meisten geschlossen. Gleichzeitig sind bei Streamingdiensten neue Berufe entstanden, etwa in der Datenanalyse.",
      [
        decide(
          "Welcher Begriff beschreibt diesen Wandel am besten?",
          "Schöpferische Zerstörung",
          "Prozessinnovation in der Videothek",
          "Eine Innovation verdrängt ein altes Geschäftsmodell und schafft neue Arbeitsplätze.",
        ),
        decide(
          "Was wäre eine sinnvolle Antwort der Politik auf solche Umbrüche?",
          "Weiterbildung für Beschäftigte, deren Berufe wegfallen",
          "Ein Verbot von Streamingdiensten",
          "Weiterbildung hilft beim Wechsel in neue Berufe, ohne Innovation zu verhindern.",
        ),
      ],
      "Innovation bringt Gewinner und Verlierer hervor; die Gesellschaft kann den Übergang abfedern.",
    ),
    tasks: {
      1: write(
        "Stelle eine Unternehmerpersönlichkeit deiner Wahl vor und erkläre, welche Innovation sie vorangebracht hat und welche Eigenschaften ihr dabei geholfen haben.",
        ["Welches Bedürfnis hat sie erkannt?", "Wie ging sie mit Rückschlägen um?"],
        "Melitta Bentz ärgerte sich über Kaffeesatz in der Tasse. Sie probierte Löschpapier aus dem Schulheft ihres Sohnes als Filter, meldete die Idee 1908 zum Patent an und gründete ein Unternehmen. Geholfen haben ihr Beobachtungsgabe, Mut zum Risiko und Ausdauer, denn sie musste das Produkt erst bekannt machen. Ihre Innovation war eine Produktinnovation, die das Kaffeekochen veränderte.",
        ["Stellt eine Person und Innovation vor", "Nennt passende Eigenschaften", "Ordnet die Innovation ein"],
      ),
      2: write(
        "Beurteile, ob der Einfluss von Interessengruppen auf politische Entscheidungen der Demokratie eher nützt oder schadet.",
        ["Welche Gruppen betreiben Lobbyismus?", "Welche Regeln schaffen Transparenz?"],
        "Lobbyismus nützt, weil Verbände, Gewerkschaften und Umweltgruppen Fachwissen und die Sicht der Betroffenen in Gesetze einbringen. Er schadet, wenn einzelne Gruppen durch Geld und Kontakte ungleich mehr Einfluss haben und das im Verborgenen geschieht. Das Lobbyregister macht sichtbar, wer auf Bundestag und Bundesregierung einwirkt. Ich halte Lobbyismus für vertretbar, solange er offen ist und alle Seiten gehört werden.",
        ["Nennt Nutzen und Gefahren", "Bezieht Transparenzregeln ein", "Kommt zu einem begründeten Urteil"],
      ),
    },
    sourceIds: ["lobbyregister"],
  },
  {
    id: "profil-statistik",
    title: "Vertiefung: Wie Diagramme Meinungen machen",
    intro: "Dieselben Zahlen, zwei Diagramme: einmal ein Absturz, einmal fast nichts. Wer hat recht?",
    paragraphs: [
      "Statistische Daten wirken objektiv. Doch wer sie aufbereitet, entscheidet, welchen Eindruck sie machen. Diese **Beeinflussung von Adressaten** geschieht oft ohne falsche Zahlen, nur durch die Darstellung. Gerade Unternehmen, Verbände und Parteien wollen mit Diagrammen überzeugen.",
      "Typische Mittel sind: eine **abgeschnittene Achse**, die bei 90 statt bei 0 beginnt und kleine Unterschiede riesig wirken lässt; ein gewählter **Zeitraum**, der nur den günstigen Abschnitt zeigt; **absolute statt relative Zahlen**, etwa „1000 neue Stellen“ ohne die Größe des Unternehmens; **Bilder statt Balken**, bei denen eine doppelt so hohe Figur viermal so viel Fläche hat; und das Weglassen der **Quelle**.",
      "Wer ein Diagramm prüft, fragt: Wo beginnt die Achse, und ist ein Achsenbruch gekennzeichnet? Welcher Zeitraum wird gezeigt? Sind die Zahlen absolut oder in Prozent? Wer hat das Diagramm erstellt, und welches Interesse hat er? Ein fairer Ersteller kennzeichnet abgeschnittene Achsen deutlich und nennt die Quelle.",
      "Beispiel: Ein Unternehmen steigert seinen Umsatz von 96 Mio. € auf 99 Mio. €, also um gut 3 %. Beginnt die senkrechte Achse bei 95 Mio. €, ragt der erste Balken 1 Mio. € über den Achsenbeginn, der zweite 4 Mio. €. Der zweite Balken ist dann viermal so hoch, und das Wachstum wirkt gewaltig. Beginnt die Achse bei 0, sind beide Balken fast gleich hoch. Beide Diagramme zeigen dieselben Zahlen, aber nur das zweite gibt einen fairen Eindruck.",
    ],
    terms: [
      term("Abgeschnittene Achse", "Die Größenachse beginnt nicht bei null; Unterschiede wirken dadurch größer."),
      term("Achsenbruch", "Kennzeichnung, dass ein Teil der Achse ausgelassen wurde."),
      term("Relative Zahl", "Anteil oder Veränderung in Prozent, bezogen auf eine Grundgröße."),
    ],
    visual: sequence(
      "Ein Diagramm prüfen",
      "Quelle und Interesse des Erstellers",
      "Beginn der Achse und Achsenbruch",
      "Gewählter Zeitraum",
      "Absolute oder relative Zahlen",
      "Eigene Aussage mit den nackten Zahlen vergleichen",
    ),
    takeaway:
      "Diagramme beeinflussen durch Achsenwahl, Zeitraum, absolute Zahlen und Bildgrößen. Prüfe Achsenbeginn, Zeitraum, Bezugsgröße und Quelle, bevor du einer Grafik glaubst.",
    quiz: check(
      "Ein Balkendiagramm zeigt die Umsätze 96 und 104 Mio. €; die Achse beginnt bei 95. Welchen Eindruck erweckt das?",
      "Der Umsatz scheint auf das Neunfache gestiegen zu sein, obwohl er nur um gut 8 % gewachsen ist.",
      ["Der Eindruck ist korrekt, weil die Zahlen stimmen.", "Der Umsatz scheint gesunken zu sein."],
      "Die Balken sind 1 und 9 Einheiten hoch; der echte Zuwachs beträgt 8 Mio. €, also rund 8 %.",
    ),
    workshop: sort(
      "Fairer Hinweis oder Trick?",
      "Ordne jede Gestaltung ein.",
      ["Eher fair", "Eher manipulativ"],
      [
        ["Die Achse beginnt bei 0, die Quelle steht unter dem Diagramm.", 0, "So sind Größenverhältnisse ehrlich."],
        ["Die Achse beginnt bei 90 ohne jeden Hinweis.", 1, "Kleine Unterschiede wirken riesig."],
        ["Nur die drei besten Jahre einer zehnjährigen Reihe werden gezeigt.", 1, "Der Zeitraum ist geschönt."],
        ["Ein Achsenbruch ist mit einer Zickzacklinie deutlich markiert.", 0, "Der Leser wird gewarnt."],
        ["Die doppelte Menge wird durch eine doppelt so hohe und breite Figur dargestellt.", 1, "Die Fläche ist viermal so groß."],
      ],
      "Nicht jede abgeschnittene Achse ist unfair, aber sie muss erkennbar sein.",
    ),
    casework: file(
      "Die Werbegrafik",
      "Ein Energydrink-Hersteller wirbt: „Unser Marktanteil explodiert!“ Die Grafik zeigt zwei Balken, 12 % und 13 %, die Achse beginnt bei 11,5 %. Eine Quelle fehlt.",
      [
        decide(
          "Wie stark ist der Marktanteil tatsächlich gestiegen?",
          "Um einen Prozentpunkt",
          "Etwa auf das Dreifache",
          "Von 12 % auf 13 % sind es ein Prozentpunkt; erst die abgeschnittene Achse lässt den zweiten Balken dreimal so hoch aussehen.",
        ),
        decide(
          "Was wäre eine faire Darstellung?",
          "Achse ab 0 oder deutlich gekennzeichneter Achsenbruch, mit Quelle",
          "Nur die Zahl 13 % ohne Vergleich",
          "Leser müssen Größenverhältnis und Herkunft der Daten erkennen können.",
        ),
      ],
      "Die Zahlen sind richtig, die Botschaft ist übertrieben.",
    ),
    tasks: {
      1: write(
        "Beschreibe drei Mittel, mit denen ein Diagramm Adressaten beeinflussen kann, ohne falsche Zahlen zu verwenden.",
        ["Denke an Achse, Zeitraum und Bezugsgröße.", "Welchen Eindruck erzeugt jedes Mittel?"],
        "Erstens eine abgeschnittene Achse: Beginnt sie bei 90, wirkt ein Anstieg von 92 auf 96 wie eine Verdreifachung. Zweitens ein ausgewählter Zeitraum: Wer nur die Jahre nach einem Tiefpunkt zeigt, erzeugt den Eindruck stetigen Wachstums. Drittens absolute statt relativer Zahlen: „5000 Beschwerden“ klingt viel, ist bei 10 Millionen Kunden aber ein sehr kleiner Anteil.",
        ["Nennt drei Mittel", "Erklärt den jeweiligen Eindruck", "Verwendet ein Zahlenbeispiel"],
      ),
      2: write(
        "Ein Verband will mit einer Grafik zeigen, dass die Ausbildungsplätze in seiner Branche stark gestiegen sind: von 4800 auf 5100. Gestalte eine faire und eine manipulative Version und beurteile die Wirkung.",
        ["Wie hoch ist der relative Anstieg?", "Welche Achse wählst du jeweils?"],
        "Der Anstieg beträgt 300 Plätze, also 6,25 %. Fair: Balken mit Achse ab 0, beschriftet mit 4800 und 5100 und dem Zusatz „+ 6,25 %“; die Balken sind fast gleich hoch. Manipulativ: Achse ab 4700 ohne Kennzeichnung; dann ist der zweite Balken viermal so hoch wie der erste. Die zweite Version überzeichnet den Erfolg und dient dem Interesse des Verbands, nicht der Information.",
        ["Berechnet den relativen Anstieg richtig", "Beschreibt beide Versionen", "Beurteilt die Wirkung"],
      ),
    },
    lab: "achse",
  },
]);

const DEEPEN_LAW = place({ WWG: "5.2" }, [
  {
    id: "profil-vertraege",
    title: "Vertiefung: Miete, Werk, Dienst und Familie",
    intro: "Ein WG-Zimmer, eine Fahrradreparatur, ein Nachhilfejob: Hinter jedem steckt ein anderer Vertrag.",
    paragraphs: [
      "Neben dem Kaufvertrag regelt das BGB weitere **schuldrechtliche Verträge**. Beim **Mietvertrag** (§ 535 BGB) überlässt der Vermieter eine Sache zum Gebrauch auf Zeit, der Mieter zahlt Miete; er wird nicht Eigentümer. Beim **Werkvertrag** (§ 631 BGB) schuldet der Unternehmer einen **Erfolg**, etwa ein repariertes Fahrrad. Beim **Dienstvertrag** (§ 611 BGB) schuldet er nur eine **Tätigkeit**, etwa eine Nachhilfestunde, nicht aber die bessere Note. Der Arbeitsvertrag ist ein besonderer Dienstvertrag.",
      "Die Unterscheidung hat Folgen: Gelingt beim Werkvertrag die Reparatur nicht, kann der Kunde Nacherfüllung verlangen. Beim Dienstvertrag bekommt der Nachhilfelehrer sein Geld, auch wenn die Note schlecht bleibt, solange er die Stunden ordentlich gehalten hat.",
      "Das **Familienrecht** im vierten Buch des BGB regelt Ehe, Verwandtschaft, Unterhalt und elterliche Sorge. Eltern haben die Pflicht und das Recht, für ihr minderjähriges Kind zu sorgen (§ 1626 BGB). Dabei berücksichtigen sie die wachsende Fähigkeit des Kindes zu selbstständigem, verantwortungsbewusstem Handeln und besprechen Fragen der Sorge mit ihm. Eltern und Kinder sind einander zu Unterhalt verpflichtet, wenn einer bedürftig und der andere leistungsfähig ist. Mit 18 Jahren endet die elterliche Sorge.",
    ],
    terms: [
      term("Werkvertrag", "Vertrag, bei dem ein bestimmter Erfolg gegen Vergütung geschuldet wird."),
      term("Dienstvertrag", "Vertrag, bei dem eine Tätigkeit gegen Vergütung geschuldet wird, nicht ein Erfolg."),
      term("Elterliche Sorge", "Pflicht und Recht der Eltern, für Person und Vermögen ihres minderjährigen Kindes zu sorgen."),
    ],
    law: [
      {
        ref: "§ 631 BGB",
        text: "Durch den Werkvertrag verpflichtet sich der Unternehmer, das versprochene Werk herzustellen, und der Besteller, die vereinbarte Vergütung zu zahlen.",
        url: "https://www.gesetze-im-internet.de/bgb/__631.html",
      },
      {
        ref: "§ 1626 BGB",
        text: "Die Eltern haben die Pflicht und das Recht, für das minderjährige Kind zu sorgen. Sie berücksichtigen seine wachsende Selbstständigkeit.",
        url: "https://www.gesetze-im-internet.de/bgb/__1626.html",
      },
    ],
    visual: compare(
      "Werk oder Dienst?",
      "Werkvertrag: Erfolg geschuldet · Beispiel Fahrradreparatur, Maßanzug, Website · bei Mängeln Nacherfüllung",
      "Dienstvertrag: Tätigkeit geschuldet · Beispiel Nachhilfe, Babysitten, Arbeitsvertrag · Vergütung auch ohne Erfolg",
    ),
    takeaway:
      "Mietvertrag: Gebrauch auf Zeit gegen Miete. Werkvertrag: Erfolg gegen Vergütung. Dienstvertrag: Tätigkeit gegen Vergütung. Das Familienrecht regelt unter anderem elterliche Sorge und Unterhalt.",
    quiz: check(
      "Ein Schneider soll eine Hose kürzen. Welcher Vertrag liegt vor?",
      "Ein Werkvertrag",
      ["Ein Dienstvertrag", "Ein Mietvertrag"],
      "Geschuldet ist der Erfolg: eine richtig gekürzte Hose.",
    ),
    workshop: sort(
      "Welcher Vertrag?",
      "Ordne jedes Geschäft dem passenden Vertragstyp zu.",
      ["Mietvertrag", "Werkvertrag", "Dienstvertrag"],
      [
        ["Lukas leiht sich gegen Gebühr für ein Wochenende ein Kajak.", 0, "Gebrauch auf Zeit gegen Entgelt."],
        ["Eine Werkstatt baut eine neue Kette ins Fahrrad ein.", 1, "Geschuldet ist das funktionierende Fahrrad."],
        ["Mara gibt einem Fünftklässler wöchentlich Mathe-Nachhilfe.", 2, "Geschuldet ist das Unterrichten, nicht die Note."],
        ["Eine Designerin erstellt eine Website für einen Verein.", 1, "Geschuldet ist die fertige Website."],
        ["Eine Studentin bezieht ein WG-Zimmer für 400 € im Monat.", 0, "Wohnraum zum Gebrauch gegen Miete."],
      ],
      "Entscheidend ist, ob Gebrauch, Erfolg oder Tätigkeit geschuldet ist.",
    ),
    casework: file(
      "Die Gitarrenstunden",
      "Jana bucht zehn Gitarrenstunden für 250 €. Nach zehn Stunden kann sie noch kein Lied flüssig spielen und verlangt ihr Geld zurück. Der Lehrer hat alle Stunden pünktlich und ordentlich gegeben.",
      [
        decide(
          "Welcher Vertrag liegt vor?",
          "Ein Dienstvertrag",
          "Ein Werkvertrag",
          "Geschuldet ist der Unterricht, nicht ein bestimmter Lernerfolg.",
        ),
        decide(
          "Hat Jana Anspruch auf Rückzahlung?",
          "Nein, der Lehrer hat die geschuldete Tätigkeit erbracht.",
          "Ja, weil der Erfolg ausgeblieben ist",
          "Beim Dienstvertrag hängt die Vergütung nicht vom Erfolg ab.",
        ),
      ],
      "Wer einen Erfolg will, muss ihn vertraglich vereinbaren; beim Unterricht ist das unüblich.",
    ),
    tasks: {
      1: write(
        "Erkläre den Unterschied zwischen Werkvertrag und Dienstvertrag an je einem Beispiel aus deinem Alltag.",
        ["Was wird jeweils geschuldet?", "Was gilt, wenn das Ergebnis nicht stimmt?"],
        "Beim Werkvertrag schuldet der Unternehmer einen Erfolg. Wenn ich mein Handydisplay reparieren lasse, muss das Display danach funktionieren; sonst kann ich Nacherfüllung verlangen. Beim Dienstvertrag wird nur eine Tätigkeit geschuldet. Wenn ich als Babysitter arbeite, bekomme ich mein Geld für das Aufpassen, auch wenn das Kind danach nicht besser schläft.",
        ["Erklärt den Unterschied Erfolg/Tätigkeit", "Gibt zwei passende Beispiele", "Nennt eine Rechtsfolge"],
      ),
      2: write(
        "Die 16-jährige Ronja will in den Sommerferien einen Ferienjob annehmen; ihre Eltern sind dagegen. Erkläre mit Blick auf das Familienrecht, wer entscheidet und was die Eltern berücksichtigen müssen.",
        ["Wer hat die elterliche Sorge?", "Welche Rolle spielt Ronjas Selbstständigkeit?"],
        "Ronja ist minderjährig; ihre Eltern haben nach § 1626 BGB die elterliche Sorge und vertreten sie, ein Arbeitsvertrag braucht ihre Zustimmung. Die Eltern müssen aber Ronjas wachsende Fähigkeit zu selbstständigem Handeln berücksichtigen und die Frage mit ihr besprechen. Ein gutes Ergebnis wäre ein Gespräch, in dem Arbeitszeit, Schule und Sicherheit geklärt werden. Mit 18 Jahren entscheidet Ronja allein.",
        ["Nennt die elterliche Sorge richtig", "Bezieht § 1626 BGB ein", "Formuliert eine begründete Lösung"],
      ),
    },
    sourceIds: ["bgb"],
  },
  {
    id: "profil-verfahren",
    title: "Vertiefung: Gericht, Vollzug und der Blick ins Ausland",
    intro: "Wer klagt, wer ermittelt, wer urteilt? Und wie ginge es dem 16-jährigen Täter in Texas oder in Paris?",
    paragraphs: [
      "Im **Strafverfahren** verfolgt der Staat eine Straftat. Die **Staatsanwaltschaft** ermittelt mit der Polizei und erhebt Anklage, wenn genügend Verdacht besteht. Das Gericht prüft in der Hauptverhandlung Beweise und spricht ein Urteil. Bis dahin gilt die **Unschuldsvermutung**. Im **Zivilprozess** streiten dagegen Privatleute: Der **Kläger** fordert etwas vom **Beklagten**, etwa Schadensersatz. Die Parteien tragen selbst die Tatsachen vor; das Gericht entscheidet über ihren Streit. Jugendgerichtsverfahren sind nicht öffentlich.",
      "Wer zu einer Freiheitsstrafe verurteilt wird, kommt in den **Strafvollzug**. Sein Ziel ist vor allem die **Resozialisierung**: Gefangene sollen lernen, künftig ohne Straftaten zu leben, etwa durch Schule, Ausbildung und Therapie. Für junge Verurteilte gibt es eigene Jugendstrafanstalten. Wird eine Strafe zur **Bewährung** ausgesetzt, begleitet ein **Bewährungshelfer** den Verurteilten, hilft bei Arbeit und Wohnung und berichtet dem Gericht.",
      "Andere Länder gehen mit jugendlichen Tätern anders um. In den **USA** regeln die Bundesstaaten ihr Jugendstrafrecht selbst; bei schweren Taten können Jugendliche dort vor ein Gericht für Erwachsene gestellt und wie Erwachsene bestraft werden. **Frankreich** hat ein eigenes Jugendstrafgesetzbuch: Bei Kindern unter 13 Jahren wird vermutet, dass sie nicht schuldfähig sind, und erzieherische Maßnahmen haben Vorrang; ältere Jugendliche erhalten in der Regel mildere Strafen als Erwachsene. In Deutschland ist man ab 14 Jahren strafmündig, und das JGG stellt den Erziehungsgedanken in den Mittelpunkt.",
    ],
    terms: [
      term("Strafverfahren", "Verfahren, in dem der Staat eine Straftat aufklärt und ein Gericht über Schuld und Strafe entscheidet."),
      term("Zivilprozess", "Gerichtsverfahren, in dem Privatpersonen einen Rechtsstreit austragen."),
      term("Resozialisierung", "Wiedereingliederung von Straftätern in ein Leben ohne Straftaten."),
    ],
    law: [
      {
        ref: "§ 152 Abs. 2 StPO",
        text: "Die Staatsanwaltschaft ist verpflichtet, wegen aller verfolgbaren Straftaten einzuschreiten, wenn zureichende tatsächliche Anhaltspunkte vorliegen.",
        url: "https://www.gesetze-im-internet.de/stpo/__152.html",
      },
    ],
    visual: compare(
      "Strafverfahren und Zivilprozess",
      "Strafverfahren: Staat gegen Beschuldigten · Staatsanwaltschaft ermittelt und klagt an · Ergebnis Freispruch oder Strafe",
      "Zivilprozess: Kläger gegen Beklagten · Parteien tragen Tatsachen vor · Ergebnis z. B. Zahlung von Schadensersatz",
    ),
    takeaway:
      "Im Strafverfahren verfolgt der Staat Straftaten, im Zivilprozess streiten Privatleute. Strafvollzug und Bewährungshilfe zielen auf Resozialisierung. Andere Länder wie die USA und Frankreich gehen mit jugendlichen Tätern teils deutlich anders um.",
    quiz: check(
      "Nach einem Fahrradunfall will Tom von der Unfallverursacherin Geld für sein kaputtes Rad. In welchem Verfahren macht er das geltend?",
      "Im Zivilprozess",
      ["Im Strafverfahren", "Im Jugendstrafverfahren"],
      "Schadensersatz ist ein privatrechtlicher Anspruch; Tom ist Kläger.",
    ),
    workshop: timeline("Der Weg eines Strafverfahrens", [
      ["Die Polizei nimmt eine Anzeige auf.", "Eine Strafanzeige oder eigene Beobachtung setzt die Ermittlungen in Gang."],
      ["Die Staatsanwaltschaft ermittelt und sammelt Beweise.", "Sie ist zur Ermittlung verpflichtet."],
      ["Die Staatsanwaltschaft erhebt Anklage.", "Nur bei hinreichendem Tatverdacht."],
      ["Das Gericht führt die Hauptverhandlung.", "Beweise werden erhoben, der Angeklagte wird gehört."],
      ["Das Gericht verkündet das Urteil.", "Freispruch oder Verurteilung."],
      ["Die Strafe wird vollstreckt oder zur Bewährung ausgesetzt.", "Vollzug und Bewährungshilfe zielen auf Resozialisierung."],
    ]),
    casework: file(
      "Ein Fall, drei Länder",
      "Ein 16-Jähriger bricht mit Freunden in eine Lagerhalle ein und verletzt dabei einen Wachmann schwer.",
      [
        decide(
          "Was gilt in Deutschland?",
          "Das Jugendgericht entscheidet nach dem JGG; im Mittelpunkt steht der Erziehungsgedanke.",
          "Er wird automatisch wie ein Erwachsener bestraft.",
          "Mit 16 ist er Jugendlicher; das JGG gilt, auch bei schweren Taten.",
        ),
        decide(
          "Was kann ihm in vielen Bundesstaaten der USA drohen?",
          "Ein Verfahren vor einem Gericht für Erwachsene",
          "Nur eine Verwarnung, weil er minderjährig ist",
          "Bei schweren Taten erlauben Bundesstaaten die Übergabe an Erwachsenengerichte.",
        ),
      ],
      "Der Vergleich zeigt, wie verschieden Staaten Erziehung und Strafe gewichten.",
    ),
    tasks: {
      1: write(
        "Vergleiche Strafverfahren und Zivilprozess nach Beteiligten, Ziel und möglichem Ergebnis.",
        ["Wer steht sich gegenüber?", "Worüber entscheidet das Gericht?"],
        "Im Strafverfahren stehen sich der Staat, vertreten durch die Staatsanwaltschaft, und der Beschuldigte gegenüber. Ziel ist die Klärung, ob eine Straftat begangen wurde; Ergebnis ist ein Freispruch oder eine Strafe. Im Zivilprozess streiten Kläger und Beklagter als Privatleute, etwa um Schadensersatz. Das Gericht entscheidet über den Anspruch, zum Beispiel durch Verurteilung zur Zahlung.",
        ["Vergleicht die Beteiligten", "Vergleicht Ziel und Ergebnis", "Verwendet Fachbegriffe richtig"],
      ),
      2: write(
        "Beurteile, welcher Umgang mit jugendlichen Straftätern, der deutsche oder der in vielen US-Bundesstaaten mögliche, eher erneuten Straftaten vorbeugt.",
        ["Was bewirkt ein Gefängnisaufenthalt unter Erwachsenen?", "Welche Rolle spielen Erziehung und Bewährungshilfe?"],
        "Werden Jugendliche wie Erwachsene bestraft, verbringen sie oft lange Zeit unter erwachsenen Straftätern, verpassen Schule und Ausbildung und finden danach schwer zurück. Das deutsche Jugendstrafrecht setzt dagegen auf Erziehung, Ausbildung im Vollzug und Bewährungshilfe. Harte Strafen können abschrecken und Opfer zufriedenstellen, beugen aber Rückfällen weniger vor, wenn die Wiedereingliederung fehlt. Ich halte den erzieherischen Ansatz für besser geeignet, erneute Straftaten zu verhindern.",
        ["Vergleicht beide Ansätze", "Bezieht Resozialisierung ein", "Begründet ein Urteil"],
      ),
    },
    sourceIds: ["stpo", "zpo", "jgg"],
  },
]);

const DEEPEN_MARKETS = place({ WWG: "5.3" }, [
  {
    id: "profil-elastizitaet",
    title: "Vertiefung: Preiselastizität, Grenznutzen und Grenzkosten",
    intro: "Das Kino erhöht den Preis um 10 % und verliert 15 % der Besucher. Lohnt sich das?",
    paragraphs: [
      "Die **Preiselastizität der Nachfrage** misst, wie stark die nachgefragte Menge auf eine Preisänderung reagiert. Man teilt die prozentuale Mengenänderung durch die prozentuale Preisänderung. Beispiel: Ein Kino erhöht den Preis von 10 € auf 11 €, also um 10 %. Die Besucherzahl sinkt von 400 auf 340, also um 15 %. Die Elastizität beträgt −15 % : 10 % = −1,5. Ist der Betrag größer als 1, ist die Nachfrage **elastisch**; ist er kleiner als 1, ist sie **unelastisch**.",
      "Die Elastizität entscheidet über den **Umsatz**. Im Kino sinkt er von 400 · 10 € = 4000 € auf 340 · 11 € = 3740 €. Bei unelastischer Nachfrage, etwa nach Grundnahrungsmitteln oder Medikamenten, steigt der Umsatz dagegen mit dem Preis, weil kaum jemand verzichtet. Elastisch ist die Nachfrage meist, wenn es viele Ersatzgüter gibt oder das Gut verzichtbar ist.",
      "Der **Grenznutzen** ist der zusätzliche Nutzen der letzten Einheit. Er nimmt meist ab: Das erste Stück Pizza stillt den Hunger, das vierte bringt kaum noch etwas. Die **Grenzkosten** sind die zusätzlichen Kosten der letzten Einheit. Ein Käufer kauft, solange ihm die nächste Einheit mindestens so viel nützt, wie sie kostet. Ein Anbieter produziert, solange der Preis der nächsten Einheit ihre Grenzkosten deckt.",
    ],
    terms: [
      term("Preiselastizität der Nachfrage", "Prozentuale Mengenänderung geteilt durch prozentuale Preisänderung."),
      term("Grenznutzen", "Zusätzlicher Nutzen, den die letzte konsumierte Einheit stiftet."),
      term("Grenzkosten", "Zusätzliche Kosten, die durch die Produktion einer weiteren Einheit entstehen."),
    ],
    visual: compare(
      "Elastisch oder unelastisch?",
      "Elastisch (Betrag > 1): viele Ersatzgüter · verzichtbar · Preiserhöhung senkt den Umsatz · z. B. Kino, eine bestimmte Limonadenmarke",
      "Unelastisch (Betrag < 1): kaum Ersatz · lebensnotwendig · Preiserhöhung steigert den Umsatz · z. B. Brot, Medikamente",
    ),
    takeaway:
      "Elastizität = prozentuale Mengenänderung : prozentuale Preisänderung. Bei elastischer Nachfrage senkt eine Preiserhöhung den Umsatz, bei unelastischer steigert sie ihn. Man kauft, solange der Grenznutzen den Preis deckt.",
    quiz: check(
      "Der Preis für eine Busfahrkarte steigt um 20 %, die Zahl der Fahrgäste sinkt um 5 %. Wie ist die Nachfrage?",
      "Unelastisch, Elastizität −0,25",
      ["Elastisch, Elastizität −4", "Unelastisch, Elastizität −4"],
      "−5 % : 20 % = −0,25; der Betrag ist kleiner als 1.",
    ),
    workshop: sort(
      "Elastisch oder unelastisch?",
      "Schätze für jedes Gut ein, wie die Nachfrage auf eine Preiserhöhung reagiert.",
      ["Eher elastisch", "Eher unelastisch"],
      [
        ["Eine bestimmte Schokoladenmarke im Supermarkt", 0, "Es gibt viele andere Marken."],
        ["Insulin für Menschen mit Diabetes", 1, "Es ist lebensnotwendig und kaum ersetzbar."],
        ["Kinokarten", 0, "Man kann streamen oder anders ausgehen."],
        ["Strom für den Haushalt", 1, "Kurzfristig lässt sich der Verbrauch kaum senken."],
        ["Pauschalreisen nach Mallorca", 0, "Es gibt viele andere Reiseziele."],
      ],
      "Ersatzgüter und Notwendigkeit bestimmen, wie elastisch die Nachfrage ist.",
    ),
    casework: file(
      "Das Freibad",
      "Ein Freibad verkauft an Sommertagen 2000 Karten zu 4 €. Die Stadt erhöht den Preis auf 5 €. Danach kommen 1800 Gäste.",
      [
        decide(
          "Wie groß ist die Elastizität?",
          "−0,4: Die Menge sinkt um 10 %, der Preis steigt um 25 %.",
          "−2,5: Die Menge sinkt um 25 %, der Preis steigt um 10 %.",
          "−10 % : 25 % = −0,4.",
        ),
        decide(
          "Wie verändert sich der Umsatz?",
          "Er steigt von 8000 € auf 9000 €.",
          "Er sinkt von 8000 € auf 7200 €.",
          "Bei unelastischer Nachfrage bringt der höhere Preis mehr Umsatz: 1800 · 5 € = 9000 €.",
        ),
      ],
      "Die Nachfrage ist unelastisch; die Preiserhöhung steigert den Umsatz, schließt aber Gäste aus.",
    ),
    tasks: {
      1: write(
        "Ein Streamingdienst erhöht den Monatspreis von 10 € auf 12 €. Die Zahl der Abonnenten sinkt von 50 000 auf 40 000. Berechne die Elastizität und die Umsatzänderung und deute das Ergebnis.",
        ["Berechne beide Änderungen in Prozent.", "Vergleiche den Umsatz vorher und nachher."],
        "Der Preis steigt um 20 %, die Menge sinkt um 20 %. Die Elastizität beträgt −20 % : 20 % = −1. Der Umsatz sinkt von 500 000 € auf 480 000 €. Die Nachfrage liegt genau an der Grenze zwischen elastisch und unelastisch; die Preiserhöhung hat sich für den Anbieter nicht gelohnt.",
        ["Berechnet die Elastizität richtig", "Berechnet beide Umsätze", "Deutet das Ergebnis"],
      ),
      2: write(
        "Erkläre an einem Alltagsbeispiel mit Grenznutzen und Grenzkosten, wann ein Käufer aufhört zu kaufen und wann ein Anbieter aufhört zu produzieren.",
        ["Wie entwickelt sich der Nutzen jeder weiteren Einheit?", "Was vergleicht der Anbieter?"],
        "Auf dem Volksfest kostet ein Getränk 4 €. Das erste ist mir viel wert, das zweite weniger, das dritte kaum noch etwas; ich höre auf, wenn der Grenznutzen unter 4 € sinkt. Der Getränkestand schenkt aus, solange 4 € die Grenzkosten des nächsten Bechers decken. Steigen diese Kosten, etwa weil zusätzliche Aushilfen nötig sind, lohnt sich ab einem Punkt kein weiterer Verkauf.",
        ["Erklärt abnehmenden Grenznutzen", "Erklärt Grenzkosten des Anbieters", "Nennt die jeweilige Entscheidungsregel"],
      ),
    },
    lab: "elastizitaet",
    practice: "elastizitaet",
  },
  {
    id: "profil-marktformen",
    title: "Vertiefung: Marktformen und Kundenbewertungen",
    intro: "Ein Stromnetz, drei Mobilfunkkonzerne, tausend Bäckereien: Wer kann hier den Preis bestimmen?",
    paragraphs: [
      "Märkte unterscheiden sich nach der Zahl der Anbieter. Im **Polypol** gibt es viele kleine Anbieter, keiner kann den Preis allein bestimmen; Beispiel sind Bäckereien in einer Großstadt. Im **Oligopol** teilen sich wenige große Anbieter den Markt; jeder muss auf die Preise der anderen achten, etwa bei Mobilfunknetzen. Im **Monopol** gibt es nur einen Anbieter. Er kann den Preis weitgehend selbst setzen und verlangt deshalb oft mehr und bietet weniger als bei Wettbewerb, zum Beispiel ein Netzbetreiber in seinem Gebiet. Darum überwachen Behörden Monopole und Oligopole besonders.",
      "In vielen Online-Märkten entscheiden **Kundenbewertungen** mit. Sie sind eine **Chance**: Käufer erfahren mehr als aus der Werbung, gute kleine Anbieter werden sichtbar, und Anbieter erhalten Rückmeldungen. Die **Risiken** sind gekaufte oder gefälschte Bewertungen, das Löschen schlechter Bewertungen und Bewertungen im Tausch gegen Gutscheine. Gefälschte Bewertungen sind verboten. Seit 2022 müssen Händler, die Bewertungen zeigen, angeben, ob und wie sie sicherstellen, dass diese von echten Käufern stammen.",
      "Kritisch lesen heißt: auf die Verteilung achten statt nur auf den Durchschnitt, die ausführlichen mittleren Bewertungen lesen, auf viele gleichlautende Bewertungen in kurzer Zeit achten und den Hinweis des Händlers zur Prüfung der Bewertungen suchen.",
    ],
    terms: [
      term("Polypol", "Marktform mit vielen Anbietern, von denen keiner den Preis allein bestimmen kann."),
      term("Oligopol", "Marktform mit wenigen großen Anbietern, die aufeinander reagieren."),
      term("Monopol", "Marktform mit nur einem Anbieter, der den Preis weitgehend bestimmen kann."),
    ],
    law: [
      {
        ref: "§ 5b Abs. 3 UWG",
        text: "Wer Bewertungen von Verbrauchern zugänglich macht, muss darüber informieren, ob und wie er sicherstellt, dass sie von Verbrauchern stammen, die die Ware tatsächlich genutzt oder erworben haben.",
        url: "https://www.gesetze-im-internet.de/uwg_2004/__5b.html",
      },
    ],
    visual: sequence(
      "Vom Polypol zum Monopol",
      "Polypol: viele Anbieter, kaum Preismacht",
      "Oligopol: wenige Anbieter, gegenseitige Abhängigkeit",
      "Monopol: ein Anbieter, große Preismacht",
    ),
    takeaway:
      "Je weniger Anbieter, desto größer die Preismacht: Polypol, Oligopol, Monopol. Kundenbewertungen schaffen Transparenz, können aber gefälscht sein; Händler müssen sagen, ob und wie sie ihre Echtheit prüfen.",
    quiz: check(
      "Drei große Anbieter teilen sich den Markt für Spielkonsolen. Welche Marktform liegt vor?",
      "Ein Oligopol",
      ["Ein Polypol", "Ein Monopol"],
      "Wenige große Anbieter, die auf die Preise der anderen achten.",
    ),
    workshop: sort(
      "Welche Marktform?",
      "Ordne jeden Markt der Marktform zu, die ihn am besten beschreibt.",
      ["Polypol", "Oligopol", "Monopol"],
      [
        ["Friseursalons in einer Großstadt", 0, "Viele kleine Anbieter."],
        ["Die Mobilfunknetze in Deutschland", 1, "Wenige große Netzbetreiber."],
        ["Das Wasserleitungsnetz in einer Gemeinde", 2, "Nur ein Anbieter, ein Wechsel ist nicht möglich."],
        ["Obststände auf einem großen Wochenmarkt", 0, "Viele Anbieter mit ähnlichen Waren."],
        ["Die Hersteller großer Passagierflugzeuge", 1, "Wenige Anbieter beherrschen den Weltmarkt."],
      ],
      "Die Zahl der Anbieter bestimmt, wie viel Spielraum jeder beim Preis hat.",
    ),
    casework: file(
      "Die 4,9 Sterne",
      "Ein neuer Kopfhörer hat 4,9 von 5 Sternen. Fast alle 300 Bewertungen sind kurz, stammen aus derselben Woche, und mehrere erwähnen einen Gutschein. Ein Hinweis zur Prüfung der Bewertungen fehlt.",
      [
        decide(
          "Wie aussagekräftig sind die Bewertungen?",
          "Wenig: Zeitpunkt, Inhalt und Gutscheine deuten auf gesteuerte Bewertungen.",
          "Sehr: 300 Bewertungen sind eine große Zahl.",
          "Viele gleichartige Bewertungen in kurzer Zeit sind ein Warnzeichen.",
        ),
        decide(
          "Welche Pflicht verletzt der Händler möglicherweise?",
          "Die Pflicht, über die Prüfung der Echtheit der Bewertungen zu informieren",
          "Die Pflicht, nur Bewertungen mit fünf Sternen zu zeigen",
          "Händler müssen angeben, ob und wie sie die Echtheit sicherstellen.",
        ),
      ],
      "Kundenbewertungen helfen nur, wenn sie glaubwürdig sind; ein Test oder Preisvergleich ergänzt sie.",
    ),
    tasks: {
      1: write(
        "Beschreibe die drei Marktformen und erkläre, warum ein Monopolist meist höhere Preise verlangt als Anbieter im Polypol.",
        ["Wie viele Anbieter gibt es jeweils?", "Wohin können Kunden ausweichen?"],
        "Im Polypol gibt es viele Anbieter, im Oligopol wenige große, im Monopol nur einen. Im Polypol wechseln Kunden zum günstigeren Anbieter, wenn einer den Preis erhöht; deshalb kann keiner viel verlangen. Ein Monopolist muss nicht fürchten, Kunden an Konkurrenten zu verlieren. Er kann den Preis erhöhen, solange die Kunden noch kaufen, und erzielt so höhere Gewinne.",
        ["Beschreibt alle drei Marktformen", "Erklärt fehlende Ausweichmöglichkeit", "Verbindet Anbieterzahl und Preismacht"],
      ),
      2: write(
        "Beurteile Chancen und Risiken von Kundenbewertungen im Internet für Käufer und Händler und gib drei Tipps für ihren Gebrauch.",
        ["Wem nützen ehrliche Bewertungen?", "Woran erkennst du gesteuerte Bewertungen?"],
        "Ehrliche Bewertungen helfen Käufern, Qualität einzuschätzen, und guten kleinen Händlern, bekannt zu werden. Risiken sind gefälschte oder gekaufte Bewertungen, die Käufer täuschen und ehrliche Händler benachteiligen. Insgesamt überwiegen die Chancen, wenn Bewertungen kritisch gelesen werden. Tipps: auf die Verteilung der Sterne statt auf den Durchschnitt achten, ausführliche mittlere Bewertungen lesen und den Hinweis zur Echtheitsprüfung suchen.",
        ["Nennt Chancen und Risiken", "Betrachtet Käufer und Händler", "Gibt drei sinnvolle Tipps"],
      ),
    },
    sourceIds: ["uwg", "bkarta"],
  },
]);

const DEEPEN_BEHAVIOUR = place({ WWG: "5.4" }, [
  {
    id: "profil-prospect",
    title: "Vertiefung: Erwartungsnutzen und Prospect-Theorie",
    intro: "Münzwurf: Bei Kopf gewinnst du 12 €, bei Zahl verlierst du 10 €. Spielst du mit?",
    paragraphs: [
      "Die **Erwartungsnutzentheorie** beschreibt, wie ein rationaler Mensch unter Unsicherheit entscheidet. Er gewichtet jedes mögliche Ergebnis mit seiner Wahrscheinlichkeit. Beim Münzwurf oben ist der **Erwartungswert** 0,5 · 12 € + 0,5 · (−10 €) = 1 €. Im Durchschnitt gewinnt man also, und nach dem einfachen Modell müsste man spielen.",
      "Die meisten lehnen aber ab. Die **Prospect-Theorie** von Daniel Kahneman und Amos Tversky erklärt, warum. Menschen bewerten Ergebnisse als Gewinne oder Verluste gegenüber einem **Referenzpunkt**, meist dem aktuellen Stand. **Verluste wiegen schwerer als gleich große Gewinne**, in Experimenten etwa doppelt so schwer. Diese **Verlustaversion** führt dazu, dass viele erst mitspielen, wenn der mögliche Gewinn etwa doppelt so groß ist wie der mögliche Verlust.",
      "Außerdem sind Menschen bei Gewinnen eher **risikoscheu**: Sie nehmen lieber sicher 50 € als mit 50 % Wahrscheinlichkeit 100 €. Bei Verlusten sind sie eher **risikofreudig**: Sie riskieren lieber 50 % Wahrscheinlichkeit, 100 € zu verlieren, als sicher 50 € zu verlieren. Das erklärt, warum Anleger fallende Aktien zu lange halten, um den Verlust nicht realisieren zu müssen.",
    ],
    terms: [
      term("Erwartungswert", "Summe aller möglichen Ergebnisse, jeweils mit ihrer Wahrscheinlichkeit gewichtet."),
      term("Verlustaversion", "Verluste werden stärker gewichtet als gleich große Gewinne."),
      term("Referenzpunkt", "Ausgangslage, von der aus Ergebnisse als Gewinn oder Verlust bewertet werden."),
    ],
    visual: compare(
      "Zwei Theorien der Entscheidung",
      "Erwartungsnutzentheorie: alle Ergebnisse mit Wahrscheinlichkeiten gewichten · Gewinne und Verluste gleich behandeln",
      "Prospect-Theorie: Referenzpunkt entscheidet · Verluste wiegen etwa doppelt · risikoscheu bei Gewinnen, risikofreudig bei Verlusten",
    ),
    takeaway:
      "Nach der Erwartungsnutzentheorie zählt der gewichtete Durchschnitt aller Ergebnisse. Die Prospect-Theorie zeigt: Menschen bewerten vom Referenzpunkt aus, und Verluste wiegen etwa doppelt so schwer wie Gewinne.",
    quiz: check(
      "Ein Spiel bringt mit 25 % Wahrscheinlichkeit 40 € und sonst nichts. Wie hoch ist der Erwartungswert?",
      "10 €",
      ["40 €", "30 €"],
      "0,25 · 40 € + 0,75 · 0 € = 10 €.",
    ),
    workshop: sort(
      "Was sagt welche Theorie voraus?",
      "Ordne jede Vorhersage der Theorie zu, aus der sie stammt.",
      ["Erwartungsnutzentheorie", "Prospect-Theorie"],
      [
        ["Ein Spiel mit positivem Erwartungswert wird angenommen.", 0, "Der Durchschnitt zählt."],
        ["Ein Anleger hält eine Verlustaktie, um den Verlust nicht zu realisieren.", 1, "Risikofreude im Verlustbereich."],
        ["50 € Verlust schmerzen mehr, als 50 € Gewinn erfreuen.", 1, "Verlustaversion."],
        ["Ob ein Ergebnis als Gewinn oder Verlust beschrieben wird, ändert nichts.", 0, "Nur Wahrscheinlichkeiten und Beträge zählen."],
        ["Viele nehmen lieber sicher 50 € als eine 50-%-Chance auf 100 €.", 1, "Risikoscheu im Gewinnbereich."],
      ],
      "Die Prospect-Theorie beschreibt tatsächliches Verhalten, die Erwartungsnutzentheorie rationales.",
    ),
    casework: file(
      "Die Handyversicherung",
      "Lars kauft ein Handy für 600 €. Der Verkäufer bietet eine Versicherung gegen Bruch für 90 € an. Die Wahrscheinlichkeit, dass das Handy in zwei Jahren kaputtgeht und ersetzt werden muss, schätzt Lars auf 10 %.",
      [
        decide(
          "Wie hoch ist der erwartete Schaden ohne Versicherung?",
          "60 €",
          "600 €",
          "0,1 · 600 € = 60 €; die Versicherung kostet mehr als der erwartete Schaden.",
        ),
        decide(
          "Warum schließen trotzdem viele die Versicherung ab?",
          "Weil der mögliche Verlust von 600 € stärker gewichtet wird als die sicheren 90 €",
          "Weil Versicherungen immer einen positiven Erwartungswert haben",
          "Verlustaversion macht den großen möglichen Verlust besonders bedrohlich.",
        ),
      ],
      "Rational wäre Verzicht; die Prospect-Theorie erklärt, warum viele trotzdem zahlen.",
    ),
    tasks: {
      1: write(
        "Ein Glücksrad bringt mit 20 % Wahrscheinlichkeit 50 €, mit 30 % Wahrscheinlichkeit 10 € und sonst nichts. Berechne den Erwartungswert und entscheide, ob ein Einsatz von 15 € sich nach der Erwartungsnutzentheorie lohnt.",
        ["Multipliziere jeden Gewinn mit seiner Wahrscheinlichkeit.", "Vergleiche mit dem Einsatz."],
        "Erwartungswert: 0,2 · 50 € + 0,3 · 10 € + 0,5 · 0 € = 10 € + 3 € = 13 €. Der Einsatz von 15 € ist höher; im Durchschnitt verliert man 2 € pro Spiel. Nach der Erwartungsnutzentheorie lohnt sich das Spiel nicht.",
        ["Berechnet den Erwartungswert richtig", "Vergleicht mit dem Einsatz", "Trifft die passende Entscheidung"],
      ),
      2: write(
        "Erkläre mit der Prospect-Theorie, warum Supermärkte eher mit „5 € Rabatt“ werben als damit, dass andere Kunden 5 € mehr bezahlen, und warum Kunden ungern eine Gebühr zahlen, die als Aufschlag bezeichnet wird.",
        ["Was ist jeweils der Referenzpunkt?", "Wie wirken Gewinne und Verluste?"],
        "Ein Rabatt wird vom Normalpreis aus als Gewinn erlebt. Ein Aufschlag wird als Verlust erlebt und wiegt nach der Prospect-Theorie etwa doppelt so schwer wie ein gleich großer Gewinn. Deshalb stellen Händler Preisunterschiede lieber als Rabatt für die einen dar als als Aufschlag für die anderen, obwohl der Unterschied in Euro derselbe ist.",
        ["Nennt den Referenzpunkt", "Erklärt Verlustaversion", "Wendet sie auf das Beispiel an"],
      ),
    },
    practice: "erwartungswert",
  },
  {
    id: "profil-paternalismus",
    title: "Vertiefung: Mentale Buchführung und libertärer Paternalismus",
    intro: "Warum geben wir geschenktes Geld leichter aus als verdientes, obwohl ein Euro ein Euro ist?",
    paragraphs: [
      "Nach dem Modell des Homo Oeconomicus ist Geld austauschbar: Jeder Euro ist gleich viel wert, egal woher er stammt. Menschen führen aber eine **mentale Buchführung**: Sie teilen Geld im Kopf auf Konten auf, etwa Urlaubsgeld, Taschengeld oder Glücksgeld, und behandeln diese Konten unterschiedlich. Ein bekanntes Experiment zeigt das: Wer auf dem Weg ins Theater einen 10-€-Schein verliert, kauft meist trotzdem eine Karte. Wer dagegen die schon gekaufte 10-€-Karte verliert, kauft oft keine neue, weil das Konto „Theater“ dann gefühlt 20 € gekostet hätte. Finanziell sind beide Fälle gleich.",
      "Mentale Buchführung kann helfen, etwa wenn ein festes Sparkonto vor spontanen Ausgaben schützt. Sie kann schaden, wenn jemand Geld zu niedrigen Zinsen spart und zugleich einen teuren Dispokredit nutzt, weil er das Sparkonto nicht „anrühren“ will.",
      "Der **libertäre Paternalismus** von Richard Thaler und Cass Sunstein verbindet zwei Ziele. **Paternalistisch** ist er, weil er Menschen zu Entscheidungen lenken will, die nach ihrem eigenen Urteil gut für sie sind. **Libertär** ist er, weil jede Wahl frei bleibt und sich leicht umgehen lässt. Ein Beispiel ist die automatische Anmeldung zur Altersvorsorge mit jederzeitigem Ausstieg. Kritiker fragen, wer festlegt, was gut für andere ist, und ob Lenkung ohne Wissen der Betroffenen mit der Würde mündiger Menschen vereinbar ist.",
    ],
    terms: [
      term("Mentale Buchführung", "Geld wird gedanklich auf getrennte Konten verteilt und je nach Konto unterschiedlich behandelt."),
      term("Libertärer Paternalismus", "Menschen werden zu guten Entscheidungen gelenkt, ohne ihre Wahlfreiheit einzuschränken."),
      term("Austauschbarkeit des Geldes", "Jeder Euro ist gleich viel wert, egal woher er stammt."),
    ],
    visual: sequence(
      "Die Theaterkarte",
      "Fall A: 10-€-Schein verloren → die meisten kaufen trotzdem eine Karte",
      "Fall B: gekaufte 10-€-Karte verloren → viele kaufen keine neue",
      "Finanziell sind beide Fälle gleich: 10 € weniger",
      "Mentale Buchführung: Der Verlust wird unterschiedlichen Konten zugeordnet",
    ),
    takeaway:
      "Mentale Buchführung verteilt Geld auf gedankliche Konten und verletzt so die Austauschbarkeit des Geldes. Libertärer Paternalismus lenkt zu besseren Entscheidungen, lässt aber jede Wahl frei.",
    quiz: check(
      "Mia bekommt 100 € Geburtstagsgeld und gibt es sofort für Kleidung aus, obwohl sie für ein neues Fahrrad spart. Welches Konzept erklärt das?",
      "Mentale Buchführung",
      ["Libertärer Paternalismus", "Der Erwartungswert"],
      "Geschenktes Geld landet gedanklich auf einem Konto für Vergnügen statt für Sparziele.",
    ),
    workshop: sort(
      "Libertär-paternalistisch oder nicht?",
      "Prüfe, ob die Maßnahme lenkt und zugleich die Wahl frei lässt.",
      ["Libertärer Paternalismus", "Kein libertärer Paternalismus"],
      [
        ["Neue Mitarbeiter sind automatisch in der Altersvorsorge angemeldet, ein Austritt ist jederzeit möglich.", 0, "Lenkung durch Default, Wahl bleibt frei."],
        ["Zuckerhaltige Getränke werden an Schulen verboten.", 1, "Ein Verbot schränkt die Wahl ein."],
        ["Im Bankkonto ist eine Sparfunktion voreingestellt, die Centbeträge aufrundet und spart; man kann sie abschalten.", 0, "Ein abwählbarer Default."],
        ["Ein Shop kreuzt eine Zusatzgarantie vorab an, um mehr zu verkaufen.", 1, "Die Lenkung dient dem Anbieter, nicht dem Kunden."],
        ["Die Mensa stellt Salat an den Anfang der Theke, alles andere bleibt im Angebot.", 0, "Lenkung durch Anordnung ohne Verbot."],
      ],
      "Entscheidend sind Wahlfreiheit und das Wohl der Betroffenen.",
    ),
    casework: file(
      "Sparbuch und Dispo",
      "Herr Kaya hat 3000 € auf einem Sparkonto „für Notfälle“, das 1 % Zinsen bringt. Gleichzeitig ist sein Girokonto seit Monaten mit 1500 € im Dispo, für den er 12 % Zinsen zahlt.",
      [
        decide(
          "Was spricht aus Sicht des Homo Oeconomicus für einen Ausgleich?",
          "Er zahlt für den Dispo deutlich mehr Zinsen, als ihm das Sparkonto bringt.",
          "Sparkonten sind grundsätzlich unsicher.",
          "Jeder Euro ist gleich viel wert; den teuren Kredit zu tilgen spart Geld.",
        ),
        decide(
          "Warum zögert Herr Kaya wahrscheinlich?",
          "Wegen mentaler Buchführung: Das Notfallkonto ist für ihn tabu.",
          "Weil Banken einen Ausgleich verbieten",
          "Er behandelt das Geld je nach gedanklichem Konto unterschiedlich.",
        ),
      ],
      "Mentale Konten können schützen, hier kosten sie Geld.",
    ),
    tasks: {
      1: write(
        "Erkläre mentale Buchführung am Theaterkarten-Experiment und an einem eigenen Beispiel.",
        ["Was ist in beiden Fällen finanziell gleich?", "Welche Konten führst du im Kopf?"],
        "Beim Theaterkarten-Experiment verliert man in beiden Fällen 10 €. Trotzdem kaufen viele nach dem Verlust der Karte keine neue, weil sie die zweite Karte demselben Konto „Theater“ zuordnen, das dann 20 € gekostet hätte. Ich selbst gebe Geld, das ich beim Flaschenpfand bekomme, sofort für Süßigkeiten aus, Lohn aus meinem Nebenjob spare ich dagegen. Finanziell ist beides gleich viel wert.",
        ["Erklärt das Experiment", "Gibt ein eigenes Beispiel", "Benennt die verletzte Austauschbarkeit"],
      ),
      2: write(
        "Diskutiere, ob libertärer Paternalismus ein guter Weg für die Politik ist, Bürger zu mehr Altersvorsorge zu bewegen.",
        ["Was spricht für Lenkung mit Wahlfreiheit?", "Welche Einwände gibt es?"],
        "Viele wollen vorsorgen, schieben es aber auf. Eine automatische Anmeldung mit Ausstiegsmöglichkeit hilft ihnen, ihren eigenen Vorsatz umzusetzen, ohne jemanden zu zwingen. Kritiker wenden ein, dass Menschen den Default oft nicht bewusst wahrnehmen und der Staat festlegt, was gut für sie ist. Ich halte den Weg für sinnvoll, wenn die Regel offen erklärt wird, der Ausstieg einfach ist und die Vorsorge kostengünstig angelegt wird.",
        ["Nennt Argumente dafür", "Nennt Einwände", "Bezieht begründet Stellung"],
      ),
    },
  },
]);

export const PROFILE: Lesson[] = [...DEEPEN_COMPANIES, ...DEEPEN_LAW, ...DEEPEN_MARKETS, ...DEEPEN_BEHAVIOUR];
