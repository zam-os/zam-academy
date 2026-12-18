import { topic } from "./topic";
import { numberField, numeric } from "./helpers";
import { fmt } from "../exercises/format";
import { badge, lines, node, wrapLines } from "../lab/draw";
import { gross, kontrast, kontrastLab, passwortLab } from "../lab/labs-society";
import { rect, text } from "../lab/svg";

/*
 * Lernbereiche „Gesellschaft und Informatik“ (W LB 2, T LB 6) and
 * „Gestaltung von IT-Anwendungen“ (W LB 9, T LB 12).
 */

function verdict(y: number, content: string, ok: boolean): string {
  return badge(16, y, ok ? "passt" : "Problem", ok) + lines(96, y + 15, wrapLines(content, 64));
}

/** A chat or post bubble. */
function bubble(x: number, y: number, w: number, who: string, content: string, tone = "lab-fill-a"): string {
  const rows = wrapLines(content, Math.floor(w / 6.6));
  return rect(x, y, w, rows.length * 16 + 26, tone, 'rx="12"') + text(x + 12, y + 16, who, "lab-text-small lab-text-strong") + lines(x + 12, y + 33, rows);
}

// ─── Soziale Netzwerke und Netiquette ────────────────────────────────────

export const sozialeNetzwerke = topic({
  id: "soziale-netzwerke",
  title: "Informatik in der Gesellschaft",
  subtitle: "Soziale Netzwerke, Meinungsbildung und Netiquette",
  why: "Informationstechnik prägt Arbeit, Freizeit und Politik. Wer ihre Mechanismen kennt, kann Chancen nutzen und Manipulation erkennen.",
  workshop: "Werkstatt: Feed, Kommentar und Rundmail",
  paragraphs: [
    "Informationstechnologien verändern fast alle Lebensbereiche: im privaten Umfeld Kommunikation, Einkaufen und Unterhaltung, am Arbeitsplatz Automatisierung, mobiles Arbeiten und neue Berufe, in der Politik Information, Beteiligung und Wahlkampf. Sie eröffnen Chancen und schaffen Abhängigkeiten, etwa von wenigen großen Plattformen.",
    "<strong>Soziale Netzwerke</strong> finanzieren sich meist über Werbung. Ihre Empfehlungsalgorithmen zeigen bevorzugt Beiträge, auf die man reagiert; so kann eine <strong>Filterblase</strong> entstehen, in der man vor allem Bestätigendes sieht. In <strong>Echokammern</strong> verstärken sich Gleichgesinnte gegenseitig. Desinformation verbreitet sich schnell, wenn sie Gefühle anspricht; automatisierte Konten (Social Bots) und auf Zielgruppen zugeschnittene Werbung (Microtargeting) können Meinungen beeinflussen. Gegenmittel sind Quellenprüfung, verschiedene Informationsquellen und das bewusste Abschalten personalisierter Feeds.",
    "Für die Kommunikation im digitalen Raum gilt die <strong>Netiquette</strong>: respektvoll bleiben, sachlich antworten, adressatengerecht schreiben (Anrede, klarer Betreff, angemessene Länge), nicht in GROSSBUCHSTABEN „schreien“, Ironie kennzeichnen und die Daten anderer schützen, etwa Rundmails mit BCC verschicken.",
  ],
  example:
    "<p>Ein Klassensprecher schreibt allen 28 Eltern eine Mail. Im Feld „An“ sieht jeder die Adressen aller anderen. Mit BCC (Blindkopie) bleiben die Adressen verborgen. Betreff „Elternabend am 14. Oktober, 19 Uhr“ sagt sofort, worum es geht.</p>",
  rule:
    "Empfehlungsalgorithmen zeigen, was Reaktionen erzeugt; das kann Filterblasen und schnelle Desinformation fördern. Netiquette heißt: respektvoll, sachlich und adressatengerecht kommunizieren und die Daten anderer schützen.",
  terms: [
    ["Filterblase", "Algorithmus zeigt vor allem, was zu bisherigen Klicks passt."],
    ["Social Bot", "automatisiertes Konto, das wie ein Mensch postet."],
    ["Netiquette", "Regeln für respektvolle, adressatengerechte Kommunikation im Netz."],
  ],
  quiz: [
    "Warum sieht jemand, der oft Beiträge einer Partei liked, bald fast nur noch solche Beiträge?",
    "Der Empfehlungsalgorithmus bevorzugt Inhalte, die zu bisherigen Reaktionen passen.",
    "Andere Parteien dürfen in sozialen Netzwerken nicht werben.",
    "Das Netzwerk zeigt allen Nutzern dieselben Beiträge.",
    "Personalisierte Feeds verstärken, worauf man reagiert; so entsteht eine Filterblase.",
  ],
  stations: [
    {
      goal: "Stelle den Feed so ein, dass du verschiedene Sichtweisen zu einer Wahl siehst.",
      options: ["Nur „Für dich“ nach Likes sortiert", "Chronologisch, mehrere Quellen abonniert", "Nur Beiträge mit den meisten Reaktionen"],
      outcomes: [
        "Filterblase: Fast alle Beiträge bestätigen deine bisherige Meinung.",
        "Du siehst Beiträge verschiedener Quellen in zeitlicher Reihenfolge.",
        "Es gewinnt, was am meisten aufregt; Zuspitzung schlägt Sachlichkeit.",
      ],
      success: 1,
      draw: (choice) => {
        const posts = [
          [["Partei A", "Unser Plan wirkt!"], ["Fanseite A", "A hat recht!"], ["Freund", "Wieder A, stark!"]],
          [["Zeitung", "Wahlprogramme im Vergleich"], ["Partei B", "Unsere Position zur Rente"], ["Partei A", "Unser Plan für Schulen"]],
          [["Unbekannt", "SKANDAL!!! Teilen!"], ["Meme-Seite", "Die anderen sind dumm"], ["Zeitung", "Faktencheck: stimmt nicht"]],
        ][choice];
        return posts.map(([who, msg], i) => bubble(16, 10 + i * 58, 300, who, msg, choice === 1 ? "lab-fill-a" : i === 2 && choice === 2 ? "lab-fill-ok" : "lab-fill-b")).join("") +
          verdict(190, ["Nur Bestätigung: Filterblase.", "Vielfalt: Du kannst vergleichen.", "Lautstärke statt Inhalt."][choice], choice === 1) +
          node(340, 30, 160, 50, ["Algorithmus", "Zeit", "Reaktionen"][choice], "lab-fill-c", "sortiert nach");
      },
    },
    {
      goal: "Antworte auf einen beleidigenden Kommentar unter deinem Beitrag.",
      options: ["IN GROSSBUCHSTABEN ZURÜCKSCHIMPFEN", "Sachlich antworten oder melden", "Screenshot mit Namen weiterverbreiten"],
      outcomes: [
        "Eskalation: Großbuchstaben wirken wie Schreien, der Streit wächst.",
        "Netiquette: ruhig bleiben, Inhalt klären, Beleidigungen der Plattform melden.",
        "Persönlichkeitsrecht verletzt und Streit weitergetragen.",
      ],
      success: 1,
      draw: (choice) =>
        bubble(16, 10, 470, "Kommentar von @xy", "Was für ein Schwachsinn, du hast doch keine Ahnung.", "lab-fill-b") +
        bubble(60, 74, 426, "Deine Antwort", ["DU HAST DOCH SELBST KEINE AHNUNG!!!", "Schade, dass du so schreibst. Meine Quelle steht im Beitrag. Was genau siehst du anders?", "Seht mal, was @xy geschrieben hat (Screenshot an 300 Leute)"][choice], choice === 1 ? "lab-fill-ok" : "lab-fill-b") +
        verdict(170, ["Eskalation.", "Respektvoll und sachlich.", "Bloßstellung einer Person."][choice], choice === 1),
    },
    {
      goal: "Schicke eine Rundmail an 28 Eltern, ohne ihre Adressen preiszugeben.",
      options: ["Alle Adressen in „An“", "Alle Adressen in „CC“", "Eigene Adresse in „An“, Eltern in „BCC“"],
      outcomes: [
        "Alle sehen alle 28 Adressen; „Allen antworten“ flutet jedes Postfach.",
        "CC ist sichtbar wie „An“; die Adressen sind offen.",
        "Richtig: BCC ist eine Blindkopie, die Adressen bleiben verborgen.",
      ],
      success: 2,
      draw: (choice) =>
        rect(16, 10, 488, 150, "lab-plot-bg", 'rx="10"') +
        lines(30, 34, [
          `An:   ${choice === 2 ? "klassensprecher@schule.example" : choice === 0 ? "mueller@…, kaya@…, berg@…, +25" : "klassensprecher@schule.example"}`,
          `CC:   ${choice === 1 ? "mueller@…, kaya@…, berg@…, +25" : ""}`,
          `BCC:  ${choice === 2 ? "28 Empfänger (verborgen)" : ""}`,
          "Betreff: Elternabend am 14. Oktober, 19 Uhr",
          "Sehr geehrte Eltern, …",
        ], "lab-text-small lab-code", 24) +
        verdict(180, ["Adressen offen sichtbar.", "Adressen offen sichtbar.", "Adressen geschützt, Betreff klar."][choice], choice === 2),
    },
  ],
  guided: [
    ["Was beschreibt der Begriff Filterblase?", "Ein Algorithmus zeigt vor allem Inhalte, die zu bisherigen Klicks passen.", "Ein Virenscanner filtert schädliche Dateien.", "Eine Plattform löscht alle politischen Beiträge.", "Personalisierung verengt, was man sieht.", "Wer wählt aus, was im Feed erscheint?"],
    ["Warum gilt Schreiben in GROSSBUCHSTABEN als unhöflich?", "Es wirkt wie Schreien.", "Es verbraucht mehr Speicher.", "Es ist verboten.", "Großbuchstaben werden als lautes Rufen gelesen.", "Wie klingt ein Satz in Großbuchstaben?"],
    ["Womit verschickt man eine Rundmail, ohne die Adressen offenzulegen?", "BCC", "CC", "An", "BCC ist die Blindkopie: Empfänger sehen einander nicht.", "Welches Feld ist „blind“?"],
    ["Was ist ein Social Bot?", "ein automatisiertes Konto, das wie ein Mensch postet", "ein Moderator der Plattform", "ein Werbebanner", "Bots verbreiten Inhalte automatisiert und können Trends vortäuschen.", "Wer schreibt hier wirklich?"],
  ],
  transfer: [
    ["Ein Beitrag ruft zum sofortigen Teilen auf und nennt keine Quelle. Was tust du zuerst?", "die Aussage über unabhängige Quellen prüfen", "sofort teilen, damit alle gewarnt sind", "den Beitrag liken, um ihn zu speichern", "Starke Gefühle und fehlende Quellen sind Warnzeichen für Desinformation.", "Woran erkennt man Desinformation?"],
    ["Eine Partei zeigt jungen Pendlern andere Wahlwerbung als Rentnern. Wie heißt das?", "Microtargeting", "Netiquette", "Verschlüsselung", "Werbung wird auf Zielgruppen zugeschnitten.", "Wer bekommt welche Werbung?"],
    ["Du schreibst einer Lehrkraft wegen einer verpassten Klausur. Was ist adressatengerecht?", "Anrede, klarer Betreff, kurze sachliche Erklärung, Gruß", "„hey, was war heute? lg“", "Sprachnachricht über einen privaten Messenger um 23 Uhr", "Adressatengerecht heißt passend für Empfänger und Anlass.", "Wie schreibt man an eine Lehrkraft?"],
    ["Welche Veränderung am Arbeitsplatz ist eine Folge der Informationstechnik?", "Routineaufgaben werden automatisiert, neue Berufe entstehen.", "Es gibt keine Bildschirmarbeit mehr.", "Alle Berufe verschwinden ersatzlos.", "IT ersetzt manche Tätigkeiten und schafft andere.", "Chancen und Risiken abwägen."],
  ],
});

