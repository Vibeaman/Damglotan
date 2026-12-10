import { describe, expect, it } from "vitest";
import { PROPERTIES } from "@/lib/site";

describe("Replacement property catalogue", () => {
  it("replaces all previous listings with the four supplied property types", () => {
    expect(PROPERTIES.map((p) => p.kind)).toEqual(["Detached", "Semi-detached", "Terraced", "Apartments"]);
    expect(PROPERTIES.every((p) => p.images.length === 1)).toBe(true);
    expect(new Set(PROPERTIES.flatMap((p) => p.images)).size).toBe(4);
  });
  it("does not attach the previous homes' prices, plans or locations to new images", () => {
    for (const p of PROPERTIES) {
      expect(p.outright).toBeUndefined();
      expect(p.deposit).toBeUndefined();
      expect(p.plans).toEqual([]);
      expect(p.location).toBe("");
    }
  });
});
