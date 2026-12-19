# Latein 13 · Gymnasium Bayern

Warum verspricht Jupiter Rom grenzenlose Herrschaft? Wann ist eine Menge
ein Volk? In 19 gemeinsamen Lektionen liest du Vergil, Horaz, Augustus
und Cicero. Das Leistungsfach ergänzt fünf Lektionen zu Livius, Augustus,
politischer Verantwortung bei Cicero und den beiden Gemeinschaften bei
Augustinus. Du kannst den Kurs im Lernpfad wechseln.

Übersetze den Auszug zunächst selbst und klappe dann die Arbeitsübersetzung
auf. In der Werkstatt untersuchst du drei Textbefunde. Schnellcheck,
Kurzaufgabe und eine eigene Antwort mit Kriterienvergleich führen durch
Level 1. Level 2 bietet eine zusätzliche Transferaufgabe. Das Nachschlagewerk
erklärt Begriffe aus Epos, Staatsdenken, Metrik und Satzbau.

**Für Eltern und Lehrkräfte:** Der Browser speichert Lernstand und Entwürfe
lokal im jeweiligen Profil (`latein_gym13_academy_progress_v1`). Die App
bewertet oder übermittelt keine freien Texte. Bei einem geteilten Konto
am Ende „Lokalen Fortschritt zurücksetzen“ wählen. Das löscht auch die
Entwürfe. Externe Quellen öffnen nur auf Klick.

Mit `npm ci` und `npm run dev` lokal auf Port 5388 starten. `npm test` prüft
unter anderem den Lehrplanabgleich. `npm run package:zip` baut die einzelne
HTML-Datei und das Offline-Paket mit Startskripten in `release/`.
`node scripts/verify-browser.mjs` prüft die gebaute App in Chrome
(`CHROME_BIN` bei abweichendem Installationspfad).

Die 48 Karten stehen in `cell.json`. [Lehrplan, Quellen und Bestandsabgleich](../docs/latein-gymnasium-13-coverage.md)
erläutern die Grenzen der Übungen. Version 0.0: Lehrkraftprüfung offen.
