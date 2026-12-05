import { classify, lesson, timeline } from "./helpers";

export const REVOLUTION = [
  lesson(1, {
    id: "politische-werbung", title: "Politische Plakate im Vergleich", period: "1951 und 1957",
    intro: "Welche Erwartungen wecken Bilder und Schlagworte? Woran erkennst du, wofür und unter welchen Bedingungen geworben wird?",
    paragraphs: [
      "Ein Plakat ist eine Quelle dafür, wie jemand Öffentlichkeit beeinflussen wollte. Untersuche Urheber, Publikum und Anlass. Beschreibe zuerst, was zu sehen und zu lesen ist. Deute danach das Verhältnis von Bild und Text.",
      "Die CDU warb im Bundestagswahlkampf 1957 mit Konrad Adenauers Porträt und dem Slogan „Keine Experimente!“. Das setzte auf Wiedererkennung und die Vorstellung von Sicherheit und Kontinuität. Die Partei stand dabei in Konkurrenz zu anderen Wahlangeboten.",
      "Das SED-Plakat „Fordert gesamtdeutsche Beratung!“ entstand 1951. Eine große Figur zeigt auf freie Plätze am Konferenztisch. Die Darstellung legt Einigkeit und Gesprächsbereitschaft nahe. Das Plakat sollte für die deutschlandpolitischen Vorstellungen der SED werben; es war kein Plakat für eine Bundestagswahl.",
    ],
    takeaway: "Trenne Bildbefund von Deutung. Vergleiche politische Werbung anhand von Absicht, Zielgruppe, Gestaltung und politischem Rahmen.",
    sourceIds: ["cdu-plakat", "sed-plakat"],
    check: ["Welche Aussage ist zunächst eine Bildbeobachtung?", "Auf dem SED-Plakat sind freie Plätze am Konferenztisch zu sehen.", ["Die SED wollte wieder überall frei wählbare Parteien zulassen.", "Die abgebildete Figur überzeugte die meisten Betrachtenden."], "Freie Plätze lassen sich am Objekt prüfen. Absicht und tatsächliche Wirkung brauchen weitere Belege."],
    workshop: { ...classify("Vom Bild zum historischen Urteil", ["Bildbefund", "Deutung", "Historischer Kontext"], [
      ["Auf dem CDU-Plakat ist Adenauers Porträt abgebildet.", 0, "Das Porträt lässt sich direkt erkennen."],
      ["Der Slogan soll Vertrautheit und Sicherheit vermitteln.", 1, "Das ist eine begründbare Deutung des Slogans."],
      ["Das CDU-Plakat entstand im Wettbewerb um Stimmen für den Bundestag.", 2, "Die Wahlbedingungen gehören zum historischen Rahmen."],
      ["Die freien Plätze sollen gesamtdeutsche Verhandlungen als naheliegend darstellen.", 1, "Die Bedeutung wird aus Motiv und Bildtext abgeleitet."],
    ], "Wähle zu jedem Quellenurteil einen überprüfbaren Befund."), materials: ["cdu-plakat", "sed-plakat"] },
    guided: ["Vergleiche, wie die beiden Plakate Aufmerksamkeit schaffen. Nutze je ein Bilddetail und nenne den jeweiligen Zweck.", ["Suche ein Porträt und ein Symbol.", "Ging es um Stimmen oder um Zustimmung zu einer politischen Forderung?"], "Das CDU-Porträt rückt den bekannten Kanzler ins Zentrum, um für die Bundestagswahl zu werben. Die freien Plätze auf dem SED-Plakat bilden die Aufforderung zu gesamtdeutschen Gesprächen ab.", ["Ich beschreibe Details beider Plakate.", "Ich leite die Zwecke daraus und aus dem Kontext ab.", "Ich benenne den Unterschied der Anlässe."]],
    transfer: ["Suche mit deiner Klasse ein aktuelles Beispiel politischer Werbung. Bereite einen Vergleich mit einem der beiden historischen Plakate für die Präsentation vor.", ["Was kannst du direkt beobachten?", "Was weißt du über Zielgruppe und Verbreitung?"], "Ein erfundenes Online-Beispiel zeigt eine Kandidatin und einen kurzen Slogan. Wie das CDU-Plakat arbeitet es mit einem Gesicht. Beim Online-Beispiel müsste zusätzlich geklärt werden, wer die Anzeige ausgespielt bekam. Ob sie überzeugte, ist eine eigene Frage.", ["Ich nenne eine überprüfbare Gemeinsamkeit.", "Ich erkläre einen Unterschied im Medium oder Publikum.", "Ich trenne beabsichtigte und belegte Wirkung."]],
  }),
  lesson(1, {
    id: "deutsch-deutsche-beziehungen", title: "Von Abgrenzung zu Verhandlungen", period: "1949–1987",
    intro: "Wie konnten die beiden Staaten trotz fester Bündnisse ihre Beziehungen verändern?",
    paragraphs: [
      "Die Bundesrepublik band sich an den Westen, die DDR an den sowjetisch geführten Osten. 1955 traten sie der NATO beziehungsweise dem Warschauer Pakt bei. Krisen wie der Mauerbau machten die Abhängigkeit von den Großmächten sichtbar. Trotzdem konnten beide deutschen Staaten über konkrete Fragen verhandeln.",
      "Im ersten Passierscheinabkommen von 1963 regelten der West-Berliner Senat und die DDR begrenzte Besuche. Die sozial-liberale Koalition versuchte später mit ihrer Neuen Ostpolitik, Beziehungen im Osten zu normalisieren. Der 1972 unterzeichnete und 1973 in Kraft getretene Grundlagenvertrag regelte das Verhältnis der beiden Staaten. Sie richteten Ständige Vertretungen ein und wurden 1973 beide Mitglied der UNO.",
      "Beispiel: Ein Besuchsabkommen kann den Kontakt getrennter Familien erleichtern, selbst wenn Grenze und Bündnisse bestehen bleiben. Der Staatsbesuch Erich Honeckers in Bonn 1987 zeigte, wie weit sich der direkte Kontakt seit den frühen Nachkriegsjahren verändert hatte.",
    ],
    takeaway: "Blockbindungen begrenzten den Spielraum. Verhandlungen konnten Kontakte auch unter fortdauernder Teilung verändern.",
    sourceIds: ["teilung", "ostpolitik"],
    check: ["Was bewirkte der Grundlagenvertrag?", "Er regelte die Beziehungen zwischen den beiden deutschen Staaten.", ["Er führte den Beitritt der DDR zur Bundesrepublik herbei.", "Er hob die Bündnisbindungen beider deutscher Staaten auf."], "Der Vertrag erleichterte geregelte Beziehungen innerhalb der bestehenden Teilung."],
    workshop: timeline([
      ["Die deutschen Staaten treten den gegnerischen Militärbündnissen bei.", "1955: NATO und Warschauer Pakt stehen für unterschiedliche Bindungen."],
      ["Die DDR riegelt die Übergänge in Berlin ab.", "1961: Die Abgrenzung wird verschärft."],
      ["Der Grundlagenvertrag wird unterzeichnet.", "1972: Direkte Beziehungen erhalten eine vertragliche Grundlage."],
      ["Honecker besucht die Bundesrepublik.", "1987: Der Besuch macht den veränderten politischen Kontakt sichtbar."],
    ], "Die Zeitleiste zeigt eine Entwicklung von Konfrontation und Abriegelung hin zu mehr geregeltem Kontakt."),
    guided: ["Erkläre mit zwei Stationen, wie sich die Kontakte trotz der Teilung änderten. Zeichne einen Zeitpfeil mit kurzen Folgen unter den Daten.", ["Welche Station erschwerte Kontakte?", "Welche Station ermöglichte später wieder Austausch?"], "1961 verschärfte die Mauer die Trennung von Familien. Ab 1963 erleichterte ein Passierscheinabkommen begrenzte Besuche. 1972 schuf der Grundlagenvertrag Regeln für die Beziehungen beider Staaten.", ["Mein Zeitpfeil nennt mindestens zwei geordnete Daten.", "Ich erkläre zu jedem Ereignis eine Folge.", "Ich unterscheide Kontakt und staatliche Einheit."]],
    transfer: ["Beurteile die These: „Im Kalten Krieg hatten die beiden deutschen Staaten überhaupt keinen eigenen Handlungsspielraum.“", ["Wobei waren die Bündnisse wichtig?", "Was konnten beide Seiten selbst vereinbaren?"], "Die Bündnisse engten sicherheitspolitische Entscheidungen ein. Bei Besuchen und Ständigen Vertretungen einigten sich beide Seiten auf konkrete Regelungen. Der Spielraum war begrenzt und hing von der Frage ab.", ["Ich nenne eine Grenze.", "Ich belege einen Handlungsspielraum.", "Ich formuliere ein abgestuftes Sachurteil."]],
  }),
  lesson(1, {
    id: "friedliche-revolution", title: "Wie wurde aus Protest eine Revolution?", period: "Herbst 1989",
    intro: "Eine Akte der Staatssicherheit und der Blick auf die Demonstrierenden zeigen verschiedene Perspektiven auf denselben Umbruch.",
    paragraphs: [
      "In der DDR trafen wirtschaftliche Probleme, Forderungen nach Reformen und die wachsende Ausreisebewegung zusammen. Viele Menschen nutzten 1989 geöffnete Wege über Ungarn oder suchten Schutz in bundesdeutschen Botschaften. Zugleich wuchsen oppositionelle Gruppen und Proteste innerhalb der DDR. Die sowjetische Reformpolitik unter Michail Gorbatschow veränderte den außenpolitischen Rahmen.",
      "Am 9. Oktober demonstrierten in Leipzig etwa 70 000 Menschen. Menschen gingen trotz der Gefahr eines gewaltsamen Eingreifens auf die Straße. Aufrufe zur Gewaltfreiheit, die Größe der Demonstration und Entscheidungen der Verantwortlichen wirkten im Verlauf zusammen. Am 9. November wurden nach einer Pressekonferenz und dem Andrang vieler Menschen in Berlin Grenzübergänge geöffnet; weitere Übergänge folgten.",
      "Ein Sachurteil fragt, wie wichtig der öffentliche Protest für die Erosion der SED-Herrschaft war. Ein Werturteil legt einen Maßstab offen: Gemessen an politischer Teilhabe und dem Risiko für Beteiligte lässt sich der gewaltfreie öffentliche Einsatz als Zivilcourage würdigen.",
    ],
    takeaway: "Der Umbruch von 1989 hatte mehrere Ursachen. Sachurteile erklären Wirkungen; Werturteile nennen den Maßstab ihrer Bewertung.",
    sourceIds: ["oktober", "einheit", "gedenken"],
    check: ["Welche Aussage nennt den Maßstab ihres Werturteils?", "Gemessen an politischer Freiheit und persönlichem Risiko war die Teilnahme Ausdruck von Zivilcourage.", ["Am 9. Oktober versammelten sich etwa 70 000 Menschen in Leipzig.", "Der Bericht entstand innerhalb des Ministeriums für Staatssicherheit."], "Das Werturteil bewertet das Handeln anhand offengelegter Kriterien."],
    workshop: { ...classify("Befund, Sachurteil und Werturteil trennen", ["Quellenbefund", "Sachurteil", "Werturteil"], [
      ["Der interne Bericht hält eine Schätzung zur Größe der Demonstration fest.", 0, "Du beschreibst eine Angabe aus dem Dokument."],
      ["Die große Beteiligung verlieh den Reformforderungen öffentliches Gewicht.", 1, "Du beurteilst die politische Wirkung des Protests."],
      ["Wer trotz persönlicher Gefährdung friedlich für Beteiligung eintrat, zeigte Zivilcourage.", 2, "Das Urteil beruht auf einer Vorstellung von verantwortlichem Handeln."],
      ["Die Ausreisebewegung und der Protest im Land erhöhten den Druck auf die SED auf unterschiedliche Weise.", 1, "Du ordnest mehrere historische Faktoren nach ihrer Wirkung ein."],
    ], "Die Perspektive des MfS erklärt, warum seine Akten Vorgänge dokumentieren, aber Motive der Teilnehmenden nur begrenzt zeigen."), materials: ["oktober"], sourceExcerpts: [{
      title: "Interner Bericht über die Demonstration in Leipzig (Zusammenfassung)", author: "Ministerium für Staatssicherheit", date: "Oktober 1989", audience: "SED-Führung",
      text: "Der Bericht schätzt die Teilnehmerzahl und hält die Forderungen und den Verlauf der Leipziger Demonstration aus Sicht des MfS fest.", sourceId: "oktober", kind: "summary",
      context: "Verfasste Zusammenfassung. Vergleiche Bericht und Archivdarstellung. Prüfe, welche Perspektiven die Akte erfasst und wessen Erfahrungen fehlen.",
    }] },
    guided: ["Nutze die Leipziger Darstellung des Bundesarchivs. Formuliere ein Sachurteil und ein Werturteil zur Teilnahme an der Demonstration.", ["Welche Wirkung hatte die öffentliche Zahl der Teilnehmenden?", "Warum war die Teilnahme persönlich riskant?"], "Der Protest machte die Forderungen der Opposition sichtbar und schwächte den Anspruch der SED auf Zustimmung. Gemessen am Recht auf Mitwirkung und am Risiko staatlicher Gewalt war die Teilnahme ein Beispiel für Zivilcourage.", ["Ich beziehe mich auf Leipzig und einen Befund.", "Ich erkläre eine mögliche Wirkung.", "Ich begründe ein Werturteil mit einem Maßstab."]],
    transfer: ["Ein Rückblick erklärt den Mauerfall allein mit der Pressekonferenz vom 9. November. Prüfe, wie weit diese Erklärung trägt.", ["Was löste die unmittelbare Öffnung aus?", "Welche Entwicklungen machten sie möglich?"], "Die Pressekonferenz löste den unmittelbaren Andrang aus. Ausreise, Proteste und der veränderte sowjetische Kurs hatten vorher den Druck erhöht. Das Ereignis lässt sich als Auslöser in einer längeren Entwicklung erklären.", ["Ich nenne den unmittelbaren Auslöser.", "Ich erläutere mindestens zwei weitere Bedingungen.", "Ich beurteile die Reichweite der Erklärung."]],
  }),
  lesson(1, {
    id: "deutsche-einheit", title: "Vom Mauerfall zur deutschen Einheit", period: "1989–1990",
    intro: "Welche Rolle spielten Protest, Wahlen, Verträge und die vier Siegermächte?",
    paragraphs: [
      "Auf die Grenzöffnung folgten Verhandlungen am Zentralen Runden Tisch und die erste freie Volkskammerwahl am 18. März 1990. Die neue Mehrheit drängte auf einen raschen Weg zur Einheit. Im Juli trat die Währungs-, Wirtschafts- und Sozialunion in Kraft.",
      "Der Einigungsvertrag ordnete den Beitritt der DDR zur Bundesrepublik zum 3. Oktober 1990. Der Zwei-plus-Vier-Vertrag vom 12. September regelte die äußeren Fragen mit Frankreich, Großbritannien, der Sowjetunion und den USA. Er bestätigte den endgültigen Charakter der Grenzen des vereinten Deutschlands. Ab dem 3. Oktober 1990 setzten die vier Mächte ihre Rechte und Verantwortlichkeiten für Berlin und Deutschland als Ganzes aus. Mit dem Inkrafttreten des Vertrags am 15. März 1991 erloschen diese Rechte endgültig. Der Vertrag sicherte dem vereinten Deutschland die volle Souveränität.",
      "Die Einheit beendete die staatliche Teilung und veränderte die europäische Nachkriegsordnung. Der Umbau der ostdeutschen Wirtschaft brachte zugleich Arbeitsplatzverluste und Unsicherheit. Beispiel Erinnerungskultur: Der Nationalfeiertag am 3. Oktober erinnert an die staatliche Einheit. Der 9. November 1989 steht für die Öffnung der Berliner Grenzübergänge und den Erfolg der Protestbewegung.",
    ],
    takeaway: "Die friedliche Revolution ermöglichte Veränderungen. Für die staatliche Einheit waren demokratische Entscheidungen, ein innerdeutscher Vertrag und internationale Verhandlungen nötig.",
    sourceIds: ["einheit", "zweiplusvier", "gedenken", "treuhand"],
    check: ["Welcher Vertrag regelte 1990 die äußeren Aspekte der deutschen Einheit?", "Der Zwei-plus-Vier-Vertrag.", ["Der deutsch-deutsche Grundlagenvertrag.", "Der Einigungsvertrag allein."], "Die beiden deutschen Staaten und die vier Siegermächte verhandelten die außenpolitische Regelung gemeinsam."],
    workshop: timeline([
      ["Die Berliner Grenzübergänge öffnen sich.", "Am 9. November 1989 öffnen sich Berliner Grenzübergänge. Weitere innerdeutsche Übergänge folgen."],
      ["Die DDR wählt erstmals eine freie Volkskammer.", "18. März 1990: Die Wahl schafft eine demokratische Grundlage."],
      ["Die D-Mark wird in der DDR eingeführt.", "1. Juli 1990: Die Währungs-, Wirtschafts- und Sozialunion tritt in Kraft."],
      ["Die sechs Staaten unterzeichnen den Zwei-plus-Vier-Vertrag.", "12. September 1990: Äußere Fragen werden vertraglich geregelt."],
      ["Der Beitritt der DDR wird wirksam.", "3. Oktober 1990: Staatliche Einheit."],
    ], "Grenzöffnung und staatliche Einheit stehen für verschiedene Stationen mit verschiedenen Beteiligten."),
    guided: ["Erkläre mit zwei Schritten, weshalb Grenzöffnung und staatliche Einheit verschiedene Ereignisse sind.", ["Was ermöglichte die Volkskammerwahl?", "Wer musste die außenpolitischen Fragen klären?"], "Die Grenzöffnung stellte Reisefreiheit her, während beide Staaten zunächst bestanden. Die frei gewählte Volkskammer konnte über den Weg zur Einheit entscheiden. Die äußeren Fragen wurden mit den vier Mächten vertraglich geklärt.", ["Ich unterscheide die beiden Ereignisse.", "Ich erkläre einen innerdeutschen Schritt.", "Ich erkläre einen außenpolitischen Schritt."]],
    transfer: ["Welche unterschiedlichen Aspekte würdest du mit dem 9. November 1989 und dem 3. Oktober 1990 in einer Ausstellung sichtbar machen?", ["Welche Rolle spielten Protest und staatliche Entscheidungen?", "Welche Folgen verdienen einen zweiten Blick?"], "Der 9. November zeigt, wie öffentlicher Druck und die Öffnung der Grenze den Alltag veränderten. Der 3. Oktober markiert den rechtlichen Zusammenschluss. Ein zusätzlicher Ausstellungsabschnitt könnte die unterschiedlichen wirtschaftlichen Folgen in Ost und West zeigen.", ["Ich ordne beide Tage korrekt ein.", "Ich begründe zwei Schwerpunkte.", "Ich berücksichtige eine Folge nach der Einheit."]],
  }),
];