// ─── Urheberrecht und Persönlichkeitsrecht ───────────────────────────────

export const urheberrecht = topic({
  id: "urheberrecht",
  title: "Rechte Dritter beachten",
  subtitle: "Urheberrecht, Creative-Commons-Lizenzen, Recht am eigenen Bild",
  why: "Wer Bilder, Texte oder Fotos von Personen veröffentlicht, haftet für Rechtsverletzungen; Abmahnungen können teuer werden.",
  workshop: "Werkstatt: Darf das in die Schülerzeitung?",
  paragraphs: [
    "Das deutsche <strong>Urheberrecht</strong> schützt persönliche geistige Schöpfungen wie Texte, Fotos, Musik, Grafiken und Programme. Der Schutz entsteht automatisch mit dem Werk, ohne Anmeldung, und endet in der Regel 70 Jahre nach Ablauf des Todesjahres. Wer ein fremdes Werk veröffentlichen oder verbreiten will, braucht eine Erlaubnis, sofern keine gesetzliche Ausnahme greift. Erlaubt ist z. B. ein <strong>Zitat</strong>: ein Ausschnitt als Beleg für eigene Gedanken, mit Quellenangabe. Dass ein Bild im Internet frei zugänglich ist, heißt nicht, dass man es nutzen darf.",
    "<strong>Creative-Commons-Lizenzen</strong> erteilen allen vorab Nutzungsrechte unter Bedingungen: <strong>BY</strong> verlangt die Namensnennung, <strong>SA</strong> die Weitergabe unter gleichen Bedingungen, <strong>NC</strong> erlaubt nur nicht kommerzielle Nutzung, <strong>ND</strong> erlaubt es dir nicht, Bearbeitungen zu verbreiten. Mit CC0 verzichtet der Urheber weitgehend auf seine Rechte. Die Angabe folgt der Regel <strong>TULLU</strong>: Titel, Urheber, Lizenz, Link zur Lizenz, Ursprungsort.",
    "Das <strong>Persönlichkeitsrecht</strong> schützt jede Person. Nach dem <strong>Recht am eigenen Bild</strong> (§ 22 Kunsturhebergesetz) dürfen Fotos, auf denen Personen erkennbar sind, grundsätzlich nur mit deren Einwilligung veröffentlicht werden. Bei Minderjährigen braucht man in der Regel auch die Einwilligung der Erziehungsberechtigten. Ausnahmen können für Bilder aus dem Bereich der Zeitgeschichte oder für Menschen als bloßes Beiwerk einer Landschaft gelten. Auch dann darfst du keine berechtigten Interessen der Abgebildeten verletzen.",
  ],
  example:
    "<p>Ein Foto von Wikimedia Commons unter der Lizenz CC BY-SA (Version 4) darf in die Schülerzeitung, wenn darunter steht: „Rathaus Augsburg“, Foto: M. Muster, Lizenz CC BY-SA (mit Link), Quelle Wikimedia Commons. Wird das Bild zugeschnitten, muss auch die Bearbeitung unter CC BY-SA stehen.</p>",
  rule:
    "Fremde Werke nutzt man nur mit Erlaubnis, im Rahmen einer Lizenz oder als Zitat mit Quelle. Creative-Commons-Werke gibt man nach TULLU an. Fotos erkennbarer Personen veröffentlicht man nur mit Einwilligung.",
  terms: [
    ["Urheberrecht", "schützt Werke in der Regel bis 70 Jahre nach Ablauf des Todesjahres."],
    ["CC BY-SA, NC, ND", "Namensnennung, gleiche Bedingungen, nicht kommerziell, keine Bearbeitung weitergeben."],
    ["Recht am eigenen Bild", "Veröffentlichung erkennbarer Personen nur mit Einwilligung."],
  ],
  quiz: [
    "Ein Bild steht unter CC BY-NC. Darf ein Unternehmen es in einem Werbeflyer verwenden?",
    "Nein, NC erlaubt nur nicht kommerzielle Nutzung.",
    "Ja, wenn der Name genannt wird.",
    "Ja, weil das Bild frei im Internet steht.",
    "Werbung ist kommerziell; die Bedingung NC schließt sie aus, auch mit Namensnennung.",
  ],
  stations: [
    {
      goal: "Finde ein Titelbild für die Schülerzeitung, das du rechtssicher nutzen darfst.",
      options: ["Bild aus der Bildersuche ohne Angabe", "CC-BY-Bild mit Angabe nach TULLU", "Bild mit „© alle Rechte vorbehalten“, Quelle genannt"],
      outcomes: [
        "Urheberrechtsverletzung: frei zugänglich heißt nicht frei nutzbar.",
        "Erlaubt: Die Lizenz erlaubt die Nutzung mit Namensnennung.",
        "Nicht erlaubt: Eine Quellenangabe ersetzt keine Erlaubnis.",
      ],
      success: 1,
      draw: (choice) =>
        rect(16, 10, 200, 130, "lab-fill-a", 'rx="6"') + text(116, 80, "🏛️ Titelbild", "lab-text", "middle") +
        lines(230, 30, [["Quelle: Bildersuche", "Lizenz: unbekannt", "Angabe: keine"], ["Titel: Rathaus Augsburg", "Urheber: M. Muster", "Lizenz: CC BY 4.0 + Link", "Ursprung: Wikimedia Commons"], ["© Fotoagentur X", "alle Rechte vorbehalten", "Quelle: fotoagentur.example"]][choice], "lab-text-small", 20) +
        verdict(170, ["Keine Erlaubnis.", "Lizenz erfüllt.", "Quelle genannt, aber keine Erlaubnis."][choice], choice === 1),
    },
    {
      goal: "Veröffentliche ein Klassenfoto mit erkennbaren Schülerinnen und Schülern auf der Schulhomepage.",
      options: ["Ohne Nachfrage hochladen", "Nur die Lehrkraft unkenntlich machen", "Vorher schriftliche Einwilligungen einholen"],
      outcomes: [
        "Recht am eigenen Bild verletzt.",
        "Die Schülerinnen und Schüler bleiben erkennbar; ihre Einwilligung fehlt.",
        "Richtig: Einwilligung der Abgebildeten, bei Minderjährigen auch der Erziehungsberechtigten.",
      ],
      success: 2,
      draw: (choice) =>
        [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${60 + i * 70}" cy="60" r="22" class="${choice === 2 ? "lab-fill-ok" : "lab-fill-a"}" />` + text(60 + i * 70, 66, i === 5 && choice === 1 ? "▒" : "🙂", "lab-text", "middle")).join("") +
        text(16, 120, choice === 2 ? "Einwilligungen: 6 von 6 vorhanden" : "Einwilligungen: keine", "lab-text-small") +
        verdict(150, ["Ohne Einwilligung veröffentlicht.", "Nur eine Person geschützt.", "Alle haben eingewilligt."][choice], choice === 2),
    },
    {
      goal: "Ein Betrieb will eine Grafik unter CC BY-NC-ND 4.0 umgestalten und auf einem Werbeflyer verbreiten. Entscheide.",
      options: ["Erlaubt, wenn der Name genannt wird", "Nicht erlaubt: kommerziell und bearbeitet", "Erlaubt, wenn die Farben geändert werden"],
      outcomes: [
        "Falsch: NC schließt die kommerzielle Nutzung aus. ND untersagt die Weitergabe der Bearbeitung.",
        "Richtig: Beide Bedingungen stehen der Nutzung entgegen. Der Betrieb braucht eine gesonderte Erlaubnis.",
        "Falsch: Auch mit neuen Farben bleibt der Flyer Werbung. Die Bearbeitung darfst du unter ND nicht verbreiten.",
      ],
      success: 1,
      draw: (choice) =>
        ["BY", "NC", "ND"].map((tag, i) => node(16 + i * 110, 20, 96, 46, tag, i === 0 ? "lab-fill-ok" : "lab-fill-b", ["Namensnennung", "nicht kommerziell", "nur Original teilen"][i])).join("") +
        lines(16, 100, ["Geplant: Werbeflyer (kommerziell), Grafik umgestaltet."]) +
        verdict(130, ["NC und ND übersehen.", "Lizenzbedingungen korrekt geprüft.", "ND übersehen."][choice], choice === 1),
    },
  ],
  guided: [
    ["Wann entsteht der urheberrechtliche Schutz eines Fotos?", "automatisch mit der Aufnahme", "erst nach einer Anmeldung beim Patentamt", "erst mit dem ©-Zeichen", "Urheberrecht braucht keine Anmeldung und kein Zeichen.", "Muss man ein Foto irgendwo eintragen?"],
    ["Was bedeutet „BY“ in einer Creative-Commons-Lizenz?", "Der Name des Urhebers muss genannt werden.", "Das Werk darf nicht verkauft werden.", "Das Werk darf nicht verändert werden.", "BY = Namensnennung.", "Die Bedingung, die in allen CC-Lizenzen außer CC0 steckt."],
    ["Wofür steht das U in TULLU?", "Urheber", "Uhrzeit", "Unterschrift", "Titel, Urheber, Lizenz, Link, Ursprungsort.", "Wer hat das Werk geschaffen?"],
    ["Darf man ein Foto, auf dem eine Mitschülerin erkennbar ist, ohne Einwilligung in einen Klassenchat stellen, der für Fremde offen ist?", "Nein, das Recht am eigenen Bild verlangt ihre Einwilligung.", "Ja, wenn das Foto gut aussieht.", "Ja, Chats sind immer privat.", "Verbreitung erkennbarer Personen nur mit Einwilligung.", "Wessen Recht ist betroffen?"],
  ],
  transfer: [
    ["Für ein Referat soll ein Absatz aus einem Fachartikel übernommen werden. Wann ist das zulässig?", "als gekennzeichnetes Zitat mit Quelle, wenn es die eigenen Aussagen belegt", "immer, wenn das Referat nur in der Schule gehalten wird", "nur, wenn man einzelne Wörter ändert", "Ein Zitat ist zulässig, wenn es als Beleg dient und die Quelle angegeben wird.", "Was macht einen Textausschnitt zum Zitat?"],
    ["Ein Werk steht unter CC BY-SA. Du veröffentlichst eine bearbeitete Fassung. Welche Lizenz muss sie haben?", "CC BY-SA", "jede beliebige Lizenz", "keine, Bearbeitungen sind frei", "SA verlangt die Weitergabe unter gleichen Bedingungen.", "Was bedeutet ShareAlike?"],
    ["Bei einem Stadtfest fotografiert die Lokalzeitung eine große Menschenmenge. Braucht sie die Einwilligung jeder Person?", "In der Regel nein, Versammlungen und Aufzüge sind eine Ausnahme vom Recht am eigenen Bild.", "Ja, ohne Ausnahme.", "Nur von Personen über 18.", "Für Bilder von Versammlungen sieht das Kunsturhebergesetz eine Ausnahme vor.", "Welche Ausnahmen kennt das Recht am eigenen Bild?"],
    ["Ein Schüler lädt einen aktuellen Kinofilm auf eine öffentliche Plattform hoch. Was verletzt er?", "das Urheberrecht", "nur die Netiquette", "nichts, wenn er den Film gekauft hat", "Öffentlich zugänglich machen darf nur, wer die Rechte dazu hat.", "Wer darf ein Werk veröffentlichen?"],
  ],
});

// ─── Datenschutz und Verschlüsselung ─────────────────────────────────────

export const datenschutz = topic({
  id: "datenschutz",
  title: "Private Daten schützen",
  subtitle: "Starke Passwörter, zwei Faktoren und Verschlüsselung im Internet",
  why: "Ein erbeutetes Passwort öffnet oft mehrere Konten. Wer die Kombinatorik dahinter kennt, wählt Passwörter, die halten.",
  workshop: "Werkstatt: Wie lange hält ein Passwort?",
  paragraphs: [
    "Ein Angreifer, der die gespeicherten Passwort-Prüfwerte erbeutet, kann offline sehr schnell alle Möglichkeiten durchprobieren (<strong>Brute Force</strong>). Die Zahl der Möglichkeiten ist <strong>Zeichenvorrat hoch Länge</strong>: Bei 26 Kleinbuchstaben und 8 Zeichen sind es 26<sup>8</sup> ≈ 2,1 · 10<sup>11</sup>. Bei unabhängiger Zufallswahl multipliziert jedes weitere Zeichen den Suchraum mit 26. Vorhersehbare Muster wie ein angehängtes Jahr lassen sich viel schneller erraten.",
    "Schutzmaßnahmen: lange Passwörter oder Passphrasen, für jedes Konto ein anderes (ein <strong>Passwortmanager</strong> hilft), <strong>Zwei-Faktor-Authentisierung</strong> (Wissen plus Besitz, z. B. Code aus einer App), Updates einspielen, sparsam mit Daten umgehen und Freigaben in Apps prüfen.",
    "<strong>Verschlüsselung</strong> macht Daten für Unbefugte unlesbar. Bei der <strong>symmetrischen</strong> Verschlüsselung benutzen Sender und Empfänger denselben geheimen Schlüssel; schwierig ist, ihn sicher auszutauschen. Bei der <strong>asymmetrischen</strong> Verschlüsselung gibt es ein Schlüsselpaar: Mit dem öffentlichen Schlüssel verschlüsselt jeder, nur der private Schlüssel entschlüsselt. <strong>HTTPS</strong> (TLS) kombiniert beides: asymmetrisch wird ein Sitzungsschlüssel vereinbart, mit dem dann symmetrisch und schnell verschlüsselt wird. Bei <strong>Ende-zu-Ende-Verschlüsselung</strong> können nur die Gesprächspartner selbst die Nachrichten lesen, nicht der Anbieter.",
  ],
  example:
    "<p>Eine PIN aus 6 Ziffern hat 10<sup>6</sup> = 1 000 000 Möglichkeiten. Bei angenommenen 10 Milliarden Versuchen pro Sekunde sind alle Kombinationen nach 0,0001 s geprüft. Das ist ein Rechenmodell für einen Offline-Angriff. Am Gerät können Sperren die Versuche begrenzen. Ein Passwort aus 12 Zeichen mit 62 möglichen Zeichen hat 62<sup>12</sup> ≈ 3,2 · 10<sup>21</sup> Möglichkeiten: rund 10 000 Jahre beim selben Angriff.</p>",
  rule:
    "Anzahl der Passwörter = Zeichenvorrat<sup>Länge</sup>; die Länge wirkt am stärksten. Jedes Konto braucht ein eigenes Passwort und wenn möglich einen zweiten Faktor. HTTPS verschlüsselt die Verbindung hybrid.",
  terms: [
    ["Brute-Force-Angriff", "alle möglichen Passwörter der Reihe nach ausprobieren."],
    ["Asymmetrische Verschlüsselung", "öffentlicher Schlüssel verschlüsselt, privater Schlüssel entschlüsselt."],
    ["Zwei-Faktor-Authentisierung", "Anmeldung mit zwei verschiedenen Nachweisen, z. B. Passwort und App-Code."],
  ],
  quiz: [
    "Was erhöht die Zahl der möglichen Passwörter am stärksten?",
    "das Passwort um mehrere Zeichen verlängern",
    "statt Kleinbuchstaben nur Großbuchstaben verwenden",
    "das Passwort jede Woche minimal ändern",
    "Die Länge steht im Exponenten: Jedes Zeichen mehr vervielfacht die Anzahl um den Zeichenvorrat.",
  ],
  lab: passwortLab(),
  numeric: [
    numeric("kombinatorik", (rng, level) => {
      if (level === 1) {
        const [vorrat, name] = rng.pick([[10, "Ziffern"], [26, "Kleinbuchstaben"]] as const);
        const laenge = vorrat === 10 ? rng.int(3, 6) : rng.int(2, 4);
        const anzahl = vorrat ** laenge;
        return {
          prompt: `Wie viele verschiedene Codes aus ${laenge} ${name} gibt es?`,
          given: [`Zeichenvorrat: ${vorrat}`, `Länge: ${laenge}`],
          formulaHint: "Anzahl = Zeichenvorrat hoch Länge.",
          fields: [numberField("Anzahl =", anzahl, "", 0, [{ value: vorrat * laenge, hint: "Nicht multiplizieren, sondern potenzieren: Für jede Stelle gibt es wieder alle Möglichkeiten." }])],
          steps: [`Je Stelle ${vorrat} Möglichkeiten, ${laenge} Stellen.`, `${vorrat}^${laenge}`, `<strong>${fmt(anzahl, 0)}</strong>`],
        };
      }
      const laenge = rng.int(5, 7);
      const rate = rng.pick([1e6, 1e7]);
      const sekunden = 26 ** laenge / rate;
      return {
        prompt: `Ein Angreifer probiert ${fmt(rate, 0)} Passwörter pro Sekunde. Wie viele Sekunden braucht er höchstens für ein Passwort aus ${laenge} Kleinbuchstaben? Runde auf ganze Sekunden.`,
        given: [],
        fields: [numberField("Zeit =", Math.round(sekunden), "s", 0, [{ value: Math.round((26 * laenge) / rate), hint: "Die Zahl der Möglichkeiten ist 26 hoch Länge, nicht 26 mal Länge." }], Math.max(1, sekunden * 0.01))],
        steps: [`Möglichkeiten: 26^${laenge} = ${gross(26 ** laenge)}`, `Zeit: ${gross(26 ** laenge)} : ${fmt(rate, 0)} pro Sekunde`, `<strong>${fmt(Math.round(sekunden), 0)} s</strong>`],
      };
    }),
  ],
  guided: [
    ["Wie viele Möglichkeiten hat eine vierstellige PIN aus Ziffern?", "10 000", "40", "9 999", "10 · 10 · 10 · 10 = 10 000 Codes, von 0000 bis 9999.", "Wie viele Ziffern gibt es je Stelle?"],
    ["Was ist ein zweiter Faktor bei der Anmeldung?", "ein Code aus einer App auf dem eigenen Handy", "ein zweites, ähnliches Passwort", "der Benutzername", "Zwei Faktoren: etwas, das man weiß, und etwas, das man besitzt.", "Wissen und …"],
    ["Bei welcher Verschlüsselung haben Sender und Empfänger denselben Schlüssel?", "bei der symmetrischen", "bei der asymmetrischen", "bei HTTP", "Symmetrisch: ein gemeinsamer geheimer Schlüssel.", "Wie viele Schlüssel gibt es?"],
    ["Woran erkennst du im Browser eine verschlüsselte Verbindung?", "am Protokoll https:// in der vollständigen Adresse", "an www am Anfang", "an einer schnellen Ladezeit", "HTTPS steht für die mit TLS verschlüsselte Verbindung.", "Welches Protokoll steht in der Adresse?"],
  ],
  transfer: [
    ["Ein Nutzer verwendet überall dasselbe starke Passwort. Ein Forum wird gehackt. Was droht?", "Angreifer probieren das Passwort bei anderen Diensten aus.", "Nichts, weil das Passwort stark ist.", "Nur das Forum ist betroffen.", "Wiederverwendete Passwörter öffnen nach einem Leck viele Konten.", "Wo funktioniert das erbeutete Passwort noch?"],
    ["Anna will Ben eine geheime Datei schicken, ohne vorher einen Schlüssel auszutauschen. Welchen Schlüssel nutzt sie?", "Bens öffentlichen Schlüssel", "ihren eigenen privaten Schlüssel", "Bens privaten Schlüssel", "Mit dem öffentlichen Schlüssel des Empfängers verschlüsselt, kann nur sein privater Schlüssel entschlüsseln.", "Wer soll entschlüsseln können?"],
    ["Warum ist „Sonnenblume-Fahrrad-Kaffee-42“ meist stärker als „X7#q“?", "Es ist viel länger; die Länge steht im Exponenten.", "Es enthält Wörter, die man leicht errät.", "Sonderzeichen machen Passwörter schwächer.", "Bei gleicher Merkbarkeit wirkt die Länge am stärksten.", "Vergleiche Zeichenvorrat und Länge."],
    ["Was schützt Ende-zu-Ende-Verschlüsselung in einem Messenger?", "dass nur Sender und Empfänger die Nachricht lesen können", "dass der Anbieter die Nachrichten mitlesen kann", "dass niemand sieht, wann man online ist", "Die Schlüssel liegen nur auf den Geräten der Gesprächspartner.", "Wer besitzt die Schlüssel?"],
  ],
});

// ─── Softwareergonomie ───────────────────────────────────────────────────

function dialog(title: string, body: string[], buttons: Array<[string, string]>, tone = "lab-plot-bg"): string {
  let svg = rect(60, 10, 400, 150, tone, 'rx="10"') + rect(60, 10, 400, 28, "lab-fill-c", 'rx="10"') + text(76, 29, title, "lab-text-small lab-text-strong");
  svg += lines(76, 60, body.flatMap((b) => wrapLines(b, 56)));
  buttons.forEach(([labelText, cls], i) => {
    svg += rect(260 + i * 100 - (buttons.length - 1) * 50, 120, 90, 28, cls, 'rx="6"') + text(305 + i * 100 - (buttons.length - 1) * 50, 139, labelText, "lab-text-small", "middle");
  });
  return svg;
}

export const ergonomie = topic({
  id: "ergonomie",
  title: "Softwareergonomie",
  subtitle: "Benutzeroberflächen nach den Grundsätzen der Dialoggestaltung beurteilen",
  why: "Eine Anwendung, die Nutzer verwirrt, kostet Zeit, erzeugt Fehler und macht krank. Ergonomie lässt sich nach festen Kriterien prüfen.",
  workshop: "Werkstatt: Dialoge verbessern",
  paragraphs: [
    "<strong>Softwareergonomie</strong> fragt, wie gut eine Anwendung zu Menschen und ihren Aufgaben passt. Ziel ist, dass Nutzer ihre Aufgaben wirksam, effizient und zufriedenstellend erledigen. Die Norm DIN EN ISO 9241-110 beschreibt dafür Grundsätze der Interaktion; die aktuelle Fassung nennt sieben: <strong>Aufgabenangemessenheit</strong> (nur die nötigen Schritte), <strong>Selbstbeschreibungsfähigkeit</strong> (man erkennt jederzeit, wo man ist und was man tun kann), <strong>Erwartungskonformität</strong> (Gewohntes verhält sich wie gewohnt), <strong>Erlernbarkeit</strong>, <strong>Steuerbarkeit</strong> (Tempo und Ablauf bestimmen, abbrechen, rückgängig machen), <strong>Robustheit gegen Benutzungsfehler</strong> (Fehler verhindern, leicht korrigieren) und <strong>Benutzerbindung</strong> (die Anwendung motiviert zur Nutzung). Ältere Lehrbücher nennen noch Fehlertoleranz, Individualisierbarkeit und Lernförderlichkeit.",
    "Für das Erscheinungsbild gelten Gestaltungsregeln: Zusammengehöriges steht nah beieinander und sieht ähnlich aus, Farben werden sparsam und einheitlich eingesetzt, Schrift ist ausreichend groß und kontrastreich, Fehlermeldungen sagen in Klartext, was passiert ist und wie man es behebt.",
    "Viele Anwendungen lassen sich an persönliche Vorlieben anpassen: Grundeinstellungen, Vorlagen, Startseiten, Symbolleisten, Tastenkürzel, Zoom und dunkler Modus. Wer das nutzt, arbeitet bequemer und schneller.",
  ],
  example:
    "<p>Statt „Fehler 0x80004005“ zeigt ein besserer Dialog: „Die Datei konnte nicht gespeichert werden, weil der USB-Stick entfernt wurde. Stecke ihn wieder ein und klicke auf Erneut versuchen.“ Das erfüllt Selbstbeschreibungsfähigkeit und Robustheit gegen Benutzungsfehler; „Abbrechen“ sichert die Steuerbarkeit.</p>",
  rule:
    "Gute Software ist aufgabenangemessen, selbstbeschreibend, erwartungskonform, erlernbar, steuerbar, robust gegen Benutzungsfehler und fördert die Benutzerbindung. Fehlermeldungen nennen Ursache und Lösung in Klartext.",
  terms: [
    ["Selbstbeschreibungsfähigkeit", "Man erkennt jederzeit, wo man ist, was passiert und was möglich ist."],
    ["Steuerbarkeit", "Nutzer bestimmen Ablauf und Tempo, können abbrechen und rückgängig machen."],
    ["Erwartungskonformität", "Die Anwendung verhält sich so, wie man es von gewohnten Anwendungen erwartet."],
  ],
  quiz: [
    "Ein Formular verliert bei einem Tippfehler alle Eingaben. Welcher Grundsatz ist verletzt?",
    "Robustheit gegen Benutzungsfehler",
    "Erwartungskonformität",
    "Benutzerbindung",
    "Ein kleiner Fehler darf nicht die ganze Arbeit zerstören; die Eingaben müssen erhalten und korrigierbar bleiben.",
  ],
  stations: [
    {
      goal: "Mache die Fehlermeldung beim Speichern verständlich.",
      options: ["„Fehler 0x80004005“", "Ursache und Lösung in Klartext mit „Erneut versuchen“", "Rotes Fenster, das blinkt"],
      outcomes: [
        "Niemand weiß, was passiert ist und was zu tun ist.",
        "Selbstbeschreibend: Ursache, Lösung und eine passende Schaltfläche.",
        "Auffällig, aber nicht verständlich; Blinken stört zusätzlich.",
      ],
      success: 1,
      draw: (choice) =>
        dialog("Speichern", [["Fehler 0x80004005"], ["Die Datei wurde nicht gespeichert: Der USB-Stick wurde entfernt.", "Stecke ihn wieder ein."], ["FEHLER!!! FEHLER!!!"]][choice], choice === 1 ? [["Abbrechen", "lab-shape"], ["Erneut versuchen", "lab-fill-ok"]] : [["OK", "lab-shape"]], choice === 2 ? "lab-fill-b" : "lab-plot-bg") +
        verdict(176, ["Nicht selbstbeschreibend.", "Klar und lösungsorientiert.", "Laut, aber unklar."][choice], choice === 1),
    },
    {
      goal: "Lass Nutzer einen langen Export jederzeit abbrechen.",
      options: ["Kein Abbrechen möglich", "Programm über den Task-Manager beenden", "Fortschrittsbalken mit „Abbrechen“"],
      outcomes: [
        "Nutzer sind dem Ablauf ausgeliefert.",
        "Möglich, aber Daten können verloren gehen.",
        "Steuerbar und selbstbeschreibend: Man sieht den Fortschritt und kann abbrechen.",
      ],
      success: 2,
      draw: (choice) =>
        dialog("Export", ["Exportiere 2 400 Datensätze …", choice === 2 ? "1 200 von 2 400 erledigt" : "Bitte warten"], choice === 2 ? [["Abbrechen", "lab-fill-ok"]] : [], "lab-plot-bg") +
        (choice === 2 ? rect(76, 90, 180, 14, "lab-bar-a", 'rx="7"') + rect(256, 90, 180, 14, "lab-shape", 'rx="7"') : "") +
        verdict(176, ["Nicht steuerbar.", "Abbruch nur mit Datenverlust.", "Steuerbar."][choice], choice === 2),
    },
    {
      goal: "Ordne „Speichern“ und „Abbrechen“ in allen Dialogen erwartungskonform an.",
      options: ["In jedem Dialog an anderer Stelle", "Immer gleich, mit gewohnten Beschriftungen", "Nur Symbole ohne Beschriftung"],
      outcomes: [
        "Nutzer klicken aus Gewohnheit daneben.",
        "Erwartungskonform: Überall gleiche Position und Begriffe.",
        "Unklare Symbole müssen erst gelernt werden.",
      ],
      success: 1,
      draw: (choice) =>
        [0, 1].map((k) => {
          const swap = choice === 0 && k === 1;
          const a = choice === 2 ? "✔" : "Speichern";
          const b = choice === 2 ? "✖" : "Abbrechen";
          return rect(16 + k * 250, 20, 230, 110, "lab-plot-bg", 'rx="8"') + text(30 + k * 250, 44, `Dialog ${k + 1}`, "lab-text-small lab-text-strong") +
            rect(30 + k * 250, 84, 95, 28, swap ? "lab-shape" : "lab-fill-ok", 'rx="6"') + text(77 + k * 250, 103, swap ? b : a, "lab-text-small", "middle") +
            rect(135 + k * 250, 84, 95, 28, swap ? "lab-fill-ok" : "lab-shape", 'rx="6"') + text(182 + k * 250, 103, swap ? a : b, "lab-text-small", "middle");
        }).join("") + verdict(160, ["Position wechselt.", "Einheitlich.", "Symbole ohne Text."][choice], choice === 1),
    },
  ],
  guided: [
    ["Ein Programm zeigt im Fenstertitel immer, in welchem Bearbeitungsschritt man ist. Welcher Grundsatz?", "Selbstbeschreibungsfähigkeit", "Benutzerbindung", "Steuerbarkeit", "Man erkennt jederzeit, wo man ist.", "Was weiß der Nutzer durch die Anzeige?"],
    ["Mit Strg+Z lässt sich der letzte Schritt rückgängig machen. Welcher Grundsatz?", "Steuerbarkeit", "Erwartungskonformität", "Aufgabenangemessenheit", "Nutzer behalten die Kontrolle über den Ablauf.", "Wer bestimmt, was passiert?"],
    ["Ein Bestellformular verlangt 14 Felder, obwohl 5 genügen. Welcher Grundsatz ist verletzt?", "Aufgabenangemessenheit", "Erlernbarkeit", "Robustheit gegen Benutzungsfehler", "Unnötige Schritte passen nicht zur Aufgabe.", "Braucht die Aufgabe das wirklich?"],
    ["Wie passt du eine Textverarbeitung an deine Vorlieben an?", "über Grundeinstellungen, Vorlagen und eine eigene Symbolleiste", "durch Neuinstallation", "gar nicht, Software ist fest", "Viele Anwendungen bieten individuelle Einstellungen.", "Wo findest du Optionen?"],
  ],
  transfer: [
    ["Eine App speichert das Geburtsdatum nur, wenn es exakt im Format TT.MM.JJJJ getippt wird, und sagt sonst „ungültig“. Was verbessert die Robustheit?", "Datumsauswahl anbieten oder mehrere Schreibweisen annehmen und das Format im Feld zeigen", "die Meldung rot färben", "das Feld entfernen", "Fehler werden vermieden oder leicht korrigierbar.", "Wie verhindert man den Fehler von vornherein?"],
    ["In einer Website liegt das Suchfeld oben rechts, in der App derselben Firma unten links. Welcher Grundsatz leidet?", "Erwartungskonformität", "Aufgabenangemessenheit", "Steuerbarkeit", "Gewohntes sollte an gewohnter Stelle sein.", "Was erwartet ein Nutzer?"],
    ["Eine Lernsoftware belohnt Fortschritte mit Abzeichen und zeigt den Lernstand. Welcher Grundsatz ist angesprochen?", "Benutzerbindung", "Robustheit gegen Benutzungsfehler", "Selbstbeschreibungsfähigkeit allein", "Die Anwendung motiviert zur weiteren Nutzung.", "Warum kommt man gern zurück?"],
    ["Wie beurteilt man eine Benutzeroberfläche nachvollziehbar?", "anhand der Grundsätze der Norm mit konkreten Beobachtungen", "nach dem eigenen Geschmack", "nach der Zahl der Farben", "Kriterien und Belege machen ein Urteil prüfbar.", "Was macht ein Urteil begründet?"],
  ],
});

// ─── Barrierefreiheit ────────────────────────────────────────────────────

export const barrierefreiheit = topic({
  id: "barrierefreiheit",
  title: "Barrierefreiheit",
  subtitle: "Oberflächen für alle Benutzergruppen gestalten",
  why: "Manche Menschen sehen oder hören schlecht, bedienen das Gerät nur per Tastatur oder lesen in einer Fremdsprache. Barrierefreie Software erreicht sie alle.",
  workshop: "Werkstatt: Kontrast von Schrift und Hintergrund",
  paragraphs: [
    "<strong>Barrierefrei</strong> ist eine Anwendung, wenn Menschen mit Behinderungen sie ohne besondere Erschwernis und ohne fremde Hilfe nutzen können. Die Richtlinien WCAG nennen vier Prinzipien: <strong>wahrnehmbar</strong> (z. B. Alternativtexte für Bilder, Untertitel für Videos, ausreichender Kontrast), <strong>bedienbar</strong> (alles auch per Tastatur, genug Zeit), <strong>verständlich</strong> (klare Sprache, vorhersehbares Verhalten, Hilfe bei Fehlern) und <strong>robust</strong> (funktioniert mit Hilfsmitteln wie Screenreadern).",
    "In Deutschland verpflichtet die Barrierefreie-Informationstechnik-Verordnung (BITV) öffentliche Stellen zu barrierefreien Websites und Apps; seit Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz auch für viele Produkte und Dienstleistungen von Unternehmen, z. B. Onlineshops.",
    "Den <strong>Kontrast</strong> misst man als Verhältnis der relativen Leuchtdichten: (L<sub>hell</sub> + 0,05) : (L<sub>dunkel</sub> + 0,05). Es reicht von 1 : 1 (gleiche Farbe) bis 21 : 1 (Schwarz auf Weiß). Normaler Text braucht mindestens 4,5 : 1, große Schrift 3 : 1. Information darf nie nur über die Farbe laufen: Ein Pflichtfeld bekommt zusätzlich ein Sternchen oder einen Text, weil Rot-Grün-Sehschwäche häufig ist.",
  ],
  example:
    "<p>Hellgraue Schrift (Grauwert 150) auf Weiß erreicht nur 2,96 : 1: zu wenig für Fließtext. Mit Grauwert 110 sind es 5,10 : 1 und damit genug. Im dunklen Modus erreicht Weiß auf Schwarz 21 : 1.</p>",
  rule:
    "Barrierefreie Oberflächen sind wahrnehmbar, bedienbar, verständlich und robust. Normaler Text braucht ein Kontrastverhältnis von mindestens 4,5 : 1; Bilder brauchen Alternativtexte; Farbe allein trägt keine Information.",
  terms: [
    ["WCAG-Prinzipien", "wahrnehmbar, bedienbar, verständlich, robust."],
    ["Kontrastverhältnis", "(L hell + 0,05) : (L dunkel + 0,05); mindestens 4,5 : 1 für Text."],
    ["Alternativtext", "beschreibt ein Bild für Screenreader und bei fehlender Anzeige."],
  ],
  quiz: [
    "Ein Formular markiert Pflichtfelder nur mit roter Schrift. Was ist das Problem?",
    "Menschen mit Rot-Grün-Sehschwäche erkennen die Markierung nicht.",
    "Rot ist für Formulare verboten.",
    "Der Kontrast ist immer zu hoch.",
    "Information darf nicht nur über Farbe vermittelt werden; ein Sternchen oder Text hilft allen.",
  ],
  lab: kontrastLab(),
  numeric: [
    numeric("kontrast", (rng, level) => {
      if (level === 1) {
        const hell = rng.pick([1, 0.9, 0.8]);
        const dunkel = rng.pick([0.05, 0.1, 0.15, 0.2]);
        const r = (hell + 0.05) / (dunkel + 0.05);
        return {
          prompt: "Berechne das Kontrastverhältnis von Schrift und Hintergrund.",
          given: [`relative Leuchtdichte hell: ${fmt(hell, 2)}`, `relative Leuchtdichte dunkel: ${fmt(dunkel, 2)}`],
          formulaHint: "Kontrast = (L hell + 0,05) : (L dunkel + 0,05).",
          fields: [numberField("Kontrast =", r, ": 1", 2, [{ value: hell / dunkel, hint: "Zu beiden Leuchtdichten wird 0,05 addiert." }])],
          steps: [`(${fmt(hell, 2)} + 0,05) : (${fmt(dunkel, 2)} + 0,05)`, `${fmt(hell + 0.05, 2)} : ${fmt(dunkel + 0.05, 2)}`, `<strong>${fmt(r, 2)} : 1</strong>`],
        };
      }
      const grau = rng.pick([100, 120, 140, 160]);
      const r = kontrast(grau, 255);
      return {
        prompt: `Eine Website zeigt Fließtext im Grauwert ${grau} auf Weiß (255). Die relative Leuchtdichte von Weiß ist 1. Berechne das Kontrastverhältnis und entscheide, ob es für normalen Text reicht.`,
        given: [`relative Leuchtdichte der Schrift: ${fmt(Math.round((((grau / 255 + 0.055) / 1.055) ** 2.4) * 1000) / 1000, 3)}`],
        fields: [
          numberField("Kontrast =", r, ": 1", 2, [], 0.02),
          { kind: "choice", label: "Reicht für normalen Text (4,5 : 1)?", options: ["ja", "nein"], correctIndex: r >= 4.5 ? 0 : 1 },
        ],
        steps: [`(1 + 0,05) : (L + 0,05)`, `≈ ${fmt(r, 2)} : 1`, `<strong>${fmt(r, 2)} : 1, ${r >= 4.5 ? "reicht" : "reicht nicht"}</strong>`],
      };
    }),
  ],
  guided: [
    ["Was braucht ein Bild auf einer barrierefreien Website?", "einen Alternativtext", "einen Rahmen", "eine Animation", "Screenreader lesen den Alternativtext vor.", "Wie erfährt ein blinder Mensch, was auf dem Bild ist?"],
    ["Welches Kontrastverhältnis braucht normaler Text mindestens?", "4,5 : 1", "1,5 : 1", "21 : 1", "4,5 : 1 ist die Mindestanforderung der Stufe AA.", "Zwischen 1 : 1 und 21 : 1 …"],
    ["Eine Website lässt sich nur mit der Maus bedienen. Welches Prinzip ist verletzt?", "bedienbar", "wahrnehmbar", "robust", "Alles muss auch per Tastatur erreichbar sein.", "Wer kann keine Maus benutzen?"],
    ["Welche Einstellung hilft Menschen mit Sehschwäche, ohne dass die Seite neu gestaltet wird?", "Zoom und größere Schrift im Browser", "Bilder ausblenden", "Ton einschalten", "Individuelle Einstellungen passen die Darstellung an.", "Was kann jeder selbst einstellen?"],
  ],
  transfer: [
    ["Ein Erklärvideo einer Behörde hat keine Untertitel. Wer ist benachteiligt und welches Prinzip ist verletzt?", "Gehörlose Menschen; wahrnehmbar", "Blinde Menschen; bedienbar", "niemand; robust", "Ohne Untertitel ist der Ton nicht wahrnehmbar.", "Wer kann den Ton nicht hören?"],
    ["Ein Onlineshop zeigt „nicht lieferbar“ nur durch einen grauen statt grünen Punkt. Was verbessert die Barrierefreiheit?", "zusätzlich den Text „nicht lieferbar“ anzeigen", "den Punkt größer machen", "die Seite heller machen", "Information nicht nur über Farbe vermitteln.", "Wie erkennt jemand ohne Farbsehen den Zustand?"],
    ["Schrift mit relativer Leuchtdichte 0,2 steht auf Weiß (1). Reicht der Kontrast für normalen Text?", "Nein, (1,05) : (0,25) = 4,2 : 1 liegt unter 4,5 : 1.", "Ja, jeder Kontrast über 1 reicht.", "Ja, weil 1 : 0,2 = 5 ist.", "Zu beiden Werten kommt 0,05 hinzu.", "Rechne mit der Formel, nicht mit dem einfachen Verhältnis."],
    ["Warum verbessert eine klare, einfache Sprache die Barrierefreiheit?", "Mehr Menschen verstehen die Inhalte, auch mit Lernschwierigkeiten oder wenig Deutschkenntnissen.", "Sie macht die Seite schneller.", "Sie ist für Screenreader verboten.", "Das Prinzip „verständlich“ betrifft auch die Sprache.", "Welches Prinzip betrifft Texte?"],
  ],
});
