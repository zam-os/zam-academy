import { caesar, gtinCheck } from "../lab/computing";
import { explorer, trial } from "../lab/explorer";
import { cc } from "./helpers";
import { topic } from "./topic";

export const encoding = [
  topic({
    id: "codierung", title: "Information codieren und prüfen", subtitle: "RGB, Strichcodes und GTIN-Prüfziffer",
    why: "Eine Kasse kann eine falsch eingegebene Nummer erkennen, bevor sie nach einem Produkt sucht.",
    paragraphs: [
      "Eine Codierung legt fest, wie Information dargestellt wird. Beim RGB-Farbcode stehen drei Zahlen für Rot, Grün und Blau. Ein Strichcode stellt eine Nummer als Muster aus Strichen und Zwischenräumen dar. Wer die Regeln kennt, kann die Information lesen.",
      "Bei einer GTIN multiplizierst du die Nutzstellen von rechts abwechselnd mit 3 und 1. Addiere die Produkte und ergänze bis zum nächsten Vielfachen von 10 oder um 0, wenn die Summe schon passt. Die Prüfziffer erkennt jede einzelne falsch eingegebene Ziffer. Vertauschungen können unbemerkt bleiben, etwa wenn zwei benachbarte Ziffern sich um 5 unterscheiden.",
    ],
    example: "<p>Bei der GTIN-8 mit Präfix 1234567 ergibt die gewichtete Summe 3 + 2 + 9 + 4 + 15 + 6 + 21 = 60. Die Prüfziffer ist 0; die vollständige Nummer lautet 12345670.</p>",
    rule: "Eine Prüfziffer prüft die Schreibweise einer Nummer. Sie belegt keine Herkunft.",
    terms: [["GTIN-Prüfziffer", "Ergänzung der gewichteten Summe zu einem Vielfachen von 10", "Die rechte Nutzstelle erhält Gewicht 3."]],
    quiz: ["Die gewichtete Nutzsumme ist 68. Welche Prüfziffer passt?", "2", "8", "0", "68 + 2 ergibt 70."],
    lab: explorer("codierung", "Scanner an der Kasse", "Darstellung", [
      {
        goal: "Vervollständige eine gültige GTIN-8", options: ["Letzte Ziffer: 0", "Letzte Ziffer: 5"], start: 0, success: 1,
        scene: (value) => {
          const prefix = "1234562";
          const entered = value ? 5 : 0;
          const valid = entered === gtinCheck(prefix);
          return { input: ["Scancode", prefix + entered], process: ["Prüfziffer", String(gtinCheck(prefix))], output: ["Kasse", valid ? "Formell gültig" : "Eingabefehler"],
            summary: valid ? "Die Prüfziffer stimmt mit der Berechnung überein." : "Die Prüfziffer passt nicht zum Präfix." };
        },
      },
      trial("Mische Gelb aus Licht", ["RGB(0, 0, 255)", "RGB(255, 255, 0)"], "Rot · Grün · Blau", "Additive Farbmischung", ["Nur Blau ist aktiv.", "Rot und Grün ergeben Gelb."], 1),
      trial("Zeige eine übersehene Vertauschung", ["1 und 2 tauschen", "1 und 6 tauschen"], "Benachbarte Nutzstellen", "Gewichtsdifferenz 2", ["Die Summe ändert sich um 2.", "Die Summe ändert sich um 10."], 1),
    ]),
    variants: {
      guided: [
        cc("Welche Prüfziffer ergänzt die gewichtete Summe 73?", "7", ["3", "0"], "73 + 7 ergibt 80.", "Ergänze bis zum nächsten Vielfachen von 10."),
        cc("Welcher RGB-Wert zeigt nur Rot?", "RGB(255, 0, 0)", ["RGB(0, 255, 0)", "RGB(0, 0, 255)"], "Rot steht an der ersten Stelle.", "Lies R, G und B in dieser Reihenfolge."),
      ],
      transfer: [
        cc("Ein Buchungssystem erhält einen gültig aufgebauten Code. Was kann es daraus allein folgern?", "Der Code besteht die Formprüfung.", ["Die Buchung ist bezahlt.", "Die Person hat ihre Identität nachgewiesen."], "Die Prüfziffer enthält keine Angaben über Zahlung oder Identität.", "Untersuche, welche Daten geprüft wurden."),
        cc("Zwei Nachbarstellen mit Differenz 1 werden vertauscht. Ändert sich die gewichtete Summe modulo 10?", "Ja, die Änderung beträgt 2 oder −2.", ["Nein, jede Vertauschung bleibt unsichtbar.", "Ja, die Änderung ist immer 10."], "Die beiden Gewichte unterscheiden sich um 2.", "Multipliziere Gewichtsdifferenz und Zifferndifferenz."),
      ],
    },
    guided: [
      cc("Welches Gewicht hat die rechte Nutzstelle vor der Prüfziffer?", "3", ["1", "10"], "Die Gewichte starten rechts mit 3.", "Beginne direkt links der Prüfziffer."),
      cc("Welcher RGB-Wert zeigt nur Grün?", "RGB(0, 255, 0)", ["RGB(255, 0, 0)", "RGB(0, 0, 255)"], "Der zweite Kanal ist Grün.", "Lies die Buchstabenfolge RGB."),
    ],
    transfer: [
      cc("Bei einer passenden GTIN erscheint das falsche Produkt. Was konnte die Prüfung erkennen?", "Nur die formelle Gültigkeit der Nummer", ["Die Echtheit des Produkts", "Die Identität des Verkäufers"], "Eine Prüfgleichung erkennt viele Tippfehler, aber keine richtige Zuordnung.", "Welche Daten sieht die Prüfung?"),
      cc("Zwei benachbarte Ziffern werden getauscht. Ihre Differenz ist 5. Was kann passieren?", "Die Prüfziffer bleibt gleich.", ["Die Prüfziffer steigt zwingend um 5.", "Die Prüfziffer muss verschwinden."], "Der Summenunterschied beträgt 2 · 5, also ein Vielfaches von 10.", "Betrachte den Rest modulo 10."),
    ],
  }),
  topic({
    id: "zahlensysteme", title: "Binär und hexadezimal rechnen", subtitle: "Stellenwerte, Bit und Byte",
    why: "Mit einer hexadezimalen Schreibweise kannst du Bitmuster kürzer lesen.",
    paragraphs: [
      "Im Binärsystem stehen rechts die Stellenwerte 1, 2, 4, 8 und so weiter. Ein Bit kann 0 oder 1 sein; acht Bits bilden ein Byte. Im Hexadezimalsystem sind die Stellenwerte 1, 16, 256 und so weiter. A bis F bezeichnen die Ziffernwerte 10 bis 15.",
      "Teile ein Bitmuster von rechts in Vierergruppen; ergänze links Nullen. Jede Gruppe ergibt eine Hexziffer. Für die Umkehr schreibst du jede Hexziffer als vier Bits und kannst führende Nullen bei natürlichen Zahlen weglassen.",
    ],
    example: "<p>0010 1101 ist 2D: 0010 = 2, 1101 = 13 = D. Der Dezimalwert ist 2 · 16 + 13 = 45.</p>",
    rule: "Vier Bits entsprechen genau einer Hexziffer.",
    terms: [["Stellenwert", "Ziffernwert · Basis hoch Position", "Die Position rechts ist 0."]],
    quiz: ["Welche Bitgruppe gehört zu A?", "1010", "1001", "1111", "A steht für 10 = 8 + 2."],
    lab: explorer("zahlensysteme", "Ein Byte in drei Schreibweisen", "Wert", [
      { goal: "Zeige das Bitmuster 0010 1101", options: ["29", "45", "54"], start: 0, success: 1,
        scene: (index) => {
          const value = [29, 45, 54][index];
          const binary = value.toString(2).padStart(8, "0").replace(/(.{4})(.{4})/, "$1 $2");
          return { input: ["Dezimal", String(value)], process: ["Binär", binary], output: ["Hex", value.toString(16).toUpperCase()], summary: `${value} ergibt ${binary}.` };
        },
      },
      trial("Lies den Wert der linken 1", ["Gewicht 1", "Gewicht 8"], "1001", "Vierte Stelle von rechts", ["1 ist der Wert ganz rechts.", "8 + 1 ergibt 9."], 1),
      trial("Nutze die ganze Breite eines Bytes", ["Hex 0F", "Hex FF"], "Größter natürlicher Wert in acht Bits", "Jede Hexziffer wird F.", ["15 mit führenden Nullen", "255 in acht Einsen"], 1),
    ]),
    variants: {
      guided: [
        cc("Welchen Dezimalwert hat 1100?", "12", ["10", "6"], "Die Einsen stehen bei 8 und 4.", "Addiere nur belegte Stellen."),
        cc("Welchen Dezimalwert hat Hex 2F?", "47", ["45", "32"], "2 · 16 + 15 ergibt 47.", "F hat den Ziffernwert 15."),
      ],
      transfer: [
        cc("Ein Sensor soll 64 Zustände übertragen. Wie viele Bits braucht er mindestens?", "6", ["5", "7"], "Sechs Bits ergeben 64 Muster.", "Verdopple die Musterzahl für jedes weitere Bit."),
        cc("Der Sensor sendet 1010 0011. Welche Hexzahl schreibt dieselben Bits?", "A3", ["3A", "A2"], "1010 entspricht A und 0011 entspricht 3.", "Ordne jede Vierergruppe einer Hexziffer zu."),
      ],
    },
    guided: [
      cc("Welchen Dezimalwert hat 1011?", "11", ["10", "8"], "8 + 2 + 1 = 11.", "Markiere die Stellen mit einer 1."),
      cc("Welchen Dezimalwert hat Hex 3A?", "58", ["40", "310"], "3 · 16 + 10 = 58.", "A trägt den Wert 10."),
    ],
    transfer: [
      cc("Eine Statusanzeige braucht 32 Zustände. Wie viele Bits sind mindestens nötig?", "5", ["4", "6"], "Vier Bits haben 16 Muster, fünf haben 32.", "Verdopple die Anzahl pro zusätzlichem Bit."),
      cc("Ein Byte zeigt 1001 1110. Welche Kurzschreibweise passt?", "9E", ["E9", "9F"], "1001 = 9 und 1110 = 14 = E.", "Teile an der Mitte des Bytes."),
    ],
  }),
  topic({
    id: "caesar", title: "Caesar-Verschlüsselung", subtitle: "Verschieben, zurückdrehen und die Sicherheit beurteilen",
    why: "Am Caesar-Modell erkennst du, warum ein sehr kleiner Schlüsselraum für vertrauliche Daten ungeeignet ist.",
    paragraphs: [
      "Bei Caesar ordnest du A bis Z die Zahlen 0 bis 25 zu. Zum Verschlüsseln addierst du einen festen Schlüssel k, zum Entschlüsseln ziehst du ihn ab. Nach Z geht es wieder mit A weiter. Das ist symmetrisch, weil beide Seiten denselben geheimen Schlüssel verwenden.",
      "Brute Force bedeutet, alle Möglichkeiten eines Schlüsselraums zu berücksichtigen. Caesar hat mit der Identität nur 26 verschiedene Verschiebungen. Bei der Sicherheitsbewertung zählt auch, dass gleich häufige Buchstaben gleich verschoben werden. Das Modell dient der Erklärung historischer Verfahren.",
    ],
    example: "<p>Mit k = 3 wird Z zu C: 25 + 3 = 28, Rest 2. Beim Rückweg wird aus C wieder Z. Die Funktion verarbeitet einen Index 0 bis 25 und einen ganzzahligen Schlüssel.</p><pre><code>function verschiebe(index, k) {\n  return ((index + k) % 26 + 26) % 26;\n}</code></pre>",
    rule: "Für denselben Schlüssel heben sich Hin- und Rückverschiebung auf.",
    terms: [["Schlüsselraum", "Menge möglicher Schlüssel", "Bei Caesar gibt es höchstens 26 unterschiedliche Verschiebungen."]],
    quiz: ["Was wird aus Y mit k = 3?", "B", "A", "C", "Von Y geht es über Z und A zu B."],
    lab: explorer("caesar", "Ein drehbares Alphabet", "Schlüssel", [
      {
        goal: "Verschiebe Z nach C", options: ["k = 1", "k = 3", "k = 4"], start: 0, success: 1,
        scene: (index) => {
          const key = [1, 3, 4][index];
          return { input: ["Klartext", "XYZ"], process: ["Verschiebung", `k = ${key}`],
            output: ["Geheimtext", caesar("XYZ", key)], summary: `Z wird bei k = ${key} zu ${caesar("Z", key)}.` };
        },
      },
      trial("Kehre die Richtung um", ["+3", "−3"], "C wurde mit k = 3 codiert.", "Entschlüsseln", ["C wird weiter zu F verschoben.", "C wird zu Z zurückgeschoben."], 1),
      trial("Zähle alle verschiedenen Schlüssel", ["25 mit Identität", "26 mit Identität"], "Ganzes Alphabet", "k = 0 zählt mit.", ["Eine Verschiebung fehlt.", "k = 0 bis k = 25 ergeben 26 Einstellungen."], 1),
    ]),
    variants: {
      guided: [
        cc("Was wird mit k = 3 aus X?", "A", ["Z", "B"], "X → Y → Z → A.", "Nach Z beginnt das Alphabet erneut."),
        cc("Ein Text wurde mit k = 7 verschoben. Welche Rechnung kehrt das um?", "7 modulo 26 abziehen", ["7 modulo 26 addieren", "Den Index durch 7 teilen"], "Die Gegenrichtung macht die Verschiebung rückgängig.", "Drehe die Richtung um."),
      ],
      transfer: [
        cc("Welche Verschiebung ist gleichwertig zu k = 31?", "k = 5", ["k = 3", "k = 25"], "31 = 26 + 5. Eine volle Runde ändert keinen Buchstaben.", "Vergleiche den Rest bei Division durch 26."),
        cc("Was passiert mit zwei gleichen Buchstaben unter demselben Caesar-Schlüssel?", "Sie bleiben im Geheimtext gleich.", ["Sie werden immer zu zwei verschiedenen Buchstaben.", "Nur der erste wird verschoben."], "Caesar wendet dieselbe Abbildung auf jeden Buchstaben an.", "Vergleiche beide Eingaben an derselben Stelle des Alphabets."),
      ],
    },
    guided: [
      cc("Was wird mit k = 2 aus Z?", "B", ["A", "X"], "Z → A → B.", "Wickle nach Z um."),
      cc("Verschlüsselt wurde mit k = 4. Welche Rechenoperation entschlüsselt?", "4 abziehen modulo 26", ["4 addieren modulo 26", "Durch 4 teilen"], "Die Subtraktion kehrt die Nutzung des Schlüssels um.", "Kehre die Verschiebung um."),
    ],
    transfer: [
      cc("Zwei Schlüssel lauten 4 und 30. Warum ergeben sie denselben Geheimtext?", "Sie unterscheiden sich um eine volle Runde.", ["Beide sind zweistellig.", "Caesar ignoriert alle Schlüssel über 9."], "30 und 4 haben denselben Rest modulo 26.", "Berechne 30 − 4."),
      cc("Eine App schützt ein vertrauliches Dokument nur mit Caesar. Welche Eigenschaft spricht gegen diesen Schutz?", "Der Schlüsselraum ist sehr klein.", ["Die Nachricht kann Leerzeichen enthalten.", "Der Klartext ist länger als der Schlüssel."], "Schon theoretisch fasst der ganze Raum nur 26 Verschiebungen.", "Vergleiche Anzahl möglicher Schlüssel und Sicherheitsanspruch."),
    ],
  }),
  topic({
    id: "signaturen", title: "Schlüssel, Signatur und Zertifikat", subtitle: "Vertraulichkeit, Integrität und Herkunft",
    why: "Lesbarkeit und die Frage, von wem ein Dokument stammt, sind verschiedene Sicherheitsziele.",
    paragraphs: [
      "Symmetrische Verschlüsselung nutzt ein gemeinsames Geheimnis. Asymmetrische Verschlüsselung nutzt ein Schlüsselpaar: Wenn alle mit Leas öffentlichem Schlüssel für sie verschlüsseln, entschlüsselt Lea mit ihrem privaten Schlüssel.",
      "Beim digitalen Signieren erzeugt die Absenderin mit ihrem privaten Signaturschlüssel eine Signatur des Dokuments, bei vielen Verfahren über einen kryptografischen Hash. Die Empfängerin prüft Dokument und Signatur mit dem öffentlichen Schlüssel. Ein Zertifikat bindet einen öffentlichen Schlüssel an eine Identität, sofern die Prüfung und Vertrauenskette stimmen.",
    ],
    example: "<p>Lea signiert eine Stundenplan-Datei. Schon eine Änderung des Raumnamens verändert die geprüften Daten. Die Signaturprüfung schlägt fehl. Eine gültige Signatur macht die Datei selbst weiterhin lesbar.</p>",
    rule: "Verschlüsselung schützt die Vertraulichkeit; eine gültige Signatur stützt Integrität und Herkunft.",
    terms: [["Kryptografischer Hash", "Kurzer Prüfwert aus dem Dokument", "Ein verändertes Dokument soll praktisch keinen identischen Prüfwert liefern."]],
    quiz: ["Mit welchem Schlüssel prüfst du Leas Signatur?", "Mit Leas öffentlichem Schlüssel", "Mit deinem privaten Schlüssel", "Mit Leas privatem Schlüssel", "Der private Signaturschlüssel bleibt bei Lea."],
    lab: explorer("signaturen", "Stundenplan auf dem Prüfstand", "Prüfung", [
      trial("Decke eine Änderung auf", ["Original", "Raum geändert"], "Datei und vorhandene Signatur", "Prüfe mit Leas öffentlichem Schlüssel.", ["Die Signatur passt.", "Daten und Signatur passen nicht zusammen."], 1),
      trial("Prüfe die behauptete Identität", ["Beliebigen Schlüssel akzeptieren", "Vertrauenswürdiges Zertifikat prüfen"], "Ein Schlüssel behauptet, Lea zu sein.", "Identität und Gültigkeit", ["Die Zugehörigkeit ist offen.", "Die geprüfte Bindung stützt die Zuordnung."], 1),
      trial("Wähle vertrauliche Zustellung", ["Nur signieren", "Für Lea verschlüsseln"], "Nur Lea soll lesen.", "Schlüssel der Empfängerin", ["Die Datei bleibt für Dritte lesbar.", "Leas privater Schlüssel entschlüsselt."], 1),
    ]),
    variants: {
      guided: [
        cc("Wer darf den öffentlichen Prüfschlüssel einer Signatur haben?", "Alle, die die Signatur prüfen sollen.", ["Nur die signierende Person.", "Nur eine Person, die das Dokument entschlüsselt."], "Der Prüfschlüssel ist öffentlich.", "Trenne Prüfen und Signieren."),
        cc("Ein fremder Text soll nur für Amir lesbar sein. Welcher Schlüssel passt beim Verschlüsseln?", "Amirs öffentlicher Verschlüsselungsschlüssel", ["Amirs privater Signaturschlüssel", "Ein beliebiger öffentlicher Schlüssel"], "Amir kann mit seinem privaten Gegenstück entschlüsseln.", "Wähle das Schlüsselpaar des Empfängers."),
      ],
      transfer: [
        cc("Eine gültige Signatur passt nach einer Dateikorrektur nicht mehr. Was muss die Herausgeberin tun?", "Die geänderte Datei neu signieren.", ["Nur den alten Dateinamen wiederherstellen.", "Den öffentlichen Schlüssel an die Datei anhängen."], "Die Signatur bezieht sich auf den konkreten Dateiinhalt.", "Frage, welche Daten die Signatur prüft."),
        cc("Ein Bericht soll öffentlich lesbar sein, Änderungen sollen auffallen. Welche Maßnahme erfüllt das?", "Eine digitale Signatur für den Bericht veröffentlichen.", ["Den Bericht für eine einzige Empfängerin verschlüsseln.", "Den Bericht in RGB umwandeln."], "Alle können ihn lesen und die Signatur prüfen.", "Trenne Vertraulichkeit und Integrität."),
      ],
    },
    guided: [
      cc("Welcher Schlüssel erzeugt Leas Signatur?", "Leas privater Signaturschlüssel", ["Leas öffentlicher Schlüssel", "Der öffentliche Schlüssel der Leserin"], "Nur Lea soll diese Signatur erzeugen können.", "Denke an das Geheimnis auf Absenderseite."),
      cc("Welches Ziel erfüllt Verschlüsseln für Lea?", "Vertraulichkeit gegenüber Dritten", ["Automatisch belegte Urheberschaft", "Geringere Dateigröße"], "Dritte haben Leas privaten Schlüssel nicht.", "Frage, wer lesen kann."),
    ],
    transfer: [
      cc("Ein unbekannter Schlüssel prüft eine Unterschrift erfolgreich. Was fehlt zur Zuordnung an Lea?", "Eine vertrauenswürdige Bindung des Schlüssels an Lea", ["Ein längerer Dateiname", "Ein zweiter Hash ohne Schlüssel"], "Die mathematische Prüfung sagt zunächst nur, dass die Signatur zum Schlüssel passt.", "Prüfe die Identität hinter dem Schlüssel."),
      cc("Ein Team möchte eine öffentliche Datei unverändert und mit überprüfbarer Herkunft verteilen. Was passt?", "Digital signieren", ["Mit einem geheimen Schlüssel einer einzelnen Person verschlüsseln", "Einfach in Hex umwandeln"], "Eine Signatur kann öffentlich überprüft werden.", "Trenne lesbare Veröffentlichung von Authentifizierung."),
    ],
  }),
];
