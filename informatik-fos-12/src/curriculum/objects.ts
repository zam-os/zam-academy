import { topic } from "./topic";
import { numberField, numeric } from "./helpers";
import { fmt } from "../exercises/format";
import { badge, chain, classBox, lines, node, table, wrapLines } from "../lab/draw";
import { codePanel } from "../lab/labs-db";
import { euro } from "../lab/shop";
import { arrow, circle, line, polygon, rect, text } from "../lab/svg";

/*
 * Lernbereiche „Prozedurale Programmierung“ (W LB 9, T LB 9),
 * „Objektorientierte Programmierung“ (W LB 10, T LB 10) and
 * „Objektorientierte Analyse“ (W LB 13; not in the course T).
 */

function verdict(y: number, content: string, ok: boolean): string {
  return badge(16, y, ok ? "passt" : "Problem", ok) + lines(96, y + 15, wrapLines(content, 64));
}

// ─── Teilprobleme und Funktionen ─────────────────────────────────────────

export const funktionen = topic({
  id: "funktionen",
  title: "Teilprobleme als Funktionen",
  subtitle: "Zerlegen, Parameter übergeben, Werte zurückgeben",
  why: "Große Aufgaben werden erst durch Zerlegung beherrschbar. Funktionen machen Teillösungen wiederverwendbar und einzeln testbar.",
  workshop: "Werkstatt: Eine Rechnung zerlegen",
  paragraphs: [
    "Die <strong>prozedurale Programmierung</strong> zerlegt ein Problem <strong>top-down</strong> in Teilprobleme, bis jedes überschaubar ist, und löst jedes Teilproblem in einer eigenen <strong>Funktion</strong> (auch Unterprogramm, Routine, Prozedur). Das Hauptprogramm ruft die Funktionen in der richtigen Reihenfolge auf. Vorteile: bessere Übersicht, Wiederverwendung, getrenntes Testen und Arbeitsteilung im Team.",
    "Eine Funktion bekommt Werte über <strong>Parameter</strong> und liefert ein Ergebnis mit <code>return</code> zurück. Beim <strong>Aufruf</strong> stehen die konkreten Werte (Argumente) in derselben Reihenfolge wie die Parameter. Eine Funktion ohne Rückgabewert (Prozedur) bewirkt etwas, z. B. eine Ausgabe. Gute Funktionen erledigen genau eine Aufgabe und haben einen sprechenden Namen.",
  ],
  example:
    "<pre><code>def netto(menge, preis):\n    return menge * preis\n\ndef brutto(netto_betrag):\n    return round(netto_betrag * 1.19, 2)\n\nsumme = netto(3, 19.90)        # 59.7\nprint(brutto(summe))           # 71.04</code></pre><p>Das Problem „Rechnungsbetrag“ ist in zwei Teilprobleme zerlegt. Jede Funktion lässt sich einzeln prüfen: netto(3, 19,90) = 59,70; brutto(59,70) = 71,04.</p>",
  rule:
    "Zerlege top-down in Teilprobleme; jedes wird eine Funktion mit Parametern und Rückgabewert. Beim Aufruf passen die Argumente in Reihenfolge und Bedeutung zu den Parametern.",
  terms: [
    ["Funktion", "benanntes Unterprogramm mit Parametern und meist einem Rückgabewert."],
    ["Parameter und Argument", "Parameter steht in der Definition, Argument ist der Wert beim Aufruf."],
    ["Top-down-Entwurf", "schrittweise Zerlegung eines Problems in Teilprobleme."],
  ],
  quiz: [
    "def f(x): return 2 * x + 1. Welchen Wert hat f(f(3))?",
    "15",
    "7",
    "13",
    "Innen zuerst: f(3) = 7, dann f(7) = 2 · 7 + 1 = 15.",
  ],
  stations: [
    {
      goal: "Zerlege die Aufgabe „Rechnung erstellen“ sinnvoll in Teilprobleme.",
      options: ["eine einzige lange Funktion", "Positionsbetrag, Nettosumme, Umsatzsteuer, Ausdruck", "je eine Funktion pro Codezeile"],
      outcomes: [
        "Unübersichtlich und nur als Ganzes testbar.",
        "Richtig: Jede Funktion löst ein fachliches Teilproblem und ist einzeln testbar.",
        "Zu fein: Die Funktionen haben keine fachliche Bedeutung mehr.",
      ],
      success: 1,
      draw: (choice) =>
        node(180, 8, 160, 36, "Rechnung erstellen", "lab-fill-c") +
        (choice === 1
          ? ["positionsbetrag()", "nettosumme()", "umsatzsteuer()", "drucken()"].map((f, i) => line(260, 44, 70 + i * 126, 80, "lab-ink") + node(16 + i * 126, 80, 116, 34, f, "lab-fill-ok")).join("")
          : choice === 0
            ? node(130, 80, 260, 34, "alles_in_einem() · 120 Zeilen", "lab-fill-b") + line(260, 44, 260, 80, "lab-ink")
            : Array.from({ length: 8 }, (_, i) => line(260, 44, 40 + i * 62, 80, "lab-ink") + node(16 + i * 62, 80, 54, 34, `z${i + 1}()`, "lab-fill-b")).join("")) +
        verdict(150, ["Keine Zerlegung.", "Fachliche Teilprobleme.", "Zerlegung ohne Sinn."][choice], choice === 1),
    },
    {
      goal: "Die Funktion brutto soll ihr Ergebnis an das Hauptprogramm weitergeben.",
      options: ["print(netto * 1.19)", "return netto * 1.19", "brutto = netto * 1.19 (ohne return)"],
      outcomes: [
        "Der Wert erscheint auf dem Bildschirm, aber das Programm kann nicht weiterrechnen.",
        "Richtig: Der Aufrufer erhält den Wert und kann ihn speichern.",
        "Die lokale Variable verschwindet am Ende der Funktion; zurück kommt nichts (None).",
      ],
      success: 1,
      draw: (choice) =>
        codePanel(16, 10, 300, ["def brutto(netto):", `    ${["print(netto * 1.19)", "return netto * 1.19", "brutto = netto * 1.19"][choice]}`, "", "x = brutto(100)", "print(x + 5)"]) +
        chain(330, 20, ["Aufruf", "brutto()", "Rückgabe"], choice === 1 ? 2 : 1, 174) +
        text(330, 100, `x = ${["None", "119,0", "None"][choice]}`, `lab-text lab-code ${choice === 1 ? "lab-text-ok" : "lab-text-bad"}`) +
        verdict(140, ["Ausgabe statt Rückgabe.", "Rückgabe mit return.", "Ergebnis geht verloren."][choice], choice === 1),
    },
    {
      goal: "Rufe flaeche(laenge, breite) für einen Raum von 3 m × 4 m auf.",
      options: ["flaeche()", "flaeche(3, 4)", "flaeche(\"3 × 4\")"],
      outcomes: [
        "Fehler: Es fehlen zwei Argumente.",
        "Richtig: Ergebnis 12.",
        "Fehler: Ein Text statt zweier Zahlen.",
      ],
      success: 1,
      draw: (choice) =>
        codePanel(16, 10, 488, ["def flaeche(laenge, breite):", "    return laenge * breite", "", `print(${["flaeche()", "flaeche(3, 4)", "flaeche(\"3 × 4\")"][choice]})`]) +
        text(16, 110, `Ausgabe: ${["TypeError: 2 Argumente fehlen", "12", "TypeError: 1 Argument fehlt"][choice]}`, `lab-text lab-code ${choice === 1 ? "lab-text-ok" : "lab-text-bad"}`) +
        verdict(130, ["Argumente fehlen.", "Passende Argumente.", "Falscher Typ und Anzahl."][choice], choice === 1),
    },
  ],
  numeric: [
    numeric("aufrufe", (rng, level) => {
      if (level === 1) {
        const m = rng.int(2, 4);
        const a = rng.int(1, 5);
        const x = rng.int(1, 4);
        const inner = m * x + a;
        const outer = m * inner + a;
        return {
          prompt: `<code>def f(x): return ${m} * x + ${a}</code>. Welchen Wert liefert <code>f(f(${x}))</code>?`,
          given: [],
          formulaHint: "Werte von innen nach außen aus: erst f(x), dann f vom Ergebnis.",
          fields: [numberField("f(f(x)) =", outer, "", 0, [{ value: inner, hint: "Das ist erst der innere Aufruf; das Ergebnis geht noch einmal in f." }])],
          steps: [`f(${x}) = ${m} · ${x} + ${a} = ${inner}`, `f(${inner}) = ${m} · ${inner} + ${a}`, `<strong>${outer}</strong>`],
        };
      }
      const menge = rng.int(2, 6);
      const preis = rng.pick([4.5, 9.9, 12, 19.9]);
      const rabatt = rng.pick([0, 5, 10]);
      const n = menge * preis;
      const nachRabatt = Math.round(n * (1 - rabatt / 100) * 100) / 100;
      const b = Math.round(nachRabatt * 119) / 100;
      return {
        prompt: `Ein Programm berechnet <code>brutto(rabattiert(netto(${menge}, ${euro(preis).replace(",", ".")}), ${rabatt}))</code> mit netto = menge · preis, rabattiert = betrag · (1 − rabatt : 100), auf Cent gerundet, und brutto = betrag · 1,19, auf Cent gerundet. Welcher Wert kommt heraus?`,
        given: [],
        fields: [numberField("Ergebnis =", b, "€", 2, [{ value: Math.round(n * 119) / 100, hint: "Der Rabatt wird vor der Umsatzsteuer abgezogen." }])],
        steps: [`netto: ${menge} · ${euro(preis)} = ${euro(n)}`, `rabattiert: ${euro(n)} · ${fmt(1 - rabatt / 100, 2)} = ${euro(nachRabatt)}`, `<strong>brutto: ${euro(b)} €</strong>`],
      };
    }),
  ],
  guided: [
    ["Was gibt eine Funktion mit return an den Aufrufer?", "einen Wert, mit dem der Aufrufer weiterrechnen kann", "nur eine Bildschirmausgabe", "nichts", "return beendet die Funktion und liefert den Wert zurück.", "Was bekommt x in x = f(2)?"],
    ["Was ist ein Parameter?", "ein Platzhalter in der Funktionsdefinition, der beim Aufruf einen Wert bekommt", "eine globale Variable", "ein Kommentar", "Beim Aufruf werden Argumente an die Parameter übergeben.", "Was steht in den Klammern der Definition?"],
    ["Welcher Vorteil entsteht durch Zerlegung in Funktionen?", "Teillösungen lassen sich einzeln testen und wiederverwenden.", "Das Programm wird immer schneller.", "Man braucht keine Variablen mehr.", "Übersicht, Wiederverwendung, Testbarkeit.", "Was kann man mit einer fertigen Funktion machen?"],
    ["Wie heißt das Vorgehen, ein großes Problem schrittweise in Teilprobleme zu zerlegen?", "Top-down-Entwurf", "Bottom-up-Test", "Vererbung", "Von oben (Gesamtproblem) nach unten (Teilprobleme).", "Von oben nach …"],
  ],
  transfer: [
    ["Ein Programm berechnet für 30 Kunden Rabatte; der Rabattcode steht 30-mal kopiert im Programm. Was verbesserst du?", "eine Funktion rabatt(betrag) schreiben und 30-mal aufrufen", "den Code noch einmal kopieren", "alle Rabatte von Hand rechnen", "Wiederkehrende Teilprobleme gehören in eine Funktion.", "Was passiert bei einer Regeländerung?"],
    ["def bmi(gewicht, groesse) mit Gewicht in kg und Größe in cm wird als bmi(180, 75) aufgerufen. Was passiert?", "Die Argumente sind vertauscht; das Ergebnis ist falsch.", "Python ordnet die Werte automatisch richtig zu.", "Es gibt immer eine Fehlermeldung.", "Argumente werden nach Position zugeordnet.", "Welcher Wert landet in gewicht?"],
    ["Ein Team entwickelt ein Kassenprogramm. Wie hilft die prozedurale Zerlegung bei der Arbeitsteilung?", "Jede Person entwickelt und testet eigene Funktionen mit vereinbarten Parametern.", "Alle schreiben gleichzeitig an derselben Zeile.", "Gar nicht.", "Klare Schnittstellen (Parameter, Rückgabe) ermöglichen Teamarbeit.", "Was muss das Team vereinbaren?"],
    ["Welche Funktion ist am besten geschnitten?", "def mehrwertsteuer(netto): berechnet nur die Steuer", "def alles(): liest, rechnet, druckt und speichert", "def f(): ohne erkennbaren Zweck", "Eine Funktion, eine Aufgabe, ein sprechender Name.", "Wie viele Aufgaben erledigt sie?"],
  ],
});

