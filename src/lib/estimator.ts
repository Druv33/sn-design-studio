export const PROPERTY_TYPES = ["2 BHK", "3 BHK", "4 BHK", "Villa / Bungalow", "Commercial Office"] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const SCOPES = [
  "Full Home Turnkey",
  "Modular Kitchen",
  "Living & Dining",
  "Master & Kids Bedrooms",
  "Mandir & Entrance Foyer",
  "False Ceiling & Lighting",
] as const;
export type Scope = (typeof SCOPES)[number];

export const TIERS = ["Contemporary Essential", "Signature Premium", "Bespoke Luxury"] as const;
export type Tier = (typeof TIERS)[number];

export const AREA_MIN = 700;
export const AREA_MAX = 4500;

/** Full-home turnkey rate per sq. ft. of carpet area, in ₹ (low, high). */
export const TIER_RATES: Record<Tier, [number, number]> = {
  "Contemporary Essential": [750, 1000],
  "Signature Premium": [1200, 1600],
  "Bespoke Luxury": [1900, 2600],
};

export const TIER_NOTES: Record<Tier, string> = {
  "Contemporary Essential": "BWP ply, laminate & acrylic finishes, branded hardware",
  "Signature Premium": "Veneer, PU & fluted details, soft-close hardware, profile lighting",
  "Bespoke Luxury": "Duco & veneer millwork, brass/stone accents, designer lighting",
};

/** Share of a full-home budget each individual space typically takes. */
export const SCOPE_SHARE: Record<Exclude<Scope, "Full Home Turnkey">, number> = {
  "Modular Kitchen": 0.18,
  "Living & Dining": 0.22,
  "Master & Kids Bedrooms": 0.3,
  "Mandir & Entrance Foyer": 0.07,
  "False Ceiling & Lighting": 0.12,
};

export const PROPERTY_FACTOR: Record<PropertyType, number> = {
  "2 BHK": 1,
  "3 BHK": 1,
  "4 BHK": 1.05,
  "Villa / Bungalow": 1.15,
  "Commercial Office": 0.85,
};

export const SUGGESTED_AREA: Record<PropertyType, number> = {
  "2 BHK": 900,
  "3 BHK": 1500,
  "4 BHK": 2200,
  "Villa / Bungalow": 3200,
  "Commercial Office": 1200,
};

const MIN_PROJECT_VALUE = 150_000;

export type EstimateInput = {
  property: PropertyType;
  scopes: Scope[];
  tier: Tier;
  area: number;
};

export type Estimate = {
  low: number;
  high: number;
  daysLow: number;
  daysHigh: number;
};

const roundTo = (value: number, step: number) => Math.round(Math.round(value) / step) * step;

export function estimate({ property, scopes, tier, area }: EstimateInput): Estimate | null {
  if (scopes.length === 0) return null;
  const sqft = Math.min(AREA_MAX, Math.max(AREA_MIN, area));
  const [rateLow, rateHigh] = TIER_RATES[tier];
  const fullHome = scopes.includes("Full Home Turnkey");
  const share = fullHome
    ? 1
    : Math.min(
        1,
        scopes.reduce((sum, s) => sum + (s === "Full Home Turnkey" ? 0 : SCOPE_SHARE[s]), 0),
      );
  const factor = PROPERTY_FACTOR[property];

  const low = Math.max(MIN_PROJECT_VALUE, roundTo(sqft * rateLow * share * factor, 10_000));
  const high = Math.max(MIN_PROJECT_VALUE + 50_000, roundTo(sqft * rateHigh * share * factor, 10_000));

  const tierDays = tier === "Contemporary Essential" ? 0 : tier === "Signature Premium" ? 10 : 25;
  const base = fullHome ? 45 + sqft / 40 : 20 + scopes.length * 8 + sqft / 120;
  const daysLow = roundTo(base + tierDays, 5);
  return { low, high, daysLow, daysHigh: daysLow + 15 };
}

export function formatINR(value: number): string {
  if (value >= 10_000_000) return `₹${(value / 10_000_000).toFixed(2).replace(/\.?0+$/, "")} Cr`;
  return `₹${(value / 100_000).toFixed(1).replace(/\.0$/, "")}L`;
}

export function estimateMessage(input: EstimateInput, result: Estimate): string {
  return [
    "Hello SN Design Studio, I'd like an exact BOQ & floor-plan review.",
    "",
    `• Property: ${input.property}`,
    `• Spaces: ${input.scopes.join(", ")}`,
    `• Finish tier: ${input.tier}`,
    `• Carpet area: ${input.area.toLocaleString("en-IN")} sq. ft.`,
    `• Website estimate: ${formatINR(result.low)} – ${formatINR(result.high)} (${result.daysLow}–${result.daysHigh} days)`,
  ].join("\n");
}
