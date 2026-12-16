import type { LessonDraft } from "./draft";

export const S4_INTERKULTURELL: LessonDraft[] = [
  {
    id: "frbos13-frankophonie-orientierung",
    title: "Orientierungswissen über französischsprachige Länder gezielt nutzen",
    intro:
      "Französisch ist Weltsprache auf fünf Kontinenten: Wer Politik, Wirtschaft, Bildungssystem und regionale Besonderheiten der Frankophonie kennt, ordnet Nachrichten und Gespräche sicher ein.",
    paragraphs: [
      "Die **Frankophonie** umfasst weit mehr als das französische Mutterland (« la France métropolitaine »): Neben Frankreich gehören in Europa Teile **Belgiens** (Wallonien, Brüssel) und der **Schweiz** (Suisse romande) sowie **Luxemburg** dazu, in Nordamerika vor allem **Québec** (Kanada), in Afrika zahlreiche Staaten vom **Maghreb** bis **West- und Zentralafrika** (z. B. Senegal, Elfenbeinküste) sowie die französischen Überseegebiete (**DROM-COM** wie Guadeloupe, Martinique, La Réunion).",
      "In Frankreich prägen zentrale Institutionen Politik und Alltag: die **Cinquième République** (Präsident und Premierminister, Assemblée nationale), der ausgeprägte **Zentralismus** rund um die Île-de-France gegenüber starken Regionen (z. B. Auvergne-Rhône-Alpes, Occitanie, Bretagne, Grand Est) sowie das zweigliedrige Hochschulsystem aus **universités** und selektiven **Grandes Écoles**.",
      "Dieses Orientierungswissen hilft dir in der BOS 13 ganz praktisch: Du verstehst Anspielungen in Zeitungsartikeln (« le bac », « le SMIC », « l’ENA / l’INSP », « la Francophonie »), ordnest aktuelle Debatten ein und kannst im Gespräch mit Muttersprachlern fundiert argumentieren.",
    ],
    diagram: {
      kind: "compare",
      title: "Drei Räume der Frankophonie im Überblick",
      caption: "Sprache verbindet Europa, Übersee und globale Partnerregionen.",
      parts: [
        {
          label: "Europa & Nachbarn",
          cue: "France · Suisse · Belgique",
          detail:
            "Frankreich (13 Regionen im Mutterland), Wallonien/Brüssel, Romandie und Luxemburg — enge wirtschaftliche und politische Partner Deutschlands.",
        },
        {
          label: "DROM-COM & Québec",
          cue: "La Réunion · Montréal",
          detail:
            "Übersee-Départements als vollwertige Teile der EU (Euro!) sowie Québec mit starkem Sprachschutzgesetz (« loi 101 »).",
        },
        {
          label: "Afrika & OIF",
          cue: "Maghreb · Sénégal · OIF",
          detail:
            "Wachstumsregion der Frankophonie: Über die Organisation internationale de la Francophonie (OIF) kooperieren mehr als 80 Staaten und Gebiete.",
        },
      ],
    },
    terms: [
      {
        term: "La Francophonie (OIF)",
        text: "Gemeinschaft der französischsprachigen Menschen sowie die Organisation internationale de la Francophonie mit über 80 Mitglieds- und Beobachterstaaten.",
      },
      {
        term: "DROM-COM",
        text: "Französische Übersee-Départements/Regionen (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte) und Überseegebiete.",
      },
      {
        term: "Grandes Écoles & Universités",
        text: "Zweigleisiges französisches Hochschulsystem aus offenen Universitäten und zulassungsbeschränkten Fach- bzw. Elitehochschulen.",
      },
    ],
    examples: [
      {
        title: "Nachrichtenmeldung mit Hintergrundwissen entschlüsseln",
        text: "« À la rentrée, les bacheliers professionnels obtiennent davantage de places en BTS afin de faciliter leur insertion sur le marché du travail. »",
        analysis:
          "Mit Orientierungswissen ist sofort klar: « la rentrée » = Schul-/Studienjahresbeginn im September; « bacheliers professionnels » = Absolventen des beruflichen Abiturs; « BTS » = zweijähriger praxisorientierter Kurzstudiengang.",
      },
    ],
    takeaway:
      "Orientierungswissen über Frankreich und die Frankophonie macht Medien, Berufsgespräche und politische Debatten erst wirklich verständlich.",
    quiz: {
      question: "Welche Aussage über die französischen Übersee-Départements (DROM wie La Réunion oder Martinique) trifft zu?",
      answer: "Sie sind vollwertige Teile Frankreichs und der EU mit dem Euro.",
      wrong: [
        "Sie sind unabhängige Staaten weit außerhalb der Europäischen Union.",
        "Dort gilt Englisch als einzige amtliche Landessprache im Alltag.",
      ],
      explanation:
        "Guadeloupe, Martinique, Guyane, La Réunion und Mayotte sind französische Départements und Regionen — also Teil der EU und der Eurozone.",
    },
    workshop: {
      kind: "classify",
      title: "Begriffe aus Frankreich und der Frankophonie einordnen",
      instruction:
        "Ordne jeden französischen Schlüsselbegriff dem passenden Sachbereich zu.",
      categories: ["Politik & Staat", "Bildung & Arbeitswelt", "Geographie & Frankophonie"],
      entries: [
        {
          text: "« Le SMIC » (gesetzlicher Mindestlohn in Frankreich)",
          target: 1,
          feedback: "Der SMIC (Salaire minimum interprofessionnel de croissance) ist ein Schlüsselbegriff der französischen Arbeitswelt.",
        },
        {
          text: "« L’Assemblée nationale » (französische Nationalversammlung in Paris)",
          target: 0,
          feedback: "Die Assemblée nationale bildet zusammen mit dem Sénat das französische Parlament.",
        },
        {
          text: "« La Suisse romande » (französischsprachige Westschweiz)",
          target: 2,
          feedback: "Genf, Lausanne oder Neuchâtel gehören zur französischsprachigen Suisse romande.",
        },
        {
          text: "« Le BTS / le BUT » (praxisorientierte Kurzstudiengänge nach dem Bac)",
          target: 1,
          feedback: "BTS (2 Jahre) und BUT (3 Jahre) sind wichtige praxisnahe Ausbildungswege nach dem Abitur.",
        },
      ],
      conclusion:
        "Mit diesem Grundgerüst aus Politik, Bildung und Geographie liest du französische Medien deutlich souveräner.",
    },
    casework: {
      title: "Vorbereitung auf ein deutsch-französisches Projektseminar",
      story:
        "Deine BOS-Klasse plant ein Online-Projekt mit einer Partnergruppe aus Montréal (Québec) und einer Berufsschule aus Lille (Hauts-de-France). Einige Mitschüler meinen, Französisch sei nur für Reisen nach Paris wichtig, und wissen nicht, warum in Montréal so stark auf französische Begriffe (« courriel », « fin de semaine ») geachtet wird.",
      steps: [
        {
          question: "Warum pflegt Québec besonders aktiv eigene französische Wörter wie « courriel » statt « e-mail »?",
          options: [
            "Zum Schutz der französischen Sprache und kulturellen Identität in einem mehrheitlich englischsprachigen Nordamerika.",
            "Weil in Kanada Englisch verboten ist.",
            "Weil Québec eine französische Kolonie geblieben ist.",
          ],
          answer: 0,
          explanation: "Die Charte de la langue française (loi 101) schützt das Französische als einzige Amtssprache Québecs.",
        },
        {
          question: "Welches Argument widerlegt die Aussage, Französisch sei nur für Paris relevant?",
          options: [
            "Frankreich ist einer der wichtigsten Wirtschaftspartner Deutschlands, und Französisch ist Amtssprache in mehreren Nachbarländern sowie auf fünf Kontinenten.",
            "In Deutschland ist Französisch die einzige Wirtschaftssprache.",
            "In Lille spricht man kein Französisch.",
          ],
          answer: 0,
          explanation: "Wirtschaftsbeziehungen mit Frankreich, Belgien, der Schweiz, Kanada und Afrika machen Französisch beruflich hochrelevant.",
        },
        {
          question: "Welche geografische Lage hat eure Partnerschule in Lille?",
          options: [
            "Im Norden Frankreichs (Region Hauts-de-France), nahe der belgischen Grenze.",
            "An der Mittelmeerküste neben Marseille.",
            "Auf einer Überseeinsel im Indischen Ozean.",
          ],
          answer: 0,
          explanation: "Lille liegt im äußersten Norden Frankreichs im Dreiländereck Richtung Belgien und Großbritannien.",
        },
      ],
      verdict:
        "Landeskundliches Orientierungswissen verhindert Engführung auf Klischees und eröffnet echte Gesprächsanlässe.",
    },
    tasks: {
      1: {
        prompt:
          "Stelle auf Französisch (5 bis 6 Sätze) eine französischsprachige Region außerhalb von Paris vor (z. B. die Suisse romande, Québec, den Grand Est oder La Réunion). Nenne ihre geografische Lage, eine wirtschaftliche oder kulturelle Besonderheit und warum sie für junge Erwachsene interessant ist.",
        hints: [
          "Nutze geographische Ausdrücke wie « située dans … », « frontalière de … », « connue pour … ».",
          "Verbinde mindestens einen kulturellen und einen wirtschaftlichen Aspekt.",
        ],
        model:
          "La région Grand Est, située dans le nord-est de la France, partage une longue frontière avec l’Allemagne, la Belgique, le Luxembourg et la Suisse. Strasbourg, sa capitale régionale, accueille le Parlement européen et symbolise l’amitié franco-allemande. Sur le plan économique, cette région est dynamique dans l’industrie, la logistique et le tourisme viticole en Alsace et en Champagne. Pour les jeunes adultes allemands, c’est une destination idéale pour un stage transfrontalier ou un semestre d’études. Elle montre concrètement combien nos deux pays sont liés au quotidien.",
        criteria: [
          "Geografische Lage und mindestens eine wirtschaftliche oder kulturelle Besonderheit sind korrekt genannt.",
          "Der Bezug zur Lebenswelt junger Erwachsener (Studium/Praktikum/Beruf) wird hergestellt.",
          "Das Französisch ist klar, sachlich und gut gegliedert.",
        ],
      },
      2: {
        prompt:
          "Vergleiche auf Deutsch oder Französisch (ca. 90 Wörter) das französische Bildungssystem nach dem Abitur (« université », « BTS/BUT », « Grandes Écoles ») mit dem deutschen System (duale Ausbildung, Hochschule/FH, Universität) und erkläre, wo dein eigener BOS-13-Weg dort einzuordnen wäre.",
        hints: [
          "Zeige sowohl Unterschiede (zentraler Wettbewerb « concours » für Grandes Écoles, schulischere Ausbildung) als auch Parallelen (BTS/BUT ↔ praxisnahe FH/Ausbildung).",
          "Ordne die BOS 13 als zweiten Bildungsweg nach Berufsausbildung zur allgemeinen/fachgebundenen Hochschulreife ein.",
        ],
        model:
          "En France, la voie professionnelle reste plus souvent scolaire (lycée professionnel) qu’en Allemagne, même si l’apprentissage en entreprise se développe rapidement. Après le baccalauréat, les jeunes choisissent entre les universités publiques, des formations courtes très pratiques comme le BTS ou le BUT, et les Grandes Écoles accessibles sur concours après une classe préparatoire. Mon parcours à la BOS 13 ressemble à une passerelle très concrète entre formation professionnelle et enseignement supérieur : grâce à mon apprentissage, j’apporte déjà une expérience pratique tout en préparant l’accès à l’université.",
        criteria: [
          "Mindestens zwei konkrete strukturelle Unterschiede oder Parallelen sind sachlich erklärt.",
          "Die eigene BOS-13-Biografie wird schlüssig in den Vergleich eingeordnet.",
          "Fachbegriffe wie « BTS », « Grandes Écoles » oder « apprentissage » werden korrekt verwendet.",
        ],
      },
    },
  },
  {
    id: "frbos13-lebenswelt-vergleich",
    title: "Lebens- und Arbeitswelten in Deutschland und der Frankophonie vergleichen",
    intro:
      "Arbeitszeiten, Mittagspause, Freizeitverhalten und Lebensentwürfe junger Erwachsener ähneln sich in Europa stark — unterscheiden sich aber in prägenden Details, die du bewusst wahrnehmen und reflektieren kannst.",
    paragraphs: [
      "Im **französischen Arbeitsalltag** fällt vielen Deutschen sofort der andere Tagesrhythmus auf: Offiziell gilt die **35-Stunden-Woche** (mit Überstundenausgleich **RTT** für viele Angestellte/Führungskräfte). Der Arbeitstag beginnt oft etwas später (gegen 9 Uhr), dafür dauert die **Mittagspause** häufig eine volle Stunde als gemeinsames soziales Ereignis — und abends wird entsprechend länger gearbeitet (bis 18 Uhr oder später).",
      "Auch die **Betriebskultur** zeigt feine Unterschiede: In Frankreich sind Hierarchien traditionell oft etwas formeller (« Monsieur le Directeur », « vous »), gleichzeitig spielen persönliche Beziehungen, gemeinsames Mittagessen und ein eleganter, indirekter Kommunikationsstil bei Kritik eine wichtige Rolle.",
      "Bei **Lebensentwürfen junger Erwachsener** zeigen sich viele Gemeinsamkeiten (Wunsch nach Work-Life-Balance, Sinnstiftung, bezahlbarem Wohnraum, Mobilität), aber auch Unterschiede — etwa eine in Frankreich stark verbreitete Ganztagsbetreuung (« crèche », « école maternelle » ab 3 Jahren), die Vollzeitberufstätigkeit mit Familie oft selbstverständlicher macht.",
    ],
    diagram: {
      kind: "compare",
      title: "Arbeits- und Lebenswelt im deutsch-französischen Vergleich",
      caption: "Gemeinsamkeiten schätzen und feine kulturelle Unterschiede reflektieren.",
      parts: [
        {
          label: "Arbeitsrhythmus",
          cue: "35 h · pause déjeuner · RTT",
          detail:
            "In Frankreich späterer Start, längere gemeinsame Mittagspause und späterer Feierabend; in Deutschland oft früherer Beginn und kürzere Pause.",
        },
        {
          label: "Kommunikation & Stil",
          cue: "diplomatisch vs. direkt",
          detail:
            "Deutsches Feedback ist oft sehr direkt und sachbezogen; in Frankreich wird Kritik häufiger indirekt und höflich verpackt.",
        },
        {
          label: "Lebensentwürfe",
          cue: "Familie · Beruf · Freizeit",
          detail:
            "Gemeinsame Werte (Sicherheit, Freizeit, Sinn), aber unterschiedliche Rahmenbedingungen etwa bei Kinderbetreuung und Vereinbarkeit.",
        },
      ],
    },
    terms: [
      {
        term: "Les 35 heures & les RTT",
        text: "Gesetzliche 35-Stunden-Regelarbeitszeit in Frankreich und zusätzliche Ausgleichstage (« Réduction du temps de travail »).",
      },
      {
        term: "La pause déjeuner",
        text: "Gemeinsame Mittagspause in Frankreich, die oft eine Stunde dauert und den sozialen Zusammenhalt im Team pflegt.",
      },
      {
        term: "Communication directe / indirecte",
        text: "Unterschiedliche Gewohnheiten im Umgang mit Kritik, Widerspruch und Höflichkeit im Arbeitsalltag.",
      },
    ],
    examples: [
      {
        title: "Erfahrungsbericht einer deutschen Praktikantin in Bordeaux",
        text: "« Au début, j’étais surprise de déjeuner pendant une heure complète avec mes collègues et de quitter le bureau à 18 h 30. Mais j’ai vite compris que ces déjeuners créaient une vraie confiance pour toute la semaine. »",
        analysis:
          "Statt das Ungewohnte als ‚ineffizient‘ abzuwerten, erkennt und reflektiert die Praktikantin seine soziale Funktion im Betrieb.",
      },
    ],
    takeaway:
      "Kulturelle Unterschiede in Arbeitszeit, Gesprächsstil und Lebensentwurf sind keine Mängel der anderen Seite, sondern gewachsene Systeme — wer sie versteht, arbeitet konfliktfrei zusammen.",
    quiz: {
      question: "Was erleben deutsche Berufseinsteiger bei einem ersten Praktikum in Frankreich besonders häufig?",
      answer: "Späteren Arbeitsbeginn, längere gemeinsame Mittagspause und diplomatischere Kritik.",
      wrong: [
        "Verpflichtenden Arbeitsbeginn um sechs Uhr morgens ganz ohne Mittagspause.",
        "Sofortiges Duzen unter allen Kollegen sowie sehr schroffe, direkte Kritik.",
      ],
      explanation:
        "Späterer Start, soziale Mittagspause und indirektere Kommunikation gehören zu den klassisch beschriebenen Unterschieden.",
    },
    workshop: {
      kind: "classify",
      title: "Typische Beobachtungen aus dem Arbeitsalltag einordnen",
      instruction:
        "Ordne jede Beobachtung einem der drei Vergleichsfelder zu.",
      categories: ["Arbeitszeit & Tagesrhythmus", "Betriebskultur & Kommunikation", "Familie & Lebensentwurf"],
      entries: [
        {
          text: "Im Büro in Lyon findet das erste Team-Meeting um 9:30 Uhr statt, das gemeinsame Mittagessen um 12:30 Uhr.",
          target: 0,
          feedback: "Uhrzeiten für Start und Pause betreffen den täglichen Arbeitsrhythmus.",
        },
        {
          text: "Die Chefin beginnt eine Kritik an einem Entwurf zuerst mit zwei lobenden Sätzen und einer höflichen Frage.",
          target: 1,
          feedback: "Indirektes, gesichtswahrendes Feedback ist ein Merkmal der Kommunikationskultur.",
        },
        {
          text: "Fast alle Kinder besuchen in Frankreich ab drei Jahren ganztags die « école maternelle ».",
          target: 2,
          feedback: "Frühe Ganztagsbetreuung prägt die Vereinbarkeit von Beruf und Familie.",
        },
        {
          text: "Angestellte sammeln über die 35-Stunden-Regelung zusätzliche freie Ausgleichstage (RTT).",
          target: 0,
          feedback: "Das RTT-Modell ist ein zentrales Element der französischen Arbeitszeitregelung.",
        },
      ],
      conclusion:
        "Das bewusste Einordnen schützt vor voreiligen Urteilen und stärkt die interkulturelle Reflexion.",
    },
    casework: {
      title: "Missverständnis in einem deutsch-französischen Projektteam",
      story:
        "In einer gemeinsamen Videokonferenz sagt der deutsche Teamleiter sehr direkt: « Euer Vorschlag funktioniert so nicht, der Zeitplan ist unrealistisch. » Die französischen Partner werden plötzlich sehr still und zurückhaltend. Nach dem Meeting fragt er dich um deine Einschätzung.",
      steps: [
        {
          question: "Warum wirkte die sachlich gemeinte Aussage auf die französischen Kollegen verletzend?",
          options: [
            "Weil sehr direkte, ungedämpfte Ablehnung ohne vorherige Anerkennung in Frankreich leicht als persönlicher Angriff empfunden wird.",
            "Weil französische Teams niemals über Zeitpläne sprechen.",
            "Weil Videokonferenzen in Frankreich unüblich sind.",
          ],
          answer: 0,
          explanation: "Unterschiedliche Direktheitsnormen sind eine der häufigsten Ursachen für Missverständnisse.",
        },
        {
          question: "Welche französische Formulierung bringt dieselbe sachliche Kritik diplomatisch und klar auf den Punkt?",
          options: [
            "« Votre proposition contient de très bonnes idées ; en revanche, je crains que le calendrier ne soit un peu serré. Pourrions-nous l’ajuster ensemble ? »",
            "« Votre travail est mauvais, recommencez tout ! »",
            "« Tout est parfait ! » (obwohl der Zeitplan scheitern wird)",
          ],
          answer: 0,
          explanation: "Anerkennung + abgemilderte Sorge (« je crains que … ») + gemeinsamer Lösungsvorschlag wahren Sachlichkeit und Beziehung.",
        },
        {
          question: "Welche Haltung zeigt echte interkulturelle Kompetenz in beiden Richtungen?",
          options: [
            "Beide Kommunikationsstile kennen, Missverständnisse offen ansprechen und situativ Brücken bauen.",
            "Nur den eigenen Stil als den einzig ehrlichen durchsetzen.",
            "Konflikte einfach verschweigen.",
          ],
          answer: 0,
          explanation: "Interkulturelle Kompetenz bedeutet Perspektivwechsel und reflektierte Verständigung.",
        },
      ],
      verdict:
        "Wer Direktheit und Diplomatie übersetzen kann, führt internationale Teams deutlich erfolgreicher.",
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche auf Französisch (5 bis 6 Sätze) zwei konkrete Aspekte des Arbeitsalltags in Deutschland und Frankreich (z. B. Arbeitszeiten/Mittagspause und Umgang mit Kritik) und erkläre, was dir an beiden Modellen gefällt.",
        hints: [
          "Nutze Vergleichsmarker wie « En Allemagne …, alors qu’en France … », « D’un côté … de l’autre … ».",
          "Vermeide abwertende Urteile und begründe deine persönliche Sicht sachlich.",
        ],
        model:
          "Le quotidien professionnel présente des différences intéressantes entre l’Allemagne et la France. En Allemagne, la journée de travail commence souvent plus tôt et la pause déjeuner reste assez courte, alors qu’en France les collègues prennent volontiers une heure entière pour déjeuner ensemble. Par ailleurs, les échanges professionnels allemands sont généralement plus directs, tandis que les Français privilégient une formulation plus diplomatique. Personnellement, j’apprécie la clarté allemande dans les décisions, mais j’aime aussi l’attention française portée aux relations humaines au bureau. Combiner ces deux approches rend le travail d’équipe plus agréable.",
        criteria: [
          "Mindestens zwei konkrete Aspekte des Arbeitsalltags werden sachlich verglichen.",
          "Vergleichskonnektoren (« alors que », « tandis que ») sind korrekt eingesetzt.",
          "Die Bewertung bleibt offen, respektvoll und differenziert.",
        ],
      },
      2: {
        prompt:
          "Reflektiere auf Französisch (ca. 90 Wörter) für eine Schulzeitschrift die Frage: « Quelle place le travail doit-il occuper dans la vie des jeunes adultes aujourd’hui ? » Beziehe Lebensentwürfe und Work-Life-Balance in Deutschland und Frankreich mit ein.",
        hints: [
          "Gehe auf Erwartungen junger Erwachsener (Sinn, Freizeit, Familie, Flexibilität) ein.",
          "Verwende differenzierte Wertungen (« Certes … mais », « À mon avis »).",
        ],
        model:
          "En Allemagne comme en France, les jeunes adultes attendent aujourd’hui davantage que le seul salaire : ils cherchent un métier qui a du sens et qui respecte leur équilibre de vie. Certes, la réussite professionnelle reste importante pour garantir son autonomie financière, mais le temps consacré à la famille, aux amis ou à un engagement associatif compte tout autant. En France, les structures d’accueil dès le plus jeune âge facilitent souvent la conciliation entre travail à temps plein et vie familiale. En somme, un bon équilibre renforce la motivation durable des salariés.",
        criteria: [
          "Gemeinsamkeiten und ein landesspezifischer Aspekt werden differenziert reflektiert.",
          "Der Text ist klar gegliedert und argumentiert sachlich auf BOS-13-Niveau.",
          "Wortschatz und Grammatik sind sauber und flüssig.",
        ],
      },
    },
  },
  {
    id: "frbos13-denkweisen-werte",
    title: "Kulturelle Denkweisen verstehen: Familie, Werte, Zeit und Laizität",
    intro:
      "Hinter Alltagsgewohnheiten stehen tiefere kulturelle Grundwerte: Wer Familie, Lebensgemeinschaften, Rollenverständnis, Zeitgefühl und das Prinzip der Laizität versteht, begegnet Partnern aufgeschlossen und kooperativ.",
    paragraphs: [
      "Gesellschaftliche Grundkonzepte prägen, worüber und wie man spricht: In Frankreich hat der **PACS** (Pacte civil de solidarité, seit 1999) neben der Ehe als rechtlich anerkannte Lebensgemeinschaft einen sehr hohen Stellenwert; moderne Familienformen (Patchwork-Familien = « familles recomposées », Alleinerziehende = « familles monoparentales ») sind gesellschaftlich selbstverständlich sichtbar.",
      "Ein prägender Pfeiler des französischen Selbstverständnisses ist die **Laizität (« la laïcité »)** seit dem Trennungsgesetz von **1905**: Staat und Religionsgemeinschaften sind strikt getrennt. Der Staat ist weltanschaulich neutral, schützt die Religionsfreiheit jedes Einzelnen im Privaten, untersagt aber an öffentlichen Schulen das Tragen auffälliger religiöser Symbole (Gesetz von 2004). Anders als in Deutschland gibt es an staatlichen französischen Schulen (außer im Elsass-Mosel-Gebiet!) keinen konfessionellen Religionsunterricht.",
      "Auch das **Zeit- und Rollenverständnis** verdient Aufmerksamkeit: Während im geschäftlichen Terminkalender Pünktlichkeit ebenso geschätzt wird, zählt bei privaten Einladungen in Frankreich das berühmte « quart d’heure de politesse » (10 bis 15 Minuten später erscheinen, um den Gastgebern Luft zu lassen). Wer solche kulturellen Codes kennt, reagiert gelassen und kooperativ statt irritiert.",
    ],
    diagram: {
      kind: "compare",
      title: "Drei kulturelle Schlüsselkonzepte Frankreichs",
      caption: "Denkweisen verstehen statt sie vorschnell nach eigenen Maßstäben zu bewerten.",
      parts: [
        {
          label: "Familie & PACS",
          cue: "PACS · famille recomposée",
          detail:
            "Hoher Stellenwert des familiären Zusammenhalts (gemeinsame Mahlzeiten!) bei gleichzeitig großer Offenheit für vielfältige Lebensgemeinschaften.",
        },
        {
          label: "La laïcité (1905)",
          cue: "Staat & Religion getrennt",
          detail:
            "Strenge staatliche Neutralität bei voller privater Glaubensfreiheit — erklärt viele französische Debatten über Schule und Öffentlichkeit.",
        },
        {
          label: "Zeit & Geselligkeit",
          cue: "quart d’heure de politesse",
          detail:
            "Im Beruf zählt Verlässlichkeit; privat gilt das gemeinsame Gespräch am Tisch (« convivialité ») oft mehr als ein strenger Minutenplan.",
        },
      ],
    },
    terms: [
      {
        term: "La laïcité",
        text: "Verfassungsprinzip der Trennung von Staat und Religion in Frankreich (Gesetz von 1905): staatliche Neutralität und private Glaubensfreiheit.",
      },
      {
        term: "Le PACS",
        text: "Pacte civil de solidarité — zivile Partnerschaft in Frankreich als weit verbreitete Alternative oder Vorstufe zur Ehe.",
      },
      {
        term: "La convivialité",
        text: "Hoher Stellenwert von Geselligkeit, gemeinsamem Essen und ausgiebigem Gespräch in Familie und Freundeskreis.",
      },
    ],
    examples: [
      {
        title: "Sachliche Erklärung der Laizität im Gespräch",
        text: "« En France, la laïcité ne signifie pas être contre les religions : elle garantit au contraire la liberté de croire ou de ne pas croire, tout en assurant la neutralité de l’État et de l’école publique. »",
        analysis:
          "Die Formulierung räumt ein häufiges Missverständnis aus und zeigt präzises interkulturelles Hintergrundwissen.",
      },
    ],
    takeaway:
      "Hinter Alltagsregeln stehen kulturelle Werte (PACS, Laizität, Convivialité, Zeitverständnis) — wer sie kennt, begegnet Gesprächspartnern offen, respektvoll und kooperativ.",
    quiz: {
      question: "Welche Aussage beschreibt das französische Prinzip der « laïcité » zutreffend?",
      answer: "Staat und Religion sind getrennt; der Staat bleibt neutral und schützt private Glaubensfreiheit.",
      wrong: [
        "Jede religiöse Praxis ist in Frankreich im Alltag wie auch im gesamten Privatleben verboten.",
        "Jede staatliche französische Schule bietet verpflichtenden konfessionellen Religionsunterricht an.",
      ],
      explanation:
        "Laizität bedeutet Neutralität des Staates bei gleichzeitiger Freiheit der privaten Glaubensausübung.",
    },
    workshop: {
      kind: "classify",
      title: "Kulturelle Konzepte Frankreichs sicher einordnen",
      instruction:
        "Ordne jede Aussage dem passenden kulturellen Grundkonzept zu.",
      categories: ["Familie & Lebensgemeinschaften", "Laizität & Religion", "Zeit- & Umgangsverständnis"],
      entries: [
        {
          text: "Viele Paare in Frankreich schließen vor oder statt der Ehe einen PACS ab.",
          target: 0,
          feedback: "Der PACS ist eine zentrale Rechtsform moderner Lebensgemeinschaften in Frankreich.",
        },
        {
          text: "In staatlichen französischen Schulen findet kein konfessioneller Religionsunterricht statt (Ausnahme Elsass-Mosel).",
          target: 1,
          feedback: "Dies folgt direkt aus dem Gesetz zur Trennung von Staat und Kirche von 1905 (Ausnahme Elsass-Mosel aus historischen Gründen).",
        },
        {
          text: "Bei einer privaten Abendessenseinladung um 20 Uhr klingeln französische Gäste oft erst um 20:10 Uhr.",
          target: 2,
          feedback: "Das « quart d’heure de politesse » gilt bei privaten Einladungen als rücksichtsvoll.",
        },
        {
          text: "Das sonntägliche Familienessen kann leicht zwei bis drei Stunden dauern.",
          target: 0,
          feedback: "Gemeinsame Mahlzeiten sind ein zentraler Ausdruck von Familienzusammenhalt und « convivialité ».",
        },
      ],
      conclusion:
        "Kulturelle Codes zu kennen erspart falsche Deutungen und öffnet Türen in persönlichen wie beruflichen Gesprächen.",
    },
    casework: {
      title: "Diskussion beim deutsch-französischen Jugendaustausch",
      story:
        "Bei einem Abendessen im Rahmen eines Austauschs fragt eine deutsche Teilnehmerin verwundert, warum es an der Partnerschule in Lyon keinen Religionsunterricht gibt, und meint spontan: « Dann ist Religion in Frankreich ja wohl gar nicht erlaubt! » Du möchtest vermitteln und die Sache ruhig aufklären.",
      steps: [
        {
          question: "Wie reagierst du interkulturell angemessen auf das Missverständnis?",
          options: [
            "Ruhig erklären, dass Staat und Schule in Frankreich neutral sind (Laizität), Religion privat aber frei gelebt wird.",
            "Zustimmen und das Thema abbrechen.",
            "Sagen, das deutsche System sei eindeutig überlegen.",
          ],
          answer: 0,
          explanation: "Sachliche Aufklärung korrigiert Missverständnisse ohne Wertung.",
        },
        {
          question: "Aus welchem historischen Jahr stammt das zentrale französische Trennungsgesetz?",
          options: ["1905", "1999", "1957"],
          answer: 0,
          explanation: "Das Gesetz zur Trennung von Kirchen und Staat wurde am 9. Dezember 1905 verabschiedet.",
        },
        {
          question: "Welche regionale historische Besonderheit gibt es beim Religionsunterricht in Frankreich?",
          options: [
            "Im Elsass und im Département Moselle gilt das Konkordat von 1801 weiter, weil sie 1905 zum Deutschen Reich gehörten.",
            "In der Bretagne ist Religionsunterricht verboten, in Paris Pflicht.",
            "Es gibt keinerlei regionale Besonderheit.",
          ],
          answer: 0,
          explanation: "Das historische Detail Elsass-Mosel zeigt tiefes landeskundliches Verständnis auf BOS-13-Niveau.",
        },
      ],
      verdict:
        "Aufgeschlossenheit entsteht dort, wo wir die historische und kulturelle Logik hinter fremden Regeln verstehen.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre einem Mitschüler auf Deutsch (5 bis 6 Sätze) zwei kulturelle Besonderheiten Frankreichs deiner Wahl (z. B. « la laïcité », « le PACS » oder das « quart d’heure de politesse ») und warum deren Kenntnis für Begegnungen wichtig ist.",
        hints: [
          "Nenne jeweils den französischen Begriff und seine genaue Bedeutung ohne Klischees.",
          "Zeige an einem konkreten Beispiel, welches Missverständnis sich so vermeiden lässt.",
        ],
        model:
          "Ein zentrales Prinzip der französischen Gesellschaft ist die « laïcité » (Laizität) seit dem Gesetz von 1905: Staat und Religion sind strikt getrennt, sodass öffentliche Schulen weltanschaulich neutral bleiben, während jeder seinen Glauben privat frei ausüben darf. Wer das weiß, versteht besser, warum es dort keinen konfessionellen Schulunterricht gibt, ohne dies als Religionsfeindlichkeit misszuverstehen. Im privaten Alltag ist außerdem das « quart d’heure de politesse » hilfreich: Bei einer Abendessenseinladung kommt man bewusst 10 bis 15 Minuten später, damit die Gastgeber in Ruhe fertig werden können — anders als bei einem geschäftlichen Termin, bei dem Pünktlichkeit zählt.",
        criteria: [
          "Beide kulturellen Konzepte sind sachlich richtig erklärt.",
          "Die französischen Fachbegriffe sind korrekt verwendet.",
          "Der konkrete Nutzen für interkulturelle Begegnungen wird klar benannt.",
        ],
      },
      2: {
        prompt:
          "Schreibe einen kurzen französischen Beitrag (ca. 80 bis 90 Wörter) für ein deutsch-französisches Austauschblog zum Thema « Comment éviter les petits malentendus culturels lors d’un séjour en France ? ». Gehe auf mindestens zwei Aspekte (z. B. Pünktlichkeit privat vs. beruflich, Esskultur, Werte/Laizität) ein.",
        hints: [
          "Schreibe freundlich, einladend und konkret (« Un premier conseil… », « Enfin, n’oubliez pas… »).",
          "Vermeide Verallgemeinerungen wie « Tous les Français sont toujours… ».",
        ],
        model:
          "Un séjour en France est une expérience formidable, surtout lorsqu’on connaît quelques repères culturels simples. D’abord, distinguez bien les rendez-vous professionnels, où la ponctualité reste essentielle, des invitations privées à dîner : arriver avec dix minutes de retard est souvent perçu comme un geste de politesse. Ensuite, prenez le temps de profiter des repas, car la convivialité autour de la table occupe une grande place dans la vie familiale et amicale. Enfin, abordez les débats sur la laïcité ou les modes de vie avec curiosité : poser des questions ouvertes favorise toujours un dialogue respectueux.",
        criteria: [
          "Mindestens zwei kulturelle Aspekte werden differenziert und praxisnah erklärt.",
          "Klischees und pauschale Verallgemeinerungen werden vermieden.",
          "Stil, Wortschatz und Grammatik passen zu einem gebildeten Blogbeitrag.",
        ],
      },
    },
  },
  {
    id: "frbos13-begegnung-nonverbal",
    title: "Begegnungssituationen meistern: Smalltalk, Einladungen, Gestik und Mimik",
    intro:
      "Gelungene Kommunikation besteht nicht nur aus Grammatik: Begrüßungsrituale, angemessener Smalltalk, Verhalten bei Einladungen sowie Gestik und Mimik prägen den ersten Eindruck.",
    paragraphs: [
      "Bei **Begegnungen in Frankreich** beginnt jeder Kontakt — selbst beim Betreten eines kleinen Ladens oder beim Einsteigen in einen Regionalbus — mit einem hörbaren **« Bonjour (Madame / Monsieur) »**. Ein direktes « Je voudrais … » ohne vorherige Begrüßung gilt schnell als unhöflich.",
      "Im **Smalltalk** im privaten wie beruflichen Kontext sind Themen wie Region, Reisen, Kultur, Gastronomie oder Wetter beliebt; im Gegensatz zu manchen deutschen Runden fragt man neue Bekannte aber eher nicht direkt nach Einkommen, Privatvermögen oder zu persönlichen Details. Bei einer **Einladung zum Essen** bringt man Blumen (meist ungerade Zahl, aber keine Chrysanthemen — Friedhofsblumen!), Pralinen oder eine gute Flasche mit, wartet auf « Bon appétit » und lässt beide Hände sichtbar am Tischrand (nicht unter dem Tisch).",
      "Auch **nichtsprachliche Mittel (Gestik und Mimik)** transportieren Bedeutung: Im privaten Kreis ist « faire la bise » (Wangenkuss links-rechts oder rechts-links je nach Region) üblich, im Beruf dagegen klar der **Händedruck** (« serrer la main »). Typisch französische Gesten sind das Achselzucken mit vorgeschobener Unterlippe (« Bof / Je ne sais pas »), das Zählen ab dem Daumen (Daumen = 1!) oder das leichte Augenlidziehen (« Mon œil ! » = ‚Das glaubst du doch selbst nicht!‘).",
    ],
    diagram: {
      kind: "flow",
      title: "Etikette in französischen Begegnungssituationen",
      caption: "Begrüßung, passender Smalltalk und bewusste Körpersprache.",
      parts: [
        {
          label: "Begrüßung & Distanz",
          cue: "Bonjour · main vs. bise",
          detail:
            "Immer zuerst « Bonjour Madame/Monsieur »! Beruflich Händedruck + « vous », unter Freunden oder Jugendlichen « la bise ».",
        },
        {
          label: "Smalltalk & Einladung",
          cue: "Culture · gastronomie",
          detail:
            "Gute Themen: Stadt, Küche, Kultur, aktuelle Projekte. Tabu beim Erstkontakt: Gehalt und zu indiskrete Privatfragen.",
        },
        {
          label: "Gestik & Mimik",
          cue: "Daumen = 1 · Blickkontakt",
          detail:
            "Aufmerksamer Blickkontakt, lebendige Mimik und typische Gesten (« Bof », « impeccable ») unterstützen die Verständigung.",
        },
      ],
    },
    terms: [
      {
        term: "Faire la bise / serrer la main",
        text: "Wangenkuss im privaten Rahmen (je nach Region 2 bis 4 Mal) vs. Händedruck im formellen und beruflichen Kontext.",
      },
      {
        term: "Communication non verbale",
        text: "Gestik, Mimik, Blickkontakt und Körperabstand, die gesprochene Aussagen verstärken oder nuancieren.",
      },
      {
        term: "Savoir-vivre",
        text: "Kulturspezifische Umgangsformen bei Begrüßung, Smalltalk, Einladungen und Tischkultur.",
      },
    ],
    examples: [
      {
        title: "Höflicher Gesprächseinstieg in einer Pariser Bäckerei vs. Geschäftsessen",
        text: "Bäckerei: « Bonjour Madame, je voudrais une baguette tradition, s’il vous plaît. — Merci beaucoup, bonne journée ! »\nGeschäftsessen: « Merci pour votre accueil à Lyon ; j’ai beaucoup aimé la presqu’île hier soir. »",
        analysis:
          "Beide Situationen zeigen den typischen Dreiklang aus Begrüßung, höflicher Wertschätzung und warmherzigem Abschluss.",
      },
    ],
    takeaway:
      "Beginne jeden Kontakt mit « Bonjour », wähle Smalltalk-Themen und Begrüßungsform nach Kontext (Händedruck vs. bise) und achte bewusst auf Mimik und Gestik.",
    quiz: {
      question: "Du bist zum ersten Mal privat bei französischen Geschäftsfreunden zum Abendessen eingeladen. Welches Mitbringsel solltest du auf keinen Fall wählen?",
      answer: "Einen Strauß Chrysanthemen wegen ihrer Verbindung zu Friedhöfen.",
      wrong: [
        "Eine ausgewählte Schachtel Pralinen aus einer kleinen Confiserie.",
        "Einen bunten saisonalen Blumenstrauß mit ungerader Blütenzahl.",
      ],
      explanation:
        "Chrysanthemen sind in Frankreich eng mit Allerheiligen (« la Toussaint ») und Friedhöfen verbunden.",
    },
    workshop: {
      kind: "classify",
      title: "Verhalten bei Begegnungen: passend oder Fettnäpfchen?",
      instruction:
        "Ordne jede Verhaltensweise in einer französischen Begegnungssituation richtig ein.",
      categories: ["Kulturell passend (savoir-vivre)", "Eher Fettnäpfchen / unpassend"],
      entries: [
        {
          text: "Im kleinen Buchladen zuerst freundlich « Bonjour Monsieur » sagen, bevor du eine Frage stellst.",
          target: 0,
          feedback: "Das klare « Bonjour » beim Eintreten ist im französischen Alltag unverzichtbar.",
        },
        {
          text: "Beim ersten Geschäftsessen einen neuen französischen Partner direkt nach seinem Jahresgehalt fragen.",
          target: 1,
          feedback: "Über Geld und Gehalt spricht man in Frankreich beim Erstkontakt nicht offen.",
        },
        {
          text: "Beim geschäftlichen Erstkontakt die Hand reichen statt spontan « la bise » zu versuchen.",
          target: 0,
          feedback: "Im beruflichen Erstkontakt ist der Händedruck (« serrer la main ») die sichere Wahl.",
        },
        {
          text: "Bei einer Bäckerei mit dem Zeigefinger « 1 » zeigen und sich wundern, warum man manchmal zwei Croissants bekommt, wenn der Daumen mitgezählt wird.",
          target: 1,
          feedback: "In Frankreich zählt man ab dem Daumen (= 1); Daumen + Zeigefinger bedeutet 2!",
        },
      ],
      conclusion:
        "Schon wenige Regeln des französischen « savoir-vivre » schaffen sofort Sympathie und Sicherheit.",
    },
    casework: {
      title: "Erster Abend bei einer Gastfamilie in Tours",
      story:
        "Du beginnst ein vierwöchiges Praktikum in Tours und wohnst die erste Woche bei Familie Bernard. Du triffst gegen 19:45 Uhr ein. Die Gastgeber freuen sich, stellen dir die Wohnung vor und laden dich um 20:15 Uhr an den Tisch ein. Beim Essen fallen dir lebhafte Diskussionen und ausdrucksstarke Gesten der ganzen Familie auf.",
      steps: [
        {
          question: "Was passt als kleine Aufmerksamkeit bei deiner Ankunft?",
          options: [
            "Eine regionale Spezialität aus Bayern oder Pralinen mit einem freundlichen Dank für die Aufnahme.",
            "Nichts sagen und direkt ins Zimmer gehen.",
            "Ein Strauß weißer Chrysanthemen.",
          ],
          answer: 0,
          explanation: "Eine kleine regionale Aufmerksamkeit bietet zugleich einen schönen Einstieg für den Smalltalk.",
        },
        {
          question: "Die Familie diskutiert am Tisch lebhaft und gestikuliert viel über ein aktuelles Thema. Wie deutest du das?",
          options: [
            "Als normales Zeichen von Interesse und Debattenfreude — kein Grund zu denken, die Familie streite ernsthaft.",
            "Als Zeichen, dass sie auf dich wütend sind.",
            "Als Signal, dass du sofort den Raum verlassen musst.",
          ],
          answer: 0,
          explanation: "Lebhaftes Debattieren (« débattre ») mit Mimik und Gestik gehört in Frankreich zur Tischkultur.",
        },
        {
          question: "Welches Gesprächsthema eignet sich am ersten Abend besonders gut für den Smalltalk?",
          options: [
            "Sehenswürdigkeiten in Tours, kulinarische Spezialitäten der Loire-Region und Eindrücke von der Anreise.",
            "Die genaue Höhe der Hypothek für das Haus der Gastfamilie.",
            "Ausführliche Kritik am französischen Essen.",
          ],
          answer: 0,
          explanation: "Region, Kultur und Gastronomie sind wertschätzende, verbindende Gesprächsthemen.",
        },
      ],
      verdict:
        "Höfliche Formen, Interesse an der Region und offener Blick auf Mimik und Debattenkultur machen Begegnungen herzlich.",
    },
    tasks: {
      1: {
        prompt:
          "Schreibe einen kurzen französischen Smalltalk-Dialog (6 bis 8 Zeilen) vor Beginn eines Seminars in Lyon zwischen dir und einer französischen Teilnehmerin: Begrüßung, kurzer Austausch über die Anreise und die Stadt sowie Übergang zum Seminarthema.",
        hints: [
          "Bleibe beim ersten Kennenlernen im höflichen « vous » (oder wechselt erst nach Absprache zum « tu »).",
          "Nutze verbindende Fragen (« Vous venez de loin ? », « C’est la première fois que vous visitez Lyon ? »).",
        ],
        model:
          "Toi : Bonjour Madame, est-ce que cette place est libre ?\nParticipante : Bonjour ! Oui, bien sûr, je vous en prie. Vous participez aussi à l’atelier sur la transition énergétique ?\nToi : Oui, je viens de Munich dans le cadre d’un échange de mon école. C’est ma première visite à Lyon et je trouve la ville magnifique !\nParticipante : Bienvenue à Lyon ! Si vous avez un peu de temps ce soir, je vous conseille vraiment de vous promener dans le Vieux-Lyon.\nToi : Merci beaucoup pour ce conseil ! Le séminaire va commencer, bonne séance à vous.\nParticipante : À vous aussi !",
        criteria: [
          "Begrüßung, Anrede und Themenwahl entsprechen dem französischen Smalltalk-Stil.",
          "Der Dialog wirkt natürlich, wertschätzend und adressatengerecht.",
          "Grammatik und Rechtschreibung sind sauber.",
        ],
      },
      2: {
        prompt:
          "Verfasse einen kurzen interkulturellen Leitfaden auf Deutsch (6 Sätze) für neue BOS-Praktikantinnen und -Praktikanten in Frankreich zu drei Punkten: Begrüßung (beruflich vs. privat), Smalltalk/Einladungen und nonverbale Signale.",
        hints: [
          "Formuliere konkrete, hilfreiche Tipps statt trockener Theorie.",
          "Nenne je ein griffiges Beispiel (z. B. « Bonjour », Händedruck/bise, Zählen ab dem Daumen oder Debattenstil).",
        ],
        model:
          "1. Begrüßung: Beginne jeden Kontakt in Frankreich — auch im Geschäft oder am Empfang — mit einem freundlichen « Bonjour Madame/Monsieur »; im Betrieb reichst du die Hand, während « la bise » dem privaten Kreis vorbehalten bleibt. 2. Smalltalk und Einladungen: Region, Kultur, Reisen und gutes Essen öffnen jedes Gespräch, während Fragen nach Gehalt oder Privatfinanzen beim Erstkontakt tabu sind. 3. Bei privaten Essenseinladungen zeigst du mit einer kleinen Aufmerksamkeit (Pralinen oder Blumen, jedoch keine Chrysanthemen) Wertschätzung. 4. Nonverbale Kommunikation: Lebhafte Gestik, aufmerksamer Blickkontakt und temperamentvolle Tischdebatten drücken meist echtes Interesse aus, keinen Streit. 5. Kleines Alltagsdetail: In Frankreich zählt man an den Fingern ab dem Daumen (= 1), sodass Daumen und Zeigefinger zusammen bereits « zwei » bedeuten.",
        criteria: [
          "Alle drei Bereiche (Begrüßung, Smalltalk/Einladung, Nonverbales) sind konkret abgedeckt.",
          "Die Hinweise sind sachlich richtig und unmittelbar im Alltag anwendbar.",
          "Der Leitfaden bleibt respektvoll und frei von Abwertung.",
        ],
      },
    },
  },
  {
    id: "frbos13-stereotype-vorurteile",
    title: "Stereotype und Vorurteile kritisch hinterfragen",
    intro:
      "Klischees wie „alle Franzosen streiken dauernd“ oder „alle Deutschen sind humorlos“ vereinfachen die Wirklichkeit unzulässig. In der BOS 13 lernst du, Stereotype zu erkennen, zu hinterfragen und angemessen zu reagieren.",
    paragraphs: [
      "Ein **Stereotyp** ist ein stark vereinfachtes, verallgemeinerndes Bild einer Gruppe; ein **Vorurteil (« un préjugé »)** verbindet dieses Bild meist mit einer festen, oft abwertenden Bewertung ohne Prüfung des Einzelfalls. Zwar helfen grobe Muster dem Gehirn beim schnellen Orientieren, doch in Begegnungen verstellen sie den Blick auf echte Menschen.",
      "Gerade im deutsch-französischen Verhältnis halten sich zähe **Klischees** — in Medien, Werbung und Alltagswitzen (Baguette/Streik vs. Pünktlichkeit/Regelstrenge). Wenn man sie kritisch hinterfragt, zeigen sich schnell Gegenbeispiele, regionale Unterschiede und historische Hintergründe (z. B. unterschiedliche Gewerkschafts- und Streikkulturen in Frankreich und Deutschland).",
      "In Gesprächen reagierst du auf Vorurteile souverän in drei Schritten: **1. Verallgemeinerung benennen** (« On ne peut pas généraliser ainsi »), **2. differenzieren oder Gegenbeispiel nennen** (« En réalité, cela dépend beaucoup de … ») und **3. Perspektive öffnen** (« Il vaut mieux regarder la situation concrète »).",
    ],
    diagram: {
      kind: "flow",
      title: "Vorurteile erkennen und souverän entkräften",
      caption: "Vom pauschalen Klischee über Differenzierung zum respektvollen Gespräch.",
      parts: [
        {
          label: "Klischee erkennen",
          cue: "tous · toujours · jamais",
          detail:
            "Achte auf pauschale Signalwörter (« tous les … », « ils sont toujours … ») in Werbung, Witzen oder Alltagsgesprächen.",
        },
        {
          label: "Differenzieren",
          cue: "En réalité · nuancer",
          detail:
            "Stelle pauschalen Urteilen Fakten, regionale Vielfalt und konkrete persönliche Erfahrungen gegenüber.",
        },
        {
          label: "Ruhig reagieren",
          cue: "Pas de généralisation",
          detail:
            "Widersprich sachlich und höflich statt aggressiv: « Je comprends d’où vient ce cliché, mais dans la pratique … ».",
        },
      ],
    },
    terms: [
      {
        term: "Un stéréotype / un cliché",
        text: "Stark vereinfachtes, verallgemeinerndes Bild einer sozialen oder nationalen Gruppe.",
      },
      {
        term: "Un préjugé",
        text: "Vorgefasste, meist wertende Meinung über Menschen oder Gruppen ohne Prüfung der Realität.",
      },
      {
        term: "Déconstruire un cliché",
        text: "Ein Klischee sachlich hinterfragen, seinen Ursprung prüfen und durch differenzierte Beobachtungen ersetzen.",
      },
    ],
    examples: [
      {
        title: "Höfliche Entkräftung eines Klischees im Gespräch",
        text: "« C’est vrai que le droit de grève a une longue tradition historique en France, mais dire que les Français ne veulent pas travailler est un cliché injuste : la productivité horaire française compte parmi les plus élevées d’Europe. »",
        analysis:
          "Historische Einordnung + sachlicher Fakt entkräften das Vorurteil überzeugend, ohne den Gesprächspartner bloßzustellen.",
      },
    ],
    takeaway:
      "Hinterfrage pauschale « toujours / tous »-Urteile konsequent: Benenne die Verallgemeinerung sachlich, nenne Hintergründe oder Gegenbeispiele und urteile nach dem einzelnen Menschen.",
    quiz: {
      question: "Woran erkennst du in einem Text oder Gespräch typischerweise ein unreflektiertes Stereotyp?",
      answer: "An pauschalen Verallgemeinerungen wie « tous les … » oder « toujours » ohne Beleg.",
      wrong: [
        "An der Nennung einer konkreten Studie mit klarer Quellenangabe und Einschränkung.",
        "Am sachlichen Vergleich zweier verschiedener Schulsysteme mit Vor- und Nachteilen.",
      ],
      explanation:
        "Stereotype blenden Vielfalt und Ausnahmen aus und arbeiten mit absoluten Verallgemeinerungen.",
    },
    workshop: {
      kind: "mark",
      title: "Pauschale Verallgemeinerungen vs. Differenzierung markieren",
      instruction:
        "Markiere im kurzen Dialog die pauschalen Klischee-Signale (1) und die differenzierenden Gegenmittel (2).",
      labels: ["Pauschales Klischee-Signal", "Differenzierung"],
      text: [
        { t: "« " },
        {
          t: "Tous les Allemands",
          label: 0,
          feedback: "« Tous les … » schert Millionen Menschen pauschal über einen Kamm.",
        },
        { t: " sont " },
        {
          t: "toujours",
          label: 0,
          feedback: "Das absolute « toujours » lässt keine Ausnahmen zu — klassisches Klischee-Signal.",
        },
        { t: " stricts et ne rient " },
        {
          t: "jamais",
          label: 0,
          feedback: "« jamais » verstärkt die unhaltbare Übertreibung.",
        },
        { t: " au bureau. — " },
        {
          t: "On ne peut pas généraliser ainsi",
          label: 1,
          feedback: "Klare, sachliche Zurückweisung der Verallgemeinerung.",
        },
        { t: " : " },
        {
          t: "cela dépend beaucoup",
          label: 1,
          feedback: "Differenziert nach Betrieb, Region und Persönlichkeit.",
        },
        { t: " de la culture de chaque entreprise et des personnes. »" },
      ],
      conclusion:
        "Wer pauschale Signalwörter sofort erkennt, kann ruhig und präzise dagegenhalten.",
    },
    casework: {
      title: "Werbespot mit nationalen Klischees im Unterricht",
      story:
        "Im Französischunterricht analysiert ihr einen witzigen Werbespot für eine europäische Zugverbindung: Ein Franzose trinkt Rotwein mit Baskenmütze, ein Deutscher misst mit dem Lineal die Sitzabstände. Einige in der Klasse lachen, andere fragen, ob solche Werbung Vorurteile verstärkt.",
      steps: [
        {
          question: "Warum greift Werbung überhaupt gern auf nationale Klischees zurück?",
          options: [
            "Weil Klischees in wenigen Sekunden sofort wiedererkennbar sind und über Übertreibung Humor erzeugen sollen.",
            "Weil alle Bürger tatsächlich so herumlaufen.",
            "Weil Werbeagenturen keine anderen Bilder kennen.",
          ],
          answer: 0,
          explanation: "Werbung nutzt schnelle visuelle Kürzel — genau deshalb muss man sie medienkritisch einordnen.",
        },
        {
          question: "Wo liegt das Problem, wenn solche Bilder unreflektiert bleiben?",
          options: [
            "Sie verfestigen einseitige Vorstellungen und verdecken die heutige kulturelle und soziale Vielfalt beider Länder.",
            "Sie zeigen zu viele historische Fakten.",
            "Sie sind für Zuschauer völlig unverständlich.",
          ],
          answer: 0,
          explanation: "Wiederholte Klischees verengen den Blick und können Vorurteile unbewusst bestärken.",
        },
        {
          question: "Wie formulierst du eine ausgewogene französische Bewertung dieses Spots?",
          options: [
            "« Certes, la publicité joue avec l’humour, mais elle réduit deux sociétés modernes à des clichés dépassés. »",
            "« Cette publicité dit la pure vérité sur les deux pays. »",
            "« Il est interdit de faire de l’humour en Europe. »",
          ],
          answer: 0,
          explanation: "Die Antwort trennt geschickt zwischen ironischem Stilmittel und kritischer Medienreflexion.",
        },
      ],
      verdict:
        "Zwischen augenzwinkernder Ironie und echtem Vorurteil zu unterscheiden gehört zu reifer interkultureller Kompetenz.",
    },
    tasks: {
      1: {
        prompt:
          "Reagiere auf Französisch (4 bis 5 Sätze) höflich, aber bestimmt auf die folgende pauschale Aussage eines Bekannten: « Les jeunes d’aujourd’hui ne s’intéressent plus du tout à la politique et ne pensent qu’à leur téléphone. »",
        hints: [
          "Weise die Verallgemeinerung ruhig zurück (« Je ne partage pas ce jugement trop général »).",
          "Nenne mindestens zwei konkrete Gegenbeispiele (z. B. Klimaengagement, Ehrenamt, BOS-Weiterbildung).",
        ],
        model:
          "Je comprends que l’on puisse avoir cette impression en regardant certains médias, mais on ne peut pas généraliser ainsi. En réalité, beaucoup de jeunes adultes s’engagent activement dans des associations locales, pour le climat ou pour la solidarité. Ils s’informent simplement par d’autres canaux que les générations précédentes, notamment en ligne. Il vaut donc mieux juger les personnes selon leurs actes concrets plutôt que d’après un cliché.",
        criteria: [
          "Die pauschale Verallgemeinerung wird ruhig und sachlich benannt.",
          "Mindestens ein bis zwei konkrete Gegenbeispiele stützen die Differenzierung.",
          "Tonfall, Satzbau und Wortwahl sind respektvoll und überzeugend.",
        ],
      },
      2: {
        prompt:
          "Schreibe einen kurzen französischen Kommentar (ca. 90 Wörter) zu einem deutsch-französischen Stereotyp deiner Wahl (z. B. über Sprache, Arbeitsmoral, Essen oder Pünktlichkeit): Erkläre kurz, woher das Bild stammen könnte, warum es die Wirklichkeit verzerrt, und wie echte Begegnungen Vorurteile abbauen.",
        hints: [
          "Nutze Redemittel wie « Ce stéréotype s’explique en partie par … », « Pourtant, il masque … », « Seule une rencontre réelle permet de … ».",
          "Halte eine klare Dreiteilung aus Ursprung, Kritik und Lösung ein.",
        ],
        model:
          "L’idée selon laquelle les Français refuseraient de parler d’autres langues reste un stéréotype très répandu. Ce cliché s’explique en partie par une longue tradition culturelle attachée à la langue française et par des films doublés. Pourtant, il ne correspond plus du tout à la réalité des jeunes générations, qui étudient l’anglais, voyagent grâce à Erasmus et travaillent dans des équipes internationales. Un stage ou un échange scolaire montre vite que les préjugés disparaissent dès qu’on apprend à connaître des individus plutôt que des étiquettes.",
        criteria: [
          "Ursprung, Verzerrung und Abbau des Stereotyps werden logisch dargestellt.",
          "Konkrete Gegenbelege machen die Argumentation glaubwürdig.",
          "Der französische Kommentar ist sprachlich differenziert und sauber.",
        ],
      },
    },
  },
];
