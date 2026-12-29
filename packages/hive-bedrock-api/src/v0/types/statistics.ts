import type { Game } from "@/shared/enums.js";
import type { RawGameStatistics } from "./api/statistics.js";
import type { Player } from "./players.js";

// Statistics
export type GameStatisticsByGame = {
  [G in Game]: RawGameStatistics<G> & {
    game_id: G;
  };
};

export type GameStatistics<G extends Game> = GameStatisticsByGame[G];

// Player Statistics
export type PlayerGameStatistics<G extends Game> = (G extends Game.ParkourWorlds
  ? GameStatistics<G>
  : GameStatistics<G> & { first_played: string }) & { UUID: string };

export type AllPlayerStatistics = {
  [G in Game]: PlayerGameStatistics<G> | null;
};

export type AllPlayerStatisticsWithPlayer = AllPlayerStatistics & {
  main: Player;
};

// Leaderboards
export type BaseLeaderboardEntry<G extends Game> = GameStatistics<G> & {
  index: number;
  human_index: number;
  username: string;
};
export type LeaderboardEntry<G extends Game> = BaseLeaderboardEntry<G> & { UUID: string };

export type Leaderboard<G extends Game> = LeaderboardEntry<G>[];

export type AllPlayerMonthlyEntry = Omit<
  {
    [G in Game]: BaseLeaderboardEntry<G> | null;
  },
  Game.ParkourWorlds
>;
