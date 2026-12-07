# Karten- und Bildnachweise

## Natural Earth Vektorkarten (`src/data/maps.json`)

Made with Natural Earth. Free vector and raster map data @ naturalearthdata.com. Public domain.

- Quelle: Version 5.1.1 aus [nvkelso/natural-earth-vector](https://github.com/nvkelso/natural-earth-vector) (Tag `v5.1.1`, Ordner `geojson/`)
- Geprüfte Datei: `ne_110m_admin_0_countries.geojson`
- SHA-256: `6866c877d39cba9c357620878839b336d569f8c662d3cfab4cb1dbe2d39c977f`

`src/data/maps.json` wird einmalig mit `node scripts/build-map-data.mjs <pfad-zur-geojson>` erzeugt und enthält fünf fest eingebettete, equirektanguläre Ausschnitte (ohne externe Kartenanfragen):

1. `world` (`−180°` bis `180°`, `−58°` bis `80°`)
2. `usa` (`−127°` bis `−65°`, `23°` bis `51°`) – Vereinigte Staaten mit angrenzendem Nordamerika
3. `russia` (`20°` bis `180°`, `41°` bis `78°`) – Russland vom westlichen Tiefland bis Fernost
4. `china` (`72°` bis `138°`, `16°` bis `54°`) – China mit Hochland von Tibet, Beckenlagen und Ostküste
5. `oceania` (`110°` bis `192°`, `−48°` bis `5°`) – Australien, Neuseeland und Inselstaaten Ozeaniens (Datumsgrenze umgebrochen)

Hinweis: Kleinteilige Grenzverläufe dienen der schulischen Raumorientierung und stellen keine völkerrechtliche Bewertung dar. Equirektanguläre Übersichten eignen sich für Lagen und Zonenmuster, nicht zum genauen Ausmessen von Flächen in hohen Breiten.

## Eigene Diagramme, Profile und Modelle

Alle Klimadiagramme, Kausalprofile, Dreiecksdiagramme, Bevölkerungspyramiden, Stadtmodelle, Wasserbau-Querschnitte, Satellitenschemata und interaktiven Labor-Grafiken in `src/figures/` und `src/labs/` wurden als Inline-SVGs eigens für diese Lernumgebung erstellt und enthalten keine externen Ressourcen.
