import { describe, expect, it } from "vitest";
import { escPlain, escRich, escSvg, plainText, stripFormatting } from "../src/text";

describe("Tief- und Hochstellungen in Lerntexten", () => {
  it("gibt <sub> und <sup> frei und maskiert alles andere", () => {
    expect(escRich("K<sub>c</sub> = 0,48")).toBe("K<sub>c</sub> = 0,48");
    expect(escRich("10<sup>−14</sup> & <b>")).toBe("10<sup>−14</sup> &amp; &lt;b&gt;");
    expect(escRich("a < b")).toBe("a &lt; b");
  });

  it("maskiert unbalancierte Tags vollständig", () => {
    expect(escRich("K<sub>c")).toBe("K&lt;sub&gt;c");
    expect(escRich("K</sub>c")).toBe("K&lt;/sub&gt;c");
    expect(escRich("<sub>a</sub><sub>b")).toBe("&lt;sub&gt;a&lt;/sub&gt;&lt;sub&gt;b");
    expect(escSvg("<sub>c")).toBe("&lt;sub&gt;c");
    expect(escSvg("K</sub>c")).toBe("K&lt;/sub&gt;c");
  });

  it("macht aus <sub> und <sup> tspans für Zeichnungen", () => {
    expect(escSvg("pK<sub>S</sub>-Wert")).toBe('pK<tspan class="lab-sub">S</tspan>-Wert');
    expect(escSvg("10<sup>−14</sup>")).toBe('10<tspan class="lab-sup">−14</tspan>');
    expect(escSvg("K<sub>c</sub> & <b>")).toBe('K<tspan class="lab-sub">c</tspan> &amp; &lt;b&gt;');
  });

  it("schreibt für Kontexte ohne Markup die ASCII-Notation zurück", () => {
    expect(plainText("pK<sub>S</sub>-Wert")).toBe("pK_S-Wert");
    expect(plainText("10<sup>−14</sup> mol²/L²")).toBe("10^−14 mol²/L²");
    expect(plainText("<strong>K<sub>c</sub></strong> =")).toBe("K_c =");
    expect(escPlain('K<sub>c</sub> & "x"')).toBe("K_c &amp; &quot;x&quot;");
  });

  it("entfernt Formatierung und lässt Tief- und Hochstellungen stehen", () => {
    expect(stripFormatting("<strong>pK<sub>S</sub></strong> =")).toBe("pK<sub>S</sub> =");
    expect(stripFormatting("a</strong>b")).toBe("ab");
    expect(stripFormatting("<em>K<sub>c</sub></em>")).toBe("K<sub>c</sub>");
  });
});