// ─── Lokale und globale Variablen ────────────────────────────────────────

export const gueltigkeit = topic({
  id: "gueltigkeit",
  title: "Lokale und globale Variablen",
  subtitle: "Gültigkeitsbereiche und das Zusammensetzen von Teillösungen",
  why: "Variablen, die überall geändert werden können, verursachen schwer auffindbare Fehler. Klare Gültigkeitsbereiche machen Teillösungen zuverlässig kombinierbar.",
  workshop: "Werkstatt: Wer sieht welche Variable?",
  paragraphs: [
    "Eine <strong>lokale Variable</strong> entsteht in einer Funktion (auch jeder Parameter) und existiert nur während des Aufrufs; außerhalb ist sie unbekannt. Eine <strong>globale Variable</strong> steht außerhalb aller Funktionen und ist im ganzen Programm lesbar. In Python erzeugt eine Zuweisung in einer Funktion immer eine neue lokale Variable, auch wenn es eine gleichnamige globale gibt; die globale bleibt unverändert (außer man schreibt ausdrücklich <code>global</code>).",
    "Globale Variablen, die Funktionen verändern, erzeugen <strong>Seiteneffekte</strong>: Das Ergebnis einer Funktion hängt dann nicht nur von ihren Parametern ab, sondern vom Zustand des ganzen Programms. Besser ist: Werte als Parameter hineingeben und mit <code>return</code> zurückgeben.",
    "Sind alle Teilprobleme als Funktionen gelöst, setzt man sie im Hauptprogramm zusammen und <strong>verifiziert</strong> das Gesamtergebnis: Jede Funktion wird zuerst einzeln getestet, dann wird das zusammengesetzte Programm mit Beispielen geprüft, deren Lösung man unabhängig (von Hand) kennt.",
  ],
  example:
    "<pre><code>zaehler = 0              # global\n\ndef erhoehe():\n    zaehler = 5          # neue lokale Variable\n    return zaehler\n\nprint(erhoehe())         # 5\nprint(zaehler)           # 0</code></pre><p>Die Funktion verändert die globale Variable nicht. Ein <code>print(zaehler)</code> innerhalb der Funktion zeigt 5, außerhalb 0.</p>",
  rule:
    "Lokale Variablen gelten nur im Funktionsaufruf, globale im ganzen Programm. Daten fließen sauber über Parameter hinein und über return heraus. Teillösungen einzeln testen, dann das Ganze mit bekannten Beispielen verifizieren.",
  terms: [
    ["Lokale Variable", "existiert nur während des Funktionsaufrufs."],
    ["Globale Variable", "außerhalb aller Funktionen definiert, im ganzen Programm sichtbar."],
    ["Seiteneffekt", "Funktion verändert Zustand außerhalb ihrer Parameter und Rückgabe."],
  ],
  quiz: [
    "In einer Funktion steht summe = 10; außerhalb gab es vorher summe = 3. Was gibt print(summe) außerhalb nach dem Aufruf aus (Python, ohne global)?",
    "3",
    "10",
    "13",
    "Die Zuweisung in der Funktion erzeugt eine lokale Variable; die globale summe bleibt 3.",
  ],
  stations: [
    {
      goal: "Sage die Ausgabe von print(zaehler) nach dem Aufruf voraus.",
      options: ["5", "0", "Fehlermeldung"],
      outcomes: [
        "Falsch: Die 5 steht nur in der lokalen Variablen der Funktion.",
        "Richtig: Die globale Variable bleibt 0.",
        "Falsch: Die globale Variable ist bekannt und hat den Wert 0.",
      ],
      success: 1,
      draw: (choice) =>
        codePanel(16, 6, 260, ["zaehler = 0", "def erhoehe():", "    zaehler = 5", "    return zaehler", "erhoehe()", "print(zaehler)"]) +
        rect(290, 10, 214, 50, "lab-fill-a", 'rx="8"') + text(300, 30, "global", "lab-text-small lab-text-strong") + text(300, 50, "zaehler = 0", "lab-text-small lab-code") +
        rect(290, 70, 214, 50, "lab-fill-c", 'rx="8"') + text(300, 90, "lokal in erhoehe()", "lab-text-small lab-text-strong") + text(300, 110, "zaehler = 5 (nur im Aufruf)", "lab-text-small lab-code") +
        verdict(150, ["Lokal mit global verwechselt.", "Globale Variable unverändert.", "Die globale Variable existiert."][choice], choice === 1),
    },
    {
      goal: "Gib die in der Funktion berechnete Steuer im Hauptprogramm aus.",
      options: ["print(steuer) außerhalb der Funktion", "steuer per return zurückgeben und speichern", "steuer als globale Variable in der Funktion setzen"],
      outcomes: [
        "NameError: steuer ist außerhalb der Funktion unbekannt.",
        "Richtig: s = berechne_steuer(100); print(s).",
        "Funktioniert mit global, erzeugt aber einen Seiteneffekt, der Fehler versteckt.",
      ],
      success: 1,
      draw: (choice) =>
        codePanel(16, 6, 488, ["def berechne_steuer(netto):", `    steuer = netto * 0.19${choice === 1 ? "" : ""}`, choice === 1 ? "    return steuer" : choice === 2 ? "    global steuer  # Seiteneffekt" : "", "", choice === 1 ? "s = berechne_steuer(100); print(s)" : "berechne_steuer(100); print(steuer)"]) +
        text(16, 110, `Ausgabe: ${["NameError", "19,0", "19,0 (aber mit Seiteneffekt)"][choice]}`, `lab-text lab-code ${choice === 1 ? "lab-text-ok" : "lab-text-bad"}`) +
        verdict(130, ["Lokale Variable außerhalb unbekannt.", "Sauberer Datenfluss.", "Globaler Zustand statt Rückgabe."][choice], choice === 1),
    },
    {
      goal: "Verifiziere das zusammengesetzte Rechnungsprogramm.",
      options: ["Nur prüfen, ob es ohne Absturz läuft", "Funktionen einzeln testen, dann Gesamtergebnis mit einer Handrechnung vergleichen", "Ergebnis mit dem Ergebnis desselben Programms vergleichen"],
      outcomes: [
        "Ein Programm kann laufen und trotzdem falsch rechnen.",
        "Richtig: Teil- und Gesamtprüfung gegen unabhängig berechnete Werte.",
        "Ein Programm mit sich selbst zu vergleichen findet keinen Fehler.",
      ],
      success: 1,
      draw: (choice) =>
        table(16, 10, "Prüfung", ["Schritt", "erwartet", "Programm"],
          choice === 1 ? [["netto(3, 19,90)", "59,70", "59,70"], ["brutto(59,70)", "71,04", "71,04"], ["Gesamt", "71,04", "71,04"]] : choice === 0 ? [["läuft?", "ja", "ja"]] : [["Programm", "71,04", "71,04"]],
          { widths: [150, 100, 100], mark: choice === 1 ? [[2, 2]] : [] }) +
        verdict(120, ["Laufen heißt nicht richtig rechnen.", "Unabhängige Kontrolle.", "Zirkelschluss."][choice], choice === 1),
    },
  ],
  numeric: [
    numeric("gueltigkeit", (rng, level) => {
      const g = rng.int(1, 9);
      const l = rng.int(10, 30);
      if (level === 1) {
        return {
          prompt: `<code>wert = ${g}</code>; <code>def f(): wert = ${l}; return wert</code>; dann <code>ergebnis = f() + wert</code>. Welchen Wert hat <code>ergebnis</code> (Python, ohne global)?`,
          given: [],
          formulaHint: "f() liefert ihren lokalen Wert zurück; das wert außerhalb ist die globale Variable.",
          fields: [numberField("ergebnis =", l + g, "", 0, [{ value: 2 * l, hint: "Die Zuweisung in f ändert die globale Variable nicht." }])],
          steps: [`f() liefert ${l}`, `globales wert bleibt ${g}`, `<strong>${l + g}</strong>`],
        };
      }
      const k = rng.int(2, 5);
      return {
        prompt: `<code>bestand = ${l}</code>. <code>def abbuchen(menge): bestand = bestand_alt - menge</code> wird nie verwendet; stattdessen: <code>def abbuchen(b, menge): return b - menge</code> und <code>bestand = abbuchen(bestand, ${g})</code> wird ${k}-mal ausgeführt. Welchen Wert hat bestand danach?`,
        given: [],
        fields: [numberField("bestand =", l - k * g, "", 0, [{ value: l - g, hint: `Die Zuweisung wird ${k}-mal ausgeführt; jedes Mal mit dem neuen Bestand.` }])],
        steps: [`Jeder Aufruf liefert bestand − ${g}.`, `${k} Aufrufe: ${l} − ${k} · ${g}`, `<strong>${l - k * g}</strong>`],
      };
    }),
  ],
  guided: [
    ["Wo ist eine lokale Variable gültig?", "nur innerhalb der Funktion während des Aufrufs", "im ganzen Programm", "in allen Funktionen gleichen Namens", "Lokale Variablen verschwinden mit dem Ende des Aufrufs.", "Wo wurde sie erzeugt?"],
    ["Was ist ein Seiteneffekt?", "Eine Funktion verändert Daten außerhalb ihrer Parameter und Rückgabe.", "Eine Funktion gibt einen Wert zurück.", "Eine Funktion hat zwei Parameter.", "Seiteneffekte machen Ergebnisse vom Programmzustand abhängig.", "Was ändert sich unbemerkt?"],
    ["Sind Parameter lokale oder globale Variablen?", "lokale Variablen der Funktion", "globale Variablen", "Konstanten des Programms", "Parameter existieren nur im Aufruf.", "Wann gibt es sie?"],
    ["Was gehört zur Verifikation eines zusammengesetzten Programms?", "Vergleich mit einem unabhängig berechneten Beispiel", "nur ein Probelauf ohne Fehlermeldung", "das Löschen aller Kommentare", "Erst der Vergleich mit einer bekannten Lösung zeigt Korrektheit.", "Woher kennt man das richtige Ergebnis?"],
  ],
  transfer: [
    ["Zwei Funktionen ändern beide die globale Variable konto. Ein Fehler tritt nur manchmal auf. Was ist die wahrscheinlichste Ursache?", "der Seiteneffekt über die gemeinsame globale Variable", "ein Tippfehler im Kommentar", "zu viele Parameter", "Die Reihenfolge der Aufrufe bestimmt den Zustand.", "Wer verändert konto wann?"],
    ["Wie baust du die Funktion zinsen() um, damit sie ohne globale Variablen auskommt?", "def zinsen(kapital, satz): return kapital * satz", "global kapital am Anfang ergänzen", "alle Variablen global machen", "Daten über Parameter hinein, über return heraus.", "Wie kommen Daten sauber in die Funktion?"],
    ["Ein Programm aus fünf getesteten Funktionen liefert ein falsches Endergebnis. Wo suchst du zuerst?", "beim Zusammensetzen: Reihenfolge der Aufrufe und Übergabe der Werte", "in den bereits getesteten Funktionen", "im Betriebssystem", "Sind die Teile korrekt, liegt der Fehler oft an den Schnittstellen.", "Was wurde noch nicht getestet?"],
    ["In Python steht in einer Funktion print(x), und x ist nur global definiert. Was passiert?", "Der globale Wert wird gelesen und ausgegeben.", "NameError", "Es wird 0 ausgegeben.", "Lesen globaler Variablen ist möglich; nur Zuweisungen erzeugen lokale Variablen.", "Lesen oder zuweisen?"],
  ],
});

