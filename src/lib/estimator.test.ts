import { describe, expect, it } from "vitest";
import { estimate, formatINR } from "./estimator";

describe("interior cost estimator", () => {
  it("prices a 1,500 sq. ft. 3 BHK Signature full-home turnkey at ₹18L – ₹24L", () => {
    const r = estimate({ property: "3 BHK", scopes: ["Full Home Turnkey"], tier: "Signature Premium", area: 1500 });
    expect(r?.low).toBe(1_800_000);
    expect(r?.high).toBe(2_400_000);
  });

  it("prices only the chosen spaces when full home is not selected (kitchen = 18% share)", () => {
    const r = estimate({ property: "2 BHK", scopes: ["Modular Kitchen"], tier: "Contemporary Essential", area: 1000 });
    expect(r?.low).toBe(150_000); // 1000 × 750 × 0.18 = 1.35L → studio minimum 1.5L
    expect(r?.high).toBe(200_000); // 1000 × 1000 × 0.18 = 1.8L → minimum ceiling 2L
  });

  it("adds a 15% premium for villas", () => {
    const r = estimate({ property: "Villa / Bungalow", scopes: ["Full Home Turnkey"], tier: "Bespoke Luxury", area: 3000 });
    expect(r?.low).toBe(6_560_000); // 3000 × 1900 × 1.15
  });

  it("clamps carpet area to 700–4,500 sq. ft.", () => {
    const big = estimate({ property: "4 BHK", scopes: ["Full Home Turnkey"], tier: "Contemporary Essential", area: 9000 });
    const max = estimate({ property: "4 BHK", scopes: ["Full Home Turnkey"], tier: "Contemporary Essential", area: 4500 });
    expect(big).toEqual(max);
  });

  it("returns nothing when no space is selected", () => {
    expect(estimate({ property: "3 BHK", scopes: [], tier: "Signature Premium", area: 1500 })).toBeNull();
  });

  it("gives a 1,500 sq. ft. Signature full home a 95–110 day handover", () => {
    const r = estimate({ property: "3 BHK", scopes: ["Full Home Turnkey"], tier: "Signature Premium", area: 1500 });
    expect([r?.daysLow, r?.daysHigh]).toEqual([95, 110]);
  });

  it("formats lakhs and crores", () => {
    expect(formatINR(1_850_000)).toBe("₹18.5L");
    expect(formatINR(2_400_000)).toBe("₹24L");
    expect(formatINR(12_500_000)).toBe("₹1.25 Cr");
  });
});
