import type { Lesson } from "../model/types";

export const S7_FOS13_NEU: Lesson[] = [
  {
    id: "frfos13-lebensbedingungen-zukunft",
    lb: 7,
    unit: "5",
    covers: [
      "G-5.1", "G-5.2", "G-5.3",
      "A-5.1", "A-5.2", "A-5.3",
      "AHR-5.1", "AHR-5.2", "AHR-5.3",
      "F-5.1", "F-5.2", "F-5.3",
    ],
    title: "Lebensbedingungen, Zukunftspläne, Freizeit und Gesundheit",
    intro:
      "Vor dem Abschluss stehen Wohnen, Zukunftspläne, Freizeit, Reisen und Gesundheit im Fokus – all das diskutierst du auf Französisch.",
    paragraphs: [
      "Unter **les conditions de vie** (Lebensbedingungen) fallen Wohnkosten (**le loyer**), Mobilität, Vereinbarkeit von Beruf und Freizeit (**l’équilibre entre vie professionnelle et vie privée**) sowie soziale Absicherung. In Frankreich wie in Deutschland entscheiden sich viele Studierende für eine **colocation** (WG) oder ein Wohnheim (**le CROUS**), weil Mieten in Metropolen wie Paris oder Lyon hoch sind.",
      "Eng damit verbunden sind **persönliche Ziele, Freizeit und Reisen** (**les projets d’avenir, les loisirs, le sport et les voyages**): ein Auslandssemester (**un semestre à l’étranger**), ein freiwilliges soziales Jahr (**le service civique**), umweltbewusstes Reisen mit dem Zug (**le voyage en train / le slow tourisme**) oder Ausgleich durch Vereinssport.",
      "Ein weiterer Schwerpunkt in FOS 13 sind **Gesundheit und Ernährung** (**la santé et l’alimentation**): ausgewogene Kost (**une alimentation équilibrée**), regionale und saisonale Produkte (**des produits locaux et de saison**), ausreichend Schlaf und Bewegung, aber auch der kritische Blick auf Stress, Fertiggerichte (**les plats préparés**) und exzessive Bildschirmzeit.",
    ],
    terms: [
      {
        term: "les conditions de vie (f. pl.)",
        text: "Lebensbedingungen wie Wohnen, Einkommen, Mobilität und Freizeitqualität.",
      },
      {
        term: "une alimentation équilibrée",
        text: "Ausgewogene Ernährung mit frischen, regionalen und saisonalen Lebensmitteln.",
      },
      {
        term: "le service civique",
        text: "Französischer Freiwilligendienst für junge Menschen (16 bis 25 Jahre) in sozialen, kulturellen oder ökologischen Projekten.",
      },
    ],
    examples: [
      {
        title: "Persönlicher Ausblick nach der FOS 13",
        text: "Après le bac, j’envisage de partager une colocation à Toulouse pour réduire le loyer. Je veux garder du temps pour le sport et cuisiner des produits locaux afin de rester en bonne santé malgré les études.",
        analysis:
          "Die Äußerung verbindet Wohnbedingungen (colocation, loyer), Studienpläne, Freizeit (sport) und Ernährung/Gesundheit (produits locaux, rester en bonne santé).",
      },
    ],
    takeaway:
      "Verknüpfe bei Themen rund um Lebensbedingungen und Zukunft konkrete Wohn- und Arbeitsfragen mit Freizeitausgleich, Reisen und gesunder Ernährung.",
    sourceIds: ["lpG", "lpA", "lpAHR", "lpF"],
    quiz: {
      question: "Was bedeutet der französische Begriff « le service civique » für junge Erwachsene?",
      answer: "Einen staatlich unterstützten Freiwilligendienst in gemeinnützigen Projekten.",
      wrong: [
        "Eine verpflichtende Steuer für alle Studierenden in französischen Großstädten.",
        "Eine private Krankenversicherung für Leistungssportlerinnen und Sportler.",
      ],
      explanation:
        "Le service civique ist das französische Pendant zum Freiwilligen Sozialen oder Ökologischen Jahr für junge Menschen zwischen 16 und 25 Jahren.",
    },
    workshop: {
      kind: "classify",
      title: "Wortfelder zu Lebensbedingungen, Freizeit und Gesundheit sortieren",
      instruction:
        "Ordne die französischen Begriffe und Wendungen dem passenden Themenfeld zu.",
      categories: ["Wohnen & Zukunftspläne", "Freizeit, Sport & Reisen", "Gesundheit & Ernährung"],
      entries: [
        {
          text: "chercher une colocation abordable près de l’université",
          target: 0,
          feedback: "Colocation und Miete gehören zu Wohn- und Lebensbedingungen.",
        },
        {
          text: "privilégier les produits locaux et limiter le sucre",
          target: 2,
          feedback: "Regionale Produkte und weniger Zucker betreffen eine gesunde Ernährung.",
        },
        {
          text: "découvrir la Bretagne en train et à vélo",
          target: 1,
          feedback: "Zug- und Radreisen gehören zu Freizeit und nachhaltigem Reisen.",
        },
        {
          text: "effectuer un service civique avant de choisir sa filière",
          target: 0,
          feedback: "Der Freiwilligendienst ist ein konkreter Zukunfts- und Orientierungsplan.",
        },
        {
          text: "gérer le stress des examens grâce au sommeil et au sport",
          target: 2,
          feedback: "Stressbewältigung und Schlaf sind zentrale Aspekte der Gesundheit.",
        },
        {
          text: "s’inscrire dans un club associatif pour pratiquer l’escalade",
          target: 1,
          feedback: "Vereinssport ist ein klassisches Beispiel für aktive Freizeitgestaltung.",
        },
      ],
      conclusion:
        "Du beherrschst die wichtigsten Wortfelder zu Lebensbedingungen, Zukunftsplänen, Freizeit/Reisen und Gesundheit.",
    },
    casework: {
      title: "Entscheidung zwischen Großstadt-WG und Heimatstadt",
      story:
        "Inès (19) hat nach der Abschlussklasse zwei Optionen: ein duales Studium in Lyon mit höherer Miete, aber vielfältigem Sport- und Kulturangebot, oder ein Studium in ihrer kleineren Heimatstadt mit kürzerem Weg und günstigerem Wohnen.",
      steps: [
        {
          question: "Welcher französische Satz nennt sachlich einen Vorteil der Großstadt?",
          options: [
            "À Lyon, l’offre culturelle, sportive et professionnelle est beaucoup plus variée.",
            "À Lyon, les loyers sont gratuits pour tous les nouveaux étudiants.",
            "Dans une grande ville, personne n’a jamais besoin de prendre les transports.",
          ],
          answer: 0,
          explanation: "Kultur-, Sport- und Arbeitsangebote sind realistische Stärken einer Großstadt.",
        },
        {
          question: "Wie formuliert Inès das Thema gesunde Ernährung im stressigen Studienalltag?",
          options: [
            "Même avec un budget limité, je peux cuisiner des légumes de saison au lieu d’acheter des plats préparés.",
            "Pour rester en bonne santé, il suffit de ne plus jamais manger de fruits ni de légumes.",
            "Les plats très salés remplacent facilement le sommeil avant un examen.",
          ],
          answer: 0,
          explanation: "Saisonales Selbstkochen statt Fertiggerichte ist günstig und ausgewogen.",
        },
        {
          question: "Welche abwägende Schlussfolgerung passt zu ihrer Zukunftsplanung?",
          options: [
            "Une colocation à Lyon concilie budget maîtrisé, autonomie et projets professionnels.",
            "Elle doit renoncer à tout projet d’avenir pour éviter de choisir un nouveau logement.",
            "Le seul critère vraiment décisif pour son avenir professionnel reste la météo hivernale.",
          ],
          answer: 0,
          explanation: "Die WG verbindet bezahlbare Lebensbedingungen mit den Chancen des Studienorts.",
        },
      ],
      verdict:
        "Lebensbedingungen, Zukunftspläne, Freizeit und Gesundheit greifen im Alltag junger Erwachsener direkt ineinander.",
    },
    tasks: {
      1: {
        prompt:
          "Stelle auf Französisch deine eigenen Vorstellungen von guten Lebensbedingungen und einem gesunden Alltag nach der FOS 13 vor (4 bis 5 Sätze). Gehe auf Wohnen, Zukunftspläne und Gesundheit/Ernährung ein.",
        hints: [
          "Nutze Begriffe wie colocation, équilibre, produits locaux, activité sportive, projet d’avenir.",
          "Verbinde deine Sätze mit d’abord, ensuite und enfin.",
        ],
        model:
          "Après la FOS 13, j’aimerais vivre dans une colocation conviviale près de mon lieu d’études pour garder un loyer raisonnable. Mon objectif professionnel est de combiner l’économie et les langues étrangères, par exemple grâce à un semestre en France. Pour mon équilibre personnel, je compte continuer le sport deux fois par semaine et cuisiner davantage de produits frais et locaux. Ainsi, je pourrai concilier ambition et bien-être.",
        criteria: [
          "Wohnen/Lebensbedingungen, Zukunftsplan und Gesundheit/Ernährung werden konkret angesprochen.",
          "Passender Themenwortschatz auf Französisch ist korrekt verwendet.",
          "Die Sätze sind logisch verknüpft.",
        ],
      },
      2: {
        prompt:
          "Schreibe einen kurzen Blogbeitrag (5 bis 6 Sätze) auf Französisch zum Thema « Peut-on bien manger et voyager de façon responsable avec un budget étudiant ? ». Wäge Hindernisse und konkrete Lösungen ab.",
        hints: [
          "Stelle typische Hürden (prix, manque de temps) konkreten Strategien (marché local, train, colocation) gegenüber.",
          "Nutze abwägende Konnektoren wie certes … mais, cependant oder en revanche.",
        ],
        model:
          "Certes, avec un budget étudiant, les produits bio et les billets de train semblent parfois trop chers. Cependant, il existe des solutions simples au quotidien : acheter des légumes de saison au marché et cuisiner en colocation coûte souvent moins cher que les plats préparés. Pour les loisirs et les voyages, le covoiturage ou les cartes jeunes permettent de découvrir d’autres régions sans prendre l’avion. À mon avis, adopter un mode de vie sain et responsable dépend autant de l’organisation que du revenu.",
        criteria: [
          "Sowohl Ernährung/Gesundheit als auch Freizeit/Reisen werden abwägend behandelt.",
          "Mindestens zwei Konnektoren strukturieren Pro und Contra.",
          "Ein begründetes eigenes Fazit rundet den Beitrag ab.",
        ],
      },
    },
  },
  {
    id: "frfos13-studium-beruf-branchen",
    lb: 7,
    unit: "5",
    covers: ["G-5.1", "G-5.2", "G-5.5", "AHR-5.1", "AHR-5.2", "AHR-5.5", "F-5.1", "F-5.2", "F-5.5"],
    title: "Studium, Berufswahl, Arbeitsbedingungen und französische Branchen",
    intro:
      "Du erkundest Frankreichs Hochschul- und Arbeitswelt sowie Schlüsselbranchen von Mode über Auto und Landwirtschaft bis Tourismus.",
    paragraphs: [
      "Nach dem französischen **baccalauréat** wählen junge Menschen zwischen **l’université** (Bachelor = la licence, Master), praxisnahen Kurzstudiengängen (**BTS / BUT**), dualen Ausbildungsformen (**l’alternance**) und den selektiven **Grandes Écoles** (nach classes préparatoires). Dieser Überblick hilft dir, Bildungswege in Bewerbungen und Gesprächen sauber zu vergleichen.",
      "Die **Arbeitsbedingungen** (**les conditions de travail**) in Frankreich sind stark geprägt von der gesetzlichen **35-Stunden-Woche** (les 35 heures), dem gesetzlichen Mindestlohn (**le SMIC**), mindestens fünf Wochen bezahltem Urlaub und dem Trend zu **le télétravail** (Homeoffice). Gleichzeitig werden Themen wie befristete Verträge (**CDD** vs. **CDI**) und Vereinbarkeit von Familie und Beruf intensiv diskutiert.",
      "Zu den prägenden **Unternehmen, Produkten und Branchen** Frankreichs zählen: die **Mode- und Luxusindustrie** (l’industrie de la mode et du luxe, Paris), die **Automobil- und Luftfahrtindustrie** (l’industrie automobile et aéronautique, z. B. Renault, Stellantis, Airbus in Toulouse), die **Landwirtschaft und Lebensmittelbranche** (l’agriculture et l’agroalimentaire, Wein, Käse, Biolandbau) sowie der **Tourismus** (le tourisme), der Frankreich weltweit zu einem der meistbesuchten Länder macht.",
    ],
    terms: [
      {
        term: "le CDI / le CDD / l’alternance",
        text: "Unbefristeter Arbeitsvertrag (CDI), befristeter Vertrag (CDD) und duale Kombination aus Theorie und Praxis (alternance).",
      },
      {
        term: "les 35 heures & le SMIC",
        text: "Gesetzliche Regelarbeitszeit von 35 Wochenstunden und gesetzlicher Mindestlohn in Frankreich.",
      },
      {
        term: "les secteurs clés (mode, auto, agriculture, tourisme)",
        text: "Zentrale Wirtschaftszweige Frankreichs mit starker internationaler Ausstrahlung und ökologischem Wandel.",
      },
    ],
    examples: [
      {
        title: "Vorstellung einer Branche im Kurzreferat",
        text: "Le tourisme joue un rôle majeur dans l’économie française, de la Côte d’Azur aux Alpes. Toutefois, le secteur doit faire face au surtourisme et développer des offres plus durables, surtout pour attirer de jeunes professionnels en alternance.",
        analysis:
          "Das Beispiel verknüpft Branchenwissen (Tourismus), regionale Beispiele, eine aktuelle Herausforderung (Übertourismus/Nachhaltigkeit) und berufliche Perspektiven (alternance).",
      },
    ],
    takeaway:
      "Kenne die französischen Wege nach dem Abitur (université, BTS/BUT, alternance, Grande École), zentrale Arbeitsbedingungen (CDI/CDD, 35 heures, SMIC) und die vier Schlüsselbranchen Mode, Automobil, Landwirtschaft und Tourismus.",
    sourceIds: ["lpG", "lpAHR", "lpF"],
    quiz: {
      question: "Worin unterscheidet sich ein « CDI » in Frankreich von einem « CDD »?",
      answer: "Ein CDI ist unbefristet, während ein CDD zeitlich befristet abgeschlossen wird.",
      wrong: [
        "Ein CDI gilt ausschließlich für Praktika, ein CDD nur für Beamtinnen und Beamte.",
        "Ein CDI erlaubt keine bezahlten Urlaubstage, ein CDD garantiert 35 Stunden Homeoffice.",
      ],
      explanation:
        "CDI steht für contrat à durée indéterminée (unbefristet), CDD für contrat à durée déterminée (befristet).",
    },
    workshop: {
      kind: "classify",
      title: "Französische Branchen und Arbeitsbegriffe zuordnen",
      instruction:
        "Ordne jedes Beispiel dem passenden Bereich aus Studium, Arbeitsbedingungen oder Schlüsselbranchen zu.",
      categories: ["Studium & Ausbildung", "Arbeitsbedingungen", "Branchen & Produkte"],
      entries: [
        {
          text: "Préparer un BUT en alternance entre l’IUT et une PME locale.",
          target: 0,
          feedback: "BUT und alternance bezeichnen praxisnahe französische Hochschul- und Ausbildungswege.",
        },
        {
          text: "Comparer les avantages d’un CDI, des 35 heures et du télétravail.",
          target: 1,
          feedback: "Vertragsart, Wochenarbeitszeit und Homeoffice betreffen die Arbeitsbedingungen.",
        },
        {
          text: "L’industrie automobile française investit dans les batteries électriques.",
          target: 2,
          feedback: "Die Automobilbranche im Wandel gehört zu Unternehmen, Produkten und Branchen.",
        },
        {
          text: "L’agriculture biologique et les appellations d’origine valorisent les terroirs.",
          target: 2,
          feedback: "Landwirtschaft und geschützte Herkunftsprodukte sind ein französischer Schlüsselsektor.",
        },
        {
          text: "Intégrer une Grande École après deux ans de classe préparatoire.",
          target: 0,
          feedback: "Classes préparatoires und Grandes Écoles sind typisch für das französische Hochschulsystem.",
        },
        {
          text: "Négocier des horaires flexibles pour mieux concilier vie privée et métier.",
          target: 1,
          feedback: "Flexible Arbeitszeiten und Work-Life-Balance sind zentrale Arbeitsbedingungen.",
        },
      ],
      conclusion:
        "Du verbindest Hochschulwege, Arbeitsbedingungen und französische Schlüsselbranchen treffsicher auf Französisch.",
    },
    casework: {
      title: "Ein Praktikum zwischen Modebranche, Tourismus und Agrarsektor wählen",
      story:
        "Nach der FOS 13 möchte Mara ein sechsmonatiges Praktikum in Frankreich absolvieren. Sie vergleicht drei Angebote: ein nachhaltiges Modelabel in Paris, einen Tourismusverband in der Provence und einen Bio-Weinbaubetrieb im Elsass.",
      steps: [
        {
          question: "Welcher französische Ausdruck passt am besten zu einer dualen Ausbildung mit Praxis im Betrieb?",
          options: [
            "une formation en alternance",
            "un stage de vacances non déclaré",
            "un contrat de surtourisme",
          ],
          answer: 0,
          explanation: "L’alternance verbindet Theorie an Schule/Hochschule direkt mit betrieblicher Praxis.",
        },
        {
          question: "Welche Herausforderung trifft die französische Mode- und die Automobilbranche gleichermaßen?",
          options: [
            "Der Übergang zu klimafreundlicher, nachhaltiger Produktion bei internationalem Wettbewerb.",
            "Das völlige Fehlen französischer Marken auf dem europäischen Markt.",
            "Ein gesetzliches Verbot, Produkte ins Ausland zu exportieren.",
          ],
          answer: 0,
          explanation: "Beide Branchen stehen unter starkem Druck, nachhaltiger zu produzieren und wettbewerbsfähig zu bleiben.",
        },
        {
          question: "Wie begründet Mara ihre Wahl des Betriebs im Elsass überzeugend auf Französisch?",
          options: [
            "Ce domaine bio en Alsace allie agriculture durable, exportation et accueil touristique.",
            "L’Alsace ne connaît ni agriculture moderne ni tourisme, ce qui évite tout travail exigeant.",
            "Dans ce secteur économique, le SMIC et les règles sur les horaires de travail n’existent jamais.",
          ],
          answer: 0,
          explanation: "Die Begründung verbindet Landwirtschaft, deutsch-französischen Handel und Tourismus konkret und realistisch.",
        },
      ],
      verdict:
        "Wer Branchenprofile, Ausbildungswege und Arbeitsbedingungen klar benennt, argumentiert in Berufsorientierung und Prüfung kompetent.",
    },
    tasks: {
      1: {
        prompt:
          "Stelle auf Französisch eine der vier französischen Schlüsselbranchen (mode, automobile, agriculture oder tourisme) in 4 bis 5 Sätzen vor. Nenne Produkte oder Regionen, eine Stärke und eine aktuelle Herausforderung.",
        hints: [
          "Nutze Vokabeln wie secteur clé, exporter, savoir-faire, transition écologique, emplois.",
          "Beziehe ein konkretes Beispiel (Region oder Produkt) ein.",
        ],
        model:
          "L’agriculture et l’agroalimentaire représentent un secteur clé de l’économie française. La France est connue dans le monde entier pour la diversité de ses produits régionaux, comme les fromages, les vins et les céréales. Ce secteur repose sur un savoir-faire ancien et soutient de nombreux emplois dans les zones rurales. Aujourd’hui, les agriculteurs doivent toutefois relever le défi du changement climatique et développer des pratiques plus durables.",
        criteria: [
          "Eine der vier Branchen wird mit konkreten Beispielen vorgestellt.",
          "Sowohl eine Stärke als auch eine aktuelle Herausforderung werden genannt.",
          "Der Branchenwortschatz ist fachlich und sprachlich korrekt.",
        ],
      },
      2: {
        prompt:
          "Vergleiche in einem kurzen Kommentar (5 bis 6 Sätze auf Französisch) zwei Kriterien für deine eigene Berufswahl nach der FOS 13: Arbeitsbedingungen (z. B. CDI, 35 heures, télétravail) und Sinn bzw. Zukunftsfähigkeit der Branche.",
        hints: [
          "Setze Begriffe wie sécurité de l’emploi, conditions de travail, alternance, transition écologique gezielt ein.",
          "Schließe mit deiner persönlichen Priorität ab.",
        ],
        model:
          "Au moment de choisir mon orientation après la FOS 13, la sécurité d’un CDI et de bonnes conditions de travail comptent beaucoup. La possibilité du télétravail et un équilibre sain entre vie professionnelle et vie privée sont devenus essentiels pour ma génération. Cependant, le salaire ne suffit pas : je souhaite travailler dans un secteur d’avenir, par exemple dans le tourisme durable ou la mobilité verte. Une formation en alternance me paraît idéale pour découvrir rapidement la réalité d’une entreprise tout en préparant un diplôme reconnu.",
        criteria: [
          "Arbeitsbedingungen und Branchenperspektive werden differenziert abgewogen.",
          "Französische Fachbegriffe (CDI, alternance, télétravail) sind korrekt eingesetzt.",
          "Die persönliche Position ist klar und überzeugend begründet.",
        ],
      },
    },
  },
  {
    id: "frfos13-globale-wirtschaft-werbung",
    lb: 7,
    unit: "5",
    covers: ["A-5.1", "A-5.2", "A-5.5"],
    title: "Werbung, Wirtschaftsgeographie, Handel und globale Nachhaltigkeit",
    intro:
      "Im Aufbaukurs 13 analysierst du Werbung, Wirtschaftsgeographie, Handelsbeziehungen und nachhaltige Globalisierung auf Französisch.",
    paragraphs: [
      "**Werbung** (**la publicité**) informiert nicht nur über Produkte, sondern weckt gezielt Bedürfnisse über Zielgruppen (**le public cible**), Slogans, Emotionen und Influencer-Marketing. Eine kritische Werbeanalyse fragt nach **Verführungsmitteln** (Versprechen, Ästhetik, Humor) und prüft Phänomene wie **l’écoblanchiment** (le greenwashing), bei dem Marken sich grüner darstellen, als ihre Lieferkette tatsächlich ist.",
      "Die **Wirtschaftsgeographie** (**la géographie économique**) Frankreichs zeigt starke regionale Schwerpunkte: die Metropolregion **Île-de-France** (Finanzen, Dienstleistungen, Konzernzentralen), die Achse **Lyon–Grenoble** (Forschung, Chemie, Hochtechnologie), **Toulouse** (Luft- und Raumfahrt), **Lille** und **Marseille / Le Havre** als Logistik- und Hafenstandorte. Gleichzeitig ringen ländliche Räume gegen Deindustrialisierung und Abwanderung.",
      "Bei **Handelsbeziehungen und globaler Wirtschaft** (**les relations commerciales, la mondialisation et le développement durable**) spielt der deutsch-französische Handel innerhalb des europäischen Binnenmarkts eine Schlüsselrolle. Globale Lieferketten (**les chaînes d’approvisionnement**) bieten Kostenvorteile und Vielfalt, werfen aber Fragen nach fairem Handel (**le commerce équitable**), CO₂-Bilanz, Arbeitsrechten und europäischer Souveränität (**la relocalisation**) auf.",
    ],
    terms: [
      {
        term: "le public cible & l’écoblanchiment",
        text: "Zielgruppe einer Werbekampagne sowie Greenwashing – irreführende grüne Selbstdarstellung ohne reale Nachhaltigkeit.",
      },
      {
        term: "la géographie économique",
        text: "Räumliche Verteilung von Branchen, Häfen, Forschungszentren und wirtschaftlichen Ungleichgewichten.",
      },
      {
        term: "le commerce équitable & la relocalisation",
        text: "Fairer Handel mit gerechten Produzentenpreisen sowie Rückverlagerung strategischer Produktion nach Europa.",
      },
    ],
    examples: [
      {
        title: "Einordnung einer internationalen Lieferkette",
        text: "Si la mondialisation a réduit les prix de nombreux produits, elle a aussi révélé la fragilité des chaînes d’approvisionnement longues. Aujourd’hui, certaines entreprises françaises misent sur la relocalisation et le commerce équitable pour répondre aux attentes écologiques.",
        analysis:
          "Der Absatz verbindet Globalisierung, Lieferketten, Rückverlagerung und fairen Handel in sachlicher, abwägender Wirtschaftssprache.",
      },
    ],
    takeaway:
      "Analysiere globale Wirtschaft im Aufbaukurs über vier Achsen: kritische Werbeanalyse, regionale Wirtschaftsgeographie, deutsch-französische Handelsbeziehungen und nachhaltige Lieferketten.",
    sourceIds: ["lpA"],
    quiz: {
      question: "Was bezeichnet der Begriff « l’écoblanchiment » (greenwashing) in der Werbekritik?",
      answer: "Eine grüne Werbebotschaft, die tatsächliche Umweltbelastungen eines Produkts verdeckt.",
      wrong: [
        "Ein staatliches Gütesiegel für vollständig klimaneutrale Agrarbetriebe in Frankreich.",
        "Die vollständige Abschaffung von digitaler Werbung im europäischen Binnenmarkt.",
      ],
      explanation:
        "Écoblanchiment meint den irreführenden Einsatz ökologischer Bilder oder Slogans, ohne dass das Produkt wirklich nachhaltig hergestellt wird.",
    },
    workshop: {
      kind: "classify",
      title: "Wirtschaftsthemen des Aufbaukurses 13 zuordnen",
      instruction:
        "Ordne jede Aussage dem passenden Schwerpunkt zu: Werbung, Wirtschaftsgeographie oder globale Handelsbeziehungen & Nachhaltigkeit.",
      categories: ["Werbung & Marketing", "Wirtschaftsgeographie", "Handel & Nachhaltigkeit"],
      entries: [
        {
          text: "Une campagne sur les réseaux sociaux vise un public cible jeune grâce à un slogan court.",
          target: 0,
          feedback: "Zielgruppenansprache und Slogan gehören zur Analyse von Werbung.",
        },
        {
          text: "Toulouse concentre un pôle majeur de l’industrie aéronautique européenne.",
          target: 1,
          feedback: "Die räumliche Ballung einer Branche in einer Stadt ist klassische Wirtschaftsgeographie.",
        },
        {
          text: "L’Allemagne et la France sont des partenaires commerciaux essentiels au sein de l’UE.",
          target: 2,
          feedback: "Bilaterale Export- und Importbeziehungen gehören zu den Handelsbeziehungen.",
        },
        {
          text: "Le port du Havre relie la région parisienne aux grandes routes maritimes mondiales.",
          target: 1,
          feedback: "Hafenstandorte und Verkehrsachsen prägen die Wirtschaftsgeographie.",
        },
        {
          text: "Des labels de commerce équitable garantissent une rémunération plus juste aux producteurs.",
          target: 2,
          feedback: "Fairer Handel verknüpft globale Wirtschaft mit sozialer Nachhaltigkeit.",
        },
        {
          text: "Une marque utilise un emballage vert sans changer ses méthodes de production polluantes.",
          target: 0,
          feedback: "Diese irreführende Werbestrategie ist ein typisches Beispiel für écoblanchiment.",
        },
      ],
      conclusion:
        "Du trennst und verknüpfst Werbung, Wirtschaftsgeographie, Handelsbeziehungen und Nachhaltigkeit präzise.",
    },
    casework: {
      title: "Eine Werbekampagne eines internationalen Textilkonzerns prüfen",
      story:
        "Ein internationaler Modekonzern wirbt in Frankreich mit dem Slogan « Mode libre, planète verte ! » für ein T-Shirt zum Preis von 7 Euro. Im Kleingedruckten steht: « 5 % coton recyclé, fabriqué hors UE sans certification sociale ».",
      steps: [
        {
          question: "Welches Phänomen lässt sich an dieser Anzeige exemplarisch nachweisen?",
          options: [
            "L’écoblanchiment (greenwashing): grüner Slogan trotz minimalem Recyclinganteil und fehlendem Sozialstandard.",
            "Une relocalisation réussie: vollständige Rückverlagerung der Textilproduktion nach Frankreich.",
            "Le commerce équitable: garantierte Mindestpreise für Baumwollbauern.",
          ],
          answer: 0,
          explanation: "Der grüne Slogan steht in krassem Widerspruch zu nur 5 % Recyclinganteil und ungeprüften Arbeitsbedingungen.",
        },
        {
          question: "Welcher wirtschaftsgeographische Zusammenhang erklärt den extrem niedrigen Preis?",
          options: [
            "Auslagerung (délocalisation) arbeitsintensiver Fertigung in Niedriglohnländer mit langen Lieferketten.",
            "Hohe Transportkosten durch ausschließlich lokale Handarbeit in Paris.",
            "Strenge europäische Mindestlöhne entlang der gesamten Lieferkette.",
          ],
          answer: 0,
          explanation: "Globale Arbeitsteilung und Auslagerung senken Stückkosten oft auf Kosten von Umwelt- und Sozialstandards.",
        },
        {
          question: "Welche nachhaltige Alternative lässt sich in einem Kommentar auf Französisch vorschlagen?",
          options: [
            "Exiger plus de transparence sur les chaînes et soutenir la production durable.",
            "Interdire toute information sur l’origine des vêtements pour simplifier l’achat rapide.",
            "Multiplier les slogans verts sur les étiquettes publicitaires sans aucun contrôle indépendant.",
          ],
          answer: 0,
          explanation: "Lieferkettentransparenz, langlebige Produktion und Secondhand sind realistische Antworten auf Fast Fashion.",
        },
      ],
      verdict:
        "Kritische Werbeanalyse und Wissen über globale Lieferketten schärfen den Blick für verantwortungsbewussten Konsum und nachhaltigen Handel.",
    },
    tasks: {
      1: {
        prompt:
          "Beschreibe auf Französisch in 4 bis 5 Sätzen die wirtschaftsgeographische Bedeutung von mindestens zwei französischen Städten oder Regionen (z. B. Paris, Lyon, Toulouse, Le Havre/Marseille) und nenne eine Rolle des deutsch-französischen Handels.",
        hints: [
          "Nutze Begriffe wie pôle économique, port maritime, industrie aéronautique, partenaire commercial.",
          "Verbinde räumliche Fakten mit einer kurzen Einordnung.",
        ],
        model:
          "La géographie économique de la France repose sur plusieurs pôles spécialisés. L’Île-de-France concentre les sièges sociaux et les services financiers, tandis que Toulouse s’est imposée comme un centre majeur de l’aéronautique européenne. De son côté, le port du Havre joue un rôle stratégique pour le commerce maritime international. Dans cet ensemble, les échanges commerciaux entre la France et l’Allemagne constituent un moteur essentiel de l’économie européenne.",
        criteria: [
          "Mindestens zwei französische Wirtschaftsstandorte werden korrekt charakterisiert.",
          "Die Bedeutung des deutsch-französischen Handels wird genannt.",
          "Der wirtschaftsgeographische Fachwortschatz ist korrekt verwendet.",
        ],
      },
      2: {
        prompt:
          "Verfasse eine abwägende Stellungnahme (5 bis 6 Sätze auf Französisch) zur Frage: « La mondialisation est-elle compatible avec le développement durable ? » Gehe auf Werbung/Konsum, Lieferketten und mögliche Lösungen ein.",
        hints: [
          "Stelle Vorteile (échanges, innovation) Risiken (émissions, écoblanchiment, conditions de travail) gegenüber.",
          "Nenne konkrete Hebel wie transparence, commerce équitable oder relocalisation.",
        ],
        model:
          "La mondialisation favorise les échanges technologiques et l’accès à des produits variés, mais ses chaînes d’approvisionnement longues pèsent lourdement sur le climat. De plus, certaines campagnes publicitaires pratiquent l’écoblanchiment au lieu de transformer réellement la production. Pour concilier économie globale et développement durable, il est indispensable d’imposer davantage de transparence sociale et écologique aux entreprises. Le commerce équitable et une relocalisation partielle des biens essentiels en Europe représentent des pistes crédibles. Enfin, des consommateurs mieux informés peuvent encourager des pratiques commerciales plus responsables.",
        criteria: [
          "Chancen und Risiken der Globalisierung werden differenziert gegenübergestellt.",
          "Begriffe aus Werbung, Handel und Nachhaltigkeit sind präzise eingebaut.",
          "Die Stellungnahme endet mit konstruktiven, begründeten Lösungsansätzen.",
        ],
      },
    },
  },
  {
    id: "frfos13-kolonialisierung-maghreb",
    lb: 7,
    unit: "5",
    covers: ["A-5.1", "A-5.2", "A-5.6"],
    title: "Kolonialisierung und ihre Auswirkungen: Maghreb und Unabhängigkeitskriege",
    intro:
      "Im Aufbaukurs 13 setzt du dich differenziert mit Frankreichs Kolonialgeschichte, dem Maghreb und dem Algerienkrieg auseinander.",
    paragraphs: [
      "Im 19. und 20. Jahrhundert errichtete Frankreich ein großes **Kolonialreich** (**l’empire colonial français**), besonders in Nord- und Westafrika sowie in Indochina. Im **Maghreb** (Algerien, Tunesien, Marokko) nahm **Algerien** ab 1830 eine Sonderrolle ein: Es galt als Teil des französischen Staatsgebiets mit rund einer Million europäischer Siedler (les pieds-noirs), während die einheimische Mehrheitsbevölkerung rechtlich benachteiligt war. Marokko und Tunesien waren dagegen französische Protektorate.",
      "Die **Entkolonialisierung** (**la décolonisation**) verlief sehr unterschiedlich: Während **Tunesien und Marokko 1956** vergleichsweise friedlich ihre Unabhängigkeit erlangten, führte der **Algerienkrieg (1954–1962)** (la guerre d’Algérie) zu einem äußerst gewaltsamen Konflikt zwischen der Befreiungsbewegung FLN und der französischen Armee. Erst die **Verträge von Évian** (les accords d’Évian) im März 1962 beendeten den Krieg und führten im Juli 1962 zur Unabhängigkeit Algeriens.",
      "Die **Auswirkungen bis heute** (**les conséquences actuelles**) sind vielfältig: wirtschaftliche und politische Beziehungen, eine große maghrebinische Gemeinschaft in Frankreich durch Arbeitsmigration der Nachkriegszeit, Erinnerungskonflikte (les mémoires blessées von Pieds-Noirs, Harkis, Soldaten und algerischen Familien) sowie die gemeinsame **französische Sprache**, die im Maghreb zugleich als koloniales Erbe und als internationales Kommunikationsmittel wahrgenommen wird.",
    ],
    terms: [
      {
        term: "le Maghreb (Algérie, Maroc, Tunisie)",
        text: "Nordafrikanische Region mit tiefer historischer, sprachlicher und wirtschaftlicher Verbindung zu Frankreich.",
      },
      {
        term: "la guerre d’Algérie (1954–1962) & les accords d’Évian",
        text: "Unabhängigkeitskrieg Algeriens gegen Frankreich, beendet durch die Verträge von Évian (1962).",
      },
      {
        term: "l’héritage postcolonial",
        text: "Bis heute wirksame kulturelle, sprachliche, gesellschaftliche und erinnerungspolitische Folgen der Kolonialzeit.",
      },
    ],
    examples: [
      {
        title: "Historische Einordnung im Aufsatz",
        text: "Contrairement au Maroc et à la Tunisie, devenus indépendants en 1956, l’Algérie a traversé une guerre douloureuse de 1954 à 1962. Aujourd’hui encore, ce passé commun marque les débats sur l’identité, la mémoire et la langue française.",
        analysis:
          "Die Passage vergleicht die Entkolonialisierung im Maghreb faktenbasiert und schlägt die Brücke zu aktuellen Erinnerungs- und Identitätsdebatten.",
      },
    ],
    takeaway:
      "Unterscheide zwischen Protektorat (Marokko/Tunesien, unabhängig 1956) und Siedlungskolonie Algerien (Krieg 1954–1962, Évian) und reflektiere die Folgen für Sprache, Migration und Erinnerungskultur.",
    sourceIds: ["lpA"],
    quiz: {
      question: "Welches historische Ereignis beendete 1962 den Algerienkrieg und bereitete die Unabhängigkeit Algeriens vor?",
      answer: "Die Verträge von Évian (les accords d’Évian).",
      wrong: [
        "Der Élysée-Vertrag über die deutsch-französische Freundschaft (le traité de l’Élysée).",
        "Die Erklärung der Menschen- und Bürgerrechte von 1789.",
      ],
      explanation:
        "Die accords d’Évian vom März 1962 führten zum Waffenstillstand und zur Unabhängigkeit Algeriens im Juli 1962.",
    },
    workshop: {
      kind: "timeline",
      title: "Etappen der Kolonialgeschichte im Maghreb ordnen",
      instruction:
        "Bringe die vier historischen Meilensteine der Beziehungen zwischen Frankreich und dem Maghreb in die chronologische Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "1830 : début de la conquête de l’Algérie par la France, suivie d’une colonisation de peuplement.",
          target: 0,
          feedback: "Mit 1830 beginnt die über 130-jährige französische Kolonialherrschaft in Algerien.",
        },
        {
          text: "1956 : la Tunisie et le Maroc obtiennent leur indépendance après la période du protectorat.",
          target: 1,
          feedback: "Die beiden Protektorate Tunesien und Marokko wurden 1956 unabhängig.",
        },
        {
          text: "1954–1962 : la guerre d’Algérie se conclut par les accords d’Évian et l’indépendance en juillet 1962.",
          target: 2,
          feedback: "Der achtjährige Algerienkrieg endete 1962 mit den Verträgen von Évian.",
        },
        {
          text: "Des années 1960 à aujourd’hui : immigration de travail, liens culturels et travail de mémoire commun.",
          target: 3,
          feedback: "Migration, Kultur und Erinnerungsarbeit prägen die Beziehungen bis in die Gegenwart.",
        },
      ],
      conclusion:
        "Mit dieser Chronologie ordnest du Texte und Diskussionen zu Maghreb, Unabhängigkeit und Erinnerungskultur sicher ein.",
    },
    casework: {
      title: "Einen Zeitungsauszug über Sprache und Erinnerung im Maghreb einordnen",
      story:
        "In einer französischen Reportage sagt eine junge Journalistin aus Algier: « Le français fait partie de notre histoire douloureuse, mais il est aussi devenu un outil d’ouverture vers la littérature, les sciences et le monde. »",
      steps: [
        {
          question: "Welche Doppelrolle der französischen Sprache im Maghreb beschreibt die Journalistin?",
          options: [
            "Zugleich schmerzhaftes koloniales Erbe und modernes Werkzeug für Bildung und Austausch.",
            "Eine rein historische Archivsprache, die im Maghreb heute niemand mehr im Alltag spricht.",
            "Ein staatliches Gesetz, das ausschließlich für den internationalen Tourismus eingeführt wurde.",
          ],
          answer: 0,
          explanation: "Das Zitat benennt die ambivalente Spannung zwischen kolonialem Erbe und modernem Bildungs- und Kulturwerkzeug.",
        },
        {
          question: "Warum waren die Folgen der Entkolonialisierung in Algerien besonders tiefgreifend?",
          options: [
            "Weil Algerien lange als französisches Staatsgebiet galt und erst nach einem achtjährigen Krieg unabhängig wurde.",
            "Weil Frankreich überhaupt keine Siedler oder Verwaltung in Algerien hatte.",
            "Weil Algerien erst im Jahr 2005 einen Friedensvertrag unterzeichnet hat.",
          ],
          answer: 0,
          explanation: "Die Sonderstellung als Siedlungskolonie und die Gewalt des Krieges (1954–1962) hinterließen tiefe Spuren auf beiden Seiten.",
        },
        {
          question: "Welcher Satz formuliert auf Französisch einen respektvollen Umgang mit dieser Geschichte?",
          options: [
            "Un travail de mémoire honnête reconnaît le passé et ouvre un dialogue d’égal à égal.",
            "Il vaut mieux effacer complètement toute mention de la décolonisation dans les manuels.",
            "L’histoire coloniale n’a absolument aucun lien avec la société française contemporaine.",
          ],
          answer: 0,
          explanation: "Offene Erinnerungsarbeit (travail de mémoire) schafft die Basis für einen Dialog auf Augenhöhe.",
        },
      ],
      verdict:
        "Sachliches historisches Wissen und Sensibilität für verschiedene Erinnerungsperspektiven sind zentral für den Aufbaukurs 13.",
    },
    tasks: {
      1: {
        prompt:
          "Fasse auf Französisch in 4 bis 5 Sätzen zusammen, wie sich die Entkolonialisierung in Marokko/Tunesien von jener in Algerien unterschied und welche Folgen bis heute spürbar sind.",
        hints: [
          "Nutze Begriffe wie protectorat, indépendance (1956), guerre d’Algérie (1954–1962), accords d’Évian, mémoire.",
          "Bleibe sachlich und strukturiere mit d’une part / d’autre part oder contrairement à.",
        ],
        model:
          "La décolonisation du Maghreb n’a pas suivi le même chemin dans tous les pays. Contrairement au Maroc et à la Tunisie, qui étaient des protectorats et ont obtenu leur indépendance en 1956, l’Algérie était considérée comme partie intégrante de la France. Son indépendance en 1962 a été précédée d’une guerre très violente, terminée par les accords d’Évian. Aujourd’hui encore, cette histoire commune influence les liens familiaux, la langue française et le travail de mémoire entre les deux rives de la Méditerranée.",
        criteria: [
          "Der Unterschied zwischen Marokko/Tunesien (1956) und Algerien (1954–1962) ist historisch korrekt dargestellt.",
          "Mindestens zwei heutige Auswirkungen (Sprache, Migration, Erinnerung, Kultur) werden genannt.",
          "Der Ton ist sachlich, respektvoll und sprachlich klar.",
        ],
      },
      2: {
        prompt:
          "Nimm auf Französisch Stellung (5 bis 6 Sätze) zur Aussage der Journalistin aus dem Textfall: Warum kann eine ehemalige Kolonialsprache heute zugleich kritisch gesehen und produktiv genutzt werden?",
        hints: [
          "Beleuchte zuerst die historische Belastung (héritage colonial), dann den heutigen Nutzen (littérature, échanges, sciences).",
          "Nutze ein präzises Schlussurteil (en somme / ainsi).",
        ],
        model:
          "La langue française au Maghreb suscite encore des débats parce qu’elle a d’abord été imposée durant la période coloniale. Pour de nombreuses familles, elle reste liée au souvenir d’une domination politique et culturelle. Pourtant, des écrivains, des journalistes et des chercheurs maghrébins se sont approprié cette langue pour exprimer leur propre identité et dialoguer avec le monde entier. De plus, la maîtrise du français facilite les études, la coopération économique et les échanges culturels dans l’espace francophone. Ainsi, loin d’effacer l’histoire, cette langue peut devenir un pont entre les sociétés.",
        criteria: [
          "Beide Seiten der Ambivalenz (koloniales Erbe und heutige Aneignung/Chancen) werden abgewogen.",
          "Der Wortschatz passt zum Niveau des Aufbaukurses 13.",
          "Die Argumentation schließt mit einer schlüssigen Synthese.",
        ],
      },
    },
  },
  {
    id: "frfos13-geschichte-kultur-frankreich",
    lb: 7,
    unit: "5",
    covers: [
      "G-5.1", "G-5.2", "G-5.6",
      "A-5.1", "A-5.2", "A-5.7",
      "AHR-5.1", "AHR-5.2", "AHR-5.6",
      "F-5.1", "F-5.2", "F-5.6",
    ],
    title: "Geschichte, Politik, Kunst und Kultur: Revolution, Zentralismus, Film und BD",
    intro:
      "1789, Zweiter Weltkrieg, Zentralismus, Kino und Bande dessinée: zentrale Schlüsselbegriffe für Geschichte, Politik und Kultur.",
    paragraphs: [
      "Die **Französische Revolution von 1789** (**la Révolution française**) prägt bis heute das Selbstverständnis der Republik: der **14 juillet** als Nationalfeiertag, die **Erklärung der Menschen- und Bürgerrechte** (la Déclaration des droits de l’homme et du citoyen) und der Wahlspruch **Liberté, Égalité, Fraternité**. Hinzu kommt das Prinzip der **laïcité** (Trennung von Staat und Religion seit 1905).",
      "Im **Zweiten Weltkrieg** (**la Seconde Guerre mondiale**) erlebte Frankreich ab 1940 Besatzung, das Kollaborationsregime von **Vichy** und den Widerstand (**la Résistance** mit Charles de Gaulle und Jean Moulin). Nach 1945 wurde die deutsch-französische Versöhnung (**le traité de l’Élysée**, 1963) zum Fundament Europas. Politisch ist Frankreich traditionell stark **zentralistisch** (**le centralisme**): Viele Institutionen, Verkehrsachsen und Medien laufen in Paris zusammen, obwohl seit den 1980er-Jahren schrittweise dezentralisiert wird.",
      "Kulturell nimmt Frankreich mit dem **Kino** (le septième art, Filmfestspiele von Cannes, la Nouvelle Vague, engagierte Gegenwartsfilme) und dem **Comic** (**la bande dessinée / la BD**, le neuvième art, Festival von Angoulême, Klassiker wie Astérix, Tintin aus Belgien oder moderne Graphic Novels) weltweit eine Ausnahmestellung ein. Staatliche Kulturförderung (l’exception culturelle) schützt diese Vielfalt.",
    ],
    terms: [
      {
        term: "la Révolution française (1789) & la laïcité",
        text: "Grundpfeiler der französischen Republik: Menschenrechte, Liberté-Égalité-Fraternité und Trennung von Staat und Religion.",
      },
      {
        term: "la Résistance & le centralisme",
        text: "Widerstand im Zweiten Weltkrieg (1940–1944) sowie die starke politische und wirtschaftliche Konzentration auf Paris.",
      },
      {
        term: "le 7e art (cinéma) & le 9e art (bande dessinée)",
        text: "Kino und Comic genießen in Frankreich hohen künstlerischen Stellenwert und besondere Kulturförderung.",
      },
    ],
    examples: [
      {
        title: "Vergleich von Föderalismus und Zentralismus",
        text: "Contrairement à l’Allemagne fédérale, où les Länder décident par exemple de l’éducation, la France reste marquée par le centralisme : les programmes scolaires sont nationaux et de nombreux réseaux ferroviaires convergent vers Paris.",
        analysis:
          "Der Vergleich nennt einen greifbaren Unterschied zwischen deutschem Föderalismus und französischem Zentralismus anhand von Bildung und Bahnnetz.",
      },
    ],
    takeaway:
      "Verbinde Schlüsseldaten (1789, 1940–1945, 1963) mit prägenden Strukturen (Zentralismus, Laizität) und der kulturellen Strahlkraft von französischem Film und Bande dessinée.",
    sourceIds: ["lpG", "lpA", "lpAHR", "lpF"],
    quiz: {
      question: "Welche zwei Begriffe gehören in Frankreich zum « 7e art » und zum « 9e art »?",
      answer: "Das Kino (le cinéma) und der Comic (la bande dessinée).",
      wrong: [
        "Der Zentralismus (le centralisme) und die Laizität (la laïcité).",
        "Die Automobilindustrie (l’automobile) und der Tourismus (le tourisme).",
      ],
      explanation:
        "Im Französischen wird das Kino traditionell als le septième art und die bande dessinée als le neuvième art bezeichnet.",
    },
    workshop: {
      kind: "classify",
      title: "Schlüsselbegriffe aus Geschichte, Politik und Kultur zuordnen",
      instruction:
        "Ordne jeden französischen Begriff dem passenden Themenfeld zu.",
      categories: ["Geschichte (1789 & 2. WK)", "Politik & Staat", "Kunst & Kultur (Film & BD)"],
      entries: [
        {
          text: "La Déclaration des droits de l’homme et du citoyen (1789)",
          target: 0,
          feedback: "Die Menschenrechtserklärung ist ein Meilenstein der Französischen Revolution.",
        },
        {
          text: "Le centralisme autour de Paris et les lois de décentralisation",
          target: 1,
          feedback: "Zentralismus und Dezentralisierung betreffen den politischen Staatsaufbau Frankreichs.",
        },
        {
          text: "Le Festival de Cannes et l’exception culturelle",
          target: 2,
          feedback: "Cannes und die Kulturförderung prägen das französische Kino.",
        },
        {
          text: "La Résistance et l’appel du 18 juin 1940",
          target: 0,
          feedback: "Résistance und de Gaulles Aufruf stehen für den Widerstand im Zweiten Weltkrieg.",
        },
        {
          text: "Le Festival international de la bande dessinée d’Angoulême",
          target: 2,
          feedback: "Angoulême ist das wichtigste europäische Festival für die bande dessinée (9e art).",
        },
        {
          text: "La séparation des Églises et de l’État (la laïcité)",
          target: 1,
          feedback: "Die Laizität ist ein zentrales Verfassungsprinzip der Französischen Republik.",
        },
      ],
      conclusion:
        "Du beherrschst zentrale Bezugspunkte aus französischer Geschichte, Politik und Kultur sicher auf Französisch.",
    },
    casework: {
      title: "Eine Kultur- und Geschichtspräsentation für die FOS 13 planen",
      story:
        "Eine Gruppe bereitet eine Präsentation über « Ce qui distingue la France de l’Allemagne » vor. Sie möchten den französischen Zentralismus, die Erinnerung an 1789/1945 und den Stellenwert von Film und BD an konkreten Beispielen zeigen.",
      steps: [
        {
          question: "Welches Alltagsbeispiel veranschaulicht den französischen Zentralismus am klarsten?",
          options: [
            "Das sternförmige TGV-Netz auf Paris und einheitliche landesweite Lehrpläne und Prüfungen.",
            "Die Tatsache, dass jedes französische Département eine eigene Währung herausgibt.",
            "Die vollständige Abschaffung der Hauptstadt Paris im Jahr 1963.",
          ],
          answer: 0,
          explanation: "Verkehrsnetz, Verwaltung und zentrales baccalauréat machen den Zentralismus sofort greifbar.",
        },
        {
          question: "Warum gehört die bande dessinée in Frankreich selbstverständlich zu den anerkannten Künsten?",
          options: [
            "Sie reicht von Humor bis zu historischen und gesellschaftskritischen Graphic Novels für alle Altersgruppen.",
            "Sie darf in Frankreich gesetzlich nur aus Text ohne Bilder bestehen.",
            "Sie wird ausschließlich in den USA produziert und nie ins Französische übersetzt.",
          ],
          answer: 0,
          explanation: "Die frankobelgische BD behandelt Kinder-, Jugend- und anspruchsvolle Erwachsenenthemen gleichermaßen.",
        },
        {
          question: "Welcher Satz fasst die Bedeutung der deutsch-französischen Versöhnung nach dem Zweiten Weltkrieg treffend zusammen?",
          options: [
            "Après 1945, la réconciliation franco-allemande est devenue un pilier de la paix européenne.",
            "La Seconde Guerre mondiale n’a eu aucune influence durable sur la construction de l’Europe.",
            "Le traité de l’Élysée a entièrement remplacé la Révolution française comme fête nationale.",
          ],
          answer: 0,
          explanation: "Die Versöhnung nach 1945 (Schuman-Plan 1950, Élysée-Vertrag 1963) begründete die europäische Einigung.",
        },
      ],
      verdict:
        "Geschichte, Staatsaufbau und Kultur erklären gemeinsam, wie Frankreich heute diskutiert, plant und kreativ gestaltet.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre auf Französisch in 4 bis 5 Sätzen, was man unter « le centralisme français » versteht, und vergleiche ihn an einem konkreten Beispiel (z. B. Bildung oder Bahnnetz) mit dem deutschen Föderalismus.",
        hints: [
          "Nutze Wendungen wie contrairement à l’Allemagne fédérale, se concentrer à Paris, décentralisation.",
          "Nenne einen möglichen Vorteil und einen Nachteil des Zentralismus.",
        ],
        model:
          "En France, le centralisme signifie que les décisions politiques, administratives et culturelles majeures sont concentrées à Paris. Contrairement à l’Allemagne fédérale, où chaque Land définit ses propres programmes scolaires, le baccalauréat et les programmes sont identiques dans tout le pays. Ce système garantit une certaine égalité nationale, mais il peut aussi créer des déséquilibres entre la capitale et les régions rurales. C’est pourquoi la France renforce progressivement la décentralisation.",
        criteria: [
          "Der Begriff centralisme wird präzise erklärt.",
          "Ein konkreter Vergleich mit dem deutschen Föderalismus ist enthalten.",
          "Mindestens ein Vorteil und ein Nachteil werden benannt.",
        ],
      },
      2: {
        prompt:
          "Stelle auf Französisch in 5 bis 6 Sätzen einen historischen Bezugspunkt (1789 oder Résistance) oder ein kulturelles Phänomen (französischer Film oder bande dessinée) vor und begründe, warum es bis heute wichtig ist.",
        hints: [
          "Nutze konkrete Namen oder Daten (z. B. 14 juillet, Cannes, Angoulême, exception culturelle).",
          "Schlage die Brücke von der Geschichte bzw. Kultur zur Gegenwart.",
        ],
        model:
          "La bande dessinée, surnommée le neuvième art, occupe une place unique dans la culture francophone. Contrairement aux idées reçues, elle ne s’adresse pas uniquement aux enfants : elle aborde aussi l’histoire, la politique, l’écologie et la vie quotidienne. Chaque année, le festival d’Angoulême rassemble des auteurs et des lecteurs du monde entier. À travers des œuvres engagées, la BD permet de réfléchir à des thèmes complexes de manière accessible et créative. C’est pourquoi elle reste un miroir vivant de la société française.",
        criteria: [
          "Das gewählte historische oder kulturelle Thema wird mit konkreten Fakten vorgestellt.",
          "Der Gegenwartsbezug wird überzeugend begründet.",
          "Stil und Fachwortschatz passen zur FOS 13.",
        ],
      },
    },
  },
  {
    id: "frfos13-sprachreflexion-varietaeten",
    lb: 7,
    unit: "5",
    covers: ["A-5.1", "A-5.2", "A-5.8"],
    title: "Sprachreflexion: soziokulturelle und regionale Varietäten",
    intro:
      "Im Aufbaukurs 13 reflektierst du Sprachregister, Verlan sowie regionale Varietäten in Belgien, der Schweiz, Québec und Afrika.",
    paragraphs: [
      "Innerhalb derselben Sprache unterscheidet man drei **soziokulturelle Sprachregister** (**les registres de langue**): **le français familier** (unter Freunden, oft verkürzte Verneinung ohne ne: « J’sais pas », « un bouquin », « bosser »), **le français courant** (alltäglicher Standard in Medien und Beruf: « un livre », « travailler ») und **le français soutenu** (gehobene Schrift- und Redensprache: « un ouvrage », « œuvrer »). Entscheidend ist die **situationsangemessene Wahl**: Was im Chat normal ist, passt nicht ins Bewerbungsgespräch.",
      "Eine bekannte soziokulturelle Erscheinung der französischen Jugendsprache ist das **verlan** (von l’envers = umgekehrt), bei dem Silben vertauscht werden: bizarre → zarbi, fou → ouf, métro → tromé, femme → meuf, lourd → relou. Hinzu kommen **Anglizismen** (un week-end, un e-mail), denen offizielle Kommissionen in Frankreich und besonders in Québec oft französische Neubildungen entgegensetzen (un courriel statt e-mail, une fin de semaine).",
      "Neben den Registern prägen **regionale Varietäten** (**les variétés régionales**) die Frankophonie: In **Belgien** und der **Suisse romande** sagt man **septante (70)** und **nonante (90)** (in der Schweiz teils auch **huitante**), in **Québec** spricht man von le magasinage (Shopping), un char (Auto) und bienvenue als Antwort auf merci, und im **französischsprachigen Afrika** bereichern eigene Wendungen und Rhythmen das gemeinsame Französisch. Varietäten sind keine « Fehler », sondern Ausdruck lebendiger Kultur.",
    ],
    terms: [
      {
        term: "familier / courant / soutenu",
        text: "Die drei wichtigsten Sprachregister des Französischen – je nach Gesprächspartner, Medium und Situation.",
      },
      {
        term: "le verlan",
        text: "Silbenumkehrung in der französischen Jugendsprache (l’envers → verlan, fou → ouf, lourd → relou).",
      },
      {
        term: "les variétés régionales (Québec, Belgique, Suisse, Afrique)",
        text: "Regionale Besonderheiten in Wortschatz und Aussprache (z. B. septante, nonante, courriel, magasinage).",
      },
    ],
    examples: [
      {
        title: "Dasselbe Ereignis in drei Sprachregistern",
        text: "Familier : J’ai pas eu le temps de finir ce boulot, c’est relou ! – Courant : Je n’ai pas eu le temps de terminer ce travail, c’est pénible. – Soutenu : Je n’ai point disposé du temps nécessaire pour achever cette tâche.",
        analysis:
          "Der Dreiklang zeigt sofort, wie Verneinung (Wegfall von ne), Wortwahl (boulot / travail / tâche) und Verlan (relou) das Register bestimmen.",
      },
    ],
    takeaway:
      "Unterscheide sicher zwischen familier, courant und soutenu, erkenne Verlan als Jugendsprache und schätze regionale Varietäten (Belgien, Schweiz, Québec, Afrika) als sprachlichen Reichtum.",
    sourceIds: ["lpA"],
    quiz: {
      question: "Wie entsteht ein französisches Wort im « verlan » (wie « ouf » oder « relou »)?",
      answer: "Durch das Umkehren der Silben eines bestehenden Wortes, etwa fou zu ouf.",
      wrong: [
        "Durch das Weglassen sämtlicher Akzente in der gehobenen Amtssprache.",
        "Durch das direkte Übernehmen von Zahlen wie septante und nonante aus Belgien.",
      ],
      explanation:
        "Verlan stammt selbst aus der Silbenumkehrung von « à l’envers » (verkehrt herum) und ist ein prägendes Stilmittel der französischen Jugendsprache.",
    },
    workshop: {
      kind: "classify",
      title: "Sprachregister und regionale Varietäten einordnen",
      instruction:
        "Ordne jedes französische Beispiel seiner passenden sprachlichen Kategorie zu.",
      categories: ["Français familier / Verlan", "Français courant / soutenu", "Regionale Varietät (Francophonie)"],
      entries: [
        {
          text: "« C’est un truc de ouf, j’ai trop bossé aujourd’hui ! »",
          target: 0,
          feedback: "Ouf (Verlan für fou), truc und bosser gehören klar zum français familier.",
        },
        {
          text: "« Nous vous prions d’agréer nos salutations distinguées. »",
          target: 1,
          feedback: "Diese formelle Briefschlussformel ist klassisches français soutenu.",
        },
        {
          text: "« Il a septante ans et il habite près de Genève. »",
          target: 2,
          feedback: "Septante (70) ist die reguläre Standardform in Belgien und der Westschweiz.",
        },
        {
          text: "« Je t’envoie un courriel avant la fin de semaine. » (Québec)",
          target: 2,
          feedback: "Courriel und fin de semaine sind typisch für das Standardfranzösische in Québec.",
        },
        {
          text: "« J’ai besoin d’un nouveau véhicule pour mes déplacements professionnels. »",
          target: 1,
          feedback: "Sachliche Standard- bis gehobene Berufssprache (courant/soutenu).",
        },
        {
          text: "« Ce film est vraiment zarbi, mais la musique est géniale. »",
          target: 0,
          feedback: "Zarbi ist Verlan für bizarre und gehört zur informellen Alltagssprache.",
        },
      ],
      conclusion:
        "Du erkennst Sprachregister, Verlan und regionale Besonderheiten sicher und wählst im Beruf stets das passende Niveau.",
    },
    casework: {
      title: "Eine Bewerbungs-Nachricht und einen Québec-Beitrag sprachlich prüfen",
      story:
        "Im Aufbaukurs 13 liest die Klasse erst eine informelle Chat-Nachricht (« Salut, j’cherche un boulot cool pour l’été, j’peux bosser vite ») und anschließend einen kurzen Text aus Montréal (« Bonjour ! Envoyez votre CV par courriel avant la fin de semaine ; septante postes sont ouverts dans notre réseau »).",
      steps: [
        {
          question: "Warum eignet sich die Chat-Nachricht nicht als E-Mail an ein Unternehmen?",
          options: [
            "Sie nutzt français familier (boulot, bosser, fehlendes ne) statt français courant.",
            "Sie enthält ausschließlich belgische Zahlenwörter, die in Frankreich kaum jemand versteht.",
            "Sie ist im literarischen passé simple verfasst und wirkt deshalb viel zu altmodisch.",
          ],
          answer: 0,
          explanation: "Umgangssprachliche Wörter und verkürzte Pronomen (j’cherche) sind im Bewerbungskontext unangemessen.",
        },
        {
          question: "Wie überträgst du die Chat-Nachricht angemessen ins français courant?",
          options: [
            "Bonjour, je recherche un emploi d’été et je sais travailler de manière efficace.",
            "Wesh, je veux un truc de ouf pour l’été sans trop me fatiguer.",
            "Salut, je bosse bien, appelez-moi vite.",
          ],
          answer: 0,
          explanation: "Rechercher un emploi und travailler de manière efficace entsprechen dem seriösen Standardregister.",
        },
        {
          question: "Wie bewertest du Wörter wie « courriel », « fin de semaine » und « septante »?",
          options: [
            "Es sind anerkannte Standardformen regionaler Varietäten der Frankophonie.",
            "Es handelt sich um verbotene Jugendsprache aus dem modernen Pariser Verlan.",
            "Sie dürfen nur im mündlichen Chat, aber niemals in Sachtexten verwendet werden.",
          ],
          answer: 0,
          explanation: "Regionale Varietäten in Québec, Belgien oder der Schweiz sind anerkannte Teile der französischen Weltsprache.",
        },
      ],
      verdict:
        "Sprachreflexion bedeutet: Register situationsgerecht wechseln können und regionale Vielfalt der Frankophonie respektieren.",
    },
    tasks: {
      1: {
        prompt:
          "Übertrage diese drei Aussagen aus dem français familier in ein gepflegtes français courant für Schule oder Beruf und füge einen kurzen Erklärungssatz hinzu (4 Sätze): 1) « J’ai pas compris ce truc. » 2) « Mon prof m’a filé un bouquin super. » 3) « On va bosser sur un projet de ouf. »",
        hints: [
          "Ergänze das fehlende ne und ersetze truc, filer, bouquin, bosser und de ouf durch Standardwörter.",
          "Prüfe Grammatik und höflichen Stil.",
        ],
        model:
          "Je n’ai pas compris ce point. Mon professeur m’a prêté un excellent livre. Nous allons travailler sur un projet très ambitieux. En adaptant le registre de langue au contexte professionnel ou scolaire, on gagne en clarté et en crédibilité.",
        criteria: [
          "Alle drei Sätze sind sauber ins français courant übertragen (inkl. vollständiger Verneinung).",
          "Umgangssprachliche Wörter und Verlan wurden passend ersetzt.",
          "Der Abschlusssatz begründet die Registerwahl sinnvoll.",
        ],
      },
      2: {
        prompt:
          "Verfasse eine kurze Reflexion auf Französisch (5 bis 6 Sätze) zur Frage: « Pourquoi les variétés régionales et les registres de langue sont-ils une richesse pour la francophonie ? » Nenne mindestens zwei konkrete Beispiele.",
        hints: [
          "Nenne z. B. septante/nonante (Belgien/Schweiz), courriel (Québec) und die Rolle von Sprachregistern im Alltag.",
          "Grenze kreative Vielfalt (variétés) klar von fehlender Situationsangemessenheit ab.",
        ],
        model:
          "La langue française est parlée sur cinq continents et reflète la diversité culturelle de ses locuteurs. En Belgique et en Suisse, des formes comme « septante » ou « nonante » sont à la fois logiques et pleinement officielles, tandis que le Québec enrichit le vocabulaire avec des créations comme « courriel » pour résister aux anglicismes. De même, les registres de langue permettent d’adapter son discours : on ne parle pas à un ami comme à un employeur. Maîtriser plusieurs registres et comprendre les variétés régionales montre qu’une langue vivante évolue sans perdre son unité.",
        criteria: [
          "Mindestens zwei konkrete regionale oder soziokulturelle Beispiele werden korrekt erklärt.",
          "Der Unterschied zwischen sprachlicher Vielfalt und situationsgerechter Registerwahl wird deutlich.",
          "Der Text ist flüssig, reflektiert und sprachlich überzeugend.",
        ],
      },
    },
  },
];