// ─── Klasse und Objekt ───────────────────────────────────────────────────

function objektkarte(x: number, y: number, name: string, klasse: string, attrs: string[], tone = "lab-fill-a"): string {
  return rect(x, y, 200, 26 + attrs.length * 18, tone, 'rx="8"') +
    text(x + 10, y + 18, `${name} : ${klasse}`, "lab-text-small lab-text-strong") + line(x + 10, y + 21, x + 10 + (name.length + klasse.length + 3) * 6.4, y + 21, "lab-ink") +
    lines(x + 10, y + 40, attrs, "lab-text-small lab-code", 18);
}

export const objekte = topic({
  id: "objekte",
  title: "Klasse und Objekt",
  subtitle: "Objekte vorgegebener Klassen nutzen",
  why: "Objektorientierte Programme bilden die Wirklichkeit direkt ab: ein Sparschwein, ein Tank, ein Kunde. Wer Klasse und Objekt unterscheidet, versteht fast jede moderne Bibliothek.",
  workshop: "Werkstatt: Sparschweine als Objekte",
  paragraphs: [
    "Eine <strong>Klasse</strong> ist der Bauplan: Sie legt fest, welche <strong>Attribute</strong> (Eigenschaften, z. B. betrag) und <strong>Methoden</strong> (Fähigkeiten, z. B. einzahlen) alle Objekte dieser Art haben. Ein <strong>Objekt</strong> ist ein konkretes Exemplar (Instanz) mit eigenen Attributwerten: Lisas Sparschwein mit 12,50 € und Tims mit 3 €. Jedes Objekt hat seinen eigenen Zustand.",
    "Man erzeugt Objekte mit dem Konstruktor (<code>s = Sparschwein()</code>, in Java <code>new Sparschwein()</code>) und ruft Methoden mit dem Punkt auf: <code>s.einzahlen(5)</code>. Die Methode ändert nur den Zustand dieses Objekts. Mit vorgegebenen Klassen, z. B. aus einer Grafik- oder Datumsbibliothek, löst man Aufgaben, ohne deren Innenleben zu kennen.",
    "In der <strong>Objektkarte</strong> steht oben <code>name : Klasse</code> (unterstrichen), darunter die aktuellen Attributwerte. So sieht man, dass Objekte der Wirklichkeit entsprechen: Was man an einem echten Sparschwein tun kann, wird eine Methode.",
  ],
  example:
    "<pre><code>lisa = Sparschwein()\ntim = Sparschwein()\nlisa.einzahlen(10)\nlisa.einzahlen(2.5)\ntim.einzahlen(3)\nprint(lisa.gib_betrag())   # 12.5\nprint(tim.gib_betrag())    # 3</code></pre><p>Zwei Objekte derselben Klasse, zwei getrennte Zustände: Die Einzahlung bei Lisa ändert Tims Sparschwein nicht.</p>",
  rule:
    "Die Klasse beschreibt Attribute und Methoden; jedes Objekt ist eine Instanz mit eigenen Attributwerten. Methoden ruft man am Objekt auf: objekt.methode(argumente).",
  terms: [
    ["Klasse", "Bauplan mit Attributen und Methoden."],
    ["Objekt (Instanz)", "konkretes Exemplar einer Klasse mit eigenen Attributwerten."],
    ["Methode", "Fähigkeit eines Objekts, z. B. einzahlen(betrag)."],
  ],
  quiz: [
    "Welche Aussage beschreibt ein Objekt?",
    "lisasSchwein mit dem Attributwert betrag = 12,50",
    "der Bauplan Sparschwein mit den Methoden einzahlen und leeren",
    "die Methode einzahlen",
    "Ein Objekt ist ein konkretes Exemplar mit Werten; der Bauplan ist die Klasse.",
  ],
  stations: [
    {
      goal: "Erkenne, was Klasse und was Objekt ist.",
      options: ["Sparschwein ist ein Objekt", "lisa : Sparschwein ist ein Objekt der Klasse Sparschwein", "einzahlen ist eine Klasse"],
      outcomes: [
        "Falsch: Sparschwein ist der Bauplan, also die Klasse.",
        "Richtig: lisa ist eine Instanz mit eigenen Werten.",
        "Falsch: einzahlen ist eine Methode.",
      ],
      success: 1,
      draw: (choice) =>
        classBox(16, 10, 200, "Sparschwein", ["- betrag: float"], ["+ einzahlen(b: float)", "+ gib_betrag(): float"], choice === 0 ? "lab-fill-b" : "lab-fill-c") +
        objektkarte(290, 10, "lisa", "Sparschwein", ["betrag = 12,5"], choice === 1 ? "lab-fill-ok" : "lab-fill-a") +
        objektkarte(290, 80, "tim", "Sparschwein", ["betrag = 3,0"]) +
        arrow(286, 30, 220, 30, "lab-thin", 1.2) + text(252, 24, "Instanz von", "lab-text-small", "middle") +
        verdict(170, ["Klasse und Objekt verwechselt.", "Klasse = Bauplan, Objekt = Exemplar.", "Methode und Klasse verwechselt."][choice], choice === 1),
    },
    {
      goal: "Zahle 5 € in Tims Sparschwein ein, ohne Lisas zu verändern.",
      options: ["Sparschwein.betrag = 5", "tim.einzahlen(5)", "lisa.einzahlen(5)"],
      outcomes: [
        "Falsch: Der Betrag gehört zu einem Objekt, nicht zur Klasse; und direkt setzen umgeht die Methode.",
        "Richtig: Nur Tims Objekt ändert seinen Zustand.",
        "Falsch: Das ändert Lisas Sparschwein.",
      ],
      success: 1,
      draw: (choice) =>
        objektkarte(16, 20, "lisa", "Sparschwein", [`betrag = ${choice === 2 ? "17,5" : "12,5"}`], choice === 2 ? "lab-fill-b" : "lab-fill-a") +
        objektkarte(290, 20, "tim", "Sparschwein", [`betrag = ${choice === 1 ? "8,0" : "3,0"}`], choice === 1 ? "lab-fill-ok" : "lab-fill-a") +
        codePanel(16, 100, 488, [["Sparschwein.betrag = 5   # Fehler", "tim.einzahlen(5)", "lisa.einzahlen(5)"][choice]]) +
        verdict(150, ["Klasse statt Objekt.", "Richtiges Objekt.", "Falsches Objekt."][choice], choice === 1),
    },
    {
      goal: "Lies den Betrag aus Lisas Sparschwein aus.",
      options: ["lisa.gib_betrag()", "gib_betrag()", "Sparschwein.gib_betrag()"],
      outcomes: [
        "Richtig: Die Methode wird am Objekt aufgerufen und liefert 12,5.",
        "Falsch: Ohne Objekt weiß das Programm nicht, welches Sparschwein gemeint ist.",
        "Falsch: Die Klasse selbst hat keinen Betrag.",
      ],
      success: 0,
      draw: (choice) =>
        objektkarte(16, 20, "lisa", "Sparschwein", ["betrag = 12,5"], choice === 0 ? "lab-fill-ok" : "lab-fill-a") +
        codePanel(250, 20, 254, [`print(${["lisa.gib_betrag()", "gib_betrag()", "Sparschwein.gib_betrag()"][choice]})`]) +
        text(250, 80, `Ausgabe: ${["12.5", "NameError", "TypeError"][choice]}`, `lab-text lab-code ${choice === 0 ? "lab-text-ok" : "lab-text-bad"}`) +
        verdict(130, ["Methode am Objekt.", "Kein Objekt angegeben.", "Klasse statt Objekt."][choice], choice === 0),
    },
  ],
  numeric: [
    numeric("objektzustand", (rng, level) => {
      const a = rng.int(5, 20);
      const b = rng.int(2, 9);
      const c = rng.int(1, 4);
      if (level === 1) {
        return {
          prompt: `<code>s = Sparschwein()</code> (betrag 0), dann <code>s.einzahlen(${a})</code>, <code>s.einzahlen(${b})</code>, <code>s.entnehmen(${c})</code>. Was liefert <code>s.gib_betrag()</code>?`,
          given: [],
          formulaHint: "Verfolge den Attributwert betrag nach jedem Methodenaufruf.",
          fields: [numberField("betrag =", a + b - c, "€", 0)],
          steps: [`nach einzahlen(${a}): ${a}`, `nach einzahlen(${b}): ${a + b}`, `<strong>nach entnehmen(${c}): ${a + b - c}</strong>`],
        };
      }
      return {
        prompt: `<code>x = Sparschwein()</code> und <code>y = Sparschwein()</code>, beide mit betrag 0. Dann <code>x.einzahlen(${a})</code>, <code>y.einzahlen(${b})</code>, <code>x.entnehmen(${c})</code>, <code>y.einzahlen(${c})</code>. Was liefert <code>y.gib_betrag()</code>?`,
        given: [],
        fields: [numberField("betrag von y =", b + c, "€", 0, [{ value: a + b, hint: "Jedes Objekt hat seinen eigenen betrag; Aufrufe an x ändern y nicht." }])],
        steps: ["Nur Aufrufe an y zählen.", `y: ${b} + ${c}`, `<strong>${b + c}</strong>`],
      };
    }),
  ],
  guided: [
    ["Was ist eine Klasse?", "ein Bauplan für gleichartige Objekte", "ein einzelnes Objekt", "eine Variable mit Zahl", "Die Klasse legt Attribute und Methoden fest.", "Plan oder Exemplar?"],
    ["Wie ruft man die Methode tanken mit 20 Litern am Objekt auto1 auf?", "auto1.tanken(20)", "tanken.auto1(20)", "Auto.tanken = 20", "objekt.methode(argument).", "Erst das Objekt, dann der Punkt."],
    ["Zwei Objekte derselben Klasse: Hat jedes seinen eigenen Attributwert?", "Ja, jedes Objekt hat einen eigenen Zustand.", "Nein, alle teilen sich einen Wert.", "Nur das zuerst erzeugte.", "Instanzen sind unabhängig.", "Lisas und Tims Sparschwein …"],
    ["Was steht in einer Objektkarte?", "Objektname, Klasse und die aktuellen Attributwerte", "nur die Methoden", "der Quelltext der Klasse", "Die Objektkarte zeigt den Zustand eines Exemplars.", "Was unterscheidet zwei Objekte?"],
  ],
  transfer: [
    ["In einer Grafikbibliothek gibt es die Klasse Kreis mit verschiebe(dx, dy). Wie bewegst du einen von drei Kreisen um 10 nach rechts?", "kreis2.verschiebe(10, 0)", "Kreis.verschiebe(10, 0)", "verschiebe(10)", "Die Methode wirkt auf das Objekt, an dem sie aufgerufen wird.", "Welches Objekt soll sich bewegen?"],
    ["Welche Methoden passen zu einer Klasse Tank?", "tanken(menge) und verbrauchen(menge)", "farbe() und hupen()", "einzahlen(betrag) und leeren()", "Methoden bilden ab, was man mit einem Tank tut.", "Was macht man mit einem Tank?"],
    ["Ein Kundenobjekt k1 bekommt eine neue Adresse. Was passiert mit dem Objekt k2 derselben Klasse?", "nichts, k2 behält seine Adresse", "k2 bekommt dieselbe Adresse", "k2 wird gelöscht", "Objekte haben getrennte Zustände.", "Teilen sich Objekte Attributwerte?"],
    ["Warum lässt sich die Wirklichkeit objektorientiert einfach abbilden?", "Dinge mit Eigenschaften und Fähigkeiten werden Objekte mit Attributen und Methoden.", "Weil man keine Daten braucht.", "Weil jede Klasse nur ein Objekt hat.", "Reale Gegenstände entsprechen Objekten.", "Wie beschreibt man einen Tank im Alltag?"],
  ],
});

