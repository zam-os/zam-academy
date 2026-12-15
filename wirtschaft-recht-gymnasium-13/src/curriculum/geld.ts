import { advanced, defineLesson as lesson, shared } from "./lesson";

export const GELD = [
  lesson("preisniveau", {
    title: "Preisniveau messen: Warenkorb und Inflationsrate",
    places: shared("2.1"),
    hook: "Brot kostet mehr, Fernseher weniger. Wie macht man daraus eine einzige Zahl für „die“ Inflation?",
    explanation: [
      "Das **Preisniveau** ist der Durchschnitt der Preise aller Güter, die Haushalte kaufen. Gemessen wird es mit einem **Warenkorb**: Das Statistische Bundesamt erfasst regelmäßig die Preise vieler Güter und gewichtet sie nach ihrem Anteil an den Konsumausgaben (**Wägungsschema**). So entsteht der **Verbraucherpreisindex** (VPI). Für Vergleiche im Euroraum gibt es den **Harmonisierten Verbraucherpreisindex** (HVPI); an ihm misst die EZB ihr Ziel.",
      "Die **Inflationsrate** ist die prozentuale Veränderung des Index, meist gegenüber dem Vorjahresmonat: (neuer Index − alter Index) : alter Index · 100. Ein dauerhafter Anstieg des Preisniveaus heißt **Inflation**, ein dauerhafter Rückgang **Deflation**. Die **Kerninflation** lässt die stark schwankenden Energie- und Nahrungsmittelpreise weg und zeigt den länger anhaltenden Preistrend.",
      "Die EZB strebt **mittelfristig 2 %** an und nimmt Abweichungen nach oben und unten gleich ernst (**symmetrisches Ziel**). Warum nicht 0 %? Der Index überzeichnet die Teuerung leicht, etwa wegen Qualitätsverbesserungen. Ein kleiner Puffer schützt vor Deflation, in der Menschen Käufe aufschieben, und lässt der Zentralbank Spielraum für Zinssenkungen. Stabile Preise erhalten die Kaufkraft und machen Preise als Signale lesbar.",
    ],
    example:
      "Ein vereinfachter Warenkorb: Wohnen hat 35 % Gewicht und wird 2 % teurer, Energie hat 10 % Gewicht und wird 10 % teurer, der Rest (55 %) wird 1 % teurer. Inflationsrate: 0,35 · 2 % + 0,10 · 10 % + 0,55 · 1 % = 0,7 % + 1 % + 0,55 % = 2,25 %. Steigt der Index von 120,0 auf 122,7, beträgt die Inflationsrate (122,7 − 120,0) : 120,0 · 100 = 2,25 %.",
    terms: [
      ["Verbraucherpreisindex", "Misst die Preisentwicklung eines gewichteten Warenkorbs der privaten Haushalte."],
      ["HVPI", "Harmonisierter Verbraucherpreisindex; Maßstab des EZB-Ziels im Euroraum."],
      ["Inflationsrate", "Prozentuale Veränderung des Preisindex, meist gegenüber dem Vorjahresmonat."],
      ["Kerninflation", "Inflationsrate ohne die schwankungsanfälligen Energie- und Nahrungsmittelpreise."],
    ],
    takeaway:
      "Die Inflationsrate ist die prozentuale Veränderung eines gewichteten Warenkorbs; die EZB strebt mittelfristig symmetrisch 2 % gemessen am HVPI an.",
    diagram: [
      "Vom Einzelpreis zur Inflationsrate",
      "Preise vieler Güter erfassen",
      "Nach Ausgabenanteil gewichten",
      "Index bilden",
      "Veränderung gegenüber dem Vorjahr berechnen",
    ],
    check: [
      "Warum strebt die EZB 2 % und nicht 0 % Inflation an?",
      "Ein kleiner Puffer schützt vor Deflation und lässt Spielraum für Zinssenkungen; zudem überzeichnet der Index die Teuerung leicht.",
      "Weil Staaten durch Inflation ihre Schulden vollständig loswerden sollen.",
      "Weil 0 % Inflation technisch nicht gemessen werden kann.",
      "Das Ziel verbindet Preisstabilität mit einem Sicherheitsabstand zur Deflation.",
    ],
    sort: [
      ["Inflation", "Das Preisniveau steigt über Jahre um 3 % pro Jahr.", "Ein dauerhafter Anstieg des allgemeinen Preisniveaus."],
      ["Deflation", "Das Preisniveau sinkt zwei Jahre in Folge.", "Ein dauerhafter Rückgang des Preisniveaus."],
      ["Relative Preisänderung", "Smartphones werden billiger, während das Preisniveau leicht steigt.", "Ein einzelner Preis ändert sich im Verhältnis zu anderen."],
    ],
    case: [
      "Ein Freund sagt: „Ich zahle für Mieten und Lebensmittel viel mehr. Die offizielle Inflationsrate von 2 % kann nicht stimmen.“",
      "Welche Erklärung ist am treffendsten?",
      "Sein persönlicher Warenkorb weicht vom Durchschnitt ab; Güter, die er oft kauft, sind stärker gestiegen als der gewichtete Durchschnitt.",
      "Die offizielle Rate ist geschätzt und hat mit tatsächlichen Preisen nichts zu tun.",
      "Mieten und Lebensmittel sind im Warenkorb nicht enthalten.",
      "Der Index bildet den Durchschnittshaushalt ab. Häufig gekaufte Güter prägen zudem die gefühlte Inflation.",
    ],
    guided: [
      "Der Preisindex steigt von 115,0 auf 118,45. Berechne die Inflationsrate und erkläre, was sie bedeutet.",
      "(118,45 − 115,0) : 115,0 · 100 = 3 %. Der gewichtete Warenkorb ist im Durchschnitt um 3 % teurer geworden. Das liegt über dem Ziel der EZB von 2 % und bedeutet, dass die Kaufkraft eines Euro gesunken ist.",
    ],
    transfer: [
      "Erkläre, warum die EZB neben der Inflationsrate auch die Kerninflation beobachtet, und gib ein Beispiel.",
      "Energie- und Nahrungsmittelpreise schwanken stark, etwa nach einem Ölpreisschock oder einer schlechten Ernte. Steigt die Gesamtrate nur deshalb, kann der Anstieg vorübergehend sein. Die Kerninflation zeigt, ob sich die Teuerung auch in Dienstleistungen und Industriegütern festsetzt. Steigt etwa der Ölpreis stark, die Kerninflation aber kaum, muss die EZB weniger stark reagieren als bei einer breit angelegten Teuerung.",
    ],
    cues: [
      "Rechne mit der Formel der prozentualen Veränderung.",
      "Erkläre den Warenkorb und seine Gewichtung.",
      "Beziehe das Ziel der EZB ein.",
    ],
    sources: ["vpi", "ezb-strategie"],
    lab: "warenkorb",
    practice: "inflation",
  }),
  lesson("inflation-folgen", {
    title: "Wer gewinnt, wer verliert? Preis- und Zinsniveau",
    places: shared("2.1"),
    hook: "Dein Sparbuch bringt 2 % Zinsen, die Preise steigen um 4 %. Bist du reicher oder ärmer geworden?",
    explanation: [
      "Entscheidend ist der **Realzins**: der Nominalzins abzüglich der Inflationsrate. Näherungsweise gilt Realzins ≈ Nominalzins − Inflationsrate, genau (1 + i) : (1 + π) − 1. Ist er negativ, verlieren Ersparnisse an Kaufkraft, obwohl der Kontostand wächst.",
      "**Private Haushalte**: Steigt das Preisniveau stärker als erwartet, verlieren **Sparer** und Bezieher fester Einkommen, etwa Rentner ohne Anpassung oder Beschäftigte mit langen Tarifverträgen. **Schuldner** gewinnen, weil ihre Schulden real an Wert verlieren. Steigende **Zinsen** belasten Kreditnehmer, etwa bei einer Baufinanzierung, und belohnen Sparer.",
      "**Unternehmen**: Hohe und schwankende Inflation erschwert die Planung, Kosten steigen, und höhere Zinsen verteuern Investitionen. Unternehmen mit Marktmacht können Kosten leichter weitergeben. **Staat**: Inflation entwertet bestehende Schulden real und erhöht nominale Steuereinnahmen, auch durch die **kalte Progression**, bei der Lohnerhöhungen zum Inflationsausgleich in höhere Steuersätze führen. Höhere Zinsen verteuern aber neue Kredite.",
      "Im **Modell des Wirtschaftskreislaufs** aus der 11. Jahrgangsstufe heißt das: Sinkt die reale Kaufkraft, geht der reale Konsum zurück; steigen die Zinsen, sparen Haushalte eher und Unternehmen investieren weniger. Die gesamtwirtschaftliche Nachfrage schwächt sich ab.",
    ],
    example:
      "Ole hat 10 000 € zu 2 % angelegt; die Inflation beträgt 4 %. Nach einem Jahr hat er 10 200 €, kann damit aber nur noch kaufen, was vorher 10 200 € : 1,04 ≈ 9 807,69 € kostete. Realzins: 1,02 : 1,04 − 1 ≈ −1,92 %, näherungsweise 2 % − 4 % = −2 %. Seine Schwester hat einen Kredit über 10 000 € zu 2 % aufgenommen; real ist ihre Schuld leichter geworden.",
    terms: [
      ["Nominalzins", "Vereinbarter Zinssatz in Prozent des Geldbetrags."],
      ["Realzins", "Zinssatz nach Abzug der Inflation; misst den Zuwachs an Kaufkraft."],
      ["Kalte Progression", "Steuermehrbelastung, wenn Einkommen nur inflationsbedingt steigen und in höhere Steuersätze rutschen."],
    ],
    takeaway:
      "Unerwartete Inflation verteilt um: von Sparern und Beziehern fester Einkommen zu Schuldnern, auch zum Staat. Maßgeblich ist der Realzins, nicht der Nominalzins.",
    diagram: [
      "Wirkungen steigender Preise",
      "Haushalte: Sparer und feste Einkommen verlieren, Schuldner gewinnen",
      "Unternehmen: Kosten, Planungsunsicherheit, teurere Finanzierung",
      "Staat: Schulden real leichter, kalte Progression, neue Kredite teurer",
    ],
    layout: "comparison",
    check: [
      "Der Nominalzins beträgt 3 %, die Inflationsrate 5 %. Was gilt näherungsweise für den Realzins?",
      "Er beträgt etwa −2 %; Ersparnisse verlieren an Kaufkraft.",
      "Er beträgt etwa +8 %, weil sich beide Werte addieren.",
      "Er beträgt 3 %, weil die Inflation den Zins nicht berührt.",
      "Realzins ≈ Nominalzins − Inflationsrate = 3 % − 5 % = −2 %.",
    ],
    sort: [
      ["Gewinner unerwarteter Inflation", "Ein Haushalt mit einem langfristigen Kredit zu festem Zins.", "Die Schuld verliert real an Wert."],
      ["Verlierer unerwarteter Inflation", "Eine Rentnerin mit festem Betrag ohne Anpassung.", "Ihr Einkommen kauft immer weniger."],
      ["Belastet durch steigende Zinsen", "Eine Familie, die ihren Hauskredit neu finanzieren muss.", "Der neue Kredit kostet mehr Zinsen."],
    ],
    case: [
      "Ein Bundesland hat hohe Schulden mit langen Laufzeiten zu festen Zinsen. Die Inflation steigt unerwartet für zwei Jahre deutlich.",
      "Wie verändert sich die reale Schuldenlast des Landes kurzfristig?",
      "Sie sinkt, weil die festen Schulden real entwertet werden und die Steuereinnahmen nominal steigen.",
      "Sie steigt sofort, weil alle Zinsen automatisch steigen.",
      "Sie bleibt real genau gleich.",
      "Feste Zinsen und Laufzeiten schützen vor dem Zinsanstieg. Erst bei der Anschlussfinanzierung werden höhere Zinsen fällig.",
    ],
    guided: [
      "Berechne den Realzins näherungsweise und genau: Nominalzins 3 %, Inflationsrate 2 %. Erkläre den Unterschied.",
      "Näherung: 3 % − 2 % = 1 %. Genau: 1,03 : 1,02 − 1 ≈ 0,98 %. Die Näherung überschätzt den Realzins leicht, weil sie nicht berücksichtigt, dass auch die Zinsen selbst an Kaufkraft verlieren. Bei kleinen Raten ist der Unterschied gering.",
    ],
    transfer: [
      "Stelle dar, wie eine Phase steigender Preise und steigender Zinsen private Haushalte, Unternehmen und den Staat unterschiedlich trifft. Nutze das Modell des Wirtschaftskreislaufs.",
      "Haushalte: Die reale Kaufkraft sinkt, Sparer erhalten zwar höhere Zinsen, Kreditnehmer zahlen aber mehr; der reale Konsum geht zurück. Unternehmen: Kosten und Finanzierung verteuern sich, Investitionen werden aufgeschoben; zugleich sinkt die Nachfrage. Staat: Bestehende Schulden werden real leichter und Steuereinnahmen steigen nominal, neue Kredite kosten aber mehr. Im Kreislauf schwächen sinkender Konsum und weniger Investitionen die Nachfrage, was den Preisdruck dämpft.",
    ],
    cues: [
      "Unterscheide nominal und real.",
      "Betrachte Haushalte, Unternehmen und Staat getrennt.",
      "Verbinde die Wirkungen im Wirtschaftskreislauf.",
    ],
    sources: ["vpi"],
    lab: "realzins",
    practice: "realzins",
  }),
  lesson("ezb-mandat", {
    title: "Die EZB: Mandat und Unabhängigkeit",
    places: shared("2.1"),
    hook: "Regierungen wünschen sich vor Wahlen niedrige Zinsen. Warum darf keine Regierung der EZB Anweisungen geben?",
    explanation: [
      "Die **Europäische Zentralbank** (EZB) bestimmt zusammen mit den nationalen Zentralbanken des Euroraums, dem **Eurosystem**, die Geldpolitik für den Euro. Seit 2026 gehören 21 Staaten zum Euroraum. Entscheidungsgremium ist der **EZB-Rat** aus dem sechsköpfigen Direktorium und den Präsidentinnen und Präsidenten der nationalen Zentralbanken.",
      "Ihr **Mandat** steht im Vertrag über die Arbeitsweise der EU (Art. 127 AEUV): **Vorrangiges Ziel ist die Preisstabilität.** Soweit dies ohne Beeinträchtigung dieses Ziels möglich ist, unterstützt die EZB die allgemeine Wirtschaftspolitik in der Union. Das Mandat ist also hierarchisch: Wachstum und Beschäftigung zählen, aber erst nach der Preisstabilität.",
      "Die EZB ist **unabhängig** (Art. 130 AEUV): Weder sie noch Mitglieder ihrer Gremien dürfen Weisungen von EU-Organen oder Regierungen einholen oder entgegennehmen. Lange, nicht verlängerbare Amtszeiten der Direktoriumsmitglieder sichern das ab. Hinzu kommt das **Verbot der monetären Staatsfinanzierung**: Die Zentralbanken dürfen Staaten keine Kredite geben und ihre Anleihen nicht unmittelbar bei der Ausgabe kaufen (Art. 123 AEUV).",
      "Der Grund: Regierungen haben einen Anreiz, kurzfristig mit billigem Geld Wachstum zu erzeugen. Langfristig führt das zu Inflation. Eine unabhängige Zentralbank kann glaubwürdiger für stabile Preise sorgen. Umgekehrt braucht sie demokratische Kontrolle durch Rechenschaft und Transparenz, etwa Anhörungen im Europäischen Parlament.",
    ],
    example:
      "Ein Finanzminister fordert vor einer Wahl, die EZB solle die Zinsen senken, damit Kredite billiger werden. Die EZB darf dieser Forderung nicht folgen, nur weil sie aus der Politik kommt. Sie entscheidet allein nach ihrer Einschätzung der Preisstabilität. Erwartet sie, dass die Inflation über 2 % steigt, lässt sie die Zinsen trotz des Drucks unverändert oder erhöht sie.",
    terms: [
      ["Eurosystem", "EZB und nationale Zentralbanken der Euro-Staaten."],
      ["Mandat der EZB", "Vorrangig Preisstabilität; nachrangig Unterstützung der allgemeinen Wirtschaftspolitik (Art. 127 AEUV)."],
      ["Unabhängigkeit", "Keine Weisungen von EU-Organen oder Regierungen (Art. 130 AEUV)."],
      ["Verbot der monetären Staatsfinanzierung", "Keine Kredite an Staaten und kein unmittelbarer Kauf ihrer Anleihen (Art. 123 AEUV)."],
    ],
    takeaway:
      "Die EZB ist vorrangig der Preisstabilität verpflichtet und politisch unabhängig, damit kurzfristige Interessen der Regierungen die Geldpolitik nicht bestimmen.",
    diagram: [
      "Rangfolge im Mandat der EZB",
      "Vorrangig: Preisstabilität",
      "Nachrangig: Unterstützung der allgemeinen Wirtschaftspolitik",
      "Abgesichert durch Unabhängigkeit und Verbot der Staatsfinanzierung",
    ],
    check: [
      "Was ist nach Art. 127 AEUV das vorrangige Ziel der EZB?",
      "Die Preisstabilität im Euroraum.",
      "Die Vollbeschäftigung in allen Mitgliedstaaten.",
      "Ein möglichst schwacher Euro zur Förderung der Exporte.",
      "Andere Ziele unterstützt die EZB nur, soweit die Preisstabilität dadurch nicht beeinträchtigt wird.",
    ],
    sort: [
      ["Mandat", "Die EZB richtet ihre Zinsentscheidungen am Ziel stabiler Preise aus.", "Das vorrangige Ziel nach Art. 127 AEUV."],
      ["Unabhängigkeit", "Die EZB lehnt eine Bitte der Regierung um Zinssenkung vor der Wahl ab.", "Sie nimmt keine Weisungen entgegen."],
      ["Verbot der Staatsfinanzierung", "Die Zentralbank darf einem Staat keinen direkten Kredit gewähren.", "Das schützt vor Geldschöpfung zur Haushaltsfinanzierung."],
    ],
    case: [
      "Die Arbeitslosigkeit im Euroraum steigt, die Inflation liegt aber deutlich über 2 % und dürfte weiter steigen.",
      "Wie muss die EZB nach ihrem Mandat abwägen?",
      "Die Preisstabilität hat Vorrang; eine Zinssenkung zur Stützung der Beschäftigung wäre jetzt mit dem Mandat kaum vereinbar.",
      "Die Beschäftigung hat Vorrang, weil sie den Menschen unmittelbar hilft.",
      "Beide Ziele sind gleichrangig, die EZB entscheidet nach Mehrheit der Regierungen.",
      "Das Mandat ist hierarchisch: Die Unterstützung der Wirtschaftspolitik darf die Preisstabilität nicht beeinträchtigen.",
    ],
    guided: [
      "Nenne zwei Regeln, die die Unabhängigkeit der EZB absichern, und erkläre jeweils ihren Zweck.",
      "Erstens das Weisungsverbot (Art. 130 AEUV): Regierungen sollen ihre kurzfristigen Interessen, etwa niedrige Zinsen vor Wahlen, nicht durchsetzen können. Zweitens lange, nicht verlängerbare Amtszeiten des Direktoriums: Mitglieder müssen sich nicht durch politisch gefällige Entscheidungen für eine Wiederernennung empfehlen.",
    ],
    transfer: [
      "Erörtere, ob eine so unabhängige Zentralbank demokratisch problematisch ist.",
      "Problematisch ist, dass ein nicht gewähltes Gremium Entscheidungen trifft, die Kreditkosten, Ersparnisse und Arbeitsplätze von Millionen betreffen. Dafür spricht aber, dass Wählerinnen und Wähler über die EU-Verträge ein klares, begrenztes Mandat vorgegeben haben und die Unabhängigkeit Inflation aus kurzfristigen politischen Motiven verhindert. Rechenschaftspflichten gegenüber dem Europäischen Parlament und Transparenz mildern das Problem. Ich halte die Unabhängigkeit für gerechtfertigt, solange die EZB ihr Mandat eng auslegt.",
    ],
    cues: [
      "Nenne das vorrangige Ziel und die Rangfolge.",
      "Begründe die Unabhängigkeit.",
      "Wäge demokratische Kontrolle und Glaubwürdigkeit ab.",
    ],
    sources: ["ezb-unabhaengigkeit", "ezb-geldpolitik"],
  }),
  lesson("geldpolitik-instrumente", {
    title: "Geldpolitik: Instrumente und Transmission",
    places: shared("2.1"),
    hook: "Die EZB ändert einen einzigen Zinssatz um einen Viertelprozentpunkt. Wie kommt das Monate später bei den Preisen im Supermarkt an?",
    explanation: [
      "Wichtigstes Instrument sind die **Leitzinsen**: der Zinssatz für die **Einlagefazilität**, zu dem Banken über Nacht Geld bei der Zentralbank anlegen, der Satz für **Hauptrefinanzierungsgeschäfte**, zu dem sie sich Zentralbankgeld leihen, und der Satz der **Spitzenrefinanzierungsfazilität**. Nach ihrem 2024 überprüften Handlungsrahmen steuert die EZB die Geldmarktzinsen über den Einlagesatz. Das ist die **Zinssteuerung**.",
      "Daneben wirkt die EZB auf die Geld- und Kreditmenge (**Geldmengensteuerung**): Mit **Anleihekäufen** (quantitative Lockerung) senkt sie langfristige Zinsen und versorgt Banken mit Liquidität; lässt sie Bestände auslaufen, wirkt das umgekehrt. Hinzu kommen weitere **Offenmarktgeschäfte** und die **Mindestreserve**, die Banken bei der Zentralbank halten müssen.",
      "Eine **expansive** Geldpolitik senkt Zinsen oder kauft Anleihen, um Kredite zu verbilligen und die Nachfrage zu beleben. Eine **kontraktive** Geldpolitik erhöht Zinsen oder baut Bestände ab, um die Nachfrage und damit den Preisdruck zu dämpfen.",
      "Der **Transmissionsmechanismus** beschreibt den Weg der Wirkung: Leitzins → Geldmarkt- und Bankzinsen → Kreditnachfrage, Investitionen und Konsum → gesamtwirtschaftliche Nachfrage → Preise. Daneben wirken der **Erwartungskanal** (glaubwürdige Ankündigungen beeinflussen Preis- und Lohnsetzungen), der **Wechselkurskanal** (höhere Zinsen werten den Euro tendenziell auf und verbilligen Importe) und Vermögenspreise. Die Wirkung tritt mit langen, schwankenden Verzögerungen ein.",
    ],
    example:
      "Die Inflation im Euroraum stieg 2022 zeitweise über 10 %. Die EZB erhöhte daraufhin von Mitte 2022 bis Herbst 2023 in mehreren Schritten ihre Leitzinsen. Banken verlangten höhere Kreditzinsen, Baufinanzierungen wurden teurer, und die Nachfrage nach Krediten ging zurück. Mit Verzögerung dämpfte das die Nachfrage und half, die Inflation wieder Richtung 2 % zu senken.",
    terms: [
      ["Leitzinsen", "Zinssätze der Zentralbank für Einlagen und Kredite der Banken."],
      ["Expansive Geldpolitik", "Zinssenkungen oder Anleihekäufe zur Belebung von Kreditvergabe und Nachfrage."],
      ["Kontraktive Geldpolitik", "Zinserhöhungen oder Abbau von Anleihebeständen zur Dämpfung von Nachfrage und Preisdruck."],
      ["Transmissionsmechanismus", "Wirkungskette von geldpolitischen Entscheidungen bis zu Nachfrage und Preisen."],
    ],
    takeaway:
      "Über Zinsen und Anleihekäufe verändert die EZB die Finanzierungsbedingungen; über Kredite, Erwartungen und Wechselkurse wirkt das mit Verzögerung auf Nachfrage und Preise.",
    diagram: [
      "Transmission einer Zinserhöhung",
      "EZB erhöht Leitzinsen",
      "Bank- und Kreditzinsen steigen",
      "Kredite, Investitionen und Konsum gehen zurück",
      "Nachfrage sinkt, der Preisdruck lässt nach",
    ],
    check: [
      "Welche Maßnahme ist kontraktiv?",
      "Die EZB erhöht den Zinssatz der Einlagefazilität.",
      "Die EZB kauft in großem Umfang Staatsanleihen am Markt.",
      "Die EZB senkt den Hauptrefinanzierungssatz.",
      "Höhere Zinsen verteuern Kredite und dämpfen die Nachfrage. Anleihekäufe und Zinssenkungen wirken expansiv.",
    ],
    sort: [
      ["Zinskanal", "Nach der Leitzinserhöhung verlangt die Bank für Autokredite mehr Zinsen.", "Der Leitzins wirkt über die Bankzinsen."],
      ["Wechselkurskanal", "Höhere Zinsen im Euroraum ziehen Kapital an, der Euro wertet auf.", "Importe werden billiger, Exporte teurer."],
      ["Erwartungskanal", "Gewerkschaften und Unternehmen vertrauen auf 2 % Inflation und vereinbaren maßvolle Erhöhungen.", "Glaubwürdige Geldpolitik verankert Erwartungen."],
    ],
    case: [
      "Die Wirtschaft im Euroraum schrumpft, die Inflation liegt bei 0,5 % und sinkt weiter.",
      "Welche geldpolitische Reaktion entspricht dem Mandat?",
      "Eine expansive Politik, etwa Zinssenkungen, um die Inflation zurück Richtung 2 % zu bringen.",
      "Eine kontraktive Politik, um die Ersparnisse der Sparer zu schützen.",
      "Gar keine Reaktion, weil niedrige Inflation immer gut ist.",
      "Das Ziel ist symmetrisch: Auch eine zu niedrige Inflation verfehlt die Preisstabilität und birgt Deflationsgefahr.",
    ],
    guided: [
      "Beschreibe die beabsichtigte Wirkungskette einer Leitzinssenkung in vier Schritten.",
      "Die EZB senkt die Leitzinsen. Banken können sich günstiger refinanzieren und senken ihre Kreditzinsen. Unternehmen investieren mehr, Haushalte konsumieren und bauen mehr, weil Kredite billiger und Sparen weniger attraktiv ist. Die gesamtwirtschaftliche Nachfrage steigt, was die Preise wieder Richtung 2 % anheben soll.",
    ],
    transfer: [
      "Die EZB beendet ein Anleihekaufprogramm und lässt fällige Anleihen auslaufen. Beschreibe die intendierte Wirkung über mindestens zwei Kanäle.",
      "Ohne die Nachfrage der Zentralbank sinken die Anleihekurse, die langfristigen Zinsen steigen. Über den Zinskanal verteuern sich langfristige Kredite für Unternehmen und Hausbauer; Investitionen gehen zurück. Über den Erwartungskanal signalisiert die EZB, dass sie die Inflation ernst nimmt, was Preis- und Lohnerwartungen dämpft. Höhere Renditen im Euroraum können zudem den Euro stärken und Importe verbilligen. Insgesamt wirkt die Maßnahme kontraktiv.",
    ],
    cues: [
      "Benenne die Maßnahme als expansiv oder kontraktiv.",
      "Beschreibe die Wirkungskette Schritt für Schritt.",
      "Nenne mindestens zwei Transmissionskanäle.",
    ],
    sources: ["ezb-geldpolitik", "ezb-transmission"],
    lab: "transmission",
  }),
  lesson("geldpolitik-grenzen", {
    title: "Grenzen der Geldpolitik",
    places: shared("2.1"),
    hook: "Die EZB kann Zinsen ändern. Aber kann sie den Ölpreis senken oder Unternehmen zum Investieren zwingen?",
    explanation: [
      "Geldpolitik wirkt vor allem über die **Nachfrage**. Bei einem **Angebotsschock**, etwa einem starken Anstieg der Energiepreise, steigen Preise, während die Produktion sinkt. Eine Zinserhöhung kann den Ölpreis nicht senken; sie dämpft die Inflation nur, indem sie die Nachfrage zusätzlich schwächt. Die EZB muss dann abwägen, ob sie Zweitrundeneffekte wie eine Lohn-Preis-Spirale verhindern muss.",
      "**Zeitverzögerungen**: Zinsänderungen wirken oft erst nach ein bis zwei Jahren voll. Die EZB muss also auf Prognosen reagieren, die unsicher sind. **Untergrenze der Zinsen**: Nominalzinsen lassen sich nicht beliebig weit unter null senken, weil Menschen sonst Bargeld halten. **Erwartungen**: Sind Unternehmen pessimistisch, investieren sie auch bei billigem Geld nicht; man spricht von einer Situation, in der Geldpolitik „an einem Faden schiebt“.",
      "Im Euroraum kommt hinzu: **Ein Zins für 21 Länder** passt selten für alle. Ein Land mit Boom bräuchte höhere, eines in der Krise niedrigere Zinsen. Die Fiskalpolitik bleibt Sache der Mitgliedstaaten; hohe Staatsschulden können den Druck erhöhen, die Zinsen niedrig zu halten.",
    ],
    example:
      "Nach einem Energiepreisschock steigt die Inflation auf 6 %, die Wirtschaft stagniert. Erhöht die EZB die Zinsen kräftig, sinkt die Inflation langsamer als die Beschäftigung. Wartet sie ab, riskiert sie, dass Unternehmen und Gewerkschaften dauerhaft höhere Inflation einplanen. Beide Wege haben Kosten; die EZB beobachtet deshalb besonders die Kerninflation und die Inflationserwartungen.",
    terms: [
      ["Angebotsschock", "Plötzliche Verknappung oder Verteuerung auf der Angebotsseite, etwa bei Energie."],
      ["Zweitrundeneffekte", "Höhere Preise führen zu höheren Löhnen und weiteren Preiserhöhungen."],
      ["Zinsuntergrenze", "Nominalzinsen lassen sich nur begrenzt unter null senken."],
    ],
    takeaway:
      "Geldpolitik steuert die Nachfrage mit Verzögerung; gegen Angebotsschocks, pessimistische Erwartungen und unterschiedliche Lagen in den Euro-Staaten stößt sie an Grenzen.",
    diagram: [
      "Wo Geldpolitik an Grenzen stößt",
      "Angebotsschocks: Zinsen senken keine Energiepreise",
      "Zeitverzögerungen: Wirkung erst nach Monaten",
      "Erwartungen: Pessimismus bremst Investitionen trotz niedriger Zinsen",
      "Euroraum: ein Zins für unterschiedliche Länder",
    ],
    check: [
      "Warum hat Geldpolitik bei einem Angebotsschock durch teure Energie nur begrenzte Möglichkeiten?",
      "Sie kann die Energie nicht verbilligen, sondern die Inflation nur über eine schwächere Nachfrage dämpfen.",
      "Weil die EZB Energiepreise per Gesetz festlegen muss.",
      "Weil Zinsänderungen bei Angebotsschocks sofort und ohne Nebenwirkungen wirken.",
      "Zinserhöhungen wirken auf die Nachfrage. Gegen die Ursache auf der Angebotsseite helfen sie nicht.",
    ],
    sort: [
      ["Zeitverzögerung", "Eine Zinssenkung beeinflusst die Inflation erst nach über einem Jahr deutlich.", "Die Wirkung kommt mit langen, schwankenden Verzögerungen."],
      ["Erwartungen", "Trotz billiger Kredite investieren Firmen nicht, weil sie eine Rezession fürchten.", "Pessimismus blockiert den Kreditkanal."],
      ["Heterogener Euroraum", "Ein Land hat Inflation von 7 %, ein anderes von 1 %.", "Ein einheitlicher Zins passt nicht für beide."],
    ],
    case: [
      "Im Euroraum liegen die Zinsen nahe null, die Inflation ist niedrig, die Unternehmen sind wegen einer Krise pessimistisch. Die Kreditvergabe steigt trotz Anleihekäufen kaum.",
      "Welche Grenze der Geldpolitik zeigt sich?",
      "Die Erwartungen der Unternehmen und die Zinsuntergrenze begrenzen die Wirkung expansiver Maßnahmen.",
      "Die Geldpolitik wirkt bereits zu stark und muss gestoppt werden.",
      "Die EZB hat ihr Mandat überschritten, weil sie Anleihen kauft.",
      "Billiges Geld allein schafft keine Investitionen, wenn die Absatzerwartungen schlecht sind. Hier kann Fiskalpolitik ergänzen.",
    ],
    guided: [
      "Nenne zwei Grenzen der Geldpolitik und erläutere jeweils an einem Beispiel, warum sie die Wirkung schwächen.",
      "Zeitverzögerungen: Eine Zinserhöhung im Frühjahr dämpft die Inflation vielleicht erst im nächsten Jahr; bis dahin kann sich die Lage geändert haben. Erwartungen: Erwarten Unternehmen schlechte Absätze, investieren sie trotz niedriger Zinsen nicht, sodass eine expansive Politik verpufft.",
    ],
    transfer: [
      "Erörtere, ob die EZB auf einen starken Anstieg der Energiepreise mit kräftigen Zinserhöhungen reagieren sollte.",
      "Für kräftige Erhöhungen spricht, dass hohe Inflation sich in Lohn- und Preisforderungen festsetzen kann; eine entschlossene Reaktion verankert die Erwartungen. Dagegen spricht, dass Zinsen den Energiepreis nicht senken und eine schon schwache Wirtschaft zusätzlich belasten; geht der Schock vorüber, wäre die Bremse zu stark gewesen. Entscheidend sind Kerninflation und Erwartungen: Steigen sie, ist eine Zinserhöhung geboten, sonst eher Abwarten.",
    ],
    cues: [
      "Unterscheide Nachfrage- und Angebotsseite.",
      "Nenne konkrete Grenzen.",
      "Wäge Kosten des Handelns und des Abwartens ab.",
    ],
    sources: ["ezb-transmission", "ezb-strategie"],
  }),
  lesson("ezb-entscheidung", {
    title: "Geldpolitische Entscheidungen nachvollziehen",
    places: shared("2.1"),
    hook: "Alle sechs Wochen entscheidet der EZB-Rat über die Zinsen. Welche Zahlen liegen dabei auf dem Tisch?",
    explanation: [
      "Der EZB-Rat stützt sich auf zwei Analysen. Die **wirtschaftliche Analyse** betrachtet **realwirtschaftliche Größen**: Wachstum des BIP, Lage am Arbeitsmarkt, Lohnentwicklung, Auslastung der Kapazitäten, Energie- und Rohstoffpreise und die Prognosen der Fachleute. Die **monetäre und finanzielle Analyse** betrachtet **monetäre Größen**: das Wachstum der Geldmenge M3, die Kreditvergabe der Banken und die Finanzierungsbedingungen.",
      "Wichtig sind außerdem die **Inflationserwartungen** und die **Kerninflation**. Steigt nur die Gesamtinflation wegen Energie, die Kerninflation aber nicht, deutet das eher auf einen vorübergehenden Effekt. Wächst die Geldmenge lange deutlich schneller als die Wirtschaft, kann das auf künftigen Preisdruck hindeuten.",
      "Eine Entscheidung nachvollziehen heißt also: die Lage anhand dieser Größen beschreiben, die Gefahr für die Preisstabilität einschätzen und prüfen, ob die gewählte Maßnahme dazu passt. Weil die EZB auf die mittlere Frist zielt, reagiert sie auf erwartete, nicht auf gestrige Inflation.",
    ],
    example:
      "Lage: Inflation 3,8 %, Kerninflation 3,5 %, Löhne steigen um 5 %, BIP-Wachstum 0,8 %, Kreditvergabe zieht an. Die Teuerung ist breit angelegt, die Löhne sprechen für Zweitrundeneffekte, die Wirtschaft wächst noch. Eine Zinserhöhung ist nachvollziehbar. Wäre dagegen nur die Energie teurer und die Kerninflation bei 2 %, wäre Abwarten plausibel.",
    terms: [
      ["Realwirtschaftliche Größen", "Zahlen zur Produktion und Beschäftigung, etwa BIP, Arbeitslosigkeit und Löhne."],
      ["Monetäre Größen", "Zahlen zu Geld und Kredit, etwa Geldmenge M3 und Kreditvergabe."],
      ["Inflationserwartungen", "Was Haushalte, Unternehmen und Märkte für die künftige Inflation erwarten."],
    ],
    advanced: {
      title: "Entscheidungen aus unterschiedlichen Perspektiven bewerten",
      paragraphs: [
        "Im erhöhten Niveau **bewertest** du Entscheidungen der EZB. Maßstab ist zuerst das Mandat: Hat die Entscheidung der Preisstabilität gedient? Danach zählen die Nebenwirkungen, die Gruppen sehr unterschiedlich treffen.",
        "**Sparer** profitieren von höheren Zinsen, **Kreditnehmer** und Hausbauer leiden. **Exportunternehmen** spüren einen stärkeren Euro, **hoch verschuldete Staaten** steigende Finanzierungskosten. **Beschäftigte** können bei schwächerer Konjunktur ihre Arbeit verlieren, gewinnen aber an Kaufkraft, wenn die Inflation sinkt. Eine überzeugende Bewertung benennt diese Zielkonflikte und gewichtet sie mit Blick auf das Mandat.",
      ],
      terms: [
        ["Verteilungswirkung", "Unterschiedliche Folgen einer Maßnahme für Gruppen wie Sparer, Schuldner und Exporteure."],
      ],
    },
    takeaway:
      "Geldpolitische Entscheidungen beruhen auf realwirtschaftlichen und monetären Größen sowie auf Inflationserwartungen; sie zielen auf die erwartete Inflation in der mittleren Frist.",
    diagram: [
      "So entsteht eine Zinsentscheidung",
      "Wirtschaftliche Analyse: BIP, Arbeitsmarkt, Löhne, Energie",
      "Monetäre Analyse: Geldmenge, Kredite, Finanzierungsbedingungen",
      "Einschätzung der mittelfristigen Inflation",
      "Maßnahme: erhöhen, senken oder abwarten",
    ],
    check: [
      "Die Inflation steigt wegen teurer Energie auf 3 %, die Kerninflation bleibt bei 2 %, die Löhne steigen moderat. Welche Einschätzung liegt nahe?",
      "Der Preisdruck ist eher vorübergehend; die EZB kann abwarten und die Entwicklung beobachten.",
      "Die EZB muss sofort stark erhöhen, weil die Gesamtrate über 2 % liegt.",
      "Die EZB muss die Zinsen senken, weil die Kerninflation bei 2 % liegt.",
      "Die Kerninflation und moderate Löhne sprechen gegen eine breite, dauerhafte Teuerung.",
    ],
    sort: [
      ["Realwirtschaftliche Größe", "Die Arbeitslosenquote im Euroraum sinkt auf einen Tiefstand.", "Sie beschreibt Produktion und Beschäftigung."],
      ["Monetäre Größe", "Die Geldmenge M3 wächst um 9 % im Jahr.", "Sie beschreibt Geld und Kredit."],
      ["Erwartungsgröße", "Umfragen zeigen, dass Unternehmen mit 4 % Inflation rechnen.", "Erwartungen prägen künftige Preise und Löhne."],
    ],
    case: [
      "Inflation 5 %, Kerninflation 4,5 %, Löhne steigen um 6 %, die Kreditvergabe wächst kräftig, die Wirtschaft wächst um 1,5 %.",
      "Welche Entscheidung ist am besten nachvollziehbar?",
      "Eine Leitzinserhöhung, weil die Teuerung breit angelegt ist und die Konjunktur sie verkraftet.",
      "Eine Leitzinssenkung, um das Wachstum weiter zu stärken.",
      "Abwarten, weil Inflation immer von selbst verschwindet.",
      "Hohe Kerninflation, starke Löhne und kräftige Kredite deuten auf anhaltenden Preisdruck. Das Mandat verlangt eine Reaktion.",
    ],
    guided: [
      "Beschreibe eine Lage, in der eine Zinssenkung nachvollziehbar wäre. Nenne je eine realwirtschaftliche und eine monetäre Größe.",
      "Die Inflation liegt bei 1 %, die Kerninflation sinkt, die Wirtschaft schrumpft und die Arbeitslosigkeit steigt (realwirtschaftlich). Die Kreditvergabe der Banken geht zurück (monetär). Die mittelfristige Inflation dürfte unter 2 % bleiben, daher ist eine Zinssenkung mit dem Mandat vereinbar.",
    ],
    transfer: [
      "Die EZB erhöht die Leitzinsen, obwohl die Wirtschaft stagniert, weil die Kerninflation bei 4 % liegt. Bewerte die Entscheidung aus der Sicht von Sparern, Hausbauern und einem hoch verschuldeten Staat und mit Blick auf das Mandat.",
      "Sparer gewinnen durch höhere Zinsen und sinkende Inflation. Hausbauer zahlen mehr für Kredite und verschieben Projekte. Der hoch verschuldete Staat muss für neue Anleihen mehr zahlen und hat weniger Spielraum. Mit Blick auf das Mandat ist die Entscheidung gerechtfertigt, weil eine Kerninflation von 4 % die Preisstabilität dauerhaft gefährdet und Vorrang hat. Die Kosten der Stagnation sind ernst, aber eine verfestigte Inflation wäre später teurer zu bekämpfen.",
    ],
    cues: [
      "Nenne die herangezogenen Größen und ihre Werte.",
      "Leite die Einschätzung der mittelfristigen Inflation ab.",
      "Prüfe die Maßnahme am Mandat.",
    ],
    sources: ["ezb-strategie", "ezb-geldpolitik"],
    lab: "lagebild",
  }),
  lesson("geldfragen-aktuell", {
    title: "Aktuelle Fragen: Krypto, Bargeld, digitaler Euro, Währungsunion",
    places: advanced("2.1"),
    hook: "Ist Bitcoin Geld? Wird das Bargeld abgeschafft? Und wie stabil ist die Währungsunion?",
    explanation: [
      "Geld erfüllt drei **Funktionen**: Tauschmittel, Wertaufbewahrungsmittel und Recheneinheit. **Kryptowährungen** wie Bitcoin beruhen auf dezentralen Netzwerken ohne Zentralbank. Sie sind im Euroraum kein gesetzliches Zahlungsmittel, ihr Kurs schwankt stark und sie werden kaum zur Preisangabe genutzt. Sie erfüllen die Geldfunktionen daher nur eingeschränkt. Sogenannte **Stablecoins** koppeln ihren Wert an eine Währung; die EU regelt Kryptowerte seit einigen Jahren mit einer eigenen Verordnung.",
      "**Bargeld** ist das einzige gesetzliche Zahlungsmittel, das jeder ohne Bankkonto nutzen kann. Für seine **Abschaffung** werden Argumente wie die Bekämpfung von Schwarzarbeit und Geldwäsche genannt. Dagegen sprechen Privatsphäre, die Teilhabe von Menschen ohne Konto und die Ausfallsicherheit, wenn Netze gestört sind. Das Eurosystem prüft zusätzlich einen **digitalen Euro**: digitales Zentralbankgeld als Ergänzung zum Bargeld. Ob und wann er kommt, hängt auch vom EU-Gesetzgeber ab.",
      "Die **Währungsunion** verbindet 21 Staaten mit einer Geldpolitik, aber ohne gemeinsame Fiskalpolitik. Unterschiedliche Konjunktur, hohe Schulden einzelner Staaten und Spannungen auf den Anleihemärkten sind Dauerthemen. Für deine Erörterung gilt: Recherchiere aktuelle Zahlen in offiziellen Quellen und prüfe Argumente auf Belege und Interessen.",
    ],
    example:
      "Ein Café bietet an, Bitcoin anzunehmen. Für eine Tasse Kaffee zu 3,50 € müsste es den Kurs zum Zahlungszeitpunkt umrechnen. Fällt der Kurs bis zum Abend um 8 %, ist die Einnahme nur noch etwa 3,22 € wert. Das zeigt, warum Kryptowährungen als Wertaufbewahrungsmittel und Recheneinheit schlecht taugen.",
    terms: [
      ["Geldfunktionen", "Tauschmittel, Wertaufbewahrungsmittel und Recheneinheit."],
      ["Kryptowährung", "Digitale Werteinheit auf einem dezentralen Netzwerk ohne Zentralbank."],
      ["Digitaler Euro", "Mögliches digitales Zentralbankgeld als Ergänzung zum Bargeld, vom Eurosystem geprüft."],
    ],
    takeaway:
      "Ob Kryptowerte, Bargeld oder digitaler Euro: Prüfe jede Geldform an den drei Geldfunktionen und wäge Effizienz, Stabilität, Privatsphäre und Teilhabe ab.",
    diagram: [
      "Geldformen an den Geldfunktionen prüfen",
      "Tauschmittel: Wird sie allgemein angenommen?",
      "Wertaufbewahrung: Ist ihr Wert stabil?",
      "Recheneinheit: Werden Preise darin angegeben?",
    ],
    check: [
      "Warum erfüllt Bitcoin die Funktion des Wertaufbewahrungsmittels nur eingeschränkt?",
      "Sein Kurs schwankt stark, sodass die Kaufkraft unsicher ist.",
      "Weil Bitcoin von der EZB ausgegeben wird.",
      "Weil Bitcoin nur als Bargeld existiert.",
      "Wertaufbewahrung verlangt eine einigermaßen stabile Kaufkraft.",
    ],
    sort: [
      ["Für Bargeld", "Auch Menschen ohne Konto können damit bezahlen.", "Bargeld sichert Teilhabe."],
      ["Gegen Bargeld", "Barzahlungen erleichtern Schwarzarbeit.", "Ein häufiges Argument für Einschränkungen."],
      ["Digitaler Euro", "Digitales Zentralbankgeld für Zahlungen im ganzen Euroraum.", "Er würde Bargeld ergänzen, nicht ersetzen."],
    ],
    case: [
      "Eine Influencerin behauptet: „Bitcoin ersetzt bald den Euro, weil er knapp ist und keine Zentralbank ihn verwässern kann.“",
      "Welche Einschätzung ist am besten begründet?",
      "Knappheit allein macht kein gutes Geld; starke Kursschwankungen und fehlende Verbreitung als Recheneinheit sprechen dagegen.",
      "Die Aussage stimmt, weil alles Knappe automatisch Geld wird.",
      "Bitcoin ist bereits gesetzliches Zahlungsmittel im Euroraum.",
      "Eine Währung braucht stabile Kaufkraft und breite Annahme. Eine starre Menge kann bei schwankender Nachfrage sogar Deflation begünstigen.",
    ],
    guided: [
      "Nenne je zwei Argumente für und gegen eine Abschaffung des Bargelds.",
      "Für die Abschaffung: Schwarzarbeit und Geldwäsche werden erschwert, und der Umgang mit Bargeld verursacht Kosten für Banken und Handel. Gegen die Abschaffung: Bargeld schützt die Privatsphäre, und Menschen ohne Konto oder digitale Geräte wären ausgeschlossen; zudem funktioniert Bargeld auch bei Strom- oder Netzausfällen.",
    ],
    transfer: [
      "Erörtere, ob ein digitaler Euro für die Bürgerinnen und Bürger sinnvoll wäre. Berücksichtige Privatsphäre, Unabhängigkeit von privaten Zahlungsanbietern und Risiken für Banken.",
      "Für einen digitalen Euro spricht, dass er europaweit einheitliches, sicheres Zentralbankgeld digital verfügbar machen würde und die Abhängigkeit von Kartensystemen außerhalb Europas verringern könnte. Dagegen sprechen Sorgen um Privatsphäre, falls Zahlungen nachvollziehbar wären, und das Risiko, dass in Krisen viel Geld von Bankkonten abgezogen wird; deshalb werden Haltegrenzen diskutiert. Ob der Nutzen überwiegt, hängt von der Ausgestaltung ab, die der EU-Gesetzgeber festlegt.",
    ],
    cues: [
      "Prüfe an den drei Geldfunktionen.",
      "Wäge Argumente mehrerer Gruppen ab.",
      "Kennzeichne, was noch offen ist und recherchiert werden muss.",
    ],
    sources: ["digitaler-euro", "ezb-geldpolitik"],
  }),
];
