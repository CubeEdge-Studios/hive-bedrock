import type { Game } from "@/shared/enums.js";
import type { RawAvailableMonth, RawGlobalStatistics } from "../types/api/metadata.js";
import type { AvailableMonth, GlobalStatistics } from "../types/metadata.js";

/** Global Statistics */
export function transformGlobalStatistics(raw: RawGlobalStatistics): GlobalStatistics {
  return {
    unique_players: {
      global: raw.unique_players.global,
      ...(Object.fromEntries(
        Object.entries(raw.unique_players).filter(([key]) => key !== "global"),
      ) as Omit<{ [G in Game]: number }, Game.ParkourWorlds>),
    },
  };
}

/** Available Leaderboard Months */
export function transformAvailableMonth(raw: RawAvailableMonth): AvailableMonth {
  return {
    month: raw.month,
    year: raw.year,
    month_number: raw.month_number,
    resource: raw.resource,
    entries: raw.entries ?? 0,
  };
}