// ─── Klassendiagramm, Kapselung, Implementierung ─────────────────────────

export const klassen = topic({
  id: "klassen",
  title: "Klassen entwerfen und implementieren",
  subtitle: "UML-Klassendiagramm, Kapselung, Konstruktor und Test",
  why: "Ein sauberes Klassendiagramm ist die Brücke von der Analyse zum Code; Kapselung schützt Objekte vor ungültigen Zuständen.",
  workshop: "Werkstatt: Die Klasse Tank",
  paragraphs: [
    "Das <strong>UML-Klassendiagramm</strong> zeigt eine Klasse als Kasten mit drei Teilen: Klassenname, Attribute mit Datentyp (<code>- fuellstand: double</code>) und Methoden mit Parametern und Rückgabetyp (<code>+ tanken(menge: double): double</code>). Das Zeichen vor dem Namen ist die <strong>Sichtbarkeit</strong>: <code>-</code> privat (nur innerhalb der Klasse), <code>+</code> öffentlich.",
    "<strong>Kapselung</strong>: Attribute sind privat, Zugriffe laufen über Methoden. So kann die Klasse prüfen, ob eine Änderung gültig ist: Ein Tank mit 60 Litern Kapazität nimmt höchstens auf, was noch hineinpasst. Lesende Methoden heißen oft get-Methoden (<code>getFuellstand()</code>), schreibende set-Methoden.",
    "Der <strong>Konstruktor</strong> erzeugt ein Objekt und setzt den Anfangszustand, z. B. <code>new Tank(60)</code> mit Kapazität 60 und Füllstand 0. Nach dem Implementieren testet man die Klasse mit <strong>instanziierten Objekten</strong>: Objekt erzeugen, Methoden aufrufen, Attributwerte mit den erwarteten Werten vergleichen.",
  ],
  example:
    "<pre><code>public class Tank {\n  private double kapazitaet;\n  private double fuellstand;\n\n  public Tank(double kapazitaet) {\n    this.kapazitaet = kapazitaet;\n    this.fuellstand = 0;\n  }\n\n  public double tanken(double menge) {\n    double passt = Math.min(menge, kapazitaet - fuellstand);\n    fuellstand = fuellstand + passt;\n    return passt;          // tatsächlich getankte Menge\n  }\n\n  public double getFuellstand() { return fuellstand; }\n}</code></pre><p>Test: <code>Tank t = new Tank(60); t.tanken(45); t.tanken(30);</code> liefert 45 und dann 15; der Füllstand ist 60, nicht 75.</p>",
  rule:
    "Klassendiagramm: Name, Attribute mit Typ, Methoden mit Signatur; - privat, + öffentlich. Attribute kapseln, Änderungen nur über prüfende Methoden; der Konstruktor setzt einen gültigen Anfangszustand.",
  terms: [
    ["Sichtbarkeit", "- privat, + öffentlich (in UML und im Code private/public)."],
    ["Kapselung", "Attribute privat, Zugriff nur über Methoden, die Regeln prüfen."],
    ["Konstruktor", "erzeugt ein Objekt und setzt seinen Anfangszustand."],
  ],
  quiz: [
    "Warum ist fuellstand in der Klasse Tank privat?",
    "Damit er nur über Methoden geändert wird, die prüfen, ob die Menge passt.",
    "Damit das Programm schneller läuft.",
    "Weil private Attribute weniger Speicher brauchen.",
    "Kapselung verhindert ungültige Zustände wie 75 Liter in einem 60-Liter-Tank.",
  ],
  stations: [
    {
      goal: "Lege die Sichtbarkeit von fuellstand fest.",
      options: ["+ fuellstand: double", "- fuellstand: double", "fuellstand weglassen"],
      outcomes: [
        "Öffentlich: Jeder Programmteil kann 75 Liter eintragen.",
        "Richtig: privat, Änderungen nur über tanken() und verbrauchen().",
        "Ohne Attribut kann der Tank seinen Zustand nicht speichern.",
      ],
      success: 1,
      draw: (choice) =>
        classBox(16, 10, 240, "Tank", ["- kapazitaet: double", ["+ fuellstand: double", "- fuellstand: double", "(fehlt)"][choice]], ["+ Tank(kapazitaet: double)", "+ tanken(menge: double): double", "+ getFuellstand(): double"], choice === 1 ? "lab-fill-ok" : "lab-fill-b") +
        codePanel(276, 10, 228, choice === 0 ? ["t.fuellstand = 75;", "// erlaubt: Tank überläuft"] : choice === 1 ? ["t.fuellstand = 75;", "// Compilerfehler: privat", "t.tanken(75); // prüft"] : ["// Zustand nicht", "// speicherbar"]) +
        verdict(170, ["Kapselung verletzt.", "Kapselung eingehalten.", "Attribut fehlt."][choice], choice === 1),
    },
    {
      goal: "Implementiere tanken so, dass der Tank nie überläuft.",
      options: ["fuellstand = fuellstand + menge", "nur so viel tanken, wie noch hineinpasst", "fuellstand = menge"],
      outcomes: [
        "Bei 45 + 30 Litern stehen 75 Liter im 60-Liter-Tank.",
        "Richtig: getankt wird min(menge, kapazitaet − fuellstand).",
        "Der alte Füllstand geht verloren.",
      ],
      success: 1,
      draw: (choice) => {
        const nach = [75, 60, 30][choice];
        return rect(40, 30, 80, 150, "lab-shape", 'rx="6"') + rect(40, 30 + 150 - (Math.min(nach, 60) / 60) * 150, 80, (Math.min(nach, 60) / 60) * 150, choice === 1 ? "lab-fill-ok" : "lab-fill-b") +
          (nach > 60 ? rect(40, 10, 80, 20, "lab-fill-b") : "") + text(80, 200, `${nach} l von 60 l`, "lab-text-small", "middle") +
          codePanel(160, 30, 344, ["Tank t = new Tank(60);", "t.tanken(45);", "t.tanken(30);", `// fuellstand = ${nach}`]) +
          verdict(140, ["Überlauf: ungültiger Zustand.", "Grenze geprüft.", "Zustand überschrieben."][choice], choice === 1);
      },
    },
    {
      goal: "Erzeuge einen leeren Tank mit 50 Litern Kapazität.",
      options: ["Tank t = new Tank(50);", "Tank t = Tank;", "Tank.kapazitaet = 50;"],
      outcomes: [
        "Richtig: Der Konstruktor setzt kapazitaet = 50 und fuellstand = 0.",
        "Falsch: Es wird kein Objekt erzeugt.",
        "Falsch: Die Kapazität gehört zu einem Objekt und ist privat.",
      ],
      success: 0,
      draw: (choice) =>
        codePanel(16, 10, 488, [["Tank t = new Tank(50);", "Tank t = Tank;", "Tank.kapazitaet = 50;"][choice]]) +
        (choice === 0 ? objektkarte(16, 60, "t", "Tank", ["kapazitaet = 50", "fuellstand = 0"], "lab-fill-ok") : text(16, 80, "Kein Objekt erzeugt.", "lab-text lab-text-bad")) +
        verdict(150, ["Konstruktor erzeugt ein gültiges Objekt.", "Kein Konstruktoraufruf.", "Zugriff auf private Daten der Klasse."][choice], choice === 0),
    },
  ],
  numeric: [
    numeric("tank", (rng, level) => {
      const kap = rng.pick([40, 50, 60, 70]);
      const erst = rng.int(10, kap - 15);
      const zweit = rng.int(kap - erst + 1, kap);
      const getankt = Math.min(zweit, kap - erst);
      if (level === 1) {
        return {
          prompt: `<code>Tank t = new Tank(${kap});</code> <code>t.tanken(${erst});</code> Welchen Wert liefert danach <code>t.tanken(${zweit})</code>?`,
          given: [`Kapazität: ${kap} l`, "tanken liefert die tatsächlich getankte Menge"],
          formulaHint: "Getankt wird höchstens so viel, wie noch hineinpasst: Kapazität − Füllstand.",
          fields: [numberField("getankt =", getankt, "l", 0, [{ value: zweit, hint: "So viel passt nicht mehr hinein; tanken begrenzt auf die freie Menge." }])],
          steps: [`Füllstand nach dem ersten Tanken: ${erst} l`, `Frei: ${kap} − ${erst} = ${kap - erst} l`, `<strong>${getankt} l</strong>`],
        };
      }
      const verbrauch = rng.int(5, erst);
      const frei = kap - (erst - verbrauch);
      const zuletzt = Math.min(zweit, frei);
      return {
        prompt: `Ein Fahrzeugobjekt hat einen Tank mit ${kap} l. Es wird mit ${erst} l betankt, verbraucht dann ${verbrauch} l und wird danach mit ${zweit} l betankt. Wie viele Liter nimmt der Tank beim letzten Tanken auf?`,
        given: [],
        fields: [numberField("getankt =", zuletzt, "l", 0, [{ value: Math.min(zweit, kap - erst), hint: "Der Verbrauch hat Platz geschaffen." }])],
        steps: [`Füllstand: ${erst} − ${verbrauch} = ${erst - verbrauch} l`, `Frei: ${kap} − ${erst - verbrauch} = ${frei} l`, `<strong>${zuletzt} l</strong>`],
      };
    }),
  ],
  guided: [
    ["Was bedeutet das Minuszeichen vor einem Attribut im Klassendiagramm?", "privat: nur innerhalb der Klasse zugreifbar", "der Wert ist negativ", "das Attribut wird gelöscht", "- steht für private, + für public.", "Sichtbarkeit …"],
    ["Welche drei Teile hat ein Klassenkasten in UML?", "Name, Attribute, Methoden", "Name, Objekte, Tabellen", "Start, Ablauf, Ende", "Drei Abschnitte untereinander.", "Was beschreibt eine Klasse?"],
    ["Wann wird der Konstruktor ausgeführt?", "beim Erzeugen eines Objekts", "bei jedem Methodenaufruf", "beim Beenden des Programms", "new Tank(60) ruft den Konstruktor auf.", "Wann entsteht ein Objekt?"],
    ["Wie testet man eine Klasse?", "Objekte erzeugen, Methoden aufrufen und Ergebnisse mit erwarteten Werten vergleichen", "nur das Klassendiagramm ansehen", "den Code ausdrucken", "Tests mit instanziierten Objekten.", "Was braucht man zum Ausprobieren?"],
  ],
  transfer: [
    ["Eine Klasse Konto soll verhindern, dass mehr abgehoben wird als vorhanden. Wie setzt du das um?", "kontostand privat, Methode abheben(betrag) prüft vor der Änderung", "kontostand öffentlich lassen", "abheben ohne Prüfung, später kontrollieren", "Kapselung plus Prüfung in der Methode.", "Wo wird die Regel durchgesetzt?"],
    ["Wie lautet im Klassendiagramm die Methode, die einen Betrag einzahlt und nichts zurückgibt?", "+ einzahlen(betrag: double)", "- einzahlen: double", "+ betrag: double", "Methode mit Parameter, öffentlich, ohne Rückgabetyp.", "Methode oder Attribut?"],
    ["Ein Test ergibt für new Tank(60), tanken(70) den Füllstand 70. Was ist der Fehler?", "tanken prüft die Kapazität nicht.", "Der Konstruktor ist falsch benannt.", "Der Test ist falsch, 70 ist korrekt.", "Der Zustand ist ungültig: mehr als die Kapazität.", "Was darf nie passieren?"],
    ["Welche Klasse passt zum Klassendiagramm „Kunde: - name: String, - kundennummer: int, + getName(): String“?", "Eine Klasse mit zwei privaten Attributen und einer öffentlichen get-Methode", "eine Klasse ohne Attribute", "eine Klasse mit öffentlichen Attributen", "Lies Sichtbarkeit, Typ und Rückgabetyp genau.", "Was bedeuten - und +?"],
  ],
});

