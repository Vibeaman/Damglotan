import { describe, expect, it } from "vitest";
import { AMENITIES } from "@/lib/site";

describe("Estate amenities", () => {
  it("uses the seven amenities supplied by the company", () => {
    expect(AMENITIES.map((a) => a.name)).toEqual([
      "EV Charging Points",
      "Church",
      "Hospital",
      "Golf Club",
      "Fire Service",
      "Supermarket",
      "Football Field",
    ]);
  });

  it("gives every amenity a distinct estate image", () => {
    expect(AMENITIES.every((a) => a.img.includes("/estate-"))).toBe(true);
    expect(new Set(AMENITIES.map((a) => a.img)).size).toBe(7);
  });
});
