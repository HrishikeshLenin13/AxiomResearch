export function sanitizeTimerFields(accumulated: unknown, sessionStart: unknown) {
  return {
    timerAccumulatedMs:
      typeof accumulated === "number" && Number.isFinite(accumulated)
        ? Math.max(0, accumulated)
        : 0,
    timerSessionStartedAt:
      typeof sessionStart === "number" && Number.isFinite(sessionStart) ? sessionStart : null,
  };
}
