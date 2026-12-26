import type { Game } from "@/shared/enums.js";
import type { RawGameStatistics } from "./api/statistics.js";
import type { Player } from "./players.js";

export type GameStatistics<G extends Game> = RawGameStatistics<G> & { game_id: G };

/** Player Statistics */
export type PlayerGameStatistics<G extends Game> = (G extends Game.ParkourWorlds
  ? RawGameStatistics<G>
  : RawGameStatistics<G> & { first_played: string }) & { UUID: string; game_id: G };

export type AllPlayerStatistics = {
  [G in Game]: PlayerGameStatistics<G> | null;
};

export type AllPlayerStatisticsWithPlayer = AllPlayerStatistics & {
  main: Player;
};

/** Leaderboards */
export type LeaderboardEntry<G extends Game> = {
  index: number;
  human_index: number;
  username: string;
  UUID: string;
} & GameStatistics<G>;

export type Leaderboard<G extends Game> = LeaderboardEntry<G>[];
