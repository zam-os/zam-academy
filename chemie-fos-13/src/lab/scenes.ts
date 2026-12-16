import { esc } from "./svg";

const ink = "currentColor",
  blue = "#288de5",
  pink = "#e35381",
  mint = "#10b89a",
  gold = "#e69b24";
const colors = [blue, pink, mint];
const many = (n: number, draw: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");
const line = (d: string, c = ink, w = 2) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const dot = (x: number, y: number, r: number, c: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const label = (x: number, y: number, s: string, size = 10) =>
  `<text x="${x}" y="${y}" fill="currentColor" text-anchor="middle" font-size="${size}" font-weight="600">${esc(s)}</text>`;
const moving = (svg: string) => `<g class="reveal">${svg}</g>`;

// A 150 × 84 viewport serves both the comparison strip and the prediction lab.
export function scene(id: string, i: number, token: string) {
  const c = colors[i];
  function draw(): string {
    switch (id) {
      case "fischer":
        return (
          line("M75 14v30M47 29h56") +
          label(75, 11, "COOH") +
          label(75, 55, i === 2 ? "H" : "CH₃") +
          label(30, 32, i === 1 ? "H" : "NH₂") +
          label(119, 32, i === 1 ? "NH₂" : "H")
        );
      case "netze":
        return (
          many(4, (n) => line(`M10 ${10 + 14 * n}q16 -7 32 0t32 0t32 0t32 0`, blue, 3)) +
          moving(
            many([0, 3, 12][i], (n) =>
              line(`M${26 + 32 * (n % 4)} ${7 + 14 * (n % 3) + (n % 2) * 6}v14`, pink, 3),
            ),
          )
        );
      case "enzyme":
        return many(
          6,
          (n) =>
            line(`M${7 + 23 * n} 28q8 ${i === 2 ? -15 : 28} 16 0`, blue, 5) +
            moving(dot(15 + 23 * n, i === 1 || (!i && !n) ? 29 : 9, 5, gold)),
        );
      case "peptid":
        return i === 0
          ? line("M15 30q10 -40 20 0t20 0t20 0t20 0t20 0t20 0", c, 5)
          : many(i === 1 ? 1 : 4, (n) =>
              line(
                `M${i === 1 ? 70 : 25 + n * 30} 27c-32 -36 38 -21 3 6s-5 25 4 9s-13 -21 -7 -12`,
                colors[n % 3],
                4,
              ),
            );
      case "radikale": {
        if (i === 0)
          return (
            label(75, 15, "R–R") +
            line("M70 20l-24 18M80 20l24 18", c) +
            label(45, 50, "R•") +
            label(105, 50, "•R")
          );
        return (
          line("M12 30h53M85 30h52", blue, 5) +
          (i === 1
            ? dot(68, 30, 4, pink) + label(111, 19, "Monomer")
            : moving(line("M65 30h20", mint, 5)))
        );
      }
      case "sicherheit":
        return line("M45 6h60v48H45z", c, 2) + label(75, 34, ["H314", "P280", "Cu²⁺"][i]);
      case "versuch":
        return (
          line("M20 5V55H135", ink, 1) +
          [8, [2, 10, 4][i]]
            .map(
              (v, j) =>
                `<rect x="${40 + 50 * j}" y="${53 - v * 4}" width="18" height="${v * 4}" fill="${[blue, pink][j]}"/>` +
                label(49 + 50 * j, 48 - v * 4, String(v)),
            )
            .join("") +
          (i === 2 ? label(126, 28, "pH?") : "")
        );
      case "modell":
        if (i === 2) return scene("netze", 1, "");
        return (
          many(
            3,
            (n) =>
              `<g transform="rotate(${n * 120} 75 29)">` +
              line("M75 29V9") +
              dot(75, 9, 6, blue) +
              "</g>",
          ) +
          dot(75, 29, 9, pink) +
          (i ? dot(75, 29, 28, "#288de54d") : "")
        );
      case "pfeile":
        return (
          label(42, 42, i === 2 ? "Nu" : "A", 14) +
          label(108, 42, i === 2 ? "C" : "B", 14) +
          (i === 2 ? dot(52, 33, 1.5, c) + dot(52, 38, 1.5, c) : line("M53 37H97")) +
          (i === 0
            ? line("M73 33Q66 3 43 26l8 -2M77 33Q84 3 107 26l-8 -2", c)
            : line(`M${i === 1 ? 75 : 52} 30Q86 -5 106 26l-8 -2m8 2l-1 -8`, c))
        );
      case "bilanz":
        return (
          line("M12 5V55H140", ink, 1) +
          line("M12 55L132 7", blue) +
          line("M12 31L132 19", pink) +
          line(`M${42 + 30 * i} 55V7`, ink, 1) +
          label(40, 11, "Energie", 9)
        );
      case "ester":
        return (
          line("M30 17V23M30 37V43", blue, 1.5) +
          many(3, (n) => {
            const ester = n < [0, 2, 3][i];
            return (
              label(30, 14 + 20 * n, n === 1 ? "CH" : "CH₂") +
              line(`M43 ${10 + 20 * n}h17`, ink, 1) +
              label(ester ? 93 : 72, 14 + 20 * n, ester ? "O–C(=O)–R" : "OH")
            );
          })
        );
      case "fette":
        return many(
          3,
          (n) =>
            dot(18, 9 + 14 * n, 5, blue) +
            line(`M23 ${9 + 14 * n}h40` + ["h62", "l53 20", "l22 20h40"][i], c, 3),
        );
      case "biuret":
        return many(
          3,
          (n) =>
            line(`M${22 + n * 45} 5v27a8 8 0 0 0 16 0V5`, ink, 1.5) +
            line(
              `M${30 + n * 45} 20v12`,
              n === 0 ? (i === 2 ? "#a650ce" : blue) : n === 2 && i === 1 ? blue : "#a650ce",
              12,
            ) +
            label(30 + n * 45, 55, ["Wasser", "Protein", "Probe"][n], 9),
        );
      case "glucose":
        if (!i)
          return (
            label(75, 8, "CHO", 8) +
            line("M75 10V50", ink, 1) +
            many(
              4,
              (n) =>
                line(`M62 ${15 + n * 10}h26`, ink, 1) +
                label(n === 1 ? 52 : 98, 18 + n * 10, "OH", 8) +
                label(n === 1 ? 98 : 52, 18 + n * 10, "H", 8),
            ) +
            label(75, 59, "CH₂OH", 8)
          );
        return (
          line("M39 32L49 21H61M65 21H85M98 23L108 32L94 44H63L39 32", blue) +
          label(92, 22, "O", 9) +
          line("M49 21V12M39 32V45M94 44V53M63 44V12", ink, 1) +
          label(38, 9, "CH₂OH", 8) +
          label(39, 54, "OH", 8) +
          label(94, 61, "OH", 8) +
          label(63, 9, "OH", 8) +
          line(i === 1 ? "M108 32v17" : "M108 32v-17", pink) +
          label(121, i === 1 ? 53 : 14, "OH", 9) +
          label(118, 34, "C1", 8)
        );
      case "fructose":
        return i === 0
          ? line("M69 13V26M69 38V47") +
              label(75, 10, "CH₂OH") +
              label(76, 35, "C=O") +
              label(75, 56, "(CHOH)₃–CH₂OH")
          : line(
              i === 1
                ? "M67 11L43 25L54 50H96L107 25L83 11"
                : "M68 10L45 18V42L75 53L105 42V18L82 10",
              c,
            ) +
              label(75, 12, "O") +
              label(120, 25, "C2") +
              label(29, 25, i === 1 ? "C5" : "C6");
      case "staerke":
      case "staerkefolie":
        if (id === "staerkefolie" && i === 2)
          return label(75, 25, "Cell–OH") + line("M44 31H105", c) + label(75, 48, "Cell–O–CO–CH₃");
        if (id === "staerkefolie" && i === 1)
          return line("M10 10h130M10 50h130", blue, 4) + label(75, 33, "Glycerin");
        if (!i)
          return (
            many(6, (n) => line(`M${10 + n * 21} 30c-6 -30 27 -30 21 0s-27 30 -21 0`, blue)) +
            (id === "staerkefolie" ? line("M10 30h120", "#9146cd", 5) : "")
          );
        return (
          many(
            2,
            (n) =>
              line(`M14 ${25 + n * 22}h120`, mint, 3) +
              many(7, (j) => dot(14 + j * 20, 25 + n * 22, 5, blue)),
          ) + (i === 1 ? line("M54 25V9h55M94 47V25", pink, 3) : "")
        );
      case "seife":
      case "tenside":
        if (id === "seife" && i === 2) return scene("ester", 0, "");
        if (id === "seife")
          return many(
            2,
            (n) =>
              line(`M8 ${15 + 27 * n}h51`, gold, 5) +
              dot(69, 15 + 27 * n, 10, blue) +
              label(69, 18 + 27 * n, "−") +
              label(106, 18 + 27 * n, i === 0 ? "Na⁺" : "K⁺"),
          );
        return (
          many(
            2,
            (n) =>
              line(`M8 ${15 + n * 27}h51`, gold, 5) +
              dot(69, 15 + n * 27, 10, blue) +
              label(69, 18 + n * 27, id === "tenside" && i === 1 ? "H" : "−"),
          ) + label(109, 32, ["Ca²⁺", "RCOOH", "OH⁻"][i])
        );
      case "emulsion":
        return (
          dot(75, 30, 22, i === 1 ? blue : gold) +
          label(75, 34, i === 1 ? "H₂O" : "Öl") +
          (i === 2
            ? dot(116, 24, 17, gold)
            : many(
                12,
                (n) =>
                  `<g transform="rotate(${n * 30} 75 30)">` +
                  line("M75 3V15", ink, 1.5) +
                  dot(75, i === 0 ? 4 : 15, 3, mint) +
                  "</g>",
              ))
        );
      case "nutzung":
      case "waschmittel":
      case "kondensation":
      case "polyaddition":
      case "fasern":
      case "spaltung":
      case "effekte":
      case "halogene": {
        const [from, to] = {
          nutzung: [
            ["Raps", "Öl"],
            ["Kartoffel", "Stärke"],
            ["Molke", "Protein"],
          ],
          waschmittel: [
            ["Protein", "Peptide"],
            ["Ca²⁺", "gebunden"],
            ["Farbstoff", "oxidiert"],
          ],
          kondensation: [
            ["COOH + OH", "–CO–O–"],
            ["COOH + NH₂", "–CO–NH–"],
            ["Triol", "3 Arme"],
          ],
          polyaddition: [
            ["NCO + OH", "Urethan"],
            ["COOH + OH", "Ester"],
            ["R• + C=C", "R–C–C•"],
          ],
          fasern: [
            ["Nylon", "–CO–NH–"],
            ["PET", "–CO–O–"],
            ["Cellulose", "C–O–C"],
          ],
          spaltung: [
            ["C=O", "C(OH)(O⁻)"],
            ["C(OH)(O⁻)", "C=O"],
            ["RCOOH", "RCOO⁻"],
          ],
          effekte: [
            ["CH₃COOH", "CH₃COO⁻"],
            ["Ph–OH", "Ph–O⁻"],
            ["Et–NH₂", "Et–NH₃⁺"],
          ],
          halogene: [
            ["R–H", "R–Br"],
            ["H₂C=CH₂", "BrC₂H₄Br"],
            ["Ar–H", "Ar–Br"],
          ],
        }[id]![i];
        return (
          dot(32, 29, 27, "#288de533") +
          dot(118, 29, 27, "#10b89a33") +
          label(32, 32, from, 9) +
          label(118, 32, to, 9) +
          moving(line("M62 29H87l-6 -5m6 5l-6 5", c))
        );
      }
      case "pla":
      case "kreislauf": {
        if (id === "kreislauf" && i === 2)
          return many(3, (n) => line(`M${46 + 28 * n} 48q12 -10 0 -20t0 -20`, gold, 4));
        const count = id === "pla" ? [2, 3, 6][i] : 6;
        return many(
          count,
          (n) =>
            dot(20 + n * 22, 29, 8, blue) +
            (n && !(id === "kreislauf" && i === 1 && n % 2)
              ? line(`M${12 + n * 22} 29h-6`, pink, 4)
              : ""),
        );
      }
      case "silikone":
        return (
          many(
            3,
            (n) =>
              line(`M23 ${10 + n * 20}h104`, blue, 1.5) +
              many(
                7,
                (j) =>
                  dot(27 + j * 16, 10 + n * 20, 7, j % 2 ? "#13705c" : "#245aa4") +
                  `<text fill="white" text-anchor="middle" x="${27 + j * 16}" y="${13 + n * 20}" font-size="8">${j % 2 ? "O" : "Si"}</text>`,
              ),
          ) + many([0, 2, 6][i], (n) => line(`M${27 + 32 * (n % 3)} ${16 + 20 * (n % 2)}v8`, pink))
        );
      case "sigma":
        return (
          line("M7 4V56H143", ink, 1) +
          line("M9 49C30 49 29 7 47 7S59 32 76 32S88 18 102 18S108 53 140 53", blue) +
          dot([47, 76, 102][i], [7, 32, 18][i], 5, pink)
        );
      case "benzol":
      case "mesomerie":
      case "lenkung":
      case "alltag": {
        const ring = line("M75 12L96 23V45L75 56L54 45V23Z", ink);
        const cloud = `<circle cx="75" cy="34" r="15" fill="none" stroke="${c}" stroke-width="3"/>`;
        if (id === "benzol")
          return i === 0
            ? ring
            : i === 1
              ? line("M28 34h94", ink) +
                dot(75, 19, 12, blue) +
                dot(75, 49, 12, pink) +
                label(75, 37, "C")
              : many(
                  2,
                  (n) =>
                    `<ellipse cx="75" cy="${20 + 27 * n}" rx="46" ry="11" fill="${n ? pink : blue}" opacity=".65"/>`,
                ) + line("M30 34h90");
        if (id === "mesomerie" && i === 0)
          return ring + line("M58 25v18M75 17l16 8M75 51l16 -8", blue);
        if (id === "mesomerie" && i === 1)
          return ring + cloud + label(75, 9, "O⁻") + label(123, 15, "H⁺ →");
        if (id === "lenkung")
          return (
            ring +
            cloud +
            label(75, 9, ["CH₂Br", "CH₃", "NO₂"][i]) +
            (i === 1
              ? dot(54, 23, 4, pink) + dot(96, 23, 4, pink) + dot(75, 56, 4, pink)
              : i === 2
                ? dot(54, 45, 4, pink) + dot(96, 45, 4, pink)
                : "")
          );
        return ring + cloud + (id === "alltag" ? label(75, 9, ["H", "CH=CH₂", "COOH"][i]) : "");
      }
      default:
        throw new Error("Missing scene: " + id);
    }
  }
  return `<g color="var(--text)" fill="currentColor">${draw()}${label(75, 75, token, 11)}</g>`;
}
