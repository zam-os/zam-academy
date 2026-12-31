# ZAM Academy: Heimat- und Sachunterricht 4 (Lottas Bayern-Forscherbuch)

German learner and parent UI for Bavarian Grade 4 *Heimat- und Sachunterricht*
(HSU 3/4, LehrplanPLUS Bayern). Twenty selectable *Forscher-Stationen* across
all six *Lernbereiche* accompany learners and parents preparing for Grade 4
*Proben* and the Bavarian transition year (*Übertrittsjahr*), guided by the
Eurasian lynx **Lotta**.

The illustrated field map opens one world at a time. Select a landmark to walk
there with Lotta and open a station. The bookmark returns to the last station
visited on this device. Quiet mode and reduced motion both skip the walk.

Each station shows one discovery card, lab goal or practice task at a time.
Each lab goal groups the settings needed to solve it on one page. Children can
keep the observations open while they change settings.
Children can page in either direction or choose a step directly. Lotta responds
beside the task on wide screens and stays above it on narrow screens. The
full explanation and worked example open on demand. The final field-book page
links to the first missing lab goal and each unfinished quiz or practice level.

In the municipal council, pupils compare both playground sites in the village
model, consult two residents and put forward a reasoned proposal. Either
site can earn the existing common-good lab goal. Each resident's words appear
in writing. Read-aloud is available when the device offers a local German voice.

## Visual exploration

Each of the 60 discovery cards has an illustrated comparison or a diagram
with selectable details. The choices use native buttons. Changing the
selection updates a short German observation and leaves the learner's
quiz results, lab goals and stamps alone. The field map previews the
first discovery at each station.

