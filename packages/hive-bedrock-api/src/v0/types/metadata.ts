import type { RawGlobalStatistics } from "./api/metadata.js";

/** Global Statistics */
export type GlobalStatistics = RawGlobalStatistics;

/** Available Leaderboard Months */
export type AvailableMonth = {
  month: string;
  year: string;
  month_number: number;
  resource: string;
  entries: number;
};
