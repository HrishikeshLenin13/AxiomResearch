import { test } from "node:test";
import assert from "node:assert/strict";
import * as timer from "../src/course/lib/course-timer.ts";
import * as summary from "../src/course/lib/study-summary.ts";
const progress = {
  completedModuleIds: ["a"],
  moduleScores: { a: { score: 0.8, passed: true, attempts: 1 } },
};
const modules = [
  { id: "a", title: "First" },
  { id: "b", title: "Next" },
];
test("formatted durations share the safely representable timer ceiling", () => {
  assert.equal(
    timer.formatDuration(Number.MAX_VALUE),
    timer.formatDuration(Number.MAX_SAFE_INTEGER),
  );
  assert.equal(timer.formatDuration(Infinity), "0m 0s");
});
test("CSV retains elapsed study milliseconds alongside module results", () => {
  const rows = summary.studySummaryCsv(progress, modules, 12345).split("\r\n");
  assert.ok(rows[0].includes("Study time (ms)"));
  assert.ok(rows[1].endsWith('"12345"'));
});
test("Markdown escapes table separators and raw HTML without exporting identity", () => {
  const out = summary.studySummaryMarkdown(
    { ...progress, email: "private" },
    [{ id: "a", title: "<script>|name" }],
    0,
  );
  assert.ok(out.includes("&lt;script&gt;"));
  assert.ok(out.includes("\\|"));
  assert.ok(!out.includes("private"));
  assert.ok(out.includes("80%"));
});
test("Markdown uses real lines and keeps escaped separators within a row", () => {
  const out = summary.studySummaryMarkdown(progress, [{ id: "a", title: "Line\nNext | End" }], 0);
  assert.ok(out.split("\n").length >= 9);
  assert.ok(out.includes("Line Next \\| End"));
});
test("aggregate scores exclude unknown modules and preserve unscored emptiness", () => {
  assert.deepEqual(summary.studySummaryStats(progress, modules), {
    total: 2,
    passed: 1,
    scored: 1,
    averageScore: 0.8,
  });
  assert.equal(summary.studySummaryStats(progress, []).averageScore, null);
  assert.ok(summary.studySummary(progress, modules, 0).includes("Average recorded score: 80%"));
});
test("invalid pause timestamps never discard an active session", () => {
  const state = { timerAccumulatedMs: 5, timerSessionStartedAt: 100 };
  for (const now of [NaN, Infinity, -Infinity])
    assert.throws(() => timer.pauseCourseTimer(state, now), RangeError);
  assert.equal(state.timerSessionStartedAt, 100);
});
