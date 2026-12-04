# Physics 10 Gymnasium

A German-language training app for the [Bavarian Grade 10 Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/physik). The 19 common lessons cover electromagnetism, momentum, motion and nuclear physics. The NTG path adds two required semiconductor lessons and a selectable project on eddy-current braking.

- Compare physical models with accessible labels and numeric readouts. Use the guided and transfer prompts to explain what changes and why.
- Open the formula reference for the selected track. Calculation lessons require three independent answers at each level. The writing requirement uses the guided task’s self-assessment.
- Use the experiment notebook for planning and real observations under teacher supervision. Trials in the app are simulations.
- Review 66 recall cards in the `zam-academy:physik-gymnasium-10` ZAM cell. Card links open the corresponding lessons, including NTG lessons.

Pupil progress, written answers and notebook entries stay in the local browser profile. On a shared account, use the progress reset to remove these records at the end of the session. Written work is compared with examples using pupil self-assessment. Version 0.0 is open for teacher review.

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run package:zip
```

Vite serves the development app on port 5338. The release ZIP in `release/` contains a self-contained HTML page and desktop launchers. Source links open on request. The app itself works offline.

See the [curriculum and history audit](../docs/physik-gymnasium-10-coverage.md).
