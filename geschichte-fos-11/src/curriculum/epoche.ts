import { classify, lesson, timeline } from "./helpers";

/** Lernbereich 2: Stehen wir am Beginn einer neuen Epoche? (ca. 8 Std.) */
export const EPOCHE = [
  lesson(2, {
    id: "regionalgeschichte-fragen",
    title: "Spuren vor der Haustür befragen",
    period: "vom Römerlager bis zur Vertriebenenstadt in Bayern",
    intro: "Welche Fragen stellt ein Römerstein, eine Brücke oder eine Siedlung aus den 1950er-Jahren an dich?",
    paragraphs: [
      "Geschichte beginnt oft vor der Haustür. Ein Straßenname, ein Denkmal, ein Kirchenbau oder eine Fabrikhalle sind Quellen, die in deiner Lebenswelt stehen. Sie werden zu historischen Fragen, wenn du ihren Abstand zur Gegenwart ernst nimmst: Menschen lebten damals unter anderen Bedingungen, mit anderen Rechten, Techniken und Überzeugungen. Diese Zeitdifferenz wahrzunehmen heißt, nicht vorschnell eigene Maßstäbe auf die Vergangenheit zu übertragen.",
      "Regensburg zeigt, wie viele Epochen an einem Ort übereinanderliegen. Eine römische Bauinschrift von 179 n. Chr. nennt die Fertigstellung des Legionslagers Castra Regina. Die Steinerne Brücke entstand im 12. Jahrhundert und machte die Stadt zu einem Handelsknoten. Von 1663 bis 1806 tagte dort der Immerwährende Reichstag des Heiligen Römischen Reichs. Seit 1810 gehört Regensburg zu Bayern. Jede dieser Spuren führt zu einer eigenen Frage nach Herrschaft, Handel oder Alltag.",
      "Auch das 20. Jahrhundert hat in Bayern sichtbare Spuren hinterlassen. Nach 1945 kamen Flüchtlinge und Vertriebene in großer Zahl nach Bayern. Auf ehemaligem Wehrmachtsgelände entstanden eigene Flüchtlingsgemeinden wie Geretsried, Waldkraiburg, Traunreut, Neutraubling und Neugablonz bei Kaufbeuren. Wer heute dort lebt, kann fragen: Warum gerade auf einem früheren Rüstungsgelände? Wie wurden aus Lagern Städte? Und wie erinnern sich die Familien an Herkunft und Neuanfang?",
    ],
    takeaway: "Regionale Spuren sind Quellen aus deiner Lebenswelt. Leite aus ihnen Fragen ab, ordne sie der richtigen Epoche zu und nimm den Unterschied zwischen damals und heute bewusst wahr.",
    sourceIds: ["hlb-vertriebene", "hlb", "hdbg"],
    check: [
      "Was bedeutet es, Zeitdifferenz reflektiert wahrzunehmen?",
      "Zu erkennen, dass Menschen früher unter anderen Bedingungen und Maßstäben lebten, und das beim Urteilen zu berücksichtigen.",
      [
        "Möglichst viele Jahreszahlen aus der Region auswendig zu kennen.",
        "Vergangene Entscheidungen konsequent mit heutigen Werten zu verurteilen.",
      ],
      "Daten helfen bei der Orientierung. Zeitdifferenz meint aber den bewussten Umgang mit dem Abstand zwischen damals und heute.",
    ],
    workshop: timeline(
      [
        ["Bauinschrift des römischen Legionslagers Castra Regina", "Die Inschrift datiert die Fertigstellung des Lagers auf 179 n. Chr."],
        ["Bau der Steinernen Brücke über die Donau", "Die Brücke entstand im 12. Jahrhundert, im Hochmittelalter."],
        ["Immerwährender Reichstag tagt in Regensburg", "Der Reichstag tagte von 1663 bis zum Ende des Alten Reichs 1806."],
        ["Regensburg wird Teil des Königreichs Bayern", "Seit 1810 gehört die Stadt zu Bayern."],
        ["Flüchtlingsgemeinden entstehen auf früherem Wehrmachtsgelände", "Nach 1945 wurden Vertriebene in Orten wie Geretsried oder Neutraubling angesiedelt."],
      ],
      "Die Spuren stammen aus Antike, Mittelalter, Früher Neuzeit, 19. und 20. Jahrhundert. An einem Ort zeigen sie, wie lang und vielschichtig Regionalgeschichte ist.",
    ),
    guided: [
      "Formuliere zu einer Flüchtlingsgemeinde wie Waldkraiburg oder Neutraubling zwei historische Fragen und nenne je eine Quelle, mit der du sie beantworten könntest.",
      ["Woher kamen die ersten Bewohnerinnen und Bewohner?", "Was stand vorher auf dem Gelände?"],
      "Frage 1: Woher kamen die Menschen, die sich nach 1945 dort ansiedelten? Quellen sind Meldeunterlagen im Stadtarchiv oder Zeitzeugenberichte. Frage 2: Wie wurde aus einem ehemaligen Wehrmachtsgelände ein Wohnort? Dazu helfen alte Pläne, Fotos und Artikel im Historischen Lexikon Bayerns.",
      ["Ich formuliere zwei echte historische Fragen.", "Ich nenne zu jeder Frage eine passende Quelle.", "Ich beziehe mich auf die Zeit nach 1945."],
    ],
    transfer: [
      "Wähle eine Spur aus deinem Wohnort oder Schulort, etwa ein Denkmal, einen Straßennamen oder ein Gebäude. Ordne sie einer Epoche zu und leite eine Frage ab, die den Unterschied zwischen damals und heute sichtbar macht.",
      ["Wann entstand die Spur?", "Was war damals anders als heute?"],
      "Beispiel: Ein Kriegerdenkmal von 1925 gehört in die Zeit der Weimarer Republik. Meine Frage lautet: Warum ehrte die Gemeinde die Gefallenen des Ersten Weltkriegs als Helden, während wir heute eher an Opfer und Leid erinnern? Damit wird sichtbar, wie sich Deutungen von Krieg verändert haben.",
      ["Ich datiere die Spur und nenne die Epoche.", "Ich formuliere eine Frage zur Zeitdifferenz.", "Ich erkläre, was die Frage sichtbar macht."],
    ],
  }),
  lesson(2, {
    id: "epochengrenzen",
    title: "Epochen als Ordnung und Konstrukt",
    period: "Antike, Mittelalter, Neuzeit, Gegenwart",
    intro: "Wann endete das Mittelalter: 1453, 1492 oder 1517? Und warum ist schon die Frage aufschlussreich?",
    paragraphs: [
      "Epochen sind Ordnungsmuster. Die übliche Einteilung in Antike, Mittelalter, Neuzeit und Gegenwart hilft, Fakten einzuordnen und Zusammenhänge zu erkennen. Sie wurde aber nachträglich entworfen, vor allem von europäischen Gelehrten, die ihre eigene Zeit von einem „mittleren“ Zeitalter abgrenzen wollten. Niemand im Jahr 1000 hätte gesagt, er lebe im Mittelalter.",
      "Epochengrenzen sind deshalb umstritten. Für das Ende der Antike nennt man oft 476, als der letzte weströmische Kaiser abgesetzt wurde, für den Beginn der Neuzeit 1453, 1492 oder 1517: die Eroberung Konstantinopels, die Ankunft von Kolumbus in Amerika oder Luthers Thesen. Jede Grenze betont etwas anderes: Machtpolitik, Entdeckungen oder Religion. Für China oder die islamische Welt passen diese Grenzen kaum.",
      "Auch das 20. Jahrhundert wird unterschiedlich abgegrenzt. Der Historiker Eric Hobsbawm sprach vom „kurzen 20. Jahrhundert“ von 1914 bis 1991, also vom Ersten Weltkrieg bis zum Ende der Sowjetunion. Diese Einteilung stellt den Wettstreit der Ideologien in den Mittelpunkt, um den es in Lernbereich 3 geht. Wer Epochengrenzen hinterfragt, fragt immer auch: Welche Entwicklung hält diese Einteilung für entscheidend, und welche blendet sie aus?",
    ],
    takeaway: "Epochen sind nachträgliche Konstrukte, die ordnen und deuten. Jede Grenze betont bestimmte Entwicklungen; prüfe daher, wer sie setzt und für welchen Raum sie gilt.",
    sourceIds: ["curriculum", "hlb"],
    check: [
      "Warum sind Epochengrenzen historische Konstrukte?",
      "Sie wurden nachträglich festgelegt und betonen je nach Grenze unterschiedliche Entwicklungen.",
      [
        "Weil die Menschen damals ihre Epoche selbst benannt und datiert haben.",
        "Weil sich alle Historikerinnen und Historiker auf ein Jahr geeinigt haben.",
      ],
      "Epochengrenzen entstehen im Rückblick. Unterschiedliche Daten zeigen unterschiedliche Deutungen.",
    ],
    workshop: classify(
      "Welche Entwicklung betont die Grenze?",
      ["Politische Macht", "Religion und Kultur", "Weltweite Verflechtung"],
      [
        ["476: Absetzung des letzten weströmischen Kaisers", 0, "Die Grenze setzt am Ende einer Herrschaft an."],
        ["1517: Luthers Thesen gegen den Ablasshandel", 1, "Die Grenze betont den religiösen Umbruch der Reformation."],
        ["1492: Kolumbus erreicht Amerika", 2, "Die Grenze betont die Verbindung bisher getrennter Weltteile."],
        ["1453: Osmanen erobern Konstantinopel", 0, "Die Grenze betont das Ende des Byzantinischen Reichs."],
        ["1991: Ende der Sowjetunion", 0, "Hobsbawm lässt das kurze 20. Jahrhundert mit dem Zerfall der Sowjetunion enden."],
        ["um 1450: Buchdruck mit beweglichen Lettern", 1, "Die Grenze betont den Wandel von Wissen und Kommunikation."],
      ],
      "Keine Grenze ist falsch, aber jede erzählt eine andere Geschichte davon, was eine Epoche ausmacht.",
    ),
    guided: [
      "Erkläre an zwei möglichen Daten für den Beginn der Neuzeit, warum Epochengrenzen Konstrukte sind.",
      ["Was betont 1492?", "Was betont 1517?"],
      "1492 betont die Ankunft von Kolumbus in Amerika und damit den Beginn weltweiter Verflechtung. 1517 betont Luthers Thesen und den religiösen Umbruch in Europa. Beide Grenzen sind begründbar, aber sie stellen verschiedene Entwicklungen in den Mittelpunkt. Deshalb sind Epochengrenzen gewählte Deutungen.",
      ["Ich nenne zwei Daten mit Ereignis.", "Ich erkläre, was jedes Datum betont.", "Ich ziehe einen Schluss über Epochengrenzen."],
    ],
    transfer: [
      "Beurteile Hobsbawms Begriff des „kurzen 20. Jahrhunderts“ von 1914 bis 1991. Was macht er sichtbar, was nicht?",
      ["Welche Entwicklung verbindet 1914 und 1991?", "Welche Themen passen nicht in diesen Rahmen?"],
      "Der Begriff macht sichtbar, dass Weltkriege, Revolution und Kalter Krieg ein zusammenhängendes Zeitalter der Ideologien bilden. Er blendet aber Entwicklungen aus, die nicht 1991 enden, etwa Dekolonisierung, Umweltprobleme oder Globalisierung. Als Ordnung für politische Geschichte ist er hilfreich, als alleiniger Maßstab zu eng.",
      ["Ich erkläre den Rahmen 1914 bis 1991.", "Ich nenne einen Vorteil der Einteilung.", "Ich nenne eine Grenze und urteile begründet."],
    ],
  }),
  lesson(2, {
    id: "neue-epoche",
    title: "Stehen wir am Beginn einer neuen Epoche?",
    period: "Gegenwart, mit Blick auf 1989/91",
    intro: "Globalisierung, Klimawandel, Migration, digitale Wissensgesellschaft: Was davon verändert dein Leben so sehr, dass man von einer Zeitenwende sprechen kann?",
    paragraphs: [
      "Um zu beurteilen, ob eine neue Epoche beginnt, brauchst du Maßstäbe. Eine Epochengrenze rechtfertigt sich, wenn sich mehrere Lebensbereiche zugleich und dauerhaft verändern: Politik, Wirtschaft, Gesellschaft und Alltag. Ein einzelnes Ereignis kann ein Signal sein; ob daraus ein Epochenwechsel wird, zeigt oft erst der Rückblick. Viele Zeitgenossen von 1989 hielten das Ende des Kalten Kriegs für den Beginn einer friedlichen Weltordnung, eine Erwartung, die sich nicht erfüllt hat.",
      "Der Lehrplan nennt aktuelle Herausforderungen: demografischer Wandel, Migration und Fremdenfeindlichkeit, Wissensgesellschaft, Globalisierung, Klimawandel, Ressourcenkonflikte und transnationaler Terrorismus. Für jede dieser Entwicklungen kannst du fragen, wann sie begann, welche älteren Wurzeln sie hat und wie sie das Leben des Einzelnen verändert, etwa bei Arbeit, Wohnort, Rente, Kommunikation oder Sicherheit.",
      "Aktuelle Zahlen findest du nicht in einem Schulbuch, sondern bei amtlichen Stellen wie dem Statistischen Bundesamt oder bei der Bundeszentrale für politische Bildung. Recherchiere sie dort mit Datum, statt Zahlen aus dem Gedächtnis zu übernehmen. Dann kannst du begründen, ob eine Entwicklung neu ist, ob sie sich beschleunigt oder ob sie eine längere Geschichte fortsetzt. Ein begründetes Urteil wägt beide Seiten ab und nennt seine Kriterien.",
    ],
    takeaway: "Ob eine neue Epoche beginnt, entscheiden Kriterien wie Breite, Dauer und Tiefe des Wandels. Prüfe aktuelle Entwicklungen mit belegten Daten und ihren historischen Wurzeln, bevor du urteilst.",
    sourceIds: ["destatis-demografie", "bpb-klimawandel", "bpb-globalisierung", "bpb-migration", "lemo-globalisierung"],
    check: [
      "Welches Kriterium spricht am stärksten für einen Epochenwechsel?",
      "Mehrere Lebensbereiche verändern sich gleichzeitig und dauerhaft.",
      [
        "Ein Ereignis wird in den Nachrichten oft wiederholt.",
        "Politikerinnen und Politiker sprechen von einer Zeitenwende.",
      ],
      "Medienpräsenz und Schlagworte zeigen Aufmerksamkeit. Ein Epochenwechsel setzt breiten und dauerhaften Wandel voraus.",
    ],
    workshop: classify(
      "Herausforderungen nach ihrer Wirkung auf das Leben des Einzelnen ordnen",
      ["Arbeit und Wirtschaft", "Zusammenleben und Gesellschaft", "Sicherheit und Lebensgrundlagen"],
      [
        ["Globalisierung verlagert Produktion und verändert Berufe.", 0, "Die Folgen zeigen sich vor allem in Arbeit und Wirtschaft."],
        ["Demografischer Wandel verändert das Verhältnis von Jung und Alt.", 1, "Altersstruktur prägt Familie, Pflege und Rente."],
        ["Klimawandel bedroht Ernten, Wasser und Siedlungsräume.", 2, "Es geht um Lebensgrundlagen."],
        ["Migration verändert Nachbarschaften, Schulen und Arbeitsmärkte.", 1, "Zusammenleben steht im Mittelpunkt, auch mit Konflikten wie Fremdenfeindlichkeit."],
        ["Transnationaler Terrorismus verändert Kontrollen und Sicherheitsgesetze.", 2, "Die Wirkung betrifft Sicherheit und Freiheitsrechte."],
        ["Wissensgesellschaft macht Bildung und digitale Fähigkeiten wichtiger.", 0, "Qualifikation entscheidet zunehmend über berufliche Chancen."],
      ],
      "Viele Herausforderungen wirken in mehrere Bereiche. Die Zuordnung zeigt den Schwerpunkt, nicht die einzige Wirkung.",
    ),
    guided: [
      "Wähle eine der Herausforderungen und prüfe mit zwei Kriterien, ob sie für eine neue Epoche spricht.",
      ["Wie viele Lebensbereiche verändert sie?", "Seit wann wirkt sie und ist sie dauerhaft?"],
      "Der Klimawandel verändert Wirtschaft, Politik und Alltag zugleich, etwa durch Energiepolitik, Wetterextreme und Konsum. Er hat Wurzeln in der Industrialisierung und wirkt dauerhaft. Beide Kriterien sprechen dafür, dass er eine Epoche prägen kann; ob er eine neue einleitet, wird der Rückblick zeigen.",
      ["Ich wähle eine Herausforderung und zwei Kriterien.", "Ich prüfe beide Kriterien am Beispiel.", "Ich formuliere ein vorsichtiges Urteil."],
    ],
    transfer: [
      "Nach 1989 sprachen manche vom „Ende der Geschichte“, weil Demokratie und Marktwirtschaft gesiegt hätten. Beurteile diese Erwartung aus heutiger Sicht.",
      ["Was änderte sich 1989/91 tatsächlich?", "Welche Konflikte widersprechen der Erwartung?"],
      "1989/91 endete der Systemkonflikt des Kalten Kriegs, und viele Staaten Osteuropas wurden demokratisch. Die Erwartung einer konfliktfreien Welt erfüllte sich aber nicht, wie Kriege, Terrorismus und neue Großmachtkonflikte zeigen. Das Beispiel lehrt, dass Zeitgenossen den Charakter einer Epoche oft falsch einschätzen.",
      ["Ich nenne den Wandel 1989/91.", "Ich nenne Gegenbeispiele.", "Ich ziehe einen Schluss über Urteile von Zeitgenossen."],
    ],
  }),
];
