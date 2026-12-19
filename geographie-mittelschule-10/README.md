# Geography 10 Mittelschule

A German-language learning package for the Geography area of Bavarian
Mittelschule Grade 10, Mittlere-Reife-Klasse. It covers *Lebensraum Erde*
(GPG M10, learning area 1). Seven lessons move from locating Delhi and
reading sources to explaining urban heat and writing a country or regional
profile. The map, diagrams, classification workshops, heat adaptation
model, and both levels of writing exercises work offline. Every lesson has
two linked ZAM recall cards.

## Run locally

```sh
npm ci
npm run dev
npm test
npm run package:zip
```

Open the file in the release ZIP directly in a modern browser for offline
use. Progress and answer drafts are stored in the browser profile. On a
shared account or browser profile, use **Lokalen Fortschritt zurücksetzen**
at the end of the session to clear both. Source links open by request.
The final project includes research with external sources and a classroom
discussion.

See the [coverage matrix](coverage.json) and the [curriculum and legacy
inventory](../docs/geographie-mittelschule-10-coverage.md). Version 0.0 is
awaiting teacher review.
