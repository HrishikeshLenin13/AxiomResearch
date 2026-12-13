import { FINAL_QUIZ_ID } from "../data/module-meta.ts";

export type ModuleScoreLike = {
  score: number;
  passed: boolean;
  attempts: number;
};

export type VolunteerMetricsProgress = {
  firstName: string;
  lastName: string;
  moduleScores: Record<string, ModuleScoreLike>;
};

type MetricsLike = Pick<VolunteerMetricsProgress, "moduleScores"> &
  Partial<Pick<VolunteerMetricsProgress, "firstName" | "lastName">>;

export function computeAverageQuizGrade(progress: MetricsLike) {
  const scores = Object.entries(progress.moduleScores)
    .filter(([moduleId]) => moduleId !== FINAL_QUIZ_ID)
    .map(([, record]) => record.score)
    .filter((score) => Number.isFinite(score));
  if (scores.length === 0) return null;
  return scores.reduce((sum, score) => sum + score, 0) / scores.length;
}

export function computeTotalQuizAttempts(progress: MetricsLike) {
  return Object.values(progress.moduleScores).reduce((sum, record) => {
    const attempts = record.attempts;
    return sum + (Number.isFinite(attempts) && attempts > 0 ? Math.trunc(attempts) : 0);
  }, 0);
}

export function formatPercent(value: number | null | undefined) {
  if (value == null || Number.isNaN(value) || !Number.isFinite(value)) return "—";
  const normalized = value <= 1 ? Math.min(1, Math.max(0, value)) : value;
  return `${Math.round(normalized * (value <= 1 ? 100 : 1))}%`;
}

export function volunteerDisplayName(progress: Partial<VolunteerMetricsProgress>) {
  const full = `${progress.firstName ?? ""} ${progress.lastName ?? ""}`.trim().replace(/\s+/g, " ");
  return full || "Volunteer";
}
