// Five-step studio lessons for Inf6 LB 1 (Digitaler Informationsaustausch).
import {
  PIC_BACKUP,
  PIC_DATEN,
  PIC_PASSWORT,
  PIC_QUALITAET,
  PIC_SUCHE,
  PIC_URHEBER,
} from "../scenes/s1";
import type { StudioLesson } from "../types";

export const STUDIO_STAGE_1: StudioLesson[] = [
  {
    id: "ms6-suchstrategien",
    picture: PIC_SUCHE,
    explore: {
      kind: "choose",
      options: [
        {
          text: 'Exakte Wortfolge "..."',
          say: "Anführungszeichen behalten nur Seiten mit der genauen Wortfolge – die Bettwäsche-Shops verschwinden sofort.",
        },
        {
          text: "Ausschluss -shop -lied",
          say: "Ein Bindestrich direkt vor dem Wort blendet Shops und Kinderlieder aus.",
        },
        {
          text: "Domain site:bayern.de",
          say: "Mit site:bayern.de bleiben nur noch amtliche Fachseiten aus Bayern übrig.",
        },
      ],
    },
    finalLook: "3",
    hook: "Bei *biber bayern* mischen sich Shops und Kinderlieder dazwischen. Probier die drei Filter aus!",
    found:
      "Gezielte *Suchoperatoren* blenden unpassende Treffer schon vor dem Klicken aus.",
    pieces: [
      {
        title: "Stichwörter und exakte Wortfolge",
        text: "Verzichte auf lange Fragesätze und nutze klare Stichwörter. Anführungszeichen *\"...\"* finden Wörter nur genau in dieser Reihenfolge.",
        look: "1",
        chips: [
          [
            { role: "first", text: '"biber in bayern"', label: "exakte Folge" },
            { role: "result", text: "genau diese Reihenfolge" },
          ],
        ],
      },
      {
        title: "Störwörter ausschließen",
        text: "Ein Bindestrich *-* direkt ohne Leerzeichen vor einem Wort (wie *-shop*) blendet alle Seiten mit diesem Begriff aus.",
        look: "2",
        chips: [
          [
            { role: "warn", text: "-shop", label: "ohne Leerzeichen" },
            { role: "result", text: "Treffer mit ‚Shop‘ fallen weg" },
          ],
        ],
      },
      {
        title: "Domain, Dateityp und Zeitraum",
        text: "Mit *site:bayern.de* wählst du verlässliche Seiten, mit *filetype:pdf* gezielt PDF-Blätter und über den *Zeitraumfilter* aktuelle Jahre.",
        look: "3",
        chips: [
          [
            { role: "first", text: "site:bayern.de", label: "Webseiten" },
            { role: "second", text: "filetype:pdf", label: "Dateityp" },
            { role: "rule", text: "ab 2022", label: "Zeitraum" },
          ],
        ],
      },
    ],
    read: (_v, r) =>
      `Abfrage ${String(r.query)} liefert ${String(r.hits)}.`,
    orders: [
      {
        hint: "Wähle beim Ausschluss die Option mit -bettwäsche -shop.",
        done: "Stark! Alle Bettwäsche-Shops sind aus der Liste verschwunden.",
      },
      {
        hint: 'Stelle die exakte Wortfolge "biber in bayern" und mindestens das Jahr 2022 ein.',
        done: "Genau! Die Wortfolge steht fest und alte Beiträge fallen weg.",
      },
      {
        hint: "Schalte zusätzlich site:bayern.de ein und bleibe bei mindestens 2022.",
        done: "Perfekt! Jetzt bleiben nur noch aktuelle amtliche Fachseiten übrig.",
      },
    ],
    tip: "Achte beim Ausschluss-Operator auf das Leerzeichen: Darf zwischen - und dem Wort eines stehen?",
    slips: [
      "Mit einem Leerzeichen hinter dem Bindestrich wertet die Suchmaschine das Wort nicht als Ausschluss.",
      "Das normale Wort ‚ohne‘ sucht die Maschine einfach als Suchbegriff mit, statt es auszublenden.",
    ],
    job: "Stelle deine beste Filter-Kombination für das Biber-Referat ein und erkläre sie kurz.",
    start: "Mit den Suchoperatoren … filtere ich …",
    sample:
      'Mit den Suchoperatoren "biber in bayern", -bettwäsche -shop und site:bayern.de ab 2022 filtere ich Shops und alte Blogs heraus und finde nur aktuelle Fachseiten.',
    points: [
      'Du nennst mindestens zwei Suchoperatoren (z. B. "...", -wort oder site:).',
      "Du erklärst kurz, welche unpassenden Treffer dadurch wegfallen.",
    ],
    plan: { begriff: 1, ausschluss: 2, siteFilter: 1, zeitraum: 2024 },
    topic: "Suchoperatoren gezielt kombinieren",
    note: "Gezielt filtern statt lange suchen",
  },

  {
    id: "ms6-informationsqualitaet",
    picture: PIC_QUALITAET,
    explore: {
      kind: "finds",
      spots: [
        {
          id: "titel",
          x: 400,
          y: 82,
          r: 42,
          w: 330,
          label: "Die reißerische Überschrift oben im Artikel",
          ask: "Überschrift",
          answer: "Großbuchstaben und Schockwörter wollen Gefühle wecken.",
        },
        {
          id: "datum",
          x: 218,
          y: 193,
          r: 41,
          w: 162,
          label: "Das alte Datum links in der Mitte",
          ask: "Aktualität",
          answer: "Stand 2012 ist für heutige Fragen veraltet.",
        },
        {
          id: "impressum",
          x: 400,
          y: 304,
          r: 42,
          w: 336,
          label: "Die fehlende Impressum-Zeile unten",
          ask: "Impressum",
          answer: "Ohne Namen und Kontakt bleibt der Absender unklar.",
        },
      ],
    },
    finalLook: "0 titel datum impressum",
    hook: "Diese Online-Meldung wirkt verdächtig. Tippe die drei *Warnsignale* direkt im Bild an!",
    found:
      "Schrille Schlagzeilen, fehlendes Impressum und alte Daten verraten geringe *Informationsqualität*.",
    pieces: [
      {
        title: "Impressum und Absicht prüfen",
        text: "Das *Impressum* zeigt als Erstes, wer verantwortlich ist. Prüfe dabei auch, ob der Anbieter sachlich informiert oder heimlich Werbung macht.",
        look: "0 impressum",
        chips: [
          [
            { role: "first", text: "Impressum", label: "Verantwortlicher" },
            { role: "second", text: "Absicht", label: "Fakten statt Werbung" },
          ],
        ],
      },
      {
        title: "Gehalt, Aktualität und Zweitquelle",
        text: "Achte auf belegte Fakten (*Informationsgehalt*) und das *Datum*. Überraschende Behauptungen prüfst du immer in einer unabhängigen *Zweitquelle* nach.",
        look: "0 datum impressum",
        chips: [
          [
            { role: "first", text: "Fakten & Datum" },
            { role: "result", text: "2. Fachquelle prüft mit" },
          ],
        ],
      },
      {
        title: "Medienwirkung durchschauen",
        text: "Reißerische Überschriften, dramatische Musik oder aus dem Kontext gerissene Bilder wecken starke Gefühle. Erst ruhig prüfen, dann urteilen.",
        look: "0 titel datum impressum",
        chips: [
          [
            { role: "warn", text: "Schock-Titel & Effekte" },
            { role: "rule", text: "ruhig gegenprüfen" },
          ],
        ],
      },
    ],
    read: (v, r) =>
      `${String(r.urteil)} (${v.quellenAnzahl} Belege, ${v.alterJahre} ${v.alterJahre === 1 ? "Jahr" : "Jahre"} alt).`,
    orders: [
      {
        hint: "Wähle ein Fachinstitut mit Impressum und sachlichen Tonfall.",
        done: "Gut geprüft! Absender und sachliche Sprache passen jetzt.",
      },
      {
        hint: "Ziehe die Belege auf mindestens 2 Quellen und das Alter auf höchstens 2 Jahre.",
        done: "Stark! Belege und Aktualität sind jetzt auf dem neuesten Stand.",
      },
      {
        hint: "Erfülle alle vier Kriterien zusammen: Fachinstitut, sachlich, ≥ 2 Belege, ≤ 2 Jahre.",
        done: "Ausgezeichnet! Dieser Artikel hat hohe Informationsqualität.",
      },
    ],
    tip: "Woran erkennst du sofort, wer eine Webseite betreibt und worauf ihre Zahlen beruhen?",
    slips: [
      "Viele Kommentare bedeuten noch nicht, dass die Fakten im Blog geprüft wurden.",
      "Ein Hersteller möchte seine eigenen Produkte verkaufen und berichtet oft einseitig.",
    ],
    job: "Stelle eine verlässliche Quelle im Prüfer ein und erkläre deine Prüfkriterien.",
    start: "Eine gute Online-Quelle erkenne ich daran, dass …",
    sample:
      "Eine gute Online-Quelle erkenne ich daran, dass sie ein vollständiges Impressum, ein aktuelles Datum, sachliche Sprache und mindestens zwei unabhängige Belege hat.",
    points: [
      "Du nennst Impressum bzw. Vertrauenswürdigkeit und Aktualität.",
      "Du erklärst, warum du Belege oder emotionale Medienwirkung prüfst.",
    ],
    plan: { absender: 2, tonfall: 1, quellenAnzahl: 3, alterJahre: 0 },
    topic: "Quellen prüfen und Medienwirkung erkennen",
    note: "Impressum, Belege, Datum und Tonfall",
  },

  {
    id: "ms6-urheberrecht-lizenzen",
    picture: PIC_URHEBER,
    explore: {
      kind: "choose",
      options: [
        {
          text: "Ohne Lizenzhinweis",
          say: "Das Urheberrecht gilt sofort bei der Erstellung – auch ganz ohne ©-Zeichen.",
        },
        {
          text: "CC BY",
          say: "Mit CC BY darfst du das Foto teilen, wenn du Urheber, Titel, Link und Lizenz nennst.",
        },
        {
          text: "CC BY-ND",
          say: "ND (No Derivatives) erlaubt das Original, verbietet aber das Teilen bearbeiteter Fassungen.",
        },
      ],
    },
    finalLook: "3",
    hook: "Darfst du dieses Foto einfach in dein Referat einbauen? Prüfe drei *Lizenzen*!",
    found:
      "Jedes Werk ist sofort durch das *Urheberrecht* geschützt – *Creative Commons* regelt klar, was erlaubt ist.",
    pieces: [
      {
        title: "Urheberrecht gilt automatisch",
        text: "Sobald jemand ein Foto macht oder einen Text schreibt, greift sofort das *Urheberrecht* – auch ganz ohne ©-Zeichen.",
        look: "1",
        chips: [
          [
            { role: "warn", text: "ohne ©-Zeichen" },
            { role: "result", text: "trotzdem sofort geschützt" },
          ],
        ],
      },
      {
        title: "Die Creative-Commons-Kürzel",
        text: "*CC0* ist gemeinfrei. *BY* verlangt Namensnennung, *SA* gleiche Lizenz, *NC* kein Verkauf und *ND* verbietet das Teilen bearbeiteter Fassungen.",
        look: "3",
        chips: [
          [
            { role: "first", text: "BY", label: "Name nennen" },
            { role: "second", text: "SA", label: "gleiche Lizenz" },
            { role: "rule", text: "NC", label: "kein Verkauf" },
            { role: "warn", text: "ND", label: "keine Bearbeitung teilen" },
          ],
        ],
      },
      {
        title: "Vollständige Quellenangabe",
        text: "‚Quelle: Google‘ ist falsch, denn Suchmaschinen sind keine Urheber. Nenne stets *Urheber*, *Titel*, *genaue URL*, *Abrufdatum* und *Lizenz*.",
        look: "2",
        chips: [
          [
            { role: "first", text: "Urheber · Titel" },
            { role: "second", text: "URL · Datum · Lizenz" },
          ],
        ],
      },
    ],
    read: (v, r) => {
      const lic = [
        "Alle Rechte",
        "CC0",
        "CC BY",
        "CC BY-SA",
        "CC BY-NC",
        "CC BY-ND",
      ][v.lizenz];
      const why =
        v.lizenz === 0
          ? "ohne Erlaubnis geschützt"
          : v.lizenz === 1
            ? "gemeinfrei"
            : v.nutzung === 4
              ? "Name fehlt (BY)"
              : v.lizenz === 4 && v.nutzung === 3
                ? "kein Verkauf (NC)"
                : v.lizenz === 5 && v.nutzung === 2
                  ? "Bearbeitung teilen verboten (ND)"
                  : v.lizenz === 5 && v.nutzung === 1
                    ? "privat erlaubt, nicht teilen"
                    : v.lizenz === 3 && v.nutzung === 2
                      ? "nur mit gleicher Lizenz (SA)"
                      : "Bedingungen erfüllt";
      return `${String(r.status)} (${lic}): ${why}.`;
    },
    orders: [
      {
        hint: "Wähle links CC BY-ND und beim Plan die rein private Bearbeitung ohne Teilen.",
        done: "Genau! Für dich allein privat darfst du das Bild unter CC BY-ND anpassen.",
      },
      {
        hint: "Bleib bei CC BY-ND und wähle nun ‚Bearbeitet teilen‘ als Plan.",
        done: "Richtig erkannt! ND verbietet das Veröffentlichen bearbeiteter Fassungen.",
      },
      {
        hint: "Wähle zu ‚Bearbeitet teilen‘ eine CC-Lizenz ohne ND.",
        done: "Sauber gelöst! Mit CC0, CC BY, CC BY-SA oder CC BY-NC klappt das Teilen.",
      },
    ],
    tip: "Unterscheide bei ND genau zwischen rein privatem Anpassen und dem Weitergeben.",
    slips: [
      "Unverändert darfst du ein CC-BY-ND-Werk mit vollständiger Quelle durchaus teilen.",
      "Rein privat für eigene Notizen ohne Weitergabe bleibt das Bearbeiten erlaubt.",
    ],
    job: "Wähle eine erlaubte Nutzung im Lizenzprüfer und erkläre die zugehörige Quellenangabe.",
    start: "Bei der Lizenz … darf ich … und muss als Quelle … angeben.",
    sample:
      "Bei der Lizenz CC BY darf ich das Bild bearbeiten und teilen und muss als Quelle Urheber, Titel, genaue URL, Abrufdatum und CC BY angeben.",
    points: [
      "Du nennst eine konkrete CC-Lizenz und was sie erlaubt oder verbietet.",
      "Du zählst wichtige Bestandteile einer vollständigen Quellenangabe auf.",
    ],
    plan: { lizenz: 3, nutzung: 2 },
    topic: "Urheberrecht, CC-Kürzel und Quellenangabe",
    note: "CC-Kürzel beachten, sauber zitieren",
  },

  {
    id: "ms6-personenbezogene-daten",
    picture: PIC_DATEN,
    explore: {
      kind: "finds",
      spots: [
        {
          id: "handy",
          x: 140,
          y: 116,
          r: 72,
          w: 88,
          label: "Das Smartphone links mit Standort und Telefonnummer",
          ask: "Handy & Apps",
          answer: "Nur nötige Rechte erteilen und Gerät per PIN sperren.",
        },
        {
          id: "foto",
          x: 400,
          y: 116,
          r: 72,
          w: 88,
          label: "Das Klassenfoto in der Mitte",
          ask: "Klassenfoto",
          answer: "Erst die Einwilligung der Abgebildeten einholen.",
        },
        {
          id: "rechner",
          x: 660,
          y: 116,
          r: 72,
          w: 88,
          label: "Der offene Schulcomputer rechts",
          ask: "Schul-PC",
          answer: "Nach der Stunde immer abmelden oder sperren.",
        },
      ],
    },
    finalLook: "0 handy foto rechner",
    hook: "Drei Alltagssituationen im Klassenraum: Tippe jede an und sichere die *Daten*!",
    found:
      "*Datensparsamkeit*, das *Recht am eigenen Bild* und *Abmelden* schützen deine Privatsphäre.",
    pieces: [
      {
        title: "Was sind personenbezogene Daten?",
        text: "Alles, was dich als Person erkennbar macht: *Name*, *Adresse*, *Handynummer*, *Standort* oder *Fotos*. Allgemeine Wetter- oder Öffnungszeiten gehören nicht dazu.",
        look: "0 handy",
        chips: [
          [
            { role: "warn", text: "Name · Adresse · Foto", label: "personenbezogen" },
            { role: "result", text: "Wetter · Öffnungszeiten", label: "allgemein" },
          ],
        ],
      },
      {
        title: "Recht am eigenen Bild",
        text: "Jeder Mensch bestimmt selbst über Aufnahmen von sich. Hole vor dem Teilen eines Fotos immer die *Einwilligung* der abgebildeten Personen ein.",
        look: "0 handy foto",
        chips: [
          [
            { role: "first", text: "Vor dem Teilen" },
            { role: "rule", text: "immer erst fragen!" },
          ],
        ],
      },
      {
        title: "Datensparsamkeit, Apps und Abmelden",
        text: "Nutze *Spitznamen*, verweigere überflüssige *App-Berechtigungen* (wie Standort oder Kontakte), sperre dein Handy per *PIN* und *melde* dich am Schulrechner ab.",
        look: "0 handy foto rechner",
        chips: [
          [
            { role: "first", text: "Spitzname" },
            { role: "second", text: "knappe Rechte" },
            { role: "result", text: "PIN & Abmelden" },
          ],
        ],
      },
    ],
    read: (_v, r) => `Aktueller Stand: ${String(r.score)} Fällen richtig eingeordnet.`,
    orders: [
      {
        hint: "Wähle Fall 1 und Fall 5 aus und ordne beide den personenbezogenen Daten zu.",
        done: "Genau! Name, Adresse, Geburtsdatum, Handynummer und Standort sind personenbezogen.",
      },
      {
        hint: "Prüfe Fall 3 und Fall 4: Beide sind Sicherheitsrisiken bzw. Rechtsverstöße.",
        done: "Stark! Fremde Videos ungefragt teilen und offene Konten sind echte Risiken.",
      },
      {
        hint: "Ordne auch noch Fall 2 und Fall 6 als allgemeine Sachangaben richtig ein.",
        done: "Alle sechs Fälle sauber sortiert – starker Datenschutz-Check!",
      },
    ],
    tip: "Was minimiert das Risiko von Anfang an, noch bevor Daten missbraucht werden können?",
    slips: [
      "Auch ein privates Profil schützt nicht sicher vor Datenlecks beim Betreiber.",
      "Ein starkes Passwort ist wichtig, macht Datensparsamkeit aber nicht überflüssig.",
    ],
    job: "Ordne die Fälle im Datenschutz-Check zu und beschreibe drei Schutzmaßnahmen für deinen Alltag.",
    start: "Meine personenbezogenen Daten schütze ich im Alltag, indem ich …",
    sample:
      "Meine personenbezogenen Daten schütze ich im Alltag, indem ich Spitznamen nutze, Apps unnötige Rechte entziehe, mein Handy sperre und mich am Schulrechner abmelde.",
    points: [
      "Du nennst Datensparsamkeit oder knappe App-Berechtigungen.",
      "Du nennst Abmelden/Sperren oder das Recht am eigenen Bild.",
    ],
    plan: { c0: 1, c1: 0, c2: 3, c3: 0, c4: 1, c5: 0 },
    topic: "Privatdaten schützen und Bildrecht achten",
    note: "Sparsam teilen, abmelden, erst fragen",
  },

  {
    id: "ms6-passwoerter-virenschutz",
    picture: PIC_PASSWORT,
    explore: {
      kind: "slide",
      from: "schwach",
      to: "sehr stark",
      label: "Passwortstärke einstellen",
      stops: [
        "Hund12! ist mit 7 Zeichen zu kurz und leicht erratbar.",
        "Ein 12-stelliger Merksatz mit 4 Zeichenarten schützt schon gut.",
        "Eine lange Passphrase (22 Zeichen, 2 Arten) ist ebenso sehr stark.",
        "Starkes Passwort plus Virenschutz und Updates sichern Konto und Gerät.",
      ],
      goal: 3,
    },
    finalLook: "3",
    hook: "Schiebe den Regler nach rechts und beobachte, wie dein *Schutz* immer stärker wird!",
    found:
      "*Länge*, *Nicht-Erratbarkeit*, *Einzigartigkeit* plus *Updates* und *Virenschutz* machen Konten sicher.",
    pieces: [
      {
        title: "Lang, unerratbar und einzigartig",
        text: "Nach *BSI*-Empfehlung zählen große *Länge*, keine Privatdaten oder Wörterbuchwörter und *ein eigenes Passwort je Dienst*.",
        look: "0",
        chips: [
          [
            { role: "first", text: "lang" },
            { role: "second", text: "nicht erratbar" },
            { role: "result", text: "1 Passwort je Dienst" },
          ],
        ],
      },
      {
        title: "Merksatz oder lange Passphrase",
        text: "Stark sind sowohl ein komplexer *Merksatz* ab *12* Zeichen als auch eine lange *Passphrase* aus *20* bis *25* Zeichen mit zwei Zeichenarten.",
        look: "2",
        chips: [
          [
            { role: "first", text: "≥ 12 Z. (4 Arten)", label: "Merksatz" },
            { role: "result", text: "20–25 Z. (2 Arten)", label: "Passphrase" },
          ],
        ],
      },
      {
        title: "Virenschutz und Sicherheitsupdates",
        text: "Ein aktuelles *Virenschutzprogramm* erkennt bekannte *Schadsoftware*. Regelmäßige *Updates* schließen gefährliche *Sicherheitslücken* in System und Apps.",
        look: "3",
        chips: [
          [
            { role: "first", text: "Virenschutz", label: "prüft Dateien" },
            { role: "rule", text: "Updates", label: "schließen Lücken" },
          ],
        ],
      },
    ],
    read: (v, r) => {
      const status = String(r.status).replace(/[.!]+$/, "");
      return `${v.laenge} Zeichen (${String(r.kombis)}): ${status}.`;
    },
    orders: [
      {
        hint: "Stelle mind. 20 Zeichen, Groß+Klein (52) und ‚Unerratbar & 1 Dienst‘ ein.",
        done: "Klasse! Auch eine lange Passphrase aus 2 Zeichenarten schützt sehr stark.",
      },
      {
        hint: "Wähle 12 bis 16 Zeichen, alle 4 Zeichenarten (80) und ‚Unerratbar & 1 Dienst‘.",
        done: "Richtig! Mit allen 4 Zeichenarten genügt schon eine Länge ab 12 Zeichen.",
      },
      {
        hint: "Aktiviere zusätzlich ‚Virenschutz & Updates‘ zu einem starken Passwort.",
        done: "Rundum sicher! Konto und Gerät sind jetzt gemeinsam geschützt.",
      },
    ],
    tip: "Vergleiche Länge, Erratbarkeit und ob das Passwort nur für einen einzigen Dienst gilt.",
    slips: [
      "Mit nur 7 Zeichen und Mehrfachnutzung in mehreren Shops ist ‚Haus#9!‘ zu schwach.",
      "Vorname und Geburtsjahr stehen in fast jeder Angreiferliste und sind leicht zu erraten.",
    ],
    job: "Stelle im Labor eine starke Kombination ein und erkläre, warum Passwort und Updates zusammengehören.",
    start: "Mein Konto und Gerät sind gut geschützt, weil …",
    sample:
      "Mein Konto und Gerät sind gut geschützt, weil ich eine 22 Zeichen lange, unerratbare Passphrase nur für einen Dienst nutze und regelmäßig Sicherheitsupdates sowie Virenschutz aktiv halte.",
    points: [
      "Du nennst Länge, Nicht-Erratbarkeit oder Einzigartigkeit (Merksatz/Passphrase).",
      "Du erklärst die Rolle von Updates oder Virenschutz gegen Schadsoftware.",
    ],
    plan: { laenge: 14, zeichensatz: 3, persoenlich: 1, schutz: 1 },
    topic: "Passwortstärke und Geräteschutz nach BSI",
    note: "Lang, einzigartig, aktuell geupdatet",
  },

  {
    id: "ms6-datensicherung",
    picture: PIC_BACKUP,
    explore: {
      kind: "beats",
      calls: ["Festplatte fällt aus", "Backup wiederherstellen"],
      captions: [
        "Alle Projektdateien liegen bisher nur auf der Laptop-Festplatte.",
        "Crash! Ohne getrenntes Speichermedium sind alle Dateien auf einmal weg.",
        "Mit USB-Stick und Schulcloud lädst du deine Arbeit sicher wieder zurück.",
      ],
    },
    finalLook: "2",
    hook: "Was passiert, wenn dein Laptop kurz vor dem Referat kaputtgeht? Probier es aus!",
    found:
      "Nur eine regelmäßige *Datensicherung* auf einem *getrennten Speichermedium* rettet deine Dateien.",
    pieces: [
      {
        title: "Ursachen für Datenverlust",
        text: "Daten verschwinden durch *Festplattendefekt*, *versehentliches Löschen*, *Diebstahl* oder verschlüsselnde *Schadsoftware*.",
        look: "1",
        chips: [
          [
            { role: "warn", text: "Defekt · Löschen · Diebstahl · Schadsoftware" },
          ],
        ],
      },
      {
        title: "Getrenntes Medium statt Scheinsicherheit",
        text: "Ein zweiter Ordner auf *derselben Festplatte* fällt beim Defekt mit aus. Nutze ein *getrenntes Medium* (USB-Stick) und ideal einen *zweiten Ort* (Schulcloud).",
        look: "2",
        chips: [
          [
            { role: "warn", text: "2. Ordner (selbe Platte)", label: "Scheinsicherheit" },
            { role: "result", text: "USB-Stick + Schulcloud", label: "echtes Backup" },
          ],
        ],
      },
      {
        title: "Sicherungsabstand und Probe",
        text: "Der *Sicherungsabstand* bestimmt, wie viel neue Arbeit im Ernstfall höchstens fehlt. Eine kurze *Probe-Wiederherstellung* zeigt, ob die Kopien lesbar sind.",
        lab: { ort: 3, intervall: 7, ereignis: 2 },
        chips: [
          [
            { role: "first", text: "regelmäßig (z. B. ≤ 7 Tage)" },
            { role: "rule", text: "Rückladen kurz prüfen" },
          ],
        ],
      },
    ],
    read: (v, r) => `Abstand ${v.intervall} ${v.intervall === 1 ? "Tag" : "Tage"}: ${String(r.ergebnis)}.`,
    orders: [
      {
        hint: "Wähle ‚Nur Laptop‘ oder ‚2. Ordner (selbe Platte)‘ und teste ‚Platte defekt‘.",
        done: "Genau erkannt! Auf derselben Festplatte fallen beide Ordner gemeinsam aus.",
      },
      {
        hint: "Nutze ‚+ USB-Stick‘ oder ‚+ Stick & Cloud‘ beim Vorfall ‚Platte defekt‘.",
        done: "Gerettet! Das getrennte Speichermedium überlebt den Festplattendefekt.",
      },
      {
        hint: "Wähle ‚+ Stick & Cloud‘, höchstens 7 Tage Abstand und teste ‚Schadsoftware‘.",
        done: "Top-Backup! Die getrennte Schulcloud schützt auch vor Schadsoftware.",
      },
    ],
    tip: "Überlege, auf welchem Bauteil beide Ordner liegen, wenn die Festplatte kaputtgeht.",
    slips: [
      "Der Speicherplatz ist nicht das Problem – es fehlt die technische Trennung.",
      "Strg+S speichert nur auf derselben Festplatte und hilft bei einem Defekt nicht.",
    ],
    job: "Stelle eine sichere Backup-Strategie ein und erkläre, warum sie im Ernstfall schützt.",
    start: "Meine wichtigen Dateien sind gut gesichert, weil …",
    sample:
      "Meine wichtigen Dateien sind gut gesichert, weil ich sie jede Woche auf einem getrennten USB-Stick und zusätzlich in der Schulcloud speichere und das Öffnen teste.",
    points: [
      "Du nennst mindestens ein getrenntes Speichermedium (oder zwei getrennte Orte).",
      "Du erwähnst regelmäßiges Sichern oder eine konkrete Ursache von Datenverlust.",
    ],
    plan: { ort: 3, intervall: 5, ereignis: 1 },
    topic: "Backups auf getrennten Medien planen",
    note: "Regelmäßig auf getrennten Orten sichern",
  },
];
