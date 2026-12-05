/**
 * Single source of truth for YojanaSaathi platform metrics and civic metadata.
 * Used across Home, About, StatsBar, and Footer so numbers never contradict.
 */
export const SITE_STATS = {
  totalSchemesCount: 4702,
  totalSchemesDisplay: "4,700+",
  statesAndUTsCount: 28,
  statesAndUTsDisplay: "28+",
  deterministicScorePercent: 100,
  deterministicScoreDisplay: "100%",
  unclaimedBenefitsCrores: 283000,
  unclaimedBenefitsDisplay: "₹2,83,000 Cr+",
} as const;
