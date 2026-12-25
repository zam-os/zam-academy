Made with Natural Earth. Free vector and raster map data @ naturalearthdata.com. Public domain ([terms](https://www.naturalearthdata.com/about/terms-of-use/)).

Version 5.1.1 from https://github.com/nvkelso/natural-earth-vector (tag v5.1.1, folder `geojson/`), checked SHA-256:

| File | SHA-256 |
| --- | --- |
| ne_110m_admin_0_countries.geojson | 6866c877d39cba9c357620878839b336d569f8c662d3cfab4cb1dbe2d39c977f |
| ne_50m_admin_0_countries.geojson | 3e458fc036ad0a66411f2c1e6cac49c5d7bfb81cb1123bc513b22511a2b7fdeb |
| ne_10m_admin_1_states_provinces.geojson | 22d0e3ad85eb3e27f17cabf8ba2d50e554fbc27a87796ff891d958185da62fb5 |
| ne_10m_rivers_lake_centerlines.geojson | bb854a900ecbd3b408df46d5e16e3e0f974ba55993f9d8b5c26e855273c0905a |
| ne_10m_rivers_europe.geojson | 90712202ac46985812e90840df9acd5101599a9c649868d5bc55ee96c2fedd4c |
| ne_10m_lakes.geojson | 2d036f53dedec578001c5c30c2959ee7d4eebc1306900fa4367c49929ec8f2d9 |

`maps.json` holds three equirectangular sections (world, Germany, Bavaria) as projected SVG paths. They were taken once from `gpg-mittelschule-5/src/data/maps.json`, which `gpg-mittelschule-5/scripts/build-map-data.mjs` makes from the files above; rivers these lessons do not use are left out. Greenland was added as a shape of its own from the country file at 1:110 million. Russia is split at 60° E so that the part east of the Urals is drawn as Asia, and French Guiana is drawn with South America. The course of the Lech is a hand-drawn sketch, because Natural Earth does not contain it.

`coast.json` holds the outlines of the continents for the drawn globe: rings of whole degrees, made from the same world section, simplified to about 1.3 degrees. Many islands are missing.

`sketches.ts` is not Natural Earth data. It holds simplified lines drawn by hand for this package: the inner boundaries of the seven Bavarian Regierungsbezirke, the Iller, the edges of the four large landscapes and the main plate boundaries. The Upper Rhine in `src/studio/scenes/maps.ts` is a sketch too. They show where something lies, not its exact boundary.

Small-scale borders do not imply legal recognition. The maps are for orientation, not for measuring distances. No online map service is used.
