import { describe, expect, it } from "vitest";
import { CLIENT_REVIEWS, FOUNDED_YEAR } from "@/lib/site";

describe("Confirmed company details", () => {
  it("uses the confirmed real estate start year 2023", () => {
    expect(FOUNDED_YEAR).toBe(2023);
  });

  it("keeps the three approved review comments unchanged", () => {
    expect(CLIENT_REVIEWS.map((r) => r.quote)).toEqual([
      "I inspected twice before paying a kobo. They never rushed me. Now I have my own key.",
      "I live in the UK. They sent videos of the site every month. Everything was in writing.",
      "No hidden charges. The price on the flyer was the price I paid on the plan.",
    ]);
  });

  it("shows a full real name on every review, never a placeholder", () => {
    expect(CLIENT_REVIEWS).toHaveLength(3);
    for (const r of CLIENT_REVIEWS) {
      expect(r.name).not.toMatch(/client name|placeholder|sample|test/i);
      expect(r.name.trim().split(/\s+/).length).toBeGreaterThan(1);
    }
  });
});
