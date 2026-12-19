# Englisch 10 · Mittelschule Bayern

Offlinefähiges ZAM-Academy-Paket für die Mittlere-Reife-Klasse M10. Es enthält
36 Lektionen mit Erklärung und Beispiel, fiktivem Material, Schnellcheck, zwei
Kurzaufgaben, drei erreichbaren Werkstattzielen und zwei eigenständigen
Produktionsaufgaben.

| Bereich | Inhalte |
| --- | --- |
| Kommunikation | Beruf, Bank und Behörden, Fundbüro-Sprachmittlung, Diskussion und Präsentation |
| Sprachwerkstatt | `whose/whom`, Adverbvergleich, present perfect progressive, past perfect, SVO, if-clauses Typ II/III, Passiv, indirekte Rede, Phrasal Verbs, Kollokationen, Gerund, `used to`, `would rather` |
| Welt und Gesellschaft | Global English, USA, UK und Commonwealth, Indien, Australien, Jugendkultur und Stereotypkritik |
| Texte und Medien | Bewerbung, Leserbrief/Kommentar, Werbung und Infografik, Perspektivwechsel in einer Geschichte |
| Lernstrategien | Wörterbuch und IPA, Wortnetze, false friends, Inferenz sowie Quellen- und Zukunftsplanung |

Acht fiktive Hörskripte verwenden ausschließlich lokal installierte
Browserstimmen; Transkript und Partnerlesen sind der zugängliche Fallback.
Fortschritt und freie Texte bleiben im `localStorage`. Es gibt keine Lehrvideos,
keine Aufnahme und keine Laufzeitrequests an Dritte.

Die Zelle `zam-academy:englisch-mittelschule-10` enthält 36 Atome mit 72
Wiederholungskarten. [`coverage.json`](coverage.json) bildet alle 60
Lehrplanstatements des M10-Fachlehrplans ab. Der Vorschlag in
[`replaces-de-by.json`](replaces-de-by.json) ist ungefreigebte proposal-only
Vollständigkeitsdokumentation ohne Altzellen, Ersetzungen oder Stilllegungen.
Version 0.0 steht zur Lehrkraftprüfung bereit.

## Entwicklung

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```

Der Entwicklungsserver verwendet Port 5341. Die ZIP-Datei enthält ein
eigenständiges `index.html`, das in einem aktuellen Browser direkt geöffnet
werden kann.
