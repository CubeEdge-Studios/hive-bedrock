import type { Game } from "@/shared/enums.js";
import type { BaseGameStatisticsByGame } from "@/shared/types/api/statistics.js";
import type { RawEmptyArray } from "./common.js";
import type { RawStatisticsMain } from "./players.js";

// Statistics
export type RawGameStatisticsByGame = {
  [G in Exclude<Game, Game.ParkourWorlds>]: BaseGameStatisticsByGame[G] & { played: number };
} & {
  [Game.ParkourWorlds]: BaseGameStatisticsByGame[Game.ParkourWorlds];
};

export type RawGameStatistics<G extends Game> = RawGameStatisticsByGame[G];

// Player Statistics
export type RawPlayerGameStatistics<G extends Game> = (G extends Game.ParkourWorlds
  ? RawGameStatistics<G>
  : RawGameStatistics<G> & { first_played: number }) & { UUID: string };

export type RawAllPlayerStatistics = {
  [G in Game]: RawPlayerGameStatistics<G> | RawEmptyArray;
};
export type RawAllPlayerStatisticsWithPlayer = RawAllPlayerStatistics & {
  main: RawStatisticsMain | RawEmptyArray;
};

// Leaderboards
export type RawBaseLeaderboardEntry<G extends Game> = RawGameStatistics<G> & {
  index: number;
  human_index: number;
  username: string;
};
export type RawLeaderboardEntry<G extends Game> = RawBaseLeaderboardEntry<G> & { UUID: string };

export type RawLeaderboard<G extends Game> =
  | RawLeaderboardEntry<G>[]
  | { [key: string]: RawLeaderboardEntry<G> };

export type RawAllPlayerMonthlyEntry = Omit<
  {
    [G in Game]: RawBaseLeaderboardEntry<G> | null;
  },
  Game.ParkourWorlds
>;
