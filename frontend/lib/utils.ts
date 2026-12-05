export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function confidenceLabel(score: number): string {
  if (score >= 0.8) return "High confidence";
  if (score >= 0.5) return "Verify with authority";
  return "Manual review needed";
}

export function confidenceLevel(score: number): "high" | "medium" | "low" {
  if (score >= 0.8) return "high";
  if (score >= 0.5) return "medium";
  return "low";
}

export function formatConfidence(score: number): string {
  return `${Math.round(score * 100)}%`;
}

/**
 * Cleans stray literal quotes (including unbalanced inner quotes) and excessive whitespace
 * from scheme titles for display without modifying the underlying database.
 */
export function cleanSchemeTitle(title?: string | null): string {
  if (!title) return "";
  let cleaned = title
    .replace(/^[\s"'“”‘’]+|[\s"'“”‘’]+$/g, "")
    .replace(/["“”]{2,}/g, '"')
    .replace(/\s+/g, " ")
    .trim();

  // Strip stray unbalanced double or single quotes left inside truncated/scraped titles
  const doubleQuotes = (cleaned.match(/"/g) || []).length;
  if (doubleQuotes % 2 === 1) {
    cleaned = cleaned.replace(/"/g, "");
  }
  const singleQuotes = (cleaned.match(/'/g) || []).length;
  if (singleQuotes % 2 === 1) {
    cleaned = cleaned.replace(/'/g, "");
  }
  return cleaned.trim();
}