// ─── Vererbung ───────────────────────────────────────────────────────────

function vererbungsBild(oben: string, links: string, rechts: string, tone = "lab-fill-a"): string {
  return classBox(170, 6, 180, oben, ["- kontostand: double"], ["+ einzahlen(b: double)", "+ abheben(b: double)"], "lab-fill-c") +
    classBox(16, 150, 200, links, ["- zinssatz: double"], ["+ verzinsen()"], tone) +
    classBox(304, 150, 200, rechts, ["- dispo: double"], ["+ abheben(b: double)"], tone) +
    line(116, 150, 116, 130, "lab-ink") + line(404, 150, 404, 130, "lab-ink") + line(116, 130, 404, 130, "lab-ink") + line(260, 130, 260, 112, "lab-ink") +
    polygon([{ x: 260, y: 98 }, { x: 251, y: 114 }, { x: 269, y: 114 }], "lab-plot-bg lab-cell");
}

export const vererbung = topic({
  id: "vererbung",
  title: "Vererbung",
  subtitle: "Basisklasse und abgeleitete Klassen",
  why: "Mit Vererbung erweitert man bewährte Klassen, statt Code zu kopieren: Ein Sparkonto ist ein Konto mit Zinsen.",
  workshop: "Werkstatt: Konten spezialisieren",
  paragraphs: [
    "Bei der <strong>Vererbung</strong> übernimmt eine <strong>abgeleitete Klasse</strong> (Unterklasse) alle Attribute und Methoden ihrer <strong>Basisklasse</strong> (Oberklasse) und ergänzt eigene. Es gilt die <strong>„ist ein“-Beziehung</strong>: Ein Sparkonto ist ein Konto. Gemeinsames steht einmal in der Basisklasse, Besonderes in der Unterklasse (Spezialisierung).",
    "Eine Unterklasse kann eine geerbte Methode <strong>überschreiben</strong>, z. B. erlaubt ein Girokonto beim Abheben einen Dispositionskredit. In UML zeigt ein Pfeil mit hohler Dreiecksspitze von der Unterklasse zur Basisklasse. In Java schreibt man <code>class Sparkonto extends Konto</code>; der Konstruktor ruft mit <code>super(…)</code> den Konstruktor der Basisklasse auf.",
    "Vererbung lohnt sich, wenn die „ist ein“-Beziehung wirklich gilt. Ein Kunde ist kein Konto, er hat eines: Das ist eine Assoziation, keine Vererbung.",
  ],
  example:
    "<pre><code>public class Sparkonto extends Konto {\n  private double zinssatz;\n\n  public Sparkonto(double zinssatz) {\n    super();\n    this.zinssatz = zinssatz;\n  }\n\n  public void verzinsen() {\n    einzahlen(getKontostand() * zinssatz);\n  }\n}</code></pre><p>Auf ein neues Sparkonto mit Zinssatz 0,02 werden mit <code>einzahlen(1000)</code> 1 000 € eingezahlt; nach <code>verzinsen()</code> hat es 1 020 €. einzahlen und getKontostand sind geerbt.</p>",
  rule:
    "Unterklasse erbt Attribute und Methoden der Basisklasse, ergänzt eigene und kann Methoden überschreiben. Nur bei echter „ist ein“-Beziehung vererben. UML: hohle Dreiecksspitze zeigt zur Basisklasse.",
  terms: [
    ["Basisklasse und abgeleitete Klasse", "Ober- und Unterklasse; die Unterklasse erbt."],
    ["„ist ein“-Beziehung", "Prüffrage für Vererbung: Ein Sparkonto ist ein Konto."],
    ["Überschreiben", "Unterklasse definiert eine geerbte Methode neu."],
  ],
  quiz: [
    "Welche Beziehung ist eine Vererbung?",
    "Lkw – Fahrzeug, denn ein Lkw ist ein Fahrzeug",
    "Fahrer – Lkw, denn ein Fahrer fährt einen Lkw",
    "Motor – Lkw, denn ein Lkw hat einen Motor",
    "Nur bei „ist ein“ vererbt man; „hat ein“ und „fährt“ sind Assoziationen.",
  ],
  stations: [
    {
      goal: "Wähle die Beziehung, die eine Vererbung ist.",
      options: ["Kunde erbt von Konto", "Sparkonto erbt von Konto", "Konto erbt von Kunde"],
      outcomes: [
        "Falsch: Ein Kunde hat ein Konto; er ist keines.",
        "Richtig: Ein Sparkonto ist ein Konto.",
        "Falsch: Ein Konto ist kein Kunde.",
      ],
      success: 1,
      draw: (choice) => vererbungsBild("Konto", choice === 1 ? "Sparkonto" : choice === 0 ? "Kunde" : "Sparkonto", "Girokonto", choice === 1 ? "lab-fill-ok" : "lab-fill-b") +
        verdict(270, ["„hat ein“, keine Vererbung.", "„ist ein“: Vererbung passt.", "Richtung und Beziehung falsch."][choice], choice === 1),
    },
    {
      goal: "Wo steht das Attribut kontostand?",
      options: ["in Sparkonto und Girokonto je einmal", "nur in der Basisklasse Konto", "nur in Sparkonto"],
      outcomes: [
        "Doppelter Code: Änderungen müssen an zwei Stellen gemacht werden.",
        "Richtig: Gemeinsames gehört in die Basisklasse und wird vererbt.",
        "Dann hätte ein Girokonto keinen Kontostand.",
      ],
      success: 1,
      draw: (choice) => vererbungsBild("Konto", "Sparkonto", "Girokonto", choice === 1 ? "lab-fill-ok" : "lab-fill-b") +
        verdict(270, ["Redundanz in den Unterklassen.", "Einmal in der Basisklasse.", "Girokonto ohne Kontostand."][choice], choice === 1),
    },
    {
      goal: "Ein Girokonto soll bis 500 € ins Minus gehen dürfen. Wie setzt du das um?",
      options: ["abheben im Girokonto überschreiben", "abheben in Konto für alle ändern", "eine neue Klasse ohne Vererbung schreiben"],
      outcomes: [
        "Richtig: Nur das Girokonto verhält sich anders; Sparkonto bleibt unverändert.",
        "Dann dürften auch Sparkonten ins Minus.",
        "Alles Gemeinsame müsste neu geschrieben werden.",
      ],
      success: 0,
      draw: (choice) =>
        codePanel(16, 10, 488, choice === 0
          ? ["class Girokonto extends Konto {", "  @Override", "  public void abheben(double b) {", "    if (getKontostand() - b >= -dispo) { … }", "  }", "}"]
          : choice === 1
            ? ["class Konto {", "  public void abheben(double b) {", "    // jetzt für alle Konten bis -500 erlaubt", "  }", "}"]
            : ["class Girokonto {", "  // kontostand, einzahlen, abheben …", "  // alles noch einmal geschrieben", "}"]) +
        verdict(140, ["Überschreiben: gezielte Spezialisierung.", "Regel gilt für alle Konten.", "Code doppelt."][choice], choice === 0),
    },
  ],
  numeric: [
    numeric("konten", (rng, level) => {
      if (level === 1) {
        const k = rng.pick([500, 800, 1000, 1200, 2000]);
        const z = rng.pick([1, 2, 3, 4]);
        const neu = k * (1 + z / 100);
        return {
          prompt: `Ein Sparkonto hat ${fmt(k, 0)} € und den Zinssatz ${z} %. Welchen Kontostand hat es nach einmal <code>verzinsen()</code>?`,
          given: [`Kontostand: ${fmt(k, 0)} €`, `zinssatz: ${fmt(z / 100, 2)}`],
          formulaHint: "verzinsen() zahlt Kontostand · zinssatz ein (geerbte Methode einzahlen).",
          fields: [numberField("Kontostand =", neu, "€", 2, [{ value: k * (z / 100), hint: "Das sind nur die Zinsen; sie werden zum Kontostand addiert." }])],
          steps: [`Zinsen: ${fmt(k, 0)} · ${fmt(z / 100, 2)} = ${euro(k * (z / 100))} €`, `${fmt(k, 0)} + ${euro(k * (z / 100))}`, `<strong>${euro(neu)} €</strong>`],
        };
      }
      const stand = rng.pick([100, 200, 300]);
      const dispo = 500;
      const betrag = rng.pick([400, 650, 800, 900]);
      const erlaubt = stand - betrag >= -dispo;
      const neu = erlaubt ? stand - betrag : stand;
      return {
        prompt: `Ein Girokonto überschreibt abheben: Es bucht nur ab, wenn der Kontostand danach mindestens −${dispo} € beträgt, sonst bleibt alles unverändert. Kontostand ${stand} €, abheben(${betrag}). Wie hoch ist der Kontostand danach?`,
        given: [],
        fields: [numberField("Kontostand =", neu, "€", 0, [{ value: stand - betrag, hint: erlaubt ? "Richtig gerechnet." : `${stand} − ${betrag} unterschreitet −${dispo} €; die Methode bucht nicht ab.` }].filter((s) => s.value !== neu))],
        steps: [`${stand} − ${betrag} = ${fmt(stand - betrag, 0)}`, erlaubt ? `≥ −${dispo}: Abbuchung erlaubt` : `&lt; −${dispo}: keine Abbuchung`, `<strong>${fmt(neu, 0)} €</strong>`],
      };
    }),
  ],
  guided: [
    ["Was erbt eine abgeleitete Klasse?", "die Attribute und Methoden der Basisklasse", "nur den Klassennamen", "nichts, sie beginnt leer", "Alles Geerbte ist verfügbar und kann ergänzt werden.", "Was bekommt das Sparkonto vom Konto?"],
    ["Wie lautet die Prüffrage für eine Vererbung?", "Ist ein B ein A?", "Hat ein B ein A?", "Benutzt B ein A?", "Vererbung bildet „ist ein“ ab.", "Sparkonto … Konto"],
    ["Wohin zeigt in UML die hohle Dreiecksspitze?", "zur Basisklasse", "zur Unterklasse", "zu einem Objekt", "Pfeil von der Unterklasse zur Oberklasse.", "Wer erbt von wem?"],
    ["Wie heißt es, wenn eine Unterklasse eine geerbte Methode neu definiert?", "Überschreiben", "Überladen", "Kapseln", "Override: gleiche Methode, anderes Verhalten.", "Neu schreiben …"],
  ],
  transfer: [
    ["Für ein Zeichenprogramm gibt es Kreis und Rechteck; beide haben Position, Farbe und verschiebe(). Wie modellierst du?", "Basisklasse Grafikobjekt mit Position, Farbe, verschiebe(); Kreis und Rechteck erben", "Kreis erbt von Rechteck", "beide Klassen unabhängig mit doppeltem Code", "Gemeinsames in die Basisklasse, Besonderes (Radius, Breite) in die Unterklassen.", "Was haben beide gemeinsam?"],
    ["Ein Kollege lässt Kunde von Adresse erben, um an die Straße zu kommen. Wie bewertest du das?", "falsch: Ein Kunde ist keine Adresse, er hat eine; das ist eine Assoziation", "richtig, weil es weniger Code ist", "richtig, weil beide Daten speichern", "Vererbung nur bei „ist ein“.", "Ist ein Kunde eine Adresse?"],
    ["Welche Methode ruft new Sparkonto(0,02) zuerst auf?", "den Konstruktor von Sparkonto, der mit super() den von Konto aufruft", "verzinsen()", "nur den Konstruktor von Konto", "Erst wird der Basisteil initialisiert, dann der besondere.", "Wofür steht super()?"],
    ["Eine neue Kontoart Tagesgeld soll wie Sparkonto Zinsen bekommen, aber monatlich. Was ist sinnvoll?", "Tagesgeld von Sparkonto ableiten und verzinsen() anpassen", "Sparkonto kopieren", "Konto ändern, damit alle monatlich verzinsen", "Spezialisierung durch Ableiten und Überschreiben.", "Was ist ähnlich, was anders?"],
  ],
});

