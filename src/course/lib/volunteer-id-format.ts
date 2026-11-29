import { normalizeVolunteerId } from "./volunteer-session.ts";

export function formatVolunteerId(year: number, sequence: number) {
  const safeYear = Number.isFinite(year) ? Math.trunc(year) : new Date().getFullYear();
  const safeSeq = Number.isFinite(sequence)
    ? Math.min(9999, Math.max(1, Math.trunc(sequence)))
    : 1;
  return `AX-${safeYear}-${String(safeSeq).padStart(4, "0")}`;
}

export function isVolunteerIdFormat(value: string) {
  return /^AX-\d{4}-\d{4}$/i.test(normalizeVolunteerId(value));
}

export function validateVolunteerIdFormat(
  id: string,
): { ok: true; id: string } | { ok: false; error: string } {
  const normalized = normalizeVolunteerId(id);
  if (!isVolunteerIdFormat(normalized)) {
    return {
      ok: false,
      error: "Enter a valid Volunteer ID in the format AX-2026-0042.",
    };
  }
  return { ok: true, id: normalized };
}