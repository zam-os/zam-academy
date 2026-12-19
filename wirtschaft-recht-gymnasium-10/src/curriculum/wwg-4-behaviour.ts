import { check, compare, decide, file, place, sequence, sort, term, write } from "./lesson-parts";

export const BEHAVIOUR = place({ WWG: "4" }, [
  {
    id: "homo-oeconomicus",
    title: "Der Homo Oeconomicus: ein Modell auf dem Prüfstand",
    intro: "Würdest du 1 € annehmen, wenn dein Gegenüber 9 € behält? Der Homo Oeconomicus würde es.",
    paragraphs: [
      "Die Wirtschaftswissenschaft arbeitet mit **Modellen**: bewussten Vereinfachungen der Wirklichkeit. Das grundlegende Modell des wirtschaftenden Menschen ist der **Homo Oeconomicus**. Er hat feste, widerspruchsfreie Vorlieben, kennt alle wichtigen Informationen, wägt Kosten und Nutzen genau ab und wählt immer die Möglichkeit mit dem größten eigenen Nutzen. Das Modell ist nützlich, weil es Verhalten vorhersagbar macht: Steigt der Preis eines Gutes, kauft der Homo Oeconomicus weniger davon.",
      "Die **Verhaltensökonomie** prüft solche Annahmen mit **Experimenten**. Bekannt ist das **Ultimatumspiel**: Person A erhält 10 € und bietet Person B einen Teil an. Nimmt B an, wird geteilt; lehnt B ab, gehen beide leer aus. Ein Homo Oeconomicus in der Rolle von B würde jeden Betrag über 0 € annehmen, denn wenig Geld ist mehr als keins. A würde deshalb nur das Minimum bieten. In vielen Experimenten bieten Menschen aber oft 4 bis 5 €, und Angebote von 2 € oder weniger werden häufig abgelehnt. Menschen bestrafen also Unfairness, auch wenn es sie selbst Geld kostet.",
      "Daraus folgt: Menschen entscheiden oft nur **beschränkt rational**. Ihnen fehlen Zeit und Informationen, sie haben neben Geld auch Fairness, Ansehen und Gefühle im Blick und lassen sich von der Situation beeinflussen. Das macht den Homo Oeconomicus nicht wertlos; er bleibt ein Maßstab, an dem man das tatsächliche Verhalten misst. Wer die eigenen Entscheidungen kritisch prüfen will, fragt: Habe ich die wichtigen Informationen? Habe ich Alternativen verglichen? Was hat meine Entscheidung außer dem Preis beeinflusst?",
    ],
    terms: [
      term("Homo Oeconomicus", "Modell eines Menschen, der vollständig informiert und stets nutzenmaximierend entscheidet."),
      term("Beschränkte Rationalität", "Menschen entscheiden mit begrenzter Zeit, Information und Aufmerksamkeit und nicht immer nutzenmaximierend."),
      term("Ultimatumspiel", "Experiment, in dem ein Spieler einen Betrag aufteilt und der andere annimmt oder für beide ablehnt."),
    ],
    visual: compare(
      "Modell und Wirklichkeit",
      "Homo Oeconomicus: vollständige Information · feste Vorlieben · rechnet Kosten und Nutzen genau · maximiert den eigenen Nutzen",
      "Realer Mensch: begrenzte Information und Zeit · Vorlieben je nach Situation · nutzt Faustregeln · achtet auch auf Fairness und andere",
    ),
    takeaway:
      "Der Homo Oeconomicus ist ein vereinfachendes Modell vollständig rationalen Verhaltens. Experimente wie das Ultimatumspiel zeigen, dass Menschen nur beschränkt rational entscheiden und zum Beispiel Fairness wichtig nehmen.",
    quiz: check(
      "Im Ultimatumspiel bietet A von 10 € nur 1 € an. Was würde ein Homo Oeconomicus als B tun?",
      "Annehmen, weil 1 € mehr ist als nichts",
      ["Ablehnen, um A für das unfaire Angebot zu bestrafen", "Nachverhandeln, bis er 5 € bekommt"],
      "Er maximiert nur seinen eigenen Nutzen. Ablehnen würde ihn 1 € kosten.",
    ),
    workshop: sort(
      "Modellannahme oder beobachtetes Verhalten?",
      "Ordne zu, ob die Aussage eine Annahme des Homo-Oeconomicus-Modells beschreibt oder ein in Experimenten beobachtetes Verhalten.",
      ["Annahme des Modells", "Beobachtetes Verhalten"],
      [
        ["Er kennt alle Preise aller Anbieter.", 0, "Das Modell unterstellt vollständige Information."],
        ["Viele lehnen im Ultimatumspiel ein Angebot von 1 € ab.", 1, "Fairness ist ihnen wichtiger als 1 €."],
        ["Er wählt immer die Möglichkeit mit dem höchsten eigenen Nutzen.", 0, "Das ist die Nutzenmaximierung."],
        ["Menschen kaufen oft das Produkt, das auf Augenhöhe im Regal steht.", 1, "Bequemlichkeit und Aufmerksamkeit spielen eine Rolle."],
        ["Seine Vorlieben ändern sich nicht von Situation zu Situation.", 0, "Das Modell nimmt stabile Präferenzen an."],
      ],
      "Das Modell ist eine Messlatte; Experimente zeigen, wo die Wirklichkeit davon abweicht.",
    ),
    casework: file(
      "Das Handy-Upgrade",
      "Jonas will ein neues Handy. Er liest einen einzigen Testbericht, sieht, dass seine Freunde alle dasselbe Modell haben, und kauft es noch am selben Tag zum Listenpreis. Ein vergleichbares Modell hätte 120 € weniger gekostet.",
      [
        decide(
          "Hat Jonas wie ein Homo Oeconomicus entschieden?",
          "Nein, er hat weder vollständig informiert noch Alternativen verglichen.",
          "Ja, weil er das Handy wirklich haben wollte",
          "Der Homo Oeconomicus hätte Preise und Alternativen gründlich verglichen.",
        ),
        decide(
          "Welcher Einfluss außer dem Preis hat Jonas’ Entscheidung geprägt?",
          "Das Verhalten seiner Freunde, also eine soziale Norm",
          "Ausschließlich die technischen Daten des Handys",
          "Menschen orientieren sich daran, was andere tun; das Modell blendet das aus.",
        ),
      ],
      "Jonas hat beschränkt rational entschieden: wenig Information, Zeitdruck und sozialer Einfluss.",
    ),
    tasks: {
      1: write(
        "Beschreibe die Annahmen des Homo-Oeconomicus-Modells und erkläre, warum die Wirtschaftswissenschaft trotzdem damit arbeitet.",
        ["Nenne mindestens drei Annahmen.", "Was leistet ein Modell?"],
        "Der Homo Oeconomicus ist vollständig informiert, hat feste Vorlieben, wägt Kosten und Nutzen genau ab und maximiert seinen eigenen Nutzen. Die Wirtschaftswissenschaft nutzt das Modell, weil es Verhalten vereinfacht und vorhersagbar macht, etwa dass bei steigendem Preis weniger nachgefragt wird. Es dient außerdem als Maßstab, an dem man reales Verhalten messen kann.",
        ["Nennt mindestens drei Annahmen", "Erklärt den Zweck von Modellen", "Formuliert sachlich und vollständig"],
      ),
      2: write(
        "Beurteile kritisch eine Kaufentscheidung, die du selbst in letzter Zeit getroffen hast, mit Blick auf ihre Rationalität.",
        ["Wie viele Informationen und Alternativen hattest du?", "Was hat dich außer dem Preis beeinflusst?"],
        "Ich habe mir Kopfhörer gekauft, nachdem ich sie bei einem Influencer gesehen hatte. Ich habe nur zwei Shops verglichen und keinen Test gelesen. Ein Homo Oeconomicus hätte mehrere Modelle nach Klang, Akku und Preis verglichen. Mich hat vor allem beeinflusst, dass viele sie haben, und dass ein Streichpreis einen großen Rabatt vorgab. Meine Entscheidung war daher nur beschränkt rational; beim nächsten Kauf will ich einen Test lesen und eine Nacht darüber schlafen.",
        ["Beschreibt eine echte Entscheidung", "Vergleicht sie mit dem Modell", "Zieht eine begründete Schlussfolgerung"],
      ),
    },
    lab: "ultimatum",
  },
  {
    id: "heuristiken",
    title: "Heuristiken: Faustregeln, die uns in die Irre führen",
    intro: "Was ist gefährlicher, Fliegen oder Autofahren? Dein Bauch antwortet schneller als die Statistik.",
    paragraphs: [
      "**Heuristiken** sind Faustregeln, mit denen wir schnell entscheiden, ohne alles durchzurechnen. Meist sind sie nützlich, denn niemand kann jede Entscheidung gründlich prüfen. In bestimmten Situationen führen sie aber zu **systematischen Fehlern**, die sich in Experimenten immer wieder zeigen.",
      "Bei der **Repräsentativitätsheuristik** schließen wir von typischen Merkmalen auf eine Gruppe und übersehen Häufigkeiten. In einem bekannten Experiment wird eine Person als engagiert für soziale Gerechtigkeit beschrieben. Viele halten es dann für wahrscheinlicher, dass sie Bankangestellte und Aktivistin ist, als dass sie Bankangestellte ist. Das ist unmöglich, denn die erste Gruppe ist ein Teil der zweiten. Bei der **Verfügbarkeitsheuristik** halten wir Ereignisse für häufig, die uns leicht einfallen, etwa weil sie in den Nachrichten waren. Nach Berichten über einen Flugzeugabsturz fürchten viele das Fliegen, obwohl die Autofahrt zum Flughafen gemessen an der Strecke viel gefährlicher ist.",
      "Der **Bestätigungsirrtum** beschreibt die Neigung, vor allem Informationen zu suchen und zu glauben, die die eigene Meinung bestätigen. Wer überzeugt ist, dass eine Marke die beste ist, liest die positiven Bewertungen genau und überspringt die negativen. Gegenstrategien sind: nach Zahlen statt nach Beispielen fragen, bewusst nach Gegenargumenten suchen und wichtige Entscheidungen nicht unter Zeitdruck treffen.",
    ],
    terms: [
      term("Heuristik", "Vereinfachende Faustregel für schnelle Entscheidungen unter Unsicherheit."),
      term("Verfügbarkeitsheuristik", "Was uns leicht einfällt, halten wir für häufig oder wahrscheinlich."),
      term("Bestätigungsirrtum", "Neigung, Informationen zu bevorzugen, die die eigene Meinung bestätigen."),
    ],
    visual: sequence(
      "Wie eine Heuristik zum Fehler wird",
      "Entscheidung unter Zeitdruck oder Unsicherheit",
      "Das Gehirn greift zu einer Faustregel",
      "Die Faustregel blendet Zahlen und Gegenbeispiele aus",
      "Ein systematischer, vorhersagbarer Fehler entsteht",
    ),
    takeaway:
      "Heuristiken vereinfachen Entscheidungen, führen aber zu systematischen Fehlern: Repräsentativität übersieht Häufigkeiten, Verfügbarkeit überschätzt Auffälliges, der Bestätigungsirrtum blendet Gegenargumente aus.",
    quiz: check(
      "Nach mehreren Berichten über Haiangriffe hat Emma Angst, im Meer zu baden. Welche Heuristik wirkt?",
      "Die Verfügbarkeitsheuristik",
      ["Der Bestätigungsirrtum", "Die Repräsentativitätsheuristik"],
      "Die Berichte sind ihr leicht verfügbar; deshalb überschätzt sie die sehr geringe Wahrscheinlichkeit.",
    ),
    workshop: sort(
      "Welche Heuristik steckt dahinter?",
      "Ordne jedes Beispiel der passenden Heuristik zu.",
      ["Repräsentativitätsheuristik", "Verfügbarkeitsheuristik", "Bestätigungsirrtum"],
      [
        ["Nach einem Bericht über einen Einbruch hält Paul Einbrüche in seiner Straße für sehr häufig.", 1, "Ein lebhaftes Beispiel wirkt wie eine Häufigkeit."],
        ["Ein Fan liest nur die Artikel, die seinen Lieblingsverein loben.", 2, "Er sucht Bestätigung."],
        ["„Er trägt Brille und liest viel, also studiert er sicher Philosophie und nicht BWL.“", 0, "Typische Merkmale verdrängen die Zahl der Studierenden je Fach."],
        ["Nach dem Lottogewinn eines Bekannten hält Ida einen eigenen Gewinn für realistisch.", 1, "Der Einzelfall ist leicht abrufbar."],
        ["Tim ist sicher, dass Bio-Produkte immer gesünder sind, und ignoriert Tests mit anderem Ergebnis.", 2, "Widersprechende Informationen werden ausgeblendet."],
      ],
      "Wer die Heuristik kennt, kann gezielt nach Zahlen und Gegenargumenten fragen.",
    ),
    casework: file(
      "Die Aktie aus dem Video",
      "Lena sieht mehrere Videos, in denen junge Leute mit einer bestimmten Aktie viel Geld verdient haben. Sie sucht im Internet nach der Aktie und klickt nur auf Überschriften wie „Diese Aktie wird sich verdoppeln!“.",
      [
        decide(
          "Welche Heuristik verzerrt Lenas Einschätzung der Gewinnchance?",
          "Die Verfügbarkeitsheuristik: Erfolgsgeschichten fallen ihr leicht ein.",
          "Die Repräsentativitätsheuristik: Sie kennt die Zahl aller Anleger.",
          "Von Verlierern berichtet kaum ein Video; die Erfolge sind überrepräsentiert.",
        ),
        decide(
          "Was zeigt ihr Suchverhalten?",
          "Einen Bestätigungsirrtum",
          "Eine vollständige, rationale Informationssuche",
          "Sie sucht gezielt nach Informationen, die ihre Erwartung stützen.",
        ),
      ],
      "Lena sollte nach Zahlen, Risiken und Gegenargumenten suchen, bevor sie Geld einsetzt.",
    ),
    tasks: {
      1: write(
        "Erkläre die drei Heuristiken Repräsentativität, Verfügbarkeit und Bestätigungsirrtum jeweils mit einem eigenen Beispiel.",
        ["Was wird jeweils übersehen?", "Wähle Beispiele aus deinem Alltag."],
        "Repräsentativität: Ich halte einen Mitschüler mit Fußballtrikot für einen Vereinsspieler, obwohl viel mehr Menschen Trikots tragen als im Verein spielen. Verfügbarkeit: Nach einem Bericht über einen Fahrraddiebstahl am Bahnhof halte ich Diebstähle dort für sehr häufig. Bestätigungsirrtum: Weil ich mein Handy für das beste halte, lese ich nur positive Tests darüber.",
        ["Erklärt alle drei Heuristiken", "Gibt je ein passendes Beispiel", "Benennt den jeweiligen Fehler"],
      ),
      2: write(
        "Entwirf ein kleines Experiment für deine Klasse, mit dem sich eine Heuristik zeigen lässt, und beschreibe, welches Ergebnis du erwartest.",
        ["Was sollen die Teilnehmenden einschätzen?", "Woran erkennst du die Verzerrung?"],
        "Ich frage die eine Hälfte der Klasse: „Sterben weltweit mehr Menschen durch Haie oder durch herabfallende Kokosnüsse?“, die andere Hälfte zeige ich vorher ein Video über einen Haiangriff. Ich erwarte, dass die zweite Gruppe Haie als gefährlicher einschätzt, obwohl beide Ursachen extrem selten sind. Das zeigt die Verfügbarkeitsheuristik: Das lebhafte Bild verändert die Schätzung.",
        ["Beschreibt Aufbau und Gruppen", "Benennt die geprüfte Heuristik", "Formuliert eine begründete Erwartung"],
      ),
    },
  },
  {
    id: "verzerrungen",
    title: "Verzerrungen: Anker, Rahmen und Besitz",
    intro: "Ein Joghurt „mit 90 % fettfrei“ verkauft sich besser als einer „mit 10 % Fett“. Dabei ist es derselbe.",
    paragraphs: [
      "Neben Heuristiken gibt es weitere **Verzerrungen**, die Entscheidungen systematisch beeinflussen. **Inkonsistente Präferenzen** zeigen sich, wenn wir heute etwas anderes wollen als morgen: Wir nehmen uns vor zu sparen, geben das Geld aber sofort aus, weil die Gegenwart stärker zählt. **Übermäßiges Selbstvertrauen** lässt uns die eigenen Fähigkeiten überschätzen; in Umfragen halten sich die meisten Autofahrer für besser als den Durchschnitt. **Soziale Normen** wirken, wenn wir uns danach richten, was andere tun.",
      "Der **Ankereffekt** beschreibt, dass eine zuerst gesehene Zahl spätere Schätzungen beeinflusst, selbst wenn sie zufällig ist. Ein Streichpreis macht den neuen Preis zum Schnäppchen. Beim **Entscheidungsrahmen** (Framing) beeinflusst die Darstellung die Wahl: „90 % fettfrei“ wirkt besser als „10 % Fett“, und eine Operation mit „90 % Überlebenschance“ wird eher gewählt als eine mit „10 % Sterberisiko“.",
      "Beim **Besitztumseffekt** schätzen wir Dinge höher, sobald sie uns gehören. In einem bekannten Experiment bekam die Hälfte einer Gruppe eine Tasse geschenkt. Die Besitzer verlangten für den Verkauf im Schnitt etwa doppelt so viel, wie die anderen zu zahlen bereit waren. Unternehmen nutzen das mit kostenlosen Probemonaten: Was man einmal hat, gibt man ungern zurück.",
    ],
    terms: [
      term("Ankereffekt", "Eine zuerst gesehene Zahl beeinflusst spätere Urteile, auch wenn sie nichts damit zu tun hat."),
      term("Entscheidungsrahmen (Framing)", "Dieselbe Information wirkt je nach Darstellung unterschiedlich und verändert die Entscheidung."),
      term("Besitztumseffekt", "Menschen bewerten ein Gut höher, wenn es ihnen gehört."),
    ],
    visual: compare(
      "Derselbe Inhalt, zwei Rahmen",
      "Positiver Rahmen: 90 % fettfrei · 90 % Überlebenschance · 5 € Rabatt bei Barzahlung",
      "Negativer Rahmen: 10 % Fett · 10 % Sterberisiko · 5 € Aufschlag bei Kartenzahlung",
    ),
    takeaway:
      "Inkonsistente Präferenzen, übermäßiges Selbstvertrauen und soziale Normen verzerren Entscheidungen. Anker, Rahmen und Besitz verändern unsere Bewertung, obwohl sich an der Sache nichts ändert.",
    quiz: check(
      "Ein Streaming-Dienst bietet einen kostenlosen Probemonat an, danach wird er kostenpflichtig. Welcher Effekt hilft dem Anbieter besonders?",
      "Der Besitztumseffekt",
      ["Der Ankereffekt", "Die Verfügbarkeitsheuristik"],
      "Wer den Dienst schon nutzt, bewertet ihn höher und kündigt ungern.",
    ),
    workshop: sort(
      "Welche Verzerrung wirkt?",
      "Ordne jedes Beispiel der passenden Verzerrung zu.",
      ["Ankereffekt", "Entscheidungsrahmen", "Besitztumseffekt", "Übermäßiges Selbstvertrauen"],
      [
        ["Ein Verkäufer zeigt zuerst eine Jacke für 400 €, dann eine für 150 €.", 0, "Die 400 € setzen den Maßstab."],
        ["„Nur 1 von 10 Nutzern kündigt“ statt „10 % kündigen“.", 1, "Dieselbe Zahl, anders verpackt."],
        ["Felix will sein altes Fahrrad für 300 € verkaufen, würde ein gleiches aber höchstens für 150 € kaufen.", 2, "Es gehört ihm, also ist es ihm mehr wert."],
        ["Anna lernt nicht für die Prüfung, weil sie sicher ist, dass sie den Stoff kann.", 3, "Sie überschätzt sich."],
        ["Das Restaurant setzt einen sehr teuren Wein an den Anfang der Karte.", 0, "Danach wirken alle anderen Preise günstiger."],
      ],
      "Alle Verzerrungen ändern das Urteil, nicht die Sache selbst.",
    ),
    casework: file(
      "Die Sparabsicht",
      "Sophie nimmt sich im Januar vor, jeden Monat 50 € für den Führerschein zu sparen. Im Februar sieht sie Sneaker mit dem Hinweis „Statt 180 € nur 110 €“ und kauft sie. „Sparen kann ich ja nächsten Monat“, sagt sie.",
      [
        decide(
          "Welche Verzerrung zeigt Sophies Verhalten im Februar?",
          "Inkonsistente Präferenzen: Die Gegenwart zählt mehr als der Plan.",
          "Der Besitztumseffekt",
          "Ihr Vorsatz für die Zukunft weicht dem sofortigen Kaufwunsch.",
        ),
        decide(
          "Wie wirkt der Hinweis „Statt 180 €“?",
          "Als Anker, der die 110 € günstig erscheinen lässt",
          "Als neutrale Information ohne Einfluss",
          "Ob die Sneaker je 180 € gekostet haben, prüft sie nicht.",
        ),
      ],
      "Ein Dauerauftrag direkt nach dem Taschengeld würde Sophies Vorsatz vor ihren Verzerrungen schützen.",
    ),
    tasks: {
      1: write(
        "Erkläre Ankereffekt, Entscheidungsrahmen und Besitztumseffekt mit je einem Beispiel aus dem Marketing.",
        ["Wie nutzen Händler den Effekt?", "Was ändert sich, was bleibt gleich?"],
        "Ankereffekt: Ein Shop zeigt einen hohen Streichpreis, damit der Verkaufspreis günstig wirkt. Entscheidungsrahmen: Ein Fitnessstudio wirbt mit „nur 1 € am Tag“ statt mit „30 € im Monat“. Besitztumseffekt: Ein Möbelhaus erlaubt, ein Sofa 30 Tage zu Hause zu testen; danach gibt man es ungern zurück. Das Produkt bleibt jeweils gleich, nur unsere Bewertung ändert sich.",
        ["Erklärt alle drei Effekte", "Gibt passende Marketingbeispiele", "Zeigt, dass sich nur die Bewertung ändert"],
      ),
      2: write(
        "Beurteile kritisch eine deiner Entscheidungen der letzten Wochen: Welche Verzerrung hat sie beeinflusst, und wie hättest du gegensteuern können?",
        ["Denke an Rabatte, Gruppendruck oder Vorsätze.", "Welche konkrete Gegenstrategie passt?"],
        "Ich habe mir eine Hoodie-Kollektion gekauft, weil alle in meiner Klasse sie tragen und die Seite einen hohen Streichpreis zeigte. Gewirkt haben eine soziale Norm und der Ankereffekt. Gegensteuern hätte ich können, indem ich den Preis bei anderen Händlern vergleiche und mich frage, ob ich den Hoodie auch kaufen würde, wenn niemand ihn trägt. Künftig warte ich bei Käufen über 30 € einen Tag.",
        ["Beschreibt eine echte Entscheidung", "Benennt die Verzerrung richtig", "Nennt eine passende Gegenstrategie"],
      ),
    },
    lab: "preisschild",
    labGoals: ["anker", "teuer-trotz-rabatt"],
  },
  {
    id: "verhaltensoekonomie-massnahmen",
    title: "Nudges: Darf man Menschen in eine Richtung schubsen?",
    intro: "Obst auf Augenhöhe, Süßigkeiten ganz unten: Die Mensa entscheidet mit, was du isst.",
    paragraphs: [
      "Unternehmen und Staat nutzen die Erkenntnisse der Verhaltensökonomie. Ein **Nudge** (englisch: Stups) verändert die **Entscheidungsarchitektur**, also die Art, wie Möglichkeiten angeboten werden, ohne etwas zu verbieten oder Preise wesentlich zu ändern. Beispiele sind **Voreinstellungen** (Defaults), eine bestimmte Reihenfolge, Hinweise auf das Verhalten anderer oder Erinnerungen.",
      "Im **Marketing** werden Nudges oft im Interesse des Anbieters eingesetzt: vorab angehakte Zusatzversicherungen, ein mittleres Angebot, das neben einem überteuerten Lockvogel besonders günstig wirkt, oder automatische Verlängerungen von Abos. In der **Politik** sollen Nudges erwünschtes Verhalten fördern. In der **Gesundheitspolitik** etwa verändert die Regel zur Organspende die Zahl der Spender: Bei der Zustimmungslösung muss man aktiv zustimmen, bei der Widerspruchslösung gilt man als Spender, wenn man nicht widerspricht. In Deutschland gilt die Entscheidungslösung (Stand: Dezember 2026): Man soll sich bewusst entscheiden und kann das im Organspende-Register festhalten. Ob stattdessen eine Widerspruchslösung kommt, wird politisch beraten; den aktuellen Stand nennt die verlinkte Seite des BIÖG. In der **Umweltpolitik** können Zähler, die den eigenen Verbrauch mit dem der Nachbarn vergleichen, zum Energiesparen anregen.",
      "Ob Nudges **ethisch vertretbar** sind, ist umstritten. Befürworter sagen: Jede Entscheidung braucht eine Architektur, also kann man sie auch so gestalten, dass sie Menschen hilft, und alle bleiben frei, anders zu wählen. Kritiker sagen: Nudges wirken oft unbemerkt und können manipulieren; der Staat sollte Bürger überzeugen statt lenken. Wichtige Prüffragen sind: Ist der Nudge offen erkennbar? Lässt er sich leicht umgehen? Dient er dem Wohl der Betroffenen oder nur dem Anbieter?",
    ],
    terms: [
      term("Nudge", "Gestaltung einer Entscheidungssituation, die ein Verhalten nahelegt, ohne Möglichkeiten zu verbieten."),
      term("Voreinstellung (Default)", "Option, die gilt, wenn man nichts unternimmt; viele behalten sie bei."),
      term("Entscheidungsarchitektur", "Die Art, wie Wahlmöglichkeiten angeordnet und dargestellt werden."),
    ],
    visual: compare(
      "Wer profitiert vom Nudge?",
      "Im Interesse der Betroffenen: Obst auf Augenhöhe · Erinnerung an den Zahnarzttermin · Energievergleich mit Nachbarn",
      "Im Interesse des Anbieters: vorab angekreuzte Zusatzversicherung · Abo, das sich still verlängert · Lockvogelangebot",
    ),
    takeaway:
      "Nudges lenken Verhalten über die Gestaltung der Wahl, etwa durch Voreinstellungen. Unternehmen und Staat setzen sie ein; vertretbar sind sie eher, wenn sie offen, leicht umgehbar und im Interesse der Betroffenen sind.",
    quiz: check(
      "Welche Maßnahme ist ein Nudge?",
      "In der Kantine stehen Wasserflaschen auf Augenhöhe, Limonade weiter unten.",
      ["Limonade wird in der Schule verboten.", "Auf Limonade wird eine hohe Zuckersteuer erhoben."],
      "Ein Nudge verbietet nichts und verändert Preise nicht wesentlich; er verändert nur die Anordnung.",
    ),
    workshop: sort(
      "Vertretbar oder bedenklich?",
      "Ordne jeden Nudge danach ein, ob er offen und im Interesse der Betroffenen ist.",
      ["Eher vertretbar", "Eher bedenklich"],
      [
        ["Die Stadt schickt eine SMS-Erinnerung vor dem Impftermin.", 0, "Offen, leicht zu ignorieren, im Interesse der Betroffenen."],
        ["Beim Flugbuchen ist eine Reiseversicherung vorab angekreuzt.", 1, "Der Default nützt vor allem dem Anbieter."],
        ["Auf der Stromrechnung steht der Verbrauch ähnlicher Haushalte.", 0, "Eine offene Information zum Energiesparen."],
        ["Das Kündigen eines Abos ist hinter fünf Menüs versteckt.", 1, "Die Architektur erschwert eine freie Entscheidung."],
        ["Die Mensa stellt das Gemüsegericht an den Anfang der Theke.", 0, "Alle Gerichte bleiben frei wählbar."],
      ],
      "Offenheit, leichte Umgehbarkeit und das Wohl der Betroffenen sind gute Prüfsteine.",
    ),
    casework: file(
      "Die Betriebsrente",
      "Eine Firma führt eine freiwillige Betriebsrente ein. Bisher musste man sich aktiv anmelden; nur wenige taten es. Nun wird jeder neue Mitarbeiter automatisch angemeldet und kann jederzeit mit einem Formular aussteigen.",
      [
        decide(
          "Welche verhaltensökonomische Maßnahme nutzt die Firma?",
          "Eine Voreinstellung (Default) mit Ausstiegsmöglichkeit",
          "Ein Verbot, ohne Betriebsrente zu arbeiten",
          "Die Wahl bleibt frei, aber die Voreinstellung ist nun die Teilnahme.",
        ),
        decide(
          "Was spricht dafür, dass der Nudge ethisch vertretbar ist?",
          "Er ist offen, leicht umgehbar und dient der Vorsorge der Mitarbeiter.",
          "Er wirkt unbemerkt, sodass niemand aussteigt.",
          "Offenheit und Wahlfreiheit unterscheiden einen fairen Nudge von Manipulation.",
        ),
      ],
      "Ein Default kann Menschen helfen, eigene Vorsätze umzusetzen, solange die Wahl frei und erkennbar bleibt.",
    ),
    tasks: {
      1: write(
        "Analysiere zwei Nudges, einen aus dem Marketing und einen aus der Politik: Welcher Effekt wird genutzt, und wer profitiert?",
        ["Welche Verzerrung oder Heuristik steckt dahinter?", "Wem nützt der Nudge?"],
        "Marketing: Beim Online-Kauf ist eine Garantieverlängerung vorab ausgewählt. Genutzt wird die Trägheit gegenüber Voreinstellungen; profitieren tut vor allem der Händler. Politik: Auf Zigarettenpackungen sind abschreckende Bilder abgedruckt. Genutzt wird die Verfügbarkeit lebhafter Bilder, die das Risiko greifbar macht; profitieren sollen die Raucher selbst und die Allgemeinheit.",
        ["Analysiert einen Marketing-Nudge", "Analysiert einen politischen Nudge", "Benennt Effekt und Nutznießer"],
      ),
      2: write(
        "Diskutiere, ob der Staat Bürger mit Nudges zu gesünderem oder umweltfreundlicherem Verhalten lenken darf. Wäge Argumente ab und beziehe Stellung.",
        ["Was spricht für, was gegen staatliche Nudges?", "Welche Bedingungen würdest du stellen?"],
        "Für staatliche Nudges spricht, dass jede Entscheidung irgendwie gestaltet ist und der Staat sie dann auch zum Nutzen der Bürger gestalten kann; Nudges sind milder als Verbote oder Steuern. Dagegen spricht, dass sie unbemerkt wirken können und Bürger nicht als mündige Menschen überzeugt werden. Ich halte Nudges für vertretbar, wenn sie offen gekennzeichnet, leicht zu umgehen und demokratisch beschlossen sind, etwa ein klar erklärter Default beim Ökostromtarif.",
        ["Nennt Pro- und Kontra-Argumente", "Bezieht ethische Kriterien ein", "Bezieht begründet Stellung"],
      ),
    },
    lab: "nudge",
    sourceIds: ["organspende"],
  },
]);
