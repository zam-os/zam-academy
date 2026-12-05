import { arrayLab } from "../lab/array-lab";
import { membersLab } from "../lab/member-lab";
import { box, outcome, step, visualWorkshop } from "../lab/visual-workshop";
import type { Stage } from "../model/types";
import {
  cases,
  cc,
  code,
  explain,
  lesson,
  numberField,
  practice,
  shortAnswer,
  task,
  withSlips,
} from "./helpers";

const id = "oop";
const arrayRule =
  "In einem Java-Array mit n Elementen sind die gültigen Indizes 0 bis n − 1.";
const refRule =
  "Ein Referenzattribut speichert den Verweis auf ein Objekt des passenden Typs; ein Feld kann mehrere solche Verweise halten.";
const callRule =
  "Rufe eine öffentliche Methode am zuständigen Objekt auf. Dieses Objekt prüft und ändert seinen eigenen Zustand.";
const insertRule =
  "Suche nach der Mitgliedsnummer und nach freien Plätzen. Ändere das Register nur, wenn die Operation zulässig ist.";
const editRule =
  "Suche das Mitglied über seine stabile Nummer und ändere seine Daten durch eine geprüfte Methode.";
const polyRule =
  "Bei einer überschriebenen Instanzmethode entscheidet der tatsächliche Objekttyp, welche Implementierung läuft.";

