# Physics at the Bavarian Berufsoberschule, Grade 12

The German-language app follows the 2026/27 LehrplanPLUS curriculum. Choose
Technik or Agrarwirtschaft, Bio- und Umwelttechnologie (ABU) on the learning
path. The paths share 19 lessons. Each follows its own order, including the
different positions of energy and circular motion.

Every lesson includes a worked example, a quick check, an interactive model,
a workshop with feedback and two written tasks. In 47 lessons, learners also
solve generated numerical problems. Each level requires three independent
correct calculations where applicable. In the shared force diagram lesson,
only Technik requires calculations. ABU learners draw and interpret the forces
and use only straight tracks in the stroboscope lab. Opening a solution gives no credit.
The formula reference and notebook follow the selected track. The
[curriculum audit](../docs/physik-bos-12-coverage.md) describes the work
that still needs classroom equipment or feedback.

## Examples

- [Oblique throw](https://academy.zam-os.org/physik-bos-12/#lesson=bw-schraeg)
  compares equal-time positions at different launch angles.
- [Atwood machine](https://academy.zam-os.org/physik-bos-12/#lesson=dy-atwood)
  shows the weight and tension at both ends of a rope.
- [Pump efficiency](https://academy.zam-os.org/physik-bos-12/#lesson=en-effizienz)
  compares input and useful output at constant daily demand.

## Notes for teachers and families

The app keeps progress, self-assessments, drafts and experiment notes in
local storage in this browser profile. Anyone sharing that profile can access
them. Use separate accounts or reset progress and texts after a shared
session. The app does not upload or grade the written answers. Models show
simulated data. Students should label their own measurements separately.
The cell contains 156 practice items linked to 52 lessons.

## Development

Use Node.js 22.22 or a current LTS release and run these commands here.

```sh
npm ci
npm run dev
```

Vite uses port 5395. The single-file build also opens from a local drive.

```sh
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/verify-browser.mjs
```

Set `CHROME_BIN` to a Chrome executable outside macOS. Set `BROWSER_QA_DIR`
to save sample screenshots. The offline archive is
`release/ZAM-Academy-Physik-12-BOS-offline.zip`. Version 0.0 is open for
teacher review.
