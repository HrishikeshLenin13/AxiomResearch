import type { MarketingIntern } from "./intern-types.ts";

export function findInternByReferral(
  interns: MarketingIntern[],
  referredBy: string,
): MarketingIntern | undefined {
  const normalized = referredBy.trim().replace(/\s+/g, " ").toLowerCase();
  if (!normalized) return undefined;
  const fold = (text: string) => text.trim().replace(/\s+/g, " ").toLowerCase();
  return interns.find(
    (intern) =>
      intern.id === referredBy.trim() ||
      fold(intern.id) === normalized ||
      fold(intern.name) === normalized,
  );
}
