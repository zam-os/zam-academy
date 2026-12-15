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
      case "licht":
        return (
          (i === 0 ? [pink, mint] : [pink, mint, blue])
            .map((v, n) => line(`M12 ${10 + n * 19}L67 29`, v, 4))
            .join("") +
          dot(71, 29, 8, ink) +
          moving(line("M82 29H130", ["#f0c527", mint, "#ddd"][i], 6)) +
          label(110, 17, ["R+G", "G", "RGB"][i])
        );
      case "chromophor":
        return (
          line("M12 38l22 -16 21 16 21 -16 21 16 21 -16 20 16", ink, 2) +
          line("M17 42l17 -12M57 42l18 -13M98 42l19 -13", blue) +
          (i === 1
            ? line("M63 10v40", pink, 4)
            : i === 2
              ? label(22, 12, "NH₂ →")
              : moving(line("M14 13h121", mint, 4)))
        );
      case "struktur":
      case "aminosaeuren":
      case "farbstoffsynthese":
      case "kondensation":
      case "polyaddition": {
        const [a, b] = {
          struktur: [
            ["Cl", "C"],
            ["CH₃", "C"],
            ["O", "O"],
          ],
          aminosaeuren: [
            ["Cα", "CH₃"],
            ["Cα", "CH₂OH"],
            ["Cα", "CH₂COO⁻"],
          ],
          farbstoffsynthese: [
            ["Ar", "N₂⁺"],
            ["Ar–N", "N–Ar"],
            ["Ar₂CH", "Ar"],
          ],
          kondensation: [
            ["C=O", "O–R"],
            ["C=O", "NH–R"],
            ["R", "OH"],
          ],
          polyaddition: [
            ["NCO", "OH"],
            ["COOH", "OH"],
            ["R•", "C=C"],
          ],
        }[id]![i];
        return (
          dot(35, 29, 25, "#288de533") +
          dot(115, 29, 25, "#10b89a33") +
          label(
            75,
            32,
            id === "polyaddition"
              ? "+"
              : id === "struktur"
                ? "⋯"
                : id === "farbstoffsynthese" && i === 1
                  ? "="
                  : "–",
            14,
          ) +
          label(35, 32, a) +
          label(115, 32, b) +
          (id === "kondensation" && i === 2 ? line("M35 14v-9M35 43v11", pink, 3) : "")
        );
      }
      case "protolyse":
      case "indikatoren":
      case "photosynthese":
      case "oled": {
        const [left, right, particle] = {
          protolyse: [
            ["HCl", "H₂O", "H⁺"],
            ["H₂O", "NH₃", "H⁺"],
            ["H₂O", "H₂O", "H⁺"],
          ],
          indikatoren: [
            ["Säure", "In⁻", "H⁺"],
            ["HIn", "Base", "H⁺"],
            ["Donator", "Ox", "e⁻"],
          ],
          photosynthese: [
            ["H₂O", "Träger", "e⁻"],
            ["Träger", "CO₂", "e⁻"],
            ["Kathode", "H⁺", "e⁻"],
          ],
          oled: [
            ["Kontakt", "Film", "e⁻"],
            ["Film", "Emitter", "e⁻"],
            ["Emitter", "Auge", "hν"],
          ],
        }[id]![i];
        return (
          label(25, 41, left) +
          label(125, 41, right) +
          line("M24 28Q75 -7 125 28l-4 -9M125 28l-10 1", c) +
          `<g class="transfer">${dot(75, 12, 11, "#efb333")}${label(75, 15, particle)}</g>`
        );
      }
      case "farbwahl":
      case "proteinwahl":
      case "speicher": {
        const labels = {
          farbwahl: [
            ["Glasur", "Mund"],
            ["Farbe", "Haut"],
            ["Staub", "Lunge"],
          ],
          proteinwahl: [
            ["Ressource", "Portion"],
            ["Preis", "Portion"],
            ["Haltung", "Urteil"],
          ],
          speicher: [
            ["Gas", "Drucktank"],
            ["H₂", "Gitter"],
            ["H₂ + CO₂", "Methan"],
          ],
        }[id]![i];
        return (
          line("M54 29h40l-7 -6M94 29l-7 6", c) +
          label(28, 32, labels[0], 9) +
          label(121, 32, labels[1], 9)
        );
      }
      case "spektrum": {
        const x = [35, 70, 113][i];
        return (
          many(24, (n) => line(`M${9 + n * 5.5} 52v4`, `hsl(${270 - n * 11} 85% 55%)`, 5)) +
          line("M8 5V48H142", ink, 1) +
          moving(
            line(
              "M" +
                many(
                  66,
                  (n) => `${9 + n * 2} ${46 - 37 * Math.exp(-(((9 + n * 2 - x) / 17) ** 2))} `,
                ),
              c,
            ),
          ) +
          label(x, 7, "λ", 8)
        );
      }
      case "fischer":
        return (
          line("M75 14v30M47 29h56") +
          label(75, 11, "COOH") +
          label(75, 55, i === 2 ? "H" : "CH₃") +
          label(30, 32, i === 1 ? "H" : "NH₂") +
          label(119, 32, i === 1 ? "NH₂" : "H")
        );
      case "elektrophorese":
        return (
          line("M17 8v44", blue, 5) +
          line("M133 8v44", pink, 5) +
          label(6, 33, "−") +
          label(144, 33, "+") +
          line("M75 8v44", ink, 0.6) +
          moving(line(`M${34 + 41 * i} 18v24`, c, 8))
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
      case "puffer":
        return many(
          10,
          (n) =>
            dot(22 + 26 * (n % 5), 17 + 24 * Math.floor(n / 5), 9, n < [9, 5, 1][i] ? pink : blue) +
            label(22 + 26 * (n % 5), 20 + 24 * Math.floor(n / 5), n < [9, 5, 1][i] ? "H" : "−", 9),
        );
      case "nachweise":
      case "faerben":
        return many(
          3,
          (n) =>
            line(`M${27 + 40 * n} 8v34a8 8 0 0 0 16 0V8`, ink, 1.5) +
            line(
              `M${35 + 40 * n} 42v${n === i ? 18 : 5}`,
              n === i
                ? id === "nachweise"
                  ? ["#644adc", "#ab50d5", gold][n]
                  : colors[n]
                : "#93a4b8",
              12,
            ),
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
      case "kreislauf":
      case "spezial": {
        if (id === "kreislauf" && i === 2)
          return many(3, (n) => moving(line(`M${46 + 28 * n} 48q12 -10 0 -20t0 -20`, gold, 4)));
        if (id === "spezial" && i === 1)
          return line("M18 45h114", mint, 6) + line("M50 40a25 25 0 1 1 50 0z", blue, 3);
        return (
          many(
            8,
            (n) =>
              dot(19 + 16 * n, n % 2 ? 34 : 20, 6, n % 2 ? mint : blue) +
              (n === 7 || (id === "kreislauf" && i === 1 && n % 2)
                ? ""
                : line(`M${19 + 16 * n} ${n % 2 ? 34 : 20}l16 ${n % 2 ? -14 : 14}`, ink, 1.5)),
          ) + (id === "spezial" && i === 2 ? moving(label(75, 53, "−   →   −   →   −")) : "")
        );
      }
      case "ph":
      case "halbtitration":
      case "titration":
      case "stufen": {
        const p =
          id === "ph"
            ? [2, 12, 3][i]
            : id === "stufen"
              ? [4.8, 7.2, 10.3][i]
              : id === "titration"
                ? [1.48, 7, 12.3][i]
                : [2.9, 4.8, 8.75][i];
        return (
          many(15, (n) => line(`M${12 + n * 9} 28v10`, `hsl(${n * 18} 75% 48%)`, 8)) +
          label(12, 51, "0") +
          label(75, 51, "7") +
          label(138, 51, "14") +
          moving(label(12 + p * 9, 19, "▼"))
        );
      }
      case "faraday":
        return (
          many(
            6,
            (n) =>
              dot(19 + n * 22, 12, 5, blue) +
              line(
                `M${19 + n * 22} 20L${19 + 22 * (Math.floor(n / (i + 1)) * (i + 1) + i / 2)} 38`,
                ink,
                1,
              ),
          ) + many(6 / (i + 1), (n) => dot(19 + 22 * (n * (i + 1) + i / 2), 43, 8, gold))
        );
      case "schutz":
        return (
          line("M20 40h110", blue, 14) +
          label(75, 44, "Fe") +
          (i === 2
            ? line("M12 29h126", mint, 5)
            : line("M20 19h35", gold, 13) +
              label(38, 22, i === 0 ? "Zn" : "Cu") +
              label(90, 22, i === 0 ? "e⁻ →" : "← e⁻"))
        );
      case "energie":
        if (i === 0)
          return (
            line("M35 10l32 24M35 22l32 24", gold, 3) +
            line("M80 12v40", mint, 10) +
            many(4, (n) => dot(72, 14 + n * 12, 4, pink)) +
            label(110, 35, "TiO₂")
          );
        return (
          line("M45 10v40M105 10v40", blue, 7) +
          label(21, 33, i === 1 ? "H₂" : "Tank") +
          label(129, 33, i === 1 ? "O₂" : "Tank") +
          label(75, 33, i === 1 ? "→ ←" : "⇄")
        );
      case "korrosion":
      case "elektrolyse":
        return (
          line("M18 20v33h114V20", blue) +
          line("M37 39V10h76v29", ink, 1) +
          line("M37 22v20", pink, 9) +
          line("M113 22v20", mint, 9) +
          (id === "elektrolyse" && i === 2
            ? label(75, 36, "Na⁺ →")
            : moving(dot(i === 0 ? 49 : 101, 10, 5, gold)) + label(75, 36, "e⁻ →", 12))
        );
      default:
        throw new Error("Missing scene: " + id);
    }
  }
  return `<g color="var(--text)" fill="currentColor">${draw()}${label(75, 74, token, 11)}</g>`;
}
