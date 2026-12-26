import type { Game } from "@/shared/enums.js";
import type { RawGlobalStatistics } from "../types/api/metadata.js";
import type { GlobalStatistics } from "../types/metadata.js";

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
