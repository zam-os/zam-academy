# Grade 9 History, Politics and Geography (Mittelschule) · ZAM Academy

An interactive learning app for the Bavarian integrated subject **Geschichte/Politik/Geographie (GPG)**. It follows LehrplanPLUS for the regular class (`R`) and the intermediate school-leaving certificate track (M-Zug, `M`). The Academy Atlas links to the same package under history, politics and society, and geography.

## Geography learning path

Choose “Zum Geographie-Lernpfad” on the start page or open the [Geography deep link](https://academy.zam-os.org/gpg-mittelschule-9/#fach=geographie). It opens “Lebensraum Erde” with seven lessons for the regular class and eight for the M track. The path groups lessons into the European Union, globalisation and climate change. The offline app offers the same path. Both views share local learning progress and lesson links.

The [coverage matrix](coverage.json) maps the LehrplanPLUS objectives for both tracks. The lessons link to the Bavarian Ministry of Economic Affairs' 2025 export award and the Interreg Austria–Bavaria project list for the regional examples.

## Contents

- **30 lessons** across four learning areas (28 for the regular class, 30 for the M track).
  1. **Living Planet** (8 lessons) covers European integration since 1951, EU institutions and the single market, EU enlargement and the Copenhagen criteria (M track), globalisation, Bavaria in global supply chains, the causes and effects of climate change, and climate action from international agreements to local measures.
  2. **Time and Change** (9 lessons) covers Nazi memorial sites in Dachau and Flossenbürg, perspectives on 8 May 1945, everyday life and the economy in East Germany, glasnost and perestroika, the Peaceful Revolution of 1989 and German reunification, changing West German society, demographic change and population pyramids, and security measures and fundamental rights since the attacks of 11 September 2001.
  3. **Politics and Society** (7 lessons) covers the economies and political systems of East and West Germany, terrorist threats and constitutional safeguards, peacekeeping by the UN, NATO, OSCE and the Bundeswehr, parliamentary approval for deployments, and analysis of a current political event (M track).
  4. **Everyday Life** (6 lessons) covers the analysis of social conflicts, evidence-based and value-based judgements, causes and forms of migration, the political and regional implications of migration in Bavaria, challenges in language and employment, and local and public support.
- **30 diagrams and offline maps** drawn as inline SVGs from Natural Earth v5.1.1 and original illustrations. Each has areas learners can explore using a pointer or keyboard.
- **7 interactive labs** with live SVGs (`eu-beitritt`, `lieferkette`, `co2-budget`, `alterspyramide`, `systemvergleich-waage`, `friedensmission-mandat`, and `migration-push-pull`).
- **Two task levels** per lesson, with guided practice, transfer and self-assessment.
- **60 linked ZAM cards** in [the cell](cell.json), two per lesson. The [mapping inventory](replaces-de-by.json) records the existing cards check.

## Local storage for teachers and parents

Progress and written answers stay in this browser profile under `gpg_ms9_academy_progress_v1`. Learners assess their own answers. When several learners share the same device account or browser profile, use “Lokalen Fortschritt zurücksetzen” at the end to clear progress and written answers.

## Development and verification

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
```

Run `npm run dev` to start the local development server on port 5328.
