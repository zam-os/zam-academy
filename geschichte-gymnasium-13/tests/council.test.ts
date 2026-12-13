import { expect, it } from "vitest";
import { councilResult, renderCouncil } from "../src/visuals";

it("requires nine affirmative votes and no permanent veto for substantive decisions", () => {
  expect(councilResult(8, 0)).toBe("Zu wenige Ja-Stimmen");
  expect(councilResult(9, 0)).toBe("Angenommen");
  expect(councilResult(9, 2)).toBe("Blockiert durch Veto");
  expect(councilResult(14, 1)).toBe("Blockiert durch Veto");
  expect(renderCouncil("test").match(/<circle /g)).toHaveLength(15);
});
