import { test } from "node:test";
import assert from "node:assert/strict";
import * as moduleProgression from "../src/course/data/module-progression.ts";
import * as quizzes from "../src/course/data/quizzes.ts";
import * as session from "../src/course/lib/volunteer-session.ts";
import * as volunteerIds from "../src/course/lib/volunteer-id-format.ts";
import * as volunteerMetrics from "../src/course/lib/volunteer-metrics.ts";
import * as volunteerSplit from "../src/course/lib/volunteer-record-split.ts";
import * as quizScore from "../src/course/lib/quiz-score.ts";
import * as timerSanitize from "../src/course/lib/progress-timer-sanitize.ts";
import * as referral from "../src/lib/intern-referral.ts";
import * as progression from "../src/lib/intern-progression.ts";
import * as automation from "../src/lib/intern-automation.ts";
import * as leaderboard from "../src/lib/intern-leaderboard-core.ts";
import * as authTypes from "../src/lib/auth-types.ts";

test("unknown-module-stays-locked", () => {
  assert.equal(moduleProgression.isModuleUnlocked("not-a-module", []), false);
  assert.equal(moduleProgression.isModuleUnlocked("module-1", []), true);
});

test("volunteer-id-normalizes-canonical-case", () => {
  assert.equal(session.normalizeVolunteerId("  ax-2026-0042 "), "AX-2026-0042");
  const check = volunteerIds.validateVolunteerIdFormat("ax-2026-0001");
  assert.equal(check.ok && check.id, "AX-2026-0001");
});

test("volunteer-doc-id-sanitizes-separators", () => {
  assert.equal(session.volunteerDocId("AX-2026/0001"), "AX-2026_0001");
  assert.equal(session.volunteerDocId("AX-2026.0001"), "AX-2026_0001");
});

test("names-match-collapses-whitespace", () => {
  assert.equal(session.namesMatch("  Ada   Lovelace ", "Ada Lovelace"), true);
  assert.equal(session.namesMatch("ada", "Ada"), true);
});

test("format-volunteer-id-bounds-sequence", () => {
  assert.equal(volunteerIds.formatVolunteerId(2026, 0), "AX-2026-0001");
  assert.equal(volunteerIds.formatVolunteerId(2026, 100000), "AX-2026-9999");
});

test("average-quiz-grade-ignores-nonfinite", () => {
  const doc = {
    firstName: "",
    lastName: "",
    moduleScores: {
      "module-1": { score: 0.5, passed: true, attempts: 1 },
      "module-2": { score: NaN, passed: false, attempts: 1 },
      final: { score: 1, passed: true, attempts: 1 },
    },
  };
  assert.equal(volunteerMetrics.computeAverageQuizGrade(doc), 0.5);
});

test("quiz-attempt-totals-ignore-invalid-counts", () => {
  const doc = {
    firstName: "",
    lastName: "",
    moduleScores: {
      a: { score: 1, passed: true, attempts: 2 },
      b: { score: 1, passed: true, attempts: NaN },
      c: { score: 1, passed: true, attempts: -3 },
    },
  };
  assert.equal(volunteerMetrics.computeTotalQuizAttempts(doc), 2);
});

test("format-percent-clamps-fractions", () => {
  assert.equal(volunteerMetrics.formatPercent(0.875), "88%");
  assert.equal(volunteerMetrics.formatPercent(-0.1), "0%");
  assert.equal(volunteerMetrics.formatPercent(Infinity), "—");
});

test("normalize-progress-sanitizes-timers", () => {
  const sanitized = timerSanitize.sanitizeTimerFields(NaN, Infinity);
  assert.equal(sanitized.timerAccumulatedMs, 0);
  assert.equal(sanitized.timerSessionStartedAt, null);
  const negative = timerSanitize.sanitizeTimerFields(-50, 10);
  assert.equal(negative.timerAccumulatedMs, 0);
  assert.equal(negative.timerSessionStartedAt, 10);
});

test("score-quiz-requires-in-range-integers", () => {
  const questions = [{ id: "q1", options: ["a", "b", "c"], correctIndex: 1 }];
  const strict = quizScore.scoreQuiz(questions, { q1: 1 });
  assert.equal(strict.correct, 1);
  const floatAnswer = quizScore.scoreQuiz(questions, { q1: 1.2 });
  assert.equal(floatAnswer.correct, 0);
  const outOfRange = quizScore.scoreQuiz(questions, { q1: 9 });
  assert.equal(outOfRange.correct, 0);
});

test("referral-lookup-tolerates-extra-whitespace", () => {
  const list = [{ id: "i1", name: "Alex  Kim", recruits: 0, recruitsList: [] }];
  assert.equal(referral.findInternByReferral(list, "  alex   kim  ")?.id, "i1");
});

test("blank-quiz-module-id-is-undefined", () => {
  assert.equal(quizzes.getQuizByModuleId("   "), undefined);
  assert.ok(quizzes.getQuizByModuleId("module-1"));
});

test("volunteer-display-name-collapses-spaces", () => {
  assert.equal(
    volunteerMetrics.volunteerDisplayName({
      firstName: "  Sam ",
      lastName: "  Lee  ",
      moduleScores: {},
    }),
    "Sam Lee",
  );
});

test("split-records-skips-empty-ids", () => {
  const rows = [
    { volunteerId: "", deletedAt: null, updatedAt: "2026-01-01T00:00:00.000Z" },
    { volunteerId: "AX-2026-0001", deletedAt: null, updatedAt: "2026-01-01T00:00:00.000Z" },
    {
      volunteerId: "AX-2026-0002",
      deletedAt: "2026-01-02T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    },
  ];
  const { active, deleted } = volunteerSplit.splitVolunteerRecords(rows);
  assert.equal(active.length, 1);
  assert.equal(deleted.length, 1);
});

test("intern-progression-automation-and-leaderboard", () => {
  const base = {
    id: "i1",
    name: "Morgan",
    recruits: 19,
    recruitsList: Array.from({ length: 19 }, (_, i) => ({
      name: `R${i}`,
      email: `r${i}@test.com`,
      joinDate: "2026-01-01",
    })),
  };
  const almost = progression.computeInternProgression(base);
  assert.equal(almost.role, "intern");
  assert.equal(almost.recruitsNeededForNextLevel, 1);

  const next = automation.applyInternAutomation(
    [base],
    [
      {
        ...base,
        recruitsList: [
          ...base.recruitsList,
          { name: "R20", email: "r20@test.com", joinDate: "2026-01-02" },
        ],
      },
    ],
  );
  assert.equal(next[0].mentorPromoted, true);
  assert.equal(next[0].certificateIssued, true);

  const board = leaderboard.computeInternLeaderboard([
    { id: "a", name: "Zoe", recruits: 0, recruitsList: [{ name: "x", email: "a", joinDate: "d" }] },
    { id: "b", name: "Amy", recruits: 0, recruitsList: [{ name: "y", email: "b", joinDate: "d" }] },
  ]);
  assert.equal(board[0].name, "Amy");
  assert.equal(board[0].rank, 1);
  assert.equal(authTypes.isUserRole(" admin "), true);
});
