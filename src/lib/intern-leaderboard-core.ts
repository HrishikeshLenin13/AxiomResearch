import type { MarketingIntern } from "./intern-types.ts";

export type InternLeaderboardEntry = {
  internId: string;
  name: string;
  recruitCount: number;
  rank: number;
};

export function rankLeaderboardEntries(
  entries: Omit<InternLeaderboardEntry, "rank">[],
): InternLeaderboardEntry[] {
  return [...entries]
    .sort(
      (left, right) =>
        right.recruitCount - left.recruitCount || left.name.localeCompare(right.name),
    )
    .map((entry, index) => ({
      ...entry,
      rank: index + 1,
    }));
}

export function computeInternLeaderboard(interns: MarketingIntern[]): InternLeaderboardEntry[] {
  const entries = interns.map((intern) => ({
    internId: intern.id,
    name: intern.name,
    recruitCount: intern.recruitsList.length,
  }));
  return rankLeaderboardEntries(entries);
}
