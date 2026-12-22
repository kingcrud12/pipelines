import { describe, it, expect } from "vitest";
import { sum } from "../sum.js";

describe("sum", () => {
  it("additionne deux positifs", () => {
    expect(sum(12, 5)).toBe(17);
  });

  it("rejette un négatif", () => {
    expect(() => sum(-2, -1)).toThrow("les nombres doivent être positifs");
  });
});
