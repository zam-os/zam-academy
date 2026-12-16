import type { LessonDraft } from "./draft";

export const S7_THEMEN: LessonDraft[] = [
  {
    id: "frbos13-individuum-lebensplaene",
    title: "Individuum und Alltag: Lebensbedingungen, Zukunftspläne und Gesundheit",
    intro:
      "Wohnen, persönliche Erfahrungen, berufliche Ziele nach der BOS, Freizeit, Reisen sowie Gesundheit und Ernährung verbinden Alltagssprache mit reifer Zukunftsplanung.",
    paragraphs: [
      "Die **Lebensbedingungen** junger Erwachsener in Frankreich und Deutschland stehen vor ähnlichen Fragen: bezahlbarer Wohnraum (« un loyer abordable », « la colocation »), finanzielle Eigenständigkeit, Vereinbarkeit von Lernen, Nebenjob und Freizeit sowie bewusste **Zukunftspläne** (« mes objectifs personnels et professionnels »).",
      "Zum Themenfeld gehören außerdem **Freizeit, Sport und Reisen** (« voyager de manière durable », « découvrir d’autres régions », « garder un équilibre ») — in der BOS 13 nicht mehr nur als schlichte Hobbyaufzählung, sondern reflektiert: Welche Rolle spielen Erholung, Gemeinschaft und kulturelle Erfahrungen für unsere persönliche Entwicklung?",
      "Auch **Gesundheit und Ernährung** (« la santé et l’alimentation ») haben gesellschaftliches Gewicht: ausgewogene Ernährung (« manger équilibré, cuisiner frais, produits locaux et de saison »), Umgang mit Stress in Prüfungs- und Berufsphasen (« gérer son stress, préserver son sommeil ») sowie Bewegung im Alltag.",
    ],
    diagram: {
      kind: "compare",
      title: "Lebenswelt junger Erwachsener im Gleichgewicht",
      caption: "Lebensbedingungen, persönliche Ziele und Gesundheit greifen im BOS-13-Alltag ineinander.",
      parts: [
        {
          label: "Lebensbedingungen",
          cue: "logement · autonomie",
          detail:
            "Wohnen (WG, eigene Wohnung), Budget, Pendeln und Übergang zwischen Berufstätigkeit und erneuter Schul-/Studienphase.",
        },
        {
          label: "Ziele & Erfahrungen",
          cue: "projets · voyages · sport",
          detail:
            "Persönliche und berufliche Pläne nach dem Abitur, Auslandsaufenthalte, Freizeit und sinnstiftende Hobbys.",
        },
        {
          label: "Gesundheit & Essen",
          cue: "alimentation · sommeil",
          detail:
            "Ausgewogene Ernährung (frisch, saisonal), Bewegung und gesunder Umgang mit Leistungsdruck.",
        },
      ],
    },
    terms: [
      {
        term: "Les conditions de vie",
        text: "Lebensbedingungen wie Wohnraum, Einkommen, Mobilität und tägliche Zeitstruktur.",
      },
      {
        term: "L’alimentation équilibrée",
        text: "Ausgewogene Ernährung mit frischen, regionalen und wenig verarbeiteten Lebensmitteln.",
      },
      {
        term: "Projets d’avenir",
        text: "Persönliche und berufliche Zukunftspläne nach dem Erwerb der Hochschulreife.",
      },
    ],
    examples: [
      {
        title: "Reflexion über Alltag und Zukunftspläne (BOS 13)",
        text: "« Reprendre mes études en colocation m’a appris à gérer un budget serré, à cuisiner sainement et à garder du temps pour le sport afin de rester concentré sur mon projet d’études. »",
        analysis:
          "Verbindet alle drei Schwerpunkte des Themengebiets (Lebensbedingungen, Ernährung/Gesundheit, Zukunftsziel) in einem reifen Satz.",
      },
    ],
    takeaway:
      "Sprich über Alltag, Zukunftspläne, Freizeit und Gesundheit differenziert: verbinde persönliche Erfahrungen mit konkreten Zielen und bewussten Lebensentscheidungen.",
    quiz: {
      question: "Welcher französische Ausdruck bezeichnet das bezahlbare Zusammenwohnen in einer Wohngemeinschaft?",
      answer: "« la colocation »",
      wrong: ["« la délocalisation »", "« la coalition »"],
      explanation:
        "« la colocation » (kurz « la coloc ») ist die Wohngemeinschaft; « la délocalisation » bedeutet dagegen Standortverlagerung.",
    },
    workshop: {
      kind: "classify",
      title: "Themenwortschatz zu Lebensbedingungen, Freizeit und Gesundheit ordnen",
      instruction: "Ordne jeden französischen Ausdruck dem passenden Teilbereich zu.",
      categories: ["Wohnen & Zukunftspläne", "Freizeit, Sport & Reisen", "Gesundheit & Ernährung"],
      entries: [
        {
          text: "« un loyer abordable » und « la reconversion professionnelle »",
          target: 0,
          feedback: "Bezahlbare Miete und berufliche Umorientierung betreffen Lebensbedingungen und Pläne.",
        },
        {
          text: "« les aliments ultra-transformés » und « préserver son sommeil »",
          target: 2,
          feedback: "Hochverarbeitete Lebensmittel und gesunder Schlaf gehören zu Ernährung und Gesundheit.",
        },
        {
          text: "« le tourisme durable » und « pratiquer une activité en club »",
          target: 1,
          feedback: "Nachhaltiges Reisen und Vereinssport betreffen Freizeit und Sport.",
        },
        {
          text: "« équilibrer son budget étudiant » und « préparer son entrée à l’université »",
          target: 0,
          feedback: "Studienbudget und Studienvorbereitung sind zentrale Zukunftsfragen nach der BOS 13.",
        },
      ],
      conclusion:
        "Mit diesem vernetzten Wortschatz sprichst und schreibst du sicher über alle Facetten des Themengebiets 1.",
    },
    casework: {
      title: "Austausch über gesunden Alltag in der Prüfungsphase",
      story:
        "Ein französischer Brieffreund bereitet sich auf seine Abschlussprüfungen in Lyon vor und schreibt dir: « En ce moment, je révise jusqu’à minuit, je mange surtout des plats préparés et j’ai arrêté le sport. Je suis épuisé mais j’ai peur de perdre du temps si je fais une pause. »",
      steps: [
        {
          question: "Welches Hauptproblem zeigt die Schilderung deines Brieffreunds?",
          options: [
            "Ungesunde Überlastung: Schlafmangel, Fertiggerichte und fehlende Bewegung senken langfristig seine Konzentration.",
            "Er lernt viel zu wenig und schläft zu lang.",
            "Er hat zu viel Freizeit in Lyon.",
          ],
          answer: 0,
          explanation: "Gerade in Prüfungsphasen sind Schlaf, Ernährung und Bewegung Grundlage der Leistungsfähigkeit.",
        },
        {
          question: "Welcher französische Ratschlag passt freundlich und realistisch?",
          options: [
            "« À ta place, je ferais trente minutes de sport deux fois par semaine et je préparerais des repas simples mais frais. »",
            "« Travaille encore plus tard la nuit pour finir plus vite ! »",
            "« Arrête complètement tes études dès demain. »",
          ],
          answer: 0,
          explanation: "Konkrete, machbare Vorschläge im Conditionnel helfen sofort weiter.",
        },
        {
          question: "Wie verbindest du gesunde Lebensgewohnheiten mit langfristigen beruflichen Zielen?",
          options: [
            "Wer schon in der BOS/Ausbildung auf Balance achtet, bleibt auch später im Beruf belastbar und motiviert.",
            "Gesundheit spielt im Berufsleben keine Rolle.",
            "Pausen sind grundsätzlich Zeitverschwendung.",
          ],
          answer: 0,
          explanation: "Gesundheit und Selbstfürsorge sind Voraussetzungen für nachhaltigen Berufs- und Studienerfolg.",
        },
      ],
      verdict:
        "Persönliche Ziele gelingen auf Dauer nur im Zusammenspiel mit tragfähigen Lebens- und Gesundheitsgewohnheiten.",
    },
    tasks: {
      1: {
        prompt:
          "Stelle auf Französisch (ca. 70 bis 85 Wörter) deine persönlichen und beruflichen Pläne für die Zeit nach der BOS 13 dar und erkläre, welche Rolle Ausgleich (Freizeit, Sport, Reisen oder gesunde Lebensweise) dabei für dich spielt.",
        hints: [
          "Nutze Zukunftsformen (« Après le bac, j’envisage de … / je voudrais … »).",
          "Verbinde berufliche Ziele und persönlichen Ausgleich schlüssig.",
        ],
        model:
          "Après l’obtention de mon baccalauréat à la BOS 13, j’envisage de suivre des études d’économie ou d’ingénierie, idéalement avec un semestre dans un pays francophone. Mon expérience professionnelle m’a montré qu’il est essentiel de viser des objectifs ambitieux tout en préservant sa santé. C’est pourquoi je veille à cuisiner des produits frais, à dormir suffisamment et à courir deux fois par semaine. Ces moments de sport et quelques voyages en train pendant les vacances me redonnent l’énergie nécessaire pour avancer sereinement.",
        criteria: [
          "Berufliche bzw. Studienpläne nach der BOS 13 sind konkret beschrieben.",
          "Gesundheit, Ernährung oder Freizeit/Reisen sind sinnvoll integriert.",
          "Sprache, Tempora und Satzverknüpfung sind sauber.",
        ],
      },
      2: {
        prompt:
          "Diskutiere auf Französisch (ca. 90 Wörter) in einem kurzen Blogkommentar: « Bien manger avec un petit budget étudiant : mission impossible ou question d’organisation ? »",
        hints: [
          "Wäge reale Hürden (Preise, Zeitmangel) gegen machbare Lösungen (saisonal kochen, Wochenmarkt, Vorkochen) ab.",
          "Nutze klare Konnektoren (« Certes … », « Cependant … », « En fin de compte … »).",
        ],
        model:
          "Lorsque l’on vit avec un petit budget d’étudiant ou d’élève en reconversion, il est parfois tentant d’acheter des plats industriels peu chers et rapides. Certes, la hausse des prix alimentaires complique les courses quotidiennes. Cependant, bien manger reste tout à fait possible avec un peu d’organisation : cuisiner des légumes de saison, acheter en vrac et préparer plusieurs portions à l’avance revient souvent moins cher que les produits transformés. En fin de compte, prendre trente minutes pour cuisiner protège à la fois son budget et sa santé.",
        criteria: [
          "Schwierigkeiten und konkrete alltagstaugliche Lösungen werden ausgewogen dargestellt.",
          "Themenwortschatz zu Budget und Ernährung ist präzise eingesetzt.",
          "Die Argumentation schließt mit einem klaren Fazit.",
        ],
      },
    },
  },
  {
    id: "frbos13-gesellschaft-soziales-klima",
    title: "Gesellschaft und aktuelles Geschehen: Soziales, Migration, Klima und Technik",
    intro:
      "Ehrenamt, (Jugend-)Arbeitslosigkeit und Armut, Migration, Umweltschutz, Bildung, Technologie und Mediennutzung prägen die gesellschaftlichen Debatten in Frankreich, Deutschland und Europa.",
    paragraphs: [
      "Zu den zentralen **sozialen Belangen** in Frankreich zählen **ehrenamtliches Engagement** (« le bénévolat », « le service civique », « les Restos du Cœur »), der Kampf gegen **(Jugend-)Arbeitslosigkeit und Armut** (« le chômage des jeunes », « la précarité ») sowie die Frage nach **Bildungsgerechtigkeit** (« l’égalité des chances ») zwischen Großstädten, Banlieues und ländlichen Räumen.",
      "Globale Herausforderungen wie **Migration und Integration** (« l’accueil des réfugiés », « l’intégration par la langue et le travail ») sowie der **Umwelt- und Klimaschutz** (« le dérèglement climatique », « la biodiversité », « la sobriété énergétique ») verlangen europäische Zusammenarbeit statt rein nationaler Antworten.",
      "Gleichzeitig verändern **Technologie und Mediennutzung** (Digitalisierung, künstliche Intelligenz, soziale Netzwerke, Datenschutz) Arbeitswelt und Öffentlichkeit tiefgreifend — mit großen Chancen für Wissen und Effizienz, aber auch Risiken wie Desinformation, Filterblasen oder digitaler Spaltung (« la fracture numérique »).",
    ],
    diagram: {
      kind: "compare",
      title: "Drei gesellschaftliche Schlüsseldebatten der Gegenwart",
      caption: "Soziale Teilhabe, ökologische Verantwortung und digitaler Wandel hängen eng zusammen.",
      parts: [
        {
          label: "Soziales & Engagement",
          cue: "bénévolat · solidarité",
          detail:
            "Bekämpfung von Jugend-Arbeitslosigkeit und Armut, faire Bildungschancen, Integration durch Sprache und Arbeit sowie Ehrenamt.",
        },
        {
          label: "Umwelt & Klima",
          cue: "transition · sobriété",
          detail:
            "Klimaschutz, erneuerbare Energien, nachhaltige Mobilität, Ressourcenschonung und sozial gerechte Umsetzung.",
        },
        {
          label: "Technik & Medien",
          cue: "IA · médias · fracture num.",
          detail:
            "Chancen von KI und Digitalisierung vs. Risiken durch Fake News, Datenmissbrauch und fehlenden Zugang für ältere oder ärmere Menschen.",
        },
      ],
    },
    terms: [
      {
        term: "La précarité / le chômage des jeunes",
        text: "Unsichere Lebens- und Arbeitsverhältnisse (z. B. kurze Zeitverträge) sowie Jugendarbeitslosigkeit.",
      },
      {
        term: "La fracture numérique",
        text: "Digitale Spaltung zwischen Menschen mit gutem Zugang/Kompetenz und denen, die digital abgehängt sind.",
      },
      {
        term: "L’engagement citoyen",
        text: "Bürgerschaftliches und ehrenamtliches Engagement für Solidarität, Demokratie oder Umweltschutz.",
      },
    ],
    examples: [
      {
        title: "Differenzierte Einordnung der künstlichen Intelligenz",
        text: "« L’intelligence artificielle peut alléger des tâches répétitives dans l’administration et la médecine, mais elle exige aussi des règles claires pour protéger les données et éviter la désinformation. »",
        analysis:
          "Stellt Chancen und notwendige Leitplanken ausgewogen gegenüber — das Kernprinzip reifer BOS-13-Diskussionen.",
      },
    ],
    takeaway:
      "Gesellschaftliche Fragen (Armut, Migration, Klima, Technologie) lassen sich nur mehrperspektivisch beurteilen: benenne Ursachen, Interessenkonflikte und konkrete Lösungsansätze.",
    quiz: {
      question: "Was bezeichnet der französische Fachbegriff « la fracture numérique » in gesellschaftlichen Debatten?",
      answer: "Die digitale Kluft beim Zugang zu Internet, Geräten und digitalen Kompetenzen.",
      wrong: [
        "Einen technischen Ausfall der Stromversorgung in einem großen Rechenzentrum.",
        "Die gesetzliche Pflicht, alle Tageszeitungen nur noch auf Papier zu drucken.",
      ],
      explanation:
        "« la fracture numérique » beschreibt soziale Ungleichheit beim Zugang zu Internet, Geräten und digitalen Diensten.",
    },
    workshop: {
      kind: "classify",
      title: "Gesellschaftliche Herausforderungen und Lösungsansätze zuordnen",
      instruction: "Ordne jede französische Maßnahme dem passenden gesellschaftlichen Handlungsfeld zu.",
      categories: ["Soziales & Integration", "Umwelt & Klima", "Technologie & Medien"],
      entries: [
        {
          text: "« Proposer des cours de langue gratuits et reconnaître plus vite les diplômes étrangers. »",
          target: 0,
          feedback: "Sprachkurse und rasche Anerkennung von Abschlüssen fördern Integration und Arbeitsmarktchancen.",
        },
        {
          text: "« Développer les trains régionaux et isoler les bâtiments anciens. »",
          target: 1,
          feedback: "Bahnverkehr und Wärmedämmung senken Treibhausgasemissionen direkt.",
        },
        {
          text: "« Former les citoyens à vérifier les sources d’une vidéo avant de la partager. »",
          target: 2,
          feedback: "Medienkompetenz schützt die Öffentlichkeit vor gezielter Desinformation.",
        },
        {
          text: "« Encourager le service civique et soutenir les associations d’aide alimentaire. »",
          target: 0,
          feedback: "Freiwilligendienst und Hilfsvereine stärken Solidarität gegen Armut.",
        },
      ],
      conclusion:
        "Wer Probleme immer mit konkreten Handlungsansätzen verknüpft, argumentiert in Debatten und Aufsätzen deutlich konstruktiver.",
    },
    casework: {
      title: "Debatte im Seminar über Klimaschutz und soziale Gerechtigkeit",
      story:
        "In einer französischen Regionalzeitung wird über die Einführung einer Umweltzone (« Zone à faibles émissions », ZFE) in einer Großstadt diskutiert. Befürworter betonen die deutlich sauberere Luft für Anwohner; Pendler mit älteren Kleinwagen kritisieren, dass sie sich kein neues Elektroauto leisten können.",
      steps: [
        {
          question: "Welcher typische gesellschaftliche Zielkonflikt zeigt sich in diesem Fall?",
          options: [
            "Der Konflikt zwischen dringendem Umwelt-/Gesundheitsschutz und sozialer Bezahlbarkeit für Haushalte mit kleinem Einkommen.",
            "Ein rein technisches Problem bei der Straßenbeleuchtung.",
            "Ein Streit über Schulferien.",
          ],
          answer: 0,
          explanation: "Klimaschutzmaßnahmen brauchen soziale Begleitung, um Akzeptanz in der Bevölkerung zu sichern.",
        },
        {
          question: "Welcher französische Lösungsvorschlag verbindet Ökologie und soziale Gerechtigkeit?",
          options: [
            "« Il faudrait accompagner ces zones d’un meilleur réseau de transports publics et d’aides ciblées pour les ménages modestes. »",
            "« Il faut ignorer complètement la pollution de l’air. »",
            "« Les habitants des zones rurales n’ont qu’à rester chez eux. »",
          ],
          answer: 0,
          explanation: "Ausbau des ÖPNV und gezielte Förderungen für Haushalte mit kleinem Budget lösen den Konflikt konstruktiv.",
        },
        {
          question: "Welche sprachliche Haltung überzeugt in einem Prüfungsaufsatz zu solchen Streitfragen?",
          options: [
            "Beide berechtigten Perspektiven anerkennen (« Certes … mais ») und eine begründete Kompromisslösung vorschlagen.",
            "Nur eine Seite beleidigen.",
            "Keine eigene Meinung formulieren, obwohl der Auftrag danach fragt.",
          ],
          answer: 0,
          explanation: "Abwägen und konstruktiv Stellung nehmen ist die Königsdisziplin in BOS 13.",
        },
      ],
      verdict:
        "Reife gesellschaftliche Argumentation erkennt Zielkonflikte an und sucht tragfähige, solidarische Lösungen.",
    },
    tasks: {
      1: {
        prompt:
          "Schreibe auf Französisch (ca. 80 Wörter) eine Stellungnahme zu einem gesellschaftlichen Thema deiner Wahl (Ehrenamt, Umweltschutz, Migration/Integration oder Mediennutzung): Nenne die zentrale Herausforderung, ein konkretes Beispiel und einen machbaren Lösungsvorschlag.",
        hints: [
          "Strukturiere klar in Problemstellung, Beispiel und Lösung.",
          "Verwende präzise Fachbegriffe (« l’engagement bénévole », « la solidarité », « réduire les émissions »).",
        ],
        model:
          "À mon avis, l’engagement bénévole joue un rôle indispensable pour la cohésion de notre société. Face à la solitude de nombreuses personnes âgées et aux difficultés rencontrées par certains jeunes, les associations locales apportent une aide très concrète, par exemple grâce au soutien scolaire ou aux collectes alimentaires. Certes, manquer de temps libre rend parfois l’engagement difficile quand on travaille ou qu’on prépare le baccalauréat. C’est pourquoi les écoles et les entreprises devraient mieux valoriser le bénévolat et faciliter des missions courtes et flexibles.",
        criteria: [
          "Problem, konkretes Beispiel und Lösungsvorschlag sind schlüssig verbunden.",
          "Themenwortschatz und Konnektoren sitzen sicher.",
          "Die Stellungnahme argumentiert sachlich und differenziert.",
        ],
      },
      2: {
        prompt:
          "Erörtere auf Französisch (ca. 100 Wörter) Chancen und Risiken moderner Technologien (z. B. künstliche Intelligenz oder soziale Medien) für Bildung und Demokratie und ziehe ein begründetes Fazit.",
        hints: [
          "Stelle konkrete Vorteile (Zugang zu Wissen, individuelle Unterstützung, Vernetzung) realen Risiken (Desinformation, Abhängigkeit, digitale Spaltung) gegenüber.",
          "Schließe mit einer konkreten Forderung an Schule, Medien oder Gesellschaft.",
        ],
        model:
          "Les technologies numériques et l’intelligence artificielle transforment profondément l’éducation ainsi que le débat démocratique. D’une part, elles facilitent l’accès au savoir, offrent des outils précieux pour apprendre les langues et permettent aux citoyens de s’organiser rapidement. D’autre part, la multiplication des fausses informations sur les réseaux sociaux fragilise la confiance démocratique, tandis que la fracture numérique exclut encore des personnes moins équipées. En conclusion, le progrès technologique n’est ni bon ni mauvais en soi : tout dépend de l’éducation aux médias et des règles éthiques que notre société saura lui fixer.",
        criteria: [
          "Chancen und Risiken werden anhand konkreter Beispiele ausgewogen erörtert.",
          "Fachvokabular (« désinformation », « fracture numérique », « éducation aux médias ») wird präzise genutzt.",
          "Das Fazit bündelt die Argumentation überzeugend.",
        ],
      },
    },
  },
  {
    id: "frbos13-wirtschaft-beruf-branchen",
    title: "Wirtschaft und Arbeitsleben: Berufswahl, Arbeitsbedingungen und Schlüsselbranchen",
    intro:
      "Ausbildung und Studium, Arbeitsbedingungen sowie prägende französische Wirtschaftsbranchen (Mode, Automobil, Landwirtschaft, Tourismus) verbinden Berufsorientierung mit Landeskunde.",
    paragraphs: [
      "Bei **Ausbildung, Studium und Berufswahl** vergleichen junge Erwachsene praxisorientierte Wege (« l’apprentissage », « le BTS », « le BUT ») mit klassischen Universitätsstudiengängen. Entscheidend sind heute nicht nur das Einstiegsgehalt, sondern auch **Arbeitsbedingungen** (« les conditions de travail »): Weiterbildung (« la formation continue »), Gleichstellung, Gesundheitsschutz, Arbeitsklima und flexible Arbeitsmodelle.",
      "Vier **Schlüsselbranchen** prägen das wirtschaftliche Profil Frankreichs besonders stark: 1. die **Mode- und Luxusindustrie** (LVMH, Kering, Pariser Haute Couture — hohe Exportkraft, zugleich Debatte um Fast Fashion und Nachhaltigkeit), 2. die **Automobil- und Luftfahrtindustrie** (Renault, Stellantis, Airbus in Toulouse — tiefgreifender Wandel hin zu E-Mobilität und klimafreundlicher Luftfahrt).",
      "Hinzu kommen 3. die **Landwirtschaft und Agrarernährung** (Frankreich ist der größte Agrarproduzent der EU: Wein, Getreide, Milchprodukte, Qualitätslabels wie **AOP** und Bio-Landbau im Spannungsfeld von Klimawandel und Einkommen der Betriebe) sowie 4. der **Tourismus** (Frankreich zählt zu den meistbesuchten Reisezielen weltweit — von Paris und der Côte d’Azur bis zu nachhaltigem Kulturtourismus in den Regionen).",
    ],
    diagram: {
      kind: "compare",
      title: "Schlüsselbranchen und Wandel der französischen Wirtschaft",
      caption: "Traditionsstarke Sektoren im Übergang zu Digitalisierung und Nachhaltigkeit.",
      parts: [
        {
          label: "Industrie & Technik",
          cue: "Airbus · Renault · énergie",
          detail:
            "Automobilbau, Luft- und Raumfahrt (Toulouse) und Energietechnik im Umbruch zur Elektromobilität und Dekarbonisierung.",
        },
        {
          label: "Mode, Luxus & Agrar",
          cue: "Haute Couture · AOP · bio",
          detail:
            "Weltbekannte Luxus- und Modehäuser sowie Europas stärkste Landwirtschaft mit geschützten Herkunftssiegeln (« AOP »).",
        },
        {
          label: "Tourismus & Arbeit",
          cue: "tourisme durable · 35 h",
          detail:
            "Starker Tourismussektor mit Fokus auf sanften, saisonübergreifenden Tourismus sowie moderne, attraktive Arbeitsbedingungen.",
        },
      ],
    },
    terms: [
      {
        term: "L’appellation d’origine protégée (AOP)",
        text: "Geschützte Ursprungsbezeichnung für regionale Agrar- und Lebensmittelprodukte (z. B. Comté, Roquefort, Champagne).",
      },
      {
        term: "La transition industrielle",
        text: "Umbau klassischer Industrien (Automobil, Luftfahrt, Textil) hin zu klimaschonenden Technologien.",
      },
      {
        term: "La formation continue",
        text: "Berufliche Weiterbildung im Laufe des gesamten Arbeitslebens (in Frankreich u. a. über das Weiterbildungskonto CPF).",
      },
    ],
    examples: [
      {
        title: "Branchenporträt am Beispiel Tourismus",
        text: "« Le tourisme représente un pilier économique majeur en France, mais certaines régions très fréquentées cherchent désormais à mieux répartir les visiteurs tout au long de l’année pour protéger l’environnement local. »",
        analysis:
          "Zeigt wirtschaftliche Bedeutung und aktuelle ökologische Herausforderung in einem klaren Branchenbeispiel.",
      },
    ],
    takeaway:
      "Frankreichs Wirtschaft vereint starke Schlüsselbranchen (Luftfahrt/Auto, Mode/Luxus, Agrar, Tourismus) mit dem doppelten Wandel hin zu Nachhaltigkeit und modernen Arbeitsbedingungen.",
    quiz: {
      question: "Welche französische Stadt ist international als europäisches Zentrum der Luft- und Raumfahrtindustrie (u. a. Airbus) bekannt?",
      answer: "Toulouse in der Region Occitanie",
      wrong: [
        "Nizza an der südlichen Côte d’Azur",
        "Brest im äußersten Westen der Bretagne",
      ],
      explanation:
        "Toulouse ist das Herz der europäischen Luft- und Raumfahrtindustrie mit Airbus und zahlreichen Zulieferbetrieben.",
    },
    workshop: {
      kind: "classify",
      title: "Unternehmen, Produkte und Herausforderungen den Branchen zuordnen",
      instruction: "Ordne jedes Beispiel der passenden französischen Wirtschaftsbranche zu.",
      categories: ["Automobil & Luftfahrt", "Mode & Luxus", "Landwirtschaft & Ernährung", "Tourismus"],
      entries: [
        {
          text: "Umstellung der Werke auf Elektrofahrzeuge und Batteriefertigung (z. B. Renault, Stellantis).",
          target: 0,
          feedback: "Elektromobilität und Batteriezellen prägen den Wandel der Automobilindustrie.",
        },
        {
          text: "Geschützte Herkunftssiegel (« AOP », « label bio ») und faire Erzeugerpreise für Landwirte.",
          target: 2,
          feedback: "Qualitätslabels und Klimaanpassung stehen im Zentrum der französischen Landwirtschaft.",
        },
        {
          text: "Savoir-faire der Pariser Ateliers im Spannungsfeld zwischen Luxusmarkt und Kritik an Fast Fashion.",
          target: 1,
          feedback: "Frankreich prägt die globale Modewelt und diskutiert zugleich über nachhaltige Textilien.",
        },
        {
          text: "Besucherlenkung an Hotspots wie dem Mont-Saint-Michel und Förderung von Zug- und Radreisen.",
          target: 3,
          feedback: "Nachhaltige Besucherlenkung schützt Kultur- und Naturerbe im Tourismussektor.",
        },
      ],
      conclusion:
        "Wer Branchen mit konkreten Beispielen und aktuellen Herausforderungen verknüpft, punktet in Gesprächen wie Klausuren.",
    },
    casework: {
      title: "Fachgespräch über nachhaltige Mode aus Frankreich",
      story:
        "Ein französisches Textil-Start-up aus Lyon produziert Jeans aus recycelter Baumwolle in Frankreich. Der Preis liegt bei 110 Euro — deutlich höher als bei internationaler Fast Fashion. Im Seminar diskutiert ihr, wie das Unternehmen Kunden überzeugen kann.",
      steps: [
        {
          question: "Welches Hauptargument spricht wirtschaftlich und ökologisch für das lokale Modell?",
          options: [
            "Höhere Haltbarkeit, faire Löhne vor Ort, kürzere Transportwege und Erhalt regionaler Arbeitsplätze.",
            "Man kann die Hose nach zweimaligem Tragen sofort wegwerfen.",
            "Recycelte Baumwolle kostet überhaupt nichts.",
          ],
          answer: 0,
          explanation: "Qualität, faire Arbeitsbedingungen und geringe Transportemissionen begründen den höheren Preis.",
        },
        {
          question: "Welches Risiko muss das Start-up realistisch im Blick behalten?",
          options: [
            "Bei knappem Haushaltsbudget weichen viele Käufer weiterhin auf günstigere Massenware aus.",
            "In Frankreich trägt niemand Jeans.",
            "Lokale Produktion ist gesetzlich verboten.",
          ],
          answer: 0,
          explanation: "Der Zielkonflikt zwischen Kaufkraft und nachhaltigem Preis ist zentral für die Modebranche.",
        },
        {
          question: "Wie könnte das Unternehmen seine Arbeitsbedingungen und Qualität glaubwürdig kommunizieren?",
          options: [
            "Durch volle Transparenz über Herkunft, Werkstattbesuche, Reparaturservice und geprüfte Gütesiegel.",
            "Durch vage grüne Werbeslogans ohne Belege.",
            "Durch Verschweigen des Herstellungsortes.",
          ],
          answer: 0,
          explanation: "Transparenz, Reparaturangebot und unabhängige Siegel schaffen echtes Kundenvertrauen.",
        },
      ],
      verdict:
        "Branchenwissen und Blick für reale Marktkonflikte heben wirtschaftliche Analysen weit über Klischees hinaus.",
    },
    tasks: {
      1: {
        prompt:
          "Stelle auf Französisch (ca. 75 bis 90 Wörter) eine der vier französischen Schlüsselbranchen (Mode, Automobil/Luftfahrt, Landwirtschaft oder Tourismus) kurz vor: Nenne ihre Bedeutung, ein konkretes Produkt oder Beispiel und eine aktuelle Herausforderung der Branche.",
        hints: [
          "Nutze Sachbegriffe wie « un secteur clé », « le savoir-faire », « faire face au défi de … », « s’adapter à … ».",
          "Gliedere in Bedeutung, Beispiel und Zukunftsherausforderung.",
        ],
        model:
          "L’agriculture est un secteur clé de l’économie française et la première d’Europe par sa production. Elle est célèbre dans le monde entier pour la diversité de ses produits régionaux, comme les fromages, les vins ou les céréales, souvent protégés par des labels de qualité tels que l’AOP. Aujourd’hui, les agriculteurs doivent toutefois relever un double défi : s’adapter aux sécheresses liées au changement climatique tout en obtenant des revenus justes face à la concurrence internationale. Le développement de l’agriculture biologique et des circuits courts offre des pistes prometteuses.",
        criteria: [
          "Bedeutung der gewählten Branche und konkretes Beispiel sind fachlich zutreffend.",
          "Eine aktuelle ökologische oder wirtschaftliche Herausforderung wird klar benannt.",
          "Das Französisch ist sachlich, präzise und fehlerarm.",
        ],
      },
      2: {
        prompt:
          "Schreibe eine begründete Stellungnahme auf Französisch (ca. 90 bis 100 Wörter) zur Frage: « Qu’est-ce qui rend aujourd’hui un employeur vraiment attractif pour les jeunes professionnels ? » Gehe neben dem Gehalt auf mindestens drei konkrete Arbeitsbedingungen ein.",
        hints: [
          "Thematisiere z. B. « la formation continue », « l’équilibre vie pro / vie perso », « l’ambiance d’équipe », « le sens du travail ».",
          "Bringe deine eigene Berufserfahrung aus der Zeit vor der BOS ein.",
        ],
        model:
          "Pour les jeunes professionnels d’aujourd’hui, un bon salaire reste bien sûr indispensable, mais il ne suffit plus à lui seul pour rendre une entreprise attractive. Grâce à mon expérience avant la BOS, j’ai constaté que la qualité du management et le respect au sein de l’équipe comptent tout autant. De plus, les salariés recherchent des perspectives réelles de formation continue et une certaine flexibilité dans l’organisation des horaires. Enfin, de plus en plus de candidats souhaitent travailler dans une entreprise engagée sur le plan écologique et social. Un employeur qui investit dans ces conditions fidélise durablement ses talents.",
        criteria: [
          "Mindestens drei konkrete Arbeitsbedingungen werden differenziert begründet.",
          "Ein realistischer Bezug zur Berufspraxis stärkt die Glaubwürdigkeit.",
          "Aufbau, Konnektoren und Sprachniveau entsprechen der BOS 13.",
        ],
      },
    },
  },
  {
    id: "frbos13-globale-wirtschaft-werbung",
    title: "Werbung, Wirtschaftsgeographie, Handelsbeziehungen und Globalisierung (A)",
    intro:
      "Im Aufbaukurs (Pflichtfach Internationale Wirtschaft) analysierst du Werbung kritisch, ordnest Wirtschaftsräume ein und bewertest internationale Handelsbeziehungen zwischen Wachstum und Nachhaltigkeit.",
    paragraphs: [
      "**Werbung (« la publicité »)** informiert nicht nur über Produkte, sondern weckt gezielt Emotionen und Bedürfnisse — durch Slogans, Influencer-Marketing, Personalisierung im Netz und psychologische Strategien (Verknappung, Statusversprechen, « greenwashing »). Eine kritische Analyse fragt stets nach Zielgruppe, Botschaft, Versprechen und ausgeblendeten Kosten.",
      "Die **Wirtschaftsgeographie** zeigt deutliche räumliche Muster in Frankreich und der Frankophonie: Starke Metropol- und Innovationsachsen (Île-de-France, Lyon/Grenoble, Toulouse, Achse Rhein–Rhône) stehen strukturschwächeren ländlichen Regionen (« la diagonale du vide ») gegenüber. In der EU bildet der **deutsch-französische Handel** eine der engsten wirtschaftlichen Verflechtungen weltweit.",
      "Die **globale Wirtschaft** (« la mondialisation ») bietet Arbeitsteilung, Innovation und breite Märkte, erzeugt aber zugleich Abhängigkeiten in Lieferketten, Standortverlagerungen (« la délocalisation »), Preisdruck auf Arbeitsstandards und hohe Transportemissionen. Zentrale Zukunftsfrage im Aufbaukurs ist deshalb die Verbindung von **internationalem Handel und Nachhaltigkeit** (Lieferkettengesetze, fairer Handel « commerce équitable », regionale Wertschöpfung « relocalisation »).",
    ],
    diagram: {
      kind: "compare",
      title: "Internationale Wirtschaft im Spannungsfeld (Aufbaukurs IW)",
      caption: "Wirtschaftsräume, Handelsbeziehungen und nachhaltige Grenzen zusammendenken.",
      parts: [
        {
          label: "Werbung & Konsum",
          cue: "cible · slogan · greenwashing",
          detail:
            "Strategien der Werbung erkennen, digitale Personalisierung durchschauen und nachhaltige Versprechen kritisch prüfen.",
        },
        {
          label: "Handel & Geographie",
          cue: "export · axe DE–FR · pôles",
          detail:
            "Wirtschaftszentren, Verkehrsachsen und die enge deutsch-französische sowie europäische Handelsverflechtung einordnen.",
        },
        {
          label: "Global & Nachhaltig",
          cue: "chaîne d’approvisionnement",
          detail:
            "Spannungsfeld zwischen Kostenvorteilen der Globalisierung, Resilienz, fairem Handel (« commerce équitable ») und Klimaschutz.",
        },
      ],
    },
    terms: [
      {
        term: "La mondialisation / la délocalisation",
        text: "Weltweite Verflechtung von Märkten und Lieferketten bzw. Verlagerung von Produktionsstätten ins Ausland.",
      },
      {
        term: "Le commerce équitable",
        text: "Fairer Handel mit garantierten Mindestpreisen, sicheren Arbeitsbedingungen und ökologischen Kriterien.",
      },
      {
        term: "L’écoblanchiment (greenwashing)",
        text: "Irreführende Werbestrategie, die ein Produkt oder Unternehmen ökologischer darstellt, als es tatsächlich ist.",
      },
    ],
    examples: [
      {
        title: "Wirtschaftskommentar zur Rückverlagerung von Produktion",
        text: "« Les pénuries récentes ont montré les limites d’une délocalisation totale : de plus en plus d’entreprises européennes cherchent désormais un équilibre entre commerce mondial et production de proximité. »",
        analysis:
          "Verknüpft Lieferketten-Erfahrung, Fachbegriffe (« pénuries », « délocalisation ») und strategische Abwägung.",
      },
    ],
    takeaway:
      "Internationale Wirtschaft verbindet Effizienz mit Verantwortung: Durchschaue Werbestrategien, kenne wirtschaftsgeographische Achsen und wäge Globalisierung gegen Resilienz und Nachhaltigkeit ab.",
    quiz: {
      question: "Was bezeichnet der französische Wirtschaftsbegriff « l’écoblanchiment » (greenwashing)?",
      answer: "Eine irreführende Werbestrategie, die ein Produkt grüner erscheinen lässt als es ist.",
      wrong: [
        "Das staatliche Recyclingprogramm für Glasflaschen und Verpackungen in Großstädten.",
        "Die vollständige Abschaffung aller Steuern für nachhaltige Exportbetriebe in Europa.",
      ],
      explanation:
        "« écoblanchiment » ist die offizielle französische Entsprechung für Greenwashing.",
    },
    workshop: {
      kind: "classify",
      title: "Folgen der Globalisierung und Instrumente nachhaltigen Handels ordnen",
      instruction: "Ordne jede Aussage dem passenden wirtschaftlichen Aspekt zu.",
      categories: ["Chance globaler Handelsbeziehungen", "Risiko / Kritik der Globalisierung", "Instrument für Nachhaltigkeit"],
      entries: [
        {
          text: "« L’accès à un vaste marché européen permet aux PME spécialisées d’exporter leurs innovations. »",
          target: 0,
          feedback: "Größere Absatzmärkte und Spezialisierung sind klassische Vorteile internationaler Handelsbeziehungen.",
        },
        {
          text: "« La concentration de la production de composants dans un seul pays crée de fortes vulnérabilités en cas de crise. »",
          target: 1,
          feedback: "Einseitige Lieferkettenabhängigkeit ist ein zentrales Risiko ungebremster Auslagerung.",
        },
        {
          text: "« Des labels indépendants de commerce équitable garantissent un revenu digne aux producteurs et des critères écologiques. »",
          target: 2,
          feedback: "Unabhängige Fair-Trade-Siegel stärken soziale und ökologische Standards im Welthandel.",
        },
        {
          text: "« La course aux prix les plus bas pèse souvent sur les normes sociales et multiplie les transports maritimes. »",
          target: 1,
          feedback: "Preisdumping zu Lasten von Sozialstandards und Klima bildet einen Hauptkritikpunkt.",
        },
      ],
      conclusion:
        "Im Aufbaukurs Internationale Wirtschaft zählen genau solche abwägenden Strukturargumente.",
    },
    casework: {
      title: "Fallstudie: Einkaufspolitik eines europäischen Sportartikel-Händlers",
      story:
        "Ein französischer Sportartikel-Händler steht vor einer strategischen Wahl: Lieferant A produziert extrem günstig in Übersee ohne transparentes Sozialaudit; Lieferant B fertigt in Portugal mit zertifizierten Löhnen und kurzen Lkw-Wegen nach Frankreich, verlangt aber 22 % höhere Einkaufspreise.",
      steps: [
        {
          question: "Welches langfristige Geschäftsrisiko birgt die Wahl von Lieferant A trotz des günstigen Preises?",
          options: [
            "Reputationsschaden bei Kunden, mögliche Verstöße gegen europäische Lieferkettenstandards und längere Lieferausfälle.",
            "Zu kurze Transportwege nach Frankreich.",
            "Zu hohe Transparenz in der Lieferkette.",
          ],
          answer: 0,
          explanation: "Versteckte Risiken (Imageverlust, Rechtssicherheit, Lieferausfälle) können scheinbare Kostenvorteile schnell auffressen.",
        },
        {
          question: "Wie könnte das Unternehmen den höheren Einkaufspreis bei Lieferant B strategisch abfedern?",
          options: [
            "Durch transparente Qualitäts- und Herkunftskommunikation, längere Produktgarantie und höhere Kundenbindung statt reiner Rabattschlachten.",
            "Durch irreführende Werbung ohne reale Belege.",
            "Durch heimliches Kürzen der Produktqualität.",
          ],
          answer: 0,
          explanation: "Glaubwürdige Qualität, Transparenz und Langlebigkeit schaffen echte Zahlungsbereitschaft.",
        },
        {
          question: "Welcher wirtschaftsgeographische Vorteil entsteht bei Lieferant B (Portugal → Frankreich)?",
          options: [
            "Kürzere europäische Transportwege, schnellere Nachlieferungen und geringere CO2-Emissionen im Binnenmarkt.",
            "Höhere Zollgrenzen innerhalb der EU.",
            "Längere Seefrachtzeiten.",
          ],
          answer: 0,
          explanation: "Innerhalb des EU-Binnenmarkts entfallen Zölle und die Lieferketten reagieren deutlich flexibler.",
        },
      ],
      verdict:
        "Nachhaltige Wirtschaftspolitik rechnet nicht nur kurzfristige Stückkosten, sondern auch Resilienz, Reputation und Umweltfolgen mit ein.",
    },
    tasks: {
      1: {
        prompt:
          "Verfasse auf Französisch einen kurzen Wirtschaftskommentar (ca. 90 Wörter) zu den Vor- und Nachteilen der Globalisierung für europäische Verbraucher und Unternehmen. Nutze dabei mindestens drei Fachbegriffe aus dieser Lektion (z. B. « la mondialisation », « la délocalisation », « les chaînes d’approvisionnement », « le commerce équitable »).",
        hints: [
          "Stelle Konsumentenvorteile/Exportchancen den Abhängigkeiten und Umweltkosten gegenüber.",
          "Formuliere im Schluss einen ausgewogenen Ausblick.",
        ],
        model:
          "La mondialisation a profondément transformé les échanges économiques en Europe. D’un côté, elle offre aux consommateurs un vaste choix de produits à des prix compétitifs et permet aux entreprises innovantes d’exporter dans le monde entier. De l’autre, la délocalisation excessive a fragilisé nos chaînes d’approvisionnement, accru les transports polluants et affaibli certains bassins industriels régionaux. Pour concilier prospérité et responsabilité, l’Union européenne doit encourager une relocalisation ciblée des productions stratégiques et promouvoir le commerce équitable. Une économie ouverte n’est durable que si elle respecte des règles sociales et écologiques claires.",
        criteria: [
          "Mindestens drei wirtschaftliche Fachbegriffe sind präzise verwendet.",
          "Chancen und Risiken werden differenziert gegeneinander abgewogen.",
          "Der Stil entspricht dem gehobenen Aufbaukurs-Niveau.",
        ],
      },
      2: {
        prompt:
          "Analysiere auf Französisch (ca. 100 Wörter) die Rolle von Werbung und Influencer-Marketing im Konsumverhalten junger Erwachsener: Wie funktionieren moderne Werbestrategien, wo liegt die Gefahr von « écoblanchiment », und wie können Verbraucher kritisch bleiben?",
        hints: [
          "Gehe auf Personalisierung durch Algorithmen, Emotionen und vermeintliche Natürlichkeit ein.",
          "Nenne am Schluss zwei konkrete Prüfkriterien für kritische Konsumenten.",
        ],
        model:
          "Aujourd’hui, la publicité ne passe plus seulement par les affiches ou la télévision, mais surtout par les réseaux sociaux et les influenceurs. Grâce aux algorithmes, les marques ciblent précisément les envies des jeunes adultes et associent leurs produits à un style de vie séduisant plutôt qu’à des caractéristiques techniques. Un risque majeur est l’écoblanchiment : certains slogans mettent en avant des termes vagues comme « naturel » ou « vert » sans aucune preuve vérifiable. Pour rester libres dans leurs choix, les consommateurs doivent donc comparer les labels indépendants, s’interroger sur leur besoin réel et privilégier la durabilité des objets.",
        criteria: [
          "Moderne Werbemechanismen und das Risiko von « écoblanchiment » sind fundiert erklärt.",
          "Konkrete Strategien für kritisches Konsumverhalten schließen den Text ab.",
          "Wortschatz, Satzbau und Kohärenz überzeugen auf Aufbaukurs-Niveau.",
        ],
      },
    },
  },
  {
    id: "frbos13-regionen-feste-persoenlichkeiten",
    title: "Regionen, Städte, Traditionen und bedeutende Persönlichkeiten",
    intro:
      "Frankreichs Regionen und die Frankophonie besitzen eine beeindruckende Vielfalt an Städten, Festen, Kulturerbe und Persönlichkeiten aus Wissenschaft, Kunst, Politik und Wirtschaft.",
    paragraphs: [
      "Neben Paris prägen charakterstarke **Regionen und Städte** das moderne Frankreich: **Lyon** (Gastronomie, Seide, Pharma, Vieux-Lyon), **Strasbourg** (Elsass, Europaparlament), **Bordeaux** (Weinbau, Atlantik, Architektur), **Marseille** (Mittelmeerhafen, kulturelle Vielfalt), **Toulouse** (« la ville rose », Luftfahrt), die **Bretagne** (keltische Tradition, Küsten) sowie **Überseegebiete** (z. B. La Réunion) und **Québec / Genf / Brüssel**.",
      "Jährliche **Feste, Feiertage und Traditionen** spiegeln Geschichte und Gesellschaft wider: der **14 juillet** (Nationalfeiertag zum Sturm auf die Bastille 1789), die **Fête de la Musique** (21. Juni, kostenlose Straßenkonzerte in ganz Frankreich — ein weltweiter Export!), der **8 mai** (Ende des Zweiten Weltkriegs in Europa), der **11 novembre** (Waffenstillstand 1918), « la galette des Rois » im Januar oder die **Journées européennes du patrimoine** im September.",
      "Bedeutende **Persönlichkeiten** aus Geschichte, Politik, Wissenschaft, Kunst und Kultur verbinden Vergangenheit und Gegenwart: **Marie Curie** (zweifache Nobelpreisträgerin in Physik und Chemie), **Simone Veil** (Überlebende der Shoah, erste Präsidentin des gewählten Europaparlaments, Vorkämpferin für Frauenrechte), **Victor Hugo** (Schriftsteller, « Les Misérables »), **Thomas Pesquet** (französischer Astronaut) oder **Olympe de Gouges** (Erklärung der Rechte der Frau 1791).",
    ],
    diagram: {
      kind: "compare",
      title: "Landeskunde im Dreiklang: Räume, Feste, Persönlichkeiten",
      caption: "Konkrete Beispiele machen dein landeskundliches Wissen lebendig und abrufbar.",
      parts: [
        {
          label: "Regionen & Städte",
          cue: "Lyon · Strasbourg · Toulouse",
          detail:
            "Jede Region besitzt eigene Geschichte, Architektur, Küche und wirtschaftliche Schwerpunkte — weit über Paris hinaus.",
        },
        {
          label: "Feste & Feiertage",
          cue: "14 juillet · 21 juin · 8 mai",
          detail:
            "Politische Gedenktage (14. Juli, 8. Mai, 11. November) und lebendige Kulturfeste (Fête de la Musique, Journées du patrimoine).",
        },
        {
          label: "Persönlichkeiten",
          cue: "Marie Curie · Simone Veil",
          detail:
            "Vorbilder aus Wissenschaft, Literatur, Politik und Europa — wertvolle Bezugspunkte in Präsentationen und Diskussionen.",
        },
      ],
    },
    terms: [
      {
        term: "Le 14 juillet",
        text: "Französischer Nationalfeiertag (Fête nationale) in Erinnerung an den Sturm auf die Bastille (1789) und das Föderationsfest (1790).",
      },
      {
        term: "La Fête de la Musique",
        text: "Am 21. Juni 1982 in Frankreich begründetes landesweites Musikfest mit kostenlosen Konzerten im öffentlichen Raum.",
      },
      {
        term: "Le patrimoine",
        text: "Kulturelles, architektonisches und natürliches Erbe eines Landes oder einer Region.",
      },
    ],
    examples: [
      {
        title: "Kurzporträt einer prägenden Persönlichkeit",
        text: "« Simone Veil (1927–2017) est devenue un symbole de courage politique et de réconciliation européenne : ministre de la Santé en 1974 puis première présidente du Parlement européen élu en 1979, elle repose aujourd’hui au Panthéon à Paris. »",
        analysis:
          "Verbindet historische Fakten, politische Leistung und Erinnerungsort (« le Panthéon ») knapp und präzise.",
      },
    ],
    takeaway:
      "Kenntnisse zu Regionen, Feiertagen und Persönlichkeiten geben Gesprächen, Referaten und Textanalysen konkrete kulturelle Tiefe.",
    quiz: {
      question: "Wofür steht die « Fête de la Musique » am 21. Juni in Frankreich?",
      answer: "Für kostenlose Live-Konzerte auf Straßen und Plätzen am Sommeranfang.",
      wrong: [
        "Für die traditionelle große Militärparade auf den Pariser Champs-Élysées.",
        "Für das traditionelle Dreikönigsessen im Januar mit « galette des Rois ».",
      ],
      explanation:
        "Die Fête de la Musique wurde 1982 in Frankreich eingeführt und findet jedes Jahr am 21. Juni unter freiem Himmel statt.",
    },
    workshop: {
      kind: "classify",
      title: "Landeskundliche Beispiele richtig zuordnen",
      instruction: "Ordne jeden Namen oder Begriff seinem passenden landeskundlichen Bereich zu.",
      categories: ["Region / Stadt & Profil", "Fest / Gedenktag", "Persönlichkeit & Leistung"],
      entries: [
        {
          text: "« Strasbourg : siège du Parlement européen et capitale de l’Alsace »",
          target: 0,
          feedback: "Straßburg verbindet elsässische Kultur mit seiner zentralen europäischen Rolle.",
        },
        {
          text: "« Le 11 novembre : commémoration de l’armistice de 1918 »",
          target: 1,
          feedback: "Der 11. November ist in Frankreich ein gesetzlicher Gedenk- und Feiertag an das Ende des Ersten Weltkriegs.",
        },
        {
          text: "« Marie Curie : première femme lauréate d’un prix Nobel (et double lauréate) »",
          target: 2,
          feedback: "Marie Curie prägte Physik und Chemie nachhaltig und ruht ebenfalls im Pariser Panthéon.",
        },
        {
          text: "« Les Journées européennes du patrimoine (septembre) »",
          target: 1,
          feedback: "An diesem Wochenende öffnen zahlreiche historische Gebäude und Institutionen kostenlos ihre Türen.",
        },
      ],
      conclusion:
        "Mit diesen präzisen Beispielen hast du für jede landeskundliche Frage und Präsentation sofort Stoff parat.",
    },
    casework: {
      title: "Kulturprogramm für eine dreitägige Studienfahrt planen",
      story:
        "Deine BOS-Klasse plant eine dreitägige Exkursion nach Straßburg oder Lyon. Im Planungsteam sollt ihr einen ausgewogenen Programmvorschlag erarbeiten, der Geschichte/Kulturerbe, modernes Wirtschaftsleben und Alltagskultur verbindet.",
      steps: [
        {
          question: "Welche drei Programmpunkte ergeben für Straßburg ein ausgewogenes BOS-13-Profil?",
          options: [
            "Besuch des Europäischen Parlaments, Führung durch die Altstadt/Münster und Gespräch bei einem grenzüberschreitenden Unternehmen.",
            "Drei Tage lang nur in einem Einkaufszentrum bleiben.",
            "Ausschließlich den Eiffelturm besichtigen (der in Paris steht).",
          ],
          answer: 0,
          explanation: "Politik (EU-Parlament), Kulturerbe (Cathédrale/Petite France) und regionale Wirtschaft greifen ideal ineinander.",
        },
        {
          question: "Welcher Gedenk- oder Aktionstag könnte im Juni perfekt als kultureller Abendtermin genutzt werden?",
          options: [
            "Die « Fête de la Musique » am 21. Juni mit kostenlosen Konzerten in der ganzen Stadt.",
            "Der « 14 juillet » mitten im Juni.",
            "« La galette des Rois » im Hochsommer.",
          ],
          answer: 0,
          explanation: "Am 21. Juni verwandeln sich alle französischen Städte in offene Bühnen.",
        },
        {
          question: "Welche Persönlichkeit passt inhaltlich hervorragend zu einem Besuch im Europäischen Parlament?",
          options: [
            "Simone Veil (erste Präsidentin des direkt gewählten Europäischen Parlaments 1979) oder Robert Schuman.",
            "Napoleon Bonaparte als Gründer der EU.",
            "Ludwig XIV. als Parlamentspräsident.",
          ],
          answer: 0,
          explanation: "Simone Veil und Robert Schuman stehen zentral für die europäische Einigung.",
        },
      ],
      verdict:
        "Lebendige Landeskunde verbindet historische Wurzeln mit dem heutigen europäischen Alltag.",
    },
    tasks: {
      1: {
        prompt:
          "Verfasse auf Französisch ein kurzes Porträt (ca. 75 bis 90 Wörter) einer bedeutenden französischsprachigen Persönlichkeit aus Wissenschaft, Politik, Kunst oder Kultur (z. B. Marie Curie, Simone Veil, Victor Hugo, Olympe de Gouges oder Thomas Pesquet). Nenne Herkunft/Epoche, Hauptleistung und warum sie bis heute inspiriert.",
        hints: [
          "Nutze biographische Wendungen: « Né(e) en … », « Elle/Il s’est battu(e) pour … », « Aujourd’hui encore, elle/il incarne … ».",
          "Achte auf den sauberen Wechsel zwischen Vergangenheit (passé composé/imparfait) und Gegenwart.",
        ],
        model:
          "Marie Curie (1867–1934) est l’une des scientifiques les plus célèbres de l’histoire. Née en Pologne, elle est venue étudier la physique et les mathématiques à Paris, où elle a mené des recherches révolutionnaires sur la radioactivité avec son mari Pierre Curie. Elle est devenue la première femme à recevoir un prix Nobel et reste la seule personne récompensée dans deux disciplines scientifiques différentes, la physique et la chimie. Aujourd’hui encore, son courage et sa persévérance inspirent de nombreuses jeunes femmes dans les métiers scientifiques.",
        criteria: [
          "Biographische Eckdaten und zentrale Leistung sind historisch zutreffend.",
          "Die heutige Bedeutung der Persönlichkeit wird klar herausgearbeitet.",
          "Zeitenfolge und Ausdruck sind sprachlich sicher.",
        ],
      },
      2: {
        prompt:
          "Stelle auf Französisch (ca. 90 Wörter) ein französisches Fest oder eine regionale Tradition vor (z. B. « le 14 juillet », « la Fête de la Musique » oder « les Journées du patrimoine ») und vergleiche sie kurz mit einem deutschen Pendant.",
        hints: [
          "Erkläre Ursprung bzw. Anlass, wie gefeiert wird und welche gesellschaftliche Bedeutung der Tag hat.",
          "Nutze Vergleichsmarker (« Contrairement à … », « Comme en Allemagne … »).",
        ],
        model:
          "Chaque année, le 14 juillet est célébré en France comme la fête nationale. Cette date commémore la prise de la Bastille en 1789, symbole de la fin de la monarchie absolue, ainsi que la fête de la Fédération en 1790. Dans tout le pays, les communes organisent des feux d’artifice, des bals populaires et, à Paris, le traditionnel défilé sur les Champs-Élysées. Contrairement au 3 octobre en Allemagne, qui reste une journée plus sobre et officielle, le 14 juillet associe mémoire républicaine et grande fête populaire en plein été.",
        criteria: [
          "Ursprung, Ablauf und Bedeutung des Festes sind korrekt dargestellt.",
          "Der deutsch-französische Vergleich ist sachlich und anschaulich.",
          "Das Französisch ist idiomatisch und klar gegliedert.",
        ],
      },
    },
  },
  {
    id: "frbos13-geschichte-politik-kultur",
    title: "Geschichte, Politik, Kunst und Kultur: Revolution, Zentralismus, Film und Comic",
    intro:
      "Um das heutige Frankreich zu verstehen, brauchst du Schlüsselstationen seiner Geschichte (Revolution, Zweiter Weltkrieg), das Prinzip des Zentralismus sowie zwei prägende Kulturformen: das französische Kino und die « bande dessinée ».",
    paragraphs: [
      "Zwei historische Wegmarken prägen Frankreichs politisches Selbstverständnis tief: die **Französische Revolution (1789)** mit der Erklärung der Menschen- und Bürgerrechte (« Déclaration des droits de l’homme et du citoyen ») und dem Leitspruch **« Liberté, Égalité, Fraternité »** sowie der **Zweite Weltkrieg (1939–1945)** mit deutscher Besatzung, dem Kollaborationsregime von Vichy, der **Résistance** und dem Appell Charles de Gaulles vom 18. Juni 1940 — aus dessen Lehren später die deutsch-französische Aussöhnung erwuchs.",
      "Ein politisch-geographisches Strukturmerkmal ist der historische **Zentralismus** (« le centralisme »): Politik, Verwaltung, Verkehrsnetze (TGV-Stern nach Paris) und Wirtschaft konzentrierten sich jahrhundertelang stark auf Paris, auch wenn Dezentralisierungsreformen seit den 1980er-Jahren den **Régions** und **Départements** mehr eigene Zuständigkeiten gegeben haben.",
      "In Kunst und Kultur genießen zwei Medien in der Frankophonie herausragendes Ansehen: das **Kino** (« le septième art », erfunden von den Brüdern Lumière 1895 in Lyon, Festival de Cannes, staatliche Kulturförderung « l’exception culturelle ») und der **Comic** (« la bande dessinée / la BD », als « le neuvième art » — von franko-belgischen Klassikern wie « Astérix » und « Tintin » bis zu politisch-biographischen Graphic Novels wie « Persepolis »).",
    ],
    diagram: {
      kind: "timeline",
      title: "Schlüsselstationen französischer Geschichte und Kultur",
      caption: "Von 1789 über 1945 bis zur lebendigen Kultur- und Medienlandschaft der Gegenwart.",
      parts: [
        {
          label: "1789 · Revolution",
          cue: "Droits de l’homme · État",
          detail:
            "Ende des Absolutismus, Menschen- und Bürgerrechte, republikanische Werte (« Liberté, Égalité, Fraternité ») und zentraler Nationalstaat.",
        },
        {
          label: "1940–45 · 2. Weltkrieg",
          cue: "Résistance · Libération",
          detail:
            "Besatzung, Vichy-Regime und Widerstand der Résistance — historischer Ausgangspunkt für Demokratie, Menschenrechte und europäische Einigung.",
        },
        {
          label: "Kultur & Gegenwart",
          cue: "7e art (Film) · 9e art (BD)",
          detail:
            "Kulturpolitik (« exception culturelle »), Dezentralisierung der Regionen, lebendiges Kino und anspruchsvolle franko-belgische BD.",
        },
      ],
    },
    terms: [
      {
        term: "Le centralisme / la décentralisation",
        text: "Starke Bündelung politischer und wirtschaftlicher Macht in Paris bzw. schrittweise Verlagerung von Kompetenzen an die Regionen.",
      },
      {
        term: "L’exception culturelle",
        text: "Französische Kulturpolitik, die Film, Buchhandel und Kunst als Kulturgüter (nicht bloße Marktware) gezielt fördert.",
      },
      {
        term: "Le septième et le neuvième art",
        text: "Das Kino (7. Kunst) und die « bande dessinée » / Comic (9. Kunst) — beide genießen in Frankreich und Belgien hohen kulturellen Rang.",
      },
    ],
    examples: [
      {
        title: "Kultur und Geschichte in einem Satz verknüpfen",
        text: "« En France, la bande dessinée n’est pas réservée aux enfants : des œuvres engagées comme ‹ Persepolis › ou ‹ Les Cahiers d’Esther › traitent de politique, d’histoire et de société avec une grande finesse. »",
        analysis:
          "Korrigiert das Vorurteil, Comics seien reine Kinderunterhaltung, und zeigt Kenntnis der modernen « BD ».",
      },
    ],
    takeaway:
      "Republikanische Werte (1789), Erinnerung an Widerstand und Befreiung (1945), das Spannungsfeld Zentralismus/Regionen sowie Film und BD prägen das kulturelle Selbstverständnis Frankreichs.",
    quiz: {
      question: "Was bedeutet der Begriff « l’exception culturelle » in der französischen Politik?",
      answer: "Kultur wird als Kulturgut staatlich gefördert und nicht allein dem Markt überlassen.",
      wrong: [
        "Ausländische Filme und internationale Bücher sind in Frankreich gesetzlich verboten.",
        "Nur die Hauptstadt Paris darf staatliche Museen, Theater und Filmfestivals betreiben.",
      ],
      explanation:
        "« l’exception culturelle » sichert Vielfalt in Kino, Literatur und Radio (u. a. über Filmförderung CNC und feste Buchpreise).",
    },
    workshop: {
      kind: "classify",
      title: "Historische, politische und kulturelle Schlüsselbegriffe zuordnen",
      instruction: "Ordne jeden Begriff dem passenden Themenfeld zu.",
      categories: ["Geschichte (1789 & 1939–45)", "Politik & Zentralismus", "Film & Comic (BD)"],
      entries: [
        {
          text: "« La Déclaration des droits de l’homme et du citoyen (1789) »",
          target: 0,
          feedback: "Das Gründungsdokument der Französischen Revolution prägt bis heute die Verfassung.",
        },
        {
          text: "« Le réseau TGV en étoile autour de Paris »",
          target: 1,
          feedback: "Das sternförmige Bahnnetz auf Paris ist ein sichtbares Beispiel des historischen Zentralismus.",
        },
        {
          text: "« Les frères Lumière (1895) et le Festival de Cannes »",
          target: 2,
          feedback: "Beide stehen für die besondere Rolle Frankreichs in der Geschichte des Films (7e art).",
        },
        {
          text: "« La Résistance et l’appel du 18 juin 1940 »",
          target: 0,
          feedback: "Der Widerstand gegen Besatzung und Vichy-Regime ist zentral für das französische Geschichtsbewusstsein.",
        },
      ],
      conclusion:
        "Geschichte, Staatsaufbau und Kultur erklären gemeinsam, warum bestimmte Debatten in Frankreich so leidenschaftlich geführt werden.",
    },
    casework: {
      title: "Diskussion über Zentralismus vs. Regionen in Frankreich",
      story:
        "Ein französischer Partnerstudent aus Clermont-Ferrand erzählt dir, dass er für eine direkte Zugreise nach Bordeaux oft schneller über Paris fährt als quer durch das Land. Du möchtest dieses Phänomen sachlich einordnen und mit Deutschland vergleichen.",
      steps: [
        {
          question: "Welches historische Strukturprinzip Frankreichs zeigt sich an diesem Zugbeispiel?",
          options: [
            "Der jahrhundertealte Zentralismus mit starker Ausrichtung von Verwaltung, Infrastruktur und Wirtschaft auf die Hauptstadt Paris.",
            "Der ausgeprägte Föderalismus nach deutschem Vorbild.",
            "Ein Mangel an Eisenbahnstrecken im Raum Paris.",
          ],
          answer: 0,
          explanation: "Die sternförmige Ausrichtung auf Paris (« le réseau en étoile ») ist ein klassisches Merkmal des Zentralismus.",
        },
        {
          question: "Worin liegt der strukturelle Hauptunterschied zu Deutschland?",
          options: [
            "Deutschland ist föderal aufgebaut (16 Bundesländer mit mehreren starken Wirtschaftszentren wie München, Frankfurt, Hamburg, Berlin).",
            "In Deutschland hat nur Berlin eine Universität.",
            "Frankreich besitzt gar keine Regionen oder Bürgermeister.",
          ],
          answer: 0,
          explanation: "Föderalismus (DE) vs. historischer Zentralismus mit schrittweiser Dezentralisierung (FR) ist ein Schlüsselkontrast.",
        },
        {
          question: "Welche positive Seite hat die schrittweise Dezentralisierung in Frankreich seit den 1980er-Jahren?",
          options: [
            "Regionen (wie Occitanie oder Grand Est) können Regionalverkehr, Berufsschulen (« lycées ») und regionale Wirtschaft gezielter vor Ort fördern.",
            "Die Abschaffung der gemeinsamen Sprache.",
            "Die Schließung aller Museen außerhalb von Paris.",
          ],
          answer: 0,
          explanation: "Die Regionen tragen heute u. a. Verantwortung für Regionalzüge (TER), Gymnasien/Berufsschulen und Wirtschaftsförderung.",
        },
      ],
      verdict:
        "Der Vergleich Zentralismus ↔ Föderalismus macht Politik, Medien und Alltag in beiden Ländern sofort transparenter.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre auf Französisch (ca. 80 Wörter) den Unterschied zwischen dem französischen Zentralismus und dem deutschen Föderalismus und nenne ein konkretes Beispiel aus Politik, Infrastruktur oder Kultur.",
        hints: [
          "Nutze Begriffe wie « le centralisme », « le fédéralisme », « la capitale », « les régions / les Länder », « la décentralisation ».",
          "Beziehe z. B. das TGV-Netz, die Schulpolitik oder die Verteilung der Wirtschaftszentren ein.",
        ],
        model:
          "Contrairement à l’Allemagne, qui est un État fédéral composé de seize Länder dotés de larges compétences, la France s’est construite sur un modèle très centralisé autour de Paris. Ce centralisme se voit encore aujourd’hui dans le réseau ferroviaire en étoile, où de nombreuses lignes rapides mènent d’abord vers la capitale, ainsi que dans l’éducation nationale. Toutefois, depuis les années 1980, la décentralisation a renforcé le rôle des régions, qui gèrent notamment les lycées et les trains régionaux. Les deux systèmes ont donc leurs atouts entre unité nationale et proximité locale.",
        criteria: [
          "Zentralismus (FR) und Föderalismus (DE) sind sachlich korrekt gegenübergestellt.",
          "Mindestens ein anschauliches Beispiel (Verkehr, Bildung, Regionen) belegt den Unterschied.",
          "Sprache und Fachbegriffe sitzen präzise.",
        ],
      },
      2: {
        prompt:
          "Verfasse auf Französisch einen kurzen Kulturbeitrag (ca. 90 bis 100 Wörter) über die besondere Bedeutung des Kinos (« le 7e art ») oder der « bande dessinée » (« le 9e art ») im französischsprachigen Raum und erkläre kurz die Rolle der « exception culturelle ».",
        hints: [
          "Nenne ein konkretes Werk oder Festival (z. B. Festival de Cannes, Angoulême, « Intouchables », « Astérix », « Persepolis »).",
          "Erkläre, warum kulturelle Vielfalt für eine Gesellschaft wertvoll ist.",
        ],
        model:
          "Dans le monde francophone, la bande dessinée — souvent appelée « le neuvième art » — occupe une place culturelle bien plus importante qu’en Allemagne. Des classiques franco-belges comme « Astérix » ou « Tintin » aux romans graphiques contemporains comme « Persepolis », la BD s’adresse à tous les âges et aborde aussi l’histoire ou la politique. De même, le cinéma bénéficie en France de « l’exception culturelle », un système d’aides publiques qui soutient la création indépendante face aux grands studios internationaux. Cette politique permet de préserver une grande diversité d’auteurs, de festivals et de salles de cinéma.",
        criteria: [
          "Bedeutung von Film oder BD wird an konkreten Werken/Institutionen belegt.",
          "Das Prinzip der « exception culturelle » ist treffend erklärt.",
          "Der Text ist lebendig, korrekt und auf BOS-13-Niveau geschrieben.",
        ],
      },
    },
  },
  {
    id: "frbos13-kolonialisierung-maghreb",
    title: "Kolonialisierung, Maghreb, Frankophonie und deutsch-französische Beziehungen (A / F)",
    intro:
      "Die internationale Rolle Frankreichs ist ohne zwei große historische Linien nicht zu verstehen: die Kolonialgeschichte (insbesondere im Maghreb) und die deutsch-französische Aussöhnung als Motor Europas.",
    paragraphs: [
      "Im 19. und 20. Jahrhundert errichtete Frankreich ein riesiges Kolonialreich, vor allem in **Nordafrika (Maghreb: Algerien, Marokko, Tunesien)** sowie in West- und Zentralafrika und Indochina. Die **Entkolonialisierung** verlief teils durch Verhandlungen (Marokko und Tunesien 1956, viele Staaten Subsahara-Afrikas 1960), teils durch blutige **Unabhängigkeitskriege** — besonders den **Algerienkrieg (1954–1962)**, der mit den Verträgen von Évian endete.",
      "Die **Auswirkungen der Kolonialisierung** prägen Gegenwart und Sprache bis heute: Millionen Menschen maghrebinischer Herkunft leben in Frankreich und bereichern Gesellschaft, Musik, Literatur (z. B. Tahar Ben Jelloun, Leïla Slimani) und Wirtschaft; zugleich wirken Erinnerungskonflikte, soziale Ungleichheit und postkoloniale Debatten zwischen Frankreich und Afrika nach. Die **Frankophonie** wandelt sich heute von einem Paris-zentrierten Erbe zu einer vielstimmigen Partnerschaft auf Augenhöhe.",
      "Parallel dazu gelang nach 1945 eines der bedeutendsten Friedensprojekte der Geschichte: die **deutsch-französische Aussöhnung** — vom **Schuman-Plan (1950)** über den **Élysée-Vertrag (22. Januar 1963)** mit der Gründung des **DFJW / OFAJ** (Deutsch-Französisches Jugendwerk) bis zum **Vertrag von Aachen (2019)**, der grenzüberschreitende Zusammenarbeit in Bildung, Wirtschaft, Klima und Europa vertieft.",
    ],
    diagram: {
      kind: "timeline",
      title: "Von der Konfrontation zur internationalen Partnerschaft",
      caption: "Schlüsseldaten zu Entkolonialisierung, Frankophonie und deutsch-französischer Freundschaft.",
      parts: [
        {
          label: "1954–1962 · Entkolon.",
          cue: "Maghreb · Accords d’Évian",
          detail:
            "Unabhängigkeit Tunesiens/Marokkos (1956), afrikanischer Staaten (1960) und Ende des Algerienkriegs (1962) — prägende Spuren bis heute.",
        },
        {
          label: "1963 · Traité de l’Élysée",
          cue: "Adenauer & de Gaulle · OFAJ",
          detail:
            "Vertrag über die deutsch-französische Zusammenarbeit (22. Januar 1963) und Gründung des Jugendwerks OFAJ für Millionen Begegnungen.",
        },
        {
          label: "2019–heute · Partner",
          cue: "Aachen · Francophonie",
          detail:
            "Vertrag von Aachen (2019) für grenznahe Projekte und moderne, gleichberechtigte Kooperation innerhalb der weltweiten Frankophonie.",
        },
      ],
    },
    terms: [
      {
        term: "La décolonisation / guerre d’Algérie",
        text: "Unabhängigkeitsprozess der ehemaligen französischen Kolonien (1954–1962 in Algerien, Verträge von Évian).",
      },
      {
        term: "Le traité de l’Élysée (1963)",
        text: "Grundlagenvertrag der deutsch-französischen Freundschaft (de Gaulle & Adenauer), ergänzt durch den Vertrag von Aachen (2019).",
      },
      {
        term: "L’OFAJ / DFJW",
        text: "Office franco-allemand pour la jeunesse — ermöglicht seit 1963 Jugendaustausch, Praktika und Sprachbegegnungen.",
      },
    ],
    examples: [
      {
        title: "Einordnung der deutsch-französischen und frankophonen Perspektive",
        text: "« Alors que la mémoire de la décolonisation exige un dialogue honnête entre la France et les pays du Maghreb, l’amitié franco-allemande prouve qu’une réconciliation durable est possible même après des guerres terribles. »",
        analysis:
          "Stellt beide großen Themenlinien des Lehrplans historisch differenziert nebeneinander.",
      },
    ],
    takeaway:
      "Sowohl die Aufarbeitung der Kolonialgeschichte (Maghreb, Afrika) als auch die lebendige deutsch-französische Partnerschaft (Élysée 1963, Aachen 2019, OFAJ) zeigen, wie Geschichte Gegenwart und Zusammenarbeit formt.",
    quiz: {
      question: "Welche beiden Verträge bilden die Meilensteine der deutsch-französischen Freundschaft?",
      answer: "Der Élysée-Vertrag (22. Januar 1963) und der Vertrag von Aachen (22. Januar 2019).",
      wrong: [
        "Die Verträge von Évian (1962) und das Trennungsgesetz (1905).",
        "Die Menschenrechtserklärung (1789) und der Vertrag von Versailles (1919).",
      ],
      explanation:
        "Der Élysée-Vertrag (1963) besiegelte die Aussöhnung und schuf das OFAJ; der Vertrag von Aachen (2019) baute die Kooperation weiter aus.",
    },
    workshop: {
      kind: "classify",
      title: "Historische Ereignisse und Institutionen richtig zuordnen",
      instruction: "Ordne jeden Meilenstein dem passenden historischen Kontext zu.",
      categories: ["Kolonialisierung & Maghreb", "Deutsch-französische Beziehungen", "Moderne Frankophonie"],
      entries: [
        {
          text: "« Les accords d’Évian (1962) mettent fin à la guerre d’Algérie. »",
          target: 0,
          feedback: "Die Verträge von Évian besiegelten 1962 die Unabhängigkeit Algeriens.",
        },
        {
          text: "« L’OFAJ (DFJW) soutient des échanges scolaires, universitaires et professionnels depuis 1963. »",
          target: 1,
          feedback: "Das Deutsch-Französische Jugendwerk entstand direkt aus dem Élysée-Vertrag.",
        },
        {
          text: "« L’Organisation internationale de la Francophonie (OIF) promeut la diversité linguistique et la coopération. »",
          target: 2,
          feedback: "Die OIF vernetzt über 80 Staaten und Regierungen auf fünf Kontinenten.",
        },
        {
          text: "« Le traité d’Aix-la-Chapelle (2019) facilite les projets transfrontaliers de travail et de transport. »",
          target: 1,
          feedback: "Der Vertrag von Aachen (Aix-la-Chapelle) stärkt besonders Grenzregionen und europäische Zusammenarbeit.",
        },
      ],
      conclusion:
        "Saubere historische Zuordnung verleiht deinen Aufsätzen und Gesprächen zur internationalen Politik echtes Gewicht.",
    },
    casework: {
      title: "Gespräch über Erinnerungskultur und Gegenwart im Maghreb",
      story:
        "In einer französischsprachigen Ausstellung in Marseille über die Beziehungen zwischen Frankreich und dem Maghreb liest du Zitate von Jugendlichen aus Familien mit algerischen, marokkanischen und französischen Wurzeln. Sie sprechen von « double culture » — zugleich Stolz auf beide Traditionen und Wunsch nach weniger Vorurteilen.",
      steps: [
        {
          question: "Warum sind die kulturellen und familiären Verbindungen zwischen Frankreich und dem Maghreb heute so eng?",
          options: [
            "Wegen der langen gemeinsamen Kolonialgeschichte, der gemeinsamen Sprache und der Arbeitsmigration seit den 1950er-/1960er-Jahren.",
            "Weil der Maghreb in Nordeuropa liegt.",
            "Weil es dort nie historische Konflikte gab.",
          ],
          answer: 0,
          explanation: "Geschichte, Sprache und Migration schufen tiefe menschliche und kulturelle Verflechtungen.",
        },
        {
          question: "Was bedeutet « la double culture » für viele junge Menschen in Frankreich?",
          options: [
            "Das bewusste Verbinden zweier kultureller und sprachlicher Prägungen als persönliche Bereicherung — trotz gelegentlicher Identitätsfragen oder Stereotype.",
            "Dass man eine der beiden Kulturen vollständig aufgeben muss.",
            "Ein rein wirtschaftliches Handelsabkommen.",
          ],
          answer: 0,
          explanation: "Doppelte kulturelle Prägung bereichert Gesellschaft und Arbeitswelt, verlangt aber Offenheit statt Ausgrenzung.",
        },
        {
          question: "Welche Parallele lässt sich vorsichtig zur deutsch-französischen Aussöhnung ziehen?",
          options: [
            "Ehrliche historische Aufarbeitung, Jugendaustausch und gegenseitiger Respekt können langfristig aus schmerzhafter Geschichte Partnerschaft entstehen lassen.",
            "Beide historischen Entwicklungen sind in jedem Detail identisch.",
            "Geschichte spielt für die Gegenwart überhaupt keine Rolle.",
          ],
          answer: 0,
          explanation: "Historische Parallelen bleiben differenziert, zeigen aber die Kraft von Dialog und Erinnerungsarbeit.",
        },
      ],
      verdict:
        "Wer Kolonialgeschichte, Frankophonie und deutsch-französische Partnerschaft sachlich kennt, versteht Europas Gegenwart viel tiefer.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre auf Französisch (ca. 80 Wörter), warum der 22. Januar (Élysée-Vertrag 1963 und Vertrag von Aachen 2019) für Deutschland, Frankreich und Europa bis heute wichtig ist, und nenne zwei konkrete Beispiele gelebter Zusammenarbeit (z. B. OFAJ, Städtepartnerschaften, ARTE, Ausbildungsaustausch).",
        hints: [
          "Erwähne Charles de Gaulle, Konrad Adenauer, das OFAJ und ein konkretes Alltags- oder Berufsbeispiel.",
          "Betone, dass Freundschaft nicht selbstverständlich bleibt, sondern gepflegt werden muss.",
        ],
        model:
          "Le 22 janvier marque une date essentielle pour l’Europe : en 1963, Charles de Gaulle et Konrad Adenauer ont signé le traité de l’Élysée, ouvrant une ère d’amitié durable entre deux pays autrefois ennemis. Ce partenariat a été renouvelé en 2019 par le traité d’Aix-la-Chapelle. Aujourd’hui, cette coopération se vit très concrètement grâce à l’OFAJ, qui finance des échanges scolaires et des stages professionnels, ainsi que grâce à la chaîne culturelle ARTE ou aux jumelages entre nos villes. Face aux défis actuels, cette confiance reste un moteur précieux pour l’Union européenne.",
        criteria: [
          "Élysée-Vertrag (1963) und Vertrag von Aachen (2019) sind historisch korrekt eingeordnet.",
          "Mindestens zwei konkrete Beispiele heutiger Zusammenarbeit sind genannt.",
          "Stil und Ausdruck sind klar, sachlich und flüssig.",
        ],
      },
      2: {
        prompt:
          "Stelle auf Französisch (ca. 90 bis 100 Wörter) die historische Verbindung zwischen Frankreich und dem Maghreb (Kolonialisierung, Unabhängigkeit, heutige kulturelle und sprachliche Auswirkungen) sachlich und differenziert dar.",
        hints: [
          "Nenne die drei Maghreb-Länder (Algérie, Maroc, Tunisie), den Entkolonialisierungsprozess (1956 / 1962) und heutige kulturelle/gesellschaftliche Folgen.",
          "Bleibe historisch ausgewogen und respektvoll.",
        ],
        model:
          "Les relations entre la France et les pays du Maghreb — l’Algérie, le Maroc et la Tunisie — restent profondément marquées par la période coloniale et la décolonisation. Alors que le Maroc et la Tunisie ont obtenu leur indépendance en 1956, celle de l’Algérie n’a été acquise qu’en 1962 après une guerre longue et douloureuse conclue par les accords d’Évian. Aujourd’hui encore, ces liens historiques se traduisent par une forte présence de la langue française au Maghreb et par l’apport majeur des citoyens d’origine maghrébine à la société, à l’économie et à la culture françaises. Un travail de mémoire apaisé est essentiel pour construire un partenariat d’égal à égal.",
        criteria: [
          "Historische Fakten (Maghreb, 1956/1962, Évian) sind korrekt benannt.",
          "Kulturelle, sprachliche und gesellschaftliche Auswirkungen bis heute sind differenziert dargestellt.",
          "Der Ton ist sachlich, ausgewogen und auf Aufbaukurs-Niveau.",
        ],
      },
    },
  },
  {
    id: "frbos13-sprachreflexion-varietaeten",
    title: "Sprachreflexion: soziokulturelle und regionale Varietäten des Französischen (A / F)",
    intro:
      "Das Französische ist keine starre Einheitssprache: Zwischen Paris, Marseille, Brüssel, Genf, Montréal und Dakar — und zwischen Jugend-, Alltags- und Fachsprache — lebt eine faszinierende sprachliche Vielfalt.",
    paragraphs: [
      "Sprachwissenschaftlich unterscheidet man zwei Hauptachsen von **Varietäten**: **regionale (diatopische) Varietäten** je nach Raum und **soziokulturelle (diastratische/diaphasische) Varietäten** je nach Generation, sozialem Umfeld und Kommunikationssituation.",
      "Zu den **regionalen Varietäten** zählen charmante Unterschiede im Wortschatz und in der Aussprache: In **Belgien und der Schweiz** sagt man **« septante » (70)** und **« nonante » (90)** (in Teilen der Schweiz auch **« huitante » (80)**) sowie **« déjeuner »** für das Frühstück und **« dîner »** für das Mittagessen! In **Québec** spricht man von « un courriel » (E-Mail), « un char » (Auto) oder « la fin de semaine » (Wochenende); in **Südfrankreich** sagt man « une chocolatine » statt « un pain au chocolat ».",
      "Zu den **soziokulturellen Varietäten** gehören Jugendsprache, **Argot** und besonders **Verlan** — ein produktives Wortspiel durch Silbenumkehrung (« l’envers → verlan »!): « fou → **ouf** », « bizarre → **zarbi** », « femme → **meuf** », « merci → **cimer** », « métro → **tromé** », « bloqué → **kéblo** ». Im Aufbaukurs und fortgeführten Kurs gilt: Verlan und Regionalismen **verstehen und reflektieren** zu können ist super — im formellen Berufs- und Prüfungsfranzösischen bleibst du aber bewusst beim **français standard**!",
    ],
    diagram: {
      kind: "compare",
      title: "Vielfalt der französischen Sprache im Überblick",
      caption: "Regionale Färbungen, Jugendsprache/Verlan und Standardfranzösisch gezielt einordnen.",
      parts: [
        {
          label: "Regionale Varietäten",
          cue: "septante · courriel · chocolatine",
          detail:
            "Belgien/Schweiz (« septante, nonante, déjeuner = Frühstück »), Québec (« fin de semaine, courriel »), Südfrankreich (« chocolatine »).",
        },
        {
          label: "Soziokulturell / Verlan",
          cue: "l’envers → verlan · ouf · cimer",
          detail:
            "Umgangs-, Gruppen- und Jugendsprache (Argot, Verlan, Anglizismen) als Ausdruck von Gruppenzugehörigkeit und sprachlicher Kreativität.",
        },
        {
          label: "Français standard",
          cue: "gemeinsame Brücke",
          detail:
            "Die überregionale Standardsprache sichert weltweite Verständigung in Medien, Wirtschaft, Studium und Prüfungen.",
        },
      ],
    },
    terms: [
      {
        term: "Le verlan",
        text: "Französische Jugend- und Alltagssprache durch Silbenumkehrung (« l’envers → verlan », « fou → ouf », « énervé → vénère »).",
      },
      {
        term: "Variétés régionales",
        text: "Regionale Unterschiede in Wortschatz und Aussprache (z. B. « septante/nonante » in Belgien/Schweiz, « courriel » in Québec).",
      },
      {
        term: "Anglicismes & politique linguistique",
        text: "Entlehnungen aus dem Englischen (« le week-end, le marketing ») und französische bzw. québécoise Gegenbildungen (« la fin de semaine, le logiciel »).",
      },
    ],
    examples: [
      {
        title: "Regionales und soziokulturelles Französisch im Vergleich zum Standard",
        text: "Québec: « Je t’envoie un courriel en fin de semaine ! »\nBelgien/Schweiz: « Rendez-vous à huit heures trente, ça coûte nonante francs. »\nVerlan (Jugendsprache): « C’est un truc de ouf, je suis trop vénère ! » → Standard: « C’est incroyable, je suis très énervé ! »",
        analysis:
          "Alle drei Varianten zeigen die Lebendigkeit des Französischen — und warum die sichere Übersetzung ins Standardfranzösische so hilfreich ist.",
      },
    ],
    takeaway:
      "Regionale Varietäten (Belgien, Schweiz, Québec, Südfrankreich) und soziokulturelle Formen wie Verlan zeigen die Vielfalt der Frankophonie — verstehe sie aufmerksam, aber nutze im Beruf und in Prüfungen sicher das Standardfranzösische.",
    quiz: {
      question: "Wie entsteht das Wort « ouf » in der französischen Jugend- und Umgangssprache (« c’est un truc de ouf »)?",
      answer: "Durch Silbenumkehrung im Verlan aus dem Wort « fou ».",
      wrong: [
        "Als regionales Zahlwort in Belgien für die Zahl achtzig.",
        "Als juristisches Fachwort aus der französischen Verfassung.",
      ],
      explanation:
        "« fou » rückwärts gesprochen ergibt « ouf » — eines der bekanntesten Verlan-Wörter überhaupt.",
    },
    workshop: {
      kind: "classify",
      title: "Varietäten erkennen und sicher einordnen",
      instruction: "Ordne jeden französischen Ausdruck seiner genauen sprachlichen Herkunft bzw. Varietät zu.",
      categories: ["Belgien / Schweiz", "Québec (Kanada)", "Verlan / Jugendsprache"],
      entries: [
        {
          text: "« septante » (70) und « nonante » (90)",
          target: 0,
          feedback: "Die logischen Zehnerwörter « septante » und « nonante » sind Standard in Belgien und der Romandie.",
        },
        {
          text: "« un courriel » (E-Mail) und « un magasinage » (Shopping)",
          target: 1,
          feedback: "Québec prägt eigenständige französische Neubildungen statt englischer Lehnwörter.",
        },
        {
          text: "« vénère » (énervé), « zarbi » (bizarre) und « cimer » (merci)",
          target: 2,
          feedback: "Alle drei sind typische Silbenumkehrungen des Verlan.",
        },
        {
          text: "« déjeuner » am Morgen und « dîner » am Mittag (statt « petit-déjeuner / déjeuner »)",
          target: 0,
          feedback: "Diese Mahlzeitenbezeichnungen sind typisch für Belgien, die Schweiz und auch Teile Québecs.",
        },
      ],
      conclusion:
        "Sprachreflexion schützt vor Missverständnissen im gesamten französischsprachigen Raum und weckt Freude an der Sprache.",
    },
    casework: {
      title: "Kleine Sprachüberraschungen auf einer Rundreise durch die Frankophonie",
      story:
        "Während eines Austauschprogramms triffst du drei junge Frankophone: Léa aus Genf sagt « On se voit pour dîner à midi, le billet coûte septante francs »; Hugo aus Montréal fragt « Tu fais quoi en fin de semaine ? Envoie-moi un courriel »; Karim aus einem Pariser Vorort sagt begeistert « Ce concert, c’était trop ouf ! »",
      steps: [
        {
          question: "Wann und für wie viel Franken trefft ihr euch laut Léa aus Genf?",
          options: [
            "Zum Mittagessen um 12 Uhr (« dîner » in der Schweiz), das Ticket kostet 70 Franken (« septante »).",
            "Erst abends um 20 Uhr für 60 Franken.",
            "Am nächsten Morgen für 90 Franken.",
          ],
          answer: 0,
          explanation: "In der Westschweiz heißt das Mittagessen « dîner » und 70 « septante ».",
        },
        {
          question: "Was möchte Hugo aus Montréal von dir wissen und bekommen?",
          options: [
            "Was du am Wochenende vorhast, und du sollst ihm eine E-Mail (« courriel ») schicken.",
            "Ob du am Monatsende einen Brief per Post schickst.",
            "Ob du sein Auto reparierst.",
          ],
          answer: 0,
          explanation: "« fin de semaine » = Wochenende; « courriel » = courrier électronique (E-Mail).",
        },
        {
          question: "Wie überträgst du Karims « C’était trop ouf ! » in eine formelle Besprechung im Unterricht?",
          options: [
            "« Ce concert était vraiment extraordinaire / impressionnant. »",
            "« Ce concert était complètement fou-fou, cimer ! »",
            "« Ce concert était septante ! »",
          ],
          answer: 0,
          explanation: "Verlan im Hörverständnis erkennen, im eigenen sachlichen Sprechen/Schreiben aber sauber ins Standardfranzösische übertragen!",
        },
      ],
      verdict:
        "Sprachliche Vielfalt zeigt, wie lebendig und weltweit verankert das Französische im 21. Jahrhundert ist.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre auf Deutsch (5 bis 6 Sätze) anhand von mindestens zwei regionalen Beispielen (z. B. Belgien/Schweiz, Québec, Südfrankreich) und zwei Beispielen aus dem Verlan, warum es „das eine“ Französisch in der Praxis nicht gibt, und welche Rolle das Standardfranzösische dabei spielt.",
        hints: [
          "Nenne konkrete Wörter (« septante », « courriel », « chocolatine », « ouf », « vénère »).",
          "Unterscheide klar zwischen Verstehen (rezeptiv) und eigenem Gebrauch in Prüfungen/Beruf.",
        ],
        model:
          "Französisch wird weltweit auf fünf Kontinenten gesprochen und verändert sich je nach Region und sozialer Gruppe. In Belgien und der Westschweiz verwendet man ganz regulär « septante » (70) und « nonante » (90), in Québec sagt man zum Schutz vor Anglizismen « un courriel » (E-Mail) und « la fin de semaine » (Wochenende), und im Süden Frankreichs bestellt man « une chocolatine » statt « un pain au chocolat ». Auf der soziokulturellen Ebene schafft vor allem die Jugendsprache mit dem Verlan (Silbenumkehrung wie « fou → ouf » oder « énervé → vénère ») Gruppenzugehörigkeit. Das Standardfranzösische bleibt dabei die gemeinsame Brücke, die weltweite Verständigung in Medien, Beruf und Studium sicherstellt.",
        criteria: [
          "Mindestens zwei regionale und zwei soziokulturelle/Verlan-Beispiele sind korrekt erklärt.",
          "Die Funktion des Standardfranzösischen als überregionale Brücke ist klar benannt.",
          "Die Darstellung bleibt sachlich und wertschätzend gegenüber sprachlicher Vielfalt.",
        ],
      },
      2: {
        prompt:
          "Diskutiere auf Französisch (ca. 90 bis 100 Wörter) die Frage: « Les anglicismes et le langage des jeunes menacent-ils la langue française ou montrent-ils simplement qu’elle est vivante ? »",
        hints: [
          "Beleuchte beide Seiten: Sorge um Verständlichkeit und Eigenständigkeit (z. B. in Québec oder durch die Académie française) vs. natürliche Sprachentwicklung.",
          "Schließe mit einem differenzierten eigenen Urteil.",
        ],
        model:
          "Depuis plusieurs décennies, la présence d’anglicismes comme « meeting » ou « marketing » ainsi que l’essor du verlan suscitent de vifs débats en France. D’un côté, certains craignent que l’abus de mots anglais n’appauvrisse la précision du français et ne crée des incompréhensions entre générations ; l’exemple du Québec montre d’ailleurs qu’il est possible d’inventer des termes élégants comme « courriel ». De l’autre, toute langue vivante évolue au contact du monde et de la créativité des jeunes locuteurs. À mon avis, la vraie compétence consiste à savoir adapter son langage : apprécier cette diversité tout en maîtrisant un français standard clair et soigné.",
        criteria: [
          "Beide Positionen (Sprachschutz vs. lebendige Sprachentwicklung) sind differenziert dargestellt.",
          "Konkrete sprachliche Beispiele (Anglizismen, Verlan, Québec) stützen die Argumentation.",
          "Das Fazit verbindet Sprachbewusstsein und Registerkompetenz überzeugend.",
        ],
      },
    },
  },
];
