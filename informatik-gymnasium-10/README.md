# Grade 10 Computer Science · ZAM Academy

This German-language package follows Bavarian LehrplanPLUS for the
naturwissenschaftlich-technologisches Gymnasium (NTG). The path contains 16 lessons, 16 visual
workshops with 48 goals, guided and transfer exercises, and 48 linked ZAM recall cards.

| Area | Lessons | What learners do |
| --- | ---: | --- |
| Relational databases (17 curriculum hours) | 6 | Read class diagrams, choose keys, run sample joins and Boolean filters, compare anomalies, and assess linked-data scenarios. |
| Object-oriented modelling and programming (27 hours) | 6 | Read and update arrays, follow references and method calls, maintain a member register, and trace overriding in Java. |
| Booking project (12 hours) | 4 | Plan a team project, model a one-day booking system, implement its SQLite schema and query, and compare expected and observed test results. |

The browser exercises prepare learners for work in a Java development environment and for a
team project with a real database. The lesson on implementation includes the complete
SQLite schema, seed data and sample query. The testing lesson includes a test record that
learners can copy into their own project. See the [coverage and legacy review](../docs/informatik-gymnasium-10-coverage.md).

## Run locally

```sh
npm ci
npm run dev  # port 5342
npm test
npm run package:zip
```

The ZIP in `release/` contains a self-contained HTML file. Unzip it and open the HTML in
a browser. Progress is stored locally in that browser. The app can be used without a network
connection. Opening the Academy, LehrplanPLUS or repository link requires a connection.

The ZAM cell is `zam-academy:informatik-gymnasium-10`. Every card links to its lesson
using the stable `#lesson=<id>` anchor.
