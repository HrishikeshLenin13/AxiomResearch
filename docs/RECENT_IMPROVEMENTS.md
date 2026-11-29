# Portable study summaries and durable timer transitions

This guide covers implemented behavior. It does not change deployment or account configuration.

## Usage

```ts
import {studySummaryData, studySummaryCsv} from './src/course/lib/study-summary';
import {pauseCourseTimer, resumeCourseTimer} from './src/course/lib/course-timer';
const paused = pauseCourseTimer({timerAccumulatedMs:10,timerSessionStartedAt:100},150);
const running = resumeCourseTimer(paused,200);
console.log(running.timerAccumulatedMs); // 60
console.log(studySummaryData({completedModuleIds:[],moduleScores:{}},[],60));
```

## Contracts and limits

- The dashboard downloads text, JSON, and CSV summaries from the same known-module results. JSON uses schemaVersion 1.
- Exports allowlist course progress and elapsed time. Email, volunteer ID, access codes, and unknown saved properties are not exported. CSV quotes fields and neutralizes formula-like titles.
- Timer pause commits elapsed milliseconds and clears the active start. Resume preserves accumulated time and does not restart an already running session. Both helpers return new objects.
- Elapsed time saturates at Number.MAX_SAFE_INTEGER. Malformed saved module lists/scores normalize to empty data; titles flatten line breaks for readable text exports.

## Source map

- [`src/course/lib/study-summary.ts`](../src/course/lib/study-summary.ts)
<!-- source: src/course/lib/study-summary.ts -->
- [`src/course/lib/course-timer.ts`](../src/course/lib/course-timer.ts)
<!-- source: src/course/lib/course-timer.ts -->
- [`src/course/context/CourseProvider.tsx`](../src/course/context/CourseProvider.tsx)
<!-- source: src/course/context/CourseProvider.tsx -->
- [`tests/course-round2.test.mjs`](../tests/course-round2.test.mjs)
<!-- source: tests/course-round2.test.mjs -->

## Regression command

Run from the repository root:

```sh
npm test && npm run typecheck
```


## Summary extensions

Markdown downloads escape table text and HTML. CSV includes elapsed study milliseconds; text includes the mean of recorded scores for known modules only. Unscored modules do not become zeroes. Displayed durations share the safe accumulated-time ceiling. Pause and resume both reject nonfinite timestamps without mutating progress.

## Maintenance quality batch 01

- Unknown course module IDs no longer appear unlocked in progression checks.
- Volunteer IDs in canonical `AX-YYYY-NNNN` form normalize to uppercase; Firestore doc IDs strip `/` and `.` separators.
- Volunteer name matching, display names, and intern referral lookup collapse internal whitespace.
- Volunteer stats and progress normalization ignore nonfinite timer and quiz aggregates; percent labels clamp fractional inputs.
- Quiz scoring counts only in-range integer answers; blank module IDs do not resolve to quizzes.
- Volunteer record splits ignore rows without an ID; `isUserRole` trims surrounding whitespace.

Regression coverage: `tests/maintenance-quality-batch-01.test.mjs`.