// ─── Objektorientierte Analyse: Klassen und Assoziationen ────────────────

function assoziation(links: string, rechts: string, m1: string, m2: string, label: string, ok: boolean): string {
  return classBox(16, 30, 160, links, ["- name: String"], ["+ ausleihen(r: Fahrrad)"], "lab-fill-a") +
    classBox(344, 30, 160, rechts, ["- nummer: int", "- farbe: String"], ["+ istFrei(): boolean"], "lab-fill-a") +
    line(176, 70, 344, 70, "lab-ink") + text(260, 62, label, "lab-text-small", "middle") +
    text(184, 88, m1, `lab-text-small lab-text-strong ${ok ? "lab-text-ok" : "lab-text-bad"}`) +
    text(336, 88, m2, `lab-text-small lab-text-strong ${ok ? "lab-text-ok" : "lab-text-bad"}`, "end");
}

export const ooaKlassen = topic({
  id: "ooa-klassen",
  title: "Anforderungen objektorientiert analysieren",
  subtitle: "Klassen, Attribute, Methoden und Assoziationen ableiten",
  why: "Bevor ein Softwaresystem gebaut wird, muss klar sein, welche Objekte es verwaltet und wie sie zusammenhängen. Fehler in der Analyse ziehen sich durch das ganze Projekt.",
  workshop: "Werkstatt: Ein Fahrradverleih als Klassenmodell",
  paragraphs: [
    "Die <strong>objektorientierte Analyse</strong> untersucht eine fachliche Aufgabenstellung, bevor programmiert wird. Ein bewährter Einstieg ist die Textanalyse der Anforderungen: <strong>Substantive</strong> sind Kandidaten für Klassen oder Attribute, <strong>Verben</strong> für Methoden oder Beziehungen. Was eigene Eigenschaften und ein eigenes Verhalten hat (Fahrrad), wird Klasse; was nur einen Wert beschreibt (Farbe), wird Attribut.",
    "Eine <strong>Assoziation</strong> verbindet Klassen, deren Objekte miteinander zu tun haben, z. B. „Kunde leiht Fahrrad“. <strong>Multiplizitäten</strong> an den Enden geben an, wie viele Objekte beteiligt sind: <code>1</code> genau eins, <code>0..1</code> keins oder eins, <code>*</code> beliebig viele, <code>1..*</code> mindestens eins. Man liest sie über die Linie hinweg: „Ein Kunde leiht 0..* Fahrräder, ein Fahrrad ist an 0..1 Kunden verliehen.“",
    "Das Ergebnis ist ein <strong>Klassendiagramm</strong> der Fachlichkeit: Klassen mit Attributen und Methoden, verbunden durch beschriftete Assoziationen mit Multiplizitäten. Es dient als Grundlage für die Implementierung und zur Abstimmung mit dem Auftraggeber.",
  ],
  example:
    "<p>Anforderung: „Ein Kunde kann mehrere Fahrräder gleichzeitig ausleihen. Jedes Fahrrad hat eine Nummer und eine Farbe und ist höchstens an einen Kunden verliehen. Fahrräder stehen an Stationen.“ Klassen: Kunde, Fahrrad, Station. Attribute: nummer, farbe. Methode: ausleihen(). Assoziationen: Kunde 0..1 — leiht — * Fahrrad, Station 1 — hat — * Fahrrad.</p>",
  rule:
    "Substantive werden Klassen oder Attribute, Verben Methoden oder Assoziationen. Assoziationen tragen Namen und Multiplizitäten (1, 0..1, *, 1..*), die man in beide Richtungen prüft.",
  terms: [
    ["Assoziation", "Beziehung zwischen Klassen, deren Objekte miteinander zu tun haben."],
    ["Multiplizität", "Anzahl beteiligter Objekte: 1, 0..1, *, 1..*."],
    ["Textanalyse", "Substantive → Klassen/Attribute, Verben → Methoden/Assoziationen."],
  ],
  quiz: [
    "„Jedes Fahrrad steht an genau einer Station, an einer Station stehen beliebig viele Fahrräder.“ Welche Multiplizität steht bei Station?",
    "1",
    "*",
    "0..1",
    "Von einem Fahrrad aus gesehen gibt es genau eine Station; diese Zahl steht am Ende der Station.",
  ],
  stations: [
    {
      goal: "Setze die Multiplizitäten der Assoziation „leiht“ nach der Anforderung.",
      options: ["Kunde 1 — 1 Fahrrad", "Kunde 0..1 — * Fahrrad", "Kunde * — * Fahrrad"],
      outcomes: [
        "Zu eng: Ein Kunde könnte nur ein Fahrrad leihen, und jedes Fahrrad müsste immer verliehen sein.",
        "Richtig: Ein Kunde leiht beliebig viele, ein Fahrrad ist an höchstens einen Kunden verliehen.",
        "Zu weit: Ein Fahrrad wäre gleichzeitig an mehrere Kunden verliehen.",
      ],
      success: 1,
      draw: (choice) => assoziation("Kunde", "Fahrrad", ["1", "0..1", "*"][choice], ["1", "*", "*"][choice], "leiht", choice === 1) +
        verdict(160, ["Zu eng.", "Passt zur Anforderung.", "Ein Rad, viele Kunden: unmöglich."][choice], choice === 1),
    },
    {
      goal: "Entscheide, ob „Farbe“ eine Klasse oder ein Attribut ist.",
      options: ["eigene Klasse Farbe", "Attribut farbe von Fahrrad", "Methode farbe()"],
      outcomes: [
        "Zu aufwendig: Die Farbe hat hier weder eigene Eigenschaften noch Verhalten.",
        "Richtig: Die Farbe beschreibt nur einen Wert des Fahrrads.",
        "Eine Farbe ist kein Verhalten.",
      ],
      success: 1,
      draw: (choice) => assoziation("Kunde", "Fahrrad", "0..1", "*", "leiht", true) +
        (choice === 0 ? classBox(344, 150, 160, "Farbe", ["- name: String"], [], "lab-fill-b") + line(424, 120, 424, 150, "lab-ink") : "") +
        verdict(choice === 0 ? 240 : 170, ["Klasse ohne eigenes Verhalten.", "Attribut eines Fahrrads.", "Kein Verhalten."][choice], choice === 1),
    },
    {
      goal: "Ordne das Verb „ausleihen“ aus der Anforderung zu.",
      options: ["Klasse Ausleihen", "Attribut ausleihen", "Methode ausleihen() bzw. Assoziation „leiht“"],
      outcomes: [
        "Verben werden selten Klassen; hier entsteht keine eigenständige Sache.",
        "Ein Verb beschreibt keine Eigenschaft.",
        "Richtig: Verben werden Methoden oder Beziehungen.",
      ],
      success: 2,
      draw: (choice) => assoziation("Kunde", "Fahrrad", "0..1", "*", "leiht", choice === 2) +
        lines(16, 170, ["Anforderung: „Ein Kunde kann mehrere Fahrräder ausleihen.“", `Zuordnung: ${["Klasse", "Attribut", "Methode/Assoziation"][choice]}`]) +
        verdict(210, ["Verb als Klasse.", "Verb als Attribut.", "Verb als Methode bzw. Beziehung."][choice], choice === 2),
    },
  ],
  guided: [
    ["Welche Wortart liefert bei der Textanalyse Kandidaten für Klassen?", "Substantive", "Verben", "Adjektive", "Substantive benennen Dinge.", "Dinge oder Tätigkeiten?"],
    ["Was bedeutet die Multiplizität 1..*?", "mindestens eins", "genau eins", "keins oder eins", "1..* = eins oder mehr.", "Untergrenze 1 …"],
    ["„Eine Bestellung gehört zu genau einem Kunden.“ Welche Multiplizität steht am Kunden-Ende?", "1", "*", "0..*", "Von der Bestellung aus: genau ein Kunde.", "Wie viele Kunden hat eine Bestellung?"],
    ["Wann wird ein Substantiv eine eigene Klasse?", "wenn es eigene Eigenschaften und eigenes Verhalten hat", "immer", "nie", "Sonst ist es ein Attribut.", "Hat es selbst Attribute?"],
  ],
  transfer: [
    ["Bibliothek: „Ein Leser kann bis zu fünf Bücher ausleihen; ein Exemplar ist höchstens an einen Leser verliehen.“ Welche Multiplizitäten?", "Leser 0..1 — 0..5 Exemplar", "Leser 1 — 1 Exemplar", "Leser * — * Exemplar", "Höchstens fünf Exemplare je Leser, höchstens ein Leser je Exemplar.", "Prüfe beide Richtungen."],
    ["In der Anforderung steht „Postleitzahl“. Klasse oder Attribut?", "meist Attribut der Adresse", "immer eigene Klasse", "Methode", "Eine Postleitzahl ist ein Wert ohne eigenes Verhalten.", "Hat sie eigene Methoden?"],
    ["Kino: „Eine Vorstellung findet in genau einem Saal statt, in einem Saal laufen viele Vorstellungen.“ Was modellierst du?", "Assoziation Saal 1 — * Vorstellung", "Vererbung Vorstellung erbt von Saal", "Saal als Attribut von Kino ohne Beziehung", "„findet statt in“ ist eine Beziehung, keine „ist ein“-Beziehung.", "Ist eine Vorstellung ein Saal?"],
    ["Warum stimmt man das Klassendiagramm mit dem Auftraggeber ab, bevor programmiert wird?", "Missverständnisse in den Anforderungen werden früh und billig entdeckt.", "weil der Auftraggeber programmiert", "Das ist nicht nötig.", "Analysefehler sind später teuer.", "Wann ist eine Änderung am billigsten?"],
  ],
});