In [station 15](https://academy.zam-os.org/hsu-grundschule-4/#lesson=wandel-fakten-fiktion),
choose a bicycle to inspect the steering handle, front pedals or rear
chain drive. The timeline dates refer to stages in bicycle development.
The captions date the individual exhibits. The
[Science Museum's Rover entry](https://collection.sciencemuseumgroup.org.uk/objects/co25833/rover-safety-bicycle-1885)
documents the chain drive and solid rubber tyres on the 1885 bicycle.

[Station 20](https://academy.zam-os.org/hsu-grundschule-4/#lesson=bruecken-und-balance)
shows the same block on flat and folded paper. The gold edge and the end
view show the cross section. The creases run between the books, as in the
[Australian National University paper bridge experiment](https://science.anu.edu.au/engagement/science-lab-experiments-home-school/paper-bridge-challenge-science-strong-shapes).

### Image credits

The three Wikimedia Commons photographs are resized WebP copies. The
yellow rings are separate overlays. The credits and source URLs also
appear in the app, including in the offline ZIP.

| File | Exhibit and photographer | Licence |
| --- | --- | --- |
| [draisine.webp](src/visuals/draisine.webp) | [Draisine, around 1820](https://commons.wikimedia.org/wiki/File:Draisine_or_Laufmaschine,_c._1820_-_Kurpf%C3%A4lzisches_Museum_der_Stadt_Heidelberg_-_Heidelberg,_Germany_-_DSC01526.jpg), Kurpfälzisches Museum Heidelberg, Daderot | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [hochrad.webp](src/visuals/hochrad.webp) | [Penny-farthing, around 1890](https://commons.wikimedia.org/wiki/File:Penny-farthing_%28hochrad%29,_Salzderhelden_bei_Einbeck,_c._1890_AD_-_Braunschweigisches_Landesmuseum_-_DSC04809.JPG), Braunschweigisches Landesmuseum, Daderot | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [niederrad.webp](src/visuals/niederrad.webp) | [Rover safety bicycle of 1885 (left cropped)](https://commons.wikimedia.org/wiki/File:Rover_safety_bicycle_of_1885_%28left_cropped%29.jpg), Science Museum London, Jonathan Cardy | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), retained for this copy |

The schematic map in station 17 uses the Bavaria outline and rivers
from [Natural Earth](../geographie-realschule-5/src/data/NOTICE.md) and
the Academy's [district sketches](../geographie-realschule-5/src/data/sketches.ts).
Coordinates in `src/visuals/bavaria.json` are rounded to the same 460 by
454 map grid. No online map service is involved.

Station 12 models oxygen removal with a tea light. The pan fire task rewards
getting to safety, warning others and calling 112. See the [BBK guidance on
fire safety](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/Brandschutz/brandschutz_node.html)
and [DGUV guidance on fire blankets](https://publikationen.dguv.de/widgets/pdf/download/article/3703).

## Single-pass station flow → ZAM continuation

Each station is designed to be experienced **once** in Academy to build vivid
conceptual understanding, and then handed off to **ZAM** for long-term spaced
repetition and AI-varied recall practice:

1. **Entdecken mit Lotta**: child-friendly explanation in *"du"* address with a
   concrete everyday or Bavarian case, *Lottas Merksatz*, and three to four
   *Proben-Wissen* study terms.
2. **Schlaufuchs-Check**: three-option comprehension check with immediate
   feedback.
3. **Mitmach-Labor**: bespoke interactive SVG experiment or exploration model
   per station (communal budget & election booth, supermarket shelf zones, eye
   pupil & retina projection, bicycle check & dead-angle mirror, circuit &
   conductor tester, fire triangle, water cycle, topographic contour & scale
   workshop, Bavarian Regierungsbezirke compass, lever & arch bridge lab, etc.)
   with three reachable discovery goals (none pre-satisfied at initial slider
   settings).
4. **Proben-Training (1× Stufe 1 + 1× Stufe 2)**:
   - *Stufe 1 – Spürnase*: guided recall/application task with targeted mistake
     hints.
   - *Stufe 2 – Proben-Profi*: transfer and reasoning task (*begründen*,
     *vergleichen*, *bewerten*) in the style of Bavarian Grade 4 *HSU-Proben*.
5. **Forscher-Stempel & ZAM handoff**: unlocking the station's stamp surfaces
   the handoff callout pointing learners to continue spaced-repetition review
   in ZAM (`zam-academy:hsu-grundschule-4`), where each card links back to
   `https://academy.zam-os.org/hsu-grundschule-4/#lesson=<id>`.

Supporting views:

- **Mein Forscherbuch (`#view=stempel`)**: collectible grid of all twenty
  station stamps.
- **Forscher-Lexikon (`#view=lexikon`)**: searchable glossary of all station
  terms plus six compact reference tables (*Notruf 112 – Die 5 W-Fragen*,
  *Der Eierstempel-Code*, *Verbrennungsdreieck & Löschregeln*,
  *Bayerns 7 Regierungsbezirke & Sitze*, *Die 8 Punkte beim Linksabbiegen*,
  *Maßstab schnell umrechnen*).
- **Eltern-Kompass (`#view=eltern`)**: transparent overview for parents on how
  Grade 4 *HSU-Proben* combine factual knowledge with transfer tasks, how
  Academy and ZAM fit together, calm-mode (*Ruhe-Modus*) and 3-state appearance
  controls (`System-Einstellung` / `Hell` / `Dunkel`), dated local attempt log, and a
  confirmed local reset (`<dialog closedby="any">`).

## Status

Published since 2026-11-04 (Thomas's decision): on GitHub Pages, in the atlas
and in the catalog. The 0.x version in `publication.json` shows that content review
is open. Its ids are a contract from now on. No teacher videos are included (`AGENTS.md` Section 4:
new packages ship without external video links). Progress uses browser
`localStorage` (`zam-hsu-gs4-v1`) only, with zero network requests and zero
extra runtime dependencies.

See [curriculum check and concept](../docs/hsu-4-curriculum-and-concept.md) and
[`coverage.json`](coverage.json).

## Run and verify

```sh
npm ci
npm run dev          # http://127.0.0.1:5218/
npm run typecheck
npm test
npm run build
npm run package:zip
npm run verify:release
```

With `zam-core` (pinned version in `.github/workflows/ci.yml`):

```sh
ZAM_CORE=file:///path/to/zam-core/dist/index.js npm run validate:cell
```

At the repository root:

```sh
node --test scripts/build-catalog.test.mjs scripts/academy-registry.test.mjs
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cells.mjs
```

## ZAM cell and curriculum coverage

- Cell id: `zam-academy:hsu-grundschule-4` (`cell.json` is the sole source of
  card text: 20 atoms, 61 German cards — 41 Tier-1 binary fast-check cards and
  20 Tier-2 open synthesis cards with sample solutions and two curated choice
  distractors per card).
- Official `lehrplanplus-bayern` grade curriculum bindings are intentionally
  deferred (`curricula` binds its `zam-academy` station and, also under
  `zam-academy`, its school place: `grundschule`, grade 4, subject `hsu`),
  matching `mathematik-grundschule-4`. The school place puts the atoms under
  "4. Klasse" in ZAM's Schule lens and claims no curriculum coverage.
- No legacy `de-by` HSU Grade 4 cells exist in ZAM, so `replaces` and
  `retired_items` are not needed.
- `coverage.json` maps all 75 verbatim *Kompetenzerwartungen* across the 15
  *Teilbereiche* of `HSU 3/4` to the 20 stations, explicitly noting classroom,
  hands-on, and excursion dimensions that complement screen-based preparation.
