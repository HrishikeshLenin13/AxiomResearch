import { formatDuration } from "./course-timer.ts";
type ProgressSummary = {
  completedModuleIds: string[];
  moduleScores: Record<string, { score: number; passed: boolean; attempts: number }>;
};
type ModuleSummary = { id: string; title: string };

/** A study aid, not a completion certificate. Never includes account/access fields. */
export function studySummary(
  progress: ProgressSummary,
  modules: readonly ModuleSummary[],
  timerMs: number,
): string {
  const completed = new Set(
    Array.isArray(progress.completedModuleIds) ? progress.completedModuleIds : [],
  );
  const scores =
    progress.moduleScores && typeof progress.moduleScores === "object" ? progress.moduleScores : {};
  const passed = modules.filter((module) => completed.has(module.id)).length;
  const stats = studySummaryStats(progress, modules);
  const lines = [
    "Axiom study summary",
    `Units passed: ${passed}/${modules.length}`,
    `Study time: ${formatDuration(timerMs)}`,
    `Average recorded score: ${stats.averageScore === null ? "not available" : Math.round(stats.averageScore * 100) + "%"}`,
    "",
  ];
  for (const module of modules) {
    const record = scores[module.id];
    const score =
      record && Number.isFinite(record.score)
        ? ` — ${Math.round(Math.min(1, Math.max(0, record.score)) * 100)}%`
        : "";
    lines.push(
      `${completed.has(module.id) ? "[passed]" : "[pending]"} ${String(module.title).replace(/[\r\n\t]+/g, " ")}${score}`,
    );
  }
  lines.push(
    "",
    "Personal study record only; not a certificate or independently verified service-hours record.",
  );
  return lines.join("\n") + "\n";
}
export function downloadStudySummary(
  progress: ProgressSummary,
  modules: readonly ModuleSummary[],
  timerMs: number,
  format: "text" | "json" | "csv" | "markdown" | "review-csv" = "text",
) {
  const payload =
    format === "review-csv"
      ? studyReviewQueueCsv(progress, modules)
      : format === "markdown"
        ? studySummaryMarkdown(progress, modules, timerMs)
        : format === "csv"
          ? studySummaryCsv(progress, modules, timerMs)
          : format === "json"
            ? JSON.stringify(studySummaryData(progress, modules, timerMs), null, 2) + "\n"
            : studySummary(progress, modules, timerMs);
  const url = URL.createObjectURL(
    new Blob([payload], {
      type:
        format === "markdown"
          ? "text/markdown;charset=utf-8"
          : format === "csv" || format === "review-csv"
            ? "text/csv;charset=utf-8"
            : format === "json"
              ? "application/json"
              : "text/plain;charset=utf-8",
    }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download =
    format === "review-csv"
      ? "axiom-review-queue.csv"
      : format === "markdown"
        ? "axiom-study-summary.md"
        : format === "csv"
          ? "axiom-study-summary.csv"
          : format === "json"
            ? "axiom-study-summary.json"
            : "axiom-study-summary.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Explicitly allowlisted machine-readable study data. */
export function studySummaryData(
  progress: ProgressSummary,
  modules: readonly ModuleSummary[],
  timerMs: number,
) {
  const completed = new Set(
    Array.isArray(progress.completedModuleIds) ? progress.completedModuleIds : [],
  );
  const scores =
    progress.moduleScores && typeof progress.moduleScores === "object" ? progress.moduleScores : {};
  return {
    schemaVersion: 1,
    studyTimeMs: Number.isFinite(timerMs)
      ? Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, timerMs))
      : 0,
    modules: modules.map((module) => {
      const record = scores[module.id];
      return {
        title: module.title,
        passed: completed.has(module.id),
        score:
          record && Number.isFinite(record.score) ? Math.min(1, Math.max(0, record.score)) : null,
      };
    }),
  };
}

/** CSV is a local study aid and contains no identity or access fields. */
export function studySummaryCsv(
  progress: ProgressSummary,
  modules: readonly ModuleSummary[],
  timerMs: number,
): string {
  const data = studySummaryData(progress, modules, timerMs);
  const rows: (string | number)[][] = [["Module", "Passed", "Score (%)", "Study time (ms)"]];
  for (const item of data.modules)
    rows.push([
      item.title,
      item.passed ? "yes" : "no",
      item.score === null ? "" : Math.round(item.score * 100),
      data.studyTimeMs,
    ]);
  return rows.map((row) => row.map(summaryCsvCell).join(",")).join("\r\n") + "\r\n";
}

/** Escape titles as table text; never embed participant/account metadata. */
export function studySummaryMarkdown(
  progress: ProgressSummary,
  modules: readonly ModuleSummary[],
  timerMs: number,
): string {
  const data = studySummaryData(progress, modules, timerMs);
  const title = (text: string) =>
    String(text)
      .replace(/[\r\n]+/g, " ")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/[\\|`*_[\]]/g, "\\$&");
  const rows = data.modules.map(
    (item) =>
      `| ${title(item.title)} | ${item.passed ? "yes" : "no"} | ${item.score === null ? "—" : Math.round(item.score * 100) + "%"} |`,
  );
  return [
    "# Axiom study summary",
    "",
    `Study time: ${formatDuration(data.studyTimeMs)}`,
    "",
    "| Module | Passed | Score |",
    "| --- | --- | --- |",
    ...rows,
    "",
    "Personal study record only; not a certificate.",
    "",
  ].join("\n");
}

/** Known-module aggregate only; an empty score set has no average. */
export function studySummaryStats(progress: ProgressSummary, modules: readonly ModuleSummary[]) {
  const data = studySummaryData(progress, modules, 0);
  const scored = data.modules.flatMap((item) => (item.score === null ? [] : [item.score]));
  return {
    total: data.modules.length,
    passed: data.modules.filter((item) => item.passed).length,
    scored: scored.length,
    averageScore: scored.length
      ? scored.reduce((sum, score) => sum + score, 0) / scored.length
      : null,
  };
}

/** Known-unit review suggestions only; this is not a certification decision. */
export function studyReviewQueue(
  progress: ProgressSummary,
  modules: readonly ModuleSummary[],
  options: { limit?: number; minimumScore?: number } = {},
) {
  const { limit = 10, minimumScore = 0.8 } = options;
  if (
    !Number.isSafeInteger(limit) ||
    limit < 0 ||
    !Number.isFinite(minimumScore) ||
    minimumScore < 0 ||
    minimumScore > 1
  )
    throw new RangeError("Use a nonnegative integer limit and a score between zero and one.");
  return studySummaryData(progress, modules, 0)
    .modules.map((item, index) => ({
      ...item,
      id: modules[index].id,
      index,
      reason: item.passed ? "below-target" : "pending",
    }))
    .filter((item) => !item.passed || (item.score !== null && item.score < minimumScore))
    .sort(
      (a, b) =>
        Number(a.passed) - Number(b.passed) ||
        (a.score ?? -1) - (b.score ?? -1) ||
        a.index - b.index,
    )
    .slice(0, limit)
    .map(({ index: _index, ...item }) => item);
}

function summaryCsvCell(value: string | number) {
  let text = String(value);
  if (typeof value === "string" && (/^\s*[=+@-]/.test(text) || /^[\t\r\n]/.test(text)))
    text = "'" + text;
  return '"' + text.replace(/"/g, '""') + '"';
}

/** Portable review suggestions; account/access metadata is never exported. */
export function studyReviewQueueCsv(
  progress: ProgressSummary,
  modules: readonly ModuleSummary[],
  options: { limit?: number; minimumScore?: number } = {},
) {
  const rows: (string | number)[][] = [["Unit ID", "Unit", "Review reason", "Recorded score (%)"]];
  for (const item of studyReviewQueue(progress, modules, options))
    rows.push([
      item.id,
      item.title,
      item.reason,
      item.score === null ? "" : Math.round(item.score * 100),
    ]);
  return rows.map((row) => row.map(summaryCsvCell).join(",")).join("\r\n") + "\r\n";
}
