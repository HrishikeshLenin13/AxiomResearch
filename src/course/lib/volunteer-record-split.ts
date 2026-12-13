import { normalizeVolunteerId } from "./volunteer-session.ts";

export type VolunteerRecordRow = {
  volunteerId: string;
  deletedAt: string | null;
  updatedAt: string;
};

export function splitVolunteerRecords<T extends VolunteerRecordRow>(records: T[]) {
  const known = records.filter((row) => normalizeVolunteerId(row.volunteerId).length > 0);
  const active = known.filter((row) => !row.deletedAt);
  const deleted = known
    .filter((row) => Boolean(row.deletedAt))
    .sort(
      (a, b) => Date.parse(b.deletedAt || b.updatedAt) - Date.parse(a.deletedAt || a.updatedAt),
    );
  return { active, deleted };
}