export const STAGE_OOP: Stage = {
  id,
  stageNumber: 2,
  module: "2",
  accent: "#147a64",
  icon: "🧩",
  title: "Objektorientierte Programmierung",
  subtitle: "Java-Objekte verbinden und verwalten",
  badgeTitle: "Objekte modellieren",
  lehrplanLabel: "Inf10 LB 2 · ca. 27 Std.",
  lessons: [
    lesson(id, "2", 7, {
      id: "inf10-array",
      title: "Arrays und Indizes",
      subtitle: "Gleichartige Werte gezielt speichern und lesen",
      why: "Mit einem Index greifst du direkt auf den Messwert eines bestimmten Tages zu.",
      rule: arrayRule,
      terms: [
        ["Index", "werte[0]", "Die Positionsnummer startet in Java bei 0."],
        [
          "Länge",
          "werte.length",
          "Anzahl der Plätze; die Länge ändert sich nach dem Anlegen nicht.",
        ],
      ],
      html: explain(
        [
          "Ein Array speichert gleichartige Elemente in einer festen Anzahl von Plätzen. Ein eindimensionales Array hat eine Reihe von Plätzen, auf die du über einen einzelnen Index zugreifst. Bei einem Array aus int-Werten speichert jeder Platz eine Ganzzahl.",
          `Mit ${code("int[] werte = {18, 12, 21, 15};")} legst du vier Werte an. Die Länge ist vier. Der größte gültige Index ist drei. Beim Durchlaufen prüfst du ${code("i < werte.length")}; mit kleiner oder gleich würdest du einen Platz hinter dem Ende ansprechen.`,
        ],
        `<p>${code("werte[2] = 24;")} ersetzt nur das dritte Element. Das Feld lautet danach 18, 12, 24, 15. ${code("werte[4]")} löst in Java einen Fehler aus, weil nur die Indizes 0 bis 3 existieren.</p>`,
        arrayRule,
      ),
      quiz: [
        "Wie greifst du bei Länge 4 auf den letzten Platz zu?",
        "werte[3]",
        "werte[4]",
        "werte[1]",
        "Index 0 zählt als erster Platz, deshalb ist der letzte Index bei Länge 4 gleich 3.",
      ],
      lab: arrayLab,
      exercises: [
        shortAnswer(
          "array-grenze",
          (rng) => {
            const n = rng.int(3, 10);
            return task({
              prompt: `Ein Array hat ${n} Plätze. Gib seinen letzten gültigen Index an.`,
              hint: "Die Zählung beginnt mit 0.",
              steps: ["Ziehe von der Länge 1 ab."],
              result: String(n - 1),
              fields: [
                withSlips(numberField("Index", n - 1), [
                  n,
                  "Das ist die Länge. Index 0 belegt bereits den ersten Platz.",
                ]),
              ],
            });
          },
          (rng) => {
            const n = rng.int(5, 12);
            const day = rng.int(2, n - 1);
            return task({
              prompt: `Eine Reihe von ${n} Tageswerten beginnt am Montag; der Montag liegt bei Index 0. Du willst den ${day}. gespeicherten Tageswert ersetzen. An welchen Index schreibst du?`,
              hint: "Unterscheide die laufende Nummer des Werts vom Java-Index.",
              steps: [
                "Der erste Wert steht bei 0 und jeder weitere Index wächst um 1.",
              ],
              result: String(day - 1),
              fields: [
                withSlips(numberField("Index", day - 1), [
                  day,
                  "Damit würdest du den darauffolgenden Tageswert ersetzen.",
                ]),
              ],
            });
          },
        ),
        cases(
          "array-schleife",
          [
            cc(
              "Welche Bedingung lässt eine Schleife mit i = 0 über alle Plätze laufen?",
              "i < werte.length",
              ["i <= werte.length", "i > werte.length"],
              "Sie beendet die Schleife vor dem ersten ungültigen Index.",
              "Die Länge ist kein gültiger Index.",
            ),
          ],
          [
            cc(
              "temp hat fünf Messwerte. Welche Anweisung ersetzt den vorletzten durch 20?",
              "temp[3] = 20;",
              ["temp[4] = 20;", "temp[5] = 20;"],
              "Der letzte Index ist 4, der vorletzte 3.",
              "Bestimme das Ende relativ zur Länge.",
            ),
          ],
        ),
      ],
    }),
    lesson(id, "2", 8, {
      id: "inf10-referenzen",
      title: "Objektbeziehungen als Referenzen",
      subtitle: "Klassen als Datentypen im Fahrradverleih",
      why: "Wenn eine Ausleihe ein Fahrrad referenziert, kann sie mit genau diesem Fahrrad arbeiten.",
      rule: refRule,
      terms: [
        [
          "Referenztyp",
          "Fahrrad",
          "Ein Attribut dieses Typs verweist auf ein Fahrradobjekt oder enthält null.",
        ],
        [
          "Mehrere Partner",
          "Fahrrad[]",
          "Ein Feld von Referenzen kann mehrere Fahrräder eines Verleihs aufnehmen.",
        ],
      ],
      html: explain(
        [
          "Eine Klasse dient in Java auch als Datentyp. Eine Variable vom Typ Fahrrad enthält eine Referenz auf ein konkretes Fahrradobjekt oder null. Zwei Variablen können dasselbe Objekt referenzieren. Dann ist eine Zustandsänderung am selben Objekt über beide Verweise sichtbar.",
          "Lies zuerst die Kardinalität und entscheide dann über die Repräsentation. Eine erforderliche einzelne Beziehung kann der Konstruktor setzen und auf einen vorhandenen Partner prüfen. Eine optionale Beziehung kann null zulassen. Mehrere Partner lassen sich zum Beispiel in einem Feld von Referenzen verwalten; dessen Länge begrenzt die konkrete Umsetzung.",
        ],
        `<p>Die Ausleihe B7 hat genau ein Fahrrad. Das Attribut ${code("private final Fahrrad rad;")} hält dessen Referenz. Der Verleih kann mehrere Fahrräder besitzen und nutzt etwa ${code("private Fahrrad[] raeder;")}. Wenn der Verleih R3 in seinem Feld hält und B7 auf R3 verweist, handelt es sich in beiden Fällen um dasselbe Fahrradobjekt.</p>`,
        refRule,
      ),
      quiz: [
        "Was enthält eine Variable vom Typ Fahrrad in Java?",
        "Eine Referenz auf ein Fahrradobjekt oder null",
        "Eine Kopie aller Fahrradobjekte",
        "Zwingend eine ganze Nummer",
        "Die Klasse Fahrrad ist ein Referenztyp. Eine weitere Variable kann auf dasselbe Objekt zeigen.",
      ],
      lab: visualWorkshop(
        "referenzen",
        "Verweise im Fahrradverleih",
        "Verfolge, auf welche Objekte die Attribute zeigen.",
        [
          step(
            "Ein Fahrrad pro Ausleihe speichern",
            "Welcher Typ passt zu Ausleihe.rad?",
            box("ausleihe7", "rad = ?"),
            box("r3:Fahrrad", "Nummer = 3"),
            "Genau ein Partner",
            [
              outcome(
                "Fahrrad",
                "Die Ausleihe kann genau dieses Fahrrad referenzieren.",
                box(
                  "ausleihe7.rad → r3",
                  "Ausleihe und Verleih können r3 gemeinsam kennen.",
                ),
              ),
              outcome(
                "Fahrrad[]",
                "Das Feld wäre eine Struktur für mehrere Referenzen.",
              ),
              outcome("String", "Der Text enthält keinen Java-Verweis auf r3."),
            ],
            0,
          ),
          step(
            "Mehrere Fahrräder verwalten",
            "Welcher Typ kann mehrere Fahrräder halten?",
            box("verleih", "raeder = ?"),
            box("Fahrräder", "r3", "r7"),
            "Kardinalität 0..*",
            [
              outcome("Fahrrad", "Eine Referenz zeigt nur auf ein Objekt."),
              outcome(
                "Fahrrad[]",
                "Jeder belegte Platz hält einen Verweis.",
                box("Verleih.raeder", "[0] → r3 · [1] → r7"),
              ),
              outcome(
                "boolean",
                "Ein Wahrheitswert trägt keine Objektreferenz.",
              ),
            ],
            1,
          ),
          step(
            "Zwei Referenzen verfolgen",
            "Was sieht die Ausleihe, wenn der Verleih r3 sperrt?",
            box("verleih.raeder[0]", "→ r3"),
            box("ausleihe7.rad", "→ r3"),
            "Beide Verweise führen zum selben Objekt",
            [
              outcome(
                "Die Ausleihe sieht ein neues Fahrrad.",
                "Der Verweis blieb unverändert.",
              ),
              outcome(
                "Die Ausleihe sieht weiterhin frei.",
                "Es wurde keine Kopie erzeugt.",
              ),
              outcome(
                "Die Ausleihe sieht r3 gesperrt.",
                "Beide Referenzen führen zu r3 mit seinem neuen Zustand.",
                box("r3:Fahrrad", "gesperrt = true"),
              ),
            ],
            2,
          ),
        ],
      ),
      exercises: practice(
        "referenz",
        [
          cc(
            "Ausleihe.rad und Verleih.raeder[0] zeigen auf r3. Wie oft existiert r3?",
            "Einmal",
            ["Zweimal", "Keinmal"],
            "Es gibt zwei Referenzen, aber ein gemeinsames Objekt.",
            "Zähle Objekte statt Variablen.",
          ),
          cc(
            "Der Hausmeister ist für einen Raum optional. Wodurch lässt sich fehlende Zuordnung in Java ausdrücken?",
            "Referenz enthält null",
            ["Eine Kopie des Raums", "Mit der Zahl 1"],
            "Der Verweis ist optional und zeigt noch auf kein Objekt.",
            "Betrachte den Zustand des Referenzattributs.",
          ),
        ],
        [
          cc(
            "Reservierung.r und Kalender.raeume[0] verweisen auf denselben Raum. Wer kann eine Änderung am Objekt beobachten?",
            "Beide über ihre jeweiligen Referenzen",
            ["Nur Kalender", "Nur eine neu angelegte Kopie"],
            "Es existiert ein gemeinsames Raumobjekt.",
            "Verfolge die Pfeile zum Objekt.",
          ),
          cc(
            "Ein Verein hat maximal zwölf Teams. Welcher Typ passt zum Attribut, wenn der Verein direkt auf die Teams zugreifen soll?",
            "Team[] mit zwölf Plätzen",
            ["String mit Vereinsname", "Eine einzelne Referenz Team"],
            "Ein Array kann bis zu zwölf Teamreferenzen halten.",
            "Übersetze die obere Grenze in Plätze.",
          ),
        ],
      ),
    }),
    lesson(id, "2", 9, {
      id: "inf10-methodenaufruf",
      title: "Methodenaufrufe und Datenkapselung",
      subtitle: "Wer darf den Zustand ändern?",
      why: "Das Fahrrad selbst kann prüfen, ob eine Ausleihe erlaubt ist. Andere Objekte müssen diese Regel nicht nachbauen.",
      rule: callRule,
      terms: [
        [
          "Methodenaufruf",
          "rad.verleihen()",
          "rad ist der Empfänger. Die Methode gibt hier einen Erfolg als boolean zurück.",
        ],
        [
          "Datenkapselung",
          "private boolean frei",
          "Ein öffentlicher Methodenaufruf kann den Zugriff kontrolliert erlauben.",
        ],
      ],
      html: explain(
        [
          "Objekte kommunizieren über Methodenaufrufe. In rad.verleihen() ist rad der Empfänger. Ist das Attribut frei privat, können andere Klassen es nicht direkt verändern. Eine öffentliche Methode stellt einen kontrollierten Zugang bereit. Sie kann eine Regel prüfen, bevor sie den Zustand ändert.",
          "Ein Rückgabewert meldet dem aufrufenden Objekt, was passiert ist. So kann der Verleih eine Buchungsbestätigung anzeigen, wenn das Fahrrad die Ausleihe akzeptiert. Eine unbeschränkte Methode setzeFrei würde die Regel umgehen; benenne die öffentliche Methode nach dem zulässigen Fachvorgang.",
        ],
        `<p>Der Verleih ruft ${code("rad.verleihen()")} auf.</p><pre><code>private boolean frei = true;

public boolean verleihen() {
    if (!frei) return false;
    frei = false;
    return true;
}</code></pre><p>Beim ersten Aufruf wird frei auf false gesetzt und true zurückgegeben. Beim zweiten bleibt der Zustand false und die Methode meldet false.</p>`,
        callRule,
      ),
      quiz: [
        "Wann ändert verleihen() den Zustand?",
        "Wenn das Fahrrad frei ist",
        "Bei jedem Aufruf",
        "Nur wenn der Verleih frei direkt auf true setzt",
        "Die Methode prüft den internen Zustand und meldet bei einem bereits verliehenen Fahrrad false.",
      ],
      lab: visualWorkshop(
        "methodenaufruf",
        "Nachricht an das Fahrrad",
        "Verfolge Empfänger, Prüfung und Rückmeldung.",
        [
          step(
            "Empfänger des Aufrufs bestimmen",
            "Wer führt verleihen() aus?",
            box("verleih", "rad.verleihen()"),
            box("rad:Fahrrad", "frei = true"),
            "Methodenaufruf",
            [
              outcome(
                "Das Rad",
                "Die Referenz links vom Punkt bestimmt den Empfänger.",
                box("rad.verleihen()", "Empfänger: rad"),
              ),
              outcome(
                "Der Verleih",
                "Er startet den Aufruf, das Fahrrad führt ihn aus.",
              ),
              outcome(
                "Das Feld frei",
                "Das Feld hält einen Wahrheitswert und empfängt keinen Aufruf.",
              ),
            ],
            0,
          ),
          step(
            "Zweiten Aufruf verfolgen",
            "Was meldet das geliehene Rad?",
            box("verleih", "rad.verleihen()"),
            box("rad:Fahrrad", "frei = false"),
            "Regel: nur freie Räder verleihen",
            [
              outcome(
                "true, frei bleibt false",
                "true würde fälschlich Erfolg melden.",
              ),
              outcome(
                "false, frei bleibt false",
                "Die Prüfung weist den zweiten Aufruf ab.",
                box("Aufruf abgelehnt", "Rückgabe false · frei bleibt false"),
              ),
              outcome(
                "false, frei wird true",
                "Ein abgelehnter Aufruf ändert den Zustand hier nicht.",
              ),
            ],
            1,
          ),
          step(
            "Kontrollierten Zugriff wählen",
            "Wie lässt du eine Ausleihe aus einer anderen Klasse zu?",
            box("Andere Klasse", "will ausleihen"),
            box("Fahrrad", "frei ist private"),
            "Öffentliche Schnittstelle",
            [
              outcome(
                "rad.frei = false",
                "Die andere Klasse darf das private Feld nicht schreiben.",
              ),
              outcome(
                "frei public machen",
                "Damit könnte jeder Aufrufer die Regel umgehen.",
              ),
              outcome(
                "rad.verleihen() aufrufen",
                "Die Methode schützt und aktualisiert den Zustand.",
                box("Schnittstelle", "public boolean verleihen()"),
              ),
            ],
            2,
          ),
        ],
      ),
      exercises: practice(
        "schnittstelle",
        [
          cc(
            "Wofür steht rad in rad.verleihen()?",
            "Empfänger der Nachricht",
            ["Rückgabewert", "Name des Attributs frei"],
            "Die Methode läuft auf dem Objekt, auf das rad verweist.",
            "Betrachte den Ausdruck links vom Punkt.",
          ),
          cc(
            "Das Fahrrad ist belegt. Was meldet der Aufruf?",
            "false, der Zustand bleibt belegt",
            ["true, der Zustand bleibt belegt", "false, das Fahrrad wird frei"],
            "Die Methode bricht vor der Zustandsänderung ab.",
            "Geh die erste Zeile der Methode durch.",
          ),
        ],
        [
          cc(
            "Ein Raum darf nur bei gültigem Termin gebucht werden. Wo prüfst du die Regel?",
            "In einer öffentlichen Methode des zuständigen Objekts, das den Zustand ändert",
            [
              "Nur in einem Hinweis auf der Oberfläche",
              "In einem öffentlichen booleschen Feld",
            ],
            "Auch andere Aufrufer müssen durch dieselbe geprüfte Methode gehen.",
            "Überlege, wie ein zweiter Aufrufer die Regel nutzt.",
          ),
          cc(
            "Ein Aufrufer möchte den Zustand nur anzeigen. Was stellt die Klasse bereit?",
            "Eine Lesemethode oder gezielte Abfrage",
            [
              "Ein öffentlich beschreibbares Attribut",
              "Eine Methode, die den Zustand beim Lesen umschaltet",
            ],
            "Eine Abfrage kann Auskunft geben, ohne Schreibzugriff zu gewähren.",
            "Trenne Information und Änderung.",
          ),
        ],
      ),
    }),
    lesson(id, "2", 10, {
      id: "inf10-objekte-verwalten",
      title: "Objekte einfügen und entfernen",
      subtitle: "Freie Plätze, feste Länge, eindeutige Nummern",
      why: "Ein Vereinsregister braucht auch Regeln für doppelte Nummern, belegte Plätze und nicht gefundene Mitglieder.",
      rule: insertRule,
      terms: [
        [
          "Leerer Platz",
          "register[i] == null",
          "An dieser Position ist keine Mitgliedsreferenz gespeichert.",
        ],
        [
          "Schlüsselsuche",
          "gibNummer() == nummer",
          "Vergleicht das gezielt gesuchte Mitglied; zuerst auf null prüfen.",
        ],
      ],
      html: explain(
        [
          "Mitglied[] register = new Mitglied[3] reserviert drei Plätze für Referenzen. Anfangs steht in jedem Platz null. Beim Einfügen merkst du den ersten freien Platz und prüfst das ganze Feld auf eine bereits vorhandene Nummer. Ein bereits gefundenes Loch beendet die Suche nach Duplikaten nicht.",
          "Beim Entfernen suchst du ein Objekt über seine eindeutige Mitgliedsnummer. Setze seine Referenz im Register auf null. Die Arraylänge bleibt erhalten; ein späterer Scan muss die Lücken überspringen. Andere Referenzen auf das Objekt werden durch das Entfernen aus dem Register nicht verändert.",
        ],
        `<p>Aus [Ada (#1), null, Can (#2)] wird nach Einfügen von Minh (#3) [Ada, Minh, Can]. Danach setzt ${code("entfernen(3)")} die Referenz auf Minh (#3) an Index 1 auf null. Die Methode sucht dabei nach der Mitgliedsnummer 3. Bei ${code("einfuegen(Ada)")} muss die Nummer 1 erkannt und abgewiesen werden.</p><pre><code>boolean einfuegen(Mitglied neu) {
    if (neu == null) return false;
    int frei = -1;
    for (int i = 0; i &lt; register.length; i++) {
        Mitglied m = register[i];
        if (m == null &amp;&amp; frei == -1) frei = i;
        if (m != null &amp;&amp; m.gibNummer() == neu.gibNummer()) {
            return false;
        }
    }
    if (frei == -1) return false;
    register[frei] = neu;
    return true;
}</code></pre><p>Beim Entfernen kannst du dieselbe Schleife zur Suche nutzen. Falls die Nummer passt, setzt du register[i] auf null und gibst true zurück. Nach einem vollständigen erfolglosen Durchlauf gibst du false zurück.</p>`,
        insertRule,
      ),
      quiz: [
        "Was ändert sich bei register[2] = null?",
        "Der dritte Platz wird frei, die Länge bleibt gleich.",
        "Der dritte Platz verschwindet und das Feld wird kürzer.",
        "Alle Plätze werden frei.",
        "Der zugewiesene null-Wert entfernt die Referenz aus genau einem Platz; die Struktur bleibt gleich.",
      ],
      lab: membersLab,
      exercises: practice(
        "register",
        [
          cc(
            "Platz 0 ist frei, Platz 2 enthält Nummer 2. Du willst Nummer 2 erneut einfügen. Was tust du?",
            "Einfügen abweisen",
            [
              "Sofort in Platz 0 einfügen",
              "Nummer 2 durch eine Kopie ersetzen",
            ],
            "Die eindeutige Nummer existiert bereits.",
            "Prüfe das gesamte Register auf Duplikate.",
          ),
          cc(
            "Can steht an Index 2. Welche Anweisung entfernt den Verweis?",
            "register[2] = null;",
            ["register = null;", "register[1] = null;"],
            "Nur die Referenz an der gefundenen Stelle soll frei werden.",
            "Setze den Platz und prüfe den Index.",
          ),
        ],
        [
          cc(
            "Alle drei Plätze sind belegt. Die neue Nummer ist eindeutig. Welche Rückmeldung ist sinnvoll?",
            "Einfügen nicht möglich: Register voll",
            ["Mitglied automatisch überschreiben", "Index 3 im Feld verwenden"],
            "Ein Array mit Länge 3 hat keinen Index 3.",
            "Prüfe nach der Eindeutigkeit auch die Kapazität.",
          ),
          cc(
            "Ein freier Platz trennt zwei belegte Plätze. Wie suchst du Nummer 8 korrekt?",
            "Freie Plätze überspringen und bis zum Ende weitersuchen",
            [
              "Beim ersten null aufhören",
              "Die gesuchte Nummer als Index einsetzen",
            ],
            "Ein späterer Platz kann die Nummer 8 enthalten.",
            "Entfernen kann überall eine Lücke hinterlassen.",
          ),
        ],
      ),
    }),
    lesson(id, "2", 11, {
      id: "inf10-objekte-bearbeiten",
      title: "Objekte finden und bearbeiten",
      subtitle: "Suche mit stabiler Nummer, Änderung durch eine Methode",
      why: "Zwei Personen können gleich heißen. Die Mitgliedsnummer sorgt dafür, dass du die richtige Person bearbeitest.",
      rule: editRule,
      terms: [
        [
          "Stabile Kennung",
          "nummer",
          "Identifiziert ein Mitglied auch nach einem Namenswechsel.",
        ],
        [
          "Validierung",
          "neuerName.isBlank()",
          "Kann einen unzulässigen Namen vor der Übernahme abweisen.",
        ],
      ],
      html: explain(
        [
          "Die Verwaltung sucht das Mitglied über seine feste Nummer, überspringt null-Plätze und ruft am gefundenen Objekt eine Änderungsmethode auf. Erst diese Methode prüft den neuen Namen. Ist die Nummer unbekannt, meldet die Verwaltung einen Misserfolg, ohne irgendeine Person zu ändern.",
          "Eine Namensänderung verändert das gefundene Objekt. Andere Objekte, die dieselbe Mitgliedsreferenz besitzen, sehen den neuen Namen. Das Register behält seinen Platz und seine eindeutige Nummer. Tests sollten einen gültigen Namen, einen abgelehnten Namen und eine unbekannte Nummer umfassen.",
        ],
        `<p>Im Register stehen Ada (#1) und Ada (#4). ${code('bearbeite(4, "Ada Kaya")')} ändert nur das Objekt mit Nummer 4. Intern läuft die Suche etwa so:</p><pre><code>for (Mitglied m : register) {
    if (m != null &amp;&amp; m.gibNummer() == nummer) {
        return m.aendereName(neuerName);
    }
}
return false;</code></pre>`,
        editRule,
      ),
      quiz: [
        "Warum sucht die Methode nach Mitgliedsnummer und nicht nach aktuellem Namen?",
        "Die Nummer bleibt eindeutig, auch wenn Namen gleich sind oder sich ändern.",
        "Die Nummer ist immer der Arrayindex.",
        "Namen lassen sich in Java nicht vergleichen.",
        "Die fachliche Kennung bleibt stabil. Arrayposition und Name können sich ändern.",
      ],
      lab: visualWorkshop(
        "objekt-aendern",
        "Änderungsauftrag im Register",
        "Prüfe Suche, Namensregel und Rückmeldung getrennt.",
        [
          step(
            "Bei Namensgleichheit richtig suchen",
            "Welche Bedingung trifft das Mitglied #4?",
            box("Auftrag", "#4 → Ada Kaya"),
            box("Register", "[0] Ada #1", "[1] null", "[2] Ada #4"),
            "Vergleich der Mitgliedsnummer",
            [
              outcome("Name ist Ada", "Das würde beide Personen treffen."),
              outcome(
                "gibNummer() == 4",
                "Nur Ada mit Nummer 4 erfüllt die Bedingung.",
                box("Zielobjekt", "Index 2 · Mitglied #4"),
              ),
              outcome("Index == 4", "Die Nummer ist kein Arrayindex."),
            ],
            1,
          ),
          step(
            "Ungültige Eingabe abweisen",
            "Was passiert bei einem leeren Namen?",
            box("Auftrag", "#4 → leer"),
            box("Mitglied #4", "Ada Kaya"),
            "aendereName prüft die Eingabe",
            [
              outcome(
                "false, Ada Kaya bleibt.",
                "Die Regel wird vor der Zuweisung geprüft.",
                box("Änderung abgewiesen", "Name bleibt Ada Kaya."),
              ),
              outcome(
                "true, Ada Kaya bleibt.",
                "Die Rückgabe sollte den Misserfolg melden.",
              ),
              outcome(
                "true, Name leer.",
                "Damit wird die Namensregel umgangen.",
              ),
            ],
            0,
          ),
          step(
            "Unbekannte Nummer behandeln",
            "Was meldest du bei Nummer 8?",
            box("Auftrag", "#8 → Sam"),
            box("Register", "#1, frei, #4"),
            "Alle belegten Plätze durchsuchen",
            [
              outcome(
                "Die erste Ada wird geändert.",
                "Das würde eine fremde Person ändern.",
              ),
              outcome(
                "Ein leeres Mitglied wird geändert.",
                "Ein leerer Platz enthält kein Objekt.",
              ),
              outcome(
                "false, kein Objekt geändert.",
                "Keine Referenz hat die gewünschte Nummer.",
                box("Ergebnis", "Register unverändert"),
              ),
            ],
            2,
          ),
        ],
      ),
      exercises: practice(
        "bearbeiten",
        [
          cc(
            "Die Suche trifft auf null. Was soll passieren?",
            "Zum nächsten Platz gehen",
            [
              "gibNummer() auf null aufrufen",
              "Die Suche als erfolgreich beenden",
            ],
            "Dieser Platz enthält kein Mitglied.",
            "Ein Methodenaufruf braucht einen vorhandenen Empfänger.",
          ),
          cc(
            "Die Namensänderung am gefundenen Objekt ist gültig. Was bleibt gleich?",
            "Die Mitgliedsnummer",
            [
              "Der bisherige Name",
              "Die Anzahl gleichnamiger Personen zwingend",
            ],
            "Die Kennung bezeichnet dasselbe Objekt wie vorher.",
            "Trenne Kennung von bearbeiteter Eigenschaft.",
          ),
        ],
        [
          cc(
            "Ein Team besitzt eine zweite Referenz auf Mitglied 4. Was sieht das Team nach der erfolgreichen Namensänderung?",
            "Den neuen Namen von Mitglied 4",
            ["Weiterhin nur eine alte Kopie", "Eine geänderte Mitgliedsnummer"],
            "Beide Referenzen zeigen auf ein und dasselbe Objekt.",
            "Eine Änderung am Zielobjekt ist über jeden Alias sichtbar.",
          ),
          cc(
            "Du testest einen leeren neuen Namen. Was sollst du neben false prüfen?",
            "Dass der vorherige Name erhalten ist",
            [
              "Dass das Register automatisch größer wird",
              "Dass ein neues Mitglied angelegt wird",
            ],
            "Auch eine falsche Reihenfolge von Zuweisung und Prüfung kann false liefern.",
            "Prüfe Rückgabe und fachlichen Zustand.",
          ),
        ],
      ),
    }),
    lesson(id, "2", 12, {
      id: "inf10-polymorphismus",
      title: "Polymorphismus und Überschreiben",
      subtitle: "Ein Aufruf, passende Beiträge je Mitgliedsart",
      why: "Du kannst alle Vereinsbeiträge in einer Schleife berechnen, auch wenn verschiedene Mitgliedsarten ihre eigenen Regeln haben.",
      rule: polyRule,
      terms: [
        [
          "Überschreiben",
          "@Override",
          "Eine Unterklasse liefert eine eigene Implementierung für dieselbe Instanzmethode.",
        ],
        [
          "Dynamische Auswahl",
          "mitglied.beitrag()",
          "Die konkrete Klasse des referenzierten Objekts liefert die Methode.",
        ],
      ],
      html: explain(
        [
          "Aus Informatik 9 kennst du Vererbung. Eine Unterklasse kann eine geerbte Instanzmethode mit passender Signatur überschreiben. Java prüft mit @Override, ob diese Methode wirklich eine Methode überschreibt. Unterschiedliche Parametertypen würden stattdessen eine andere Methode bilden.",
          "Eine Referenz vom Obertyp Mitglied kann auf Objekte verschiedener Unterklassen zeigen. Ein Aufruf über diese Referenz ist möglich, wenn die Methode im Obertyp bekannt ist. Zur Laufzeit verwendet Java die Implementierung des tatsächlichen Objekts, gegebenenfalls die geerbte Fassung.",
        ],
        `<p>Mitglied liefert mit beitrag() standardmäßig 30 €. JugendMitglied überschreibt die Methode und liefert 18 €. FörderMitglied überschreibt sie und liefert 45 €. Bei ${code("Mitglied m = new JugendMitglied();")} ergibt ${code("m.beitrag()")} 18 €. Ein Feld Mitglied[] mit Jugend- und Fördermitglied liefert in einer Schleife die Summe 63 €.</p>`,
        polyRule,
      ),
      quiz: [
        "Welche Methode läuft bei Mitglied m = new JugendMitglied(); m.beitrag()?",
        "Die überschriebene Methode in JugendMitglied",
        "Immer die Fassung von Mitglied",
        "Keine, weil beide Typen verschieden heißen",
        "Der Obertyp erlaubt den Aufruf. Das Jugendobjekt bestimmt die tatsächliche Implementierung.",
      ],
      lab: visualWorkshop(
        "polymorphismus",
        "Beitragsaufrufe verfolgen",
        "Der Aufruf bleibt gleich. Vergleiche die Laufzeitobjekte und ihre Beiträge.",
        [
          step(
            "Jugendbeitrag ausführen",
            "Welches Ergebnis hat m.beitrag()?",
            box("Deklaration", "Mitglied m"),
            box("Objekt", "JugendMitglied", "beitrag() → 18 €"),
            "m.beitrag() → passende Methode",
            [
              outcome("30 €", "Die Grundfassung wird hier überschrieben."),
              outcome(
                "18 €",
                "Der Aufruf landet beim Jugendobjekt.",
                box("JugendMitglied.beitrag()", "Rückgabe 18 €"),
              ),
              outcome("45 €", "Das ist der Beitrag eines Fördermitglieds."),
            ],
            1,
          ),
          step(
            "Geerbte Methode ausführen",
            "Was passiert ohne Überschreibung?",
            box("Deklaration", "Mitglied m"),
            box("Objekt", "StandardMitglied", "erbt beitrag()"),
            "m.beitrag() → geerbte Methode",
            [
              outcome(
                "30 €",
                "Das Standardmitglied erbt die Grundfassung.",
                box("Mitglied.beitrag()", "Rückgabe 30 €"),
              ),
              outcome(
                "0 €",
                "Eine geerbte Methode liefert weiterhin ihren normalen Wert.",
              ),
              outcome(
                "Fehler",
                "Die öffentliche geerbte Methode steht zur Verfügung.",
              ),
            ],
            0,
          ),
          step(
            "Gemischtes Array auswerten",
            "Wie hoch ist die Summe?",
            box("Mitglied[]", "[0] JugendMitglied", "[1] FörderMitglied"),
            box("Aufrufe", "beitrag() → 18 €", "beitrag() → 45 €"),
            "Derselbe Aufruf je Element",
            [
              outcome(
                "60 €",
                "Die Grundfassung läuft bei den beiden überschriebenen Methoden nicht.",
              ),
              outcome(
                "36 €",
                "Das zweite Element hat seinen eigenen Laufzeittyp.",
              ),
              outcome(
                "63 €",
                "18 € + 45 € ergeben 63 €.",
                box("Gesamtbeitrag", "18 € + 45 € = 63 €"),
              ),
            ],
            2,
          ),
        ],
      ),
      exercises: practice(
        "dispatch",
        [
          cc(
            "Mitglied m zeigt auf FörderMitglied. Dessen Override liefert 45 €. Was ergibt m.beitrag()?",
            "45 €",
            ["30 €", "18 €"],
            "Das Förderobjekt wählt die überschriebene Fassung.",
            "Lies den Typ nach new.",
          ),
          cc(
            "Eine Unterklasse erbt beitrag() unverändert. Welche Fassung läuft?",
            "Die geerbte Fassung",
            ["Eine automatisch erzeugte Fassung mit 0", "Keine Methode"],
            "Ohne Override bleibt die geerbte Implementierung zuständig.",
            "Suche zuerst nach einer passenden Überschreibung.",
          ),
        ],
        [
          cc(
            "Du ergänzt GastMitglied mit eigenem beitrag(). Was ändert sich an der Schleife über Mitglied[]?",
            "Der Aufruf m.beitrag() bleibt gleich.",
            [
              "Die Schleife muss jeden Typ vorher mit if abfragen.",
              "Das ganze Feld muss GastMitglied[] werden.",
            ],
            "Auch der neue Untertyp reagiert passend auf dieselbe Methode.",
            "Entscheide, welche Klasse die neue Regel kennen muss.",
          ),
          cc(
            "Ein Entwickler schreibt beitrag(int monate), obwohl die Oberklasse beitrag() bereitstellt. Was passiert bei m.beitrag() ohne Parameter?",
            "Diese neue Methode überschreibt beitrag() nicht.",
            [
              "Die Fassung mit monate wird automatisch gewählt.",
              "Die Signatur ist für Überschreiben egal.",
            ],
            "Die Parameterliste ist verschieden; der Aufruf ohne Parameter bleibt bei der bisherigen Methode.",
            "Vergleiche beide Signaturen.",
          ),
        ],
      ),
    }),
  ],
};
