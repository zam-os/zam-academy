import { classify, lesson, timeline, withSources } from "./helpers";

export const CONFLICT = [
  lesson("1.1", {
    id: "diaspora",
    title: "Jüdisches Leben und die Idee eines eigenen Staates",
    period: "Antike bis 1917",
    intro: "Wie kann eine Familie Wien als Heimat empfinden und zugleich für einen jüdischen Staat eintreten?",
    sourceIds: ["zionism", "balfour", "pal"],
    paragraphs: [
      "Schon in der Antike entstanden jüdische Gemeinden außerhalb des Landes Israel durch Migration und Vertreibung. In der Diaspora entwickelten sie unterschiedliche Sprachen und Traditionen. Religiöse Bindung an Jerusalem und Zugehörigkeit zur jeweiligen Gesellschaft konnten sich ergänzen.",
      "Auch rechtliche Gleichstellung beseitigte den Antisemitismus in Europa nicht. Pogrome im Zarenreich und die Erfahrung politischer Ausgrenzung bestärkten im späten 19. Jahrhundert den Zionismus. Diese vielfältige Nationalbewegung strebte eine gesicherte Heimstätte für das jüdische Volk in Palästina an. Dort lebte eine mehrheitlich arabische Bevölkerung.",
      "Ein Beispiel liefert der Basler Kongress von 1897. Seine Delegierten organisierten sich für dieses politische Ziel. Viele andere Jüdinnen und Juden setzten auf gleiche Rechte am Wohnort oder wanderten etwa in die USA aus. Eine Auswanderungsstatistik allein verrät dir kein politisches Motiv.",
    ],
    takeaway: "Unterscheide Lebenslage, religiöse Zugehörigkeit und politisches Programm.",
    diagram: {
      kind: "compare", title: "Drei verschiedene Fragen",
      steps: [["Diaspora", "Wo lebt die Gemeinschaft?"], ["Judentum", "Welche Traditionen verbinden sie?"], ["Zionismus", "Welche politische Zukunft wird angestrebt?"]],
    },
    check: [
      "Was kennzeichnet den politischen Zionismus des späten 19. Jahrhunderts?",
      "Das Streben nach einer gesicherten jüdischen Heimstätte in Palästina.",
      ["Die Gesamtheit aller jüdischen Gemeinden außerhalb Israels.", "Das Streben nach ausschließlich religiöser Selbstverwaltung in Europa."],
      "Der Basler Kongress formulierte ein nationales Ziel. Diaspora beschreibt dagegen eine Lebenssituation.",
    ],
    workshop: classify("Beleg oder unbelegte Folgerung?", ["Beleg", "Überdehnung"], [
      ["1897 berieten Delegierte in Basel über eine Heimstätte.", 0, "Ein Kongress belegt organisierte Interessen."],
      ["Alle jüdischen Familien teilten das Programm.", 1, "Delegierte vertreten eine Bewegung."],
      ["Jede Auswanderung war zionistisch motiviert.", 1, "Schutz und Erwerbschancen waren weitere Motive."],
      ["Gemeinden außerhalb des Landes Israel existierten lange vor Basel.", 0, "Die Diaspora reicht in die Antike zurück."]],
      "Frage immer, für wen ein Zeugnis spricht."),
    guided: [
      "Erkläre, weshalb Diaspora und Zionismus unterschiedlich alt sind.",
      ["Wann entstanden Gemeinden außerhalb des Landes?", "Welche Erfahrung wirkte im 19. Jahrhundert?"],
      "Gemeinden außerhalb des Landes Israel bestanden bereits in der Antike. Der politische Zionismus reagierte im Zeitalter der Nationalbewegungen auch auf fortdauernden Antisemitismus.",
      ["Antike genannt", "Nationalbewegung eingeordnet", "Antisemitismus erklärt"],
    ],
    transfer: [
      "Eine Passagierliste von 1905 nennt Odessa und Haifa. Beurteile ihren Wert für eine Geschichte des Zionismus.",
      ["Welche Angabe ist sicher?", "Was könnte ein Brief ergänzen?"],
      "Die Liste belegt eine Reiseroute, aber weder dauerhafte Ansiedlung noch politische Überzeugung. Ein Brief über die Ziele der Reise könnte zwischen Verfolgung, Familienbesuch und zionistischem Engagement unterscheiden.",
      ["Route belegt", "Grenze benannt", "Ergänzung begründet"],
    ],
  }),

  lesson("1.1", {
    id: "mandat",
    title: "Wer spricht für Palästina?",
    period: "um 1900 bis 1947",
    intro: "Was verrät die Wortwahl eines britischen Ministers darüber, wessen politische Ziele er anerkennt?",
    sourceIds: ["balfour", "mandate", "pal"],
    paragraphs: [
      "Palästina gehörte um 1900 zum Osmanischen Reich. Arabische Bewegungen forderten Mitsprache, teils Unabhängigkeit. Zugleich nahm jüdische Einwanderung zu. Im Ersten Weltkrieg warben die Briten um arabische Unterstützung und verhandelten mit Frankreich über eigene Einflussgebiete.",
      "1917 unterstützte der britische Außenminister Balfour eine jüdische nationale Heimstätte. Für die nichtjüdische Bevölkerung nannte der Brief bürgerliche und religiöse Rechte. Deren eigene nationale Ansprüche blieben unausgesprochen. Nach dem Krieg verwaltete Großbritannien Palästina, Frankreich erhielt Mandate für Syrien und Libanon.",
      "Das Palästinamandat von 1922 griff die Erklärung auf. Lies beide Texte zusammen. Aus einer britischen Absicht wurde ein international bestätigter Verwaltungsauftrag. Auseinandersetzungen um Land, Einwanderung und politische Mitsprache verschärften sich. Die Verfolgung durch die Nationalsozialisten erhöhte den Fluchtdruck erheblich.",
    ],
    takeaway: "Wer garantiert wem welche Rechte? Prüfe auch, wer im Text keine eigene Stimme hat.",
    diagram: {
      kind: "sequence", title: "Wie eine Erklärung politisches Gewicht erhielt",
      steps: [["1917", "Britische Regierung erklärt Unterstützung"], ["1922", "Völkerbund bestätigt Mandat"], ["1947", "Großbritannien übergibt die Frage an die UNO"]],
    },
    check: [
      "Was sagte die Balfour-Erklärung ausdrücklich zu?",
      "Unterstützung für eine nationale Heimstätte für das jüdische Volk in Palästina.",
      ["Die sofortige Gründung Israels in festgelegten Grenzen.", "Ein unabhängiges arabisches Königreich in ganz Palästina."],
      "Heimstätte ließ die Staatsform offen. Die Erklärung bestimmte keine Grenzen.",
    ],
    workshop: withSources(classify("Den Brief genau lesen", ["Im Brief", "Offene Frage"], [
      ["Schutz bürgerlicher und religiöser Rechte.", 0, "Beide Rechte nennt der Vorbehalt."],
      ["Grenzen eines künftigen Staates.", 1, "Das Schreiben enthält keine Grenzlinie."],
      ["Politische Selbstbestimmung der arabischen Mehrheit.", 1, "Nationale Rechte der Mehrheit bleiben unbenannt."],
      ["Unterstützung für eine jüdische Heimstätte.", 0, "Das ist die zentrale Absicht."]],
      "Eine Auslassung ist kein Beweis für die Absichten aller Beteiligten."), {
      sourceId: "balfour",
      kind: "summary",
      title: "Balfour-Erklärung",
      author: "Arthur James Balfour",
      date: "2. November 1917",
      audience: "Lord Rothschild",
      text: "Die Regierung unterstützt eine nationale Heimstätte für das jüdische Volk in Palästina. Bürgerliche und religiöse Rechte bestehender nichtjüdischer Gemeinschaften dürfen darunter nicht leiden.",
      context: "Der Empfänger sollte die Erklärung an die Zionistische Föderation weitergeben.",
    }),
    guided: [
      "Vergleiche, wie Balfour die beiden Bevölkerungsgruppen beschreibt.",
      ["Wem gilt die nationale Zusage?", "Welche Rechte nennt der Vorbehalt?"],
      "Der Brief bezeichnet das jüdische Volk als Träger eines nationalen Projekts. Die arabische Mehrheit erscheint unter der Sammelbezeichnung nichtjüdischer Gemeinschaften mit bürgerlichen und religiösen Rechten.",
      ["Gruppen unterschieden", "Rechtsarten verglichen", "Wortwahl belegt"],
    ],
    transfer: [
      "Prüfe den Ausstellungstitel „1917 einigten sich die Bewohner auf eine Teilung“.",
      ["Wer verfasste den Brief?", "Welche Regelung fehlt?"],
      "Ein britischer Minister schrieb an Lord Rothschild. Der Brief dokumentiert britische Politik und weder eine Abstimmung der Bevölkerung noch eine Aufteilung des Gebiets. Als Titel passt „Britische Zusage mit offenen Fragen“.",
      ["Autor und Empfänger", "fehlende Zustimmung", "präziser Ersatztitel"],
    ],
  }),

  lesson("1.1", {
    id: "teilung",
    title: "Staatsgründung, Flucht und Besatzung",
    period: "1947 bis 1967",
    intro: "Warum zeigen Karten von 1947, 1949 und 1967 verschiedene Grenzen?",
    sourceIds: ["pal", "israel"],
    paragraphs: [
      "Nach der Shoa suchten viele Überlebende Sicherheit. Jüdisches Streben nach Selbstbestimmung war älter. Die UN-Generalversammlung empfahl 1947 zwei Staaten und eine internationale Sonderstellung Jerusalems. Die Jewish Agency akzeptierte den Plan, die arabische Führung lehnte die Aufteilung als ungerecht ab. Es folgte ein Bürgerkrieg.",
      "Am 14. Mai 1948 wurde Israel ausgerufen. Die Erklärung versprach Gleichberechtigung, 1949 folgten Parlamentswahlen. Arabische Nachbarstaaten griffen nach der Staatsgründung ein. Hunderttausende Palästinenser flohen oder wurden vertrieben. Vielen blieb die Rückkehr verwehrt. Der Unabhängigkeitskrieg in israelischer Erinnerung ist für viele palästinensische Familien mit der Nakba verbunden.",
      "Die Waffenstillstandslinien von 1949 sind als Grüne Linie bekannt. Sie markierten keine endgültige Friedensgrenze. In Jerusalem kontrollierte Israel den Westen, Jordanien den Osten. Jordanien kontrollierte auch das Westjordanland. Ägypten verwaltete Gaza. Ein palästinensischer Staat entstand nicht. 1967 besetzte Israel im Sechstagekrieg unter anderem Ostjerusalem, Westjordanland und Gazastreifen. Damit rückten Besatzung und Selbstbestimmung ins Zentrum.",
    ],
    takeaway: "Eine Teilungsempfehlung, eine Waffenstillstandslinie und militärische Kontrolle haben verschiedene Bedeutungen.",
    diagram: {
      kind: "sequence", title: "Vom Plan zur Besatzung",
      steps: [["1947", "Die UNO empfiehlt zwei Staaten."], ["1949", "Waffenstillstände beenden die Kämpfe."], ["1967", "Israel besetzt unter anderem Westjordanland und Gazastreifen."]],
    },
    check: [
      "Was bezeichnet die Grüne Linie von 1949?",
      "Die Waffenstillstandslinien zwischen Israel und seinen Nachbarn.",
      ["Die im UN-Teilungsplan empfohlenen Grenzen.", "Die Außengrenzen aller 1967 besetzten Gebiete."],
      "Die Linien dokumentierten das Ergebnis des Krieges und regelten keine abschließende Friedensgrenze.",
    ],
    workshop: timeline([
      ["Teilungsempfehlung der UNO", "1947 lag ein Plan vor."],
      ["Ausrufung Israels", "Im Mai 1948 entstand der Staat."],
      ["Waffenstillstände mit Nachbarstaaten", "1949 folgten Vereinbarungen."],
      ["Besetzung Ostjerusalems", "Der Sechstagekrieg veränderte 1967 die Kontrolle."]],
      "Erkläre neben der Reihenfolge auch den Wechsel des rechtlichen Status."),
    guided: [
      "Erkläre am Beispiel Jerusalems den Unterschied zwischen Planung und Kontrolle.",
      ["Was empfahl die UNO?", "Wer kontrollierte 1949 den Osten?"],
      "1947 empfahl die UNO eine internationale Verwaltung Jerusalems. Nach dem Krieg war die Stadt faktisch geteilt. Jordanien kontrollierte den Osten, den Israel 1967 besetzte.",
      ["Empfehlung", "Zustand 1949", "Wandel 1967"],
    ],
    transfer: [
      "Schreibe einen Museumstext, der für 1948 zwei Erinnerungsperspektiven und ihre historischen Gründe sichtbar macht.",
      ["Wer gewann Selbstbestimmung?", "Wer verlor seinen Wohnort?"],
      "Für viele Israelis steht 1948 für politische Selbstbestimmung und Schutz nach der Shoa. Viele Palästinenser erinnern als Nakba den Verlust ihrer Heimat durch Flucht und Vertreibung. Eine Familiengeschichte kann eine dieser Erfahrungen belegen, aber keine ganze Bevölkerung vertreten.",
      ["Staatsgründung eingeordnet", "Flucht und Vertreibung", "Grenze der Verallgemeinerung"],
    ],
  }),

  lesson("1.1", {
    id: "oslo",
    title: "Wie tragfähig war der Weg von Oslo?",
    period: "1993 bis 2000",
    intro: "Wann erleichtert es eine Einigung, Streitfragen zu vertagen?",
    sourceIds: ["oslotext", "oslo", "pal"],
    paragraphs: [
      "1993 erkannte die PLO das Existenzrecht Israels in Frieden und Sicherheit an. Die israelische Regierung erkannte die PLO als Vertreterin des palästinensischen Volkes an. Die Erklärungen öffneten Verhandlungen zwischen bisherigen Gegnern.",
      "Die Prinzipienerklärung sah eine befristete palästinensische Selbstverwaltung vor. In Teilen des Gazastreifens und im Raum Jericho begann die Umsetzung. Jerusalem, Grenzen, Flüchtlinge, Siedlungen und Sicherheit blieben für spätere Gespräche offen.",
      "Eine gemeinsame Verwaltungserfahrung konnte Vertrauen schaffen. Gleichzeitig belasteten fortgesetzter Siedlungsbau und Terroranschläge der Hamas die Verhandlungen. 1995 ermordete ein israelischer Rechtsextremist Ministerpräsident Rabin. Wenn Gewalt Vertrauen zerstört, verlieren kompromissbereite Kräfte Rückhalt. Ausbleibende Fortschritte können wiederum radikale Stimmen stärken.",
    ],
    takeaway: "Beurteile ein Zwischenabkommen nach seinen konkreten Schritten und den Risiken der vertagten Entscheidungen.",
    diagram: {
      kind: "causes", title: "Zwei mögliche Folgen eines Aufschubs",
      steps: [["Chance", "Ein erster Schritt wird möglich"], ["Risiko", "Ungeklärte Fragen belasten das Vertrauen"], ["Rückwirkung", "Sinkendes Vertrauen erschwert weitere Schritte"]],
    },
    check: [
      "Worauf verständigten sich die Parteien 1993 in Oslo?",
      "Auf einen Übergang mit begrenzter palästinensischer Selbstverwaltung.",
      ["Auf endgültige Grenzen und den Status Jerusalems.", "Auf eine sofortige Lösung der Flüchtlingsfrage."],
      "Artikel V ordnet die besonders strittigen Themen späteren Verhandlungen zu.",
    ],
    workshop: withSources(classify("Zwischenlösung oder Endstatus?", ["Übergang", "Endstatus"], [
      ["Dauerhafte Grenzen.", 1, "Artikel V verschiebt die Grenzfrage."],
      ["Ein gewählter Rat für die Übergangszeit.", 0, "Eine Institution der Selbstverwaltung sollte entstehen."],
      ["Zukunft Jerusalems.", 1, "Die Stadt blieb Gegenstand weiterer Gespräche."],
      ["Regelung für Flüchtlinge.", 1, "Die Vereinbarung ließ ihre dauerhafte Lösung offen."]],
      "Offene Fragen sind am Wortlaut des Abkommens überprüfbar."), {
      sourceId: "oslotext",
      kind: "summary",
      title: "Prinzipienerklärung, Artikel I und V",
      author: "Israel und PLO",
      date: "13. September 1993",
      audience: "Vertragsparteien und Öffentlichkeit",
      text: "Ein gewählter Rat soll während einer Übergangszeit Selbstverwaltung ermöglichen. Spätere Gespräche sollen unter anderem Jerusalem, Flüchtlinge, Siedlungen, Sicherheitsregelungen und Grenzen behandeln.",
      context: "Prüfe im englischen Text die Unterscheidung zwischen interim und permanent status.",
    }),
    guided: [
      "Erkläre an Artikel V, weshalb Oslo Handlungsspielraum schuf.",
      ["Was durfte bereits beginnen?", "Was blieb offen?"],
      "Die Parteien konnten eine begrenzte Selbstverwaltung aufbauen, während die Zukunft Jerusalems strittig blieb. So wurde Zusammenarbeit vor der endgültigen Einigung möglich.",
      ["Artikelbezug", "offene Frage", "Chance erklärt"],
    ],
    transfer: [
      "Beurteile den Vorschlag, bei einem neuen Abkommen alle Streitfragen ohne Frist zu vertagen.",
      ["Was zeigt Oslo über erste Schritte?", "Wie kann Vertrauen verloren gehen?"],
      "Ein Zwischenschritt kann wie in Oslo Zusammenarbeit ermöglichen. Unbegrenzter Aufschub erleichtert aber den Vorwurf, Zusagen blieben folgenlos. Überprüfbare Fristen könnten Vertrauen stärken, wenn beide Seiten die Fortschritte anerkennen.",
      ["Chance abgewogen", "Risiko erklärt", "Bedingung begründet"],
    ],
  }),
];