// ─── Use-Case- und Aktivitätsdiagramm ────────────────────────────────────

function strichmann(x: number, y: number, name: string): string {
  return circle(x, y, 9, "lab-plot-bg lab-cell") + line(x, y + 9, x, y + 34, "lab-ink") + line(x - 14, y + 18, x + 14, y + 18, "lab-ink") +
    line(x, y + 34, x - 10, y + 52, "lab-ink") + line(x, y + 34, x + 10, y + 52, "lab-ink") + text(x, y + 68, name, "lab-text-small", "middle");
}

function usecase(x: number, y: number, name: string, tone = "lab-fill-a"): string {
  return `<ellipse cx="${x}" cy="${y}" rx="78" ry="20" class="${tone} lab-cell" />` + text(x, y + 4, name, "lab-text-small", "middle");
}

export const umlDynamisch = topic({
  id: "uml-dynamisch",
  title: "Abläufe modellieren mit UML",
  subtitle: "Use-Case-Diagramm und Aktivitätsdiagramm",
  why: "Klassendiagramme zeigen, was es gibt; dynamische Modelle zeigen, wer was tut und in welcher Reihenfolge. Beides zusammen beschreibt ein System vollständig.",
  workshop: "Werkstatt: Ausleihe als Use Case und Ablauf",
  paragraphs: [
    "Das <strong>Use-Case-Diagramm</strong> (Anwendungsfalldiagramm) zeigt, wer das System wofür nutzt. <strong>Akteure</strong> (Strichmännchen) stehen außerhalb der Systemgrenze, z. B. Kunde oder Mitarbeiter; <strong>Anwendungsfälle</strong> (Ellipsen) innerhalb, z. B. „Fahrrad ausleihen“. Eine «include»-Beziehung bindet einen Fall ein, der <em>immer</em> mitläuft („Kunde identifizieren“); «extend» ergänzt einen Fall nur <em>unter Bedingungen</em> („Helm dazubuchen“).",
    "Das <strong>Aktivitätsdiagramm</strong> zeigt den Ablauf eines Falls: Startknoten (gefüllter Kreis), Aktionen (abgerundete Rechtecke), Entscheidungen (Raute) mit Bedingungen in eckigen Klammern wie <code>[Fahrrad frei]</code>, Zusammenführungen, parallele Abläufe zwischen Gabelung und Vereinigung (Balken) und den Endknoten (Kreis mit Punkt). Partitionen (Schwimmbahnen) zeigen, welcher Beteiligte eine Aktion ausführt.",
    "Beide Diagramme sind <strong>dynamische Modelle</strong>: Sie erfassen Abläufe in Bezug auf die Objekte und die beteiligten Akteure und ergänzen das statische Klassendiagramm.",
  ],
  example:
    "<p>Use Case „Fahrrad ausleihen“ mit Akteur Kunde, «include» „Kunde identifizieren“, «extend» „Helm dazubuchen“. Aktivitätsdiagramm: Start → Kunde meldet sich an → Station prüft freie Räder → [Fahrrad frei] Schloss öffnen → Ende; [kein Fahrrad frei] Hinweis anzeigen → Ende.</p>",
  rule:
    "Use-Case-Diagramm: Akteure außerhalb, Anwendungsfälle innerhalb der Systemgrenze; «include» immer, «extend» unter Bedingungen. Aktivitätsdiagramm: Start, Aktionen, Entscheidungen mit [Bedingungen], Ende; Partitionen zeigen, wer handelt.",
  terms: [
    ["Akteur", "Person oder System außerhalb, das mit dem System interagiert."],
    ["«include» und «extend»", "include: läuft immer mit; extend: ergänzt unter Bedingungen."],
    ["Aktivitätsdiagramm", "Ablauf aus Aktionen, Entscheidungen mit Bedingungen, Start- und Endknoten."],
  ],
  quiz: [
    "Bei jeder Ausleihe muss sich der Kunde anmelden. Welche Beziehung hat „Ausleihen“ zu „Anmelden“?",
    "«include»",
    "«extend»",
    "Vererbung",
    "Das Anmelden läuft bei jeder Ausleihe mit; das ist eine «include»-Beziehung.",
  ],
  stations: [
    {
      goal: "Wer ist im Use-Case-Diagramm des Fahrradverleihs ein Akteur?",
      options: ["Fahrrad", "Kunde", "Datenbanktabelle"],
      outcomes: [
        "Das Fahrrad ist ein Objekt im System, kein Nutzer.",
        "Richtig: Der Kunde nutzt das System von außen.",
        "Eine Tabelle ist ein Teil der Umsetzung.",
      ],
      success: 1,
      draw: (choice) =>
        rect(150, 10, 300, 150, "lab-plot-bg", 'rx="8"') + text(160, 28, "System Fahrradverleih", "lab-text-small lab-text-strong") +
        strichmann(70, 50, ["Fahrrad", "Kunde", "Tabelle"][choice]) + usecase(300, 70, "Fahrrad ausleihen") + usecase(300, 125, "Fahrrad zurückgeben") +
        line(84, 70, 222, 70, "lab-ink") + line(84, 70, 222, 125, "lab-ink") +
        verdict(180, ["Objekt statt Akteur.", "Akteur außerhalb der Systemgrenze.", "Technik statt Akteur."][choice], choice === 1),
    },
    {
      goal: "Modelliere: Ein Helm kann bei der Ausleihe auf Wunsch dazugebucht werden.",
      options: ["«include» von Ausleihen zu Helm", "«extend» von Helm zu Ausleihen", "eigener Akteur Helm"],
      outcomes: [
        "Dann müsste bei jeder Ausleihe ein Helm gebucht werden.",
        "Richtig: Der Helm ergänzt die Ausleihe nur auf Wunsch.",
        "Ein Helm nutzt das System nicht.",
      ],
      success: 1,
      draw: (choice) =>
        rect(150, 10, 350, 170, "lab-plot-bg", 'rx="8"') + strichmann(70, 50, "Kunde") +
        usecase(270, 60, "Fahrrad ausleihen") + usecase(400, 140, "Helm dazubuchen", choice === 1 ? "lab-fill-ok" : "lab-fill-b") +
        line(84, 70, 192, 60, "lab-ink") + (choice === 2 ? "" : arrow(choice === 1 ? 380 : 300, choice === 1 ? 120 : 80, choice === 1 ? 300 : 380, choice === 1 ? 80 : 120, "lab-dashed", 1.4) +
        text(355, 95, choice === 1 ? "«extend»" : "«include»", "lab-text-small", "middle")) +
        verdict(200, ["Immer mitgebucht: falsch.", "Optional: «extend».", "Kein Akteur."][choice], choice === 1),
    },
    {
      goal: "Beschrifte die Entscheidung im Aktivitätsdiagramm der Ausleihe.",
      options: ["[Fahrrad frei] und [kein Fahrrad frei]", "nur [Fahrrad frei]", "[ja] und [vielleicht]"],
      outcomes: [
        "Richtig: Die Bedingungen schließen sich aus und decken alle Fälle ab.",
        "Der Fall ohne freies Rad fehlt.",
        "Die Bedingungen sind unklar und decken nicht alle Fälle ab.",
      ],
      success: 0,
      draw: (choice) => {
        let svg = circle(40, 40, 8, "lab-ink") + arrow(48, 40, 80, 40, "lab-axis", 1.4);
        svg += node(80, 24, 120, 32, "Anmelden", "lab-fill-a") + arrow(200, 40, 228, 40, "lab-axis", 1.4);
        svg += polygon([{ x: 248, y: 24 }, { x: 268, y: 40 }, { x: 248, y: 56 }, { x: 228, y: 40 }], "lab-fill-c");
        const labels = [["[Fahrrad frei]", "[kein Fahrrad frei]"], ["[Fahrrad frei]", ""], ["[ja]", "[vielleicht]"]][choice];
        svg += arrow(268, 40, 330, 40, "lab-axis", 1.4) + text(300, 32, labels[0], "lab-text-small", "middle") + node(330, 24, 130, 32, "Schloss öffnen", "lab-fill-a");
        svg += arrow(248, 56, 248, 100, "lab-axis", 1.4) + text(256, 82, labels[1], "lab-text-small") + node(190, 100, 130, 32, "Hinweis zeigen", labels[1] ? "lab-fill-a" : "lab-fill-b");
        svg += circle(480, 116, 9, "lab-plot-bg lab-cell") + circle(480, 116, 5, "lab-ink") + arrow(320, 116, 470, 116, "lab-axis", 1.4) + arrow(395, 56, 470, 112, "lab-axis", 1.4);
        return svg + verdict(160, ["Vollständig und eindeutig.", "Ein Fall fehlt.", "Unklare Bedingungen."][choice], choice === 0);
      },
    },
  ],
  guided: [
    ["Wie wird ein Akteur im Use-Case-Diagramm dargestellt?", "als Strichmännchen außerhalb der Systemgrenze", "als Ellipse im System", "als Raute", "Akteure stehen außen, Anwendungsfälle innen.", "Wer nutzt das System?"],
    ["Wofür steht die Raute im Aktivitätsdiagramm?", "für eine Entscheidung oder Zusammenführung", "für den Start", "für eine Klasse", "Von der Raute gehen Kanten mit Bedingungen aus.", "Wo verzweigt der Ablauf?"],
    ["Was ist der Unterschied zwischen «include» und «extend»?", "include läuft immer mit, extend nur unter Bedingungen", "beide laufen immer", "extend ist eine Vererbung", "include ist Pflicht, extend optional.", "Immer oder manchmal?"],
    ["Wofür nutzt man Partitionen (Schwimmbahnen) im Aktivitätsdiagramm?", "um zu zeigen, wer eine Aktion ausführt", "um Klassen zu vererben", "um Daten zu speichern", "Jede Bahn gehört einem Beteiligten.", "Wer macht was?"],
  ],
  transfer: [
    ["Ein Onlineshop: Bezahlen erfordert immer eine Adressprüfung; ein Gutschein kann optional eingelöst werden. Welche Beziehungen?", "Bezahlen «include» Adressprüfung; Gutschein einlösen «extend» Bezahlen", "beide «include»", "beide «extend»", "Pflicht = include, optional = extend.", "Was passiert immer, was nur manchmal?"],
    ["Beim Ausleihen werden gleichzeitig das Schloss geöffnet und eine Bestätigung gesendet. Wie modellierst du das im Aktivitätsdiagramm?", "mit Gabelung und Vereinigung (Balken) für parallele Aktionen", "mit einer Raute", "mit zwei Startknoten", "Parallele Abläufe zwischen zwei Balken.", "Nacheinander oder gleichzeitig?"],
    ["Ist ein Zahlungsdienst, an den der Verleih Zahlungen übergibt, ein Akteur?", "Ja, ein externes System kann ein Akteur sein.", "Nein, Akteure sind immer Menschen.", "Nein, er ist ein Anwendungsfall.", "Akteure sind Rollen außerhalb des Systems, auch andere Systeme.", "Steht er innerhalb oder außerhalb?"],
    ["Wozu dient ein Aktivitätsdiagramm neben dem Klassendiagramm?", "Es zeigt den Ablauf und die beteiligten Akteure; das Klassendiagramm zeigt die Struktur.", "Es ersetzt das Klassendiagramm.", "Es zeigt nur die Datentypen.", "Dynamisches und statisches Modell ergänzen sich.", "Struktur oder Ablauf?"],
  ],
});
