# Grade 12 Mathematics at Berufsoberschule

A German-language learning package for the Bavarian Grade 12 BOS mathematics
curriculum used in school year 2026/27. Learners can choose Technik or the
non-technical track shared by ABU, S, W, GH and IW. The first five learning
areas cover analysis. Technik continues with vectors, linear systems and
three-dimensional geometry. The non-technical track continues with probability,
combinatorics, distributions and one-sided hypothesis tests.

Each lesson pairs a worked example with an interactive diagram, three lab
goals, a quick check and generated exercises at two levels. Learners can
consult the formula collection and review linked ZAM cards from each lesson.
The app stores progress on the device. The build also works as a standalone
offline HTML file.

## Run locally

```sh
npm ci
npm run dev
```

Open [the local app](http://localhost:5388/mathematik-bos-12/). Build the
standalone HTML and packaged launchers with `npm run package:zip`. The app
is set up for [its Academy URL](https://academy.zam-os.org/mathematik-bos-12/)
after the PR merges.

The initial package version is 0.0, with teacher review pending. See the
[curriculum and verification record](../docs/mathematik-bos-12-coverage.md).
