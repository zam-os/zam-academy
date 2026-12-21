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
      "Finanz- und Verwaltungschaos wirkt wie eine unsichtbare Belastung für die eigene Konzentration: Forschung zu Knappheit und kognitiver Bandbreite zeigt, wie drängende finanzielle Sorgen mentale Kapazität binden (Mani et al., 2013). Aus Sicht der verteilten Kognition (Heylighen & Vidal, 2008) entlastest du dein Arbeitsgedächtnis erst dann wirklich, wenn offene Verpflichtungen („Open Loops“) nicht mehr im Kopf kreisen, sondern zuverlässig an einem einzigen externen Ort gesammelt, geklärt und wöchentlich durchgesehen werden (Capture – Clarify – Organize – Review).",
      "Im Alltag von Alex & Sam verhindert das Ein-Eingang-Prinzip, dass Briefe zwischen Flurkommode, Küchentisch und Rucksack verschwinden: Alle ungeklärte Papierpost landet in genau einer sichtbaren Postschale (WIP-Limit!). Werbepost, Kataloge und abgelaufene Prospekte fliegen schon am Briefkasten direkt ins Altpapier — so schrumpft der physische Papierstapel spürbar, bevor er die Wohnung betritt.",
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
        "Briefe nach Zimmern (Flur, Küche, Schreibtisch) getrennt ablegen und immer erst am Monatsende gesammelt öffnen.",
        "Jeden eingehenden Brief samt Beilagen noch im Flur sofort vollständig abheften, ohne nach Dringlichkeit zu trennen.",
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
    subtitle: "§ 14b UStG · §§ 195, 199, 438, 634a BGB · VZ-Empfehlungen & Vorsorgemappe",
    intro:
      "Viele Menschen heben aus Angst vor Fehlern zwanzig volle Aktenordner voller alter Kassenbons auf — oder werfen versehentlich genau die eine Handwerkerrechnung zu früh weg. Wer drei rechtliche Kategorien trennt, kommt mit wenigen schlanken Ordnern sicher aus.",
    paragraphs: [
      "Für private Unterlagen in Deutschland ist eine saubere Unterscheidung zwischen drei Frist-Arten entscheidend — eine pauschale Regel „alles nach 2 Jahren weg“ wäre falsch! Erstens gibt es eine echte gesetzliche Aufbewahrungspflicht für Privatpersonen: Nach § 14b Abs. 1 Satz 5 UStG müssen Nichtunternehmer (bzw. Unternehmer im nichtunternehmerischen Bereich) Rechnungen oder Zahlungsbelege für steuerpflichtige Leistungen im Zusammenhang mit einem Grundstück (z. B. Handwerkerrechnungen für Bad, Heizung oder Renovierung) 2 Jahre aufbewahren. Die Frist beginnt mit dem Schluss des Kalenderjahres der Rechnungsstellung. Wichtig für Vermieter: Dauerhafte Wohnungsvermietung gilt auch bei steuerfreien Umsätzen umsatzsteuerlich als unternehmerische Tätigkeit (§ 2 UStG; BMF FAQ E-Rechnung) — hier greift die 8-jährige gesetzliche Pflicht nach § 14b Abs. 1 Satz 1 UStG!",
      "Zweitens bestimmen zivilrechtliche Verjährungs- und Gewährleistungsfristen im BGB, wie lange Belege zum eigenen Schutz wertvoll sind — dabei unterscheidet das Gesetz zwischen Kauf- und Werkvertrag: Die regelmäßige Verjährungsfrist beträgt 3 Jahre (§ 195 BGB) und beginnt nach § 199 Abs. 1 BGB erst mit dem Schluss des Jahres, in dem der Anspruch entstanden ist. Kaufrechtliche Mängelansprüche verjähren regelmäßig nach 2 Jahren ab Ablieferung, beim Kauf eines Bauwerks nach 5 Jahren (§ 438 BGB). Handwerkerleistungen und Bauarbeiten sind hingegen Werkverträge nach § 634a BGB: 2 Jahre bei Arbeiten an einer beweglichen Sache, 5 Jahre bei einem Bauwerk — jeweils beginnend mit der Abnahme (§ 634a Abs. 2 BGB). Drittens gibt die Verbraucherzentrale praxistaugliche Empfehlungen: Handwerkerrechnungen für Privatpersonen mindestens 2 Jahre, für selbst nutzende Eigentümerinnen 6 Jahre; private Kontoauszüge mindestens 3 Jahre (ab Jahresende); Mietverträge, Übergabeprotokolle, Nebenkostenabrechnungen und Kautionsnachweise 3 Jahre nach Auszug; monatliche Gehaltsabrechnungen 1 Jahr (jährliche Lohnsteuerbescheinigungen bis zur Rente); Steuerbescheide mindestens 10 Jahre oder dauerhaft sowie Belege zu größeren Anschaffungen für die gesamte Besitzdauer.",
      "Genauso klar ist die Grenze zum dauerhaften Lebensordner und zur Vorsorgemappe: Geburts-, Adoptions-, Heirats- und Namensänderungsurkunden, Erbscheine, Sozialversicherungsausweis, Renten- und Sozialversicherungsnachweise sowie Immobilien-Kaufverträge und Grundbuchauszüge gehören laut Verbraucherzentrale dauerhaft geschützt abgelegt. Für Abschlusszeugnisse (Studium, Gesellen- oder Meisterbrief) nennt die Verbraucherzentrale mindestens 30 Jahre — in der Praxis liegen sie zusammen mit familiären Urkunden (z. B. Sterbeurkunden) sinnvoll dauerhaft im Lebensordner. Vorsorgevollmacht und Patientenverfügung gehören dauerhaft gesichert, aber klar getrennt vom Alltags-Jahresordner in eine für Vertrauenspersonen auffindbare Vorsorgemappe — dieses eigene Thema vertieft der geplante Schwester-Lernpfad „Alternde Eltern“.",
    ],
    takeaway:
      "Trenne gesetzliche Pflicht (§ 14b UStG: 2 J. privat ab Jahresende; 8 J. für Unternehmer inkl. Vermieter), BGB-Fristen (§§ 195/199: 3 J. ab Jahresende; § 438 Kauf vs. § 634a Werkvertrag: 2 bzw. 5 J.) und VZ-Empfehlungen (u. a. 6 J. selbst nutzende Eigentümer, 30 J. Zeugnisse, Personenstandsurkunden dauerhaft) — und führe die Vorsorgemappe getrennt.",
    figureId: "aufbewahrungsfristen",
    lab: "docs",
    quiz: {
      question:
        "Du lässt privat in deiner Mietwohnung eine Bad-Armatur reparieren. Wie lange gilt die gesetzliche Aufbewahrungspflicht nach § 14b Abs. 1 Satz 5 UStG — und warum gilt diese 2-Jahres-Regel nicht für eine vermietete Eigentumswohnung?",
      answer:
        "Für Privatpersonen gelten gesetzlich 2 Jahre ab Schluss des Kalenderjahres (§ 14b Abs. 1 Satz 5 UStG); dauerhafte Wohnungsvermietung ist umsatzsteuerlich unternehmerisch (§ 2 UStG; BMF) und unterliegt 8 Jahren Pflicht nach Satz 1.",
      wrong: [
        "Für Privatpersonen gilt eine 3-Jahres-Pflicht ab Rechnungsdatum, für Vermieter dieselbe 2-Jahres-Pflicht nach § 14b Abs. 1 Satz 5 UStG.",
        "Privatpersonen haben im UStG gar keine Aufbewahrungspflicht, während Eigentümer und Vermieter einheitlich genau 6 Jahre gesetzliche Pflicht haben.",
      ],
      explanation:
        "§ 14b Abs. 1 Satz 5 UStG gilt nur für Nichtunternehmer (2 Jahre ab Schluss des Kalenderjahres). Vermieter von Wohnungen erzielen laut BMF (FAQ E-Rechnung) unternehmerische Umsätze (§ 2 UStG) und müssen Rechnungen 8 Jahre nach § 14b Abs. 1 Satz 1 UStG aufbewahren.",
    },
    workshop: {
      kind: "classify",
      title: "Unterlagen aus dem Haushalt von Alex & Sam der richtigen Fristgruppe zuordnen",
      instruction:
        "Ordne jedes Dokument der passenden Frist- und Ablagegruppe zu — achte auf den Unterschied zwischen § 14b UStG, Kaufrecht (§ 438 BGB), Werkvertragsrecht (§ 634a BGB), VZ-Empfehlung und Lebensordner.",
      categories: [
        "2 Jahre (§ 14b UStG privat / Kauf § 438 BGB)",
        "3 Jahre ab Jahresende (§§ 195, 199 BGB / VZ)",
        "5–6 Jahre (Bauwerk § 634a BGB / Eigentum VZ)",
        "Dauerhaft (Lebensordner / Vorsorgemappe)",
      ],
      entries: [
        {
          text: "Handwerkerrechnung über eine Bad-Armatur im privaten Miethaushalt und Kaufbeleg eines günstigen Elektrogeräts.",
          target: 0,
          feedback:
            "Handwerker am Grundstück privat: 2 Jahre gesetzliche Pflicht (§ 14b Abs. 1 Satz 5 UStG); Kaufbeleg: 2 Jahre reguläre Mängelverjährung (§ 438 BGB).",
        },
        {
          text: "Private Kontoauszüge sowie Übergabeprotokoll und Kautionsnachweis nach Wohnungsauszug.",
          target: 1,
          feedback:
            "Mindestens 3 Jahre (ab Jahresende nach § 199 Abs. 1 BGB bzw. 3 Jahre nach Mietende laut Verbraucherzentrale).",
        },
        {
          text: "Abnahmeprotokoll und Handwerkerrechnung für eine Dachabdichtung am Bauwerk bzw. Badsanierung in der selbst bewohnten Eigentumswohnung.",
          target: 2,
          feedback:
            "Werkvertrag am Bauwerk: 5 Jahre Mängelverjährung ab Abnahme (§ 634a Abs. 1 Nr. 2, Abs. 2 BGB); für selbst nutzende Eigentümer empfiehlt die VZ 6 Jahre (Vermieter: 8 Jahre Pflicht!).",
        },
        {
          text: "Geburts- und Heiratsurkunde, Rentennachweise sowie separat geführte Vorsorgevollmacht.",
          target: 3,
          feedback:
            "Dauerhaft sichern (VZ) — Urkunden und Rentennachweise im Lebensordner, Vollmachten getrennt und auffindbar in der Vorsorgemappe.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Nutze oben die Dokumenten- & Fristen-Triage für die Fälle 1, 2, 4 und 5. Erkläre verständlich den Unterschied zwischen gesetzlicher Pflicht (§ 14b UStG — privat vs. Vermieter), Kauf- vs. Werkvertragsrecht (§ 438 vs. § 634a BGB) sowie der 3-Jahres-Verjährung ab Jahresende (§§ 195, 199 BGB).",
        hints: [
          "Wann gilt § 14b Abs. 1 Satz 5 UStG (2 Jahre) und warum gelten für Vermieter 8 Jahre (BMF / § 2 UStG)?",
          "Welcher BGB-Paragraf regelt die Dachabdichtung als Werkvertrag am Bauwerk (5 Jahre ab Abnahme) im Unterschied zum Kaufvertrag?",
          "Ab welchem Zeitpunkt startet die 3-jährige regelmäßige Verjährungsfrist (§ 199 Abs. 1 BGB) für Kontoauszüge?",
        ],
        model:
          "Eine echte gesetzliche Pflicht für Privatpersonen besteht nach § 14b Abs. 1 Satz 5 UStG für Handwerkerrechnungen rund um ein Grundstück: 2 Jahre ab Schluss des Kalenderjahres der Rechnungsstellung. Vermieter gelten dagegen umsatzsteuerlich als Unternehmer (§ 2 UStG; BMF FAQ) und haben 8 Jahre gesetzliche Pflicht nach Satz 1 — für selbst nutzende Eigentümer empfiehlt die Verbraucherzentrale 6 Jahre. Zivilrechtlich regelt § 438 BGB Kaufverträge (2 Jahre bewegliche Sachen, 5 Jahre Bauwerk ab Ablieferung), während Handwerkerleistungen wie eine Dachabdichtung Werkverträge nach § 634a BGB sind (5 Jahre bei einem Bauwerk ab Abnahme, Abs. 2). Die regelmäßige 3-Jahres-Verjährung (§ 195 BGB, Vorbild für Kontoauszüge) beginnt nach § 199 Abs. 1 BGB erst mit dem Schluss des Jahres.",
        criteria: [
          "Du trennst § 14b UStG privat (2 J.) sauber von selbst nutzenden Eigentümern (6 J. VZ) und Vermietern (8 J. Pflicht).",
          "Du unterscheidest Kaufrecht (§ 438 BGB) und Werkvertragsrecht am Bauwerk (§ 634a BGB ab Abnahme) korrekt.",
          "Du nennst den Fristbeginn am Jahresende (§ 199 Abs. 1 BGB) und grenzt Lebensordner sowie Vorsorgemappe ab.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Alex & Sam ziehen aus ihrer Mietwohnung um und wollen ihren Aktenschrank auf drei schlanke Bereiche verschlanken (1. laufender Jahres-/Fristenordner, 2. Garantie-/Objektmappe, 3. dauerhafter Lebensordner + separate Vorsorgemappe). Entwirf eine stimmige Ablage- und Ausmist-Regel für den Umzug, ohne wichtige Nachweise zu früh zu vernichten.",
        hints: [
          "Welche Unterlagen der alten Wohnung müssen trotz Auszug noch 3 Jahre bleiben (und ab wann zählt das)?",
          "Wann dürfen private Kontoauszüge, Kassenbons und nichtunternehmerische Handwerkerrechnungen geschreddert werden — und wofür gilt die 8-Jahres-Ausnahme?",
          "Welche Unterlagen gehören dauerhaft (bzw. 30 Jahre bei Zeugnissen) geschützt und wie wird die Vorsorgemappe abgegrenzt?",
        ],
        model:
          "Vor dem Ausmisten trenne ich strikt nach den Bereichen: In den dauerhaften Lebensordner wandern Geburts-/Heiratsurkunden, Renten- und Sozialversicherungsnachweise, jährliche Lohnsteuerbescheinigungen, Steuerbescheide sowie Abschlusszeugnisse (laut VZ mind. 30 Jahre, praktisch dauerhaft im Lebensordner); Vorsorgevollmacht und Patientenverfügung kommen getrennt und auffindbar in die Vorsorgemappe. Mietvertrag, Übergabeprotokoll, Kautionsnachweis und letzte Nebenkostenabrechnung der alten Wohnung bleiben noch 3 volle Kalenderjahre nach Mietende im Fristenordner. Private Kontoauszüge erst nach Ablauf von 3 vollen Kalenderjahren ab Jahresende (§ 199 Abs. 1 BGB), reguläre Kaufbelege nach 2 Jahren (Belege zu größeren Hausrat-Anschaffungen laut VZ jedoch für die gesamte Besitzdauer behalten!) und rein private Handwerkerrechnungen nach Ablauf der 2-Jahres-Frist (§ 14b Abs. 1 Satz 5 UStG; bei selbst genutztem Eigentum nach 6 Jahren VZ — Vermieterrechnungen wegen 8-Jahres-Pflicht ausdrücklich ausnehmen!) datenschutzgerecht schreddern.",
        criteria: [
          "Du behältst alte Miet- und Übergabeunterlagen korrekt 3 Jahre über den Auszug hinaus und berücksichtigst den Jahresende-Beginn.",
          "Du nimmst wertvolle Hausrat-Belege (Besitzdauer) und ggf. Vermieterrechnungen (8 Jahre Pflicht) vom frühen Schreddern aus.",
          "Du schützt Personenstandsurkunden, Zeugnisse und Rentennachweise im Lebensordner und trennst die Vorsorgemappe sauber ab.",
        ],
      },
    },
    sourceIds: [
      "ustg-14b",
      "bgb-195",
      "bgb-199",
      "bgb-438",
      "bgb-634a",
      "bmf-erechnung",
      "vz-aufbewahrung",
    ],
  },

  {
    id: "digitale-ruhe-triage",
    lb: 5,
    title: "Digitale Ruhe, Benachrichtigungs-Triage und Dateiordnung",
    subtitle: "Konsequenz statt Absender · Warn-App NINA aktiv · JJJJ-MM-TT-Dateinamen",
    intro:
      "Ein ruhiger Tisch nützt wenig, wenn das Smartphone im Fünf-Minuten-Takt blinkt und wichtige PDFs als „Scan_0042_neu.pdf“ im Download-Ordner verschwinden. Digitale Grundordnung trennt echte Warnsignale von Dauer-Rauschen und macht jede Datei in drei Sekunden auffindbar.",
    paragraphs: [
      "Experimentelle Forschung zeigt, dass häufige Unterbrechungen Stress, Frustration, Zeitdruck und empfundene Anstrengung deutlich erhöhen (Mark, Gudith & Klocke, 2008). In einem randomisierten Feldexperiment variierten Kushlev, Proulx und Dunn (2016; N = 221) Benachrichtigungen und Gerätenähe gemeinsam: Aktivierte Benachrichtigungen in Reichweite erhöhten selbstberichtete Unaufmerksamkeit (d = 0,44) und Hyperaktivitätssymptome (d = 0,45). Gleichzeitig mahnt eine große Meta-Analyse (Parry, 2024; k = 56 Studien) zu einer differenzierten Sicht auf die reine passive Handy-Präsenz: Über die meisten kognitiven Bereiche fand sich kein robuster Gesamteffekt — einzig für die Arbeitsgedächtniskapazität zeigte sich ein kleiner negativer Effekt. Der größte, verlässlichste Hebel im Alltag bleibt daher das gezielte Abschalten unnötiger Push-Unterbrechungen!",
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
        "Weil Chat-Nachrichten von bekannten Kontakten laut Feldstudien das Arbeitsgedächtnis kaum unterbrechen, Systemmeldungen aber immer stören.",
        "Weil die Warn-App NINA erst bei einem aktiven Sprachanruf meldet und sonst nur abendliche Sammelberichte schickt.",
      ],
      explanation:
        "Konsequenz und Frist bestimmen den Durchlass: Amtliche Warn-Apps (BBK NINA) und echte Notfallkontakte bleiben aktiv, während belanglose Chats und Werbe-Pushes stummgeschaltet oder gebündelt werden.",
    },
    workshop: {
      kind: "classify",
      title: "Benachrichtigungen im Alltag von Alex & Sam nach Konsequenz triagieren",
      instruction:
        "Ordne jede Benachrichtigung der passenden digitalen Klarheits-Regel zu: Sofort-Durchlass (Notfall/Konsequenz), gebündelt zu festen Zeiten prüfen oder dauerhaft stumm schalten.",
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
          "Was sagen Mark et al. (2008), Kushlev et al. (2016) und differenziert Parry (2024) zu Unterbrechungen?",
          "Gib drei klare, chronologisch sortierbare Dateinamen für Rechnung, Vertrag und Steuerbescheid an.",
        ],
        model:
          "Statt nach „Mensch vs. Maschine“ filtere ich streng nach Konsequenz und Frist: Die BBK-Warn-App NINA, Notfallkontakte (Kita/Familie) und echte Termin-Erinnerungen behalten Sofort-Durchlass. Gruppenchats und normale E-Mails werden stummgeschaltet und zu zwei bis drei festen Zeiten gebündelt geprüft; Rabatt-Apps, Likes und Dauer-News-Ticker werden komplett deaktiviert, um Unterbrechungsstress und Unaufmerksamkeit zu senken (Mark et al., 2008; Kushlev et al., 2016). Für den Download-Ordner nutze ich wenige Hauptordner und das ISO-Muster JJJJ-MM-TT_Thema_Absender.pdf, z. B.: „2026-03-14_Handwerkerrechnung-Bad_Sanitaer-Weber.pdf“, „2026-05-01_Mietvertrag-Wohnung_Nordbau.pdf“ und „2026-09-20_Steuerbescheid-2025_Finanzamt.pdf“.",
        criteria: [
          "Du priorisierst Benachrichtigungen nach Konsequenz/Frist und hältst Warn-Apps wie NINA ausdrücklich aktiv.",
          "Du begründest die Reduktion von Push-Unterbrechungen differenziert anhand der Studienlage.",
          "Du wendest das Muster JJJJ-MM-TT_Thema_Absender.pdf sauber auf konkrete Beispieldateien an.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Alex möchte während konzentrierter Homeoffice-Blöcke das Smartphone komplett ausschalten und in ein anderes Zimmer legen — hat aber Sorge, im Ernstfall einen Anruf der Schule oder eine amtliche Gefahrmeldung zu verpassen. Entwirf ein realistisches Fokus-Profil, das Ruhe und Erreichbarkeit für echte Notfälle verbindet.",
        hints: [
          "Wie lassen sich Fokus-/Nicht-stören-Modi gezielt mit Ausnahmen konfigurieren?",
          "Welche differenzierte Einordnung liefert Parry (2024) gegenüber ständigen Push-Reizen?",
          "Wie stellst du sicher, dass wichtige Dokumente nach dem Fokusblock nicht im E-Mail-Postfach verschwinden?",
        ],
        model:
          "Komplettes Ausschalten erzeugt oft Unruhe wegen verpasster Notfälle — der größte Hebel ist das Abschalten aktiver Push-Unterbrechungen (Kushlev et al., 2016; bei passiver Präsenz fand Parry, 2024 nur für das Arbeitsgedächtnis einen kleinen negativen Effekt, sodass das Handy im Fokus-Profil auch einfach außerhalb des Blickfelds liegen kann). Ich richte ein Fokus-Profil ein: Alle App-Banner, Social-Media-, Shop- und Chat-Meldungen sind stumm; als einzige aktive Ausnahmen bleiben die Warn-App NINA (BBK), die Telefonnummern von Schule/Kita, Partnerperson und ggf. alternden Eltern sowie echte Kalender-Alarme freigeschaltet. E-Mails und Anhänge prüfe ich nach dem Fokusblock zu zwei festen Zeiten und speichere wichtige PDFs sofort mit Datum nach JJJJ-MM-TT_Thema_Absender.pdf ab.",
        criteria: [
          "Du löst den Zielkonflikt zwischen konzentrierter Ruhe und echter Notfall-Erreichbarkeit über gezielte Ausnahmen (inkl. NINA).",
          "Du stützt deine Begründung differenziert auf Unterbrechungsvermeidung statt auf pauschales Abschalten.",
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
    subtitle: "Externe & Offline-Kopie (3-2-1) · Passwortmanager · TOTP vs. Passkeys (BSI)",
    intro:
      "Ein gestohlenes Smartphone, eine defekte Festplatte oder ein gekapertes E-Mail-Konto stürzt Haushalte oft in wochenlanges Chaos. Mit vier klaren Schutzbausteinen — geübt am fiktiven Beispiel von Alex & Sam — beseitigst du jeden einzelnen Single Point of Failure.",
    paragraphs: [
      "Wer wichtige Dokumente, Familienfotos und Verträge digital ordnet, braucht Schutz vor dem Totalverlust. Das Bundesamt für Sicherheit in der Informationstechnik (BSI; „Datensicherung und Datenverlust“ sowie „Datensicherung – wie geht das?“) empfiehlt regelmäßige externe Sicherungen, die auf jeden Fall räumlich getrennt vom PC aufbewahrt werden; wie oft gesichert wird, richtet sich nach der Nutzungshäufigkeit (für aktive Haushalte bewährt sich mindestens ein monatlicher Turnus bzw. nach wichtigen Änderungen). In der Praxis konkretisiert das die 3-2-1-Backup-Regel (im BSI-Kontext in den Hilfsmitteln zum BSI-Standard 200-4 BCM dokumentiert): 3 Kopien deiner Daten, auf 2 verschiedenen Medientypen, davon mindestens 1 Kopie räumlich getrennt — und entscheidend gegen Erpressungstrojaner (Ransomware): mindestens eine vom Netz getrennte (Offline-) bzw. unveränderbare Kopie! Reine Cloud-Synchronisation reicht allein nicht, weil Synchronisationsdienste technisch jede Änderung — auch versehentliche Löschungen oder Verschlüsselungen — meist direkt auf die Cloud-Kopie spiegeln.",
      "Die zweite Säule schützt alle Online-Konten (E-Mail, Banking, Behörden, Cloud) gegen Datenlecks und Phishing. Das BSI empfiehlt für jedes Konto ein eigenes, langes und zufälliges Passwort im Passwortmanager — niemals dasselbe Passwort wiederverwenden! Als zweiten Schutzwall schützt Zwei-Faktor-Authentisierung (2FA) Konten bei reinen Passwortlecks. Die BSI-Bewertung gängiger 2FA-Verfahren zieht hier jedoch eine wichtige Trennlinie beim Echtzeit-Phishing: E-Mail-TAN, SMS-TAN und auch TOTP (Authenticator-Apps) schützen laut BSI NICHT gegen Phishing-Angriffe in Echtzeit (ein Realtime-Proxy kann den abgefragten Code sofort abfangen). Resistent gegen übliche Phishing-Angriffe sind dagegen Passkeys (FIDO2), weil sie kryptografisch an die echte Website gebunden sind.",
      "Ein oft übersehener Engpass ist der Verlust des Smartphones selbst: Liegen Passwortmanager, 2FA-App, Passkeys und alle Wiederherstellungswege ausschließlich auf demselben Gerät, führt ein Diebstahl zur Kontosperre! Das BSI rät bei Passkeys ausdrücklich dazu, den Geräteverlust vorab mitzudenken — etwa durch lokale oder Cloud-Backups oder einen zweiten FIDO2-Stick — und weist im 2FA-Vergleich darauf hin, auf sichere (möglichst zweistufige) Wiederherstellungsmechanismen zu achten. Als bewährte Praxisregel gehören zusätzlich ausgedruckte Notfall-/Wiederherstellungscodes getrennt und offline verwahrt (z. B. sicher im Lebensordner, niemals als Screenshot auf demselben Smartphone).",
    ],
    takeaway:
      "Schütze fiktive wie reale Haushaltsdaten ohne Single Point of Failure: räumlich und vom Netz getrennte Datensicherung (mind. monatlich; BSI / 3-2-1), einmalige Passwörter im Passwortmanager, wo möglich phishingresistente Passkeys statt nur TOTP/SMS (BSI) und getrennt gesicherte Wiederherstellung.",
    figureId: "digitale-resilienz",
    lab: "resilience",
    quiz: {
      question:
        "Welche wichtige Sicherheitsgrenze zieht das BSI in seinem Vergleich gängiger 2FA-Verfahren zwischen einer Authenticator-App (TOTP) und Passkeys?",
      answer:
        "TOTP-Apps und SMS-TAN schützen bei Passwortlecks, aber laut BSI nicht gegen Echtzeit-Phishing — erst Passkeys sind gegen übliche Phishing-Angriffe resistent.",
      wrong: [
        "Authenticator-Apps (TOTP) und SMS-TAN bieten laut BSI denselben vollständigen Echtzeit-Phishingschutz wie Passkeys.",
        "Passkeys ersetzen zwar das Passwort, erfordern aber zwingend eine dauerhaft angesteckte USB-Festplatte am Rechner.",
      ],
      explanation:
        "Laut BSI („Vergleich gängiger Verfahren der 2FA“) lassen sich E-Mail-TAN, SMS-TAN und TOTP bei Echtzeit-Phishing über einen Proxy abfangen; Passkeys sind kryptografisch an die echte Domain gebunden und phishingresistent.",
    },
    workshop: {
      kind: "classify",
      title: "Schutzmaßnahmen im fiktiven Gerätesetup von Alex & Sam zuordnen",
      instruction:
        "Ordne jede Maßnahme dem Ausfallszenario zu, vor dem sie primär schützt — alle Übungen bleiben strikt am fiktiven Beispielhaushalt.",
      categories: [
        "Schützt vor Ransomware & Datenverlust",
        "Schützt vor Echtzeit-Phishing & Passwort-Leaks",
        "Schützt vor Aussperrung bei Handy-Diebstahl",
      ],
      entries: [
        {
          text: "Monatliche Sicherung auf eine externe Festplatte, die nach dem Backup abgesteckt und räumlich getrennt verwahrt wird (3-2-1 inkl. Offline-Kopie).",
          target: 0,
          feedback:
            "Abgesteckte, räumlich getrennte Medien (BSI „Datensicherung – wie geht das?“) können von Ransomware auf dem Rechner nicht mitverschlüsselt werden.",
        },
        {
          text: "Einmalige, lange Zufallspasswörter im Passwortmanager kombiniert mit phishingresistenten Passkeys (FIDO2).",
          target: 1,
          feedback:
            "Stoppt Passwort-Wiederverwendung (Credential Stuffing) und schützt laut BSI-2FA-Bewertung auch gegen Echtzeit-Phishing.",
        },
        {
          text: "Zweiter FIDO2-Stick bzw. getrenntes Passkey-Backup (BSI) ergänzt um offline im Lebensordner verwahrte Notfall-Wiederherstellungscodes.",
          target: 2,
          feedback:
            "Beseitigt den Single Point of Failure „Handy weg = alle Konten gesperrt“.",
        },
        {
          text: "Monatlicher kurzer Rücklese-Test einer Stichprobendatei aus der abgesteckten Sicherungsplatte.",
          target: 0,
          feedback:
            "Erst ein geprüfter Wiederherstellungstest zeigt, dass das Backup im Ernstfall wirklich lesbar ist.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Nutze oben den fiktiven Gerätesicherungs-Check für Alex & Sam: Im Ausgangszustand gibt es nur Cloud-Sync, wiederverwendete Passwörter, keine 2FA und Notfallcodes liegen als Screenshot auf demselben Handy. Beschreibe alle vier Risiken — inklusive des Unterschieds zwischen TOTP-App und Passkeys laut BSI — und den Umbau auf 0 Single Points of Failure.",
        hints: [
          "Warum schützt reiner Cloud-Sync technisch nicht vor Ransomware-Verschlüsselung?",
          "Warum reichen TOTP-App oder SMS-TAN laut BSI nicht gegen Echtzeit-Phishing, Passkeys dagegen schon?",
          "Wie verhinderst du nach Smartphone-Verlust eine komplette Kontosperre?",
        ],
        model:
          "Im Ausgangszustand bestehen vier Schwachstellen: Reiner Cloud-Sync spiegelt Ransomware-Verschlüsselung oder Löschungen oft direkt in die Cloud; Passwort-Wiederverwendung lässt ein einzelnes Datenleck auf alle Konten durchschlagen; fehlende 2FA/Passkeys lassen Konten ungeschützt (und selbst TOTP-Apps oder SMS-TAN schützen laut BSI-2FA-Bewertung nicht gegen Echtzeit-Phishing); zudem gehen Notfallcodes als Handy-Screenshot beim Diebstahl direkt mit verloren. Der Umbau auf 0 Single Points of Failure: 1. Mindestens monatliches 3-2-1-Backup inkl. abgesteckter, räumlich getrennter Offline-Platte (BSI). 2. Passwortmanager mit langen, einmaligen Passwörtern. 3. Wo verfügbar phishingresistente Passkeys aktivieren (sonst mindestens TOTP-App statt nur Passwort). 4. Getrennte Absicherung gegen Handyverlust (2. FIDO2-Stick / Passkey-Backup laut BSI + offline verwahrte Wiederherstellungscodes).",
        criteria: [
          "Du erklärst sauber, warum Cloud-Sync allein kein Ransomware-Backup ersetzt (Offline-Kopie nötig).",
          "Du trennst TOTP-App und Passkeys beim Schutz gegen Echtzeit-Phishing exakt nach BSI-2FA-Bewertung.",
          "Du löst den Smartphone-Diebstahl über getrennte Wiederherstellungswege statt Handy-Screenshots.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Im fiktiven Szenario wird Alex im Urlaub das Smartphone gestohlen, und zu Hause steckt die einzige Backup-Festplatte dauerhaft am Laptop. Beschreibe, welche zwei Katastrophenketten hier drohen und welche schlanke Monats-Routine (15 Minuten) Alex & Sam dauerhaft davor schützt.",
        hints: [
          "Was passiert beim Handy-Diebstahl, wenn 2FA/Passkeys nur dort ohne Zweitweg lagen?",
          "Warum schützt die dauerhaft angesteckte USB-Platte zwar gegen einen reinen SSD-Defekt, aber weder gegen Ransomware noch gegen Wohnungseinbruch?",
          "Welche Schritte prüfst du mindestens einmal im Monat (ohne echte Passwörter irgendwo einzutragen)?",
        ],
        model:
          "Hier drohen zwei vermeidbare Kettenreaktionen: Ohne getrenntes Backup, zweiten FIDO2-Stick (BSI) oder offline verwahrte Wiederherstellungscodes droht nach dem Smartphone-Diebstahl die Aussperrung aus E-Mail, Banking und Cloud. Und die dauerhaft angesteckte USB-Platte schützt zwar vor einem reinen SSD-Defekt, wird aber bei Ransomware sofort mitverschlüsselt und ist bei Brand oder Einbruch zusammen mit dem Laptop verloren. Eine 15-minütige Monats-Routine (bzw. nach größeren Dokumenten-/Foto-Änderungen; BSI) schafft dauerhafte Resilienz: 1. Externe Backup-Festplatte anstecken, aktuelle Daten sichern, eine Stichprobe lesend prüfen und sofort wieder abstecken (zweite Sicherung räumlich getrennt). 2. Prüfen, ob für E-Mail, Banking und Passwortmanager Passkeys (bzw. 2FA) aktiv sind. 3. Prüfen, ob Zweitweg und Offline-Notfallcodes an ihrem getrennten Platz auffindbar sind.",
        criteria: [
          "Du benennst beide Risiken präzise (Kontosperre bei Smartphone-Verlust; Ransomware/Ortsverlust bei angesteckter Festplatte).",
          "Du planst eine realistische, mindestens monatliche Routine (inkl. Abstecken und Stichproben-Test).",
          "Du bleibst strikt auf Regel- und Routine-Ebene ohne echte Zugangsdaten zu notieren.",
        ],
      },
    },
    sourceIds: [
      "bsi-backup",
      "bsi-backup-praxis",
      "bsi-passwoerter",
      "bsi-2fa-bewertung",
      "bsi-passkeys",
      "bsi-200-4-pdf",
    ],
  },
];
