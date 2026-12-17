import type { Lesson } from "../model/types";
import { lesson } from "./lesson";

/** VWL 13 LB 4 bis 6 (beide Lehrplanstände). */
export const LESSONS_VWL_4_6: Lesson[] = [
  /* ------------------------------------------------ LB 4 Wettbewerb */
  lesson({
    id: "wb-gwb",
    stage: "wb",
    title: "GWB: Kartelle, Missbrauch und Fusionen",
    intro: "Wettbewerb ist anstrengend. Deshalb versuchen Unternehmen immer wieder, ihn loszuwerden.",
    text: [
      "Funktionierender Wettbewerb hält Preise niedrig, belohnt gute Ideen und begrenzt wirtschaftliche Macht. Das Gesetz gegen Wettbewerbsbeschränkungen (GWB) schützt ihn mit drei Säulen. Erstens das Kartellverbot (§ 1): Vereinbarungen und abgestimmte Verhaltensweisen, die den Wettbewerb einschränken, sind verboten, zum Beispiel Absprachen über Preise, Mengen oder Gebiete. Ausnahmen gibt es, wenn eine Zusammenarbeit Vorteile bringt, an denen die Verbraucher angemessen beteiligt sind (§ 2). Zweitens die Missbrauchsaufsicht (§ 19): Marktmacht selbst ist erlaubt, ihr Missbrauch nicht, etwa überhöhte Preise oder die Behinderung von Konkurrenten.",
      "Das Gesetz vermutet Marktbeherrschung, wenn ein Unternehmen mindestens 40 % Marktanteil hat, wenn drei oder weniger zusammen 50 % oder fünf oder weniger zusammen zwei Drittel erreichen (§ 18). Die Vermutung ist widerlegbar. Drittens die Fusionskontrolle (§§ 35 ff.): Große Zusammenschlüsse müssen angemeldet werden. Das Bundeskartellamt untersagt sie, wenn sie wirksamen Wettbewerb erheblich behindern würden. Der Bundeswirtschaftsminister oder die Ministerin kann eine untersagte Fusion ausnahmsweise erlauben (§ 42). Für große grenzüberschreitende Fälle ist die Europäische Kommission zuständig.",
    ],
    example:
      "Vier Zementhersteller treffen sich heimlich und teilen Süddeutschland unter sich auf. Das ist ein Gebietskartell nach § 1 GWB. Mögliche Folgen: Bußgelder, die bis zu 10 % des weltweiten Jahresumsatzes betragen können, und Schadenersatz für Baufirmen, die zu viel bezahlt haben. Wer als Erster aussagt, dem kann das Bußgeld ganz erlassen werden (Kronzeugenregelung).",
    takeaway:
      "Drei Säulen des GWB: Kartellverbot, Missbrauchsaufsicht, Fusionskontrolle. Marktbeherrschung ist nicht verboten, ihr Missbrauch schon. Vermutungsgrenzen: 40 % (ein), 50 % (drei), zwei Drittel (fünf Unternehmen).",
    sources: ["gwb1", "gwb18", "gwb19", "gwb35", "gwb36"],
    quiz: [
      "Ein Suchdienst hat 85 % Marktanteil, weil ihn fast alle am besten finden. Was sagt das GWB?",
      "Die Stellung ist erlaubt, sie darf aber nicht missbraucht werden.",
      "Das Unternehmen muss aufgespalten werden.",
      "Ein Marktanteil über 40 % ist verboten.",
      "Wer durch Leistung groß wird, verstößt nicht gegen das Gesetz. Er unterliegt aber der Missbrauchsaufsicht.",
    ],
    sort: {
      instruction: "Welche Vorschrift ist berührt?",
      categories: ["Kartellverbot (§ 1)", "Missbrauch von Marktmacht (§ 19)", "Fusionskontrolle (§§ 35 ff.)", "Kein Verstoß"],
      cases: [
        ["Drei Brauereien sprechen den Bierpreis für das nächste Jahr ab.", 0, "Ein Preiskartell."],
        ["Der marktbeherrschende Netzbetreiber verweigert Konkurrenten ohne Grund den Zugang.", 1, "Er behindert andere Unternehmen."],
        ["Die größte will die zweitgrößte Baumarktkette kaufen.", 2, "Der Zusammenschluss muss geprüft werden."],
        ["Zwei kleine Tankstellen senken am selben Tag die Preise, ohne Absprache.", 3, "Gleiches Verhalten allein ist kein Kartell. Es braucht eine Abstimmung."],
      ],
    },
    tasks: [
      [
        "Erkläre, wer durch ein Preiskartell geschädigt wird und warum Kartelle oft von innen zerbrechen.",
        "Was zahlen Käufer, was erleben Konkurrenten außerhalb?",
        "Welchen Anreiz hat ein einzelnes Mitglied?",
        "Geschädigt werden zuerst die Käufer, weil sie höhere Preise zahlen, als es im Wettbewerb nötig wäre. Auch der Fortschritt leidet, denn ohne Konkurrenz fehlt der Druck zu besseren Produkten. Kartelle sind aber instabil: Wer heimlich etwas billiger verkauft, gewinnt viele Kunden. Außerdem kann das erste Mitglied, das aussagt, dem Bußgeld entgehen. Misstrauen untereinander macht das Kartell brüchig.",
        "Mindestens zwei Geschädigte oder Folgen sind genannt.",
        "Der Anreiz zum Abweichen ist erklärt.",
        "Die Kronzeugenregelung ist einbezogen.",
      ],
      [
        "Auf dem Markt für Fahrradakkus haben A 28 %, B 16 %, C 12 %, der Rest verteilt sich auf viele kleine Anbieter. A will B übernehmen (Umsätze über den Schwellen des § 35). Prüfe den Fall anhand des Gesetzes und leite eine staatliche Maßnahme ab.",
        "Berechne den Marktanteil nach der Fusion.",
        "Welche Argumente könnten die Unternehmen vorbringen?",
        "Die Fusion ist anmeldepflichtig. Danach hätte das neue Unternehmen 44 % und läge über der Grenze von 40 %, Marktbeherrschung wird also vermutet. Es wäre fast viermal so groß wie C; Händler könnten kaum ausweichen. Das Bundeskartellamt könnte die Fusion untersagen oder nur unter Auflagen freigeben, zum Beispiel wenn ein Werk von B an einen Konkurrenten verkauft wird. Die Unternehmen könnten einwenden, dass ausländische Anbieter jederzeit liefern können und der Wettbewerb deshalb stark bleibt. Überzeugt das nicht, würde ich die Freigabe nur mit dem Verkauf eines Werks zulassen.",
        "Der Marktanteil und die Vermutung sind richtig geprüft.",
        "Ein Gegenargument der Unternehmen ist berücksichtigt.",
        "Eine passende staatliche Maßnahme ist abgeleitet.",
      ],
    ],
    diagram: {
      title: "Drei Säulen zum Schutz des Wettbewerbs",
      layout: "cards",
      parts: [
        ["Kartellverbot", "keine Absprachen", "§ 1 GWB", "Preis-, Mengen- und Gebietsabsprachen sind verboten. Ausnahmen regelt § 2."],
        ["Missbrauchsaufsicht", "Macht nicht ausnutzen", "§§ 18, 19 GWB", "Marktbeherrschende Unternehmen dürfen andere nicht behindern oder ausbeuten."],
        ["Fusionskontrolle", "Großes vorher prüfen", "§§ 35 ff. GWB", "Zusammenschlüsse werden untersagt, wenn sie wirksamen Wettbewerb erheblich behindern."],
      ],
    },
    lab: "marktmacht",
    practice: "marktmacht",
  }),
  lesson({
    id: "wb-uwg",
    stage: "wb",
    title: "UWG: Fair werben und verkaufen",
    intro: "Das GWB sorgt dafür, dass es Wettbewerb gibt. Das UWG sorgt dafür, dass er fair bleibt.",
    text: [
      "Das Gesetz gegen den unlauteren Wettbewerb (UWG) schützt Mitbewerber, Verbraucherinnen und Verbraucher und andere Marktteilnehmer sowie das Interesse der Allgemeinheit an einem unverfälschten Wettbewerb. Unlautere geschäftliche Handlungen sind unzulässig (§ 3). Dazu gehören irreführende Angaben (§ 5), etwa falsche Aussagen über Eigenschaften, Preis oder Umweltwirkung, und das Verschweigen wesentlicher Informationen (§ 5a), zum Beispiel nicht gekennzeichnete Werbung. Aggressive Handlungen (§ 4a) setzen Menschen unter Druck. Mitbewerber dürfen nicht herabgesetzt oder gezielt behindert werden (§ 4).",
      "Vergleichende Werbung ist erlaubt, solange sie sachlich Eigenschaften oder Preise vergleicht, die sich nachprüfen lassen (§ 6). Werbeanrufe bei Verbrauchern ohne vorherige ausdrückliche Einwilligung und Werbemails ohne Einwilligung gelten grundsätzlich als unzumutbare Belästigung (§ 7). Bei Verstößen können unter anderem Mitbewerber und bestimmte Verbände Beseitigung und Unterlassung verlangen (§ 8), oft zuerst mit einer Abmahnung. Hinzu kommen Schadenersatz, Gewinnabschöpfung und in besonderen Fällen Strafen. Anders als beim GWB gibt es für das UWG in der Regel keine Behörde, die von sich aus jeden Fall verfolgt.",
    ],
    example:
      "Ein Händler wirbt: „Statt 999 € nur 599 €“. Der höhere Preis wurde nie ernsthaft verlangt. Das ist eine Irreführung über den Preisvorteil nach § 5 UWG. Ein Konkurrent mahnt ihn ab und fordert, die Werbung zu unterlassen.",
    takeaway:
      "Das UWG verbietet unlautere, vor allem irreführende, aggressive und belästigende Werbung. Durchgesetzt wird es meist von Mitbewerbern und Verbänden, nicht von einer Behörde.",
    sources: ["uwg3", "uwg5", "uwg6", "uwg7", "uwg8"],
    quiz: [
      "Welche Werbung ist zulässig?",
      "„Unser Akku hält im Test der Zeitschrift X 20 km länger als Modell Y“, wenn das nachprüfbar stimmt",
      "„Die Räder von Firma Y sind Schrott“",
      "Ein Werbeanruf bei einer Privatperson ohne Einwilligung",
      "Sachliche, nachprüfbare Vergleiche erlaubt § 6. Herabsetzung und unerlaubte Anrufe sind unlauter beziehungsweise unzulässig.",
    ],
    sort: {
      instruction: "Wie ist der Fall zu beurteilen?",
      categories: ["Irreführung (§§ 5, 5a)", "Belästigung (§ 7)", "Unlauter gegenüber Mitbewerbern (§ 4)", "Zulässig"],
      cases: [
        ["Eine Influencerin lobt bezahlte Produkte, ohne die Werbung zu kennzeichnen.", 0, "Der kommerzielle Zweck wird verschwiegen."],
        ["Täglich Werbemails ohne jede Einwilligung", 1, "Elektronische Werbung braucht grundsätzlich eine Einwilligung."],
        ["Ein Händler verbreitet erfundene Pleitegerüchte über einen Konkurrenten.", 2, "Falsche, geschäftsschädigende Behauptungen."],
        ["Echter Räumungsverkauf mit richtigen alten Preisen", 3, "Wahre Preisnachlässe sind erlaubt."],
        ["„Klimaneutral ab 2040“ ohne veröffentlichten, überprüfbaren Plan", 0, "Eine irreführende Umweltaussage nach § 5 Abs. 3 Nr. 4."],
      ],
    },
    tasks: [
      [
        "Grenze GWB und UWG voneinander ab und nenne zu jedem ein Beispiel.",
        "Schützt das Gesetz das Bestehen oder die Art des Wettbewerbs?",
        "Wer setzt es durch?",
        "Das GWB schützt den Bestand des Wettbewerbs: Es verhindert, dass er durch Kartelle, Machtmissbrauch oder Fusionen verschwindet. Beispiel: Preisabsprache zwischen Möbelhäusern. Zuständig ist vor allem das Bundeskartellamt. Das UWG schützt die Fairness im Wettbewerb: Es verbietet unsaubere Methoden. Beispiel: Werbung mit einem erfundenen Testsieg. Durchgesetzt wird es meist durch Klagen von Mitbewerbern und Verbänden.",
        "Der Schutzzweck beider Gesetze ist unterschieden.",
        "Beide Beispiele passen.",
        "Die Durchsetzung ist richtig zugeordnet.",
      ],
      [
        "Ein Online-Shop zeigt einen ablaufenden Countdown „Angebot endet in 09:58 Minuten“, der bei jedem Besuch neu startet. Prüfe den Fall nach dem UWG und beschreibe, was ein Konkurrent tun kann.",
        "Welche Angabe ist falsch, und wozu verleitet sie?",
        "Welche Schritte folgen nacheinander?",
        "Der Countdown behauptet eine Befristung, die es nicht gibt. Das ist eine unwahre Angabe über den Preisvorteil und seine Verfügbarkeit. Sie verleitet Menschen, sofort zu kaufen, obwohl sie sonst verglichen hätten. Damit ist die Handlung irreführend nach § 5 und nach § 3 unzulässig. Ein Konkurrent sichert zuerst Beweise, zum Beispiel Bildschirmfotos an mehreren Tagen. Dann mahnt er den Shop ab und verlangt eine Unterlassungserklärung. Weigert sich der Shop, kann er vor Gericht Unterlassung und eventuell Schadenersatz fordern. Auch ein Verbraucherverband könnte vorgehen.",
        "Die Irreführung ist mit den Merkmalen des Gesetzes begründet.",
        "Die Wirkung auf die Kaufentscheidung ist genannt.",
        "Die Rechtsfolgen sind in sinnvoller Reihenfolge beschrieben.",
      ],
    ],
    diagram: {
      title: "Ein Fall nach dem UWG prüfen",
      layout: "flow",
      parts: [
        ["Geschäftliche Handlung?", "Werbung, Verkauf", "§ 2 UWG", "Das Gesetz gilt für Verhalten, das mit dem Absatz oder Bezug von Waren zusammenhängt."],
        ["Unlauter oder belästigend?", "§§ 3 bis 7 prüfen", "täuscht, drängt, behindert?", "Täuscht, bedrängt, belästigt oder behindert sie jemanden?"],
        ["Wer geht vor?", "Mitbewerber, Verbände", "§ 8: Unterlassung", "Nach der Abmahnung folgt, wenn nötig, die Klage."],
      ],
    },
  }),
  lesson({
    id: "wb-rollen",
    stage: "wb",
    title: "Wettbewerbspolitik aus vier Rollen",
    intro: "Das Kartellamt verbietet eine Fusion. Die einen jubeln, die anderen fürchten um ihren Arbeitsplatz.",
    text: [
      "Wettbewerbspolitische Entscheidungen haben Gewinner und Verlierer. Konsumentinnen und Konsumenten profitieren von Auswahl und niedrigen Preisen, können aber auch von einheitlichen Standards großer Anbieter profitieren. Unternehmerinnen und Unternehmer wollen einerseits Schutz vor übermächtigen Konkurrenten, andererseits Freiheit für Wachstum; wer international antritt, verweist auf Größenvorteile. Beschäftigte fürchten nach Fusionen den Abbau doppelter Stellen, nach einem Verbot vielleicht die Schließung eines schwachen Betriebs. Der Staat will funktionierende Märkte, sichere Versorgung, Steuereinnahmen und Innovation.",
      "Für ein Rollenspiel bereitest du drei Dinge vor: das Interesse deiner Rolle, das stärkste Argument mit Beleg und das stärkste Gegenargument mit Antwort. Gute Diskussionen bleiben bei der Sache, hören zu und unterscheiden Tatsachen von Wertungen. Am Ende steht kein Sieger, sondern ein begründetes Urteil, das offenlegt, welches Interesse man höher gewichtet. Führt die Diskussion in der Klasse; die Werkstatt hier hilft dir beim Vorbereiten.",
    ],
    example:
      "Fall: Zwei Supermarktketten wollen fusionieren, die kleinere schreibt Verluste. Konsumentin: weniger Auswahl im Viertel. Beschäftigter der kleinen Kette: Ohne Käufer droht Insolvenz. Unternehmer (Molkerei): Ein noch mächtigerer Abnehmer drückt die Preise. Staat: Arbeitsplätze und Wettbewerb schützen, zum Beispiel durch Freigabe mit Verkauf einiger Filialen an andere Händler.",
    takeaway:
      "Beurteile wettbewerbspolitische Maßnahmen aus Sicht von Konsumenten, Unternehmen, Beschäftigten und Staat. Offengelegt werden muss, welches Interesse den Ausschlag gibt.",
    sources: ["gwb36", "gwb42", "monopolkommission"],
    quiz: [
      "Welches Argument passt zur Rolle eines Lieferanten des Handels gegen eine Handelsfusion?",
      "„Der neue Riese kann uns die Einkaufspreise diktieren.“",
      "„Ich finde dann weniger Läden in meiner Nähe.“",
      "„Die Steuereinnahmen sinken.“",
      "Lieferanten verlieren Ausweichmöglichkeiten. Man spricht von Nachfragemacht.",
    ],
    sort: {
      instruction: "Aus welcher Rolle stammt das Argument?",
      categories: ["Konsument", "Arbeitnehmer", "Unternehmer", "Staat"],
      cases: [
        ["„Nach dem Zusammenschluss braucht niemand zwei Buchhaltungen.“", 1, "Sorge um doppelt vorhandene Stellen."],
        ["„Nur mit dieser Größe bestehen wir gegen Anbieter aus Asien und Amerika.“", 2, "Größenvorteile im Wettbewerb."],
        ["„Mit zwei Mobilfunknetzen weniger wird mein Vertrag teurer.“", 0, "Weniger Anbieter, höhere Preise."],
        ["„Die Versorgung mit Medikamenten darf nicht von einer Firma abhängen.“", 3, "Verantwortung für die Allgemeinheit."],
      ],
    },
    tasks: [
      [
        "Bereite für eine Diskussion über ein Verbot von Preisabsprachen im Handwerk die Rolle eines Malermeisters vor, der Absprachen gut findet. Nenne sein Interesse, sein stärkstes Argument und eine Antwort darauf.",
        "Wovor hat er Angst?",
        "Was würde eine Kundin antworten?",
        "Interesse: ein sicheres Einkommen. Stärkstes Argument: Ohne gemeinsame Mindestpreise unterbieten sich alle, bis niemand mehr ausbilden oder gute Löhne zahlen kann. Antwort der Kundin: Absprachen lassen mich den Preis ohne bessere Leistung zahlen. Wer Qualität und Ausbildung bietet, kann damit werben. Schutz vor zu niedrigen Löhnen geben Tarifverträge und der Mindestlohn, nicht geheime Preislisten.",
        "Interesse und Argument passen zur Rolle.",
        "Das Argument ist fair und stark formuliert.",
        "Die Antwort geht auf das Argument ein.",
      ],
      [
        "Diskutiere, ob eine Ministererlaubnis für die Fusion zweier verlustreicher Krankenhausausrüster erteilt werden soll, die zusammen 70 % Marktanteil hätten, aber 4.000 Arbeitsplätze und die Versorgung in Krisen sichern. Nimm alle vier Rollen ein und fälle ein Urteil.",
        "Welches Gemeinwohl kann die Wettbewerbsbeschränkung aufwiegen?",
        "Welche Auflagen wären denkbar?",
        "Krankenhäuser als Nachfrager und letztlich die Versicherten fürchten höhere Preise, denn bei 70 % Anteil fehlen Alternativen. Die Unternehmen argumentieren, dass sie einzeln aufgeben müssten und dann nur ausländische Anbieter blieben. Beschäftigte hoffen auf den Erhalt ihrer Stellen, rechnen aber mit Abbau in der Verwaltung. Der Staat muss Wettbewerb und Krisenvorsorge abwägen; § 42 erlaubt eine Ausnahme nur, wenn ein überragendes Interesse der Allgemeinheit oder gesamtwirtschaftliche Vorteile überwiegen. Ich würde die Erlaubnis nur mit Auflagen erteilen: Preiskontrolle für fünf Jahre, Vorhalten einer Notreserve und Lizenzen für einen Konkurrenten. Ausschlaggebend ist für mich die Versorgungssicherheit, nicht die Zahl der Arbeitsplätze.",
        "Alle vier Rollen sind mit eigenen Interessen vertreten.",
        "Der Maßstab des § 42 ist berücksichtigt.",
        "Das Urteil nennt Gewichtung und Auflagen.",
      ],
    ],
    diagram: {
      title: "Eine Diskussion vorbereiten",
      layout: "flow",
      parts: [
        ["Interesse klären", "Was will meine Rolle?", "Preis, Job, Gewinn, Versorgung", "Schreibe einen Satz auf, der mit „Mir ist wichtig, dass …“ beginnt."],
        ["Argument belegen", "Behauptung + Beleg", "Zahl, Gesetz, Beispiel", "Ein starkes Argument stützt sich auf Nachprüfbares."],
        ["Gegenseite ernst nehmen", "stärkstes Gegenargument", "Antwort vorbereiten", "Wer das beste Gegenargument kennt, diskutiert fairer und überzeugender."],
      ],
    },
  }),

  /* ------------------------------------------------ LB 5 Umwelt */
  lesson({
    id: "um-konsum",
    stage: "um",
    title: "Nachhaltig konsumieren zwischen Preis und Umwelt",
    intro: "Das T-Shirt für 5 € ist billig. Nur steht ein Teil der Kosten nicht auf dem Etikett.",
    text: [
      "Nachhaltig ist eine Entwicklung, die heutige Bedürfnisse erfüllt, ohne künftigen Generationen ihre Möglichkeiten zu nehmen. Sie verbindet Ökologie, Wirtschaft und Soziales. Auch Lebensqualität ist mehr als Einkommen: Gesundheit, saubere Luft, Ruhe, Zeit und Sicherheit gehören dazu. Das BIP steigt dagegen auch, wenn Umweltschäden repariert werden müssen.",
      "Bei Kaufentscheidungen stehen ökologische und ökonomische Ziele oft in Spannung. Der niedrigste Preis ist nicht immer der günstigste: Bezieht man Nutzungsdauer, Energieverbrauch und Reparaturen ein, schneidet das haltbare Gerät häufig besser ab. Umweltkosten wie CO₂-Ausstoß oder Wasserverschmutzung tragen aber andere; solche externen Kosten fehlen im Preis. Als Konsumentin oder Konsument hast du mehrere Hebel: weniger und länger nutzen, reparieren, gebraucht kaufen, teilen, auf geprüfte Siegel achten. Deine Möglichkeiten hängen von Einkommen und Angebot ab. Deshalb ist Umweltschutz nicht nur Privatsache, sondern auch Aufgabe von Unternehmen und Politik.",
    ],
    example:
      "Waschmaschine A kostet 400 €, verbraucht Strom für 70 € im Jahr und hält 6 Jahre. Maschine B kostet 700 €, Strom 45 €, 12 Jahre. Kosten je Jahr: A 66,67 + 70 = 136,67 €, B 58,33 + 45 = 103,33 €. B ist ökologisch und langfristig auch ökonomisch besser, verlangt aber heute 300 € mehr.",
    takeaway:
      "Vergleiche Kosten über die ganze Nutzungsdauer und frage, welche Kosten nicht im Preis stehen. Nachhaltigkeit verbindet Umwelt, Wirtschaft und Soziales.",
    sources: ["uba", "uba-kosten", "siegelklarheit"],
    quiz: [
      "Welche Aussage beschreibt externe Kosten?",
      "Schäden durch Abgase, die nicht der Verursacher, sondern die Allgemeinheit trägt",
      "Versandkosten, die ein fremdes Unternehmen berechnet",
      "Kosten für importierte Rohstoffe",
      "Externe Kosten entstehen Dritten und fehlen im Marktpreis. Deshalb wird von umweltschädlichen Gütern zu viel verbraucht.",
    ],
    sort: {
      instruction: "Welche Dimension der Nachhaltigkeit steht im Vordergrund?",
      categories: ["Ökologisch", "Ökonomisch", "Sozial"],
      cases: [
        ["Die Näherinnen erhalten existenzsichernde Löhne.", 2, "Es geht um Arbeitsbedingungen."],
        ["Das Gerät amortisiert seinen Mehrpreis in vier Jahren.", 1, "Es geht um Kosten über die Zeit."],
        ["Die Verpackung besteht aus nachwachsendem Material.", 0, "Es geht um Ressourcen."],
        ["Die Firma ist solide finanziert und liefert in zehn Jahren noch Ersatzteile.", 1, "Wirtschaftliche Tragfähigkeit."],
        ["Ein See wird nach der Produktion nicht mehr belastet.", 0, "Es geht um Ökosysteme."],
      ],
    },
    tasks: [
      [
        "Vergleiche für ein Produkt, das du demnächst brauchst, zwei Angebote nach Preis, Nutzungsdauer und Umweltwirkung und entscheide.",
        "Rechne die Kosten je Jahr aus.",
        "Welche Information fehlt dir noch?",
        "Ich brauche einen Rucksack. Modell A kostet 30 € und hält erfahrungsgemäß zwei Jahre, also 15 € je Jahr. Modell B kostet 90 €, hat fünf Jahre Garantie und einen Reparaturservice, also höchstens 18 € je Jahr. B ist etwas teurer, spart aber Material, weil ich in fünf Jahren nur einen statt drei Rucksäcke brauche. Ich entscheide mich für B, am liebsten gebraucht. Mir fehlt noch eine Angabe, woher der Stoff kommt.",
        "Kosten je Nutzungsjahr sind verglichen.",
        "Die Umweltwirkung ist einbezogen.",
        "Die Entscheidung ist begründet, offene Punkte sind genannt.",
      ],
      [
        "„Klimaschutz ist Sache der Verbraucher, sie entscheiden an der Kasse.“ Nimm Stellung.",
        "Welche Informationen und Alternativen haben Verbraucher?",
        "Wer setzt den Rahmen?",
        "Verbraucher beeinflussen durch ihre Nachfrage, was hergestellt wird; viele kleine Entscheidungen wirken zusammen. Sie stoßen aber an Grenzen: Der Preis zeigt die Umweltkosten nicht, Lieferketten sind undurchsichtig, und wer wenig verdient, kann teure Alternativen kaum bezahlen. Außerdem hängt viel von Dingen ab, die niemand an der Kasse entscheidet, zum Beispiel Stromnetz oder Bahnverkehr. Unternehmen gestalten Produkte, der Staat setzt Regeln und Preise. Ich stimme deshalb nur teilweise zu: Verantwortung tragen alle drei, der größte Hebel liegt beim politischen Rahmen.",
        "Einfluss und Grenzen der Verbraucher sind dargestellt.",
        "Unternehmen und Staat sind einbezogen.",
        "Die Stellungnahme ist differenziert.",
      ],
    ],
    diagram: {
      title: "Was kostet die Waschmaschine je Jahr?",
      layout: "bars",
      weights: [100, 76, 24],
      parts: [
        ["Maschine A", "136,67 €", "400 € Kaufpreis, 6 Jahre", "Billig im Laden, teuer im Betrieb."],
        ["Maschine B", "103,33 €", "700 € Kaufpreis, 12 Jahre", "Teurer im Laden, aber sparsam und haltbar."],
        ["Ersparnis mit B", "33,33 € je Jahr", "dazu weniger Schrott", "Das bessere Angebot verlangt heute 300 € mehr. Nicht jeder Haushalt hat sie."],
      ],
    },
  }),
  lesson({
    id: "um-instrumente",
    stage: "um",
    title: "Prinzipien und Instrumente der Umweltpolitik",
    intro: "Verbieten, verteuern oder handeln lassen: Wie bringt man eine ganze Wirtschaft dazu, weniger CO₂ auszustoßen?",
    text: [
      "Drei Prinzipien leiten die Umweltpolitik. Verursacherprinzip: Wer Schäden verursacht, trägt die Kosten. Vorsorgeprinzip: Schäden sollen gar nicht erst entstehen, auch wenn noch nicht jede Wirkung bewiesen ist. Gemeinlastprinzip: Die Allgemeinheit zahlt, wenn Verursacher nicht feststellbar oder zahlungsunfähig sind oder schnell gehandelt werden muss, etwa bei Altlasten.",
      "Daraus folgen Instrumente. Auflagen (Gebote, Verbote, Grenzwerte) wirken sicher und schnell, behandeln aber alle gleich, egal wie teuer die Vermeidung für den Einzelnen ist, und bieten keinen Anreiz, mehr zu tun als verlangt. Umweltabgaben wie eine CO₂-Steuer verteuern Schäden; jeder vermeidet, solange das billiger ist als die Abgabe. Die erreichte Menge ist aber ungewiss. Beim Zertifikatehandel legt der Staat die Gesamtmenge fest und verteilt oder versteigert Rechte; ihr Preis bildet sich am Markt. Vermieden wird dort, wo es am wenigsten kostet. Der EU-Emissionshandel arbeitet seit 2005 so. Daneben gibt es Subventionen, Information und Selbstverpflichtungen. Höhere CO₂-Preise belasten Haushalte mit kleinem Einkommen stärker, deshalb wird ein sozialer Ausgleich diskutiert, zum Beispiel eine Rückzahlung je Kopf.",
    ],
    example:
      "Zwei Betriebe müssen zusammen 100 t einsparen. Die Grenzvermeidungskosten betragen 1·x₁ und 4·x₂ € je Tonne. Auflage (je 50 t): 1.250 + 5.000 = 6.250 €. Handel: Betrieb 1 vermeidet 80 t, Betrieb 2 nur 20 t, beide bei 80 €/t. Kosten 3.200 + 800 = 4.000 €. Dieselbe Umweltwirkung kostet 36 % weniger.",
    takeaway:
      "Auflage: feste Vorgabe, wenig Anreiz. Steuer: fester Preis, ungewisse Menge. Zertifikate: feste Menge, Preis am Markt. Zertifikate und Steuern erreichen ein Ziel kostengünstiger als gleiche Auflagen für alle.",
    sources: ["uba", "dehst", "eu-ets"],
    quiz: [
      "Was legt der Staat beim Zertifikatehandel fest?",
      "Die Gesamtmenge der Emissionen",
      "Den Preis je Tonne",
      "Die Menge jedes einzelnen Betriebs",
      "Die Menge ist begrenzt, der Preis ergibt sich aus Angebot und Nachfrage. Bei einer CO₂-Steuer ist es umgekehrt.",
    ],
    sort: {
      instruction: "Welches Instrument wird eingesetzt?",
      categories: ["Auflage", "Umweltabgabe", "Zertifikatehandel", "Subvention"],
      cases: [
        ["Grenzwert für Stickoxide in Kraftwerken", 0, "Eine verbindliche Vorgabe."],
        ["Abgabe je Tonne eingeleiteter Schadstoffe in Gewässer", 1, "Verschmutzung bekommt einen festen Preis."],
        ["Zementwerke kaufen Emissionsrechte an einer Börse.", 2, "Der Preis bildet sich am Markt."],
        ["Zuschuss für den Einbau einer Wärmepumpe", 3, "Umweltfreundliches Verhalten wird belohnt."],
        ["Verbot von Quecksilber in Batterien", 0, "Ein gesetzliches Verbot."],
      ],
    },
    tasks: [
      [
        "Ordne den drei Prinzipien je ein aktuelles oder selbst gewähltes Beispiel zu und begründe die Zuordnung.",
        "Wer zahlt, und wann wird gehandelt?",
        "Gibt es Fälle, in denen mehrere Prinzipien passen?",
        "Verursacherprinzip: Ein Betrieb, der Öl in einen Bach geleitet hat, bezahlt die Reinigung. Vorsorgeprinzip: Ein Stoff wird verboten, weil Studien auf Gefahren hindeuten, obwohl der letzte Beweis fehlt. Gemeinlastprinzip: Die Stadt saniert mit Steuergeld den Boden einer Fabrik, deren Firma seit 50 Jahren nicht mehr besteht. Beim Hochwasserschutz passen zwei: Er beugt vor und wird von allen bezahlt.",
        "Alle drei Prinzipien sind richtig belegt.",
        "Die Zuordnung ist begründet.",
        "Eine Überschneidung ist erkannt.",
      ],
      [
        "Vergleiche Auflage, Steuer und Zertifikate für das Ziel, den CO₂-Ausstoß der Industrie zu halbieren. Zeige eine Alternative oder Ergänzung und entscheide dich.",
        "Wie sicher wird das Ziel erreicht, und was kostet es?",
        "Was passiert mit Betrieben im internationalen Wettbewerb?",
        "Zertifikate treffen die Menge genau und sparen dort, wo es billig ist. Nachteil ist der schwankende Preis, der Investitionen unsicher macht. Eine Steuer ist planbar, aber niemand weiß vorher, ob sie zur Halbierung reicht. Auflagen wirken sicher, sind aber teuer, weil sie Unterschiede zwischen Betrieben nicht beachten. Ich wähle Zertifikate mit sinkender Obergrenze und einem Mindestpreis, der Planung erleichtert. Ergänzend braucht es einen Ausgleich an der Grenze, damit die Produktion nicht in Länder ohne CO₂-Preis abwandert, und Forschungsförderung für Stahl und Zement. Verbote bleiben für besonders gefährliche Stoffe sinnvoll.",
        "Drei Instrumente sind nach Zielsicherheit und Kosten verglichen.",
        "Das Problem der Abwanderung ist berücksichtigt.",
        "Die Entscheidung enthält eine Ergänzung.",
      ],
    ],
    diagram: {
      title: "Was ist fest, was ergibt sich?",
      layout: "cards",
      parts: [
        ["Auflage", "Verhalten fest", "Grenzwert, Verbot", "Schnell und sicher, aber ohne Rücksicht auf unterschiedliche Kosten."],
        ["Steuer", "Preis fest", "Menge ergibt sich", "Jeder vermeidet, solange das weniger kostet als die Abgabe."],
        ["Zertifikate", "Menge fest", "Preis ergibt sich", "Die Obergrenze sichert das Ziel, der Handel senkt die Kosten."],
      ],
    },
    lab: "emission",
    practice: "emission",
  }),
  lesson({
    id: "um-international",
    stage: "um",
    title: "Internationale Umweltabkommen",
    intro: "CO₂ kennt keine Grenzen. Warum fällt gemeinsames Handeln trotzdem so schwer?",
    text: [
      "Klimaschutz ist ein globales öffentliches Gut: Von weniger CO₂ profitieren alle, auch wer nichts beiträgt. Jeder Staat hat deshalb einen Anreiz, andere vorangehen zu lassen (Trittbrettfahrer). Handeln alle so, verlieren alle. Darum braucht es Vereinbarungen. Grundlage ist die Klimarahmenkonvention der Vereinten Nationen von 1992. Das Kyoto-Protokoll von 1997 legte erstmals verbindliche Minderungsziele fest, aber nur für Industrieländer. Im Pariser Abkommen von 2015 verpflichteten sich fast alle Staaten, die Erderwärmung deutlich unter 2 °C zu halten und Anstrengungen für 1,5 °C zu unternehmen. Jeder Staat legt seine Beiträge selbst fest und soll sie alle fünf Jahre verschärfen.",
      "Die Schwäche liegt in der Durchsetzung: Es gibt Berichte und öffentlichen Druck, aber keine Strafe für verfehlte Ziele, und Staaten können austreten. Strittig ist die Gerechtigkeit. Industrieländer haben historisch den größten Teil des CO₂ ausgestoßen; viele ärmere Länder leiden am stärksten und wollen sich noch entwickeln. Deshalb geht es auf den jährlichen Klimakonferenzen (COP) auch um Geld für Anpassung und Schäden. Dass Abkommen wirken können, zeigt das Montrealer Protokoll von 1987: Es drängte Stoffe, die die Ozonschicht zerstören, weltweit stark zurück, mit klaren Fristen, Hilfen für ärmere Länder und möglichen Handelsbeschränkungen.",
    ],
    example:
      "Zwei Staaten entscheiden über Klimaschutz. Schützen beide, gewinnt jeder 4 Punkte. Schützt nur einer, hat er 1 Punkt, der andere als Trittbrettfahrer 5. Schützt keiner, bekommen beide 2. Für sich betrachtet ist Nichtstun immer besser (5 statt 4, 2 statt 1). Zusammen landen beide bei 2 statt 4 Punkten. Ein Abkommen mit Kontrolle kann das ändern.",
    takeaway:
      "Ohne Vereinbarung lohnt sich Trittbrettfahren, obwohl gemeinsames Handeln für alle besser wäre. Abkommen wirken, wenn Ziele klar, Beiträge gerecht verteilt und Einhaltung überprüfbar sind.",
    sources: ["unfccc-paris", "un-ozon", "bmukn", "uba"],
    quiz: [
      "Worin unterscheidet sich das Pariser Abkommen vom Kyoto-Protokoll?",
      "Alle Vertragsstaaten legen eigene Beiträge fest, nicht nur Industrieländer haben Ziele.",
      "Es enthält Geldstrafen für verfehlte Ziele.",
      "Es gilt nur in der Europäischen Union.",
      "Paris setzt auf selbst bestimmte nationale Beiträge aller Staaten und regelmäßige Verschärfung. Strafen sieht es nicht vor.",
    ],
    sort: {
      instruction: "Fördert oder erschwert der Umstand die Einhaltung eines Umweltabkommens?",
      categories: ["Fördert", "Erschwert"],
      cases: [
        ["Satelliten messen Emissionen öffentlich nachprüfbar.", 0, "Verstöße werden sichtbar."],
        ["Ein großer Staat tritt aus dem Abkommen aus.", 1, "Andere fragen, warum sie sich noch anstrengen sollen."],
        ["Reiche Länder finanzieren Solaranlagen in ärmeren.", 0, "Die Lasten werden gerechter verteilt."],
        ["Nutzen entsteht in Jahrzehnten, Kosten fallen heute an.", 1, "Regierungen denken oft bis zur nächsten Wahl."],
        ["Für einen schädlichen Stoff gibt es günstigen Ersatz.", 0, "So war es beim Schutz der Ozonschicht."],
      ],
    },
    tasks: [
      [
        "Erkläre das Trittbrettfahrerproblem zuerst an einem Beispiel aus dem Alltag und übertrage es dann auf den Klimaschutz.",
        "Wo profitiert jemand, ohne mitzumachen?",
        "Was passiert, wenn alle so denken?",
        "In einer Wohngemeinschaft nutzen alle die saubere Küche, aber einer putzt nie. Er hat den Vorteil ohne Arbeit. Denken alle so, ist die Küche schmutzig, und niemand ist zufrieden. Beim Klima ist es ähnlich: Spart ein Staat CO₂, trägt er die Kosten, der Nutzen verteilt sich auf die ganze Welt. Wer nichts tut, profitiert trotzdem. Deshalb brauchen beide eine Vereinbarung: einen Putzplan oder ein Abkommen mit Kontrolle.",
        "Das Alltagsbeispiel passt.",
        "Kosten und Nutzen sind richtig verteilt.",
        "Die Lösung durch Regeln ist genannt.",
      ],
      [
        "Beurteile, ob internationale Klimaabkommen ohne Strafen sinnvoll sind.",
        "Was können sie leisten, was nicht?",
        "Welche Wege zur Durchsetzung gibt es neben Strafen?",
        "Ohne Strafen fehlt ein starkes Druckmittel, und Staaten können Ziele verfehlen oder austreten. Trotzdem sind die Abkommen sinnvoll: Sie geben ein gemeinsames Ziel vor, schaffen vergleichbare Berichte und öffentlichen Druck. Unternehmen richten Investitionen danach aus, und Gerichte und Parlamente berufen sich darauf. Strenge Strafen hätten vermutlich viele Staaten vom Beitritt abgehalten. Wirksamer werden sie durch Geld für ärmere Länder, gemeinsame CO₂-Preise und Vorteile für Mitglieder im Handel. Ich halte sie für notwendig, aber nicht ausreichend; ohne nationale Gesetze bleiben sie ein Versprechen.",
        "Schwächen und Leistungen sind abgewogen.",
        "Alternativen zu Strafen sind genannt.",
        "Das Urteil verbindet internationale und nationale Ebene.",
      ],
    ],
    diagram: {
      title: "Drei wichtige Schritte",
      layout: "flow",
      parts: [
        ["Montreal 1987", "Schutz der Ozonschicht", "klare Fristen, Ersatzstoffe", "Ein Beispiel dafür, dass weltweite Abkommen gelingen können."],
        ["Kyoto 1997", "Ziele für Industrieländer", "verbindlich, aber lückenhaft", "Große Emittenten fehlten oder stiegen aus."],
        ["Paris 2015", "Beiträge fast aller Staaten", "alle fünf Jahre schärfer", "Breite Beteiligung, aber keine Strafen bei verfehlten Zielen."],
      ],
    },
  }),

  /* ------------------------------------------------ LB 6 Entwicklung */
  lesson({
    id: "ep-entwicklungsstand",
    stage: "ep",
    title: "Entwicklungsstand messen und Ursachen verstehen",
    intro: "Zwei Länder, gleiches Einkommen je Kopf. In einem werden die Menschen 15 Jahre älter. Was misst Entwicklung?",
    text: [
      "Das Bruttonationaleinkommen je Kopf ist ein einfacher Indikator, sagt aber nichts über Verteilung, Gesundheit oder Bildung. Der Human Development Index (HDI) der Vereinten Nationen verbindet drei Dimensionen: Lebenserwartung, Bildung (bisherige und erwartete Schuljahre) und Einkommen nach Kaufkraft. Jede wird auf eine Zahl zwischen 0 und 1 umgerechnet, dann bildet man das geometrische Mittel. Ab 0,800 gilt die Entwicklung als sehr hoch, unter 0,550 als niedrig. Weitere Indikatoren sind Kindersterblichkeit, Zugang zu sauberem Wasser, Alphabetisierung, der Gini-Koeffizient und der Anteil extrem armer Menschen.",
      "Unterentwicklung hat selten nur eine Ursache. Innere Faktoren: Krieg und Korruption, schwache Institutionen, fehlende Bildung, ungünstiges Klima, schnelles Bevölkerungswachstum, Abhängigkeit von wenigen Rohstoffen. Äußere Faktoren: Folgen der Kolonialzeit, ungünstige Handelsregeln, Verschuldung in Fremdwährung, Folgen des Klimawandels. Oft entstehen Teufelskreise: Armut führt zu wenig Bildung, wenig Bildung zu geringer Produktivität, diese wieder zu Armut. Bessere Lebensverhältnisse sind ein Gebot der Menschlichkeit und liegen zugleich im Interesse aller: Sie fördern Frieden, Gesundheit, Klimaschutz und Handel.",
    ],
    example:
      "Land A: Teilindizes 0,90 (Gesundheit), 0,80 (Bildung), 0,85 (Einkommen), HDI = ³√0,612 = 0,849. Land B: 0,70, 0,40, 0,85, HDI = ³√0,238 = 0,620. Das Einkommen ist gleich, die Lebenschancen sind es nicht.",
    takeaway:
      "Der HDI verbindet Gesundheit, Bildung und Einkommen als geometrisches Mittel. Verteilung, Freiheit und Umwelt erfasst er nicht. Ursachen von Unterentwicklung wirken als Teufelskreise zusammen.",
    sources: ["undp-hdi", "bmz", "weltbank"],
    quiz: [
      "Was zeigt der HDI nicht?",
      "Wie ungleich das Einkommen im Land verteilt ist",
      "Wie lange Menschen im Schnitt leben",
      "Wie viele Schuljahre Kinder erwarten können",
      "Der HDI arbeitet mit Durchschnittswerten. Für die Verteilung braucht man etwa den Gini-Koeffizienten oder den um Ungleichheit angepassten HDI.",
    ],
    sort: {
      instruction: "Innerer oder äußerer Bestimmungsfaktor der Unterentwicklung?",
      categories: ["Innerer Faktor", "Äußerer Faktor"],
      cases: [
        ["Die Regierung leitet Steuergeld auf private Konten um.", 0, "Korruption im Land selbst."],
        ["Grenzen wurden von Kolonialmächten ohne Rücksicht auf die Bewohner gezogen.", 1, "Ein Erbe, das bis heute Konflikte fördert."],
        ["Industrieländer erheben hohe Zölle auf verarbeitete Waren.", 1, "Eine ungünstige Handelsregel."],
        ["Nur wenige Mädchen besuchen eine weiterführende Schule.", 0, "Bildungsmöglichkeiten im Land."],
        ["Der Dollarkurs steigt, und Auslandsschulden werden teurer.", 1, "Abhängigkeit von fremder Währung."],
      ],
    },
    tasks: [
      [
        "Beschreibe einen Teufelskreis der Armut mit mindestens vier Stationen und zeige, an welcher Stelle man ihn durchbrechen kann.",
        "Beginne mit niedrigem Einkommen.",
        "Welche Maßnahme wirkt auf mehrere Stationen?",
        "Eine Familie hat wenig Einkommen und kann sich kaum gesunde Ernährung leisten. Die Kinder sind oft krank und fehlen in der Schule. Ohne Abschluss finden sie später nur schlecht bezahlte Arbeit. So haben auch sie wenig Einkommen, der Kreis schließt sich. Kostenlose Schulmahlzeiten können ihn durchbrechen: Sie verbessern die Gesundheit und geben zugleich einen Anreiz zum Schulbesuch.",
        "Vier Stationen sind ursächlich verbunden.",
        "Der Kreis schließt sich.",
        "Der Ansatzpunkt ist begründet.",
      ],
      [
        "Zwei Modellländer haben je 8.000 KKP-$ Einkommen. Land X: Lebenserwartung 74, Schuljahre 9, Gini 0,32. Land Y: Lebenserwartung 61, Schuljahre 5, Gini 0,58. Vergleiche die Entwicklung und begründe, warum Hilfe für Y notwendig ist.",
        "Was verrät der Gini-Koeffizient zusätzlich?",
        "Welche Ansatzpunkte ergeben sich?",
        "Beim Einkommen sind beide gleich, doch in X leben die Menschen 13 Jahre länger, gehen fast doppelt so lange zur Schule, und das Einkommen ist gleichmäßiger verteilt. In Y zeigt der hohe Gini-Wert, dass ein großer Teil bei wenigen landet; der Durchschnitt täuscht über die Armut vieler hinweg. Vermutlich fehlt es an Schulen, Gesundheitsversorgung und fairen Institutionen. Hilfe ist nötig, weil Kinder dort geringere Lebenschancen haben und weil Armut Konflikte und Flucht fördert. Sie sollte bei Grundbildung, Gesundheit und der Bekämpfung von Korruption ansetzen, nicht nur Geld an die Regierung überweisen.",
        "Alle Indikatoren sind ausgewertet.",
        "Die Grenze des Durchschnittseinkommens ist erkannt.",
        "Die Notwendigkeit ist ethisch und sachlich begründet.",
      ],
    ],
    diagram: {
      title: "Gleiches Einkommen, andere Entwicklung",
      layout: "bars",
      weights: [85, 62, 85],
      parts: [
        ["HDI Land A", "0,849", "0,90 · 0,80 · 0,85", "Gesundheit und Bildung halten mit dem Einkommen Schritt."],
        ["HDI Land B", "0,620", "0,70 · 0,40 · 0,85", "Die schwache Bildung zieht das geometrische Mittel stark nach unten."],
        ["Einkommensindex", "0,85", "in beiden gleich", "Wer nur das Einkommen betrachtet, sieht keinen Unterschied."],
      ],
    },
    lab: "hdi",
    practice: "hdi",
  }),
  lesson({
    id: "ep-massnahmen",
    stage: "ep",
    title: "Entwicklungspolitik: Ziele, Träger, Wirksamkeit",
    intro: "Ein neuer Brunnen, zwei Jahre später ist die Pumpe kaputt. Was macht Hilfe nachhaltig?",
    text: [
      "Ziele und Motive der Entwicklungspolitik sind vielfältig: Armut bekämpfen, Frieden sichern, natürliche Ressourcen bewahren, Menschenrechte stärken, aber auch eigene wirtschaftliche und politische Interessen verfolgen. Rahmen sind die 17 Ziele für nachhaltige Entwicklung der Vereinten Nationen (Agenda 2030). Die Vereinten Nationen nennen als Richtwert, dass Industrieländer 0,7 % ihres Bruttonationaleinkommens für öffentliche Entwicklungszusammenarbeit (ODA) ausgeben. Träger in Deutschland sind das Bundesministerium für wirtschaftliche Zusammenarbeit und Entwicklung (BMZ), in dessen Auftrag etwa die GIZ (Beratung) und die KfW (Finanzierung) arbeiten, dazu Länder und Gemeinden. International wirken EU, Weltbank und UN-Organisationen, privat Kirchen, Stiftungen und Nichtregierungsorganisationen.",
      "Maßnahmen reichen von Nothilfe nach Katastrophen über Infrastruktur, Bildung und Beratung bis zu Krediten, Schuldenerlass und Kleinstkrediten. Ob sie wirken, prüfst du mit Fragen: Entspricht das Projekt dem Bedarf der Menschen vor Ort, und haben sie mitentschieden? Erreicht es sein Ziel zu vertretbaren Kosten? Bleibt die Wirkung, wenn das Geld endet, weil es Ausbildung, Ersatzteile und Einnahmen gibt? Schadet es heimischen Betrieben, zum Beispiel durch kostenlose Waren? Hilfe zur Selbsthilfe macht sich langfristig überflüssig.",
    ],
    example:
      "Brunnenprojekt, 40.000 €. Variante 1: Eine ausländische Firma baut fünf Brunnen, nach zwei Jahren laufen noch zwei. Variante 2: vier Brunnen, dazu zwei ausgebildete Mechanikerinnen, ein Wasserkomitee und eine kleine Gebühr für Ersatzteile; nach fünf Jahren laufen alle vier. Weniger gebaut, mehr erreicht.",
    takeaway:
      "Gute Entwicklungszusammenarbeit beteiligt die Menschen vor Ort, prüft ihre Wirkung und wirkt weiter, wenn das Geld endet. Nothilfe rettet Leben, ersetzt aber keine Strukturen.",
    sources: ["bmz", "giz", "un-sdg"],
    quiz: [
      "Was spricht am stärksten für die Nachhaltigkeit eines Projekts?",
      "Örtliche Fachkräfte können es ohne fremdes Geld weiterführen.",
      "Es wurde schnell fertiggestellt.",
      "Es war besonders teuer.",
      "Nachhaltig ist ein Projekt, wenn seine Wirkung nach dem Ende der Förderung anhält.",
    ],
    sort: {
      instruction: "Welcher Träger handelt?",
      categories: ["Staatlich (bilateral)", "Multilateral", "Nichtstaatlich"],
      cases: [
        ["Die GIZ berät im Auftrag des BMZ eine Berufsschule.", 0, "Zusammenarbeit zwischen zwei Staaten."],
        ["Die Weltbank vergibt einen Kredit für eine Bahnstrecke.", 1, "Viele Staaten tragen die Organisation gemeinsam."],
        ["Ein kirchliches Hilfswerk unterstützt Kleinbauern.", 2, "Getragen von Spenden und Kirchen."],
        ["Das Welternährungsprogramm verteilt nach einer Dürre Lebensmittel.", 1, "Eine Organisation der Vereinten Nationen."],
      ],
    },
    tasks: [
      [
        "Erkläre am Beispiel gespendeter Altkleider, wie gut gemeinte Hilfe schaden kann, und schlage etwas Besseres vor.",
        "Was geschieht mit örtlichen Näherinnen und Händlern?",
        "Wann sind Kleiderspenden trotzdem richtig?",
        "Kommen große Mengen billiger Altkleider auf einen Markt, können örtliche Schneidereien und Textilbetriebe beim Preis nicht mithalten. Arbeitsplätze und Können gehen verloren, das Land bleibt von Importen abhängig. Zugleich leben Händler vom Verkauf, die Wirkung ist also nicht nur schlecht. Nach einer Flut sind Kleiderspenden sofort nötig. Für die lange Sicht wäre es besser, Ausbildung und Nähmaschinen zu fördern und Schuluniformen vor Ort nähen zu lassen.",
        "Die schädliche Wirkung ist erklärt.",
        "Eine Ausnahme oder Gegenseite ist genannt.",
        "Der Vorschlag stärkt örtliche Strukturen.",
      ],
      [
        "Ein Programm vergibt Kleinstkredite an Frauen für eigene Geschäfte. Beurteile kritisch die Effektivität und Nachhaltigkeit und nenne, welche Belege du verlangst.",
        "Was geschieht, wenn das Geschäft scheitert?",
        "Wie trennt man die Wirkung des Kredits von anderen Einflüssen?",
        "Kleinstkredite geben Menschen Zugang zu Geld, die keine Bank bedient. Rückzahlungen machen das Programm finanziell tragfähig, und Frauen gewinnen Selbstständigkeit. Risiken sind hohe Zinsen, Überschuldung durch mehrere Kredite und die Gefahr, dass das Geld für Konsum genutzt wird oder Verwandte darüber bestimmen. Ich verlange Daten über Einkommen und Schulden vor und nach dem Kredit, einen Vergleich mit ähnlichen Frauen ohne Kredit und eine Nachprüfung nach einigen Jahren. Ohne Beratung, Versicherung und Absatzmärkte halte ich die Wirkung für begrenzt; als Baustein eines größeren Programms kann sie nachhaltig sein.",
        "Chancen und Risiken sind abgewogen.",
        "Eine Vergleichsgruppe oder Langzeitprüfung wird verlangt.",
        "Nachhaltigkeit ist ausdrücklich beurteilt.",
      ],
    ],
    diagram: {
      title: "Wirkt es auch morgen noch?",
      layout: "cycle",
      parts: [
        ["Bedarf klären", "mit den Menschen vor Ort", "Beteiligung", "Wer das Projekt später trägt, muss von Anfang an mitentscheiden."],
        ["Umsetzen und befähigen", "Ausbildung, Ersatzteile", "Hilfe zur Selbsthilfe", "Technik allein genügt nicht. Es braucht Wissen und Einnahmen für den Betrieb."],
        ["Wirkung prüfen", "nach Jahren, nicht nach Wochen", "Evaluation", "Erkenntnisse fließen in das nächste Projekt ein, auch wenn sie unangenehm sind."],
      ],
    },
  }),
  lesson({
    id: "ep-welthandel",
    stage: "ep",
    title: "Welthandel und Verantwortung",
    intro: "In deiner Schokolade steckt Kakao aus Westafrika. Wer verdient an der Tafel, und warum?",
    text: [
      "Handel kann Entwicklung fördern: Er bringt Devisen, Arbeitsplätze und Technik. Viele ärmere Länder exportieren aber vor allem wenige Rohstoffe. Solche Monokulturen machen sie von schwankenden Weltmarktpreisen abhängig, laugen Böden aus und lassen wenig Wertschöpfung im Land. Die Terms of Trade zeigen das Austauschverhältnis: Exportpreisindex durch Importpreisindex mal 100. Sinken sie, muss das Land für dieselbe Maschine mehr Kakao liefern.",
      "Regeln der Industrieländer können das verschärfen. Sind Zölle auf verarbeitete Waren höher als auf Rohstoffe (Zolleskalation), lohnt sich der Aufbau eigener Fabriken weniger. Hohe Produktstandards wirken wie Handelshemmnisse, wenn Nachweise teuer sind. Subventionierte Überschüsse aus der EU, etwa Milchpulver oder Geflügelteile, können heimische Bauern verdrängen. Die EU zahlt heute zwar keine Ausfuhrerstattungen mehr, stützt ihre Betriebe aber weiterhin mit Direktzahlungen. Zugleich gewährt sie den am wenigsten entwickelten Ländern für fast alle Waren zollfreien Zugang. Deutschland ist stark in den Welthandel eingebunden und trägt Verantwortung: Staat (Handelsregeln, Sorgfaltspflichten in Lieferketten), Unternehmen (faire Verträge, Kontrollen) und Verbraucher (fairer Handel). Für die Diskussion im Unterricht brauchst du aktuelle Daten; die Quellen unten führen dorthin.",
    ],
    example:
      "Basisjahr: Eine Maschine kostet 60.000 $, eine Tonne Kakao bringt 2.500 $, also 24 t je Maschine. Später: Maschine 66.000 $, Kakao 2.000 $. Terms of Trade = 80 / 110 · 100 = 72,73. Für dieselbe Maschine sind nun 33 t Kakao nötig, 37,5 % mehr.",
    takeaway:
      "Terms of Trade = Exportpreisindex / Importpreisindex · 100. Unter 100 hat sich das Austauschverhältnis gegenüber dem Basisjahr verschlechtert. Rohstoffabhängigkeit, Zolleskalation und subventionierte Konkurrenz erschweren Entwicklung.",
    sources: ["wto", "bmz", "destatis-aussen", "eu-handel"],
    quiz: [
      "Die Terms of Trade eines Landes sinken von 100 auf 80. Was bedeutet das?",
      "Ein Export kauft nur noch 80 % der Importe des Basisjahrs.",
      "Das Land exportiert 20 % weniger Güter.",
      "Das Land hat ein Handelsbilanzdefizit von 20 %.",
      "Terms of Trade vergleichen Preise, nicht Mengen. Über die Handelsbilanz sagen sie allein nichts aus.",
    ],
    sort: {
      instruction: "Welche Auswirkung des Welthandels wird beschrieben?",
      categories: ["Chance", "Monokultur und Preisrisiko", "Protektionismus", "Verdrängung durch Überschüsse"],
      cases: [
        ["Ein Land verarbeitet Cashewkerne selbst und schafft 3.000 Stellen.", 0, "Mehr Wertschöpfung bleibt im Land."],
        ["Bricht der Kaffeepreis ein, fehlt dem Staat ein Drittel der Einnahmen.", 1, "Abhängigkeit von einem Produkt."],
        ["Geröstete Bohnen werden höher verzollt als rohe.", 2, "Zolleskalation schützt Betriebe im Importland."],
        ["Billige Tomatenkonserven aus der EU verdrängen örtliche Bauern.", 3, "Subventionierte Konkurrenz."],
      ],
    },
    tasks: [
      [
        "Erkläre, warum ein Land mit nur einem Exportgut besonders verletzlich ist, und nenne zwei Wege, die Abhängigkeit zu verringern.",
        "Was kann mit Preis, Ernte oder Nachfrage passieren?",
        "Wie entsteht mehr Wertschöpfung?",
        "Fällt der Weltmarktpreis, zerstört eine Krankheit die Ernte oder ändert sich der Geschmack der Kundschaft, verliert das Land auf einen Schlag den größten Teil seiner Devisen. Dann fehlt Geld für Medikamente oder Maschinen. Erstens kann es weitere Produkte anbauen oder herstellen (Diversifizierung). Zweitens kann es den Rohstoff selbst verarbeiten, also Schokolade statt Kakao verkaufen. Dafür braucht es Investitionen, Fachkräfte und Zugang zu Märkten ohne hohe Zölle.",
        "Mindestens zwei Risiken sind genannt.",
        "Zwei Wege sind erläutert.",
        "Voraussetzungen sind berücksichtigt.",
      ],
      [
        "Diskutiere, ob Deutschland Unternehmen gesetzlich verpflichten sollte, Menschenrechte in ihrer gesamten Lieferkette zu prüfen. Beziehe Verbraucher, Unternehmen, Beschäftigte im Herkunftsland und Staat ein und stütze dich auf recherchierte Daten.",
        "Recherchiere den aktuellen Stand der Gesetze in Deutschland und der EU.",
        "Was passiert, wenn sich Firmen aus schwierigen Ländern zurückziehen?",
        "Für eine Pflicht spricht, dass freiwillige Zusagen oft nicht genügen und ehrliche Firmen sonst Nachteile haben. Beschäftigte im Herkunftsland erhalten eher Schutz vor Kinder- und Zwangsarbeit, Verbraucher mehr Sicherheit. Unternehmen verweisen auf Kosten und Bürokratie; kleine Zulieferer können Nachweise schwer erbringen. Ziehen sich Firmen aus armen Ländern zurück, verlieren dort Menschen ihr Einkommen. Deshalb sollte das Gesetz verlangen, Missstände zu beheben statt sofort abzubrechen, und große Unternehmen stärker in die Pflicht nehmen als kleine. Weil sich die Rechtslage in Deutschland und der EU mehrfach geändert hat, gebe ich den Stand und die Quelle meiner Recherche an. Ich befürworte eine europäische Regel, damit für alle Anbieter dieselben Bedingungen gelten.",
        "Vier Perspektiven sind berücksichtigt.",
        "Mögliche unerwünschte Folgen sind bedacht.",
        "Stand und Quelle der Daten sind angegeben.",
      ],
    ],
    diagram: {
      title: "Wie viel Kakao kostet eine Maschine?",
      layout: "bars",
      weights: [73, 100, 27],
      parts: [
        ["Basisjahr", "24 t", "60.000 $ / 2.500 $", "Terms of Trade = 100."],
        ["Später", "33 t", "66.000 $ / 2.000 $", "Der Kakaopreis ist gefallen, der Maschinenpreis gestiegen. Terms of Trade = 72,73."],
        ["Zusätzliche Arbeit", "9 t", "+ 37,5 %", "So viel mehr muss geerntet und verkauft werden, um dasselbe zu kaufen."],
      ],
    },
    lab: "handel",
    practice: "handel",
  }),
];
