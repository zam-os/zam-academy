# Geographie 11 Gymnasium · ZAM Academy

Interaktive Trainings-App zu allen sechs Lernbereichen des bayerischen LehrplanPLUS für **Geographie in Jahrgangsstufe 11 (Gymnasium G9)**:

1. **Geographische Arbeitstechniken** (Karten, Kartogramme, Satellitenzeitreihen, Dreiecksdiagramme, Bevölkerungspyramiden, mehrschichtige Kausal- und Klimaprofile, wissenschaftliche Quellen und Medienkritik)
2. **Einblick in die Globalisierung** (Dimensionen im Alltag, Containerisierung und Akteure, globale Lieferketten am Beispiel Smartphone, regionale Bezüge zum bayerischen Mittelstand)
3. **Die USA im Spannungsfeld globaler Einflüsse** (Großlandschaften und Luftmassen, Naturgefahren und Vulnerabilität, Agrobusiness und Ogallala-Aquifer, Silicon Valley und Big Data, modernes US-Stadtmodell und Global City, Migration und kulturelle Einflüsse)
4. **Russland – Raum als Potenzial und Herausforderung** (Lage- und Naturraumvergleich mit den USA, Kontinentalklima und Agrardreieck, Permafrost und Rohstoffe in Sibirien, Energie-Geopolitik und Erdgas für Deutschland, Satellitenauswertung)
5. **China – Global Player mit nationaler und globaler Agenda** (Dreistufenrelief, Hu-Huanyong-Linie und Hukou, Bevölkerungspolitik und Alterung, Sonderwirtschaftszonen, Seltene Erden und Neue Seidenstraße, Umweltschutz, Drei-Schluchten-Damm und Passau)
6. **Australien und Ozeanien zwischen Vulnerabilität und Nachhaltigkeit** (Dürre, Buschbrände, Meeresspiegelanstieg und Tsunamis mit Rückblick auf Südeuropa, Great Barrier Reef im Satellitenbild, indigene Völker zwischen Tradition und Akkulturation, Ferntourismus auf Fidschi sowie Work and Travel / Freiwilligenjahre)

## Umfang

- **28 Lektionen** über **6 Lernbereiche**, farblich nach Lernbereich gegliedert
- **5 offline eingebettete Natural-Earth-Vektorkarten** (`world`, `usa`, `russia`, `china`, `oceania`) ohne externe Kartenanfragen
- **18 dreiteilige Entdecker-Schaubilder** und **5 maßstäbliche Vergleichsgrafiken**
- **10 interaktive SVG-Labore** mit jeweils drei überprüfbaren Erkundungszielen (30 Ziele)
- **28 Werkstätten** (Klassifikation und Abfolge) sowie **56 zweistufige Schreibaufgaben** mit lokalem Speicher (`geo_gym11_academy_progress_v1`)
- **56 verknüpfte ZAM-Karten** in `cell.json` (`zam-academy:geographie-gymnasium-11`)

## Entwicklung und Prüfung

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
```

Entwicklungsserver: `npm run dev` (Port `5366`).
