import type { Lesson } from "../model/types";

export const LB5_LESSONS: readonly Lesson[] = [
  {
    id: "post-und-open-loops",
    lb: 5,
    title: "Papier-, Post- und Open-Loop-Fluss nach Konsequenz und Frist",
    subtitle: "Ein Eingang · Konsequenz-Frage · Capture–Clarify–Review",
    intro:
      "Ungeöffnete Briefe auf der Kommode, verstreute Zettel und halb gemerkte Zusagen rauben abends mehr Ruhe als ein voller Wäschekorb. Mit einem einzigen Post-Eingang und einer klaren Frist-Frage rutscht keine Zahlung oder Kündigung mehr durch.",
    paragraphs: [
      "Finanz- und Verwaltungschaos wirkt wie eine unsichtbare Grundsteuer auf die eigene Konzentration: Forschung zu Knappheit und kognitiver Bandbreite zeigt, wie offene finanzielle und organisatorische Sorgen Aufmerksamkeit binden (Mani et al., 2013; Lusardi & Mitchell, 2014). Aus Sicht der verteilten Kognition (Heylighen & Vidal, 2008) entlastest du dein Arbeitsgedächtnis erst dann wirklich, wenn offene Verpflichtungen („Open Loops“) nicht mehr im Kopf kreisen, sondern zuverlässig an einem einzigen externen Ort gesammelt, geklärt und wöchentlich durchgesehen werden (Capture – Clarify – Organize – Review).",
      "Im Alltag von Alex & Sam verhindert das Ein-Eingang-Prinzip, dass Briefe zwischen Flurkommode, Küchentisch und Rucksack verschwinden: Alle ungeklärte Papierpost landet in genau einer sichtbaren Postschale (WIP-Limit!). Werbepost, Kataloge und abgelaufene Prospekte fliegen schon am Briefkasten direkt ins Altpapier — so halbiert sich der Papierstapel, bevor er die Wohnung betritt.",
      "Für jeden echten Brief, jede E-Mail und jede mündliche Zusage greift dieselbe einfache Triage-Frage nach Konsequenz und Frist: „Was passiert, wenn ich bis Sonntag warte?“ Droht eine Mahn-, Kündigungs-, Behörden- oder Gesundheitsfrist, wird der nächste konkrete Schritt sofort terminiert oder in einer kurzen Tageslücke erledigt. Alles ohne sofortige Konsequenz wartet entspannt auf den festen 15-Minuten-Wochentermin (Post- & Ablage-Anker), statt den Feierabend zu zerstückeln.",
    ],
    takeaway:
      "Sammle alle Papierpost an genau einem Eingang (Werbung direkt am Briefkasten aussortieren), steuere Dringlichkeit mit der Frage „Was passiert, wenn ich bis Sonntag warte?“ und räume Unkritisches gebündelt im festen Wochen-Review ab.",
    figureId: "post-und-open-loops",
    quiz: {
      question:
        "Im Flur von Alex & Sam stapeln sich drei Wochen lang ungeöffnete Briefe neben Supermarkt-Prospekten, sodass eine Zahlungsfrist fast übersehen wird. Welche Maßnahme löst das strukturell?",
      answer:
        "Werbung direkt am Briefkasten aussortieren, echte Post in genau einer Postschale sammeln, nach Konsequenz/Frist prüfen und im festen Wochen-Review abarbeiten.",
      wrong: [
        "Alle Briefe ungeöffnet in einer geschlossenen Schublade sammeln, bis der Urlaub beginnt.",
        "Jeden Werbeflyer einzeln abheften und Briefe in jedem Zimmer der Wohnung verteilen.",
      ],
      explanation:
        "Das Ein-Eingang-Prinzip kombiniert mit der Konsequenz-Frage und einem kurzen Wochen-Review verhindert vergessene Fristen, ohne jeden Brief sofort abends abheften zu müssen.",
    },
    workshop: {
      kind: "classify",
      title: "Fiktive Wochenpost von Alex & Sam nach Konsequenz und Frist sortieren",
      instruction:
        "Ordne jedes Eingangsstück der passenden Entscheidung zu: Sofort-Frist sichern, im Wochen-Review klären/ablegen oder direkt ins Altpapier.",
      categories: [
        "Sofort sichern (Konsequenz / Frist)",
        "Wochen-Review (bis Sonntag warten ok)",
        "Direkt ins Altpapier (kein Wert)",
      ],
      entries: [
        {
          text: "Schreiben der Krankenkasse mit Antwortfrist in 4 Tagen für einen Zuschuss-Antrag.",
          target: 0,
          feedback:
            "Klare Frist mit finanzieller Konsequenz: sofort im Kalender verankern und zeitnah beantworten.",
        },
        {
          text: "Jährliche Strom-Abrechnung mit Guthaben und regulärer Information ohne Handlungsfrist.",
          target: 1,
          feedback:
            "Kein Nachteil bis Sonntag: sicher in die eine Postschale legen, im Wochen-Review prüfen und abheften.",
        },
        {
          text: "Hochglanz-Möbelkatalog und zwei unverbindliche Kreditkarten-Werbeflyer.",
          target: 2,
          feedback:
            "Ohne Vertrag oder Rechtswirkung direkt am Briefkasten entsorgen — schützt vor Papierstau.",
        },
        {
          text: "Zusage per Kurznachricht, bis morgen die Kita-Einverständniserklärung unterschrieben abzugeben.",
          target: 0,
          feedback:
            "Konkrete Frist bis morgen: sofort als nächsten Schritt aus dem Kopf in die Abendroutine/Tasche auslagern (Capture & Clarify).",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im fiktiven Haushalt von Alex & Sam liegen Briefe an vier verschiedenen Orten, und Rechnungen werden oft erst nach der ersten Mahnung bezahlt. Erkläre mit dem Prinzip „Capture – Clarify – Review“ und der Frage „Was passiert, wenn ich bis Sonntag warte?“, wie ein einfacher Postfluss das Problem beendet.",
        hints: [
          "Was passiert mit Werbung und Katalogen schon vor der Postschale?",
          "Warum ist genau ein sichtbarer Posteingang besser als vier Ablageorte?",
          "Wie trennt die Sonntags-Frage echte Fristen von ruhigem Wochen-Review?",
        ],
        model:
          "Zuerst stoppt ein Eingangsfilter den Zufluss: Werbung und Prospekte wandern direkt am Briefkasten ins Altpapier. Alle echte Post landet in genau einer sichtbaren Postschale (Capture), damit nichts an vier Stellen untergeht. Beim kurzen Öffnen greift die Frage „Was passiert, wenn ich bis Sonntag warte?“ (Clarify): Fristgebundene Rechnungen oder Behördenbriefe werden sofort bezahlt oder mit festem Termin vermerkt; unkritische Bescheide und Kontoauszüge bleiben bis zum festen 15-Minuten-Wochentermin am Wochenende liegen und werden dort gebündelt geprüft und abgeheftet (Review).",
        criteria: [
          "Du verbindest Zufluss-Filter (Werbung sofort weg) mit dem Ein-Eingang-Prinzip.",
          "Du wendest die Frage nach Konsequenz und Frist („bis Sonntag warten“) sauber an.",
          "Du schließt den Fluss mit einem festen, kurzen Wochen-Review ab.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Nach einer stressigen Arbeitswoche kreisen am Sonntagabend sieben offene Kleinigkeiten in Sams Kopf (Zahnarzttermin verschieben, Nebenkosten prüfen, Paket retournieren, Eltern anrufen, Schulausflug bezahlen, Fahrradlicht richten, Versicherung kündigen). Beschreibe, wie du diese Open Loops nach Heylighen & Vidal (2008) in 10 Minuten aus dem Kopf in einen klaren Wochenplan überführst.",
        hints: [
          "Warum belastet das bloße „Im-Kopf-Behalten“ das Arbeitsgedächtnis?",
          "Wie unterscheidest du zwischen einem vagen Stichwort und dem nächsten konkreten Handgriff?",
          "Welche der sieben Punkte haben harte Fristen und welche wandern in ruhige Wochenblöcke?",
        ],
        model:
          "Zuerst lagere ich alle sieben Open Loops komplett aus dem Arbeitsgedächtnis auf genau eine Liste aus (Capture), damit mein Kopf abends nicht weiterkreist. Dann kläre ich pro Punkt Konsequenz, Frist und den kleinsten nächsten Handgriff (Clarify): Schulausflug bezahlen, Paket-Retourenfrist und Versicherungskündigung (Kündigungsfrist prüfen!) erhalten sofort feste Termine Anfang der Woche; Zahnarzttermin wird mit 2-Minuten-Anruf im Vormittagsblock erledigt; Nebenkostenprüfung und Fahrradlicht wandern ins Wochen-Review am Samstag, der Anruf bei den Eltern bekommt einen festen Abend-Anker. So bleiben 0 offene Schleifen ungesichert im Kopf.",
        criteria: [
          "Du nutzt vollständige externe Erfassung (Capture) zur Entlastung des Arbeitsgedächtnisses.",
          "Du übersetzt vage Punkte in konkrete nächste Schritte und priorisierst nach Frist/Konsequenz.",
          "Du verteilst unkritische Aufgaben realistisch auf feste Wochenanker statt alles gleichzeitig zu erzwingen.",
        ],
      },
    },
    sourceIds: ["vz-aufbewahrung"],
  },

  {
    id: "aufbewahrungsfristen",
    lb: 5,
    title: "Aufbewahrungs-, Verjährungs- und Gewährleistungsfristen in Deutschland",
    subtitle: "§ 14b UStG · §§ 195, 438 BGB · VZ-Empfehlungen & Vorsorgemappe",
    intro:
      "Viele Menschen heben aus Angst vor Fehlern zwanzig volle Aktenordner voller alter Kassenbons auf — oder werfen versehentlich genau die eine Handwerkerrechnung zu früh weg. Wer drei rechtliche Kategorien trennt, kommt mit wenigen schlanken Ordnern sicher aus.",
    paragraphs: [
      "Für private Unterlagen in Deutschland ist eine saubere Unterscheidung zwischen drei verschiedenen Frist-Arten entscheidend — eine pauschale Regel „alles nach 2 Jahren weg“ wäre falsch! Erstens gibt es eine echte gesetzliche Aufbewahrungspflicht für Privatpersonen: Nach § 14b Abs. 1 Satz 5 UStG müssen Nichtunternehmer (bzw. Unternehmer im nichtunternehmerischen Bereich) Rechnungen oder Zahlungsbelege für steuerpflichtige Leistungen im Zusammenhang mit einem Grundstück (z. B. Handwerkerrechnungen für Bad, Heizung oder Renovierung) 2 Jahre aufbewahren. Die Frist beginnt jeweils mit dem Schluss des Kalenderjahres der Rechnungsstellung.",
      "Zweitens bestimmen zivilrechtliche Verjährungs- und Gewährleistungsfristen im BGB, wie lange Belege zum eigenen Schutz wertvoll sind: Die regelmäßige Verjährungsfrist beträgt 3 Jahre (§ 195 BGB); kaufrechtliche Mängelansprüche verjähren regelmäßig nach 2 Jahren ab Ablieferung, bei Bauwerken hingegen erst nach 5 Jahren (§ 438 BGB). Drittens bündelt die Verbraucherzentrale praxistaugliche Empfehlungen: Handwerkerrechnungen für Privatpersonen mindestens 2 Jahre, für Eigentümerinnen und private Vermieter sogar 6 Jahre; private Kontoauszüge mindestens 3 Jahre; Mietverträge, Übergabeprotokolle, Nebenkostenabrechnungen und Kautionsnachweise noch 3 Jahre nach Auszug; Abokündigungen und Versicherungspolicen 3 Jahre über das Laufzeitende hinaus; monatliche Gehaltsabrechnungen 1 Jahr (jährliche Lohnsteuerbescheinigungen jedoch möglichst bis zur Rente) und Steuerbescheide mindestens 10 Jahre oder am besten dauerhaft.",
      "Genauso klar ist die Grenze zum dauerhaften Lebensordner und zur Vorsorgemappe: Geburts-, Heirats- und Sterbeurkunden, Abschlusszeugnisse, Renten- und Sozialversicherungsnachweise sowie Immobilien- und Grundbuchdokumente gehören dauerhaft (lebenslang) geschützt abgelegt (Verbraucherzentrale). Vorsorgevollmacht, Betreuungs- und Patientenverfügung gehören zwar ebenfalls dauerhaft gesichert, aber klar getrennt vom Alltags-Jahresordner in eine für Vertrauenspersonen auffindbare Vorsorgemappe — dieses eigene Thema wird im Schwester-Lernpfad „Alternde Eltern“ vertieft.",
    ],
    takeaway:
      "Trenne gesetzliche Pflicht (§ 14b UStG: 2 Jahre Handwerker am Grundstück), BGB-Fristen (2/5 Jahre Gewährleistung, 3 Jahre Verjährung) und VZ-Empfehlungen (u. a. 6 Jahre Eigentümer, 3 Jahre Kontoauszüge/Mietende, Urkunden dauerhaft) — und führe die Vorsorgemappe getrennt vom Alltagsordner.",
    figureId: "aufbewahrungsfristen",
    lab: "docs",
    quiz: {
      question:
        "Du lässt als Privatperson dein Bad reparieren. Wie lange gilt die gesetzliche Aufbewahrungspflicht für die Handwerkerrechnung nach § 14b UStG — und was empfiehlt die Verbraucherzentrale für Eigentümerinnen/Vermieter?",
      answer:
        "Gesetzlich 2 Jahre ab Schluss des Kalenderjahres der Rechnungsstellung (§ 14b UStG); für Eigentümerinnen und private Vermieter empfiehlt die Verbraucherzentrale 6 Jahre.",
      wrong: [
        "Privatpersonen haben keinerlei gesetzliche Aufbewahrungspflichten, Rechnungen können sofort vernichtet werden.",
        "Für jede private Supermarkt-Quittung gilt eine gesetzliche 10-Jahres-Pflicht nach dem Umsatzsteuergesetz.",
      ],
      explanation:
        "§ 14b Abs. 1 Satz 5 UStG verpflichtet Privatpersonen bei steuerpflichtigen Leistungen im Zusammenhang mit einem Grundstück zu 2 Jahren Aufbewahrung; Eigentümer und private Vermieter sollten nach VZ-Empfehlung 6 Jahre aufbewahren.",
    },
    workshop: {
      kind: "classify",
      title: "Unterlagen aus dem Haushalt von Alex & Sam der richtigen Fristgruppe zuordnen",
      instruction:
        "Ordne jedes Dokument der passenden Frist- und Ablagegruppe zu — achte auf den Unterschied zwischen Gesetz, BGB-Frist, VZ-Empfehlung und Lebensordner.",
      categories: [
        "2 Jahre (§ 14b UStG / Kauf § 438 BGB)",
        "3 Jahre (§ 195 BGB / VZ nach Auszug)",
        "5–6 Jahre (Bauwerk / Eigentümer VZ)",
        "Dauerhaft (Lebensordner / Vorsorgemappe)",
      ],
      entries: [
        {
          text: "Handwerkerrechnung über eine Bad-Armatur im privaten Miethaushalt und Kassenbon eines neuen Laptops.",
          target: 0,
          feedback:
            "Handwerker am Grundstück: 2 Jahre gesetzliche Pflicht (§ 14b UStG); Kaufbeleg: 2 Jahre reguläre Mängelverjährung (§ 438 BGB).",
        },
        {
          text: "Private Kontoauszüge sowie Übergabeprotokoll und Kautionsnachweis nach Wohnungsauszug.",
          target: 1,
          feedback:
            "Mindestens 3 Jahre (bzw. 3 Jahre nach Mietende) orientiert an § 195 BGB und Verbraucherzentrale.",
        },
        {
          text: "Handwerkerrechnung für eine größere Instandsetzung in der Rolle als Eigentümerin bzw. Bauwerks-Abdichtung.",
          target: 2,
          feedback:
            "5 Jahre Mängelverjährung bei Bauwerken (§ 438 BGB) bzw. 6 Jahre Empfehlung der Verbraucherzentrale für Eigentümer/Vermieter.",
        },
        {
          text: "Geburtsurkunde, Abschlusszeugnis, Rentennachweise sowie separat geführte Vorsorgevollmacht.",
          target: 3,
          feedback:
            "Dauerhaft sichern — Urkunden im Lebensordner, Vollmachten getrennt und auffindbar in der Vorsorgemappe.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Nutze oben die Dokumenten- & Fristen-Triage für die Fälle 1, 2, 5 und 7. Erkläre verständlich den Unterschied zwischen gesetzlicher Pflicht (§ 14b UStG), zivilrechtlicher Verjährung (§§ 195, 438 BGB) und Praxisempfehlung der Verbraucherzentrale anhand konkreter Beispiele.",
        hints: [
          "Wo besteht für Privatpersonen wirklich eine gesetzliche Pflicht (und ab wann läuft die Frist)?",
          "Warum unterscheiden sich Handwerkerrechnungen bei Mietern (2 J.) und Eigentümern/Bauwerken (5–6 J.)?",
          "Welche Dokumente gehören getrennt in den dauerhaften Lebensordner bzw. die Vorsorgemappe?",
        ],
        model:
          "Eine echte gesetzliche Aufbewahrungspflicht für Privatpersonen besteht nach § 14b Abs. 1 Satz 5 UStG für Handwerkerrechnungen rund um ein Grundstück (2 Jahre ab Ende des Kalenderjahres der Rechnungsstellung). Daneben sichern zivilrechtliche BGB-Fristen eigene Ansprüche: 2 Jahre bei regulären Käufen, 5 Jahre bei Bauwerken (§ 438 BGB) und 3 Jahre regelmäßige Verjährung (§ 195 BGB). Die Verbraucherzentrale übersetzt das in praxistaugliche Empfehlungen — etwa 3 Jahre für private Kontoauszüge und Mietunterlagen nach Auszug, 6 Jahre für Handwerkerrechnungen von Eigentümern/Vermietern sowie dauerhafte Ablage für Urkunden, Zeugnisse und Rentennachweise im Lebensordner (Vorsorgevollmachten separat in der Vorsorgemappe).",
        criteria: [
          "Du trennst § 14b UStG (gesetzliche Pflicht), §§ 195/438 BGB (Verjährung/Gewährleistung) und VZ-Empfehlungen sauber.",
          "Du nennst die konkreten Fristen inklusive Fristbeginn und Kontrastfall Eigentümer/Bauwerk.",
          "Du grenzt befristete Jahresbelege klar vom dauerhaften Lebensordner und der Vorsorgemappe ab.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Alex & Sam ziehen um und wollen ihren vollen Aktenschrank radikal auf drei schlanke Bereiche verschlanken (1. laufender Jahres-/Fristenordner, 2. Garantie-/Objektmappe, 3. dauerhafter Lebensordner + separate Vorsorgemappe). Entwirf die klare Ablage- und Ausmist-Regel für den Umzug, ohne wichtige Rechte zu verlieren.",
        hints: [
          "Welche Unterlagen der alten Wohnung müssen trotz Auszug noch 3 Jahre bleiben?",
          "Wann dürfen ältere Kontoauszüge oder Kassenbons nach Fristablauf sicher (geschreddert) raus?",
          "Welche Unterlagen dürfen niemals ausgemistet werden und wie wird die Vorsorgemappe abgegrenzt?",
        ],
        model:
          "Vor dem Ausmisten trenne ich strikt nach den drei Kategorien: In den dauerhaften Lebensordner wandern alle Urkunden, Zeugnisse, jährliche Lohnsteuerbescheinigungen, Rentennachweise und Steuerbescheide (niemals vernichten); Vorsorgevollmacht und Patientenverfügung kommen klar beschriftet in eine separate, für Vertrauenspersonen zugängliche Vorsorgemappe. Mietvertrag, Übergabeprotokoll, Kautionsnachweis und letzte Nebenkostenabrechnung der alten Wohnung bleiben trotz Auszug noch 3 volle Kalenderjahre im Fristenordner. Kontoauszüge älter als 3 Kalenderjahre ohne offene Ansprüche, abgelaufene Garantiebelege über 2 Jahre (sofern nicht als Hausrat-Wertnachweis für teure Gegenstände benötigt) und bezahlte private Handwerkerrechnungen nach Ablauf der 2-Jahres-UStG-Frist (bei Eigentum 6 Jahre) werden datenschutzgerecht geschreddert.",
        criteria: [
          "Du behältst alte Miet- und Übergabeunterlagen korrekt 3 Jahre über den Auszug hinaus.",
          "Du definierst klare, rechtssichere Ausmistregeln mit Datenschutz (Schreddern statt offenem Altpapier).",
          "Du schützt dauerhafte Lebensdokumente und trennst die Vorsorgemappe sauber ab.",
        ],
      },
    },
    sourceIds: ["ustg-14b", "bgb-195", "bgb-438", "vz-aufbewahrung"],
  },

  {
    id: "digitale-ruhe-triage",
    lb: 5,
    title: "Digitale Ruhe, Benachrichtigungs-Triage und Dateiordnung",
    subtitle: "Konsequenz statt Absender · Warn-App NINA aktiv · JJJJ-MM-TT-Dateinamen",
    intro:
      "Ein ruhiger Tisch nützt wenig, wenn das Smartphone im Fünf-Minuten-Takt blinkt und wichtige PDFs als „Scan_0042_neu.pdf“ im Download-Ordner verschwinden. Digitale Grundordnung trennt echte Warnsignale von Dauer-Rauschen und macht jede Datei in drei Sekunden auffindbar.",
    paragraphs: [
      "Experimentelle Forschung zeigt, dass häufige Unterbrechungen Stress, Frustration, Zeitdruck und empfundene Anstrengung deutlich erhöhen (Mark, Gudith & Klocke, 2008). In einem randomisierten Feldexperiment variierten Kushlev, Proulx und Dunn (2016; N = 221) Benachrichtigungen und Gerätenähe gemeinsam: Aktivierte Benachrichtigungen in Reichweite erhöhten selbstberichtete Unaufmerksamkeit (d = 0,44) und Hyperaktivitätssymptome (d = 0,45). Gleichzeitig mahnt eine große Meta-Analyse (Parry, 2024; k = 56 Studien) zur Nüchternheit beim populären „Brain-Drain“-Mythos: Die bloße passive Anwesenheit eines lautlosen Smartphones zeigt über alle kognitiven Bereiche hinweg keinen robusten Gesamteffekt — der große Hebel im Alltag ist also vor allem das Abschalten unnötiger Unterbrechungen und Push-Reize!",
      "Dabei darf man niemals einer zu simplen Regel wie „alle Menschen durchlassen, alle automatischen Apps stummschalten“ folgen: Das wäre sogar gefährlich, weil es amtliche Bevölkerungsschutz-Warnungen wie die Warn-App NINA des BBK (Unwetter, Gefahrstoffe, Notfallwarnungen) stummschalten würde, während belanglose Gruppenchats weiterklingeln! Die robuste Triage-Regel lautet exakt wie bei Papierpost: Priorisierung nach Konsequenz und Frist. Sofort-Durchlass erhalten nur Notfall- und Warn-Apps (NINA, Katastrophenschutz), ausgewählte Kontaktpersonen (z. B. Kita, Schule, Familie für Notfälle) sowie echte Kalender-Fristen. Shopping-Apps, News-Ticker, Likes und unkritische Gruppenchats bleiben stumm oder werden in ein bis zwei feste Tages-Sammelzeiten gebündelt.",
      "Die zweite Hälfte digitaler Ruhe ist eine schlichte, suchfreundliche Dateiordnung für Scans, Rechnungen und Verträge. Statt zehn verschachtelter Unterordner genügen wenige klare Hauptordner (z. B. Wohnen, Gesundheit, Arbeit-Steuer, Versicherungen, Lebensdokumente) plus ein konsequentes Benennungsmuster mit vorangestelltem ISO-Datum: JJJJ-MM-TT_Thema_Absender.pdf (etwa „2026-11-04_Handwerkerrechnung-Bad_Mueller.pdf“). Das Datum am Anfang sortiert jede Liste automatisch chronologisch — auch ohne Spezialsoftware und auf jedem Betriebssystem.",
    ],
    takeaway:
      "Steuere Benachrichtigungen nach Konsequenz und Frist (Warn-App NINA und echte Notfallkontakte immer aktiv, Dauer-Rauschen stumm oder gebündelt) und benenne wichtige PDFs einheitlich als JJJJ-MM-TT_Thema_Absender.pdf.",
    figureId: "digitale-ruhe-triage",
    quiz: {
      question:
        "Warum ist die pauschale Regel „alle automatischen App-Meldungen stummschalten, alle Chat-Nachrichten von Menschen durchlassen“ fehlerhaft?",
      answer:
        "Sie würde lebenswichtige automatische Warn-Apps wie NINA (BBK) stummschalten, während unkritische Gruppenchats weiter unterbrechen — entscheidend sind Konsequenz und Frist.",
      wrong: [
        "Weil die Warn-App NINA ausschließlich per Papierbrief und niemals als App-Benachrichtigung warnt.",
        "Weil häufige Push-Benachrichtigungen laut Feldstudien Stress und Unaufmerksamkeit halbieren.",
      ],
      explanation:
        "Konsequenz und Frist bestimmen den Durchlass: Amtliche Warn-Apps (BBK NINA) und echte Notfallkontakte bleiben aktiv, während belanglose Chats und Werbe-Pushes stummgeschaltet oder gebündelt werden.",
    },
    workshop: {
      kind: "classify",
      title: "Benachrichtigungen und Dateien im Alltag von Alex & Sam triagieren",
      instruction:
        "Ordne jedes Beispiel der passenden digitalen Klarheits-Regel zu: Sofort-Durchlass (Konsequenz/Notfall), gebündelt prüfen oder stummschalten / sauber umbenennen.",
      categories: [
        "Sofort-Durchlass (Notfall / Konsequenz)",
        "Gebündelt zu festen Zeiten prüfen",
        "Dauerhaft stumm / abbestellen",
      ],
      entries: [
        {
          text: "Amtliche Gefahrmeldung der BBK-Warn-App NINA (Unwetter- oder Gefahrstoffwarnung für den Wohnort).",
          target: 0,
          feedback:
            "Hohe unmittelbare Konsequenz: NINA und amtliche Warnmeldungen bleiben immer mit Ton/Durchlass aktiv (BBK).",
        },
        {
          text: "Anruf der Kita oder Schule bzw. Kalender-Erinnerung 30 Minuten vor einem wichtigen Arzttermin.",
          target: 0,
          feedback:
            "Zeitkritisch mit direkter Alltagskonsequenz — gezielt als Ausnahme im Fokus-/Ruhemodus freigeben.",
        },
        {
          text: "Eltern- und Freizeit-Gruppenchats sowie normale Arbeits-E-Mails ohne akute Notfallfunktion.",
          target: 1,
          feedback:
            "Zwei bis drei feste Prüfzeiten am Tag verhindern permanente Arbeitsunterbrechungen und Stress (Mark et al., 2008; Kushlev et al., 2016).",
        },
        {
          text: "Push-Rabattcodes von Online-Shops, Social-Media-Likes und Eilmeldungs-Ticker im Minutentakt.",
          target: 2,
          feedback:
            "Keine Dringlichkeit, aber hohe Reizlast und Impulskauf-Zufluss — dauerhaft deaktivieren.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Auf Sams Smartphone gehen täglich über 90 Benachrichtigungen ein (Rabatt-Apps, News-Ticker, drei Gruppenchats, E-Mails, aber auch NINA und Kita-App), und im Ordner „Downloads“ liegen 140 Dateien wie „IMG_8841.pdf“. Erkläre das Konsequenz-Prinzip für Benachrichtigungen und übersetze drei fiktive Dateien in das Muster JJJJ-MM-TT_Thema_Absender.pdf.",
        hints: [
          "Welche Meldungen behalten Sofort-Durchlass (z. B. NINA, Kita/Notfallkontakte) und welche werden gebündelt oder stumm?",
          "Was sagen Mark et al. (2008) und Kushlev et al. (2016) zur Wirkung häufiger Unterbrechungen?",
          "Gib drei klare, chronologisch sortierbare Dateinamen für Rechnung, Vertrag und Steuerbescheid an.",
        ],
        model:
          "Statt nach „Mensch vs. Maschine“ filtere ich streng nach Konsequenz und Frist: Die BBK-Warn-App NINA, Notfallkontakte (Kita/Familie) und echte Termin-Erinnerungen behalten Sofort-Durchlass. Gruppenchats und normale E-Mails werden stummgeschaltet und zu zwei bis drei festen Zeiten gebündelt geprüft; Rabatt-Apps, Likes und Dauer-News-Ticker werden komplett deaktiviert, um Unterbrechungsstress und Unaufmerksamkeit zu senken (Mark et al., 2008; Kushlev et al., 2016). Für den Download-Ordner nutze ich wenige Hauptordner und das ISO-Muster JJJJ-MM-TT_Thema_Absender.pdf, z. B.: „2026-03-14_Handwerkerrechnung-Bad_Sanitaer-Weber.pdf“, „2026-05-01_Mietvertrag-Wohnung_Nordbau.pdf“ und „2026-09-20_Steuerbescheid-2025_Finanzamt.pdf“.",
        criteria: [
          "Du priorisierst Benachrichtigungen nach Konsequenz/Frist und hältst Warn-Apps wie NINA ausdrücklich aktiv.",
          "Du begründest die Reduktion von Push-Unterbrechungen sachlich ohne übertriebene Brain-Drain-Mythen.",
          "Du wendest das Muster JJJJ-MM-TT_Thema_Absender.pdf sauber auf konkrete Beispieldateien an.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Alex möchte während konzentrierter Homeoffice-Blöcke das Smartphone komplett ausschalten und in ein anderes Zimmer legen — hat aber Sorge, im Ernstfall einen Anruf der Schule oder eine amtliche Gefahrmeldung zu verpassen. Entwirf ein realistisches Fokus-Profil, das Ruhe und Erreichbarkeit für echte Notfälle verbindet.",
        hints: [
          "Wie lassen sich Fokus-/Nicht-stören-Modi gezielt mit Ausnahmen konfigurieren?",
          "Welche konkrete Unterscheidung trifft Parry (2024) gegenüber ständigen Push-Reizen?",
          "Wie stellst du sicher, dass wichtige Dokumente nach dem Fokusblock nicht im E-Mail-Postfach verschwinden?",
        ],
        model:
          "Komplettes Ausschalten ist unnötig und erzeugt oft nur Unruhe wegen verpasster Notfälle — entscheidend ist das Abschalten störender Push-Unterbrechungen (Kushlev et al., 2016; Parry, 2024). Ich richte ein Fokus-Profil ein: Alle App-Banner, Social-Media-, Shop- und Chat-Meldungen sind stumm; als einzige aktive Ausnahmen bleiben die Warn-App NINA (BBK), die Telefonnummern von Schule/Kita, Partnerperson und ggf. alternden Eltern sowie echte Kalender-Alarme freigeschaltet. E-Mails und Anhänge prüfe ich erst nach dem Fokusblock zu zwei festen Zeiten und speichere wichtige PDFs sofort mit Datum nach JJJJ-MM-TT_Thema_Absender.pdf im passenden Hauptordner ab.",
        criteria: [
          "Du löst den Zielkonflikt zwischen konzentrierter Ruhe und echter Notfall-Erreichbarkeit über gezielte Ausnahmen (inkl. NINA).",
          "Du stützt deine Begründung sauber auf Unterbrechungsvermeidung statt auf pauschales Abschalten.",
          "Du verbindest Fokus-Zeit mit geordneter Nachbearbeitung wichtiger Dateien.",
        ],
      },
    },
    sourceIds: ["bbk-nina"],
  },

  {
    id: "digitale-resilienz",
    lb: 5,
    title: "Digitale Resilienz: Backups, Passwortmanager, 2FA und Passkeys",
    subtitle: "Externe & Offline-Kopie (3-2-1) · Passwortmanager · 2FA & Passkeys (BSI)",
    intro:
      "Ein gestohlenes Smartphone, eine defekte Festplatte oder ein gekapertes E-Mail-Konto stürzt Haushalte oft in wochenlanges Chaos. Mit vier klaren Schutzbausteinen — geübt am fiktiven Beispiel von Alex & Sam — beseitigst du jeden einzelnen Single Point of Failure.",
    paragraphs: [
      "Wer wichtige Dokumente, Familienfotos und Verträge digital ordnet, braucht Schutz vor dem Totalverlust. Das Bundesamt für Sicherheit in der Informationstechnik (BSI) empfiehlt Verbraucherinnen und Verbrauchern regelmäßige, externe und räumlich getrennte Datensicherungen. In der Praxis hat sich dafür die 3-2-1-Backup-Regel bewährt (im BSI-Kontext u. a. in den Hilfsmitteln zum BSI-Standard 200-4 BCM für Organisationen dokumentiert): 3 Kopien deiner wichtigen Daten (Original + 2 Sicherungen), auf 2 verschiedenen Medientypen, davon mindestens 1 Kopie an einem externen, räumlich getrennten Ort — und entscheidend gegen Erpressungstrojaner (Ransomware): mindestens eine vom Netz getrennte (Offline-) bzw. unveränderbare Kopie! Eine reine Cloud-Synchronisation reicht allein nicht, weil verschlüsselte oder versehentlich gelöschte Dateien oft sofort mit der Cloud synchronisiert werden.",
      "Die zweite Säule schützt alle Online-Konten (E-Mail, Banking, Behörden, Cloud) gegen Datenlecks und Phishing. Das BSI empfiehlt für jedes Konto ein eigenes, langes und zufälliges Passwort, verwaltet in einem Passwortmanager — niemals dasselbe Passwort für mehrere Dienste wiederverwenden! Als zweiten Schutzwall schützt die Zwei-Faktor-Authentifizierung (2FA, z. B. per Authenticator-App oder Hardware-Schlüssel) das Konto selbst dann, wenn ein Passwort gestohlen wurde. Noch moderner und besonders sicher sind Passkeys (FIDO-Standard; BSI): Sie melden ohne tippbares Passwort kryptografisch an die echte Website an und bieten damit sehr hohen Schutz gegen Phishing.",
      "Ein oft übersehener Engpass ist der Verlust des Smartphones selbst: Liegen Passwortmanager, 2FA-App, Passkeys und sämtliche Wiederherstellungscodes ausschließlich auf demselben Gerät, führt ein Diebstahl zur kompletten Kontosperre! Das BSI weist bei Passkeys ausdrücklich darauf hin, den Geräteverlust vorab mitzudenken — über gesicherte/synchronisierte Backups, ein Zweitgerät, einen zweiten FIDO2-Sicherheitsschlüssel oder getrennt und offline verwahrte Wiederherstellungscodes (z. B. ausgedruckt im Lebensordner).",
    ],
    takeaway:
      "Schütze fiktive wie reale Haushaltsdaten ohne Single Point of Failure: externe und vom Netz getrennte Datensicherung (3-2-1 inkl. Offline-Kopie), einmalige Passwörter im Passwortmanager, 2FA bzw. Passkeys (BSI) und getrennt verwahrte Wiederherstellungscodes.",
    figureId: "digitale-resilienz",
    lab: "resilience",
    quiz: {
      question:
        "Warum reicht eine reine Cloud-Synchronisation (z. B. automatischer Sync-Ordner auf Laptop und Cloud) allein nicht als vollständiges Backup gegen Ransomware?",
      answer:
        "Weil Schadsoftware oder versehentliches Löschen die geänderten bzw. verschlüsselten Dateien häufig direkt in den synchronisierten Cloud-Ordner überträgt — es braucht zusätzlich eine vom Netz getrennte (Offline-) Kopie.",
      wrong: [
        "Weil Cloud-Dienste grundsätzlich keine PDF-Dokumente speichern können.",
        "Weil ein USB-Stick, der dauerhaft im Laptop steckt, vor Erpressungstrojanern und Wohnungsbrand schützt.",
      ],
      explanation:
        "Synchronisation spiegelt auch Fehler und Verschlüsselung weiter. Erst eine vom Netz getrennte (Offline-) bzw. unveränderbare Sicherung an einem räumlich getrennten Ort schließt diese Lücke (BSI; 3-2-1-Prinzip).",
    },
    workshop: {
      kind: "classify",
      title: "Schutzmaßnahmen im fiktiven Gerätesetup von Alex & Sam zuordnen",
      instruction:
        "Ordne jede Maßnahme dem Ausfallszenario zu, vor dem sie primär schützt — alle Übungen bleiben strikt am fiktiven Beispielhaushalt.",
      categories: [
        "Schützt vor Ransomware & Datenverlust",
        "Schützt vor Phishing & Passwort-Leaks",
        "Schützt vor Aussperrung bei Handy-Diebstahl",
      ],
      entries: [
        {
          text: "Regelmäßige Sicherung auf eine externe Festplatte, die nach dem Backup abgesteckt und räumlich getrennt verwahrt wird (3-2-1 inkl. Offline-Kopie).",
          target: 0,
          feedback:
            "Abgesteckte, räumlich getrennte Medien können von Ransomware auf dem Rechner nicht mitverschlüsselt werden (BSI).",
        },
        {
          text: "Einmalige, lange Zufallspasswörter im Passwortmanager kombiniert mit phishingresistenten Passkeys bzw. 2FA-App.",
          target: 1,
          feedback:
            "Stoppt Passwort-Wiederverwendung (Credential Stuffing) und Phishing-Anmeldeseiten zuverlässig (BSI).",
        },
        {
          text: "Notfall-Wiederherstellungscodes des Passwortmanagers und ein zweiter FIDO2-Stick bzw. gesichertes Zweitgerät getrennt vom Smartphone verwahrt.",
          target: 2,
          feedback:
            "Beseitigt den Single Point of Failure „Handy weg = alle Konten verloren“ (BSI Passkeys).",
        },
        {
          text: "Automatische Versionierung plus monatlicher kurzer Rücklese-Test einer Stichprobendatei aus dem Backup.",
          target: 0,
          feedback:
            "Erst ein geprüfter Wiederherstellungstest zeigt, dass das Backup im Ernstfall wirklich lesbar ist.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Nutze oben den fiktiven Gerätesicherungs-Check für Alex & Sam: Im Ausgangszustand gibt es nur Cloud-Sync, wiederverwendete Passwörter, keine 2FA und Notfallcodes liegen als Screenshot auf demselben Handy. Beschreibe alle vier Risiken und den konkreten Umbau auf 0 Single Points of Failure.",
        hints: [
          "Welches Risiko bleibt bei reinem Cloud-Sync gegenüber Ransomware bestehen?",
          "Wie schließen Passwortmanager, 2FA und Passkeys (BSI) die Lücke bei Datenlecks und Phishing?",
          "Warum sind Notfallcodes als Handy-Screenshot ein Single Point of Failure bei Diebstahl?",
        ],
        model:
          "Im Ausgangszustand hat das fiktive Setup vier kritische Schwachstellen: Reiner Cloud-Sync kann Ransomware-Verschlüsselung direkt mitsynchronisieren; Passwort-Wiederverwendung lässt ein einzelnes Datenleck auf alle Konten durchschlagen; fehlende 2FA/Passkeys bieten keinen Phishingschutz; und Notfallcodes auf demselben Smartphone gehen bei einem Diebstahl direkt mit verloren. Der Umbau schließt alle vier Lücken: 1. Backup nach dem 3-2-1-Prinzip mit einer nach der Sicherung abgesteckten, räumlich getrennten Offline-Platte (BSI). 2. Passwortmanager mit langen, einmaligen Passwörtern. 3. Aktivierung von 2FA-App und phishingresistenten Passkeys. 4. Getrennte Offline-Verwahrung der Wiederherstellungscodes bzw. ein zweiter FIDO2-Stick/Zweitgerät.",
        criteria: [
          "Du erklärst sauber, warum Cloud-Sync allein kein Ransomware-Backup ersetzt (Offline-Kopie nötig).",
          "Du verbindest Passwortmanager, 2FA und Passkeys korrekt mit den BSI-Empfehlungen.",
          "Du löst den Smartphone-Diebstahl über getrennte Wiederherstellungswege statt Handy-Screenshots.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Im fiktiven Szenario wird Alex im Urlaub das Smartphone gestohlen, und zu Hause steckt die einzige Backup-Festplatte dauerhaft am Laptop. Beschreibe, welche zwei Katastrophenketten hier drohen und welche einfache Quartals-Routine (15 Minuten) Alex & Sam dauerhaft davor schützt.",
        hints: [
          "Was passiert beim Handy-Diebstahl, wenn 2FA/Passkeys nur dort ohne Zweitweg lagen?",
          "Warum schützt die dauerhaft angesteckte USB-Platte weder gegen Ransomware noch gegen Wohnungseinbruch?",
          "Welche vier kurzen Schritte prüfst du einmal pro Quartal (ohne echte Passwörter irgendwo einzutragen)?",
        ],
        model:
          "Hier drohen zwei vermeidbare Kettenreaktionen: Ohne getrennt verwahrte Wiederherstellungscodes, Zweitgerät oder zweiten FIDO2-Stick droht nach dem Smartphone-Diebstahl die Aussperrung aus E-Mail, Banking und Cloud (BSI Passkeys). Und die dauerhaft angesteckte USB-Platte wäre bei Ransomware sofort mitverschlüsselt und bei Brand/Einbruch zusammen mit dem Laptop verloren. Eine 15-minütige Quartals-Routine schafft dauerhafte Resilienz: 1. Externe Backup-Festplatte anstecken, aktuelle Dokumente/Fotos sichern, eine Stichprobe lesend testen und danach sofort wieder abstecken (zweite Kopie extern/räumlich getrennt). 2. Prüfen, ob für E-Mail, Banking und Passwortmanager 2FA/Passkeys aktiv sind. 3. Prüfen, ob die Offline-Notfallcodes an ihrem getrennten Platz aktuell und auffindbar sind.",
        criteria: [
          "Du benennst beide Risiken präzise (Kontosperre bei Smartphone-Verlust; Ransomware/Ortsverlust bei angesteckter Festplatte).",
          "Du baust eine realistische, schlanke Quartals-Routine (inkl. Abstecken und Stichproben-Test).",
          "Du bleibst strikt auf Regel- und Routine-Ebene ohne echte Zugangsdaten zu notieren.",
        ],
      },
    },
    sourceIds: ["bsi-backup", "bsi-passwoerter", "bsi-passkeys", "bsi-200-4-pdf"],
  },
];
