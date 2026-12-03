import type { Game } from "@/shared/enums.js";
import type { RawGameStatistics, RawPlayerGameStatistics } from "./api/statistics.js";
import type { Player } from "./players.js";

export type GameStatistics<G extends Game> = RawGameStatistics<G> & { game_id: G };
export type PlayerGameStatistics<G extends Game> = RawPlayerGameStatistics<G> & { game_id: G };

/** Player Statistics */
export type AllGameStatistics = {
  [G in Game]: PlayerGameStatistics<G> | null;
};

export type AllGameStatisticsWithPlayer = AllGameStatistics & {
  main: Player;
};
